import{a as n}from"./chunk-CZ5XUZJJ.js";import{b as i}from"./chunk-5G3K6R3U.js";import{f as h,h as v,i as c}from"./chunk-V3TG64QR.js";var r=new WeakMap,m=i(class extends n{render(s){return c}update(s,[e]){let t=e!==this.G;return t&&this.rt(void 0),(t||this.lt!==this.ct)&&(this.G=e,this.ht=s.options?.host,this.rt(this.ct=s.element)),c}rt(s){if(this.G!==void 0)if(this.isConnected||(s=void 0),typeof this.G=="function"){let e=this.ht??globalThis,t=r.get(e);t===void 0&&(t=new WeakMap,r.set(e,t)),t.get(this.G)!==void 0&&this.G.call(this.ht,void 0),t.set(this.G,s),s!==void 0&&this.G.call(this.ht,s)}else this.G.value=s}get lt(){return typeof this.G=="function"?r.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var d=class extends n{#t;#e;#s=e=>{e&&(this.#t._focusButton=e,this.#t.focus=t=>e.focus(t))};update(e,[t,o,{textAlign:l,focusButton:a}={}]){let f=[t,o,l,a];if(this.#e?.every((u,G)=>u===f[G])&&this.#t._content.parentNode===t)return v;this.#e=f,this.#t=e.parentNode,this.#t._content??=document.createElement("vaadin-grid-cell-content"),this.#t._content.slot=o,this.#t._content.style.textAlign=l??"",t.contains(this.#t._content)||t.appendChild(this.#t._content);let p=h`<slot name="${o}"></slot>`;return a?h`<div role="button" tabindex="-1" ${m(this.#s)}>${p}</div>`:p}disconnected(){this.#t._content?.remove(),this.#e=void 0}},M=i(d);export{M as a};
/*! Bundled license information:

lit-html/directives/ref.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@vaadin/grid/src/directives/cell-content-directive.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
