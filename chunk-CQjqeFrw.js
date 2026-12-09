import{t as vh}from"./chunk-Byp-kR01.js";import{t as g}from"./chunk-C4hpLCRV.js";import{An as eh,Bn as oE,C as $I,E as Ce,Fn as kI,Hn as uD,In as kp,Ln as mD,Mn as hD,Mt as uM,R as Qu,Rn as mi,Tn as au,Vn as th,Wn as xp,Yt as CI,an as JE,at as eP,b as zt,bt as nM,c as Fn,dn as Np,en as Fo,fn as OI,g as Sn,h as Nn,jn as gv,kn as cu,m as Mn,pn as Pc,rt as dW,s as $t,sn as Kp,u as In,un as MI,v as bn,wn as _I,y as ot,yt as mk,zn as nE}from"./main-FY5BBAWE.js";import{n as et}from"./chunk-r-8UHZgP.js";function ee(d,_){if(d&1&&(uD(0,`
                    `),mi(1,`option`,41),uD(2),Pc(),uD(3,`
                  `)),d&2){let t=_.$implicit;gv(),Np(`ngValue`,t.id),gv(),Kp(t.name)}}function te(d,_){if(d&1){let t=OI();uD(0,`
              `),mi(1,`div`,38),uD(2,`
                `),mi(3,`select`,39),nE(),th(`ngModelChange`,function(r){let o=au(t).$index,m=kI();return hD(m.selectedGroupingFields()[o],r)||(m.selectedGroupingFields()[o]=r),cu(r)}),kp(`ngModelChange`,function(r){let o=au(t).$index,m=kI();return cu(m.onDropdownChange(r,o))}),uD(4,`
                  `),xp(5,`option`,40),uD(6,`
                  `),_I(7,ee,4,2,null,null,CI),Pc(),uD(9,`
              `),Pc(),uD(10,`
            `)}if(d&2){let t=_.$index,l=kI();gv(3),Np(`name`,mD(`group-field-`,t)),eh(`ngModel`,l.selectedGroupingFields()[t]),oE(),gv(4),MI(l.columns)}}var ne=1e4;var ce=(()=>{class d{constructor(){this._darkMode=!1,this.durationOrderByCount=!1,this.hideSubTitle=!1,this.processing=!1,this.selectedGroupingFields=Fo([``,``,``]),this.excelExportService=new et,this.pdfExportService=new vh,this.textExportService=new g,this.loadData(ne),this.defineGrid()}ngOnInit(){this.defineGrid()}ngOnDestroy(){document.querySelector(`.panel-wm-content`)?.classList.remove(`dark-mode`);let t=document.querySelector(`#demo-container`);t?.dataset&&(t.dataset.bsTheme=`light`)}angularGridReady(t){this.angularGrid=t,this.gridObj=t.slickGrid,this.dataviewObj=t.dataView}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,columnGroup:`Common Factor`,hidden:!0,filterable:!0,sortable:!0,grouping:{getter:`title`,formatter:t=>`Title: ${t.value}  <span class="text-primary">(${t.count} items)</span>`,aggregators:[new mk.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`duration`,name:`Duration`,field:`duration`,columnGroup:`Common Factor`,sortable:!0,filterable:!0,editor:{model:$I.float,decimal:2,valueStep:1,maxValue:1e4,alwaysSaveOnEnterKey:!0},filter:{model:Qu.slider,operator:`>=`},type:`number`,groupTotalsFormatter:nM.sumTotals,grouping:{getter:`duration`,formatter:t=>`Duration: ${t.value} <span class="text-primary">(${t.count} items)</span>`,comparer:(t,l)=>this.durationOrderByCount?t.count-l.count:uM.numeric(t.value,l.value,Ce.asc),aggregators:[new mk.Sum(`duration`),new mk.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`start`,name:`Start`,field:`start`,columnGroup:`Period`,sortable:!0,filterable:!0,filter:{model:Qu.compoundDate},formatter:eP.dateIso,editor:{model:$I.date},type:`dateUtc`,outputType:`dateIso`,exportWithFormatter:!0,grouping:{getter:`start`,formatter:t=>`Start: ${t.value}  <span class="text-primary">(${t.count} items)</span>`,aggregators:[new mk.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`finish`,name:`Finish`,field:`finish`,columnGroup:`Period`,sortable:!0,filterable:!0,filter:{model:Qu.compoundDate},formatter:eP.dateIso,editor:{model:$I.date},type:`dateUtc`,outputType:`dateIso`,exportWithFormatter:!0,grouping:{getter:`finish`,formatter:t=>`Finish: ${t.value} <span class="text-primary">(${t.count} items)</span>`,aggregators:[new mk.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1}},{id:`cost`,name:`Cost`,field:`cost`,columnGroup:`Analysis`,width:90,sortable:!0,filterable:!0,filter:{model:Qu.compoundInput},formatter:eP.dollar,groupTotalsFormatter:nM.sumTotalsDollar,type:`number`,grouping:{getter:`cost`,formatter:t=>`Cost: ${t.value} <span class="text-primary">(${t.count} items)</span>`,aggregators:[new mk.Sum(`cost`)],aggregateCollapsed:!0,collapsed:!0}},{id:`percentComplete`,name:`% Complete`,field:`percentComplete`,columnGroup:`Analysis`,formatter:eP.percentCompleteBar,type:`number`,filterable:!0,filter:{model:Qu.compoundSlider},sortable:!0,groupTotalsFormatter:nM.avgTotalsPercentage,grouping:{getter:`percentComplete`,formatter:t=>`% Complete: ${t.value}  <span class="text-primary">(${t.count} items)</span>`,aggregators:[new mk.Sum(`cost`)],aggregateCollapsed:!1,collapsed:!1},params:{groupFormatterPrefix:`<i>Avg</i>: `}},{id:`effortDriven`,name:`Effort-Driven`,field:`effortDriven`,columnGroup:`Analysis`,width:80,minWidth:20,maxWidth:100,cssClass:`cell-effort-driven`,sortable:!0,filterable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Qu.singleSelect},formatter:eP.checkmarkMaterial,grouping:{getter:`effortDriven`,formatter:t=>`Effort-Driven: ${t.value?`True`:`False`} <span class="text-primary">(${t.count} items)</span>`,aggregators:[new mk.Sum(`duration`),new mk.Sum(`cost`)],collapsed:!1}},{id:`action`,name:`Action`,field:`action`,width:90,maxWidth:90,excludeFromExport:!0,formatter:()=>`<div class="fake-hyperlink color-primary flex justify-center">Action <i class="mdi mdi-chevron-down"></i></div>`,cellMenu:{commandTitle:`Commands`,commandItems:[{command:`help`,title:`Help`}]}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableDraggableGrouping:!0,enableSelection:!0,enableCheckboxSelector:!0,selectionOptions:{selectActiveRow:!1},checkboxSelector:{hideInColumnTitleRow:!0,hideInFilterHeaderRow:!1},enableCellMenu:!0,autoEdit:!0,autoCommitEdit:!0,editable:!0,enableCellNavigation:!0,createPreHeaderPanel:!0,showPreHeaderPanel:!0,preHeaderPanelHeight:26,createTopHeaderPanel:!0,showTopHeaderPanel:!0,topHeaderPanelHeight:35,showCustomFooter:!0,enableFiltering:!0,enableSorting:!0,textExportOptions:{sanitizeDataExport:!0},gridMenu:{onCommand:(t,l)=>{l.command===`toggle-preheader`&&this.clearGrouping()}},draggableGrouping:{dropPlaceHolderText:`Drop a column header here to group by the column`,deleteIconCssClass:`mdi mdi-close color-danger`,sortAscIconCssClass:`mdi mdi-arrow-up`,sortDescIconCssClass:`mdi mdi-arrow-down`,onGroupChanged:(t,l)=>this.onGroupChanged(l),onExtensionRegistered:t=>this.draggableGroupingPlugin=t,initialGroupBy:[`duration`]},darkMode:this._darkMode,excelExportOptions:{sanitizeDataExport:!0},externalResources:[this.excelExportService,this.pdfExportService,this.textExportService],pdfExportOptions:{repeatHeadersOnEachPage:!0,documentTitle:`Grouping Grid`}}}loadData(t){let l=[],r=(/* @__PURE__ */ new Date()).getFullYear();for(let o=0;o<t;o++){let m=r-3+Math.floor(Math.random()*10),v=Math.floor(Math.random()*10),k=Math.floor(Math.random()*29),G=new Date(m,v+1,k),w=Math.round(Math.random()*1e4)/100;l[o]={id:o,title:`Task `+o,duration:Math.round(Math.random()*100)+``,percentComplete:Math.round(Math.random()*100),start:new Date(r-2,v,k),finish:G</* @__PURE__ */ new Date?``:G,cost:o%33===0?-w:w,effortDriven:o%5===0}}this.dataset=l}clearGroupsAndSelects(){this.clearGroupingSelects(),this.clearGrouping()}clearGrouping(t=!0){this.draggableGroupingPlugin?.clearDroppedGroups(),t&&this.gridObj?.invalidate()}clearGroupingSelects(){this.selectedGroupingFields.set([``,``,``])}collapseAllGroups(){this.dataviewObj.collapseAllGroups()}expandAllGroups(){this.dataviewObj.expandAllGroups()}exportToExcel(){this.excelExportService.exportToExcel({filename:`Export`,format:`xlsx`})}exportToPdf(){this.pdfExportService.exportToPdf({filename:`Export`})}exportToCsv(t=`csv`){this.textExportService.exportToFile({delimiter:t===`csv`?`,`:`	`,filename:`myExport`,format:t===`csv`?`csv`:`txt`})}groupByDurationOrderByCount(t=!1){if(this.durationOrderByCount=t,this.clearGrouping(!1),this.draggableGroupingPlugin?.setDroppedGroups){this.showPreHeader(),this.draggableGroupingPlugin.setDroppedGroups(`duration`);let l=t?[]:[{columnId:`duration`,sortAsc:!0}];this.gridObj?.setSortColumns(l),this.gridObj?.invalidate()}}groupByDurationEffortDriven(){this.clearGrouping(!1),this.draggableGroupingPlugin?.setDroppedGroups&&(this.showPreHeader(),this.draggableGroupingPlugin.setDroppedGroups([`duration`,`effortDriven`]),this.gridObj?.invalidate())}groupByFieldName(t,l){if(this.clearGrouping(),this.draggableGroupingPlugin?.setDroppedGroups){let r=this.selectedGroupingFields().filter(o=>o!==``);this.showPreHeader(),this.draggableGroupingPlugin.setDroppedGroups(r),this.gridObj.invalidate()}}onGroupChanged(t){let l=t?.caller||[],r=t?.groupColumns||[];if(Array.isArray(r)&&r.length>0){let o=r.map(m=>m?.getter??``);for(;o.length<3;)o.push(``);this.selectedGroupingFields.set(o)}else r.length===0&&l===`remove-group`&&this.clearGroupingSelects()}onCellChanged(){this.angularGrid.dataView?.refresh()}onDropdownChange(t,l){let r=[...this.selectedGroupingFields()];r[l]=t,this.selectedGroupingFields.set(r),this.groupByFieldName(t,l)}showPreHeader(){this.gridObj.setPreHeaderPanelVisibility(!0)}selectTrackByFn(t,l){return t}setFiltersDynamically(){this.angularGrid.filterService.updateFilters([{columnId:`percentComplete`,operator:`>=`,searchTerms:[`55`]},{columnId:`cost`,operator:`<`,searchTerms:[`80`]}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`percentComplete`,direction:`ASC`}])}toggleDraggableGroupingRow(){this.clearGrouping(),this.gridObj.setTopHeaderPanelVisibility(!this.gridObj.getOptions().showTopHeaderPanel)}toggleDarkMode(){this._darkMode=!this._darkMode,this.toggleBodyBackground(),this.angularGrid.slickGrid?.setOptions({darkMode:this._darkMode})}toggleBodyBackground(){let t=document.querySelector(`.panel-wm-content`),l=document.querySelector(`#demo-container`),r=`light`;this._darkMode?(t?.classList.add(`dark-mode`),r=`dark`):(t?.classList.remove(`dark-mode`),r=`light`),l?.dataset&&(l.dataset.bsTheme=r)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let t=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList?.[t](`hidden`),this.angularGrid.resizerService?.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||d)}}static{this.ɵcmp=JE({type:d,selectors:[[`ng-component`]],decls:162,vars:3,consts:[[`id`,`demo-container`,1,`container-fluid`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[`data-test`,`toggle-dark-mode`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-theme-light-dark`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example18.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/grouping-and-aggregators`,`target`,`_blank`],[1,`form-inline`],[1,`row`],[1,`col-sm-12`],[`data-test`,`add-5k-rows-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`add-500k-rows-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`clear-grouping-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`collapse-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-collapse`],[`data-test`,`expand-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-expand`],[`data-test`,`toggle-draggable-grouping-row`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-excel-outline`,`text-success`],[1,`mdi`,`mdi-file-pdf-outline`,`text-danger`],[`data-test`,`group-duration-sort-value-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`group-duration-sort-count-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`group-duration-effort-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-outline`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-sort-ascending`],[1,`row`,`mt-2`],[1,`form-row`],[1,`row`,`form-group`],[`for`,`field1`,1,`col-sm-3`,`mb-2`],[1,`row`,`mt-1`,`mb-1`],[`gridId`,`grid18`,3,`onCellChange`,`onAngularGridCreated`,`dataset`,`columns`,`options`],[1,`form-group`,`col-md-3`,`grouping-selects`],[1,`form-select`,3,`ngModelChange`,`name`,`ngModel`],[`value`,``],[3,`ngValue`]],template:function(l,r){l&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 18: Draggable Grouping & Aggregators
    `),mi(4,`button`,1),kp(`click`,function(){return r.toggleSubTitle()}),uD(5,`
      `),xp(6,`span`,2),uD(7,`
    `),Pc(),uD(8,`
    `),mi(9,`button`,3),kp(`click`,function(){return r.toggleDarkMode()}),uD(10,`
      `),xp(11,`span`,4),uD(12,`
      `),mi(13,`span`),uD(14,`Toggle Light/Dark`),Pc(),uD(15,`
    `),Pc(),uD(16,`
    `),mi(17,`span`,5),uD(18,`
      `),mi(19,`a`,6),uD(20,`
        `),xp(21,`span`,7),uD(22,` code
      `),Pc(),uD(23,`
    `),Pc(),uD(24,`
  `),Pc(),uD(25,`

  `),mi(26,`div`,8),uD(27,`
    `),mi(28,`ul`),uD(29,`
      `),mi(30,`li`),uD(31,`
        `),mi(32,`a`,9),uD(33,`Wiki docs`),Pc(),uD(34,`
      `),Pc(),uD(35,`
      `),mi(36,`li`),uD(37,`This example shows 3 ways of grouping`),Pc(),uD(38,`
      `),mi(39,`ol`),uD(40,`
        `),mi(41,`li`),uD(42,`
          Drag any Column Header on the top placeholder to group by that column (support moti-columns grouping by adding more columns to the
          drop area).
        `),Pc(),uD(43,`
        `),mi(44,`li`),uD(45,`Use buttons and defined functions to group by wichever field you want`),Pc(),uD(46,`
        `),mi(47,`li`),uD(48,`Use the Select dropdown to group, the position of the Selects represent the grouping level`),Pc(),uD(49,`
      `),Pc(),uD(50,`
      `),mi(51,`li`),uD(52,`Fully dynamic and interactive multi-level grouping with filtering and aggregates ovor 50'000 items`),Pc(),uD(53,`
      `),mi(54,`li`),uD(55,`Each grouping level can have its own aggregates (over child rows, child groups, or all descendant rows)..`),Pc(),uD(56,`
      `),mi(57,`li`),uD(58,`Use "Aggregators" and "GroupTotalFormatters" directly from Angular-Slickgrid`),Pc(),uD(59,`
    `),Pc(),uD(60,`
  `),Pc(),uD(61,`

  `),mi(62,`form`,10),uD(63,`
    `),mi(64,`div`,11),uD(65,`
      `),mi(66,`div`,12),uD(67,`
        `),mi(68,`button`,13),kp(`click`,function(){return r.loadData(5e3)}),uD(69,`5K rows`),Pc(),uD(70,`
        `),mi(71,`button`,14),kp(`click`,function(){return r.loadData(5e5)}),uD(72,`
          500K rows
        `),Pc(),uD(73,`
        `),mi(74,`button`,15),kp(`click`,function(){return r.clearGroupsAndSelects()}),uD(75,`
          `),xp(76,`i`,16),uD(77,` Clear grouping
        `),Pc(),uD(78,`
        `),mi(79,`button`,17),kp(`click`,function(){return r.collapseAllGroups()}),uD(80,`
          `),xp(81,`i`,18),uD(82,` Collapse all groups
        `),Pc(),uD(83,`
        `),mi(84,`button`,19),kp(`click`,function(){return r.expandAllGroups()}),uD(85,`
          `),xp(86,`i`,20),uD(87,` Expand all groups
        `),Pc(),uD(88,`
        `),mi(89,`button`,21),kp(`click`,function(){return r.toggleDraggableGroupingRow()}),uD(90,`
          Toggle Draggable Grouping Row
        `),Pc(),uD(91,`
        `),mi(92,`button`,22),kp(`click`,function(){return r.exportToExcel()}),uD(93,`
          `),xp(94,`i`,23),uD(95,` Export to Excel
        `),Pc(),uD(96,`
        `),mi(97,`button`,22),kp(`click`,function(){return r.exportToPdf()}),uD(98,`
          `),xp(99,`i`,24),uD(100,` Export to PDF
        `),Pc(),uD(101,`
      `),Pc(),uD(102,`
    `),Pc(),uD(103,`
    `),mi(104,`div`,11),uD(105,`
      `),mi(106,`div`,12),uD(107,`
        `),mi(108,`button`,25),kp(`click`,function(){return r.groupByDurationOrderByCount(!1)}),uD(109,`
          Group by duration & sort groups by value
        `),Pc(),uD(110,`
        `),mi(111,`button`,26),kp(`click`,function(){return r.groupByDurationOrderByCount(!0)}),uD(112,`
          Group by duration & sort groups by count
        `),Pc(),uD(113,`
        `),mi(114,`button`,27),kp(`click`,function(){return r.groupByDurationEffortDriven()}),uD(115,`
          Group by Duration & then Effort-Driven
        `),Pc(),uD(116,`
        `),mi(117,`button`,28),kp(`click`,function(){return r.setFiltersDynamically()}),uD(118,`
          `),xp(119,`span`,29),uD(120,`
          `),mi(121,`span`),uD(122,` Set Filters Dynamically `),Pc(),uD(123,`
        `),Pc(),uD(124,`
        `),mi(125,`button`,30),kp(`click`,function(){return r.setSortingDynamically()}),uD(126,`
          `),xp(127,`span`,31),uD(128,`
          `),mi(129,`span`),uD(130,` Set Sorting Dynamically `),Pc(),uD(131,`
        `),Pc(),uD(132,`
      `),Pc(),uD(133,`
    `),Pc(),uD(134,`
    `),mi(135,`div`,32),uD(136,`
      `),mi(137,`div`,12),uD(138,`
        `),mi(139,`div`,33),uD(140,`
          `),mi(141,`div`,34),uD(142,`
            `),mi(143,`label`,35),uD(144,`Group by field(s)`),Pc(),uD(145,`
            `),_I(146,te,11,3,null,null,r.selectTrackByFn,!0),Pc(),uD(148,`
        `),Pc(),uD(149,`
      `),Pc(),uD(150,`
    `),Pc(),uD(151,`
  `),Pc(),uD(152,`
  `),mi(153,`div`,36),uD(154,`
    `),xp(155,`hr`),uD(156,`
  `),Pc(),uD(157,`

  `),mi(158,`angular-slickgrid`,37),kp(`onCellChange`,function(){return r.onCellChanged()})(`onAngularGridCreated`,function(m){return r.angularGridReady(m.detail)}),uD(159,`
  `),Pc(),uD(160,`
`),Pc(),uD(161,`
`)),l&2&&(gv(146),MI(r.selectedGroupingFields()),gv(12),Np(`dataset`,r.dataset)(`columns`,r.columns)(`options`,r.gridOptions))},dependencies:[dW,Fn,Nn,In,Sn,ot,bn,Mn,zt,$t],encapsulation:2})}}return d})();export{ce as Example18Component};