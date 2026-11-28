import{t as vh}from"./chunk-Jwhneo9e.js";import{t as g}from"./chunk-Cyjs-WCz.js";import{$t as Jp,An as jo,B as PA,Bn as xI,Bt as yM,Dn as eE,En as au,Fn as su,In as uD,Nn as mi,On as fD,Pn as sD,Pt as vI,Ut as Ap,Vt as ye,X as Vu,_n as TI,b as zt,c as Fn,cn as Mp,dt as hM,en as Jv,g as Sn,gn as SI,h as Nn,hn as Qp,in as Lc,jn as lv,m as Mn,mn as QE,nt as Y0,qt as DI,s as $t,tn as Kp,u as In,v as bn,wn as _p,y as ot,yt as mW,zn as wI}from"./main-FTFAAJ3N.js";import{n as et}from"./chunk-C65rYhIO.js";function ee(d,_){if(d&1&&(sD(0,`
                    `),mi(1,`option`,41),sD(2),Lc(),sD(3,`
                  `)),d&2){let t=_.$implicit;lv(),_p(`ngValue`,t.id),lv(),Qp(t.name)}}function te(d,_){if(d&1){let t=SI();sD(0,`
              `),mi(1,`div`,38),sD(2,`
                `),mi(3,`select`,39),Jv(),Jp(`ngModelChange`,function(r){let o=su(t).$index,m=xI();return uD(m.selectedGroupingFields()[o],r)||(m.selectedGroupingFields()[o]=r),au(r)}),Ap(`ngModelChange`,function(r){let o=su(t).$index,m=xI();return au(m.onDropdownChange(r,o))}),sD(4,`
                  `),Mp(5,`option`,40),sD(6,`
                  `),TI(7,ee,4,2,null,null,DI),Lc(),sD(9,`
              `),Lc(),sD(10,`
            `)}if(d&2){let t=_.$index,l=xI();lv(3),_p(`name`,fD(`group-field-`,t)),Kp(`ngModel`,l.selectedGroupingFields()[t]),eE(),lv(4),wI(l.columns)}}var ne=1e4;var ce=(()=>{class d{constructor(){this._darkMode=!1,this.durationOrderByCount=!1,this.hideSubTitle=!1,this.processing=!1,this.selectedGroupingFields=jo([``,``,``]),this.excelExportService=new et,this.pdfExportService=new vh,this.textExportService=new g,this.loadData(ne),this.defineGrid()}ngOnInit(){this.defineGrid()}ngOnDestroy(){document.querySelector(`.panel-wm-content`)?.classList.remove(`dark-mode`);let t=document.querySelector(`#demo-container`);t?.dataset&&(t.dataset.bsTheme=`light`)}angularGridReady(t){this.angularGrid=t,this.gridObj=t.slickGrid,this.dataviewObj=t.dataView}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,columnGroup:`Common Factor`,hidden:!0,filterable:!0,sortable:!0,grouping:{getter:`title`,formatter:t=>`Title: ${t.value}  <span class="text-primary">(${t.count} items)</span>`,aggregators:[new Y0.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`duration`,name:`Duration`,field:`duration`,columnGroup:`Common Factor`,sortable:!0,filterable:!0,editor:{model:vI.float,decimal:2,valueStep:1,maxValue:1e4,alwaysSaveOnEnterKey:!0},filter:{model:Vu.slider,operator:`>=`},type:`number`,groupTotalsFormatter:hM.sumTotals,grouping:{getter:`duration`,formatter:t=>`Duration: ${t.value} <span class="text-primary">(${t.count} items)</span>`,comparer:(t,l)=>this.durationOrderByCount?t.count-l.count:yM.numeric(t.value,l.value,ye.asc),aggregators:[new Y0.Sum(`duration`),new Y0.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`start`,name:`Start`,field:`start`,columnGroup:`Period`,sortable:!0,filterable:!0,filter:{model:Vu.compoundDate},formatter:PA.dateIso,editor:{model:vI.date},type:`dateUtc`,outputType:`dateIso`,exportWithFormatter:!0,grouping:{getter:`start`,formatter:t=>`Start: ${t.value}  <span class="text-primary">(${t.count} items)</span>`,aggregators:[new Y0.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`finish`,name:`Finish`,field:`finish`,columnGroup:`Period`,sortable:!0,filterable:!0,filter:{model:Vu.compoundDate},formatter:PA.dateIso,editor:{model:vI.date},type:`dateUtc`,outputType:`dateIso`,exportWithFormatter:!0,grouping:{getter:`finish`,formatter:t=>`Finish: ${t.value} <span class="text-primary">(${t.count} items)</span>`,aggregators:[new Y0.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`cost`,name:`Cost`,field:`cost`,columnGroup:`Analysis`,width:90,sortable:!0,filterable:!0,filter:{model:Vu.compoundInput},formatter:PA.dollar,groupTotalsFormatter:hM.sumTotalsDollar,type:`number`,grouping:{getter:`cost`,formatter:t=>`Cost: ${t.value} <span class="text-primary">(${t.count} items)</span>`,aggregators:[new Y0.Sum(`cost`)],aggregateCollapsed:!0,collapsed:!0}},{id:`percentComplete`,name:`% Complete`,field:`percentComplete`,columnGroup:`Analysis`,formatter:PA.percentCompleteBar,type:`number`,filterable:!0,filter:{model:Vu.compoundSlider},sortable:!0,groupTotalsFormatter:hM.avgTotalsPercentage,grouping:{getter:`percentComplete`,formatter:t=>`% Complete: ${t.value}  <span class="text-primary">(${t.count} items)</span>`,aggregators:[new Y0.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1},params:{groupFormatterPrefix:`<i>Avg</i>: `}},{id:`effortDriven`,name:`Effort-Driven`,field:`effortDriven`,columnGroup:`Analysis`,width:80,minWidth:20,maxWidth:100,cssClass:`cell-effort-driven`,sortable:!0,filterable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Vu.singleSelect},formatter:PA.checkmarkMaterial,grouping:{getter:`effortDriven`,formatter:t=>`Effort-Driven: ${t.value?`True`:`False`} <span class="text-primary">(${t.count} items)</span>`,aggregators:[new Y0.Sum(`duration`),new Y0.Sum(`cost`)],collapsed:!1}},{id:`action`,name:`Action`,field:`action`,width:90,maxWidth:90,excludeFromExport:!0,formatter:()=>`<div class="fake-hyperlink color-primary flex justify-center">Action <i class="mdi mdi-chevron-down"></i></div>`,cellMenu:{commandTitle:`Commands`,commandItems:[{command:`help`,title:`Help`}]}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableDraggableGrouping:!0,enableSelection:!0,enableCheckboxSelector:!0,selectionOptions:{selectActiveRow:!1},checkboxSelector:{hideInColumnTitleRow:!0,hideInFilterHeaderRow:!1},enableCellMenu:!0,autoEdit:!0,autoCommitEdit:!0,editable:!0,enableCellNavigation:!0,createPreHeaderPanel:!0,showPreHeaderPanel:!0,preHeaderPanelHeight:26,createTopHeaderPanel:!0,showTopHeaderPanel:!0,topHeaderPanelHeight:35,showCustomFooter:!0,enableFiltering:!0,enableSorting:!0,textExportOptions:{sanitizeDataExport:!0},gridMenu:{onCommand:(t,l)=>{l.command===`toggle-preheader`&&this.clearGrouping()}},draggableGrouping:{dropPlaceHolderText:`Drop a column header here to group by the column`,deleteIconCssClass:`mdi mdi-close color-danger`,sortAscIconCssClass:`mdi mdi-arrow-up`,sortDescIconCssClass:`mdi mdi-arrow-down`,onGroupChanged:(t,l)=>this.onGroupChanged(l),onExtensionRegistered:t=>this.draggableGroupingPlugin=t,initialGroupBy:[`duration`]},darkMode:this._darkMode,excelExportOptions:{sanitizeDataExport:!0},externalResources:[this.excelExportService,this.pdfExportService,this.textExportService],pdfExportOptions:{repeatHeadersOnEachPage:!0,documentTitle:`Grouping Grid`}}}loadData(t){let l=[],r=(/* @__PURE__ */ new Date()).getFullYear();for(let o=0;o<t;o++){let m=r-3+Math.floor(Math.random()*10),v=Math.floor(Math.random()*10),k=Math.floor(Math.random()*29),G=new Date(m,v+1,k),w=Math.round(Math.random()*1e4)/100;l[o]={id:o,title:`Task `+o,duration:Math.round(Math.random()*100)+``,percentComplete:Math.round(Math.random()*100),start:new Date(r-2,v,k),finish:G</* @__PURE__ */ new Date?``:G,cost:o%33===0?-w:w,effortDriven:o%5===0}}this.dataset=l}clearGroupsAndSelects(){this.clearGroupingSelects(),this.clearGrouping()}clearGrouping(t=!0){this.draggableGroupingPlugin?.clearDroppedGroups(),t&&this.gridObj?.invalidate()}clearGroupingSelects(){this.selectedGroupingFields.set([``,``,``])}collapseAllGroups(){this.dataviewObj.collapseAllGroups()}expandAllGroups(){this.dataviewObj.expandAllGroups()}exportToExcel(){this.excelExportService.exportToExcel({filename:`Export`,format:`xlsx`})}exportToPdf(){this.pdfExportService.exportToPdf({filename:`Export`})}exportToCsv(t=`csv`){this.textExportService.exportToFile({delimiter:t===`csv`?`,`:`	`,filename:`myExport`,format:t===`csv`?`csv`:`txt`})}groupByDurationOrderByCount(t=!1){if(this.durationOrderByCount=t,this.clearGrouping(!1),this.draggableGroupingPlugin?.setDroppedGroups){this.showPreHeader(),this.draggableGroupingPlugin.setDroppedGroups(`duration`);let l=t?[]:[{columnId:`duration`,sortAsc:!0}];this.gridObj?.setSortColumns(l),this.gridObj?.invalidate()}}groupByDurationEffortDriven(){this.clearGrouping(!1),this.draggableGroupingPlugin?.setDroppedGroups&&(this.showPreHeader(),this.draggableGroupingPlugin.setDroppedGroups([`duration`,`effortDriven`]),this.gridObj?.invalidate())}groupByFieldName(t,l){if(this.clearGrouping(),this.draggableGroupingPlugin?.setDroppedGroups){let r=this.selectedGroupingFields().filter(o=>o!==``);this.showPreHeader(),this.draggableGroupingPlugin.setDroppedGroups(r),this.gridObj.invalidate()}}onGroupChanged(t){let l=t?.caller||[],r=t?.groupColumns||[];if(Array.isArray(r)&&r.length>0){let o=r.map(m=>m?.getter??``);for(;o.length<3;)o.push(``);this.selectedGroupingFields.set(o)}else r.length===0&&l===`remove-group`&&this.clearGroupingSelects()}onCellChanged(){this.angularGrid.dataView?.refresh()}onDropdownChange(t,l){let r=[...this.selectedGroupingFields()];r[l]=t,this.selectedGroupingFields.set(r),this.groupByFieldName(t,l)}showPreHeader(){this.gridObj.setPreHeaderPanelVisibility(!0)}selectTrackByFn(t,l){return t}setFiltersDynamically(){this.angularGrid.filterService.updateFilters([{columnId:`percentComplete`,operator:`>=`,searchTerms:[`55`]},{columnId:`cost`,operator:`<`,searchTerms:[`80`]}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`percentComplete`,direction:`ASC`}])}toggleDraggableGroupingRow(){this.clearGrouping(),this.gridObj.setTopHeaderPanelVisibility(!this.gridObj.getOptions().showTopHeaderPanel)}toggleDarkMode(){this._darkMode=!this._darkMode,this.toggleBodyBackground(),this.angularGrid.slickGrid?.setOptions({darkMode:this._darkMode})}toggleBodyBackground(){let t=document.querySelector(`.panel-wm-content`),l=document.querySelector(`#demo-container`),r=`light`;this._darkMode?(t?.classList.add(`dark-mode`),r=`dark`):(t?.classList.remove(`dark-mode`),r=`light`),l?.dataset&&(l.dataset.bsTheme=r)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let t=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList?.[t](`hidden`),this.angularGrid.resizerService?.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||d)}}static{this.ɵcmp=QE({type:d,selectors:[[`ng-component`]],decls:162,vars:3,consts:[[`id`,`demo-container`,1,`container-fluid`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[`data-test`,`toggle-dark-mode`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-theme-light-dark`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example18.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/grouping-and-aggregators`,`target`,`_blank`],[1,`form-inline`],[1,`row`],[1,`col-sm-12`],[`data-test`,`add-5k-rows-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`add-500k-rows-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`clear-grouping-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`collapse-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-collapse`],[`data-test`,`expand-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-expand`],[`data-test`,`toggle-draggable-grouping-row`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-excel-outline`,`text-success`],[1,`mdi`,`mdi-file-pdf-outline`,`text-danger`],[`data-test`,`group-duration-sort-value-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`group-duration-sort-count-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`group-duration-effort-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-outline`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-sort-ascending`],[1,`row`,`mt-2`],[1,`form-row`],[1,`row`,`form-group`],[`for`,`field1`,1,`col-sm-3`,`mb-2`],[1,`row`,`mt-1`,`mb-1`],[`gridId`,`grid18`,3,`onCellChange`,`onAngularGridCreated`,`dataset`,`columns`,`options`],[1,`form-group`,`col-md-3`,`grouping-selects`],[1,`form-select`,3,`ngModelChange`,`name`,`ngModel`],[`value`,``],[3,`ngValue`]],template:function(l,r){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 18: Draggable Grouping & Aggregators
    `),mi(4,`button`,1),Ap(`click`,function(){return r.toggleSubTitle()}),sD(5,`
      `),Mp(6,`span`,2),sD(7,`
    `),Lc(),sD(8,`
    `),mi(9,`button`,3),Ap(`click`,function(){return r.toggleDarkMode()}),sD(10,`
      `),Mp(11,`span`,4),sD(12,`
      `),mi(13,`span`),sD(14,`Toggle Dark Mode`),Lc(),sD(15,`
    `),Lc(),sD(16,`
    `),mi(17,`span`,5),sD(18,`
      `),mi(19,`a`,6),sD(20,`
        `),Mp(21,`span`,7),sD(22,` code
      `),Lc(),sD(23,`
    `),Lc(),sD(24,`
  `),Lc(),sD(25,`

  `),mi(26,`div`,8),sD(27,`
    `),mi(28,`ul`),sD(29,`
      `),mi(30,`li`),sD(31,`
        `),mi(32,`a`,9),sD(33,`Wiki docs`),Lc(),sD(34,`
      `),Lc(),sD(35,`
      `),mi(36,`li`),sD(37,`This example shows 3 ways of grouping`),Lc(),sD(38,`
      `),mi(39,`ol`),sD(40,`
        `),mi(41,`li`),sD(42,`
          Drag any Column Header on the top placeholder to group by that column (support moti-columns grouping by adding more columns to the
          drop area).
        `),Lc(),sD(43,`
        `),mi(44,`li`),sD(45,`Use buttons and defined functions to group by wichever field you want`),Lc(),sD(46,`
        `),mi(47,`li`),sD(48,`Use the Select dropdown to group, the position of the Selects represent the grouping level`),Lc(),sD(49,`
      `),Lc(),sD(50,`
      `),mi(51,`li`),sD(52,`Fully dynamic and interactive multi-level grouping with filtering and aggregates ovor 50'000 items`),Lc(),sD(53,`
      `),mi(54,`li`),sD(55,`Each grouping level can have its own aggregates (over child rows, child groups, or all descendant rows)..`),Lc(),sD(56,`
      `),mi(57,`li`),sD(58,`Use "Aggregators" and "GroupTotalFormatters" directly from Angular-Slickgrid`),Lc(),sD(59,`
    `),Lc(),sD(60,`
  `),Lc(),sD(61,`

  `),mi(62,`form`,10),sD(63,`
    `),mi(64,`div`,11),sD(65,`
      `),mi(66,`div`,12),sD(67,`
        `),mi(68,`button`,13),Ap(`click`,function(){return r.loadData(5e3)}),sD(69,`5K rows`),Lc(),sD(70,`
        `),mi(71,`button`,14),Ap(`click`,function(){return r.loadData(5e5)}),sD(72,`
          500K rows
        `),Lc(),sD(73,`
        `),mi(74,`button`,15),Ap(`click`,function(){return r.clearGroupsAndSelects()}),sD(75,`
          `),Mp(76,`i`,16),sD(77,` Clear grouping
        `),Lc(),sD(78,`
        `),mi(79,`button`,17),Ap(`click`,function(){return r.collapseAllGroups()}),sD(80,`
          `),Mp(81,`i`,18),sD(82,` Collapse all groups
        `),Lc(),sD(83,`
        `),mi(84,`button`,19),Ap(`click`,function(){return r.expandAllGroups()}),sD(85,`
          `),Mp(86,`i`,20),sD(87,` Expand all groups
        `),Lc(),sD(88,`
        `),mi(89,`button`,21),Ap(`click`,function(){return r.toggleDraggableGroupingRow()}),sD(90,`
          Toggle Draggable Grouping Row
        `),Lc(),sD(91,`
        `),mi(92,`button`,22),Ap(`click`,function(){return r.exportToExcel()}),sD(93,`
          `),Mp(94,`i`,23),sD(95,` Export to Excel
        `),Lc(),sD(96,`
        `),mi(97,`button`,22),Ap(`click`,function(){return r.exportToPdf()}),sD(98,`
          `),Mp(99,`i`,24),sD(100,` Export to PDF
        `),Lc(),sD(101,`
      `),Lc(),sD(102,`
    `),Lc(),sD(103,`
    `),mi(104,`div`,11),sD(105,`
      `),mi(106,`div`,12),sD(107,`
        `),mi(108,`button`,25),Ap(`click`,function(){return r.groupByDurationOrderByCount(!1)}),sD(109,`
          Group by duration & sort groups by value
        `),Lc(),sD(110,`
        `),mi(111,`button`,26),Ap(`click`,function(){return r.groupByDurationOrderByCount(!0)}),sD(112,`
          Group by duration & sort groups by count
        `),Lc(),sD(113,`
        `),mi(114,`button`,27),Ap(`click`,function(){return r.groupByDurationEffortDriven()}),sD(115,`
          Group by Duration & then Effort-Driven
        `),Lc(),sD(116,`
        `),mi(117,`button`,28),Ap(`click`,function(){return r.setFiltersDynamically()}),sD(118,`
          `),Mp(119,`span`,29),sD(120,`
          `),mi(121,`span`),sD(122,` Set Filters Dynamically `),Lc(),sD(123,`
        `),Lc(),sD(124,`
        `),mi(125,`button`,30),Ap(`click`,function(){return r.setSortingDynamically()}),sD(126,`
          `),Mp(127,`span`,31),sD(128,`
          `),mi(129,`span`),sD(130,` Set Sorting Dynamically `),Lc(),sD(131,`
        `),Lc(),sD(132,`
      `),Lc(),sD(133,`
    `),Lc(),sD(134,`
    `),mi(135,`div`,32),sD(136,`
      `),mi(137,`div`,12),sD(138,`
        `),mi(139,`div`,33),sD(140,`
          `),mi(141,`div`,34),sD(142,`
            `),mi(143,`label`,35),sD(144,`Group by field(s)`),Lc(),sD(145,`
            `),TI(146,te,11,3,null,null,r.selectTrackByFn,!0),Lc(),sD(148,`
        `),Lc(),sD(149,`
      `),Lc(),sD(150,`
    `),Lc(),sD(151,`
  `),Lc(),sD(152,`
  `),mi(153,`div`,36),sD(154,`
    `),Mp(155,`hr`),sD(156,`
  `),Lc(),sD(157,`

  `),mi(158,`angular-slickgrid`,37),Ap(`onCellChange`,function(){return r.onCellChanged()})(`onAngularGridCreated`,function(m){return r.angularGridReady(m.detail)}),sD(159,`
  `),Lc(),sD(160,`
`),Lc(),sD(161,`
`)),l&2&&(lv(146),wI(r.selectedGroupingFields()),lv(12),_p(`dataset`,r.dataset)(`columns`,r.columns)(`options`,r.gridOptions))},dependencies:[mW,Fn,Nn,In,Sn,ot,bn,Mn,zt,$t],encapsulation:2})}}return d})();export{ce as Example18Component};