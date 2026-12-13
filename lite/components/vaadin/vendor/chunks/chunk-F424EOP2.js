import{a}from"./chunk-G4MGPJD5.js";import{a as p}from"./chunk-FCB2TAZR.js";import{a as e}from"./chunk-PAQFJFIN.js";import{b as s}from"./chunk-RGIQNS7E.js";import{b as n}from"./chunk-ZO24EHHZ.js";import{a as l}from"./chunk-72WOB5WF.js";import{a as o}from"./chunk-N7G7UUV5.js";import{f as r,l as i}from"./chunk-V3TG64QR.js";var t=class extends p(e(n(l(s(i))))){static get is(){return"vaadin-tabs"}static get styles(){return a}render(){return r`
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
