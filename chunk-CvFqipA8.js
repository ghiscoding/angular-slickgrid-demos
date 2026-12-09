import{t as vh}from"./chunk-Byp-kR01.js";import{n as et}from"./chunk-r-8UHZgP.js";import{Hn as uD,In as kp,Rn as mi,Wn as xp,an as JE,dn as Np,jn as gv,pn as Pc,rt as dW}from"./main-FY5BBAWE.js";var v=200;var G=(()=>{class m{constructor(){this.columns=[],this.dataset=[],this.excelExportService=new et,this.pdfExportService=new vh}angularGridReady(l){this.angularGrid=l}ngOnInit(){this.defineGrid(),this.dataset=this.getData(v)}scrollToRow90(){this.angularGrid?.slickGrid?.scrollRowToTop(90)}defineGrid(){this.columns=[{id:`id`,name:`#`,field:`id`,minWidth:60,maxWidth:70},{id:`title`,name:`Story`,field:`title`,minWidth:180,width:220},{id:`owner`,name:`Owner`,field:`owner`,minWidth:110,width:130},{id:`rowHeight`,name:`Height`,field:`rowHeight`,exportWithFormatter:!0,formatter:(l,r,t)=>`${t}px`,minWidth:90,width:90},{id:`summary`,name:`Summary`,field:`summary`,cssClass:`cell-wrap`,minWidth:360,width:500,maxWidth:620}],this.gridOptions={enableCellNavigation:!0,enableTextSelectionOnCells:!0,enableVariableRowHeight:!0,externalResources:[this.excelExportService,this.pdfExportService],excelExportOptions:{includeColumnWidth:!0},pdfExportOptions:{pageOrientation:`landscape`,includeColumnWidth:!0},rowHeight:40,gridHeight:560,gridWidth:1080,rowHeightProvider:(l,r,t)=>t.rowHeight}}getData(l){let r=[`Alex`,`Priya`,`Mia`,`Sam`,`Chris`],t=[`Refactor keyboard shortcut handling for better readability.`,`Adjust pinned rows when view-model updates after grouping.`,`Improve screen-reader labels on grid menu actions.`,`Align batch editor validation with backend constraints.`,`Capture edge-case around hidden columns and row-span.`],a=[];for(let o=0;o<l;o++){let c=o%4+1,p=Array.from({length:c},(_,S)=>`${t[(o+S)%t.length]}`).join(` `),b=p.trim().split(/\s+/).length,E=Math.max(45,8+c*16);a.push({id:o,title:`Story ${o}`,owner:r[o%r.length],summary:p,rowHeight:b<10?33:E})}return a}exportToExcel(){this.excelExportService.exportToExcel({filename:`export`,format:`xlsx`})}exportToPdf(){this.pdfExportService.exportToPdf({filename:`export`})}static{this.ɵfac=function(r){return new(r||m)}}static{this.ɵcmp=JE({type:m,selectors:[[`ng-component`]],decls:47,vars:3,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example55.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[1,`subtitle`],[1,`row`,2,`margin-bottom`,`6px`],[1,`col-md-12`],[`data-test`,`export-excel-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-excel-outline`,`text-success`],[`data-test`,`export-pdf-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-pdf-outline`,`text-danger`],[`data-test`,`scroll-row-90-example55`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-down`],[`gridId`,`grid55`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(r,t){r&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 55: Variable Row Height (provider)
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
  `),Pc(),uD(12,`

  `),mi(13,`div`,4),uD(14,`Variable row heights driven by `),mi(15,`code`),uD(16,`rowHeightProvider`),Pc(),uD(17,`.`),Pc(),uD(18,`

  `),mi(19,`div`,5),uD(20,`
    `),mi(21,`div`,6),uD(22,`
      `),mi(23,`button`,7),kp(`click`,function(){return t.exportToExcel()}),uD(24,`
        `),xp(25,`i`,8),uD(26,` Export to Excel
      `),Pc(),uD(27,`
      `),mi(28,`button`,9),kp(`click`,function(){return t.exportToPdf()}),uD(29,`
        `),xp(30,`i`,10),uD(31,` Export to PDF
      `),Pc(),uD(32,`
      `),mi(33,`button`,11),kp(`click`,function(){return t.scrollToRow90()}),uD(34,`
        `),xp(35,`span`,12),uD(36,`
        `),mi(37,`span`),uD(38,` Scroll To row 90`),Pc(),uD(39,`
      `),Pc(),uD(40,`
    `),Pc(),uD(41,`
  `),Pc(),uD(42,`

  `),mi(43,`angular-slickgrid`,13),kp(`onAngularGridCreated`,function(o){return t.angularGridReady(o.detail)}),uD(44,`
  `),Pc(),uD(45,`
`),Pc(),uD(46,`
`)),r&2&&(gv(43),Np(`columns`,t.columns)(`options`,t.gridOptions)(`dataset`,t.dataset))},dependencies:[dW],styles:[`#slickGridContainer-grid55{--%NS%slick-cell-border-left: 1px solid #dedede;--%NS%slick-font-size-base: 13px}#slickGridContainer-grid55 .slickgrid-container .slick-cell.cell-wrap{white-space:normal;text-overflow:clip;overflow:hidden;overflow-wrap:anywhere}
`],encapsulation:2})}}return m})();export{G as Example55Component};