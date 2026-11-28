import{t as A}from"./chunk-Bf2d5Lse.js";import{$t as Jp,An as jo,B as PA,Bn as xI,Dn as eE,Gt as CD,In as uD,Kt as D,L as Ne,Nn as mi,Pn as sD,Rn as vI,Sn as Zp,St as pW,Un as r,Ut as Ap,X as Vu,Yt as Hc,Z as Wi,Zt as II,_ as Xt,b as zt,bn as YI,c as Fn,cn as Mp,en as Jv,f as Le,in as Lc,jn as lv,kn as gF,mn as QE,mt as io,q as Sm,sn as MD,tn as Kp,v as bn,vn as Ty,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";function U(c,X){if(c&1&&(sD(0,`
        `),mi(1,`div`,45),sD(2,`
          `),mi(3,`b`),sD(4,`Metrics:`),Lc(),sD(5),CD(6,`date`),Lc(),sD(7,`
      `)),c&2){let n,l=xI();lv(5),Zp(` `,MD(6,3,(n=l.metrics())==null?null:n.endTime,`yyyy-MM-dd hh:mm aaaaa'm'`),` |
          `,l.metrics()?.executionTime,`ms | `,l.metrics()?.totalItemCount,` items
        `)}}var $=20;var E=`users`;var J=`gridStateGraphql`;var V=250;var me=(()=>{class c{constructor(){this.cd=D(gF),this.translate=D(Wi),this.subscriptions=[],this.dataset=[],this.metrics=jo(void 0),this.hideSubTitle=!1,this.isWithCursor=!1,this.graphqlQuery=``,this.processing=jo(!0),this.status=jo({text:`processing...`,class:`alert alert-danger`}),this.selectedLanguage=jo(``),this.serverWaitDelay=V;let n=`en`;this.translate.use(n),this.selectedLanguage.set(n)}ngOnDestroy(){pW(this.subscriptions)}ngOnInit(){this.columns=[{id:`name`,field:`name`,nameKey:`NAME`,width:60,columnGroupKey:`CUSTOMER_INFORMATION`,sortable:!0,filterable:!0,filter:{model:Vu.compoundInput,compoundOperatorList:[{operator:``,desc:`Contains`},{operator:`<>`,desc:`Not Contains`},{operator:`=`,desc:`Equals`},{operator:`!=`,desc:`Not equal to`},{operator:`a*`,desc:`Starts With`},{operator:`Custom`,desc:`SQL Like`}]}},{id:`gender`,field:`gender`,nameKey:`GENDER`,filterable:!0,sortable:!0,width:60,columnGroupKey:`CUSTOMER_INFORMATION`,filter:{model:Vu.singleSelect,collection:[{value:``,label:``},{value:`male`,label:`male`,labelKey:`MALE`},{value:`female`,label:`female`,labelKey:`FEMALE`}]}},{id:`company`,field:`company`,nameKey:`COMPANY`,width:60,columnGroupKey:`CUSTOMER_INFORMATION`,sortable:!0,filterable:!0,filter:{model:Vu.multipleSelect,collection:[{value:`acme`,label:`Acme`},{value:`abc`,label:`Company ABC`},{value:`xyz`,label:`Company XYZ`}],options:{filter:!0}}},{id:`billingAddressStreet`,field:`billing.address.street`,nameKey:`BILLING.ADDRESS.STREET`,width:60,filterable:!0,sortable:!0,columnGroupKey:`BILLING.INFORMATION`},{id:`billingAddressZip`,field:`billing.address.zip`,nameKey:`BILLING.ADDRESS.ZIP`,width:60,type:`number`,columnGroupKey:`BILLING.INFORMATION`,filterable:!0,sortable:!0,filter:{model:Vu.compoundInput},formatter:PA.multiple,params:{formatters:[PA.complexObject,PA.translate]}},{id:`finish`,field:`finish`,name:`Date`,formatter:PA.dateIso,sortable:!0,minWidth:90,width:120,exportWithFormatter:!0,type:`date`,columnGroupKey:`BILLING.INFORMATION`,filterable:!0,filter:{model:Vu.dateRange,filterShortcuts:[{titleKey:`NEXT_20_DAYS`,iconCssClass:`mdi mdi-calendar`,searchTerms:[Ne(/* @__PURE__ */ new Date,`YYYY-MM-DD`),Ne(io(/* @__PURE__ */ new Date,20),`YYYY-MM-DD`)]}]}}];let n=(/* @__PURE__ */ new Date()).getFullYear(),l=`${n}-01-01`,r=`${n}-02-15`;this.gridOptions={gridHeight:200,gridWidth:900,compoundOperatorAltTexts:{text:{Custom:{operatorAlt:`%%`,descAlt:`SQL Like`}}},enableFiltering:!0,enableCellNavigation:!0,enableTranslate:!0,createPreHeaderPanel:!0,showPreHeaderPanel:!0,preHeaderPanelHeight:28,i18n:this.translate,gridMenu:{resizeOnShowHeaderRow:!0,commandItems:[{iconCssClass:`mdi mdi-close text-danger`,title:`Reset Grid`,disabled:!1,command:`reset-grid`}],onCommand:(a,s)=>{s.command===`reset-grid`&&(this.angularGrid.gridService.resetGrid(this.columns),localStorage[J]=null)}},enablePagination:!0,pagination:{pageSizes:[10,15,20,25,30,40,50,75,100],pageSize:$,totalItems:0},presets:{columns:[{columnId:`name`,width:100},{columnId:`gender`,width:55},{columnId:`company`},{columnId:`billingAddressZip`},{columnId:`billingAddressStreet`,width:120},{columnId:`finish`,width:130}],filters:[{columnId:`gender`,searchTerms:[`male`],operator:`=`},{columnId:`name`,searchTerms:[`Joh*oe`],operator:`StartsWithEndsWith`},{columnId:`company`,searchTerms:[`xyz`],operator:`IN`},{columnId:`finish`,searchTerms:[l,r],operator:`RangeInclusive`}],sorters:[{columnId:`name`,direction:`asc`},{columnId:`company`,direction:`DESC`}],pagination:{pageNumber:this.isWithCursor?1:2,pageSize:20}},backendServiceApi:{service:new A,options:{datasetName:E,addLocaleIntoQuery:!0,extraQueryArguments:[{field:`userId`,value:123}],filterQueryOverride:({fieldName:a,columnDef:s,columnFilterOperator:S,searchValues:x})=>{if(S===`Custom`&&s?.id===`name`)return{field:a,operator:`Like`,value:x[0]}},useCursor:this.isWithCursor,keepArgumentFieldDoubleQuotes:!0},preProcess:()=>this.displaySpinner(!0),process:a=>this.getCustomerApiCall(a),postProcess:a=>{this.metrics.set(a.metrics),this.displaySpinner(!1)}}}}angularGridReady(n){this.angularGrid=n}displaySpinner(n){this.processing.set(n),this.status.set(n?{text:`processing...`,class:`alert alert-danger`}:{text:`finished`,class:`alert alert-success`})}getCustomerApiCall(n){let l;if(this.angularGrid?.paginationService){let{paginationService:a}=this.angularGrid,s=a._initialized?a.getCurrentPageNumber():1,S=String.fromCharCode(65+s-1),x=String.fromCharCode(S.charCodeAt(0)+1);l={hasPreviousPage:a.dataFrom===0,hasNextPage:a.dataTo===100,startCursor:S,endCursor:x}}else l={hasPreviousPage:!1,hasNextPage:!0,startCursor:`A`,endCursor:`B`};let r={data:{[E]:{nodes:[],totalCount:100,pageInfo:l}}};return new Promise(a=>{setTimeout(()=>{this.graphqlQuery=this.angularGrid.backendService.buildQuery(),this.isWithCursor&&this.angularGrid?.paginationService?.setCursorPageInfo(r.data[E].pageInfo),a(r)},this.serverWaitDelay)})}goToFirstPage(){this.angularGrid.paginationService.goToFirstPage()}goToLastPage(){this.angularGrid.paginationService.goToLastPage()}gridStateChanged(n){console.log(`GraphQL Example, Grid State changed:: `,n),localStorage[J]=JSON.stringify(n.gridState)}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}saveCurrentGridState(){console.log(`GraphQL current grid state`,this.angularGrid.gridStateService.getCurrentGridState())}setFiltersDynamically(){let n=(/* @__PURE__ */ new Date()).getFullYear(),l=`${n}-01-01`,r=`${n}-02-15`;this.angularGrid.filterService.updateFilters([{columnId:`gender`,searchTerms:[`female`],operator:`=`},{columnId:`name`,searchTerms:[`Jane`],operator:`StartsWith`},{columnId:`company`,searchTerms:[`acme`],operator:`IN`},{columnId:`billingAddressZip`,searchTerms:[`11`],operator:`>=`},{columnId:`finish`,searchTerms:[l,r],operator:`RangeInclusive`}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`billingAddressZip`,direction:`DESC`},{columnId:`company`,direction:`ASC`}])}resetToOriginalPresets(){let n=(/* @__PURE__ */ new Date()).getFullYear(),l=`${n}-01-01`,r=`${n}-02-15`;this.angularGrid.filterService.updateFilters([{columnId:`gender`,searchTerms:[`male`],operator:`=`},{columnId:`name`,searchTerms:[`Joh*oe`],operator:`StartsWithEndsWith`},{columnId:`company`,searchTerms:[`xyz`],operator:`IN`},{columnId:`finish`,searchTerms:[l,r],operator:`RangeInclusive`}]),this.angularGrid.sortService.updateSorting([{columnId:`name`,direction:`asc`},{columnId:`company`,direction:`DESC`}]),setTimeout(()=>{this.angularGrid.paginationService?.changeItemPerPage(20),this.angularGrid.paginationService?.goToPageNumber(2)})}setIsWithCursor(n){return this.isWithCursor=n,this.resetOptions({useCursor:this.isWithCursor}),!0}resetOptions(n){this.displaySpinner(!0);let l=this.gridOptions.backendServiceApi.service;this.angularGrid.paginationService.setCursorBased(n.useCursor),l.updateOptions(n),this.gridOptions=r({},this.gridOptions),this.angularGrid.paginationService?.goToFirstPage()}switchLanguage(){let n=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(n).subscribe(()=>{this.selectedLanguage.set(n)}))}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let n=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[n](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=QE({type:c,selectors:[[`ng-component`]],decls:181,vars:13,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example06.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/backend-services/graphql`,`target`,`_blank`],[1,`small`],[1,`red`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/grid-state-and-preset`,`target`,`_blank`],[`href`,`https://hasura.io/docs/latest/queries/postgres/filters/text-search-operators/#_regex`,`target`,`_blank`],[`href`,`https://stackoverflow.com/a/37981802/1212166`],[1,`row`],[1,`col-sm-5`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[1,`col-md-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-remove-outline`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`reset-presets`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`for`,`serverdelay`,1,`ml-4`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`width`,`55px`,3,`ngModelChange`,`ngModel`],[1,`row`,`mt-1`],[`data-test`,`language-button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[2,`margin-left`,`10px`],[`for`,`radioOffset`,1,`radio-inline`,`control-label`],[`type`,`radio`,`name`,`inlineRadioOptions`,`data-test`,`offset`,`id`,`radioOffset`,`checked`,``,3,`change`,`value`],[`for`,`radioCursor`,1,`radio-inline`,`control-label`],[`type`,`radio`,`name`,`inlineRadioOptions`,`data-test`,`cursor`,`id`,`radioCursor`,3,`change`,`value`],[1,`row`,`mb-2`],[`role`,`group`,1,`btn-group`],[`data-test`,`goto-first-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[1,`mdi`,`mdi-page-first`],[`data-test`,`goto-last-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[1,`mdi`,`mdi-page-last`],[1,`col-sm-7`],[`data-test`,`alert-graphql-query`,1,`alert`,`alert-info`],[`data-test`,`graphql-query-result`,3,`innerHTML`],[`gridId`,`grid6`,3,`onAngularGridCreated`,`onGridStateChanged`,`onBeforeGridDestroy`,`columns`,`options`,`dataset`],[2,`margin`,`10px 0px`]],template:function(l,r){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 6: Grid with Backend GraphQL Service
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return r.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`
  `),mi(18,`div`,6),sD(19,`
    Sorting/Paging connected to a Backend GraphQL Service (`),mi(20,`a`,7),sD(21,`Wiki docs`),Lc(),sD(22,`).
    `),Mp(23,`br`),sD(24,`
    `),mi(25,`ul`,8),sD(26,`
      `),mi(27,`li`)(28,`span`,9),sD(29,`(*) NO DATA SHOWING`),Lc(),sD(30,` - just change Filters & Pages and look at the "GraphQL Query" changing :)`),Lc(),sD(31,`
      `),mi(32,`li`),sD(33,`This example also demos the Grid State feature, open the console log to see the changes`),Lc(),sD(34,`
      `),mi(35,`li`),sD(36,`String column also support operator (>, >=, <, <=, <>, !=, =, ==, *)`),Lc(),sD(37,`
      `),mi(38,`ul`),sD(39,`
        `),mi(40,`li`),sD(41,`The (*) can be used as startsWith (ex.: "abc*" => startsWith "abc") / endsWith (ex.: "*xyz" => endsWith "xyz")`),Lc(),sD(42,`
        `),mi(43,`li`),sD(44,`The other operators can be used on column type number for example: ">=100" (bigger or equal than 100)`),Lc(),sD(45,`
      `),Lc(),sD(46,`
      `),mi(47,`li`),sD(48,`
        You can also preload a grid with certain "presets" like Filters / Sorters / Pagination
        `),mi(49,`a`,10),sD(50,`Wiki - Grid Preset`),Lc(),sD(51,`
      `),Lc(),sD(52,`
      `),mi(53,`li`),sD(54,`
        Also note that the column Name has a filter with a custom %% operator that behaves like an SQL LIKE operator supporting % wildcards.
      `),Lc(),sD(55,`
      `),mi(56,`li`),sD(57,`
        Depending on your configuration, your GraphQL Server might already support regex querying (e.g. Hasura
        `),mi(58,`a`,11),sD(59,`_regex`),Lc(),sD(60,`) or you
        could add your own implementation (e.g. see this SO `),mi(61,`a`,12),sD(62,`Question`),Lc(),sD(63,`).
      `),Lc(),sD(64,`
    `),Lc(),sD(65,`
  `),Lc(),sD(66,`

  `),mi(67,`div`,13),sD(68,`
    `),mi(69,`div`,14),sD(70,`
      `),mi(71,`div`,15),sD(72,`
        `),mi(73,`strong`),sD(74,`Status: `),Lc(),sD(75),mi(76,`span`,16),sD(77,`
          `),Mp(78,`i`,17),sD(79,`
        `),Lc(),sD(80,`
      `),Lc(),sD(81,`

      `),mi(82,`div`,13),sD(83,`
        `),mi(84,`div`,18),sD(85,`
          `),mi(86,`button`,19),Ap(`click`,function(){return r.clearAllFiltersAndSorts()}),sD(87,`
            `),Mp(88,`i`,20),sD(89,`
            Clear all Filter & Sorts
          `),Lc(),sD(90,`
          `),mi(91,`button`,21),Ap(`click`,function(){return r.setFiltersDynamically()}),sD(92,`
            Set Filters Dynamically
          `),Lc(),sD(93,`
          `),mi(94,`button`,22),Ap(`click`,function(){return r.setSortingDynamically()}),sD(95,`
            Set Sorting Dynamically
          `),Lc(),sD(96,`
          `),mi(97,`button`,23),Ap(`click`,function(){return r.resetToOriginalPresets()}),sD(98,`
            Reset Original Presets
          `),Lc(),sD(99,`
          `),mi(100,`label`,24),sD(101,`Server Delay: `),Lc(),sD(102,`
          `),mi(103,`input`,25),Jv(),Jp(`ngModelChange`,function(s){return uD(r.serverWaitDelay,s)||(r.serverWaitDelay=s),s}),Lc(),sD(104,`
        `),Lc(),sD(105,`
      `),Lc(),sD(106,`
      `),mi(107,`div`,26),sD(108,`
        `),mi(109,`div`,18),sD(110,`
          `),mi(111,`button`,27),Ap(`click`,function(){return r.switchLanguage()}),sD(112,`
            `),Mp(113,`i`,28),sD(114,`
            Switch Language
          `),Lc(),sD(115,`
          `),mi(116,`strong`),sD(117,`Locale:`),Lc(),sD(118,`
          `),mi(119,`span`,29),sD(120),Lc(),sD(121,`
        `),Lc(),sD(122,`

        `),mi(123,`span`,30),sD(124,`
          `),mi(125,`label`,31),sD(126,`
            `),mi(127,`input`,32),Ap(`change`,function(){return r.setIsWithCursor(!1)}),Lc(),sD(128,`
            Offset
          `),Lc(),sD(129,`
          `),mi(130,`label`,33),sD(131,`
            `),mi(132,`input`,34),Ap(`change`,function(){return r.setIsWithCursor(!0)}),Lc(),sD(133,`
            Cursor
          `),Lc(),sD(134,`
        `),Lc(),sD(135,`
      `),Lc(),sD(136,`
      `),Mp(137,`br`),sD(138,`
      `),vI(139,U,8,6),mi(140,`div`,35),sD(141,`
        `),mi(142,`div`,18),sD(143,`
          `),mi(144,`label`),sD(145,`Programmatically go to first/last page:`),Lc(),sD(146,`
          `),mi(147,`div`,36),sD(148,`
            `),mi(149,`button`,37),Ap(`click`,function(){return r.goToFirstPage()}),sD(150,`
              `),Mp(151,`i`,38),sD(152,`
            `),Lc(),sD(153,`
            `),mi(154,`button`,39),Ap(`click`,function(){return r.goToLastPage()}),sD(155,`
              `),Mp(156,`i`,40),sD(157,`
            `),Lc(),sD(158,`
          `),Lc(),sD(159,`
        `),Lc(),sD(160,`
      `),Lc(),sD(161,`
    `),Lc(),sD(162,`

    `),mi(163,`div`,41),sD(164,`
      `),mi(165,`div`,42),sD(166,`
        `),mi(167,`strong`),sD(168,`GraphQL Query:`),Lc(),sD(169,`
        `),Mp(170,`div`,43),sD(171,`
      `),Lc(),sD(172,`
    `),Lc(),sD(173,`
  `),Lc(),sD(174,`

  `),Mp(175,`hr`),sD(176,`
  `),mi(177,`angular-slickgrid`,44),Ap(`onAngularGridCreated`,function(s){return r.angularGridReady(s.detail)})(`onGridStateChanged`,function(s){return r.gridStateChanged(s.detail)})(`onBeforeGridDestroy`,function(){return r.saveCurrentGridState()}),sD(178,`
  `),Lc(),sD(179,`
`),Lc(),sD(180,`
`)),l&2&&(lv(71),YI(r.status().class),lv(4),Hc(` `,r.status().text,`
        `),lv(),_p(`hidden`,!r.processing()),lv(27),Kp(`ngModel`,r.serverWaitDelay),eE(),lv(17),Hc(`
            `,r.selectedLanguage()+`.json`,`
          `),lv(7),_p(`value`,!1),lv(5),_p(`value`,!0),lv(7),II(r.metrics()?139:-1),lv(31),_p(`innerHTML`,r.graphqlQuery,Ty),lv(7),_p(`columns`,r.columns)(`options`,r.gridOptions)(`dataset`,r.dataset))},dependencies:[mW,Fn,Le,Xt,bn,zt,Sm],encapsulation:2})}}return c})();export{me as Example6Component};