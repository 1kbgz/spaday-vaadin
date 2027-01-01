import{b as a,c as t}from"./chunk-V3TG64QR.js";var n=(e,r=e)=>t`
  :host {
    position: relative;
    isolation: isolate;
    align-items: baseline;
    column-gap: var(--vaadin-${a(r)}-gap, var(--vaadin-gap-s));
    grid-template: none;
    grid-template-columns: auto 1fr;
    grid-template-rows: repeat(auto-fill, minmax(0, max-content));
    -webkit-tap-highlight-color: transparent;
    --_cursor: var(--vaadin-clickable-cursor);
    --_marker-color: var(--vaadin-${a(r)}-marker-color, var(--vaadin-${a(r)}-background, var(--vaadin-background-color)));
    --_marker-filter: var(--vaadin-${a(r)}-marker-color, saturate(0) invert(1) hue-rotate(180deg) contrast(100) brightness(100));
  }

  :host(:not([has-label], [has-helper], [has-error-message])) {
    column-gap: 0;
  }

  :host([data-form-layout-has-labels-aside]) {
    padding-inline-start: calc(var(--vaadin-form-layout-label-width) + var(--vaadin-form-layout-label-spacing));
  }

  [part='${a(e)}'],
  [part='label'],
  ::slotted(label) {
    grid-row: 1;
  }

  [part='label'],
  ::slotted(label) {
    font-size: var(--vaadin-${a(r)}-label-font-size, var(--vaadin-input-field-label-font-size, inherit));
    line-height: var(--vaadin-${a(r)}-label-line-height, var(--vaadin-input-field-label-line-height, inherit));
    font-weight: var(--vaadin-${a(r)}-label-font-weight, var(--vaadin-input-field-label-font-weight, 500));
    color: var(--vaadin-${a(r)}-label-color, var(--vaadin-input-field-label-color, var(--vaadin-text-color)));
    word-break: break-word;
    cursor: var(--_cursor);
  }

  [part='${a(e)}'] {
    grid-column: 1;
  }

  [part='label'],
  [part='helper-text'],
  [part='error-message'] {
    margin-bottom: 0;
    grid-column: 2;
    width: auto;
    min-width: auto;
  }

  [part='helper-text'],
  [part='error-message'] {
    margin-top: var(--_gap-s);
  }

  [part='helper-text'] {
    grid-row: 2;
  }

  [part='error-message'] {
    grid-row: 3;
  }

  /* Baseline vertical alignment */
  :host::before {
    grid-row: 1;
    grid-column: 1;
    margin: 0;
    padding: 0;
    border: 0;
    height: auto;
  }

  /* visually hidden */
  ::slotted(input) {
    appearance: none;
    cursor: var(--_cursor);
    position: absolute;
    grid-row: 1 / 2;
    grid-column: 1 / 2;
    /* Ensure minimum click target (WCAG) */
    inset-block: min(0px, (100% - 24px) / 2);
    inset-inline: min(0px, (100% - 24px) / 2);
    /* Override 16px from iOS UA stylesheet and CSS resets */
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
  }

  /* Cover the gap next to the label */
  :host([has-label]) ::slotted(input) {
    inset-inline-end: calc(min(0px, (100% - 24px) / 2) - var(--vaadin-${a(r)}-gap, var(--vaadin-gap-s)));
  }

  /* Make the space next to the label clickable */
  [part~='label'] {
    position: static;
    justify-self: start;
  }

  :host([has-label]) ::slotted(label)::after {
    content: '';
    position: absolute;
    grid-row: 1 / 2;
    grid-column: 2 / 3;
    inset: 0;
    z-index: -1;
  }

  /* Cover the full host height when there is nothing below the label */
  :host(:not([has-helper], [has-error-message])) ::slotted(input),
  :host(:not([has-helper], [has-error-message])) ::slotted(label)::after {
    grid-row: auto;
  }

  /* Control container (checkbox, radio button) */
  [part='${a(e)}'] {
    background: var(--vaadin-${a(r)}-background, var(--vaadin-background-color));
    border-color: var(--vaadin-${a(r)}-border-color, var(--vaadin-input-field-border-color, var(--vaadin-border-color)));
    border-radius: var(--vaadin-${a(r)}-border-radius, var(--vaadin-radius-s));
    border-style: var(--_border-style, solid);
    --_border-width: var(--vaadin-${a(r)}-border-width, var(--vaadin-input-field-border-width, 1px));
    border-width: var(--_border-width);
    box-sizing: border-box;
    color: var(--_marker-color);
    height: var(--vaadin-${a(r)}-size, round(1.125em, 2px));
    width: var(--vaadin-${a(r)}-size, round(1.125em, 2px));
    position: relative;
    cursor: var(--_cursor);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :host(:is([checked], [indeterminate])) {
    --vaadin-${a(r)}-background: var(--vaadin-text-color);
    --vaadin-${a(r)}-border-color: transparent;
  }

  :host([readonly]) {
    --vaadin-${a(e)}-background: transparent;
    --vaadin-${a(e)}-border-color: var(--vaadin-border-color);
    --vaadin-${a(e)}-marker-color: var(--vaadin-text-color);
    --_border-style: dashed;
    --_cursor: var(--vaadin-disabled-cursor);

    [part='label'],
    ::slotted(label) {
      cursor: default;
    }
  }

  :host([disabled]) {
    --vaadin-${a(r)}-background: var(--vaadin-input-field-disabled-background, var(--vaadin-background-container-strong));
    --vaadin-${a(r)}-border-color: transparent;
    --vaadin-${a(r)}-marker-color: var(--vaadin-text-color-disabled);
    --_cursor: var(--vaadin-disabled-cursor);
  }

  /* Focus ring */
  :host([focus-ring]) [part='${a(e)}'] {
    outline: var(--vaadin-focus-ring-width) solid var(--vaadin-focus-ring-color);
    outline-offset: calc(var(--_border-width) * -1);
  }

  :host([focus-ring]:is([checked], [indeterminate])) [part='${a(e)}'] {
    outline-offset: 1px;
  }

  :host([readonly][focus-ring]) [part='${a(e)}'] {
    --vaadin-${a(r)}-border-color: transparent;
    outline-offset: calc(var(--_border-width) * -1);
    outline-style: dashed;
  }

  /* Checked indicator (checkmark, dot) */
  [part='${a(e)}']::after {
    content: '\\2003' / '';
    background: currentColor;
    border-radius: inherit;
    display: flex;
    align-items: center;
    filter: var(--_marker-filter);
  }

  :host(:not([checked], [indeterminate])) [part='${a(e)}']::after {
    opacity: 0;
  }

  /* Reverse variant */
  :host([theme~='reverse']) {
    grid-template-columns: 1fr auto;

    &::before {
      display: none;
    }

    [part='label'],
    [part='helper-text'],
    [part='error-message'] {
      grid-column: 1;
    }

    [part='${a(e)}'] {
      grid-column: 2;
    }

    ::slotted(input) {
      grid-column: 2 / 3;
    }

    ::slotted(label)::after {
      grid-column: 1 / 2;
    }
  }

  :host([theme~='reverse'][has-label]) ::slotted(input) {
    inset-inline: calc(min(0px, (100% - 24px) / 2) - var(--vaadin-${a(r)}-gap, var(--vaadin-gap-s))) min(0px, (100% - 24px) / 2);
  }

  :host(:not([has-label])) ::slotted(input) {
    grid-column: 1 / -1;
  }

  @media (forced-colors: active) {
    :host(:is([checked], [indeterminate])) {
      --vaadin-${a(r)}-border-color: CanvasText !important;
    }

    :host(:is([checked], [indeterminate])) [part='${a(e)}'] {
      background: SelectedItem !important;
    }

    :host(:is([checked], [indeterminate])) [part='${a(e)}']::after {
      background: SelectedItemText !important;
    }

    :host([readonly]) [part='${a(e)}']::after {
      background: CanvasText !important;
    }

    :host([disabled]) {
      --vaadin-${a(r)}-border-color: GrayText !important;
    }

    :host([disabled]) [part='${a(e)}']::after {
      background: GrayText !important;
    }
  }
`;export{n as a};
/*! Bundled license information:

@vaadin/field-base/src/styles/checkable-base-styles.js:
  (**
   * @license
   * Copyright (c) 2021 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
