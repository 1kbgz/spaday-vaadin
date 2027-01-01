import{a as c,b as u,c as o}from"./chunk-5G3K6R3U.js";import{h as d}from"./chunk-V3TG64QR.js";var r=class extends o{#t;#e;constructor(e){if(super(e),e.type!==c.ATTRIBUTE||e.name!=="part"||e.strings?.length>2)throw new Error("`partMap()` can only be used in the `part` attribute and must be the only binding in it.")}render(e){return` ${Object.keys(e).filter(s=>e[s]).join(" ")} `}update(e,[s]){if(this.#t===void 0)return this.#t=new Set,e.strings!==void 0&&(this.#e=new Set(e.strings.join(" ").split(/\s/u).filter(t=>t!==""))),Object.keys(s).forEach(t=>{s[t]&&!this.#e?.has(t)&&this.#t.add(t)}),this.render(s);let i=e.element.part;return this.#t.forEach(t=>{Object.hasOwn(s,t)||(i.remove(t),this.#t.delete(t))}),Object.keys(s).forEach(t=>{let n=!!s[t];n!==this.#t.has(t)&&!this.#e?.has(t)&&(n?(i.add(t),this.#t.add(t)):(i.remove(t),this.#t.delete(t)))}),d}},b=u(r);function p(h){return Object.fromEntries((h||"").split(/\s+/u).filter(e=>e!=="").map(e=>[e,!0]))}export{b as a,p as b};
/*! Bundled license information:

@vaadin/component-base/src/directives/part-map.js:
  (**
   * @license
   * Copyright (c) 2026 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
