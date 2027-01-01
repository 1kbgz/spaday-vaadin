import"../../../../chunks/chunk-CY3MEBFR.js";import{a as s,b as i,c as l}from"../../../../chunks/chunk-5G3K6R3U.js";import{h as o,k as n}from"../../../../chunks/chunk-V3TG64QR.js";var r=class extends l{#e=null;constructor(e){if(super(e),e.type!==s.ELEMENT)throw new Error("`slotContent()` can only be used as an element expression of a `<slot>`.")}render(e){return o}update(e,[a]){if(e.element.localName!=="slot")throw new Error("`slotContent()` can only be used as an element expression of a `<slot>`.");let t=e.options?.host;if(!t)throw new Error("`slotContent()` requires the template to be rendered with the `host` option.");return this.#e?.parentNode!==t&&(this.#e=document.createComment(""),t.appendChild(this.#e)),n(a,t,{host:t,renderBefore:this.#e}),o}},p=i(r);export{p as slotContent};
/*! Bundled license information:

@vaadin/component-base/src/directives/slot-content.js:
  (**
   * @license
   * Copyright (c) 2026 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
