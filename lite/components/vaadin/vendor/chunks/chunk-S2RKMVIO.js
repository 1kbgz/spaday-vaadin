import{a as d}from"./chunk-VQIBAT5S.js";import{a as n}from"./chunk-YC5YW5OS.js";import{a as o}from"./chunk-FLJMO3DA.js";import{b as s}from"./chunk-EIT3GKHY.js";import{b as a}from"./chunk-PXMKPC5H.js";import{a as l}from"./chunk-C7BDU7FA.js";import{a as r}from"./chunk-SRLFN4RN.js";import{a as m}from"./chunk-RDLRTPNS.js";import{f as e,l as i}from"./chunk-V3TG64QR.js";var t=class extends d(o(a(l(s(i))))){static get is(){return"vaadin-checkbox"}static get styles(){return m}static get properties(){return{indeterminate:{type:Boolean,notify:!0,value:!1,reflectToAttribute:!0}}}static get delegateProps(){return[...super.delegateProps,"indeterminate"]}render(){return e`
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
