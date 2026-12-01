import{a}from"./chunk-2UUROAJY.js";import{a as p}from"./chunk-OVPVDQIM.js";import{a as s}from"./chunk-YC5YW5OS.js";import{a as i}from"./chunk-FLJMO3DA.js";import{b as m}from"./chunk-EIT3GKHY.js";import{b as n}from"./chunk-PXMKPC5H.js";import{a as l}from"./chunk-C7BDU7FA.js";import{a as o}from"./chunk-SRLFN4RN.js";import{f as r,l as e}from"./chunk-V3TG64QR.js";var t=class extends i(a(n(l(m(e))))){static get is(){return"vaadin-list-box"}static get styles(){return p}static get properties(){return{orientation:{readOnly:!0}}}render(){return r`
      <div part="items">
        <slot></slot>
      </div>

      <slot name="tooltip"></slot>
    `}get _scrollerElement(){return this.shadowRoot.querySelector('[part="items"]')}ready(){super.ready(),this.setAttribute("role","listbox"),this._tooltipController=new s(this),this.addController(this._tooltipController)}};o(t);export{t as a};
/*! Bundled license information:

@vaadin/list-box/src/vaadin-list-box.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
