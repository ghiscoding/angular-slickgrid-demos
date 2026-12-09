import{t as A}from"./chunk-CdY2ibFV.js";import{$ as cW,An as eh,Bn as oE,Dn as bI,Fn as kI,Gn as r,H as Wi,Hn as uD,In as kp,Jt as Bc,Kt as AD,Mn as hD,R as Qu,Rn as mi,Sn as XI,Vn as th,Wn as xp,Xt as D,_ as Xt,_n as Sy,an as JE,b as zt,c as Fn,dn as Np,en as Fo,f as Le,gn as SD,jn as gv,k as Fm,n as ze,pn as Pc,rt as dW,sn as Kp,v as bn,yn as TI,zn as nE}from"./main-FY5BBAWE.js";function ce(p,ue){if(p&1&&(uD(0,`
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
      `)),p&2){let t,l=kI();gv(9),Kp(AD(10,5,(t=l.metrics())==null?null:t.endTime,`dd MMM, h:mm:ssa`)),gv(4),Kp(l.metrics()?.itemCount),gv(3),Kp(l.metrics()?.totalItemCount),gv(3),XI(l.tagDataClass())}}var ne=`assets/data`;var y=`users`;var me=250;function G(p){return p.replace(/^"/,``).replace(/"$/,``).toLowerCase()}var ye=(()=>{class p{constructor(){this.http=D(ze),this.translate=D(Wi),this.subscriptions=[],this.dataset=[],this.hideSubTitle=!1,this.metrics=Fo(void 0),this.tagDataClass=Fo(``),this.graphqlQuery=`...`,this.processing=Fo(!1),this.selectedLanguage=Fo(``),this.status=Fo({text:`processing...`,class:`alert alert-danger`}),this.serverWaitDelay=me,this.backendService=new A;let t=`en`;this.translate.use(t),this.selectedLanguage.set(t)}ngOnDestroy(){cW(this.subscriptions)}ngOnInit(){this.initializeGrid()}angularGridReady(t){this.angularGrid=t}initializeGrid(){this.columns=[{id:`name`,field:`name`,nameKey:`NAME`,width:60,sortable:!0,filterable:!0,filter:{model:Qu.compoundInput}},{id:`gender`,field:`gender`,nameKey:`GENDER`,filterable:!0,sortable:!0,width:60,filter:{model:Qu.singleSelect,collection:[{value:``,label:``},{value:`male`,labelKey:`MALE`},{value:`female`,labelKey:`FEMALE`}]}},{id:`company`,field:`company`,nameKey:`COMPANY`,width:60,sortable:!0,filterable:!0,filter:{model:Qu.multipleSelect,customStructure:{label:`company`,value:`company`},collectionSortBy:{property:`company`,sortDesc:!1},collectionAsync:this.http.get(`${ne}/customers_100.json`),options:{filter:!0}}}],this.gridOptions={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},enableAutoTooltip:!0,autoTooltipOptions:{enableForHeaderCells:!0},enableTranslate:!0,i18n:this.translate,enableFiltering:!0,enableCellNavigation:!0,multiColumnSort:!1,gridMenu:{resizeOnShowHeaderRow:!0},backendServiceApi:{disableInternalPostProcess:!0,service:this.backendService,options:{datasetName:y,addLocaleIntoQuery:!0,extraQueryArguments:[{field:`userId`,value:123}],infiniteScroll:{fetchSize:30}},preProcess:()=>this.displaySpinner(!0),process:t=>this.getCustomerApiCall(t),postProcess:t=>{this.metrics.set({endTime:/* @__PURE__ */ new Date,totalItemCount:t.data[y].totalCount||0}),this.displaySpinner(!1),this.getCustomerCallback(t)}}}}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}displaySpinner(t){this.processing.set(t),this.status.set(t?{text:`processing...`,class:`alert alert-danger`}:{text:`finished`,class:`alert alert-success`})}getCustomerCallback(t){let{nodes:l,totalCount:a}=t.data[y];if(this.angularGrid){let d=r({},this.metrics()??{});d.totalItemCount=a,t.infiniteScrollBottomHit?this.angularGrid.dataView?.addItems(l):(this.angularGrid.slickGrid?.scrollTo(0),this.dataset=l,d.itemCount=l.length,this.metrics.set(d))}}getCustomerApiCall(t){return this.getCustomerDataApiMock(t)}getCustomerDataApiMock(t){return new Promise(l=>{let a=0,d=0,c=``,_=``;this.http.get(`${ne}/customers_100.json`).subscribe(ae=>{let g=ae;if(t.includes(`first:`)&&(a=+(t.match(/first:([0-9]+),/)||[])[1]),t.includes(`offset:`)&&(d=+(t.match(/offset:([0-9]+),/)||[])[1]),t.includes(`orderBy:`)){let[m,u,f]=/orderBy:\[{field:([a-zA-Z/]+),direction:(ASC|DESC)}\]/gi.exec(t)||[];c=u||``,_=f||``}if(t.includes(`orderBy:`)){let[m,u,f]=/orderBy:\[{field:([a-zA-Z/]+),direction:(ASC|DESC)}\]/gi.exec(t)||[];c=u||``,_=f||``}if(t.includes(`filterBy:`)){let m=/{field:(\w+),operator:(\w+),value:([0-9a-z',"\s]*)}/gi,u;for(;(u=m.exec(t))!==null;){let f=u[1]||``,I=u[2]||``,L=u[3]||``,[r,A]=L.split(`,`);f&&I&&L!==``&&(g=g.filter(se=>{let s=se[f];switch(r=G(r),A=G(A||``),I){case`EQ`:return s.toLowerCase()===r;case`NE`:return s.toLowerCase()!==r;case`LE`:return s.toLowerCase()<=r;case`LT`:return s.toLowerCase()<r;case`GT`:return s.toLowerCase()>r;case`GE`:return s.toLowerCase()>=r;case`EndsWith`:return s.toLowerCase().endsWith(r);case`StartsWith`:return s.toLowerCase().startsWith(r);case`Starts+Ends`:return s.toLowerCase().startsWith(r)&&s.toLowerCase().endsWith(A);case`Contains`:return s.toLowerCase().includes(r);case`Not_Contains`:return!s.toLowerCase().includes(r);case`IN`:let oe=L.toLocaleLowerCase().split(`,`);for(let de of oe)if(s.toLocaleLowerCase()===G(de))return!0}}))}}let S=d;S>g.length&&(t=t.replace(`offset:${S}`,``),S=0);let b=m=>c?m[c]:m;switch(_.toUpperCase()){case`ASC`:g=g.sort((m,u)=>b(m).localeCompare(b(u)));break;case`DESC`:g=g.sort((m,u)=>b(u).localeCompare(b(m)))}let le=g.slice(S,S+a),re={data:{[y]:{nodes:le,totalCount:g.length}}};setTimeout(()=>{this.graphqlQuery=this.gridOptions.backendServiceApi.service.buildQuery(),l(re)},this.serverWaitDelay)})})}refreshMetrics(t){if(t?.current>=0){let l=r({},this.metrics()??{});l.itemCount=this.angularGrid.dataView?.getFilteredItemCount()||0,this.metrics.set(l),this.tagDataClass.set(l.itemCount===l.totalItemCount?`fully-loaded`:`partial-load`)}}switchLanguage(){let t=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(t).subscribe(()=>{this.selectedLanguage.set(t)})),this.getCustomerApiCall(this.backendService.buildQuery()||``)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let t=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[t](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||p)}}static{this.ɵcmp=JE({type:p,selectors:[[`ng-component`]],decls:113,vars:11,consts:[[1,`demo39`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example39.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`,`is-6`,`italic`,`content`],[1,`row`],[1,`col-sm-5`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[1,`col-md-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-filter-remove-outline`],[`for`,`serverdelay`,1,`ml-4`],[`id`,`serverdelay`,`type`,`number`,`data-test`,`server-delay`,`title`,`input a fake timer delay to simulate slow server response`,2,`width`,`55px`,3,`ngModelChange`,`ngModel`],[1,`row`,`mt-1`],[`data-test`,`language-button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[1,`col-sm-7`],[`data-test`,`alert-graphql-query`,1,`alert`,`alert-info`],[`data-test`,`graphql-query-result`,3,`innerHTML`],[`gridId`,`grid39`,3,`onAngularGridCreated`,`onRowCountChanged`,`columns`,`options`,`dataset`],[2,`margin`,`10px 0px`],[`data-test`,`itemCount`],[`data-test`,`totalItemCount`],[`data-test`,`data-loaded-tag`,1,`badge`,`rounded-pill`,`text-bg-primary`]],template:function(l,a){l&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 39: GraphQL Backend Service with Infinite Scroll
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return a.toggleSubTitle()}),uD(13,`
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
      `),mi(49,`div`,9),uD(50,`
        `),mi(51,`strong`),uD(52,`Status: `),Pc(),uD(53),mi(54,`span`,10),uD(55,`
          `),xp(56,`i`,11),uD(57,`
        `),Pc(),uD(58,`
      `),Pc(),uD(59,`

      `),mi(60,`div`,7),uD(61,`
        `),mi(62,`div`,12),uD(63,`
          `),mi(64,`button`,13),kp(`click`,function(){return a.clearAllFiltersAndSorts()}),uD(65,`
            `),xp(66,`i`,14),uD(67,`
            Clear all Filter & Sorts
          `),Pc(),uD(68,`
          `),mi(69,`label`,15),uD(70,`Server Delay: `),Pc(),uD(71,`
          `),mi(72,`input`,16),nE(),th(`ngModelChange`,function(c){return hD(a.serverWaitDelay,c)||(a.serverWaitDelay=c),c}),Pc(),uD(73,`
        `),Pc(),uD(74,`
      `),Pc(),uD(75,`
      `),mi(76,`div`,17),uD(77,`
        `),mi(78,`div`,12),uD(79,`
          `),mi(80,`button`,18),kp(`click`,function(){return a.switchLanguage()}),uD(81,`
            `),xp(82,`i`,19),uD(83,`
            Switch Language
          `),Pc(),uD(84,`
          `),mi(85,`strong`),uD(86,`Locale:`),Pc(),uD(87,`
          `),mi(88,`span`,20),uD(89),Pc(),uD(90,`
        `),Pc(),uD(91,`
      `),Pc(),uD(92,`
      `),xp(93,`br`),uD(94,`
      `),TI(95,ce,23,8),Pc(),uD(96,`

    `),mi(97,`div`,21),uD(98,`
      `),mi(99,`div`,22),uD(100,`
        `),mi(101,`strong`),uD(102,`GraphQL Query:`),Pc(),uD(103,`
        `),xp(104,`div`,23),uD(105,`
      `),Pc(),uD(106,`
    `),Pc(),uD(107,`
  `),Pc(),uD(108,`

  `),mi(109,`angular-slickgrid`,24),kp(`onAngularGridCreated`,function(c){return a.angularGridReady(c.detail)})(`onRowCountChanged`,function(c){return a.refreshMetrics(c.detail.args)}),uD(110,`
  `),Pc(),uD(111,`
`),Pc(),uD(112,`
`)),l&2&&(gv(49),XI(a.status()?.class),gv(4),Bc(` `,a.status()?.text,`
        `),gv(),Np(`hidden`,!a.processing()),gv(18),eh(`ngModel`,a.serverWaitDelay),oE(),gv(17),Bc(`
            `,a.selectedLanguage()+`.json`,`
          `),gv(6),bI(a.metrics()?95:-1),gv(9),Np(`innerHTML`,a.graphqlQuery,Sy),gv(5),Np(`columns`,a.columns)(`options`,a.gridOptions)(`dataset`,a.dataset))},dependencies:[dW,Fn,Le,Xt,bn,zt,Fm],styles:[`.demo39 .badge{display:none}.demo39 .badge.fully-loaded{display:inline-flex}
`],encapsulation:2})}}return p})();export{ye as Example39Component};