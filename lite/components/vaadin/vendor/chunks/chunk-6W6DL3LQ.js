import{a as u}from"./chunk-TCRIIF74.js";import{a as l}from"./chunk-MNIJGGQ3.js";import{b as n}from"./chunk-OWAQEEHY.js";import{b as m}from"./chunk-AQ752E72.js";import{a as d}from"./chunk-XW7ANO7K.js";import{a as h}from"./chunk-K2EOTJ5K.js";import{f as t,i as s,l as o}from"./chunk-V3TG64QR.js";var a=class extends u(m(d(n(o)))){static get is(){return"vaadin-month-calendar"}static get styles(){return l}static get lumoInjector(){return{...super.lumoInjector,includeBaseStyles:!0}}render(){let c=this.__computeWeekDayNames(this.i18n,this.showWeekNumbers),D=this._weeks,r=!this.__computeShowWeekSeparator(this.showWeekNumbers,this.i18n);return t`
      <div part="month-header" id="month-header" aria-hidden="true">${this._getTitle(this.month,this.i18n)}</div>
      <table
        id="monthGrid"
        role="grid"
        aria-labelledby="month-header"
        @touchend="${this._preventDefault}"
        @touchstart="${this._onMonthGridTouchStart}"
      >
        <thead id="weekdays-container">
          <tr role="row" part="weekdays">
            <th part="weekday" aria-hidden="true" ?hidden="${r}"></th>
            ${c.map(i=>t`
                <th role="columnheader" part="weekday" scope="col" abbr="${i.weekDay}" aria-hidden="true">
                  ${i.weekDayShort}
                </th>
              `)}
          </tr>
        </thead>
        <tbody id="days-container">
          ${D.map(i=>t`
              <tr role="row">
                <td part="week-number" aria-hidden="true" ?hidden="${r}">
                  ${this.__computeWeekNumber(i)}
                </td>
                ${i.map(e=>t`
                    <td
                      role="gridcell"
                      part="${this.__computeDatePart(e,this.focusedDate,this.selectedDate,this.minDate,this.maxDate,this.isDateDisabled,this.enteredDate,this.__hasFocus)}"
                      .date="${e}"
                      ?disabled="${this.__isDayDisabled(e,this.minDate,this.maxDate,this.isDateDisabled)}"
                      aria-selected="${this.__computeDayAriaSelected(e,this.selectedDate)}"
                      >${e?t`<div
                              class="date-button"
                              role="button"
                              tabindex="${this.__computeDayTabIndex(e,this.focusedDate)}"
                              aria-label="${this.__computeDayAriaLabel(e)}"
                              aria-disabled="${this.__computeDayAriaDisabled(e,this.minDate,this.maxDate,this.isDateDisabled)}"
                              >${this._getDate(e)}</div
                            >`:s}</td
                    >
                  `)}
              </tr>
            `)}
        </tbody>
      </table>
    `}};h(a);
/*! Bundled license information:

@vaadin/date-picker/src/vaadin-month-calendar.js:
  (**
   * @license
   * Copyright (c) 2016 - 2026 Vaadin Ltd.
   * This program is available under Apache License Version 2.0, available at https://vaadin.com/license/
   *)
*/
