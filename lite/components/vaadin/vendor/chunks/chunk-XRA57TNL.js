import{a as h}from"./chunk-XXPP4ZQJ.js";import{a as m}from"./chunk-H66BRUQU.js";import{a as p}from"./chunk-C7GSUUBC.js";import{a as e}from"./chunk-IFGP4HAJ.js";import{a}from"./chunk-7X54BBPB.js";import{b as l}from"./chunk-OWAQEEHY.js";import{b as d}from"./chunk-AQ752E72.js";import{a as s}from"./chunk-XW7ANO7K.js";import{a as r}from"./chunk-K2EOTJ5K.js";import{f as o,l as n}from"./chunk-V3TG64QR.js";import{b as i}from"./chunk-U3MIW423.js";var t=class extends h(a(d(s(l(n))))){static get is(){return"vaadin-select"}static get styles(){return[p,m]}render(){return o`
      <div class="vaadin-select-container">
        <div part="label" @click="${this._onClick}">
          <slot name="label"></slot>
          <span part="required-indicator" aria-hidden="true" @click="${this.focus}"></span>
        </div>

        <vaadin-input-container
          part="input-field"
          .readonly="${this.readonly}"
          .disabled="${this.disabled}"
          .invalid="${this.invalid}"
          theme="${e(this._theme)}"
          @click="${this._onClick}"
        >
          <slot name="prefix" slot="prefix"></slot>
          <slot name="value"></slot>
          <div
            part="field-button toggle-button"
            slot="suffix"
            aria-hidden="true"
            @mousedown="${this._onToggleMouseDown}"
          ></div>
        </vaadin-input-container>

        <div part="helper-text">
          <slot name="helper"></slot>
        </div>

        <div part="error-message">
          <slot name="error-message"></slot>
        </div>
      </div>

      <vaadin-select-overlay
        id="overlay"
        .owner="${this}"
        .positionTarget="${this._inputContainer}"
        .opened="${this.opened}"
        .withBackdrop="${this._phone}"
        .renderer="${this.__slottedListBox?void 0:this.renderer||this.__defaultRenderer}"
        ?phone="${this._phone}"
        theme="${e(this._theme)}"
        ?no-vertical-overlap="${this.noVerticalOverlap}"
        exportparts="backdrop, overlay, content"
        @opened-changed="${this._onOpenedChanged}"
        @vaadin-overlay-open="${this._onOverlayOpen}"
      >
        <slot name="overlay" @slotchange="${this.__onOverlaySlotChange}"></slot>
      </vaadin-select-overlay>

      <slot name="tooltip"></slot>
    `}_onOpenedChanged(v){this.opened=v.detail.value}_onOverlayOpen(){this._menuElement&&this._menuElement.focus({focusVisible:i()})}};r(t);export{t as a};
/*! Bundled license information:

@vaadin/select/src/vaadin-select.js:
  (**
   * @license
   * Copyright (c) 2017 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
