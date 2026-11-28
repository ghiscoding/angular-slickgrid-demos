import{n as d}from"./chunk-CiyLb43o.js";import{B as PA,Nn as mi,Pn as sD,Un as r,Ut as Ap,Wn as s,cn as Mp,in as Lc,jn as lv,mn as QE,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var E=995;var C=(()=>{class l{constructor(){this._darkModeGrid1=!1,this.grid1ContainerClasses=[`border-bottom-dotted`,`space-bottom`],this.columns1=[],this.columns2=[]}ngOnInit(){this.prepareGrid(),this.dataset1=this.mockData(E),this.dataset2=this.mockData(E)}ngOnDestroy(){document.querySelector(`.panel-wm-content`).classList.remove(`dark-mode`),document.querySelector(`#demo-container`).dataset.bsTheme=`light`}angularGridReady1(a){this.angularGrid1=a}isBrowserDarkModeEnabled(){return window.matchMedia?.(`(prefers-color-scheme: dark)`).matches??!1}prepareGrid(){this.columns1=[{id:`title`,name:`Title`,field:`title`,sortable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0},{id:`%`,name:`% Complete`,field:`percentComplete`,sortable:!0},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso},{id:`finish`,name:`Finish`,field:`finish`,formatter:PA.dateIso},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0}],this._darkModeGrid1=this.isBrowserDarkModeEnabled(),this.gridOptions1={darkMode:this._darkModeGrid1,enableAutoResize:!1,enableSorting:!0,gridHeight:225,gridWidth:800},this.columns2=this.columns1,this.gridOptions2=s(r({},this.gridOptions1),{darkMode:!1,enablePagination:!0,pagination:{pageSizes:[5,10,20,25,50],pageSize:5}})}mockData(a){let r=[];for(let n=0;n<a;n++){let d$1=2e3+Math.floor(Math.random()*10),m=Math.floor(Math.random()*11),h=Math.floor(Math.random()*29),G=Math.round(Math.random()*100);r[n]={id:n,title:`Task `+n,duration:Math.round(Math.random()*100)+``,percentComplete:G,start:`${d(d$1)}-${d(m+1)}-${d(h)}`,finish:`${d(d$1+1)}-${d(m+1)}-${d(h)}`,effortDriven:n%5===0}}return r}resetGrid1(){let a=this.columns1.slice();a.forEach(r=>r.hidden=!1),this.angularGrid1.slickGrid?.setColumns(a),this.angularGrid1.slickGrid?.autosizeColumns()}toggleDarkModeGrid1(){this._darkModeGrid1=!this._darkModeGrid1,this._darkModeGrid1?document.querySelector(`.grid-container1`)?.classList.add(`dark-mode`):document.querySelector(`.grid-container1`)?.classList.remove(`dark-mode`),this.angularGrid1.slickGrid?.setOptions({darkMode:this._darkModeGrid1})}static{this.ɵfac=function(r){return new(r||l)}}static{this.ɵcmp=QE({type:l,selectors:[[`ng-component`]],decls:68,vars:7,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example01.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/getting-started/quick-start`,`target`,`_blank`],[1,`column`],[1,`mr-3`],[`data-test`,`toggle-dark-mode`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-theme-light-dark`],[`data-test`,`reset-grid1`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-alert-rhombus-outline`],[1,`grid-container1`],[`gridId`,`grid1-1`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`,`containerClasses`],[1,`grid-container`],[`gridId`,`grid1-2`,3,`columns`,`options`,`dataset`]],template:function(r,n){r&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 1: Basic Grids
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
  `),Lc(),sD(12,`
  `),mi(13,`div`,4),sD(14,`
    Basic Grids with fixed sizes (800 x 225) set by "gridHeight" & "gridWidth"
    `),mi(15,`ul`),sD(16,`
      `),mi(17,`li`)(18,`a`,5),sD(19,`Wiki HOWTO link`),Lc()(),sD(20,`
    `),Lc(),sD(21,`
  `),Lc(),sD(22,`

  `),mi(23,`h3`),sD(24,`
    `),mi(25,`div`,6),sD(26,`
      `),mi(27,`span`,7),sD(28,`Grid 1`),Lc(),sD(29,`
      `),mi(30,`button`,8),Ap(`click`,function(){return n.toggleDarkModeGrid1()}),sD(31,`
        `),Mp(32,`i`,9),sD(33,`
        `),mi(34,`span`),sD(35,`Toggle Dark Mode`),Lc(),sD(36,`
      `),Lc(),sD(37,`
      `),mi(38,`button`,10),Ap(`click`,function(){return n.resetGrid1()}),sD(39,`
        `),Mp(40,`span`,11),sD(41,`
        `),mi(42,`span`),sD(43,`Reset Grid (display all columns)`),Lc(),sD(44,`
      `),Lc(),sD(45,`
    `),Lc(),sD(46,`
  `),Lc(),sD(47,`

  `),mi(48,`div`,12),sD(49,`
    `),mi(50,`angular-slickgrid`,13),Ap(`onAngularGridCreated`,function(m){return n.angularGridReady1(m.detail)}),sD(51,`
    `),Lc(),sD(52,`
  `),Lc(),sD(53,`

  `),Mp(54,`hr`),sD(55,`

  `),mi(56,`h3`),sD(57,`Grid 2 `),mi(58,`small`),sD(59,`(with local Pagination)`),Lc()(),sD(60,`
  `),mi(61,`div`,14),sD(62,`
    `),mi(63,`angular-slickgrid`,15),sD(64,` `),Lc(),sD(65,`
  `),Lc(),sD(66,`
`),Lc(),sD(67,`
`)),r&2&&(lv(50),_p(`columns`,n.columns1)(`options`,n.gridOptions1)(`dataset`,n.dataset1)(`containerClasses`,n.grid1ContainerClasses),lv(13),_p(`columns`,n.columns2)(`options`,n.gridOptions2)(`dataset`,n.dataset2))},dependencies:[mW],encapsulation:2})}}return l})();export{C as Example1Component};