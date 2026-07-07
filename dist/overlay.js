"use strict";(()=>{var Cf=Object.create;var yn=Object.defineProperty;var Sf=Object.getOwnPropertyDescriptor;var yf=Object.getOwnPropertyNames;var wf=Object.getPrototypeOf,kf=Object.prototype.hasOwnProperty;var Ze=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var Pf=(e,a,t,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let o of yf(a))!kf.call(e,o)&&o!==t&&yn(e,o,{get:()=>a[o],enumerable:!(r=Sf(a,o))||r.enumerable});return e};var ae=(e,a,t)=>(t=e!=null?Cf(wf(e)):{},Pf(a||!e||!e.__esModule?yn(t,"default",{value:e,enumerable:!0}):t,e));var On=Ze(M=>{"use strict";var Pt=Symbol.for("react.element"),Df=Symbol.for("react.portal"),Af=Symbol.for("react.fragment"),Mf=Symbol.for("react.strict_mode"),Rf=Symbol.for("react.profiler"),Ff=Symbol.for("react.provider"),Tf=Symbol.for("react.context"),Bf=Symbol.for("react.forward_ref"),Ef=Symbol.for("react.suspense"),Of=Symbol.for("react.memo"),Uf=Symbol.for("react.lazy"),wn=Symbol.iterator;function zf(e){return e===null||typeof e!="object"?null:(e=wn&&e[wn]||e["@@iterator"],typeof e=="function"?e:null)}var Dn={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},An=Object.assign,Mn={};function Qa(e,a,t){this.props=e,this.context=a,this.refs=Mn,this.updater=t||Dn}Qa.prototype.isReactComponent={};Qa.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};Qa.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Rn(){}Rn.prototype=Qa.prototype;function rl(e,a,t){this.props=e,this.context=a,this.refs=Mn,this.updater=t||Dn}var ol=rl.prototype=new Rn;ol.constructor=rl;An(ol,Qa.prototype);ol.isPureReactComponent=!0;var kn=Array.isArray,Fn=Object.prototype.hasOwnProperty,ll={current:null},Tn={key:!0,ref:!0,__self:!0,__source:!0};function Bn(e,a,t){var r,o={},l=null,u=null;if(a!=null)for(r in a.ref!==void 0&&(u=a.ref),a.key!==void 0&&(l=""+a.key),a)Fn.call(a,r)&&!Tn.hasOwnProperty(r)&&(o[r]=a[r]);var n=arguments.length-2;if(n===1)o.children=t;else if(1<n){for(var s=Array(n),i=0;i<n;i++)s[i]=arguments[i+2];o.children=s}if(e&&e.defaultProps)for(r in n=e.defaultProps,n)o[r]===void 0&&(o[r]=n[r]);return{$$typeof:Pt,type:e,key:l,ref:u,props:o,_owner:ll.current}}function Nf(e,a){return{$$typeof:Pt,type:e.type,key:a,ref:e.ref,props:e.props,_owner:e._owner}}function ul(e){return typeof e=="object"&&e!==null&&e.$$typeof===Pt}function qf(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Pn=/\/+/g;function tl(e,a){return typeof e=="object"&&e!==null&&e.key!=null?qf(""+e.key):a.toString(36)}function Ar(e,a,t,r,o){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Pt:case Df:u=!0}}if(u)return u=e,o=o(u),e=r===""?"."+tl(u,0):r,kn(o)?(t="",e!=null&&(t=e.replace(Pn,"$&/")+"/"),Ar(o,a,t,"",function(i){return i})):o!=null&&(ul(o)&&(o=Nf(o,t+(!o.key||u&&u.key===o.key?"":(""+o.key).replace(Pn,"$&/")+"/")+e)),a.push(o)),1;if(u=0,r=r===""?".":r+":",kn(e))for(var n=0;n<e.length;n++){l=e[n];var s=r+tl(l,n);u+=Ar(l,a,t,s,o)}else if(s=zf(e),typeof s=="function")for(e=s.call(e),n=0;!(l=e.next()).done;)l=l.value,s=r+tl(l,n++),u+=Ar(l,a,t,s,o);else if(l==="object")throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.");return u}function Dr(e,a,t){if(e==null)return e;var r=[],o=0;return Ar(e,r,"","",function(l){return a.call(t,l,o++)}),r}function Hf(e){if(e._status===-1){var a=e._result;a=a(),a.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var fe={current:null},Mr={transition:null},_f={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:Mr,ReactCurrentOwner:ll};function En(){throw Error("act(...) is not supported in production builds of React.")}M.Children={map:Dr,forEach:function(e,a,t){Dr(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return Dr(e,function(){a++}),a},toArray:function(e){return Dr(e,function(a){return a})||[]},only:function(e){if(!ul(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};M.Component=Qa;M.Fragment=Af;M.Profiler=Rf;M.PureComponent=rl;M.StrictMode=Mf;M.Suspense=Ef;M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_f;M.act=En;M.cloneElement=function(e,a,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=An({},e.props),o=e.key,l=e.ref,u=e._owner;if(a!=null){if(a.ref!==void 0&&(l=a.ref,u=ll.current),a.key!==void 0&&(o=""+a.key),e.type&&e.type.defaultProps)var n=e.type.defaultProps;for(s in a)Fn.call(a,s)&&!Tn.hasOwnProperty(s)&&(r[s]=a[s]===void 0&&n!==void 0?n[s]:a[s])}var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){n=Array(s);for(var i=0;i<s;i++)n[i]=arguments[i+2];r.children=n}return{$$typeof:Pt,type:e.type,key:o,ref:l,props:r,_owner:u}};M.createContext=function(e){return e={$$typeof:Tf,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ff,_context:e},e.Consumer=e};M.createElement=Bn;M.createFactory=function(e){var a=Bn.bind(null,e);return a.type=e,a};M.createRef=function(){return{current:null}};M.forwardRef=function(e){return{$$typeof:Bf,render:e}};M.isValidElement=ul;M.lazy=function(e){return{$$typeof:Uf,_payload:{_status:-1,_result:e},_init:Hf}};M.memo=function(e,a){return{$$typeof:Of,type:e,compare:a===void 0?null:a}};M.startTransition=function(e){var a=Mr.transition;Mr.transition={};try{e()}finally{Mr.transition=a}};M.unstable_act=En;M.useCallback=function(e,a){return fe.current.useCallback(e,a)};M.useContext=function(e){return fe.current.useContext(e)};M.useDebugValue=function(){};M.useDeferredValue=function(e){return fe.current.useDeferredValue(e)};M.useEffect=function(e,a){return fe.current.useEffect(e,a)};M.useId=function(){return fe.current.useId()};M.useImperativeHandle=function(e,a,t){return fe.current.useImperativeHandle(e,a,t)};M.useInsertionEffect=function(e,a){return fe.current.useInsertionEffect(e,a)};M.useLayoutEffect=function(e,a){return fe.current.useLayoutEffect(e,a)};M.useMemo=function(e,a){return fe.current.useMemo(e,a)};M.useReducer=function(e,a,t){return fe.current.useReducer(e,a,t)};M.useRef=function(e){return fe.current.useRef(e)};M.useState=function(e){return fe.current.useState(e)};M.useSyncExternalStore=function(e,a,t){return fe.current.useSyncExternalStore(e,a,t)};M.useTransition=function(){return fe.current.useTransition()};M.version="18.3.1"});var Je=Ze((lm,Un)=>{"use strict";Un.exports=On()});var jn=Ze(N=>{"use strict";function il(e,a){var t=e.length;e.push(a);e:for(;0<t;){var r=t-1>>>1,o=e[r];if(0<Rr(o,a))e[r]=a,e[t]=o,t=r;else break e}}function ze(e){return e.length===0?null:e[0]}function Tr(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var r=0,o=e.length,l=o>>>1;r<l;){var u=2*(r+1)-1,n=e[u],s=u+1,i=e[s];if(0>Rr(n,t))s<o&&0>Rr(i,n)?(e[r]=i,e[s]=t,r=s):(e[r]=n,e[u]=t,r=u);else if(s<o&&0>Rr(i,t))e[r]=i,e[s]=t,r=s;else break e}}return a}function Rr(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}typeof performance=="object"&&typeof performance.now=="function"?(zn=performance,N.unstable_now=function(){return zn.now()}):(nl=Date,Nn=nl.now(),N.unstable_now=function(){return nl.now()-Nn});var zn,nl,Nn,je=[],ia=[],bf=1,Me=null,le=3,Br=!1,Ta=!1,At=!1,_n=typeof setTimeout=="function"?setTimeout:null,bn=typeof clearTimeout=="function"?clearTimeout:null,qn=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function fl(e){for(var a=ze(ia);a!==null;){if(a.callback===null)Tr(ia);else if(a.startTime<=e)Tr(ia),a.sortIndex=a.expirationTime,il(je,a);else break;a=ze(ia)}}function cl(e){if(At=!1,fl(e),!Ta)if(ze(je)!==null)Ta=!0,ml(pl);else{var a=ze(ia);a!==null&&gl(cl,a.startTime-e)}}function pl(e,a){Ta=!1,At&&(At=!1,bn(Mt),Mt=-1),Br=!0;var t=le;try{for(fl(a),Me=ze(je);Me!==null&&(!(Me.expirationTime>a)||e&&!Gn());){var r=Me.callback;if(typeof r=="function"){Me.callback=null,le=Me.priorityLevel;var o=r(Me.expirationTime<=a);a=N.unstable_now(),typeof o=="function"?Me.callback=o:Me===ze(je)&&Tr(je),fl(a)}else Tr(je);Me=ze(je)}if(Me!==null)var l=!0;else{var u=ze(ia);u!==null&&gl(cl,u.startTime-a),l=!1}return l}finally{Me=null,le=t,Br=!1}}var Er=!1,Fr=null,Mt=-1,Vn=5,Wn=-1;function Gn(){return!(N.unstable_now()-Wn<Vn)}function sl(){if(Fr!==null){var e=N.unstable_now();Wn=e;var a=!0;try{a=Fr(!0,e)}finally{a?Dt():(Er=!1,Fr=null)}}else Er=!1}var Dt;typeof qn=="function"?Dt=function(){qn(sl)}:typeof MessageChannel<"u"?(dl=new MessageChannel,Hn=dl.port2,dl.port1.onmessage=sl,Dt=function(){Hn.postMessage(null)}):Dt=function(){_n(sl,0)};var dl,Hn;function ml(e){Fr=e,Er||(Er=!0,Dt())}function gl(e,a){Mt=_n(function(){e(N.unstable_now())},a)}N.unstable_IdlePriority=5;N.unstable_ImmediatePriority=1;N.unstable_LowPriority=4;N.unstable_NormalPriority=3;N.unstable_Profiling=null;N.unstable_UserBlockingPriority=2;N.unstable_cancelCallback=function(e){e.callback=null};N.unstable_continueExecution=function(){Ta||Br||(Ta=!0,ml(pl))};N.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Vn=0<e?Math.floor(1e3/e):5};N.unstable_getCurrentPriorityLevel=function(){return le};N.unstable_getFirstCallbackNode=function(){return ze(je)};N.unstable_next=function(e){switch(le){case 1:case 2:case 3:var a=3;break;default:a=le}var t=le;le=a;try{return e()}finally{le=t}};N.unstable_pauseExecution=function(){};N.unstable_requestPaint=function(){};N.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=le;le=e;try{return a()}finally{le=t}};N.unstable_scheduleCallback=function(e,a,t){var r=N.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?r+t:r):t=r,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,e={id:bf++,callback:a,priorityLevel:e,startTime:t,expirationTime:o,sortIndex:-1},t>r?(e.sortIndex=t,il(ia,e),ze(je)===null&&e===ze(ia)&&(At?(bn(Mt),Mt=-1):At=!0,gl(cl,t-r))):(e.sortIndex=o,il(je,e),Ta||Br||(Ta=!0,ml(pl))),e};N.unstable_shouldYield=Gn;N.unstable_wrapCallback=function(e){var a=le;return function(){var t=le;le=a;try{return e.apply(this,arguments)}finally{le=t}}}});var $n=Ze((nm,Xn)=>{"use strict";Xn.exports=jn()});var Zi=Ze(Ae=>{"use strict";var Vf=Je(),Pe=$n();function L(e){for(var a="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ad=new Set,Yt={};function Ga(e,a){Lt(e,a),Lt(e+"Capture",a)}function Lt(e,a){for(Yt[e]=a,e=0;e<a.length;e++)ad.add(a[e])}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Nl=Object.prototype.hasOwnProperty,Wf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Kn={},Qn={};function Gf(e){return Nl.call(Qn,e)?!0:Nl.call(Kn,e)?!1:Wf.test(e)?Qn[e]=!0:(Kn[e]=!0,!1)}function jf(e,a,t,r){if(t!==null&&t.type===0)return!1;switch(typeof a){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Xf(e,a,t,r){if(a===null||typeof a>"u"||jf(e,a,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!a;case 4:return a===!1;case 5:return isNaN(a);case 6:return isNaN(a)||1>a}return!1}function me(e,a,t,r,o,l,u){this.acceptsBooleans=a===2||a===3||a===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=t,this.propertyName=e,this.type=a,this.sanitizeURL=l,this.removeEmptyString=u}var oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){oe[e]=new me(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var a=e[0];oe[a]=new me(a,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){oe[e]=new me(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){oe[e]=new me(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){oe[e]=new me(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){oe[e]=new me(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){oe[e]=new me(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){oe[e]=new me(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){oe[e]=new me(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ru=/[\-:]([a-z])/g;function Fu(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var a=e.replace(Ru,Fu);oe[a]=new me(a,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var a=e.replace(Ru,Fu);oe[a]=new me(a,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var a=e.replace(Ru,Fu);oe[a]=new me(a,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){oe[e]=new me(e,1,!1,e.toLowerCase(),null,!1,!1)});oe.xlinkHref=new me("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){oe[e]=new me(e,1,!1,e.toLowerCase(),null,!0,!0)});function Tu(e,a,t,r){var o=oe.hasOwnProperty(a)?oe[a]:null;(o!==null?o.type!==0:r||!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(Xf(a,t,o,r)&&(t=null),r||o===null?Gf(a)&&(t===null?e.removeAttribute(a):e.setAttribute(a,""+t)):o.mustUseProperty?e[o.propertyName]=t===null?o.type===3?!1:"":t:(a=o.attributeName,r=o.attributeNamespace,t===null?e.removeAttribute(a):(o=o.type,t=o===3||o===4&&t===!0?"":""+t,r?e.setAttributeNS(r,a,t):e.setAttribute(a,t))))}var da=Vf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Or=Symbol.for("react.element"),Ja=Symbol.for("react.portal"),et=Symbol.for("react.fragment"),Bu=Symbol.for("react.strict_mode"),ql=Symbol.for("react.profiler"),td=Symbol.for("react.provider"),rd=Symbol.for("react.context"),Eu=Symbol.for("react.forward_ref"),Hl=Symbol.for("react.suspense"),_l=Symbol.for("react.suspense_list"),Ou=Symbol.for("react.memo"),ca=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var od=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Yn=Symbol.iterator;function Rt(e){return e===null||typeof e!="object"?null:(e=Yn&&e[Yn]||e["@@iterator"],typeof e=="function"?e:null)}var j=Object.assign,hl;function Nt(e){if(hl===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);hl=a&&a[1]||""}return`
`+hl+e}var Ll=!1;function xl(e,a){if(!e||Ll)return"";Ll=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(a)if(a=function(){throw Error()},Object.defineProperty(a.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(a,[])}catch(i){var r=i}Reflect.construct(e,[],a)}else{try{a.call()}catch(i){r=i}e.call(a.prototype)}else{try{throw Error()}catch(i){r=i}e()}}catch(i){if(i&&r&&typeof i.stack=="string"){for(var o=i.stack.split(`
`),l=r.stack.split(`
`),u=o.length-1,n=l.length-1;1<=u&&0<=n&&o[u]!==l[n];)n--;for(;1<=u&&0<=n;u--,n--)if(o[u]!==l[n]){if(u!==1||n!==1)do if(u--,n--,0>n||o[u]!==l[n]){var s=`
`+o[u].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=u&&0<=n);break}}}finally{Ll=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Nt(e):""}function $f(e){switch(e.tag){case 5:return Nt(e.type);case 16:return Nt("Lazy");case 13:return Nt("Suspense");case 19:return Nt("SuspenseList");case 0:case 2:case 15:return e=xl(e.type,!1),e;case 11:return e=xl(e.type.render,!1),e;case 1:return e=xl(e.type,!0),e;default:return""}}function bl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case et:return"Fragment";case Ja:return"Portal";case ql:return"Profiler";case Bu:return"StrictMode";case Hl:return"Suspense";case _l:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case rd:return(e.displayName||"Context")+".Consumer";case td:return(e._context.displayName||"Context")+".Provider";case Eu:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ou:return a=e.displayName||null,a!==null?a:bl(e.type)||"Memo";case ca:a=e._payload,e=e._init;try{return bl(e(a))}catch{}}return null}function Kf(e){var a=e.type;switch(e.tag){case 24:return"Cache";case 9:return(a.displayName||"Context")+".Consumer";case 10:return(a._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=a.render,e=e.displayName||e.name||"",a.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return a;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return bl(a);case 8:return a===Bu?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof a=="function")return a.displayName||a.name||null;if(typeof a=="string")return a}return null}function Pa(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ld(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Qf(e){var a=ld(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,a),r=""+e[a];if(!e.hasOwnProperty(a)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var o=t.get,l=t.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return o.call(this)},set:function(u){r=""+u,l.call(this,u)}}),Object.defineProperty(e,a,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(u){r=""+u},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ur(e){e._valueTracker||(e._valueTracker=Qf(e))}function ud(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),r="";return e&&(r=ld(e)?e.checked?"true":"false":e.value),e=r,e!==t?(a.setValue(e),!0):!1}function fo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Vl(e,a){var t=a.checked;return j({},a,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Zn(e,a){var t=a.defaultValue==null?"":a.defaultValue,r=a.checked!=null?a.checked:a.defaultChecked;t=Pa(a.value!=null?a.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:a.type==="checkbox"||a.type==="radio"?a.checked!=null:a.value!=null}}function nd(e,a){a=a.checked,a!=null&&Tu(e,"checked",a,!1)}function Wl(e,a){nd(e,a);var t=Pa(a.value),r=a.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}a.hasOwnProperty("value")?Gl(e,a.type,t):a.hasOwnProperty("defaultValue")&&Gl(e,a.type,Pa(a.defaultValue)),a.checked==null&&a.defaultChecked!=null&&(e.defaultChecked=!!a.defaultChecked)}function Jn(e,a,t){if(a.hasOwnProperty("value")||a.hasOwnProperty("defaultValue")){var r=a.type;if(!(r!=="submit"&&r!=="reset"||a.value!==void 0&&a.value!==null))return;a=""+e._wrapperState.initialValue,t||a===e.value||(e.value=a),e.defaultValue=a}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Gl(e,a,t){(a!=="number"||fo(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var qt=Array.isArray;function ft(e,a,t,r){if(e=e.options,a){a={};for(var o=0;o<t.length;o++)a["$"+t[o]]=!0;for(t=0;t<e.length;t++)o=a.hasOwnProperty("$"+e[t].value),e[t].selected!==o&&(e[t].selected=o),o&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Pa(t),a=null,o=0;o<e.length;o++){if(e[o].value===t){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}a!==null||e[o].disabled||(a=e[o])}a!==null&&(a.selected=!0)}}function jl(e,a){if(a.dangerouslySetInnerHTML!=null)throw Error(L(91));return j({},a,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function es(e,a){var t=a.value;if(t==null){if(t=a.children,a=a.defaultValue,t!=null){if(a!=null)throw Error(L(92));if(qt(t)){if(1<t.length)throw Error(L(93));t=t[0]}a=t}a==null&&(a=""),t=a}e._wrapperState={initialValue:Pa(t)}}function sd(e,a){var t=Pa(a.value),r=Pa(a.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),a.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function as(e){var a=e.textContent;a===e._wrapperState.initialValue&&a!==""&&a!==null&&(e.value=a)}function dd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xl(e,a){return e==null||e==="http://www.w3.org/1999/xhtml"?dd(a):e==="http://www.w3.org/2000/svg"&&a==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var zr,id=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(a,t,r,o){MSApp.execUnsafeLocalFunction(function(){return e(a,t,r,o)})}:e}(function(e,a){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=a;else{for(zr=zr||document.createElement("div"),zr.innerHTML="<svg>"+a.valueOf().toString()+"</svg>",a=zr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;a.firstChild;)e.appendChild(a.firstChild)}});function Zt(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var bt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yf=["Webkit","ms","Moz","O"];Object.keys(bt).forEach(function(e){Yf.forEach(function(a){a=a+e.charAt(0).toUpperCase()+e.substring(1),bt[a]=bt[e]})});function fd(e,a,t){return a==null||typeof a=="boolean"||a===""?"":t||typeof a!="number"||a===0||bt.hasOwnProperty(e)&&bt[e]?(""+a).trim():a+"px"}function cd(e,a){e=e.style;for(var t in a)if(a.hasOwnProperty(t)){var r=t.indexOf("--")===0,o=fd(t,a[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,o):e[t]=o}}var Zf=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function $l(e,a){if(a){if(Zf[e]&&(a.children!=null||a.dangerouslySetInnerHTML!=null))throw Error(L(137,e));if(a.dangerouslySetInnerHTML!=null){if(a.children!=null)throw Error(L(60));if(typeof a.dangerouslySetInnerHTML!="object"||!("__html"in a.dangerouslySetInnerHTML))throw Error(L(61))}if(a.style!=null&&typeof a.style!="object")throw Error(L(62))}}function Kl(e,a){if(e.indexOf("-")===-1)return typeof a.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ql=null;function Uu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Yl=null,ct=null,pt=null;function ts(e){if(e=hr(e)){if(typeof Yl!="function")throw Error(L(280));var a=e.stateNode;a&&(a=qo(a),Yl(e.stateNode,e.type,a))}}function pd(e){ct?pt?pt.push(e):pt=[e]:ct=e}function md(){if(ct){var e=ct,a=pt;if(pt=ct=null,ts(e),a)for(e=0;e<a.length;e++)ts(a[e])}}function gd(e,a){return e(a)}function hd(){}var Il=!1;function Ld(e,a,t){if(Il)return e(a,t);Il=!0;try{return gd(e,a,t)}finally{Il=!1,(ct!==null||pt!==null)&&(hd(),md())}}function Jt(e,a){var t=e.stateNode;if(t===null)return null;var r=qo(t);if(r===null)return null;t=r[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(L(231,a,typeof t));return t}var Zl=!1;if(la)try{Ya={},Object.defineProperty(Ya,"passive",{get:function(){Zl=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{Zl=!1}var Ya;function Jf(e,a,t,r,o,l,u,n,s){var i=Array.prototype.slice.call(arguments,3);try{a.apply(t,i)}catch(p){this.onError(p)}}var Vt=!1,co=null,po=!1,Jl=null,ec={onError:function(e){Vt=!0,co=e}};function ac(e,a,t,r,o,l,u,n,s){Vt=!1,co=null,Jf.apply(ec,arguments)}function tc(e,a,t,r,o,l,u,n,s){if(ac.apply(this,arguments),Vt){if(Vt){var i=co;Vt=!1,co=null}else throw Error(L(198));po||(po=!0,Jl=i)}}function ja(e){var a=e,t=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,a.flags&4098&&(t=a.return),e=a.return;while(e)}return a.tag===3?t:null}function xd(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function rs(e){if(ja(e)!==e)throw Error(L(188))}function rc(e){var a=e.alternate;if(!a){if(a=ja(e),a===null)throw Error(L(188));return a!==e?null:e}for(var t=e,r=a;;){var o=t.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){t=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===t)return rs(o),e;if(l===r)return rs(o),a;l=l.sibling}throw Error(L(188))}if(t.return!==r.return)t=o,r=l;else{for(var u=!1,n=o.child;n;){if(n===t){u=!0,t=o,r=l;break}if(n===r){u=!0,r=o,t=l;break}n=n.sibling}if(!u){for(n=l.child;n;){if(n===t){u=!0,t=l,r=o;break}if(n===r){u=!0,r=l,t=o;break}n=n.sibling}if(!u)throw Error(L(189))}}if(t.alternate!==r)throw Error(L(190))}if(t.tag!==3)throw Error(L(188));return t.stateNode.current===t?e:a}function Id(e){return e=rc(e),e!==null?vd(e):null}function vd(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var a=vd(e);if(a!==null)return a;e=e.sibling}return null}var Cd=Pe.unstable_scheduleCallback,os=Pe.unstable_cancelCallback,oc=Pe.unstable_shouldYield,lc=Pe.unstable_requestPaint,$=Pe.unstable_now,uc=Pe.unstable_getCurrentPriorityLevel,zu=Pe.unstable_ImmediatePriority,Sd=Pe.unstable_UserBlockingPriority,mo=Pe.unstable_NormalPriority,nc=Pe.unstable_LowPriority,yd=Pe.unstable_IdlePriority,Oo=null,Qe=null;function sc(e){if(Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Oo,e,void 0,(e.current.flags&128)===128)}catch{}}var be=Math.clz32?Math.clz32:fc,dc=Math.log,ic=Math.LN2;function fc(e){return e>>>=0,e===0?32:31-(dc(e)/ic|0)|0}var Nr=64,qr=4194304;function Ht(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function go(e,a){var t=e.pendingLanes;if(t===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,u=t&268435455;if(u!==0){var n=u&~o;n!==0?r=Ht(n):(l&=u,l!==0&&(r=Ht(l)))}else u=t&~o,u!==0?r=Ht(u):l!==0&&(r=Ht(l));if(r===0)return 0;if(a!==0&&a!==r&&!(a&o)&&(o=r&-r,l=a&-a,o>=l||o===16&&(l&4194240)!==0))return a;if(r&4&&(r|=t&16),a=e.entangledLanes,a!==0)for(e=e.entanglements,a&=r;0<a;)t=31-be(a),o=1<<t,r|=e[t],a&=~o;return r}function cc(e,a){switch(e){case 1:case 2:case 4:return a+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pc(e,a){for(var t=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var u=31-be(l),n=1<<u,s=o[u];s===-1?(!(n&t)||n&r)&&(o[u]=cc(n,a)):s<=a&&(e.expiredLanes|=n),l&=~n}}function eu(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function wd(){var e=Nr;return Nr<<=1,!(Nr&4194240)&&(Nr=64),e}function vl(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function mr(e,a,t){e.pendingLanes|=a,a!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,a=31-be(a),e[a]=t}function mc(e,a){var t=e.pendingLanes&~a;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=a,e.mutableReadLanes&=a,e.entangledLanes&=a,a=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var o=31-be(t),l=1<<o;a[o]=0,r[o]=-1,e[o]=-1,t&=~l}}function Nu(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var r=31-be(t),o=1<<r;o&a|e[r]&a&&(e[r]|=a),t&=~o}}var U=0;function kd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Pd,qu,Dd,Ad,Md,au=!1,Hr=[],xa=null,Ia=null,va=null,er=new Map,ar=new Map,ma=[],gc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ls(e,a){switch(e){case"focusin":case"focusout":xa=null;break;case"dragenter":case"dragleave":Ia=null;break;case"mouseover":case"mouseout":va=null;break;case"pointerover":case"pointerout":er.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":ar.delete(a.pointerId)}}function Ft(e,a,t,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:a,domEventName:t,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},a!==null&&(a=hr(a),a!==null&&qu(a)),e):(e.eventSystemFlags|=r,a=e.targetContainers,o!==null&&a.indexOf(o)===-1&&a.push(o),e)}function hc(e,a,t,r,o){switch(a){case"focusin":return xa=Ft(xa,e,a,t,r,o),!0;case"dragenter":return Ia=Ft(Ia,e,a,t,r,o),!0;case"mouseover":return va=Ft(va,e,a,t,r,o),!0;case"pointerover":var l=o.pointerId;return er.set(l,Ft(er.get(l)||null,e,a,t,r,o)),!0;case"gotpointercapture":return l=o.pointerId,ar.set(l,Ft(ar.get(l)||null,e,a,t,r,o)),!0}return!1}function Rd(e){var a=Oa(e.target);if(a!==null){var t=ja(a);if(t!==null){if(a=t.tag,a===13){if(a=xd(t),a!==null){e.blockedOn=a,Md(e.priority,function(){Dd(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function eo(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=tu(e.domEventName,e.eventSystemFlags,a[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Ql=r,t.target.dispatchEvent(r),Ql=null}else return a=hr(t),a!==null&&qu(a),e.blockedOn=t,!1;a.shift()}return!0}function us(e,a,t){eo(e)&&t.delete(a)}function Lc(){au=!1,xa!==null&&eo(xa)&&(xa=null),Ia!==null&&eo(Ia)&&(Ia=null),va!==null&&eo(va)&&(va=null),er.forEach(us),ar.forEach(us)}function Tt(e,a){e.blockedOn===a&&(e.blockedOn=null,au||(au=!0,Pe.unstable_scheduleCallback(Pe.unstable_NormalPriority,Lc)))}function tr(e){function a(o){return Tt(o,e)}if(0<Hr.length){Tt(Hr[0],e);for(var t=1;t<Hr.length;t++){var r=Hr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(xa!==null&&Tt(xa,e),Ia!==null&&Tt(Ia,e),va!==null&&Tt(va,e),er.forEach(a),ar.forEach(a),t=0;t<ma.length;t++)r=ma[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<ma.length&&(t=ma[0],t.blockedOn===null);)Rd(t),t.blockedOn===null&&ma.shift()}var mt=da.ReactCurrentBatchConfig,ho=!0;function xc(e,a,t,r){var o=U,l=mt.transition;mt.transition=null;try{U=1,Hu(e,a,t,r)}finally{U=o,mt.transition=l}}function Ic(e,a,t,r){var o=U,l=mt.transition;mt.transition=null;try{U=4,Hu(e,a,t,r)}finally{U=o,mt.transition=l}}function Hu(e,a,t,r){if(ho){var o=tu(e,a,t,r);if(o===null)Dl(e,a,r,Lo,t),ls(e,r);else if(hc(o,e,a,t,r))r.stopPropagation();else if(ls(e,r),a&4&&-1<gc.indexOf(e)){for(;o!==null;){var l=hr(o);if(l!==null&&Pd(l),l=tu(e,a,t,r),l===null&&Dl(e,a,r,Lo,t),l===o)break;o=l}o!==null&&r.stopPropagation()}else Dl(e,a,r,null,t)}}var Lo=null;function tu(e,a,t,r){if(Lo=null,e=Uu(r),e=Oa(e),e!==null)if(a=ja(e),a===null)e=null;else if(t=a.tag,t===13){if(e=xd(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null);return Lo=e,null}function Fd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uc()){case zu:return 1;case Sd:return 4;case mo:case nc:return 16;case yd:return 536870912;default:return 16}default:return 16}}var ha=null,_u=null,ao=null;function Td(){if(ao)return ao;var e,a=_u,t=a.length,r,o="value"in ha?ha.value:ha.textContent,l=o.length;for(e=0;e<t&&a[e]===o[e];e++);var u=t-e;for(r=1;r<=u&&a[t-r]===o[l-r];r++);return ao=o.slice(e,1<r?1-r:void 0)}function to(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function _r(){return!0}function ns(){return!1}function De(e){function a(t,r,o,l,u){this._reactName=t,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var n in e)e.hasOwnProperty(n)&&(t=e[n],this[n]=t?t(l):l[n]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?_r:ns,this.isPropagationStopped=ns,this}return j(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=_r)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=_r)},persist:function(){},isPersistent:_r}),a}var wt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bu=De(wt),gr=j({},wt,{view:0,detail:0}),vc=De(gr),Cl,Sl,Bt,Uo=j({},gr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Bt&&(Bt&&e.type==="mousemove"?(Cl=e.screenX-Bt.screenX,Sl=e.screenY-Bt.screenY):Sl=Cl=0,Bt=e),Cl)},movementY:function(e){return"movementY"in e?e.movementY:Sl}}),ss=De(Uo),Cc=j({},Uo,{dataTransfer:0}),Sc=De(Cc),yc=j({},gr,{relatedTarget:0}),yl=De(yc),wc=j({},wt,{animationName:0,elapsedTime:0,pseudoElement:0}),kc=De(wc),Pc=j({},wt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Dc=De(Pc),Ac=j({},wt,{data:0}),ds=De(Ac),Mc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tc(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Fc[e])?!!a[e]:!1}function Vu(){return Tc}var Bc=j({},gr,{key:function(e){if(e.key){var a=Mc[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=to(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Rc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vu,charCode:function(e){return e.type==="keypress"?to(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?to(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ec=De(Bc),Oc=j({},Uo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),is=De(Oc),Uc=j({},gr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vu}),zc=De(Uc),Nc=j({},wt,{propertyName:0,elapsedTime:0,pseudoElement:0}),qc=De(Nc),Hc=j({},Uo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_c=De(Hc),bc=[9,13,27,32],Wu=la&&"CompositionEvent"in window,Wt=null;la&&"documentMode"in document&&(Wt=document.documentMode);var Vc=la&&"TextEvent"in window&&!Wt,Bd=la&&(!Wu||Wt&&8<Wt&&11>=Wt),fs=" ",cs=!1;function Ed(e,a){switch(e){case"keyup":return bc.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Od(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var at=!1;function Wc(e,a){switch(e){case"compositionend":return Od(a);case"keypress":return a.which!==32?null:(cs=!0,fs);case"textInput":return e=a.data,e===fs&&cs?null:e;default:return null}}function Gc(e,a){if(at)return e==="compositionend"||!Wu&&Ed(e,a)?(e=Td(),ao=_u=ha=null,at=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return Bd&&a.locale!=="ko"?null:a.data;default:return null}}var jc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ps(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!jc[e.type]:a==="textarea"}function Ud(e,a,t,r){pd(r),a=xo(a,"onChange"),0<a.length&&(t=new bu("onChange","change",null,t,r),e.push({event:t,listeners:a}))}var Gt=null,rr=null;function Xc(e){Xd(e,0)}function zo(e){var a=ot(e);if(ud(a))return e}function $c(e,a){if(e==="change")return a}var zd=!1;la&&(la?(Vr="oninput"in document,Vr||(wl=document.createElement("div"),wl.setAttribute("oninput","return;"),Vr=typeof wl.oninput=="function"),br=Vr):br=!1,zd=br&&(!document.documentMode||9<document.documentMode));var br,Vr,wl;function ms(){Gt&&(Gt.detachEvent("onpropertychange",Nd),rr=Gt=null)}function Nd(e){if(e.propertyName==="value"&&zo(rr)){var a=[];Ud(a,rr,e,Uu(e)),Ld(Xc,a)}}function Kc(e,a,t){e==="focusin"?(ms(),Gt=a,rr=t,Gt.attachEvent("onpropertychange",Nd)):e==="focusout"&&ms()}function Qc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zo(rr)}function Yc(e,a){if(e==="click")return zo(a)}function Zc(e,a){if(e==="input"||e==="change")return zo(a)}function Jc(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var We=typeof Object.is=="function"?Object.is:Jc;function or(e,a){if(We(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),r=Object.keys(a);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var o=t[r];if(!Nl.call(a,o)||!We(e[o],a[o]))return!1}return!0}function gs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function hs(e,a){var t=gs(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=a&&r>=a)return{node:t,offset:a-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=gs(t)}}function qd(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?qd(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Hd(){for(var e=window,a=fo();a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=fo(e.document)}return a}function Gu(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}function ep(e){var a=Hd(),t=e.focusedElem,r=e.selectionRange;if(a!==t&&t&&t.ownerDocument&&qd(t.ownerDocument.documentElement,t)){if(r!==null&&Gu(t)){if(a=r.start,e=r.end,e===void 0&&(e=a),"selectionStart"in t)t.selectionStart=a,t.selectionEnd=Math.min(e,t.value.length);else if(e=(a=t.ownerDocument||document)&&a.defaultView||window,e.getSelection){e=e.getSelection();var o=t.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=hs(t,l);var u=hs(t,r);o&&u&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(a=a.createRange(),a.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(a),e.extend(u.node,u.offset)):(a.setEnd(u.node,u.offset),e.addRange(a)))}}for(a=[],e=t;e=e.parentNode;)e.nodeType===1&&a.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<a.length;t++)e=a[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ap=la&&"documentMode"in document&&11>=document.documentMode,tt=null,ru=null,jt=null,ou=!1;function Ls(e,a,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ou||tt==null||tt!==fo(r)||(r=tt,"selectionStart"in r&&Gu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jt&&or(jt,r)||(jt=r,r=xo(ru,"onSelect"),0<r.length&&(a=new bu("onSelect","select",null,a,t),e.push({event:a,listeners:r}),a.target=tt)))}function Wr(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var rt={animationend:Wr("Animation","AnimationEnd"),animationiteration:Wr("Animation","AnimationIteration"),animationstart:Wr("Animation","AnimationStart"),transitionend:Wr("Transition","TransitionEnd")},kl={},_d={};la&&(_d=document.createElement("div").style,"AnimationEvent"in window||(delete rt.animationend.animation,delete rt.animationiteration.animation,delete rt.animationstart.animation),"TransitionEvent"in window||delete rt.transitionend.transition);function No(e){if(kl[e])return kl[e];if(!rt[e])return e;var a=rt[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in _d)return kl[e]=a[t];return e}var bd=No("animationend"),Vd=No("animationiteration"),Wd=No("animationstart"),Gd=No("transitionend"),jd=new Map,xs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Aa(e,a){jd.set(e,a),Ga(a,[e])}for(Gr=0;Gr<xs.length;Gr++)jr=xs[Gr],Is=jr.toLowerCase(),vs=jr[0].toUpperCase()+jr.slice(1),Aa(Is,"on"+vs);var jr,Is,vs,Gr;Aa(bd,"onAnimationEnd");Aa(Vd,"onAnimationIteration");Aa(Wd,"onAnimationStart");Aa("dblclick","onDoubleClick");Aa("focusin","onFocus");Aa("focusout","onBlur");Aa(Gd,"onTransitionEnd");Lt("onMouseEnter",["mouseout","mouseover"]);Lt("onMouseLeave",["mouseout","mouseover"]);Lt("onPointerEnter",["pointerout","pointerover"]);Lt("onPointerLeave",["pointerout","pointerover"]);Ga("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ga("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ga("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ga("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ga("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ga("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _t="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tp=new Set("cancel close invalid load scroll toggle".split(" ").concat(_t));function Cs(e,a,t){var r=e.type||"unknown-event";e.currentTarget=t,tc(r,a,void 0,e),e.currentTarget=null}function Xd(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],o=r.event;r=r.listeners;e:{var l=void 0;if(a)for(var u=r.length-1;0<=u;u--){var n=r[u],s=n.instance,i=n.currentTarget;if(n=n.listener,s!==l&&o.isPropagationStopped())break e;Cs(o,n,i),l=s}else for(u=0;u<r.length;u++){if(n=r[u],s=n.instance,i=n.currentTarget,n=n.listener,s!==l&&o.isPropagationStopped())break e;Cs(o,n,i),l=s}}}if(po)throw e=Jl,po=!1,Jl=null,e}function H(e,a){var t=a[du];t===void 0&&(t=a[du]=new Set);var r=e+"__bubble";t.has(r)||($d(a,e,2,!1),t.add(r))}function Pl(e,a,t){var r=0;a&&(r|=4),$d(t,e,r,a)}var Xr="_reactListening"+Math.random().toString(36).slice(2);function lr(e){if(!e[Xr]){e[Xr]=!0,ad.forEach(function(t){t!=="selectionchange"&&(tp.has(t)||Pl(t,!1,e),Pl(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Xr]||(a[Xr]=!0,Pl("selectionchange",!1,a))}}function $d(e,a,t,r){switch(Fd(a)){case 1:var o=xc;break;case 4:o=Ic;break;default:o=Hu}t=o.bind(null,a,t,e),o=void 0,!Zl||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(a,t,{capture:!0,passive:o}):e.addEventListener(a,t,!0):o!==void 0?e.addEventListener(a,t,{passive:o}):e.addEventListener(a,t,!1)}function Dl(e,a,t,r,o){var l=r;if(!(a&1)&&!(a&2)&&r!==null)e:for(;;){if(r===null)return;var u=r.tag;if(u===3||u===4){var n=r.stateNode.containerInfo;if(n===o||n.nodeType===8&&n.parentNode===o)break;if(u===4)for(u=r.return;u!==null;){var s=u.tag;if((s===3||s===4)&&(s=u.stateNode.containerInfo,s===o||s.nodeType===8&&s.parentNode===o))return;u=u.return}for(;n!==null;){if(u=Oa(n),u===null)return;if(s=u.tag,s===5||s===6){r=l=u;continue e}n=n.parentNode}}r=r.return}Ld(function(){var i=l,p=Uu(t),g=[];e:{var m=jd.get(e);if(m!==void 0){var x=bu,C=e;switch(e){case"keypress":if(to(t)===0)break e;case"keydown":case"keyup":x=Ec;break;case"focusin":C="focus",x=yl;break;case"focusout":C="blur",x=yl;break;case"beforeblur":case"afterblur":x=yl;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=ss;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Sc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=zc;break;case bd:case Vd:case Wd:x=kc;break;case Gd:x=qc;break;case"scroll":x=vc;break;case"wheel":x=_c;break;case"copy":case"cut":case"paste":x=Dc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=is}var v=(a&4)!==0,z=!v&&e==="scroll",f=v?m!==null?m+"Capture":null:m;v=[];for(var d=i,c;d!==null;){c=d;var h=c.stateNode;if(c.tag===5&&h!==null&&(c=h,f!==null&&(h=Jt(d,f),h!=null&&v.push(ur(d,h,c)))),z)break;d=d.return}0<v.length&&(m=new x(m,C,null,t,p),g.push({event:m,listeners:v}))}}if(!(a&7)){e:{if(m=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",m&&t!==Ql&&(C=t.relatedTarget||t.fromElement)&&(Oa(C)||C[ua]))break e;if((x||m)&&(m=p.window===p?p:(m=p.ownerDocument)?m.defaultView||m.parentWindow:window,x?(C=t.relatedTarget||t.toElement,x=i,C=C?Oa(C):null,C!==null&&(z=ja(C),C!==z||C.tag!==5&&C.tag!==6)&&(C=null)):(x=null,C=i),x!==C)){if(v=ss,h="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(v=is,h="onPointerLeave",f="onPointerEnter",d="pointer"),z=x==null?m:ot(x),c=C==null?m:ot(C),m=new v(h,d+"leave",x,t,p),m.target=z,m.relatedTarget=c,h=null,Oa(p)===i&&(v=new v(f,d+"enter",C,t,p),v.target=c,v.relatedTarget=z,h=v),z=h,x&&C)a:{for(v=x,f=C,d=0,c=v;c;c=Za(c))d++;for(c=0,h=f;h;h=Za(h))c++;for(;0<d-c;)v=Za(v),d--;for(;0<c-d;)f=Za(f),c--;for(;d--;){if(v===f||f!==null&&v===f.alternate)break a;v=Za(v),f=Za(f)}v=null}else v=null;x!==null&&Ss(g,m,x,v,!1),C!==null&&z!==null&&Ss(g,z,C,v,!0)}}e:{if(m=i?ot(i):window,x=m.nodeName&&m.nodeName.toLowerCase(),x==="select"||x==="input"&&m.type==="file")var S=$c;else if(ps(m))if(zd)S=Zc;else{S=Qc;var w=Kc}else(x=m.nodeName)&&x.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(S=Yc);if(S&&(S=S(e,i))){Ud(g,S,t,p);break e}w&&w(e,m,i),e==="focusout"&&(w=m._wrapperState)&&w.controlled&&m.type==="number"&&Gl(m,"number",m.value)}switch(w=i?ot(i):window,e){case"focusin":(ps(w)||w.contentEditable==="true")&&(tt=w,ru=i,jt=null);break;case"focusout":jt=ru=tt=null;break;case"mousedown":ou=!0;break;case"contextmenu":case"mouseup":case"dragend":ou=!1,Ls(g,t,p);break;case"selectionchange":if(ap)break;case"keydown":case"keyup":Ls(g,t,p)}var k;if(Wu)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else at?Ed(e,t)&&(I="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(I="onCompositionStart");I&&(Bd&&t.locale!=="ko"&&(at||I!=="onCompositionStart"?I==="onCompositionEnd"&&at&&(k=Td()):(ha=p,_u="value"in ha?ha.value:ha.textContent,at=!0)),w=xo(i,I),0<w.length&&(I=new ds(I,e,null,t,p),g.push({event:I,listeners:w}),k?I.data=k:(k=Od(t),k!==null&&(I.data=k)))),(k=Vc?Wc(e,t):Gc(e,t))&&(i=xo(i,"onBeforeInput"),0<i.length&&(p=new ds("onBeforeInput","beforeinput",null,t,p),g.push({event:p,listeners:i}),p.data=k))}Xd(g,a)})}function ur(e,a,t){return{instance:e,listener:a,currentTarget:t}}function xo(e,a){for(var t=a+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=Jt(e,t),l!=null&&r.unshift(ur(e,l,o)),l=Jt(e,a),l!=null&&r.push(ur(e,l,o))),e=e.return}return r}function Za(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ss(e,a,t,r,o){for(var l=a._reactName,u=[];t!==null&&t!==r;){var n=t,s=n.alternate,i=n.stateNode;if(s!==null&&s===r)break;n.tag===5&&i!==null&&(n=i,o?(s=Jt(t,l),s!=null&&u.unshift(ur(t,s,n))):o||(s=Jt(t,l),s!=null&&u.push(ur(t,s,n)))),t=t.return}u.length!==0&&e.push({event:a,listeners:u})}var rp=/\r\n?/g,op=/\u0000|\uFFFD/g;function ys(e){return(typeof e=="string"?e:""+e).replace(rp,`
`).replace(op,"")}function $r(e,a,t){if(a=ys(a),ys(e)!==a&&t)throw Error(L(425))}function Io(){}var lu=null,uu=null;function nu(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var su=typeof setTimeout=="function"?setTimeout:void 0,lp=typeof clearTimeout=="function"?clearTimeout:void 0,ws=typeof Promise=="function"?Promise:void 0,up=typeof queueMicrotask=="function"?queueMicrotask:typeof ws<"u"?function(e){return ws.resolve(null).then(e).catch(np)}:su;function np(e){setTimeout(function(){throw e})}function Al(e,a){var t=a,r=0;do{var o=t.nextSibling;if(e.removeChild(t),o&&o.nodeType===8)if(t=o.data,t==="/$"){if(r===0){e.removeChild(o),tr(a);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=o}while(t);tr(a)}function Ca(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?")break;if(a==="/$")return null}}return e}function ks(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(a===0)return e;a--}else t==="/$"&&a++}e=e.previousSibling}return null}var kt=Math.random().toString(36).slice(2),Ke="__reactFiber$"+kt,nr="__reactProps$"+kt,ua="__reactContainer$"+kt,du="__reactEvents$"+kt,sp="__reactListeners$"+kt,dp="__reactHandles$"+kt;function Oa(e){var a=e[Ke];if(a)return a;for(var t=e.parentNode;t;){if(a=t[ua]||t[Ke]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=ks(e);e!==null;){if(t=e[Ke])return t;e=ks(e)}return a}e=t,t=e.parentNode}return null}function hr(e){return e=e[Ke]||e[ua],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ot(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(L(33))}function qo(e){return e[nr]||null}var iu=[],lt=-1;function Ma(e){return{current:e}}function _(e){0>lt||(e.current=iu[lt],iu[lt]=null,lt--)}function q(e,a){lt++,iu[lt]=e.current,e.current=a}var Da={},de=Ma(Da),Ie=Ma(!1),Ha=Da;function xt(e,a){var t=e.type.contextTypes;if(!t)return Da;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===a)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in t)o[l]=a[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=o),o}function ve(e){return e=e.childContextTypes,e!=null}function vo(){_(Ie),_(de)}function Ps(e,a,t){if(de.current!==Da)throw Error(L(168));q(de,a),q(Ie,t)}function Kd(e,a,t){var r=e.stateNode;if(a=a.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var o in r)if(!(o in a))throw Error(L(108,Kf(e)||"Unknown",o));return j({},t,r)}function Co(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Da,Ha=de.current,q(de,e),q(Ie,Ie.current),!0}function Ds(e,a,t){var r=e.stateNode;if(!r)throw Error(L(169));t?(e=Kd(e,a,Ha),r.__reactInternalMemoizedMergedChildContext=e,_(Ie),_(de),q(de,e)):_(Ie),q(Ie,t)}var aa=null,Ho=!1,Ml=!1;function Qd(e){aa===null?aa=[e]:aa.push(e)}function ip(e){Ho=!0,Qd(e)}function Ra(){if(!Ml&&aa!==null){Ml=!0;var e=0,a=U;try{var t=aa;for(U=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}aa=null,Ho=!1}catch(o){throw aa!==null&&(aa=aa.slice(e+1)),Cd(zu,Ra),o}finally{U=a,Ml=!1}}return null}var ut=[],nt=0,So=null,yo=0,Re=[],Fe=0,_a=null,ta=1,ra="";function Ba(e,a){ut[nt++]=yo,ut[nt++]=So,So=e,yo=a}function Yd(e,a,t){Re[Fe++]=ta,Re[Fe++]=ra,Re[Fe++]=_a,_a=e;var r=ta;e=ra;var o=32-be(r)-1;r&=~(1<<o),t+=1;var l=32-be(a)+o;if(30<l){var u=o-o%5;l=(r&(1<<u)-1).toString(32),r>>=u,o-=u,ta=1<<32-be(a)+o|t<<o|r,ra=l+e}else ta=1<<l|t<<o|r,ra=e}function ju(e){e.return!==null&&(Ba(e,1),Yd(e,1,0))}function Xu(e){for(;e===So;)So=ut[--nt],ut[nt]=null,yo=ut[--nt],ut[nt]=null;for(;e===_a;)_a=Re[--Fe],Re[Fe]=null,ra=Re[--Fe],Re[Fe]=null,ta=Re[--Fe],Re[Fe]=null}var ke=null,we=null,b=!1,_e=null;function Zd(e,a){var t=Te(5,null,null,0);t.elementType="DELETED",t.stateNode=a,t.return=e,a=e.deletions,a===null?(e.deletions=[t],e.flags|=16):a.push(t)}function As(e,a){switch(e.tag){case 5:var t=e.type;return a=a.nodeType!==1||t.toLowerCase()!==a.nodeName.toLowerCase()?null:a,a!==null?(e.stateNode=a,ke=e,we=Ca(a.firstChild),!0):!1;case 6:return a=e.pendingProps===""||a.nodeType!==3?null:a,a!==null?(e.stateNode=a,ke=e,we=null,!0):!1;case 13:return a=a.nodeType!==8?null:a,a!==null?(t=_a!==null?{id:ta,overflow:ra}:null,e.memoizedState={dehydrated:a,treeContext:t,retryLane:1073741824},t=Te(18,null,null,0),t.stateNode=a,t.return=e,e.child=t,ke=e,we=null,!0):!1;default:return!1}}function fu(e){return(e.mode&1)!==0&&(e.flags&128)===0}function cu(e){if(b){var a=we;if(a){var t=a;if(!As(e,a)){if(fu(e))throw Error(L(418));a=Ca(t.nextSibling);var r=ke;a&&As(e,a)?Zd(r,t):(e.flags=e.flags&-4097|2,b=!1,ke=e)}}else{if(fu(e))throw Error(L(418));e.flags=e.flags&-4097|2,b=!1,ke=e}}}function Ms(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ke=e}function Kr(e){if(e!==ke)return!1;if(!b)return Ms(e),b=!0,!1;var a;if((a=e.tag!==3)&&!(a=e.tag!==5)&&(a=e.type,a=a!=="head"&&a!=="body"&&!nu(e.type,e.memoizedProps)),a&&(a=we)){if(fu(e))throw Jd(),Error(L(418));for(;a;)Zd(e,a),a=Ca(a.nextSibling)}if(Ms(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(L(317));e:{for(e=e.nextSibling,a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(a===0){we=Ca(e.nextSibling);break e}a--}else t!=="$"&&t!=="$!"&&t!=="$?"||a++}e=e.nextSibling}we=null}}else we=ke?Ca(e.stateNode.nextSibling):null;return!0}function Jd(){for(var e=we;e;)e=Ca(e.nextSibling)}function It(){we=ke=null,b=!1}function $u(e){_e===null?_e=[e]:_e.push(e)}var fp=da.ReactCurrentBatchConfig;function Et(e,a,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(L(309));var r=t.stateNode}if(!r)throw Error(L(147,e));var o=r,l=""+e;return a!==null&&a.ref!==null&&typeof a.ref=="function"&&a.ref._stringRef===l?a.ref:(a=function(u){var n=o.refs;u===null?delete n[l]:n[l]=u},a._stringRef=l,a)}if(typeof e!="string")throw Error(L(284));if(!t._owner)throw Error(L(290,e))}return e}function Qr(e,a){throw e=Object.prototype.toString.call(a),Error(L(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e))}function Rs(e){var a=e._init;return a(e._payload)}function ei(e){function a(f,d){if(e){var c=f.deletions;c===null?(f.deletions=[d],f.flags|=16):c.push(d)}}function t(f,d){if(!e)return null;for(;d!==null;)a(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function o(f,d){return f=ka(f,d),f.index=0,f.sibling=null,f}function l(f,d,c){return f.index=c,e?(c=f.alternate,c!==null?(c=c.index,c<d?(f.flags|=2,d):c):(f.flags|=2,d)):(f.flags|=1048576,d)}function u(f){return e&&f.alternate===null&&(f.flags|=2),f}function n(f,d,c,h){return d===null||d.tag!==6?(d=Ul(c,f.mode,h),d.return=f,d):(d=o(d,c),d.return=f,d)}function s(f,d,c,h){var S=c.type;return S===et?p(f,d,c.props.children,h,c.key):d!==null&&(d.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ca&&Rs(S)===d.type)?(h=o(d,c.props),h.ref=Et(f,d,c),h.return=f,h):(h=io(c.type,c.key,c.props,null,f.mode,h),h.ref=Et(f,d,c),h.return=f,h)}function i(f,d,c,h){return d===null||d.tag!==4||d.stateNode.containerInfo!==c.containerInfo||d.stateNode.implementation!==c.implementation?(d=zl(c,f.mode,h),d.return=f,d):(d=o(d,c.children||[]),d.return=f,d)}function p(f,d,c,h,S){return d===null||d.tag!==7?(d=qa(c,f.mode,h,S),d.return=f,d):(d=o(d,c),d.return=f,d)}function g(f,d,c){if(typeof d=="string"&&d!==""||typeof d=="number")return d=Ul(""+d,f.mode,c),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Or:return c=io(d.type,d.key,d.props,null,f.mode,c),c.ref=Et(f,null,d),c.return=f,c;case Ja:return d=zl(d,f.mode,c),d.return=f,d;case ca:var h=d._init;return g(f,h(d._payload),c)}if(qt(d)||Rt(d))return d=qa(d,f.mode,c,null),d.return=f,d;Qr(f,d)}return null}function m(f,d,c,h){var S=d!==null?d.key:null;if(typeof c=="string"&&c!==""||typeof c=="number")return S!==null?null:n(f,d,""+c,h);if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Or:return c.key===S?s(f,d,c,h):null;case Ja:return c.key===S?i(f,d,c,h):null;case ca:return S=c._init,m(f,d,S(c._payload),h)}if(qt(c)||Rt(c))return S!==null?null:p(f,d,c,h,null);Qr(f,c)}return null}function x(f,d,c,h,S){if(typeof h=="string"&&h!==""||typeof h=="number")return f=f.get(c)||null,n(d,f,""+h,S);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Or:return f=f.get(h.key===null?c:h.key)||null,s(d,f,h,S);case Ja:return f=f.get(h.key===null?c:h.key)||null,i(d,f,h,S);case ca:var w=h._init;return x(f,d,c,w(h._payload),S)}if(qt(h)||Rt(h))return f=f.get(c)||null,p(d,f,h,S,null);Qr(d,h)}return null}function C(f,d,c,h){for(var S=null,w=null,k=d,I=d=0,R=null;k!==null&&I<c.length;I++){k.index>I?(R=k,k=null):R=k.sibling;var P=m(f,k,c[I],h);if(P===null){k===null&&(k=R);break}e&&k&&P.alternate===null&&a(f,k),d=l(P,d,I),w===null?S=P:w.sibling=P,w=P,k=R}if(I===c.length)return t(f,k),b&&Ba(f,I),S;if(k===null){for(;I<c.length;I++)k=g(f,c[I],h),k!==null&&(d=l(k,d,I),w===null?S=k:w.sibling=k,w=k);return b&&Ba(f,I),S}for(k=r(f,k);I<c.length;I++)R=x(k,f,I,c[I],h),R!==null&&(e&&R.alternate!==null&&k.delete(R.key===null?I:R.key),d=l(R,d,I),w===null?S=R:w.sibling=R,w=R);return e&&k.forEach(function(ie){return a(f,ie)}),b&&Ba(f,I),S}function v(f,d,c,h){var S=Rt(c);if(typeof S!="function")throw Error(L(150));if(c=S.call(c),c==null)throw Error(L(151));for(var w=S=null,k=d,I=d=0,R=null,P=c.next();k!==null&&!P.done;I++,P=c.next()){k.index>I?(R=k,k=null):R=k.sibling;var ie=m(f,k,P.value,h);if(ie===null){k===null&&(k=R);break}e&&k&&ie.alternate===null&&a(f,k),d=l(ie,d,I),w===null?S=ie:w.sibling=ie,w=ie,k=R}if(P.done)return t(f,k),b&&Ba(f,I),S;if(k===null){for(;!P.done;I++,P=c.next())P=g(f,P.value,h),P!==null&&(d=l(P,d,I),w===null?S=P:w.sibling=P,w=P);return b&&Ba(f,I),S}for(k=r(f,k);!P.done;I++,P=c.next())P=x(k,f,I,P.value,h),P!==null&&(e&&P.alternate!==null&&k.delete(P.key===null?I:P.key),d=l(P,d,I),w===null?S=P:w.sibling=P,w=P);return e&&k.forEach(function(F){return a(f,F)}),b&&Ba(f,I),S}function z(f,d,c,h){if(typeof c=="object"&&c!==null&&c.type===et&&c.key===null&&(c=c.props.children),typeof c=="object"&&c!==null){switch(c.$$typeof){case Or:e:{for(var S=c.key,w=d;w!==null;){if(w.key===S){if(S=c.type,S===et){if(w.tag===7){t(f,w.sibling),d=o(w,c.props.children),d.return=f,f=d;break e}}else if(w.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ca&&Rs(S)===w.type){t(f,w.sibling),d=o(w,c.props),d.ref=Et(f,w,c),d.return=f,f=d;break e}t(f,w);break}else a(f,w);w=w.sibling}c.type===et?(d=qa(c.props.children,f.mode,h,c.key),d.return=f,f=d):(h=io(c.type,c.key,c.props,null,f.mode,h),h.ref=Et(f,d,c),h.return=f,f=h)}return u(f);case Ja:e:{for(w=c.key;d!==null;){if(d.key===w)if(d.tag===4&&d.stateNode.containerInfo===c.containerInfo&&d.stateNode.implementation===c.implementation){t(f,d.sibling),d=o(d,c.children||[]),d.return=f,f=d;break e}else{t(f,d);break}else a(f,d);d=d.sibling}d=zl(c,f.mode,h),d.return=f,f=d}return u(f);case ca:return w=c._init,z(f,d,w(c._payload),h)}if(qt(c))return C(f,d,c,h);if(Rt(c))return v(f,d,c,h);Qr(f,c)}return typeof c=="string"&&c!==""||typeof c=="number"?(c=""+c,d!==null&&d.tag===6?(t(f,d.sibling),d=o(d,c),d.return=f,f=d):(t(f,d),d=Ul(c,f.mode,h),d.return=f,f=d),u(f)):t(f,d)}return z}var vt=ei(!0),ai=ei(!1),wo=Ma(null),ko=null,st=null,Ku=null;function Qu(){Ku=st=ko=null}function Yu(e){var a=wo.current;_(wo),e._currentValue=a}function pu(e,a,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,r!==null&&(r.childLanes|=a)):r!==null&&(r.childLanes&a)!==a&&(r.childLanes|=a),e===t)break;e=e.return}}function gt(e,a){ko=e,Ku=st=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&a&&(xe=!0),e.firstContext=null)}function Ee(e){var a=e._currentValue;if(Ku!==e)if(e={context:e,memoizedValue:a,next:null},st===null){if(ko===null)throw Error(L(308));st=e,ko.dependencies={lanes:0,firstContext:e}}else st=st.next=e;return a}var Ua=null;function Zu(e){Ua===null?Ua=[e]:Ua.push(e)}function ti(e,a,t,r){var o=a.interleaved;return o===null?(t.next=t,Zu(a)):(t.next=o.next,o.next=t),a.interleaved=t,na(e,r)}function na(e,a){e.lanes|=a;var t=e.alternate;for(t!==null&&(t.lanes|=a),t=e,e=e.return;e!==null;)e.childLanes|=a,t=e.alternate,t!==null&&(t.childLanes|=a),t=e,e=e.return;return t.tag===3?t.stateNode:null}var pa=!1;function Ju(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ri(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function oa(e,a){return{eventTime:e,lane:a,tag:0,payload:null,callback:null,next:null}}function Sa(e,a,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,E&2){var o=r.pending;return o===null?a.next=a:(a.next=o.next,o.next=a),r.pending=a,na(e,t)}return o=r.interleaved,o===null?(a.next=a,Zu(r)):(a.next=o.next,o.next=a),r.interleaved=a,na(e,t)}function ro(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194240)!==0)){var r=a.lanes;r&=e.pendingLanes,t|=r,a.lanes=t,Nu(e,t)}}function Fs(e,a){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var o=null,l=null;if(t=t.firstBaseUpdate,t!==null){do{var u={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};l===null?o=l=u:l=l.next=u,t=t.next}while(t!==null);l===null?o=l=a:l=l.next=a}else o=l=a;t={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}function Po(e,a,t,r){var o=e.updateQueue;pa=!1;var l=o.firstBaseUpdate,u=o.lastBaseUpdate,n=o.shared.pending;if(n!==null){o.shared.pending=null;var s=n,i=s.next;s.next=null,u===null?l=i:u.next=i,u=s;var p=e.alternate;p!==null&&(p=p.updateQueue,n=p.lastBaseUpdate,n!==u&&(n===null?p.firstBaseUpdate=i:n.next=i,p.lastBaseUpdate=s))}if(l!==null){var g=o.baseState;u=0,p=i=s=null,n=l;do{var m=n.lane,x=n.eventTime;if((r&m)===m){p!==null&&(p=p.next={eventTime:x,lane:0,tag:n.tag,payload:n.payload,callback:n.callback,next:null});e:{var C=e,v=n;switch(m=a,x=t,v.tag){case 1:if(C=v.payload,typeof C=="function"){g=C.call(x,g,m);break e}g=C;break e;case 3:C.flags=C.flags&-65537|128;case 0:if(C=v.payload,m=typeof C=="function"?C.call(x,g,m):C,m==null)break e;g=j({},g,m);break e;case 2:pa=!0}}n.callback!==null&&n.lane!==0&&(e.flags|=64,m=o.effects,m===null?o.effects=[n]:m.push(n))}else x={eventTime:x,lane:m,tag:n.tag,payload:n.payload,callback:n.callback,next:null},p===null?(i=p=x,s=g):p=p.next=x,u|=m;if(n=n.next,n===null){if(n=o.shared.pending,n===null)break;m=n,n=m.next,m.next=null,o.lastBaseUpdate=m,o.shared.pending=null}}while(!0);if(p===null&&(s=g),o.baseState=s,o.firstBaseUpdate=i,o.lastBaseUpdate=p,a=o.shared.interleaved,a!==null){o=a;do u|=o.lane,o=o.next;while(o!==a)}else l===null&&(o.shared.lanes=0);Va|=u,e.lanes=u,e.memoizedState=g}}function Ts(e,a,t){if(e=a.effects,a.effects=null,e!==null)for(a=0;a<e.length;a++){var r=e[a],o=r.callback;if(o!==null){if(r.callback=null,r=t,typeof o!="function")throw Error(L(191,o));o.call(r)}}}var Lr={},Ye=Ma(Lr),sr=Ma(Lr),dr=Ma(Lr);function za(e){if(e===Lr)throw Error(L(174));return e}function en(e,a){switch(q(dr,a),q(sr,e),q(Ye,Lr),e=a.nodeType,e){case 9:case 11:a=(a=a.documentElement)?a.namespaceURI:Xl(null,"");break;default:e=e===8?a.parentNode:a,a=e.namespaceURI||null,e=e.tagName,a=Xl(a,e)}_(Ye),q(Ye,a)}function Ct(){_(Ye),_(sr),_(dr)}function oi(e){za(dr.current);var a=za(Ye.current),t=Xl(a,e.type);a!==t&&(q(sr,e),q(Ye,t))}function an(e){sr.current===e&&(_(Ye),_(sr))}var W=Ma(0);function Do(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!==void 0){if(a.flags&128)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var Rl=[];function tn(){for(var e=0;e<Rl.length;e++)Rl[e]._workInProgressVersionPrimary=null;Rl.length=0}var oo=da.ReactCurrentDispatcher,Fl=da.ReactCurrentBatchConfig,ba=0,G=null,Q=null,Z=null,Ao=!1,Xt=!1,ir=0,cp=0;function ue(){throw Error(L(321))}function rn(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!We(e[t],a[t]))return!1;return!0}function on(e,a,t,r,o,l){if(ba=l,G=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,oo.current=e===null||e.memoizedState===null?hp:Lp,e=t(r,o),Xt){l=0;do{if(Xt=!1,ir=0,25<=l)throw Error(L(301));l+=1,Z=Q=null,a.updateQueue=null,oo.current=xp,e=t(r,o)}while(Xt)}if(oo.current=Mo,a=Q!==null&&Q.next!==null,ba=0,Z=Q=G=null,Ao=!1,a)throw Error(L(300));return e}function ln(){var e=ir!==0;return ir=0,e}function $e(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?G.memoizedState=Z=e:Z=Z.next=e,Z}function Oe(){if(Q===null){var e=G.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var a=Z===null?G.memoizedState:Z.next;if(a!==null)Z=a,Q=e;else{if(e===null)throw Error(L(310));Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},Z===null?G.memoizedState=Z=e:Z=Z.next=e}return Z}function fr(e,a){return typeof a=="function"?a(e):a}function Tl(e){var a=Oe(),t=a.queue;if(t===null)throw Error(L(311));t.lastRenderedReducer=e;var r=Q,o=r.baseQueue,l=t.pending;if(l!==null){if(o!==null){var u=o.next;o.next=l.next,l.next=u}r.baseQueue=o=l,t.pending=null}if(o!==null){l=o.next,r=r.baseState;var n=u=null,s=null,i=l;do{var p=i.lane;if((ba&p)===p)s!==null&&(s=s.next={lane:0,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null}),r=i.hasEagerState?i.eagerState:e(r,i.action);else{var g={lane:p,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null};s===null?(n=s=g,u=r):s=s.next=g,G.lanes|=p,Va|=p}i=i.next}while(i!==null&&i!==l);s===null?u=r:s.next=n,We(r,a.memoizedState)||(xe=!0),a.memoizedState=r,a.baseState=u,a.baseQueue=s,t.lastRenderedState=r}if(e=t.interleaved,e!==null){o=e;do l=o.lane,G.lanes|=l,Va|=l,o=o.next;while(o!==e)}else o===null&&(t.lanes=0);return[a.memoizedState,t.dispatch]}function Bl(e){var a=Oe(),t=a.queue;if(t===null)throw Error(L(311));t.lastRenderedReducer=e;var r=t.dispatch,o=t.pending,l=a.memoizedState;if(o!==null){t.pending=null;var u=o=o.next;do l=e(l,u.action),u=u.next;while(u!==o);We(l,a.memoizedState)||(xe=!0),a.memoizedState=l,a.baseQueue===null&&(a.baseState=l),t.lastRenderedState=l}return[l,r]}function li(){}function ui(e,a){var t=G,r=Oe(),o=a(),l=!We(r.memoizedState,o);if(l&&(r.memoizedState=o,xe=!0),r=r.queue,un(di.bind(null,t,r,e),[e]),r.getSnapshot!==a||l||Z!==null&&Z.memoizedState.tag&1){if(t.flags|=2048,cr(9,si.bind(null,t,r,o,a),void 0,null),J===null)throw Error(L(349));ba&30||ni(t,a,o)}return o}function ni(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=G.updateQueue,a===null?(a={lastEffect:null,stores:null},G.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function si(e,a,t,r){a.value=t,a.getSnapshot=r,ii(a)&&fi(e)}function di(e,a,t){return t(function(){ii(a)&&fi(e)})}function ii(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!We(e,t)}catch{return!0}}function fi(e){var a=na(e,1);a!==null&&Ve(a,e,1,-1)}function Bs(e){var a=$e();return typeof e=="function"&&(e=e()),a.memoizedState=a.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:e},a.queue=e,e=e.dispatch=gp.bind(null,G,e),[a.memoizedState,e]}function cr(e,a,t,r){return e={tag:e,create:a,destroy:t,deps:r,next:null},a=G.updateQueue,a===null?(a={lastEffect:null,stores:null},G.updateQueue=a,a.lastEffect=e.next=e):(t=a.lastEffect,t===null?a.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,a.lastEffect=e)),e}function ci(){return Oe().memoizedState}function lo(e,a,t,r){var o=$e();G.flags|=e,o.memoizedState=cr(1|a,t,void 0,r===void 0?null:r)}function _o(e,a,t,r){var o=Oe();r=r===void 0?null:r;var l=void 0;if(Q!==null){var u=Q.memoizedState;if(l=u.destroy,r!==null&&rn(r,u.deps)){o.memoizedState=cr(a,t,l,r);return}}G.flags|=e,o.memoizedState=cr(1|a,t,l,r)}function Es(e,a){return lo(8390656,8,e,a)}function un(e,a){return _o(2048,8,e,a)}function pi(e,a){return _o(4,2,e,a)}function mi(e,a){return _o(4,4,e,a)}function gi(e,a){if(typeof a=="function")return e=e(),a(e),function(){a(null)};if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function hi(e,a,t){return t=t!=null?t.concat([e]):null,_o(4,4,gi.bind(null,a,e),t)}function nn(){}function Li(e,a){var t=Oe();a=a===void 0?null:a;var r=t.memoizedState;return r!==null&&a!==null&&rn(a,r[1])?r[0]:(t.memoizedState=[e,a],e)}function xi(e,a){var t=Oe();a=a===void 0?null:a;var r=t.memoizedState;return r!==null&&a!==null&&rn(a,r[1])?r[0]:(e=e(),t.memoizedState=[e,a],e)}function Ii(e,a,t){return ba&21?(We(t,a)||(t=wd(),G.lanes|=t,Va|=t,e.baseState=!0),a):(e.baseState&&(e.baseState=!1,xe=!0),e.memoizedState=t)}function pp(e,a){var t=U;U=t!==0&&4>t?t:4,e(!0);var r=Fl.transition;Fl.transition={};try{e(!1),a()}finally{U=t,Fl.transition=r}}function vi(){return Oe().memoizedState}function mp(e,a,t){var r=wa(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Ci(e))Si(a,t);else if(t=ti(e,a,t,r),t!==null){var o=pe();Ve(t,e,r,o),yi(t,a,r)}}function gp(e,a,t){var r=wa(e),o={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ci(e))Si(a,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=a.lastRenderedReducer,l!==null))try{var u=a.lastRenderedState,n=l(u,t);if(o.hasEagerState=!0,o.eagerState=n,We(n,u)){var s=a.interleaved;s===null?(o.next=o,Zu(a)):(o.next=s.next,s.next=o),a.interleaved=o;return}}catch{}finally{}t=ti(e,a,o,r),t!==null&&(o=pe(),Ve(t,e,r,o),yi(t,a,r))}}function Ci(e){var a=e.alternate;return e===G||a!==null&&a===G}function Si(e,a){Xt=Ao=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function yi(e,a,t){if(t&4194240){var r=a.lanes;r&=e.pendingLanes,t|=r,a.lanes=t,Nu(e,t)}}var Mo={readContext:Ee,useCallback:ue,useContext:ue,useEffect:ue,useImperativeHandle:ue,useInsertionEffect:ue,useLayoutEffect:ue,useMemo:ue,useReducer:ue,useRef:ue,useState:ue,useDebugValue:ue,useDeferredValue:ue,useTransition:ue,useMutableSource:ue,useSyncExternalStore:ue,useId:ue,unstable_isNewReconciler:!1},hp={readContext:Ee,useCallback:function(e,a){return $e().memoizedState=[e,a===void 0?null:a],e},useContext:Ee,useEffect:Es,useImperativeHandle:function(e,a,t){return t=t!=null?t.concat([e]):null,lo(4194308,4,gi.bind(null,a,e),t)},useLayoutEffect:function(e,a){return lo(4194308,4,e,a)},useInsertionEffect:function(e,a){return lo(4,2,e,a)},useMemo:function(e,a){var t=$e();return a=a===void 0?null:a,e=e(),t.memoizedState=[e,a],e},useReducer:function(e,a,t){var r=$e();return a=t!==void 0?t(a):a,r.memoizedState=r.baseState=a,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=mp.bind(null,G,e),[r.memoizedState,e]},useRef:function(e){var a=$e();return e={current:e},a.memoizedState=e},useState:Bs,useDebugValue:nn,useDeferredValue:function(e){return $e().memoizedState=e},useTransition:function(){var e=Bs(!1),a=e[0];return e=pp.bind(null,e[1]),$e().memoizedState=e,[a,e]},useMutableSource:function(){},useSyncExternalStore:function(e,a,t){var r=G,o=$e();if(b){if(t===void 0)throw Error(L(407));t=t()}else{if(t=a(),J===null)throw Error(L(349));ba&30||ni(r,a,t)}o.memoizedState=t;var l={value:t,getSnapshot:a};return o.queue=l,Es(di.bind(null,r,l,e),[e]),r.flags|=2048,cr(9,si.bind(null,r,l,t,a),void 0,null),t},useId:function(){var e=$e(),a=J.identifierPrefix;if(b){var t=ra,r=ta;t=(r&~(1<<32-be(r)-1)).toString(32)+t,a=":"+a+"R"+t,t=ir++,0<t&&(a+="H"+t.toString(32)),a+=":"}else t=cp++,a=":"+a+"r"+t.toString(32)+":";return e.memoizedState=a},unstable_isNewReconciler:!1},Lp={readContext:Ee,useCallback:Li,useContext:Ee,useEffect:un,useImperativeHandle:hi,useInsertionEffect:pi,useLayoutEffect:mi,useMemo:xi,useReducer:Tl,useRef:ci,useState:function(){return Tl(fr)},useDebugValue:nn,useDeferredValue:function(e){var a=Oe();return Ii(a,Q.memoizedState,e)},useTransition:function(){var e=Tl(fr)[0],a=Oe().memoizedState;return[e,a]},useMutableSource:li,useSyncExternalStore:ui,useId:vi,unstable_isNewReconciler:!1},xp={readContext:Ee,useCallback:Li,useContext:Ee,useEffect:un,useImperativeHandle:hi,useInsertionEffect:pi,useLayoutEffect:mi,useMemo:xi,useReducer:Bl,useRef:ci,useState:function(){return Bl(fr)},useDebugValue:nn,useDeferredValue:function(e){var a=Oe();return Q===null?a.memoizedState=e:Ii(a,Q.memoizedState,e)},useTransition:function(){var e=Bl(fr)[0],a=Oe().memoizedState;return[e,a]},useMutableSource:li,useSyncExternalStore:ui,useId:vi,unstable_isNewReconciler:!1};function qe(e,a){if(e&&e.defaultProps){a=j({},a),e=e.defaultProps;for(var t in e)a[t]===void 0&&(a[t]=e[t]);return a}return a}function mu(e,a,t,r){a=e.memoizedState,t=t(r,a),t=t==null?a:j({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var bo={isMounted:function(e){return(e=e._reactInternals)?ja(e)===e:!1},enqueueSetState:function(e,a,t){e=e._reactInternals;var r=pe(),o=wa(e),l=oa(r,o);l.payload=a,t!=null&&(l.callback=t),a=Sa(e,l,o),a!==null&&(Ve(a,e,o,r),ro(a,e,o))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var r=pe(),o=wa(e),l=oa(r,o);l.tag=1,l.payload=a,t!=null&&(l.callback=t),a=Sa(e,l,o),a!==null&&(Ve(a,e,o,r),ro(a,e,o))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=pe(),r=wa(e),o=oa(t,r);o.tag=2,a!=null&&(o.callback=a),a=Sa(e,o,r),a!==null&&(Ve(a,e,r,t),ro(a,e,r))}};function Os(e,a,t,r,o,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,u):a.prototype&&a.prototype.isPureReactComponent?!or(t,r)||!or(o,l):!0}function wi(e,a,t){var r=!1,o=Da,l=a.contextType;return typeof l=="object"&&l!==null?l=Ee(l):(o=ve(a)?Ha:de.current,r=a.contextTypes,l=(r=r!=null)?xt(e,o):Da),a=new a(t,l),e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=bo,e.stateNode=a,a._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),a}function Us(e,a,t,r){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,r),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,r),a.state!==e&&bo.enqueueReplaceState(a,a.state,null)}function gu(e,a,t,r){var o=e.stateNode;o.props=t,o.state=e.memoizedState,o.refs={},Ju(e);var l=a.contextType;typeof l=="object"&&l!==null?o.context=Ee(l):(l=ve(a)?Ha:de.current,o.context=xt(e,l)),o.state=e.memoizedState,l=a.getDerivedStateFromProps,typeof l=="function"&&(mu(e,a,l,t),o.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(a=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),a!==o.state&&bo.enqueueReplaceState(o,o.state,null),Po(e,t,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function St(e,a){try{var t="",r=a;do t+=$f(r),r=r.return;while(r);var o=t}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:a,stack:o,digest:null}}function El(e,a,t){return{value:e,source:null,stack:t??null,digest:a??null}}function hu(e,a){try{console.error(a.value)}catch(t){setTimeout(function(){throw t})}}var Ip=typeof WeakMap=="function"?WeakMap:Map;function ki(e,a,t){t=oa(-1,t),t.tag=3,t.payload={element:null};var r=a.value;return t.callback=function(){Fo||(Fo=!0,Pu=r),hu(e,a)},t}function Pi(e,a,t){t=oa(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=a.value;t.payload=function(){return r(o)},t.callback=function(){hu(e,a)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(t.callback=function(){hu(e,a),typeof r!="function"&&(ya===null?ya=new Set([this]):ya.add(this));var u=a.stack;this.componentDidCatch(a.value,{componentStack:u!==null?u:""})}),t}function zs(e,a,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Ip;var o=new Set;r.set(a,o)}else o=r.get(a),o===void 0&&(o=new Set,r.set(a,o));o.has(t)||(o.add(t),e=Bp.bind(null,e,a,t),a.then(e,e))}function Ns(e){do{var a;if((a=e.tag===13)&&(a=e.memoizedState,a=a!==null?a.dehydrated!==null:!0),a)return e;e=e.return}while(e!==null);return null}function qs(e,a,t,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===a?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(a=oa(-1,1),a.tag=2,Sa(t,a,1))),t.lanes|=1),e)}var vp=da.ReactCurrentOwner,xe=!1;function ce(e,a,t,r){a.child=e===null?ai(a,null,t,r):vt(a,e.child,t,r)}function Hs(e,a,t,r,o){t=t.render;var l=a.ref;return gt(a,o),r=on(e,a,t,r,l,o),t=ln(),e!==null&&!xe?(a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~o,sa(e,a,o)):(b&&t&&ju(a),a.flags|=1,ce(e,a,r,o),a.child)}function _s(e,a,t,r,o){if(e===null){var l=t.type;return typeof l=="function"&&!hn(l)&&l.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(a.tag=15,a.type=l,Di(e,a,l,r,o)):(e=io(t.type,null,r,a,a.mode,o),e.ref=a.ref,e.return=a,a.child=e)}if(l=e.child,!(e.lanes&o)){var u=l.memoizedProps;if(t=t.compare,t=t!==null?t:or,t(u,r)&&e.ref===a.ref)return sa(e,a,o)}return a.flags|=1,e=ka(l,r),e.ref=a.ref,e.return=a,a.child=e}function Di(e,a,t,r,o){if(e!==null){var l=e.memoizedProps;if(or(l,r)&&e.ref===a.ref)if(xe=!1,a.pendingProps=r=l,(e.lanes&o)!==0)e.flags&131072&&(xe=!0);else return a.lanes=e.lanes,sa(e,a,o)}return Lu(e,a,t,r,o)}function Ai(e,a,t){var r=a.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(a.mode&1))a.memoizedState={baseLanes:0,cachePool:null,transitions:null},q(it,ye),ye|=t;else{if(!(t&1073741824))return e=l!==null?l.baseLanes|t:t,a.lanes=a.childLanes=1073741824,a.memoizedState={baseLanes:e,cachePool:null,transitions:null},a.updateQueue=null,q(it,ye),ye|=e,null;a.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:t,q(it,ye),ye|=r}else l!==null?(r=l.baseLanes|t,a.memoizedState=null):r=t,q(it,ye),ye|=r;return ce(e,a,o,t),a.child}function Mi(e,a){var t=a.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(a.flags|=512,a.flags|=2097152)}function Lu(e,a,t,r,o){var l=ve(t)?Ha:de.current;return l=xt(a,l),gt(a,o),t=on(e,a,t,r,l,o),r=ln(),e!==null&&!xe?(a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~o,sa(e,a,o)):(b&&r&&ju(a),a.flags|=1,ce(e,a,t,o),a.child)}function bs(e,a,t,r,o){if(ve(t)){var l=!0;Co(a)}else l=!1;if(gt(a,o),a.stateNode===null)uo(e,a),wi(a,t,r),gu(a,t,r,o),r=!0;else if(e===null){var u=a.stateNode,n=a.memoizedProps;u.props=n;var s=u.context,i=t.contextType;typeof i=="object"&&i!==null?i=Ee(i):(i=ve(t)?Ha:de.current,i=xt(a,i));var p=t.getDerivedStateFromProps,g=typeof p=="function"||typeof u.getSnapshotBeforeUpdate=="function";g||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(n!==r||s!==i)&&Us(a,u,r,i),pa=!1;var m=a.memoizedState;u.state=m,Po(a,r,u,o),s=a.memoizedState,n!==r||m!==s||Ie.current||pa?(typeof p=="function"&&(mu(a,t,p,r),s=a.memoizedState),(n=pa||Os(a,t,n,r,m,s,i))?(g||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(a.flags|=4194308)):(typeof u.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=r,a.memoizedState=s),u.props=r,u.state=s,u.context=i,r=n):(typeof u.componentDidMount=="function"&&(a.flags|=4194308),r=!1)}else{u=a.stateNode,ri(e,a),n=a.memoizedProps,i=a.type===a.elementType?n:qe(a.type,n),u.props=i,g=a.pendingProps,m=u.context,s=t.contextType,typeof s=="object"&&s!==null?s=Ee(s):(s=ve(t)?Ha:de.current,s=xt(a,s));var x=t.getDerivedStateFromProps;(p=typeof x=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(n!==g||m!==s)&&Us(a,u,r,s),pa=!1,m=a.memoizedState,u.state=m,Po(a,r,u,o);var C=a.memoizedState;n!==g||m!==C||Ie.current||pa?(typeof x=="function"&&(mu(a,t,x,r),C=a.memoizedState),(i=pa||Os(a,t,i,r,m,C,s)||!1)?(p||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,C,s),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,C,s)),typeof u.componentDidUpdate=="function"&&(a.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof u.componentDidUpdate!="function"||n===e.memoizedProps&&m===e.memoizedState||(a.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&m===e.memoizedState||(a.flags|=1024),a.memoizedProps=r,a.memoizedState=C),u.props=r,u.state=C,u.context=s,r=i):(typeof u.componentDidUpdate!="function"||n===e.memoizedProps&&m===e.memoizedState||(a.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&m===e.memoizedState||(a.flags|=1024),r=!1)}return xu(e,a,t,r,l,o)}function xu(e,a,t,r,o,l){Mi(e,a);var u=(a.flags&128)!==0;if(!r&&!u)return o&&Ds(a,t,!1),sa(e,a,l);r=a.stateNode,vp.current=a;var n=u&&typeof t.getDerivedStateFromError!="function"?null:r.render();return a.flags|=1,e!==null&&u?(a.child=vt(a,e.child,null,l),a.child=vt(a,null,n,l)):ce(e,a,n,l),a.memoizedState=r.state,o&&Ds(a,t,!0),a.child}function Ri(e){var a=e.stateNode;a.pendingContext?Ps(e,a.pendingContext,a.pendingContext!==a.context):a.context&&Ps(e,a.context,!1),en(e,a.containerInfo)}function Vs(e,a,t,r,o){return It(),$u(o),a.flags|=256,ce(e,a,t,r),a.child}var Iu={dehydrated:null,treeContext:null,retryLane:0};function vu(e){return{baseLanes:e,cachePool:null,transitions:null}}function Fi(e,a,t){var r=a.pendingProps,o=W.current,l=!1,u=(a.flags&128)!==0,n;if((n=u)||(n=e!==null&&e.memoizedState===null?!1:(o&2)!==0),n?(l=!0,a.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),q(W,o&1),e===null)return cu(a),e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(a.mode&1?e.data==="$!"?a.lanes=8:a.lanes=1073741824:a.lanes=1,null):(u=r.children,e=r.fallback,l?(r=a.mode,l=a.child,u={mode:"hidden",children:u},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=u):l=Go(u,r,0,null),e=qa(e,r,t,null),l.return=a,e.return=a,l.sibling=e,a.child=l,a.child.memoizedState=vu(t),a.memoizedState=Iu,e):sn(a,u));if(o=e.memoizedState,o!==null&&(n=o.dehydrated,n!==null))return Cp(e,a,u,r,n,o,t);if(l){l=r.fallback,u=a.mode,o=e.child,n=o.sibling;var s={mode:"hidden",children:r.children};return!(u&1)&&a.child!==o?(r=a.child,r.childLanes=0,r.pendingProps=s,a.deletions=null):(r=ka(o,s),r.subtreeFlags=o.subtreeFlags&14680064),n!==null?l=ka(n,l):(l=qa(l,u,t,null),l.flags|=2),l.return=a,r.return=a,r.sibling=l,a.child=r,r=l,l=a.child,u=e.child.memoizedState,u=u===null?vu(t):{baseLanes:u.baseLanes|t,cachePool:null,transitions:u.transitions},l.memoizedState=u,l.childLanes=e.childLanes&~t,a.memoizedState=Iu,r}return l=e.child,e=l.sibling,r=ka(l,{mode:"visible",children:r.children}),!(a.mode&1)&&(r.lanes=t),r.return=a,r.sibling=null,e!==null&&(t=a.deletions,t===null?(a.deletions=[e],a.flags|=16):t.push(e)),a.child=r,a.memoizedState=null,r}function sn(e,a){return a=Go({mode:"visible",children:a},e.mode,0,null),a.return=e,e.child=a}function Yr(e,a,t,r){return r!==null&&$u(r),vt(a,e.child,null,t),e=sn(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Cp(e,a,t,r,o,l,u){if(t)return a.flags&256?(a.flags&=-257,r=El(Error(L(422))),Yr(e,a,u,r)):a.memoizedState!==null?(a.child=e.child,a.flags|=128,null):(l=r.fallback,o=a.mode,r=Go({mode:"visible",children:r.children},o,0,null),l=qa(l,o,u,null),l.flags|=2,r.return=a,l.return=a,r.sibling=l,a.child=r,a.mode&1&&vt(a,e.child,null,u),a.child.memoizedState=vu(u),a.memoizedState=Iu,l);if(!(a.mode&1))return Yr(e,a,u,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var n=r.dgst;return r=n,l=Error(L(419)),r=El(l,r,void 0),Yr(e,a,u,r)}if(n=(u&e.childLanes)!==0,xe||n){if(r=J,r!==null){switch(u&-u){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|u)?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,na(e,o),Ve(r,e,o,-1))}return gn(),r=El(Error(L(421))),Yr(e,a,u,r)}return o.data==="$?"?(a.flags|=128,a.child=e.child,a=Ep.bind(null,e),o._reactRetry=a,null):(e=l.treeContext,we=Ca(o.nextSibling),ke=a,b=!0,_e=null,e!==null&&(Re[Fe++]=ta,Re[Fe++]=ra,Re[Fe++]=_a,ta=e.id,ra=e.overflow,_a=a),a=sn(a,r.children),a.flags|=4096,a)}function Ws(e,a,t){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a),pu(e.return,a,t)}function Ol(e,a,t,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:o}:(l.isBackwards=a,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=t,l.tailMode=o)}function Ti(e,a,t){var r=a.pendingProps,o=r.revealOrder,l=r.tail;if(ce(e,a,r.children,t),r=W.current,r&2)r=r&1|2,a.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ws(e,t,a);else if(e.tag===19)Ws(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(q(W,r),!(a.mode&1))a.memoizedState=null;else switch(o){case"forwards":for(t=a.child,o=null;t!==null;)e=t.alternate,e!==null&&Do(e)===null&&(o=t),t=t.sibling;t=o,t===null?(o=a.child,a.child=null):(o=t.sibling,t.sibling=null),Ol(a,!1,o,t,l);break;case"backwards":for(t=null,o=a.child,a.child=null;o!==null;){if(e=o.alternate,e!==null&&Do(e)===null){a.child=o;break}e=o.sibling,o.sibling=t,t=o,o=e}Ol(a,!0,t,null,l);break;case"together":Ol(a,!1,null,null,void 0);break;default:a.memoizedState=null}return a.child}function uo(e,a){!(a.mode&1)&&e!==null&&(e.alternate=null,a.alternate=null,a.flags|=2)}function sa(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),Va|=a.lanes,!(t&a.childLanes))return null;if(e!==null&&a.child!==e.child)throw Error(L(153));if(a.child!==null){for(e=a.child,t=ka(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=ka(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function Sp(e,a,t){switch(a.tag){case 3:Ri(a),It();break;case 5:oi(a);break;case 1:ve(a.type)&&Co(a);break;case 4:en(a,a.stateNode.containerInfo);break;case 10:var r=a.type._context,o=a.memoizedProps.value;q(wo,r._currentValue),r._currentValue=o;break;case 13:if(r=a.memoizedState,r!==null)return r.dehydrated!==null?(q(W,W.current&1),a.flags|=128,null):t&a.child.childLanes?Fi(e,a,t):(q(W,W.current&1),e=sa(e,a,t),e!==null?e.sibling:null);q(W,W.current&1);break;case 19:if(r=(t&a.childLanes)!==0,e.flags&128){if(r)return Ti(e,a,t);a.flags|=128}if(o=a.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),q(W,W.current),r)break;return null;case 22:case 23:return a.lanes=0,Ai(e,a,t)}return sa(e,a,t)}var Bi,Cu,Ei,Oi;Bi=function(e,a){for(var t=a.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===a)break;for(;t.sibling===null;){if(t.return===null||t.return===a)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Cu=function(){};Ei=function(e,a,t,r){var o=e.memoizedProps;if(o!==r){e=a.stateNode,za(Ye.current);var l=null;switch(t){case"input":o=Vl(e,o),r=Vl(e,r),l=[];break;case"select":o=j({},o,{value:void 0}),r=j({},r,{value:void 0}),l=[];break;case"textarea":o=jl(e,o),r=jl(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Io)}$l(t,r);var u;t=null;for(i in o)if(!r.hasOwnProperty(i)&&o.hasOwnProperty(i)&&o[i]!=null)if(i==="style"){var n=o[i];for(u in n)n.hasOwnProperty(u)&&(t||(t={}),t[u]="")}else i!=="dangerouslySetInnerHTML"&&i!=="children"&&i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Yt.hasOwnProperty(i)?l||(l=[]):(l=l||[]).push(i,null));for(i in r){var s=r[i];if(n=o?.[i],r.hasOwnProperty(i)&&s!==n&&(s!=null||n!=null))if(i==="style")if(n){for(u in n)!n.hasOwnProperty(u)||s&&s.hasOwnProperty(u)||(t||(t={}),t[u]="");for(u in s)s.hasOwnProperty(u)&&n[u]!==s[u]&&(t||(t={}),t[u]=s[u])}else t||(l||(l=[]),l.push(i,t)),t=s;else i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,n=n?n.__html:void 0,s!=null&&n!==s&&(l=l||[]).push(i,s)):i==="children"?typeof s!="string"&&typeof s!="number"||(l=l||[]).push(i,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&(Yt.hasOwnProperty(i)?(s!=null&&i==="onScroll"&&H("scroll",e),l||n===s||(l=[])):(l=l||[]).push(i,s))}t&&(l=l||[]).push("style",t);var i=l;(a.updateQueue=i)&&(a.flags|=4)}};Oi=function(e,a,t,r){t!==r&&(a.flags|=4)};function Ot(e,a){if(!b)switch(e.tailMode){case"hidden":a=e.tail;for(var t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ne(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(a)for(var o=e.child;o!==null;)t|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)t|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=t,a}function yp(e,a,t){var r=a.pendingProps;switch(Xu(a),a.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(a),null;case 1:return ve(a.type)&&vo(),ne(a),null;case 3:return r=a.stateNode,Ct(),_(Ie),_(de),tn(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Kr(a)?a.flags|=4:e===null||e.memoizedState.isDehydrated&&!(a.flags&256)||(a.flags|=1024,_e!==null&&(Mu(_e),_e=null))),Cu(e,a),ne(a),null;case 5:an(a);var o=za(dr.current);if(t=a.type,e!==null&&a.stateNode!=null)Ei(e,a,t,r,o),e.ref!==a.ref&&(a.flags|=512,a.flags|=2097152);else{if(!r){if(a.stateNode===null)throw Error(L(166));return ne(a),null}if(e=za(Ye.current),Kr(a)){r=a.stateNode,t=a.type;var l=a.memoizedProps;switch(r[Ke]=a,r[nr]=l,e=(a.mode&1)!==0,t){case"dialog":H("cancel",r),H("close",r);break;case"iframe":case"object":case"embed":H("load",r);break;case"video":case"audio":for(o=0;o<_t.length;o++)H(_t[o],r);break;case"source":H("error",r);break;case"img":case"image":case"link":H("error",r),H("load",r);break;case"details":H("toggle",r);break;case"input":Zn(r,l),H("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},H("invalid",r);break;case"textarea":es(r,l),H("invalid",r)}$l(t,l),o=null;for(var u in l)if(l.hasOwnProperty(u)){var n=l[u];u==="children"?typeof n=="string"?r.textContent!==n&&(l.suppressHydrationWarning!==!0&&$r(r.textContent,n,e),o=["children",n]):typeof n=="number"&&r.textContent!==""+n&&(l.suppressHydrationWarning!==!0&&$r(r.textContent,n,e),o=["children",""+n]):Yt.hasOwnProperty(u)&&n!=null&&u==="onScroll"&&H("scroll",r)}switch(t){case"input":Ur(r),Jn(r,l,!0);break;case"textarea":Ur(r),as(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Io)}r=o,a.updateQueue=r,r!==null&&(a.flags|=4)}else{u=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=dd(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=u.createElement(t,{is:r.is}):(e=u.createElement(t),t==="select"&&(u=e,r.multiple?u.multiple=!0:r.size&&(u.size=r.size))):e=u.createElementNS(e,t),e[Ke]=a,e[nr]=r,Bi(e,a,!1,!1),a.stateNode=e;e:{switch(u=Kl(t,r),t){case"dialog":H("cancel",e),H("close",e),o=r;break;case"iframe":case"object":case"embed":H("load",e),o=r;break;case"video":case"audio":for(o=0;o<_t.length;o++)H(_t[o],e);o=r;break;case"source":H("error",e),o=r;break;case"img":case"image":case"link":H("error",e),H("load",e),o=r;break;case"details":H("toggle",e),o=r;break;case"input":Zn(e,r),o=Vl(e,r),H("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=j({},r,{value:void 0}),H("invalid",e);break;case"textarea":es(e,r),o=jl(e,r),H("invalid",e);break;default:o=r}$l(t,o),n=o;for(l in n)if(n.hasOwnProperty(l)){var s=n[l];l==="style"?cd(e,s):l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&id(e,s)):l==="children"?typeof s=="string"?(t!=="textarea"||s!=="")&&Zt(e,s):typeof s=="number"&&Zt(e,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Yt.hasOwnProperty(l)?s!=null&&l==="onScroll"&&H("scroll",e):s!=null&&Tu(e,l,s,u))}switch(t){case"input":Ur(e),Jn(e,r,!1);break;case"textarea":Ur(e),as(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Pa(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?ft(e,!!r.multiple,l,!1):r.defaultValue!=null&&ft(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Io)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(a.flags|=4)}a.ref!==null&&(a.flags|=512,a.flags|=2097152)}return ne(a),null;case 6:if(e&&a.stateNode!=null)Oi(e,a,e.memoizedProps,r);else{if(typeof r!="string"&&a.stateNode===null)throw Error(L(166));if(t=za(dr.current),za(Ye.current),Kr(a)){if(r=a.stateNode,t=a.memoizedProps,r[Ke]=a,(l=r.nodeValue!==t)&&(e=ke,e!==null))switch(e.tag){case 3:$r(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&$r(r.nodeValue,t,(e.mode&1)!==0)}l&&(a.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Ke]=a,a.stateNode=r}return ne(a),null;case 13:if(_(W),r=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(b&&we!==null&&a.mode&1&&!(a.flags&128))Jd(),It(),a.flags|=98560,l=!1;else if(l=Kr(a),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(L(318));if(l=a.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(L(317));l[Ke]=a}else It(),!(a.flags&128)&&(a.memoizedState=null),a.flags|=4;ne(a),l=!1}else _e!==null&&(Mu(_e),_e=null),l=!0;if(!l)return a.flags&65536?a:null}return a.flags&128?(a.lanes=t,a):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(a.child.flags|=8192,a.mode&1&&(e===null||W.current&1?Y===0&&(Y=3):gn())),a.updateQueue!==null&&(a.flags|=4),ne(a),null);case 4:return Ct(),Cu(e,a),e===null&&lr(a.stateNode.containerInfo),ne(a),null;case 10:return Yu(a.type._context),ne(a),null;case 17:return ve(a.type)&&vo(),ne(a),null;case 19:if(_(W),l=a.memoizedState,l===null)return ne(a),null;if(r=(a.flags&128)!==0,u=l.rendering,u===null)if(r)Ot(l,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=a.child;e!==null;){if(u=Do(e),u!==null){for(a.flags|=128,Ot(l,!1),r=u.updateQueue,r!==null&&(a.updateQueue=r,a.flags|=4),a.subtreeFlags=0,r=t,t=a.child;t!==null;)l=t,e=r,l.flags&=14680066,u=l.alternate,u===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=u.childLanes,l.lanes=u.lanes,l.child=u.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=u.memoizedProps,l.memoizedState=u.memoizedState,l.updateQueue=u.updateQueue,l.type=u.type,e=u.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return q(W,W.current&1|2),a.child}e=e.sibling}l.tail!==null&&$()>yt&&(a.flags|=128,r=!0,Ot(l,!1),a.lanes=4194304)}else{if(!r)if(e=Do(u),e!==null){if(a.flags|=128,r=!0,t=e.updateQueue,t!==null&&(a.updateQueue=t,a.flags|=4),Ot(l,!0),l.tail===null&&l.tailMode==="hidden"&&!u.alternate&&!b)return ne(a),null}else 2*$()-l.renderingStartTime>yt&&t!==1073741824&&(a.flags|=128,r=!0,Ot(l,!1),a.lanes=4194304);l.isBackwards?(u.sibling=a.child,a.child=u):(t=l.last,t!==null?t.sibling=u:a.child=u,l.last=u)}return l.tail!==null?(a=l.tail,l.rendering=a,l.tail=a.sibling,l.renderingStartTime=$(),a.sibling=null,t=W.current,q(W,r?t&1|2:t&1),a):(ne(a),null);case 22:case 23:return mn(),r=a.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(a.flags|=8192),r&&a.mode&1?ye&1073741824&&(ne(a),a.subtreeFlags&6&&(a.flags|=8192)):ne(a),null;case 24:return null;case 25:return null}throw Error(L(156,a.tag))}function wp(e,a){switch(Xu(a),a.tag){case 1:return ve(a.type)&&vo(),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Ct(),_(Ie),_(de),tn(),e=a.flags,e&65536&&!(e&128)?(a.flags=e&-65537|128,a):null;case 5:return an(a),null;case 13:if(_(W),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(L(340));It()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return _(W),null;case 4:return Ct(),null;case 10:return Yu(a.type._context),null;case 22:case 23:return mn(),null;case 24:return null;default:return null}}var Zr=!1,se=!1,kp=typeof WeakSet=="function"?WeakSet:Set,y=null;function dt(e,a){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){X(e,a,r)}else t.current=null}function Su(e,a,t){try{t()}catch(r){X(e,a,r)}}var Gs=!1;function Pp(e,a){if(lu=ho,e=Hd(),Gu(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{t.nodeType,l.nodeType}catch{t=null;break e}var u=0,n=-1,s=-1,i=0,p=0,g=e,m=null;a:for(;;){for(var x;g!==t||o!==0&&g.nodeType!==3||(n=u+o),g!==l||r!==0&&g.nodeType!==3||(s=u+r),g.nodeType===3&&(u+=g.nodeValue.length),(x=g.firstChild)!==null;)m=g,g=x;for(;;){if(g===e)break a;if(m===t&&++i===o&&(n=u),m===l&&++p===r&&(s=u),(x=g.nextSibling)!==null)break;g=m,m=g.parentNode}g=x}t=n===-1||s===-1?null:{start:n,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(uu={focusedElem:e,selectionRange:t},ho=!1,y=a;y!==null;)if(a=y,e=a.child,(a.subtreeFlags&1028)!==0&&e!==null)e.return=a,y=e;else for(;y!==null;){a=y;try{var C=a.alternate;if(a.flags&1024)switch(a.tag){case 0:case 11:case 15:break;case 1:if(C!==null){var v=C.memoizedProps,z=C.memoizedState,f=a.stateNode,d=f.getSnapshotBeforeUpdate(a.elementType===a.type?v:qe(a.type,v),z);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var c=a.stateNode.containerInfo;c.nodeType===1?c.textContent="":c.nodeType===9&&c.documentElement&&c.removeChild(c.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(L(163))}}catch(h){X(a,a.return,h)}if(e=a.sibling,e!==null){e.return=a.return,y=e;break}y=a.return}return C=Gs,Gs=!1,C}function $t(e,a,t){var r=a.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&Su(a,t,l)}o=o.next}while(o!==r)}}function Vo(e,a){if(a=a.updateQueue,a=a!==null?a.lastEffect:null,a!==null){var t=a=a.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==a)}}function yu(e){var a=e.ref;if(a!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof a=="function"?a(e):a.current=e}}function Ui(e){var a=e.alternate;a!==null&&(e.alternate=null,Ui(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&(delete a[Ke],delete a[nr],delete a[du],delete a[sp],delete a[dp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function zi(e){return e.tag===5||e.tag===3||e.tag===4}function js(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zi(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wu(e,a,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,a?t.nodeType===8?t.parentNode.insertBefore(e,a):t.insertBefore(e,a):(t.nodeType===8?(a=t.parentNode,a.insertBefore(e,t)):(a=t,a.appendChild(e)),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=Io));else if(r!==4&&(e=e.child,e!==null))for(wu(e,a,t),e=e.sibling;e!==null;)wu(e,a,t),e=e.sibling}function ku(e,a,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,a?t.insertBefore(e,a):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ku(e,a,t),e=e.sibling;e!==null;)ku(e,a,t),e=e.sibling}var te=null,He=!1;function fa(e,a,t){for(t=t.child;t!==null;)Ni(e,a,t),t=t.sibling}function Ni(e,a,t){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(Oo,t)}catch{}switch(t.tag){case 5:se||dt(t,a);case 6:var r=te,o=He;te=null,fa(e,a,t),te=r,He=o,te!==null&&(He?(e=te,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):te.removeChild(t.stateNode));break;case 18:te!==null&&(He?(e=te,t=t.stateNode,e.nodeType===8?Al(e.parentNode,t):e.nodeType===1&&Al(e,t),tr(e)):Al(te,t.stateNode));break;case 4:r=te,o=He,te=t.stateNode.containerInfo,He=!0,fa(e,a,t),te=r,He=o;break;case 0:case 11:case 14:case 15:if(!se&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,u=l.destroy;l=l.tag,u!==void 0&&(l&2||l&4)&&Su(t,a,u),o=o.next}while(o!==r)}fa(e,a,t);break;case 1:if(!se&&(dt(t,a),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(n){X(t,a,n)}fa(e,a,t);break;case 21:fa(e,a,t);break;case 22:t.mode&1?(se=(r=se)||t.memoizedState!==null,fa(e,a,t),se=r):fa(e,a,t);break;default:fa(e,a,t)}}function Xs(e){var a=e.updateQueue;if(a!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new kp),a.forEach(function(r){var o=Op.bind(null,e,r);t.has(r)||(t.add(r),r.then(o,o))})}}function Ne(e,a){var t=a.deletions;if(t!==null)for(var r=0;r<t.length;r++){var o=t[r];try{var l=e,u=a,n=u;e:for(;n!==null;){switch(n.tag){case 5:te=n.stateNode,He=!1;break e;case 3:te=n.stateNode.containerInfo,He=!0;break e;case 4:te=n.stateNode.containerInfo,He=!0;break e}n=n.return}if(te===null)throw Error(L(160));Ni(l,u,o),te=null,He=!1;var s=o.alternate;s!==null&&(s.return=null),o.return=null}catch(i){X(o,a,i)}}if(a.subtreeFlags&12854)for(a=a.child;a!==null;)qi(a,e),a=a.sibling}function qi(e,a){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ne(a,e),Xe(e),r&4){try{$t(3,e,e.return),Vo(3,e)}catch(v){X(e,e.return,v)}try{$t(5,e,e.return)}catch(v){X(e,e.return,v)}}break;case 1:Ne(a,e),Xe(e),r&512&&t!==null&&dt(t,t.return);break;case 5:if(Ne(a,e),Xe(e),r&512&&t!==null&&dt(t,t.return),e.flags&32){var o=e.stateNode;try{Zt(o,"")}catch(v){X(e,e.return,v)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,u=t!==null?t.memoizedProps:l,n=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{n==="input"&&l.type==="radio"&&l.name!=null&&nd(o,l),Kl(n,u);var i=Kl(n,l);for(u=0;u<s.length;u+=2){var p=s[u],g=s[u+1];p==="style"?cd(o,g):p==="dangerouslySetInnerHTML"?id(o,g):p==="children"?Zt(o,g):Tu(o,p,g,i)}switch(n){case"input":Wl(o,l);break;case"textarea":sd(o,l);break;case"select":var m=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var x=l.value;x!=null?ft(o,!!l.multiple,x,!1):m!==!!l.multiple&&(l.defaultValue!=null?ft(o,!!l.multiple,l.defaultValue,!0):ft(o,!!l.multiple,l.multiple?[]:"",!1))}o[nr]=l}catch(v){X(e,e.return,v)}}break;case 6:if(Ne(a,e),Xe(e),r&4){if(e.stateNode===null)throw Error(L(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(v){X(e,e.return,v)}}break;case 3:if(Ne(a,e),Xe(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{tr(a.containerInfo)}catch(v){X(e,e.return,v)}break;case 4:Ne(a,e),Xe(e);break;case 13:Ne(a,e),Xe(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(cn=$())),r&4&&Xs(e);break;case 22:if(p=t!==null&&t.memoizedState!==null,e.mode&1?(se=(i=se)||p,Ne(a,e),se=i):Ne(a,e),Xe(e),r&8192){if(i=e.memoizedState!==null,(e.stateNode.isHidden=i)&&!p&&e.mode&1)for(y=e,p=e.child;p!==null;){for(g=y=p;y!==null;){switch(m=y,x=m.child,m.tag){case 0:case 11:case 14:case 15:$t(4,m,m.return);break;case 1:dt(m,m.return);var C=m.stateNode;if(typeof C.componentWillUnmount=="function"){r=m,t=m.return;try{a=r,C.props=a.memoizedProps,C.state=a.memoizedState,C.componentWillUnmount()}catch(v){X(r,t,v)}}break;case 5:dt(m,m.return);break;case 22:if(m.memoizedState!==null){Ks(g);continue}}x!==null?(x.return=m,y=x):Ks(g)}p=p.sibling}e:for(p=null,g=e;;){if(g.tag===5){if(p===null){p=g;try{o=g.stateNode,i?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(n=g.stateNode,s=g.memoizedProps.style,u=s!=null&&s.hasOwnProperty("display")?s.display:null,n.style.display=fd("display",u))}catch(v){X(e,e.return,v)}}}else if(g.tag===6){if(p===null)try{g.stateNode.nodeValue=i?"":g.memoizedProps}catch(v){X(e,e.return,v)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;p===g&&(p=null),g=g.return}p===g&&(p=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:Ne(a,e),Xe(e),r&4&&Xs(e);break;case 21:break;default:Ne(a,e),Xe(e)}}function Xe(e){var a=e.flags;if(a&2){try{e:{for(var t=e.return;t!==null;){if(zi(t)){var r=t;break e}t=t.return}throw Error(L(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Zt(o,""),r.flags&=-33);var l=js(e);ku(e,l,o);break;case 3:case 4:var u=r.stateNode.containerInfo,n=js(e);wu(e,n,u);break;default:throw Error(L(161))}}catch(s){X(e,e.return,s)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Dp(e,a,t){y=e,Hi(e,a,t)}function Hi(e,a,t){for(var r=(e.mode&1)!==0;y!==null;){var o=y,l=o.child;if(o.tag===22&&r){var u=o.memoizedState!==null||Zr;if(!u){var n=o.alternate,s=n!==null&&n.memoizedState!==null||se;n=Zr;var i=se;if(Zr=u,(se=s)&&!i)for(y=o;y!==null;)u=y,s=u.child,u.tag===22&&u.memoizedState!==null?Qs(o):s!==null?(s.return=u,y=s):Qs(o);for(;l!==null;)y=l,Hi(l,a,t),l=l.sibling;y=o,Zr=n,se=i}$s(e,a,t)}else o.subtreeFlags&8772&&l!==null?(l.return=o,y=l):$s(e,a,t)}}function $s(e){for(;y!==null;){var a=y;if(a.flags&8772){var t=a.alternate;try{if(a.flags&8772)switch(a.tag){case 0:case 11:case 15:se||Vo(5,a);break;case 1:var r=a.stateNode;if(a.flags&4&&!se)if(t===null)r.componentDidMount();else{var o=a.elementType===a.type?t.memoizedProps:qe(a.type,t.memoizedProps);r.componentDidUpdate(o,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=a.updateQueue;l!==null&&Ts(a,l,r);break;case 3:var u=a.updateQueue;if(u!==null){if(t=null,a.child!==null)switch(a.child.tag){case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}Ts(a,u,t)}break;case 5:var n=a.stateNode;if(t===null&&a.flags&4){t=n;var s=a.memoizedProps;switch(a.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&t.focus();break;case"img":s.src&&(t.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(a.memoizedState===null){var i=a.alternate;if(i!==null){var p=i.memoizedState;if(p!==null){var g=p.dehydrated;g!==null&&tr(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(L(163))}se||a.flags&512&&yu(a)}catch(m){X(a,a.return,m)}}if(a===e){y=null;break}if(t=a.sibling,t!==null){t.return=a.return,y=t;break}y=a.return}}function Ks(e){for(;y!==null;){var a=y;if(a===e){y=null;break}var t=a.sibling;if(t!==null){t.return=a.return,y=t;break}y=a.return}}function Qs(e){for(;y!==null;){var a=y;try{switch(a.tag){case 0:case 11:case 15:var t=a.return;try{Vo(4,a)}catch(s){X(a,t,s)}break;case 1:var r=a.stateNode;if(typeof r.componentDidMount=="function"){var o=a.return;try{r.componentDidMount()}catch(s){X(a,o,s)}}var l=a.return;try{yu(a)}catch(s){X(a,l,s)}break;case 5:var u=a.return;try{yu(a)}catch(s){X(a,u,s)}}}catch(s){X(a,a.return,s)}if(a===e){y=null;break}var n=a.sibling;if(n!==null){n.return=a.return,y=n;break}y=a.return}}var Ap=Math.ceil,Ro=da.ReactCurrentDispatcher,dn=da.ReactCurrentOwner,Be=da.ReactCurrentBatchConfig,E=0,J=null,K=null,re=0,ye=0,it=Ma(0),Y=0,pr=null,Va=0,Wo=0,fn=0,Kt=null,Le=null,cn=0,yt=1/0,ea=null,Fo=!1,Pu=null,ya=null,Jr=!1,La=null,To=0,Qt=0,Du=null,no=-1,so=0;function pe(){return E&6?$():no!==-1?no:no=$()}function wa(e){return e.mode&1?E&2&&re!==0?re&-re:fp.transition!==null?(so===0&&(so=wd()),so):(e=U,e!==0||(e=window.event,e=e===void 0?16:Fd(e.type)),e):1}function Ve(e,a,t,r){if(50<Qt)throw Qt=0,Du=null,Error(L(185));mr(e,t,r),(!(E&2)||e!==J)&&(e===J&&(!(E&2)&&(Wo|=t),Y===4&&ga(e,re)),Ce(e,r),t===1&&E===0&&!(a.mode&1)&&(yt=$()+500,Ho&&Ra()))}function Ce(e,a){var t=e.callbackNode;pc(e,a);var r=go(e,e===J?re:0);if(r===0)t!==null&&os(t),e.callbackNode=null,e.callbackPriority=0;else if(a=r&-r,e.callbackPriority!==a){if(t!=null&&os(t),a===1)e.tag===0?ip(Ys.bind(null,e)):Qd(Ys.bind(null,e)),up(function(){!(E&6)&&Ra()}),t=null;else{switch(kd(r)){case 1:t=zu;break;case 4:t=Sd;break;case 16:t=mo;break;case 536870912:t=yd;break;default:t=mo}t=$i(t,_i.bind(null,e))}e.callbackPriority=a,e.callbackNode=t}}function _i(e,a){if(no=-1,so=0,E&6)throw Error(L(327));var t=e.callbackNode;if(ht()&&e.callbackNode!==t)return null;var r=go(e,e===J?re:0);if(r===0)return null;if(r&30||r&e.expiredLanes||a)a=Bo(e,r);else{a=r;var o=E;E|=2;var l=Vi();(J!==e||re!==a)&&(ea=null,yt=$()+500,Na(e,a));do try{Fp();break}catch(n){bi(e,n)}while(!0);Qu(),Ro.current=l,E=o,K!==null?a=0:(J=null,re=0,a=Y)}if(a!==0){if(a===2&&(o=eu(e),o!==0&&(r=o,a=Au(e,o))),a===1)throw t=pr,Na(e,0),ga(e,r),Ce(e,$()),t;if(a===6)ga(e,r);else{if(o=e.current.alternate,!(r&30)&&!Mp(o)&&(a=Bo(e,r),a===2&&(l=eu(e),l!==0&&(r=l,a=Au(e,l))),a===1))throw t=pr,Na(e,0),ga(e,r),Ce(e,$()),t;switch(e.finishedWork=o,e.finishedLanes=r,a){case 0:case 1:throw Error(L(345));case 2:Ea(e,Le,ea);break;case 3:if(ga(e,r),(r&130023424)===r&&(a=cn+500-$(),10<a)){if(go(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){pe(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=su(Ea.bind(null,e,Le,ea),a);break}Ea(e,Le,ea);break;case 4:if(ga(e,r),(r&4194240)===r)break;for(a=e.eventTimes,o=-1;0<r;){var u=31-be(r);l=1<<u,u=a[u],u>o&&(o=u),r&=~l}if(r=o,r=$()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Ap(r/1960))-r,10<r){e.timeoutHandle=su(Ea.bind(null,e,Le,ea),r);break}Ea(e,Le,ea);break;case 5:Ea(e,Le,ea);break;default:throw Error(L(329))}}}return Ce(e,$()),e.callbackNode===t?_i.bind(null,e):null}function Au(e,a){var t=Kt;return e.current.memoizedState.isDehydrated&&(Na(e,a).flags|=256),e=Bo(e,a),e!==2&&(a=Le,Le=t,a!==null&&Mu(a)),e}function Mu(e){Le===null?Le=e:Le.push.apply(Le,e)}function Mp(e){for(var a=e;;){if(a.flags&16384){var t=a.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var o=t[r],l=o.getSnapshot;o=o.value;try{if(!We(l(),o))return!1}catch{return!1}}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function ga(e,a){for(a&=~fn,a&=~Wo,e.suspendedLanes|=a,e.pingedLanes&=~a,e=e.expirationTimes;0<a;){var t=31-be(a),r=1<<t;e[t]=-1,a&=~r}}function Ys(e){if(E&6)throw Error(L(327));ht();var a=go(e,0);if(!(a&1))return Ce(e,$()),null;var t=Bo(e,a);if(e.tag!==0&&t===2){var r=eu(e);r!==0&&(a=r,t=Au(e,r))}if(t===1)throw t=pr,Na(e,0),ga(e,a),Ce(e,$()),t;if(t===6)throw Error(L(345));return e.finishedWork=e.current.alternate,e.finishedLanes=a,Ea(e,Le,ea),Ce(e,$()),null}function pn(e,a){var t=E;E|=1;try{return e(a)}finally{E=t,E===0&&(yt=$()+500,Ho&&Ra())}}function Wa(e){La!==null&&La.tag===0&&!(E&6)&&ht();var a=E;E|=1;var t=Be.transition,r=U;try{if(Be.transition=null,U=1,e)return e()}finally{U=r,Be.transition=t,E=a,!(E&6)&&Ra()}}function mn(){ye=it.current,_(it)}function Na(e,a){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,lp(t)),K!==null)for(t=K.return;t!==null;){var r=t;switch(Xu(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&vo();break;case 3:Ct(),_(Ie),_(de),tn();break;case 5:an(r);break;case 4:Ct();break;case 13:_(W);break;case 19:_(W);break;case 10:Yu(r.type._context);break;case 22:case 23:mn()}t=t.return}if(J=e,K=e=ka(e.current,null),re=ye=a,Y=0,pr=null,fn=Wo=Va=0,Le=Kt=null,Ua!==null){for(a=0;a<Ua.length;a++)if(t=Ua[a],r=t.interleaved,r!==null){t.interleaved=null;var o=r.next,l=t.pending;if(l!==null){var u=l.next;l.next=o,r.next=u}t.pending=r}Ua=null}return e}function bi(e,a){do{var t=K;try{if(Qu(),oo.current=Mo,Ao){for(var r=G.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Ao=!1}if(ba=0,Z=Q=G=null,Xt=!1,ir=0,dn.current=null,t===null||t.return===null){Y=1,pr=a,K=null;break}e:{var l=e,u=t.return,n=t,s=a;if(a=re,n.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var i=s,p=n,g=p.tag;if(!(p.mode&1)&&(g===0||g===11||g===15)){var m=p.alternate;m?(p.updateQueue=m.updateQueue,p.memoizedState=m.memoizedState,p.lanes=m.lanes):(p.updateQueue=null,p.memoizedState=null)}var x=Ns(u);if(x!==null){x.flags&=-257,qs(x,u,n,l,a),x.mode&1&&zs(l,i,a),a=x,s=i;var C=a.updateQueue;if(C===null){var v=new Set;v.add(s),a.updateQueue=v}else C.add(s);break e}else{if(!(a&1)){zs(l,i,a),gn();break e}s=Error(L(426))}}else if(b&&n.mode&1){var z=Ns(u);if(z!==null){!(z.flags&65536)&&(z.flags|=256),qs(z,u,n,l,a),$u(St(s,n));break e}}l=s=St(s,n),Y!==4&&(Y=2),Kt===null?Kt=[l]:Kt.push(l),l=u;do{switch(l.tag){case 3:l.flags|=65536,a&=-a,l.lanes|=a;var f=ki(l,s,a);Fs(l,f);break e;case 1:n=s;var d=l.type,c=l.stateNode;if(!(l.flags&128)&&(typeof d.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ya===null||!ya.has(c)))){l.flags|=65536,a&=-a,l.lanes|=a;var h=Pi(l,n,a);Fs(l,h);break e}}l=l.return}while(l!==null)}Gi(t)}catch(S){a=S,K===t&&t!==null&&(K=t=t.return);continue}break}while(!0)}function Vi(){var e=Ro.current;return Ro.current=Mo,e===null?Mo:e}function gn(){(Y===0||Y===3||Y===2)&&(Y=4),J===null||!(Va&268435455)&&!(Wo&268435455)||ga(J,re)}function Bo(e,a){var t=E;E|=2;var r=Vi();(J!==e||re!==a)&&(ea=null,Na(e,a));do try{Rp();break}catch(o){bi(e,o)}while(!0);if(Qu(),E=t,Ro.current=r,K!==null)throw Error(L(261));return J=null,re=0,Y}function Rp(){for(;K!==null;)Wi(K)}function Fp(){for(;K!==null&&!oc();)Wi(K)}function Wi(e){var a=Xi(e.alternate,e,ye);e.memoizedProps=e.pendingProps,a===null?Gi(e):K=a,dn.current=null}function Gi(e){var a=e;do{var t=a.alternate;if(e=a.return,a.flags&32768){if(t=wp(t,a),t!==null){t.flags&=32767,K=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Y=6,K=null;return}}else if(t=yp(t,a,ye),t!==null){K=t;return}if(a=a.sibling,a!==null){K=a;return}K=a=e}while(a!==null);Y===0&&(Y=5)}function Ea(e,a,t){var r=U,o=Be.transition;try{Be.transition=null,U=1,Tp(e,a,t,r)}finally{Be.transition=o,U=r}return null}function Tp(e,a,t,r){do ht();while(La!==null);if(E&6)throw Error(L(327));t=e.finishedWork;var o=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(L(177));e.callbackNode=null,e.callbackPriority=0;var l=t.lanes|t.childLanes;if(mc(e,l),e===J&&(K=J=null,re=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Jr||(Jr=!0,$i(mo,function(){return ht(),null})),l=(t.flags&15990)!==0,t.subtreeFlags&15990||l){l=Be.transition,Be.transition=null;var u=U;U=1;var n=E;E|=4,dn.current=null,Pp(e,t),qi(t,e),ep(uu),ho=!!lu,uu=lu=null,e.current=t,Dp(t,e,o),lc(),E=n,U=u,Be.transition=l}else e.current=t;if(Jr&&(Jr=!1,La=e,To=o),l=e.pendingLanes,l===0&&(ya=null),sc(t.stateNode,r),Ce(e,$()),a!==null)for(r=e.onRecoverableError,t=0;t<a.length;t++)o=a[t],r(o.value,{componentStack:o.stack,digest:o.digest});if(Fo)throw Fo=!1,e=Pu,Pu=null,e;return To&1&&e.tag!==0&&ht(),l=e.pendingLanes,l&1?e===Du?Qt++:(Qt=0,Du=e):Qt=0,Ra(),null}function ht(){if(La!==null){var e=kd(To),a=Be.transition,t=U;try{if(Be.transition=null,U=16>e?16:e,La===null)var r=!1;else{if(e=La,La=null,To=0,E&6)throw Error(L(331));var o=E;for(E|=4,y=e.current;y!==null;){var l=y,u=l.child;if(y.flags&16){var n=l.deletions;if(n!==null){for(var s=0;s<n.length;s++){var i=n[s];for(y=i;y!==null;){var p=y;switch(p.tag){case 0:case 11:case 15:$t(8,p,l)}var g=p.child;if(g!==null)g.return=p,y=g;else for(;y!==null;){p=y;var m=p.sibling,x=p.return;if(Ui(p),p===i){y=null;break}if(m!==null){m.return=x,y=m;break}y=x}}}var C=l.alternate;if(C!==null){var v=C.child;if(v!==null){C.child=null;do{var z=v.sibling;v.sibling=null,v=z}while(v!==null)}}y=l}}if(l.subtreeFlags&2064&&u!==null)u.return=l,y=u;else e:for(;y!==null;){if(l=y,l.flags&2048)switch(l.tag){case 0:case 11:case 15:$t(9,l,l.return)}var f=l.sibling;if(f!==null){f.return=l.return,y=f;break e}y=l.return}}var d=e.current;for(y=d;y!==null;){u=y;var c=u.child;if(u.subtreeFlags&2064&&c!==null)c.return=u,y=c;else e:for(u=d;y!==null;){if(n=y,n.flags&2048)try{switch(n.tag){case 0:case 11:case 15:Vo(9,n)}}catch(S){X(n,n.return,S)}if(n===u){y=null;break e}var h=n.sibling;if(h!==null){h.return=n.return,y=h;break e}y=n.return}}if(E=o,Ra(),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(Oo,e)}catch{}r=!0}return r}finally{U=t,Be.transition=a}}return!1}function Zs(e,a,t){a=St(t,a),a=ki(e,a,1),e=Sa(e,a,1),a=pe(),e!==null&&(mr(e,1,a),Ce(e,a))}function X(e,a,t){if(e.tag===3)Zs(e,e,t);else for(;a!==null;){if(a.tag===3){Zs(a,e,t);break}else if(a.tag===1){var r=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ya===null||!ya.has(r))){e=St(t,e),e=Pi(a,e,1),a=Sa(a,e,1),e=pe(),a!==null&&(mr(a,1,e),Ce(a,e));break}}a=a.return}}function Bp(e,a,t){var r=e.pingCache;r!==null&&r.delete(a),a=pe(),e.pingedLanes|=e.suspendedLanes&t,J===e&&(re&t)===t&&(Y===4||Y===3&&(re&130023424)===re&&500>$()-cn?Na(e,0):fn|=t),Ce(e,a)}function ji(e,a){a===0&&(e.mode&1?(a=qr,qr<<=1,!(qr&130023424)&&(qr=4194304)):a=1);var t=pe();e=na(e,a),e!==null&&(mr(e,a,t),Ce(e,t))}function Ep(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),ji(e,t)}function Op(e,a){var t=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(t=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(L(314))}r!==null&&r.delete(a),ji(e,t)}var Xi;Xi=function(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps||Ie.current)xe=!0;else{if(!(e.lanes&t)&&!(a.flags&128))return xe=!1,Sp(e,a,t);xe=!!(e.flags&131072)}else xe=!1,b&&a.flags&1048576&&Yd(a,yo,a.index);switch(a.lanes=0,a.tag){case 2:var r=a.type;uo(e,a),e=a.pendingProps;var o=xt(a,de.current);gt(a,t),o=on(null,a,r,e,o,t);var l=ln();return a.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(a.tag=1,a.memoizedState=null,a.updateQueue=null,ve(r)?(l=!0,Co(a)):l=!1,a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ju(a),o.updater=bo,a.stateNode=o,o._reactInternals=a,gu(a,r,e,t),a=xu(null,a,r,!0,l,t)):(a.tag=0,b&&l&&ju(a),ce(null,a,o,t),a=a.child),a;case 16:r=a.elementType;e:{switch(uo(e,a),e=a.pendingProps,o=r._init,r=o(r._payload),a.type=r,o=a.tag=zp(r),e=qe(r,e),o){case 0:a=Lu(null,a,r,e,t);break e;case 1:a=bs(null,a,r,e,t);break e;case 11:a=Hs(null,a,r,e,t);break e;case 14:a=_s(null,a,r,qe(r.type,e),t);break e}throw Error(L(306,r,""))}return a;case 0:return r=a.type,o=a.pendingProps,o=a.elementType===r?o:qe(r,o),Lu(e,a,r,o,t);case 1:return r=a.type,o=a.pendingProps,o=a.elementType===r?o:qe(r,o),bs(e,a,r,o,t);case 3:e:{if(Ri(a),e===null)throw Error(L(387));r=a.pendingProps,l=a.memoizedState,o=l.element,ri(e,a),Po(a,r,null,t);var u=a.memoizedState;if(r=u.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},a.updateQueue.baseState=l,a.memoizedState=l,a.flags&256){o=St(Error(L(423)),a),a=Vs(e,a,r,t,o);break e}else if(r!==o){o=St(Error(L(424)),a),a=Vs(e,a,r,t,o);break e}else for(we=Ca(a.stateNode.containerInfo.firstChild),ke=a,b=!0,_e=null,t=ai(a,null,r,t),a.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(It(),r===o){a=sa(e,a,t);break e}ce(e,a,r,t)}a=a.child}return a;case 5:return oi(a),e===null&&cu(a),r=a.type,o=a.pendingProps,l=e!==null?e.memoizedProps:null,u=o.children,nu(r,o)?u=null:l!==null&&nu(r,l)&&(a.flags|=32),Mi(e,a),ce(e,a,u,t),a.child;case 6:return e===null&&cu(a),null;case 13:return Fi(e,a,t);case 4:return en(a,a.stateNode.containerInfo),r=a.pendingProps,e===null?a.child=vt(a,null,r,t):ce(e,a,r,t),a.child;case 11:return r=a.type,o=a.pendingProps,o=a.elementType===r?o:qe(r,o),Hs(e,a,r,o,t);case 7:return ce(e,a,a.pendingProps,t),a.child;case 8:return ce(e,a,a.pendingProps.children,t),a.child;case 12:return ce(e,a,a.pendingProps.children,t),a.child;case 10:e:{if(r=a.type._context,o=a.pendingProps,l=a.memoizedProps,u=o.value,q(wo,r._currentValue),r._currentValue=u,l!==null)if(We(l.value,u)){if(l.children===o.children&&!Ie.current){a=sa(e,a,t);break e}}else for(l=a.child,l!==null&&(l.return=a);l!==null;){var n=l.dependencies;if(n!==null){u=l.child;for(var s=n.firstContext;s!==null;){if(s.context===r){if(l.tag===1){s=oa(-1,t&-t),s.tag=2;var i=l.updateQueue;if(i!==null){i=i.shared;var p=i.pending;p===null?s.next=s:(s.next=p.next,p.next=s),i.pending=s}}l.lanes|=t,s=l.alternate,s!==null&&(s.lanes|=t),pu(l.return,t,a),n.lanes|=t;break}s=s.next}}else if(l.tag===10)u=l.type===a.type?null:l.child;else if(l.tag===18){if(u=l.return,u===null)throw Error(L(341));u.lanes|=t,n=u.alternate,n!==null&&(n.lanes|=t),pu(u,t,a),u=l.sibling}else u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===a){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}ce(e,a,o.children,t),a=a.child}return a;case 9:return o=a.type,r=a.pendingProps.children,gt(a,t),o=Ee(o),r=r(o),a.flags|=1,ce(e,a,r,t),a.child;case 14:return r=a.type,o=qe(r,a.pendingProps),o=qe(r.type,o),_s(e,a,r,o,t);case 15:return Di(e,a,a.type,a.pendingProps,t);case 17:return r=a.type,o=a.pendingProps,o=a.elementType===r?o:qe(r,o),uo(e,a),a.tag=1,ve(r)?(e=!0,Co(a)):e=!1,gt(a,t),wi(a,r,o),gu(a,r,o,t),xu(null,a,r,!0,e,t);case 19:return Ti(e,a,t);case 22:return Ai(e,a,t)}throw Error(L(156,a.tag))};function $i(e,a){return Cd(e,a)}function Up(e,a,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Te(e,a,t,r){return new Up(e,a,t,r)}function hn(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zp(e){if(typeof e=="function")return hn(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Eu)return 11;if(e===Ou)return 14}return 2}function ka(e,a){var t=e.alternate;return t===null?(t=Te(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function io(e,a,t,r,o,l){var u=2;if(r=e,typeof e=="function")hn(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case et:return qa(t.children,o,l,a);case Bu:u=8,o|=8;break;case ql:return e=Te(12,t,a,o|2),e.elementType=ql,e.lanes=l,e;case Hl:return e=Te(13,t,a,o),e.elementType=Hl,e.lanes=l,e;case _l:return e=Te(19,t,a,o),e.elementType=_l,e.lanes=l,e;case od:return Go(t,o,l,a);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case td:u=10;break e;case rd:u=9;break e;case Eu:u=11;break e;case Ou:u=14;break e;case ca:u=16,r=null;break e}throw Error(L(130,e==null?e:typeof e,""))}return a=Te(u,t,a,o),a.elementType=e,a.type=r,a.lanes=l,a}function qa(e,a,t,r){return e=Te(7,e,r,a),e.lanes=t,e}function Go(e,a,t,r){return e=Te(22,e,r,a),e.elementType=od,e.lanes=t,e.stateNode={isHidden:!1},e}function Ul(e,a,t){return e=Te(6,e,null,a),e.lanes=t,e}function zl(e,a,t){return a=Te(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}function Np(e,a,t,r,o){this.tag=a,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vl(0),this.expirationTimes=vl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ln(e,a,t,r,o,l,u,n,s){return e=new Np(e,a,t,n,s),a===1?(a=1,l===!0&&(a|=8)):a=0,l=Te(3,null,null,a),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ju(l),e}function qp(e,a,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ja,key:r==null?null:""+r,children:e,containerInfo:a,implementation:t}}function Ki(e){if(!e)return Da;e=e._reactInternals;e:{if(ja(e)!==e||e.tag!==1)throw Error(L(170));var a=e;do{switch(a.tag){case 3:a=a.stateNode.context;break e;case 1:if(ve(a.type)){a=a.stateNode.__reactInternalMemoizedMergedChildContext;break e}}a=a.return}while(a!==null);throw Error(L(171))}if(e.tag===1){var t=e.type;if(ve(t))return Kd(e,t,a)}return a}function Qi(e,a,t,r,o,l,u,n,s){return e=Ln(t,r,!0,e,o,l,u,n,s),e.context=Ki(null),t=e.current,r=pe(),o=wa(t),l=oa(r,o),l.callback=a??null,Sa(t,l,o),e.current.lanes=o,mr(e,o,r),Ce(e,r),e}function jo(e,a,t,r){var o=a.current,l=pe(),u=wa(o);return t=Ki(t),a.context===null?a.context=t:a.pendingContext=t,a=oa(l,u),a.payload={element:e},r=r===void 0?null:r,r!==null&&(a.callback=r),e=Sa(o,a,u),e!==null&&(Ve(e,o,u,l),ro(e,o,u)),u}function Eo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Js(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function xn(e,a){Js(e,a),(e=e.alternate)&&Js(e,a)}function Hp(){return null}var Yi=typeof reportError=="function"?reportError:function(e){console.error(e)};function In(e){this._internalRoot=e}Xo.prototype.render=In.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(L(409));jo(e,a,null,null)};Xo.prototype.unmount=In.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Wa(function(){jo(null,e,null,null)}),a[ua]=null}};function Xo(e){this._internalRoot=e}Xo.prototype.unstable_scheduleHydration=function(e){if(e){var a=Ad();e={blockedOn:null,target:e,priority:a};for(var t=0;t<ma.length&&a!==0&&a<ma[t].priority;t++);ma.splice(t,0,e),t===0&&Rd(e)}};function vn(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function $o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ed(){}function _p(e,a,t,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var i=Eo(u);l.call(i)}}var u=Qi(a,r,e,0,null,!1,!1,"",ed);return e._reactRootContainer=u,e[ua]=u.current,lr(e.nodeType===8?e.parentNode:e),Wa(),u}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var n=r;r=function(){var i=Eo(s);n.call(i)}}var s=Ln(e,0,!1,null,null,!1,!1,"",ed);return e._reactRootContainer=s,e[ua]=s.current,lr(e.nodeType===8?e.parentNode:e),Wa(function(){jo(a,s,t,r)}),s}function Ko(e,a,t,r,o){var l=t._reactRootContainer;if(l){var u=l;if(typeof o=="function"){var n=o;o=function(){var s=Eo(u);n.call(s)}}jo(a,u,e,o)}else u=_p(t,a,e,o,r);return Eo(u)}Pd=function(e){switch(e.tag){case 3:var a=e.stateNode;if(a.current.memoizedState.isDehydrated){var t=Ht(a.pendingLanes);t!==0&&(Nu(a,t|1),Ce(a,$()),!(E&6)&&(yt=$()+500,Ra()))}break;case 13:Wa(function(){var r=na(e,1);if(r!==null){var o=pe();Ve(r,e,1,o)}}),xn(e,1)}};qu=function(e){if(e.tag===13){var a=na(e,134217728);if(a!==null){var t=pe();Ve(a,e,134217728,t)}xn(e,134217728)}};Dd=function(e){if(e.tag===13){var a=wa(e),t=na(e,a);if(t!==null){var r=pe();Ve(t,e,a,r)}xn(e,a)}};Ad=function(){return U};Md=function(e,a){var t=U;try{return U=e,a()}finally{U=t}};Yl=function(e,a,t){switch(a){case"input":if(Wl(e,t),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+a)+'][type="radio"]'),a=0;a<t.length;a++){var r=t[a];if(r!==e&&r.form===e.form){var o=qo(r);if(!o)throw Error(L(90));ud(r),Wl(r,o)}}}break;case"textarea":sd(e,t);break;case"select":a=t.value,a!=null&&ft(e,!!t.multiple,a,!1)}};gd=pn;hd=Wa;var bp={usingClientEntryPoint:!1,Events:[hr,ot,qo,pd,md,pn]},Ut={findFiberByHostInstance:Oa,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vp={bundleType:Ut.bundleType,version:Ut.version,rendererPackageName:Ut.rendererPackageName,rendererConfig:Ut.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:da.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Id(e),e===null?null:e.stateNode},findFiberByHostInstance:Ut.findFiberByHostInstance||Hp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(zt=__REACT_DEVTOOLS_GLOBAL_HOOK__,!zt.isDisabled&&zt.supportsFiber))try{Oo=zt.inject(Vp),Qe=zt}catch{}var zt;Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bp;Ae.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vn(a))throw Error(L(200));return qp(e,a,null,t)};Ae.createRoot=function(e,a){if(!vn(e))throw Error(L(299));var t=!1,r="",o=Yi;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),a=Ln(e,1,!1,null,null,t,!1,r,o),e[ua]=a.current,lr(e.nodeType===8?e.parentNode:e),new In(a)};Ae.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(L(188)):(e=Object.keys(e).join(","),Error(L(268,e)));return e=Id(a),e=e===null?null:e.stateNode,e};Ae.flushSync=function(e){return Wa(e)};Ae.hydrate=function(e,a,t){if(!$o(a))throw Error(L(200));return Ko(null,e,a,!0,t)};Ae.hydrateRoot=function(e,a,t){if(!vn(e))throw Error(L(405));var r=t!=null&&t.hydratedSources||null,o=!1,l="",u=Yi;if(t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),a=Qi(a,null,e,1,t??null,o,!1,l,u),e[ua]=a.current,lr(e),r)for(e=0;e<r.length;e++)t=r[e],o=t._getVersion,o=o(t._source),a.mutableSourceEagerHydrationData==null?a.mutableSourceEagerHydrationData=[t,o]:a.mutableSourceEagerHydrationData.push(t,o);return new Xo(a)};Ae.render=function(e,a,t){if(!$o(a))throw Error(L(200));return Ko(null,e,a,!1,t)};Ae.unmountComponentAtNode=function(e){if(!$o(e))throw Error(L(40));return e._reactRootContainer?(Wa(function(){Ko(null,null,e,!1,function(){e._reactRootContainer=null,e[ua]=null})}),!0):!1};Ae.unstable_batchedUpdates=pn;Ae.unstable_renderSubtreeIntoContainer=function(e,a,t,r){if(!$o(t))throw Error(L(200));if(e==null||e._reactInternals===void 0)throw Error(L(38));return Ko(e,a,t,!1,r)};Ae.version="18.3.1-next-f1338f8080-20240426"});var af=Ze((dm,ef)=>{"use strict";function Ji(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ji)}catch(e){console.error(e)}}Ji(),ef.exports=Zi()});var rf=Ze(Cn=>{"use strict";var tf=af();Cn.createRoot=tf.createRoot,Cn.hydrateRoot=tf.hydrateRoot;var im});var sf=Ze(Jo=>{"use strict";var Wp=Je(),Gp=Symbol.for("react.element"),jp=Symbol.for("react.fragment"),Xp=Object.prototype.hasOwnProperty,$p=Wp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Kp={key:!0,ref:!0,__self:!0,__source:!0};function nf(e,a,t){var r,o={},l=null,u=null;t!==void 0&&(l=""+t),a.key!==void 0&&(l=""+a.key),a.ref!==void 0&&(u=a.ref);for(r in a)Xp.call(a,r)&&!Kp.hasOwnProperty(r)&&(o[r]=a[r]);if(e&&e.defaultProps)for(r in a=e.defaultProps,a)o[r]===void 0&&(o[r]=a[r]);return{$$typeof:Gp,type:e,key:l,ref:u,props:o,_owner:$p.current}}Jo.Fragment=jp;Jo.jsx=nf;Jo.jsxs=nf});var Ge=Ze((Ym,df)=>{"use strict";df.exports=sf()});var xf=ae(rf(),1);var Qo=class{constructor(a){this.port=a;this.ws=null;this.listeners=new Set;this.stateListeners=new Set;this.queue=[];this.reconnectDelay=500;this.closedByUser=!1}get state(){return this.ws?this.ws.readyState===WebSocket.OPEN?"open":this.ws.readyState===WebSocket.CONNECTING?"connecting":"closed":"closed"}connect(){this.closedByUser=!1,this.open()}open(){if(this.ws&&(this.ws.readyState===WebSocket.OPEN||this.ws.readyState===WebSocket.CONNECTING))return;this.emitState("connecting");let a=new WebSocket(`ws://localhost:${this.port}/ws`);this.ws=a,a.onopen=()=>{this.reconnectDelay=500,this.emitState("open");for(let t of this.queue.splice(0))a.send(JSON.stringify(t))},a.onmessage=t=>{let r;try{r=JSON.parse(t.data)}catch{return}for(let o of this.listeners)o(r)},a.onclose=()=>{this.emitState("closed"),this.closedByUser||(setTimeout(()=>this.open(),this.reconnectDelay),this.reconnectDelay=Math.min(this.reconnectDelay*2,1e4))},a.onerror=()=>a.close()}send(a){this.ws?.readyState===WebSocket.OPEN?this.ws.send(JSON.stringify(a)):this.queue.push(a)}onMessage(a){return this.listeners.add(a),()=>this.listeners.delete(a)}onStateChange(a){return this.stateListeners.add(a),()=>this.stateListeners.delete(a)}close(){this.closedByUser=!0,this.ws?.close()}emitState(a){for(let t of this.stateListeners)t(a)}};var Se=ae(Je(),1);var $a=ae(Je(),1);var Zo=ae(Je());var of=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Yo=(...e)=>e.filter((a,t,r)=>!!a&&r.indexOf(a)===t).join(" ");var xr=ae(Je());var lf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var uf=(0,xr.forwardRef)(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...n},s)=>(0,xr.createElement)("svg",{ref:s,...lf,width:a,height:a,stroke:e,strokeWidth:r?Number(t)*24/Number(a):t,className:Yo("lucide",o),...n},[...u.map(([i,p])=>(0,xr.createElement)(i,p)),...Array.isArray(l)?l:[l]]));var ee=(e,a)=>{let t=(0,Zo.forwardRef)(({className:r,...o},l)=>(0,Zo.createElement)(uf,{ref:l,iconNode:a,className:Yo(`lucide-${of(e)}`,r),...o}));return t.displayName=`${e}`,t};var Ir=ee("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var vr=ee("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]]);var Xa=ee("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);var Cr=ee("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var Sr=ee("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);var yr=ee("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var wr=ee("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);var kr=ee("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var Pr=ee("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var O=ae(Ge(),1);function ff({isEnabled:e,onToggle:a,isDocked:t,onDockToggle:r,children:o}){let[l,u]=(0,$a.useState)("top-right"),[n,s]=(0,$a.useState)(!1),[i,p]=(0,$a.useState)(!1);return(0,O.jsxs)(O.Fragment,{children:[e&&(0,O.jsx)("div",{style:{[`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 2147483643;
    border: 1px solid var(--dide-cream-border);
    border-radius: 0;
  `]:!0},className:"dide-frame-edge"}),e&&(0,O.jsxs)("div",{className:`dide-floating-toolbar dide-toolbar-${l}`,children:[(0,O.jsx)(el,{icon:Xa,title:"Toggle overlay",onClick:()=>a(!e)}),(0,O.jsx)(el,{icon:yr,title:"Command palette (\u2318K)",onClick:()=>p(!i)}),(0,O.jsx)(el,{icon:wr,title:"Settings",onClick:()=>s(!n)}),(0,O.jsx)(el,{icon:Cr,title:t?"Undock":"Dock",onClick:()=>r(!t)})]}),n&&(0,O.jsxs)("div",{className:`dide-frame-panel dide-panel-${l}`,children:[(0,O.jsx)(Qp,{title:"Design IDE",onClose:()=>s(!1)}),(0,O.jsx)(Yp,{children:o})]}),i&&(0,O.jsx)(Zp,{onClose:()=>p(!1)}),(0,O.jsx)("style",{children:`
        /* Frame edge - subtle border around entire viewport */
        .dide-frame-edge {
          box-shadow: inset 0 0 0 1px var(--dide-cream-border);
          animation: dide-frame-fade-in 200ms var(--dide-ease);
        }

        @keyframes dide-frame-fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Floating toolbar - minimal icon controls */
        .dide-floating-toolbar {
          position: fixed;
          z-index: 2147483644;
          display: flex;
          gap: 4px;
          padding: var(--dide-space-2);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow);
          opacity: 0.8;
          transition: opacity var(--dide-duration) var(--dide-ease);
        }

        .dide-floating-toolbar:hover {
          opacity: 1;
        }

        /* Toolbar positions */
        .dide-toolbar-top-right {
          top: var(--dide-space-4);
          right: var(--dide-space-4);
        }

        .dide-toolbar-top-left {
          top: var(--dide-space-4);
          left: var(--dide-space-4);
        }

        .dide-toolbar-bottom-right {
          bottom: var(--dide-space-4);
          right: var(--dide-space-4);
        }

        /* Toolbar button */
        .dide-toolbar-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: transparent;
          border: none;
          border-radius: var(--dide-radius-sm);
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          padding: 0;
          margin: 0;
        }

        .dide-toolbar-button:hover {
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
          transform: scale(1.05);
        }

        .dide-toolbar-button:active {
          transform: scale(0.95);
        }

        /* Frame panel - slides in from edge */
        .dide-frame-panel {
          position: fixed;
          z-index: 2147483644;
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          box-shadow: var(--dide-shadow-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: dide-panel-slide-in 240ms var(--dide-ease);
          max-height: 80vh;
        }

        .dide-panel-top-right {
          top: 60px;
          right: var(--dide-space-4);
          width: 400px;
          border-radius: var(--dide-radius);
          max-width: calc(100vw - 32px);
        }

        .dide-panel-top-left {
          top: 60px;
          left: var(--dide-space-4);
          width: 400px;
          border-radius: var(--dide-radius);
          max-width: calc(100vw - 32px);
        }

        .dide-panel-bottom-right {
          bottom: 60px;
          right: var(--dide-space-4);
          width: 400px;
          border-radius: var(--dide-radius);
          max-width: calc(100vw - 32px);
        }

        @keyframes dide-panel-slide-in {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Panel header */
        .dide-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--dide-space-3) var(--dide-space-4);
          border-bottom: 1px solid var(--dide-cream-border);
          flex-shrink: 0;
        }

        .dide-panel-header-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--dide-cream-text);
          margin: 0;
          padding: 0;
        }

        .dide-panel-header-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          background: transparent;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          padding: 0;
          margin: 0;
        }

        .dide-panel-header-close:hover {
          color: var(--dide-cream-text);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
        }

        /* Panel content - scrollable */
        .dide-panel-content {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding: var(--dide-space-4);
        }

        /* Command palette - centered modal */
        .dide-command-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 2147483645;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 20vh;
          animation: dide-backdrop-fade-in 150ms ease-out;
        }

        @keyframes dide-backdrop-fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .dide-command-modal {
          width: 100%;
          max-width: 500px;
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow-lg);
          overflow: hidden;
          animation: dide-command-slide-in 200ms var(--dide-ease);
        }

        @keyframes dide-command-slide-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Command input */
        .dide-command-input {
          width: 100%;
          padding: var(--dide-space-3) var(--dide-space-4);
          border: none;
          border-bottom: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
          font-size: 13px;
          font-family: var(--dide-font);
        }

        .dide-command-input::placeholder {
          color: var(--dide-cream-text-tertiary);
        }

        .dide-command-input:focus {
          outline: none;
          background: var(--dide-cream-surface-hover);
        }

        /* Command list */
        .dide-command-list {
          max-height: 300px;
          overflow-y: auto;
          padding: var(--dide-space-2);
        }

        .dide-command-item {
          padding: var(--dide-space-2) var(--dide-space-3);
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          transition: all var(--dide-duration-fast) var(--dide-ease);
          font-size: 12px;
          color: var(--dide-cream-text-secondary);
        }

        .dide-command-item:hover {
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
        }

        .dide-command-item.active {
          background: var(--dide-cream-accent-muted);
          color: var(--dide-cream-accent);
          font-weight: 500;
        }
      `})]})}function el({icon:e,title:a,onClick:t}){return(0,O.jsx)("button",{className:"dide-toolbar-button",title:a,onClick:t,type:"button",children:(0,O.jsx)(e,{size:16})})}function Qp({title:e,onClose:a}){return(0,O.jsxs)("div",{className:"dide-panel-header",children:[(0,O.jsx)("h2",{className:"dide-panel-header-title",children:e}),(0,O.jsx)("button",{className:"dide-panel-header-close",onClick:a,type:"button",title:"Close",children:(0,O.jsx)(Pr,{size:16})})]})}function Yp({children:e}){return(0,O.jsx)("div",{className:"dide-panel-content",children:e})}function Zp({onClose:e}){let[a,t]=$a.default.useState(""),[r,o]=$a.default.useState(0),u=[{id:"pick",label:"Pick element (\u2318P)",icon:"\u{1F3AF}"},{id:"audit",label:"Audit element (\u2318A)",icon:"\u2713"},{id:"draw",label:"Draw on canvas (\u2318D)",icon:"\u{1F58C}\uFE0F"},{id:"version",label:"Capture version (\u2318V)",icon:"\u{1F4F8}"},{id:"chat",label:"Chat with Claude (\u2318/)",icon:"\u{1F4AC}"},{id:"export",label:"Export violations",icon:"\u{1F4E5}"}].filter(n=>n.label.toLowerCase().includes(a.toLowerCase()));return(0,O.jsx)("div",{className:"dide-command-backdrop",onClick:e,children:(0,O.jsxs)("div",{className:"dide-command-modal",onClick:n=>n.stopPropagation(),children:[(0,O.jsx)("input",{className:"dide-command-input",type:"text",placeholder:"Search commands... (\u2318K)",value:a,onChange:n=>{t(n.target.value),o(0)},onKeyDown:n=>{n.key==="Escape"&&e(),n.key==="ArrowDown"&&o(Math.min(r+1,u.length-1)),n.key==="ArrowUp"&&o(Math.max(r-1,0)),n.key==="Enter"&&e()},autoFocus:!0}),(0,O.jsx)("div",{className:"dide-command-list",children:u.length===0?(0,O.jsx)("div",{style:{padding:"var(--dide-space-4)",color:"var(--dide-cream-text-tertiary)",textAlign:"center"},children:"No commands found"}):u.map((n,s)=>(0,O.jsxs)("div",{className:`dide-command-item ${s===r?"active":""}`,onClick:()=>e(),children:[(0,O.jsx)("span",{children:n.icon})," ",n.label]},n.id))})]})})}var cf=ae(Je(),1),T=ae(Ge(),1),Jp=[{id:"pick",label:"Pick",icon:"\u{1F3AF}",shortcut:"\u2318P"},{id:"search",label:"Search",icon:"\u{1F4CB}",shortcut:"\u2318K"},{id:"draw",label:"Draw",icon:"\u{1F58C}\uFE0F",shortcut:"\u2318D"},{id:"capture",label:"Capture",icon:"\u{1F4F8}",shortcut:"\u2318V"},{id:"audit",label:"Audit",icon:"\u2713",shortcut:"\u2318A"},{id:"chat",label:"Chat",icon:"\u{1F4AC}",shortcut:"\u2318/"}],em=[{name:"Skiper UI",url:"https://skiper-ui.com/",category:"animated"},{name:"Evil Charts",url:"https://evilcharts.com/",category:"charts"},{name:"Cult UI",url:"https://www.cult-ui.com/",category:"animated"},{name:"Chanh Dai",url:"https://chanhdai.com/",category:"craft"},{name:"React Bits",url:"https://reactbits.dev/",category:"effects"},{name:"Sonner",url:"https://sonner.emilkowal.ski/",category:"notifications"},{name:"cmdk",url:"https://github.com/dip/cmdk",category:"search"},{name:"NumberFlow",url:"https://number-flow.barvian.me/",category:"animation"},{name:"input-otp",url:"https://input-otp.rodz.dev/",category:"input"},{name:"Leva",url:"https://leva.pmnd.rs/",category:"inspector"},{name:"Virtuoso",url:"https://virtuoso.dev/",category:"scroll"},{name:"dnd kit",url:"https://dndkit.com/",category:"interaction"},{name:"Radix UI",url:"https://www.radix-ui.com/",category:"primitive"},{name:"shadcn/ui",url:"https://ui.shadcn.com/",category:"component"},{name:"Blocks.so",url:"https://blocks.so/",category:"blocks"},{name:"Motion Primitives",url:"https://motionprimitives.com/",category:"motion"}];function pf({onToolClick:e,activeTools:a,artifacts:t,onRemoveArtifact:r,writingBoxContent:o,onWritingBoxChange:l}){let[u,n]=(0,cf.useState)(!1);return(0,T.jsxs)("div",{className:"dide-toolbar-panel",children:[(0,T.jsxs)("div",{className:"dide-toolbar-sidebar",children:[Jp.map(s=>(0,T.jsx)("button",{className:`dide-tool-button ${a.has(s.id)?"active":""}`,onClick:()=>e(s.id),title:`${s.label} (${s.shortcut})`,type:"button",children:(0,T.jsx)("span",{className:"tool-icon",children:s.icon})},s.id)),(0,T.jsx)("div",{className:"dide-toolbar-divider"}),(0,T.jsx)("button",{className:"dide-tool-button",onClick:()=>n(!u),title:"Component Library",type:"button",children:(0,T.jsx)("span",{className:"tool-icon",children:"\u{1F4DA}"})})]}),(0,T.jsxs)("div",{className:"dide-toolbar-center",children:[(0,T.jsxs)("div",{className:"dide-writing-box",children:[(0,T.jsx)("textarea",{className:"dide-textarea",placeholder:"Write notes, prompts, or questions here...",value:o,onChange:s=>l(s.target.value)}),(0,T.jsxs)("div",{className:"dide-textarea-footer",children:[(0,T.jsxs)("span",{className:"char-count",children:[o.length," chars"]}),(0,T.jsx)("button",{className:"dide-send-button",type:"button",children:"Send to Claude"})]})]}),t.length>0&&(0,T.jsxs)("div",{className:"dide-artifacts-section",children:[(0,T.jsx)("div",{className:"artifacts-header",children:(0,T.jsxs)("h4",{children:["Artifacts (",t.length,")"]})}),(0,T.jsx)("div",{className:"artifacts-list",children:t.map(s=>(0,T.jsxs)("div",{className:"artifact-item",children:[(0,T.jsxs)("div",{className:"artifact-icon",children:[s.type==="screenshot"&&"\u{1F4F8}",s.type==="drawing"&&"\u{1F58C}\uFE0F",s.type==="audit"&&"\u2713",s.type==="version"&&"\u{1F4E6}",s.type==="chat"&&"\u{1F4AC}"]}),(0,T.jsxs)("div",{className:"artifact-info",children:[(0,T.jsx)("div",{className:"artifact-name",children:s.name}),(0,T.jsx)("div",{className:"artifact-time",children:new Date(s.timestamp).toLocaleTimeString()})]}),(0,T.jsx)("button",{className:"artifact-remove",onClick:()=>r(s.id),type:"button",title:"Remove",children:"\xD7"})]},s.id))})]}),u&&(0,T.jsxs)("div",{className:"dide-component-library",children:[(0,T.jsxs)("div",{className:"library-header",children:[(0,T.jsx)("h4",{children:"Component Libraries"}),(0,T.jsx)("button",{onClick:()=>n(!1),type:"button",children:"\u2715"})]}),(0,T.jsx)("div",{className:"library-grid",children:em.map(s=>(0,T.jsxs)("a",{href:s.url,target:"_blank",rel:"noopener noreferrer",className:"library-card",title:s.category,children:[(0,T.jsx)("div",{className:"library-name",children:s.name}),(0,T.jsx)("div",{className:"library-category",children:s.category})]},s.name))})]})]}),(0,T.jsx)("style",{children:`
        .dide-toolbar-panel {
          position: fixed;
          bottom: var(--dide-space-4);
          left: 50%;
          transform: translateX(-50%);
          z-index: 2147483644;
          display: flex;
          gap: var(--dide-space-3);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow-lg);
          overflow: hidden;
          max-width: 90vw;
          max-height: 70vh;
          animation: dide-toolbar-slide-up 240ms var(--dide-ease);
        }

        @keyframes dide-toolbar-slide-up {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }

        /* Toolbar sidebar */
        .dide-toolbar-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-1);
          padding: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border-right: 1px solid var(--dide-cream-border);
          align-items: center;
          flex-shrink: 0;
        }

        /* Tool buttons */
        .dide-tool-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          font-size: 18px;
          padding: 0;
          margin: 0;
        }

        .dide-tool-button:hover {
          background: var(--dide-cream-bg);
          border-color: var(--dide-cream-border);
        }

        .dide-tool-button.active {
          background: var(--dide-cream-accent-muted);
          border-color: var(--dide-cream-accent);
          box-shadow: 0 0 0 2px var(--dide-cream-bg), 0 0 0 3px var(--dide-cream-accent);
        }

        .dide-tool-button:active {
          transform: scale(0.9);
        }

        .dide-toolbar-divider {
          width: 24px;
          height: 1px;
          background: var(--dide-cream-border);
          margin: var(--dide-space-1) 0;
        }

        /* Center area */
        .dide-toolbar-center {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-3);
          padding: var(--dide-space-4);
          flex: 1;
          min-width: 300px;
          max-width: 500px;
          overflow-y: auto;
        }

        /* Writing box */
        .dide-writing-box {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          overflow: hidden;
        }

        .dide-textarea {
          flex: 1;
          min-height: 60px;
          max-height: 150px;
          padding: var(--dide-space-3);
          border: none;
          background: var(--dide-cream-surface);
          color: var(--dide-cream-text);
          font-family: var(--dide-font);
          font-size: 13px;
          line-height: 1.5;
          resize: none;
          outline: none;
        }

        .dide-textarea::placeholder {
          color: var(--dide-cream-text-tertiary);
        }

        .dide-textarea-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--dide-space-2) var(--dide-space-3);
          border-top: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-bg);
          font-size: 11px;
        }

        .char-count {
          color: var(--dide-cream-text-tertiary);
        }

        .dide-send-button {
          padding: 4px 12px;
          background: var(--dide-cream-accent);
          color: white;
          border: none;
          border-radius: var(--dide-radius-sm);
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
        }

        .dide-send-button:hover {
          background: var(--dide-cream-accent-hover);
          transform: translateY(-1px);
        }

        /* Artifacts section */
        .dide-artifacts-section {
          display: flex;
          flex-direction: column;
          gap: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          overflow: hidden;
        }

        .artifacts-header {
          padding: var(--dide-space-2) var(--dide-space-3);
          border-bottom: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-bg);
        }

        .artifacts-header h4 {
          margin: 0;
          font-size: 12px;
          font-weight: 600;
          color: var(--dide-cream-text);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .artifacts-list {
          display: flex;
          flex-direction: column;
          gap: 0;
          max-height: 200px;
          overflow-y: auto;
        }

        .artifact-item {
          display: flex;
          align-items: center;
          gap: var(--dide-space-2);
          padding: var(--dide-space-2) var(--dide-space-3);
          border-bottom: 1px solid var(--dide-cream-border);
          font-size: 12px;
          transition: all var(--dide-duration) var(--dide-ease);
        }

        .artifact-item:hover {
          background: var(--dide-cream-bg);
        }

        .artifact-item:last-child {
          border-bottom: none;
        }

        .artifact-icon {
          font-size: 16px;
          flex-shrink: 0;
        }

        .artifact-info {
          flex: 1;
          min-width: 0;
        }

        .artifact-name {
          font-weight: 500;
          color: var(--dide-cream-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .artifact-time {
          font-size: 11px;
          color: var(--dide-cream-text-tertiary);
        }

        .artifact-remove {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          background: transparent;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          font-size: 16px;
          padding: 0;
          margin: 0;
          transition: all var(--dide-duration) var(--dide-ease);
          flex-shrink: 0;
        }

        .artifact-remove:hover {
          color: var(--dide-cream-error);
          transform: scale(1.2);
        }

        /* Component library popover */
        .dide-component-library {
          position: absolute;
          bottom: 100%;
          left: 0;
          right: 0;
          max-height: 300px;
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-bottom: none;
          border-radius: var(--dide-radius) var(--dide-radius) 0 0;
          overflow-y: auto;
          margin-bottom: var(--dide-space-2);
          z-index: 10;
        }

        .library-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--dide-space-2) var(--dide-space-3);
          border-bottom: 1px solid var(--dide-cream-border);
          background: var(--dide-cream-bg);
          position: sticky;
          top: 0;
        }

        .library-header h4 {
          margin: 0;
          font-size: 12px;
          font-weight: 600;
          color: var(--dide-cream-text);
        }

        .library-header button {
          background: none;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          font-size: 16px;
          padding: 0;
        }

        .library-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--dide-space-2);
          padding: var(--dide-space-2) var(--dide-space-3);
        }

        .library-card {
          padding: var(--dide-space-2);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .library-card:hover {
          background: var(--dide-cream-accent-muted);
          border-color: var(--dide-cream-accent);
          transform: translateY(-2px);
        }

        .library-name {
          font-size: 11px;
          font-weight: 600;
          color: var(--dide-cream-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .library-category {
          font-size: 10px;
          color: var(--dide-cream-text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
      `})]})}var ge=ae(Je(),1);var B=ae(Ge(),1);function mf({isActive:e,onClose:a,onSaveDrawing:t}){let r=(0,ge.useRef)(null),[o,l]=(0,ge.useState)(!1),[u,n]=(0,ge.useState)(!1),[s,i]=(0,ge.useState)("draw"),[p,g]=(0,ge.useState)("#7b5a4e"),[m,x]=(0,ge.useState)(2),[C,v]=(0,ge.useState)([]),[z,f]=(0,ge.useState)(null),[d,c]=(0,ge.useState)(!0),h=(0,ge.useRef)([]),S=(0,ge.useRef)([]);(0,ge.useEffect)(()=>{if(!e||!r.current)return;let F=r.current,A=F.getContext("2d");A&&(F.width=window.innerWidth,F.height=window.innerHeight,A.clearRect(0,0,F.width,F.height),h.current.forEach((D,he)=>{he===0?(A.beginPath(),A.moveTo(D.x,D.y),A.strokeStyle=D.color,A.lineWidth=D.size,A.lineCap="round",A.lineJoin="round"):h.current[he-1].color===D.color&&h.current[he-1].size===D.size?A.lineTo(D.x,D.y):(A.stroke(),A.beginPath(),A.moveTo(D.x,D.y),A.strokeStyle=D.color,A.lineWidth=D.size,A.lineCap="round",A.lineJoin="round")}),h.current.length>0&&A.stroke(),S.current.forEach(D=>{let he=Math.abs(D.endX-D.startX),Ue=Math.abs(D.endY-D.startY),Ka=Math.min(D.startX,D.endX),vf=Math.min(D.startY,D.endY);A.strokeStyle=D.color,A.lineWidth=2,A.setLineDash([5,5]),A.strokeRect(Ka,vf,he,Ue),A.setLineDash([])}))},[e,h,S]);let w=F=>{if(!r.current)return;let A=r.current.getBoundingClientRect(),D=F.clientX-A.left,he=F.clientY-A.top;if(s==="draw"){l(!0);let Ue=r.current.getContext("2d");Ue&&v([...C,Ue.getImageData(0,0,r.current.width,r.current.height)])}else s==="select"&&(n(!0),S.current=[...S.current,{startX:D,startY:he,endX:D,endY:he,color:p}])},k=F=>{if(!r.current)return;let A=r.current.getBoundingClientRect(),D=F.clientX-A.left,he=F.clientY-A.top;if(o&&s==="draw")h.current.push({x:D,y:he,color:p,size:m});else if(u&&s==="select"&&S.current.length>0){let Ka=S.current[S.current.length-1];Ka.endX=D,Ka.endY=he}let Ue=document.elementFromPoint(F.clientX,F.clientY);Ue&&Ue!==r.current&&f(Ue)},I=()=>{l(!1),n(!1)},R=()=>{if(C.length>0){let F=[...C],A=F.pop();if(v(F),r.current&&A){let D=r.current.getContext("2d");D&&(D.putImageData(A,0,0),h.current=[])}}},P=()=>{if(!r.current)return;let F=r.current.getContext("2d");F&&(v([...C,F.getImageData(0,0,r.current.width,r.current.height)]),F.clearRect(0,0,r.current.width,r.current.height),h.current=[],S.current=[])},ie=async()=>{if(!r.current)return;let F=r.current.toDataURL("image/png"),A=r.current.getBoundingClientRect();t&&t(F,A);let D=document.createElement("a");D.href=F,D.download=`design-ide-drawing-${Date.now()}.png`,D.click()};return e?(0,B.jsxs)("div",{className:"dide-drawing-canvas-container",children:[(0,B.jsx)("canvas",{ref:r,className:`dide-drawing-canvas ${d?"":"hidden"}`,onMouseDown:w,onMouseMove:k,onMouseUp:I,onMouseLeave:I}),(0,B.jsxs)("div",{className:"dide-drawing-toolbar",children:[(0,B.jsxs)("div",{className:"toolbar-group",children:[(0,B.jsx)("label",{className:"tool-label",children:"Mode:"}),(0,B.jsxs)("div",{className:"mode-buttons",children:[(0,B.jsx)("button",{className:`mode-button ${s==="draw"?"active":""}`,onClick:()=>i("draw"),title:"Draw mode",type:"button",children:"\u{1F58C}\uFE0F Draw"}),(0,B.jsx)("button",{className:`mode-button ${s==="select"?"active":""}`,onClick:()=>i("select"),title:"Select element",type:"button",children:"\u{1F4E6} Select"})]})]}),(0,B.jsxs)("div",{className:"toolbar-group",children:[(0,B.jsx)("label",{className:"tool-label",children:"Color:"}),(0,B.jsxs)("div",{className:"color-inputs",children:[(0,B.jsx)("input",{type:"color",value:p,onChange:F=>g(F.target.value),className:"color-picker"}),(0,B.jsx)("span",{className:"color-value",children:p})]})]}),(0,B.jsxs)("div",{className:"toolbar-group",children:[(0,B.jsx)("label",{className:"tool-label",children:"Size:"}),(0,B.jsx)("input",{type:"range",min:"1",max:"10",value:m,onChange:F=>x(parseInt(F.target.value)),className:"size-slider"}),(0,B.jsxs)("span",{className:"size-value",children:[m,"px"]})]}),(0,B.jsxs)("div",{className:"toolbar-group",children:[(0,B.jsx)("button",{className:"toolbar-icon-button",onClick:()=>c(!d),title:d?"Hide canvas":"Show canvas",type:"button",children:d?(0,B.jsx)(vr,{size:16}):(0,B.jsx)(Xa,{size:16})}),(0,B.jsx)("button",{className:"toolbar-icon-button",onClick:R,title:"Undo",type:"button",children:(0,B.jsx)(Sr,{size:16})}),(0,B.jsx)("button",{className:"toolbar-icon-button warning",onClick:P,title:"Clear all",type:"button",children:(0,B.jsx)(kr,{size:16})}),(0,B.jsx)("button",{className:"toolbar-icon-button success",onClick:ie,title:"Export as image",type:"button",children:(0,B.jsx)(Ir,{size:16})})]}),z&&(0,B.jsxs)("div",{className:"selected-element-info",children:[(0,B.jsxs)("span",{className:"element-tag",children:["<",z.tagName.toLowerCase(),">"]}),(0,B.jsx)("span",{className:"element-class",children:z.className})]}),(0,B.jsx)("button",{className:"toolbar-close",onClick:a,type:"button",children:"\u2715"})]}),(0,B.jsx)("style",{children:`
        .dide-drawing-canvas-container {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 2147483642;
        }

        .dide-drawing-canvas {
          position: fixed;
          top: 0;
          left: 0;
          cursor: crosshair;
          transition: opacity var(--dide-duration) var(--dide-ease);
        }

        .dide-drawing-canvas.hidden {
          opacity: 0.1;
          pointer-events: none;
        }

        /* Drawing toolbar */
        .dide-drawing-toolbar {
          position: fixed;
          top: var(--dide-space-4);
          left: 50%;
          transform: translateX(-50%);
          background: var(--dide-cream-bg);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius);
          box-shadow: var(--dide-shadow-lg);
          z-index: 2147483645;
          display: flex;
          align-items: center;
          gap: var(--dide-space-3);
          padding: var(--dide-space-3);
          flex-wrap: wrap;
          max-width: 90vw;
        }

        .toolbar-group {
          display: flex;
          align-items: center;
          gap: var(--dide-space-2);
        }

        .tool-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--dide-cream-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }

        .mode-buttons {
          display: flex;
          gap: 4px;
        }

        .mode-button {
          padding: 4px 12px;
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          color: var(--dide-cream-text-secondary);
          font-size: 12px;
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          font-weight: 500;
        }

        .mode-button:hover {
          background: var(--dide-cream-bg);
          border-color: var(--dide-cream-accent);
        }

        .mode-button.active {
          background: var(--dide-cream-accent-muted);
          border-color: var(--dide-cream-accent);
          color: var(--dide-cream-accent);
        }

        .color-inputs {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .color-picker {
          width: 32px;
          height: 32px;
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          cursor: pointer;
          padding: 2px;
        }

        .color-value {
          font-family: var(--dide-mono);
          font-size: 11px;
          color: var(--dide-cream-text-secondary);
        }

        .size-slider {
          width: 80px;
          cursor: pointer;
        }

        .size-value {
          font-size: 11px;
          color: var(--dide-cream-text-secondary);
          min-width: 30px;
        }

        .toolbar-icon-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--dide-cream-surface);
          border: 1px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          transition: all var(--dide-duration) var(--dide-ease);
          padding: 0;
          margin: 0;
        }

        .toolbar-icon-button:hover {
          background: var(--dide-cream-bg);
          border-color: var(--dide-cream-text-secondary);
          color: var(--dide-cream-text);
        }

        .toolbar-icon-button.success {
          border-color: var(--dide-cream-ok);
          color: var(--dide-cream-ok);
        }

        .toolbar-icon-button.success:hover {
          background: rgba(107, 142, 111, 0.1);
        }

        .toolbar-icon-button.warning {
          border-color: var(--dide-cream-warn);
          color: var(--dide-cream-warn);
        }

        .toolbar-icon-button.warning:hover {
          background: rgba(200, 154, 96, 0.1);
        }

        .selected-element-info {
          display: flex;
          gap: 8px;
          padding: 0 var(--dide-space-2);
          border-left: 1px solid var(--dide-cream-border);
          font-size: 11px;
        }

        .element-tag {
          font-family: var(--dide-mono);
          color: var(--dide-cream-text);
          font-weight: 600;
        }

        .element-class {
          color: var(--dide-cream-text-secondary);
          font-size: 10px;
          max-width: 150px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .toolbar-close {
          margin-left: auto;
          width: 32px;
          height: 32px;
          background: transparent;
          border: none;
          color: var(--dide-cream-text-secondary);
          cursor: pointer;
          font-size: 20px;
          padding: 0;
          margin: 0;
          transition: color var(--dide-duration) var(--dide-ease);
        }

        .toolbar-close:hover {
          color: var(--dide-cream-error);
        }
      `})]}):null}function Fa(e,a){let t=a.replace(/[A-Z]/g,r=>`-${r.toLowerCase()}`);return e.getPropertyValue(t).trim()}function Sn(e){return!e||e==="transparent"||e==="inherit"||e==="currentColor"?!1:/^(#|rgb|hsl|okl)/i.test(e)}function gf(e){let a=e.match(/#([0-9a-f]{6})/i);if(a){let r=parseInt(a[1],16);return{r:r>>16&255,g:r>>8&255,b:r&255}}let t=e.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);return t?{r:parseInt(t[1]),g:parseInt(t[2]),b:parseInt(t[3])}:null}function am(e,a){let t=gf(e)||{r:0,g:0,b:0},r=gf(a)||{r:255,g:255,b:255},o=i=>{let[p,g,m]=[i.r,i.g,i.b].map(x=>(x=x/255,x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)));return .2126*p+.7152*g+.0722*m},l=o(t),u=o(r),n=Math.max(l,u),s=Math.min(l,u);return(n+.05)/(s+.05)}var al=class{constructor(a){this.sigilTokens=a}auditElement(a,t){let r=[],o=[],l=window.getComputedStyle(a),u=Date.now();r.push(...this.checkColors(a,l)),r.push(...this.checkSpacing(a,l)),r.push(...this.checkTypography(a,l)),r.push(...this.checkMotion(a,l)),r.push(...this.checkSizing(a,l)),r.push(...this.checkContrast(a,l)),o.push(...this.generateSuggestions(a));let n=r.filter(p=>p.severity==="error").length,s=r.filter(p=>p.severity==="warning").length,i=Math.max(0,100-n*15-s*5);return{selector:t,tag:a.tagName.toLowerCase(),issues:r,suggestions:o,score:i,timestamp:u}}checkColors(a,t){let r=[],o=["color","backgroundColor","borderColor"];for(let l of o){let u=Fa(t,l);!u||u==="transparent"||(Sn(u)&&!u.includes("var(")&&r.push({type:"color",severity:"warning",message:`Hardcoded ${l}: ${u}`,value:u,suggestion:"Consider using CSS variables or design tokens for colors",fixable:!0}),(u==="rgb(0, 0, 0)"||u==="#000000")&&r.push({type:"color",severity:"info",message:"Pure black detected",value:u,suggestion:"Try a softer near-black like #1a1815 for less visual harshness"}),(u==="rgb(255, 255, 255)"||u==="#ffffff")&&r.push({type:"color",severity:"info",message:"Pure white detected",value:u,suggestion:"Try a softer off-white like #f8f6f3 for reduced eye strain"}))}return r}checkSpacing(a,t){let r=[],o=["margin","padding","gap"],l=[4,8,12,16,24,32,48,64,80,96];for(let u of o){let n=Fa(t,u);if(!n||n==="0px")continue;let s=n.match(/^(\d+)px$/);if(s){let i=parseInt(s[1]);if(!l.includes(i)){let g=l.reduce((m,x)=>Math.abs(x-i)<Math.abs(m-i)?x:m);r.push({type:"spacing",severity:"info",message:`Arbitrary spacing: ${i}px`,value:n,suggestion:`Consider using ${g}px instead (part of design spacing ladder)`,fixable:!0})}}}return r}checkTypography(a,t){let r=[],o=Fa(t,"fontSize");return o&&(o.includes("vw")||o.includes("vh"))&&r.push({type:"typography",severity:"error",message:`Viewport-scaled font: ${o}`,value:o,suggestion:"Use fixed pixel sizes or rem units instead of viewport units"}),r}checkMotion(a,t){let r=[],o=Fa(t,"transition");return o&&o.includes("all")&&r.push({type:"motion",severity:"warning",message:"transition: all detected",value:o,suggestion:"Only animate transform and opacity for better performance",fixable:!0}),r}checkSizing(a,t){let r=[],o=Fa(t,"width"),l=Fa(t,"height");return o&&o.includes("vw")&&r.push({type:"sizing",severity:"info",message:"Viewport-width sizing may cause reflow",value:o,suggestion:"Consider using percentage or max-width instead"}),r}checkContrast(a,t){let r=[],o=Fa(t,"color"),l=Fa(t,"backgroundColor");if(o&&l&&Sn(o)&&Sn(l)){let u=am(o,l);u<4.5?r.push({type:"contrast",severity:"error",message:`Low contrast ratio: ${u.toFixed(1)}:1`,value:`${o} on ${l}`,suggestion:"Aim for at least 4.5:1 contrast ratio for readability (WCAG AA)"}):u<7&&r.push({type:"contrast",severity:"info",message:`Good but not enhanced contrast: ${u.toFixed(1)}:1`,value:`${o} on ${l}`,suggestion:"Consider increasing to 7:1 for enhanced readability (WCAG AAA)"})}return r}generateSuggestions(a){let t=[],r=a.tagName.toLowerCase();return["input","select","textarea"].includes(r)&&t.push({title:"Input Component Polishing",description:"Consider using input-otp for OTP fields or enhanced input states",source:"input-otp",url:"https://input-otp.rodz.dev/"}),r==="button"&&t.push({title:"Button States",description:"Ensure loading, disabled, and active states are clearly visible",source:"Interface Micro-Polish"}),(r==="table"||a.querySelector("table"))&&t.push({title:"Table Density",description:"Use 48px rows and compact stat cards for SaaS dashboards",source:"Dashboard Design System"}),(r==="form"||a.querySelectorAll("input").length>0)&&t.push({title:"Form Patterns",description:"Consider displaying character limits and validation feedback clearly",source:"Interface Micro-Polish"}),t.push({title:"Motion Review",description:"Check that animations complete within 300ms and respect prefers-reduced-motion",source:"Design System"}),t.slice(0,3)}};var V=ae(Ge(),1);function hf({client:e,port:a,designSystem:t}){let[r,o]=(0,Se.useState)(!0),[l,u]=(0,Se.useState)(!1),[n,s]=(0,Se.useState)(new Set),[i,p]=(0,Se.useState)(""),[g,m]=(0,Se.useState)([]),[x,C]=(0,Se.useState)(!1),[v,z]=(0,Se.useState)(null),[f,d]=(0,Se.useState)(null),c=Se.default.useMemo(()=>new al,[]),h=(0,Se.useCallback)(I=>{let R=new Set(n);if(I==="draw")C(!x),x?R.delete(I):R.add(I);else if(I==="pick"){let P=document.body,ie=P.style.cursor;P.style.cursor="crosshair";let F=A=>{A.preventDefault(),A.stopPropagation();let D=A.target;if(D&&D!==P){z(D);let he=D.className?`.${D.className.split(" ")[0]}`:D.tagName.toLowerCase(),Ue=c.auditElement(D,he);d(Ue);let Ka={id:`audit-${Date.now()}`,name:`Audit: ${he}`,type:"audit",data:Ue,timestamp:Date.now()};m([...g,Ka])}P.style.cursor=ie,document.removeEventListener("click",F,!0),R.delete("pick"),s(R)};document.addEventListener("click",F,!0),R.add(I)}else if(I==="audit"&&v){let P=v.className?`.${v.className.split(" ")[0]}`:v.tagName.toLowerCase(),ie=c.auditElement(v,P);d(ie);let F={id:`audit-${Date.now()}`,name:`Audit: ${P}`,type:"audit",data:ie,timestamp:Date.now()};m([...g,F])}else if(I==="chat"&&i.trim()){e.send({type:"agent-message",content:i}),p("");let P={id:`chat-${Date.now()}`,name:"Chat: "+i.substring(0,30),type:"chat",data:{message:i},timestamp:Date.now()};m([...g,P])}s(R)},[n,x,v,c,g,e,i]),S=(0,Se.useCallback)(I=>{m(g.filter(R=>R.id!==I))},[g]),w=()=>{C(!1);let I=new Set(n);I.delete("draw"),s(I)},k=(I,R)=>{let P={id:`drawing-${Date.now()}`,name:"Drawing "+new Date().toLocaleTimeString(),type:"drawing",data:{image:I,bounds:R},timestamp:Date.now()};m([...g,P])};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(ff,{isEnabled:r,onToggle:o,isDocked:l,onDockToggle:u,children:f&&(0,V.jsxs)("div",{className:"dide-audit-display",children:[(0,V.jsx)("h3",{children:"Audit Results"}),(0,V.jsxs)("div",{className:"audit-score",children:["Score: ",f.score,"/100"]}),f.issues&&f.issues.length>0&&(0,V.jsxs)("div",{className:"audit-issues",children:[(0,V.jsxs)("h4",{children:["Issues (",f.issues.length,")"]}),f.issues.map((I,R)=>(0,V.jsxs)("div",{className:"issue-item","data-severity":I.severity,children:[(0,V.jsx)("span",{className:"issue-type",children:I.type}),(0,V.jsx)("span",{className:"issue-message",children:I.message}),(0,V.jsx)("span",{className:"issue-suggestion",children:I.suggestion})]},R))]}),f.suggestions&&f.suggestions.length>0&&(0,V.jsxs)("div",{className:"audit-suggestions",children:[(0,V.jsx)("h4",{children:"Suggestions"}),f.suggestions.map((I,R)=>(0,V.jsxs)("div",{className:"suggestion-item",children:[(0,V.jsx)("strong",{children:I.title}),(0,V.jsx)("p",{children:I.description}),I.url&&(0,V.jsx)("a",{href:I.url,target:"_blank",rel:"noopener noreferrer",children:"Learn more \u2192"})]},R))]})]})}),r&&(0,V.jsx)(pf,{onToolClick:h,activeTools:n,artifacts:g,onRemoveArtifact:S,writingBoxContent:i,onWritingBoxChange:p}),x&&(0,V.jsx)(mf,{isActive:x,onClose:w,onSaveDrawing:k}),(0,V.jsx)("style",{children:`
        /* Audit display in frame */
        .dide-audit-display {
          padding: var(--dide-space-4);
          font-size: 12px;
        }

        .dide-audit-display h3 {
          margin: 0 0 var(--dide-space-3) 0;
          font-size: 14px;
          color: var(--dide-cream-text);
        }

        .audit-score {
          padding: var(--dide-space-3);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
          margin-bottom: var(--dide-space-3);
          font-size: 13px;
          font-weight: 600;
          color: var(--dide-cream-accent);
        }

        .audit-issues {
          margin-bottom: var(--dide-space-4);
        }

        .audit-issues h4,
        .audit-suggestions h4 {
          margin: 0 0 var(--dide-space-2) 0;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--dide-cream-text-secondary);
        }

        .issue-item {
          padding: var(--dide-space-2);
          margin-bottom: var(--dide-space-2);
          border-left: 2px solid var(--dide-cream-border);
          border-radius: var(--dide-radius-sm);
          background: var(--dide-cream-surface);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .issue-item[data-severity="error"] {
          border-left-color: var(--dide-cream-error);
          background: rgba(200, 90, 84, 0.05);
        }

        .issue-item[data-severity="warning"] {
          border-left-color: var(--dide-cream-warn);
          background: rgba(200, 154, 96, 0.05);
        }

        .issue-item[data-severity="info"] {
          border-left-color: var(--dide-cream-info);
          background: rgba(90, 127, 184, 0.05);
        }

        .issue-type {
          font-weight: 600;
          color: var(--dide-cream-text);
          font-size: 11px;
          text-transform: uppercase;
        }

        .issue-message {
          color: var(--dide-cream-text-secondary);
          font-family: var(--dide-mono);
        }

        .issue-suggestion {
          color: var(--dide-cream-text-tertiary);
          font-style: italic;
          font-size: 11px;
        }

        .audit-suggestions {
          margin-top: var(--dide-space-4);
        }

        .suggestion-item {
          padding: var(--dide-space-2);
          margin-bottom: var(--dide-space-2);
          background: var(--dide-cream-surface);
          border-radius: var(--dide-radius-sm);
        }

        .suggestion-item strong {
          display: block;
          color: var(--dide-cream-text);
          margin-bottom: 4px;
          font-size: 11px;
        }

        .suggestion-item p {
          margin: 0 0 4px 0;
          color: var(--dide-cream-text-secondary);
          line-height: 1.4;
        }

        .suggestion-item a {
          font-size: 10px;
          color: var(--dide-cream-accent);
          text-decoration: none;
        }

        .suggestion-item a:hover {
          text-decoration: underline;
        }
      `})]})}var If=ae(Ge(),1);async function Lf(){if(window.__designIde)return;let e=window.__DESIGN_IDE_PORT__??9876,a;try{a=await(await fetch(`http://localhost:${e}/api/design-system`)).json()}catch(o){console.warn("[design-ide] daemon unreachable, overlay not mounted:",o);return}let t=document.createElement("div");t.setAttribute("data-design-ide","container"),document.body.appendChild(t);let r=new Qo(e);window.__designIde={client:r,port:e},(0,xf.createRoot)(t).render((0,If.jsx)(hf,{designSystem:a,client:r,port:e})),console.log(`[design-ide] overlay mounted (daemon :${e})`)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>void Lf()):Lf();})();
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
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/download.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/eye-off.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/eye.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/maximize-2.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/rotate-ccw.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/search.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/settings.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trash-2.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.376.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
