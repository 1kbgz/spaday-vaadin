import{a}from"./chunk-IBNADI5L.js";import{a as p}from"./chunk-57GIQHBL.js";import{a as e}from"./chunk-XUMJOHP2.js";import{b as s}from"./chunk-B3RCJJNG.js";import{b as n}from"./chunk-T4C43FOO.js";import{a as l}from"./chunk-AWIVEZFY.js";import{a as o}from"./chunk-7YUDGJCN.js";import{f as r,l as i}from"./chunk-V3TG64QR.js";var t=class extends p(e(n(l(s(i))))){static get is(){return"vaadin-tabs"}static get styles(){return a}render(){return r`
      <div
        @pointerdown="${this._startScrollBack}"
        @pointerup="${this._stopScroll}"
        @pointerleave="${this._stopScroll}"
        @pointercancel="${this._stopScroll}"
        @click="${this._scrollBack}"
        part="back-button"
        aria-hidden="true"
      ></div>

      <div id="scroll" part="tabs" tabindex="-1">
        <slot></slot>
      </div>

      <div
        @pointerdown="${this._startScrollForward}"
        @pointerup="${this._stopScroll}"
        @pointerleave="${this._stopScroll}"
        @pointercancel="${this._stopScroll}"
        @click="${this._scrollForward}"
        part="forward-button"
        aria-hidden="true"
      ></div>
    `}};o(t);export{t as a};
/*! Bundled license information:

@vaadin/tabs/src/vaadin-tabs.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
