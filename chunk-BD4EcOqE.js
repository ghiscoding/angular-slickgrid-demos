import{t as vh}from"./chunk-Byp-kR01.js";import{n as et}from"./chunk-r-8UHZgP.js";import{Hn as uD,In as kp,Rn as mi,Wn as xp,an as JE,dn as Np,jn as gv,pn as Pc,rt as dW}from"./main-FY5BBAWE.js";var b=150;var S=(()=>{class c{constructor(){this.columns=[],this.dataset=[],this.isCompact=!1,this.excelExportService=new et,this.pdfExportService=new vh}angularGridReady(o){this.angularGrid=o}ngOnInit(){this.defineGrid(),this.dataset=this.getData(b)}toggleDensity(){this.isCompact=!this.isCompact,this.angularGrid?.slickGrid?.invalidateRowHeights?.()}scrollToRow90(){this.angularGrid?.slickGrid?.scrollRowToTop(90)}defineGrid(){this.columns=[{id:`id`,name:`#`,field:`id`,minWidth:60,maxWidth:70},{id:`title`,name:`Task`,field:`title`,minWidth:180,width:220},{id:`status`,name:`Status`,field:`status`,minWidth:120,width:140},{id:`rowHeight`,name:`Height`,field:`rowHeight`,exportWithFormatter:!0,formatter:(o,l,n,r,a,m)=>`${m.getItemMetadaWhenExists(o)?.height??0}px`,minWidth:90,width:90},{id:`notes`,name:`Notes`,field:`notes`,cssClass:`cell-wrap`,width:420,maxWidth:520}],this.gridOptions={enableCellNavigation:!0,enableTextSelectionOnCells:!0,enableVariableRowHeight:!0,externalResources:[this.excelExportService,this.pdfExportService],excelExportOptions:{includeColumnWidth:!0},pdfExportOptions:{pageOrientation:`landscape`,includeColumnWidth:!0},rowHeight:40,pinning:{rows:{top:[0,1]}},gridHeight:560,gridWidth:1080,dataView:{globalItemMetadataProvider:{getRowMetadata:o=>{if(o.notes===`Short note.`)return{height:this.isCompact?40:33};let l=this.getEstimatedLineCount(o.notes),n=8,r=this.isCompact?21:18,a=this.isCompact?46:40;return{height:Math.max(a,n+l*r)}}}}}}getEstimatedLineCount(o){return Math.max(1,Math.ceil(o.length/55))}getData(o){let l=[`Todo`,`In Progress`,`Done`],n=[`Short note.`,`Need to validate keyboard navigation and ensure screen reader output remains stable across pinned panes.`,`Review row height invalidation path when data changes quickly due to live updates from backend polling.`,`Longer QA note: validate scrolling behavior at top and bottom boundaries, compare rendered range against expected rows, and confirm no visual clipping for wrapped cells.`],r=[];for(let a=0;a<o;a++)r.push({id:a,title:`Task ${a}`,status:l[a%l.length],notes:n[a%n.length]});return r}exportToExcel(){this.excelExportService.exportToExcel({filename:`export`,format:`xlsx`})}exportToPdf(){this.pdfExportService.exportToPdf({filename:`export`})}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=JE({type:c,selectors:[[`ng-component`]],decls:58,vars:3,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example56.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[1,`subtitle`],[1,`row`,2,`margin-bottom`,`6px`],[1,`col-md-12`],[`data-test`,`export-excel-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-excel-outline`,`text-success`],[`data-test`,`export-pdf-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-pdf-outline`,`text-danger`],[`data-test`,`toggle-density`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-flip-vertical`],[`data-test`,`scroll-row-90-example56`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`ms-2`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-down`],[`gridId`,`grid56`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,n){l&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 56: Variable Row Height (item metadata)
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
  `),Pc(),uD(12,`

  `),mi(13,`div`,4),uD(14,`
    Variable row heights via `),mi(15,`code`),uD(16,`ItemMetadata.height`),Pc(),uD(17,` fallback, with compact mode rebuilding heights through
    `),mi(18,`code`),uD(19,`invalidateRowHeights()`),Pc(),uD(20,`.
  `),Pc(),uD(21,`

  `),mi(22,`div`,5),uD(23,`
    `),mi(24,`div`,6),uD(25,`
      `),mi(26,`button`,7),kp(`click`,function(){return n.exportToExcel()}),uD(27,`
        `),xp(28,`i`,8),uD(29,` Export to Excel
      `),Pc(),uD(30,`
      `),mi(31,`button`,9),kp(`click`,function(){return n.exportToPdf()}),uD(32,`
        `),xp(33,`i`,10),uD(34,` Export to PDF
      `),Pc(),uD(35,`
      `),mi(36,`button`,11),kp(`click`,function(){return n.toggleDensity()}),uD(37,`
        `),xp(38,`span`,12),uD(39,`
        `),mi(40,`span`),uD(41,` Toggle Compact Density`),Pc(),uD(42,`
      `),Pc(),uD(43,`
      `),mi(44,`button`,13),kp(`click`,function(){return n.scrollToRow90()}),uD(45,`
        `),xp(46,`span`,14),uD(47,`
        `),mi(48,`span`),uD(49,` Scroll To row 90`),Pc(),uD(50,`
      `),Pc(),uD(51,`
    `),Pc(),uD(52,`
  `),Pc(),uD(53,`

  `),mi(54,`angular-slickgrid`,15),kp(`onAngularGridCreated`,function(a){return n.angularGridReady(a.detail)}),uD(55,`
  `),Pc(),uD(56,`
`),Pc(),uD(57,`
`)),l&2&&(gv(54),Np(`columns`,n.columns)(`options`,n.gridOptions)(`dataset`,n.dataset))},dependencies:[dW],styles:[`#slickGridContainer-grid56{--%NS%slick-cell-border-left: 1px solid #dedede;--%NS%slick-font-size-base: 13px}#slickGridContainer-grid56 .slickgrid-container .slick-cell.cell-wrap{white-space:normal;text-overflow:clip;overflow:hidden;overflow-wrap:anywhere}
`],encapsulation:2})}}return c})();export{S as Example56Component};