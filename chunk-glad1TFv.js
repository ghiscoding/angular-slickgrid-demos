import{t as R}from"./chunk-Couf2zyc.js";import{C as $I,Gn as r,H as Wi,Hn as uD,In as kp,Kn as s,Rn as mi,Sn as XI,Wn as xp,Xt as D,an as JE,at as eP,dn as Np,en as Fo,jn as gv,pn as Pc,rt as dW,sn as Kp}from"./main-FY5BBAWE.js";var _=20;var W=(()=>{class m{constructor(){this.translate=D(Wi),this.subscriptions=[],this.hideSubTitle=!1,this.selectedLanguage=Fo(``),this.selectedLanguageFile=``,this.fetchResult=Fo(``),this.statusClass=Fo(`alert alert-light`),this.statusStyle=Fo(`display: none`);let n=`en`;this.translate.use(n),this.selectedLanguage.set(n)}ngOnInit(){this.dataset=this.getData(_),this.defineGrid()}angularGridReady(n){this.angularGrid=n}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,minWidth:100,filterable:!0,editor:{model:$I.text}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,minWidth:100,filterable:!0,type:`number`,editor:{model:$I.text}},{id:`%`,name:`% Complete`,field:`percentComplete`,sortable:!0,minWidth:100,filterable:!0,type:`number`,editor:{model:$I.text}},{id:`start`,name:`Start`,field:`start`,formatter:eP.dateIso,exportWithFormatter:!0,filterable:!0,editor:{model:$I.date}},{id:`finish`,name:`Finish`,field:`finish`,formatter:eP.dateIso,exportWithFormatter:!0,filterable:!0,editor:{model:$I.date}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0,minWidth:100,filterable:!0,type:`boolean`,editor:{model:$I.checkbox}}],this.gridOptions={enableAutoResize:!1,gridHeight:350,gridWidth:800,rowHeight:33,enableExcelCopyBuffer:!0,excelCopyBufferOptions:{onBeforePasteCell:(n,l)=>l.cell>0},autoEdit:!1,editable:!0,enableCellNavigation:!0,enableRowBasedEdit:!0,enableTranslate:!0,i18n:this.translate,rowBasedEditOptions:{allowMultipleRows:!1,onBeforeEditMode:()=>this.clearStatus(),onBeforeRowUpdated:n=>{let{effortDriven:l,percentComplete:a,finish:s,start:u,duration:c,title:f}=n.dataContext;return c>40?(alert(`Sorry, 40 is the maximum allowed duration.`),Promise.resolve(!1)):M(`your-backend-api/endpoint`,{method:`POST`,body:JSON.stringify({effortDriven:l,percentComplete:a,finish:s,start:u,duration:c,title:f}),headers:{"Content-type":`application/json; charset=UTF-8`}}).catch(o=>(console.error(o),!1)).then(o=>{if(o===!1)return this.statusClass.set(`alert alert-danger`),!1;if(typeof o==`object`)return o.json()}).then(o=>(this.statusStyle.set(`display: block`),this.statusClass.set(`alert alert-success`),this.fetchResult.set(o.message),!0))},actionColumnConfig:{width:100,minWidth:100,maxWidth:100},actionButtons:{editButtonClassName:`button-style margin-auto btn-icon px-2 me-1`,iconEditButtonClassName:`mdi mdi-pencil`,cancelButtonClassName:`button-style btn-icon px-2`,cancelButtonTitle:`Cancel row`,cancelButtonTitleKey:`RBE_BTN_CANCEL`,iconCancelButtonClassName:`mdi mdi-undo text-danger`,cancelButtonPrompt:`Are you sure you want to cancel your changes?`,updateButtonClassName:`button-style btn-icon px-2 me-1`,updateButtonTitle:`Update row`,updateButtonTitleKey:`RBE_BTN_UPDATE`,iconUpdateButtonClassName:`mdi mdi-check text-success`,updateButtonPrompt:`Save changes?`,deleteButtonClassName:`button-style btn-icon px-2`,deleteButtonTitle:`Delete row`,iconDeleteButtonClassName:`mdi mdi-trash-can text-danger`,deleteButtonPrompt:`Are you sure you want to delete this row?`}},externalResources:[new R]}}getData(n){let l=[];for(let a=0;a<n;a++){let s=2e3+Math.floor(Math.random()*10),u=Math.floor(Math.random()*11),c=Math.floor(Math.random()*29),f=Math.round(Math.random()*100);l[a]={id:a,title:`Task `+a,duration:Math.round(Math.random()*40)+``,percentComplete:f,start:new Date(s,u+1,c),finish:new Date(s+1,u+1,c),effortDriven:a%5===0}}return l}clearStatus(){this.statusClass.set(`alert alert-light`),this.statusStyle.set(`display: none`),this.fetchResult.set(``)}toggleSingleMultiRowEdit(){let n=s(r({},this.gridOptions),{rowBasedEditOptions:s(r({},this.gridOptions.rowBasedEditOptions),{allowMultipleRows:!this.gridOptions.rowBasedEditOptions?.allowMultipleRows})});this.angularGrid.slickGrid.setOptions(n),this.gridOptions=this.angularGrid.slickGrid.getOptions()}switchLanguage(){let n=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(n).subscribe(()=>{this.selectedLanguage.set(n)}))}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let n=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[n](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=JE({type:m,selectors:[[`ng-component`]],decls:91,vars:7,consts:[[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example35.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/grid-base-row-editing.component.scss`],[1,`has-text-danger`],[`href`,`#/example30`],[`href`,`https://ghiscoding.github.io/slickgrid-universal/#/example19`],[1,`row`,`mb-4`],[1,`col-sm-8`],[`data-test`,`single-multi-toggle`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`toggle-language`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[1,`col-sm-4`],[`data-test`,`fetch-result`,3,`textContent`],[`gridId`,`grid35`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,a){l&1&&(mi(0,`h2`),uD(1,`
  Example 35: Row Based Editing
  `),mi(2,`span`,0),uD(3,`
    `),mi(4,`a`,1),uD(5,`
      `),xp(6,`span`,2),uD(7,` code
    `),Pc(),uD(8,`
  `),Pc(),uD(9,`
  `),mi(10,`button`,3),kp(`click`,function(){return a.toggleSubTitle()}),uD(11,`
    `),xp(12,`span`,4),uD(13,`
  `),Pc(),uD(14,`
`),Pc(),uD(15,`

`),mi(16,`div`,5),uD(17,`
  `),mi(18,`ul`),uD(19,`
    `),mi(20,`li`),uD(21,`
      The Row Based Edit plugin allows you to edit either a single or multiple specific rows at a time, while disabling the rest of the grid
      rows.
    `),Pc(),uD(22,`
    `),mi(23,`li`),uD(24,`
      Editedable rows, as well as modified cells are highlighted with a different color, which you can customize using css variables (see
      `),mi(25,`a`,6),uD(26,`
        grid-base-row-editing.component.scss `),Pc(),uD(27,`)
    `),Pc(),uD(28,`
    `),mi(29,`li`),uD(30,`Modifications are kept track of and if the cancel button is pressed, all modifications are rolled back.`),Pc(),uD(31,`
    `),mi(32,`li`),uD(33,`
      If the save button is pressed, a custom "onBeforeRowUpdated" callback is called, which you can use to save the data with your
      backend.`),xp(34,`br`),uD(35,`
      The callback needs to return a Promise<boolean> and if the promise resolves to true, then the row will be updated, otherwise it
      will be cancelled and stays in edit mode. You can try out the later by defining a Duration value `),mi(36,`b`),uD(37,`larger than 40`),Pc(),uD(38,`.
      `),xp(39,`br`),uD(40,`
      `),mi(41,`small`)(42,`span`,7),uD(43,`NOTE:`),Pc(),uD(44,` You can also combine this with e.g. Batch Editing like shown
        `),mi(45,`a`,8),uD(46,`in Example 30`),Pc()(),uD(47,`
    `),Pc(),uD(48,`
    `),mi(49,`li`),uD(50,`
      This example additionally uses the ExcelCopyBuffer Plugin, which you can see also in Slickgrid-Universal
      `),mi(51,`a`,9),uD(52,`example 19`),Pc(),uD(53,`. The example defines a rule that pastes in the
      first column are prohibited. In combination with the Row Based Editing Plugin though, this rule gets enhanced with the fact that only
      the edited rows are allowed to be pasted into, while still respecting the original rule.
    `),Pc(),uD(54,`
  `),Pc(),uD(55,`
`),Pc(),uD(56,`

`),mi(57,`section`),uD(58,`
  `),mi(59,`div`,10),uD(60,`
    `),mi(61,`div`,11),uD(62,`
      `),mi(63,`button`,12),kp(`click`,function(){return a.toggleSingleMultiRowEdit()}),uD(64,`
        Toggle Single/Multi Row Edit
      `),Pc(),uD(65,`
      `),mi(66,`button`,13),kp(`click`,function(){return a.switchLanguage()}),uD(67,`
        `),xp(68,`i`,14),uD(69,`
        Switch Language
      `),Pc(),uD(70,`
      `),mi(71,`b`),uD(72,`Locale:`),Pc(),uD(73,` `),mi(74,`span`,15),uD(75),Pc(),uD(76,`
    `),Pc(),uD(77,`

    `),mi(78,`div`,16),uD(79,`
      `),mi(80,`strong`),uD(81,`Status: `),Pc(),uD(82,`
      `),xp(83,`span`,17),uD(84,`
    `),Pc(),uD(85,`
  `),Pc(),uD(86,`
`),Pc(),uD(87,`

`),mi(88,`angular-slickgrid`,18),kp(`onAngularGridCreated`,function(u){return a.angularGridReady(u.detail)}),uD(89,`
`),Pc(),uD(90,`
`)),l&2&&(gv(75),Kp(a.selectedLanguage()+`.json`),gv(3),XI(a.statusClass()),gv(5),Np(`textContent`,a.fetchResult()),gv(5),Np(`columns`,a.columns)(`options`,a.gridOptions)(`dataset`,a.dataset))},dependencies:[dW],styles:[`.alert{padding:8px;margin-bottom:10px}.status-container{min-height:50px}
`],encapsulation:2})}}return m})();function M(m,R){return new Promise(n=>{setTimeout(()=>{n(new Response(JSON.stringify({status:200,message:`success`})))},window.Cypress?10:500)})}export{W as Example35Component};