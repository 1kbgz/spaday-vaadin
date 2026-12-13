import{a as l}from"./chunk-D6X6W4HS.js";import{a as p}from"./chunk-5CEOYT4D.js";import{b as s}from"./chunk-B3RCJJNG.js";import{b as a}from"./chunk-T4C43FOO.js";import{a as n}from"./chunk-AWIVEZFY.js";import{a as o}from"./chunk-7YUDGJCN.js";import{a as m}from"./chunk-TSGELY7A.js";import{f as i,l as r}from"./chunk-V3TG64QR.js";var t=class extends l(a(m(n(s(r))))){static get is(){return"vaadin-select-item"}static get styles(){return p}static get properties(){return{role:{type:String,value:"option",reflectToAttribute:!0}}}render(){return i`
      <span part="checkmark" aria-hidden="true"></span>
      <div part="content">
        <slot></slot>
      </div>
    `}updated(e){super.updated(e),e.has("selected")&&this.setAttribute("aria-selected",this.selected)}};o(t);export{t as a};
/*! Bundled license information:

@vaadin/select/src/vaadin-select-item.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
