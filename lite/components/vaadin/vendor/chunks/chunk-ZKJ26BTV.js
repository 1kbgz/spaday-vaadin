import{a as h}from"./chunk-LIICEHA6.js";var g=e=>class extends e{static get properties(){return{_highlightState:{type:Object,value:()=>({type:"none"}),sync:!0}}}get _hasHighlightedItem(){return this._highlightState.type==="item"}get _highlightedItemIndex(){return this._hasHighlightedItem?this._highlightState.index:-1}get _highlightedItem(){return this._hasHighlightedItem?this._dropdownItems?.[this._highlightState.index]:void 0}_highlightNextItem(){let t=this._dropdownItems;t&&this._highlightItemAt(Math.min(t.length-1,this._highlightedItemIndex+1))}_highlightPrevItem(){let t=this._dropdownItems;t&&this._highlightItemAt(this._hasHighlightedItem?Math.max(0,this._highlightState.index-1):t.length-1)}_highlightItem(t){let i=this._dropdownItems;this._highlightItemAt(i?i.indexOf(t):-1)}_highlightItemAt(t){t>-1?this._setHighlightState({type:"item",index:t}):this._clearItemHighlight()}_clearItemHighlight(){this._hasHighlightedItem&&this._clearHighlight()}_clearHighlight(){this._setHighlightState({type:"none"})}_setHighlightState(t){let i=this._highlightState;(t.type!==i.type||t.index!==i.index)&&(this._highlightState=t)}},m=h(g);export{m as a};
/*! Bundled license information:

@vaadin/combo-box/src/vaadin-combo-box-highlight-mixin.js:
  (**
   * @license
   * Copyright (c) 2015 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
