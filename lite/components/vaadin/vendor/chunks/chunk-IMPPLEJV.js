import{a as m,b as _,c as C}from"./chunk-DNMMVKWX.js";import{a as x}from"./chunk-AQTKTUYC.js";import{a as p,b}from"./chunk-CME2454I.js";import{a as u}from"./chunk-IFGP4HAJ.js";import{a as E,b as A,c as D}from"./chunk-5G3K6R3U.js";import{f as h,h as P,i as w,k as y}from"./chunk-V3TG64QR.js";import{a as S}from"./chunk-HDJ52TUL.js";import{d as M}from"./chunk-LD722VAV.js";var H="important",F=" !"+H,R=A(class extends D{constructor(i){if(super(i),i.type!==E.ATTRIBUTE||i.name!=="style"||i.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(i){return Object.keys(i).reduce((l,t)=>{let e=i[t];return e==null?l:l+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${e};`},"")}update(i,[l]){let{style:t}=i.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(l)),this.render(l);for(let e of this.ft)l[e]==null&&(this.ft.delete(e),e.includes("-")?t.removeProperty(e):t[e]=null);for(let e in l){let r=l[e];if(r!=null){this.ft.add(e);let s=typeof r=="string"&&r.endsWith(F);e.includes("-")||s?t.setProperty(e,s?r.slice(0,-11):r,s?H:""):t[e]=r}}return P}});function v(i,l,t){return l===t.length-1||i.localName==="vaadin-grid-column-group"}function T(i,l,t){return i.some(e=>e.hidden||!v(e,l,t)?!1:e.headerRenderer?!0:e.header===null?!1:e.path||e.header!==void 0)}function N(i,l,t){return i.some(e=>e.hidden||!v(e,l,t)?!1:e.footerRenderer)}var X=i=>class extends i{__scheduleRenderHeaderFooter(){this.__renderHeaderFooterDebouncer=S.debounce(this.__renderHeaderFooterDebouncer,M,()=>{this.__renderHeaderFooter()})}__renderHeaderFooter(){this.__renderHeaderFooterDebouncer?.cancel();let t=(this._columnTree??[]).map(e=>e.toSorted((r,s)=>r._order-s._order));t.flat().forEach(e=>{e._emptyCells=[]}),this.#t(t),this.#o(t),this._resetKeyboardNavigation(),this.__a11yUpdateGridSize(this._flatSize,this._columnTree,this.__emptyState)}#t(t){let e=this.#e(t,"header");y(e.map(this.#r),this.$.header,{host:this}),this.$.table.toggleAttribute("has-header",!!this.$.header.querySelector("tr:not([hidden])")),this.$.header.querySelectorAll(".header-cell").forEach(r=>{let s=r._column;r.parentElement===this.$.header.lastElementChild||s.localName==="vaadin-grid-column-group"?s._headerCell=r:s._emptyCells.push(r)})}#r=({level:t,cells:e,isLastRow:r,isFirstRow:s,isRowVisible:n})=>{let d={"first-header-row":s,"last-header-row":r};return h`
        <tr
          role="row"
          part="row header-row${p(d)}"
          class="row header-row${_(d)}"
          tabindex="-1"
          ?hidden=${!n}
        >
          ${C(e,({column:o})=>o._id,({column:o,isFirstCell:a,isLastCell:c,isContentCell:$})=>{if(o.hidden)return m(w);let f={"first-header-row-cell":s,"last-header-row-cell":r,"first-column-cell":a,"last-column-cell":c},g=$?b(o.headerPartName):{};return m(h`
                <th
                  role="columnheader"
                  part="cell header-cell${p({...f,...g})}"
                  class="cell header-cell${_(f)}"
                  style="${R({width:o.width,"flex-grow":o.flexGrow})}"
                  ?first-column="${a}"
                  ?last-column="${c}"
                  @keydown="${this.__onCellKeyDown}"
                  @mousedown=${this.__onCellMouseDown}
                  @mouseenter=${this.__onCellMouseEnter}
                  @mouseleave=${this.__onCellMouseLeave}
                  colspan="${u(o._colSpan)}"
                  aria-colspan="${u(o._colSpan)}"
                  tabindex="-1"
                  ._column=${o}
                >
                  ${x(this,`vaadin-grid-header-cell-content-${t}-${o._id}`,{textAlign:o.textAlign})}
                  ${o.resizable?h`<div part="resize-handle" class="resize-handle"></div>`:w}
                </th>
              `)})}
        </tr>
      `};#o(t){let e=this.#e(t,"footer");y(e.map(this.#s),this.$.footer,{host:this}),this.$.table.toggleAttribute("has-footer",!!this.$.footer.querySelector("tr:not([hidden])")),this.$.footer.querySelectorAll(".footer-cell").forEach(r=>{let s=r._column;r.parentElement===this.$.footer.firstElementChild||s.localName==="vaadin-grid-column-group"?s._footerCell=r:s._emptyCells.push(r)})}#s=({level:t,cells:e,isLastRow:r,isFirstRow:s,isRowVisible:n})=>{let d={"first-footer-row":s,"last-footer-row":r};return h`
        <tr
          role="row"
          part="row footer-row${p(d)}"
          class="row footer-row${_(d)}"
          tabindex="-1"
          ?hidden=${!n}
        >
          ${C(e,({column:o})=>o._id,({column:o,isFirstCell:a,isLastCell:c,isContentCell:$})=>{if(o.hidden)return m(w);let f={"first-footer-row-cell":s,"last-footer-row-cell":r,"first-column-cell":a,"last-column-cell":c},g=$?b(o.footerPartName):{};return m(h`
                <td
                  role="gridcell"
                  part="cell footer-cell${p({...f,...g})}"
                  class="cell footer-cell${_(f)}"
                  style="${R({width:o.width,"flex-grow":o.flexGrow})}"
                  ?first-column="${a}"
                  ?last-column="${c}"
                  @keydown="${this.__onCellKeyDown}"
                  @mousedown=${this.__onCellMouseDown}
                  @mouseenter=${this.__onCellMouseEnter}
                  @mouseleave=${this.__onCellMouseLeave}
                  colspan="${u(o._colSpan)}"
                  aria-colspan="${u(o._colSpan)}"
                  tabindex="-1"
                  ._column=${o}
                >
                  ${x(this,`vaadin-grid-footer-cell-content-${t}-${o._id}`,{textAlign:o.textAlign})}
                </td>
              `)})}
        </tr>
      `};#e(t,e){let r=t.map((n,d)=>{let o=n.filter(a=>!a.hidden);return{level:d,cells:n.map(a=>({column:a,isFirstCell:a===o.at(0),isLastCell:a===o.at(-1),isContentCell:v(a,d,t)})),isRowVisible:e==="header"?T(n,d,t):N(n,d,t)}});e==="footer"&&(r=r.toReversed());let s=r.filter(n=>n.isRowVisible);return r.map(n=>({...n,isFirstRow:n===s.at(0),isLastRow:n===s.at(-1)}))}};export{T as a,N as b,X as c};
/*! Bundled license information:

lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@vaadin/grid/src/vaadin-grid-header-footer-rendering-mixin.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
