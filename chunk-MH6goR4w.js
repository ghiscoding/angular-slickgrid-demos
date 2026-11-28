import{t as C}from"./chunk-CeFHetJC.js";import{An as jo,Bn as xI,Gt as CD,Kt as D,Nn as mi,Pn as sD,Rn as vI,Sn as Zp,Un as r,Ut as Ap,Wn as s,X as Vu,Yt as Hc,Zt as II,bn as YI,cn as Mp,hn as Qp,in as Lc,jn as lv,mn as QE,n as ze,q as Sm,sn as MD,vn as Ty,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";function X(b,K){if(b&1&&(sD(0,`
        `),mi(1,`div`,47),sD(2,`
          `),mi(3,`em`)(4,`strong`),sD(5,`Backend Error:`),Lc(),sD(6,` `),Mp(7,`span`,48),Lc(),sD(8,`
        `),Lc(),sD(9,`
      `)),b&2){let i=xI();lv(7),_p(`innerHTML`,i.errorStatus(),Ty)}}function ee(b,K){if(b&1&&(sD(0,`
        `),mi(1,`span`),sD(2,`
          `),mi(3,`b`),sD(4,`Metrics:`),Lc(),sD(5),CD(6,`date`),Lc(),sD(7,`
      `)),b&2){let i,s=xI();lv(5),Zp(` `,MD(6,3,(i=s.metrics())==null?null:i.endTime,`yyyy-MM-dd hh:mm aaaaa'm'`),` |
          `,s.metrics()?.executionTime,`ms | `,s.metrics()?.totalItemCount,` items
        `)}}var U=20;var te=`assets/data`;var Y=`%5E`;var ne=`%25`;var ce=(()=>{class b{constructor(){this.http=D(ze),this.dataset=[],this.hideSubTitle=!1,this.metrics=jo(void 0),this.paginationOptions=jo(void 0),this.isCountEnabled=!0,this.isSelectEnabled=!1,this.isExpandEnabled=!1,this.odataVersion=2,this.odataQuery=``,this.processing=jo(!0),this.errorStatus=jo(``),this.isPageErrorTest=!1,this.status=jo({text:`processing...`,class:`alert alert-danger`})}angularGridReady(i){this.angularGrid=i}ngOnInit(){this.columns=[{id:`name`,name:`Name`,field:`name`,sortable:!0,filterable:!0,filter:{model:Vu.compoundInput,compoundOperatorList:[{operator:``,desc:`Contains`},{operator:`<>`,desc:`Not Contains`},{operator:`=`,desc:`Equals`},{operator:`!=`,desc:`Not equal to`},{operator:`a*`,desc:`Starts With`},{operator:`Custom`,desc:`SQL Like`}]}},{id:`gender`,name:`Gender`,field:`gender`,filterable:!0,sortable:!0,filter:{model:Vu.singleSelect,collection:[{value:``,label:``},{value:`male`,label:`male`},{value:`female`,label:`female`}]}},{id:`company`,name:`Company`,field:`company`,filterable:!0,sortable:!0},{id:`category_name`,name:`Category`,field:`category/name`,filterable:!0,sortable:!0}],this.gridOptions={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},checkboxSelector:{hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0},compoundOperatorAltTexts:{text:{Custom:{operatorAlt:`%%`,descAlt:`SQL Like`}}},enableCellNavigation:!0,enableFiltering:!0,enableCheckboxSelector:!0,enableSelection:!0,enablePagination:!0,pagination:{pageSizes:[10,20,50,100,500,5e4],pageSize:U,totalItems:0},presets:{filters:[{columnId:`gender`,searchTerms:[`male`],operator:`=`}],sorters:[{columnId:`name`,direction:`asc`}],pagination:{pageNumber:2,pageSize:U}},backendServiceApi:{service:new C,options:{enableCount:this.isCountEnabled,enableSelect:this.isSelectEnabled,enableExpand:this.isExpandEnabled,filterQueryOverride:({fieldName:i,columnDef:s,columnFilterOperator:a,searchValues:d})=>{if(a===`Custom`&&s?.id===`name`){let c=d[0].replace(/\*/g,`.*`);return c=c.slice(0,1)+Y+c.slice(1),c=c.slice(0,-1)+`$'`,`matchesPattern(${i}, ${c})`}},version:this.odataVersion},onError:i=>{this.errorStatus.set(i.message),this.displaySpinner(!1,!0)},preProcess:()=>{this.errorStatus.set(``),this.displaySpinner(!0)},process:i=>this.getCustomerApiCall(i),postProcess:i=>{this.metrics.set(i.metrics),this.displaySpinner(!1),this.getCustomerCallback(i)}}}}displaySpinner(i,s){this.processing.set(i),s?this.status.set({text:`ERROR!!!`,class:`alert alert-danger`}):this.status.set(i?{text:`loading`,class:`alert alert-warning`}:{text:`finished`,class:`alert alert-success`})}getCustomerCallback(i){let s$1=i.totalRecordCount;this.isCountEnabled&&(s$1=this.odataVersion===4?i[`@odata.count`]:i.d.__count),this.metrics()&&this.metrics.set(s(r({},this.metrics()),{totalItemCount:s$1})),this.paginationOptions.set(s(r({},this.gridOptions.pagination),{totalItems:s$1})),this.dataset=this.odataVersion===4?i.value:i.d.results,this.odataQuery=i.query}getCustomerApiCall(i){return this.getCustomerDataApiMock(i)}goToFirstPage(){this.angularGrid.paginationService.goToFirstPage()}goToLastPage(){this.angularGrid.paginationService.goToLastPage()}setFiltersDynamically(){this.angularGrid.filterService.updateFilters([{columnId:`name`,searchTerms:[`A`],operator:`a*`}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`name`,direction:`DESC`}])}getCustomerDataApiMock(i){return new Promise(s=>{let a=i.toLowerCase().split(`&`),d,c=0,w=``,T=100,x={};if(this.isPageErrorTest)throw this.isPageErrorTest=!1,/* @__PURE__ */ new Error(`Server timed out trying to retrieve data for the last page`);for(let f of a){if(f.includes(`$top=`)&&(d=+f.substring(5),d===5e4))throw new Error(`Server timed out retrieving 50,000 rows`);if(f.includes(`$skip=`)&&(c=+f.substring(6)),f.includes(`$orderby=`)&&(w=f.substring(9)),f.includes(`$filter=`)){let l=f.substring(8).replace(`%20`,` `);if(l.includes(`matchespattern`)){let r=new RegExp(`matchespattern\\(([a-zA-Z]+),\\s'${Y}(.*?)'\\)`,`i`),m=l.match(r)||[],S=m[1].trim();x[S]={type:`matchespattern`,term:`^`+m[2].trim()}}if(l.includes(`contains`)){let r=l.match(/contains\(([a-zA-Z/]+),\s?'(.*?)'/),m=r[1].trim();x[m]={type:`substring`,term:r[2].trim()}}if(l.includes(`substringof`)){let r=l.match(/substringof\('(.*?)',\s([a-zA-Z/]+)/),m=r[2].trim();x[m]={type:`substring`,term:r[1].trim()}}for(let r of[`eq`,`ne`,`le`,`lt`,`gt`,`ge`])if(l.includes(r)){let S=new RegExp(`([a-zA-Z ]*) ${r} '(.*?)'`).exec(l);if(Array.isArray(S)){let u=S[1].trim();x[u]={type:r,term:S[2].trim()}}}if(l.includes(`startswith`)&&l.includes(`endswith`)){let r=l.match(/startswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],m=l.match(/endswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],S=r[1].trim();x[S]={type:`starts+ends`,term:[r[2].trim(),m[2].trim()]}}else if(l.includes(`startswith`)){let r=l.match(/startswith\(([a-zA-Z ]*),\s?'(.*?)'/),m=r[1].trim();x[m]={type:`starts`,term:r[2].trim()}}else if(l.includes(`endswith`)){let r=l.match(/endswith\(([a-zA-Z ]*),\s?'(.*?)'/),m=r[1].trim();x[m]={type:`ends`,term:r[2].trim()}}if(l.includes(`company`))throw new Error(`Server could not filter using the field "Company"`)}}if(w.includes(`company`))throw new Error(`Server could not sort using the field "Company"`);this.http.get(`${te}/customers_100.json`).subscribe(f=>{let l=f;if(w?.length>0){let u=w.split(`,`);for(let P of u){let O=P.split(` `),k=O[0],_=E=>E;for(let E of k.split(`/`)){let o=_;_=A=>o(A)[E]}switch((O[1]??`asc`).toLocaleLowerCase()){case`asc`:l=l.sort((E,o)=>_(E).localeCompare(_(o)));break;case`desc`:l=l.sort((E,o)=>_(o).localeCompare(_(E)))}}}let r=c,m=l;if(x){for(let u in x)u in x&&(m=m.filter(P=>{let O=x[u].type,k=x[u].term,_=u;if(u?.indexOf(` `)!==-1){let o=u.split(` `);_=o[o.length-1]}let p,E=P;for(let o of _.split(`/`))p=E[o],E=p;if(p){let[o,A]=Array.isArray(k)?k:[k];switch(O){case`eq`:return p.toLowerCase()===o;case`ne`:return p.toLowerCase()!==o;case`le`:return p.toLowerCase()<=o;case`lt`:return p.toLowerCase()<o;case`gt`:return p.toLowerCase()>o;case`ge`:return p.toLowerCase()>=o;case`ends`:return p.toLowerCase().endsWith(o);case`starts`:return p.toLowerCase().startsWith(o);case`starts+ends`:return p.toLowerCase().startsWith(o)&&p.toLowerCase().endsWith(A);case`substring`:return p.toLowerCase().includes(o);case`matchespattern`:return new RegExp(o.replaceAll(ne,`.*`),`i`).test(p)}}}));T=m.length}r>m.length&&(i=i.replace(`$skip=${r}`,``),r=0);let S=m.slice(r,r+d);setTimeout(()=>{let u={query:i};this.isCountEnabled||(u.totalRecordCount=T),this.odataVersion===4?(u.value=S,this.isCountEnabled&&(u[`@odata.count`]=T)):(u.d={results:S},this.isCountEnabled&&(u.d.__count=T)),s(u)},100)})})}gridStateChanged(i){console.log(`Client sample, Grid State changed:: `,i.change)}throwPageChangeError(){this.isPageErrorTest=!0,this.angularGrid?.paginationService?.goToLastPage()}handleOnBeforeSort(i){return!0}handleOnBeforeSearchChange(i){return!0}handleOnBeforePaginationChange(i){return!0}changeCountEnableFlag(){return this.isCountEnabled=!this.isCountEnabled,this.resetOptions({enableCount:this.isCountEnabled}),!0}changeEnableSelectFlag(){return this.isSelectEnabled=!this.isSelectEnabled,this.resetOptions({enableSelect:this.isSelectEnabled}),!0}changeEnableExpandFlag(){return this.isExpandEnabled=!this.isExpandEnabled,this.resetOptions({enableExpand:this.isExpandEnabled}),!0}setOdataVersion(i){return this.odataVersion=i,this.resetOptions({version:this.odataVersion}),!0}resetOptions(i){this.displaySpinner(!0);let s=this.gridOptions.backendServiceApi.service;s.updateOptions(i),s.clearFilters(),this.angularGrid?.filterService.clearFilters()}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let i=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[i](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(s){return new(s||b)}}static{this.ɵcmp=QE({type:b,selectors:[[`ng-component`]],decls:196,vars:16,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example05.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`row`],[1,`col-sm-9`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/backend-services/odata`,`target`,`_blank`],[1,`small`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/grid-state-and-preset`,`target`,`_blank`],[1,`text-danger`],[1,`col-sm-3`],[1,`col-sm-2`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[1,`col-sm-10`],[`data-test`,`alert-odata-query`,1,`alert`,`alert-info`],[`data-test`,`odata-query-result`],[1,`col-sm-4`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`col-sm-8`],[`data-test`,`radioVersion`],[`for`,`radio2`,1,`radio-inline`,`control-label`],[`type`,`radio`,`name`,`inlineRadioOptions`,`data-test`,`version2`,`id`,`radio2`,`checked`,``,3,`change`,`value`],[`for`,`radio4`,1,`radio-inline`,`control-label`],[`type`,`radio`,`name`,`inlineRadioOptions`,`data-test`,`version4`,`id`,`radio4`,3,`change`,`value`],[`for`,`enableCount`,1,`checkbox-inline`,`control-label`,2,`margin-left`,`20px`],[`type`,`checkbox`,`id`,`enableCount`,`data-test`,`enable-count`,3,`click`,`checked`],[2,`font-weight`,`bold`],[`for`,`enableSelect`,1,`checkbox-inline`,`control-label`,2,`margin-left`,`20px`],[`type`,`checkbox`,`id`,`enableSelect`,`data-test`,`enable-select`,3,`click`,`checked`],[`for`,`enableExpand`,1,`checkbox-inline`,`control-label`,2,`margin-left`,`20px`],[`type`,`checkbox`,`id`,`enableExpand`,`data-test`,`enable-expand`,3,`click`,`checked`],[1,`row`,`mt-2`,`mb-1`],[1,`col-md-12`],[`data-test`,`throw-page-error-btn`,1,`btn`,`btn-outline-danger`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-page-last`],[1,`ms-2`],[`role`,`group`,1,`btn-group`],[`data-test`,`goto-first-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[1,`mdi`,`mdi-page-first`],[`data-test`,`goto-last-page`,1,`btn`,`btn-outline-secondary`,`btn-xs`,`btn-icon`,`px-2`,3,`click`],[`gridId`,`grid5`,3,`onAngularGridCreated`,`onGridStateChanged`,`onBeforeSort`,`onBeforeSearchChange`,`onBeforePaginationChange`,`columns`,`options`,`paginationOptions`,`dataset`],[`data-test`,`error-status`,1,`alert`,`alert-danger`],[3,`innerHTML`]],template:function(s,a){s&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 5: Grid connected to Backend Server with OData
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return a.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`
  `),mi(18,`div`,6),sD(19,`
    `),mi(20,`div`,7),sD(21,`
      `),mi(22,`div`,8),sD(23,`
        Sorting/Paging connected to a Backend OData Service (`),mi(24,`a`,9),sD(25,`Docs`),Lc(),sD(26,`).
        `),Mp(27,`br`),sD(28,`
        `),mi(29,`ul`,10),sD(30,`
          `),mi(31,`li`),sD(32,`Only "Name" field is sortable for the demo (because we use JSON files), however "multiColumnSort: true" is also supported`),Lc(),sD(33,`
          `),mi(34,`li`),sD(35,`This example also demos the Grid State feature, open the console log to see the changes`),Lc(),sD(36,`
          `),mi(37,`li`),sD(38,`String column also support operator (>, >=, <, <=, <>, !=, =, ==, *)`),Lc(),sD(39,`
          `),mi(40,`ul`),sD(41,`
            `),mi(42,`li`),sD(43,`The (*) can be used as startsWith (ex.: "abc*" => startsWith "abc") / endsWith (ex.: "*xyz" => endsWith "xyz")`),Lc(),sD(44,`
            `),mi(45,`li`),sD(46,`The other operators can be used on column type number for example: ">=100" (bigger or equal than 100)`),Lc(),sD(47,`
          `),Lc(),sD(48,`
          `),mi(49,`li`),sD(50,`OData Service could be replaced by other Service type in the future (GraphQL or whichever you provide)`),Lc(),sD(51,`
          `),mi(52,`li`),sD(53,`
            You can also preload a grid with certain "presets" like Filters / Sorters / Pagination
            `),mi(54,`a`,11),sD(55,`Docs - Grid Preset`),Lc(),sD(56,`
          `),Lc(),sD(57,`
          `),mi(58,`li`),sD(59,`
            `),mi(60,`span`,12),sD(61,`NOTE:`),Lc(),sD(62,` For demo purposes, the last column (filter & sort) will always throw an error and its
            only purpose is to demo what would happen when you encounter a backend server error (the UI should rollback to previous state
            before you did the action). Also changing Page Size to 50,000 will also throw which again is for demo purposes.
          `),Lc(),sD(63,`
        `),Lc(),sD(64,`
      `),Lc(),sD(65,`
    `),Lc(),sD(66,`
    `),mi(67,`div`,13),sD(68,`
      `),vI(69,X,10,1),Lc(),sD(70,`
  `),Lc(),sD(71,`

  `),mi(72,`div`,6),sD(73,`
    `),mi(74,`div`,14),sD(75,`
      `),mi(76,`div`,15),sD(77,`
        `),mi(78,`strong`),sD(79,`Status: `),Lc(),sD(80),mi(81,`span`,16),sD(82,`
          `),Mp(83,`i`,17),sD(84,`
        `),Lc(),sD(85,`
      `),Lc(),sD(86,`
    `),Lc(),sD(87,`
    `),mi(88,`div`,18),sD(89,`
      `),mi(90,`div`,19),sD(91,`
        `),mi(92,`strong`),sD(93,`OData Query:`),Lc(),sD(94,` `),mi(95,`span`,20),sD(96),Lc(),sD(97,`
      `),Lc(),sD(98,`
    `),Lc(),sD(99,`
  `),Lc(),sD(100,`

  `),mi(101,`div`,6),sD(102,`
    `),mi(103,`div`,21),sD(104,`
      `),mi(105,`button`,22),Ap(`click`,function(){return a.setFiltersDynamically()}),sD(106,`
        Set Filters Dynamically
      `),Lc(),sD(107,`
      `),mi(108,`button`,23),Ap(`click`,function(){return a.setSortingDynamically()}),sD(109,`
        Set Sorting Dynamically
      `),Lc(),sD(110,`
      `),Mp(111,`br`),sD(112,`
      `),vI(113,ee,8,6),Lc(),sD(114,`

    `),mi(115,`div`,24),sD(116,`
      `),mi(117,`label`),sD(118,`OData Version: `),Lc(),sD(119,`
      `),mi(120,`span`,25),sD(121,`
        `),mi(122,`label`,26),sD(123,`
          `),mi(124,`input`,27),Ap(`change`,function(){return a.setOdataVersion(2)}),Lc(),sD(125,`
          2
        `),Lc(),sD(126,`
        `),mi(127,`label`,28),sD(128,`
          `),mi(129,`input`,29),Ap(`change`,function(){return a.setOdataVersion(4)}),Lc(),sD(130,` 4
        `),Lc(),sD(131,`
      `),Lc(),sD(132,`
      `),mi(133,`label`,30),sD(134,`
        `),mi(135,`input`,31),Ap(`click`,function(){return a.changeCountEnableFlag()}),Lc(),sD(136,`
        `),mi(137,`span`,32),sD(138,`Enable Count`),Lc(),sD(139,` (add to OData query)
      `),Lc(),sD(140,`
      `),mi(141,`label`,33),sD(142,`
        `),mi(143,`input`,34),Ap(`click`,function(){return a.changeEnableSelectFlag()}),Lc(),sD(144,`
        `),mi(145,`span`,32),sD(146,`Enable Select`),Lc(),sD(147,` (add to OData query)
      `),Lc(),sD(148,`
      `),mi(149,`label`,35),sD(150,`
        `),mi(151,`input`,36),Ap(`click`,function(){return a.changeEnableExpandFlag()}),Lc(),sD(152,`
        `),mi(153,`span`,32),sD(154,`Enable Expand`),Lc(),sD(155,` (add to OData query)
      `),Lc(),sD(156,`
    `),Lc(),sD(157,`
  `),Lc(),sD(158,`
  `),mi(159,`div`,37),sD(160,`
    `),mi(161,`div`,38),sD(162,`
      `),mi(163,`button`,39),Ap(`click`,function(){return a.throwPageChangeError()}),sD(164,`
        `),mi(165,`span`),sD(166,`Throw Error Going to Last Page... `),Lc(),sD(167,`
        `),Mp(168,`i`,40),sD(169,`
      `),Lc(),sD(170,`

      `),mi(171,`span`,41),sD(172,`
        `),mi(173,`label`),sD(174,`Programmatically go to first/last page:`),Lc(),sD(175,`
        `),mi(176,`div`,42),sD(177,`
          `),mi(178,`button`,43),Ap(`click`,function(){return a.goToFirstPage()}),sD(179,`
            `),Mp(180,`i`,44),sD(181,`
          `),Lc(),sD(182,`
          `),mi(183,`button`,45),Ap(`click`,function(){return a.goToLastPage()}),sD(184,`
            `),Mp(185,`i`,40),sD(186,`
          `),Lc(),sD(187,`
        `),Lc(),sD(188,`
      `),Lc(),sD(189,`
    `),Lc(),sD(190,`
  `),Lc(),sD(191,`

  `),mi(192,`angular-slickgrid`,46),Ap(`onAngularGridCreated`,function(c){return a.angularGridReady(c.detail)})(`onGridStateChanged`,function(c){return a.gridStateChanged(c.detail)})(`onBeforeSort`,function(c){return a.handleOnBeforeSort(c)})(`onBeforeSearchChange`,function(c){return a.handleOnBeforeSearchChange(c)})(`onBeforePaginationChange`,function(c){return a.handleOnBeforePaginationChange(c)}),sD(193,`
  `),Lc(),sD(194,`
`),Lc(),sD(195,`
`)),s&2&&(lv(69),II(a.errorStatus()?69:-1),lv(7),YI(a.status().class),lv(4),Hc(` `,a.status().text,`
        `),lv(),_p(`hidden`,!a.processing()),lv(15),Qp(a.odataQuery),lv(17),II(a.metrics()?113:-1),lv(11),_p(`value`,2),lv(5),_p(`value`,4),lv(6),_p(`checked`,a.isCountEnabled),lv(8),_p(`checked`,a.isSelectEnabled),lv(8),_p(`checked`,a.isExpandEnabled),lv(41),_p(`columns`,a.columns)(`options`,a.gridOptions)(`paginationOptions`,a.paginationOptions())(`dataset`,a.dataset))},dependencies:[mW,Sm],encapsulation:2})}}return b})();export{ce as Example5Component};