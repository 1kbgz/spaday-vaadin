var n=a=>class extends a{static get properties(){return{detailsOpenedItems:{type:Array,value:()=>[],sync:!0},rowDetailsRenderer:{type:Function,sync:!0},__detailsOpenedKeys:{type:Object,computed:"__computeDetailsOpenedKeys(itemIdPath, detailsOpenedItems)"}}}static get observers(){return["_detailsOpenedItemsChanged(detailsOpenedItems, rowDetailsRenderer, itemIdPath)","_rowDetailsRendererChanged(rowDetailsRenderer)"]}ready(){super.ready(),this._detailsCellResizeObserver=new ResizeObserver(e=>{e.forEach(({target:t})=>{this._updateDetailsCellHeight(t.parentElement)})})}_rowDetailsRendererChanged(e){this._columnTree&&this._getRenderedRows().forEach(t=>{(!!t.querySelector(".details-cell")!==!!e||t.hasAttribute("details-opened"))&&this.__updateRow(t)})}_detailsOpenedItemsChanged(e,t){this._getRenderedRows().forEach(s=>{s.hasAttribute("details-opened")!==!!(t&&this._isDetailsOpened(s._item))&&this.__updateRow(s)})}_updateDetailsCellHeight(e){this.__updateDetailsRowPadding(e),requestAnimationFrame(()=>this.__updateDetailsRowPadding(e))}__updateDetailsRowPadding(e){let t=e.querySelector(".details-cell");!t||t.hidden?e.style.removeProperty("padding-bottom"):e.style.setProperty("padding-bottom",`${t.offsetHeight}px`)}_isDetailsOpened(e){return this.__detailsOpenedKeys?.has(this.getItemId(e))}__computeDetailsOpenedKeys(e,t){let s=t||[],i=new Set;return s.forEach(d=>{i.add(this.getItemId(d))}),i}openItemDetails(e){this._isDetailsOpened(e)||(this.detailsOpenedItems=[...this.detailsOpenedItems,e])}closeItemDetails(e){this._isDetailsOpened(e)&&(this.detailsOpenedItems=this.detailsOpenedItems.filter(t=>!this._itemsEqual(t,e)))}};export{n as a};
/*! Bundled license information:

@vaadin/grid/src/vaadin-grid-row-details-mixin.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
