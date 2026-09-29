var gi=Object.defineProperty;var yi=Object.getOwnPropertyDescriptor;var g=(s,e,t,i)=>{for(var o=i>1?void 0:i?yi(e,t):e,n=s.length-1,r;n>=0;n--)(r=s[n])&&(o=(i?r(e,t,o):r(o))||o);return i&&o&&gi(e,t,o),o};var bi=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]);function oe(s){if(!s)return;let e=s.trim();if(e)return bi.has(e)?`var(--${e}-color)`:e}function Z(s,e){return`color-mix(in srgb, ${s} ${e}%, transparent)`}var y={heat:"var(--luna-heat-color, var(--state-climate-heat-color, #ff8100))",boost:"var(--luna-boost-color, var(--deep-orange-color, #ff6f22))",away:"var(--luna-away-color, #8fa6c4)",off:"var(--luna-off-color, var(--disabled-color, #9e9e9e))",max:"var(--luna-max-color, var(--red-color, #f44336))",warning:"var(--luna-warning-color, var(--error-color, #db4437))",batteryOk:"var(--luna-battery-ok-color, var(--success-color, #43a047))",batteryLow:"var(--luna-battery-low-color, var(--warning-color, #ffa600))"};var Nt=globalThis,Vt=Nt.ShadowRoot&&(Nt.ShadyCSS===void 0||Nt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ne=Symbol(),Pe=new WeakMap,kt=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==ne)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Vt&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Pe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Pe.set(t,e))}return e}toString(){return this.cssText}},_=s=>new kt(typeof s=="string"?s:s+"",void 0,ne),I=(s,...e)=>{let t=s.length===1?s[0]:e.reduce((i,o,n)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[n+1],s[0]);return new kt(t,s,ne)},Ie=(s,e)=>{if(Vt)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),o=Nt.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=t.cssText,s.appendChild(i)}},se=Vt?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return _(t)})(s):s;var{is:vi,defineProperty:xi,getOwnPropertyDescriptor:wi,getOwnPropertyNames:$i,getOwnPropertySymbols:_i,getPrototypeOf:ki}=Object,jt=globalThis,He=jt.trustedTypes,zi=He?He.emptyScript:"",Si=jt.reactiveElementPolyfillSupport,zt=(s,e)=>s,St={toAttribute(s,e){switch(e){case Boolean:s=s?zi:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},Zt=(s,e)=>!vi(s,e),Re={attribute:!0,type:String,converter:St,reflect:!1,useDefault:!1,hasChanged:Zt};Symbol.metadata??=Symbol("metadata"),jt.litPropertyMetadata??=new WeakMap;var Y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Re){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),o=this.getPropertyDescriptor(e,i,t);o!==void 0&&xi(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){let{get:o,set:n}=wi(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:o,set(r){let l=o?.call(this);n?.call(this,r),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Re}static _$Ei(){if(this.hasOwnProperty(zt("elementProperties")))return;let e=ki(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(zt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(zt("properties"))){let t=this.properties,i=[...$i(t),..._i(t)];for(let o of i)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,o]of t)this.elementProperties.set(i,o)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let o=this._$Eu(t,i);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let o of i)t.unshift(se(o))}else e!==void 0&&t.push(se(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ie(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(o!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:St).toAttribute(t,i.type);this._$Em=e,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,t){let i=this.constructor,o=i._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let n=i.getPropertyOptions(o),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:St;this._$Em=o;let l=r.fromAttribute(t,n.type);this[o]=l??this._$Ej?.get(o)??l,this._$Em=null}}requestUpdate(e,t,i,o=!1,n){if(e!==void 0){let r=this.constructor;if(o===!1&&(n=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??Zt)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:o,wrapped:n},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),n!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,n]of this._$Ep)this[o]=n;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[o,n]of i){let{wrapped:r}=n,l=this[o];r!==!0||this._$AL.has(o)||l===void 0||this.C(o,void 0,n,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Y.elementStyles=[],Y.shadowRootOptions={mode:"open"},Y[zt("elementProperties")]=new Map,Y[zt("finalized")]=new Map,Si?.({ReactiveElement:Y}),(jt.reactiveElementVersions??=[]).push("2.1.2");var he=globalThis,Be=s=>s,Ut=he.trustedTypes,Oe=Ut?Ut.createPolicy("lit-html",{createHTML:s=>s}):void 0,Fe="$lit$",et=`lit$${Math.random().toFixed(9).slice(2)}$`,Ke="?"+et,Ai=`<${Ke}>`,at=document,Tt=()=>at.createComment(""),Ct=s=>s===null||typeof s!="object"&&typeof s!="function",ue=Array.isArray,Ti=s=>ue(s)||typeof s?.[Symbol.iterator]=="function",re=`[ 	
\f\r]`,At=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ne=/-->/g,Ve=/>/g,st=RegExp(`>|${re}(?:([^\\s"'>=/]+)(${re}*=${re}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),je=/'/g,Ze=/"/g,qe=/^(?:script|style|textarea|title)$/i,me=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),d=me(1),H=me(2),so=me(3),lt=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ue=new WeakMap,rt=at.createTreeWalker(at,129);function Ge(s,e){if(!ue(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Oe!==void 0?Oe.createHTML(e):e}var Ci=(s,e)=>{let t=s.length-1,i=[],o,n=e===2?"<svg>":e===3?"<math>":"",r=At;for(let l=0;l<t;l++){let a=s[l],c,p,f=-1,u=0;for(;u<a.length&&(r.lastIndex=u,p=r.exec(a),p!==null);)u=r.lastIndex,r===At?p[1]==="!--"?r=Ne:p[1]!==void 0?r=Ve:p[2]!==void 0?(qe.test(p[2])&&(o=RegExp("</"+p[2],"g")),r=st):p[3]!==void 0&&(r=st):r===st?p[0]===">"?(r=o??At,f=-1):p[1]===void 0?f=-2:(f=r.lastIndex-p[2].length,c=p[1],r=p[3]===void 0?st:p[3]==='"'?Ze:je):r===Ze||r===je?r=st:r===Ne||r===Ve?r=At:(r=st,o=void 0);let b=r===st&&s[l+1].startsWith("/>")?" ":"";n+=r===At?a+Ai:f>=0?(i.push(c),a.slice(0,f)+Fe+a.slice(f)+et+b):a+et+(f===-2?l:b)}return[Ge(s,n+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},Et=class s{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let n=0,r=0,l=e.length-1,a=this.parts,[c,p]=Ci(e,t);if(this.el=s.createElement(c,i),rt.currentNode=this.el.content,t===2||t===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(o=rt.nextNode())!==null&&a.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(let f of o.getAttributeNames())if(f.endsWith(Fe)){let u=p[r++],b=o.getAttribute(f).split(et),$=/([.?@])?(.*)/.exec(u);a.push({type:1,index:n,name:$[2],strings:b,ctor:$[1]==="."?le:$[1]==="?"?ce:$[1]==="@"?de:mt}),o.removeAttribute(f)}else f.startsWith(et)&&(a.push({type:6,index:n}),o.removeAttribute(f));if(qe.test(o.tagName)){let f=o.textContent.split(et),u=f.length-1;if(u>0){o.textContent=Ut?Ut.emptyScript:"";for(let b=0;b<u;b++)o.append(f[b],Tt()),rt.nextNode(),a.push({type:2,index:++n});o.append(f[u],Tt())}}}else if(o.nodeType===8)if(o.data===Ke)a.push({type:2,index:n});else{let f=-1;for(;(f=o.data.indexOf(et,f+1))!==-1;)a.push({type:7,index:n}),f+=et.length-1}n++}}static createElement(e,t){let i=at.createElement("template");return i.innerHTML=e,i}};function ut(s,e,t=s,i){if(e===lt)return e;let o=i!==void 0?t._$Co?.[i]:t._$Cl,n=Ct(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),n===void 0?o=void 0:(o=new n(s),o._$AT(s,t,i)),i!==void 0?(t._$Co??=[])[i]=o:t._$Cl=o),o!==void 0&&(e=ut(s,o._$AS(s,e.values),o,i)),e}var ae=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,o=(e?.creationScope??at).importNode(t,!0);rt.currentNode=o;let n=rt.nextNode(),r=0,l=0,a=i[0];for(;a!==void 0;){if(r===a.index){let c;a.type===2?c=new Mt(n,n.nextSibling,this,e):a.type===1?c=new a.ctor(n,a.name,a.strings,this,e):a.type===6&&(c=new pe(n,this,e)),this._$AV.push(c),a=i[++l]}r!==a?.index&&(n=rt.nextNode(),r++)}return rt.currentNode=at,o}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},Mt=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ut(this,e,t),Ct(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==lt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ti(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&Ct(this._$AH)?this._$AA.nextSibling.data=e:this.T(at.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,o=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Et.createElement(Ge(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(t);else{let n=new ae(o,this),r=n.u(this.options);n.p(t),this.T(r),this._$AH=n}}_$AC(e){let t=Ue.get(e.strings);return t===void 0&&Ue.set(e.strings,t=new Et(e)),t}k(e){ue(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,o=0;for(let n of e)o===t.length?t.push(i=new s(this.O(Tt()),this.O(Tt()),this,this.options)):i=t[o],i._$AI(n),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=Be(e).nextSibling;Be(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},mt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,o,n){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(e,t=this,i,o){let n=this.strings,r=!1;if(n===void 0)e=ut(this,e,t,0),r=!Ct(e)||e!==this._$AH&&e!==lt,r&&(this._$AH=e);else{let l=e,a,c;for(e=n[0],a=0;a<n.length-1;a++)c=ut(this,l[i+a],t,a),c===lt&&(c=this._$AH[a]),r||=!Ct(c)||c!==this._$AH[a],c===h?e=h:e!==h&&(e+=(c??"")+n[a+1]),this._$AH[a]=c}r&&!o&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},le=class extends mt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},ce=class extends mt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},de=class extends mt{constructor(e,t,i,o,n){super(e,t,i,o,n),this.type=5}_$AI(e,t=this){if((e=ut(this,e,t,0)??h)===lt)return;let i=this._$AH,o=e===h&&i!==h||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==h&&(i===h||o);o&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},pe=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ut(this,e)}};var Ei=he.litHtmlPolyfillSupport;Ei?.(Et,Mt),(he.litHtmlVersions??=[]).push("3.3.3");var We=(s,e,t)=>{let i=t?.renderBefore??e,o=i._$litPart$;if(o===void 0){let n=t?.renderBefore??null;i._$litPart$=o=new Mt(e.insertBefore(Tt(),n),n,void 0,t??{})}return o._$AI(s),o};var fe=globalThis,E=class extends Y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=We(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return lt}};E._$litElement$=!0,E.finalized=!0,fe.litElementHydrateSupport?.({LitElement:E});var Mi=fe.litElementPolyfillSupport;Mi?.({LitElement:E});(fe.litElementVersions??=[]).push("4.2.2");var Di={attribute:!0,type:String,converter:St,reflect:!1,hasChanged:Zt},Li=(s=Di,e,t)=>{let{kind:i,metadata:o}=t,n=globalThis.litPropertyMetadata.get(o);if(n===void 0&&globalThis.litPropertyMetadata.set(o,n=new Map),i==="setter"&&((s=Object.create(s)).wrapped=!0),n.set(t.name,s),i==="accessor"){let{name:r}=t;return{set(l){let a=e.get.call(this);e.set.call(this,l),this.requestUpdate(r,a,s,!0,l)},init(l){return l!==void 0&&this.C(r,void 0,s,l),l}}}if(i==="setter"){let{name:r}=t;return function(l){let a=this[r];e.call(this,l),this.requestUpdate(r,a,s,!0,l)}}throw Error("Unsupported decorator location: "+i)};function D(s){return(e,t)=>typeof t=="object"?Li(s,e,t):((i,o,n)=>{let r=o.hasOwnProperty(n);return o.constructor.createProperty(n,i),r?Object.getOwnPropertyDescriptor(o,n):void 0})(s,e,t)}function w(s){return D({...s,state:!0,attribute:!1})}var ge={en:{heating:"Heating",idle:"Idle",off:"Off",max:"Max",schedule:"Schedule",manual:"Manual",away:"Away",boost:"Boost",precomfort:"Precomfort",no_schedule:"No schedule",target:"Target",now:"now",until:"until",then:"then",all_day:"all day",tomorrow:"tomorrow",manual_paused:"Manual \xB7 schedule paused",resume:"Resume schedule",boost_for:"Boost {min} min",boost_to:"Boost to {value} \xB7 {left} left",cancel:"Cancel",lower:"Lower target temperature",raise:"Raise target temperature",battery:"Battery",battery_low:"Low",not_taking:"Not taking {value}; see its integration log",copy_to_zones:"Copy to zones",both_schedules:"Both",copy_n:"Copy to {n}",copied_n:"Copied to {n} zone(s)",copy_zones_hint:"Replaces the chosen zones' schedules once. They are not linked: later changes here stay here.",copy_zones_hint_unsaved:"Copies what you see, including unsaved changes, and replaces the chosen zones' schedules once. They are not linked.",overview_title:"Climate",heating_of:"{n} of {total} heating",time_range:"Time range",no_history:"Collecting temperature history\u2026",chart_aria:"Temperature of every zone over the last {hours} hours",details:"Details",today_hours:"Today {h} h",heating_avg:"Heating \xD8/day",heating_today_short:"Heating today",workday:"Workday",free_day:"Free day",workday_sub:"Runs on workdays",free_sub:"Weekends & holidays",today:"Today",copy:"Copy",copy_to_type:"Copy to {type}",copy_confirm:"Replace the {to} schedule with this {from} schedule? Nothing is saved until you press Save.",battery_ok:"All good",batteries_low:"{count} low",day_type:"Day",day_types:"Today {today} \xB7 tomorrow {tomorrow}",by_weekday:"Mon\u2013Fri rule",thermostats:"{n} thermostats",thermostat:"1 thermostat",min:"min",boost_badge_aria:"Boost {zone} for {min} minutes",cancel_boost_aria:"Cancel boost in {zone}",unavailable:"Unavailable",not_luna:"{entity} is not a Luna Climate zone",humidity:"Humidity",mode:"Mode",temperature:"Temperature",carry_over:"Carried over from the day before",move_start:"Move start ({time})",add_block:"Add block",discard:"Discard",saving:"Saving\u2026",save:"Save",carry_hint:"Until the first block, the evening before keeps running (usually {value}). Add a block at 00:00 to start the day differently.",empty_hint:"No blocks on this day yet. Add one to give it its own schedule.",add_midnight:"Add block at 00:00",select_hint:"Tap a block to change it. Drag a handle to move a start time.",from:"From",to:"To",next_block:"next day's first block",action:"Action",split:"Split",remove:"Remove",overview:"Overview",devices:"Devices",settings:"Settings",thermostats_title:"Thermostats",sensors_title:"Temperature sensors",linked_title:"Linked devices",humidity_title:"Humidity sensors",batteries:"Batteries",home:"Home",everyone_away:"Everyone away",follows_away:"Follows home/away",not_following_away:"Ignores home/away",open_in_ha:"Open in Home Assistant",close:"Close",unsaved:"The schedule has unsaved changes.",keep_editing:"Keep editing",discard_close:"Discard and close",saved:"Schedule saved",away_temp:"Away temperature",boost_offset:"Boost offset",hysteresis:"Hysteresis",min_cycle:"Minimum cycle time",current:"Now",none:"None"},de:{heating:"Heizt",idle:"Bereit",off:"Aus",max:"Max",schedule:"Zeitplan",manual:"Manuell",away:"Abwesend",boost:"Boost",precomfort:"Vorheizen",no_schedule:"Kein Zeitplan",target:"Ziel",now:"aktuell",until:"bis",then:"danach",all_day:"ganzt\xE4gig",tomorrow:"morgen",manual_paused:"Manuell \xB7 Zeitplan pausiert",resume:"Zeitplan fortsetzen",boost_for:"Boost {min} min",boost_to:"Boost auf {value} \xB7 noch {left}",cancel:"Abbrechen",lower:"Zieltemperatur senken",raise:"Zieltemperatur erh\xF6hen",battery:"Batterie",battery_low:"Schwach",not_taking:"\xDCbernimmt {value} nicht; siehe Log der Integration",copy_to_zones:"In Zonen kopieren",both_schedules:"Beide",copy_n:"In {n} kopieren",copied_n:"In {n} Zone(n) kopiert",copy_zones_hint:"Ersetzt die Zeitpl\xE4ne der gew\xE4hlten Zonen einmalig. Sie werden nicht verkn\xFCpft: sp\xE4tere \xC4nderungen hier bleiben hier.",copy_zones_hint_unsaved:"Kopiert, was du siehst, auch ungespeicherte \xC4nderungen, und ersetzt die Zeitpl\xE4ne der gew\xE4hlten Zonen einmalig. Nicht verkn\xFCpft.",overview_title:"Klima",heating_of:"{n} von {total} heizen",time_range:"Zeitraum",no_history:"Temperaturverlauf wird gesammelt\u2026",chart_aria:"Temperatur aller Zonen der letzten {hours} Stunden",details:"Details",today_hours:"Heute {h} h",heating_avg:"Heizen \xD8/Tag",heating_today_short:"Heizen heute",workday:"Arbeitstag",free_day:"Freier Tag",workday_sub:"Gilt an Arbeitstagen",free_sub:"Wochenende & Feiertage",today:"Heute",copy:"Kopieren",copy_to_type:"Nach {type} kopieren",copy_confirm:"Den Zeitplan \u201E{to}\u201C durch diesen Zeitplan \u201E{from}\u201C ersetzen? Gespeichert wird erst mit Speichern.",battery_ok:"Alles gut",batteries_low:"{count} schwach",day_type:"Tag",day_types:"Heute {today} \xB7 morgen {tomorrow}",by_weekday:"Mo\u2013Fr-Regel",thermostats:"{n} Thermostate",thermostat:"1 Thermostat",min:"min",boost_badge_aria:"{zone} f\xFCr {min} Minuten boosten",cancel_boost_aria:"Boost in {zone} abbrechen",unavailable:"Nicht verf\xFCgbar",not_luna:"{entity} ist keine Luna-Climate-Zone",humidity:"Luftfeuchte",mode:"Modus",temperature:"Temperatur",carry_over:"Vom Vortag \xFCbernommen",move_start:"Beginn verschieben ({time})",add_block:"Block hinzuf\xFCgen",discard:"Verwerfen",saving:"Speichert\u2026",save:"Speichern",carry_hint:"Bis zum ersten Block l\xE4uft der Vorabend weiter (meist {value}). F\xFCge einen Block um 00:00 hinzu, damit der Tag anders beginnt.",empty_hint:"Dieser Tag hat noch keine Bl\xF6cke. F\xFCge einen hinzu, um ihm einen eigenen Zeitplan zu geben.",add_midnight:"Block um 00:00 hinzuf\xFCgen",select_hint:"Tippe auf einen Block, um ihn zu \xE4ndern. Ziehe einen Griff, um eine Startzeit zu verschieben.",from:"Von",to:"Bis",next_block:"erster Block des n\xE4chsten Tages",action:"Aktion",split:"Teilen",remove:"Entfernen",overview:"\xDCbersicht",devices:"Ger\xE4te",settings:"Einstellungen",thermostats_title:"Thermostate",sensors_title:"Temperatursensoren",linked_title:"Verkn\xFCpfte Ger\xE4te",humidity_title:"Feuchtigkeitssensoren",batteries:"Batterien",home:"Zuhause",everyone_away:"Alle abwesend",follows_away:"Folgt Zuhause/Abwesend",not_following_away:"Ignoriert Zuhause/Abwesend",open_in_ha:"In Home Assistant \xF6ffnen",close:"Schlie\xDFen",unsaved:"Der Zeitplan hat ungespeicherte \xC4nderungen.",keep_editing:"Weiter bearbeiten",discard_close:"Verwerfen und schlie\xDFen",saved:"Zeitplan gespeichert",away_temp:"Abwesenheitstemperatur",boost_offset:"Boost-Aufschlag",hysteresis:"Hysterese",min_cycle:"Mindestschaltdauer",current:"Aktuell",none:"Keine"}};function k(s,e,t={}){let n=((s?.locale?.language??s?.language??"en").slice(0,2)==="de"?ge.de:ge.en)[e]??ge.en[e];for(let[r,l]of Object.entries(t))n=n.replace(`{${r}}`,String(l));return n}function M(s){return!!(s&&s.attributes.luna_zone_id)}function Pi(s){if(s==="off"||s==="max")return s;let e=Number(s);return Number.isFinite(e)?e:"off"}function O(s){let e=s.attributes,t=Pi(e.luna_value),i=typeof e.current_temperature=="number"?e.current_temperature:void 0,o=e.hvac_action==="heating"||e.hvac_action===void 0&&t!=="off"&&i!==void 0&&(t==="max"||i<t-.2),n=e.luna_boost_ends_at?Date.parse(e.luna_boost_ends_at):NaN,r=e.luna_boost_started_at?Date.parse(e.luna_boost_started_at):NaN;return{entityId:s.entity_id,zoneId:String(e.luna_zone_id??""),name:String(e.luna_zone_name??e.friendly_name??s.entity_id),available:s.state!=="unavailable",source:e.luna_source??"none",value:t,current:i,humidity:typeof e.current_humidity=="number"?e.current_humidity:void 0,heating:o,precomfort:!!e.luna_precomfort_active,boostEndsAt:Number.isFinite(n)?n:void 0,boostStartedAt:Number.isFinite(r)?r:void 0,thermostats:Array.isArray(e.luna_thermostats)?e.luna_thermostats:[],linkedDevices:Array.isArray(e.luna_linked_devices)?e.luna_linked_devices:[]}}function U(s,e=Date.now()){return s.source==="boost"&&s.boostEndsAt!==void 0&&s.boostEndsAt>e}function it(s,e=s.value,t=s.source){return e==="off"?y.off:t==="boost"?y.boost:t==="away"?y.away:e==="max"?y.max:y.heat}function J(s,e){return e||(!s.thermostats.length&&s.linkedDevices.length?"mdi:heating-coil":"mdi:radiator")}function ft(s,e){let t=s.states[e]?.attributes,i=Number(t?.luna_battery_count??0);if(i)return{low:!!t?.luna_battery_low,count:i}}function S(s,e){if(s===void 0)return"\u2013";if(s==="off"||s==="max")return k(e,s);let t=e?.locale?.language??"en";return`${s.toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1})}\xB0`}function X(s,e){let t=e?.locale?.language??"en";return`${Math.round(s).toLocaleString(t)}%`}var Ii=[{key:"zone_mode",label:"mode"},{key:"boost_offset",label:"boost_offset"},{key:"hysteresis",label:"hysteresis"},{key:"min_cycle",label:"min_cycle"}],Xe={schedule:"schedule",manual:"manual",away:"away",boost:"boost",none:"no_schedule"};function ye(){return document.querySelector("home-assistant")}var F=class extends E{constructor(){super(...arguments);this.tab="overview";this.saving=!1;this.confirmClose=!1;this.bodyOverflow="";this.onKey=t=>{t.key==="Escape"&&(t.preventDefault(),this.confirmClose?this.confirmClose=!1:this.close())}}open(t,i="overview",o){this.restoreFocus=document.activeElement,this.entityId=t,this.tab=i,this.error=void 0,this.confirmClose=!1,this.schedule=void 0,this.hass=o??ye()?.hass??this.hass,this.isConnected||document.body.appendChild(this),this.bodyOverflow=document.body.style.overflow,document.body.style.overflow="hidden",window.clearInterval(this.hassTimer),this.hassTimer=window.setInterval(()=>{let n=ye()?.hass;n&&n!==this.hass&&(this.hass=n)},1e3),window.clearInterval(this.tickTimer),this.tickTimer=window.setInterval(()=>this.requestUpdate(),1e3),this.loadSchedule(),this.updateComplete.then(()=>this.renderRoot.querySelector(".dialog")?.focus())}close(t=!1){let i=this.editor;if(!t&&i?.dirty){this.tab="schedule",this.confirmClose=!0;return}window.clearInterval(this.hassTimer),window.clearInterval(this.tickTimer),window.clearTimeout(this.toastTimer),document.body.style.overflow=this.bodyOverflow,this.confirmClose=!1,this.remove(),this.restoreFocus?.focus?.()}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey)}get editor(){return this.renderRoot?.querySelector("luna-schedule-editor")}get stateObj(){return this.entityId?this.hass?.states[this.entityId]:void 0}L(t,i){return k(this.hass,t,i)}async loadSchedule(){let t=this.stateObj;if(!(!this.hass||!t||!M(t)))try{this.schedule=await this.hass.callWS({type:"luna_climate/schedule/get",zone_id:t.attributes.luna_zone_id})}catch(i){this.error=String(i?.message??i)}}async onSave(t){let i=this.stateObj;if(!(!this.hass||!i)){this.saving=!0,this.error=void 0;try{this.schedule=await this.hass.callWS({type:"luna_climate/schedule/set",zone_id:i.attributes.luna_zone_id,schedules:t.detail.schedules}),this.showToast(this.L("saved"))}catch(o){this.error=String(o?.message??o)}finally{this.saving=!1}}}async onCopy(t){if(!this.hass)return;this.saving=!0,this.error=void 0;let i=0;try{for(let o of t.detail.zoneIds)await this.hass.callWS({type:"luna_climate/schedule/set",zone_id:o,schedules:t.detail.schedules}),i+=1;this.showToast(this.L("copied_n",{n:i}))}catch(o){this.error=String(o?.message??o)}finally{this.saving=!1}}showToast(t){this.toast=t,window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast=void 0,2500)}moreInfo(t){if(this.editor?.dirty){this.tab="schedule",this.confirmClose=!0;return}this.close(!0),(ye()??document.body).dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}async service(t,i={}){!this.hass||!this.entityId||await this.hass.callService("luna_climate",t,{entity_id:this.entityId,...i})}settingEntity(t){let i=this.hass?.entities,o=this.entityId?i?.[this.entityId]?.device_id:void 0;if(!(!i||!o))return Object.values(i).find(n=>n.device_id===o&&n.translation_key===t)?.entity_id}globalEntity(t){let i=this.hass?.entities;if(!i)return;let o=Object.values(i).find(n=>n.platform==="luna_climate"&&n.translation_key===t)?.entity_id;return o?this.hass.states[o]:void 0}batteryState(){let t=this.settingEntity("zone_battery");return t?this.hass.states[t]:void 0}dayName(t){return t?this.L(t==="workday"?"workday":"free_day"):"\u2013"}render(){let t=this.hass,i=this.stateObj;if(!t||!this.entityId)return h;let n=i&&M(i)?O(i):void 0,r=n?it(n):y.off,l=`--zone-color: ${r}; --zone-shape: ${Z(r,16)};`;return d`
      <div class="backdrop" @click=${()=>this.close()}></div>
      <div class="dialog" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="title" style=${l}>
        <header>
          <span class="shape"><ha-icon .icon=${n?J(n):"mdi:alert-circle-outline"}></ha-icon></span>
          <div class="titles">
            <h2 id="title">${n?.name??this.entityId}</h2>
            ${n?d`<span class="sub"
                  >${this.L(Xe[n.source]??"schedule")} · ${S(n.value,t)}${i?.attributes.luna_day_type?` \xB7 ${this.dayName(i.attributes.luna_day_type)}`:""}</span
                >`:h}
          </div>
          <button type="button" class="close" aria-label=${this.L("close")} @click=${()=>this.close()}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>

        <nav class="tabs" role="tablist">
          ${["overview","schedule"].map(a=>d`<button
              type="button"
              role="tab"
              class=${this.tab===a?"active":""}
              aria-selected=${this.tab===a?"true":"false"}
              @click=${()=>this.tab=a}
            >
              ${this.L(a==="overview"?"overview":"schedule")}
            </button>`)}
        </nav>

        <div class="content">
          ${n?this.tab==="overview"?this.renderOverview(n):h:d`<p class="error">${this.L("not_luna",{entity:this.entityId})}</p>`}
          <luna-schedule-editor
            class=${n&&this.tab==="schedule"?"":"hidden"}
            .hass=${t}
            .data=${this.schedule}
            .busy=${this.saving}
            .error=${this.error}
            .zoneId=${i?.attributes.luna_zone_id}
            @schedule-save=${this.onSave}
            @schedule-copy=${this.onCopy}
          ></luna-schedule-editor>
        </div>

        ${this.confirmClose?d`<div class="confirm" role="alertdialog" aria-live="assertive">
              <span>${this.L("unsaved")}</span>
              <div>
                <button type="button" class="ghost" @click=${()=>this.confirmClose=!1}>${this.L("keep_editing")}</button>
                <button type="button" class="danger" @click=${()=>this.close(!0)}>${this.L("discard_close")}</button>
              </div>
            </div>`:h}
        ${this.toast?d`<div class="toast" role="status">${this.toast}</div>`:h}
      </div>
    `}renderOverview(t){let i=this.hass,o=this.L.bind(this),n=U(t),r=n?Math.max(0,t.boostEndsAt-Date.now()):0,l=Math.floor(r/1e3),a=this.globalEntity("home"),c=this.globalEntity("away_temp"),p=this.globalEntity("day_type"),u=this.batteryState()?.attributes.luna_batteries??[],b=u.filter(x=>x.low).length,$=(x,j,R)=>d`<div class="stat">
        <span class="label">${o(x)}</span>
        <span class="value">${R?d`<ha-icon .icon=${R}></ha-icon>`:h}${j}</span>
      </div>`;return d`
      <section class="stats">
        ${$("current",t.current!==void 0?S(t.current,i):"\u2013",t.heating?"mdi:fire":void 0)}
        ${$("target",S(t.value,i))}
        ${t.humidity!==void 0?$("humidity",X(t.humidity,i),"mdi:water-percent"):h}
        ${$("mode",o(Xe[t.source]??"schedule"))}
        ${this.stateObj?.attributes.luna_heating_average!=null||this.stateObj?.attributes.luna_heating_today!=null?$(this.stateObj?.attributes.luna_heating_average!=null?"heating_avg":"heating_today_short",`${Number(this.stateObj?.attributes.luna_heating_average??this.stateObj?.attributes.luna_heating_today).toLocaleString(i.locale?.language??"en",{minimumFractionDigits:1,maximumFractionDigits:1})} h`,"mdi:fire-circle"):h}
      </section>

      <section class="actions">
        ${n?d`<button type="button" class="action boosting" @click=${()=>this.service("cancel_boost")}>
              <ha-icon icon="mdi:fire"></ha-icon>${o("boost")} · ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}
              <span class="muted">${o("cancel")}</span>
            </button>`:[30,60].map(x=>d`<button type="button" class="action" @click=${()=>this.service("boost",{duration:x})}>
                <ha-icon icon="mdi:fire"></ha-icon>${o("boost_for",{min:x})}
              </button>`)}
        ${t.source==="manual"?d`<button type="button" class="action" @click=${()=>this.service("resume_schedule")}>
              <ha-icon icon="mdi:calendar-clock"></ha-icon>${o("resume")}
            </button>`:h}
      </section>

      <section class="group">
        <h3>${o("home")}</h3>
        <div class="list">
          ${a?d`<button type="button" class="row" @click=${()=>this.moreInfo(a.entity_id)}>
                <ha-icon .icon=${a.state==="on"?"mdi:home-account":"mdi:home-export-outline"}></ha-icon>
                <span class="name">${a.state==="on"?o("home"):o("everyone_away")}</span>
                <span class="state">${this.stateObj?.attributes.luna_away_enabled===!1?o("not_following_away"):o("follows_away")}</span>
              </button>`:d`<div class="row static"><span class="name">${o("none")}</span></div>`}
          ${c?d`<button type="button" class="row" @click=${()=>this.moreInfo(c.entity_id)}>
                <ha-icon icon="mdi:thermometer-low"></ha-icon>
                <span class="name">${o("away_temp")}</span>
                <span class="state">${S(Number(c.state),i)}</span>
                <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
              </button>`:h}
          ${p?d`<button type="button" class="row" @click=${()=>this.moreInfo(p.entity_id)}>
                <ha-icon icon="mdi:calendar-week"></ha-icon>
                <span class="name">${o("day_type")}</span>
                <span class="state">
                  ${o("day_types",{today:this.dayName(p.state),tomorrow:this.dayName(p.attributes.luna_tomorrow)})}${p.attributes.luna_from_entity===!1?d` <span class="muted">(${o("by_weekday")})</span>`:h}
                </span>
              </button>`:h}
        </div>
      </section>

      ${this.renderDevices(o("thermostats_title"),t.thermostats)}
      ${this.renderDevices(o("sensors_title"),this.stateObj?.attributes.luna_temp_sensors??[])}
      ${this.renderDevices(o("linked_title"),t.linkedDevices)}

      ${u.length?d`<section class="group">
            <h3>
              ${o("batteries")}
              <span class="status ${b?"low":"ok"}">
                <ha-icon .icon=${b?"mdi:battery-alert-variant-outline":"mdi:battery-check"}></ha-icon>
                ${b?o("batteries_low",{count:b}):o("battery_ok")}
              </span>
            </h3>
            <div class="list">
              ${u.map(x=>{let j=x.low===null?o("unavailable"):x.level!==void 0?`${Math.round(x.level)}%`:x.low?o("battery_low"):"OK";return d`<button type="button" class="row" @click=${()=>this.moreInfo(x.entity_id)}>
                  <ha-icon
                    class=${x.low?"battery-low":x.low===!1?"battery-ok":""}
                    .icon=${x.low?"mdi:battery-alert-variant-outline":x.low===!1?"mdi:battery":"mdi:battery-unknown"}
                  ></ha-icon>
                  <span class="name">${x.device}</span>
                  <span class="state ${x.low?"warn":""}">${j}</span>
                </button>`})}
            </div>
          </section>`:h}

      <section class="group">
        <h3>${o("settings")}</h3>
        <div class="list">
          ${Ii.map(({key:x,label:j})=>{let R=this.settingEntity(x),L=R?i.states[R]:void 0;return!R||!L?h:d`<button type="button" class="row" @click=${()=>this.moreInfo(R)}>
              <span class="name">${o(j)}</span>
              <span class="state">${i.formatEntityState?i.formatEntityState(L):L.state}</span>
              <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
            </button>`})}
        </div>
      </section>

      <button type="button" class="link" @click=${()=>this.moreInfo(this.entityId)}>
        ${o("open_in_ha")} <ha-icon icon="mdi:open-in-new"></ha-icon>
      </button>
    `}renderDevices(t,i){if(!i.length)return h;let o=this.hass;return d`<section class="group">
      <h3>${t}</h3>
      <div class="list">
        ${i.map(n=>{let r=o.states[n],l=String(r?.attributes.friendly_name??n),a=r?o.formatEntityState?o.formatEntityState(r):r.state:this.L("unavailable");if(r&&n.startsWith("climate.")){let p=[a];typeof r.attributes.temperature=="number"&&p.push(`\u2192 ${S(r.attributes.temperature,o)}`),typeof r.attributes.current_temperature=="number"&&p.push(`${this.L("now")} ${S(r.attributes.current_temperature,o)}`),a=p.join(" \xB7 ")}let c=(this.stateObj?.attributes.luna_unresponsive??{})[n];return d`<button type="button" class="row" @click=${()=>this.moreInfo(n)}>
            ${r?d`<ha-state-icon .hass=${o} .stateObj=${r}></ha-state-icon>`:d`<ha-icon icon="mdi:help-circle-outline"></ha-icon>`}
            <span class="name">
              ${l}
              ${c!==void 0?d`<span class="ignored">
                    <ha-icon icon="mdi:alert-outline"></ha-icon>${this.L("not_taking",{value:S(c,o)})}
                  </span>`:h}
            </span>
            <span class="state">${a}</span>
          </button>`})}
      </div>
    </section>`}};F.styles=I`
    :host {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--ha-font-family-body, Roboto, system-ui, sans-serif);
      color: var(--primary-text-color);
      --luna-soft: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
      animation: fade 150ms ease;
    }
    .dialog {
      position: relative;
      box-sizing: border-box;
      width: min(720px, calc(100vw - 32px));
      /* Fixed, so switching tabs doesn't make the dialog jump. */
      height: min(860px, calc(100vh - 48px));
      outline: none;
      display: flex;
      flex-direction: column;
      border-radius: 24px;
      background: var(--ha-card-background, var(--card-background-color, #1c1c1c));
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
      overflow: hidden;
      animation: rise 180ms ease;
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    @keyframes rise {
      from {
        opacity: 0;
        transform: translateY(12px);
      }
    }
    @media (max-width: 600px) {
      .dialog {
        width: 100vw;
        height: 100dvh;
        border-radius: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .backdrop,
      .dialog {
        animation: none;
      }
    }
    button {
      font: inherit;
      color: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    ha-icon,
    ha-state-icon {
      --mdc-icon-size: 20px;
    }

    header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 18px 16px 10px 20px;
    }
    .shape {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--zone-shape);
      color: var(--zone-color);
      --mdc-icon-size: 24px;
    }
    .titles {
      flex: 1;
      min-width: 0;
    }
    h2 {
      margin: 0;
      font-size: 20px;
      line-height: 26px;
      font-weight: 600;
    }
    .sub {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .close {
      all: unset;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--secondary-text-color);
    }
    .close:hover {
      background: var(--luna-soft);
    }
    .close:focus-visible {
      outline: 2px solid var(--primary-color);
    }

    .tabs {
      display: flex;
      gap: 4px;
      padding: 0 20px;
      border-bottom: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }
    .tabs button {
      all: unset;
      padding: 12px 14px;
      font-size: 14px;
      font-weight: 600;
      color: var(--secondary-text-color);
      cursor: pointer;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
    }
    .tabs button.active {
      color: var(--primary-text-color);
      border-bottom-color: var(--zone-color);
    }
    .tabs button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }

    .content {
      flex: 1;
      overflow-y: auto;
      padding: 18px 20px 20px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      overscroll-behavior: contain;
    }
    .hidden {
      display: none !important;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 8px;
    }
    .stat {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 12px 14px;
      border-radius: 14px;
      background: var(--luna-soft);
    }
    .stat .label {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .stat .value {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 20px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      --mdc-icon-size: 18px;
    }
    .stat .value ha-icon {
      color: var(--zone-color);
    }

    .actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .action {
      all: unset;
      box-sizing: border-box;
      flex: 1 1 140px;
      height: 44px;
      padding: 0 14px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      background: var(--luna-soft);
    }
    .action ha-icon {
      color: ${_(y.boost)};
    }
    .action.boosting {
      background: color-mix(in srgb, ${_(y.boost)} 18%, transparent);
    }
    .action .muted {
      margin-left: auto;
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    .action:focus-visible {
      outline: 2px solid var(--primary-color);
    }

    .group h3 {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 8px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }
    .list {
      border-radius: 14px;
      overflow: hidden;
      background: var(--luna-soft);
    }
    .row {
      all: unset;
      box-sizing: border-box;
      width: 100%;
      min-height: 48px;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
    }
    .row + .row {
      border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .row:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }
    .row:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .row.static {
      cursor: default;
    }
    .row > ha-icon,
    .row > ha-state-icon {
      flex: none;
      color: var(--secondary-text-color);
    }
    .row .name {
      flex: 1;
      min-width: 0;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row .state {
      font-size: 13.5px;
      color: var(--secondary-text-color);
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .row .ignored {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 2px;
      font-size: 12px;
      font-weight: 600;
      white-space: normal;
      color: ${_(y.batteryLow)};
      --mdc-icon-size: 14px;
    }
    .row .state.warn {
      color: ${_(y.batteryLow)};
      font-weight: 600;
    }
    .row > ha-icon.battery-ok {
      color: ${_(y.batteryOk)};
    }
    .row > ha-icon.battery-low {
      color: ${_(y.batteryLow)};
    }
    .row .state .muted {
      opacity: 0.7;
    }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 22px;
      padding: 0 8px 0 6px;
      border-radius: 11px;
      font-size: 11.5px;
      letter-spacing: 0;
      text-transform: none;
      --mdc-icon-size: 14px;
    }
    .status.ok {
      color: ${_(y.batteryOk)};
      background: color-mix(in srgb, ${_(y.batteryOk)} 14%, transparent);
    }
    .status.low {
      color: ${_(y.batteryLow)};
      background: color-mix(in srgb, ${_(y.batteryLow)} 16%, transparent);
    }
    .row .chev {
      --mdc-icon-size: 18px;
    }
    .link {
      all: unset;
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 0;
      font-size: 14px;
      font-weight: 600;
      color: var(--primary-color);
      cursor: pointer;
      --mdc-icon-size: 16px;
    }
    .link:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    .error {
      color: var(--error-color);
    }

    .confirm {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 12px 20px;
      border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, var(--ha-card-background, var(--card-background-color)));
      font-size: 14px;
    }
    .confirm div {
      display: flex;
      gap: 8px;
    }
    .confirm button {
      all: unset;
      height: 40px;
      padding: 0 14px;
      border-radius: 10px;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .confirm .ghost {
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 20%, transparent);
    }
    .confirm .danger {
      background: var(--error-color, #db4437);
      color: #fff;
    }
    .toast {
      position: absolute;
      left: 50%;
      bottom: 20px;
      transform: translateX(-50%);
      padding: 10px 16px;
      border-radius: 10px;
      background: var(--primary-text-color);
      color: var(--card-background-color, #fff);
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    }
  `,g([w()],F.prototype,"hass",2),g([w()],F.prototype,"entityId",2),g([w()],F.prototype,"tab",2),g([w()],F.prototype,"schedule",2),g([w()],F.prototype,"saving",2),g([w()],F.prototype,"error",2),g([w()],F.prototype,"confirmClose",2),g([w()],F.prototype,"toast",2);var Ye;function K(s,e="overview",t){customElements.get("luna-zone-dialog")&&(Ye??=document.createElement("luna-zone-dialog"),Ye.open(s,e,t))}function ot(s,e,t){s.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:t}))}function N(s="light"){ot(window,"haptic",s)}function be(s){return s!==void 0&&s.action!=="none"}async function Je(s,e,t,i){if(!i||i.action==="none")return;if(i.confirmation){let n=typeof i.confirmation=="object"&&i.confirmation.text?i.confirmation.text:"Are you sure?";if(N("warning"),!window.confirm(n))return}let o=i.entity??t;switch(i.action){case"more-info":o&&e.states[o]?.attributes.luna_zone_id!==void 0?K(o,"overview",e):o&&ot(s,"hass-more-info",{entityId:o});return;case"toggle":o&&(await e.callService("homeassistant","toggle",{entity_id:o}),N("light"));return;case"perform-action":case"call-service":{let n=i.perform_action??i.service;if(!n||!n.includes("."))return;let[r,l]=n.split(".",2);await e.callService(r,l,i.data??i.service_data,i.target),N("light");return}case"navigate":if(!i.navigation_path)return;i.navigation_replace?history.replaceState(null,"",i.navigation_path):history.pushState(null,"",i.navigation_path),ot(window,"location-changed",{replace:!!i.navigation_replace});return;case"url":i.url_path&&window.open(i.url_path);return;case"fire-dom-event":ot(s,"ll-custom",i);return}}var Kt=class{constructor(e,t){this.onGesture=e;this.options=t;this.held=!1;this.startX=0;this.startY=0;this.active=!1;this.down=e=>{e.button===0&&(this.active=!0,this.held=!1,this.startX=e.clientX,this.startY=e.clientY,window.clearTimeout(this.holdTimer),this.options().hold&&(this.holdTimer=window.setTimeout(()=>{this.held=!0,N("light"),this.onGesture("hold")},500)))};this.move=e=>{this.active&&(Math.abs(e.clientX-this.startX)>10||Math.abs(e.clientY-this.startY)>10)&&this.cancel()};this.up=()=>{if(this.active&&(this.active=!1,window.clearTimeout(this.holdTimer),!this.held)){if(!this.options().doubleTap){this.onGesture("tap");return}if(this.tapTimer!==void 0){window.clearTimeout(this.tapTimer),this.tapTimer=void 0,this.onGesture("double_tap");return}this.tapTimer=window.setTimeout(()=>{this.tapTimer=void 0,this.onGesture("tap")},250)}};this.cancel=()=>{this.active=!1,window.clearTimeout(this.holdTimer)};this.key=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.onGesture("tap"))};this.contextMenu=e=>{this.options().hold&&e.preventDefault()}}};var ve=2*Math.PI*17,Q=class extends E{constructor(){super(...arguments);this.gestures=new Kt(t=>void this.onGesture(t),()=>({hold:be(this.actionFor("hold")),doubleTap:be(this.actionFor("double_tap"))}))}tickEvery(){return 0}entityId(){return typeof this.config?.entity=="string"?this.config.entity:void 0}async onGesture(t){this.hass&&await Je(this,this.hass,this.entityId(),this.actionFor(t))}getCardSize(){return 1}getGridOptions(){return{columns:6,rows:1,min_columns:3,min_rows:1}}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.tickTimer),this.tickTimer=void 0}updated(t){super.updated(t);let i=this.tickEvery();i&&this.tickTimer===void 0?this.tickTimer=window.setInterval(()=>this.requestUpdate(),i):!i&&this.tickTimer!==void 0&&(window.clearInterval(this.tickTimer),this.tickTimer=void 0)}render(){if(!this.config||!this.hass)return h;let t=this.viewModel();if(!t)return h;let i=[`--pill-color: ${t.color}`,`--pill-shape: ${Z(t.color,18)}`,`--pill-ring-track: ${Z(t.color,22)}`,`--pill-indicator: ${t.indicatorColor??"var(--error-color, #db4437)"}`].join(";"),o=t.progress===void 0?ve:ve*(1-Math.min(1,Math.max(0,t.progress)));return d`
      <ha-card style=${i}>
        <button
          class="pill"
          type="button"
          aria-label=${t.ariaLabel}
          @pointerdown=${this.gestures.down}
          @pointermove=${this.gestures.move}
          @pointerup=${this.gestures.up}
          @pointercancel=${this.gestures.cancel}
          @pointerleave=${this.gestures.cancel}
          @keydown=${this.gestures.key}
          @contextmenu=${this.gestures.contextMenu}
        >
          <span class="icon">
            <span class="shape">
              ${t.stateObj?d`<ha-state-icon
                    .hass=${this.hass}
                    .stateObj=${t.stateObj}
                    .icon=${t.icon}
                  ></ha-state-icon>`:d`<ha-icon .icon=${t.icon??"mdi:help-circle-outline"}></ha-icon>`}
            </span>
            ${t.progress===void 0?h:H`<svg class="ring" viewBox="0 0 36 36" aria-hidden="true">
                  <circle class="track" cx="18" cy="18" r="17"></circle>
                  <circle class="bar" cx="18" cy="18" r="17"
                    stroke-dasharray=${ve.toFixed(2)}
                    stroke-dashoffset=${o.toFixed(2)}></circle>
                </svg>`}
            ${t.indicator?d`<span class="dot"></span>`:h}
          </span>
          <span class="text">
            ${t.name?d`<span class="name">${t.name}</span>`:h}
            ${t.content?d`<span class="content">${t.content}</span>`:h}
          </span>
        </button>
      </ha-card>
    `}};Q.styles=I`
    :host {
      display: block;
      height: 100%;
    }
    ha-card {
      height: 100%;
      min-height: 44px;
      box-sizing: border-box;
      display: flex;
      overflow: hidden;
      border-radius: var(--luna-pill-radius, 999px);
    }
    .pill {
      all: unset;
      box-sizing: border-box;
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 16px 0 6px;
      cursor: pointer;
      border-radius: inherit;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
      touch-action: manipulation;
      transition: background-color 150ms ease;
    }
    .pill:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .pill:active {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .icon {
      position: relative;
      flex: none;
      width: 36px;
      height: 36px;
    }
    .shape {
      position: absolute;
      inset: 3px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--pill-shape);
      color: var(--pill-color);
      --mdc-icon-size: 18px;
      transition: background-color 200ms ease, color 200ms ease;
    }
    .ring {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }
    .ring .track {
      fill: none;
      stroke: var(--pill-ring-track);
      stroke-width: 2;
    }
    .ring .bar {
      fill: none;
      stroke: var(--pill-color);
      stroke-width: 2;
      stroke-linecap: round;
      transition: stroke-dashoffset 1s linear;
    }
    .dot {
      position: absolute;
      top: 0;
      right: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--pill-indicator);
      box-shadow: 0 0 0 2px var(--ha-card-background, var(--card-background-color, #1c1c1c));
    }
    .text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      line-height: 1.3;
    }
    .name {
      font-size: var(--ha-font-size-xs, 11px);
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .content {
      font-size: var(--ha-font-size-s, 13px);
      font-weight: var(--ha-font-weight-bold, 600);
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }
  `,g([D({attribute:!1})],Q.prototype,"hass",2),g([w()],Q.prototype,"config",2);function Qe(s){return typeof s=="string"&&(s.includes("{{")||s.includes("{%"))}var qt=class{constructor(e){this.onChange=e;this.subs=new Map;this.results=new Map}sync(e,t,i){let o=new Map;for(let[n,r]of Object.entries(t))Qe(r)&&o.set(n,r);for(let[n,r]of this.subs)o.get(n)!==r.template&&this.drop(n);for(let[n,r]of o){if(this.subs.has(n))continue;let l=e.connection.subscribeMessage(a=>{if(a.error!==void 0)console.warn(`luna card template "${n}":`,a.error),this.results.set(n,"");else{let c=a.result;this.results.set(n,c==null?"":typeof c=="object"?JSON.stringify(c):String(c))}this.onChange()},{type:"render_template",template:r,variables:i,strict:!0,report_errors:!0}).catch(a=>(console.warn(`luna card template "${n}" failed:`,a),this.results.set(n,""),this.onChange(),async()=>{}));this.subs.set(n,{template:r,unsub:l})}}value(e,t){if(Qe(t))return this.results.get(e);if(t!=null)return String(t)}clear(){for(let e of[...this.subs.keys()])this.drop(e)}drop(e){let t=this.subs.get(e);this.subs.delete(e),this.results.delete(e),t?.unsub.then(i=>i()).catch(()=>{})}};var Hi=["name","content","icon","color","progress","indicator","indicator_color"];function Ri(s){if(s===void 0)return!1;let e=s.trim().toLowerCase();return!(e===""||e==="false"||e==="0"||e==="off"||e==="none"||e==="no")}var Gt=class extends Q{constructor(){super(...arguments);this.templates=new qt(()=>this.requestUpdate());this.resync=!0}setConfig(t){if(!t)throw new Error("Invalid configuration");if(!t.entity&&!t.content&&!t.name)throw new Error("Set an entity, or at least a name or content");this.config={...t},this.resync=!0}static getStubConfig(t){return{type:"custom:luna-badge-card",entity:Object.keys(t.states).find(o=>o.startsWith("light.")||o.startsWith("sensor."))}}static getConfigForm(){return{schema:[{name:"entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"content",selector:{template:{}}},{name:"color",selector:{ui_color:{include_state:!1,include_none:!0}}},{name:"progress",selector:{template:{}}},{name:"indicator",selector:{template:{}}},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}],computeLabel:t=>({entity:"Entity",name:"Name (small line)",icon:"Icon",content:"Content (bold line) \u2014 text or template",color:"Colour",progress:"Progress ring, 0\u2013100 \u2014 number or template",indicator:"Indicator dot \u2014 template, shown when truthy",tap_action:"Tap",hold_action:"Hold",double_tap_action:"Double tap"})[t.name]??t.name}}disconnectedCallback(){super.disconnectedCallback(),this.templates.clear()}connectedCallback(){super.connectedCallback(),this.resync=!0,this.requestUpdate()}willUpdate(t){if(super.willUpdate(t),!(!this.hass||!this.config||!this.isConnected)&&this.resync){this.resync=!1;let i={};for(let o of Hi)i[o]=this.config[o];this.templates.sync(this.hass,i,{config:this.config,user:this.hass.user?.name,entity:this.config.entity})}}actionFor(t){let i=this.config;if(i)return t==="tap"?i.tap_action??(i.entity?{action:"more-info"}:void 0):t==="hold"?i.hold_action:i.double_tap_action}viewModel(){let t=this.config,i=this.hass,o=f=>this.templates.value(f,t[f]),n=t.entity?i.states[t.entity]:void 0,r=o("name")??(n?String(n.attributes.friendly_name??t.entity):void 0),l=o("content")??(n?i.formatEntityState?i.formatEntityState(n):n.state:void 0),a=o("progress"),c;if(a!==void 0&&a.trim()!==""){let f=Number(a);Number.isFinite(f)&&(c=Math.min(100,Math.max(0,f))/100)}let p=oe(o("color"))??"var(--state-icon-color, var(--primary-color))";return{stateObj:n,icon:o("icon"),name:r,content:l,color:p,progress:c,indicator:Ri(o("indicator")),indicatorColor:oe(o("indicator_color")),ariaLabel:[r,l].filter(Boolean).join(", ")}}};var Wt=class extends Q{setConfig(e){if(!e?.entity)throw new Error("Set the entity of a Luna Climate zone");this.config={duration:30,show_humidity:!0,...e}}static getStubConfig(e){return{type:"custom:luna-boost-badge",entity:Object.keys(e.states).find(i=>M(e.states[i]))??"climate.luna_zone"}}static getConfigForm(){return{schema:[{name:"entity",required:!0,selector:{entity:{filter:{integration:"luna_climate",domain:"climate"}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"duration",selector:{number:{min:5,max:240,step:5,unit_of_measurement:"min",mode:"box"}}}]},{name:"show_humidity",selector:{boolean:{}}},{name:"hold_action",selector:{ui_action:{default_action:"more-info"}}}],computeLabel:e=>({entity:"Luna zone",name:"Name",duration:"Boost duration",show_humidity:"Show humidity",hold_action:"Hold"})[e.name]??e.name}}tickEvery(){let e=this.config&&this.hass?.states[this.config.entity];return e&&M(e)&&U(O(e))?5e3:0}actionFor(e){let t=this.config;if(t)return e==="tap"?t.tap_action:e==="hold"?t.hold_action??{action:"more-info"}:t.double_tap_action}async onGesture(e){if(e!=="tap"||this.config?.tap_action||!this.hass||!this.config)return super.onGesture(e);let t=this.hass.states[this.config.entity];if(!t||!M(t))return;let i=O(t);N(U(i)?"light":"success"),U(i)?await this.hass.callService("luna_climate","cancel_boost",{entity_id:i.entityId}):await this.hass.callService("luna_climate","boost",{entity_id:i.entityId,duration:this.config.duration??30})}viewModel(){let e=this.config,t=this.hass,i=t.states[e.entity];if(!i)return{icon:"mdi:alert-circle-outline",name:e.entity,content:k(t,"unavailable"),color:y.warning,ariaLabel:e.entity};if(!M(i))return{icon:"mdi:alert-circle-outline",name:e.name??e.entity,content:k(t,"not_luna",{entity:""}).trim(),color:y.warning,ariaLabel:k(t,"not_luna",{entity:e.entity})};let o=O(i),n=e.name??o.name,r=e.duration??30,l=ft(t,o.entityId),a=Date.now();if(!o.available)return{icon:J(o,e.icon),name:n,content:k(t,"unavailable"),color:y.off,ariaLabel:`${n}, ${k(t,"unavailable")}`};if(U(o,a)){let b=Math.max(0,o.boostEndsAt-a),$=o.boostStartedAt!==void 0?o.boostEndsAt-o.boostStartedAt:r*6e4;return{icon:"mdi:fire",name:n,content:`${k(t,"boost")} \xB7 ${Math.ceil(b/6e4)} ${k(t,"min")}`,color:y.boost,progress:$>0?b/$:0,indicator:l?.low,indicatorColor:y.batteryLow,ariaLabel:k(t,"cancel_boost_aria",{zone:n})}}let c=o.current!==void 0?S(o.current,t):"\u2013",p=e.show_humidity!==!1&&o.humidity!==void 0?X(o.humidity,t):void 0,f=J(o,e.icon),u=p?`${c} \xB7 ${p}`:c;return o.source==="away"?(f="mdi:home-export-outline",u=`${k(t,"away")} \xB7 ${S(o.value,t)}`):o.value==="off"&&(f="mdi:power",u=`${k(t,"off")} \xB7 ${c}`),o.heating&&o.value!=="off"&&(f="mdi:fire"),{icon:f,name:n,content:u,color:it(o),indicator:l?.low,indicatorColor:y.batteryLow,ariaLabel:k(t,"boost_badge_aria",{zone:n,min:r})}}};var Bi={Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6};function ti(s,e=new Date){try{let t=new Intl.DateTimeFormat("en-US",{timeZone:s,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(e),i=o=>t.find(n=>n.type===o)?.value??"";return{weekday:Bi[i("weekday")]??0,minutes:Number(i("hour"))*60+Number(i("minute"))}}catch{return{weekday:(e.getDay()+6)%7,minutes:e.getHours()*60+e.getMinutes()}}}function Oi(s){let[e,t]=s.split(":").map(Number);return(e||0)*60+(t||0)}function xe(s,e){return(s.schedules[e]??[]).map(t=>({start:Oi(t.start),value:t.value})).sort((t,i)=>t.start-i.start)}function ei(s,e){if(!s)return{segments:[]};let t=s.day_types,i=xe(s,t.today),o={segments:[],dayType:t.today},n;for(let a of[t.yesterday,t.today,t.tomorrow]){let c=xe(s,a);if(c.length){n=c[c.length-1].value;break}}if(n===void 0)return o;let r=[...i];(!r.length||r[0].start>0)&&r.unshift({start:0,value:n}),o.segments=r.map((a,c)=>{let p=c+1<r.length?r[c+1].start:1440;return{start:a.start,end:p,value:a.value,current:e.minutes>=a.start&&e.minutes<p}}),o.current=o.segments.find(a=>a.current)?.value;let l=i.find(a=>a.start>e.minutes);if(l)return o.nextAt=l.start,o.nextValue=l.value,o.nextDayOffset=0,o;for(let a=1;a<=7;a++){let c=xe(s,a===1?t.tomorrow:t.today);if(c.length){o.nextAt=a*1440+c[0].start,o.nextValue=c[0].value,o.nextDayOffset=a;break}}return o}function ii(s){let e=(s%1440+1440)%1440,t=Math.floor(e/60),i=e%60;return`${t<10?"0":""}${t}:${i<10?"0":""}${i}`}var gt=class{constructor(e,t){this.host=e;this.source=t;e.addController(this)}hostConnected(){this.key=void 0}hostUpdated(){let{hass:e,zone:t,enabled:i}=this.source();if(!e||!t||!i)return;let o=e.states[t.entityId]?.attributes??{},n=`${t.zoneId}|${o.luna_block_start??""}|${o.luna_day_type??""}|${Math.floor(Date.now()/6e5)}`;n!==this.key&&(this.key=n,this.fetch(e,t.zoneId))}async fetch(e,t){try{this.schedule=await e.callWS({type:"luna_climate/schedule/get",zone_id:t})}catch(i){console.warn("luna card: could not load schedule",i),this.schedule=void 0}this.host.requestUpdate()}};function yt({hass:s,schedule:e,source:t,onResume:i,onOpen:o}){let n=(u,b)=>k(s,u,b),r=u=>S(u,s),l=ti(s.config.time_zone),a=e?ei(e,l):{segments:[]},c="";if(a.nextAt!==void 0){let u=ii(a.nextAt);if(a.nextDayOffset===0)c=`${n("until")} ${u}`;else if(a.nextDayOffset===1)c=`${n("until")} ${n("tomorrow")} ${u}`;else{let b=new Date(Date.now()+a.nextDayOffset*864e5).toLocaleDateString(s.locale?.language??"en",{weekday:"short"});c=`${n("until")} ${b} ${u}`}}else a.current!==void 0&&(c=n("all_day"));let p;t==="manual"?p=n("manual_paused"):a.current===void 0?p=e?n("no_schedule"):"":p=`${t==="schedule"?"":`${n("schedule")} `}${r(a.current)} ${c}`.trim();let f=a.nextValue!==void 0?`${n("then")} ${r(a.nextValue)}`:"";return d`
    <div class="schedule">
      <div class="caption">
        <span class="left">${p}</span>
        ${t==="manual"?d`<button type="button" class="link" @click=${i}>${n("resume")}</button>`:d`<span class="right">${f}</span>`}
      </div>
      <div
        class="strip ${o?"open":""}"
        role=${o?"button":"presentation"}
        tabindex=${o?"0":"-1"}
        aria-label=${o?n("schedule"):""}
        @click=${u=>{o&&(u.stopPropagation(),o())}}
        @keydown=${u=>{o&&(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),o())}}
      >
        ${a.segments.map(u=>{let b=u.value==="off"?"color-mix(in srgb, var(--primary-text-color) 16%, transparent)":u.value==="max"?y.max:Z(y.heat,Math.round(Math.min(100,35+(u.value-17)/8*65))),$=u.start/1440*100,x=(u.end-u.start)/1440*100;return d`<span
            class="block ${u.current?"current":""}"
            style=${`left: calc(${$}% + 1px); width: calc(${x}% - 2px); background: ${b};`}
          ></span>`})}
        ${Array.from({length:25},(u,b)=>d`<span class="tick ${b%6===0?"major":""}" style=${`left: ${b/24*100}%`}></span>`)}
        ${[0,6,12,18,24].map(u=>d`<span class="hour ${u===0?"first":u===24?"last":""}" style=${`left: ${u/24*100}%`}
              >${String(u).padStart(2,"0")}</span
            >`)}
        <span class="now-marker" style=${`left: ${l.minutes/1440*100}%`}></span>
      </div>
    </div>
  `}var bt=I`
  .strip.open {
    cursor: pointer;
  }
  .strip.open:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 4px;
    border-radius: 4px;
  }
  .caption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 20px;
    font-size: var(--ha-font-size-s, 13px);
  }
  .caption .left {
    font-weight: 500;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .caption .right {
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .caption .link {
    all: unset;
    cursor: pointer;
    font-weight: 600;
    color: var(--zone-color);
    white-space: nowrap;
    padding: 4px 0;
  }
  .caption .link:focus-visible {
    outline: 2px solid var(--primary-color);
  }
  .strip {
    position: relative;
    height: 42px;
    margin-top: 6px;
  }
  .block {
    position: absolute;
    top: 8px;
    height: 6px;
    border-radius: 3px;
    opacity: 0.5;
  }
  .block.current {
    opacity: 1;
  }
  .tick {
    position: absolute;
    top: 20px;
    width: 1px;
    height: 4px;
    background: color-mix(in srgb, var(--primary-text-color) 22%, transparent);
  }
  .tick.major {
    height: 7px;
  }
  .hour {
    position: absolute;
    top: 29px;
    transform: translateX(-50%);
    font-size: 10.5px;
    line-height: 13px;
    color: var(--secondary-text-color);
  }
  .hour.first {
    transform: none;
  }
  .hour.last {
    transform: translateX(-100%);
  }
  .now-marker {
    position: absolute;
    top: 0;
    width: 2px;
    height: 17px;
    margin-left: -1px;
    border-radius: 1px;
    background: var(--primary-text-color);
  }
  .now-marker::before {
    content: "";
    position: absolute;
    top: -1px;
    left: -4px;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 6px solid var(--zone-color);
  }
`;var v={W:366,H:232,cx:183,cy:170,r:150,T0:10,T1:27,A0:200,A1:-20},ke=10.5,Xt=25,Dt=s=>v.A0-(s-v.T0)/(v.T1-v.T0)*(v.A0-v.A1),vt=(s,e)=>{let t=s*Math.PI/180;return{x:+(v.cx+e*Math.cos(t)).toFixed(2),y:+(v.cy-e*Math.sin(t)).toFixed(2)}},si=(s,e)=>{if(e-s<.01)return"";let t=Dt(s),i=Dt(e),o=vt(t,v.r),n=vt(i,v.r);return`M ${o.x} ${o.y} A ${v.r} ${v.r} 0 ${t-i>180?1:0} 1 ${n.x} ${n.y}`},Ni=(()=>{let s="";for(let e=11;e<=26;e++){let t=Dt(e),i=vt(t,v.r-13),o=vt(t,v.r-(e%5===0?22:18));s+=`M ${i.x} ${i.y} L ${o.x} ${o.y} `}return s})(),Vi=si(v.T0,v.T1),we=_(y.boost),ji=_(y.batteryOk),oi=_(y.batteryLow),$e=s=>s==="off"?v.T0:s==="max"?v.T1:Math.min(v.T1,Math.max(v.T0,s));function ni(s){return s<ke-.25?"off":s>Xt+.25?"max":Math.min(Xt,Math.max(ke,Math.round(s*2)/2))}var _e={schedule:{icon:"mdi:calendar-clock",label:"schedule"},manual:{icon:"mdi:hand-back-right-outline",label:"manual"},away:{icon:"mdi:home-export-outline",label:"away"},boost:{icon:"mdi:fire",label:"boost"},none:{icon:"mdi:calendar-remove-outline",label:"no_schedule"}},nt=class extends E{constructor(){super(...arguments);this.scheduleCtl=new gt(this,()=>({hass:this.hass,zone:this.zone,enabled:this.config?.show_schedule!==!1}));this.dragging=!1;this.tickEvery=0;this.onPointerDown=t=>{let i=this.pointerToTarget(t);i.onArc&&(t.preventDefault(),this.dragging=!0,window.clearTimeout(this.commitTimer),t.currentTarget.setPointerCapture?.(t.pointerId),this.pending=i.value)};this.onPointerMove=t=>{if(!this.dragging)return;let i=this.pointerToTarget(t).value;i!==this.pending&&(this.pending=i,N("light"))};this.onPointerUp=()=>{this.dragging&&(this.dragging=!1,this.commit())}}setConfig(t){if(!t?.entity)throw new Error("Set the entity of a Luna Climate zone");this.config={show_schedule:!0,show_stepper:!0,show_humidity:!0,boost_durations:[30,60],...t}}static getStubConfig(t){return{type:"custom:luna-zone-card",entity:Object.keys(t.states).find(o=>M(t.states[o]))??"climate.luna_zone"}}static getConfigForm(){return{schema:[{name:"entity",required:!0,selector:{entity:{filter:{integration:"luna_climate",domain:"climate"}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"boost_durations",selector:{select:{multiple:!0,custom_value:!0,options:["15","30","45","60","90","120"].map(t=>({value:t,label:`${t} min`}))}}},{type:"grid",name:"",schema:[{name:"show_schedule",selector:{boolean:{}}},{name:"show_stepper",selector:{boolean:{}}},{name:"show_humidity",selector:{boolean:{}}}]}],computeLabel:t=>({entity:"Luna zone",name:"Name",icon:"Icon",boost_durations:"Boost buttons",show_schedule:"Show schedule strip",show_stepper:"Show \u2212 / + buttons",show_humidity:"Show humidity"})[t.name]??t.name}}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6}}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.tickTimer),window.clearTimeout(this.commitTimer),window.clearTimeout(this.echoTimer),this.tickTimer=void 0,this.tickEvery=0}get zone(){let t=this.config&&this.hass?.states[this.config.entity];return t&&M(t)?O(t):void 0}willUpdate(t){super.willUpdate(t);let i=this.zone;i&&this.awaitingEcho!==void 0&&!this.dragging&&i.source==="manual"&&i.value===this.awaitingEcho&&this.clearPending()}updated(t){super.updated(t);let i=this.zone;if(!i||!this.hass)return;let o=U(i)?1e3:3e4;o!==this.tickEvery&&(window.clearInterval(this.tickTimer),this.tickEvery=o,this.tickTimer=window.setInterval(()=>this.requestUpdate(),o))}clearPending(){this.pending=void 0,this.awaitingEcho=void 0,window.clearTimeout(this.echoTimer)}shownValue(t){return this.pending??t.value}step(t){let i=this.zone;if(!i)return;let o=this.shownValue(i),n=o==="off"?v.T0:o==="max"?Xt+.5:o;n+=t*.5,o==="max"&&t<0&&(n=Xt),o==="off"&&t>0&&(n=ke),this.pending=ni(n),N("light"),window.clearTimeout(this.commitTimer),this.commitTimer=window.setTimeout(()=>this.commit(),900)}async commit(){let t=this.zone,i=this.pending;if(!(!t||i===void 0||!this.hass)){this.awaitingEcho=i,window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>this.clearPending(),4e3);try{await this.hass.callService("luna_climate","set_target",{entity_id:t.entityId,value:i})}catch(o){throw this.clearPending(),o}}}pointerToTarget(t){let o=t.currentTarget.getBoundingClientRect(),n=o.width/v.W,r=(t.clientX-o.left)/n,l=(t.clientY-o.top)/n,a=Math.hypot(r-v.cx,l-v.cy),c=Math.atan2(v.cy-l,r-v.cx)*180/Math.PI;c<-90&&(c+=360),c=Math.max(v.A1,Math.min(v.A0,c));let p=v.T0+(v.A0-c)/(v.A0-v.A1)*(v.T1-v.T0);return{value:ni(p),onArc:Math.abs(a-v.r)<=30}}async call(t,i={}){let o=this.zone;!o||!this.hass||(this.clearPending(),await this.hass.callService("luna_climate",t,{entity_id:o.entityId,...i}))}moreInfo(){this.config&&K(this.config.entity,"overview",this.hass)}openSchedule(){this.config&&K(this.config.entity,"schedule",this.hass)}render(){if(!this.config||!this.hass)return h;let t=this.hass,i=t.states[this.config.entity];if(!i||!M(i))return d`<ha-card class="message">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${k(t,"not_luna",{entity:this.config.entity})}</span>
      </ha-card>`;let o=O(i),n=(B,ie)=>k(t,B,ie),r=B=>S(B,t),l=this.shownValue(o),a=this.pending!==void 0?"manual":o.source,c=a==="boost"&&U(o),p=l==="off",f=l==="max",u=this.pending===void 0?o.heating:!p&&o.current!==void 0&&$e(l)>o.current,b=it(o,l,a),$=$e(l),x=o.current!==void 0?$e(o.current):void 0,j=p||x===void 0?"":si(Math.min($,x),Math.max($,x)),R=vt(Dt($),v.r),L=x!==void 0?vt(Dt(x),v.r):void 0,xt=o.precomfort&&a==="schedule"?{icon:"mdi:map-marker-radius-outline",label:"precomfort"}:_e[a]??_e.none,wt=ft(t,o.entityId),pt=[];o.thermostats.length&&pt.push(o.thermostats.length===1?n("thermostat"):n("thermostats",{n:o.thermostats.length}));for(let B of o.linkedDevices){let ie=t.states[B];pt.push(String(ie?.attributes.friendly_name??B))}let te=[n(u?"heating":p?"off":"idle"),pt.join(" + ")].filter(Boolean).join(" \xB7 "),Rt=n(a==="schedule"?"target":_e[a].label),ee=p?n("off"):f?n("max"):l.toLocaleString(t.locale?.language??"en",{minimumFractionDigits:1,maximumFractionDigits:1}),ht=o.current!==void 0?r(o.current):"\u2013",Bt=p?`${ht}`:`${n(u?"heating":"idle")} \xB7 ${n("now")} ${ht}`,$t=this.config.show_humidity!==!1&&o.humidity!==void 0?X(o.humidity,t):void 0,Ot=Date.now(),m=c?Math.max(0,o.boostEndsAt-Ot):0,z=c&&o.boostStartedAt!==void 0?o.boostEndsAt-o.boostStartedAt:0,C=Math.floor(m/1e3),W=`${Math.floor(C/60)}:${String(C%60).padStart(2,"0")}`,P=(this.config.boost_durations??[30,60]).map(B=>Number(B)).filter(B=>Number.isFinite(B)&&B>0).slice(0,4),_t=`--zone-color: ${b}; --zone-shape: ${Z(b,16)};`;return d`
      <ha-card style=${_t} class=${o.available?"":"unavailable"}>
        <div class="header">
          <button class="info" type="button" @click=${this.moreInfo} aria-label=${o.name}>
            <span class="shape"><ha-icon .icon=${J(o,this.config.icon)}></ha-icon></span>
            <span class="titles">
              <span class="name">${this.config.name??o.name}</span>
              <span class="sub">${o.available?te:n("unavailable")}</span>
            </span>
          </button>
          ${wt?wt.low?d`<span class="chip battery-low" title=${`${n("battery")}: ${n("battery_low")}`}>
                  <ha-icon icon="mdi:battery-alert-variant-outline"></ha-icon>
                  <span>${n("battery_low")}</span>
                </span>`:d`<span class="chip battery-ok icon-only" title=${`${n("battery")}: ${n("battery_ok")}`}>
                  <ha-icon icon="mdi:battery-check"></ha-icon>
                </span>`:h}
          <span class="chip" title=${n(xt.label)}>
            <ha-icon .icon=${xt.icon}></ha-icon>
            <span>${n(xt.label)}</span>
          </span>
        </div>

        <div class="dial">
          <svg
            viewBox="0 0 ${v.W} ${v.H}"
            role="img"
            aria-label=${`${Rt} ${r(l)}, ${n("now")} ${ht}`}
            @pointerdown=${this.onPointerDown}
            @pointermove=${this.onPointerMove}
            @pointerup=${this.onPointerUp}
            @pointercancel=${this.onPointerUp}
          >
            <path class="track" d=${Vi}></path>
            <path class="ticks" d=${Ni}></path>
            ${H`<path class="seg ${u?"active":""}" d=${j}></path>`}
            ${L?H`<circle class="current" cx=${L.x} cy=${L.y} r="6"></circle>`:h}
            <circle class="handle" cx=${R.x} cy=${R.y} r="12"></circle>
          </svg>
          <span class="end off">${n("off")}</span>
          <span class="end max">${n("max")}</span>
          <div class="center">
            <span class="label">${Rt}</span>
            <span class="big">${ee}${p||f?h:d`<span class="deg">°</span>`}</span>
            <span class="now">
              ${u?d`<ha-icon icon="mdi:fire"></ha-icon>`:h}
              <span>${Bt}</span>
              ${$t?d`<span class="hum" title=${n("humidity")}>
                    <ha-icon icon="mdi:water-percent"></ha-icon>${$t}
                  </span>`:h}
            </span>
          </div>
          ${this.config.show_stepper===!1?h:d`<div class="stepper">
                <button type="button" aria-label=${n("lower")} @click=${()=>this.step(-1)}>
                  <ha-icon icon="mdi:minus"></ha-icon>
                </button>
                <span class="divider"></span>
                <button type="button" aria-label=${n("raise")} @click=${()=>this.step(1)}>
                  <ha-icon icon="mdi:plus"></ha-icon>
                </button>
              </div>`}
        </div>

        ${this.config.show_schedule===!1?h:yt({hass:t,schedule:this.scheduleCtl.schedule,source:a,onOpen:()=>this.openSchedule(),onResume:()=>void this.call("resume_schedule")})}

        <div class="actions">
          ${c?d`<button type="button" class="boosting" @click=${()=>this.call("cancel_boost")} aria-label=${n("cancel_boost_aria",{zone:o.name})}>
                <span class="fill" style=${`width: ${z>0?(m/z*100).toFixed(2):0}%`}></span>
                <ha-icon icon="mdi:fire"></ha-icon>
                <span class="label">${n("boost_to",{value:r(o.value),left:W})}</span>
                <span class="cancel">${n("cancel")}</span>
              </button>`:P.map(B=>d`<button type="button" class="boost" @click=${()=>this.call("boost",{duration:B})}>
                  <ha-icon icon="mdi:fire"></ha-icon>
                  <span>${n("boost_for",{min:B})}</span>
                </button>`)}
        </div>
      </ha-card>
    `}};nt.styles=[bt,I`
    :host {
      display: block;
      --luna-track: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      --luna-soft: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      box-sizing: border-box;
      height: 100%;
      font-variant-numeric: tabular-nums;
      container-type: inline-size;
    }
    /* Narrow cards: chips drop their label and keep the icon, so the
       zone name gets the room. The label stays available as a title. */
    @container (max-width: 360px) {
      .chip {
        padding: 0 7px;
      }
      .chip span {
        display: none;
      }
    }
    ha-card.unavailable .dial,
    ha-card.unavailable .actions,
    ha-card.unavailable .schedule {
      opacity: 0.5;
      pointer-events: none;
    }
    ha-card.message {
      flex-direction: row;
      align-items: center;
      gap: 12px;
      color: var(--error-color);
    }
    button {
      font: inherit;
      color: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    /* header */
    .header {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
    }
    .info {
      all: unset;
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      border-radius: 20px;
    }
    .info:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    .shape {
      flex: none;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--zone-shape);
      color: var(--zone-color);
      --mdc-icon-size: 22px;
      transition: background-color 200ms ease, color 200ms ease;
    }
    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
      gap: 2px;
    }
    .name {
      font-size: var(--ha-font-size-m, 15px);
      font-weight: var(--ha-font-weight-bold, 600);
      line-height: 20px;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .sub {
      font-size: var(--ha-font-size-s, 12.5px);
      line-height: 16px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .chip {
      flex: none;
      height: 28px;
      box-sizing: border-box;
      padding: 0 10px 0 8px;
      border-radius: 14px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: var(--luna-soft);
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-xs, 12px);
      font-weight: var(--ha-font-weight-bold, 600);
      --mdc-icon-size: 16px;
    }
    .chip ha-icon {
      color: var(--zone-color);
    }
    .chip.battery-low {
      background: color-mix(in srgb, ${oi} 16%, transparent);
      color: ${oi};
    }
    .chip.battery-ok {
      color: ${ji};
    }
    .chip.icon-only {
      padding: 0;
      width: 28px;
      justify-content: center;
    }
    .chip.battery-low ha-icon,
    .chip.battery-ok ha-icon {
      color: inherit;
    }

    /* dial */
    .dial {
      position: relative;
      container-type: inline-size;
      aspect-ratio: 366 / 232;
      width: 100%;
      /* Past this the dial only adds height; the card stays compact in a
         wide column and the arc stays a comfortable drag target. */
      max-width: 380px;
      margin: 4px auto 0;
    }
    .dial svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      touch-action: none;
      cursor: grab;
    }
    .track {
      fill: none;
      stroke: var(--luna-track);
      stroke-width: 6;
      stroke-linecap: round;
    }
    .ticks {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-text-color) 22%, transparent);
      stroke-width: 1.5;
      stroke-linecap: round;
    }
    .seg {
      fill: none;
      stroke: color-mix(in srgb, var(--primary-text-color) 30%, transparent);
      stroke-width: 6;
      stroke-linecap: round;
    }
    .seg.active {
      stroke: var(--zone-color);
    }
    .current {
      fill: var(--ha-card-background, var(--card-background-color));
      stroke: var(--primary-text-color);
      stroke-width: 2.5;
    }
    .handle {
      fill: var(--zone-color);
      stroke: var(--ha-card-background, var(--card-background-color));
      stroke-width: 4;
      transition: fill 200ms ease;
    }
    .end {
      position: absolute;
      top: 87%;
      font-size: clamp(10px, 3cqw, 11px);
      color: var(--secondary-text-color);
      pointer-events: none;
    }
    .end.off {
      left: 12.6%;
    }
    .end.max {
      right: 12%;
    }
    .center {
      position: absolute;
      left: 0;
      right: 0;
      top: 26.5%;
      display: flex;
      flex-direction: column;
      align-items: center;
      pointer-events: none;
    }
    .center .label {
      font-size: clamp(10px, 3.1cqw, 11.5px);
      line-height: 1.4;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-weight: var(--ha-font-weight-bold, 600);
      color: var(--secondary-text-color);
    }
    .center .big {
      display: flex;
      align-items: flex-start;
      font-size: clamp(34px, 16.4cqw, 60px);
      line-height: 1.07;
      font-weight: 300;
      letter-spacing: -0.02em;
      color: var(--primary-text-color);
      margin-top: 2px;
    }
    .center .deg {
      font-size: 0.43em;
      line-height: 1.5;
      color: var(--secondary-text-color);
      margin-left: 2px;
    }
    .center .now {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: clamp(11px, 3.55cqw, 13px);
      line-height: 1.4;
      color: var(--secondary-text-color);
      --mdc-icon-size: clamp(12px, 3.8cqw, 14px);
    }
    .center .now ha-icon {
      color: var(--zone-color);
    }
    .center .hum {
      display: inline-flex;
      align-items: center;
      gap: 1px;
      margin-left: 4px;
    }
    .center .hum ha-icon {
      color: var(--secondary-text-color);
    }
    .stepper {
      position: absolute;
      left: 50%;
      top: 76.7%;
      transform: translateX(-50%);
      width: clamp(88px, 28.4cqw, 104px);
      height: clamp(36px, 12cqw, 44px);
      border-radius: 999px;
      background: var(--luna-soft);
      display: flex;
      align-items: stretch;
    }
    .stepper button {
      all: unset;
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--primary-text-color);
      --mdc-icon-size: 18px;
    }
    .stepper button:first-child {
      border-radius: 999px 0 0 999px;
    }
    .stepper button:last-child {
      border-radius: 0 999px 999px 0;
    }
    .stepper button:active {
      background: var(--luna-soft);
    }
    .stepper button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .stepper .divider {
      width: 1px;
      margin: 12px 0;
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }

    .schedule {
      margin-top: 4px;
    }

    /* actions */
    .actions {
      display: flex;
      gap: 8px;
      margin-top: 10px;
    }
    .actions button {
      all: unset;
      box-sizing: border-box;
      flex: 1 1 0;
      min-width: 0;
      height: 44px;
      border-radius: 12px;
      background: var(--luna-soft);
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-s, 13.5px);
      font-weight: var(--ha-font-weight-bold, 600);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      cursor: pointer;
      --mdc-icon-size: 17px;
      transition: background-color 150ms ease;
    }
    .actions button ha-icon {
      color: ${we};
    }
    .actions button:active {
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    }
    .actions button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .actions .boosting {
      position: relative;
      overflow: hidden;
      justify-content: flex-start;
      padding: 0 14px;
      background: color-mix(in srgb, ${we} 10%, transparent);
    }
    .actions .boosting .fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: color-mix(in srgb, ${we} 22%, transparent);
      transition: width 1s linear;
    }
    .actions .boosting ha-icon,
    .actions .boosting .label,
    .actions .boosting .cancel {
      position: relative;
    }
    .actions .boosting .label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .actions .boosting .cancel {
      margin-left: auto;
      padding-left: 8px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
  `],g([D({attribute:!1})],nt.prototype,"hass",2),g([w()],nt.prototype,"config",2),g([w()],nt.prototype,"pending",2);var ri={schedule:{icon:"mdi:calendar-clock",label:"schedule"},manual:{icon:"mdi:hand-back-right-outline",label:"manual"},away:{icon:"mdi:home-export-outline",label:"away"},boost:{icon:"mdi:fire",label:"boost"},none:{icon:"mdi:calendar-remove-outline",label:"no_schedule"}},ct=class extends E{constructor(){super(...arguments);this.tickEvery=0;this.scheduleCtl=new gt(this,()=>({hass:this.hass,zone:this.zone,enabled:!0}))}setConfig(t){if(!t?.entity)throw new Error("Set the entity of a Luna Climate zone");this.config={show_humidity:!0,...t}}static getStubConfig(t){return{type:"custom:luna-zone-compact-card",entity:Object.keys(t.states).find(o=>M(t.states[o]))??"climate.luna_zone"}}static getConfigForm(){return{schema:[{name:"entity",required:!0,selector:{entity:{filter:{integration:"luna_climate",domain:"climate"}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"show_humidity",selector:{boolean:{}}}],computeLabel:t=>({entity:"Luna zone",name:"Name",icon:"Icon",show_humidity:"Show humidity"})[t.name]??t.name}}getCardSize(){return 3}getGridOptions(){return{columns:12,min_columns:6}}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.tickTimer),this.tickTimer=void 0,this.tickEvery=0}get zone(){let t=this.config&&this.hass?.states[this.config.entity];return t&&M(t)?O(t):void 0}updated(t){super.updated(t);let i=this.zone;if(!i)return;let o=U(i)?1e4:3e4;o!==this.tickEvery&&(window.clearInterval(this.tickTimer),this.tickEvery=o,this.tickTimer=window.setInterval(()=>this.requestUpdate(),o))}moreInfo(){this.config&&K(this.config.entity,"overview",this.hass)}openSchedule(){this.config&&K(this.config.entity,"schedule",this.hass)}render(){if(!this.config||!this.hass)return h;let t=this.hass,i=t.states[this.config.entity];if(!i||!M(i))return d`<ha-card class="message">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${k(t,"not_luna",{entity:this.config.entity})}</span>
      </ha-card>`;let o=O(i),n=(x,j)=>k(t,x,j),r=it(o),l=U(o),a=o.precomfort&&o.source==="schedule"?{icon:"mdi:map-marker-radius-outline",label:"precomfort"}:ri[o.source]??ri.none,c=n(a.label);if(l){let x=Math.max(0,o.boostEndsAt-Date.now());c=`${n("boost")} \xB7 ${Math.ceil(x/6e4)} ${n("min")}`}else o.value==="off"&&o.source!=="manual"&&(c=`${n(a.label)} \xB7 ${n("off")}`);let p=o.value==="off"?n("off"):S(o.value,t),f=o.current!==void 0?S(o.current,t):"\u2013",u=this.config.show_humidity!==!1&&o.humidity!==void 0,b=ft(t,o.entityId),$=`--zone-color: ${r}; --zone-shape: ${Z(r,16)};`;return d`
      <ha-card style=${$} class=${o.available?"":"unavailable"}>
        <button class="header" type="button" @click=${this.moreInfo} aria-label=${o.name}>
          <span class="shape"><ha-icon .icon=${J(o,this.config.icon)}></ha-icon></span>
          <span class="name">${this.config.name??o.name}</span>
          ${b?b.low?d`<span class="battery low" title=${`${n("battery")}: ${n("battery_low")}`}>
                  <ha-icon icon="mdi:battery-alert-variant-outline"></ha-icon>
                  ${n("battery_low")}
                </span>`:d`<span class="battery ok" title=${`${n("battery")}: ${n("battery_ok")}`}>
                  <ha-icon icon="mdi:battery-check"></ha-icon>
                </span>`:h}
        </button>

        <div class="stats ${u?"three":"two"}">
          <div class="stat mode">
            <span class="label">${n("mode")}</span>
            <span class="value">
              <ha-icon .icon=${a.icon}></ha-icon>
              <span class="text">${o.available?c:n("unavailable")}</span>
            </span>
          </div>
          <div class="stat">
            <span class="label">${n("temperature")}</span>
            <span class="value">
              ${o.heating?d`<ha-icon class="flame" icon="mdi:fire"></ha-icon>`:h}
              <span class="text">${f}</span>
              <span class="target" title=${n("target")}>→ ${p}</span>
            </span>
          </div>
          ${u?d`<div class="stat">
                <span class="label">${n("humidity")}</span>
                <span class="value">
                  <ha-icon class="water" icon="mdi:water-percent"></ha-icon>
                  <span class="text">${X(o.humidity,t)}</span>
                </span>
              </div>`:h}
        </div>

        ${yt({hass:t,schedule:this.scheduleCtl.schedule,source:o.source,onOpen:()=>this.openSchedule(),onResume:()=>void t.callService("luna_climate","resume_schedule",{entity_id:o.entityId})})}
      </ha-card>
    `}};ct.styles=[bt,I`
      :host {
        display: block;
      }
      ha-card {
        padding: 12px 16px 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        box-sizing: border-box;
        height: 100%;
        font-variant-numeric: tabular-nums;
        container-type: inline-size;
      }
      ha-card.message {
        flex-direction: row;
        align-items: center;
        gap: 12px;
        color: var(--error-color);
      }
      ha-card.unavailable .stats,
      ha-card.unavailable .schedule {
        opacity: 0.5;
      }
      .header {
        all: unset;
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        cursor: pointer;
        border-radius: 18px;
      }
      .header:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .shape {
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--zone-shape);
        color: var(--zone-color);
        --mdc-icon-size: 20px;
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: var(--ha-font-size-m, 15px);
        font-weight: var(--ha-font-weight-bold, 600);
        color: var(--primary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .battery {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        height: 26px;
        padding: 0 9px 0 7px;
        border-radius: 13px;
        font-size: 12px;
        font-weight: 600;
        --mdc-icon-size: 15px;
      }
      .battery.low {
        color: ${_(y.batteryLow)};
        background: color-mix(in srgb, ${_(y.batteryLow)} 16%, transparent);
      }
      .battery.ok {
        padding: 0;
        width: 26px;
        justify-content: center;
        color: ${_(y.batteryOk)};
        --mdc-icon-size: 17px;
      }

      .stats {
        display: grid;
        gap: 8px;
      }
      .stats.three {
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 1.2fr) minmax(0, 1fr);
      }
      .stats.two {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      }
      .stat {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        padding: 8px 10px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      }
      .label {
        font-size: var(--ha-font-size-xs, 11px);
        line-height: 14px;
        color: var(--secondary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .value {
        display: flex;
        align-items: center;
        gap: 4px;
        min-width: 0;
        font-size: var(--ha-font-size-m, 15px);
        line-height: 20px;
        font-weight: var(--ha-font-weight-bold, 600);
        color: var(--primary-text-color);
        --mdc-icon-size: 16px;
      }
      .value .text {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }
      .mode ha-icon,
      .value .flame {
        flex: none;
        color: var(--zone-color);
      }
      .value .water {
        flex: none;
        color: var(--luna-humidity-color, var(--blue-color, #2196f3));
      }
      .value .target {
        flex: none;
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      /* Narrow: tighter tiles, and the target moves out of the way. */
      @container (max-width: 380px) {
        .stat {
          padding: 7px 8px;
        }
        .value {
          font-size: 14px;
        }
        .value .target {
          display: none;
        }
        .mode ha-icon {
          display: none;
        }
      }
    `],g([D({attribute:!1})],ct.prototype,"hass",2),g([w()],ct.prototype,"config",2);var Zi=["#2a78d6","#eb6834","#1baf7a","#eda100","#e87ba4","#008300","#4a3aa7","#e34948"],Ui=["#3987e5","#d95926","#199e70","#c98500","#d55181","#008300","#9085e9","#e66767"],Fi="var(--secondary-text-color)",ze=[12,24,48],Ki=208,A={top:12,right:14,bottom:26,left:36},qi=5*60*1e3,V=class extends E{constructor(){super(...arguments);this.hours=24;this.width=640;this.schedules={};this.scheduleKeys={};this.loading=!1}setConfig(t){this.config={...t},this.hours=ze.includes(Number(t.hours))?Number(t.hours):24}static getStubConfig(){return{type:"custom:luna-overview-card"}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"hours",selector:{select:{mode:"dropdown",options:ze.map(t=>({value:String(t),label:`${t} h`}))}}},{name:"entities",selector:{entity:{multiple:!0,filter:{integration:"luna_climate",domain:"climate"}}}}],computeLabel:t=>({title:"Title",hours:"Time range",entities:"Zones (empty: all)"})[t.name]??t.name}}getGridOptions(){return{columns:"full",min_columns:12}}getCardSize(){return 5+this.rows().length*2}connectedCallback(){super.connectedCallback(),this.refreshTimer=window.setInterval(()=>void this.load(),qi),this.hasUpdated&&this.observe()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.refreshTimer),this.resize?.disconnect(),this.resize=void 0}firstUpdated(){this.observe()}observe(){let t=this.renderRoot.querySelector(".chart");!t||typeof ResizeObserver>"u"||(this.resize?.disconnect(),this.resize=new ResizeObserver(([i])=>{let o=Math.round(i.contentRect.width);o>0&&o!==this.width&&(this.width=o)}),this.resize.observe(t))}updated(t){super.updated(t),this.hass&&(!this.data&&!this.loading&&this.load(),this.refreshSchedules(),this.resize||this.observe())}L(t,i){return k(this.hass,t,i)}async load(){if(!(!this.hass||this.loading)){this.loading=!0;try{this.data=await this.hass.callWS({type:"luna_climate/history",hours:this.hours}),this.error=void 0}catch(t){this.error=String(t?.message??t)}finally{this.loading=!1}}}refreshSchedules(){let t=this.hass;for(let i of this.rows()){let o=t.states[i.zone.entityId]?.attributes??{},n=`${o.luna_block_start??""}|${o.luna_day_type??""}|${Math.floor(Date.now()/6e5)}`;this.scheduleKeys[i.zone.zoneId]!==n&&(this.scheduleKeys[i.zone.zoneId]=n,t.callWS({type:"luna_climate/schedule/get",zone_id:i.zone.zoneId}).then(r=>this.schedules={...this.schedules,[i.zone.zoneId]:r}).catch(()=>{}))}}setRange(t){t!==this.hours&&(this.hours=t,this.hover=void 0,this.load())}get dark(){return!!this.hass?.themes?.darkMode}rows(){let t=this.hass;if(!t)return[];let i=this.dark?Ui:Zi,o=Object.values(t.states).filter(l=>M(l)).map(l=>O(l)),n=this.data?.zones.map(l=>l.zone_id)??[];o.sort((l,a)=>{let c=n.indexOf(l.zoneId),p=n.indexOf(a.zoneId);return(c<0?999:c)-(p<0?999:p)||l.name.localeCompare(a.name)});let r=this.config?.entities?.length?new Set(this.config.entities):void 0;return o.map((l,a)=>({zone:l,history:this.data?.zones.find(c=>c.zone_id===l.zoneId),color:a<i.length?i[a]:Fi})).filter(l=>!r||r.has(l.zone.entityId))}render(){if(!this.hass||!this.config)return h;let t=this.rows(),i=t.filter(l=>l.zone.heating).length,o=Object.values(this.hass.states).find(l=>l.entity_id.startsWith("sensor.")&&l.attributes.luna_tomorrow!==void 0),n=Object.values(this.hass.states).find(l=>l.entity_id.startsWith("binary_sensor.")&&l.attributes.luna_presence_entities!==void 0),r=[this.L("heating_of",{n:i,total:t.length})];return o&&r.push(this.L(o.state==="free"?"free_day":"workday")),n&&r.push(n.state==="on"?this.L("home"):this.L("everyone_away")),d`
      <ha-card>
        <div class="head">
          <div class="titles">
            <h2>${this.config.title??this.L("overview_title")}</h2>
            <span class="summary">
              ${i?d`<ha-icon class="flame" icon="mdi:fire"></ha-icon>`:h}${r.join(" \xB7 ")}
            </span>
          </div>
          <div class="range" role="group" aria-label=${this.L("time_range")}>
            ${ze.map(l=>d`<button
                type="button"
                class=${l===this.hours?"active":""}
                aria-pressed=${l===this.hours?"true":"false"}
                @click=${()=>this.setRange(l)}
              >
                ${l} h
              </button>`)}
          </div>
        </div>

        <div class="chart">${this.renderChart(t)}</div>

        <div class="zones" role="list">${t.map(l=>this.renderRow(l))}</div>
      </ha-card>
    `}renderChart(t){let i=this.hass,o=Math.max(280,this.width),n=Ki,r=o-A.left-A.right,l=n-A.top-A.bottom,a=Date.now()/1e3,c=a-this.hours*3600,p=this.data?.step??300,f=m=>A.left+(m-c)/(a-c)*r,u=t.map(m=>{let z=(m.history?.samples??[]).filter(C=>C[0]>=c-p).map(C=>[C[0],C[1]]);return m.zone.current!==void 0&&z.push([a,m.zone.current]),{row:m,points:z}}),b=u.flatMap(m=>m.points.map(z=>z[1]).filter(z=>z!==null));if(this.error)return d`<div class="empty">${this.error}</div>`;if(b.length<2)return d`<div class="empty" style=${`height:${n}px`}>${this.L("no_history")}</div>`;let $=Math.floor(Math.min(...b)-.5),x=Math.ceil(Math.max(...b)+.5);if(x-$<4){let m=(x+$)/2;$=Math.floor(m-2),x=Math.ceil(m+2)}let j=x-$,R=j<=6?1:j<=12?2:5,L=m=>A.top+(1-(m-$)/j)*l,xt=m=>{let z="",C;for(let[W,P]of m){if(P===null){C=void 0;continue}let _t=C===void 0||W-C>p*2.5;z+=`${_t?"M":"L"}${f(W).toFixed(1)},${L(P).toFixed(1)}`,C=W}return z},wt=i.config.time_zone,pt=i.locale?.language??"en",Qt=new Intl.DateTimeFormat(pt,{timeZone:wt,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),te=new Intl.DateTimeFormat(pt,{timeZone:wt,weekday:"short"}),Rt=this.hours*52/r,ee=[1,2,3,4,6,12,24].find(m=>m>=Rt)??24,ht=[];for(let m=Math.ceil(c/3600)*3600;m<=a;m+=3600){let z=Qt.format(new Date(m*1e3)),C=Number(z.slice(0,2));if(C%ee!==0)continue;let W=C===0;ht.push({t:m,label:W?te.format(new Date(m*1e3)):z,midnight:W})}let Bt=u.find(m=>m.row.zone.zoneId===this.focused),$t=[];for(let m=Math.ceil($/R)*R;m<=x;m+=R)$t.push(m);let Ot=h;if(this.hover!==void 0){let m=this.hover,z=f(m),C=u.map(P=>({s:P,v:ai(P.points,m,p)})).filter(P=>P.v!==null).sort((P,_t)=>_t.v-P.v),W=z>A.left+r/2;Ot=d`
        <div
          class="tooltip ${W?"left":""}"
          style=${`left:${z}px`}
          role="status"
        >
          <div class="tt-time">${Qt.format(new Date(m*1e3))}</div>
          ${C.map(P=>d`<div class="tt-row">
              <svg class="tt-key" viewBox="0 0 14 4" aria-hidden="true"><line x1="1" y1="2" x2="13" y2="2" stroke=${P.s.row.color} stroke-width="2.5" stroke-linecap="round"></line></svg>
              <strong>${S(P.v,i)}</strong>
              <span>${P.s.row.zone.name}</span>
            </div>`)}
        </div>
      `}return d`
      <svg
        class="plot"
        width=${o}
        height=${n}
        viewBox=${`0 0 ${o} ${n}`}
        tabindex="0"
        role="img"
        aria-label=${this.L("chart_aria",{hours:this.hours})}
        @pointermove=${m=>this.onPointer(m,c,a,r,p)}
        @pointerleave=${()=>this.hover=void 0}
        @keydown=${m=>this.onKey(m,c,a,p)}
        @blur=${()=>this.hover=void 0}
      >
        <defs>
          <clipPath id="plot-clip">
            <rect x=${A.left} y=${A.top-6} width=${r+8} height=${l+12}></rect>
          </clipPath>
        </defs>

        ${$t.map(m=>H`
            <line class="grid" x1=${A.left} x2=${A.left+r} y1=${L(m)} y2=${L(m)}></line>
            <text class="ylabel" x=${A.left-8} y=${L(m)+4}>${m}°</text>`)}
        ${ht.map(m=>H`
            ${m.midnight?H`<line class="midnight" x1=${f(m.t)} x2=${f(m.t)} y1=${A.top} y2=${A.top+l}></line>`:h}
            <text class="xlabel ${m.midnight?"day":""}" x=${f(m.t)} y=${n-8}>${m.label}</text>`)}

        <g clip-path="url(#plot-clip)">
          ${Bt?this.renderFocus(Bt.row,c,p,f,L,l):h}
          ${u.map(m=>H`<path
              class="line ${this.focused&&this.focused!==m.row.zone.zoneId?"dim":""} ${this.focused===m.row.zone.zoneId?"focus":""}"
              d=${xt(m.points)}
              stroke=${m.row.color}
            ></path>`)}
          ${u.map(m=>{let z=[...m.points].reverse().find(C=>C[1]!==null);return!z||this.focused&&this.focused!==m.row.zone.zoneId?h:H`<circle class="end" cx=${f(z[0])} cy=${L(z[1])} r="4" fill=${m.row.color}></circle>`})}
        </g>

        ${this.hover!==void 0?H`
            <line class="crosshair" x1=${f(this.hover)} x2=${f(this.hover)} y1=${A.top} y2=${A.top+l}></line>
            ${u.map(m=>{let z=ai(m.points,this.hover,p);return z===null||this.focused&&this.focused!==m.row.zone.zoneId?h:H`<circle class="dot" cx=${f(this.hover)} cy=${L(z)} r="4.5" fill=${m.row.color}></circle>`})}`:h}
      </svg>
      ${Ot}
    `}renderFocus(t,i,o,n,r,l){let a=(t.history?.samples??[]).filter(u=>u[0]>=i-o),c="",p=null;for(let[u,,b]of a){if(b===null){p=null;continue}let $=Math.min(b,26);c+=p===null?`M${n(u)},${r($)}`:`H${n(u)}V${r($)}`,p=b}a.length&&p!==null&&(c+=`H${n(Date.now()/1e3)}`);let f=a.filter(u=>u[3]).map(u=>H`<rect class="heat" x=${n(u[0])} width=${Math.max(1,n(u[0]+o)-n(u[0]))} y=${A.top} height=${l} fill=${t.color}></rect>`);return H`${f}<path class="target" d=${c} stroke=${t.color}></path>`}onPointer(t,i,o,n,r){let a=t.currentTarget.getBoundingClientRect(),c=t.clientX-a.left;if(c<A.left||c>A.left+n){this.hover=void 0;return}let p=i+(c-A.left)/n*(o-i);this.hover=Math.min(o,Math.round(p/r)*r)}onKey(t,i,o,n){if(t.key==="Escape"){this.hover=void 0;return}let r=t.key==="ArrowLeft"?-n:t.key==="ArrowRight"?n:0;if(!r)return;t.preventDefault();let l=this.hover??Math.floor(o/n)*n;this.hover=Math.max(Math.ceil(i/n)*n,Math.min(o,l+(this.hover===void 0?0:r)))}renderRow(t){let i=this.hass,{zone:o}=t,n=this.focused===o.zoneId,r=t.history?.heating.average,l=t.history?.heating.today,a=o.value==="off"?this.L("off"):S(o.value,i),c=o.source==="boost"?"mdi:fire":o.source==="away"?"mdi:home-export-outline":o.source==="manual"?"mdi:hand-back-right-outline":void 0;return d`
      <div
        class="zone ${n?"focused":""} ${this.focused&&!n?"muted":""}"
        role="listitem"
        style=${`--c: ${t.color}`}
      >
        <button
          type="button"
          class="zhead"
          aria-pressed=${n?"true":"false"}
          @click=${()=>this.focused=n?void 0:o.zoneId}
        >
          <svg class="key" viewBox="0 0 18 6" aria-hidden="true">
            <line x1="2" y1="3" x2="16" y2="3" stroke=${t.color} stroke-width="3" stroke-linecap="round"></line>
          </svg>
          <span class="zname">${o.name}</span>
          ${o.heating?d`<span class="heating" title=${this.L("heating")}><ha-icon icon="mdi:fire"></ha-icon>${this.L("heating")}</span>`:h}
        </button>
        <button type="button" class="details" aria-label=${`${o.name}: ${this.L("details")}`} @click=${()=>K(o.entityId,"overview",i)}>
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </button>

        <div class="stats">
          <div class="stat">
            <span class="value">${o.current!==void 0?S(o.current,i):"\u2013"}</span>
            <span class="label">${this.L("current")}</span>
          </div>
          <div class="stat">
            <span class="value">${c?d`<ha-icon .icon=${c}></ha-icon>`:h}${a}</span>
            <span class="label">${this.L("target")}</span>
          </div>
          ${o.humidity!==void 0?d`<div class="stat">
                <span class="value">${X(o.humidity,i)}</span>
                <span class="label">${this.L("humidity")}</span>
              </div>`:h}
          <div class="stat" title=${l!==void 0?this.L("today_hours",{h:Se(l,i)}):""}>
            <span class="value">${r!=null?`${Se(r,i)} h`:l!==void 0?`${Se(l,i)} h`:"\u2013"}</span>
            <span class="label">${r!=null?this.L("heating_avg"):this.L("heating_today_short")}</span>
          </div>
        </div>

        <div class="strip">
          ${yt({hass:i,schedule:this.schedules[o.zoneId],source:o.source,onOpen:()=>K(o.entityId,"schedule",i),onResume:()=>void i.callService("luna_climate","resume_schedule",{entity_id:o.entityId})})}
        </div>
      </div>
    `}};V.styles=[bt,I`
      :host {
        display: block;
        --luna-soft: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
        --hairline: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
      }
      ha-card {
        container-type: inline-size;
        padding: 16px 16px 14px;
        overflow: hidden;
      }
      button {
        font: inherit;
        color: inherit;
        -webkit-tap-highlight-color: transparent;
      }
      button:focus-visible,
      svg.plot:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
        border-radius: 6px;
      }

      /* header */
      .head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 8px;
      }
      h2 {
        margin: 0;
        font-size: 18px;
        line-height: 24px;
        font-weight: 600;
        color: var(--primary-text-color);
      }
      .summary {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .summary .flame {
        --mdc-icon-size: 15px;
        color: ${_(y.heat)};
      }
      .range {
        display: inline-flex;
        padding: 3px;
        border-radius: 10px;
        background: var(--luna-soft);
      }
      .range button {
        all: unset;
        padding: 5px 11px;
        border-radius: 7px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--secondary-text-color);
        cursor: pointer;
      }
      .range button.active {
        background: var(--ha-card-background, var(--card-background-color, #fff));
        color: var(--primary-text-color);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
      }
      .range button:focus-visible {
        outline: 2px solid var(--primary-color);
      }

      /* chart */
      .chart {
        position: relative;
        margin: 0 -4px;
      }
      svg.plot {
        display: block;
        width: 100%;
        height: auto;
        touch-action: pan-y;
        overflow: visible;
      }
      .grid {
        stroke: var(--hairline);
        stroke-width: 1;
      }
      .midnight {
        stroke: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
        stroke-width: 1;
        stroke-dasharray: 2 3;
      }
      .ylabel,
      .xlabel {
        font-size: 11px;
        fill: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }
      .ylabel {
        text-anchor: end;
      }
      .xlabel {
        text-anchor: middle;
      }
      .xlabel.day {
        font-weight: 600;
        fill: var(--primary-text-color);
      }
      .line {
        fill: none;
        stroke-width: 2;
        stroke-linejoin: round;
        stroke-linecap: round;
        transition: opacity 150ms ease;
      }
      .line.dim {
        opacity: 0.18;
      }
      .line.focus {
        stroke-width: 2.5;
      }
      .target {
        fill: none;
        stroke-width: 1.5;
        stroke-dasharray: 5 4;
        opacity: 0.8;
      }
      .heat {
        opacity: 0.1;
      }
      .end,
      .dot {
        stroke: var(--ha-card-background, var(--card-background-color, #fff));
        stroke-width: 2;
      }
      .crosshair {
        stroke: var(--secondary-text-color);
        stroke-width: 1;
        opacity: 0.6;
      }
      .empty {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: var(--secondary-text-color);
      }
      .tooltip {
        position: absolute;
        top: 6px;
        transform: translateX(12px);
        min-width: 140px;
        padding: 8px 10px;
        border-radius: 10px;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18), 0 0 0 1px var(--hairline);
        pointer-events: none;
        font-size: 12.5px;
        color: var(--primary-text-color);
        z-index: 1;
      }
      .tooltip.left {
        transform: translateX(calc(-100% - 12px));
      }
      .tt-time {
        margin-bottom: 4px;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--secondary-text-color);
      }
      .tt-row {
        display: flex;
        align-items: center;
        gap: 6px;
        line-height: 20px;
        white-space: nowrap;
      }
      .tt-row strong {
        min-width: 40px;
        font-variant-numeric: tabular-nums;
      }
      .tt-row span {
        color: var(--secondary-text-color);
      }
      .tt-key {
        width: 14px;
        height: 4px;
        flex: none;
      }

      /* zones */
      .zones {
        margin-top: 8px;
      }
      .zone {
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-areas:
          "head details"
          "stats stats"
          "strip strip";
        column-gap: 12px;
        padding: 12px 0;
        border-top: 1px solid var(--hairline);
        transition: opacity 150ms ease;
      }
      .zone.muted {
        opacity: 0.55;
      }
      @container (min-width: 720px) {
        .zone {
          grid-template-columns: minmax(260px, 5fr) 6fr auto;
          grid-template-areas:
            "head strip details"
            "stats strip details";
          align-items: center;
          row-gap: 6px;
        }
      }
      .zhead {
        all: unset;
        grid-area: head;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        cursor: pointer;
        border-radius: 6px;
      }
      .zhead:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .key {
        width: 18px;
        height: 6px;
        flex: none;
      }
      .zone.focused .key line {
        stroke-width: 4;
      }
      .zname {
        min-width: 0;
        font-size: 15px;
        font-weight: 600;
        color: var(--primary-text-color);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .heating {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        height: 22px;
        padding: 0 8px 0 5px;
        border-radius: 11px;
        font-size: 11.5px;
        font-weight: 600;
        color: ${_(y.heat)};
        background: color-mix(in srgb, ${_(y.heat)} 14%, transparent);
        --mdc-icon-size: 14px;
      }
      .heating ha-icon {
        animation: flicker 2.4s ease-in-out infinite;
      }
      @keyframes flicker {
        0%,
        100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.65;
          transform: scale(0.9);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .heating ha-icon {
          animation: none;
        }
      }
      .details {
        all: unset;
        grid-area: details;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        align-self: start;
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }
      @container (min-width: 720px) {
        .details {
          align-self: center;
        }
      }
      .details:hover {
        background: var(--luna-soft);
      }
      .details:focus-visible {
        outline: 2px solid var(--primary-color);
      }
      .stats {
        grid-area: stats;
        display: flex;
        gap: 18px;
        flex-wrap: wrap;
        padding: 6px 0 0 26px;
      }
      .stat {
        display: flex;
        flex-direction: column;
        min-width: 44px;
      }
      .stat .value {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color);
        font-variant-numeric: tabular-nums;
        --mdc-icon-size: 15px;
      }
      .stat .value ha-icon {
        color: var(--secondary-text-color);
      }
      .stat .label {
        font-size: 11.5px;
        color: var(--secondary-text-color);
      }
      .strip {
        grid-area: strip;
        min-width: 0;
        padding-top: 10px;
        --zone-color: var(--c);
      }
      @container (min-width: 720px) {
        .strip {
          padding-top: 0;
        }
      }
    `],g([D({attribute:!1})],V.prototype,"hass",2),g([w()],V.prototype,"config",2),g([w()],V.prototype,"data",2),g([w()],V.prototype,"hours",2),g([w()],V.prototype,"focused",2),g([w()],V.prototype,"hover",2),g([w()],V.prototype,"width",2),g([w()],V.prototype,"schedules",2),g([w()],V.prototype,"error",2);function ai(s,e,t){let i=null,o=1/0;for(let[n,r]of s){let l=Math.abs(n-e);l<o&&l<=t&&(i=r,o=l)}return i}function Se(s,e){let t=e.locale?.language??"en";return s.toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1})}var ci=["workday","free"];function Lt(s){return s==="workday"?"free":"workday"}var G=15,tt=1440,Ae=18,Te=25;function Yt(s){let[e,t]=s.split(":").map(Number);return(e||0)*60+(t||0)}function q(s){let e=Math.max(0,Math.min(tt,Math.round(s))),t=Math.floor(e/60),i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Ce(s,e=G){return Math.round(s/e)*e}function li(s){let e=[];for(let t of s??[]){let i=Yt(t.start);e.some(o=>o.start===i)||e.push({start:i,value:t.value})}return e.sort((t,i)=>t.start-i.start)}function di(s){return{workday:li(s?.workday),free:li(s?.free)}}function Ee(s){let e=t=>t.map(i=>({start:q(i.start),value:i.value}));return{workday:e(s.workday),free:e(s.free)}}function Pt(s){return{workday:s.workday.map(e=>({...e})),free:s.free.map(e=>({...e}))}}function Me(s,e){return JSON.stringify(s)===JSON.stringify(e)}function De(s,e){for(let t of[e,Lt(e)]){let i=s[t];if(i.length)return i[i.length-1].value}}function It(s,e){return e+1<s.length?s[e+1].start:tt}function Le(s,e){let t=e>0?s[e-1].start+G:0,i=e+1<s.length?s[e+1].start-G:tt-G;return[t,i]}function Ht(s,e,t){let[i,o]=Le(s,e),n=s.map(r=>({...r}));return n[e].start=Math.max(i,Math.min(o,Ce(t))),n}function pi(s,e){let t=s[e].start,i=It(s,e),o=Ce((t+i)/2);if(o-t<G||i-o<G)return;let n=s.map(r=>({...r}));return n.splice(e+1,0,{start:o,value:s[e].value}),{blocks:n,index:e+1}}function hi(s,e,t){let i=Math.max(0,Math.min(tt-G,Ce(e)));if(s.some(n=>Math.abs(n.start-i)<G))return;let o=[...s.map(n=>({...n})),{start:i,value:t}].sort((n,r)=>n.start-r.start);return{blocks:o,index:o.findIndex(n=>n.start===i)}}function ui(s,e){return s.filter((t,i)=>i!==e)}function mi(s){return Math.min(Te,Math.max(Ae,Math.round(s*2)/2))}var Gi=_(y.max),Wi=_(y.heat);function fi(s){return s==="off"?"color-mix(in srgb, var(--primary-text-color) 14%, transparent)":s==="max"?y.max:Z(y.heat,Math.round(Math.min(100,35+(s-17)/8*65)))}function Xi(s){return s==="off"?"var(--secondary-text-color)":s==="max"||s>=22?"#fff":"var(--primary-text-color)"}var T=class extends E{constructor(){super(...arguments);this.busy=!1;this.plan={workday:[],free:[]};this.original={workday:[],free:[]};this.kind="workday";this.copying=!1;this.copyingZones=!1;this.zoneTargets=new Set;this.copyScope="both";this.kindChosen=!1;this.barWidth=600;this.lastTemp=21}firstUpdated(){let t=this.renderRoot.querySelector(".bar");!t||typeof ResizeObserver>"u"||(this.resize=new ResizeObserver(([i])=>this.barWidth=i.contentRect.width),this.resize.observe(t))}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.resize=void 0}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.resize&&this.firstUpdated()}get dirty(){return!Me(this.plan,this.original)}reset(){this.plan=Pt(this.original),this.selected=void 0,this.copying=!1}willUpdate(t){if(super.willUpdate(t),t.has("data")&&this.data){let i=di(this.data.schedules);(!this.dirty||Me(i,this.plan))&&(this.original=i,this.plan=Pt(i),typeof this.selected=="number"&&this.selected>=this.blocks.length&&(this.selected=void 0)),this.kindChosen||(this.kind=this.data.day_types.today,this.kindChosen=!0)}}get blocks(){return this.plan[this.kind]}L(t,i){return k(this.hass,t,i)}fmt(t){return S(t,this.hass)}typeName(t){return this.L(t==="workday"?"workday":"free_day")}setDay(t){this.plan={...Pt(this.plan),[this.kind]:t}}select(t){this.selected=this.selected===t?void 0:t,this.copying=!1}setValue(t){if(typeof this.selected!="number")return;typeof t=="number"&&(this.lastTemp=t);let i=this.blocks.map(o=>({...o}));i[this.selected].value=t,this.setDay(i),N("light")}stepTemp(t){if(typeof this.selected!="number")return;let i=this.blocks[this.selected].value,o=typeof i=="number"?i:this.lastTemp;this.setValue(mi(o+t*.5))}addBlock(){let t=this.blocks;if(!t.length){this.setDay([{start:6*60,value:this.lastTemp}]),this.selected=0;return}if(this.selected==="carry"){this.addAtMidnight();return}let i=typeof this.selected=="number"?this.selected:this.longestBlock(),o=pi(t,i);o&&(this.setDay(o.blocks),this.selected=o.index)}addAtMidnight(){let t=De(this.plan,this.kind)??this.lastTemp,i=hi(this.blocks,0,t);i&&(this.setDay(i.blocks),this.selected=i.index)}longestBlock(){let t=0,i=-1;return this.blocks.forEach((o,n)=>{let r=It(this.blocks,n)-o.start;r>i&&(t=n,i=r)}),t}removeSelected(){if(typeof this.selected!="number")return;let t=this.selected;this.setDay(ui(this.blocks,t)),this.selected=this.blocks.length?Math.max(0,t-1):void 0}setStartFromInput(t,i){i&&this.setDay(Ht(this.blocks,t,Yt(i)))}setEndFromInput(t,i){!i||t+1>=this.blocks.length||this.setDay(Ht(this.blocks,t+1,Yt(i)))}minutesAt(t){let o=this.renderRoot.querySelector(".bar").getBoundingClientRect();return(t.clientX-o.left)/o.width*tt}onHandleDown(t,i){t.preventDefault(),t.stopPropagation(),t.currentTarget.setPointerCapture?.(t.pointerId),this.dragging=i,this.selected=i,this.copying=!1}onHandleMove(t,i){if(this.dragging!==i)return;let o=this.blocks[i].start,n=Ht(this.blocks,i,this.minutesAt(t));n[i].start!==o&&(this.setDay(n),N("light"))}onHandleUp(){this.dragging=void 0}onHandleKey(t,i){let o=t.key==="ArrowLeft"||t.key==="ArrowDown"?-G:t.key==="ArrowRight"||t.key==="ArrowUp"?G:0;o&&(t.preventDefault(),this.setDay(Ht(this.blocks,i,this.blocks[i].start+o)),this.selected=i)}applyCopy(){let t=Lt(this.kind);this.plan={...Pt(this.plan),[t]:this.blocks.map(i=>({...i}))},this.copying=!1,this.kind=t,this.selected=void 0,N("success")}save(){ot(this,"schedule-save",{schedules:Ee(this.plan)})}cancel(){this.reset(),ot(this,"schedule-cancel")}render(){let t=this.blocks,i=De(this.plan,this.kind),o=this.data?.day_types.today,n=t.length?t[0].start:tt,r=a=>`${a/tt*100}%`,l=a=>a/tt*this.barWidth;return d`
      <div class="kinds" role="tablist" aria-label=${this.L("schedule")}>
        ${ci.map(a=>d`<button
            type="button"
            role="tab"
            class="kind ${a===this.kind?"active":""}"
            aria-selected=${a===this.kind?"true":"false"}
            @click=${()=>{this.kind=a,this.selected=void 0,this.copying=!1}}
          >
            <ha-icon .icon=${a==="workday"?"mdi:briefcase-outline":"mdi:beach"}></ha-icon>
            <span class="kind-text">
              <span class="kind-name">${this.typeName(a)}</span>
              <span class="kind-sub">${this.L(a==="workday"?"workday_sub":"free_sub")}</span>
            </span>
            ${a===o?d`<span class="today">${this.L("today")}</span>`:h}
          </button>`)}
      </div>

      <div class="bar-wrap">
        <div class="bar">
          ${n>0?d`<button
                type="button"
                class="seg carry ${this.selected==="carry"?"selected":""}"
                style=${`left: 0; width: ${r(n)}; --seg: ${i!==void 0?fi(i):"transparent"}; --ink: var(--secondary-text-color)`}
                aria-label=${this.L("carry_over")}
                @click=${()=>this.select("carry")}
              >
                ${l(n)>=56&&i!==void 0?d`<span class="label">${this.fmt(i)}</span>`:h}
              </button>`:h}
          ${t.map((a,c)=>{let p=It(t,c),f=p-a.start;return d`<button
              type="button"
              class="seg ${this.selected===c?"selected":""} ${c===t.length-1?"last":""}"
              style=${`left: ${r(a.start)}; width: ${r(f)}; --seg: ${fi(a.value)}; --ink: ${Xi(a.value)}`}
              aria-label=${`${q(a.start)}\u2013${q(p)}, ${this.fmt(a.value)}`}
              @click=${()=>this.select(c)}
            >
              ${l(f)>=52?d`<span class="label">${this.fmt(a.value)}</span>`:h}
              ${l(f)>=104?d`<span class="time">${q(a.start)}–${q(p)}</span>`:h}
            </button>`})}
          ${t.map((a,c)=>d`<button
              type="button"
              class="handle ${this.dragging===c?"dragging":""}"
              style=${`left: ${r(a.start)}`}
              aria-label=${this.L("move_start",{time:q(a.start)})}
              @pointerdown=${p=>this.onHandleDown(p,c)}
              @pointermove=${p=>this.onHandleMove(p,c)}
              @pointerup=${()=>this.onHandleUp()}
              @pointercancel=${()=>this.onHandleUp()}
              @keydown=${p=>this.onHandleKey(p,c)}
            >
              <span class="grip"></span>
              ${this.dragging===c?d`<span class="bubble">${q(a.start)}</span>`:h}
            </button>`)}
        </div>
        <div class="axis" aria-hidden="true">
          ${[0,3,6,9,12,15,18,21,24].map(a=>d`<span class=${a===0?"first":a===24?"last":""} style=${`left: ${a/24*100}%`}
              >${String(a).padStart(2,"0")}</span
            >`)}
        </div>
      </div>

      <div class="tools">
        <button type="button" class="tool" @click=${this.addBlock}>
          <ha-icon icon="mdi:plus"></ha-icon>${this.L("add_block")}
        </button>
        <button
          type="button"
          class="tool ${this.copying?"on":""}"
          ?disabled=${!t.length}
          @click=${()=>{this.copying=!this.copying,this.copyingZones=!1,this.selected=void 0}}
        >
          <ha-icon icon="mdi:content-copy"></ha-icon>${this.L("copy_to_type",{type:this.typeName(Lt(this.kind))})}
        </button>
        <button
          type="button"
          class="tool ${this.copyingZones?"on":""}"
          ?disabled=${!this.otherZones().length}
          @click=${()=>{this.copyingZones=!this.copyingZones,this.copying=!1,this.selected=void 0}}
        >
          <ha-icon icon="mdi:content-duplicate"></ha-icon>${this.L("copy_to_zones")}
        </button>
      </div>

      ${this.copyingZones?this.renderCopyZones():this.copying?this.renderCopy():this.renderPanel(i)}

      ${this.error?d`<div class="error" role="alert">${this.error}</div>`:h}

      <div class="footer">
        <button type="button" class="ghost" ?disabled=${!this.dirty||this.busy} @click=${this.cancel}>
          ${this.L("discard")}
        </button>
        <button type="button" class="primary" ?disabled=${!this.dirty||this.busy} @click=${this.save}>
          ${this.busy?this.L("saving"):this.L("save")}
        </button>
      </div>
    `}otherZones(){let t=this.hass?.states??{};return Object.values(t).filter(i=>i.attributes.luna_zone_id!==void 0&&i.attributes.luna_zone_id!==this.zoneId).map(i=>({id:String(i.attributes.luna_zone_id),name:String(i.attributes.luna_zone_name??i.entity_id)})).sort((i,o)=>i.name.localeCompare(o.name))}toggleZoneTarget(t){let i=new Set(this.zoneTargets);i.has(t)?i.delete(t):i.add(t),this.zoneTargets=i}applyCopyZones(){let t=Ee(this.plan),i=this.copyScope==="both"?t:{[this.copyScope]:t[this.copyScope]};ot(this,"schedule-copy",{zoneIds:[...this.zoneTargets],schedules:i}),this.copyingZones=!1,this.zoneTargets=new Set,N("success")}renderCopyZones(){let t=["both","workday","free"];return d`<div class="panel">
      <div class="panel-title">${this.L("copy_to_zones")}</div>
      <div class="targets" role="group" aria-label=${this.L("copy_to_zones")}>
        ${this.otherZones().map(i=>d`<button
            type="button"
            class="chip ${this.zoneTargets.has(i.id)?"active":""}"
            aria-pressed=${this.zoneTargets.has(i.id)?"true":"false"}
            @click=${()=>this.toggleZoneTarget(i.id)}
          >
            ${i.name}
          </button>`)}
      </div>
      <div class="scope" role="radiogroup" aria-label=${this.L("schedule")}>
        ${t.map(i=>d`<button
            type="button"
            role="radio"
            class=${this.copyScope===i?"active":""}
            aria-checked=${this.copyScope===i?"true":"false"}
            @click=${()=>this.copyScope=i}
          >
            ${i==="both"?this.L("both_schedules"):this.typeName(i)}
          </button>`)}
      </div>
      <div class="hint">${this.L(this.dirty?"copy_zones_hint_unsaved":"copy_zones_hint")}</div>
      <div class="row end">
        <button type="button" class="ghost" @click=${()=>this.copyingZones=!1}>${this.L("cancel")}</button>
        <button type="button" class="primary" ?disabled=${!this.zoneTargets.size} @click=${this.applyCopyZones}>
          ${this.zoneTargets.size?this.L("copy_n",{n:this.zoneTargets.size}):this.L("copy")}
        </button>
      </div>
    </div>`}renderCopy(){let t=this.typeName(Lt(this.kind));return d`<div class="panel">
      <div class="hint">${this.L("copy_confirm",{from:this.typeName(this.kind),to:t})}</div>
      <div class="row end">
        <button type="button" class="ghost" @click=${()=>this.copying=!1}>${this.L("cancel")}</button>
        <button type="button" class="primary" @click=${this.applyCopy}>${this.L("copy")}</button>
      </div>
    </div>`}renderPanel(t){if(this.selected==="carry")return d`<div class="panel">
        <div class="hint">
          ${t!==void 0?this.L("carry_hint",{value:this.fmt(t)}):this.L("empty_hint")}
        </div>
        <div class="row end">
          <button type="button" class="primary" @click=${this.addAtMidnight}>${this.L("add_midnight")}</button>
        </div>
      </div>`;if(typeof this.selected!="number")return d`<div class="panel muted">
        <div class="hint">${this.blocks.length?this.L("select_hint"):this.L("empty_hint")}</div>
      </div>`;let i=this.selected,o=this.blocks[i],n=It(this.blocks,i),[r,l]=Le(this.blocks,i),a=i+1>=this.blocks.length,c=typeof o.value=="number"?o.value:void 0;return d`<div class="panel">
      <div class="row times">
        <label>
          <span>${this.L("from")}</span>
          <input
            type="time"
            step="900"
            .value=${q(o.start)}
            min=${q(r)}
            max=${q(l)}
            @change=${p=>this.setStartFromInput(i,p.target.value)}
          />
        </label>
        <label>
          <span>${this.L("to")}</span>
          ${a?d`<span class="fixed">${this.L("next_block")}</span>`:d`<input
                type="time"
                step="900"
                .value=${q(n)}
                @change=${p=>this.setEndFromInput(i,p.target.value)}
              />`}
        </label>
      </div>

      <div class="values" role="radiogroup" aria-label=${this.L("action")}>
        <button
          type="button"
          role="radio"
          class="value ${o.value==="off"?"active":""}"
          aria-checked=${o.value==="off"?"true":"false"}
          @click=${()=>this.setValue("off")}
        >
          <ha-icon icon="mdi:power"></ha-icon>${this.L("off")}
        </button>
        <div class="value temp ${c!==void 0?"active":""}">
          <button type="button" aria-label=${this.L("lower")} ?disabled=${c!==void 0&&c<=Ae} @click=${()=>this.stepTemp(-1)}>
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <button
            type="button"
            role="radio"
            class="reading"
            aria-checked=${c!==void 0?"true":"false"}
            @click=${()=>this.setValue(c??this.lastTemp)}
          >
            ${this.fmt(c??this.lastTemp)}
          </button>
          <button type="button" aria-label=${this.L("raise")} ?disabled=${c!==void 0&&c>=Te} @click=${()=>this.stepTemp(1)}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>
        <button
          type="button"
          role="radio"
          class="value ${o.value==="max"?"active max":""}"
          aria-checked=${o.value==="max"?"true":"false"}
          @click=${()=>this.setValue("max")}
        >
          <ha-icon icon="mdi:fire"></ha-icon>${this.L("max")}
        </button>
      </div>

      <div class="row">
        <button type="button" class="ghost" @click=${this.addBlock}>
          <ha-icon icon="mdi:content-cut"></ha-icon>${this.L("split")}
        </button>
        <button type="button" class="ghost danger" @click=${this.removeSelected}>
          <ha-icon icon="mdi:delete-outline"></ha-icon>${this.L("remove")}
        </button>
      </div>
    </div>`}};T.styles=I`
    :host {
      display: flex;
      flex-direction: column;
      gap: 14px;
      --luna-soft: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    button {
      font: inherit;
      color: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    ha-icon {
      --mdc-icon-size: 18px;
    }

    .kinds {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 8px;
    }
    .kind {
      all: unset;
      position: relative;
      box-sizing: border-box;
      min-height: 56px;
      padding: 8px 12px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      cursor: pointer;
      background: var(--luna-soft);
      color: var(--secondary-text-color);
      box-shadow: inset 0 0 0 1.5px transparent;
    }
    .kind ha-icon {
      flex: none;
      --mdc-icon-size: 20px;
    }
    .kind.active {
      color: var(--primary-text-color);
      box-shadow: inset 0 0 0 1.5px var(--primary-text-color);
    }
    .kind:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .kind-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .kind-name {
      font-size: 14px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .kind-sub {
      font-size: 12px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .today {
      position: absolute;
      top: -7px;
      right: 10px;
      padding: 1px 7px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 600;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }

    .panel-title {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .targets {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 10px;
    }
    .chip {
      all: unset;
      box-sizing: border-box;
      height: 34px;
      padding: 0 12px;
      border-radius: 17px;
      display: inline-flex;
      align-items: center;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 20%, transparent);
      color: var(--secondary-text-color);
    }
    .chip.active {
      background: var(--primary-text-color);
      color: var(--card-background-color, #fff);
      box-shadow: none;
    }
    .chip:focus-visible,
    .scope button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .scope {
      display: flex;
      width: fit-content;
      padding: 3px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      margin-bottom: 10px;
    }
    .scope button {
      all: unset;
      padding: 5px 11px;
      border-radius: 7px;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .scope button.active {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
    }

    .bar-wrap {
      padding: 14px 0 0;
    }
    .bar {
      position: relative;
      height: 56px;
      border-radius: 12px;
      background: var(--luna-soft);
      touch-action: none;
    }
    .seg {
      all: unset;
      box-sizing: border-box;
      position: absolute;
      top: 0;
      bottom: 0;
      padding: 6px 8px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 1px;
      overflow: hidden;
      cursor: pointer;
      background: var(--seg);
      color: var(--ink);
      border-left: 2px solid var(--card-background-color, #1c1c1c);
    }
    .seg:first-child {
      border-left: none;
      border-radius: 12px 0 0 12px;
    }
    .seg.carry {
      background:
        repeating-linear-gradient(135deg, transparent 0 6px, color-mix(in srgb, var(--card-background-color, #1c1c1c) 55%, transparent) 6px 10px),
        var(--seg);
      opacity: 0.75;
    }
    .seg.selected {
      box-shadow: inset 0 0 0 2px var(--primary-text-color);
      z-index: 1;
    }
    .seg:focus-visible {
      outline: none;
      box-shadow: inset 0 0 0 2px var(--primary-color);
    }
    .seg .label {
      font-size: 13px;
      font-weight: 700;
      white-space: nowrap;
    }
    .seg .time {
      font-size: 11px;
      opacity: 0.85;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .seg.last {
      border-top-right-radius: 12px;
      border-bottom-right-radius: 12px;
    }
    .handle {
      all: unset;
      position: absolute;
      top: -8px;
      bottom: -8px;
      width: 28px;
      margin-left: -14px;
      z-index: 2;
      cursor: ew-resize;
      display: flex;
      align-items: center;
      justify-content: center;
      touch-action: none;
    }
    .handle .grip {
      width: 6px;
      height: 30px;
      border-radius: 3px;
      background: var(--primary-text-color);
      box-shadow: 0 0 0 2px var(--card-background-color, #1c1c1c);
      transition: transform 120ms ease;
    }
    .handle:hover .grip,
    .handle.dragging .grip {
      transform: scaleY(1.15);
    }
    .handle:focus-visible {
      outline: none;
    }
    .handle:focus-visible .grip {
      box-shadow: 0 0 0 2px var(--card-background-color, #1c1c1c), 0 0 0 4px var(--primary-color);
    }
    .bubble {
      position: absolute;
      bottom: calc(100% + 4px);
      padding: 3px 7px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      background: var(--primary-text-color);
      color: var(--card-background-color, #fff);
      white-space: nowrap;
    }
    .axis {
      position: relative;
      height: 18px;
      margin-top: 4px;
    }
    .axis span {
      position: absolute;
      transform: translateX(-50%);
      font-size: 11px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .axis .first {
      transform: none;
    }
    .axis .last {
      transform: translateX(-100%);
    }

    .tools,
    .row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .row.end {
      justify-content: flex-end;
    }
    .tool,
    .ghost,
    .primary,
    .value {
      all: unset;
      box-sizing: border-box;
      height: 40px;
      padding: 0 14px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      background: var(--luna-soft);
      color: var(--primary-text-color);
    }
    .tool.on {
      background: var(--primary-text-color);
      color: var(--card-background-color, #fff);
    }
    .ghost {
      background: transparent;
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 18%, transparent);
    }
    .ghost.danger {
      color: var(--error-color, #db4437);
    }
    .primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 14px;
      border-radius: 14px;
      background: var(--luna-soft);
    }
    .panel.muted .hint {
      color: var(--secondary-text-color);
    }
    .panel-title {
      font-weight: 600;
    }
    .hint {
      font-size: 13.5px;
      line-height: 1.45;
    }
    .times {
      gap: 16px;
    }
    .times label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .times input {
      font: inherit;
      font-size: 15px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
      background: var(--card-background-color, transparent);
      border: 1px solid color-mix(in srgb, var(--primary-text-color) 18%, transparent);
      border-radius: 8px;
      padding: 6px 8px;
      min-height: 36px;
      color-scheme: light dark;
    }
    .times .fixed {
      font-size: 14px;
      color: var(--primary-text-color);
      padding: 8px 0;
    }
    .values {
      display: grid;
      grid-template-columns: 1fr 1.6fr 1fr;
      gap: 8px;
    }
    .value.active {
      background: var(--primary-text-color);
      color: var(--card-background-color, #fff);
    }
    .value.active.max {
      background: ${Gi};
      color: #fff;
    }
    .value.temp {
      padding: 0;
      display: grid;
      grid-template-columns: 40px 1fr 40px;
      cursor: default;
    }
    .value.temp.active {
      background: ${Wi};
      color: #1a1a1a;
    }
    .value.temp button {
      all: unset;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-variant-numeric: tabular-nums;
    }
    .value.temp .reading {
      font-size: 15px;
      font-weight: 700;
    }
    .value.temp button:disabled {
      opacity: 0.35;
    }
    .error {
      padding: 10px 12px;
      border-radius: 10px;
      color: var(--error-color, #db4437);
      background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
      font-size: 13.5px;
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      padding-top: 4px;
    }
    .footer .primary,
    .footer .ghost {
      min-width: 110px;
    }
  `,g([D({attribute:!1})],T.prototype,"hass",2),g([D({attribute:!1})],T.prototype,"data",2),g([D({type:Boolean})],T.prototype,"busy",2),g([D({attribute:!1})],T.prototype,"error",2),g([D({attribute:!1})],T.prototype,"zoneId",2),g([w()],T.prototype,"plan",2),g([w()],T.prototype,"original",2),g([w()],T.prototype,"kind",2),g([w()],T.prototype,"selected",2),g([w()],T.prototype,"copying",2),g([w()],T.prototype,"copyingZones",2),g([w()],T.prototype,"zoneTargets",2),g([w()],T.prototype,"copyScope",2),g([w()],T.prototype,"dragging",2),g([w()],T.prototype,"barWidth",2);var Yi="0.6.3";function dt(s,e){customElements.get(s)||customElements.define(s,e)}dt("luna-zone-card",nt);dt("luna-zone-compact-card",ct);dt("luna-badge-card",Gt);dt("luna-boost-badge",Wt);dt("luna-overview-card",V);dt("luna-schedule-editor",T);dt("luna-zone-dialog",F);function Ji(){let s=!1,e=()=>{if(s)return;let i=document.querySelector("home-assistant")?.hass;i?.connection&&(s=!0,window.clearInterval(t),i.connection.subscribeMessage(o=>{o.entity_id&&document.visibilityState==="visible"&&K(o.entity_id)},{type:"luna_climate/subscribe_ui"}).catch(()=>{}))},t=window.setInterval(e,1e3);e()}Ji();var Jt=window;Jt.customCards=Jt.customCards??[];for(let s of[{type:"luna-zone-card",name:"Luna zone",description:"Dial, schedule strip and boost buttons for one Luna Climate zone.",preview:!0},{type:"luna-zone-compact-card",name:"Luna zone (compact)",description:"Mode, temperature and humidity over the schedule strip, without the dial.",preview:!0},{type:"luna-overview-card",name:"Luna overview",description:"Every zone on one card: a temperature chart for the day, and each zone's stats, schedule and heating hours.",preview:!0},{type:"luna-boost-badge",name:"Luna boost badge",description:"Compact pill for a Luna zone. Tap to boost, tap again to cancel.",preview:!0},{type:"luna-badge-card",name:"Luna badge",description:"General-purpose pill for any entity, with templates, a progress ring and an indicator dot.",preview:!0}])Jt.customCards.some(e=>e.type===s.type)||Jt.customCards.push(s);console.info(`%c LUNA CLIMATE %c ${Yi} `,"background:#ff8100;color:#111;font-weight:700","color:#ff8100");
