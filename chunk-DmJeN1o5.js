import{t as g}from"./chunk-Cyjs-WCz.js";import{$t as Jp,B as PA,Dn as eE,In as uD,Nn as mi,Pn as sD,Ut as Ap,X as Vu,_ as Xt,b as zt,c as Fn,cn as Mp,en as Jv,f as Le,in as Lc,jn as lv,mn as QE,tn as Kp,v as bn,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";import{t as a}from"./chunk-CiyLb43o.js";import{n as et}from"./chunk-C65rYhIO.js";var M=(m,A,n,r,a)=>{if(a.textColor){let l=document.createElement(`span`);return l.className=a.textColor,l.textContent=n,l}return n};var P=(()=>{class m{constructor(){this.datasetHierarchical=[],this.hideSubTitle=!1,this.searchString=``,this.serverApiDelay=1e3}ngOnInit(){this.defineGrid(),this.datasetHierarchical=this.mockDataset()}defineGrid(){this.columns=[{id:`chapterName`,name:`Chapter`,field:`chapterName`,width:150,formatter:PA.tree,filterable:!0,sortable:!0},{id:`label`,name:`Label`,field:`label`,minWidth:90,formatter:M,filterable:!0,sortable:!0},{id:`description`,name:`Description`,field:`description`,minWidth:90,formatter:M,filterable:!0,sortable:!0},{id:`pageNumber`,name:`Page Number`,field:`pageNumber`,minWidth:90,type:`number`,exportWithFormatter:!0,excelExportOptions:{autoDetectCellFormat:!1},filterable:!0,filter:{model:Vu.compoundInputNumber}},{id:`dateModified`,name:`Last Date Modified`,field:`dateModified`,formatter:PA.date,params:{dateFormat:`MMM DD, YYYY, h:mm:ss a`},type:`dateUtc`,outputType:`dateTimeIso`,minWidth:90,exportWithFormatter:!0,filterable:!0,filter:{model:Vu.compoundDate}}],this.gridOptions={autoResize:{autoHeight:!1,container:`#demo-container`,rightPadding:10},enableAutoSizeColumns:!0,enableAutoResize:!0,enableCellNavigation:!0,enableExcelExport:!0,excelExportOptions:{exportWithFormatter:!0,sanitizeDataExport:!0},enableTextExport:!0,textExportOptions:{exportWithFormatter:!0,sanitizeDataExport:!0},enableCheckboxSelector:!0,enableSelection:!0,multiSelect:!1,checkboxSelector:{hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0,onRowToggleStart:(n,r)=>console.log(`onBeforeRowToggle`,r),onSelectAllToggleStart:()=>this.angularGrid.treeDataService.toggleTreeDataCollapse(!1,!1)},selectionOptions:{selectActiveRow:!1},externalResources:[new et,new g],enableFiltering:!0,enableTreeData:!0,multiColumnSort:!1,rowHeight:35,showCustomFooter:!0,treeDataOptions:{columnId:`chapterName`,childrenPropName:`chapters`,initiallyCollapsed:!0,lazy:!0,onLazyLoad:(n,r,a$1)=>{setTimeout(()=>{n.label===`lazy fetch will FAIL`?(a$1(),a(`Lazy fetching failed`,`danger`)):r(this.getChaptersByParentNode(n))},this.serverApiDelay)}}}}angularGridReady(n){this.angularGrid=n,this.gridObj=n.slickGrid,this.dataViewObj=n.dataView}clearSearch(){this.searchString=``,this.updateFilter()}searchStringChanged(){this.updateFilter()}updateFilter(){this.angularGrid.filterService.updateFilters([{columnId:`label`,searchTerms:[this.searchString]}],!0,!1,!0)}clearFilters(){this.clearSearch(),this.angularGrid.filterService.clearFilters()}collapseAll(){this.angularGrid.treeDataService.toggleTreeDataCollapse(!0)}expandAll(){this.angularGrid.treeDataService.toggleTreeDataCollapse(!1)}mockDataset(){return[{id:this.generateGUID(),chapterName:`Chapter 1`,label:`The intro`,chapters:[],description:`it's all about the introduction`,pageNumber:2,dateModified:`2024-03-05T12:44:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 2`,label:`Where it all started`,chapters:[],description:`hometown to the big city`,pageNumber:50,dateModified:`2024-04-23T08:33:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 3`,label:`Here I come...`,chapters:[],description:`here comes a wall`,pageNumber:78,dateModified:`2024-05-05T12:22:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 4`,label:`Are we there yet?`,chapters:[],description:`soon...`,pageNumber:120,dateModified:`2024-04-29T10:24:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 5`,label:`The finale`,chapters:[],description:`the end is near!`,pageNumber:155,dateModified:`2024-06-21T07:22:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter 6`,label:`End`,pageNumber:156,dateModified:`2024-06-22T07:22:00.123Z`},{id:this.generateGUID(),chapterName:`Chapter X`,label:`lazy fetch will FAIL`,chapters:[],description:`...demo an API call error!!!`,pageNumber:999,dateModified:`2024-09-28T00:22:00.123Z`,textColor:`color-danger`}]}getChaptersByParentNode(n){let r=this.prefixDots(n.chapterName.length-6);return[{id:this.generateGUID(),chapterName:`${n.chapterName}.1`,label:`${r}${n.chapterName?.toLowerCase()}.1`,chapters:[],pageNumber:n.pageNumber+1},{id:this.generateGUID(),chapterName:`${n.chapterName}.2`,label:`${r}${n.chapterName?.toLowerCase()}.2`,chapters:[],pageNumber:n.pageNumber+2},{id:this.generateGUID(),chapterName:`${n.chapterName}.3`,label:`${r}${n.chapterName?.toLowerCase()}.3`,pageNumber:n.pageNumber+3}]}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let n=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[n](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}generateGUID(){return`xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g,n=>{let r=Math.random()*16|0;return(n===`x`?r:r&3|8).toString(16)})}prefixDots(n){let r=``;for(let a=0;a<n;a++)r+=`.`;return r}static{this.ɵfac=function(r){return new(r||m)}}static{this.ɵcmp=QE({type:m,selectors:[[`ng-component`]],decls:113,vars:5,consts:[[1,`container-fluid`],[1,`mdi`,`mdi-file-tree`,`font-27px`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/tree-data-grid`,`target`,`_blank`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example46.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link`,`mdi-v-align-sub`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`row`],[1,`col-md-7`],[`data-test`,`clear-filters-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`collapse-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`icon`,`mdi`,`mdi-arrow-collapse`],[`data-test`,`expand-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,3,`click`],[1,`icon`,`mdi`,`mdi-arrow-expand`],[1,`ml-2`],[`for`,`pinned-rows`],[`type`,`number`,`id`,`server-delay`,`data-test`,`server-delay`,2,`width`,`60px`,3,`ngModelChange`,`ngModel`],[1,`col-md-5`],[1,`input-group`],[`type`,`text`,`data-test`,`search-string`,`placeholder`,`search value`,`autocomplete`,`off`,1,`form-control`,`search-string`,3,`ngModelChange`,`ngModel`],[`data-test`,`clear-search-string`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`d-flex`,`align-items-center`,3,`click`],[1,`icon`,`mdi`,`mdi-close-thick`],[`gridId`,`grid46`,3,`onAngularGridCreated`,`columns`,`options`,`datasetHierarchical`]],template:function(r,a){r&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 46: Tree Data with Lazy Loading
    `),mi(4,`small`),Mp(5,`span`,1),sD(6,` (from a Hierarchical Dataset -
      `),mi(7,`a`,2),sD(8,`Wiki`),Lc(),sD(9,`)`),Lc(),sD(10,`
    `),mi(11,`span`,3),sD(12,`
      `),mi(13,`a`,4),sD(14,`
        `),Mp(15,`span`,5),sD(16,` code
      `),Lc(),sD(17,`
    `),Lc(),sD(18,`
    `),mi(19,`button`,6),Ap(`click`,function(){return a.toggleSubTitle()}),sD(20,`
      `),Mp(21,`span`,7),sD(22,`
    `),Lc(),sD(23,`
  `),Lc(),sD(24,`

  `),mi(25,`div`,8),sD(26,`
    `),mi(27,`ul`),sD(28,`
      `),mi(29,`li`),sD(30,`
        Lazy Loading only works with Hierarchical Tree Data, also when creating a Lazy Tree Data grid, you would typically assign the
        `),mi(31,`code`),sD(32,`data`),Lc(),sD(33,` as the root collection but with empty children items.
      `),Lc(),sD(34,`
      `),mi(35,`li`),sD(36,`
        However please note that Parents do require the children arrays to be defined but can be left as empty arrays (e.g.
        `),mi(37,`code`),sD(38,`chapters: []`),Lc(),sD(39,` in our example). Parents without empty children arrays defined `),mi(40,`b`),sD(41,`will not`),Lc(),sD(42,` be detected as parents.
      `),Lc(),sD(43,`
      `),mi(44,`li`),sD(45,`
        Calling the "Expand All" command will `),mi(46,`b`),sD(47,`only`),Lc(),sD(48,` expand the nodes that were already lazily loaded (the other ones will remain as
        collapsed). Aggregators will also be lazily calculated and aggregate only the data that it currently has loaded.
      `),Lc(),sD(49,`
      `),mi(50,`li`),sD(51,`In the example below, clicking on the last `),mi(52,`b`),sD(53,`"Chapter X"`),Lc(),sD(54,` will demo an API call failure`),Lc(),sD(55,`
    `),Lc(),sD(56,`
  `),Lc(),sD(57,`

  `),mi(58,`div`,9),sD(59,`
    `),mi(60,`div`,10),sD(61,`
      `),mi(62,`button`,11),Ap(`click`,function(){return a.clearFilters()}),sD(63,`
        `),Mp(64,`span`,12),sD(65,`
        `),mi(66,`span`),sD(67,`Clear Filters`),Lc(),sD(68,`
      `),Lc(),sD(69,`
      `),mi(70,`button`,13),Ap(`click`,function(){return a.collapseAll()}),sD(71,`
        `),Mp(72,`span`,14),sD(73,`
        `),mi(74,`span`),sD(75,`Collapse All`),Lc(),sD(76,`
      `),Lc(),sD(77,`
      `),mi(78,`button`,15),Ap(`click`,function(){return a.expandAll()}),sD(79,`
        `),Mp(80,`span`,16),sD(81,`
        `),mi(82,`span`),sD(83,`Expand All`),Lc(),sD(84,`
      `),Lc(),sD(85,`
      `),mi(86,`span`,17),sD(87,`
        `),mi(88,`label`,18),sD(89,`Simulated Server Delay (ms): `),Lc(),sD(90,`
        `),mi(91,`input`,19),Jv(),Jp(`ngModelChange`,function(o){return uD(a.serverApiDelay,o)||(a.serverApiDelay=o),o}),Lc(),sD(92,`
      `),Lc(),sD(93,`
    `),Lc(),sD(94,`

    `),mi(95,`div`,20),sD(96,`
      `),mi(97,`div`,21),sD(98,`
        `),mi(99,`input`,22),Jv(),Jp(`ngModelChange`,function(o){return uD(a.searchString,o)||(a.searchString=o),o}),Ap(`ngModelChange`,function(){return a.searchStringChanged()}),Lc(),sD(100,`
        `),mi(101,`button`,23),Ap(`click`,function(){return a.clearSearch()}),sD(102,`
          `),Mp(103,`span`,24),sD(104,`
        `),Lc(),sD(105,`
      `),Lc(),sD(106,`
    `),Lc(),sD(107,`
  `),Lc(),sD(108,`

  `),mi(109,`angular-slickgrid`,25),Ap(`onAngularGridCreated`,function(o){return a.angularGridReady(o.detail)}),sD(110,`
  `),Lc(),sD(111,`
`),Lc(),sD(112,`
`)),r&2&&(lv(91),Kp(`ngModel`,a.serverApiDelay),eE(),lv(8),Kp(`ngModel`,a.searchString),eE(),lv(10),_p(`columns`,a.columns)(`options`,a.gridOptions)(`datasetHierarchical`,a.datasetHierarchical))},dependencies:[mW,Fn,Le,Xt,bn,zt],styles:[`.display-inline-block{display:inline-block}
`],encapsulation:2})}}return m})();export{P as Example46Component};