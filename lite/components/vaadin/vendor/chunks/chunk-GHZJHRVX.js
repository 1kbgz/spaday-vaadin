import{a as d}from"./chunk-Y3HFCB4G.js";import{a as n}from"./chunk-TYKXAOFA.js";import{a as o}from"./chunk-PAQFJFIN.js";import{b as s}from"./chunk-RGIQNS7E.js";import{b as a}from"./chunk-ZO24EHHZ.js";import{a as l}from"./chunk-72WOB5WF.js";import{a as r}from"./chunk-N7G7UUV5.js";import{a as m}from"./chunk-TIWOVW4X.js";import{f as e,l as i}from"./chunk-V3TG64QR.js";var t=class extends d(o(a(l(s(i))))){static get is(){return"vaadin-checkbox"}static get styles(){return m}static get properties(){return{indeterminate:{type:Boolean,notify:!0,value:!1,reflectToAttribute:!0}}}static get delegateProps(){return[...super.delegateProps,"indeterminate"]}render(){return e`
      <div class="vaadin-checkbox-container">
        <div part="checkbox" aria-hidden="true"></div>
        <slot name="input"></slot>
        <div part="label">
          <slot name="label"></slot>
          <div part="required-indicator" @click="${this._onRequiredIndicatorClick}"></div>
        </div>
        <div part="helper-text">
          <slot name="helper"></slot>
        </div>
        <div part="error-message">
          <slot name="error-message"></slot>
        </div>
      </div>
      <slot name="tooltip"></slot>
    `}ready(){super.ready(),this._tooltipController=new n(this),this._tooltipController.setAriaTarget(this.inputElement),this.addController(this._tooltipController)}_toggleChecked(p){this.indeterminate&&(this.indeterminate=!1),super._toggleChecked(p)}};r(t);export{t as a};
/*! Bundled license information:

@vaadin/checkbox/src/vaadin-checkbox.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
