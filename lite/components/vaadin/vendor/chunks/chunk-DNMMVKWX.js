import{b as k,c as A,e as p,f as m,g as y,h as x,i as P,j as E}from"./chunk-DP7LNBZ4.js";import{a as w,b as v,c as g}from"./chunk-5G3K6R3U.js";import{h as T,i as j,k as M}from"./chunk-V3TG64QR.js";var R=t=>A(t)?t._$litType$.h:t.strings,B=v(class extends g{constructor(t){super(t),this.et=new WeakMap}render(t){return[t]}update(t,[r]){let o=k(this.it)?R(this.it):null,s=k(r)?R(r):null;if(o!==null&&(s===null||o!==s)){let e=x(t).pop(),i=this.et.get(o);if(i===void 0){let l=document.createDocumentFragment();i=M(j,l),i.setConnected(!1),this.et.set(o,i)}y(i,[e]),p(i,void 0,e)}if(s!==null){if(o===null||o!==s){let e=this.et.get(s);if(e!==void 0){let i=x(e).pop();E(t),p(t,void 0,i),y(t,[i])}}this.it=r}else this.it=void 0;return this.render(r)}});var q=v(class extends g{constructor(t){if(super(t),t.type!==w.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(r=>t[r]).join(" ")+" "}update(t,[r]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(let s in r)r[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(r)}let o=t.element.classList;for(let s of this.st)s in r||(o.remove(s),this.st.delete(s));for(let s in r){let e=!!r[s];e===this.st.has(s)||this.nt?.has(s)||(e?(o.add(s),this.st.add(s)):(o.remove(s),this.st.delete(s)))}return T}});var I=(t,r,o)=>{let s=new Map;for(let e=r;e<=o;e++)s.set(t[e],e);return s},Y=v(class extends g{constructor(t){if(super(t),t.type!==w.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,r,o){let s;o===void 0?o=r:r!==void 0&&(s=r);let e=[],i=[],l=0;for(let d of t)e[l]=s?s(d,l):l,i[l]=o(d,l),l++;return{values:i,keys:e}}render(t,r,o){return this.dt(t,r,o).values}update(t,[r,o,s]){let e=x(t),{values:i,keys:l}=this.dt(r,o,s);if(!Array.isArray(e))return this.ut=l,i;let d=this.ut??=[],h=[],C,D,n=0,c=e.length-1,a=0,u=i.length-1;for(;n<=c&&a<=u;)if(e[n]===null)n++;else if(e[c]===null)c--;else if(d[n]===l[a])h[a]=m(e[n],i[a]),n++,a++;else if(d[c]===l[u])h[u]=m(e[c],i[u]),c--,u--;else if(d[n]===l[u])h[u]=m(e[n],i[u]),p(t,h[u+1],e[n]),n++,u--;else if(d[c]===l[a])h[a]=m(e[c],i[a]),p(t,e[n],e[c]),c--,a++;else if(C===void 0&&(C=I(l,a,u),D=I(d,n,c)),C.has(d[n]))if(C.has(d[c])){let f=D.get(l[a]),b=f!==void 0?e[f]:null;if(b===null){let V=p(t,e[n]);m(V,i[a]),h[a]=V}else h[a]=m(b,i[a]),p(t,e[n],b),e[f]=null;a++}else P(e[c]),c--;else P(e[n]),n++;for(;a<=u;){let f=p(t,h[u+1]);m(f,i[a]),h[a++]=f}for(;n<=c;){let f=e[n++];f!==null&&P(f)}return this.ut=l,y(t,h),T}});export{B as a,q as b,Y as c};
/*! Bundled license information:

lit-html/directives/cache.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
