import{a as c}from"./chunk-CZ5XUZJJ.js";import{b as l}from"./chunk-5G3K6R3U.js";import{i as r}from"./chunk-V3TG64QR.js";var i=class extends c{#t;#e;update(e,[t,s]){return this.#e||(this.#t=t,this.#e=e.element,this.#e._column=s,this.register(s,this.#e)),r}disconnected(){let e=this.#e._column;this.#t._columnTree.at(-1).includes(e)||this.unregister(e,this.#e)}register(e,t){e._cells=[...e._cells??[],t]}unregister(e,t){e._cells=e._cells.filter(s=>s!==t)}},d=l(i);export{i as a,d as b};
/*! Bundled license information:

@vaadin/grid/src/directives/body-cell-directive.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
