import{An as eh,Hn as uD,In as kp,Mn as hD,R as Qu,Rn as mi,Vn as th,Wn as xp,an as JE,at as eP,dn as Np,en as Fo,jn as gv,pn as Pc,rt as dW}from"./main-FY5BBAWE.js";var w=(()=>{class m{constructor(){this.dataset=Fo([]),this.hideSubTitle=!1}angularGridReady(a){this.angularGrid=a}ngOnInit(){this.columns=[{id:`title`,name:`Title`,field:`title`,filterable:!0},{id:`duration`,name:`Duration`,field:`duration`,filterable:!0,sortable:!0},{id:`%`,name:`% Complete`,field:`percentComplete`,filterable:!0,sortable:!0},{id:`start`,name:`Start`,field:`start`,filterable:!0,sortable:!0,filter:{model:Qu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,filterable:!0,sortable:!0,filter:{model:Qu.compoundDate}},{id:`effort-driven`,name:`Completed`,field:`effortDriven`,formatter:eP.checkmarkMaterial,filterable:!0,sortable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Qu.singleSelect}}],this.gridOptions={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},enableCellNavigation:!0,enableSorting:!0,enableFiltering:!0,enableCheckboxSelector:!0,checkboxSelector:{columnIndexPosition:1,hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0},enableSelection:!0,selectionOptions:{selectActiveRow:!1},dataView:{syncGridSelection:!0},enableRowMoveManager:!0,rowMoveManager:{singleRowMove:!0,disableRowSelection:!0,cancelEditOnDrag:!0,hideRowMoveShadow:!1,width:35,onAfterMoveRows:(a,n)=>{this.dataset.set(n.updatedItems)},columnIndexPosition:0},showCustomFooter:!0,presets:{rowSelection:{dataContextIds:[1,2,6,7]}}},this.getData()}getData(){let a=[];for(let n=0;n<500;n++)a[n]={id:n,title:`Task `+n,duration:Math.round(Math.random()*25)+` days`,percentComplete:Math.round(Math.random()*100),start:`01/01/2009`,finish:`01/05/2009`,effortDriven:n%5===0};this.dataset.set(a)}hideDurationColumnDynamically(){this.angularGrid.gridService.hideColumnById(`duration`)}disableFilters(){this.angularGrid.filterService.disableFilterFunctionality(!0)}disableSorting(){this.angularGrid.sortService.disableSortFunctionality(!0)}addEditDeleteColumns(){if(this.columns[0].id!==`change-symbol`){let a=[{id:`change-symbol`,field:`id`,excludeFromColumnPicker:!0,excludeFromGridMenu:!0,excludeFromHeaderMenu:!0,formatter:eP.icon,params:{iconCssClass:`mdi mdi-pencil pointer`},minWidth:30,maxWidth:30,onCellClick:(l,o)=>{alert(`Technically we should Edit "Task ${o.dataContext.id}"`)}},{id:`delete-symbol`,field:`id`,excludeFromColumnPicker:!0,excludeFromGridMenu:!0,excludeFromHeaderMenu:!0,formatter:eP.icon,params:{iconCssClass:`mdi mdi-trash-can pointer`},minWidth:30,maxWidth:30,onCellClick:(l,o)=>{confirm(`Are you sure?`)&&this.angularGrid.gridService.deleteItemById(o.dataContext.id)}}],n=this.angularGrid.gridService.getAllColumnDefinitions();this.columns=[...a,...n]}}toggleFilter(){this.angularGrid.filterService.toggleFilterFunctionality()}toggleSorting(){this.angularGrid.sortService.toggleSortFunctionality()}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let a=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[a](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(n){return new(n||m)}}static{this.ɵcmp=JE({type:m,selectors:[[`ng-component`]],decls:102,vars:3,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example16.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`row`,`mb-2`],[1,`col-sm-12`],[`data-test`,`hide-duration-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-eye-off-outline`],[`data-test`,`disable-filters-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`disable-sorting-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`toggle-filtering-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-swap-vertical`],[`data-test`,`toggle-sorting-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`add-crud-columns-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-plus`],[1,`row`],[`gridId`,`grid16`,3,`columnsChange`,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(n,l){n&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 16: Row Move & Checkbox Selector
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return l.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`

  `),mi(18,`div`,6),uD(19,`
    This example demonstrates using the `),mi(20,`b`),uD(21,`SlickRowMoveManager`),Pc(),uD(22,` plugin to easily move a row in the grid.`),xp(23,`br`),uD(24,`
    `),mi(25,`ul`),uD(26,`
      `),mi(27,`li`),uD(28,`Click to select, Ctrl+Click to toggle selection, Shift+Click to select a range.`),Pc(),uD(29,`
      `),mi(30,`li`),uD(31,`Drag one or more rows by the handle (icon) to reorder`),Pc(),uD(32,`
      `),mi(33,`li`),uD(34,`If you plan to use Row Selection + Row Move, then use "singleRowMove: true" and "disableRowSelection: true"`),Pc(),uD(35,`
      `),mi(36,`li`),uD(37,`You can change "columnIndexPosition" to move the icon position of any extension (RowMove, RowDetail or RowSelector icon)`),Pc(),uD(38,`
      `),mi(39,`ul`),uD(40,`
        `),mi(41,`li`),uD(42,`You will also want to enable the DataView "syncGridSelection: true" to keep row selection even after a row move`),Pc(),uD(43,`
      `),Pc(),uD(44,`
      `),mi(45,`li`),uD(46,`
        If you plan to use only Row Move, then you could keep default values (or omit them completely) of "singleRowMove: false" and
        "disableRowSelection: false"
      `),Pc(),uD(47,`
      `),mi(48,`ul`),uD(49,`
        `),mi(50,`li`),uD(51,`
          SingleRowMove has the name suggest will only move 1 row at a time, by default it will move any row(s) that are selected unless you
          disable the flag
        `),Pc(),uD(52,`
      `),Pc(),uD(53,`
    `),Pc(),uD(54,`
  `),Pc(),uD(55,`

  `),mi(56,`div`,7),uD(57,`
    `),mi(58,`div`,8),uD(59,`
      `),mi(60,`button`,9),kp(`click`,function(){return l.hideDurationColumnDynamically()}),uD(61,`
        `),xp(62,`i`,10),uD(63,`
        Dynamically Hide "Duration"
      `),Pc(),uD(64,`
      `),mi(65,`button`,11),kp(`click`,function(){return l.disableFilters()}),uD(66,`
        `),xp(67,`i`,12),uD(68,`
        Disable Filters
      `),Pc(),uD(69,`
      `),mi(70,`button`,13),kp(`click`,function(){return l.disableSorting()}),uD(71,`
        `),xp(72,`i`,12),uD(73,`
        Disable Sorting
      `),Pc(),uD(74,`
      `),mi(75,`button`,14),kp(`click`,function(){return l.toggleFilter()}),uD(76,`
        `),xp(77,`i`,15),uD(78,`
        Toggle Filtering
      `),Pc(),uD(79,`
      `),mi(80,`button`,16),kp(`click`,function(){return l.toggleSorting()}),uD(81,`
        `),xp(82,`i`,15),uD(83,`
        Toggle Sorting
      `),Pc(),uD(84,`
      `),mi(85,`button`,17),kp(`click`,function(){return l.addEditDeleteColumns()}),uD(86,`
        `),xp(87,`i`,18),uD(88,`
        Add Edit/Delete Columns
      `),Pc(),uD(89,`
    `),Pc(),uD(90,`
  `),Pc(),uD(91,`
  `),mi(92,`div`,19),uD(93,`
    `),mi(94,`div`,8),uD(95,`
      `),mi(96,`angular-slickgrid`,20),th(`columnsChange`,function(s){return hD(l.columns,s)||(l.columns=s),s}),kp(`onAngularGridCreated`,function(s){return l.angularGridReady(s.detail)}),uD(97,`
      `),Pc(),uD(98,`
    `),Pc(),uD(99,`
  `),Pc(),uD(100,`
`),Pc(),uD(101,`
`)),n&2&&(gv(96),eh(`columns`,l.columns),Np(`options`,l.gridOptions)(`dataset`,l.dataset()))},dependencies:[dW],encapsulation:2})}}return m})();export{w as Example16Component};