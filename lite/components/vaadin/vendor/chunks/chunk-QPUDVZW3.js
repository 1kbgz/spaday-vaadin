import{a as c}from"./chunk-CZ5XUZJJ.js";import{b as i}from"./chunk-5G3K6R3U.js";import{i as l}from"./chunk-V3TG64QR.js";var t=class extends c{#e;update(s,[e]){return this.#e||(this.#e=s.element,this.#e._column=e,e._cells=[...e._cells??[],this.#e],e._sizerCell=this.#e),l}disconnected(){let s=this.#e._column;s._cells=s._cells.filter(e=>e!==this.#e),s._sizerCell=null}},h=i(t);export{h as a};
/*! Bundled license information:

@vaadin/grid/src/directives/sizer-cell-directive.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
