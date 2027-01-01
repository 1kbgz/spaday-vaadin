import{a as i}from"./chunk-CZ5XUZJJ.js";import{b as t}from"./chunk-5G3K6R3U.js";import{i as s}from"./chunk-V3TG64QR.js";var e=class extends i{#e;#s;update(r,[l]){return this.#s||(this.#e=l,this.#s=r.element,this.#e._detailsCellResizeObserver.observe(this.#s),this.#e._frozenCellsChanged()),s}disconnected(){this.#e._detailsCellResizeObserver.unobserve(this.#s),this.#e._frozenCellsChanged()}},d=t(e);export{d as a};
/*! Bundled license information:

@vaadin/grid/src/directives/details-cell-directive.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
