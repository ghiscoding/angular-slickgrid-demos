import{t as A}from"./chunk-CdY2ibFV.js";import{$ as cW,An as eh,Bn as oE,Cn as Xp,Ct as oo,Dn as bI,F as Pe,Fn as kI,Gn as r,H as Wi,Hn as uD,In as kp,Jt as Bc,Kt as AD,Mn as hD,Qt as EF,R as Qu,Rn as mi,Sn as XI,Vn as th,Wn as xp,Xt as D,_ as Xt,_n as Sy,an as JE,at as eP,b as zt,c as Fn,dn as Np,en as Fo,f as Le,gn as SD,jn as gv,k as Fm,pn as Pc,rt as dW,v as bn,yn as TI,zn as nE}from"./main-FY5BBAWE.js";function U(c,X){if(c&1&&(uD(0,`
        `),mi(1,`div`,45),uD(2,`
          `),mi(3,`b`),uD(4,`Metrics:`),Pc(),uD(5),SD(6,`date`),Pc(),uD(7,`
      `)),c&2){let n,l=kI();gv(5),Xp(` `,AD(6,3,(n=l.metrics())==null?null:n.endTime,`yyyy-MM-dd hh:mm aaaaa'm'`),` |
          `,l.metrics()?.executionTime,`ms | `,l.metrics()?.totalItemCount,` items
        `)}}var $=20;var E=`users`;var J=`gridStateGraphql`;var V=250;var me=(()=>{class c{constructor(){this.cd=D(EF),this.translate=D(Wi),this.subscriptions=[],this.dataset=[],this.metrics=Fo(void 0),this.hideSubTitle=!1,this.isWithCursor=!1,this.graphqlQuery=``,this.processing=Fo(!0),this.status=Fo({text:`processing...`,class:`alert alert-danger`}),this.selectedLanguage=Fo(``),this.serverWaitDelay=V;let n=`en`;this.translate.use(n),this.selectedLanguage.set(n)}ngOnDestroy(){cW(this.subscriptions)}ngOnInit(){this.columns=[{id:`name`,field:`name`,nameKey:`NAME`,width:60,columnGroupKey:`CUSTOMER_INFORMATION`,sortable:!0,filterable:!0,filter:{model:Qu.compoundInput,compoundOperatorList:[{operator:``,desc:`Contains`},{operator:`<>`,desc:`Not Contains`},{operator:`=`,desc:`Equals`},{operator:`!=`,desc:`Not equal to`},{operator:`a*`,desc:`Starts With`},{operator:`Custom`,desc:`SQL Like`}]}},{id:`gender`,field:`gender`,nameKey:`GENDER`,filterable:!0,sortable:!0,width:60,columnGroupKey:`CUSTOMER_INFORMATION`,filter:{model:Qu.singleSelect,collection:[{value:``,label:``},{value:`male`,label:`male`,labelKey:`MALE`},{value:`female`,label:`female`,labelKey:`FEMALE`}]}},{id:`company`,field:`company`,nameKey:`COMPANY`,width:60,columnGroupKey:`CUSTOMER_INFORMATION`,sortable:!0,filterable:!0,filter:{model:Qu.multipleSelect,collection:[{value:`acme`,label:`Acme`},{value:`abc`,label:`Company ABC`},{value:`xyz`,label:`Company XYZ`}],options:{filter:!0}}},{id:`billingAddressStreet`,field:`billing.address.street`,nameKey:`BILLING.ADDRESS.STREET`,width:60,filterable:!0,sortable:!0,columnGroupKey:`BILLING.INFORMATION`},{id:`billingAddressZip`,field:`billing.address.zip`,nameKey:`BILLING.ADDRESS.ZIP`,width:60,type:`number`,columnGroupKey:`BILLING.INFORMATION`,filterable:!0,sortable:!0,filter:{model:Qu.compoundInput},formatter:eP.multiple,params:{formatters:[eP.complexObject,eP.translate]}},{id:`finish`,field:`finish`,name:`Date`,formatter:eP.dateIso,sortable:!0,minWidth:90,width:120,exportWithFormatter:!0,type:`date`,columnGroupKey:`BILLING.INFORMATION`,filterable:!0,filter:{model:Qu.dateRange,filterShortcuts:[{titleKey:`NEXT_20_DAYS`,iconCssClass:`mdi mdi-calendar`,searchTerms:[Pe(/* @__PURE__ */ new Date,`YYYY-MM-DD`),Pe(oo(/* @__PURE__ */ new Date,20),`YYYY-MM-DD`)]}]}}];let n=(/* @__PURE__ */ new Date()).getFullYear(),l=`${n}-01-01`,r=`${n}-02-15`;this.gridOptions={gridHeight:200,gridWidth:900,compoundOperatorAltTexts:{text:{Custom:{operatorAlt:`%%`,descAlt:`SQL Like`}}},enableFiltering:!0,enableCellNavigation:!0,enableTranslate:!0,createPreHeaderPanel:!0,showPreHeaderPanel:!0,preHeaderPanelHeight:28,i18n:this.translate,gridMenu:{resizeOnShowHeaderRow:!0,commandItems:[{iconCssClass:`mdi mdi-close text-danger`,title:`Reset Grid`,disabled:!1,command:`reset-grid`}],onCommand:(a,s)=>{s.command===`reset-grid`&&(this.angularGrid.gridService.resetGrid(this.columns),localStorage[J]=null)}},enablePagination:!0,pagination:{pageSizes:[10,15,20,25,30,40,50,75,100],pageSize:$,totalItems:0},presets:{columns:[{columnId:`name`,width:100},{columnId:`gender`,width:55},{columnId:`company`},{columnId:`billingAddressZip`},{columnId:`billingAddressStreet`,width:120},{columnId:`finish`,width:130}],filters:[{columnId:`gender`,searchTerms:[`male`],operator:`=`},{columnId:`name`,searchTerms:[`Joh*oe`],operator:`StartsWithEndsWith`},{columnId:`company`,searchTerms:[`xyz`],operator:`IN`},{columnId:`finish`,searchTerms:[l,r],operator:`RangeInclusive`}],sorters:[{columnId:`name`,direction:`asc`},{columnId:`company`,direction:`DESC`}],pagination:{pageNumber:this.isWithCursor?1:2,pageSize:20}},backendServiceApi:{service:new A,options:{datasetName:E,addLocaleIntoQuery:!0,extraQueryArguments:[{field:`userId`,value:123}],filterQueryOverride:({fieldName:a,columnDef:s,columnFilterOperator:S,searchValues:x})=>{if(S===`Custom`&&s?.id===`name`)return{field:a,operator:`Like`,value:x[0]}},useCursor:this.isWithCursor,keepArgumentFieldDoubleQuotes:!0},preProcess:()=>this.displaySpinner(!0),process:a=>this.getCustomerApiCall(a),postProcess:a=>{this.metrics.set(a.metrics),this.displaySpinner(!1)}}}}angularGridReady(n){this.angularGrid=n}displaySpinner(n){this.processing.set(n),this.status.set(n?{text:`processing...`,class:`alert alert-danger`}:{text:`finished`,class:`alert alert-success`})}getCustomerApiCall(n){let l;if(this.angularGrid?.paginationService){let{paginationService:a}=this.angularGrid,s=a._initialized?a.getCurrentPageNumber():1,S=String.fromCharCode(65+s-1),x=String.fromCharCode(S.charCodeAt(0)+1);l={hasPreviousPage:a.dataFrom===0,hasNextPage:a.dataTo===100,startCursor:S,endCursor:x}}else l={hasPreviousPage:!1,hasNextPage:!0,startCursor:`A`,endCursor:`B`};let r={data:{[E]:{nodes:[],totalCount:100,pageInfo:l}}};return new Promise(a=>{setTimeout(()=>{this.graphqlQuery=this.angularGrid.backendService.buildQuery(),this.isWithCursor&&this.angularGrid?.paginationService?.setCursorPageInfo(r.data[E].pageInfo),a(r)},this.serverWaitDelay)})}goToFirstPage(){this.angularGrid.paginationService.goToFirstPage()}goToLastPage(){this.angularGrid.paginationService.goToLastPage()}gridStateChanged(n){console.log(`GraphQL Example, Grid State changed:: `,n),localStorage[J]=JSON.stringify(n.gridState)}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}saveCurrentGridState(){console.log(`GraphQL current grid state`,this.angularGrid.gridStateService.getCurrentGridState())}setFiltersDynamically(){let n=(/* @__PURE__ */ new Date()).getFullYear(),l=`${n}-01-01`,r=`${n}-02-15`;this.angularGrid.filterService.updateFilters([{columnId:`gender`,searchTerms:[`female`],operator:`=`},{columnId:`name`,searchTerms:[`Jane`],operator:`StartsWith`},{columnId:`company`,searchTerms:[`acme`],operator:`IN`},{columnId:`billingAddressZip`,searchTerms:[`11`],operator:`>=`},{columnId:`finish`,searchTerms:[l,r],operator:`RangeInclusive`}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`billingAddressZip`,direction:`DESC`},{columnId:`company`,direction:`ASC`}])}resetToOriginalPresets(){let n=(/* @__PURE__ */ new Date()).getFullYear(),l=`${n}-01-01`,r=`${n}-02-15`;this.angularGrid.filterService.updateFilters([{columnId:`gender`,searchTerms:[`male`],operator:`=`},{columnId:`name`,searchTerms:[`Joh*oe`],operator:`StartsWithEndsWith`},{columnId:`company`,searchTerms:[`xyz`],operator:`IN`},{columnId:`finish`,searchTerms:[l,r],operator:`RangeInclusive`}]),this.angularGrid.sortService.updateSorting([{columnId:`name`,direction:`asc`},{columnId:`company`,direction:`DESC`}]),setTimeout(()=>{this.angularGrid.paginationService?.changeItemPerPage(20),this.angularGrid.paginationService?.goToPageNumber(2)})}setIsWithCursor(n){return this.isWithCursor=n,this.resetOptions({useCursor:this.isWithCursor}),!0}resetOptions(n){this.displaySpinner(!0);let l=this.gridOptions.backendServiceApi.service;this.angularGrid.paginationService.setCursorBased(n.useCursor),l.updateOptions(n),this.gridOptions=r({},this.gridOptions),this.angularGrid.paginationService?.goToFirstPage()}switchLanguage(){let n=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(n).subscribe(()=>{this.selectedLanguage.set(n)}))}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let n=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[n](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=JE({type:c,selectors:[[`ng-component`]],decls:181,vars:13,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example06.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/backend-services/graphql`,`target`,`_blank`],[1,`small`],[1,`red`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/grid-state-and-preset`,`target`,`_blank`],[`href`,`https://hasura.io/docs/latest/queries/postgres/filters/text-search-operators/#_regex`,`target`,`_blank`],[`href`,`https://stackoverflow.com/a/37981802/1212166`],[1,`row`],[1,`col-sm-5`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[1,`col-md-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-remove-outline`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`reset-presets`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`for`,`serverdelay`,1,`ml-4`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`width`,`55px`,3,`ngModelChange`,`ngModel`],[1,`row`,`mt-1`],[`data-test`,`language-button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[2,`margin-left`,`10px`],[`for`,`radioOffset`,1,`radio-inline`,`control-label`],[`type`,`radio`,`name`,`inlineRadioOptions`,`data-test`,`offset`,`id`,`radioOffset`,`checked`,``,3,`change`,`value`],[`for`,`radioCursor`,1,`radio-inline`,`control-label`],[`type`,`radio`,`name`,`inlineRadioOptions`,`data-test`,`cursor`,`id`,`radioCursor`,3,`change`,`value`],[1,`row`,`mb-2`],[`role`,`group`,1,`btn-group`],[`data-test`,`goto-first-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[1,`mdi`,`mdi-page-first`],[`data-test`,`goto-last-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[1,`mdi`,`mdi-page-last`],[1,`col-sm-7`],[`data-test`,`alert-graphql-query`,1,`alert`,`alert-info`],[`data-test`,`graphql-query-result`,3,`innerHTML`],[`gridId`,`grid6`,3,`onAngularGridCreated`,`onGridStateChanged`,`onBeforeGridDestroy`,`columns`,`options`,`dataset`],[2,`margin`,`10px 0px`]],template:function(l,r){l&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 6: Grid with Backend GraphQL Service
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return r.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`
  `),mi(18,`div`,6),uD(19,`
    Sorting/Paging connected to a Backend GraphQL Service (`),mi(20,`a`,7),uD(21,`Wiki docs`),Pc(),uD(22,`).
    `),xp(23,`br`),uD(24,`
    `),mi(25,`ul`,8),uD(26,`
      `),mi(27,`li`)(28,`span`,9),uD(29,`(*) NO DATA SHOWING`),Pc(),uD(30,` - just change Filters & Pages and look at the "GraphQL Query" changing :)`),Pc(),uD(31,`
      `),mi(32,`li`),uD(33,`This example also demos the Grid State feature, open the console log to see the changes`),Pc(),uD(34,`
      `),mi(35,`li`),uD(36,`String column also support operator (>, >=, <, <=, <>, !=, =, ==, *)`),Pc(),uD(37,`
      `),mi(38,`ul`),uD(39,`
        `),mi(40,`li`),uD(41,`The (*) can be used as startsWith (ex.: "abc*" => startsWith "abc") / endsWith (ex.: "*xyz" => endsWith "xyz")`),Pc(),uD(42,`
        `),mi(43,`li`),uD(44,`The other operators can be used on column type number for example: ">=100" (bigger or equal than 100)`),Pc(),uD(45,`
      `),Pc(),uD(46,`
      `),mi(47,`li`),uD(48,`
        You can also preload a grid with certain "presets" like Filters / Sorters / Pagination
        `),mi(49,`a`,10),uD(50,`Wiki - Grid Preset`),Pc(),uD(51,`
      `),Pc(),uD(52,`
      `),mi(53,`li`),uD(54,`
        Also note that the column Name has a filter with a custom %% operator that behaves like an SQL LIKE operator supporting % wildcards.
      `),Pc(),uD(55,`
      `),mi(56,`li`),uD(57,`
        Depending on your configuration, your GraphQL Server might already support regex querying (e.g. Hasura
        `),mi(58,`a`,11),uD(59,`_regex`),Pc(),uD(60,`) or you
        could add your own implementation (e.g. see this SO `),mi(61,`a`,12),uD(62,`Question`),Pc(),uD(63,`).
      `),Pc(),uD(64,`
    `),Pc(),uD(65,`
  `),Pc(),uD(66,`

  `),mi(67,`div`,13),uD(68,`
    `),mi(69,`div`,14),uD(70,`
      `),mi(71,`div`,15),uD(72,`
        `),mi(73,`strong`),uD(74,`Status: `),Pc(),uD(75),mi(76,`span`,16),uD(77,`
          `),xp(78,`i`,17),uD(79,`
        `),Pc(),uD(80,`
      `),Pc(),uD(81,`

      `),mi(82,`div`,13),uD(83,`
        `),mi(84,`div`,18),uD(85,`
          `),mi(86,`button`,19),kp(`click`,function(){return r.clearAllFiltersAndSorts()}),uD(87,`
            `),xp(88,`i`,20),uD(89,`
            Clear all Filter & Sorts
          `),Pc(),uD(90,`
          `),mi(91,`button`,21),kp(`click`,function(){return r.setFiltersDynamically()}),uD(92,`
            Set Filters Dynamically
          `),Pc(),uD(93,`
          `),mi(94,`button`,22),kp(`click`,function(){return r.setSortingDynamically()}),uD(95,`
            Set Sorting Dynamically
          `),Pc(),uD(96,`
          `),mi(97,`button`,23),kp(`click`,function(){return r.resetToOriginalPresets()}),uD(98,`
            Reset Original Presets
          `),Pc(),uD(99,`
          `),mi(100,`label`,24),uD(101,`Server Delay: `),Pc(),uD(102,`
          `),mi(103,`input`,25),nE(),th(`ngModelChange`,function(s){return hD(r.serverWaitDelay,s)||(r.serverWaitDelay=s),s}),Pc(),uD(104,`
        `),Pc(),uD(105,`
      `),Pc(),uD(106,`
      `),mi(107,`div`,26),uD(108,`
        `),mi(109,`div`,18),uD(110,`
          `),mi(111,`button`,27),kp(`click`,function(){return r.switchLanguage()}),uD(112,`
            `),xp(113,`i`,28),uD(114,`
            Switch Language
          `),Pc(),uD(115,`
          `),mi(116,`strong`),uD(117,`Locale:`),Pc(),uD(118,`
          `),mi(119,`span`,29),uD(120),Pc(),uD(121,`
        `),Pc(),uD(122,`

        `),mi(123,`span`,30),uD(124,`
          `),mi(125,`label`,31),uD(126,`
            `),mi(127,`input`,32),kp(`change`,function(){return r.setIsWithCursor(!1)}),Pc(),uD(128,`
            Offset
          `),Pc(),uD(129,`
          `),mi(130,`label`,33),uD(131,`
            `),mi(132,`input`,34),kp(`change`,function(){return r.setIsWithCursor(!0)}),Pc(),uD(133,`
            Cursor
          `),Pc(),uD(134,`
        `),Pc(),uD(135,`
      `),Pc(),uD(136,`
      `),xp(137,`br`),uD(138,`
      `),TI(139,U,8,6),mi(140,`div`,35),uD(141,`
        `),mi(142,`div`,18),uD(143,`
          `),mi(144,`label`),uD(145,`Programmatically go to first/last page:`),Pc(),uD(146,`
          `),mi(147,`div`,36),uD(148,`
            `),mi(149,`button`,37),kp(`click`,function(){return r.goToFirstPage()}),uD(150,`
              `),xp(151,`i`,38),uD(152,`
            `),Pc(),uD(153,`
            `),mi(154,`button`,39),kp(`click`,function(){return r.goToLastPage()}),uD(155,`
              `),xp(156,`i`,40),uD(157,`
            `),Pc(),uD(158,`
          `),Pc(),uD(159,`
        `),Pc(),uD(160,`
      `),Pc(),uD(161,`
    `),Pc(),uD(162,`

    `),mi(163,`div`,41),uD(164,`
      `),mi(165,`div`,42),uD(166,`
        `),mi(167,`strong`),uD(168,`GraphQL Query:`),Pc(),uD(169,`
        `),xp(170,`div`,43),uD(171,`
      `),Pc(),uD(172,`
    `),Pc(),uD(173,`
  `),Pc(),uD(174,`

  `),xp(175,`hr`),uD(176,`
  `),mi(177,`angular-slickgrid`,44),kp(`onAngularGridCreated`,function(s){return r.angularGridReady(s.detail)})(`onGridStateChanged`,function(s){return r.gridStateChanged(s.detail)})(`onBeforeGridDestroy`,function(){return r.saveCurrentGridState()}),uD(178,`
  `),Pc(),uD(179,`
`),Pc(),uD(180,`
`)),l&2&&(gv(71),XI(r.status().class),gv(4),Bc(` `,r.status().text,`
        `),gv(),Np(`hidden`,!r.processing()),gv(27),eh(`ngModel`,r.serverWaitDelay),oE(),gv(17),Bc(`
            `,r.selectedLanguage()+`.json`,`
          `),gv(7),Np(`value`,!1),gv(5),Np(`value`,!0),gv(7),bI(r.metrics()?139:-1),gv(31),Np(`innerHTML`,r.graphqlQuery,Sy),gv(7),Np(`columns`,r.columns)(`options`,r.gridOptions)(`dataset`,r.dataset))},dependencies:[dW,Fn,Le,Xt,bn,zt,Fm],encapsulation:2})}}return c})();export{me as Example6Component};