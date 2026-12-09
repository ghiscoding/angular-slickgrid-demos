import{n as Y$1,t as T}from"./chunk-CoZbk7Gm.js";import{An as eh,Bn as oE,C as $I,Dn as bI,Fn as kI,Hn as uD,In as kp,Jt as Bc,Kt as AD,Ln as mD,Mn as hD,R as Qu,Rn as mi,Sn as XI,Vn as th,Wn as xp,_ as Xt,an as JE,at as eP,b as zt,c as Fn,dn as Np,f as Le,gn as SD,jn as gv,k as Fm,pn as Pc,rt as dW,sn as Kp,v as bn,yn as TI,zn as nE}from"./main-FY5BBAWE.js";var L=(()=>{class s{constructor(){this.model={}}alertAssignee(l){alert(typeof l==`string`?`Assignee on this task is: ${l.toUpperCase()}`:`No one is assigned to this task.`)}deleteRow(l){confirm(`Are you sure that you want to delete ${l.title}?`)&&(this.addon.collapseAll(),this.dataView.deleteItem(l.rowId),this.parentRef.showFlashMessage(`Deleted row with ${l.title}`,`danger`))}callParentMethod(l){this.parentRef.showFlashMessage(`We just called Parent Method from the Row Detail Child Component on ${l.title}`)}static{this.ɵfac=function(a){return new(a||s)}}static{this.ɵcmp=JE({type:s,selectors:[[`ng-component`]],decls:94,vars:15,consts:[[1,`container-fluid`],[1,`row`],[1,`col-3`,`detail-label`],[1,`form-control`,3,`ngModelChange`,`ngModel`],[1,`col-sm-8`],[`data-test`,`assignee-btn`,1,`btn`,`btn-primary`,`btn-sm`,3,`click`],[1,`col-sm-4`],[`data-test`,`delete-btn`,1,`btn`,`btn-primary`,`btn-danger`,`btn-sm`,3,`click`],[`data-test`,`parent-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`]],template:function(a,i){a&1&&(mi(0,`div`,0),uD(1,`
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
    `),mi(89,`button`,8),kp(`click`,function(){return i.callParentMethod(i.model)}),uD(90,`
      Call Parent Method
    `),Pc(),uD(91,`
  `),Pc(),uD(92,`
`),Pc(),uD(93,`
`)),a&2&&(gv(3),Kp(i.model?.title),gv(8),eh(`ngModel`,i.model.assignee),oE(),gv(8),Kp(i.model?.reporter),gv(9),Kp(i.model?.duration),gv(9),Kp(i.model?.percentComplete),gv(12),Kp(AD(50,9,i.model==null?null:i.model.start,`yyyy-MM-dd`)),gv(10),Kp(AD(60,12,i.model==null?null:i.model.finish,`yyyy-MM-dd`)),gv(8),XI(i.model?.effortDriven?`mdi mdi-check`:``))},dependencies:[Fn,Le,bn,zt,Fm],styles:[`.detail-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:4px}`,`label[_ngcontent-%COMP%]{font-weight:600}`]})}}return s})();function J(s,K){if(s&1&&(uD(0,`
      `),mi(1,`div`,21),uD(2),Pc(),uD(3,`
    `)),s&2){let l=kI();gv(),XI(mD(`alert alert-`,l.flashAlertType,` col-sm-6`)),gv(),Bc(`
        `,l.message,`
      `)}}var Y=250;var j=1e3;var ne=(()=>{class s{constructor(){this._darkMode=!1,this.columns=[],this.dataset=[],this.detailViewRowCount=9,this.hideSubTitle=!1,this.flashAlertType=`info`,this.message=``,this.serverWaitDelay=Y}angularGridReady(l){this.angularGrid=l}get rowDetailInstance(){return this.angularGrid.extensions.rowDetailView?.instance||{}}ngOnInit(){this.defineGrid()}ngOnDestroy(){document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,width:70,filterable:!0,editor:{model:$I.text}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,minWidth:90,filterable:!0},{id:`percent2`,name:`% Complete`,field:`percentComplete2`,editor:{model:$I.slider},formatter:eP.progressBar,type:`number`,sortable:!0,minWidth:100,filterable:!0,filter:{model:Qu.slider,operator:`>`}},{id:`start`,name:`Start`,field:`start`,formatter:eP.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Qu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,formatter:eP.dateIso,sortable:!0,type:`date`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Qu.compoundDate}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,minWidth:100,formatter:eP.checkmarkMaterial,type:`boolean`,filterable:!0,sortable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Qu.singleSelect}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,enableRowDetailView:!0,darkMode:this._darkMode,datasetIdPropertyName:`rowId`,externalResources:[T],rowDetailView:{process:l=>this.simulateServerAsyncCall(l),loadOnce:!0,singleRowExpand:!1,useRowClick:!0,panelRows:this.detailViewRowCount,preloadComponent:Y$1,viewComponent:L,parentRef:this,onBeforeRowDetailToggle:(l,a)=>(console.log(`before toggling row detail`,a.item),!0)},selectionOptions:{selectActiveRow:!0}},this.getData()}getData(){let l=[];for(let a=0;a<j;a++){let i=2e3+Math.floor(Math.random()*10),o=Math.floor(Math.random()*11),r=Math.floor(Math.random()*29),v=Math.round(Math.random()*100);l[a]={rowId:a,title:`Task `+a,duration:a%33===0?null:Math.floor(Math.random()*100)+1,percentComplete:v,percentComplete2:v,percentCompleteNumber:v,start:new Date(i,o,r),finish:new Date(i,o+1,r),effortDriven:a%5===0}}this.dataset=l}changeDetailViewRowCount(){if(this.angularGrid?.extensionService){let l=this.rowDetailInstance.getOptions();l?.panelRows&&(l.panelRows=this.detailViewRowCount,this.rowDetailInstance.setOptions(l))}}changeEditableGrid(){return this.rowDetailInstance.collapseAll(),this.rowDetailInstance.addonOptions.useRowClick=!1,this.gridOptions.autoCommitEdit=!this.gridOptions.autoCommitEdit,this.angularGrid?.slickGrid.setOptions({editable:!0,autoEdit:!0,enableCellNavigation:!0}),!0}closeAllRowDetail(){this.angularGrid?.extensionService&&this.rowDetailInstance.collapseAll()}showFlashMessage(l,a=`info`){this.message=l,this.flashAlertType=a}simulateServerAsyncCall(l){let a=[`John Doe`,`Jane Doe`,`Chuck Norris`,`Bumblebee`,`Jackie Chan`,`Elvis Presley`,`Bob Marley`,`Mohammed Ali`,`Bruce Lee`,`Rocky Balboa`];return new Promise(i=>{setTimeout(()=>{let o=l;o.assignee=a[this.randomNumber(0,9)]||``,o.reporter=a[this.randomNumber(0,9)]||``,i(o)},this.serverWaitDelay)})}toggleDarkMode(){this._darkMode=!this._darkMode,this.toggleBodyBackground(),this.angularGrid.slickGrid?.setOptions({darkMode:this._darkMode}),this.closeAllRowDetail()}toggleBodyBackground(){this._darkMode?(document.querySelector(`.panel-wm-content`).classList.add(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`dark`):(document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let l=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[l](`hidden`),this.angularGrid.resizerService.resizeGrid(2)}randomNumber(l,a){return Math.floor(Math.random()*(a-l+1)+l)}static{this.ɵfac=function(a){return new(a||s)}}static{this.ɵcmp=JE({type:s,selectors:[[`ng-component`]],decls:79,vars:6,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example19.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[`data-test`,`toggle-dark-mode`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-theme-light-dark`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/row-detail`,`target`,`_blank`],[1,`row`],[1,`col-sm-6`],[`data-test`,`editable-grid-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`collapse-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`d-inline-flex`,`gap-4px`],[`for`,`detailViewRowCount`],[`id`,`detailViewRowCount`,`type`,`number`,2,`height`,`22px`,`width`,`40px`,3,`ngModelChange`,`ngModel`],[`data-test`,`set-count-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[`for`,`serverdelay`,1,`ms-2`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`height`,`26px`,`width`,`55px`,3,`ngModelChange`,`ngModel`],[`gridId`,`grid19`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[`data-test`,`flash-msg`]],template:function(a,i){a&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 19: Row Detail View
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
    Add functionality to show extra information with a Row Detail View, (`),mi(28,`a`,9),uD(29,`Wiki docs`),Pc(),uD(30,`)
    `),mi(31,`ul`),uD(32,`
      `),mi(33,`li`),uD(34,`Click on the row "+" icon or anywhere on the row to open it (the latter can be changed via property "useRowClick: false")`),Pc(),uD(35,`
      `),mi(36,`li`),uD(37,`Pass a View/Model as a Template to the Row Detail`),Pc(),uD(38,`
      `),mi(39,`li`),uD(40,`
        You can use "expandableOverride()" callback to override logic to display expand icon on every row (for example only show it every
        2nd row)
      `),Pc(),uD(41,`
    `),Pc(),uD(42,`
  `),Pc(),uD(43,`

  `),mi(44,`div`,10),uD(45,`
    `),mi(46,`div`,11),uD(47,`
      `),mi(48,`button`,12),kp(`click`,function(){return i.changeEditableGrid()}),uD(49,`
        Make Grid Editable
      `),Pc(),uD(50,`
      `),mi(51,`button`,13),kp(`click`,function(){return i.closeAllRowDetail()}),uD(52,`
        Close All Row Details
      `),Pc(),uD(53,`
      \xA0\xA0

      `),mi(54,`span`,14),uD(55,`
        `),mi(56,`label`,15),uD(57,`Detail View Rows Shown: `),Pc(),uD(58,`
        `),mi(59,`input`,16),nE(),th(`ngModelChange`,function(r){return hD(i.detailViewRowCount,r)||(i.detailViewRowCount=r),r}),Pc(),uD(60,`
        `),mi(61,`button`,17),kp(`click`,function(){return i.changeDetailViewRowCount()}),uD(62,`
          Set
        `),Pc(),uD(63,`
        `),mi(64,`label`,18),uD(65,`Server Delay: `),Pc(),uD(66,`
        `),mi(67,`input`,19),nE(),th(`ngModelChange`,function(r){return hD(i.serverWaitDelay,r)||(i.serverWaitDelay=r),r}),Pc(),uD(68,`
      `),Pc(),uD(69,`
    `),Pc(),uD(70,`
    `),TI(71,J,4,4),Pc(),uD(72,`

  `),xp(73,`hr`),uD(74,`

  `),mi(75,`angular-slickgrid`,20),kp(`onAngularGridCreated`,function(r){return i.angularGridReady(r.detail)}),uD(76,`
  `),Pc(),uD(77,`
`),Pc(),uD(78,`
`)),a&2&&(gv(59),eh(`ngModel`,i.detailViewRowCount),oE(),gv(8),eh(`ngModel`,i.serverWaitDelay),oE(),gv(4),bI(i.message?71:-1),gv(4),Np(`columns`,i.columns)(`options`,i.gridOptions)(`dataset`,i.dataset))},dependencies:[dW,Fn,Le,Xt,bn,zt],encapsulation:2})}}return s})();export{ne as Example19Component};