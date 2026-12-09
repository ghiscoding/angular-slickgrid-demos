import{t as g}from"./chunk-C4hpLCRV.js";import{An as eh,Bn as oE,Hn as uD,In as kp,Mn as hD,R as Qu,Rn as mi,Vn as th,Wn as xp,_ as Xt,an as JE,at as eP,b as zt,c as Fn,dn as Np,f as Le,jn as gv,pn as Pc,rt as dW,v as bn,zn as nE}from"./main-FY5BBAWE.js";import{r as u}from"./chunk-Cf4DhzGY.js";import{n as et}from"./chunk-r-8UHZgP.js";var M=(m,A,n,r,a)=>{if(a.textColor){let l=document.createElement(`span`);return l.className=a.textColor,l.textContent=n,l}return n};var P=(()=>{class m{constructor(){this.datasetHierarchical=[],this.hideSubTitle=!1,this.searchString=``,this.serverApiDelay=1e3}ngOnInit(){this.defineGrid(),this.datasetHierarchical=this.mockDataset()}defineGrid(){this.columns=[{id:`chapterName`,name:`Chapter`,field:`chapterName`,width:150,formatter:eP.tree,filterable:!0,sortable:!0},{id:`label`,name:`Label`,field:`label`,minWidth:90,formatter:M,filterable:!0,sortable:!0},{id:`description`,name:`Description`,field:`description`,minWidth:90,formatter:M,filterable:!0,sortable:!0},{id:`pageNumber`,name:`Page Number`,field:`pageNumber`,minWidth:90,type:`number`,exportWithFormatter:!0,excelExportOptions:{autoDetectCellFormat:!1},filterable:!0,filter:{model:Qu.compoundInputNumber}},{id:`dateModified`,name:`Last Date Modified`,field:`dateModified`,formatter:eP.date,params:{dateFormat:`MMM DD, YYYY, h:mm:ss a`},type:`dateUtc`,outputType:`dateTimeIso`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Qu.compoundDate}}],this.gridOptions={autoResize:{autoHeight:!1,container:`#demo-container`,rightPadding:10},enableAutoSizeColumns:!0,enableAutoResize:!0,enableCellNavigation:!0,enableExcelExport:!0,excelExportOptions:{exportWithFormatter:!0,sanitizeDataExport:!0},enableTextExport:!0,textExportOptions:{exportWithFormatter:!0,sanitizeDataExport:!0},enableCheckboxSelector:!0,enableSelection:!0,multiSelect:!1,checkboxSelector:{hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0,onRowToggleStart:(n,r)=>console.log(`onBeforeRowToggle`,r),onSelectAllToggleStart:()=>this.angularGrid.treeDataService.toggleTreeDataCollapse(!1,!1)},selectionOptions:{selectActiveRow:!1},externalResources:[new et,new g],enableFiltering:!0,enableTreeData:!0,multiColumnSort:!1,rowHeight:35,showCustomFooter:!0,treeDataOptions:{columnId:`chapterName`,childrenPropName:`chapters`,initiallyCollapsed:!0,lazy:!0,onLazyLoad:(n,r,a)=>{setTimeout(()=>{n.label===`lazy fetch will FAIL`?(a(),u(`Lazy fetching failed`,`danger`)):r(this.getChaptersByParentNode(n))},this.serverApiDelay)}}}}angularGridReady(n){this.angularGrid=n,this.gridObj=n.slickGrid,this.dataViewObj=n.dataView}clearSearch(){this.searchString=``,this.updateFilter()}searchStringChanged(){this.updateFilter()}updateFilter(){this.angularGrid.filterService.updateFilters([{columnId:`label`,searchTerms:[this.searchString]}],!0,!1,!0)}clearFilters(){this.clearSearch(),this.angularGrid.filterService.clearFilters()}collapseAll(){this.angularGrid.treeDataService.toggleTreeDataCollapse(!0)}expandAll(){this.angularGrid.treeDataService.toggleTreeDataCollapse(!1)}mockDataset(){return[{id:this.generateGUID(),chapterName:`Chapter 1`,label:`The intro`,chapters:[],description:`it's all about the introduction`,pageNumber:2,dateModified:`2024-03-05T12:44:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 2`,label:`Where it all started`,chapters:[],description:`hometown to the big city`,pageNumber:50,dateModified:`2024-04-23T08:33:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 3`,label:`Here I come...`,chapters:[],description:`here comes a wall`,pageNumber:78,dateModified:`2024-05-05T12:22:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 4`,label:`Are we there yet?`,chapters:[],description:`soon...`,pageNumber:120,dateModified:`2024-04-29T10:24:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 5`,label:`The finale`,chapters:[],description:`the end is near!`,pageNumber:155,dateModified:`2024-06-21T07:22:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 6`,label:`End`,pageNumber:156,dateModified:`2024-06-22T07:22:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter X`,label:`lazy fetch will FAIL`,chapters:[],description:`...demo an API call error!!!`,pageNumber:999,dateModified:`2024-09-28T00:22:00.123Z`,textColor:`color-danger`}]}getChaptersByParentNode(n){let r=this.prefixDots(n.chapterName.length-6);return[{id:this.generateGUID(),chapterName:`${n.chapterName}.1`,label:`${r}${n.chapterName?.toLowerCase()}.1`,chapters:[],pageNumber:n.pageNumber+1},{id:this.generateGUID(),chapterName:`${n.chapterName}.2`,label:`${r}${n.chapterName?.toLowerCase()}.2`,chapters:[],pageNumber:n.pageNumber+2},{id:this.generateGUID(),chapterName:`${n.chapterName}.3`,label:`${r}${n.chapterName?.toLowerCase()}.3`,pageNumber:n.pageNumber+3}]}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let n=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[n](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}generateGUID(){return`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,n=>{let r=Math.random()*16|0;return(n===`x`?r:r&3|8).toString(16)})}prefixDots(n){let r=``;for(let a=0;a<n;a++)r+=`.`;return r}static{this.ɵfac=function(r){return new(r||m)}}static{this.ɵcmp=JE({type:m,selectors:[[`ng-component`]],decls:113,vars:5,consts:[[1,`container-fluid`],[1,`mdi`,`mdi-file-tree`,`font-27px`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/tree-data-grid`,`target`,`_blank`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example46.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link`,`mdi-v-align-sub`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`row`],[1,`col-md-7`],[`data-test`,`clear-filters-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`collapse-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`icon`,`mdi`,`mdi-arrow-collapse`],[`data-test`,`expand-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`icon`,`mdi`,`mdi-arrow-expand`],[1,`ml-2`],[`for`,`pinned-rows`],[`type`,`number`,`id`,`server-delay`,`data-test`,`server-delay`,2,`width`,`60px`,3,`ngModelChange`,`ngModel`],[1,`col-md-5`],[1,`input-group`],[`type`,`text`,`data-test`,`search-string`,`placeholder`,`search value`,`autocomplete`,`off`,1,`form-control`,`search-string`,3,`ngModelChange`,`ngModel`],[`data-test`,`clear-search-string`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`d-flex`,`align-items-center`,3,`click`],[1,`icon`,`mdi`,`mdi-close-thick`],[`gridId`,`grid46`,3,`onAngularGridCreated`,`columns`,`options`,`datasetHierarchical`]],template:function(r,a){r&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 46: Tree Data with Lazy Loading
    `),mi(4,`small`),xp(5,`span`,1),uD(6,` (from a Hierarchical Dataset -
      `),mi(7,`a`,2),uD(8,`Wiki`),Pc(),uD(9,`)`),Pc(),uD(10,`
    `),mi(11,`span`,3),uD(12,`
      `),mi(13,`a`,4),uD(14,`
        `),xp(15,`span`,5),uD(16,` code
      `),Pc(),uD(17,`
    `),Pc(),uD(18,`
    `),mi(19,`button`,6),kp(`click`,function(){return a.toggleSubTitle()}),uD(20,`
      `),xp(21,`span`,7),uD(22,`
    `),Pc(),uD(23,`
  `),Pc(),uD(24,`

  `),mi(25,`div`,8),uD(26,`
    `),mi(27,`ul`),uD(28,`
      `),mi(29,`li`),uD(30,`
        Lazy Loading only works with Hierarchical Tree Data, also when creating a Lazy Tree Data grid, you would typically assign the
        `),mi(31,`code`),uD(32,`data`),Pc(),uD(33,` as the root collection but with empty children items.
      `),Pc(),uD(34,`
      `),mi(35,`li`),uD(36,`
        However please note that Parents do require the children arrays to be defined but can be left as empty arrays (e.g.
        `),mi(37,`code`),uD(38,`chapters: []`),Pc(),uD(39,` in our example). Parents without empty children arrays defined `),mi(40,`b`),uD(41,`will not`),Pc(),uD(42,` be detected as parents.
      `),Pc(),uD(43,`
      `),mi(44,`li`),uD(45,`
        Calling the "Expand All" command will `),mi(46,`b`),uD(47,`only`),Pc(),uD(48,` expand the nodes that were already lazily loaded (the other ones will remain as
        collapsed). Aggregators will also be lazily calculated and aggregate only the data that it currently has loaded.
      `),Pc(),uD(49,`
      `),mi(50,`li`),uD(51,`In the example below, clicking on the last `),mi(52,`b`),uD(53,`"Chapter X"`),Pc(),uD(54,` will demo an API call failure`),Pc(),uD(55,`
    `),Pc(),uD(56,`
  `),Pc(),uD(57,`

  `),mi(58,`div`,9),uD(59,`
    `),mi(60,`div`,10),uD(61,`
      `),mi(62,`button`,11),kp(`click`,function(){return a.clearFilters()}),uD(63,`
        `),xp(64,`span`,12),uD(65,`
        `),mi(66,`span`),uD(67,`Clear Filters`),Pc(),uD(68,`
      `),Pc(),uD(69,`
      `),mi(70,`button`,13),kp(`click`,function(){return a.collapseAll()}),uD(71,`
        `),xp(72,`span`,14),uD(73,`
        `),mi(74,`span`),uD(75,`Collapse All`),Pc(),uD(76,`
      `),Pc(),uD(77,`
      `),mi(78,`button`,15),kp(`click`,function(){return a.expandAll()}),uD(79,`
        `),xp(80,`span`,16),uD(81,`
        `),mi(82,`span`),uD(83,`Expand All`),Pc(),uD(84,`
      `),Pc(),uD(85,`
      `),mi(86,`span`,17),uD(87,`
        `),mi(88,`label`,18),uD(89,`Simulated Server Delay (ms): `),Pc(),uD(90,`
        `),mi(91,`input`,19),nE(),th(`ngModelChange`,function(o){return hD(a.serverApiDelay,o)||(a.serverApiDelay=o),o}),Pc(),uD(92,`
      `),Pc(),uD(93,`
    `),Pc(),uD(94,`

    `),mi(95,`div`,20),uD(96,`
      `),mi(97,`div`,21),uD(98,`
        `),mi(99,`input`,22),nE(),th(`ngModelChange`,function(o){return hD(a.searchString,o)||(a.searchString=o),o}),kp(`ngModelChange`,function(){return a.searchStringChanged()}),Pc(),uD(100,`
        `),mi(101,`button`,23),kp(`click`,function(){return a.clearSearch()}),uD(102,`
          `),xp(103,`span`,24),uD(104,`
        `),Pc(),uD(105,`
      `),Pc(),uD(106,`
    `),Pc(),uD(107,`
  `),Pc(),uD(108,`

  `),mi(109,`angular-slickgrid`,25),kp(`onAngularGridCreated`,function(o){return a.angularGridReady(o.detail)}),uD(110,`
  `),Pc(),uD(111,`
`),Pc(),uD(112,`
`)),r&2&&(gv(91),eh(`ngModel`,a.serverApiDelay),oE(),gv(8),eh(`ngModel`,a.searchString),oE(),gv(10),Np(`columns`,a.columns)(`options`,a.gridOptions)(`datasetHierarchical`,a.datasetHierarchical))},dependencies:[dW,Fn,Le,Xt,bn,zt],styles:[`.display-inline-block{display:inline-block}
`],encapsulation:2})}}return m})();export{P as Example46Component};