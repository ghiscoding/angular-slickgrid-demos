import{t as g}from"./chunk-Cyjs-WCz.js";import{n as et}from"./chunk-C65rYhIO.js";import{An as jo,B as PA,Kt as D,Nn as mi,Pn as sD,St as pW,Ut as Ap,X as Vu,Z as Wi,cn as Mp,hn as Qp,in as Lc,jn as lv,mn as QE,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var C=1500;var k=(c,w,n,r,l,a)=>a.getOptions().i18n.instant(`TASK_X`,{x:n});var W=(()=>{class c{constructor(){this.translate=D(Wi),this.subscriptions=[],this.selectedLanguage=jo(``),this.duplicateTitleHeaderCount=1,this.hideSubTitle=!1,this.excelExportService=new et,this.textExportService=new g;let n=`en`;this.translate.use(n),this.selectedLanguage.set(n)}ngOnDestroy(){pW(this.subscriptions)}ngOnInit(){this.columns=[{id:`title`,name:`Title`,field:`id`,nameKey:`TITLE`,minWidth:100,formatter:k,sortable:!0,filterable:!0,params:{useFormatterOuputToFilter:!0}},{id:`description`,name:`Description`,field:`description`,filterable:!0,sortable:!0,minWidth:80},{id:`duration`,name:`Duration (days)`,field:`duration`,nameKey:`DURATION`,sortable:!0,formatter:PA.percentCompleteBar,minWidth:100,exportWithFormatter:!1,filterable:!0,type:`number`,filter:{model:Vu.slider,options:{hideSliderNumber:!0}}},{id:`start`,name:`Start`,field:`start`,nameKey:`START`,minWidth:100,formatter:PA.dateIso,outputType:`dateIso`,type:`date`,exportWithFormatter:!0,filterable:!0,filter:{model:Vu.compoundDate}},{id:`finish`,name:`Finish`,field:`finish`,nameKey:`FINISH`,formatter:PA.dateIso,outputType:`dateIso`,type:`date`,minWidth:100,filterable:!0,filter:{model:Vu.compoundDate}},{id:`completedBool`,name:`Completed`,field:`completedBool`,nameKey:`COMPLETED`,minWidth:100,sortable:!0,formatter:PA.checkmarkMaterial,exportCustomFormatter:PA.translateBoolean,filterable:!0,filter:{collection:[{value:``,label:``},{value:!0,labelKey:`TRUE`},{value:!1,labelKey:`FALSE`}],model:Vu.singleSelect,enableTranslateLabel:!0}},{id:`completed`,name:`Completed`,field:`completed`,nameKey:`COMPLETED`,formatter:PA.translate,sortable:!0,minWidth:100,exportWithFormatter:!0,filterable:!0,filter:{collection:[{value:``,label:``},{value:`TRUE`,labelKey:`TRUE`},{value:`FALSE`,labelKey:`FALSE`}],collectionSortBy:{property:`labelKey`},enableTranslateLabel:!0,model:Vu.singleSelect}}],this.gridOptions={autoResize:{container:`#demo-container`,rightPadding:10},enableAutoResize:!0,enableExcelCopyBuffer:!0,enableFiltering:!0,enableTranslate:!0,i18n:this.translate,checkboxSelector:{hideInFilterHeaderRow:!1,hideInColumnTitleRow:!0},enableCheckboxSelector:!0,enableSelection:!0,showCustomFooter:!0,customFooterOptions:{metricTexts:{itemsKey:`ITEMS`,ofKey:`OF`,lastUpdateKey:`LAST_UPDATE`},dateFormat:`YYYY-MM-DD, hh:mm a`,hideTotalItemCount:!1,hideLastUpdateTimestamp:!1},excelExportOptions:{customExcelHeader:(n,r)=>{let l=this.translate.getCurrentLang()===`fr`?`Titre qui est suffisament long pour être coupé`:`My header that is long enough to wrap`,p=n.getStyleSheet().createFormat({font:{size:12,fontName:`Calibri`,bold:!0,color:`FF0000FF`},alignment:{wrapText:!0}});r.setRowInstructions(0,{height:30}),r.mergeCells(`B1`,`D1`);let x=[];x.push({value:``}),x.push({value:l,metadata:{style:p.id}}),r.data.push(x)}},enableExcelExport:!0,enableTextExport:!0,textExportOptions:{exportWithFormatter:!0,menuFormats:[`csv`,`txt`],sanitizeDataExport:!0},externalResources:[this.excelExportService,this.textExportService]},this.loadData(C)}loadData(n){let r=[];for(let l=0;l<n;l++){let a=2e3+Math.floor(Math.random()*30),o=Math.floor(Math.random()*11),p=Math.floor(Math.random()*29);r[l]={id:l,description:l%5?`desc `+l:`🚀🦄 español`,duration:Math.round(Math.random()*100)+``,start:new Date(a,o,p),finish:new Date(a,o+1,p),completedBool:l%5===0,completed:l%5===0?`TRUE`:`FALSE`}}this.dataset=r}angularGridReady(n){this.angularGrid=n,this.gridObj=n.slickGrid}dynamicallyAddTitleHeader(){let n={id:`title${this.duplicateTitleHeaderCount++}`,field:`id`,nameKey:`TITLE`,formatter:k,sortable:!0,minWidth:100,filterable:!0,params:{useFormatterOuputToFilter:!0}};this.columns.push(n),this.columns=this.columns.slice()}exportToExcel(){this.excelExportService.exportToExcel({filename:`Export`,format:`xlsx`})}exportToFile(n=`csv`){this.textExportService.exportToFile({delimiter:n===`csv`?`,`:`	`,filename:`myExport`,format:n===`csv`?`csv`:`txt`})}gridStateChanged(n){console.log(`Grid State changed:: `,n),console.log(`Grid State changed:: `,n.change)}switchLanguage(){let n=this.selectedLanguage()===`en`?`fr`:`en`;this.subscriptions.push(this.translate.use(n).subscribe(()=>{this.selectedLanguage.set(n)}))}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let n=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[n](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(r){return new(r||c)}}static{this.ɵcmp=QE({type:c,selectors:[[`ng-component`]],decls:142,vars:4,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example12.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/localization/localization-with-ngx-translate`,`target`,`_blank`],[1,`small`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/column-functionalities/filters/select-filter`,`target`,`_blank`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/export-to-text-file`,`target`,`_blank`],[1,`row`],[1,`col-sm-12`],[`data-test`,`language-button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-translate`],[`data-test`,`selected-locale`,2,`font-style`,`italic`],[2,`margin-left`,`20px`],[1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-download`],[1,`mdi`,`mdi-file-excel-outline`,`text-success`],[1,`mdi`,`mdi-shape-square-plus`],[`gridId`,`grid12`,3,`onAngularGridCreated`,`onGridStateChanged`,`dataset`,`options`,`columns`]],template:function(r,l){r&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 12: Localization (i18n)
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return l.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`div`,6),sD(19,`
    Support multiple locales with the ngx-translate plugin, following these steps (`),mi(20,`a`,7),sD(21,`Wiki docs`),Lc(),sD(22,`)
    `),mi(23,`ol`,8),sD(24,`
      `),mi(25,`li`),sD(26,`You first need to "enableTranslate" in the Grid Options`),Lc(),sD(27,`
      `),mi(28,`li`),sD(29,`In the Column Definitions, you have following options`),Lc(),sD(30,`
      `),mi(31,`ul`),sD(32,`
        `),mi(33,`li`),sD(34,`To translate a header title, use "nameKey" with a translate key (nameKey: 'TITLE')`),Lc(),sD(35,`
        `),mi(36,`li`),sD(37,`For the cell values, you need to use a Formatter, there's 2 ways of doing it`),Lc(),sD(38,`
        `),mi(39,`ul`),sD(40,`
          `),mi(41,`li`),sD(42,`formatter: myCustomTranslateFormatter `),mi(43,`b`),sD(44,`<= "Title" column uses it`),Lc()(),sD(45,`
          `),mi(46,`li`),sD(47,`formatter: Formatters.translate, i18n: this.translateService `),mi(48,`b`),sD(49,`<= "Completed" column uses it`),Lc()(),sD(50,`
        `),Lc(),sD(51,`
      `),Lc(),sD(52,`
      `),mi(53,`li`),sD(54,`For date localization, you need to create your own custom formatter.`),Lc(),sD(55,`
      `),mi(56,`ul`),sD(57,`
        `),mi(58,`li`),sD(59,`You can easily implement logic to switch between Formatters "dateIso" or "dateUs", depending on current locale.`),Lc(),sD(60,`
      `),Lc(),sD(61,`
      `),mi(62,`li`),sD(63,`For the Select (dropdown) filter, you can fill in the "labelKey" property, if found it will use it, else it will use "label"`),Lc(),sD(64,`
      `),mi(65,`ul`),sD(66,`
        `),mi(67,`li`),sD(68,`
          What if your select options have totally different value/label pair? In this case, you can use the
          `),mi(69,`b`),sD(70,`customStructure: { label: 'customLabel', value: 'customValue'}`),Lc(),sD(71,` to change the property name(s) to use.'
        `),Lc(),sD(72,`
        `),mi(73,`li`),sD(74,`What if you want to use "customStructure" and translation? Simply pass this flag `),mi(75,`b`),sD(76,`enableTranslateLabel: true`),Lc()(),sD(77,`
        `),mi(78,`li`),sD(79,`
          More info on the Select Filter
          `),mi(80,`a`,9),sD(81,`Wiki page`),Lc(),sD(82,`
        `),Lc(),sD(83,`
      `),Lc(),sD(84,`
      `),mi(85,`li`),sD(86,`
        For more info about "Download to File", read the
        `),mi(87,`a`,10),sD(88,`Wiki page`),Lc(),sD(89,`
      `),Lc(),sD(90,`
    `),Lc(),sD(91,`
  `),Lc(),sD(92,`

  `),Mp(93,`hr`),sD(94,`

  `),mi(95,`div`,11),sD(96,`
    `),mi(97,`div`,12),sD(98,`
      `),mi(99,`button`,13),Ap(`click`,function(){return l.switchLanguage()}),sD(100,`
        `),Mp(101,`i`,14),sD(102,`
        Switch Language
      `),Lc(),sD(103,`
      `),mi(104,`b`),sD(105,`Locale:`),Lc(),sD(106,` `),mi(107,`span`,15),sD(108),Lc(),sD(109,`

      `),mi(110,`span`,16),sD(111,`
        `),mi(112,`button`,17),Ap(`click`,function(){return l.exportToFile(`csv`)}),sD(113,`
          `),Mp(114,`i`,18),sD(115,`
          Download to CSV
        `),Lc(),sD(116,`
        `),mi(117,`button`,17),Ap(`click`,function(){return l.exportToFile(`txt`)}),sD(118,`
          `),Mp(119,`i`,18),sD(120,`
          Download to Text
        `),Lc(),sD(121,`
        `),mi(122,`button`,17),Ap(`click`,function(){return l.exportToExcel()}),sD(123,`
          `),Mp(124,`i`,19),sD(125,`
          Download to Excel
        `),Lc(),sD(126,`
        `),mi(127,`button`,17),Ap(`click`,function(){return l.dynamicallyAddTitleHeader()}),sD(128,`
          `),Mp(129,`i`,20),sD(130,`
          Dynamically Duplicate Title Column
        `),Lc(),sD(131,`
      `),Lc(),sD(132,`
    `),Lc(),sD(133,`
  `),Lc(),sD(134,`

  `),mi(135,`div`,12),sD(136,`
    `),mi(137,`angular-slickgrid`,21),Ap(`onAngularGridCreated`,function(o){return l.angularGridReady(o.detail)})(`onGridStateChanged`,function(o){return l.gridStateChanged(o.detail)}),sD(138,`
    `),Lc(),sD(139,`
  `),Lc(),sD(140,`
`),Lc(),sD(141,`
`)),r&2&&(lv(108),Qp(l.selectedLanguage()+`.json`),lv(29),_p(`dataset`,l.dataset)(`options`,l.gridOptions)(`columns`,l.columns))},dependencies:[mW],encapsulation:2})}}return c})();export{W as Example12Component};