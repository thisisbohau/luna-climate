var xn=Object.defineProperty;var wn=Object.getOwnPropertyDescriptor;var y=(s,t,e,i)=>{for(var n=i>1?void 0:i?wn(t,e):t,o=s.length-1,r;o>=0;o--)(r=s[o])&&(n=(i?r(t,e,n):r(n))||n);return i&&n&&xn(t,e,n),n};var $n=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]);function st(s){if(!s)return;let t=s.trim();if(t)return $n.has(t)?`var(--${t}-color)`:t}function H(s,t){return`color-mix(in srgb, ${s} ${t}%, transparent)`}var f={heat:"var(--luna-heat-color, var(--state-climate-heat-color, #ff8100))",boost:"var(--luna-boost-color, var(--deep-orange-color, #ff6f22))",away:"var(--luna-away-color, #8fa6c4)",off:"var(--luna-off-color, var(--disabled-color, #9e9e9e))",max:"var(--luna-max-color, var(--red-color, #f44336))",pause:"var(--luna-pause-color, var(--light-blue-color, #4fb3e8))",window:"var(--luna-window-color, var(--cyan-color, #00bcd4))",ok:"var(--luna-ok-color, var(--success-color, #43a047))",warning:"var(--luna-warning-color, var(--error-color, #db4437))",batteryOk:"var(--luna-battery-ok-color, var(--success-color, #43a047))",batteryLow:"var(--luna-battery-low-color, var(--warning-color, #ffa600))"};var je=globalThis,Ue=je.ShadowRoot&&(je.ShadyCSS===void 0||je.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,rt=Symbol(),Ht=new WeakMap,Se=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==rt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Ue&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=Ht.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Ht.set(e,t))}return t}toString(){return this.cssText}},w=s=>new Se(typeof s=="string"?s:s+"",void 0,rt),O=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((i,n,o)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[o+1],s[0]);return new Se(e,s,rt)},Bt=(s,t)=>{if(Ue)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=je.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}},at=Ue?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return w(e)})(s):s;var{is:_n,defineProperty:kn,getOwnPropertyDescriptor:zn,getOwnPropertyNames:Sn,getOwnPropertySymbols:An,getPrototypeOf:Tn}=Object,Fe=globalThis,Rt=Fe.trustedTypes,Cn=Rt?Rt.emptyScript:"",En=Fe.reactiveElementPolyfillSupport,Ae=(s,t)=>s,Te={toAttribute(s,t){switch(t){case Boolean:s=s?Cn:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Ke=(s,t)=>!_n(s,t),Ot={attribute:!0,type:String,converter:Te,reflect:!1,useDefault:!1,hasChanged:Ke};Symbol.metadata??=Symbol("metadata"),Fe.litPropertyMetadata??=new WeakMap;var te=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ot){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&kn(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:o}=zn(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:n,set(r){let l=n?.call(this);o?.call(this,r),this.requestUpdate(t,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ot}static _$Ei(){if(this.hasOwnProperty(Ae("elementProperties")))return;let t=Tn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ae("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ae("properties"))){let e=this.properties,i=[...Sn(e),...An(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(at(n))}else t!==void 0&&e.push(at(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Bt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let o=(i.converter?.toAttribute!==void 0?i.converter:Te).toAttribute(e,i.type);this._$Em=t,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let o=i.getPropertyOptions(n),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Te;this._$Em=n;let l=r.fromAttribute(e,o.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(t!==void 0){let r=this.constructor;if(n===!1&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??Ke)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,o]of i){let{wrapped:r}=o,l=this[n];r!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,o,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};te.elementStyles=[],te.shadowRootOptions={mode:"open"},te[Ae("elementProperties")]=new Map,te[Ae("finalized")]=new Map,En?.({ReactiveElement:te}),(Fe.reactiveElementVersions??=[]).push("2.1.2");var mt=globalThis,Nt=s=>s,qe=mt.trustedTypes,Zt=qe?qe.createPolicy("lit-html",{createHTML:s=>s}):void 0,qt="$lit$",se=`lit$${Math.random().toFixed(9).slice(2)}$`,Gt="?"+se,Ln=`<${Gt}>`,he=document,Ee=()=>he.createComment(""),Le=s=>s===null||typeof s!="object"&&typeof s!="function",ft=Array.isArray,Mn=s=>ft(s)||typeof s?.[Symbol.iterator]=="function",lt=`[ 	
\f\r]`,Ce=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Vt=/-->/g,jt=/>/g,pe=RegExp(`>|${lt}(?:([^\\s"'>=/]+)(${lt}*=${lt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ut=/'/g,Ft=/"/g,Wt=/^(?:script|style|textarea|title)$/i,gt=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),d=gt(1),j=gt(2),pi=gt(3),me=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Kt=new WeakMap,ue=he.createTreeWalker(he,129);function Xt(s,t){if(!ft(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Zt!==void 0?Zt.createHTML(t):t}var Dn=(s,t)=>{let e=s.length-1,i=[],n,o=t===2?"<svg>":t===3?"<math>":"",r=Ce;for(let l=0;l<e;l++){let a=s[l],c,p,h=-1,m=0;for(;m<a.length&&(r.lastIndex=m,p=r.exec(a),p!==null);)m=r.lastIndex,r===Ce?p[1]==="!--"?r=Vt:p[1]!==void 0?r=jt:p[2]!==void 0?(Wt.test(p[2])&&(n=RegExp("</"+p[2],"g")),r=pe):p[3]!==void 0&&(r=pe):r===pe?p[0]===">"?(r=n??Ce,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,c=p[1],r=p[3]===void 0?pe:p[3]==='"'?Ft:Ut):r===Ft||r===Ut?r=pe:r===Vt||r===jt?r=Ce:(r=pe,n=void 0);let v=r===pe&&s[l+1].startsWith("/>")?" ":"";o+=r===Ce?a+Ln:h>=0?(i.push(c),a.slice(0,h)+qt+a.slice(h)+se+v):a+se+(h===-2?l:v)}return[Xt(s,o+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},Me=class s{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,r=0,l=t.length-1,a=this.parts,[c,p]=Dn(t,e);if(this.el=s.createElement(c,i),ue.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(n=ue.nextNode())!==null&&a.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let h of n.getAttributeNames())if(h.endsWith(qt)){let m=p[r++],v=n.getAttribute(h).split(se),x=/([.?@])?(.*)/.exec(m);a.push({type:1,index:o,name:x[2],strings:v,ctor:x[1]==="."?dt:x[1]==="?"?pt:x[1]==="@"?ut:ve}),n.removeAttribute(h)}else h.startsWith(se)&&(a.push({type:6,index:o}),n.removeAttribute(h));if(Wt.test(n.tagName)){let h=n.textContent.split(se),m=h.length-1;if(m>0){n.textContent=qe?qe.emptyScript:"";for(let v=0;v<m;v++)n.append(h[v],Ee()),ue.nextNode(),a.push({type:2,index:++o});n.append(h[m],Ee())}}}else if(n.nodeType===8)if(n.data===Gt)a.push({type:2,index:o});else{let h=-1;for(;(h=n.data.indexOf(se,h+1))!==-1;)a.push({type:7,index:o}),h+=se.length-1}o++}}static createElement(t,e){let i=he.createElement("template");return i.innerHTML=t,i}};function ye(s,t,e=s,i){if(t===me)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,o=Le(t)?void 0:t._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),o===void 0?n=void 0:(n=new o(s),n._$AT(s,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=ye(s,n._$AS(s,t.values),n,i)),t}var ct=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??he).importNode(e,!0);ue.currentNode=n;let o=ue.nextNode(),r=0,l=0,a=i[0];for(;a!==void 0;){if(r===a.index){let c;a.type===2?c=new De(o,o.nextSibling,this,t):a.type===1?c=new a.ctor(o,a.name,a.strings,this,t):a.type===6&&(c=new ht(o,this,t)),this._$AV.push(c),a=i[++l]}r!==a?.index&&(o=ue.nextNode(),r++)}return ue.currentNode=he,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},De=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ye(this,t,e),Le(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==me&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Mn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&Le(this._$AH)?this._$AA.nextSibling.data=t:this.T(he.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=Me.createElement(Xt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let o=new ct(n,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=Kt.get(t.strings);return e===void 0&&Kt.set(t.strings,e=new Me(t)),e}k(t){ft(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let o of t)n===e.length?e.push(i=new s(this.O(Ee()),this.O(Ee()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=Nt(t).nextSibling;Nt(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ve=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=u}_$AI(t,e=this,i,n){let o=this.strings,r=!1;if(o===void 0)t=ye(this,t,e,0),r=!Le(t)||t!==this._$AH&&t!==me,r&&(this._$AH=t);else{let l=t,a,c;for(t=o[0],a=0;a<o.length-1;a++)c=ye(this,l[i+a],e,a),c===me&&(c=this._$AH[a]),r||=!Le(c)||c!==this._$AH[a],c===u?t=u:t!==u&&(t+=(c??"")+o[a+1]),this._$AH[a]=c}r&&!n&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},dt=class extends ve{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}},pt=class extends ve{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},ut=class extends ve{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=ye(this,t,e,0)??u)===me)return;let i=this._$AH,n=t===u&&i!==u||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==u&&(i===u||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ht=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){ye(this,t)}};var Pn=mt.litHtmlPolyfillSupport;Pn?.(Me,De),(mt.litHtmlVersions??=[]).push("3.3.3");var Yt=(s,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let o=e?.renderBefore??null;i._$litPart$=n=new De(t.insertBefore(Ee(),o),o,void 0,e??{})}return n._$AI(s),n};var bt=globalThis,C=class extends te{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Yt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return me}};C._$litElement$=!0,C.finalized=!0,bt.litElementHydrateSupport?.({LitElement:C});var In=bt.litElementPolyfillSupport;In?.({LitElement:C});(bt.litElementVersions??=[]).push("4.2.2");var Hn={attribute:!0,type:String,converter:Te,reflect:!1,hasChanged:Ke},Bn=(s=Hn,t,e)=>{let{kind:i,metadata:n}=e,o=globalThis.litPropertyMetadata.get(n);if(o===void 0&&globalThis.litPropertyMetadata.set(n,o=new Map),i==="setter"&&((s=Object.create(s)).wrapped=!0),o.set(e.name,s),i==="accessor"){let{name:r}=e;return{set(l){let a=t.get.call(this);t.set.call(this,l),this.requestUpdate(r,a,s,!0,l)},init(l){return l!==void 0&&this.C(r,void 0,s,l),l}}}if(i==="setter"){let{name:r}=e;return function(l){let a=this[r];t.call(this,l),this.requestUpdate(r,a,s,!0,l)}}throw Error("Unsupported decorator location: "+i)};function B(s){return(t,e)=>typeof e=="object"?Bn(s,t,e):((i,n,o)=>{let r=n.hasOwnProperty(o);return n.constructor.createProperty(o,i),r?Object.getOwnPropertyDescriptor(n,o):void 0})(s,t,e)}function _(s){return B({...s,state:!0,attribute:!1})}var yt={en:{heating:"Heating",idle:"Idle",off:"Off",max:"Max",schedule:"Schedule",manual:"Manual",away:"Away",boost:"Boost",precomfort:"Precomfort",no_schedule:"No schedule",target:"Target",now:"now",until:"until",then:"then",all_day:"all day",tomorrow:"tomorrow",manual_paused:"Manual \xB7 schedule paused",resume:"Resume schedule",boost_for:"Boost {min} min",boost_to:"Boost to {value} \xB7 {left} left",cancel:"Cancel",lower:"Lower target temperature",raise:"Raise target temperature",battery:"Battery",battery_low:"Low",not_taking:"Not taking {value}; see its integration log",copy_to_zones:"Copy to zones",both_schedules:"Both",copy_n:"Copy to {n}",copied_n:"Copied to {n} zone(s)",copy_zones_hint:"Replaces the chosen zones' schedules once. They are not linked: later changes here stay here.",copy_zones_hint_unsaved:"Copies what you see, including unsaved changes, and replaces the chosen zones' schedules once. They are not linked.",overview_title:"Climate",heating_of:"{n} of {total} heating",time_range:"Time range",no_history:"Collecting temperature history\u2026",chart_aria:"Temperature of every zone over the last {hours} hours",details:"Details",today_hours:"Today {h} h",heating_avg:"Heating \xD8/day",heating_today_short:"Heating today",workday:"Workday",free_day:"Free day",workday_sub:"Runs on workdays",free_sub:"Weekends & holidays",today:"Today",copy:"Copy",copy_to_type:"Copy to {type}",copy_confirm:"Replace the {to} schedule with this {from} schedule? Nothing is saved until you press Save.",battery_ok:"All good",batteries_low:"{count} low",day_type:"Day",day_types:"Today {today} \xB7 tomorrow {tomorrow}",by_weekday:"Mon\u2013Fri rule",thermostats:"{n} thermostats",thermostat:"1 thermostat",min:"min",boost_badge_aria:"Boost {zone} for {min} minutes",cancel_boost_aria:"Cancel boost in {zone}",unavailable:"Unavailable",not_luna:"{entity} is not a Luna Climate zone",humidity:"Humidity",mode:"Mode",temperature:"Temperature",carry_over:"Carried over from the day before",move_start:"Move start ({time})",add_block:"Add block",discard:"Discard",saving:"Saving\u2026",save:"Save",carry_hint:"Until the first block, the evening before keeps running (usually {value}). Add a block at 00:00 to start the day differently.",empty_hint:"No blocks on this day yet. Add one to give it its own schedule.",add_midnight:"Add block at 00:00",select_hint:"Tap a block to change it. Drag a handle to move a start time.",from:"From",to:"To",next_block:"next day's first block",action:"Action",split:"Split",remove:"Remove",overview:"Overview",devices:"Devices",settings:"Settings",thermostats_title:"Thermostats",sensors_title:"Temperature sensors",linked_title:"Linked devices",humidity_title:"Humidity sensors",batteries:"Batteries",home:"Home",everyone_away:"Everyone away",follows_away:"Follows home/away",not_following_away:"Ignores home/away",open_in_ha:"Open in Home Assistant",close:"Close",unsaved:"The schedule has unsaved changes.",keep_editing:"Keep editing",discard_close:"Discard and close",saved:"Schedule saved",away_temp:"Away temperature",boost_offset:"Boost offset",hysteresis:"Hysteresis",min_cycle:"Minimum cycle time",current:"Now",none:"None",status_ok:"All good",status_problem_one:"1 problem",status_problems:"{n} problems",status_note_one:"All running \xB7 1 note",status_notes:"All running \xB7 {n} notes",section_attention:"Needs attention",section_active:"Active now",h_not_reaching:"Not reaching {target}",h_overshoot:"{over} above target",h_unresponsive:"Thermostat ignores {value}",h_unresponsive_plain:"Thermostat not responding",h_unknown:"No temperature reading",since_dur:"for {dur}",now_is:"{current} now",battery_low_note:"Battery low",window_hold:"Window open \xB7 heating held off",window_ramp:"After airing \xB7 warming up gently",paused:"Paused",pause_until:"Paused until {time}",end:"End",boost_note:"Boost to {value} \xB7 {min} min left",manual_note:"Manual \xB7 {value}",precomfort_note:"Pre-heating for someone on the way home",avg_temp:"\xD8 temperature",avg_humidity:"\xD8 humidity",heating_count:"Heating",pause_short:"Pause",pause_aria:"Pause {zone} for 30 minutes",end_pause_aria:"End the pause in {zone}",hours_short:"h",all_zones:"All zones",hs_not_reaching:"Too cool",hs_overshoot:"Too warm",hs_unresponsive:"No response",hs_unknown:"No reading",pill_window:"Window open",pill_ramp:"Warming up",boost_30_aria:"Boost {zone} for 30 minutes"},de:{heating:"Heizt",idle:"Bereit",off:"Aus",max:"Max",schedule:"Zeitplan",manual:"Manuell",away:"Abwesend",boost:"Boost",precomfort:"Vorheizen",no_schedule:"Kein Zeitplan",target:"Ziel",now:"aktuell",until:"bis",then:"danach",all_day:"ganzt\xE4gig",tomorrow:"morgen",manual_paused:"Manuell \xB7 Zeitplan pausiert",resume:"Zeitplan fortsetzen",boost_for:"Boost {min} min",boost_to:"Boost auf {value} \xB7 noch {left}",cancel:"Abbrechen",lower:"Zieltemperatur senken",raise:"Zieltemperatur erh\xF6hen",battery:"Batterie",battery_low:"Schwach",not_taking:"\xDCbernimmt {value} nicht; siehe Log der Integration",copy_to_zones:"In Zonen kopieren",both_schedules:"Beide",copy_n:"In {n} kopieren",copied_n:"In {n} Zone(n) kopiert",copy_zones_hint:"Ersetzt die Zeitpl\xE4ne der gew\xE4hlten Zonen einmalig. Sie werden nicht verkn\xFCpft: sp\xE4tere \xC4nderungen hier bleiben hier.",copy_zones_hint_unsaved:"Kopiert, was du siehst, auch ungespeicherte \xC4nderungen, und ersetzt die Zeitpl\xE4ne der gew\xE4hlten Zonen einmalig. Nicht verkn\xFCpft.",overview_title:"Klima",heating_of:"{n} von {total} heizen",time_range:"Zeitraum",no_history:"Temperaturverlauf wird gesammelt\u2026",chart_aria:"Temperatur aller Zonen der letzten {hours} Stunden",details:"Details",today_hours:"Heute {h} h",heating_avg:"Heizen \xD8/Tag",heating_today_short:"Heizen heute",workday:"Arbeitstag",free_day:"Freier Tag",workday_sub:"Gilt an Arbeitstagen",free_sub:"Wochenende & Feiertage",today:"Heute",copy:"Kopieren",copy_to_type:"Nach {type} kopieren",copy_confirm:"Den Zeitplan \u201E{to}\u201C durch diesen Zeitplan \u201E{from}\u201C ersetzen? Gespeichert wird erst mit Speichern.",battery_ok:"Alles gut",batteries_low:"{count} schwach",day_type:"Tag",day_types:"Heute {today} \xB7 morgen {tomorrow}",by_weekday:"Mo\u2013Fr-Regel",thermostats:"{n} Thermostate",thermostat:"1 Thermostat",min:"min",boost_badge_aria:"{zone} f\xFCr {min} Minuten boosten",cancel_boost_aria:"Boost in {zone} abbrechen",unavailable:"Nicht verf\xFCgbar",not_luna:"{entity} ist keine Luna-Climate-Zone",humidity:"Luftfeuchte",mode:"Modus",temperature:"Temperatur",carry_over:"Vom Vortag \xFCbernommen",move_start:"Beginn verschieben ({time})",add_block:"Block hinzuf\xFCgen",discard:"Verwerfen",saving:"Speichert\u2026",save:"Speichern",carry_hint:"Bis zum ersten Block l\xE4uft der Vorabend weiter (meist {value}). F\xFCge einen Block um 00:00 hinzu, damit der Tag anders beginnt.",empty_hint:"Dieser Tag hat noch keine Bl\xF6cke. F\xFCge einen hinzu, um ihm einen eigenen Zeitplan zu geben.",add_midnight:"Block um 00:00 hinzuf\xFCgen",select_hint:"Tippe auf einen Block, um ihn zu \xE4ndern. Ziehe einen Griff, um eine Startzeit zu verschieben.",from:"Von",to:"Bis",next_block:"erster Block des n\xE4chsten Tages",action:"Aktion",split:"Teilen",remove:"Entfernen",overview:"\xDCbersicht",devices:"Ger\xE4te",settings:"Einstellungen",thermostats_title:"Thermostate",sensors_title:"Temperatursensoren",linked_title:"Verkn\xFCpfte Ger\xE4te",humidity_title:"Feuchtigkeitssensoren",batteries:"Batterien",home:"Zuhause",everyone_away:"Alle abwesend",follows_away:"Folgt Zuhause/Abwesend",not_following_away:"Ignoriert Zuhause/Abwesend",open_in_ha:"In Home Assistant \xF6ffnen",close:"Schlie\xDFen",unsaved:"Der Zeitplan hat ungespeicherte \xC4nderungen.",keep_editing:"Weiter bearbeiten",discard_close:"Verwerfen und schlie\xDFen",saved:"Zeitplan gespeichert",away_temp:"Abwesenheitstemperatur",boost_offset:"Boost-Aufschlag",hysteresis:"Hysterese",min_cycle:"Mindestschaltdauer",current:"Aktuell",none:"Keine",status_ok:"Alles in Ordnung",status_problem_one:"1 Problem",status_problems:"{n} Probleme",status_note_one:"Alles l\xE4uft \xB7 1 Hinweis",status_notes:"Alles l\xE4uft \xB7 {n} Hinweise",section_attention:"Braucht Aufmerksamkeit",section_active:"Gerade aktiv",h_not_reaching:"Erreicht {target} nicht",h_overshoot:"{over} \xFCber dem Ziel",h_unresponsive:"Thermostat \xFCbernimmt {value} nicht",h_unresponsive_plain:"Thermostat reagiert nicht",h_unknown:"Keine Temperaturmessung",since_dur:"seit {dur}",now_is:"jetzt {current}",battery_low_note:"Batterie schwach",window_hold:"Fenster offen \xB7 Heizung pausiert",window_ramp:"Nach dem L\xFCften \xB7 heizt sanft wieder an",paused:"Pausiert",pause_until:"Pausiert bis {time}",end:"Beenden",boost_note:"Boost auf {value} \xB7 noch {min} min",manual_note:"Manuell \xB7 {value}",precomfort_note:"Vorheizen \u2013 jemand ist auf dem Heimweg",avg_temp:"\xD8 Temperatur",avg_humidity:"\xD8 Luftfeuchte",heating_count:"Heizen",pause_short:"Pause",pause_aria:"{zone} 30 Minuten pausieren",end_pause_aria:"Pause in {zone} beenden",hours_short:"h",all_zones:"Alle Zonen",hs_not_reaching:"Zu k\xFChl",hs_overshoot:"Zu warm",hs_unresponsive:"Reagiert nicht",hs_unknown:"Kein Messwert",pill_window:"Fenster offen",pill_ramp:"Heizt sanft an",boost_30_aria:"{zone} 30 Minuten boosten"}};function S(s,t,e={}){let o=((s?.locale?.language??s?.language??"en").slice(0,2)==="de"?yt.de:yt.en)[t]??yt.en[t];for(let[r,l]of Object.entries(e))o=o.replace(`{${r}}`,String(l));return o}function E(s){return!!(s&&s.attributes.luna_zone_id)}function Rn(s){if(s==="off"||s==="max")return s;let t=Number(s);return Number.isFinite(t)?t:"off"}function N(s){let t=s.attributes,e=Rn(t.luna_value),i=typeof t.current_temperature=="number"?t.current_temperature:void 0,n=t.hvac_action==="heating"||t.hvac_action===void 0&&e!=="off"&&i!==void 0&&(e==="max"||i<e-.2),o=t.luna_boost_ends_at?Date.parse(t.luna_boost_ends_at):NaN,r=t.luna_pause_ends_at?Date.parse(t.luna_pause_ends_at):void 0,l=t.luna_boost_started_at?Date.parse(t.luna_boost_started_at):NaN;return{entityId:s.entity_id,zoneId:String(t.luna_zone_id??""),name:String(t.luna_zone_name??t.friendly_name??s.entity_id),available:s.state!=="unavailable",source:t.luna_source??"none",value:e,current:i,humidity:typeof t.current_humidity=="number"?t.current_humidity:void 0,heating:n,precomfort:!!t.luna_precomfort_active,boostEndsAt:Number.isFinite(o)?o:void 0,boostStartedAt:Number.isFinite(l)?l:void 0,thermostats:Array.isArray(t.luna_thermostats)?t.luna_thermostats:[],linkedDevices:Array.isArray(t.luna_linked_devices)?t.luna_linked_devices:[],health:t.luna_health??"ok",unresponsive:t.luna_unresponsive&&typeof t.luna_unresponsive=="object"?t.luna_unresponsive:{},window:t.luna_window==="hold"||t.luna_window==="ramp"?t.luna_window:void 0,effectiveTarget:typeof t.luna_effective_target=="number"?t.luna_effective_target:void 0,pauseEndsAt:r&&Number.isFinite(r)?r:void 0}}function Pe(s,t=Date.now()){return s.source==="pause"&&(s.pauseEndsAt===void 0||s.pauseEndsAt>t)}function Jt(s,t){let e=s.entities?.[t.entityId]?.device_id;if(e)return Object.keys(s.states).find(i=>{let n=s.entities?.[i];return i.startsWith("sensor.")&&n?.device_id===e&&n?.translation_key==="health"})}function U(s,t=Date.now()){return s.source==="boost"&&s.boostEndsAt!==void 0&&s.boostEndsAt>t}function re(s,t=s.value,e=s.source){return e==="pause"?f.pause:t==="off"?f.off:e==="boost"?f.boost:e==="away"?f.away:t==="max"?f.max:f.heat}function ne(s,t){return t||(!s.thermostats.length&&s.linkedDevices.length?"mdi:heating-coil":"mdi:radiator")}function ae(s,t){let e=s.states[t]?.attributes,i=Number(e?.luna_battery_count??0);if(i)return{low:!!e?.luna_battery_low,count:i}}function k(s,t){if(s===void 0)return"\u2013";if(s==="off"||s==="max")return S(t,s);let e=t?.locale?.language??"en";return`${s.toLocaleString(e,{minimumFractionDigits:1,maximumFractionDigits:1})}\xB0`}function X(s,t){let e=t?.locale?.language??"en";return`${Math.round(s).toLocaleString(e)}%`}var On=[{key:"zone_mode",label:"mode"},{key:"boost_offset",label:"boost_offset"},{key:"hysteresis",label:"hysteresis"},{key:"min_cycle",label:"min_cycle"}],Qt={schedule:"schedule",manual:"manual",away:"away",boost:"boost",pause:"paused",none:"no_schedule"};function vt(){return document.querySelector("home-assistant")}var W=class extends C{constructor(){super(...arguments);this.tab="overview";this.saving=!1;this.confirmClose=!1;this.bodyOverflow="";this.onKey=e=>{e.key==="Escape"&&(e.preventDefault(),this.confirmClose?this.confirmClose=!1:this.close())}}open(e,i="overview",n){this.restoreFocus=document.activeElement,this.entityId=e,this.tab=i,this.error=void 0,this.confirmClose=!1,this.schedule=void 0,this.hass=n??vt()?.hass??this.hass,this.isConnected||document.body.appendChild(this),this.bodyOverflow=document.body.style.overflow,document.body.style.overflow="hidden",window.clearInterval(this.hassTimer),this.hassTimer=window.setInterval(()=>{let o=vt()?.hass;o&&o!==this.hass&&(this.hass=o)},1e3),window.clearInterval(this.tickTimer),this.tickTimer=window.setInterval(()=>this.requestUpdate(),1e3),this.loadSchedule(),this.updateComplete.then(()=>this.renderRoot.querySelector(".dialog")?.focus())}close(e=!1){let i=this.editor;if(!e&&i?.dirty){this.tab="schedule",this.confirmClose=!0;return}window.clearInterval(this.hassTimer),window.clearInterval(this.tickTimer),window.clearTimeout(this.toastTimer),document.body.style.overflow=this.bodyOverflow,this.confirmClose=!1,this.remove(),this.restoreFocus?.focus?.()}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey)}get editor(){return this.renderRoot?.querySelector("luna-schedule-editor")}get stateObj(){return this.entityId?this.hass?.states[this.entityId]:void 0}L(e,i){return S(this.hass,e,i)}async loadSchedule(){let e=this.stateObj;if(!(!this.hass||!e||!E(e)))try{this.schedule=await this.hass.callWS({type:"luna_climate/schedule/get",zone_id:e.attributes.luna_zone_id})}catch(i){this.error=String(i?.message??i)}}async onSave(e){let i=this.stateObj;if(!(!this.hass||!i)){this.saving=!0,this.error=void 0;try{this.schedule=await this.hass.callWS({type:"luna_climate/schedule/set",zone_id:i.attributes.luna_zone_id,schedules:e.detail.schedules}),this.showToast(this.L("saved"))}catch(n){this.error=String(n?.message??n)}finally{this.saving=!1}}}async onCopy(e){if(!this.hass)return;this.saving=!0,this.error=void 0;let i=0;try{for(let n of e.detail.zoneIds)await this.hass.callWS({type:"luna_climate/schedule/set",zone_id:n,schedules:e.detail.schedules}),i+=1;this.showToast(this.L("copied_n",{n:i}))}catch(n){this.error=String(n?.message??n)}finally{this.saving=!1}}showToast(e){this.toast=e,window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toast=void 0,2500)}moreInfo(e){if(this.editor?.dirty){this.tab="schedule",this.confirmClose=!0;return}this.close(!0),(vt()??document.body).dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}async service(e,i={}){!this.hass||!this.entityId||await this.hass.callService("luna_climate",e,{entity_id:this.entityId,...i})}settingEntity(e){let i=this.hass?.entities,n=this.entityId?i?.[this.entityId]?.device_id:void 0;if(!(!i||!n))return Object.values(i).find(o=>o.device_id===n&&o.translation_key===e)?.entity_id}globalEntity(e){let i=this.hass?.entities;if(!i)return;let n=Object.values(i).find(o=>o.platform==="luna_climate"&&o.translation_key===e)?.entity_id;return n?this.hass.states[n]:void 0}batteryState(){let e=this.settingEntity("zone_battery");return e?this.hass.states[e]:void 0}dayName(e){return e?this.L(e==="workday"?"workday":"free_day"):"\u2013"}render(){let e=this.hass,i=this.stateObj;if(!e||!this.entityId)return u;let o=i&&E(i)?N(i):void 0,r=o?re(o):f.off,l=`--zone-color: ${r}; --zone-shape: ${H(r,20)}; --zone-soft: ${H(r,10)}; --zone-line: ${H(r,40)};`;return d`
      <div class="backdrop" @click=${()=>this.close()}></div>
      <div class="dialog" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="title" style=${l}>
        <header>
          <span class="shape"><ha-icon .icon=${o?ne(o):"mdi:alert-circle-outline"}></ha-icon></span>
          <div class="titles">
            <h2 id="title">${o?.name??this.entityId}</h2>
            ${o?d`<span class="sub"
                  >${this.L(Qt[o.source]??"schedule")} · ${k(o.value,e)}${i?.attributes.luna_day_type?` \xB7 ${this.dayName(i.attributes.luna_day_type)}`:""}</span
                >`:u}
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
          ${o?this.tab==="overview"?this.renderOverview(o):u:d`<p class="error">${this.L("not_luna",{entity:this.entityId})}</p>`}
          <luna-schedule-editor
            class=${o&&this.tab==="schedule"?"":"hidden"}
            .hass=${e}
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
                <button type="button" class="chip" @click=${()=>this.confirmClose=!1}>${this.L("keep_editing")}</button>
                <button type="button" class="chip danger" @click=${()=>this.close(!0)}>${this.L("discard_close")}</button>
              </div>
            </div>`:u}
        ${this.toast?d`<div class="toast" role="status">${this.toast}</div>`:u}
      </div>
    `}renderRing(e,i){let o=0;if(i&&e.boostEndsAt){let r=e.boostStartedAt?e.boostEndsAt-e.boostStartedAt:0;o=r>0?Math.max(0,Math.min(1,(e.boostEndsAt-Date.now())/r)):1}else e.heating&&(o=1);return d`<div class="ring">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="8"></circle>
        <circle
          class="arc"
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke-width="8"
          stroke-linecap="round"
          stroke-dasharray=${`${(276.5*o).toFixed(1)} ${276.5}`}
          style=${o>0?"":"opacity:0"}
        ></circle>
      </svg>
      <div class="mid">
        <b>${e.current!==void 0?k(e.current,this.hass):"\u2013"}</b>
        <span>${this.L("current")}</span>
      </div>
    </div>`}renderOverview(e){let i=this.hass,n=this.L.bind(this),o=U(e),r=o?Math.max(0,e.boostEndsAt-Date.now()):0,l=Math.floor(r/1e3),a=`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`,c=this.globalEntity("home"),p=this.globalEntity("away_temp"),h=this.globalEntity("day_type"),v=this.batteryState()?.attributes.luna_batteries??[],x=v.filter(b=>b.low).length,z=this.stateObj?.attributes??{},Z=z.luna_heating_average??z.luna_heating_today,R=(b,T,D,J)=>d`<button type="button" class="kv" ?disabled=${!J} @click=${()=>J&&this.moreInfo(J)}>
        <span><ha-icon .icon=${D}></ha-icon>${n(b)}</span>
        <b>${T}</b>
      </button>`,I=e.value==="off"?n("off"):e.heating?n("heating"):n("idle");return d`
      <section class="hero">
        ${this.renderRing(e,o)}
        <div class="big">
          <b>${n("target")} ${k(e.value,i)}</b>
          <span>${I} · ${n(Qt[e.source]??"schedule")}</span>
          ${o?d`<span>${n("boost")} · ${a}</span>`:e.precomfort?d`<span>${n("precomfort")}</span>`:u}
        </div>
      </section>

      <section>
        <h3>${n("details")}</h3>
        <div class="grid">
          ${e.humidity!==void 0?R("humidity",X(e.humidity,i),"mdi:water-percent"):u}
          ${Z!=null?R(z.luna_heating_average!=null?"heating_avg":"heating_today_short",`${Number(Z).toLocaleString(i.locale?.language??"en",{minimumFractionDigits:1,maximumFractionDigits:1})} h`,"mdi:fire-circle"):u}
          ${h?R("day_type",this.dayName(h.state),"mdi:calendar-week",h.entity_id):u}
        </div>
      </section>

      <section>
        <h3>${n("boost")}</h3>
        ${o?d`<div class="plan">
              <ha-icon icon="mdi:fire"></ha-icon>
              <span class="t"><b>${n("boost")} · ${a}</b><span>${n("target")} ${k(e.value,i)}</span></span>
              <button type="button" class="chip" @click=${()=>this.service("cancel_boost")}>${n("cancel")}</button>
            </div>`:d`<div class="grid">
              ${[30,60].map(b=>d`<button type="button" class="pre" @click=${()=>this.service("boost",{duration:b})}>
                  <ha-icon icon="mdi:fire"></ha-icon><b>${n("boost_for",{min:b})}</b>
                </button>`)}
            </div>`}
        ${e.source==="manual"?d`<div class="rows gap">
              <button type="button" class="row" @click=${()=>this.service("resume_schedule")}>
                <ha-icon icon="mdi:calendar-clock"></ha-icon><span class="name">${n("manual_paused")}</span><span class="go">${n("resume")}</span>
              </button>
            </div>`:u}
      </section>

      <section>
        <h3>${n("home")}</h3>
        <div class="rows">
          ${c?d`<button type="button" class="row" @click=${()=>this.moreInfo(c.entity_id)}>
                <ha-icon .icon=${c.state==="on"?"mdi:home-account":"mdi:home-export-outline"}></ha-icon>
                <span class="name">${c.state==="on"?n("home"):n("everyone_away")}</span>
                <span class="state">${z.luna_away_enabled===!1?n("not_following_away"):n("follows_away")}</span>
              </button>`:d`<div class="row static"><span class="name">${n("none")}</span></div>`}
          ${p?d`<button type="button" class="row" @click=${()=>this.moreInfo(p.entity_id)}>
                <ha-icon icon="mdi:thermometer-low"></ha-icon>
                <span class="name">${n("away_temp")}</span>
                <span class="state">${k(Number(p.state),i)}</span>
                <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
              </button>`:u}
          ${h?d`<button type="button" class="row" @click=${()=>this.moreInfo(h.entity_id)}>
                <ha-icon icon="mdi:calendar-week"></ha-icon>
                <span class="name">${n("day_type")}</span>
                <span class="state">
                  ${n("day_types",{today:this.dayName(h.state),tomorrow:this.dayName(h.attributes.luna_tomorrow)})}${h.attributes.luna_from_entity===!1?d` <span class="muted">(${n("by_weekday")})</span>`:u}
                </span>
              </button>`:u}
        </div>
      </section>

      ${this.renderDevices(n("thermostats_title"),e.thermostats)}
      ${this.renderDevices(n("sensors_title"),z.luna_temp_sensors??[])}
      ${this.renderDevices(n("linked_title"),e.linkedDevices)}

      ${v.length?d`<section>
            <h3>
              ${n("batteries")}
              <span class="status ${x?"low":"ok"}">
                <ha-icon .icon=${x?"mdi:battery-alert-variant-outline":"mdi:battery-check"}></ha-icon>
                ${x?n("batteries_low",{count:x}):n("battery_ok")}
              </span>
            </h3>
            <div class="rows">
              ${v.map(b=>{let T=b.low===null?n("unavailable"):b.level!==void 0?`${Math.round(b.level)}%`:b.low?n("battery_low"):"OK";return d`<button type="button" class="row" @click=${()=>this.moreInfo(b.entity_id)}>
                  <ha-icon
                    class=${b.low?"battery-low":b.low===!1?"battery-ok":""}
                    .icon=${b.low?"mdi:battery-alert-variant-outline":b.low===!1?"mdi:battery":"mdi:battery-unknown"}
                  ></ha-icon>
                  <span class="name">${b.device}</span>
                  <span class="state ${b.low?"warn":""}">${T}</span>
                </button>`})}
            </div>
          </section>`:u}

      <section>
        <h3>${n("settings")}</h3>
        <div class="rows">
          ${On.map(({key:b,label:T})=>{let D=this.settingEntity(b),J=D?i.states[D]:void 0;return!D||!J?u:d`<button type="button" class="row" @click=${()=>this.moreInfo(D)}>
              <span class="name">${n(T)}</span>
              <span class="state">${i.formatEntityState?i.formatEntityState(J):J.state}</span>
              <ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>
            </button>`})}
        </div>
      </section>

      <button type="button" class="more" @click=${()=>this.moreInfo(this.entityId)}>
        ${n("open_in_ha")} <ha-icon icon="mdi:open-in-new"></ha-icon>
      </button>
    `}renderDevices(e,i){if(!i.length)return u;let n=this.hass;return d`<section>
      <h3>${e}</h3>
      <div class="rows">
        ${i.map(o=>{let r=n.states[o],l=String(r?.attributes.friendly_name??o),a=r?n.formatEntityState?n.formatEntityState(r):r.state:this.L("unavailable");if(r&&o.startsWith("climate.")){let p=[a];typeof r.attributes.temperature=="number"&&p.push(`\u2192 ${k(r.attributes.temperature,n)}`),typeof r.attributes.current_temperature=="number"&&p.push(`${this.L("now")} ${k(r.attributes.current_temperature,n)}`),a=p.join(" \xB7 ")}let c=(this.stateObj?.attributes.luna_unresponsive??{})[o];return d`<button type="button" class="row" @click=${()=>this.moreInfo(o)}>
            ${r?d`<ha-state-icon .hass=${n} .stateObj=${r}></ha-state-icon>`:d`<ha-icon icon="mdi:help-circle-outline"></ha-icon>`}
            <span class="name">
              ${l}
              ${c!==void 0?d`<span class="ignored">
                    <ha-icon icon="mdi:alert-outline"></ha-icon>${this.L("not_taking",{value:k(c,n)})}
                  </span>`:u}
            </span>
            <span class="state">${a}</span>
          </button>`})}
      </div>
    </section>`}};W.styles=O`
    /* Same look and behaviour as Luna's appliance dialogs: dark sheet, centred on wide screens,
       a bottom sheet on phones, the whole thing scrolls inside, tap outside or Escape closes. */
    :host {
      --fg: var(--luna-fg, #f3ede6);
      --fg2: var(--luna-fg2, rgba(243, 237, 230, 0.58));
      --card: rgba(255, 255, 255, 0.04);
      --line: rgba(255, 255, 255, 0.06);
      --primary-text-color: var(--fg);
      --secondary-text-color: var(--fg2);
      --luna-soft: var(--card);
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: var(--ha-font-family-body, -apple-system, system-ui, sans-serif);
      color: var(--fg);
    }
    .backdrop {
      position: absolute;
      inset: 0;
      background: rgba(8, 6, 5, 0.6);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      animation: fade 160ms ease-out;
    }
    .dialog {
      position: relative;
      box-sizing: border-box;
      width: min(560px, 100%);
      /* Fixed, so switching tabs doesn't make the sheet jump. */
      height: min(820px, calc(100vh - 48px));
      height: min(820px, calc(100dvh - 48px));
      outline: none;
      display: flex;
      flex-direction: column;
      border-radius: 30px;
      background: var(--luna-dialog-bg, #1a1411);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
      overflow: hidden;
      animation: fade 160ms ease-out;
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    @keyframes up {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
    }
    @media (max-width: 700px) {
      :host {
        padding: 0;
        place-items: end stretch;
      }
      .dialog {
        width: 100%;
        height: 92vh;
        height: 92dvh;
        border-radius: 28px 28px 0 0;
        border-bottom: none;
        animation: up 200ms ease-out;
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
      outline: 2px solid rgba(255, 255, 255, 0.5);
      outline-offset: 2px;
    }
    ha-icon,
    ha-state-icon {
      --mdc-icon-size: 20px;
    }

    header {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 22px 22px 0;
    }
    @media (max-width: 700px) {
      header {
        padding: 18px 16px 0;
      }
    }
    .shape {
      flex: none;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--zone-shape);
      color: var(--zone-color);
      --mdc-icon-size: 24px;
    }
    .titles {
      flex: 1;
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    h2 {
      margin: 0;
      font: 400 24px/1.15 "Iowan Old Style", "New York", ui-serif, Georgia, serif;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .sub {
      font-size: 13px;
      color: var(--fg2);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .close {
      all: unset;
      flex: none;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.07);
    }
    .close:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.5);
    }

    /* Segmented control, like the Luna tab bar. */
    .tabs {
      display: flex;
      gap: 4px;
      margin: 16px 22px 0;
      padding: 4px;
      border-radius: 999px;
      background: var(--card);
      border: 1px solid var(--line);
    }
    @media (max-width: 700px) {
      .tabs {
        margin: 14px 16px 0;
      }
    }
    .tabs button {
      all: unset;
      flex: 1;
      height: 34px;
      border-radius: 999px;
      text-align: center;
      line-height: 34px;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--fg2);
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }
    .tabs button.active {
      color: var(--fg);
      background: rgba(255, 255, 255, 0.1);
    }
    .tabs button:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.5);
      outline-offset: -2px;
    }

    .content {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      padding: 20px 22px 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    @media (max-width: 700px) {
      .content {
        padding: 18px 16px calc(24px + env(safe-area-inset-bottom));
      }
    }
    .hidden {
      display: none !important;
    }

    h3 {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 8px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--fg2);
    }

    /* Hero: ring with the room temperature, target and status beside it. */
    .hero {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 16px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
    }
    .ring {
      position: relative;
      width: 108px;
      height: 108px;
      flex: none;
    }
    .ring svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }
    .ring .arc {
      stroke: var(--zone-color);
      transition: stroke-dasharray 0.4s;
    }
    .ring .mid {
      position: absolute;
      inset: 0;
      display: grid;
      place-content: center;
      text-align: center;
      gap: 1px;
    }
    .ring .mid b {
      font-size: 24px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .ring .mid span {
      font-size: 11px;
      color: var(--fg2);
    }
    .big {
      display: grid;
      gap: 4px;
      min-width: 0;
    }
    .big b {
      font-size: 22px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .big span {
      font-size: 14px;
      color: var(--fg2);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .kv {
      all: unset;
      box-sizing: border-box;
      cursor: pointer;
      display: grid;
      gap: 3px;
      padding: 11px 12px;
      border-radius: 16px;
      background: var(--card);
      border: 1px solid var(--line);
      min-width: 0;
    }
    .kv[disabled] {
      cursor: default;
    }
    .kv span {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--fg2);
      --mdc-icon-size: 15px;
    }
    .kv b {
      font-size: 15px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }

    .pre {
      all: unset;
      box-sizing: border-box;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 52px;
      padding: 12px 14px;
      border-radius: 18px;
      background: var(--card);
      border: 1.5px solid rgba(255, 255, 255, 0.08);
      min-width: 0;
    }
    .pre ha-icon {
      color: ${w(f.boost)};
    }
    .pre b {
      font-size: 15px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .plan {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: 18px;
      background: color-mix(in srgb, ${w(f.boost)} 10%, transparent);
      border: 1.5px solid color-mix(in srgb, ${w(f.boost)} 40%, transparent);
    }
    .plan > ha-icon {
      --mdc-icon-size: 22px;
      color: ${w(f.boost)};
    }
    .plan .t {
      flex: 1;
      display: grid;
      gap: 3px;
      min-width: 0;
    }
    .plan .t b {
      font-size: 15px;
      font-variant-numeric: tabular-nums;
    }
    .plan .t span {
      font-size: 13px;
      color: var(--fg2);
    }
    .chip {
      all: unset;
      flex: none;
      cursor: pointer;
      height: 34px;
      padding: 0 12px;
      border-radius: 17px;
      font-size: 13px;
      font-weight: 600;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .chip.danger {
      background: #ff7a6b;
      border-color: transparent;
      color: #1a0f07;
    }

    .rows {
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      background: var(--card);
      border: 1px solid var(--line);
      overflow: hidden;
    }
    .rows.gap {
      margin-top: 8px;
    }
    .row {
      all: unset;
      box-sizing: border-box;
      width: 100%;
      min-height: 52px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
    }
    .row + .row {
      border-top: 1px solid var(--line);
    }
    .row:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.5);
      outline-offset: -2px;
    }
    .row.static {
      cursor: default;
    }
    .row > ha-icon,
    .row > ha-state-icon {
      flex: none;
      color: var(--fg2);
    }
    .row .name {
      flex: 1;
      min-width: 0;
      font-size: 14.5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row .state {
      font-size: 13.5px;
      color: var(--fg2);
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .row .go {
      font-size: 13px;
      font-weight: 600;
      color: var(--zone-color);
    }
    .row .ignored {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 2px;
      font-size: 12px;
      font-weight: 600;
      white-space: normal;
      color: ${w(f.batteryLow)};
      --mdc-icon-size: 14px;
    }
    .row .state.warn {
      color: ${w(f.batteryLow)};
      font-weight: 600;
    }
    .row > ha-icon.battery-ok {
      color: ${w(f.batteryOk)};
    }
    .row > ha-icon.battery-low {
      color: ${w(f.batteryLow)};
    }
    .row .state .muted {
      opacity: 0.7;
    }
    .row .chev {
      --mdc-icon-size: 18px;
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
      color: ${w(f.batteryOk)};
      background: color-mix(in srgb, ${w(f.batteryOk)} 14%, transparent);
    }
    .status.low {
      color: ${w(f.batteryLow)};
      background: color-mix(in srgb, ${w(f.batteryLow)} 16%, transparent);
    }
    .more {
      all: unset;
      align-self: center;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      font-size: 13px;
      color: var(--fg2);
      cursor: pointer;
      --mdc-icon-size: 15px;
    }
    .error {
      color: #ff7a6b;
    }

    .confirm {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin: 0 16px calc(16px + env(safe-area-inset-bottom));
      padding: 12px 14px;
      border-radius: 18px;
      background: rgba(255, 122, 107, 0.1);
      border: 1px solid rgba(255, 122, 107, 0.35);
      font-size: 14px;
    }
    .confirm div {
      display: flex;
      gap: 8px;
    }
    .toast {
      position: absolute;
      left: 50%;
      bottom: calc(24px + env(safe-area-inset-bottom));
      transform: translateX(-50%);
      padding: 10px 16px;
      border-radius: 999px;
      background: #f3ede6;
      color: #1a1411;
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }
  `,y([_()],W.prototype,"hass",2),y([_()],W.prototype,"entityId",2),y([_()],W.prototype,"tab",2),y([_()],W.prototype,"schedule",2),y([_()],W.prototype,"saving",2),y([_()],W.prototype,"error",2),y([_()],W.prototype,"confirmClose",2),y([_()],W.prototype,"toast",2);var en;function F(s,t="overview",e){customElements.get("luna-zone-dialog")&&(en??=document.createElement("luna-zone-dialog"),en.open(s,t,e))}function le(s,t,e){s.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0,detail:e}))}function q(s="light"){le(window,"haptic",s)}function xt(s){return s!==void 0&&s.action!=="none"}async function tn(s,t,e,i){if(!i||i.action==="none")return;if(i.confirmation){let o=typeof i.confirmation=="object"&&i.confirmation.text?i.confirmation.text:"Are you sure?";if(q("warning"),!window.confirm(o))return}let n=i.entity??e;switch(i.action){case"more-info":n&&t.states[n]?.attributes.luna_zone_id!==void 0?F(n,"overview",t):n&&le(s,"hass-more-info",{entityId:n});return;case"toggle":n&&(await t.callService("homeassistant","toggle",{entity_id:n}),q("light"));return;case"perform-action":case"call-service":{let o=i.perform_action??i.service;if(!o||!o.includes("."))return;let[r,l]=o.split(".",2);await t.callService(r,l,i.data??i.service_data,i.target),q("light");return}case"navigate":if(!i.navigation_path)return;i.navigation_replace?history.replaceState(null,"",i.navigation_path):history.pushState(null,"",i.navigation_path),le(window,"location-changed",{replace:!!i.navigation_replace});return;case"url":i.url_path&&window.open(i.url_path);return;case"fire-dom-event":le(s,"ll-custom",i);return}}var We=class{constructor(t,e){this.onGesture=t;this.options=e;this.held=!1;this.startX=0;this.startY=0;this.active=!1;this.down=t=>{t.button===0&&(this.active=!0,this.held=!1,this.startX=t.clientX,this.startY=t.clientY,window.clearTimeout(this.holdTimer),this.options().hold&&(this.holdTimer=window.setTimeout(()=>{this.held=!0,q("light"),this.onGesture("hold")},500)))};this.move=t=>{this.active&&(Math.abs(t.clientX-this.startX)>10||Math.abs(t.clientY-this.startY)>10)&&this.cancel()};this.up=()=>{if(this.active&&(this.active=!1,window.clearTimeout(this.holdTimer),!this.held)){if(!this.options().doubleTap){this.onGesture("tap");return}if(this.tapTimer!==void 0){window.clearTimeout(this.tapTimer),this.tapTimer=void 0,this.onGesture("double_tap");return}this.tapTimer=window.setTimeout(()=>{this.tapTimer=void 0,this.onGesture("tap")},250)}};this.cancel=()=>{this.active=!1,window.clearTimeout(this.holdTimer)};this.key=t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.onGesture("tap"))};this.contextMenu=t=>{this.options().hold&&t.preventDefault()}}};var wt=2*Math.PI*17,ie=class extends C{constructor(){super(...arguments);this.gestures=new We(e=>void this.onGesture(e),()=>({hold:xt(this.actionFor("hold")),doubleTap:xt(this.actionFor("double_tap"))}))}tickEvery(){return 0}entityId(){return typeof this.config?.entity=="string"?this.config.entity:void 0}async onGesture(e){this.hass&&await tn(this,this.hass,this.entityId(),this.actionFor(e))}getCardSize(){return 1}getGridOptions(){return{columns:6,rows:1,min_columns:3,min_rows:1}}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.tickTimer),this.tickTimer=void 0}updated(e){super.updated(e);let i=this.tickEvery();i&&this.tickTimer===void 0?this.tickTimer=window.setInterval(()=>this.requestUpdate(),i):!i&&this.tickTimer!==void 0&&(window.clearInterval(this.tickTimer),this.tickTimer=void 0)}render(){if(!this.config||!this.hass)return u;let e=this.viewModel();if(!e)return u;let i=[`--pill-color: ${e.color}`,`--pill-shape: ${H(e.color,18)}`,`--pill-ring-track: ${H(e.color,22)}`,`--pill-indicator: ${e.indicatorColor??"var(--error-color, #db4437)"}`].join(";"),n=e.progress===void 0?wt:wt*(1-Math.min(1,Math.max(0,e.progress)));return d`
      <ha-card style=${i}>
        <button
          class="pill"
          type="button"
          aria-label=${e.ariaLabel}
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
              ${e.stateObj?d`<ha-state-icon
                    .hass=${this.hass}
                    .stateObj=${e.stateObj}
                    .icon=${e.icon}
                  ></ha-state-icon>`:d`<ha-icon .icon=${e.icon??"mdi:help-circle-outline"}></ha-icon>`}
            </span>
            ${e.progress===void 0?u:j`<svg class="ring" viewBox="0 0 36 36" aria-hidden="true">
                  <circle class="track" cx="18" cy="18" r="17"></circle>
                  <circle class="bar" cx="18" cy="18" r="17"
                    stroke-dasharray=${wt.toFixed(2)}
                    stroke-dashoffset=${n.toFixed(2)}></circle>
                </svg>`}
            ${e.indicator?d`<span class="dot"></span>`:u}
          </span>
          <span class="text">
            ${e.name?d`<span class="name">${e.name}</span>`:u}
            ${e.content?d`<span class="content">${e.content}</span>`:u}
          </span>
        </button>
      </ha-card>
    `}};ie.styles=O`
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
  `,y([B({attribute:!1})],ie.prototype,"hass",2),y([_()],ie.prototype,"config",2);function nn(s){return typeof s=="string"&&(s.includes("{{")||s.includes("{%"))}var Xe=class{constructor(t){this.onChange=t;this.subs=new Map;this.results=new Map}sync(t,e,i){let n=new Map;for(let[o,r]of Object.entries(e))nn(r)&&n.set(o,r);for(let[o,r]of this.subs)n.get(o)!==r.template&&this.drop(o);for(let[o,r]of n){if(this.subs.has(o))continue;let l=t.connection.subscribeMessage(a=>{if(a.error!==void 0)console.warn(`luna card template "${o}":`,a.error),this.results.set(o,"");else{let c=a.result;this.results.set(o,c==null?"":typeof c=="object"?JSON.stringify(c):String(c))}this.onChange()},{type:"render_template",template:r,variables:i,strict:!0,report_errors:!0}).catch(a=>(console.warn(`luna card template "${o}" failed:`,a),this.results.set(o,""),this.onChange(),async()=>{}));this.subs.set(o,{template:r,unsub:l})}}value(t,e){if(nn(e))return this.results.get(t);if(e!=null)return String(e)}clear(){for(let t of[...this.subs.keys()])this.drop(t)}drop(t){let e=this.subs.get(t);this.subs.delete(t),this.results.delete(t),e?.unsub.then(i=>i()).catch(()=>{})}};var Nn=["name","content","icon","color","progress","indicator","indicator_color"];function Zn(s){if(s===void 0)return!1;let t=s.trim().toLowerCase();return!(t===""||t==="false"||t==="0"||t==="off"||t==="none"||t==="no")}var Ye=class extends ie{constructor(){super(...arguments);this.templates=new Xe(()=>this.requestUpdate());this.resync=!0}setConfig(e){if(!e)throw new Error("Invalid configuration");if(!e.entity&&!e.content&&!e.name)throw new Error("Set an entity, or at least a name or content");this.config={...e},this.resync=!0}static getStubConfig(e){return{type:"custom:luna-badge-card",entity:Object.keys(e.states).find(n=>n.startsWith("light.")||n.startsWith("sensor."))}}static getConfigForm(){return{schema:[{name:"entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]},{name:"content",selector:{template:{}}},{name:"color",selector:{ui_color:{include_state:!1,include_none:!0}}},{name:"progress",selector:{template:{}}},{name:"indicator",selector:{template:{}}},{name:"tap_action",selector:{ui_action:{default_action:"more-info"}}},{name:"hold_action",selector:{ui_action:{default_action:"none"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}],computeLabel:e=>({entity:"Entity",name:"Name (small line)",icon:"Icon",content:"Content (bold line) \u2014 text or template",color:"Colour",progress:"Progress ring, 0\u2013100 \u2014 number or template",indicator:"Indicator dot \u2014 template, shown when truthy",tap_action:"Tap",hold_action:"Hold",double_tap_action:"Double tap"})[e.name]??e.name}}disconnectedCallback(){super.disconnectedCallback(),this.templates.clear()}connectedCallback(){super.connectedCallback(),this.resync=!0,this.requestUpdate()}willUpdate(e){if(super.willUpdate(e),!(!this.hass||!this.config||!this.isConnected)&&this.resync){this.resync=!1;let i={};for(let n of Nn)i[n]=this.config[n];this.templates.sync(this.hass,i,{config:this.config,user:this.hass.user?.name,entity:this.config.entity})}}actionFor(e){let i=this.config;if(i)return e==="tap"?i.tap_action??(i.entity?{action:"more-info"}:void 0):e==="hold"?i.hold_action:i.double_tap_action}viewModel(){let e=this.config,i=this.hass,n=h=>this.templates.value(h,e[h]),o=e.entity?i.states[e.entity]:void 0,r=n("name")??(o?String(o.attributes.friendly_name??e.entity):void 0),l=n("content")??(o?i.formatEntityState?i.formatEntityState(o):o.state:void 0),a=n("progress"),c;if(a!==void 0&&a.trim()!==""){let h=Number(a);Number.isFinite(h)&&(c=Math.min(100,Math.max(0,h))/100)}let p=st(n("color"))??"var(--state-icon-color, var(--primary-color))";return{stateObj:o,icon:n("icon"),name:r,content:l,color:p,progress:c,indicator:Zn(n("indicator")),indicatorColor:st(n("indicator_color")),ariaLabel:[r,l].filter(Boolean).join(", ")}}};var Je=class extends ie{setConfig(t){if(!t?.entity)throw new Error("Set the entity of a Luna Climate zone");this.config={duration:30,show_humidity:!0,...t}}static getStubConfig(t){return{type:"custom:luna-boost-badge",entity:Object.keys(t.states).find(i=>E(t.states[i]))??"climate.luna_zone"}}static getConfigForm(){return{schema:[{name:"entity",required:!0,selector:{entity:{filter:{integration:"luna_climate",domain:"climate"}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"duration",selector:{number:{min:5,max:240,step:5,unit_of_measurement:"min",mode:"box"}}}]},{name:"show_humidity",selector:{boolean:{}}},{name:"hold_action",selector:{ui_action:{default_action:"more-info"}}}],computeLabel:t=>({entity:"Luna zone",name:"Name",duration:"Boost duration",show_humidity:"Show humidity",hold_action:"Hold"})[t.name]??t.name}}tickEvery(){let t=this.config&&this.hass?.states[this.config.entity];return t&&E(t)&&U(N(t))?5e3:0}actionFor(t){let e=this.config;if(e)return t==="tap"?e.tap_action:t==="hold"?e.hold_action??{action:"more-info"}:e.double_tap_action}async onGesture(t){if(t!=="tap"||this.config?.tap_action||!this.hass||!this.config)return super.onGesture(t);let e=this.hass.states[this.config.entity];if(!e||!E(e))return;let i=N(e);q(U(i)?"light":"success"),U(i)?await this.hass.callService("luna_climate","cancel_boost",{entity_id:i.entityId}):await this.hass.callService("luna_climate","boost",{entity_id:i.entityId,duration:this.config.duration??30})}viewModel(){let t=this.config,e=this.hass,i=e.states[t.entity];if(!i)return{icon:"mdi:alert-circle-outline",name:t.entity,content:S(e,"unavailable"),color:f.warning,ariaLabel:t.entity};if(!E(i))return{icon:"mdi:alert-circle-outline",name:t.name??t.entity,content:S(e,"not_luna",{entity:""}).trim(),color:f.warning,ariaLabel:S(e,"not_luna",{entity:t.entity})};let n=N(i),o=t.name??n.name,r=t.duration??30,l=ae(e,n.entityId),a=Date.now();if(!n.available)return{icon:ne(n,t.icon),name:o,content:S(e,"unavailable"),color:f.off,ariaLabel:`${o}, ${S(e,"unavailable")}`};if(U(n,a)){let v=Math.max(0,n.boostEndsAt-a),x=n.boostStartedAt!==void 0?n.boostEndsAt-n.boostStartedAt:r*6e4;return{icon:"mdi:fire",name:o,content:`${S(e,"boost")} \xB7 ${Math.ceil(v/6e4)} ${S(e,"min")}`,color:f.boost,progress:x>0?v/x:0,indicator:l?.low,indicatorColor:f.batteryLow,ariaLabel:S(e,"cancel_boost_aria",{zone:o})}}let c=n.current!==void 0?k(n.current,e):"\u2013",p=t.show_humidity!==!1&&n.humidity!==void 0?X(n.humidity,e):void 0,h=ne(n,t.icon),m=p?`${c} \xB7 ${p}`:c;return n.source==="away"?(h="mdi:home-export-outline",m=`${S(e,"away")} \xB7 ${k(n.value,e)}`):n.value==="off"&&(h="mdi:power",m=`${S(e,"off")} \xB7 ${c}`),n.heating&&n.value!=="off"&&(h="mdi:fire"),{icon:h,name:o,content:m,color:re(n),indicator:l?.low,indicatorColor:f.batteryLow,ariaLabel:S(e,"boost_badge_aria",{zone:o,min:r})}}};var Vn={Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6};function on(s,t=new Date){try{let e=new Intl.DateTimeFormat("en-US",{timeZone:s,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(t),i=n=>e.find(o=>o.type===n)?.value??"";return{weekday:Vn[i("weekday")]??0,minutes:Number(i("hour"))*60+Number(i("minute"))}}catch{return{weekday:(t.getDay()+6)%7,minutes:t.getHours()*60+t.getMinutes()}}}function jn(s){let[t,e]=s.split(":").map(Number);return(t||0)*60+(e||0)}function $t(s,t){return(s.schedules[t]??[]).map(e=>({start:jn(e.start),value:e.value})).sort((e,i)=>e.start-i.start)}function sn(s,t){if(!s)return{segments:[]};let e=s.day_types,i=$t(s,e.today),n={segments:[],dayType:e.today},o;for(let a of[e.yesterday,e.today,e.tomorrow]){let c=$t(s,a);if(c.length){o=c[c.length-1].value;break}}if(o===void 0)return n;let r=[...i];(!r.length||r[0].start>0)&&r.unshift({start:0,value:o}),n.segments=r.map((a,c)=>{let p=c+1<r.length?r[c+1].start:1440;return{start:a.start,end:p,value:a.value,current:t.minutes>=a.start&&t.minutes<p}}),n.current=n.segments.find(a=>a.current)?.value;let l=i.find(a=>a.start>t.minutes);if(l)return n.nextAt=l.start,n.nextValue=l.value,n.nextDayOffset=0,n;for(let a=1;a<=7;a++){let c=$t(s,a===1?e.tomorrow:e.today);if(c.length){n.nextAt=a*1440+c[0].start,n.nextValue=c[0].value,n.nextDayOffset=a;break}}return n}function rn(s){let t=(s%1440+1440)%1440,e=Math.floor(t/60),i=t%60;return`${e<10?"0":""}${e}:${i<10?"0":""}${i}`}var xe=class{constructor(t,e){this.host=t;this.source=e;t.addController(this)}hostConnected(){this.key=void 0}hostUpdated(){let{hass:t,zone:e,enabled:i}=this.source();if(!t||!e||!i)return;let n=t.states[e.entityId]?.attributes??{},o=`${e.zoneId}|${n.luna_block_start??""}|${n.luna_day_type??""}|${Math.floor(Date.now()/6e5)}`;o!==this.key&&(this.key=o,this.fetch(t,e.zoneId))}async fetch(t,e){try{this.schedule=await t.callWS({type:"luna_climate/schedule/get",zone_id:e})}catch(i){console.warn("luna card: could not load schedule",i),this.schedule=void 0}this.host.requestUpdate()}};function we({hass:s,schedule:t,source:e,onResume:i,onOpen:n}){let o=(m,v)=>S(s,m,v),r=m=>k(m,s),l=on(s.config.time_zone),a=t?sn(t,l):{segments:[]},c="";if(a.nextAt!==void 0){let m=rn(a.nextAt);if(a.nextDayOffset===0)c=`${o("until")} ${m}`;else if(a.nextDayOffset===1)c=`${o("until")} ${o("tomorrow")} ${m}`;else{let v=new Date(Date.now()+a.nextDayOffset*864e5).toLocaleDateString(s.locale?.language??"en",{weekday:"short"});c=`${o("until")} ${v} ${m}`}}else a.current!==void 0&&(c=o("all_day"));let p;e==="manual"?p=o("manual_paused"):a.current===void 0?p=t?o("no_schedule"):"":p=`${e==="schedule"?"":`${o("schedule")} `}${r(a.current)} ${c}`.trim();let h=a.nextValue!==void 0?`${o("then")} ${r(a.nextValue)}`:"";return d`
    <div class="schedule">
      <div class="caption">
        <span class="left">${p}</span>
        ${e==="manual"?d`<button type="button" class="link" @click=${i}>${o("resume")}</button>`:d`<span class="right">${h}</span>`}
      </div>
      <div
        class="strip ${n?"open":""}"
        role=${n?"button":"presentation"}
        tabindex=${n?"0":"-1"}
        aria-label=${n?o("schedule"):""}
        @click=${m=>{n&&(m.stopPropagation(),n())}}
        @keydown=${m=>{n&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),n())}}
      >
        ${a.segments.map(m=>{let v=m.value==="off"?"color-mix(in srgb, var(--primary-text-color) 16%, transparent)":m.value==="max"?f.max:H(f.heat,Math.round(Math.min(100,35+(m.value-17)/8*65))),x=m.start/1440*100,z=(m.end-m.start)/1440*100;return d`<span
            class="block ${m.current?"current":""}"
            style=${`left: calc(${x}% + 1px); width: calc(${z}% - 2px); background: ${v};`}
          ></span>`})}
        ${Array.from({length:25},(m,v)=>d`<span class="tick ${v%6===0?"major":""}" style=${`left: ${v/24*100}%`}></span>`)}
        ${[0,6,12,18,24].map(m=>d`<span class="hour ${m===0?"first":m===24?"last":""}" style=${`left: ${m/24*100}%`}
              >${String(m).padStart(2,"0")}</span
            >`)}
        <span class="now-marker" style=${`left: ${l.minutes/1440*100}%`}></span>
      </div>
    </div>
  `}var $e=O`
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
`;var $={W:366,H:232,cx:183,cy:170,r:150,T0:10,T1:27,A0:200,A1:-20},St=10.5,Qe=25,Ie=s=>$.A0-(s-$.T0)/($.T1-$.T0)*($.A0-$.A1),_e=(s,t)=>{let e=s*Math.PI/180;return{x:+($.cx+t*Math.cos(e)).toFixed(2),y:+($.cy-t*Math.sin(e)).toFixed(2)}},cn=(s,t)=>{if(t-s<.01)return"";let e=Ie(s),i=Ie(t),n=_e(e,$.r),o=_e(i,$.r);return`M ${n.x} ${n.y} A ${$.r} ${$.r} 0 ${e-i>180?1:0} 1 ${o.x} ${o.y}`},Un=(()=>{let s="";for(let t=11;t<=26;t++){let e=Ie(t),i=_e(e,$.r-13),n=_e(e,$.r-(t%5===0?22:18));s+=`M ${i.x} ${i.y} L ${n.x} ${n.y} `}return s})(),Fn=cn($.T0,$.T1),_t=w(f.boost),Kn=w(f.batteryOk),an=w(f.batteryLow),kt=s=>s==="off"?$.T0:s==="max"?$.T1:Math.min($.T1,Math.max($.T0,s));function ln(s){return s<St-.25?"off":s>Qe+.25?"max":Math.min(Qe,Math.max(St,Math.round(s*2)/2))}var zt={schedule:{icon:"mdi:calendar-clock",label:"schedule"},manual:{icon:"mdi:hand-back-right-outline",label:"manual"},away:{icon:"mdi:home-export-outline",label:"away"},boost:{icon:"mdi:fire",label:"boost"},pause:{icon:"mdi:pause-circle-outline",label:"paused"},none:{icon:"mdi:calendar-remove-outline",label:"no_schedule"}},ce=class extends C{constructor(){super(...arguments);this.scheduleCtl=new xe(this,()=>({hass:this.hass,zone:this.zone,enabled:this.config?.show_schedule!==!1}));this.dragging=!1;this.tickEvery=0;this.onPointerDown=e=>{let i=this.pointerToTarget(e);i.onArc&&(e.preventDefault(),this.dragging=!0,window.clearTimeout(this.commitTimer),e.currentTarget.setPointerCapture?.(e.pointerId),this.pending=i.value)};this.onPointerMove=e=>{if(!this.dragging)return;let i=this.pointerToTarget(e).value;i!==this.pending&&(this.pending=i,q("light"))};this.onPointerUp=()=>{this.dragging&&(this.dragging=!1,this.commit())}}setConfig(e){if(!e?.entity)throw new Error("Set the entity of a Luna Climate zone");this.config={show_schedule:!0,show_stepper:!0,show_humidity:!0,boost_durations:[30,60],...e}}static getStubConfig(e){return{type:"custom:luna-zone-card",entity:Object.keys(e.states).find(n=>E(e.states[n]))??"climate.luna_zone"}}static getConfigForm(){return{schema:[{name:"entity",required:!0,selector:{entity:{filter:{integration:"luna_climate",domain:"climate"}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"boost_durations",selector:{select:{multiple:!0,custom_value:!0,options:["15","30","45","60","90","120"].map(e=>({value:e,label:`${e} min`}))}}},{type:"grid",name:"",schema:[{name:"show_schedule",selector:{boolean:{}}},{name:"show_stepper",selector:{boolean:{}}},{name:"show_humidity",selector:{boolean:{}}}]}],computeLabel:e=>({entity:"Luna zone",name:"Name",icon:"Icon",boost_durations:"Boost buttons",show_schedule:"Show schedule strip",show_stepper:"Show \u2212 / + buttons",show_humidity:"Show humidity"})[e.name]??e.name}}getCardSize(){return 8}getGridOptions(){return{columns:12,min_columns:6}}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.tickTimer),window.clearTimeout(this.commitTimer),window.clearTimeout(this.echoTimer),this.tickTimer=void 0,this.tickEvery=0}get zone(){let e=this.config&&this.hass?.states[this.config.entity];return e&&E(e)?N(e):void 0}willUpdate(e){super.willUpdate(e);let i=this.zone;i&&this.awaitingEcho!==void 0&&!this.dragging&&i.source==="manual"&&i.value===this.awaitingEcho&&this.clearPending()}updated(e){super.updated(e);let i=this.zone;if(!i||!this.hass)return;let n=U(i)?1e3:3e4;n!==this.tickEvery&&(window.clearInterval(this.tickTimer),this.tickEvery=n,this.tickTimer=window.setInterval(()=>this.requestUpdate(),n))}clearPending(){this.pending=void 0,this.awaitingEcho=void 0,window.clearTimeout(this.echoTimer)}shownValue(e){return this.pending??e.value}step(e){let i=this.zone;if(!i)return;let n=this.shownValue(i),o=n==="off"?$.T0:n==="max"?Qe+.5:n;o+=e*.5,n==="max"&&e<0&&(o=Qe),n==="off"&&e>0&&(o=St),this.pending=ln(o),q("light"),window.clearTimeout(this.commitTimer),this.commitTimer=window.setTimeout(()=>this.commit(),900)}async commit(){let e=this.zone,i=this.pending;if(!(!e||i===void 0||!this.hass)){this.awaitingEcho=i,window.clearTimeout(this.echoTimer),this.echoTimer=window.setTimeout(()=>this.clearPending(),4e3);try{await this.hass.callService("luna_climate","set_target",{entity_id:e.entityId,value:i})}catch(n){throw this.clearPending(),n}}}pointerToTarget(e){let n=e.currentTarget.getBoundingClientRect(),o=n.width/$.W,r=(e.clientX-n.left)/o,l=(e.clientY-n.top)/o,a=Math.hypot(r-$.cx,l-$.cy),c=Math.atan2($.cy-l,r-$.cx)*180/Math.PI;c<-90&&(c+=360),c=Math.max($.A1,Math.min($.A0,c));let p=$.T0+($.A0-c)/($.A0-$.A1)*($.T1-$.T0);return{value:ln(p),onArc:Math.abs(a-$.r)<=30}}async call(e,i={}){let n=this.zone;!n||!this.hass||(this.clearPending(),await this.hass.callService("luna_climate",e,{entity_id:n.entityId,...i}))}moreInfo(){this.config&&F(this.config.entity,"overview",this.hass)}openSchedule(){this.config&&F(this.config.entity,"schedule",this.hass)}render(){if(!this.config||!this.hass)return u;let e=this.hass,i=e.states[this.config.entity];if(!i||!E(i))return d`<ha-card class="message">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${S(e,"not_luna",{entity:this.config.entity})}</span>
      </ha-card>`;let n=N(i),o=(K,ot)=>S(e,K,ot),r=K=>k(K,e),l=this.shownValue(n),a=this.pending!==void 0?"manual":n.source,c=a==="boost"&&U(n),p=l==="off",h=l==="max",m=this.pending===void 0?n.heating:!p&&n.current!==void 0&&kt(l)>n.current,v=re(n,l,a),x=kt(l),z=n.current!==void 0?kt(n.current):void 0,Z=p||z===void 0?"":cn(Math.min(x,z),Math.max(x,z)),R=_e(Ie(x),$.r),I=z!==void 0?_e(Ie(z),$.r):void 0,b=n.precomfort&&a==="schedule"?{icon:"mdi:map-marker-radius-outline",label:"precomfort"}:zt[a]??zt.none,T=ae(e,n.entityId),D=[];n.thermostats.length&&D.push(n.thermostats.length===1?o("thermostat"):o("thermostats",{n:n.thermostats.length}));for(let K of n.linkedDevices){let ot=e.states[K];D.push(String(ot?.attributes.friendly_name??K))}let nt=[o(m?"heating":p?"off":"idle"),D.join(" + ")].filter(Boolean).join(" \xB7 "),Ne=o(a==="schedule"?"target":zt[a].label),it=p?o("off"):h?o("max"):l.toLocaleString(e.locale?.language??"en",{minimumFractionDigits:1,maximumFractionDigits:1}),be=n.current!==void 0?r(n.current):"\u2013",Ze=p?`${be}`:`${o(m?"heating":"idle")} \xB7 ${o("now")} ${be}`,ke=this.config.show_humidity!==!1&&n.humidity!==void 0?X(n.humidity,e):void 0,Ve=Date.now(),g=c?Math.max(0,n.boostEndsAt-Ve):0,A=c&&n.boostStartedAt!==void 0?n.boostEndsAt-n.boostStartedAt:0,P=Math.floor(g/1e3),ee=`${Math.floor(P/60)}:${String(P%60).padStart(2,"0")}`,V=(this.config.boost_durations??[30,60]).map(K=>Number(K)).filter(K=>Number.isFinite(K)&&K>0).slice(0,4),ze=`--zone-color: ${v}; --zone-shape: ${H(v,16)};`;return d`
      <ha-card style=${ze} class=${n.available?"":"unavailable"}>
        <div class="header">
          <button class="info" type="button" @click=${this.moreInfo} aria-label=${n.name}>
            <span class="shape"><ha-icon .icon=${ne(n,this.config.icon)}></ha-icon></span>
            <span class="titles">
              <span class="name">${this.config.name??n.name}</span>
              <span class="sub">${n.available?nt:o("unavailable")}</span>
            </span>
          </button>
          ${T?T.low?d`<span class="chip battery-low" title=${`${o("battery")}: ${o("battery_low")}`}>
                  <ha-icon icon="mdi:battery-alert-variant-outline"></ha-icon>
                  <span>${o("battery_low")}</span>
                </span>`:d`<span class="chip battery-ok icon-only" title=${`${o("battery")}: ${o("battery_ok")}`}>
                  <ha-icon icon="mdi:battery-check"></ha-icon>
                </span>`:u}
          <span class="chip" title=${o(b.label)}>
            <ha-icon .icon=${b.icon}></ha-icon>
            <span>${o(b.label)}</span>
          </span>
        </div>

        <div class="dial">
          <svg
            viewBox="0 0 ${$.W} ${$.H}"
            role="img"
            aria-label=${`${Ne} ${r(l)}, ${o("now")} ${be}`}
            @pointerdown=${this.onPointerDown}
            @pointermove=${this.onPointerMove}
            @pointerup=${this.onPointerUp}
            @pointercancel=${this.onPointerUp}
          >
            <path class="track" d=${Fn}></path>
            <path class="ticks" d=${Un}></path>
            ${j`<path class="seg ${m?"active":""}" d=${Z}></path>`}
            ${I?j`<circle class="current" cx=${I.x} cy=${I.y} r="6"></circle>`:u}
            <circle class="handle" cx=${R.x} cy=${R.y} r="12"></circle>
          </svg>
          <span class="end off">${o("off")}</span>
          <span class="end max">${o("max")}</span>
          <div class="center">
            <span class="label">${Ne}</span>
            <span class="big">${it}${p||h?u:d`<span class="deg">°</span>`}</span>
            <span class="now">
              ${m?d`<ha-icon icon="mdi:fire"></ha-icon>`:u}
              <span>${Ze}</span>
              ${ke?d`<span class="hum" title=${o("humidity")}>
                    <ha-icon icon="mdi:water-percent"></ha-icon>${ke}
                  </span>`:u}
            </span>
          </div>
          ${this.config.show_stepper===!1?u:d`<div class="stepper">
                <button type="button" aria-label=${o("lower")} @click=${()=>this.step(-1)}>
                  <ha-icon icon="mdi:minus"></ha-icon>
                </button>
                <span class="divider"></span>
                <button type="button" aria-label=${o("raise")} @click=${()=>this.step(1)}>
                  <ha-icon icon="mdi:plus"></ha-icon>
                </button>
              </div>`}
        </div>

        ${this.config.show_schedule===!1?u:we({hass:e,schedule:this.scheduleCtl.schedule,source:a,onOpen:()=>this.openSchedule(),onResume:()=>void this.call("resume_schedule")})}

        <div class="actions">
          ${c?d`<button type="button" class="boosting" @click=${()=>this.call("cancel_boost")} aria-label=${o("cancel_boost_aria",{zone:n.name})}>
                <span class="fill" style=${`width: ${A>0?(g/A*100).toFixed(2):0}%`}></span>
                <ha-icon icon="mdi:fire"></ha-icon>
                <span class="label">${o("boost_to",{value:r(n.value),left:ee})}</span>
                <span class="cancel">${o("cancel")}</span>
              </button>`:V.map(K=>d`<button type="button" class="boost" @click=${()=>this.call("boost",{duration:K})}>
                  <ha-icon icon="mdi:fire"></ha-icon>
                  <span>${o("boost_for",{min:K})}</span>
                </button>`)}
        </div>
      </ha-card>
    `}};ce.styles=[$e,O`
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
      background: color-mix(in srgb, ${an} 16%, transparent);
      color: ${an};
    }
    .chip.battery-ok {
      color: ${Kn};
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
      color: ${_t};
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
      background: color-mix(in srgb, ${_t} 10%, transparent);
    }
    .actions .boosting .fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: color-mix(in srgb, ${_t} 22%, transparent);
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
  `],y([B({attribute:!1})],ce.prototype,"hass",2),y([_()],ce.prototype,"config",2),y([_()],ce.prototype,"pending",2);var qn={not_reaching:{icon:"mdi:thermometer-chevron-down",label:"hs_not_reaching"},overshoot:{icon:"mdi:thermometer-chevron-up",label:"hs_overshoot"},unresponsive:{icon:"mdi:radiator-disabled",label:"hs_unresponsive"},unknown:{icon:"mdi:thermometer-off",label:"hs_unknown"}},dn={schedule:{icon:"mdi:calendar-clock",label:"schedule"},manual:{icon:"mdi:hand-back-right-outline",label:"manual"},away:{icon:"mdi:home-export-outline",label:"away"},boost:{icon:"mdi:fire",label:"boost"},pause:{icon:"mdi:pause-circle-outline",label:"paused"},none:{icon:"mdi:calendar-remove-outline",label:"no_schedule"}},fe=class extends C{constructor(){super(...arguments);this.tickEvery=0;this.scheduleCtl=new xe(this,()=>({hass:this.hass,zone:this.zone,enabled:!0}))}setConfig(e){if(!e?.entity)throw new Error("Set the entity of a Luna Climate zone");this.config={show_humidity:!0,show_actions:!0,...e}}static getStubConfig(e){return{type:"custom:luna-zone-compact-card",entity:Object.keys(e.states).find(n=>E(e.states[n]))??"climate.luna_zone"}}static getConfigForm(){return{schema:[{name:"entity",required:!0,selector:{entity:{filter:{integration:"luna_climate",domain:"climate"}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"show_humidity",selector:{boolean:{}}},{name:"show_actions",selector:{boolean:{}}}],computeLabel:e=>({entity:"Luna zone",name:"Name",icon:"Icon",show_humidity:"Show humidity",show_actions:"Boost and pause buttons"})[e.name]??e.name}}getCardSize(){return 3}getGridOptions(){return{columns:12,min_columns:6}}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.tickTimer),this.tickTimer=void 0,this.tickEvery=0}get zone(){let e=this.config&&this.hass?.states[this.config.entity];return e&&E(e)?N(e):void 0}updated(e){super.updated(e);let i=this.zone;if(!i)return;let n=U(i)||Pe(i)?1e4:3e4;n!==this.tickEvery&&(window.clearInterval(this.tickTimer),this.tickEvery=n,this.tickTimer=window.setInterval(()=>this.requestUpdate(),n))}moreInfo(){this.config&&F(this.config.entity,"overview",this.hass)}openSchedule(){this.config&&F(this.config.entity,"schedule",this.hass)}render(){if(!this.config||!this.hass)return u;let e=this.hass,i=e.states[this.config.entity];if(!i||!E(i))return d`<ha-card class="message">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${S(e,"not_luna",{entity:this.config.entity})}</span>
      </ha-card>`;let n=N(i),o=(T,D)=>S(e,T,D),r=re(n),l=U(n),a=n.precomfort&&n.source==="schedule"?{icon:"mdi:map-marker-radius-outline",label:"precomfort"}:dn[n.source]??dn.none,c=o(a.label),p,h=Pe(n);if(h&&n.pauseEndsAt){let T=Math.max(1,Math.ceil((n.pauseEndsAt-Date.now())/6e4));p=T<=90?`${T} ${o("min")}`:new Date(n.pauseEndsAt).toLocaleTimeString(e.locale?.language??"en",{hour:"2-digit",minute:"2-digit",timeZone:e.config.time_zone}),c=`${o("paused")} \xB7 ${p}`}else if(l){let T=Math.max(0,n.boostEndsAt-Date.now());p=`${Math.ceil(T/6e4)} ${o("min")}`,c=`${o("boost")} \xB7 ${p}`}else n.value==="off"&&n.source!=="manual"&&(c=`${o(a.label)} \xB7 ${o("off")}`);let m=n.value==="off"?o("off"):k(n.value,e),v=n.current!==void 0?k(n.current,e):"\u2013",x=this.config.show_humidity!==!1&&n.humidity!==void 0,z=ae(e,n.entityId),Z=`--zone-color: ${r}; --zone-shape: ${H(r,16)};`,R=n.available&&n.health!=="ok"?qn[n.health]:void 0,I=this.config.show_actions!==!1&&n.available,b=(T,D={})=>void e.callService("luna_climate",T,{entity_id:n.entityId,...D});return d`
      <ha-card style=${Z} class=${n.available?"":"unavailable"}>
        <div class="top">
        <button class="header" type="button" @click=${this.moreInfo} aria-label=${n.name}>
          <span class="shape"><ha-icon .icon=${ne(n,this.config.icon)}></ha-icon></span>
          <span class="name">${this.config.name??n.name}</span>
          ${R?d`<span class="pill problem"><ha-icon .icon=${R.icon}></ha-icon>${o(R.label)}</span>`:u}
          ${n.window?d`<span class="pill window">
                <ha-icon .icon=${n.window==="hold"?"mdi:window-open-variant":"mdi:trending-up"}></ha-icon>
                ${o(n.window==="hold"?"pill_window":"pill_ramp")}
              </span>`:u}
          ${z?z.low?d`<span class="battery low" title=${`${o("battery")}: ${o("battery_low")}`}>
                  <ha-icon icon="mdi:battery-alert-variant-outline"></ha-icon>
                  ${o("battery_low")}
                </span>`:d`<span class="battery ok" title=${`${o("battery")}: ${o("battery_ok")}`}>
                  <ha-icon icon="mdi:battery-check"></ha-icon>
                </span>`:u}
        </button>
        ${I?d`<div class="actions">
              <button
                type="button"
                class="act boost ${l?"on":""}"
                aria-pressed=${l?"true":"false"}
                aria-label=${l?o("cancel_boost_aria",{zone:n.name}):o("boost_30_aria",{zone:n.name})}
                title=${l?o("cancel_boost_aria",{zone:n.name}):o("boost_30_aria",{zone:n.name})}
                @click=${()=>l?b("cancel_boost"):b("boost",{duration:30})}
              >
                <ha-icon icon="mdi:fire"></ha-icon>
              </button>
              <button
                type="button"
                class="act pause ${h?"on":""}"
                aria-pressed=${h?"true":"false"}
                aria-label=${h?o("end_pause_aria",{zone:n.name}):o("pause_aria",{zone:n.name})}
                title=${h?o("end_pause_aria",{zone:n.name}):o("pause_aria",{zone:n.name})}
                @click=${()=>h?b("cancel_pause"):b("pause",{duration:30})}
              >
                <ha-icon icon="mdi:pause"></ha-icon>
              </button>
            </div>`:u}
        </div>

        <div class="stats ${x?"three":"two"}">
          <div class="stat mode">
            <span class="label">${o("mode")}</span>
            <span class="value">
              <ha-icon .icon=${a.icon}></ha-icon>
              <span class="text ${p?"long":""}">${n.available?c:o("unavailable")}</span>
              ${p&&n.available?d`<span class="text short">${p}</span>`:u}
            </span>
          </div>
          <div class="stat">
            <span class="label">${o("temperature")}</span>
            <span class="value">
              ${n.heating?d`<ha-icon class="flame" icon="mdi:fire"></ha-icon>`:u}
              <span class="text">${v}</span>
              <span class="target" title=${o("target")}>→ ${m}</span>
            </span>
          </div>
          ${x?d`<div class="stat">
                <span class="label">${o("humidity")}</span>
                <span class="value">
                  <ha-icon class="water" icon="mdi:water-percent"></ha-icon>
                  <span class="text">${X(n.humidity,e)}</span>
                </span>
              </div>`:u}
        </div>

        ${we({hass:e,schedule:this.scheduleCtl.schedule,source:n.source,onOpen:()=>this.openSchedule(),onResume:()=>void e.callService("luna_climate","resume_schedule",{entity_id:n.entityId})})}
      </ha-card>
    `}};fe.styles=[$e,O`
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
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .header {
        all: unset;
        flex: 1;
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
      .pill {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        height: 24px;
        padding: 0 9px 0 7px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
        --mdc-icon-size: 15px;
      }
      .pill.problem {
        color: ${w(f.warning)};
        background: color-mix(in srgb, ${w(f.warning)} 16%, transparent);
      }
      .pill.window {
        color: ${w(f.window)};
        background: color-mix(in srgb, ${w(f.window)} 16%, transparent);
      }
      .actions {
        flex: none;
        display: flex;
        gap: 6px;
      }
      .act {
        width: 32px;
        height: 32px;
        border: none;
        border-radius: 50%;
        padding: 0;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
        -webkit-tap-highlight-color: transparent;
        --mdc-icon-size: 17px;
        transition: background 0.15s, color 0.15s;
      }
      .act:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .act.boost.on {
        color: ${w(f.boost)};
        background: color-mix(in srgb, ${w(f.boost)} 20%, transparent);
      }
      .act.pause.on {
        color: ${w(f.pause)};
        background: color-mix(in srgb, ${w(f.pause)} 20%, transparent);
      }
      @media (hover: hover) {
        .act:hover {
          color: var(--primary-text-color);
        }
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
        color: ${w(f.batteryLow)};
        background: color-mix(in srgb, ${w(f.batteryLow)} 16%, transparent);
      }
      .battery.ok {
        padding: 0;
        width: 26px;
        justify-content: center;
        color: ${w(f.batteryOk)};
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
      .value .text.short {
        display: none;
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
        /* Pause and boost: icon and time instead of the word. */
        .mode:has(.short) ha-icon {
          display: inline-flex;
        }
        .value .text.long {
          display: none;
        }
        .value .text.short {
          display: inline;
        }
        /* Pills shrink to their icon. */
        .battery.low,
        .pill {
          font-size: 0;
          gap: 0;
          padding: 0;
          width: 24px;
          justify-content: center;
        }
      }
    `],y([B({attribute:!1})],fe.prototype,"hass",2),y([_()],fe.prototype,"config",2);var Gn=["#2a78d6","#eb6834","#1baf7a","#eda100","#e87ba4","#008300","#4a3aa7","#e34948"],Wn=["#3987e5","#d95926","#199e70","#c98500","#d55181","#008300","#9085e9","#e66767"],Xn="var(--secondary-text-color)",At=[12,24,48],Yn=208,L={top:12,right:14,bottom:26,left:36},Jn=5*60*1e3,G=class extends C{constructor(){super(...arguments);this.hours=24;this.width=640;this.schedules={};this.scheduleKeys={};this.loading=!1}setConfig(e){this.config={...e},this.hours=At.includes(Number(e.hours))?Number(e.hours):24}static getStubConfig(){return{type:"custom:luna-overview-card"}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"hours",selector:{select:{mode:"dropdown",options:At.map(e=>({value:String(e),label:`${e} h`}))}}},{name:"entities",selector:{entity:{multiple:!0,filter:{integration:"luna_climate",domain:"climate"}}}},{name:"show_zones",selector:{boolean:{}}}],computeLabel:e=>({title:"Title",hours:"Time range",entities:"Zones (empty: all)",show_zones:"Zone rows (off: legend only)"})[e.name]??e.name}}getGridOptions(){return{columns:"full",min_columns:12}}getCardSize(){return 5+this.rows().length*2}connectedCallback(){super.connectedCallback(),this.refreshTimer=window.setInterval(()=>void this.load(),Jn),this.hasUpdated&&this.observe()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.refreshTimer),this.resize?.disconnect(),this.resize=void 0}firstUpdated(){this.observe()}observe(){let e=this.renderRoot.querySelector(".chart");!e||typeof ResizeObserver>"u"||(this.resize?.disconnect(),this.resize=new ResizeObserver(([i])=>{let n=Math.round(i.contentRect.width);n>0&&n!==this.width&&(this.width=n)}),this.resize.observe(e))}updated(e){super.updated(e),this.hass&&(!this.data&&!this.loading&&this.load(),this.refreshSchedules(),this.resize||this.observe())}L(e,i){return S(this.hass,e,i)}async load(){if(!(!this.hass||this.loading)){this.loading=!0;try{this.data=await this.hass.callWS({type:"luna_climate/history",hours:this.hours}),this.error=void 0}catch(e){this.error=String(e?.message??e)}finally{this.loading=!1}}}refreshSchedules(){let e=this.hass;for(let i of this.rows()){let n=e.states[i.zone.entityId]?.attributes??{},o=`${n.luna_block_start??""}|${n.luna_day_type??""}|${Math.floor(Date.now()/6e5)}`;this.scheduleKeys[i.zone.zoneId]!==o&&(this.scheduleKeys[i.zone.zoneId]=o,e.callWS({type:"luna_climate/schedule/get",zone_id:i.zone.zoneId}).then(r=>this.schedules={...this.schedules,[i.zone.zoneId]:r}).catch(()=>{}))}}setRange(e){e!==this.hours&&(this.hours=e,this.hover=void 0,this.load())}get dark(){return!!this.hass?.themes?.darkMode}rows(){let e=this.hass;if(!e)return[];let i=this.dark?Wn:Gn,n=Object.values(e.states).filter(l=>E(l)).map(l=>N(l)),o=this.data?.zones.map(l=>l.zone_id)??[];n.sort((l,a)=>{let c=o.indexOf(l.zoneId),p=o.indexOf(a.zoneId);return(c<0?999:c)-(p<0?999:p)||l.name.localeCompare(a.name)});let r=this.config?.entities?.length?new Set(this.config.entities):void 0;return n.map((l,a)=>({zone:l,history:this.data?.zones.find(c=>c.zone_id===l.zoneId),color:a<i.length?i[a]:Xn})).filter(l=>!r||r.has(l.zone.entityId))}render(){if(!this.hass||!this.config)return u;let e=this.rows(),i=e.filter(l=>l.zone.heating).length,n=Object.values(this.hass.states).find(l=>l.entity_id.startsWith("sensor.")&&l.attributes.luna_tomorrow!==void 0),o=Object.values(this.hass.states).find(l=>l.entity_id.startsWith("binary_sensor.")&&l.attributes.luna_presence_entities!==void 0),r=[this.L("heating_of",{n:i,total:e.length})];return n&&r.push(this.L(n.state==="free"?"free_day":"workday")),o&&r.push(o.state==="on"?this.L("home"):this.L("everyone_away")),d`
      <ha-card>
        <div class="head">
          <div class="titles">
            <h2>${this.config.title??this.L("overview_title")}</h2>
            <span class="summary">
              ${i?d`<ha-icon class="flame" icon="mdi:fire"></ha-icon>`:u}${r.join(" \xB7 ")}
            </span>
          </div>
          <div class="range" role="group" aria-label=${this.L("time_range")}>
            ${At.map(l=>d`<button
                type="button"
                class=${l===this.hours?"active":""}
                aria-pressed=${l===this.hours?"true":"false"}
                @click=${()=>this.setRange(l)}
              >
                ${l} h
              </button>`)}
          </div>
        </div>

        <div class="chart">${this.renderChart(e)}</div>

        ${this.config.show_zones===!1?d`<div class="legend" role="list">${e.map(l=>this.renderLegend(l))}</div>`:d`<div class="zones" role="list">${e.map(l=>this.renderRow(l))}</div>`}
      </ha-card>
    `}renderChart(e){let i=this.hass,n=Math.max(280,this.width),o=Yn,r=n-L.left-L.right,l=o-L.top-L.bottom,a=Date.now()/1e3,c=a-this.hours*3600,p=this.data?.step??300,h=g=>L.left+(g-c)/(a-c)*r,m=e.map(g=>{let A=(g.history?.samples??[]).filter(P=>P[0]>=c-p).map(P=>[P[0],P[1]]);return g.zone.current!==void 0&&A.push([a,g.zone.current]),{row:g,points:A}}),v=m.flatMap(g=>g.points.map(A=>A[1]).filter(A=>A!==null));if(this.error)return d`<div class="empty">${this.error}</div>`;if(v.length<2)return d`<div class="empty" style=${`height:${o}px`}>${this.L("no_history")}</div>`;let x=Math.floor(Math.min(...v)-.5),z=Math.ceil(Math.max(...v)+.5);if(z-x<4){let g=(z+x)/2;x=Math.floor(g-2),z=Math.ceil(g+2)}let Z=z-x,R=Z<=6?1:Z<=12?2:5,I=g=>L.top+(1-(g-x)/Z)*l,b=g=>{let A="",P;for(let[ee,V]of g){if(V===null){P=void 0;continue}let ze=P===void 0||ee-P>p*2.5;A+=`${ze?"M":"L"}${h(ee).toFixed(1)},${I(V).toFixed(1)}`,P=ee}return A},T=i.config.time_zone,D=i.locale?.language??"en",J=new Intl.DateTimeFormat(D,{timeZone:T,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),nt=new Intl.DateTimeFormat(D,{timeZone:T,weekday:"short"}),Ne=this.hours*52/r,it=[1,2,3,4,6,12,24].find(g=>g>=Ne)??24,be=[];for(let g=Math.ceil(c/3600)*3600;g<=a;g+=3600){let A=J.format(new Date(g*1e3)),P=Number(A.slice(0,2));if(P%it!==0)continue;let ee=P===0;be.push({t:g,label:ee?nt.format(new Date(g*1e3)):A,midnight:ee})}let Ze=m.find(g=>g.row.zone.zoneId===this.focused),ke=[];for(let g=Math.ceil(x/R)*R;g<=z;g+=R)ke.push(g);let Ve=u;if(this.hover!==void 0){let g=this.hover,A=h(g),P=m.map(V=>({s:V,v:pn(V.points,g,p)})).filter(V=>V.v!==null).sort((V,ze)=>ze.v-V.v),ee=A>L.left+r/2;Ve=d`
        <div
          class="tooltip ${ee?"left":""}"
          style=${`left:${A}px`}
          role="status"
        >
          <div class="tt-time">${J.format(new Date(g*1e3))}</div>
          ${P.map(V=>d`<div class="tt-row">
              <svg class="tt-key" viewBox="0 0 14 4" aria-hidden="true"><line x1="1" y1="2" x2="13" y2="2" stroke=${V.s.row.color} stroke-width="2.5" stroke-linecap="round"></line></svg>
              <strong>${k(V.v,i)}</strong>
              <span>${V.s.row.zone.name}</span>
            </div>`)}
        </div>
      `}return d`
      <svg
        class="plot"
        width=${n}
        height=${o}
        viewBox=${`0 0 ${n} ${o}`}
        tabindex="0"
        role="img"
        aria-label=${this.L("chart_aria",{hours:this.hours})}
        @pointermove=${g=>this.onPointer(g,c,a,r,p)}
        @pointerleave=${()=>this.hover=void 0}
        @keydown=${g=>this.onKey(g,c,a,p)}
        @blur=${()=>this.hover=void 0}
      >
        <defs>
          <clipPath id="plot-clip">
            <rect x=${L.left} y=${L.top-6} width=${r+8} height=${l+12}></rect>
          </clipPath>
        </defs>

        ${ke.map(g=>j`
            <line class="grid" x1=${L.left} x2=${L.left+r} y1=${I(g)} y2=${I(g)}></line>
            <text class="ylabel" x=${L.left-8} y=${I(g)+4}>${g}°</text>`)}
        ${be.map(g=>j`
            ${g.midnight?j`<line class="midnight" x1=${h(g.t)} x2=${h(g.t)} y1=${L.top} y2=${L.top+l}></line>`:u}
            <text class="xlabel ${g.midnight?"day":""}" x=${h(g.t)} y=${o-8}>${g.label}</text>`)}

        <g clip-path="url(#plot-clip)">
          ${Ze?this.renderFocus(Ze.row,c,p,h,I,l):u}
          ${m.map(g=>j`<path
              class="line ${this.focused&&this.focused!==g.row.zone.zoneId?"dim":""} ${this.focused===g.row.zone.zoneId?"focus":""}"
              d=${b(g.points)}
              stroke=${g.row.color}
            ></path>`)}
          ${m.map(g=>{let A=[...g.points].reverse().find(P=>P[1]!==null);return!A||this.focused&&this.focused!==g.row.zone.zoneId?u:j`<circle class="end" cx=${h(A[0])} cy=${I(A[1])} r="4" fill=${g.row.color}></circle>`})}
        </g>

        ${this.hover!==void 0?j`
            <line class="crosshair" x1=${h(this.hover)} x2=${h(this.hover)} y1=${L.top} y2=${L.top+l}></line>
            ${m.map(g=>{let A=pn(g.points,this.hover,p);return A===null||this.focused&&this.focused!==g.row.zone.zoneId?u:j`<circle class="dot" cx=${h(this.hover)} cy=${I(A)} r="4.5" fill=${g.row.color}></circle>`})}`:u}
      </svg>
      ${Ve}
    `}renderFocus(e,i,n,o,r,l){let a=(e.history?.samples??[]).filter(m=>m[0]>=i-n),c="",p=null;for(let[m,,v]of a){if(v===null){p=null;continue}let x=Math.min(v,26);c+=p===null?`M${o(m)},${r(x)}`:`H${o(m)}V${r(x)}`,p=v}a.length&&p!==null&&(c+=`H${o(Date.now()/1e3)}`);let h=a.filter(m=>m[3]).map(m=>j`<rect class="heat" x=${o(m[0])} width=${Math.max(1,o(m[0]+n)-o(m[0]))} y=${L.top} height=${l} fill=${e.color}></rect>`);return j`${h}<path class="target" d=${c} stroke=${e.color}></path>`}onPointer(e,i,n,o,r){let a=e.currentTarget.getBoundingClientRect(),c=e.clientX-a.left;if(c<L.left||c>L.left+o){this.hover=void 0;return}let p=i+(c-L.left)/o*(n-i);this.hover=Math.min(n,Math.round(p/r)*r)}onKey(e,i,n,o){if(e.key==="Escape"){this.hover=void 0;return}let r=e.key==="ArrowLeft"?-o:e.key==="ArrowRight"?o:0;if(!r)return;e.preventDefault();let l=this.hover??Math.floor(n/o)*o;this.hover=Math.max(Math.ceil(i/o)*o,Math.min(n,l+(this.hover===void 0?0:r)))}renderLegend(e){let{zone:i}=e,n=this.focused===i.zoneId;return d`<button
      type="button"
      role="listitem"
      class="chip ${n?"focused":""} ${this.focused&&!n?"muted":""}"
      style=${`--c: ${e.color}`}
      aria-pressed=${n?"true":"false"}
      @click=${()=>this.focused=n?void 0:i.zoneId}
    >
      <span class="dot"></span>
      <span class="cname">${i.name}</span>
      <span class="ctemp">${i.current!==void 0?k(i.current,this.hass):"\u2013"}</span>
      ${i.heating?d`<ha-icon class="cflame" icon="mdi:fire"></ha-icon>`:u}
    </button>`}renderRow(e){let i=this.hass,{zone:n}=e,o=this.focused===n.zoneId,r=e.history?.heating.average,l=e.history?.heating.today,a=n.value==="off"?this.L("off"):k(n.value,i),c=n.source==="boost"?"mdi:fire":n.source==="away"?"mdi:home-export-outline":n.source==="manual"?"mdi:hand-back-right-outline":void 0;return d`
      <div
        class="zone ${o?"focused":""} ${this.focused&&!o?"muted":""}"
        role="listitem"
        style=${`--c: ${e.color}`}
      >
        <button
          type="button"
          class="zhead"
          aria-pressed=${o?"true":"false"}
          @click=${()=>this.focused=o?void 0:n.zoneId}
        >
          <svg class="key" viewBox="0 0 18 6" aria-hidden="true">
            <line x1="2" y1="3" x2="16" y2="3" stroke=${e.color} stroke-width="3" stroke-linecap="round"></line>
          </svg>
          <span class="zname">${n.name}</span>
          ${n.heating?d`<span class="heating" title=${this.L("heating")}><ha-icon icon="mdi:fire"></ha-icon>${this.L("heating")}</span>`:u}
        </button>
        <button type="button" class="details" aria-label=${`${n.name}: ${this.L("details")}`} @click=${()=>F(n.entityId,"overview",i)}>
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </button>

        <div class="stats">
          <div class="stat">
            <span class="value">${n.current!==void 0?k(n.current,i):"\u2013"}</span>
            <span class="label">${this.L("current")}</span>
          </div>
          <div class="stat">
            <span class="value">${c?d`<ha-icon .icon=${c}></ha-icon>`:u}${a}</span>
            <span class="label">${this.L("target")}</span>
          </div>
          ${n.humidity!==void 0?d`<div class="stat">
                <span class="value">${X(n.humidity,i)}</span>
                <span class="label">${this.L("humidity")}</span>
              </div>`:u}
          <div class="stat" title=${l!==void 0?this.L("today_hours",{h:Tt(l,i)}):""}>
            <span class="value">${r!=null?`${Tt(r,i)} h`:l!==void 0?`${Tt(l,i)} h`:"\u2013"}</span>
            <span class="label">${r!=null?this.L("heating_avg"):this.L("heating_today_short")}</span>
          </div>
        </div>

        <div class="strip">
          ${we({hass:i,schedule:this.schedules[n.zoneId],source:n.source,onOpen:()=>F(n.entityId,"schedule",i),onResume:()=>void i.callService("luna_climate","resume_schedule",{entity_id:n.entityId})})}
        </div>
      </div>
    `}};G.styles=[$e,O`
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

      /* legend (show_zones: false) */
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 30px;
        padding: 0 11px 0 9px;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        background: var(--luna-soft);
        font-size: 13px;
        transition: opacity 0.15s, background 0.15s;
      }
      .chip.focused {
        background: color-mix(in srgb, var(--c) 22%, transparent);
      }
      .chip.muted {
        opacity: 0.5;
      }
      .chip .dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--c);
      }
      .chip .cname {
        font-weight: 600;
        color: var(--primary-text-color);
      }
      .chip .ctemp {
        color: var(--secondary-text-color);
        font-variant-numeric: tabular-nums;
      }
      .chip .cflame {
        --mdc-icon-size: 14px;
        color: ${w(f.heat)};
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
        color: ${w(f.heat)};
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
        color: ${w(f.heat)};
        background: color-mix(in srgb, ${w(f.heat)} 14%, transparent);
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
    `],y([B({attribute:!1})],G.prototype,"hass",2),y([_()],G.prototype,"config",2),y([_()],G.prototype,"data",2),y([_()],G.prototype,"hours",2),y([_()],G.prototype,"focused",2),y([_()],G.prototype,"hover",2),y([_()],G.prototype,"width",2),y([_()],G.prototype,"schedules",2),y([_()],G.prototype,"error",2);function pn(s,t,e){let i=null,n=1/0;for(let[o,r]of s){let l=Math.abs(o-t);l<n&&l<=e&&(i=r,n=l)}return i}function Tt(s,t){let e=t.locale?.language??"en";return s.toLocaleString(e,{minimumFractionDigits:1,maximumFractionDigits:1})}var Qn=3e4,ge=class extends C{setConfig(t){this.config={...t}}static getStubConfig(){return{type:"custom:luna-status-card"}}static getConfigForm(){return{schema:[{name:"title",selector:{text:{}}},{name:"entities",selector:{entity:{multiple:!0,filter:{integration:"luna_climate",domain:"climate"}}}}],computeLabel:t=>({title:"Title",entities:"Zones (empty: all)"})[t.name]??t.name}}getCardSize(){return 3}getGridOptions(){return{columns:12,min_columns:6}}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>this.requestUpdate(),Qn)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this.timer)}L(t,e){return S(this.hass,t,e)}zones(){let t=this.hass,e=this.config?.entities?.length?new Set(this.config.entities):void 0;return Object.values(t.states).filter(i=>E(i)&&(!e||e.has(i.entity_id))).map(N).sort((i,n)=>i.name.localeCompare(n.name))}duration(t){if(!t)return;let e=Date.parse(t);if(!Number.isFinite(e))return;let i=Math.max(1,Math.round((Date.now()-e)/6e4)),n=Math.floor(i/60),o=i%60,r=n?o?`${n} h ${o} min`:`${n} h`:`${o} min`;return this.L("since_dur",{dur:r})}time(t){let e=this.hass?.locale?.language??"en";return new Date(t).toLocaleTimeString(e,{hour:"2-digit",minute:"2-digit",timeZone:this.hass?.config.time_zone})}items(t){let e=this.hass,i=[],n=(o,r)=>()=>void e.callService("luna_climate",o,{entity_id:r.entityId});for(let o of t){if(!o.available){i.push({severity:"problem",zone:o,icon:"mdi:lan-disconnect",color:f.warning,text:this.L("unavailable")});continue}if(o.health!=="ok"){let l=Jt(e,o),a=l&&e.states[l]?.attributes||{},c=typeof a.luna_target=="number"?a.luna_target:o.value,p=o.current!==void 0?k(o.current,e):void 0,h=this.duration(a.luna_problem_since??a.luna_since),m,v,x;switch(o.health){case"not_reaching":v="mdi:thermometer-chevron-down",m=this.L("h_not_reaching",{target:k(c,e)}),x=[p&&this.L("now_is",{current:p}),h].filter(Boolean).join(" \xB7 ");break;case"overshoot":{v="mdi:thermometer-chevron-up";let z=typeof a.luna_deviation=="number"?a.luna_deviation:void 0,Z=e.locale?.language??"en";m=this.L("h_overshoot",{over:z!==void 0?`${z.toLocaleString(Z,{minimumFractionDigits:1,maximumFractionDigits:1})} K`:""}).trim(),x=[p&&this.L("now_is",{current:p}),h].filter(Boolean).join(" \xB7 ");break}case"unresponsive":{v="mdi:radiator-disabled";let z=Object.values(o.unresponsive)[0];m=z!==void 0?this.L("h_unresponsive",{value:k(z,e)}):this.L("h_unresponsive_plain"),x=h;break}default:v="mdi:thermometer-off",m=this.L("h_unknown"),x=h}i.push({severity:"problem",zone:o,icon:v,color:f.warning,text:m,detail:x||void 0})}if(ae(e,o.entityId)?.low&&i.push({severity:"warning",zone:o,icon:"mdi:battery-alert-variant-outline",color:f.batteryLow,text:this.L("battery_low_note")}),(o.window==="hold"||o.window==="ramp")&&i.push({severity:"active",zone:o,icon:o.window==="hold"?"mdi:window-open-variant":"mdi:trending-up",color:f.window,text:this.L(o.window==="hold"?"window_hold":"window_ramp"),detail:o.window==="ramp"&&o.effectiveTarget!==void 0?`${k(o.effectiveTarget,e)} \u2192 ${k(o.value,e)}`:void 0}),Pe(o))i.push({severity:"active",zone:o,icon:"mdi:pause-circle-outline",color:f.pause,text:o.pauseEndsAt?this.L("pause_until",{time:this.time(o.pauseEndsAt)}):this.L("paused"),action:{label:this.L("end"),aria:this.L("end_pause_aria",{zone:o.name}),run:n("cancel_pause",o)}});else if(U(o)){let l=Math.max(1,Math.ceil((o.boostEndsAt-Date.now())/6e4));i.push({severity:"active",zone:o,icon:"mdi:fire",color:f.boost,text:this.L("boost_note",{value:k(o.value,e),min:l}),action:{label:this.L("end"),aria:this.L("cancel_boost_aria",{zone:o.name}),run:n("cancel_boost",o)}})}else o.source==="manual"&&i.push({severity:"active",zone:o,icon:"mdi:hand-back-right-outline",color:f.heat,text:this.L("manual_note",{value:k(o.value,e)}),action:{label:this.L("schedule"),aria:this.L("resume"),run:n("resume_schedule",o)}})}return i}render(){if(!this.hass||!this.config)return u;let t=this.hass,e=this.zones(),i=this.items(e),n=i.filter(b=>b.severity==="problem"),o=i.filter(b=>b.severity==="warning"),r=[...n,...o],l=i.filter(b=>b.severity==="active"),a="ok",c=this.L("status_ok"),p="mdi:check-circle-outline";n.length?(a="problem",p="mdi:alert-circle-outline",c=n.length===1?this.L("status_problem_one"):this.L("status_problems",{n:n.length})):o.length&&(a="warning",p="mdi:information-outline",c=o.length===1?this.L("status_note_one"):this.L("status_notes",{n:o.length}));let h=e.filter(b=>b.heating).length,m=Object.values(t.states).find(b=>b.entity_id.startsWith("sensor.")&&b.attributes.luna_tomorrow!==void 0),v=Object.values(t.states).find(b=>b.entity_id.startsWith("binary_sensor.")&&b.attributes.luna_presence_entities!==void 0),x=[];m&&x.push(this.L(m.state==="free"?"free_day":"workday")),v&&x.push(v.state==="on"?this.L("home"):this.L("everyone_away")),e.some(b=>b.precomfort)&&x.push(this.L("precomfort"));let z=e.map(b=>b.current).filter(b=>b!==void 0),Z=e.map(b=>b.humidity).filter(b=>b!==void 0),R=b=>b.reduce((T,D)=>T+D,0)/b.length,I=a==="problem"?f.warning:a==="warning"?f.batteryLow:f.ok;return d`
      <ha-card style=${`--tone: ${I}; --tone-soft: ${H(I,16)};`}>
        <div class="hero ${a}">
          <span class="badge"><ha-icon .icon=${p}></ha-icon></span>
          <div class="titles">
            ${this.config.title?d`<span class="eyebrow">${this.config.title}</span>`:u}
            <h2>${c}</h2>
            ${x.length?d`<span class="summary">${x.join(" \xB7 ")}</span>`:u}
          </div>
        </div>

        ${r.length?this.renderList(this.L("section_attention"),r):u}
        ${l.length?this.renderList(this.L("section_active"),l):u}

        <div class="kpis">
          <div class="kpi">
            <ha-icon class=${h?"flame":""} icon="mdi:fire"></ha-icon>
            <span class="value">${h}<span class="of"> / ${e.length}</span></span>
            <span class="label">${this.L("heating_count")}</span>
          </div>
          <div class="kpi">
            <ha-icon icon="mdi:thermometer"></ha-icon>
            <span class="value">${z.length?k(Math.round(R(z)*10)/10,t):"\u2013"}</span>
            <span class="label">${this.L("avg_temp")}</span>
          </div>
          <div class="kpi">
            <ha-icon class="water" icon="mdi:water-percent"></ha-icon>
            <span class="value">${Z.length?X(R(Z),t):"\u2013"}</span>
            <span class="label">${this.L("avg_humidity")}</span>
          </div>
        </div>
      </ha-card>
    `}renderList(t,e){let i=this.hass;return d`
      <section>
        <h3>${t}</h3>
        <ul>
          ${e.map(n=>d`<li class=${n.severity} style=${`--c: ${n.color}; --c-soft: ${H(n.color,16)};`}>
              <button
                type="button"
                class="row"
                @click=${()=>F(n.zone.entityId,"overview",i)}
                aria-label=${`${n.zone.name}: ${n.text}`}
              >
                <span class="icon"><ha-icon .icon=${n.icon}></ha-icon></span>
                <span class="texts">
                  <span class="line"><span class="zone">${n.zone.name}</span><span class="text">${n.text}</span></span>
                  ${n.detail?d`<span class="detail">${n.detail}</span>`:u}
                </span>
              </button>
              ${n.action?d`<button type="button" class="action" aria-label=${n.action.aria} @click=${n.action.run}>
                    ${n.action.label}
                  </button>`:d`<ha-icon class="chevron" icon="mdi:chevron-right"></ha-icon>`}
            </li>`)}
        </ul>
      </section>
    `}};ge.styles=O`
    :host {
      display: block;
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      container-type: inline-size;
      font-variant-numeric: tabular-nums;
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

    .hero {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .badge {
      flex: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--tone-soft);
      color: var(--tone);
      --mdc-icon-size: 28px;
    }
    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .eyebrow {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }
    h2 {
      margin: 0;
      font-size: 22px;
      line-height: 28px;
      font-weight: 700;
      color: var(--primary-text-color);
    }
    .summary {
      font-size: 13px;
      color: var(--secondary-text-color);
    }

    section {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    h3 {
      margin: 0;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    li {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px 8px 8px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
    li.problem {
      background: color-mix(in srgb, var(--c) 10%, transparent);
    }
    .row {
      all: unset;
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      border-radius: 10px;
    }
    .icon {
      flex: none;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--c-soft);
      color: var(--c);
      --mdc-icon-size: 19px;
    }
    .texts {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .line {
      display: flex;
      gap: 6px;
      align-items: baseline;
      min-width: 0;
      font-size: 14px;
      line-height: 19px;
    }
    .zone {
      flex: none;
      font-weight: 700;
      color: var(--primary-text-color);
    }
    .text {
      max-width: 100%;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .detail {
      font-size: 12px;
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .chevron {
      flex: none;
      color: var(--secondary-text-color);
      --mdc-icon-size: 20px;
    }
    .action {
      flex: none;
      border: none;
      cursor: pointer;
      height: 30px;
      padding: 0 12px;
      border-radius: 15px;
      font-size: 13px;
      font-weight: 600;
      background: var(--c-soft);
      color: var(--c);
    }

    .kpis {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .kpi {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-template-rows: auto auto;
      column-gap: 8px;
      align-items: center;
      padding: 10px 12px;
      border-radius: 14px;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
      min-width: 0;
      --mdc-icon-size: 20px;
    }
    .kpi ha-icon {
      grid-row: span 2;
      color: var(--secondary-text-color);
    }
    .kpi ha-icon.flame {
      color: ${w(f.heat)};
    }
    .kpi ha-icon.water {
      color: var(--luna-humidity-color, var(--blue-color, #2196f3));
    }
    .kpi .value {
      font-size: 18px;
      line-height: 22px;
      font-weight: 700;
      color: var(--primary-text-color);
      white-space: nowrap;
    }
    .kpi .of {
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .kpi .label {
      font-size: 11px;
      line-height: 14px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    @container (max-width: 380px) {
      .kpi {
        grid-template-columns: 1fr;
        padding: 8px 10px;
      }
      .kpi ha-icon {
        display: none;
      }
      .line {
        flex-direction: column;
        gap: 0;
      }
      .text {
        white-space: normal;
      }
      .action {
        padding: 0 10px;
      }
    }
  `,y([B({attribute:!1})],ge.prototype,"hass",2),y([_()],ge.prototype,"config",2);var hn=["workday","free"];function He(s){return s==="workday"?"free":"workday"}var Q=15,oe=1440,Ct=18,Et=25;function et(s){let[t,e]=s.split(":").map(Number);return(t||0)*60+(e||0)}function Y(s){let t=Math.max(0,Math.min(oe,Math.round(s))),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Lt(s,t=Q){return Math.round(s/t)*t}function un(s){let t=[];for(let e of s??[]){let i=et(e.start);t.some(n=>n.start===i)||t.push({start:i,value:e.value})}return t.sort((e,i)=>e.start-i.start)}function mn(s){return{workday:un(s?.workday),free:un(s?.free)}}function Mt(s){let t=e=>e.map(i=>({start:Y(i.start),value:i.value}));return{workday:t(s.workday),free:t(s.free)}}function Be(s){return{workday:s.workday.map(t=>({...t})),free:s.free.map(t=>({...t}))}}function Dt(s,t){return JSON.stringify(s)===JSON.stringify(t)}function Pt(s,t){for(let e of[t,He(t)]){let i=s[e];if(i.length)return i[i.length-1].value}}function Re(s,t){return t+1<s.length?s[t+1].start:oe}function It(s,t){let e=t>0?s[t-1].start+Q:0,i=t+1<s.length?s[t+1].start-Q:oe-Q;return[e,i]}function Oe(s,t,e){let[i,n]=It(s,t),o=s.map(r=>({...r}));return o[t].start=Math.max(i,Math.min(n,Lt(e))),o}function fn(s,t){let e=s[t].start,i=Re(s,t),n=Lt((e+i)/2);if(n-e<Q||i-n<Q)return;let o=s.map(r=>({...r}));return o.splice(t+1,0,{start:n,value:s[t].value}),{blocks:o,index:t+1}}function gn(s,t,e){let i=Math.max(0,Math.min(oe-Q,Lt(t)));if(s.some(o=>Math.abs(o.start-i)<Q))return;let n=[...s.map(o=>({...o})),{start:i,value:e}].sort((o,r)=>o.start-r.start);return{blocks:n,index:n.findIndex(o=>o.start===i)}}function bn(s,t){return s.filter((e,i)=>i!==t)}function yn(s){return Math.min(Et,Math.max(Ct,Math.round(s*2)/2))}var ei=w(f.max),ti=w(f.heat);function vn(s){return s==="off"?"color-mix(in srgb, var(--primary-text-color) 14%, transparent)":s==="max"?f.max:H(f.heat,Math.round(Math.min(100,35+(s-17)/8*65)))}function ni(s){return s==="off"?"var(--secondary-text-color)":s==="max"||s>=22?"#fff":"var(--primary-text-color)"}var M=class extends C{constructor(){super(...arguments);this.busy=!1;this.plan={workday:[],free:[]};this.original={workday:[],free:[]};this.kind="workday";this.copying=!1;this.copyingZones=!1;this.zoneTargets=new Set;this.copyScope="both";this.kindChosen=!1;this.barWidth=600;this.lastTemp=21}firstUpdated(){let e=this.renderRoot.querySelector(".bar");!e||typeof ResizeObserver>"u"||(this.resize=new ResizeObserver(([i])=>this.barWidth=i.contentRect.width),this.resize.observe(e))}disconnectedCallback(){super.disconnectedCallback(),this.resize?.disconnect(),this.resize=void 0}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.resize&&this.firstUpdated()}get dirty(){return!Dt(this.plan,this.original)}reset(){this.plan=Be(this.original),this.selected=void 0,this.copying=!1}willUpdate(e){if(super.willUpdate(e),e.has("data")&&this.data){let i=mn(this.data.schedules);(!this.dirty||Dt(i,this.plan))&&(this.original=i,this.plan=Be(i),typeof this.selected=="number"&&this.selected>=this.blocks.length&&(this.selected=void 0)),this.kindChosen||(this.kind=this.data.day_types.today,this.kindChosen=!0)}}get blocks(){return this.plan[this.kind]}L(e,i){return S(this.hass,e,i)}fmt(e){return k(e,this.hass)}typeName(e){return this.L(e==="workday"?"workday":"free_day")}setDay(e){this.plan={...Be(this.plan),[this.kind]:e}}select(e){this.selected=this.selected===e?void 0:e,this.copying=!1}setValue(e){if(typeof this.selected!="number")return;typeof e=="number"&&(this.lastTemp=e);let i=this.blocks.map(n=>({...n}));i[this.selected].value=e,this.setDay(i),q("light")}stepTemp(e){if(typeof this.selected!="number")return;let i=this.blocks[this.selected].value,n=typeof i=="number"?i:this.lastTemp;this.setValue(yn(n+e*.5))}addBlock(){let e=this.blocks;if(!e.length){this.setDay([{start:6*60,value:this.lastTemp}]),this.selected=0;return}if(this.selected==="carry"){this.addAtMidnight();return}let i=typeof this.selected=="number"?this.selected:this.longestBlock(),n=fn(e,i);n&&(this.setDay(n.blocks),this.selected=n.index)}addAtMidnight(){let e=Pt(this.plan,this.kind)??this.lastTemp,i=gn(this.blocks,0,e);i&&(this.setDay(i.blocks),this.selected=i.index)}longestBlock(){let e=0,i=-1;return this.blocks.forEach((n,o)=>{let r=Re(this.blocks,o)-n.start;r>i&&(e=o,i=r)}),e}removeSelected(){if(typeof this.selected!="number")return;let e=this.selected;this.setDay(bn(this.blocks,e)),this.selected=this.blocks.length?Math.max(0,e-1):void 0}setStartFromInput(e,i){i&&this.setDay(Oe(this.blocks,e,et(i)))}setEndFromInput(e,i){!i||e+1>=this.blocks.length||this.setDay(Oe(this.blocks,e+1,et(i)))}minutesAt(e){let n=this.renderRoot.querySelector(".bar").getBoundingClientRect();return(e.clientX-n.left)/n.width*oe}onHandleDown(e,i){e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture?.(e.pointerId),this.dragging=i,this.selected=i,this.copying=!1}onHandleMove(e,i){if(this.dragging!==i)return;let n=this.blocks[i].start,o=Oe(this.blocks,i,this.minutesAt(e));o[i].start!==n&&(this.setDay(o),q("light"))}onHandleUp(){this.dragging=void 0}onHandleKey(e,i){let n=e.key==="ArrowLeft"||e.key==="ArrowDown"?-Q:e.key==="ArrowRight"||e.key==="ArrowUp"?Q:0;n&&(e.preventDefault(),this.setDay(Oe(this.blocks,i,this.blocks[i].start+n)),this.selected=i)}applyCopy(){let e=He(this.kind);this.plan={...Be(this.plan),[e]:this.blocks.map(i=>({...i}))},this.copying=!1,this.kind=e,this.selected=void 0,q("success")}save(){le(this,"schedule-save",{schedules:Mt(this.plan)})}cancel(){this.reset(),le(this,"schedule-cancel")}render(){let e=this.blocks,i=Pt(this.plan,this.kind),n=this.data?.day_types.today,o=e.length?e[0].start:oe,r=a=>`${a/oe*100}%`,l=a=>a/oe*this.barWidth;return d`
      <div class="kinds" role="tablist" aria-label=${this.L("schedule")}>
        ${hn.map(a=>d`<button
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
            ${a===n?d`<span class="today">${this.L("today")}</span>`:u}
          </button>`)}
      </div>

      <div class="bar-wrap">
        <div class="bar">
          ${o>0?d`<button
                type="button"
                class="seg carry ${this.selected==="carry"?"selected":""}"
                style=${`left: 0; width: ${r(o)}; --seg: ${i!==void 0?vn(i):"transparent"}; --ink: var(--secondary-text-color)`}
                aria-label=${this.L("carry_over")}
                @click=${()=>this.select("carry")}
              >
                ${l(o)>=56&&i!==void 0?d`<span class="label">${this.fmt(i)}</span>`:u}
              </button>`:u}
          ${e.map((a,c)=>{let p=Re(e,c),h=p-a.start;return d`<button
              type="button"
              class="seg ${this.selected===c?"selected":""} ${c===e.length-1?"last":""}"
              style=${`left: ${r(a.start)}; width: ${r(h)}; --seg: ${vn(a.value)}; --ink: ${ni(a.value)}`}
              aria-label=${`${Y(a.start)}\u2013${Y(p)}, ${this.fmt(a.value)}`}
              @click=${()=>this.select(c)}
            >
              ${l(h)>=52?d`<span class="label">${this.fmt(a.value)}</span>`:u}
              ${l(h)>=104?d`<span class="time">${Y(a.start)}–${Y(p)}</span>`:u}
            </button>`})}
          ${e.map((a,c)=>d`<button
              type="button"
              class="handle ${this.dragging===c?"dragging":""}"
              style=${`left: ${r(a.start)}`}
              aria-label=${this.L("move_start",{time:Y(a.start)})}
              @pointerdown=${p=>this.onHandleDown(p,c)}
              @pointermove=${p=>this.onHandleMove(p,c)}
              @pointerup=${()=>this.onHandleUp()}
              @pointercancel=${()=>this.onHandleUp()}
              @keydown=${p=>this.onHandleKey(p,c)}
            >
              <span class="grip"></span>
              ${this.dragging===c?d`<span class="bubble">${Y(a.start)}</span>`:u}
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
          ?disabled=${!e.length}
          @click=${()=>{this.copying=!this.copying,this.copyingZones=!1,this.selected=void 0}}
        >
          <ha-icon icon="mdi:content-copy"></ha-icon>${this.L("copy_to_type",{type:this.typeName(He(this.kind))})}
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

      ${this.error?d`<div class="error" role="alert">${this.error}</div>`:u}

      <div class="footer">
        <button type="button" class="ghost" ?disabled=${!this.dirty||this.busy} @click=${this.cancel}>
          ${this.L("discard")}
        </button>
        <button type="button" class="primary" ?disabled=${!this.dirty||this.busy} @click=${this.save}>
          ${this.busy?this.L("saving"):this.L("save")}
        </button>
      </div>
    `}otherZones(){let e=this.hass?.states??{};return Object.values(e).filter(i=>i.attributes.luna_zone_id!==void 0&&i.attributes.luna_zone_id!==this.zoneId).map(i=>({id:String(i.attributes.luna_zone_id),name:String(i.attributes.luna_zone_name??i.entity_id)})).sort((i,n)=>i.name.localeCompare(n.name))}toggleZoneTarget(e){let i=new Set(this.zoneTargets);i.has(e)?i.delete(e):i.add(e),this.zoneTargets=i}applyCopyZones(){let e=Mt(this.plan),i=this.copyScope==="both"?e:{[this.copyScope]:e[this.copyScope]};le(this,"schedule-copy",{zoneIds:[...this.zoneTargets],schedules:i}),this.copyingZones=!1,this.zoneTargets=new Set,q("success")}renderCopyZones(){let e=["both","workday","free"];return d`<div class="panel">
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
        ${e.map(i=>d`<button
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
    </div>`}renderCopy(){let e=this.typeName(He(this.kind));return d`<div class="panel">
      <div class="hint">${this.L("copy_confirm",{from:this.typeName(this.kind),to:e})}</div>
      <div class="row end">
        <button type="button" class="ghost" @click=${()=>this.copying=!1}>${this.L("cancel")}</button>
        <button type="button" class="primary" @click=${this.applyCopy}>${this.L("copy")}</button>
      </div>
    </div>`}renderPanel(e){if(this.selected==="carry")return d`<div class="panel">
        <div class="hint">
          ${e!==void 0?this.L("carry_hint",{value:this.fmt(e)}):this.L("empty_hint")}
        </div>
        <div class="row end">
          <button type="button" class="primary" @click=${this.addAtMidnight}>${this.L("add_midnight")}</button>
        </div>
      </div>`;if(typeof this.selected!="number")return d`<div class="panel muted">
        <div class="hint">${this.blocks.length?this.L("select_hint"):this.L("empty_hint")}</div>
      </div>`;let i=this.selected,n=this.blocks[i],o=Re(this.blocks,i),[r,l]=It(this.blocks,i),a=i+1>=this.blocks.length,c=typeof n.value=="number"?n.value:void 0;return d`<div class="panel">
      <div class="row times">
        <label>
          <span>${this.L("from")}</span>
          <input
            type="time"
            step="900"
            .value=${Y(n.start)}
            min=${Y(r)}
            max=${Y(l)}
            @change=${p=>this.setStartFromInput(i,p.target.value)}
          />
        </label>
        <label>
          <span>${this.L("to")}</span>
          ${a?d`<span class="fixed">${this.L("next_block")}</span>`:d`<input
                type="time"
                step="900"
                .value=${Y(o)}
                @change=${p=>this.setEndFromInput(i,p.target.value)}
              />`}
        </label>
      </div>

      <div class="values" role="radiogroup" aria-label=${this.L("action")}>
        <button
          type="button"
          role="radio"
          class="value ${n.value==="off"?"active":""}"
          aria-checked=${n.value==="off"?"true":"false"}
          @click=${()=>this.setValue("off")}
        >
          <ha-icon icon="mdi:power"></ha-icon>${this.L("off")}
        </button>
        <div class="value temp ${c!==void 0?"active":""}">
          <button type="button" aria-label=${this.L("lower")} ?disabled=${c!==void 0&&c<=Ct} @click=${()=>this.stepTemp(-1)}>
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
          <button type="button" aria-label=${this.L("raise")} ?disabled=${c!==void 0&&c>=Et} @click=${()=>this.stepTemp(1)}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>
        <button
          type="button"
          role="radio"
          class="value ${n.value==="max"?"active max":""}"
          aria-checked=${n.value==="max"?"true":"false"}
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
    </div>`}};M.styles=O`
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
      background: ${ei};
      color: #fff;
    }
    .value.temp {
      padding: 0;
      display: grid;
      grid-template-columns: 40px 1fr 40px;
      cursor: default;
    }
    .value.temp.active {
      background: ${ti};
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
  `,y([B({attribute:!1})],M.prototype,"hass",2),y([B({attribute:!1})],M.prototype,"data",2),y([B({type:Boolean})],M.prototype,"busy",2),y([B({attribute:!1})],M.prototype,"error",2),y([B({attribute:!1})],M.prototype,"zoneId",2),y([_()],M.prototype,"plan",2),y([_()],M.prototype,"original",2),y([_()],M.prototype,"kind",2),y([_()],M.prototype,"selected",2),y([_()],M.prototype,"copying",2),y([_()],M.prototype,"copyingZones",2),y([_()],M.prototype,"zoneTargets",2),y([_()],M.prototype,"copyScope",2),y([_()],M.prototype,"dragging",2),y([_()],M.prototype,"barWidth",2);var ii="0.7.1";function de(s,t){customElements.get(s)||customElements.define(s,t)}de("luna-zone-card",ce);de("luna-zone-compact-card",fe);de("luna-badge-card",Ye);de("luna-boost-badge",Je);de("luna-overview-card",G);de("luna-status-card",ge);de("luna-schedule-editor",M);de("luna-zone-dialog",W);function oi(){let s=!1,t=()=>{if(s)return;let i=document.querySelector("home-assistant")?.hass;i?.connection&&(s=!0,window.clearInterval(e),i.connection.subscribeMessage(n=>{n.entity_id&&document.visibilityState==="visible"&&F(n.entity_id)},{type:"luna_climate/subscribe_ui"}).catch(()=>{}))},e=window.setInterval(t,1e3);t()}oi();var tt=window;tt.customCards=tt.customCards??[];for(let s of[{type:"luna-zone-card",name:"Luna zone",description:"Dial, schedule strip and boost buttons for one Luna Climate zone.",preview:!0},{type:"luna-zone-compact-card",name:"Luna zone (compact)",description:"Mode, temperature and humidity over the schedule strip, without the dial.",preview:!0},{type:"luna-overview-card",name:"Luna overview",description:"Every zone on one card: a temperature chart for the day, and each zone's stats, schedule and heating hours.",preview:!0},{type:"luna-status-card",name:"Luna status",description:"Whether the heating does what it should: problems per zone, what is active right now, and the house's averages.",preview:!0},{type:"luna-boost-badge",name:"Luna boost badge",description:"Compact pill for a Luna zone. Tap to boost, tap again to cancel.",preview:!0},{type:"luna-badge-card",name:"Luna badge",description:"General-purpose pill for any entity, with templates, a progress ring and an indicator dot.",preview:!0}])tt.customCards.some(t=>t.type===s.type)||tt.customCards.push(s);console.info(`%c LUNA CLIMATE %c ${ii} `,"background:#ff8100;color:#111;font-weight:700","color:#ff8100");
