import{a as s}from"./chunk-ZR6VRWHJ.js";import{a as l}from"./chunk-6WITJIYI.js";import{a}from"./chunk-X5NJGHXE.js";import{b as n}from"./chunk-OWAQEEHY.js";import{b as m}from"./chunk-AQ752E72.js";import{a as d}from"./chunk-XW7ANO7K.js";import{a as o}from"./chunk-K2EOTJ5K.js";import{f as r,l as i}from"./chunk-V3TG64QR.js";var t=class extends s(m(d(n(i)))){static get is(){return"vaadin-select-overlay"}static get styles(){return[a,l]}render(){return r`
      <div id="backdrop" part="backdrop" ?hidden="${!this.withBackdrop}"></div>
      <div part="overlay" id="overlay">
        <div part="content" id="content">
          <slot></slot>
        </div>
      </div>
    `}updated(e){super.updated(e),e.has("renderer")&&this.requestContentUpdate()}};o(t);export{t as a};
/*! Bundled license information:

@vaadin/select/src/vaadin-select-overlay.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
