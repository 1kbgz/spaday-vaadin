import{a as s}from"./chunk-X5NJGHXE.js";import{a as p}from"./chunk-5KO6AKOM.js";import{b as a}from"./chunk-OWAQEEHY.js";import{b as m}from"./chunk-AQ752E72.js";import{a as d}from"./chunk-KYTNPSRY.js";import{a as n}from"./chunk-XW7ANO7K.js";import{a as e}from"./chunk-K2EOTJ5K.js";import{a as o}from"./chunk-SRUDKXWW.js";import{f as t,l as r}from"./chunk-V3TG64QR.js";var i=class extends p(o(m(n(a(r))))){static get is(){return"vaadin-overlay"}static get styles(){return s}render(){return t`
      <div id="backdrop" part="backdrop" ?hidden="${!this.withBackdrop}"></div>
      <div part="overlay" id="overlay" tabindex="0">
        <div part="content" id="content">
          <slot></slot>
        </div>
      </div>
    `}firstUpdated(){super.firstUpdated(),d("`<vaadin-overlay>` is deprecated and will be removed in Vaadin 26. Consider using `OverlayMixin` and `PositionMixin` instead.")}};e(i);export{i as a};
/*! Bundled license information:

@vaadin/overlay/src/vaadin-overlay.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
