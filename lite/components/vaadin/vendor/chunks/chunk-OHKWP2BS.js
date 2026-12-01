import{a as p}from"./chunk-JXUUABDK.js";import{a as l}from"./chunk-FMWTG4HN.js";import{a as d}from"./chunk-IRK6NYCW.js";import{b as m}from"./chunk-EIT3GKHY.js";import{b as a}from"./chunk-PXMKPC5H.js";import{a as n}from"./chunk-C7BDU7FA.js";import{a as e}from"./chunk-SRLFN4RN.js";import{a as o}from"./chunk-MFA2MYCB.js";import{f as r,l as i}from"./chunk-V3TG64QR.js";var t=class extends p(o(a(n(m(i))))){static get is(){return"vaadin-date-picker-overlay"}static get styles(){return[d,l]}render(){return r`
      <div id="backdrop" part="backdrop" ?hidden="${!this.withBackdrop}"></div>
      <div part="overlay" id="overlay">
        <div part="content" id="content">
          <slot></slot>
        </div>
      </div>
    `}get _contentRoot(){return this.owner._overlayContent}};e(t);
/*! Bundled license information:

@vaadin/date-picker/src/vaadin-date-picker-overlay.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
