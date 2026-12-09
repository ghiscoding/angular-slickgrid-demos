import{An as eh,Bn as oE,Dn as bI,Fn as kI,Gn as r,Hn as uD,Ht as zd,In as kp,Jt as Bc,Kn as s,Mn as hD,On as cf,Rn as mi,Tn as au,Vn as th,Wn as xp,an as JE,b as zt,c as Fn,dn as Np,f as Le,fn as OI,jn as gv,kn as cu,pn as Pc,rt as dW,v as bn,yn as TI,zn as nE}from"./main-FY5BBAWE.js";import{n as et}from"./chunk-r-8UHZgP.js";function I(d,O){if(d&1){let l=OI();uD(0,`
    `),mi(1,`angular-slickgrid`,15),kp(`onAngularGridCreated`,function(t){au(l);let a=kI();return cu(a.angularGridReady(t.detail))}),uD(2,`
    `),Pc(),uD(3,`
  `)}if(d&2){let l=kI();gv(),Np(`columns`,l.columns)(`options`,l.gridOptions)(`dataset`,l.dataset)}}var L=`assets/data`;var Q=(()=>{class d{constructor(){this.columns=[],this.dataset=[],this.gridCreated=!1,this.hideSubTitle=!1,this.uploadFileRef=``,this.templateUrl=`${L}/users.csv`}angularGridReady(l){this.angularGrid=l}handleFileImport(l){let o=l.target.files[0];if(o){let t=new FileReader;t.onload=a=>{let r=a.target.result;this.dynamicallyCreateGrid(r)},t.readAsText(o)}}handleDefaultCsv(){this.dynamicallyCreateGrid(`First Name,Last Name,Age,Type
Bob,Smith,33,Teacher
John,Doe,20,Student
Jane,Doe,21,Student`),this.uploadFileRef=``}toggleGrid(){this.gridCreated=!this.gridCreated}dynamicallyCreateGrid(l){this.gridCreated=!1;let o=l?.split(`
`),t=[],a=[];o.forEach((r$1,x)=>{let C=r$1.split(`,`),c={};if(x===0)for(let u of C){let p=zd(u);t.push({id:p,name:u,field:p,filterable:!0,sortable:!0})}else C.forEach((u,p)=>{c[t[p].id]=u}),`id`in c?a.push(c):a.push(s(r({},c),{id:x}))}),this.gridOptions={gridHeight:300,gridWidth:800,enableFiltering:!0,enableExcelExport:!0,externalResources:[new et],headerRowHeight:35,rowHeight:33},this.dataset=a,this.columns=t,this.gridCreated=!0}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let l=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[l](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(o){return new(o||d)}}static{this.ɵcmp=JE({type:d,selectors:[[`ng-component`]],decls:54,vars:5,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example17.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link`,`mdi-v-align-sub`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`id`,`template-dl`,3,`href`],[1,`d-flex`,`mt-5`,`align-items-end`],[1,`file-upload`],[`for`,`formFile`,1,`form-label`],[`type`,`file`,`data-test`,`file-upload-input`,1,`form-control`,3,`ngModelChange`,`input`,`ngModel`],[1,`mx-3`],[`id`,`uploadBtn`,`data-test`,`static-data-btn`,1,`btn`,`btn-outline-secondary`,3,`click`],[`data-test`,`toggle-grid-btn`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`gridId`,`grid17`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(o,t){o&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 17: Dynamically Create Grid from CSV / Excel import
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return t.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`

  `),mi(18,`div`,6),uD(19,`
    Allow creating a grid dynamically by importing an external CSV or Excel file. This script demo will read the CSV file and will consider
    the first row as the column header and create the column definitions accordingly, while the next few rows will be considered the
    dataset. Note that this example is demoing a CSV file import but in your application you could easily implemnt an Excel file uploading.
  `),Pc(),uD(20,`

  `),mi(21,`div`),uD(22,`A default CSV file can be download `),mi(23,`a`,7),uD(24,`here`),Pc(),uD(25,`.`),Pc(),uD(26,`

  `),mi(27,`div`,8),uD(28,`
    `),mi(29,`div`,9),uD(30,`
      `),mi(31,`label`,10),uD(32,`Choose a CSV file…`),Pc(),uD(33,`
      `),mi(34,`input`,11),nE(),th(`ngModelChange`,function(r){return hD(t.uploadFileRef,r)||(t.uploadFileRef=r),r}),kp(`input`,function(r){return t.handleFileImport(r)}),Pc(),uD(35,`
    `),Pc(),uD(36,`
    `),mi(37,`span`,12),uD(38,`or`),Pc(),uD(39,`
    `),mi(40,`div`),uD(41,`
      `),mi(42,`button`,13),kp(`click`,function(){return t.handleDefaultCsv()}),uD(43,`
        Use default CSV data
      `),Pc(),uD(44,`
      `),mi(45,`button`,14),kp(`click`,function(){return t.toggleGrid()}),uD(46),Pc(),uD(47,`
    `),Pc(),uD(48,`
  `),Pc(),uD(49,`

  `),xp(50,`hr`),uD(51,`

  `),TI(52,I,4,3),Pc(),uD(53,`
`)),o&2&&(gv(23),Np(`href`,t.templateUrl,cf),gv(11),eh(`ngModel`,t.uploadFileRef),oE(),gv(11),Np(`disabled`,t.columns.length===0),gv(),Bc(`
        `,t.gridCreated?`Destroy Grid`:`Recreate Grid`,`
      `),gv(6),bI(t.gridCreated?52:-1))},dependencies:[dW,Fn,Le,bn,zt],styles:[`.file-upload{max-width:300px}
`],encapsulation:2})}}return d})();export{Q as Example17Component};