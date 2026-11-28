import{t as A}from"./chunk-Bf2d5Lse.js";import{$t as Jp,An as jo,Bn as xI,Dn as eE,Gt as CD,In as uD,Kt as D,Nn as mi,Pn as sD,Rn as vI,St as pW,Un as r,Ut as Ap,X as Vu,Yt as Hc,Z as Wi,Zt as II,_ as Xt,b as zt,bn as YI,c as Fn,cn as Mp,en as Jv,f as Le,hn as Qp,in as Lc,jn as lv,mn as QE,n as ze,q as Sm,sn as MD,tn as Kp,v as bn,vn as Ty,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";function ce(p,ue){if(p&1&&(sD(0,`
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
      `)),p&2){let t,l=xI();lv(9),Qp(MD(10,5,(t=l.metrics())==null?null:t.endTime,`dd MMM, h:mm:ssa`)),lv(4),Qp(l.metrics()?.itemCount),lv(3),Qp(l.metrics()?.totalItemCount),lv(3),YI(l.tagDataClass())}}var ne=`assets/data`;var y=`users`;var me=250;function G(p){return p.replace(/^"/,``).replace(/"$/,``).toLowerCase()}var ye=(()=>{class p{constructor(){this.http=D(ze),this.translate=D(Wi),this.subscriptions=[],this.dataset=[],this.hideSubTitle=!1,this.metrics=jo(void 0),this.tagDataClass=jo(``),this.graphqlQuery=`...`,this.processing=jo(!1),this.selectedLanguage=jo(``),this.status=jo({text:`processing...`,class:`alert alert-danger`}),this.serverWaitDelay=me,this.backendService=new A;let t=`en`;this.translate.use(t),this.selectedLanguage.set(t)}ngOnDestroy(){pW(this.subscriptions)}ngOnInit(){this.initializeGrid()}angularGridReady(t){this.angularGrid=t}initializeGrid(){this.columns=[{id:`name`,field:`name`,nameKey:`NAME`,width:60,sortable:!0,filterable:!0,filter:{model:Vu.compoundInput}},{id:`gender`,field:`gender`,nameKey:`GENDER`,filterable:!0,sortable:!0,width:60,filter:{model:Vu.singleSelect,collection:[{value:``,label:``},{value:`male`,labelKey:`MALE`},{value:`female`,labelKey:`FEMALE`}]}},{id:`company`,field:`company`,nameKey:`COMPANY`,width:60,sortable:!0,filterable:!0,filter:{model:Vu.multipleSelect,customStructure:{label:`company`,value:`company`},collectionSortBy:{property:`company`,sortDesc:!1},collectionAsync:this.http.get(`${ne}/customers_100.json`),options:{filter:!0}}}],this.gridOptions={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},enableAutoTooltip:!0,autoTooltipOptions:{enableForHeaderCells:!0},enableTranslate:!0,i18n:this.translate,enableFiltering:!0,enableCellNavigation:!0,multiColumnSort:!1,gridMenu:{resizeOnShowHeaderRow:!0},backendServiceApi:{disableInternalPostProcess:!0,service:this.backendService,options:{datasetName:y,addLocaleIntoQuery:!0,extraQueryArguments:[{field:`userId`,value:123}],infiniteScroll:{fetchSize:30}},preProcess:()=>this.displaySpinner(!0),process:t=>this.getCustomerApiCall(t),postProcess:t=>{this.metrics.set({endTime:/* @__PURE__ */ new Date,totalItemCount:t.data[y].totalCount||0}),this.displaySpinner(!1),this.getCustomerCallback(t)}}}}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}displaySpinner(t){this.processing.set(t),this.status.set(t?{text:`processing...`,class:`alert alert-danger`}:{text:`finished`,class:`alert alert-success`})}getCustomerCallback(t){let{nodes:l,totalCount:a}=t.data[y];if(this.angularGrid){let d=r({},this.metrics()??{});d.totalItemCount=a,t.infiniteScrollBottomHit?this.angularGrid.dataView?.addItems(l):(this.angularGrid.slickGrid?.scrollTo(0),this.dataset=l,d.itemCount=l.length,this.metrics.set(d))}}getCustomerApiCall(t){return this.getCustomerDataApiMock(t)}getCustomerDataApiMock(t){return new Promise(l=>{let a=0,d=0,c=``,_=``;this.http.get(`${ne}/customers_100.json`).subscribe(ae=>{let g=ae;if(t.includes(`first:`)&&(a=+(t.match(/first:([0-9]+),/)||[])[1]),t.includes(`offset:`)&&(d=+(t.match(/offset:([0-9]+),/)||[])[1]),t.includes(`orderBy:`)){let[m,u,f]=/orderBy:\[{field:([a-zA-Z/]+),direction:(ASC|DESC)}\]/gi.exec(t)||[];c=u||``,_=f||``}if(t.includes(`orderBy:`)){let[m,u,f]=/orderBy:\[{field:([a-zA-Z/]+),direction:(ASC|DESC)}\]/gi.exec(t)||[];c=u||``,_=f||``}if(t.includes(`filterBy:`)){let m=/{field:(\w+),operator:(\w+),value:([0-9a-z',"\s]*)}/gi,u;for(;(u=m.exec(t))!==null;){let f=u[1]||``,I=u[2]||``,L=u[3]||``,[r,A]=L.split(`,`);f&&I&&L!==``&&(g=g.filter(se=>{let s=se[f];switch(r=G(r),A=G(A||``),I){case`EQ`:return s.toLowerCase()===r;case`NE`:return s.toLowerCase()!==r;case`LE`:return s.toLowerCase()<=r;case`LT`:return s.toLowerCase()<r;case`GT`:return s.toLowerCase()>r;case`GE`:return s.toLowerCase()>=r;case`EndsWith`:return s.toLowerCase().endsWith(r);case`StartsWith`:return s.toLowerCase().startsWith(r);case`Starts+Ends`:return s.toLowerCase().startsWith(r)&&s.toLowerCase().endsWith(A);case`Contains`:return s.toLowerCase().includes(r);case`Not_Contains`:return!s.toLowerCase().includes(r);case`IN`:let oe=L.toLocaleLowerCase().split(`,`);for(let de of oe)if(s.toLocaleLowerCase()===G(de))return!0}}))}}let S=d;S>g.length&&(t=t.replace(`offset:${S}`,``),S=0);let b=m=>c?m[c]:m;switch(_.toUpperCase()){case`ASC`:g=g.sort((m,u)=>b(m).localeCompare(b(u)));break;case`DESC`:g=g.sort((m,u)=>b(u).localeCompare(b(m)))}let le=g.slice(S,S+a),re={data:{[y]:{nodes:le,totalCount:g.length}}};setTimeout(()=>{this.graphqlQuery=this.gridOptions.backendServiceApi.service.buildQuery(),l(re)},this.serverWaitDelay)})})}refreshMetrics(t){if(t?.current>=0){let l=r({},this.metrics()??{});l.itemCount=this.angularGrid.dataView?.getFilteredItemCount()||0,this.metrics.set(l),this.tagDataClass.set(l.itemCount===l.totalItemCount?`fully-loaded`:`partial-load`)}}switchLanguage(){let t=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(t).subscribe(()=>{this.selectedLanguage.set(t)})),this.getCustomerApiCall(this.backendService.buildQuery()||``)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let t=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[t](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||p)}}static{this.ɵcmp=QE({type:p,selectors:[[`ng-component`]],decls:113,vars:11,consts:[[1,`demo39`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example39.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`,`is-6`,`italic`,`content`],[1,`row`],[1,`col-sm-5`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[1,`col-md-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-remove-outline`],[`for`,`serverdelay`,1,`ml-4`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`width`,`55px`,3,`ngModelChange`,`ngModel`],[1,`row`,`mt-1`],[`data-test`,`language-button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[1,`col-sm-7`],[`data-test`,`alert-graphql-query`,1,`alert`,`alert-info`],[`data-test`,`graphql-query-result`,3,`innerHTML`],[`gridId`,`grid39`,3,`onAngularGridCreated`,`onRowCountChanged`,`columns`,`options`,`dataset`],[2,`margin`,`10px 0px`],[`data-test`,`itemCount`],[`data-test`,`totalItemCount`],[`data-test`,`data-loaded-tag`,1,`badge`,`rounded-pill`,`text-bg-primary`]],template:function(l,a){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 39: GraphQL Backend Service with Infinite Scroll
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return a.toggleSubTitle()}),sD(13,`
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
      `),mi(49,`div`,9),sD(50,`
        `),mi(51,`strong`),sD(52,`Status: `),Lc(),sD(53),mi(54,`span`,10),sD(55,`
          `),Mp(56,`i`,11),sD(57,`
        `),Lc(),sD(58,`
      `),Lc(),sD(59,`

      `),mi(60,`div`,7),sD(61,`
        `),mi(62,`div`,12),sD(63,`
          `),mi(64,`button`,13),Ap(`click`,function(){return a.clearAllFiltersAndSorts()}),sD(65,`
            `),Mp(66,`i`,14),sD(67,`
            Clear all Filter & Sorts
          `),Lc(),sD(68,`
          `),mi(69,`label`,15),sD(70,`Server Delay: `),Lc(),sD(71,`
          `),mi(72,`input`,16),Jv(),Jp(`ngModelChange`,function(c){return uD(a.serverWaitDelay,c)||(a.serverWaitDelay=c),c}),Lc(),sD(73,`
        `),Lc(),sD(74,`
      `),Lc(),sD(75,`
      `),mi(76,`div`,17),sD(77,`
        `),mi(78,`div`,12),sD(79,`
          `),mi(80,`button`,18),Ap(`click`,function(){return a.switchLanguage()}),sD(81,`
            `),Mp(82,`i`,19),sD(83,`
            Switch Language
          `),Lc(),sD(84,`
          `),mi(85,`strong`),sD(86,`Locale:`),Lc(),sD(87,`
          `),mi(88,`span`,20),sD(89),Lc(),sD(90,`
        `),Lc(),sD(91,`
      `),Lc(),sD(92,`
      `),Mp(93,`br`),sD(94,`
      `),vI(95,ce,23,8),Lc(),sD(96,`

    `),mi(97,`div`,21),sD(98,`
      `),mi(99,`div`,22),sD(100,`
        `),mi(101,`strong`),sD(102,`GraphQL Query:`),Lc(),sD(103,`
        `),Mp(104,`div`,23),sD(105,`
      `),Lc(),sD(106,`
    `),Lc(),sD(107,`
  `),Lc(),sD(108,`

  `),mi(109,`angular-slickgrid`,24),Ap(`onAngularGridCreated`,function(c){return a.angularGridReady(c.detail)})(`onRowCountChanged`,function(c){return a.refreshMetrics(c.detail.args)}),sD(110,`
  `),Lc(),sD(111,`
`),Lc(),sD(112,`
`)),l&2&&(lv(49),YI(a.status()?.class),lv(4),Hc(` `,a.status()?.text,`
        `),lv(),_p(`hidden`,!a.processing()),lv(18),Kp(`ngModel`,a.serverWaitDelay),eE(),lv(17),Hc(`
            `,a.selectedLanguage()+`.json`,`
          `),lv(6),II(a.metrics()?95:-1),lv(9),_p(`innerHTML`,a.graphqlQuery,Ty),lv(5),_p(`columns`,a.columns)(`options`,a.gridOptions)(`dataset`,a.dataset))},dependencies:[mW,Fn,Le,Xt,bn,zt,Sm],styles:[`.demo39 .badge{display:none}.demo39 .badge.fully-loaded{display:inline-flex}
`],encapsulation:2})}}return p})();export{ye as Example39Component};