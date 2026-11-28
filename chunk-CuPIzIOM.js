import{n as et}from"./chunk-C65rYhIO.js";import{t as r}from"./chunk-D2A9m6Pt.js";import{B as PA,Bn as xI,Gt as CD,Kt as D,Nn as mi,Pn as sD,Rn as vI,Sn as Zp,Ut as Ap,X as Vu,Z as Wi,Zt as II,cn as Mp,in as Lc,jn as lv,mn as QE,n as ze,q as Sm,sn as MD,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";function H(l,S){if(l&1&&(sD(0,`
    `),mi(1,`span`,20),sD(2,`
      `),mi(3,`b`),sD(4,`Metrics:`),Lc(),sD(5),CD(6,`date`),Lc(),sD(7,`
  `)),l&2){let o=xI();lv(5),Zp(` `,MD(6,3,o.metrics.startTime,`yyyy-MM-dd hh:mm aaaaa'm'`),` | `,o.metrics.itemCount,` of
      `,o.metrics.totalItemCount,` items
    `)}}function m(l,S){return Math.floor(Math.random()*(S-l+1)+l)}var P=10500;var N=`assets/data/collection_500_numbers.json`;var X=(()=>{class l{constructor(){this.http=D(ze),this.translate=D(Wi),this.columns=[],this.hideSubTitle=!1}ngOnInit(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,minWidth:55,filterable:!0,filter:{model:Vu.compoundInputText}},{id:`description`,name:`Description`,field:`description`,filterable:!0,sortable:!0,minWidth:80,filter:{model:r,enableTrimWhiteSpace:!0}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,exportCsvForceToKeepAsString:!0,minWidth:55,filterable:!0,filter:{collectionAsync:this.http.get(N),collectionFilterBy:[{property:`value`,operator:`!=`,value:360},{property:`value`,operator:`!=`,value:365}],collectionSortBy:{property:`value`,sortDesc:!0,fieldType:`number`},customStructure:{value:`value`,label:`label`,optionLabel:`value`,labelSuffix:`text`},collectionOptions:{separatorBetweenTextLabels:` `,filterResultAfterEachPass:`chain`},model:Vu.multipleSelect,options:{maxHeight:250,width:175,useSelectOptionLabelToHtml:!0}}},{id:`complete`,name:`% Complete`,field:`percentComplete`,formatter:PA.percentCompleteBar,minWidth:70,type:`number`,sortable:!0,filterable:!0,filter:{model:Vu.compoundInputNumber}},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso,sortable:!0,minWidth:75,type:`date`,filterable:!0,filter:{model:Vu.compoundDate}},{id:`usDateShort`,name:`US Date Short`,field:`usDateShort`,sortable:!0,minWidth:70,width:70,type:`dateUsShort`,exportWithFormatter:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`utcDate`,name:`UTC Date`,field:`utcDate`,formatter:PA.dateTimeIsoAmPm,sortable:!0,minWidth:115,type:`dateUtc`,exportWithFormatter:!0,outputType:`dateTimeIsoAmPm`,filterable:!0,filter:{model:Vu.compoundDate,options:{displayDateMin:`today`}}},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven.isEffort`,minWidth:85,maxWidth:85,type:`boolean`,sortable:!0,exportCustomFormatter:PA.complexObject,formatter:PA.multiple,params:{formatters:[PA.complexObject,PA.checkmarkMaterial]},filterable:!0,filter:{collection:[{isEffort:``,label:``},{isEffort:!0,label:`True`},{isEffort:!1,label:`False`}],customStructure:{value:`isEffort`,label:`label`},model:Vu.singleSelect,options:{autoAdjustDropHeight:!0}}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableExcelExport:!0,enableExcelCopyBuffer:!0,enableFiltering:!0,i18n:this.translate,showCustomFooter:!0,presets:{filters:[{columnId:`duration`,searchTerms:[10,98]},{columnId:`usDateShort`,operator:`<`,searchTerms:[`4/20/25`]}],sorters:[{columnId:`duration`,direction:`DESC`},{columnId:`complete`,direction:`ASC`}]},externalResources:[new et]},this.dataset=this.mockData(P)}angularGridReady(o){this.angularGrid=o}mockData(o,a=0){let r=[];for(let n=a;n<a+o;n++){let d=Math.round(Math.random()*100),x=m(2e3,2035),O=m(10,35),f=m(1,12),R=f<10?`0${f}`:f,b=m(10,28),_=m(0,100),L=m(10,23),y=m(10,59),U=`${m(1,9)}${m(10,99)}`,C=n%3===0;r.push({id:n,title:`Task `+n,description:n%5?`desc `+n:null,duration:d,percentComplete:_,percentCompleteNumber:_,start:n%4?null:new Date(x,f,b),usDateShort:`${f}/${b}/${O}`,utcDate:`${x}-${R}-${b}T${L}:${y}:${y}.${U}Z`,effortDriven:{isEffort:C,label:C?`Effort`:`NoEffort`}})}return r}gridStateChanged(o){console.log(`Client sample, Grid State changed:: `,o.change)}saveCurrentGridState(){console.log(`Client sample, last Grid State:: `,this.angularGrid.gridStateService.getCurrentGridState())}setFiltersDynamically(){this.angularGrid.filterService.updateFilters([{columnId:`duration`,searchTerms:[2,25,48,50]},{columnId:`complete`,searchTerms:[95],operator:`<`},{columnId:`effort-driven`,searchTerms:[!0]},{columnId:`start`,operator:`>=`,searchTerms:[`2001-02-28`]}])}setSortingDynamically(){this.angularGrid.sortService.updateSorting([{columnId:`duration`,direction:`ASC`},{columnId:`start`,direction:`DESC`}])}refreshMetrics(o,a){a?.current>=0&&setTimeout(()=>{this.metrics={startTime:/* @__PURE__ */ new Date,endTime:/* @__PURE__ */ new Date,itemCount:a?.current||0,totalItemCount:this.dataset.length||0}})}scrollGridBottom(){this.angularGrid.slickGrid.navigateBottom()}scrollGridTop(){this.angularGrid.slickGrid.navigateTop()}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let o=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[o](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(a){return new(a||l)}}static{this.ɵcmp=QE({type:l,selectors:[[`ng-component`]],decls:100,vars:4,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example04.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/column-functionalities/sorting`,`target`,`_blank`],[1,`small`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/column-functionalities/custom-filter`,`target`,`_blank`],[`role`,`group`,1,`btn-group`],[`data-test`,`scroll-top-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-down`,`mdi-rotate-180`],[`data-test`,`scroll-bottom-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-down`],[`data-test`,`clear-filters`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`clear-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-filter`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`set-dynamic-sorting`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`gridId`,`grid4`,3,`onAngularGridCreated`,`onGridStateChanged`,`onBeforeGridDestroy`,`onRowCountChanged`,`columns`,`options`,`dataset`],[2,`margin-right`,`10px`]],template:function(a,r){a&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 4: Client Side Sort/Filter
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
    Sort/Filter on client side only using SlickGrid DataView (`),mi(20,`a`,7),sD(21,`Wiki docs`),Lc(),sD(22,`)
    `),Mp(23,`br`),sD(24,`
    `),mi(25,`ul`,8),sD(26,`
      `),mi(27,`li`),sD(28,`Support multi-sort (by default), hold "Shift" key and click on the next column to sort.`),Lc(),sD(29,`
      `),mi(30,`li`),sD(31,`All column types support the following operators: (>, >=, <, <=, <>, !=, =, ==, *)`),Lc(),sD(32,`
      `),mi(33,`ul`),sD(34,`
        `),mi(35,`li`),sD(36,`Example: >100 ... >=2001-01-01 ... >02/28/17`),Lc(),sD(37,`
        `),mi(38,`li`),sD(39,`
          `),mi(40,`b`),sD(41,`Note:`),Lc(),sD(42,` For filters to work properly (default is string), make sure to provide a FieldType (type is against the dataset, not
          the Formatter)
        `),Lc(),sD(43,`
      `),Lc(),sD(44,`
      `),mi(45,`li`),sD(46,`Date Filters`),Lc(),sD(47,`
      `),mi(48,`ul`),sD(49,`
        `),mi(50,`li`),sD(51,`
          FieldType of dateUtc/date (from dataset) can use an extra option of "filterSearchType" to let user filter more easily. For
          example, in the "UTC Date" field below, you can type ">02/28/2017", also when dealing with UTC you have to take the time
          difference in consideration.
        `),Lc(),sD(52,`
      `),Lc(),sD(53,`
      `),mi(54,`li`),sD(55,`On String filters, (*) can be used as startsWith (Hello* => matches "Hello Word") ... endsWith (*Doe => matches: "John Doe")`),Lc(),sD(56,`
      `),mi(57,`li`),sD(58,`
        Custom Filter are now possible, "Description" column below, is a customized InputFilter with different placeholder. See
        `),mi(59,`a`,9),sD(60,`Wiki - Custom Filter`),Lc(),sD(61,`
      `),Lc(),sD(62,`
      `),mi(63,`li`),sD(64,`MultipleSelect & SingeSelect Filters can use a regular "collection" or "collectionAsync" to load it asynchronously`),Lc(),sD(65,`
    `),Lc(),sD(66,`
  `),Lc(),sD(67,`

  `),Mp(68,`br`),sD(69,`
  `),vI(70,H,8,6),mi(71,`div`,10),sD(72,`
    `),mi(73,`button`,11),Ap(`click`,function(){return r.scrollGridTop()}),sD(74,`
      `),Mp(75,`i`,12),sD(76,`
    `),Lc(),sD(77,`
    `),mi(78,`button`,13),Ap(`click`,function(){return r.scrollGridBottom()}),sD(79,`
      `),Mp(80,`i`,14),sD(81,`
    `),Lc(),sD(82,`
  `),Lc(),sD(83,`
  `),mi(84,`button`,15),Ap(`click`,function(){return r.angularGrid.filterService.clearFilters()}),sD(85,`
    Clear Filters
  `),Lc(),sD(86,`
  `),mi(87,`button`,16),Ap(`click`,function(){return r.angularGrid.sortService.clearSorting()}),sD(88,`
    Clear Sorting
  `),Lc(),sD(89,`
  `),mi(90,`button`,17),Ap(`click`,function(){return r.setFiltersDynamically()}),sD(91,`
    Set Filters Dynamically
  `),Lc(),sD(92,`
  `),mi(93,`button`,18),Ap(`click`,function(){return r.setSortingDynamically()}),sD(94,`
    Set Sorting Dynamically
  `),Lc(),sD(95,`

  `),mi(96,`angular-slickgrid`,19),Ap(`onAngularGridCreated`,function(d){return r.angularGridReady(d.detail)})(`onGridStateChanged`,function(d){return r.gridStateChanged(d.detail)})(`onBeforeGridDestroy`,function(){return r.saveCurrentGridState()})(`onRowCountChanged`,function(d){return r.refreshMetrics(d.detail.eventData,d.detail.args)}),sD(97,`
  `),Lc(),sD(98,`
`),Lc(),sD(99,`
`)),a&2&&(lv(70),II(r.metrics?70:-1),lv(26),_p(`columns`,r.columns)(`options`,r.gridOptions)(`dataset`,r.dataset))},dependencies:[mW,Sm],encapsulation:2})}}return l})();export{X as Example4Component};