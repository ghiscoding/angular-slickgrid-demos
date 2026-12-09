import{t as C}from"./chunk-C4tbFfLb.js";import{Dn as bI,Fn as kI,Gn as r,Hn as uD,In as kp,Jt as Bc,Kt as AD,Mt as uM,R as Qu,Rn as mi,Sn as XI,Wn as xp,Xt as D,_n as Sy,an as JE,dn as Np,en as Fo,gn as SD,jn as gv,k as Fm,n as ze,pn as Pc,rt as dW,sn as Kp,yn as TI,yt as mk}from"./main-FY5BBAWE.js";function K(h,J){if(h&1&&(uD(0,`
        `),mi(1,`div`,23),uD(2,`
          `),mi(3,`em`)(4,`strong`),uD(5,`Backend Error:`),Pc(),uD(6,` `),xp(7,`span`,24),Pc(),uD(8,`
        `),Pc(),uD(9,`
      `)),h&2){let i=kI();gv(7),Np(`innerHTML`,i.errorStatus(),Sy)}}function X(h,J){if(h&1&&(uD(0,`
        `),mi(1,`div`,25),uD(2,`
          `),mi(3,`b`),uD(4,`Metrics:`),Pc(),uD(5,`
          `),mi(6,`span`),uD(7,`
            `),mi(8,`span`),uD(9),SD(10,`date`),Pc(),uD(11,` \u2014
            `),mi(12,`span`,26),uD(13),Pc(),uD(14,`
            of
            `),mi(15,`span`,27),uD(16),Pc(),uD(17,`
            items
          `),Pc(),uD(18,`
          `),mi(19,`span`,28),uD(20,`All Data Loaded!!!`),Pc(),uD(21,`
        `),Pc(),uD(22,`
      `)),h&2){let i,a=kI();gv(9),Kp(AD(10,5,(i=a.metrics())==null?null:i.endTime,`dd MMM, h:mm:ssa`)),gv(4),Kp(a.metrics()?.itemCount),gv(3),Kp(a.metrics()?.totalItemCount),gv(3),XI(a.tagDataClass())}}var Y=`assets/data`;var ee=`%5E`;var te=`%25`;var ce=(()=>{class h{constructor(){this.http=D(ze),this.dataset=[],this.hideSubTitle=!1,this.isPageErrorTest=!1,this.metrics=Fo(void 0),this.tagDataClass=Fo(``),this.odataQuery=Fo(``),this.processing=Fo(!1),this.errorStatus=Fo(``),this.errorStatusClass=Fo(`hidden`),this.status=Fo({text:`processing...`,class:`alert alert-danger`}),this.backendService=new C}ngOnInit(){this.initializeGrid()}angularGridReady(i){this.angularGrid=i}initializeGrid(){this.columns=[{id:`name`,name:`Name`,field:`name`,sortable:!0,filterable:!0,filter:{model:Qu.compoundInput}},{id:`gender`,name:`Gender`,field:`gender`,filterable:!0,sortable:!0,filter:{model:Qu.singleSelect,collection:[{value:``,label:``},{value:`male`,label:`male`},{value:`female`,label:`female`}]}},{id:`company`,name:`Company`,field:`company`,filterable:!0,sortable:!0},{id:`category_name`,name:`Category`,field:`category/name`,filterable:!0,sortable:!0,formatter:(i,a,l,m,C)=>C.category?.name||``}],this.gridOptions={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},checkboxSelector:{hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0},enableCellNavigation:!0,enableFiltering:!0,enableCheckboxSelector:!0,enableSelection:!0,enableGrouping:!0,presets:{},backendServiceApi:{service:this.backendService,options:{infiniteScroll:{fetchSize:30},enableCount:!0,version:4},onError:i=>{this.errorStatus.set(i.message),this.errorStatusClass.set(`visible notification is-light is-danger is-small is-narrow`),this.displaySpinner(!1,!0)},preProcess:()=>{this.errorStatus.set(``),this.errorStatusClass.set(`hidden`),this.displaySpinner(!0)},process:i=>this.getCustomerApiCall(i),postProcess:i=>{this.metrics.set(i.metrics),this.displaySpinner(!1),this.getCustomerCallback(i)}}}}displaySpinner(i,a){this.processing.set(i),a?this.status.set({text:`ERROR!!!`,class:`alert alert-danger`}):this.status.set(i?{text:`loading`,class:`alert alert-warning`}:{text:`finished`,class:`alert alert-success`})}getCustomerCallback(i){let a=i[`@odata.count`],l=r({},this.metrics());if(l.totalItemCount=a,this.metrics.set(l),i.infiniteScrollBottomHit)this.angularGrid.dataView?.addItems(i.value);else{this.angularGrid.slickGrid?.scrollTo(0),this.dataset=i.value;let m=r({},this.metrics());m.itemCount=i.value.length,this.metrics.set(m)}this.odataQuery.set(i.query)}getCustomerApiCall(i){return this.getCustomerDataApiMock(i)}getCustomerDataApiMock(i){return this.errorStatusClass.set(`hidden`),new Promise(a=>{let l=i.toLowerCase().split(`&`),m=0,C=0,k=``,N=100,g={};if(this.isPageErrorTest)throw this.isPageErrorTest=!1,/* @__PURE__ */ new Error(`Server timed out trying to retrieve data for the last page`);for(let f of l){if(f.includes(`$top=`)&&(m=+f.substring(5),m===5e4))throw new Error(`Server timed out retrieving 50,000 rows`);if(f.includes(`$skip=`)&&(C=+f.substring(6)),f.includes(`$orderby=`)&&(k=f.substring(9)),f.includes(`$filter=`)){let s=f.substring(8).replace(`%20`,` `);if(s.includes(`matchespattern`)){let r=new RegExp(`matchespattern\\(([a-zA-Z]+),\\s'${ee}(.*?)'\\)`,`i`),d=s.match(r)||[],S=d[1].trim();g[S]={type:`matchespattern`,term:`^`+d[2].trim()}}if(s.includes(`contains`)){let r=s.match(/contains\(([a-zA-Z/]+),\s?'(.*?)'/)||[],d=r[1].trim();g[d]={type:`substring`,term:r[2].trim()}}if(s.includes(`substringof`)){let r=s.match(/substringof\('(.*?)',\s([a-zA-Z/]+)/)||[],d=r[2].trim();g[d]={type:`substring`,term:r[1].trim()}}for(let r of[`eq`,`ne`,`le`,`lt`,`gt`,`ge`])if(s.includes(r)){let S=new RegExp(`([a-zA-Z ]*) ${r} '(.*?)'`).exec(s);if(Array.isArray(S)){let u=S[1].trim();g[u]={type:r,term:S[2].trim()}}}if(s.includes(`startswith`)&&s.includes(`endswith`)){let r=s.match(/startswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],d=s.match(/endswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],S=r[1].trim();g[S]={type:`starts+ends`,term:[r[2].trim(),d[2].trim()]}}else if(s.includes(`startswith`)){let r=s.match(/startswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],d=r[1].trim();g[d]={type:`starts`,term:r[2].trim()}}else if(s.includes(`endswith`)){let r=s.match(/endswith\(([a-zA-Z ]*),\s?'(.*?)'/)||[],d=r[1].trim();g[d]={type:`ends`,term:r[2].trim()}}if(s.includes(`company`))throw new Error(`Server could not filter using the field "Company"`)}}if(k.includes(`company`))throw new Error(`Server could not sort using the field "Company"`);this.http.get(`${Y}/customers_100.json`).subscribe(f=>{let s=f;if(k?.length>0){let u=k.split(`,`);for(let G of u){let T=G.split(` `),w=T[0],b=x=>x;for(let x of w.split(`/`)){let o=b;b=M=>o(M)[x]}switch((T[1]??`asc`).toLocaleLowerCase()){case`asc`:s=s.sort((x,o)=>b(x).localeCompare(b(o)));break;case`desc`:s=s.sort((x,o)=>b(o).localeCompare(b(x)))}}}let r=C,d=s;if(g){for(let u in g)u in g&&(d=d.filter(G=>{let T=g[u].type,w=g[u].term,b=u;if(u?.indexOf(` `)!==-1){let o=u.split(` `);b=o[o.length-1]}let c,x=G;for(let o of b.split(`/`))c=x[o],x=c;if(c){let[o,M]=Array.isArray(w)?w:[w];switch(T){case`eq`:return c.toLowerCase()===o;case`ne`:return c.toLowerCase()!==o;case`le`:return c.toLowerCase()<=o;case`lt`:return c.toLowerCase()<o;case`gt`:return c.toLowerCase()>o;case`ge`:return c.toLowerCase()>=o;case`ends`:return c.toLowerCase().endsWith(o);case`starts`:return c.toLowerCase().startsWith(o);case`starts+ends`:return c.toLowerCase().startsWith(o)&&c.toLowerCase().endsWith(M);case`substring`:return c.toLowerCase().includes(o);case`matchespattern`:return new RegExp(o.replaceAll(te,`.*`),`i`).test(c)}}}));N=d.length}r>d.length&&(i=i.replace(`$skip=${r}`,``),r=0);let S=d.slice(r,r+m);setTimeout(()=>{let u={query:i};u.value=S,u[`@odata.count`]=N,a(u)},100)})})}groupByGender(){this.angularGrid?.dataView?.setGrouping({getter:`gender`,formatter:i=>`Gender: ${i.value} <span class="text-green">(${i.count} items)</span>`,comparer:(i,a)=>uM.string(i.value,a.value),aggregators:[new mk.Sum(`gemder`)],aggregateCollapsed:!1,lazyTotalsCalculation:!0}),this.angularGrid?.slickGrid.setSortColumns([{columnId:`duration`,sortAsc:!0}]),this.angularGrid?.slickGrid.invalidate()}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}setFiltersDynamically(){this.angularGrid?.filterService.updateFilters([{columnId:`gender`,searchTerms:[`female`]}])}refreshMetrics(i){if(i?.current>=0){let a=r({},this.metrics());a.itemCount=this.angularGrid.dataView?.getFilteredItemCount()||0,this.metrics.set(a),this.tagDataClass.set(a.itemCount===a.totalItemCount?`fully-loaded`:`partial-load`)}}setSortingDynamically(){this.angularGrid?.sortService.updateSorting([{columnId:`name`,direction:`DESC`}])}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let i=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[i](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(a){return new(a||h)}}static{this.ɵcmp=JE({type:h,selectors:[[`ng-component`]],decls:106,vars:10,consts:[[1,`demo38`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example38.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`,`is-6`,`italic`,`content`],[1,`row`],[1,`col-sm-3`],[1,`col-sm-2`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[1,`col-sm-10`],[`data-test`,`alert-odata-query`,1,`alert`,`alert-info`],[`data-test`,`odata-query-result`],[1,`col-sm-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-remove-outline`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`group-by-gender`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`gridId`,`grid38`,3,`onAngularGridCreated`,`onRowCountChanged`,`columns`,`options`,`dataset`],[`data-test`,`error-status`,1,`alert`,`alert-danger`],[3,`innerHTML`],[1,`mt-2`,2,`margin`,`10px 0px`],[`data-test`,`itemCount`],[`data-test`,`totalItemCount`],[`data-test`,`data-loaded-tag`,1,`badge`,`rounded-pill`,`text-bg-primary`]],template:function(a,l){a&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 38: OData (v4) Backend Service with Infinite Scroll
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return l.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`

  `),mi(18,`h6`,6),uD(19,`
    `),mi(20,`ul`),uD(21,`
      `),mi(22,`li`),uD(23,`
        Infinite scrolling allows the grid to lazy-load rows from the server when reaching the scroll bottom (end) position. In its simplest
        form, the more the user scrolls down, the more rows get loaded. If we reached the end of the dataset and there is no more data to
        load, then we'll assume to have the entire dataset loaded in memory. This contrast with the regular Pagination approach which will
        hold only hold data for 1 page at a time.
      `),Pc(),uD(24,`
      `),mi(25,`li`),uD(26,`NOTES`),Pc(),uD(27,`
      `),mi(28,`ol`),uD(29,`
        `),mi(30,`li`),uD(31,`
          `),mi(32,`code`),uD(33,`presets.pagination`),Pc(),uD(34,` is not supported with Infinite Scroll and will revert to the first page, simply because since we
          keep appending data, we always have to start from index zero (no offset).
        `),Pc(),uD(35,`
        `),mi(36,`li`),uD(37,`
          Pagination is not shown BUT in fact, that is what is being used behind the scene whenever reaching the scroll end (fetching next
          batch).
        `),Pc(),uD(38,`
        `),mi(39,`li`),uD(40,`Also note that whenever the user changes the Sort(s)/Filter(s) it will always reset and go back to zero index (first page).`),Pc(),uD(41,`
      `),Pc(),uD(42,`
    `),Pc(),uD(43,`
  `),Pc(),uD(44,`

  `),mi(45,`div`,7),uD(46,`
    `),mi(47,`div`,8),uD(48,`
      `),TI(49,K,10,1),Pc(),uD(50,`
  `),Pc(),uD(51,`

  `),mi(52,`div`,7),uD(53,`
    `),mi(54,`div`,9),uD(55,`
      `),mi(56,`div`,10),uD(57,`
        `),mi(58,`strong`),uD(59,`Status: `),Pc(),uD(60),mi(61,`span`,11),uD(62,`
          `),xp(63,`i`,12),uD(64,`
        `),Pc(),uD(65,`
      `),Pc(),uD(66,`
    `),Pc(),uD(67,`
    `),mi(68,`div`,13),uD(69,`
      `),mi(70,`div`,14),uD(71,`
        `),mi(72,`strong`),uD(73,`OData Query:`),Pc(),uD(74,` `),mi(75,`span`,15),uD(76),Pc(),uD(77,`
      `),Pc(),uD(78,`
    `),Pc(),uD(79,`
  `),Pc(),uD(80,`

  `),mi(81,`div`,7),uD(82,`
    `),mi(83,`div`,16),uD(84,`
      `),mi(85,`button`,17),kp(`click`,function(){return l.clearAllFiltersAndSorts()}),uD(86,`
        `),xp(87,`i`,18),uD(88,`
        Clear all Filter & Sorts
      `),Pc(),uD(89,`
      `),mi(90,`button`,19),kp(`click`,function(){return l.setFiltersDynamically()}),uD(91,`
        Set Filters Dynamically
      `),Pc(),uD(92,`
      `),mi(93,`button`,20),kp(`click`,function(){return l.setSortingDynamically()}),uD(94,`
        Set Sorting Dynamically
      `),Pc(),uD(95,`
      `),mi(96,`button`,21),kp(`click`,function(){return l.groupByGender()}),uD(97,`
        Group by Gender
      `),Pc(),uD(98,`

      `),TI(99,X,23,8),Pc(),uD(100,`
  `),Pc(),uD(101,`

  `),mi(102,`angular-slickgrid`,22),kp(`onAngularGridCreated`,function(C){return l.angularGridReady(C.detail)})(`onRowCountChanged`,function(C){return l.refreshMetrics(C.detail.args)}),uD(103,`
  `),Pc(),uD(104,`
`),Pc(),uD(105,`
`)),a&2&&(gv(49),bI(l.errorStatus()?49:-1),gv(7),XI(l.status()?.class),gv(4),Bc(` `,l.status()?.text,`
        `),gv(),Np(`hidden`,!l.processing()),gv(15),Kp(l.odataQuery()),gv(23),bI(l.metrics()?99:-1),gv(3),Np(`columns`,l.columns)(`options`,l.gridOptions)(`dataset`,l.dataset))},dependencies:[dW,Fm],styles:[`.demo38 .badge{display:none}.demo38 .badge.fully-loaded{display:inline-flex}
`],encapsulation:2})}}return h})();export{ce as Example38Component};