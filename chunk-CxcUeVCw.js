import{t as vh}from"./chunk-Jwhneo9e.js";import{n as et}from"./chunk-C65rYhIO.js";import{Nn as mi,Pn as sD,Ut as Ap,cn as Mp,in as Lc,jn as lv,mn as QE,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var b=150;var S=(()=>{class c{constructor(){this.columns=[],this.dataset=[],this.isCompact=!1,this.excelExportService=new et,this.pdfExportService=new vh}angularGridReady(o){this.angularGrid=o}ngOnInit(){this.defineGrid(),this.dataset=this.getData(b)}toggleDensity(){this.isCompact=!this.isCompact,this.angularGrid?.slickGrid?.invalidateRowHeights?.()}scrollToRow90(){this.angularGrid?.slickGrid?.scrollRowToTop(90)}defineGrid(){this.columns=[{id:`id`,name:`#`,field:`id`,minWidth:60,maxWidth:70},{id:`title`,name:`Task`,field:`title`,minWidth:180,width:220},{id:`status`,name:`Status`,field:`status`,minWidth:120,width:140},{id:`rowHeight`,name:`Height`,field:`rowHeight`,exportWithFormatter:!0,formatter:(o,l,n,r,a,m)=>`${m.getItemMetadaWhenExists(o)?.height??0}px`,minWidth:90,width:90},{id:`notes`,name:`Notes`,field:`notes`,cssClass:`cell-wrap`,width:420,maxWidth:520}],this.gridOptions={enableCellNavigation:!0,enableTextSelectionOnCells:!0,enableVariableRowHeight:!0,externalResources:[this.excelExportService,this.pdfExportService],excelExportOptions:{includeColumnWidth:!0},pdfExportOptions:{pageOrientation:`landscape`,includeColumnWidth:!0},rowHeight:40,pinning:{rows:{top:[0,1]}},gridHeight:560,gridWidth:1080,dataView:{globalItemMetadataProvider:{getRowMetadata:o=>{if(o.notes===`Short note.`)return{height:this.isCompact?40:33};let l=this.getEstimatedLineCount(o.notes),n=8,r=this.isCompact?21:18,a=this.isCompact?46:40;return{height:Math.max(a,n+l*r)}}}}}}getEstimatedLineCount(o){return Math.max(1,Math.ceil(o.length/55))}getData(o){let l=[`Todo`,`In Progress`,`Done`],n=[`Short note.`,`Need to validate keyboard navigation and ensure screen reader output remains stable across pinned panes.`,`Review row height invalidation path when data changes quickly due to live updates from backend polling.`,`Longer QA note: validate scrolling behavior at top and bottom boundaries, compare rendered range against expected rows, and confirm no visual clipping for wrapped cells.`],r=[];for(let a=0;a<o;a++)r.push({id:a,title:`Task ${a}`,status:l[a%l.length],notes:n[a%n.length]});return r}exportToExcel(){this.excelExportService.exportToExcel({filename:`export`,format:`xlsx`})}exportToPdf(){this.pdfExportService.exportToPdf({filename:`export`})}static{this.ɵfac=function(l){return new(l||c)}}static{this.ɵcmp=QE({type:c,selectors:[[`ng-component`]],decls:58,vars:3,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example56.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[1,`subtitle`],[1,`row`,2,`margin-bottom`,`6px`],[1,`col-md-12`],[`data-test`,`export-excel-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-excel-outline`,`text-success`],[`data-test`,`export-pdf-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-file-pdf-outline`,`text-danger`],[`data-test`,`toggle-density`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-flip-vertical`],[`data-test`,`scroll-row-90-example56`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`ms-2`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-down`],[`gridId`,`grid56`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(l,n){l&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 56: Variable Row Height (item metadata)
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
  `),Lc(),sD(12,`

  `),mi(13,`div`,4),sD(14,`
    Variable row heights via `),mi(15,`code`),sD(16,`ItemMetadata.height`),Lc(),sD(17,` fallback, with compact mode rebuilding heights through
    `),mi(18,`code`),sD(19,`invalidateRowHeights()`),Lc(),sD(20,`.
  `),Lc(),sD(21,`

  `),mi(22,`div`,5),sD(23,`
    `),mi(24,`div`,6),sD(25,`
      `),mi(26,`button`,7),Ap(`click`,function(){return n.exportToExcel()}),sD(27,`
        `),Mp(28,`i`,8),sD(29,` Export to Excel
      `),Lc(),sD(30,`
      `),mi(31,`button`,9),Ap(`click`,function(){return n.exportToPdf()}),sD(32,`
        `),Mp(33,`i`,10),sD(34,` Export to PDF
      `),Lc(),sD(35,`
      `),mi(36,`button`,11),Ap(`click`,function(){return n.toggleDensity()}),sD(37,`
        `),Mp(38,`span`,12),sD(39,`
        `),mi(40,`span`),sD(41,` Toggle Compact Density`),Lc(),sD(42,`
      `),Lc(),sD(43,`
      `),mi(44,`button`,13),Ap(`click`,function(){return n.scrollToRow90()}),sD(45,`
        `),Mp(46,`span`,14),sD(47,`
        `),mi(48,`span`),sD(49,` Scroll To row 90`),Lc(),sD(50,`
      `),Lc(),sD(51,`
    `),Lc(),sD(52,`
  `),Lc(),sD(53,`

  `),mi(54,`angular-slickgrid`,15),Ap(`onAngularGridCreated`,function(a){return n.angularGridReady(a.detail)}),sD(55,`
  `),Lc(),sD(56,`
`),Lc(),sD(57,`
`)),l&2&&(lv(54),_p(`columns`,n.columns)(`options`,n.gridOptions)(`dataset`,n.dataset))},dependencies:[mW],styles:[`#slickGridContainer-grid56{--%NS%slick-cell-border-left: 1px solid #dedede;--%NS%slick-font-size-base: 13px}#slickGridContainer-grid56 .slickgrid-container .slick-cell.cell-wrap{white-space:normal;text-overflow:clip;overflow:hidden;overflow-wrap:anywhere}
`],encapsulation:2})}}return c})();export{S as Example56Component};