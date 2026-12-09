import{n as Y,t as T}from"./chunk-CoZbk7Gm.js";import{An as eh,Bn as oE,C as $I,E as Ce,Hn as uD,In as kp,Kt as AD,Mn as hD,Mt as uM,R as Qu,Rn as mi,Sn as XI,Vn as th,Wn as xp,_ as Xt,an as JE,at as eP,b as zt,bt as nM,c as Fn,dn as Np,f as Le,gn as SD,jn as gv,k as Fm,pn as Pc,rt as dW,sn as Kp,v as bn,yt as mk,zn as nE}from"./main-FY5BBAWE.js";import{r as u}from"./chunk-Cf4DhzGY.js";var j=(()=>{class u$1{alertAssignee(o){alert(typeof o==`string`?`Assignee on this task is: ${o.toUpperCase()}`:`No one is assigned to this task.`)}deleteRow(o){confirm(`Are you sure that you want to delete ${o.title}?`)&&(this.addon.collapseAll(),this.dataView.deleteItem(o.id),u(`Deleted row with ${o.title}`,`danger`))}showNotification(o){u(`We just called Parent Method from the Row Detail Child Component on ${o.title}`,`info`)}static{this.ɵfac=function(l){return new(l||u$1)}}static{this.ɵcmp=JE({type:u$1,selectors:[[`ng-component`]],decls:94,vars:15,consts:[[1,`container-fluid`],[1,`row`],[1,`col-3`,`detail-label`],[1,`form-control`,`assignee`,3,`ngModelChange`,`ngModel`],[1,`col-sm-8`],[`data-test`,`assignee-btn`,1,`btn`,`btn-primary`,`btn-sm`,3,`click`],[1,`col-sm-4`],[`data-test`,`delete-btn`,1,`btn`,`btn-primary`,`btn-danger`,`btn-sm`,3,`click`],[`data-test`,`parent-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`]],template:function(l,i){l&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h3`),uD(3),Pc(),uD(4,`
  `),mi(5,`div`,1),uD(6,`
    `),mi(7,`div`,2)(8,`label`),uD(9,`Assignee:`),Pc(),uD(10,` `),mi(11,`input`,3),nE(),th(`ngModelChange`,function(r){return hD(i.model.assignee,r)||(i.model.assignee=r),r}),Pc()(),uD(12,`
    `),mi(13,`div`,2),uD(14,`
      `),mi(15,`label`),uD(16,`Reporter:`),Pc(),uD(17,` `),mi(18,`span`),uD(19),Pc(),uD(20,`
    `),Pc(),uD(21,`
    `),mi(22,`div`,2),uD(23,`
      `),mi(24,`label`),uD(25,`Duration:`),Pc(),uD(26,` `),mi(27,`span`),uD(28),Pc(),uD(29,`
    `),Pc(),uD(30,`
    `),mi(31,`div`,2),uD(32,`
      `),mi(33,`label`),uD(34,`% Complete:`),Pc(),uD(35,` `),mi(36,`span`),uD(37),Pc(),uD(38,`
    `),Pc(),uD(39,`
  `),Pc(),uD(40,`

  `),mi(41,`div`,1),uD(42,`
    `),mi(43,`div`,2),uD(44,`
      `),mi(45,`label`),uD(46,`Start:`),Pc(),uD(47,` `),mi(48,`span`),uD(49),SD(50,`date`),Pc(),uD(51,`
    `),Pc(),uD(52,`
    `),mi(53,`div`,2),uD(54,`
      `),mi(55,`label`),uD(56,`Finish:`),Pc(),uD(57,` `),mi(58,`span`),uD(59),SD(60,`date`),Pc(),uD(61,`
    `),Pc(),uD(62,`
    `),mi(63,`div`,2)(64,`label`),uD(65,`Effort Driven:`),Pc(),uD(66,` `),xp(67,`i`),Pc(),uD(68,`
  `),Pc(),uD(69,`

  `),xp(70,`hr`),uD(71,`

  `),mi(72,`div`,4),uD(73,`
    `),mi(74,`h4`),uD(75,`
      Find out who is the Assignee
      `),mi(76,`small`),uD(77,`
        `),mi(78,`button`,5),kp(`click`,function(){return i.alertAssignee(i.model==null?null:i.model.assignee)}),uD(79,`
          Click Me
        `),Pc(),uD(80,`
      `),Pc(),uD(81,`
    `),Pc(),uD(82,`
  `),Pc(),uD(83,`
  `),mi(84,`div`,6),uD(85,`
    `),mi(86,`button`,7),kp(`click`,function(){return i.deleteRow(i.model)}),uD(87,`Delete Row`),Pc(),uD(88,`
    `),mi(89,`button`,8),kp(`click`,function(){return i.showNotification(i.model)}),uD(90,`
      Call Parent Method
    `),Pc(),uD(91,`
  `),Pc(),uD(92,`
`),Pc(),uD(93,`
`)),l&2&&(gv(3),Kp(i.model?.title),gv(8),eh(`ngModel`,i.model.assignee),oE(),gv(8),Kp(i.model?.reporter),gv(9),Kp(i.model?.duration),gv(9),Kp(i.model?.percentComplete),gv(12),Kp(AD(50,9,i.model==null?null:i.model.start,`yyyy-MM-dd`)),gv(10),Kp(AD(60,12,i.model==null?null:i.model.finish,`yyyy-MM-dd`)),gv(8),XI(i.model?.effortDriven?`mdi mdi-check`:``))},dependencies:[Fn,Le,bn,zt,Fm],styles:[`.detail-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:4px}`,`label[_ngcontent-%COMP%]{font-weight:600}`]})}}return u$1})();var $=250;var J=1e3;var ne=(()=>{class u{constructor(){this._darkMode=!1,this.columns=[],this.dataset=[],this.detailViewRowCount=9,this.hideSubTitle=!1,this.flashAlertType=`info`,this.message=``,this.serverWaitDelay=$}angularGridReady(o){this.angularGrid=o,this.gridObj=o.slickGrid,this.dataviewObj=o.dataView,this.groupByDuration()}get rowDetailInstance(){return this.angularGrid.extensions.rowDetailView?.instance||{}}ngOnInit(){this.defineGrid()}ngOnDestroy(){document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,width:70,filterable:!0,editor:{model:$I.text}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,minWidth:90,filterable:!0},{id:`%`,name:`% Complete`,field:`percentComplete`,minWidth:200,width:250,resizable:!1,filterable:!0,sortable:!0,type:`number`,formatter:eP.percentCompleteBar,groupTotalsFormatter:nM.avgTotalsPercentage,params:{groupFormatterPrefix:`<i>Avg</i>: `}},{id:`start`,name:`Start`,field:`start`,formatter:eP.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Qu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,formatter:eP.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Qu.compoundDate}},{id:`cost`,name:`Cost`,field:`cost`,minWidth:70,width:80,sortable:!0,filterable:!0,filter:{model:Qu.compoundInputNumber},type:`number`,formatter:eP.dollar,groupTotalsFormatter:nM.sumTotalsDollarBold},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,minWidth:100,formatter:eP.checkmarkMaterial,type:`boolean`,filterable:!0,sortable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Qu.singleSelect}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,enableGrouping:!0,enableRowDetailView:!0,darkMode:this._darkMode,externalResources:[T],rowDetailView:{process:o=>this.simulateServerAsyncCall(o),loadOnce:!0,singleRowExpand:!1,useRowClick:!1,panelRows:this.detailViewRowCount,preloadComponent:Y,viewComponent:j},selectionOptions:{selectActiveRow:!0}},this.getData()}getData(){let o=[];for(let l=0;l<J;l++){let i=2e3+Math.floor(Math.random()*10),a=Math.floor(Math.random()*11),r=Math.floor(Math.random()*29),L=Math.round(Math.random()*100),T=Math.round(Math.random()*1e4)/100;o[l]={id:l,title:`Task `+l,duration:Math.floor(Math.random()*100),percentComplete:L,start:new Date(i,a,r),finish:new Date(i,a+1,r),cost:l%3?T:-T,effortDriven:l%5===0}}this.dataset=o}changeDetailViewRowCount(){if(this.angularGrid?.extensionService){let o=this.rowDetailInstance.getOptions();o?.panelRows&&(o.panelRows=this.detailViewRowCount,this.rowDetailInstance.setOptions(o))}}closeAllRowDetail(){this.angularGrid?.extensionService&&this.rowDetailInstance.collapseAll()}clearGrouping(){this.dataviewObj.setGrouping([])}collapseAllGroups(){this.dataviewObj.collapseAllGroups()}expandAllGroups(){this.dataviewObj.expandAllGroups()}groupByDuration(){this.angularGrid.filterService.setSortColumnIcons([{columnId:`duration`,sortAsc:!0}]),this.dataviewObj.setGrouping({getter:`duration`,formatter:o=>`Duration: ${o.value} <span style="color:green">(${o.count} items)</span>`,aggregators:[new mk.Avg(`percentComplete`),new mk.Sum(`cost`)],comparer:(o,l)=>uM.numeric(o.value,l.value,Ce.asc),aggregateCollapsed:!1,lazyTotalsCalculation:!0}),this.gridObj.invalidate()}groupByDurationEffortDriven(){this.angularGrid.filterService.setSortColumnIcons([{columnId:`duration`,sortAsc:!0},{columnId:`effortDriven`,sortAsc:!0}]),this.dataviewObj.setGrouping([{getter:`duration`,formatter:l=>`Duration: ${l.value} <span style="color:green">(${l.count} items)</span>`,aggregators:[new mk.Sum(`duration`),new mk.Sum(`cost`)],aggregateCollapsed:!0,lazyTotalsCalculation:!0},{getter:`effortDriven`,formatter:l=>`Effort-Driven: ${l.value?`True`:`False`} <span style="color:green">(${l.count} items)</span>`,aggregators:[new mk.Avg(`percentComplete`),new mk.Sum(`cost`)],collapsed:!0,lazyTotalsCalculation:!0}]),this.gridObj.invalidate()}simulateServerAsyncCall(o){let l=[`John Doe`,`Jane Doe`,`Chuck Norris`,`Bumblebee`,`Jackie Chan`,`Elvis Presley`,`Bob Marley`,`Mohammed Ali`,`Bruce Lee`,`Rocky Balboa`];return new Promise(i=>{setTimeout(()=>{let a=o;a.assignee=l[this.randomNumber(0,9)]||``,a.reporter=l[this.randomNumber(0,9)]||``,i(a)},this.serverWaitDelay)})}toggleDarkMode(){this._darkMode=!this._darkMode,this.toggleBodyBackground(),this.angularGrid.slickGrid?.setOptions({darkMode:this._darkMode}),this.closeAllRowDetail()}toggleBodyBackground(){this._darkMode?(document.querySelector(`.panel-wm-content`).classList.add(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`dark`):(document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let o=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[o](`hidden`),this.angularGrid.resizerService.resizeGrid(2)}randomNumber(o,l){return Math.floor(Math.random()*(l-o+1)+o)}static{this.ɵfac=function(l){return new(l||u)}}static{this.ɵcmp=JE({type:u,selectors:[[`ng-component`]],decls:87,vars:5,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example47.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[`type`,`button`,`data-test`,`toggle-dark-mode`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-theme-light-dark`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/row-detail`,`target`,`_blank`],[`className`,`row`],[`className`,`col-sm-12 d-flex gap-4px`],[`type`,`button`,`data-test`,`collapse-all-rowdetail-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`type`,`button`,`data-test`,`clear-grouping-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`type`,`button`,`data-test`,`collapse-all-groups-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-collapse`],[`type`,`button`,`data-test`,`expand-all-groups-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-expand`],[`for`,`detailViewRowCount`],[`id`,`detailViewRowCount`,`type`,`number`,2,`height`,`22px`,`width`,`40px`,3,`ngModelChange`,`ngModel`],[`type`,`button`,`data-test`,`set-count-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`for`,`serverdelay`,1,`ms-2`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`height`,`26px`,`width`,`55px`,3,`ngModelChange`,`ngModel`],[`data-test`,`group-duration-sort-value-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`group-duration-effort-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`gridId`,`grid47`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,i){l&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 47: Row Detail View + Grouping
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return i.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
    `),mi(17,`button`,6),kp(`click`,function(){return i.toggleDarkMode()}),uD(18,`
      `),xp(19,`span`,7),uD(20,`
      `),mi(21,`span`),uD(22,`Toggle Light/Dark`),Pc(),uD(23,`
    `),Pc(),uD(24,`
  `),Pc(),uD(25,`

  `),mi(26,`div`,8),uD(27,`
    Provide ability for Row Detail to work with Grouping, see (`),mi(28,`a`,9),uD(29,`Wiki docs`),Pc(),uD(30,`)
  `),Pc(),uD(31,`

  `),mi(32,`div`,10),uD(33,`
    `),mi(34,`div`,11),uD(35,`
      `),mi(36,`button`,12),kp(`click`,function(){return i.closeAllRowDetail()}),uD(37,`
        Close All Row Details
      `),Pc(),uD(38,`
      `),mi(39,`button`,13),kp(`click`,function(){return i.clearGrouping()}),uD(40,`
        `),xp(41,`i`,14),uD(42,` Clear grouping
      `),Pc(),uD(43,`
      `),mi(44,`button`,15),kp(`click`,function(){return i.collapseAllGroups()}),uD(45,`
        `),xp(46,`i`,16),uD(47,` Collapse all groups
      `),Pc(),uD(48,`
      `),mi(49,`button`,17),kp(`click`,function(){return i.expandAllGroups()}),uD(50,`
        `),xp(51,`i`,18),uD(52,` Expand all groups
      `),Pc(),uD(53,`

      `),mi(54,`label`,19),uD(55,`Detail View Rows Shown: `),Pc(),uD(56,`
      `),mi(57,`input`,20),nE(),th(`ngModelChange`,function(r){return hD(i.detailViewRowCount,r)||(i.detailViewRowCount=r),r}),Pc(),uD(58,`
      `),mi(59,`button`,21),kp(`click`,function(){return i.changeDetailViewRowCount()}),uD(60,`
        Set
      `),Pc(),uD(61,`
      `),mi(62,`label`,22),uD(63,`Server Delay: `),Pc(),uD(64,`
      `),mi(65,`input`,23),nE(),th(`ngModelChange`,function(r){return hD(i.serverWaitDelay,r)||(i.serverWaitDelay=r),r}),Pc(),uD(66,`
    `),Pc(),uD(67,`

    `),mi(68,`div`,10),uD(69,`
      `),mi(70,`div`,11),uD(71,`
        `),mi(72,`button`,24),kp(`click`,function(){return i.groupByDuration()}),uD(73,`
          Group by Duration
        `),Pc(),uD(74,`
        `),mi(75,`button`,25),kp(`click`,function(){return i.groupByDurationEffortDriven()}),uD(76,`
          Group by Duration then Effort-Driven
        `),Pc(),uD(77,`
      `),Pc(),uD(78,`
    `),Pc(),uD(79,`

    `),xp(80,`hr`),uD(81,`

    `),mi(82,`angular-slickgrid`,26),kp(`onAngularGridCreated`,function(r){return i.angularGridReady(r.detail)}),uD(83,`
    `),Pc(),uD(84,`
  `),Pc(),uD(85,`
`),Pc(),uD(86,`
`)),l&2&&(gv(57),eh(`ngModel`,i.detailViewRowCount),oE(),gv(8),eh(`ngModel`,i.serverWaitDelay),oE(),gv(17),Np(`columns`,i.columns)(`options`,i.gridOptions)(`dataset`,i.dataset))},dependencies:[dW,Fn,Le,Xt,bn,zt],encapsulation:2})}}return u})();export{ne as Example47Component};