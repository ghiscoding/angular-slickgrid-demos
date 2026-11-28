import{t as H}from"./chunk-mw1gENvV.js";import{An as jo,B as PA,Kt as D,Nn as mi,Pn as sD,Pt as vI,Un as r,Ut as Ap,Wn as s,Z as Wi,bn as YI,cn as Mp,hn as Qp,in as Lc,jn as lv,mn as QE,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var _=20;var W=(()=>{class m{constructor(){this.translate=D(Wi),this.subscriptions=[],this.hideSubTitle=!1,this.selectedLanguage=jo(``),this.selectedLanguageFile=``,this.fetchResult=jo(``),this.statusClass=jo(`alert alert-light`),this.statusStyle=jo(`display: none`);let n=`en`;this.translate.use(n),this.selectedLanguage.set(n)}ngOnInit(){this.dataset=this.getData(_),this.defineGrid()}angularGridReady(n){this.angularGrid=n}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,minWidth:100,filterable:!0,editor:{model:vI.text}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,minWidth:100,filterable:!0,type:`number`,editor:{model:vI.text}},{id:`%`,name:`% Complete`,field:`percentComplete`,sortable:!0,minWidth:100,filterable:!0,type:`number`,editor:{model:vI.text}},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso,exportWithFormatter:!0,filterable:!0,editor:{model:vI.date}},{id:`finish`,name:`Finish`,field:`finish`,formatter:PA.dateIso,exportWithFormatter:!0,filterable:!0,editor:{model:vI.date}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0,minWidth:100,filterable:!0,type:`boolean`,editor:{model:vI.checkbox}}],this.gridOptions={enableAutoResize:!1,gridHeight:350,gridWidth:800,rowHeight:33,enableExcelCopyBuffer:!0,excelCopyBufferOptions:{onBeforePasteCell:(n,l)=>l.cell>0},autoEdit:!1,editable:!0,enableCellNavigation:!0,enableRowBasedEdit:!0,enableTranslate:!0,i18n:this.translate,rowBasedEditOptions:{allowMultipleRows:!1,onBeforeEditMode:()=>this.clearStatus(),onBeforeRowUpdated:n=>{let{effortDriven:l,percentComplete:a,finish:s,start:u,duration:c,title:f}=n.dataContext;return c>40?(alert(`Sorry, 40 is the maximum allowed duration.`),Promise.resolve(!1)):M(`your-backend-api/endpoint`,{method:`POST`,body:JSON.stringify({effortDriven:l,percentComplete:a,finish:s,start:u,duration:c,title:f}),headers:{"Content-type":`application/json; charset=UTF-8`}}).catch(o=>(console.error(o),!1)).then(o=>{if(o===!1)return this.statusClass.set(`alert alert-danger`),!1;if(typeof o==`object`)return o.json()}).then(o=>(this.statusStyle.set(`display: block`),this.statusClass.set(`alert alert-success`),this.fetchResult.set(o.message),!0))},actionColumnConfig:{width:100,minWidth:100,maxWidth:100},actionButtons:{editButtonClassName:`button-style margin-auto btn-icon px-2 me-1`,iconEditButtonClassName:`mdi mdi-pencil`,cancelButtonClassName:`button-style btn-icon px-2`,cancelButtonTitle:`Cancel row`,cancelButtonTitleKey:`RBE_BTN_CANCEL`,iconCancelButtonClassName:`mdi mdi-undo text-danger`,cancelButtonPrompt:`Are you sure you want to cancel your changes?`,updateButtonClassName:`button-style btn-icon px-2 me-1`,updateButtonTitle:`Update row`,updateButtonTitleKey:`RBE_BTN_UPDATE`,iconUpdateButtonClassName:`mdi mdi-check text-success`,updateButtonPrompt:`Save changes?`,deleteButtonClassName:`button-style btn-icon px-2`,deleteButtonTitle:`Delete row`,iconDeleteButtonClassName:`mdi mdi-trash-can text-danger`,deleteButtonPrompt:`Are you sure you want to delete this row?`}},externalResources:[new H]}}getData(n){let l=[];for(let a=0;a<n;a++){let s=2e3+Math.floor(Math.random()*10),u=Math.floor(Math.random()*11),c=Math.floor(Math.random()*29),f=Math.round(Math.random()*100);l[a]={id:a,title:`Task `+a,duration:Math.round(Math.random()*40)+``,percentComplete:f,start:new Date(s,u+1,c),finish:new Date(s+1,u+1,c),effortDriven:a%5===0}}return l}clearStatus(){this.statusClass.set(`alert alert-light`),this.statusStyle.set(`display: none`),this.fetchResult.set(``)}toggleSingleMultiRowEdit(){let n=s(r({},this.gridOptions),{rowBasedEditOptions:s(r({},this.gridOptions.rowBasedEditOptions),{allowMultipleRows:!this.gridOptions.rowBasedEditOptions?.allowMultipleRows})});this.angularGrid.slickGrid.setOptions(n),this.gridOptions=this.angularGrid.slickGrid.getOptions()}switchLanguage(){let n=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(n).subscribe(()=>{this.selectedLanguage.set(n)}))}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let n=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[n](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=QE({type:m,selectors:[[`ng-component`]],decls:91,vars:7,consts:[[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example35.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/grid-base-row-editing.component.scss`],[1,`has-text-danger`],[`href`,`#/example30`],[`href`,`https://ghiscoding.github.io/slickgrid-universal/#/example19`],[1,`row`,`mb-4`],[1,`col-sm-8`],[`data-test`,`single-multi-toggle`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`toggle-language`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[1,`col-sm-4`],[`data-test`,`fetch-result`,3,`textContent`],[`gridId`,`grid35`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,a){l&1&&(mi(0,`h2`),sD(1,`
  Example 35: Row Based Editing
  `),mi(2,`span`,0),sD(3,`
    `),mi(4,`a`,1),sD(5,`
      `),Mp(6,`span`,2),sD(7,` code
    `),Lc(),sD(8,`
  `),Lc(),sD(9,`
  `),mi(10,`button`,3),Ap(`click`,function(){return a.toggleSubTitle()}),sD(11,`
    `),Mp(12,`span`,4),sD(13,`
  `),Lc(),sD(14,`
`),Lc(),sD(15,`

`),mi(16,`div`,5),sD(17,`
  `),mi(18,`ul`),sD(19,`
    `),mi(20,`li`),sD(21,`
      The Row Based Edit plugin allows you to edit either a single or multiple specific rows at a time, while disabling the rest of the grid
      rows.
    `),Lc(),sD(22,`
    `),mi(23,`li`),sD(24,`
      Editedable rows, as well as modified cells are highlighted with a different color, which you can customize using css variables (see
      `),mi(25,`a`,6),sD(26,`
        grid-base-row-editing.component.scss `),Lc(),sD(27,`)
    `),Lc(),sD(28,`
    `),mi(29,`li`),sD(30,`Modifications are kept track of and if the cancel button is pressed, all modifications are rolled back.`),Lc(),sD(31,`
    `),mi(32,`li`),sD(33,`
      If the save button is pressed, a custom "onBeforeRowUpdated" callback is called, which you can use to save the data with your
      backend.`),Mp(34,`br`),sD(35,`
      The callback needs to return a Promise<boolean> and if the promise resolves to true, then the row will be updated, otherwise it
      will be cancelled and stays in edit mode. You can try out the later by defining a Duration value `),mi(36,`b`),sD(37,`larger than 40`),Lc(),sD(38,`.
      `),Mp(39,`br`),sD(40,`
      `),mi(41,`small`)(42,`span`,7),sD(43,`NOTE:`),Lc(),sD(44,` You can also combine this with e.g. Batch Editing like shown
        `),mi(45,`a`,8),sD(46,`in Example 30`),Lc()(),sD(47,`
    `),Lc(),sD(48,`
    `),mi(49,`li`),sD(50,`
      This example additionally uses the ExcelCopyBuffer Plugin, which you can see also in Slickgrid-Universal
      `),mi(51,`a`,9),sD(52,`example 19`),Lc(),sD(53,`. The example defines a rule that pastes in the
      first column are prohibited. In combination with the Row Based Editing Plugin though, this rule gets enhanced with the fact that only
      the edited rows are allowed to be pasted into, while still respecting the original rule.
    `),Lc(),sD(54,`
  `),Lc(),sD(55,`
`),Lc(),sD(56,`

`),mi(57,`section`),sD(58,`
  `),mi(59,`div`,10),sD(60,`
    `),mi(61,`div`,11),sD(62,`
      `),mi(63,`button`,12),Ap(`click`,function(){return a.toggleSingleMultiRowEdit()}),sD(64,`
        Toggle Single/Multi Row Edit
      `),Lc(),sD(65,`
      `),mi(66,`button`,13),Ap(`click`,function(){return a.switchLanguage()}),sD(67,`
        `),Mp(68,`i`,14),sD(69,`
        Switch Language
      `),Lc(),sD(70,`
      `),mi(71,`b`),sD(72,`Locale:`),Lc(),sD(73,` `),mi(74,`span`,15),sD(75),Lc(),sD(76,`
    `),Lc(),sD(77,`

    `),mi(78,`div`,16),sD(79,`
      `),mi(80,`strong`),sD(81,`Status: `),Lc(),sD(82,`
      `),Mp(83,`span`,17),sD(84,`
    `),Lc(),sD(85,`
  `),Lc(),sD(86,`
`),Lc(),sD(87,`

`),mi(88,`angular-slickgrid`,18),Ap(`onAngularGridCreated`,function(u){return a.angularGridReady(u.detail)}),sD(89,`
`),Lc(),sD(90,`
`)),l&2&&(lv(75),Qp(a.selectedLanguage()+`.json`),lv(3),YI(a.statusClass()),lv(5),_p(`textContent`,a.fetchResult()),lv(5),_p(`columns`,a.columns)(`options`,a.gridOptions)(`dataset`,a.dataset))},dependencies:[mW],styles:[`.alert{padding:8px;margin-bottom:10px}.status-container{min-height:50px}
`],encapsulation:2})}}return m})();function M(m,R){return new Promise(n=>{setTimeout(()=>{n(new Response(JSON.stringify({status:200,message:`success`})))},window.Cypress?10:500)})}export{W as Example35Component};