import{n as et}from"./chunk-C65rYhIO.js";import{B as PA,Ct as q,Nn as mi,Pn as sD,Un as r,Ut as Ap,Wn as s,cn as Mp,in as Lc,jn as lv,mn as QE,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var E=995;var w=(()=>{class m{constructor(){this._eventHandler=new q,this.columns1=[],this.columns2=[],this.hideSubTitle=!1,this.enableMultiSelection=!1}ngOnInit(){this.defineGrids(),this.dataset1=this.mockData(E),this.dataset2=this.mockData(E)}angularGridReady1(r){this.angularGrid1=r;let l=r.slickGrid.getSelectionModel();this._eventHandler.subscribe(l.onSelectedRangesChanged,(t,a)=>{let o=document.querySelector(`#selectionRange1`);if(o){o.textContent=``;for(let s of a)o.textContent+=JSON.stringify(s)}})}angularGridReady2(r){this.angularGrid2=r;let l=r.slickGrid.getSelectionModel();this._eventHandler.subscribe(l.onSelectedRangesChanged,(t,a)=>{let o=document.querySelector(`#selectionRange2`);if(o){o.textContent=``;for(let s of a)o.textContent+=JSON.stringify(s)}})}defineGrids(){this.columns1=[{id:`id`,name:`#`,field:`id`,width:32,maxWidth:40,excludeFromHeaderMenu:!0},{id:`title`,name:`Title`,field:`title`,width:90,cssClass:`cell-title`},{id:`complete`,name:`% Complete`,field:`percentComplete`,sortable:!0,width:90},{id:`start`,name:`Start`,field:`start`,type:`date`,sortable:!0,formatter:PA.dateUs},{id:`finish`,name:`Finish`,field:`finish`,type:`date`,sortable:!0,formatter:PA.dateUs},{id:`priority`,name:`Priority`,field:`priority`,width:80,resizable:!1,sortable:!0,type:`number`,sortComparer:(r,l,t)=>(t??0)*(r===l?0:r>l?1:-1),formatter:(r,l,t)=>{if(!t)return``;let a=+(t>=3?3:t);return a===3?`High`:a===2?`Medium`:`Low`}},{id:`effortDriven`,name:`Effort Driven`,field:`effortDriven`,cssClass:`text-center`,width:95,maxWidth:120,type:`boolean`,sortable:!0,exportCustomFormatter:(r,l,t)=>t?`Yes`:`No`,formatter:PA.checkmarkMaterial}],this.columns2=[...this.columns1],this.gridOptions1={autoResize:{container:`.demo-container`},gridHeight:250,gridWidth:800,enableCellNavigation:!0,preventDragFromKeys:[],autoEdit:!0,editable:!0,headerRowHeight:35,rowHeight:35,enableExcelExport:!0,excelExportOptions:{exportWithFormatter:!0},externalResources:[new et],enableSelection:!0,selectionOptions:{rowSelectColumnIds:[`id`],selectionType:`mixed`,enableMultiSelection:!1},enableExcelCopyBuffer:!0,excelCopyBufferOptions:{copyActiveEditorCell:!0,removeDoubleQuotesOnPaste:!0,replaceNewlinesWith:` `}},this.gridOptions2=s(r({},this.gridOptions1),{enableCheckboxSelector:!0,enableSelection:!0,selectionOptions:{selectActiveRow:!1,selectionType:`row`,dragToSelect:!0,enableMultiSelection:!1}})}toggleMultiSelection(r$1){this.enableMultiSelection=r$1.target.checked;let l=s(r({},this.gridOptions1.selectionOptions),{enableMultiSelection:this.enableMultiSelection}),t=s(r({},this.gridOptions2.selectionOptions),{enableMultiSelection:this.enableMultiSelection});this.gridOptions1.selectionOptions=l,this.gridOptions2.selectionOptions=t,this.angularGrid1?.slickGrid?.setOptions({selectionOptions:l},!0),this.angularGrid2?.slickGrid?.setOptions({selectionOptions:t},!0);let a=this.angularGrid1?.slickGrid?.getSelectionModel(),o=this.angularGrid2?.slickGrid?.getSelectionModel();a&&a.setOptions({enableMultiSelection:this.enableMultiSelection}),o&&o.setOptions({enableMultiSelection:this.enableMultiSelection})}mockData(r){let l=[];for(let t=0;t<r;t++){let a=2e3+Math.floor(Math.random()*10),o=Math.floor(Math.random()*11),s=Math.floor(Math.random()*29),y=a+Math.floor(Math.random()*10),k=new Date(y,o+1,s);l[t]={id:t,title:`Task `+t,duration:Math.floor(Math.random()*25)+` days`,percentComplete:Math.floor(Math.random()*100),start:new Date(a,o,s,s),finish:k,priority:t%3?2:t%5?3:1,effortDriven:t%4===0}}return l}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let r=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[r](`hidden`)}static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=QE({type:m,selectors:[[`ng-component`]],decls:88,vars:7,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example48.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`subtitle`,`ms-3`,`text-italic`],[`id`,`selectionRange1`],[1,`grid-container1`],[`gridId`,`grid48-1`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[1,`checkbox-inline`,`control-label`,`my-3`],[`type`,`checkbox`,`data-test`,`enable-multi-selection`,3,`change`,`checked`],[`id`,`selectionRange2`],[1,`grid-container`],[`gridId`,`grid48-2`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,t){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 48: Hybrid Selection Model
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return t.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`div`,6),sD(19,`
    `),mi(20,`code`),sD(21,`SlickHybridSelectionModel`),Lc(),sD(22,` This Selection Model is an hybrid approach that uses a combination of the row or cell selections
    depending on certain conditions.
    `),mi(23,`ul`),sD(24,`
      `),mi(25,`li`),sD(26,`
        1. clicking on the first column (`),mi(27,`code`),sD(28,`id`),Lc(),sD(29,`) will use `),mi(30,`code`),sD(31,`RowSelectionModel`),Lc(),sD(32,` because of our configuration of
        `),mi(33,`code`),sD(34,`rowSelectColumnIds: ['id']`),Lc(),sD(35,` as the columns that will trigger row selection.
      `),Lc(),sD(36,`
      `),mi(37,`li`),sD(38,`2. clicking on the any other columns will use `),mi(39,`code`),sD(40,`CellSelectionModel`),Lc(),sD(41,` by default`),Lc(),sD(42,`
    `),Lc(),sD(43,`
  `),Lc(),sD(44,`

  `),mi(45,`h3`),sD(46,`
    Grid 1
    `),mi(47,`small`,7),sD(48,`
      `),mi(49,`label`),sD(50,`Range Selection`),Lc(),sD(51,`
      `),Mp(52,`span`,8),sD(53,`
    `),Lc(),sD(54,`
  `),Lc(),sD(55,`
  `),mi(56,`div`,9),sD(57,`
    `),mi(58,`angular-slickgrid`,10),Ap(`onAngularGridCreated`,function(o){return t.angularGridReady1(o.detail)}),sD(59,`
    `),Lc(),sD(60,`
  `),Lc(),sD(61,`

  `),mi(62,`label`,11),sD(63,`
    `),mi(64,`input`,12),Ap(`change`,function(o){return t.toggleMultiSelection(o)}),Lc(),sD(65,`
    `),mi(66,`b`),sD(67,`Enable multi-selection`),Lc(),sD(68,` (Ctrl/Cmd-click or drag)
  `),Lc(),sD(69,`

  `),mi(70,`h3`),sD(71,`
    Grid 2
    `),mi(72,`small`,7),sD(73,`
      `),mi(74,`label`),sD(75,`Range Selection`),Lc(),sD(76,`
      `),Mp(77,`span`,13),sD(78,`
    `),Lc(),sD(79,`
  `),Lc(),sD(80,`
  `),mi(81,`div`,14),sD(82,`
    `),mi(83,`angular-slickgrid`,15),Ap(`onAngularGridCreated`,function(o){return t.angularGridReady2(o.detail)}),sD(84,`
    `),Lc(),sD(85,`
  `),Lc(),sD(86,`
`),Lc(),sD(87,`
`)),l&2&&(lv(58),_p(`columns`,t.columns1)(`options`,t.gridOptions1)(`dataset`,t.dataset1),lv(6),_p(`checked`,t.enableMultiSelection),lv(19),_p(`columns`,t.columns2)(`options`,t.gridOptions2)(`dataset`,t.dataset2))},dependencies:[mW],encapsulation:2})}}return m})();export{w as Example48Component};