import{a as p}from"./chunk-LSU7D3WQ.js";import{a as l}from"./chunk-6BY7ZE45.js";import{a as d}from"./chunk-GWOQBSS3.js";import{b as m}from"./chunk-B3RCJJNG.js";import{b as a}from"./chunk-T4C43FOO.js";import{a as n}from"./chunk-AWIVEZFY.js";import{a as e}from"./chunk-7YUDGJCN.js";import{a as o}from"./chunk-TSGELY7A.js";import{f as r,l as i}from"./chunk-V3TG64QR.js";var t=class extends p(o(a(n(m(i))))){static get is(){return"vaadin-date-picker-overlay"}static get styles(){return[d,l]}render(){return r`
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
