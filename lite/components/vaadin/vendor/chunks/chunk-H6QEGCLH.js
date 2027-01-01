import{a as v,b as x,c as B}from"./chunk-DNMMVKWX.js";import{a as k}from"./chunk-MP7E3W53.js";import{a as G}from"./chunk-QPUDVZW3.js";import{b as E}from"./chunk-BRFKSRTS.js";import{a as L}from"./chunk-WQWSUKJP.js";import{a as w}from"./chunk-AQTKTUYC.js";import{a as u,b as C}from"./chunk-CME2454I.js";import{a as R}from"./chunk-IFGP4HAJ.js";import{b as T}from"./chunk-EN7TJJQD.js";import{f as h,h as P,i as $,k as m}from"./chunk-V3TG64QR.js";import{a as g}from"./chunk-HDJ52TUL.js";import{d as y}from"./chunk-LD722VAV.js";var te=H=>class extends H{__createBodyRow(){let e=document.createDocumentFragment();m(this.#e(),e,{host:this});let t=e.firstElementChild;return t.__id=T(),t.__renderRoot=e,t}__scheduleRenderBody(){this.__renderBodyDebouncer=g.debounce(this.__renderBodyDebouncer,y,()=>{this.__renderBody()})}__renderBody(){this.__renderBodyDebouncer?.cancel(),[...this.$.items.children].forEach(e=>{this.__renderBodyRow(e)})}__renderBodyRow(e){let t=this.#t(e);m(this.#e(t),e.__renderRoot,{host:this});let d=[...e.children];d.forEach(r=>{r.__parentRow=e}),e.__cells=d.filter(r=>r.classList.contains("body-cell"))}__scheduleRenderSizer(){this.__renderSizerDebouncer=g.debounce(this.__renderSizerDebouncer,y,()=>{this.__renderSizer()})}__renderSizer(){this.__renderSizerDebouncer?.cancel(),m(this.#r(),this.$.sizer,{host:this})}#t(e){let t=this._columnTree.at(-1).toSorted((o,c)=>o._order-c._order),d=t.filter(o=>!o.hidden),{index:r}=e,n=this.__getRowModel(e),i=!!n.expanded,s=!!this.__isRowExpandable(e),a=n.level>0||i||s;return{rowId:e.__id,item:this.__getRowItem(e),model:n,ariaRowIndex:r===void 0?void 0:r+this.__a11yGetHeaderRowCount(this._columnTree)+1,ariaLevel:a?n.level+1:void 0,isFirstRow:r===0,isLastRow:r===this._flatSize-1,isOddRow:r%2===1,isEvenRow:r%2===0,isExpanded:i,isCollapsed:s,isSelected:!!n.selected,isNonselectable:this.__isItemSelectable(n.item)===!1,isDetailsOpened:!!n.detailsOpened,cells:t.map(o=>({column:o,isFirstCell:o===d.at(0),isLastCell:o===d.at(-1)}))}}#e=({rowId:e,item:t,model:d,ariaRowIndex:r,ariaLevel:n,isFirstRow:i,isLastRow:s,isOddRow:a,isEvenRow:o,isExpanded:c,isCollapsed:f,isSelected:p,isNonselectable:b,isDetailsOpened:_,cells:I}={})=>{let D={"first-row":i,"last-row":s,"odd-row":a,"even-row":o,"expanded-row":c,"collapsed-row":f,"selected-row":p,"nonselectable-row":b,"details-opened-row":_};return h`
        <tr
          role="row"
          tabindex="-1"
          part="row body-row${u(D)}"
          class="row body-row${x(D)}"
          aria-rowindex="${R(r)}"
          aria-level="${R(n)}"
          ?first="${i}"
          ?last="${s}"
          ?odd="${a}"
          ?even="${o}"
          ?expanded="${c}"
          ?collapsed="${f}"
          ?selected="${p}"
          ?nonselectable="${b}"
          ?details-opened="${_}"
          ?loading="${!t}"
          ${L()}
        >
          ${B(I??[],({column:l})=>l._id,({column:l,isFirstCell:M,isLastCell:z})=>{if(l.hidden||l._bodyContentHidden)return v($);let S={"first-column-cell":M,"last-column-cell":z,"first-row-cell":i,"last-row-cell":s,"odd-row-cell":a,"even-row-cell":o,"expanded-row-cell":c,"collapsed-row-cell":f,"selected-row-cell":p,"nonselectable-row-cell":b,"details-opened-row-cell":_,"loading-row-cell":!t},A=t?C(this.cellPartNameGenerator?.(l,d)):{};return v(h`
                <td
                  role="${l.rowHeader?"rowheader":"gridcell"}"
                  part="cell body-cell${u({...S,...A})}"
                  class="cell body-cell${x(S)}"
                  ?first-column="${M}"
                  ?last-column="${z}"
                  tabindex="${l._focusButtonMode?$:"-1"}"
                  aria-controls="${this.rowDetailsRenderer?`vaadin-grid-details-cell-${e}`:$}"
                  @keydown="${this.__onCellKeyDown}"
                  @mousedown="${this.__onCellMouseDown}"
                  @mouseenter="${this.__onCellMouseEnter}"
                  @mouseleave="${this.__onCellMouseLeave}"
                  ${E(this,l)}
                >
                  ${w(this,`vaadin-grid-body-cell-content-${e}-${l._id}`,{textAlign:l.textAlign,focusButton:l._focusButtonMode})}
                </td>
              `)})}
          ${this.rowDetailsRenderer?h`
                  <td
                    id="vaadin-grid-details-cell-${e}"
                    role="gridcell"
                    part="cell details-cell${u(t?C(this.cellPartNameGenerator?.(void 0,d)):{})}"
                    class="cell details-cell"
                    tabindex="-1"
                    frozen
                    ?hidden="${!_}"
                    ._renderer="${_?this.rowDetailsRenderer:P}"
                    @keydown="${this.__onCellKeyDown}"
                    @mousedown="${this.__onCellMouseDown}"
                    @mouseenter="${this.__onCellMouseEnter}"
                    @mouseleave="${this.__onCellMouseLeave}"
                    ${k(this)}
                  >
                    ${w(this,`vaadin-grid-details-cell-content-${e}`)}
                  </td>
                `:$}
        </tr>
      `};#r=()=>B(this._getColumnsInOrder(),e=>e._id,e=>h`
          <td part="cell body-cell" class="cell body-cell" ${G(e)}>
            ${w(this,`vaadin-grid-sizer-cell-content-${e._id}`)}
          </td>
        `)};export{te as a};
/*! Bundled license information:

@vaadin/grid/src/vaadin-grid-body-rendering-mixin.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
