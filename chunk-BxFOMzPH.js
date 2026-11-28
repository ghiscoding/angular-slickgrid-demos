import{t as C}from"./chunk-CeFHetJC.js";import{An as jo,Bn as xI,Bt as yM,Gt as CD,Kt as D,Nn as mi,Pn as sD,Rn as vI,Un as r,Ut as Ap,X as Vu,Yt as Hc,Zt as II,bn as YI,cn as Mp,hn as Qp,in as Lc,jn as lv,mn as QE,n as ze,nt as Y0,q as Sm,sn as MD,vn as Ty,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";function K(h,J){if(h&1&&(sD(0,`
        `),mi(1,`div`,23),sD(2,`
          `),mi(3,`em`)(4,`strong`),sD(5,`Backend Error:`),Lc(),sD(6,` `),Mp(7,`span`,24),Lc(),sD(8,`
        `),Lc(),sD(9,`
      `)),h&2){let i=xI();lv(7),_p(`innerHTML`,i.errorStatus(),Ty)}}function X(h,J){if(h&1&&(sD(0,`
        `),mi(1,`div`,25),sD(2,`
          `),mi(3,`b`),sD(4,`Metrics:`),Lc(),sD(5,`
          `),mi(6,`span`),sD(7,`
            `),mi(8,`span`),sD(9),CD(10,`date`),Lc(),sD(11,` \u2014
            `),mi(12,`span`,26),sD(13),Lc(),sD(14,`
            of
            `),mi(15,`span`,27),sD(16),Lc(),sD(17,`
            items
          `),Lc(),sD(18,`
          `),mi(19,`span`,28),sD(20,`All Data Loaded!!!`),Lc(),sD(21,`
        `),Lc(),sD(22,`
      `)),h&2){let i,a=xI();lv(9),Qp(MD(10,5,(i=a.metrics())==null?null:i.endTime,`dd MMM, h:mm:ssa`)),lv(4),Qp(a.metrics()?.itemCount),lv(3),Qp(a.metrics()?.totalItemCount),lv(3),YI(a.tagDataClass())}}var Y=`assets/data`;var ee=`%5E`;var te=`%25`;var ce=(()=>{class h{constructor(){this.http=D(ze),this.dataset=[],this.hideSubTitle=!1,this.isPageErrorTest=!1,this.metrics=jo(void 0),this.tagDataClass=jo(``),this.odataQuery=jo(``),this.processing=jo(!1),this.errorStatus=jo(``),this.errorStatusClass=jo(`hidden`),this.status=jo({text:`processing...`,class:`alert alert-danger`}),this.backendService=new C}ngOnInit(){this.initializeGrid()}angularGridReady(i){this.angularGrid=i}initializeGrid(){this.columns=[{id:`name`,name:`Name`,field:`name`,sortable:!0,filterable:!0,filter:{model:Vu.compoundInput}},{id:`gender`,name:`Gender`,field:`gender`,filterable:!0,sortable:!0,filter:{model:Vu.singleSelect,collection:[{value:``,label:``},{value:`male`,label:`male`},{value:`female`,label:`female`}]}},{id:`company`,name:`Company`,field:`company`,filterable:!0,sortable:!0},{id:`category_name`,name:`Category`,field:`category/name`,filterable:!0,sortable:!0,formatter:(i,a,l,m,C)=>C.category?.name||``}],this.gridOptions={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},checkboxSelector:{hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0},enableCellNavigation:!0,enableFiltering:!0,enableCheckboxSelector:!0,enableSelection:!0,enableGrouping:!0,presets:{},backendServiceApi:{service:this.backendService,options:{infiniteScroll:{fetchSize:30},enableCount:!0,version:4},onError:i=>{this.errorStatus.set(i.message),this.errorStatusClass.set(`visible notification is-light is-danger is-small is-narrow`),this.displaySpinner(!1,!0)},preProcess:()=>{this.errorStatus.set(``),this.errorStatusClass.set(`hidden`),this.displaySpinner(!0)},process:i=>this.getCustomerApiCall(i),postProcess:i=>{this.metrics.set(i.metrics),this.displaySpinner(!1),this.getCustomerCallback(i)}}}}displaySpinner(i,a){this.processing.set(i),a?this.status.set({text:`ERROR!!!`,class:`alert alert-danger`}):this.status.set(i?{text:`loading`,class:`alert alert-warning`}:{text:`finished`,class:`alert alert-success`})}getCustomerCallback(i){let a=i[`@odata.count`],l=r({},this.metrics());if(l.totalItemCount=a,this.metrics.set(l),i.infiniteScrollBottomHit)this.angularGrid.dataView?.addItems(i.value);else{this.angularGrid.slickGrid?.scrollTo(0),this.dataset=i.value;let m=r({},this.metrics());m.itemCount=i.value.length,this.metrics.set(m)}this.odataQuery.set(i.query)}getCustomerApiCall(i){return this.getCustomerDataApiMock(i)}getCustomerDataApiMock(i){return this.errorStatusClass.set(`hidden`),new Promise(a=>{let l=i.toLowerCase().split(`&`),m=0,C=0,k=``,N=100,g={};if(this.isPageErrorTest)throw this.isPageErrorTest=!1,/* @__PURE__ */ new Error(`Server timed out trying to retrieve data for the last page`);for(let f of l){if(f.includes(`$top=`)&&(m=+f.substring(5),m===5e4))throw new Error(`Server timed out retrieving 50,000 rows`);if(f.includes(`$skip=`)&&(C=+f.substring(6)),f.includes(`$orderby=`)&&(k=f.substring(9)),f.includes(`$filter=`)){let s=f.substring(8).replace(`%20`,` `);if(s.includes(`matchespattern`)){let r=new RegExp(`matchespattern\\(([a-zA-Z]+),\\s'${ee}(.*?)'\\)`,`i`),d=s.match(r)||[],S=d[1].trim();g[S]={type:`matchespattern`,term:`^`+d[2].trim()}}if(s.includes(`contains`)){let r=s.match(/contains\(([a-zA-Z/]+),\s?'(.*?)'/)||[],d=r[1].trim();g[d]={type:`substring`,term:r[2].trim()}}if(s.includes(`substringof`)){let r=s.match(/substringof\('(.*?)',\s([a-zA-Z/]+)/)||[],d=r[2].trim();g[d]={type:`substring`,term:r[1].trim()}}for(let r of[`eq`,`ne`,`le`,`lt`,`gt`,`ge`])if(s.includes(r)){let S=new RegExp(`([a-zA-Z ]*) ${r} '(.*?)'`).exec(s);if(Array.isArray(S)){let u=S[1].trim();g[u]={type:r,term:S[2].trim()}}}if(s.includes(`startswith`)&&s.includes(`endswith`)){let r=s.match(/startswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],d=s.match(/endswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],S=r[1].trim();g[S]={type:`starts+ends`,term:[r[2].trim(),d[2].trim()]}}else if(s.includes(`startswith`)){let r=s.match(/startswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],d=r[1].trim();g[d]={type:`starts`,term:r[2].trim()}}else if(s.includes(`endswith`)){let r=s.match(/endswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],d=r[1].trim();g[d]={type:`ends`,term:r[2].trim()}}if(s.includes(`company`))throw new Error(`Server could not filter using the field "Company"`)}}if(k.includes(`company`))throw new Error(`Server could not sort using the field "Company"`);this.http.get(`${Y}/customers_100.json`).subscribe(f=>{let s=f;if(k?.length>0){let u=k.split(`,`);for(let G of u){let T=G.split(` `),w=T[0],b=x=>x;for(let x of w.split(`/`)){let o=b;b=M=>o(M)[x]}switch((T[1]??`asc`).toLocaleLowerCase()){case`asc`:s=s.sort((x,o)=>b(x).localeCompare(b(o)));break;case`desc`:s=s.sort((x,o)=>b(o).localeCompare(b(x)))}}}let r=C,d=s;if(g){for(let u in g)u in g&&(d=d.filter(G=>{let T=g[u].type,w=g[u].term,b=u;if(u?.indexOf(` `)!==-1){let o=u.split(` `);b=o[o.length-1]}let c,x=G;for(let o of b.split(`/`))c=x[o],x=c;if(c){let[o,M]=Array.isArray(w)?w:[w];switch(T){case`eq`:return c.toLowerCase()===o;case`ne`:return c.toLowerCase()!==o;case`le`:return c.toLowerCase()<=o;case`lt`:return c.toLowerCase()<o;case`gt`:return c.toLowerCase()>o;case`ge`:return c.toLowerCase()>=o;case`ends`:return c.toLowerCase().endsWith(o);case`starts`:return c.toLowerCase().startsWith(o);case`starts+ends`:return c.toLowerCase().startsWith(o)&&c.toLowerCase().endsWith(M);case`substring`:return c.toLowerCase().includes(o);case`matchespattern`:return new RegExp(o.replaceAll(te,`.*`),`i`).test(c)}}}));N=d.length}r>d.length&&(i=i.replace(`$skip=${r}`,``),r=0);let S=d.slice(r,r+m);setTimeout(()=>{let u={query:i};u.value=S,u[`@odata.count`]=N,a(u)},100)})})}groupByGender(){this.angularGrid?.dataView?.setGrouping({getter:`gender`,formatter:i=>`Gender: ${i.value} <span class="text-green">(${i.count} items)</span>`,comparer:(i,a)=>yM.string(i.value,a.value),aggregators:[new Y0.Sum(`gemder`)],aggregateCollapsed:!1,lazyTotalsCalculation:!0}),this.angularGrid?.slickGrid.setSortColumns([{columnId:`duration`,sortAsc:!0}]),this.angularGrid?.slickGrid.invalidate()}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}setFiltersDynamically(){this.angularGrid?.filterService.updateFilters([{columnId:`gender`,searchTerms:[`female`]}])}refreshMetrics(i){if(i?.current>=0){let a=r({},this.metrics());a.itemCount=this.angularGrid.dataView?.getFilteredItemCount()||0,this.metrics.set(a),this.tagDataClass.set(a.itemCount===a.totalItemCount?`fully-loaded`:`partial-load`)}}setSortingDynamically(){this.angularGrid?.sortService.updateSorting([{columnId:`name`,direction:`DESC`}])}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let i=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[i](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(a){return new(a||h)}}static{this.ɵcmp=QE({type:h,selectors:[[`ng-component`]],decls:106,vars:10,consts:[[1,`demo38`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example38.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`,`is-6`,`italic`,`content`],[1,`row`],[1,`col-sm-3`],[1,`col-sm-2`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[1,`col-sm-10`],[`data-test`,`alert-odata-query`,1,`alert`,`alert-info`],[`data-test`,`odata-query-result`],[1,`col-sm-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-remove-outline`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`group-by-gender`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`gridId`,`grid38`,3,`onAngularGridCreated`,`onRowCountChanged`,`columns`,`options`,`dataset`],[`data-test`,`error-status`,1,`alert`,`alert-danger`],[3,`innerHTML`],[1,`mt-2`,2,`margin`,`10px 0px`],[`data-test`,`itemCount`],[`data-test`,`totalItemCount`],[`data-test`,`data-loaded-tag`,1,`badge`,`rounded-pill`,`text-bg-primary`]],template:function(a,l){a&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 38: OData (v4) Backend Service with Infinite Scroll
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return l.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`h6`,6),sD(19,`
    `),mi(20,`ul`),sD(21,`
      `),mi(22,`li`),sD(23,`
        Infinite scrolling allows the grid to lazy-load rows from the server when reaching the scroll bottom (end) position. In its simplest
        form, the more the user scrolls down, the more rows get loaded. If we reached the end of the dataset and there is no more data to
        load, then we'll assume to have the entire dataset loaded in memory. This contrast with the regular Pagination approach which will
        hold only hold data for 1 page at a time.
      `),Lc(),sD(24,`
      `),mi(25,`li`),sD(26,`NOTES`),Lc(),sD(27,`
      `),mi(28,`ol`),sD(29,`
        `),mi(30,`li`),sD(31,`
          `),mi(32,`code`),sD(33,`presets.pagination`),Lc(),sD(34,` is not supported with Infinite Scroll and will revert to the first page, simply because since we
          keep appending data, we always have to start from index zero (no offset).
        `),Lc(),sD(35,`
        `),mi(36,`li`),sD(37,`
          Pagination is not shown BUT in fact, that is what is being used behind the scene whenever reaching the scroll end (fetching next
          batch).
        `),Lc(),sD(38,`
        `),mi(39,`li`),sD(40,`Also note that whenever the user changes the Sort(s)/Filter(s) it will always reset and go back to zero index (first page).`),Lc(),sD(41,`
      `),Lc(),sD(42,`
    `),Lc(),sD(43,`
  `),Lc(),sD(44,`

  `),mi(45,`div`,7),sD(46,`
    `),mi(47,`div`,8),sD(48,`
      `),vI(49,K,10,1),Lc(),sD(50,`
  `),Lc(),sD(51,`

  `),mi(52,`div`,7),sD(53,`
    `),mi(54,`div`,9),sD(55,`
      `),mi(56,`div`,10),sD(57,`
        `),mi(58,`strong`),sD(59,`Status: `),Lc(),sD(60),mi(61,`span`,11),sD(62,`
          `),Mp(63,`i`,12),sD(64,`
        `),Lc(),sD(65,`
      `),Lc(),sD(66,`
    `),Lc(),sD(67,`
    `),mi(68,`div`,13),sD(69,`
      `),mi(70,`div`,14),sD(71,`
        `),mi(72,`strong`),sD(73,`OData Query:`),Lc(),sD(74,` `),mi(75,`span`,15),sD(76),Lc(),sD(77,`
      `),Lc(),sD(78,`
    `),Lc(),sD(79,`
  `),Lc(),sD(80,`

  `),mi(81,`div`,7),sD(82,`
    `),mi(83,`div`,16),sD(84,`
      `),mi(85,`button`,17),Ap(`click`,function(){return l.clearAllFiltersAndSorts()}),sD(86,`
        `),Mp(87,`i`,18),sD(88,`
        Clear all Filter & Sorts
      `),Lc(),sD(89,`
      `),mi(90,`button`,19),Ap(`click`,function(){return l.setFiltersDynamically()}),sD(91,`
        Set Filters Dynamically
      `),Lc(),sD(92,`
      `),mi(93,`button`,20),Ap(`click`,function(){return l.setSortingDynamically()}),sD(94,`
        Set Sorting Dynamically
      `),Lc(),sD(95,`
      `),mi(96,`button`,21),Ap(`click`,function(){return l.groupByGender()}),sD(97,`
        Group by Gender
      `),Lc(),sD(98,`

      `),vI(99,X,23,8),Lc(),sD(100,`
  `),Lc(),sD(101,`

  `),mi(102,`angular-slickgrid`,22),Ap(`onAngularGridCreated`,function(C){return l.angularGridReady(C.detail)})(`onRowCountChanged`,function(C){return l.refreshMetrics(C.detail.args)}),sD(103,`
  `),Lc(),sD(104,`
`),Lc(),sD(105,`
`)),a&2&&(lv(49),II(l.errorStatus()?49:-1),lv(7),YI(l.status()?.class),lv(4),Hc(` `,l.status()?.text,`
        `),lv(),_p(`hidden`,!l.processing()),lv(15),Qp(l.odataQuery()),lv(23),II(l.metrics()?99:-1),lv(3),_p(`columns`,l.columns)(`options`,l.gridOptions)(`dataset`,l.dataset))},dependencies:[mW,Sm],styles:[`.demo38 .badge{display:none}.demo38 .badge.fully-loaded{display:inline-flex}
`],encapsulation:2})}}return h})();export{ce as Example38Component};