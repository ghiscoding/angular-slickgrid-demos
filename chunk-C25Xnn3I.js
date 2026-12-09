import{Dn as bI,Fn as kI,Hn as uD,In as kp,R as Qu,Rn as mi,Tn as au,Wn as xp,_n as Sy,an as JE,at as eP,dn as Np,en as Fo,fn as OI,jn as gv,kn as cu,pn as Pc,rt as dW,yn as TI}from"./main-FY5BBAWE.js";function y(u,w){if(u&1){let a=OI();uD(0,`
        `),mi(1,`span`,25),uD(2,`
          `),mi(3,`div`,10),uD(4,`
            `),mi(5,`button`,11),kp(`click`,function(){au(a);let t=kI();return cu(t.goToGrid2FirstPage())}),uD(6,`
              `),xp(7,`i`,12),uD(8,`
            `),Pc(),uD(9,`
            `),mi(10,`button`,13),kp(`click`,function(){au(a);let t=kI();return cu(t.goToGrid2LastPage())}),uD(11,`
              `),xp(12,`i`,14),uD(13,`
            `),Pc(),uD(14,`
          `),Pc(),uD(15,`
        `),Pc(),uD(16,`
      `)}}var R=(()=>{class u{constructor(){this.hideSubTitle=!1,this.isGrid2WithPagination=!0,this.selectedTitles=Fo(``),this.selectedTitle=Fo(``),this.selectedGrid2IDs=Fo([])}ngOnInit(){this.prepareGrid()}angularGridReady1(a){this.angularGrid1=a,this.gridObj1=a&&a.slickGrid||{}}angularGridReady2(a){this.angularGrid2=a,this.gridObj2=a&&a.slickGrid||{}}prepareGrid(){this.columns1=[{id:`title`,name:`Title`,field:`title`,sortable:!0,filterable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,filterable:!0},{id:`complete`,name:`% Complete`,field:`percentComplete`,formatter:eP.percentCompleteBar,type:`number`,filterable:!0,sortable:!0},{id:`start`,name:`Start`,field:`start`,formatter:eP.dateIso,exportWithFormatter:!0,type:`date`,filterable:!0,sortable:!0,filter:{model:Qu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,formatter:eP.dateIso,exportWithFormatter:!0,type:`date`,filterable:!0,sortable:!0,filter:{model:Qu.compoundDate}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,formatter:eP.checkmarkMaterial,type:`boolean`,sortable:!0,filterable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`true`},{value:!1,label:`false`}],model:Qu.singleSelect}}],this.columns2=[{id:`title`,name:`Title`,field:`title`,sortable:!0,filterable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,filterable:!0},{id:`complete`,name:`% Complete`,field:`percentComplete`,formatter:eP.percentCompleteBar,type:`number`,filterable:!0,sortable:!0},{id:`start`,name:`Start`,field:`start`,formatter:eP.dateIso,exportWithFormatter:!0,type:`date`,filterable:!0,sortable:!0,filter:{model:Qu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,formatter:eP.dateIso,exportWithFormatter:!0,type:`date`,filterable:!0,sortable:!0,filter:{model:Qu.compoundDate}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,formatter:eP.checkmarkMaterial,type:`boolean`,sortable:!0,filterable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`true`},{value:!1,label:`false`}],model:Qu.singleSelect}}],this.gridOptions1={gridHeight:225,gridWidth:800,enableAutoResize:!1,enableCellNavigation:!0,enableSelection:!0,enableCheckboxSelector:!0,enableFiltering:!0,checkboxSelector:{hideSelectAllCheckbox:!0},multiSelect:!1,selectionOptions:{selectActiveRow:!0},columnPicker:{hideForceFitButton:!0},gridMenu:{hideForceFitButton:!0},enablePagination:!0,pagination:{pageSizes:[5,10,15,20,25,50,75,100],pageSize:5},presets:{pagination:{pageNumber:2,pageSize:5}}},this.gridOptions2={gridHeight:255,gridWidth:800,enableAutoResize:!1,enableCellNavigation:!0,enableFiltering:!0,checkboxSelector:{hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0,applySelectOnAllPages:!0},selectionOptions:{selectActiveRow:!1},enableCheckboxSelector:!0,enableSelection:!0,enablePagination:!0,pagination:{pageSizes:[5,10,15,20,25,50,75,100],pageSize:5},presets:{rowSelection:{dataContextIds:[3,12,13,522]}}},this.dataset1=this.prepareData(495),this.dataset2=this.prepareData(525)}prepareData(a){let o=[];for(let t=0;t<a;t++){let l=2e3+Math.floor(Math.random()*10),r=Math.floor(Math.random()*11),_=Math.floor(Math.random()*29),v=Math.round(Math.random()*100);o[t]={id:t,title:`Task `+t,duration:Math.round(Math.random()*100)+``,percentComplete:v,percentCompleteNumber:v,start:new Date(l,r,_),finish:new Date(l,r+1,_),effortDriven:t%5===0}}return o}goToGrid1FirstPage(){this.angularGrid1.paginationService.goToFirstPage()}goToGrid1LastPage(){this.angularGrid1.paginationService.goToLastPage()}goToGrid2FirstPage(){this.angularGrid2.paginationService.goToFirstPage()}goToGrid2LastPage(){this.angularGrid2.paginationService.goToLastPage()}grid1StateChanged(a){console.log(`Grid State changed:: `,a),console.log(`Grid State changed:: `,a.change)}grid2StateChanged(a){if(console.log(`Grid State changed:: `,a),console.log(`Grid State changed:: `,a.change),a.gridState.rowSelection){let o=(a.gridState.rowSelection.filteredDataContextIds||[]).sort((l,r)=>l-r);this.selectedGrid2IDs.set(o);let t=o.map(l=>`Task ${l}`).join(`,`);t.length>293&&(t=t.substring(0,293)+`...`),this.selectedTitles.set(t)}}togglePaginationGrid2(){this.isGrid2WithPagination=!this.isGrid2WithPagination,this.angularGrid2.paginationService.togglePaginationVisibility(this.isGrid2WithPagination)}handleSelectedRowsChanged1(a,o){if(Array.isArray(o.rows)&&this.gridObj1){let t=o.rows.map(l=>this.gridObj1.getDataItem(l).title||``);this.selectedTitle.set(t)}}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let a=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[a](`hidden`),this.angularGrid2.resizerService.resizeGrid(0)}static{this.ɵfac=function(o){return new(o||u)}}static{this.ɵcmp=JE({type:u,selectors:[[`ng-component`]],decls:104,vars:10,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example10.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/row-selection`,`target`,`_blank`],[1,`row`],[1,`col-sm-4`,2,`max-width`,`205px`],[`role`,`group`,1,`btn-group`],[`data-test`,`goto-first-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[1,`mdi`,`mdi-page-first`],[`data-test`,`goto-last-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[1,`mdi`,`mdi-page-last`],[1,`col-sm-8`],[1,`alert`,`alert-success`],[`data-test`,`grid1-selections`,3,`innerHTML`],[1,`overflow-hidden`],[`gridId`,`grid1`,3,`onAngularGridCreated`,`onGridStateChanged`,`onSelectedRowsChanged`,`columns`,`options`,`dataset`],[1,`col-md-6`,`offset-md-1`],[1,`col-sm-3`,`col-md-4`,2,`max-width`,`215px`],[`type`,`checkbox`,`data-test`,`toggle-pagination-grid2`,3,`change`,`checked`],[`data-test`,`grid2-selections`,3,`innerHTML`],[`gridId`,`grid2`,3,`onAngularGridCreated`,`onGridStateChanged`,`columns`,`options`,`dataset`],[2,`margin-left`,`5px`]],template:function(o,t){o&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 10: Multiple Grids with Row Selection
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return t.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`

  `),mi(18,`div`,6),uD(19,`
    Row selection, single or multi-select (`),mi(20,`a`,7),uD(21,`Wiki docs`),Pc(),uD(22,`).
    `),mi(23,`ul`),uD(24,`
      `),mi(25,`li`),uD(26,`Single Select, you can click on any cell to make the row active`),Pc(),uD(27,`
      `),mi(28,`li`),uD(29,`Multiple Selections, you need to specifically click on the checkbox to make 1 or more selections`),Pc(),uD(30,`
      `),mi(31,`li`),uD(32,`
        You can use "selectableOverride()" callback to override logic to display checkbox on every row (for example only show it every 2nd
        row)
      `),Pc(),uD(33,`
      `),mi(34,`li`),uD(35,`
        NOTE: Any Row Selection(s) will be reset when using Pagination and changing Page (you will need to set it back manually if you want
        it back)
      `),Pc(),uD(36,`
    `),Pc(),uD(37,`
  `),Pc(),uD(38,`

  `),mi(39,`div`,8),uD(40,`
    `),mi(41,`div`,9),uD(42,`
      Pagination
      `),mi(43,`div`,10),uD(44,`
        `),mi(45,`button`,11),kp(`click`,function(){return t.goToGrid1FirstPage()}),uD(46,`
          `),xp(47,`i`,12),uD(48,`
        `),Pc(),uD(49,`
        `),mi(50,`button`,13),kp(`click`,function(){return t.goToGrid1LastPage()}),uD(51,`
          `),xp(52,`i`,14),uD(53,`
        `),Pc(),uD(54,`
      `),Pc(),uD(55,`
    `),Pc(),uD(56,`
    `),mi(57,`div`,15),uD(58,`
      `),mi(59,`div`,16),uD(60,`
        `),mi(61,`strong`),uD(62,`(single select) Selected Row:`),Pc(),uD(63,`
        `),xp(64,`span`,17),uD(65,`
      `),Pc(),uD(66,`
    `),Pc(),uD(67,`
  `),Pc(),uD(68,`

  `),mi(69,`div`,18),uD(70,`
    `),mi(71,`angular-slickgrid`,19),kp(`onAngularGridCreated`,function(r){return t.angularGridReady1(r.detail)})(`onGridStateChanged`,function(r){return t.grid1StateChanged(r.detail)})(`onSelectedRowsChanged`,function(r){return t.handleSelectedRowsChanged1(r.detail.eventData,r.detail.args)}),uD(72,`
    `),Pc(),uD(73,`
  `),Pc(),uD(74,`

  `),xp(75,`hr`,20),uD(76,`

  `),mi(77,`div`,8),uD(78,`
    `),mi(79,`div`,21),uD(80,`
      Pagination:
      `),mi(81,`input`,22),kp(`change`,function(){return t.togglePaginationGrid2()}),Pc(),uD(82,`
      `),TI(83,y,17,0),Pc(),uD(84,`
    `),mi(85,`div`,15),uD(86,`
      `),mi(87,`div`,16),uD(88,`
        `),mi(89,`strong`),uD(90,`(multi-select) Selected Row(s):`),Pc(),uD(91,`
        `),xp(92,`span`,23),uD(93,`
      `),Pc(),uD(94,`
    `),Pc(),uD(95,`
  `),Pc(),uD(96,`

  `),mi(97,`div`,18),uD(98,`
    `),mi(99,`angular-slickgrid`,24),kp(`onAngularGridCreated`,function(r){return t.angularGridReady2(r.detail)})(`onGridStateChanged`,function(r){return t.grid2StateChanged(r.detail)}),uD(100,`
    `),Pc(),uD(101,`
  `),Pc(),uD(102,`
`),Pc(),uD(103,`
`)),o&2&&(gv(64),Np(`innerHTML`,t.selectedTitle(),Sy),gv(7),Np(`columns`,t.columns1)(`options`,t.gridOptions1)(`dataset`,t.dataset1),gv(10),Np(`checked`,t.isGrid2WithPagination),gv(2),bI(t.isGrid2WithPagination?83:-1),gv(9),Np(`innerHTML`,t.selectedTitles(),Sy),gv(7),Np(`columns`,t.columns2)(`options`,t.gridOptions2)(`dataset`,t.dataset2))},dependencies:[dW],styles:[`.alert[_ngcontent-%COMP%]{padding:8px;margin-bottom:10px}`,`.col-sm-1[_ngcontent-%COMP%]{max-width:70px}`]})}}return u})();export{R as Example10Component};