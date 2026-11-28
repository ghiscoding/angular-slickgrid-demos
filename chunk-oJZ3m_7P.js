import{$t as Jp,Bn as xI,Dn as eE,En as au,Fn as su,In as uD,Nn as mi,Pn as sD,Rn as vI,Tn as af,Un as r,Ut as Ap,V as Pd,Wn as s,Yt as Hc,Zt as II,b as zt,c as Fn,cn as Mp,en as Jv,f as Le,gn as SI,in as Lc,jn as lv,mn as QE,tn as Kp,v as bn,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";import{n as et}from"./chunk-C65rYhIO.js";function I(d,O){if(d&1){let l=SI();sD(0,`
    `),mi(1,`angular-slickgrid`,15),Ap(`onAngularGridCreated`,function(t){su(l);let a=xI();return au(a.angularGridReady(t.detail))}),sD(2,`
    `),Lc(),sD(3,`
  `)}if(d&2){let l=xI();lv(),_p(`columns`,l.columns)(`options`,l.gridOptions)(`dataset`,l.dataset)}}var L=`assets/data`;var Q=(()=>{class d{constructor(){this.columns=[],this.dataset=[],this.gridCreated=!1,this.hideSubTitle=!1,this.uploadFileRef=``,this.templateUrl=`${L}/users.csv`}angularGridReady(l){this.angularGrid=l}handleFileImport(l){let o=l.target.files[0];if(o){let t=new FileReader;t.onload=a=>{let r=a.target.result;this.dynamicallyCreateGrid(r)},t.readAsText(o)}}handleDefaultCsv(){this.dynamicallyCreateGrid(`First Name,Last Name,Age,Type
Bob,Smith,33,Teacher
John,Doe,20,Student
Jane,Doe,21,Student`),this.uploadFileRef=``}toggleGrid(){this.gridCreated=!this.gridCreated}dynamicallyCreateGrid(l){this.gridCreated=!1;let o=l?.split(`
`),t=[],a=[];o.forEach((r$1,x)=>{let C=r$1.split(`,`),c={};if(x===0)for(let u of C){let p=Pd(u);t.push({id:p,name:u,field:p,filterable:!0,sortable:!0})}else C.forEach((u,p)=>{c[t[p].id]=u}),`id`in c?a.push(c):a.push(s(r({},c),{id:x}))}),this.gridOptions={gridHeight:300,gridWidth:800,enableFiltering:!0,enableExcelExport:!0,externalResources:[new et],headerRowHeight:35,rowHeight:33},this.dataset=a,this.columns=t,this.gridCreated=!0}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let l=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[l](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=QE({type:d,selectors:[[`ng-component`]],decls:54,vars:5,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example17.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link`,`mdi-v-align-sub`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`id`,`template-dl`,3,`href`],[1,`d-flex`,`mt-5`,`align-items-end`],[1,`file-upload`],[`for`,`formFile`,1,`form-label`],[`type`,`file`,`data-test`,`file-upload-input`,1,`form-control`,3,`ngModelChange`,`input`,`ngModel`],[1,`mx-3`],[`id`,`uploadBtn`,`data-test`,`static-data-btn`,1,`btn`,`btn-outline-secondary`,3,`click`],[`data-test`,`toggle-grid-btn`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`gridId`,`grid17`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(o,t){o&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 17: Dynamically Create Grid from CSV / Excel import
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return t.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`div`,6),sD(19,`
    Allow creating a grid dynamically by importing an external CSV or Excel file. This script demo will read the CSV file and will consider
    the first row as the column header and create the column definitions accordingly, while the next few rows will be considered the
    dataset. Note that this example is demoing a CSV file import but in your application you could easily implemnt an Excel file uploading.
  `),Lc(),sD(20,`

  `),mi(21,`div`),sD(22,`A default CSV file can be download `),mi(23,`a`,7),sD(24,`here`),Lc(),sD(25,`.`),Lc(),sD(26,`

  `),mi(27,`div`,8),sD(28,`
    `),mi(29,`div`,9),sD(30,`
      `),mi(31,`label`,10),sD(32,`Choose a CSV file…`),Lc(),sD(33,`
      `),mi(34,`input`,11),Jv(),Jp(`ngModelChange`,function(r){return uD(t.uploadFileRef,r)||(t.uploadFileRef=r),r}),Ap(`input`,function(r){return t.handleFileImport(r)}),Lc(),sD(35,`
    `),Lc(),sD(36,`
    `),mi(37,`span`,12),sD(38,`or`),Lc(),sD(39,`
    `),mi(40,`div`),sD(41,`
      `),mi(42,`button`,13),Ap(`click`,function(){return t.handleDefaultCsv()}),sD(43,`
        Use default CSV data
      `),Lc(),sD(44,`
      `),mi(45,`button`,14),Ap(`click`,function(){return t.toggleGrid()}),sD(46),Lc(),sD(47,`
    `),Lc(),sD(48,`
  `),Lc(),sD(49,`

  `),Mp(50,`hr`),sD(51,`

  `),vI(52,I,4,3),Lc(),sD(53,`
`)),o&2&&(lv(23),_p(`href`,t.templateUrl,af),lv(11),Kp(`ngModel`,t.uploadFileRef),eE(),lv(11),_p(`disabled`,t.columns.length===0),lv(),Hc(`
        `,t.gridCreated?`Destroy Grid`:`Recreate Grid`,`
      `),lv(6),II(t.gridCreated?52:-1))},dependencies:[mW,Fn,Le,bn,zt],styles:[`.file-upload{max-width:300px}
`],encapsulation:2})}}return d})();export{Q as Example17Component};