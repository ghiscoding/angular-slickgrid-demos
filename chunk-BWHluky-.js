import{i as w}from"./chunk-Cf4DhzGY.js";import{n as et}from"./chunk-r-8UHZgP.js";import{Dn as bI,E as Ce,Fn as kI,Hn as uD,In as kp,Kt as AD,Mt as uM,R as Qu,Rn as mi,Wn as xp,an as JE,at as eP,dn as Np,gn as SD,jn as gv,k as Fm,pn as Pc,rt as dW,sn as Kp,yn as TI,yt as mk}from"./main-FY5BBAWE.js";function I(s,F){if(s&1&&(uD(0,`
    `),mi(1,`div`,18),uD(2,`
      `),mi(3,`b`),uD(4,`Metrics:`),Pc(),uD(5,`
      `),mi(6,`span`),uD(7,`
        `),mi(8,`span`),uD(9),SD(10,`date`),Pc(),uD(11,` \u2014
        `),mi(12,`span`,19),uD(13),Pc(),uD(14,`
        items
      `),Pc(),uD(15,`
    `),Pc(),uD(16,`
  `)),s&2){let e=kI();gv(9),Kp(AD(10,2,e.metrics.endTime,`dd MMM, h:mm:ssa`)),gv(4),Kp(e.metrics.totalItemCount)}}var u=50;var V=(()=>{class s{constructor(){this.dataset=[],this.hideSubTitle=!1,this.scrollEndCalled=!1,this.shouldResetOnSort=!1}ngOnInit(){this.defineGrid(),this.dataset=this.loadData(0,u),this.metrics={itemCount:u,totalItemCount:u}}angularGridReady(e){this.angularGrid=e}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,minWidth:100,filterable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,minWidth:100,filterable:!0,type:`number`},{id:`percentComplete`,name:`% Complete`,field:`percentComplete`,sortable:!0,minWidth:100,filterable:!0,type:`number`},{id:`start`,name:`Start`,field:`start`,type:`date`,outputType:`dateIso`,formatter:eP.date,exportWithFormatter:!0,params:{dateFormat:`MMM DD, YYYY`},sortable:!0,filterable:!0,filter:{model:Qu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,type:`date`,outputType:`dateIso`,formatter:eP.date,exportWithFormatter:!0,params:{dateFormat:`MMM DD, YYYY`},sortable:!0,filterable:!0,filter:{model:Qu.compoundDate}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0,minWidth:100,filterable:!0,formatter:eP.checkmarkMaterial}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableAutoResize:!0,enableFiltering:!0,enableGrouping:!0,editable:!1,rowHeight:33,enableExcelExport:!0,externalResources:[new et]}}handleOnScroll(e){let a=e.grid.getViewportNode();if([`mousewheel`,`scroll`].includes(e.triggeredBy||``)&&!this.scrollEndCalled&&a.scrollTop>0&&Math.ceil(a.offsetHeight+e.scrollTop)>=e.scrollHeight){console.log(`onScroll end reached, add more items`);let r=this.angularGrid.dataView?.getItemCount()||0,l=this.loadData(r,u);this.angularGrid.dataView?.addItems(l),this.scrollEndCalled=!1}}handleOnSort(){if(this.shouldResetOnSort){let e=this.loadData(0,u);this.angularGrid.slickGrid?.scrollTo(0),this.angularGrid.dataView?.setItems(e),this.angularGrid.dataView?.reSort()}}groupByDuration(){this.angularGrid?.dataView?.setGrouping({getter:`duration`,formatter:e=>`Duration: ${e.value} <span class="text-green">(${e.count} items)</span>`,comparer:(e,a)=>uM.numeric(e.value,a.value,Ce.asc),aggregators:[new mk.Avg(`percentComplete`),new mk.Sum(`cost`)],aggregateCollapsed:!1,lazyTotalsCalculation:!0}),this.angularGrid?.slickGrid?.setSortColumns([{columnId:`duration`,sortAsc:!0}]),this.angularGrid?.slickGrid?.invalidate()}loadData(e,a){let r=[];for(let l=e;l<e+a;l++)r.push(this.newItem(l));return r}newItem(e){return{id:e,title:`Task `+e,duration:Math.round(Math.random()*100)+``,percentComplete:w(1,12),start:new Date(2020,w(1,11),w(1,28)),finish:new Date(2022,w(1,11),w(1,28)),effortDriven:e%5===0}}onSortReset(e){this.shouldResetOnSort=e}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}setFiltersDynamically(){this.angularGrid?.filterService.updateFilters([{columnId:`start`,searchTerms:[`2020-08-25`],operator:`<=`}])}handleOnRowCountChanged(e){this.angularGrid&&e?.current>=0&&(this.angularGrid.dataView?.reSort(),this.metrics.itemCount=this.angularGrid.dataView?.getFilteredItemCount()||0,this.metrics.totalItemCount=e.itemCount||0)}setSortingDynamically(){this.angularGrid?.sortService.updateSorting([{columnId:`title`,direction:`DESC`}])}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let e=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[e](`hidden`),this.angularGrid.resizerService.resizeGrid(2)}static{this.ɵfac=function(a){return new(a||s)}}static{this.ɵcmp=JE({type:s,selectors:[[`ng-component`]],decls:73,vars:4,consts:[[1,`demo40`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example40.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`row`],[1,`col-sm-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`group-by-duration`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`ml-4`],[`data-test`,`onsort-on`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`onsort-off`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`gridId`,`grid40`,3,`onAngularGridCreated`,`onSort`,`onScroll`,`onRowCountChanged`,`columns`,`options`,`dataset`],[1,`mt-2`,2,`margin`,`10px 0px`],[`data-test`,`totalItemCount`]],template:function(a,r){a&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 40: Infinite Scroll from JSON data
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
    `),mi(20,`ul`),uD(21,`
      `),mi(22,`li`),uD(23,`
        Infinite scrolling allows the grid to lazy-load rows from the server when reaching the scroll bottom (end) position. In its simplest
        form, the more the user scrolls down, the more rows get loaded.
      `),Pc(),uD(24,`
      `),mi(25,`li`),uD(26,`
        NOTES: `),mi(27,`code`),uD(28,`presets.pagination`),Pc(),uD(29,` is not supported with Infinite Scroll and will revert to the first page, simply because since
        we keep appending data, we always have to start from index zero (no offset).
      `),Pc(),uD(30,`
    `),Pc(),uD(31,`
  `),Pc(),uD(32,`

  `),mi(33,`div`,7),uD(34,`
    `),mi(35,`div`,8),uD(36,`
      `),mi(37,`button`,9),kp(`click`,function(){return r.clearAllFiltersAndSorts()}),uD(38,`
        `),xp(39,`span`,10),uD(40,`
        `),mi(41,`span`),uD(42,`Clear all Filter & Sorts`),Pc(),uD(43,`
      `),Pc(),uD(44,`
      `),mi(45,`button`,11),kp(`click`,function(){return r.setFiltersDynamically()}),uD(46,`
        Set Filters Dynamically
      `),Pc(),uD(47,`
      `),mi(48,`button`,12),kp(`click`,function(){return r.setSortingDynamically()}),uD(49,`
        Set Sorting Dynamically
      `),Pc(),uD(50,`
      `),mi(51,`button`,13),kp(`click`,function(){return r.groupByDuration()}),uD(52,`
        Group by Duration
      `),Pc(),uD(53,`

      `),mi(54,`label`,14),uD(55,`Reset Dataset `),mi(56,`code`),uD(57,`onSort`),Pc(),uD(58,`:`),Pc(),uD(59,`
      `),mi(60,`button`,15),kp(`click`,function(){return r.onSortReset(!0)}),uD(61,`ON`),Pc(),uD(62,`
      `),mi(63,`button`,16),kp(`click`,function(){return r.onSortReset(!1)}),uD(64,`OFF`),Pc(),uD(65,`
    `),Pc(),uD(66,`
  `),Pc(),uD(67,`

  `),TI(68,I,17,5),mi(69,`angular-slickgrid`,17),kp(`onAngularGridCreated`,function(m){return r.angularGridReady(m.detail)})(`onSort`,function(){return r.handleOnSort()})(`onScroll`,function(m){return r.handleOnScroll(m.detail.args)})(`onRowCountChanged`,function(m){return r.handleOnRowCountChanged(m.detail.args)}),uD(70,`
  `),Pc(),uD(71,`
`),Pc(),uD(72,`
`)),a&2&&(gv(68),bI(r.metrics?68:-1),gv(),Np(`columns`,r.columns)(`options`,r.gridOptions)(`dataset`,r.dataset))},dependencies:[dW,Fm],encapsulation:2})}}return s})();export{V as Example40Component};