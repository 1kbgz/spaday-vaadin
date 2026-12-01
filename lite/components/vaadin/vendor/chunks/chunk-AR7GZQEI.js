import{g as i}from"./chunk-D3CHUPG2.js";import{a as s,b as a,c}from"./chunk-5G3K6R3U.js";import{g as r,h as o}from"./chunk-V3TG64QR.js";var l=a(class extends c{constructor(e){if(super(e),e.type!==s.CHILD)throw Error("templateContent can only be used in child bindings")}render(e){return this.vt===e?o:(this.vt=e,document.importNode(e.content,!0))}});var d="http://www.w3.org/2000/svg",m=new Set(["svg","g","defs","symbol","use","switch","title","desc","path","rect","circle","ellipse","line","polyline","polygon","text","tspan","textPath","linearGradient","radialGradient","stop","clipPath","mask","pattern","marker","filter","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","animate","animateTransform"]),u=new Set(["d","fill","opacity","r","stroke","stroke-dasharray","stroke-dashoffset","transform"]),h=/(?:url|src)\s*\((?!\s*['"]?#)|image-set|cross-fade|\bimage\s*\(|element\s*\(/iu;function g(e){return e.namespaceURI!==d||!m.has(e.localName)?!1:!e.localName.startsWith("animate")||u.has(e.getAttribute("attributeName"))}function S({name:e,value:t}){return e.startsWith("on")||e.includes(":")&&e!=="xlink:href"?!1:e==="href"||e==="xlink:href"?t.startsWith("#"):!t.includes("\\")&&!h.test(t)}function v(e){e.querySelectorAll("*").forEach(t=>{if(!g(t)){t.remove();return}[...t.attributes].forEach(n=>{S(n)||t.removeAttribute(n.name)})})}function E(){let e=document.createElement("style");e.textContent=`
    .vaadin-icon-test-element {
      container-type: size;
      height: 2px;
      visibility: hidden;
      position: fixed;
    }

    .vaadin-icon-test-element::before {
      content: '';
      display: block;
      height: 100cqh;
    `;let t=document.createElement("div");t.classList.add("vaadin-icon-test-element");let n=document.createElement("div");n.attachShadow({mode:"open"}),n.shadowRoot.innerHTML="<slot></slot>",n.append(t.cloneNode()),document.body.append(e,t,n);let f=[...document.querySelectorAll(".vaadin-icon-test-element")].find(p=>getComputedStyle(p,"::before").height!=="2px");return e.remove(),t.remove(),n.remove(),!f}function L(){return CSS.supports("container-type: inline-size")?i?!E():!1:!0}function M(e){let t=document.createElement("template");t.innerHTML=e;let n=t.content.querySelector("svg");return n?(v(n),t.content.replaceChildren(...n.childNodes),{svg:r`${l(t)}`,svgElement:n}):null}export{E as a,L as b,M as c};
/*! Bundled license information:

lit-html/directives/template-content.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@vaadin/icon/src/vaadin-icon-helpers.js:
  (**
   * @license
   * Copyright (c) 2021 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
