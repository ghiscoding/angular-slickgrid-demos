import{t as H}from"./chunk-mw1gENvV.js";import{$t as Jp,An as jo,B as PA,Bn as xI,Dn as eE,Gt as CD,In as uD,Kt as D,L as Ne,Nn as mi,Pn as sD,Rn as vI,Sn as Zp,St as pW,Ut as Ap,X as Vu,Z as Wi,Zt as II,_n as TI,b as zt,c as Fn,cn as Mp,en as Jv,g as Sn,h as Nn,hn as Qp,in as Lc,jn as lv,m as Mn,mn as QE,mt as io,q as Sm,qt as DI,s as $t,sn as MD,tn as Kp,u as In,v as bn,wn as _p,y as ot,yt as mW,zn as wI}from"./main-FTFAAJ3N.js";import{n as et}from"./chunk-C65rYhIO.js";import{t as r}from"./chunk-D2A9m6Pt.js";function ie(s,p){if(s&1&&(sD(0,`
    `),mi(1,`span`,22),sD(2,`
      `),mi(3,`b`),sD(4,`Metrics:`),Lc(),sD(5),CD(6,`date`),Lc(),sD(7,`
  `)),s&2){let i=xI();lv(5),Zp(` `,MD(6,3,i.metrics.startTime,`yyyy-MM-dd hh:mm aaaaa'm'`),` | `,i.metrics.itemCount,` of
      `,i.metrics.totalItemCount,` items
    `)}}function re(s,p){if(s&1&&(sD(0,`
          `),mi(1,`option`,23),sD(2),Lc(),sD(3,`
        `)),s&2){let i=p.$implicit;lv(),_p(`ngValue`,i.value),lv(),Qp(i.label)}}var ae=1500;function x(s,p){return Math.floor(Math.random()*(p-s+1)+s)}var le=(s,p,i,l,r,a)=>a.getOptions().i18n.instant(`TASK_X`,{x:i});var Se=(()=>{class s{constructor(){this.translate=D(Wi),this.subscriptions=[],this.hideSubTitle=!1,this.selectedLanguage=jo(``),this.filterList=[{value:``,label:``},{value:`currentYearTasks`,label:`Current Year Completed Tasks`},{value:`nextYearTasks`,label:`Next Year Active Tasks`}];let i=`en`;this.translate.use(i),this.selectedLanguage.set(i)}ngOnDestroy(){pW(this.subscriptions)}ngOnInit(){this.columns=[{id:`title`,name:`Title`,field:`id`,nameKey:`TITLE`,minWidth:100,formatter:le,sortable:!0,filterable:!0,params:{useFormatterOuputToFilter:!0}},{id:`description`,name:`Description`,field:`description`,filterable:!0,sortable:!0,minWidth:80,filter:{model:r,enableTrimWhiteSpace:!0}},{id:`percentComplete`,name:`% Complete`,field:`percentComplete`,nameKey:`PERCENT_COMPLETE`,minWidth:120,sortable:!0,customTooltip:{position:`center`},formatter:PA.progressBar,type:`number`,filterable:!0,filter:{model:Vu.sliderRange,maxValue:100,operator:`RangeInclusive`,options:{hideSliderNumbers:!1,min:0,step:5}}},{id:`start`,name:`Start`,field:`start`,nameKey:`START`,formatter:PA.dateIso,sortable:!0,minWidth:75,width:100,exportWithFormatter:!0,type:`date`,filterable:!0,filter:{model:Vu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,nameKey:`FINISH`,formatter:PA.dateIso,sortable:!0,minWidth:75,width:120,exportWithFormatter:!0,type:`date`,filterable:!0,filter:{model:Vu.dateRange}},{id:`duration`,field:`duration`,nameKey:`DURATION`,maxWidth:90,type:`number`,sortable:!0,filterable:!0,filter:{model:Vu.input,operator:`RangeExclusive`}},{id:`completed`,name:`Completed`,field:`completed`,nameKey:`COMPLETED`,minWidth:85,maxWidth:90,formatter:PA.checkmarkMaterial,exportWithFormatter:!0,filterable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Vu.singleSelect,options:{autoAdjustDropHeight:!0}}}];let i=Ne(io(/* @__PURE__ */ new Date,-2),`YYYY-MM-DD`),l=Ne(io(/* @__PURE__ */ new Date,25),`YYYY-MM-DD`);this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableExcelCopyBuffer:!0,enableFiltering:!0,enableTranslate:!0,i18n:this.translate,presets:{filters:[{columnId:`duration`,searchTerms:[`4..88`]},{columnId:`percentComplete`,operator:`RangeInclusive`,searchTerms:[5,80]},{columnId:`finish`,operator:`RangeInclusive`,searchTerms:[i,l]}],sorters:[{columnId:`percentComplete`,direction:`DESC`},{columnId:`duration`,direction:`ASC`}]},externalResources:[new H,new et]},this.dataset=this.mockData(ae)}angularGridReady(i){this.angularGrid=i}mockData(i,l=0){let r=[];for(let a=l;a<l+i;a++){let o=x(0,365),b=x((/* @__PURE__ */ new Date()).getFullYear(),(/* @__PURE__ */ new Date()).getFullYear()+1),E=x(0,12),y=x(10,28),S=x(0,100);r.push({id:a,title:`Task `+a,description:a%5?`desc `+a:null,duration:o,percentComplete:S,percentCompleteNumber:S,start:a%4?null:new Date(b,E,y),finish:new Date(b,E,y),completed:S===100})}return r}clearFilters(){this.selectedPredefinedFilter={value:``,label:``},this.angularGrid.filterService.clearFilters()}gridStateChanged(i){console.log(`Client sample, Grid State changed:: `,i)}saveCurrentGridState(){console.log(`Client sample, last Grid State:: `,this.angularGrid.gridStateService.getCurrentGridState())}refreshMetrics(i,l){l?.current>=0&&setTimeout(()=>{this.metrics={startTime:/* @__PURE__ */ new Date,itemCount:l?.current||0,totalItemCount:this.dataset.length||0}})}setFiltersDynamically(){let i=Ne(io(/* @__PURE__ */ new Date,-5),`YYYY-MM-DD`),l=Ne(io(/* @__PURE__ */ new Date,25),`YYYY-MM-DD`);this.angularGrid.filterService.updateFilters([{columnId:`duration`,searchTerms:[`14..78`],operator:`RangeInclusive`},{columnId:`percentComplete`,operator:`RangeExclusive`,searchTerms:[15,85]},{columnId:`finish`,operator:`RangeInclusive`,searchTerms:[i,l]}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`finish`,direction:`DESC`},{columnId:`percentComplete`,direction:`ASC`}])}usePredefinedFilter(i){let l=[],r=(/* @__PURE__ */ new Date()).getFullYear();switch(i){case`currentYearTasks`:l=[{columnId:`finish`,operator:`RangeInclusive`,searchTerms:[`${r}-01-01`,`${r}-12-31`]},{columnId:`completed`,operator:`=`,searchTerms:[!0]}];break;case`nextYearTasks`:l=[{columnId:`start`,operator:`>=`,searchTerms:[`${r+1}-01-01`]}]}this.angularGrid.filterService.updateFilters(l)}switchLanguage(){let i=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(i).subscribe(()=>{this.selectedLanguage.set(i)}))}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let i=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[i](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||s)}}static{this.ɵcmp=QE({type:s,selectors:[[`ng-component`]],decls:124,vars:6,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example23.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/column-functionalities/filters/range-filters`,`target`,`_blank`],[1,`small`],[1,`row`,`row-cols-lg-auto`,`g-1`,`align-items-center`],[1,`col`],[`data-test`,`clear-filters`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`clear-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`for`,`selectedFilter`,2,`margin-left`,`10px`],[`name`,`selectedFilter`,`data-test`,`select-dynamic-filter`,1,`form-select`,3,`ngModelChange`,`ngModel`],[1,`row`,`mt-2`],[`data-test`,`language`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[`gridId`,`grid23`,3,`onAngularGridCreated`,`onGridStateChanged`,`onBeforeGridDestroy`,`onRowCountChanged`,`columns`,`options`,`dataset`],[2,`margin-right`,`10px`],[3,`ngValue`]],template:function(l,r){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 23: Filtering from Range of Search Values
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
    This demo shows how to use Filters with Range of Search Values (`),mi(20,`a`,7),sD(21,`Wiki docs`),Lc(),sD(22,`)
    `),Mp(23,`br`),sD(24,`
    `),mi(25,`ul`,8),sD(26,`
      `),mi(27,`li`),sD(28,`All input filters support the following operators: (>, >=, <, <=, <>, !=, =, ==, *) and now also the (..) for an input range`),Lc(),sD(29,`
      `),mi(30,`li`),sD(31,`
        All filters (which support ranges) can be defined via the 2 dots (..) which represents a range, this also works for dates and slider
        in the "presets"
      `),Lc(),sD(32,`
      `),mi(33,`ul`),sD(34,`
        `),mi(35,`li`),sD(36,`For a numeric range defined in an input filter (must be of type text), you can use 2 dots (..) to represent a range`),Lc(),sD(37,`
        `),mi(38,`li`),sD(39,`example: typing "10..90" will filter values between 10 and 90 (but excluding the number 10 and 90)`),Lc(),sD(40,`
      `),Lc(),sD(41,`
      `),mi(42,`ul`),sD(43,`
        `),mi(44,`li`),sD(45,`note that the examples shown below for the operator, are case sensitive`),Lc(),sD(46,`
        `),mi(47,`li`),sD(48,`
          by default the range is inclusive which would be the same as defining the filter options to "operator: 'RangeInclusive'" or
          "operator: OperatoryType.rangeInclusive"
        `),Lc(),sD(49,`
        `),mi(50,`li`),sD(51,`
          you can also set the inverse (exclusive) by defining the filter options to "operator: 'RangeExclusive'" or "operator:
          OperatoryType.rangeExclusive"
        `),Lc(),sD(52,`
      `),Lc(),sD(53,`
      `),mi(54,`li`),sD(55,`
        Date Range with Vanilla Calendar Date Picker, they will also use the locale, choose a start date then drag or click on the end date
      `),Lc(),sD(56,`
    `),Lc(),sD(57,`
  `),Lc(),sD(58,`

  `),Mp(59,`br`),sD(60,`

  `),vI(61,ie,8,6),mi(62,`form`,9),sD(63,`
    `),mi(64,`div`,10),sD(65,`
      `),mi(66,`button`,11),Ap(`click`,function(){return r.clearFilters()}),sD(67,`Clear Filters`),Lc(),sD(68,`
    `),Lc(),sD(69,`
    `),mi(70,`div`,10),sD(71,`
      `),mi(72,`button`,12),Ap(`click`,function(){return r.angularGrid.sortService.clearSorting()}),sD(73,`
        Clear Sorting
      `),Lc(),sD(74,`
    `),Lc(),sD(75,`
    `),mi(76,`div`,10),sD(77,`
      `),mi(78,`button`,13),Ap(`click`,function(){return r.setFiltersDynamically()}),sD(79,`
        Set Filters Dynamically
      `),Lc(),sD(80,`
    `),Lc(),sD(81,`
    `),mi(82,`div`,10),sD(83,`
      `),mi(84,`button`,14),Ap(`click`,function(){return r.setSortingDynamically()}),sD(85,`
        Set Sorting Dynamically
      `),Lc(),sD(86,`
    `),Lc(),sD(87,`
    `),mi(88,`div`,10),sD(89,`
      `),mi(90,`label`,15),sD(91,`Predefined Filters`),Lc(),sD(92,`
    `),Lc(),sD(93,`
    `),mi(94,`div`,10),sD(95,`
      `),mi(96,`select`,16),Jv(),Jp(`ngModelChange`,function(o){return uD(r.selectedPredefinedFilter,o)||(r.selectedPredefinedFilter=o),o}),Ap(`ngModelChange`,function(o){return r.usePredefinedFilter(o)}),sD(97,`
        `),TI(98,re,4,2,null,null,DI),Lc(),sD(100,`
    `),Lc(),sD(101,`
  `),Lc(),sD(102,`

  `),mi(103,`div`,17),sD(104,`
    `),mi(105,`div`,10),sD(106,`
      `),mi(107,`button`,18),Ap(`click`,function(){return r.switchLanguage()}),sD(108,`
        `),Mp(109,`i`,19),sD(110,`
        Switch Language
      `),Lc(),sD(111,`
      `),mi(112,`b`),sD(113,`Locale:`),Lc(),sD(114,` `),mi(115,`span`,20),sD(116),Lc(),sD(117,`
    `),Lc(),sD(118,`
  `),Lc(),sD(119,`

  `),mi(120,`angular-slickgrid`,21),Ap(`onAngularGridCreated`,function(o){return r.angularGridReady(o.detail)})(`onGridStateChanged`,function(o){return r.gridStateChanged(o.detail)})(`onBeforeGridDestroy`,function(){return r.saveCurrentGridState()})(`onRowCountChanged`,function(o){return r.refreshMetrics(o.detail.eventData,o.detail.args)}),sD(121,`
  `),Lc(),sD(122,`
`),Lc(),sD(123,`
`)),l&2&&(lv(61),II(r.metrics?61:-1),lv(35),Kp(`ngModel`,r.selectedPredefinedFilter),eE(),lv(2),wI(r.filterList),lv(18),Qp(r.selectedLanguage()+`.json`),lv(4),_p(`columns`,r.columns)(`options`,r.gridOptions)(`dataset`,r.dataset))},dependencies:[mW,Fn,Nn,In,Sn,ot,bn,Mn,zt,$t,Sm],encapsulation:2})}}return s})();export{Se as Example23Component};