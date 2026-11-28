import{n as Y,t as T}from"./chunk-B-6DCDfU.js";import{$t as Jp,B as PA,Bt as yM,Dn as eE,Gt as CD,In as uD,Nn as mi,Pn as sD,Pt as vI,Ut as Ap,Vt as ye,X as Vu,_ as Xt,b as zt,bn as YI,c as Fn,cn as Mp,dt as hM,en as Jv,f as Le,hn as Qp,in as Lc,jn as lv,mn as QE,nt as Y0,q as Sm,sn as MD,tn as Kp,v as bn,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";import{t as a}from"./chunk-CiyLb43o.js";var j=(()=>{class u{alertAssignee(o){alert(typeof o==`string`?`Assignee on this task is: ${o.toUpperCase()}`:`No one is assigned to this task.`)}deleteRow(o){confirm(`Are you sure that you want to delete ${o.title}?`)&&(this.addon.collapseAll(),this.dataView.deleteItem(o.id),a(`Deleted row with ${o.title}`,`danger`))}showNotification(o){a(`We just called Parent Method from the Row Detail Child Component on ${o.title}`,`info`)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=QE({type:u,selectors:[[`ng-component`]],decls:94,vars:15,consts:[[1,`container-fluid`],[1,`row`],[1,`col-3`,`detail-label`],[1,`form-control`,`assignee`,3,`ngModelChange`,`ngModel`],[1,`col-sm-8`],[`data-test`,`assignee-btn`,1,`btn`,`btn-primary`,`btn-sm`,3,`click`],[1,`col-sm-4`],[`data-test`,`delete-btn`,1,`btn`,`btn-primary`,`btn-danger`,`btn-sm`,3,`click`],[`data-test`,`parent-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`]],template:function(l,i){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h3`),sD(3),Lc(),sD(4,`
  `),mi(5,`div`,1),sD(6,`
    `),mi(7,`div`,2)(8,`label`),sD(9,`Assignee:`),Lc(),sD(10,` `),mi(11,`input`,3),Jv(),Jp(`ngModelChange`,function(r){return uD(i.model.assignee,r)||(i.model.assignee=r),r}),Lc()(),sD(12,`
    `),mi(13,`div`,2),sD(14,`
      `),mi(15,`label`),sD(16,`Reporter:`),Lc(),sD(17,` `),mi(18,`span`),sD(19),Lc(),sD(20,`
    `),Lc(),sD(21,`
    `),mi(22,`div`,2),sD(23,`
      `),mi(24,`label`),sD(25,`Duration:`),Lc(),sD(26,` `),mi(27,`span`),sD(28),Lc(),sD(29,`
    `),Lc(),sD(30,`
    `),mi(31,`div`,2),sD(32,`
      `),mi(33,`label`),sD(34,`% Complete:`),Lc(),sD(35,` `),mi(36,`span`),sD(37),Lc(),sD(38,`
    `),Lc(),sD(39,`
  `),Lc(),sD(40,`

  `),mi(41,`div`,1),sD(42,`
    `),mi(43,`div`,2),sD(44,`
      `),mi(45,`label`),sD(46,`Start:`),Lc(),sD(47,` `),mi(48,`span`),sD(49),CD(50,`date`),Lc(),sD(51,`
    `),Lc(),sD(52,`
    `),mi(53,`div`,2),sD(54,`
      `),mi(55,`label`),sD(56,`Finish:`),Lc(),sD(57,` `),mi(58,`span`),sD(59),CD(60,`date`),Lc(),sD(61,`
    `),Lc(),sD(62,`
    `),mi(63,`div`,2)(64,`label`),sD(65,`Effort Driven:`),Lc(),sD(66,` `),Mp(67,`i`),Lc(),sD(68,`
  `),Lc(),sD(69,`

  `),Mp(70,`hr`),sD(71,`

  `),mi(72,`div`,4),sD(73,`
    `),mi(74,`h4`),sD(75,`
      Find out who is the Assignee
      `),mi(76,`small`),sD(77,`
        `),mi(78,`button`,5),Ap(`click`,function(){return i.alertAssignee(i.model==null?null:i.model.assignee)}),sD(79,`
          Click Me
        `),Lc(),sD(80,`
      `),Lc(),sD(81,`
    `),Lc(),sD(82,`
  `),Lc(),sD(83,`
  `),mi(84,`div`,6),sD(85,`
    `),mi(86,`button`,7),Ap(`click`,function(){return i.deleteRow(i.model)}),sD(87,`Delete Row`),Lc(),sD(88,`
    `),mi(89,`button`,8),Ap(`click`,function(){return i.showNotification(i.model)}),sD(90,`
      Call Parent Method
    `),Lc(),sD(91,`
  `),Lc(),sD(92,`
`),Lc(),sD(93,`
`)),l&2&&(lv(3),Qp(i.model?.title),lv(8),Kp(`ngModel`,i.model.assignee),eE(),lv(8),Qp(i.model?.reporter),lv(9),Qp(i.model?.duration),lv(9),Qp(i.model?.percentComplete),lv(12),Qp(MD(50,9,i.model==null?null:i.model.start,`yyyy-MM-dd`)),lv(10),Qp(MD(60,12,i.model==null?null:i.model.finish,`yyyy-MM-dd`)),lv(8),YI(i.model?.effortDriven?`mdi mdi-check`:``))},dependencies:[Fn,Le,bn,zt,Sm],styles:[`.detail-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:4px}`,`label[_ngcontent-%COMP%]{font-weight:600}`]})}}return u})();var $=250;var J=1e3;var ne=(()=>{class u{constructor(){this._darkMode=!1,this.columns=[],this.dataset=[],this.detailViewRowCount=9,this.hideSubTitle=!1,this.flashAlertType=`info`,this.message=``,this.serverWaitDelay=$}angularGridReady(o){this.angularGrid=o,this.gridObj=o.slickGrid,this.dataviewObj=o.dataView,this.groupByDuration()}get rowDetailInstance(){return this.angularGrid.extensions.rowDetailView?.instance||{}}ngOnInit(){this.defineGrid()}ngOnDestroy(){document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,width:70,filterable:!0,editor:{model:vI.text}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,minWidth:90,filterable:!0},{id:`%`,name:`% Complete`,field:`percentComplete`,minWidth:200,width:250,resizable:!1,filterable:!0,sortable:!0,type:`number`,formatter:PA.percentCompleteBar,groupTotalsFormatter:hM.avgTotalsPercentage,params:{groupFormatterPrefix:`<i>Avg</i>: `}},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,formatter:PA.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`cost`,name:`Cost`,field:`cost`,minWidth:70,width:80,sortable:!0,filterable:!0,filter:{model:Vu.compoundInputNumber},type:`number`,formatter:PA.dollar,groupTotalsFormatter:hM.sumTotalsDollarBold},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,minWidth:100,formatter:PA.checkmarkMaterial,type:`boolean`,filterable:!0,sortable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Vu.singleSelect}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,enableGrouping:!0,enableRowDetailView:!0,darkMode:this._darkMode,externalResources:[T],rowDetailView:{process:o=>this.simulateServerAsyncCall(o),loadOnce:!0,singleRowExpand:!1,useRowClick:!1,panelRows:this.detailViewRowCount,preloadComponent:Y,viewComponent:j},selectionOptions:{selectActiveRow:!0}},this.getData()}getData(){let o=[];for(let l=0;l<J;l++){let i=2e3+Math.floor(Math.random()*10),a=Math.floor(Math.random()*11),r=Math.floor(Math.random()*29),L=Math.round(Math.random()*100),T=Math.round(Math.random()*1e4)/100;o[l]={id:l,title:`Task `+l,duration:Math.floor(Math.random()*100),percentComplete:L,start:new Date(i,a,r),finish:new Date(i,a+1,r),cost:l%3?T:-T,effortDriven:l%5===0}}this.dataset=o}changeDetailViewRowCount(){if(this.angularGrid?.extensionService){let o=this.rowDetailInstance.getOptions();o?.panelRows&&(o.panelRows=this.detailViewRowCount,this.rowDetailInstance.setOptions(o))}}closeAllRowDetail(){this.angularGrid?.extensionService&&this.rowDetailInstance.collapseAll()}clearGrouping(){this.dataviewObj.setGrouping([])}collapseAllGroups(){this.dataviewObj.collapseAllGroups()}expandAllGroups(){this.dataviewObj.expandAllGroups()}groupByDuration(){this.angularGrid.filterService.setSortColumnIcons([{columnId:`duration`,sortAsc:!0}]),this.dataviewObj.setGrouping({getter:`duration`,formatter:o=>`Duration: ${o.value} <span style="color:green">(${o.count} items)</span>`,aggregators:[new Y0.Avg(`percentComplete`),new Y0.Sum(`cost`)],comparer:(o,l)=>yM.numeric(o.value,l.value,ye.asc),aggregateCollapsed:!1,lazyTotalsCalculation:!0}),this.gridObj.invalidate()}groupByDurationEffortDriven(){this.angularGrid.filterService.setSortColumnIcons([{columnId:`duration`,sortAsc:!0},{columnId:`effortDriven`,sortAsc:!0}]),this.dataviewObj.setGrouping([{getter:`duration`,formatter:l=>`Duration: ${l.value} <span style="color:green">(${l.count} items)</span>`,aggregators:[new Y0.Sum(`duration`),new Y0.Sum(`cost`)],aggregateCollapsed:!0,lazyTotalsCalculation:!0},{getter:`effortDriven`,formatter:l=>`Effort-Driven: ${l.value?`True`:`False`} <span style="color:green">(${l.count} items)</span>`,aggregators:[new Y0.Avg(`percentComplete`),new Y0.Sum(`cost`)],collapsed:!0,lazyTotalsCalculation:!0}]),this.gridObj.invalidate()}simulateServerAsyncCall(o){let l=[`John Doe`,`Jane Doe`,`Chuck Norris`,`Bumblebee`,`Jackie Chan`,`Elvis Presley`,`Bob Marley`,`Mohammed Ali`,`Bruce Lee`,`Rocky Balboa`];return new Promise(i=>{setTimeout(()=>{let a=o;a.assignee=l[this.randomNumber(0,9)]||``,a.reporter=l[this.randomNumber(0,9)]||``,i(a)},this.serverWaitDelay)})}toggleDarkMode(){this._darkMode=!this._darkMode,this.toggleBodyBackground(),this.angularGrid.slickGrid?.setOptions({darkMode:this._darkMode}),this.closeAllRowDetail()}toggleBodyBackground(){this._darkMode?(document.querySelector(`.panel-wm-content`).classList.add(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`dark`):(document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let o=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[o](`hidden`),this.angularGrid.resizerService.resizeGrid(2)}randomNumber(o,l){return Math.floor(Math.random()*(l-o+1)+o)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=QE({type:u,selectors:[[`ng-component`]],decls:87,vars:5,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example47.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[`type`,`button`,`data-test`,`toggle-dark-mode`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-theme-light-dark`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/row-detail`,`target`,`_blank`],[`className`,`row`],[`className`,`col-sm-12 d-flex gap-4px`],[`type`,`button`,`data-test`,`collapse-all-rowdetail-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`type`,`button`,`data-test`,`clear-grouping-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`type`,`button`,`data-test`,`collapse-all-groups-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-collapse`],[`type`,`button`,`data-test`,`expand-all-groups-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-expand`],[`for`,`detailViewRowCount`],[`id`,`detailViewRowCount`,`type`,`number`,2,`height`,`22px`,`width`,`40px`,3,`ngModelChange`,`ngModel`],[`type`,`button`,`data-test`,`set-count-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`for`,`serverdelay`,1,`ms-2`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`height`,`26px`,`width`,`55px`,3,`ngModelChange`,`ngModel`],[`data-test`,`group-duration-sort-value-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`group-duration-effort-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`gridId`,`grid47`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,i){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 47: Row Detail View + Grouping
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return i.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
    `),mi(17,`button`,6),Ap(`click`,function(){return i.toggleDarkMode()}),sD(18,`
      `),Mp(19,`span`,7),sD(20,`
      `),mi(21,`span`),sD(22,`Toggle Dark Mode`),Lc(),sD(23,`
    `),Lc(),sD(24,`
  `),Lc(),sD(25,`

  `),mi(26,`div`,8),sD(27,`
    Provide ability for Row Detail to work with Grouping, see (`),mi(28,`a`,9),sD(29,`Wiki docs`),Lc(),sD(30,`)
  `),Lc(),sD(31,`

  `),mi(32,`div`,10),sD(33,`
    `),mi(34,`div`,11),sD(35,`
      `),mi(36,`button`,12),Ap(`click`,function(){return i.closeAllRowDetail()}),sD(37,`
        Close All Row Details
      `),Lc(),sD(38,`
      `),mi(39,`button`,13),Ap(`click`,function(){return i.clearGrouping()}),sD(40,`
        `),Mp(41,`i`,14),sD(42,` Clear grouping
      `),Lc(),sD(43,`
      `),mi(44,`button`,15),Ap(`click`,function(){return i.collapseAllGroups()}),sD(45,`
        `),Mp(46,`i`,16),sD(47,` Collapse all groups
      `),Lc(),sD(48,`
      `),mi(49,`button`,17),Ap(`click`,function(){return i.expandAllGroups()}),sD(50,`
        `),Mp(51,`i`,18),sD(52,` Expand all groups
      `),Lc(),sD(53,`

      `),mi(54,`label`,19),sD(55,`Detail View Rows Shown: `),Lc(),sD(56,`
      `),mi(57,`input`,20),Jv(),Jp(`ngModelChange`,function(r){return uD(i.detailViewRowCount,r)||(i.detailViewRowCount=r),r}),Lc(),sD(58,`
      `),mi(59,`button`,21),Ap(`click`,function(){return i.changeDetailViewRowCount()}),sD(60,`
        Set
      `),Lc(),sD(61,`
      `),mi(62,`label`,22),sD(63,`Server Delay: `),Lc(),sD(64,`
      `),mi(65,`input`,23),Jv(),Jp(`ngModelChange`,function(r){return uD(i.serverWaitDelay,r)||(i.serverWaitDelay=r),r}),Lc(),sD(66,`
    `),Lc(),sD(67,`

    `),mi(68,`div`,10),sD(69,`
      `),mi(70,`div`,11),sD(71,`
        `),mi(72,`button`,24),Ap(`click`,function(){return i.groupByDuration()}),sD(73,`
          Group by Duration
        `),Lc(),sD(74,`
        `),mi(75,`button`,25),Ap(`click`,function(){return i.groupByDurationEffortDriven()}),sD(76,`
          Group by Duration then Effort-Driven
        `),Lc(),sD(77,`
      `),Lc(),sD(78,`
    `),Lc(),sD(79,`

    `),Mp(80,`hr`),sD(81,`

    `),mi(82,`angular-slickgrid`,26),Ap(`onAngularGridCreated`,function(r){return i.angularGridReady(r.detail)}),sD(83,`
    `),Lc(),sD(84,`
  `),Lc(),sD(85,`
`),Lc(),sD(86,`
`)),l&2&&(lv(57),Kp(`ngModel`,i.detailViewRowCount),eE(),lv(8),Kp(`ngModel`,i.serverWaitDelay),eE(),lv(17),_p(`columns`,i.columns)(`options`,i.gridOptions)(`dataset`,i.dataset))},dependencies:[mW,Fn,Le,Xt,bn,zt],encapsulation:2})}}return u})();export{ne as Example47Component};