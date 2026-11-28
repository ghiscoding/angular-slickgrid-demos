import{t as vh}from"./chunk-Jwhneo9e.js";import{n as et}from"./chunk-C65rYhIO.js";import{Nn as mi,Pn as sD,Ut as Ap,cn as Mp,in as Lc,jn as lv,mn as QE,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var G=(()=>{class d{constructor(){this.dataset1=[],this.dataset2=[],this.hideSubTitle=!1,this.isColspanSpreading=!1}ngOnInit(){this.prepareGrid1(),this.prepareGrid2()}angularGridReady1(r){this.angularGrid1=r}angularGridReady2(r){this.angularGrid2=r,this.gridObj2=r.slickGrid}prepareGrid1(){this.columns1=[{id:`title`,name:`Title`,field:`title`,sortable:!0,columnGroup:`Common Factor`},{id:`duration`,name:`Duration`,field:`duration`,columnGroup:`Common Factor`},{id:`start`,name:`Start`,field:`start`,columnGroup:`Period`},{id:`finish`,name:`Finish`,field:`finish`,columnGroup:`Period`},{id:`%`,name:`% Complete`,field:`percentComplete`,selectable:!1,columnGroup:`Analysis`},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,type:`boolean`,columnGroup:`Analysis`}],this.gridOptions1={gridHeight:275,gridWidth:800,enableAutoResize:!1,enableCellNavigation:!0,enableSorting:!0,createPreHeaderPanel:!0,showPreHeaderPanel:!0,preHeaderPanelHeight:28,rowHeight:33,explicitInitialization:!0,dataView:{globalItemMetadataProvider:{getRowMetadata:r=>this.renderDifferentColspan(r)}},gridMenu:{iconButtonContainer:`preheader`},enablePdfExport:!0,enableExcelExport:!0,excelExportOptions:{exportWithFormatter:!1},externalResources:[new et,new vh],spreadHiddenColspan:this.isColspanSpreading},this.dataset1=this.getData(500)}prepareGrid2(){this.columns2=[{id:`sel`,name:`#`,field:`num`,behavior:`select`,cssClass:`cell-selection`,width:40,resizable:!1,selectable:!1},{id:`title`,name:`Title`,field:`title`,sortable:!0,columnGroup:`Common Factor`},{id:`duration`,name:`Duration`,field:`duration`,columnGroup:`Common Factor`},{id:`start`,name:`Start`,field:`start`,columnGroup:`Period`},{id:`finish`,name:`Finish`,field:`finish`,columnGroup:`Period`},{id:`%`,name:`% Complete`,field:`percentComplete`,selectable:!1,columnGroup:`Analysis`},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,type:`boolean`,columnGroup:`Analysis`}],this.gridOptions2={gridHeight:275,gridWidth:800,enableCellNavigation:!0,createPreHeaderPanel:!0,showPreHeaderPanel:!0,preHeaderPanelHeight:25,explicitInitialization:!0,pinning:{columns:{left:2}},rowHeight:33,enablePdfExport:!0,enableExcelExport:!0,excelExportOptions:{exportWithFormatter:!1},externalResources:[new et,new vh]},this.dataset2=this.getData(500)}getData(r){let l=[];for(let n=0;n<r;n++)l[n]={id:n,num:n,title:`Task `+n,duration:`5 days with some long text to test column span`,percentComplete:Math.round(Math.random()*100),start:`01/01/2009`,finish:`01/05/2009`,effortDriven:n%5===0};return l}setPinnedColumns2(r){this.gridObj2.setOptions({pinning:{columns:{left:r}}}),this.gridOptions2=this.gridObj2.getOptions()}renderDifferentColspan(r){return r.id%2===1?{columns:{duration:{colspan:3}}}:{columns:{0:{colspan:`*`}}}}spreadColspan(){this.isColspanSpreading=!this.isColspanSpreading,this.angularGrid1.slickGrid?.setOptions({spreadHiddenColspan:this.isColspanSpreading}),this.angularGrid1.slickGrid?.resetActiveCell(),this.angularGrid1.slickGrid?.invalidate()}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let r=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[r](`hidden`),this.angularGrid2.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||d)}}static{this.ɵcmp=QE({type:d,selectors:[[`ng-component`]],decls:69,vars:6,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example14.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`data-test`,`spread-colspan-button`,`title`,`Should we always spread the same visible column count with or without hidden columns?`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,`ms-2`,3,`click`],[`gridId`,`grid1`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[1,`col-sm`,`12`],[`data-test`,`remove-pinned-column-button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`set-3pinned-columns`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-pin-outline`],[`gridId`,`grid2`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,n){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 14: Column Span & Header Grouping
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return n.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`div`,6),sD(19,`
    This example demonstrates how to easily span a row over multiple columns & how to group header titles.
    `),mi(20,`ul`),sD(21,`
      `),mi(22,`li`),sD(23,`
        Note that you can add Sort but remember that it will sort by the data which the row contains, even if the data is visually hidden by
        colspan it will still sort it
      `),Lc(),sD(24,`
      `),mi(25,`li`),sD(26,`
        Header Grouping spanning accross multiple columns is working but has some UI issues on window resize. If anyone can fix it, probably
        some CSS issues, please let us know.
      `),Lc(),sD(27,`
    `),Lc(),sD(28,`
  `),Lc(),sD(29,`

  `),mi(30,`h3`),sD(31,`
    Grid 1 `),mi(32,`small`),sD(33,`(with Header Grouping & Colspan)`),Lc(),sD(34,`
    `),mi(35,`button`,7),Ap(`click`,function(){return n.spreadColspan()}),sD(36,`
      `),mi(37,`span`),sD(38,`Toggle Spreading of ColSpan with/without Hidden Columns`),Lc(),sD(39,`
    `),Lc(),sD(40,`
  `),Lc(),sD(41,`

  `),mi(42,`angular-slickgrid`,8),Ap(`onAngularGridCreated`,function(m){return n.angularGridReady1(m.detail)}),sD(43,`
  `),Lc(),sD(44,`

  `),Mp(45,`hr`),sD(46,`

  `),mi(47,`h3`),sD(48,`Grid 2 `),mi(49,`small`),sD(50,`(with Header Grouping & Pinned Columns)`),Lc()(),sD(51,`
  `),mi(52,`div`,9),sD(53,`
    `),mi(54,`button`,10),Ap(`click`,function(){return n.setPinnedColumns2(-1)}),sD(55,`
      `),Mp(56,`i`,11),sD(57,` Remove Pinned Columns
    `),Lc(),sD(58,`
    `),mi(59,`button`,12),Ap(`click`,function(){return n.setPinnedColumns2(2)}),sD(60,`
      `),Mp(61,`i`,13),sD(62,` Set 3 Pinned Columns
    `),Lc(),sD(63,`
  `),Lc(),sD(64,`
  `),mi(65,`angular-slickgrid`,14),Ap(`onAngularGridCreated`,function(m){return n.angularGridReady2(m.detail)}),sD(66,`
  `),Lc(),sD(67,`
`),Lc(),sD(68,`
`)),l&2&&(lv(42),_p(`columns`,n.columns1)(`options`,n.gridOptions1)(`dataset`,n.dataset1),lv(23),_p(`columns`,n.columns2)(`options`,n.gridOptions2)(`dataset`,n.dataset2))},dependencies:[mW],encapsulation:2})}}return d})();export{G as Example14Component};