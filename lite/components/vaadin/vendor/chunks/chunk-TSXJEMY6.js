import{a as d}from"./chunk-IZVSPA26.js";import{a as c}from"./chunk-D6X6W4HS.js";import{a as m}from"./chunk-IPQVQF6Q.js";import{a as s}from"./chunk-XUMJOHP2.js";import{b as a}from"./chunk-B3RCJJNG.js";import{b as p}from"./chunk-T4C43FOO.js";import{a as n}from"./chunk-AWIVEZFY.js";import{a as l}from"./chunk-7YUDGJCN.js";import{f as o,l as r}from"./chunk-V3TG64QR.js";var e=class extends c(p(s(n(a(r))))){static get is(){return"vaadin-tab"}static get styles(){return d}render(){return o`
      <slot></slot>
      <slot name="tooltip"></slot>
    `}ready(){super.ready(),this.setAttribute("role","tab"),this._tooltipController=new m(this),this.addController(this._tooltipController)}updated(t){super.updated(t),t.has("selected")&&this.setAttribute("aria-selected",this.selected)}_onKeyUp(t){let h=this.hasAttribute("active");if(super._onKeyUp(t),h){let i=this.querySelector("a");i&&i.click()}}};l(e);export{e as a};
/*! Bundled license information:

@vaadin/tabs/src/vaadin-tab.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
