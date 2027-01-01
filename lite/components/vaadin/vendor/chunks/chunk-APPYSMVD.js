import{a as p}from"./chunk-MOIOAFBY.js";import{a as d}from"./chunk-ODL4LZP3.js";import{b as n}from"./chunk-OWAQEEHY.js";import{b as a}from"./chunk-AQ752E72.js";import{a as s}from"./chunk-XW7ANO7K.js";import{a as o}from"./chunk-K2EOTJ5K.js";import{a as m}from"./chunk-SRUDKXWW.js";import{f as i,l as r}from"./chunk-V3TG64QR.js";var t=class extends p(a(m(s(n(r))))){static get is(){return"vaadin-item"}static get styles(){return d}render(){return i`
      <span part="checkmark" aria-hidden="true"></span>
      <div part="content">
        <slot></slot>
      </div>
    `}ready(){super.ready(),this.setAttribute("role","option")}updated(e){super.updated(e),e.has("selected")&&this.setAttribute("aria-selected",this.selected)}};o(t);export{t as a};
/*! Bundled license information:

@vaadin/item/src/vaadin-item.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
