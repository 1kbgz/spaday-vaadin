import{a as c}from"./chunk-RP2BZ22Z.js";import{a}from"./chunk-O3PHE2F7.js";import{a as m}from"./chunk-TYKXAOFA.js";import{a as l}from"./chunk-PAQFJFIN.js";import{b as s}from"./chunk-RGIQNS7E.js";import{b as p}from"./chunk-ZO24EHHZ.js";import{a as n}from"./chunk-72WOB5WF.js";import{a as e}from"./chunk-N7G7UUV5.js";import{f as i,l as r}from"./chunk-V3TG64QR.js";var t=class extends a(p(l(n(s(r))))){static get is(){return"vaadin-tab"}static get styles(){return c}render(){return i`
      <slot></slot>
      <slot name="tooltip"></slot>
    `}ready(){super.ready(),this.setAttribute("role","tab"),this._tooltipController=new m(this),this.addController(this._tooltipController)}_onKeyUp(f){let h=this.hasAttribute("active");if(super._onKeyUp(f),h){let o=this.querySelector("a");o&&o.click()}}};e(t);export{t as a};
/*! Bundled license information:

@vaadin/tabs/src/vaadin-tab.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
