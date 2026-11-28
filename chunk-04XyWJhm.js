import{r as s}from"./chunk-CiyLb43o.js";import{n as et}from"./chunk-C65rYhIO.js";import{B as PA,Bn as xI,Bt as yM,Gt as CD,Nn as mi,Pn as sD,Rn as vI,Ut as Ap,Vt as ye,X as Vu,Zt as II,cn as Mp,hn as Qp,in as Lc,jn as lv,mn as QE,nt as Y0,q as Sm,sn as MD,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";function I(s,F){if(s&1&&(sD(0,`
    `),mi(1,`div`,18),sD(2,`
      `),mi(3,`b`),sD(4,`Metrics:`),Lc(),sD(5,`
      `),mi(6,`span`),sD(7,`
        `),mi(8,`span`),sD(9),CD(10,`date`),Lc(),sD(11,` \u2014
        `),mi(12,`span`,19),sD(13),Lc(),sD(14,`
        items
      `),Lc(),sD(15,`
    `),Lc(),sD(16,`
  `)),s&2){let e=xI();lv(9),Qp(MD(10,2,e.metrics.endTime,`dd MMM, h:mm:ssa`)),lv(4),Qp(e.metrics.totalItemCount)}}var u=50;var V=(()=>{class s$1{constructor(){this.dataset=[],this.hideSubTitle=!1,this.scrollEndCalled=!1,this.shouldResetOnSort=!1}ngOnInit(){this.defineGrid(),this.dataset=this.loadData(0,u),this.metrics={itemCount:u,totalItemCount:u}}angularGridReady(e){this.angularGrid=e}defineGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,minWidth:100,filterable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,minWidth:100,filterable:!0,type:`number`},{id:`percentComplete`,name:`% Complete`,field:`percentComplete`,sortable:!0,minWidth:100,filterable:!0,type:`number`},{id:`start`,name:`Start`,field:`start`,type:`date`,outputType:`dateIso`,formatter:PA.date,exportWithFormatter:!0,params:{dateFormat:`MMM DD, YYYY`},sortable:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,type:`date`,outputType:`dateIso`,formatter:PA.date,exportWithFormatter:!0,params:{dateFormat:`MMM DD, YYYY`},sortable:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0,minWidth:100,filterable:!0,formatter:PA.checkmarkMaterial}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableAutoResize:!0,enableFiltering:!0,enableGrouping:!0,editable:!1,rowHeight:33,enableExcelExport:!0,externalResources:[new et]}}handleOnScroll(e){let a=e.grid.getViewportNode();if([`mousewheel`,`scroll`].includes(e.triggeredBy||``)&&!this.scrollEndCalled&&a.scrollTop>0&&Math.ceil(a.offsetHeight+e.scrollTop)>=e.scrollHeight){console.log(`onScroll end reached, add more items`);let r=this.angularGrid.dataView?.getItemCount()||0,l=this.loadData(r,u);this.angularGrid.dataView?.addItems(l),this.scrollEndCalled=!1}}handleOnSort(){if(this.shouldResetOnSort){let e=this.loadData(0,u);this.angularGrid.slickGrid?.scrollTo(0),this.angularGrid.dataView?.setItems(e),this.angularGrid.dataView?.reSort()}}groupByDuration(){this.angularGrid?.dataView?.setGrouping({getter:`duration`,formatter:e=>`Duration: ${e.value} <span class="text-green">(${e.count} items)</span>`,comparer:(e,a)=>yM.numeric(e.value,a.value,ye.asc),aggregators:[new Y0.Avg(`percentComplete`),new Y0.Sum(`cost`)],aggregateCollapsed:!1,lazyTotalsCalculation:!0}),this.angularGrid?.slickGrid?.setSortColumns([{columnId:`duration`,sortAsc:!0}]),this.angularGrid?.slickGrid?.invalidate()}loadData(e,a){let r=[];for(let l=e;l<e+a;l++)r.push(this.newItem(l));return r}newItem(e){return{id:e,title:`Task `+e,duration:Math.round(Math.random()*100)+``,percentComplete:s(1,12),start:new Date(2020,s(1,11),s(1,28)),finish:new Date(2022,s(1,11),s(1,28)),effortDriven:e%5===0}}onSortReset(e){this.shouldResetOnSort=e}clearAllFiltersAndSorts(){this.angularGrid?.gridService&&this.angularGrid.gridService.clearAllFiltersAndSorts()}setFiltersDynamically(){this.angularGrid?.filterService.updateFilters([{columnId:`start`,searchTerms:[`2020-08-25`],operator:`<=`}])}handleOnRowCountChanged(e){this.angularGrid&&e?.current>=0&&(this.angularGrid.dataView?.reSort(),this.metrics.itemCount=this.angularGrid.dataView?.getFilteredItemCount()||0,this.metrics.totalItemCount=e.itemCount||0)}setSortingDynamically(){this.angularGrid?.sortService.updateSorting([{columnId:`title`,direction:`DESC`}])}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let e=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[e](`hidden`),this.angularGrid.resizerService.resizeGrid(2)}static{this.ɵfac=function(a){return new(a||s$1)}}static{this.ɵcmp=QE({type:s$1,selectors:[[`ng-component`]],decls:73,vars:4,consts:[[1,`demo40`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example40.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`row`],[1,`col-sm-12`],[`data-test`,`clear-filters-sorting`,`title`,`Clear all Filters & Sorts`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-close`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`group-by-duration`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`ml-4`],[`data-test`,`onsort-on`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`onsort-off`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`gridId`,`grid40`,3,`onAngularGridCreated`,`onSort`,`onScroll`,`onRowCountChanged`,`columns`,`options`,`dataset`],[1,`mt-2`,2,`margin`,`10px 0px`],[`data-test`,`totalItemCount`]],template:function(a,r){a&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 40: Infinite Scroll from JSON data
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
    `),mi(20,`ul`),sD(21,`
      `),mi(22,`li`),sD(23,`
        Infinite scrolling allows the grid to lazy-load rows from the server when reaching the scroll bottom (end) position. In its simplest
        form, the more the user scrolls down, the more rows get loaded.
      `),Lc(),sD(24,`
      `),mi(25,`li`),sD(26,`
        NOTES: `),mi(27,`code`),sD(28,`presets.pagination`),Lc(),sD(29,` is not supported with Infinite Scroll and will revert to the first page, simply because since
        we keep appending data, we always have to start from index zero (no offset).
      `),Lc(),sD(30,`
    `),Lc(),sD(31,`
  `),Lc(),sD(32,`

  `),mi(33,`div`,7),sD(34,`
    `),mi(35,`div`,8),sD(36,`
      `),mi(37,`button`,9),Ap(`click`,function(){return r.clearAllFiltersAndSorts()}),sD(38,`
        `),Mp(39,`span`,10),sD(40,`
        `),mi(41,`span`),sD(42,`Clear all Filter & Sorts`),Lc(),sD(43,`
      `),Lc(),sD(44,`
      `),mi(45,`button`,11),Ap(`click`,function(){return r.setFiltersDynamically()}),sD(46,`
        Set Filters Dynamically
      `),Lc(),sD(47,`
      `),mi(48,`button`,12),Ap(`click`,function(){return r.setSortingDynamically()}),sD(49,`
        Set Sorting Dynamically
      `),Lc(),sD(50,`
      `),mi(51,`button`,13),Ap(`click`,function(){return r.groupByDuration()}),sD(52,`
        Group by Duration
      `),Lc(),sD(53,`

      `),mi(54,`label`,14),sD(55,`Reset Dataset `),mi(56,`code`),sD(57,`onSort`),Lc(),sD(58,`:`),Lc(),sD(59,`
      `),mi(60,`button`,15),Ap(`click`,function(){return r.onSortReset(!0)}),sD(61,`ON`),Lc(),sD(62,`
      `),mi(63,`button`,16),Ap(`click`,function(){return r.onSortReset(!1)}),sD(64,`OFF`),Lc(),sD(65,`
    `),Lc(),sD(66,`
  `),Lc(),sD(67,`

  `),vI(68,I,17,5),mi(69,`angular-slickgrid`,17),Ap(`onAngularGridCreated`,function(m){return r.angularGridReady(m.detail)})(`onSort`,function(){return r.handleOnSort()})(`onScroll`,function(m){return r.handleOnScroll(m.detail.args)})(`onRowCountChanged`,function(m){return r.handleOnRowCountChanged(m.detail.args)}),sD(70,`
  `),Lc(),sD(71,`
`),Lc(),sD(72,`
`)),a&2&&(lv(68),II(r.metrics?68:-1),lv(),_p(`columns`,r.columns)(`options`,r.gridOptions)(`dataset`,r.dataset))},dependencies:[mW,Sm],encapsulation:2})}}return s$1})();export{V as Example40Component};