import{t as R}from"./chunk-Couf2zyc.js";import{$ as cW,An as eh,Bn as oE,Cn as Xp,Ct as oo,Dn as bI,F as Pe,Fn as kI,H as Wi,Hn as uD,In as kp,Kt as AD,Mn as hD,R as Qu,Rn as mi,Vn as th,Wn as xp,Xt as D,Yt as CI,an as JE,at as eP,b as zt,c as Fn,dn as Np,en as Fo,g as Sn,gn as SD,h as Nn,jn as gv,k as Fm,m as Mn,pn as Pc,rt as dW,s as $t,sn as Kp,u as In,un as MI,v as bn,wn as _I,y as ot,yn as TI,zn as nE}from"./main-FY5BBAWE.js";import{n as et}from"./chunk-r-8UHZgP.js";import{t as r}from"./chunk-D2A9m6Pt.js";function ie(s,p){if(s&1&&(uD(0,`
    `),mi(1,`span`,22),uD(2,`
      `),mi(3,`b`),uD(4,`Metrics:`),Pc(),uD(5),SD(6,`date`),Pc(),uD(7,`
  `)),s&2){let i=kI();gv(5),Xp(` `,AD(6,3,i.metrics.startTime,`yyyy-MM-dd hh:mm aaaaa'm'`),` | `,i.metrics.itemCount,` of
      `,i.metrics.totalItemCount,` items
    `)}}function re(s,p){if(s&1&&(uD(0,`
          `),mi(1,`option`,23),uD(2),Pc(),uD(3,`
        `)),s&2){let i=p.$implicit;gv(),Np(`ngValue`,i.value),gv(),Kp(i.label)}}var ae=1500;function x(s,p){return Math.floor(Math.random()*(p-s+1)+s)}var le=(s,p,i,l,r,a)=>a.getOptions().i18n.instant(`TASK_X`,{x:i});var Se=(()=>{class s{constructor(){this.translate=D(Wi),this.subscriptions=[],this.hideSubTitle=!1,this.selectedLanguage=Fo(``),this.filterList=[{value:``,label:``},{value:`currentYearTasks`,label:`Current Year Completed Tasks`},{value:`nextYearTasks`,label:`Next Year Active Tasks`}];let i=`en`;this.translate.use(i),this.selectedLanguage.set(i)}ngOnDestroy(){cW(this.subscriptions)}ngOnInit(){this.columns=[{id:`title`,name:`Title`,field:`id`,nameKey:`TITLE`,minWidth:100,formatter:le,sortable:!0,filterable:!0,params:{useFormatterOuputToFilter:!0}},{id:`description`,name:`Description`,field:`description`,filterable:!0,sortable:!0,minWidth:80,filter:{model:r,enableTrimWhiteSpace:!0}},{id:`percentComplete`,name:`% Complete`,field:`percentComplete`,nameKey:`PERCENT_COMPLETE`,minWidth:120,sortable:!0,customTooltip:{position:`center`},formatter:eP.progressBar,type:`number`,filterable:!0,filter:{model:Qu.sliderRange,maxValue:100,operator:`RangeInclusive`,options:{hideSliderNumbers:!1,min:0,step:5}}},{id:`start`,name:`Start`,field:`start`,nameKey:`START`,formatter:eP.dateIso,sortable:!0,minWidth:75,width:100,exportWithFormatter:!0,type:`date`,filterable:!0,filter:{model:Qu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,nameKey:`FINISH`,formatter:eP.dateIso,sortable:!0,minWidth:75,width:120,exportWithFormatter:!0,type:`date`,filterable:!0,filter:{model:Qu.dateRange}},{id:`duration`,field:`duration`,nameKey:`DURATION`,maxWidth:90,type:`number`,sortable:!0,filterable:!0,filter:{model:Qu.input,operator:`RangeExclusive`}},{id:`completed`,name:`Completed`,field:`completed`,nameKey:`COMPLETED`,minWidth:85,maxWidth:90,formatter:eP.checkmarkMaterial,exportWithFormatter:!0,filterable:!0,filter:{collection:[{value:``,label:``},{value:!0,label:`True`},{value:!1,label:`False`}],model:Qu.singleSelect,options:{autoAdjustDropHeight:!0}}}];let i=Pe(oo(/* @__PURE__ */ new Date,-2),`YYYY-MM-DD`),l=Pe(oo(/* @__PURE__ */ new Date,25),`YYYY-MM-DD`);this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableExcelCopyBuffer:!0,enableFiltering:!0,enableTranslate:!0,i18n:this.translate,presets:{filters:[{columnId:`duration`,searchTerms:[`4..88`]},{columnId:`percentComplete`,operator:`RangeInclusive`,searchTerms:[5,80]},{columnId:`finish`,operator:`RangeInclusive`,searchTerms:[i,l]}],sorters:[{columnId:`percentComplete`,direction:`DESC`},{columnId:`duration`,direction:`ASC`}]},externalResources:[new R,new et]},this.dataset=this.mockData(ae)}angularGridReady(i){this.angularGrid=i}mockData(i,l=0){let r=[];for(let a=l;a<l+i;a++){let o=x(0,365),b=x((/* @__PURE__ */ new Date()).getFullYear(),(/* @__PURE__ */ new Date()).getFullYear()+1),E=x(0,12),y=x(10,28),S=x(0,100);r.push({id:a,title:`Task `+a,description:a%5?`desc `+a:null,duration:o,percentComplete:S,percentCompleteNumber:S,start:a%4?null:new Date(b,E,y),finish:new Date(b,E,y),completed:S===100})}return r}clearFilters(){this.selectedPredefinedFilter={value:``,label:``},this.angularGrid.filterService.clearFilters()}gridStateChanged(i){console.log(`Client sample, Grid State changed:: `,i)}saveCurrentGridState(){console.log(`Client sample, last Grid State:: `,this.angularGrid.gridStateService.getCurrentGridState())}refreshMetrics(i,l){l?.current>=0&&setTimeout(()=>{this.metrics={startTime:/* @__PURE__ */ new Date,itemCount:l?.current||0,totalItemCount:this.dataset.length||0}})}setFiltersDynamically(){let i=Pe(oo(/* @__PURE__ */ new Date,-5),`YYYY-MM-DD`),l=Pe(oo(/* @__PURE__ */ new Date,25),`YYYY-MM-DD`);this.angularGrid.filterService.updateFilters([{columnId:`duration`,searchTerms:[`14..78`],operator:`RangeInclusive`},{columnId:`percentComplete`,operator:`RangeExclusive`,searchTerms:[15,85]},{columnId:`finish`,operator:`RangeInclusive`,searchTerms:[i,l]}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`finish`,direction:`DESC`},{columnId:`percentComplete`,direction:`ASC`}])}usePredefinedFilter(i){let l=[],r=(/* @__PURE__ */ new Date()).getFullYear();switch(i){case`currentYearTasks`:l=[{columnId:`finish`,operator:`RangeInclusive`,searchTerms:[`${r}-01-01`,`${r}-12-31`]},{columnId:`completed`,operator:`=`,searchTerms:[!0]}];break;case`nextYearTasks`:l=[{columnId:`start`,operator:`>=`,searchTerms:[`${r+1}-01-01`]}]}this.angularGrid.filterService.updateFilters(l)}switchLanguage(){let i=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(i).subscribe(()=>{this.selectedLanguage.set(i)}))}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let i=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[i](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(l){return new(l||s)}}static{this.ɵcmp=JE({type:s,selectors:[[`ng-component`]],decls:124,vars:6,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example23.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/column-functionalities/filters/range-filters`,`target`,`_blank`],[1,`small`],[1,`row`,`row-cols-lg-auto`,`g-1`,`align-items-center`],[1,`col`],[`data-test`,`clear-filters`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`clear-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`for`,`selectedFilter`,2,`margin-left`,`10px`],[`name`,`selectedFilter`,`data-test`,`select-dynamic-filter`,1,`form-select`,3,`ngModelChange`,`ngModel`],[1,`row`,`mt-2`],[`data-test`,`language`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[`gridId`,`grid23`,3,`onAngularGridCreated`,`onGridStateChanged`,`onBeforeGridDestroy`,`onRowCountChanged`,`columns`,`options`,`dataset`],[2,`margin-right`,`10px`],[3,`ngValue`]],template:function(l,r){l&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 23: Filtering from Range of Search Values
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
    This demo shows how to use Filters with Range of Search Values (`),mi(20,`a`,7),uD(21,`Wiki docs`),Pc(),uD(22,`)
    `),xp(23,`br`),uD(24,`
    `),mi(25,`ul`,8),uD(26,`
      `),mi(27,`li`),uD(28,`All input filters support the following operators: (>, >=, <, <=, <>, !=, =, ==, *) and now also the (..) for an input range`),Pc(),uD(29,`
      `),mi(30,`li`),uD(31,`
        All filters (which support ranges) can be defined via the 2 dots (..) which represents a range, this also works for dates and slider
        in the "presets"
      `),Pc(),uD(32,`
      `),mi(33,`ul`),uD(34,`
        `),mi(35,`li`),uD(36,`For a numeric range defined in an input filter (must be of type text), you can use 2 dots (..) to represent a range`),Pc(),uD(37,`
        `),mi(38,`li`),uD(39,`example: typing "10..90" will filter values between 10 and 90 (but excluding the number 10 and 90)`),Pc(),uD(40,`
      `),Pc(),uD(41,`
      `),mi(42,`ul`),uD(43,`
        `),mi(44,`li`),uD(45,`note that the examples shown below for the operator, are case sensitive`),Pc(),uD(46,`
        `),mi(47,`li`),uD(48,`
          by default the range is inclusive which would be the same as defining the filter options to "operator: 'RangeInclusive'" or
          "operator: OperatoryType.rangeInclusive"
        `),Pc(),uD(49,`
        `),mi(50,`li`),uD(51,`
          you can also set the inverse (exclusive) by defining the filter options to "operator: 'RangeExclusive'" or "operator:
          OperatoryType.rangeExclusive"
        `),Pc(),uD(52,`
      `),Pc(),uD(53,`
      `),mi(54,`li`),uD(55,`
        Date Range with Vanilla Calendar Date Picker, they will also use the locale, choose a start date then drag or click on the end date
      `),Pc(),uD(56,`
    `),Pc(),uD(57,`
  `),Pc(),uD(58,`

  `),xp(59,`br`),uD(60,`

  `),TI(61,ie,8,6),mi(62,`form`,9),uD(63,`
    `),mi(64,`div`,10),uD(65,`
      `),mi(66,`button`,11),kp(`click`,function(){return r.clearFilters()}),uD(67,`Clear Filters`),Pc(),uD(68,`
    `),Pc(),uD(69,`
    `),mi(70,`div`,10),uD(71,`
      `),mi(72,`button`,12),kp(`click`,function(){return r.angularGrid.sortService.clearSorting()}),uD(73,`
        Clear Sorting
      `),Pc(),uD(74,`
    `),Pc(),uD(75,`
    `),mi(76,`div`,10),uD(77,`
      `),mi(78,`button`,13),kp(`click`,function(){return r.setFiltersDynamically()}),uD(79,`
        Set Filters Dynamically
      `),Pc(),uD(80,`
    `),Pc(),uD(81,`
    `),mi(82,`div`,10),uD(83,`
      `),mi(84,`button`,14),kp(`click`,function(){return r.setSortingDynamically()}),uD(85,`
        Set Sorting Dynamically
      `),Pc(),uD(86,`
    `),Pc(),uD(87,`
    `),mi(88,`div`,10),uD(89,`
      `),mi(90,`label`,15),uD(91,`Predefined Filters`),Pc(),uD(92,`
    `),Pc(),uD(93,`
    `),mi(94,`div`,10),uD(95,`
      `),mi(96,`select`,16),nE(),th(`ngModelChange`,function(o){return hD(r.selectedPredefinedFilter,o)||(r.selectedPredefinedFilter=o),o}),kp(`ngModelChange`,function(o){return r.usePredefinedFilter(o)}),uD(97,`
        `),_I(98,re,4,2,null,null,CI),Pc(),uD(100,`
    `),Pc(),uD(101,`
  `),Pc(),uD(102,`

  `),mi(103,`div`,17),uD(104,`
    `),mi(105,`div`,10),uD(106,`
      `),mi(107,`button`,18),kp(`click`,function(){return r.switchLanguage()}),uD(108,`
        `),xp(109,`i`,19),uD(110,`
        Switch Language
      `),Pc(),uD(111,`
      `),mi(112,`b`),uD(113,`Locale:`),Pc(),uD(114,` `),mi(115,`span`,20),uD(116),Pc(),uD(117,`
    `),Pc(),uD(118,`
  `),Pc(),uD(119,`

  `),mi(120,`angular-slickgrid`,21),kp(`onAngularGridCreated`,function(o){return r.angularGridReady(o.detail)})(`onGridStateChanged`,function(o){return r.gridStateChanged(o.detail)})(`onBeforeGridDestroy`,function(){return r.saveCurrentGridState()})(`onRowCountChanged`,function(o){return r.refreshMetrics(o.detail.eventData,o.detail.args)}),uD(121,`
  `),Pc(),uD(122,`
`),Pc(),uD(123,`
`)),l&2&&(gv(61),bI(r.metrics?61:-1),gv(35),eh(`ngModel`,r.selectedPredefinedFilter),oE(),gv(2),MI(r.filterList),gv(18),Kp(r.selectedLanguage()+`.json`),gv(4),Np(`columns`,r.columns)(`options`,r.gridOptions)(`dataset`,r.dataset))},dependencies:[dW,Fn,Nn,In,Sn,ot,bn,Mn,zt,$t,Fm],encapsulation:2})}}return s})();export{Se as Example23Component};