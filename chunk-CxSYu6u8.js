import{t as A}from"./chunk-Bf2d5Lse.js";import{An as jo,B as PA,Kt as D,Nn as mi,Pn as sD,Ut as Ap,X as Vu,Yt as Hc,bn as YI,cn as Mp,in as Lc,jn as lv,mn as QE,n as ze,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var p=`https://countries.trevorblades.com/`;var k=(()=>{class s{constructor(){this.http=D(ze),this.dataset=[],this.hideSubTitle=!1,this.metrics=jo(void 0),this.graphqlQuery=``,this.processing=jo(!0),this.status=jo({text:`processing...`,class:`alert alert-danger`}),this.isDataLoaded=jo(!1)}ngOnInit(){this.columns=[{id:`countryCode`,field:`code`,name:`Code`,maxWidth:90,sortable:!0,filterable:!0,columnGroup:`Country`},{id:`countryName`,field:`name`,name:`Name`,width:60,sortable:!0,filterable:!0,columnGroup:`Country`},{id:`countryNative`,field:`native`,name:`Native`,width:60,sortable:!0,filterable:!0,columnGroup:`Country`},{id:`countryPhone`,field:`phone`,name:`Phone Area Code`,maxWidth:110,sortable:!0,filterable:!0,columnGroup:`Country`},{id:`countryCurrency`,field:`currency`,name:`Currency`,maxWidth:90,sortable:!0,filterable:!0,columnGroup:`Country`},{id:`countryEmoji`,field:`emoji`,name:`Emoji`,maxWidth:90,sortable:!0,columnGroup:`Country`},{id:`languageName`,field:`languages.name`,name:`Names`,width:60,formatter:PA.arrayObjectToCsv,columnGroup:`Language`,params:{propertyNames:[`name`],useFormatterOuputToFilter:!0},filterable:!0,filter:{model:Vu.multipleSelect,collectionAsync:this.getLanguages(),operator:`IN_CONTAINS`,collectionOptions:{addBlankEntry:!0,collectionInsideObjectProperty:`data.languages`},collectionFilterBy:[{property:`name`,value:``,operator:`NE`},{property:`name`,value:null,operator:`NE`}],collectionSortBy:{property:`name`},customStructure:{value:`name`,label:`name`},options:{filter:!0}}},{id:`languageNative`,field:`languages.native`,name:`Native`,width:60,formatter:PA.arrayObjectToCsv,params:{propertyNames:[`native`],useFormatterOuputToFilter:!0},columnGroup:`Language`,filterable:!0,filter:{model:Vu.multipleSelect,collectionAsync:this.getLanguages(),operator:`IN_CONTAINS`,collectionOptions:{addBlankEntry:!0,collectionInsideObjectProperty:`data.languages`},collectionFilterBy:[{property:`native`,value:``,operator:`NE`},{property:`native`,value:null,operator:`NE`}],collectionSortBy:{property:`native`},customStructure:{value:`native`,label:`native`},options:{filter:!0}}},{id:`languageCode`,field:`languages.code`,name:`Codes`,maxWidth:100,formatter:PA.arrayObjectToCsv,params:{propertyNames:[`code`],useFormatterOuputToFilter:!0},columnGroup:`Language`,filterable:!0},{id:`continentName`,field:`continent.name`,name:`Name`,width:60,sortable:!0,filterable:!0,formatter:PA.complexObject,columnGroup:`Continent`},{id:`continentCode`,field:`continent.code`,name:`Code`,maxWidth:90,sortable:!0,filterable:!0,filter:{model:Vu.singleSelect,collectionAsync:this.getContinents(),collectionOptions:{collectionInsideObjectProperty:`data.continents`,addBlankEntry:!0,separatorBetweenTextLabels:`: `},customStructure:{value:`code`,label:`code`,labelSuffix:`name`}},formatter:PA.complexObject,columnGroup:`Continent`}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,enableCellNavigation:!0,enablePagination:!1,createPreHeaderPanel:!0,showPreHeaderPanel:!0,preHeaderPanelHeight:28,datasetIdPropertyName:`code`,showCustomFooter:!0,backendServiceApi:{service:new A,useLocalFiltering:!0,useLocalSorting:!0,options:{datasetName:`countries`},preProcess:()=>this.isDataLoaded()?``:this.displaySpinner(!0),process:i=>this.getCountries(i),postProcess:i=>{this.metrics.set(i.metrics),this.displaySpinner(!1),this.isDataLoaded.set(!0)}}}}displaySpinner(i){this.processing.set(i),this.status.set(i?{text:`processing...`,class:`alert alert-danger`}:{text:`finished`,class:`alert alert-success`})}getCountries(i){return this.http.post(p,{query:i})}getContinents(){return this.http.post(p,{query:`query { continents { code, name  }}`})}getLanguages(){return this.http.post(p,{query:`query { languages { code, name, native  }}`})}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let i=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[i](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(u){return new(u||s)}}static{this.ɵcmp=QE({type:s,selectors:[[`ng-component`]],decls:81,vars:7,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example25.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`,`row`],[1,`col-12`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/backend-services/graphql`,`target`,`_blank`],[`href`,`https://countries.trevorblades.com/`,`target`,`_blank`],[1,`row`],[1,`col-xs-6`,`col-sm-3`],[`role`,`alert`,`data-test`,`status`],[3,`hidden`],[1,`mdi`,`mdi-sync`,`mdi-spin-1s`],[`gridId`,`grid25`,3,`columns`,`options`,`dataset`]],template:function(u,a){u&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 25: GraphQL Basic API without Pagination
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
      Use basic GraphQL query with any external public APIs (`),mi(22,`a`,8),sD(23,`Wiki docs`),Lc(),sD(24,`).
      `),mi(25,`ul`),sD(26,`
        `),mi(27,`li`),sD(28,`
          This Examples uses a Public GraphQL API that you can find at this link
          `),mi(29,`a`,9),sD(30,`https://countries.trevorblades.com/`),Lc(),sD(31,`
        `),Lc(),sD(32,`
        `),mi(33,`li`),sD(34,`Compare to the regular and default GraphQL implementation, you will find the following differences`),Lc(),sD(35,`
        `),mi(36,`ul`),sD(37,`
          `),mi(38,`li`),sD(39,`
            There are no Pagination and we only use GraphQL `),mi(40,`b`),sD(41,`once`),Lc(),sD(42,` to load the data, then we use the grid as a regular local in-memory
            grid
          `),Lc(),sD(43,`
          `),mi(44,`li`),sD(45,`
            We enabled the following 2 flags "useLocalFiltering" and "useLocalSorting" to use regular (in memory) DataView filtering/sorting
          `),Lc(),sD(46,`
        `),Lc(),sD(47,`
        `),mi(48,`li`),sD(49,`
          NOTE - This Example calls multiple GraphQL queries, this is `),mi(50,`b`),sD(51,`ONLY`),Lc(),sD(52,` for demo purposes, you would typically only call 1 query
          (which is what GraphQL is good at)
        `),Lc(),sD(53,`
        `),mi(54,`li`),sD(55,`
          This example is mainly to demo the use of GraphqlService to build the query and retrieve the data but also to demo how to mix that
          with local (in-memory) Filtering/Sorting strategies
        `),Lc(),sD(56,`
      `),Lc(),sD(57,`
    `),Lc(),sD(58,`
  `),Lc(),sD(59,`

  `),mi(60,`div`,10),sD(61,`
    `),mi(62,`div`,11),sD(63,`
      `),mi(64,`div`,12),sD(65,`
        `),mi(66,`strong`),sD(67,`Status: `),Lc(),sD(68),mi(69,`span`,13),sD(70,`
          `),Mp(71,`i`,14),sD(72,`
        `),Lc(),sD(73,`
      `),Lc(),sD(74,`
    `),Lc(),sD(75,`
  `),Lc(),sD(76,`

  `),mi(77,`angular-slickgrid`,15),sD(78,` `),Lc(),sD(79,`
`),Lc(),sD(80,`
`)),u&2&&(lv(64),YI(a.status()?.class),lv(4),Hc(` `,a.status()?.text,`
        `),lv(),_p(`hidden`,!a.processing()),lv(8),_p(`columns`,a.columns)(`options`,a.gridOptions)(`dataset`,a.dataset))},dependencies:[mW],styles:[`.alert{padding:8px}
`],encapsulation:2})}}return s})();export{k as Example25Component};