import{d as l}from"./chunk-X4PTF33L.js";var c=i=>i.offsetParent&&!i.part.contains("body-cell")&&l(i)&&getComputedStyle(i).visibility!=="hidden",o=(i,n)=>{let t=i.composedPath();return t.slice(0,t.indexOf(n)).some(e=>e.popover)},r=i=>class extends i{static get properties(){return{activeItem:{type:Object,notify:!0,value:null,sync:!0}}}ready(){super.ready(),this.$.scroller.addEventListener("click",this._onClick.bind(this)),this.addEventListener("cell-activate",this._activateItem.bind(this)),this.addEventListener("row-activate",this._activateItem.bind(this))}_activateItem(t){let e=t.detail.model,s=e?e.item:null;s&&(this.activeItem=this._itemsEqual(this.activeItem,s)?null:s)}_shouldPreventCellActivationOnClick(t){let{cell:e}=this._getGridEventLocation(t);return t.defaultPrevented||t.skipCellActivate||!e||e.part.contains("details-cell")||e===this.$.emptystatecell||e._content.matches(":focus-within")||this._isFocusable(t.target)||t.target instanceof HTMLLabelElement||o(t,e)}_onClick(t){if(this._shouldPreventCellActivationOnClick(t))return;let{cell:e}=this._getGridEventLocation(t);e&&this.dispatchEvent(new CustomEvent("cell-activate",{detail:{model:this.__getRowModel(e.parentElement)}}))}_isFocusable(t){return c(t)}};export{c as a,r as b};
/*! Bundled license information:

@vaadin/grid/src/vaadin-grid-active-item-mixin.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
