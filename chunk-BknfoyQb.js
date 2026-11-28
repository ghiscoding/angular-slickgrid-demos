import{n as Y$1,t as T}from"./chunk-B-6DCDfU.js";import{$t as Jp,B as PA,Bn as xI,Dn as eE,Gt as CD,In as uD,Nn as mi,On as fD,Pn as sD,Pt as vI,Rn as vI$1,Ut as Ap,X as Vu,Yt as Hc,Zt as II,_ as Xt,b as zt,bn as YI,c as Fn,cn as Mp,en as Jv,f as Le,hn as Qp,in as Lc,jn as lv,mn as QE,q as Sm,sn as MD,tn as Kp,v as bn,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var L=(()=>{class s{constructor(){this.model={}}alertAssignee(l){alert(typeof l==`string`?`Assignee on this task is: ${l.toUpperCase()}`:`No one is assigned to this task.`)}deleteRow(l){confirm(`Are you sure that you want to delete ${l.title}?`)&&(this.addon.collapseAll(),this.dataView.deleteItem(l.rowId),this.parentRef.showFlashMessage(`Deleted row with ${l.title}`,`danger`))}callParentMethod(l){this.parentRef.showFlashMessage(`We just called Parent Method from the Row Detail Child Component on ${l.title}`)}static{this.ɵfac=function(a){return new(a||s)}}static{this.ɵcmp=QE({type:s,selectors:[[`ng-component`]],decls:94,vars:15,consts:[[1,`container-fluid`],[1,`row`],[1,`col-3`,`detail-label`],[1,`form-control`,3,`ngModelChange`,`ngModel`],[1,`col-sm-8`],[`data-test`,`assignee-btn`,1,`btn`,`btn-primary`,`btn-sm`,3,`click`],[1,`col-sm-4`],[`data-test`,`delete-btn`,1,`btn`,`btn-primary`,`btn-danger`,`btn-sm`,3,`click`],[`data-test`,`parent-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`]],template:function(a,i){a&1&&(mi(0,`div`,0),sD(1,`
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
    `),mi(89,`button`,8),Ap(`click`,function(){return i.callParentMethod(i.model)}),sD(90,`
      Call Parent Method
    `),Lc(),sD(91,`
  `),Lc(),sD(92,`
`),Lc(),sD(93,`
`)),a&2&&(lv(3),Qp(i.model?.title),lv(8),Kp(`ngModel`,i.model.assignee),eE(),lv(8),Qp(i.model?.reporter),lv(9),Qp(i.model?.duration),lv(9),Qp(i.model?.percentComplete),lv(12),Qp(MD(50,9,i.model==null?null:i.model.start,`yyyy-MM-dd`)),lv(10),Qp(MD(60,12,i.model==null?null:i.model.finish,`yyyy-MM-dd`)),lv(8),YI(i.model?.effortDriven?`mdi mdi-check`:``))},dependencies:[Fn,Le,bn,zt,Sm],styles:[`.detail-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:4px}`,`label[_ngcontent-%COMP%]{font-weight:600}`]})}}return s})();function J(s,K){if(s&1&&(sD(0,`
      `),mi(1,`div`,21),sD(2),Lc(),sD(3,`
    `)),s&2){let l=xI();lv(),YI(fD(`alert alert-`,l.flashAlertType,` col-sm-6`)),lv(),Hc(`
        `,l.message,`
      `)}}var Y=250;var j=1e3;var ne=(()=>{class s{constructor(){this._darkMode=!1,this.columns=[],this.dataset=[],this.detailViewRowCount=9,this.hideSubTitle=!1,this.flashAlertType=`info`,this.message=``,this.serverWaitDelay=Y}angularGridReady(l){this.angularGrid=l}get rowDetailInstance(){return this.angularGrid.extensions.rowDetailView?.instance||{}}ngOnInit(){this.defineGrid()}ngOnDestroy(){document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,width:70,filterable:!0,editor:{model:vI.text}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,minWidth:90,filterable:!0},{id:`percent2`,name:`% Complete`,field:`percentComplete2`,editor:{model:vI.slider},formatter:PA.progressBar,type:`number`,sortable:!0,minWidth:100,filterable:!0,filter:{model:Vu.slider,operator:`>`}},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,formatter:PA.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,minWidth:100,formatter:PA.checkmarkMaterial,type:`boolean`,filterable:!0,sortable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Vu.singleSelect}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,enableRowDetailView:!0,darkMode:this._darkMode,datasetIdPropertyName:`rowId`,externalResources:[T],rowDetailView:{process:l=>this.simulateServerAsyncCall(l),loadOnce:!0,singleRowExpand:!1,useRowClick:!0,panelRows:this.detailViewRowCount,preloadComponent:Y$1,viewComponent:L,parentRef:this,onBeforeRowDetailToggle:(l,a)=>(console.log(`before toggling row detail`,a.item),!0)},selectionOptions:{selectActiveRow:!0}},this.getData()}getData(){let l=[];for(let a=0;a<j;a++){let i=2e3+Math.floor(Math.random()*10),o=Math.floor(Math.random()*11),r=Math.floor(Math.random()*29),v=Math.round(Math.random()*100);l[a]={rowId:a,title:`Task `+a,duration:a%33===0?null:Math.floor(Math.random()*100)+1,percentComplete:v,percentComplete2:v,percentCompleteNumber:v,start:new Date(i,o,r),finish:new Date(i,o+1,r),effortDriven:a%5===0}}this.dataset=l}changeDetailViewRowCount(){if(this.angularGrid?.extensionService){let l=this.rowDetailInstance.getOptions();l?.panelRows&&(l.panelRows=this.detailViewRowCount,this.rowDetailInstance.setOptions(l))}}changeEditableGrid(){return this.rowDetailInstance.collapseAll(),this.rowDetailInstance.addonOptions.useRowClick=!1,this.gridOptions.autoCommitEdit=!this.gridOptions.autoCommitEdit,this.angularGrid?.slickGrid.setOptions({editable:!0,autoEdit:!0,enableCellNavigation:!0}),!0}closeAllRowDetail(){this.angularGrid?.extensionService&&this.rowDetailInstance.collapseAll()}showFlashMessage(l,a=`info`){this.message=l,this.flashAlertType=a}simulateServerAsyncCall(l){let a=[`John Doe`,`Jane Doe`,`Chuck Norris`,`Bumblebee`,`Jackie Chan`,`Elvis Presley`,`Bob Marley`,`Mohammed Ali`,`Bruce Lee`,`Rocky Balboa`];return new Promise(i=>{setTimeout(()=>{let o=l;o.assignee=a[this.randomNumber(0,9)]||``,o.reporter=a[this.randomNumber(0,9)]||``,i(o)},this.serverWaitDelay)})}toggleDarkMode(){this._darkMode=!this._darkMode,this.toggleBodyBackground(),this.angularGrid.slickGrid?.setOptions({darkMode:this._darkMode}),this.closeAllRowDetail()}toggleBodyBackground(){this._darkMode?(document.querySelector(`.panel-wm-content`).classList.add(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`dark`):(document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let l=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[l](`hidden`),this.angularGrid.resizerService.resizeGrid(2)}randomNumber(l,a){return Math.floor(Math.random()*(a-l+1)+l)}static{this.ɵfac=function(a){return new(a||s)}}static{this.ɵcmp=QE({type:s,selectors:[[`ng-component`]],decls:79,vars:6,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example19.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[`data-test`,`toggle-dark-mode`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-theme-light-dark`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/row-detail`,`target`,`_blank`],[1,`row`],[1,`col-sm-6`],[`data-test`,`editable-grid-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`collapse-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`d-inline-flex`,`gap-4px`],[`for`,`detailViewRowCount`],[`id`,`detailViewRowCount`,`type`,`number`,2,`height`,`22px`,`width`,`40px`,3,`ngModelChange`,`ngModel`],[`data-test`,`set-count-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`for`,`serverdelay`,1,`ms-2`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`height`,`26px`,`width`,`55px`,3,`ngModelChange`,`ngModel`],[`gridId`,`grid19`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[`data-test`,`flash-msg`]],template:function(a,i){a&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 19: Row Detail View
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
    Add functionality to show extra information with a Row Detail View, (`),mi(28,`a`,9),sD(29,`Wiki docs`),Lc(),sD(30,`)
    `),mi(31,`ul`),sD(32,`
      `),mi(33,`li`),sD(34,`Click on the row "+" icon or anywhere on the row to open it (the latter can be changed via property "useRowClick: false")`),Lc(),sD(35,`
      `),mi(36,`li`),sD(37,`Pass a View/Model as a Template to the Row Detail`),Lc(),sD(38,`
      `),mi(39,`li`),sD(40,`
        You can use "expandableOverride()" callback to override logic to display expand icon on every row (for example only show it every
        2nd row)
      `),Lc(),sD(41,`
    `),Lc(),sD(42,`
  `),Lc(),sD(43,`

  `),mi(44,`div`,10),sD(45,`
    `),mi(46,`div`,11),sD(47,`
      `),mi(48,`button`,12),Ap(`click`,function(){return i.changeEditableGrid()}),sD(49,`
        Make Grid Editable
      `),Lc(),sD(50,`
      `),mi(51,`button`,13),Ap(`click`,function(){return i.closeAllRowDetail()}),sD(52,`
        Close All Row Details
      `),Lc(),sD(53,`
      \xA0\xA0

      `),mi(54,`span`,14),sD(55,`
        `),mi(56,`label`,15),sD(57,`Detail View Rows Shown: `),Lc(),sD(58,`
        `),mi(59,`input`,16),Jv(),Jp(`ngModelChange`,function(r){return uD(i.detailViewRowCount,r)||(i.detailViewRowCount=r),r}),Lc(),sD(60,`
        `),mi(61,`button`,17),Ap(`click`,function(){return i.changeDetailViewRowCount()}),sD(62,`
          Set
        `),Lc(),sD(63,`
        `),mi(64,`label`,18),sD(65,`Server Delay: `),Lc(),sD(66,`
        `),mi(67,`input`,19),Jv(),Jp(`ngModelChange`,function(r){return uD(i.serverWaitDelay,r)||(i.serverWaitDelay=r),r}),Lc(),sD(68,`
      `),Lc(),sD(69,`
    `),Lc(),sD(70,`
    `),vI$1(71,J,4,4),Lc(),sD(72,`

  `),Mp(73,`hr`),sD(74,`

  `),mi(75,`angular-slickgrid`,20),Ap(`onAngularGridCreated`,function(r){return i.angularGridReady(r.detail)}),sD(76,`
  `),Lc(),sD(77,`
`),Lc(),sD(78,`
`)),a&2&&(lv(59),Kp(`ngModel`,i.detailViewRowCount),eE(),lv(8),Kp(`ngModel`,i.serverWaitDelay),eE(),lv(4),II(i.message?71:-1),lv(4),_p(`columns`,i.columns)(`options`,i.gridOptions)(`dataset`,i.dataset))},dependencies:[mW,Fn,Le,Xt,bn,zt],encapsulation:2})}}return s})();export{ne as Example19Component};