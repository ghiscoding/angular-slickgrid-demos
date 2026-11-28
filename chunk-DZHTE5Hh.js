import{Kt as D,Nn as mi,Pn as sD,S as oe,Ut as Ap,X as Vu,cn as Mp,in as Lc,jn as lv,mn as QE,n as ze,wn as _p,x as W,yt as mW}from"./main-FTFAAJ3N.js";var E=`assets/data/customers_100.json`;var M=(()=>{class o{constructor(){this.http=D(ze),this.hideSubTitle=!1}angularGrid2Ready(r){this.angularGrid2=r}ngOnInit(){this.defineGrid1(),this.defineGrid2(),this.dataset1=this.mockData(),this.http.get(E).subscribe((r=>this.dataset2=r))}defineGrid1(){this.columns1=[{id:`title`,name:`Title`,field:`title`,sortable:!0,minWidth:100},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,minWidth:100},{id:`%`,name:`% Complete`,field:`percentComplete`,sortable:!0,minWidth:100},{id:`start`,name:`Start`,field:`start`,minWidth:100},{id:`finish`,name:`Finish`,field:`finish`,minWidth:100},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0,minWidth:100}],this.gridOptions1={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},enableSorting:!0}}defineGrid2(){this.columns2=[{id:`name`,name:`Name`,field:`name`,filterable:!0,sortable:!0},{id:`gender`,name:`Gender`,field:`gender`,filterable:!0,sortable:!0,filter:{model:Vu.singleSelect,collection:[{value:``,label:``},{value:`male`,label:`male`},{value:`female`,label:`female`}]}},{id:`company`,name:`Company`,field:`company`,filterable:!0,sortable:!0}],this.gridOptions2={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,enableSorting:!0}}mockData(){let r=[];for(let a=0;a<1e3;a++){let n=2e3+Math.floor(Math.random()*10),l=Math.floor(Math.random()*11),d=Math.floor(Math.random()*29),v=Math.round(Math.random()*100);r[a]={id:a,title:`Task `+a,duration:Math.round(Math.random()*100)+``,percentComplete:v,start:`${l}/${d}/${n}`,finish:`${l}/${d}/${n}`,effortDriven:a%5===0}}return r}resizeGrid2(){this.angularGrid2.resizerService.resizeGrid(10)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let r=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[r](`hidden`),this.angularGrid2.resizerService.resizeGrid(0)}static{this.ɵfac=function(a){return new(a||o)}}static{this.ɵcmp=QE({type:o,selectors:[[`ng-component`]],decls:55,vars:7,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example22.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`heading`,`Javascript`,`id`,`javascript`,`data-test`,`javascript-tab`,3,`active`],[`gridId`,`grid1`,3,`columns`,`options`,`dataset`],[`heading`,`Http-Client`,`data-test`,`http-tab`,3,`selectTab`],[`gridId`,`grid2`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(a,n){a&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 22: Grids in Bootstrap Tabs
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return n.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`div`,6),sD(19,`
    This example demonstrate the creation of multiple grids in Bootstrap Tabs
    `),mi(20,`ol`),sD(21,`
      `),mi(22,`li`),sD(23,`Regular mocked data with JavaScript`),Lc(),sD(24,`
      `),mi(25,`li`),sD(26,`Load dataset through Http-Client. Also note we need to call a "resizeGrid()" after focusing on this tab`),Lc(),sD(27,`
    `),Lc(),sD(28,`
  `),Lc(),sD(29,`

  `),mi(30,`div`),sD(31,`
    `),mi(32,`tabset`),sD(33,`
      `),mi(34,`tab`,7),sD(35,`
        `),mi(36,`h4`),sD(37,`Grid 1 - Load Local Data`),Lc(),sD(38,`
        `),mi(39,`angular-slickgrid`,8),sD(40,` `),Lc(),sD(41,`
      `),Lc(),sD(42,`
      `),mi(43,`tab`,9),Ap(`selectTab`,function(){return n.resizeGrid2()}),sD(44,`
        `),mi(45,`h4`),sD(46,`Grid 2 - Load a JSON dataset through Http-Client`),Lc(),sD(47,`
        `),mi(48,`angular-slickgrid`,10),Ap(`onAngularGridCreated`,function(d){return n.angularGrid2Ready(d.detail)}),sD(49,`
        `),Lc(),sD(50,`
      `),Lc(),sD(51,`
    `),Lc(),sD(52,`
  `),Lc(),sD(53,`
`),Lc(),sD(54,`
`)),a&2&&(lv(34),_p(`active`,!0),lv(5),_p(`columns`,n.columns1)(`options`,n.gridOptions1)(`dataset`,n.dataset1),lv(9),_p(`columns`,n.columns2)(`options`,n.gridOptions2)(`dataset`,n.dataset2))},dependencies:[W,oe,mW],encapsulation:2})}}return o})();export{M as Example22Component};