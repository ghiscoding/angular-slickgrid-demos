import{Hn as uD,In as kp,R as Qu,Rn as mi,S as oe,Wn as xp,Xt as D,an as JE,dn as Np,jn as gv,n as ze,pn as Pc,rt as dW,x as W}from"./main-FY5BBAWE.js";var E=`assets/data/customers_100.json`;var M=(()=>{class o{constructor(){this.http=D(ze),this.hideSubTitle=!1}angularGrid2Ready(r){this.angularGrid2=r}ngOnInit(){this.defineGrid1(),this.defineGrid2(),this.dataset1=this.mockData(),this.http.get(E).subscribe((r=>this.dataset2=r))}defineGrid1(){this.columns1=[{id:`title`,name:`Title`,field:`title`,sortable:!0,minWidth:100},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,minWidth:100},{id:`%`,name:`% Complete`,field:`percentComplete`,sortable:!0,minWidth:100},{id:`start`,name:`Start`,field:`start`,minWidth:100},{id:`finish`,name:`Finish`,field:`finish`,minWidth:100},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0,minWidth:100}],this.gridOptions1={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},enableSorting:!0}}defineGrid2(){this.columns2=[{id:`name`,name:`Name`,field:`name`,filterable:!0,sortable:!0},{id:`gender`,name:`Gender`,field:`gender`,filterable:!0,sortable:!0,filter:{model:Qu.singleSelect,collection:[{value:``,label:``},{value:`male`,label:`male`},{value:`female`,label:`female`}]}},{id:`company`,name:`Company`,field:`company`,filterable:!0,sortable:!0}],this.gridOptions2={enableAutoResize:!0,autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,enableSorting:!0}}mockData(){let r=[];for(let a=0;a<1e3;a++){let n=2e3+Math.floor(Math.random()*10),l=Math.floor(Math.random()*11),d=Math.floor(Math.random()*29),v=Math.round(Math.random()*100);r[a]={id:a,title:`Task `+a,duration:Math.round(Math.random()*100)+``,percentComplete:v,start:`${l}/${d}/${n}`,finish:`${l}/${d}/${n}`,effortDriven:a%5===0}}return r}resizeGrid2(){this.angularGrid2.resizerService.resizeGrid(10)}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let r=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[r](`hidden`),this.angularGrid2.resizerService.resizeGrid(0)}static{this.ɵfac=function(a){return new(a||o)}}static{this.ɵcmp=JE({type:o,selectors:[[`ng-component`]],decls:55,vars:7,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example22.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`heading`,`Javascript`,`id`,`javascript`,`data-test`,`javascript-tab`,3,`active`],[`gridId`,`grid1`,3,`columns`,`options`,`dataset`],[`heading`,`Http-Client`,`data-test`,`http-tab`,3,`selectTab`],[`gridId`,`grid2`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(a,n){a&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 22: Grids in Bootstrap Tabs
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return n.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`

  `),mi(18,`div`,6),uD(19,`
    This example demonstrate the creation of multiple grids in Bootstrap Tabs
    `),mi(20,`ol`),uD(21,`
      `),mi(22,`li`),uD(23,`Regular mocked data with JavaScript`),Pc(),uD(24,`
      `),mi(25,`li`),uD(26,`Load dataset through Http-Client. Also note we need to call a "resizeGrid()" after focusing on this tab`),Pc(),uD(27,`
    `),Pc(),uD(28,`
  `),Pc(),uD(29,`

  `),mi(30,`div`),uD(31,`
    `),mi(32,`tabset`),uD(33,`
      `),mi(34,`tab`,7),uD(35,`
        `),mi(36,`h4`),uD(37,`Grid 1 - Load Local Data`),Pc(),uD(38,`
        `),mi(39,`angular-slickgrid`,8),uD(40,` `),Pc(),uD(41,`
      `),Pc(),uD(42,`
      `),mi(43,`tab`,9),kp(`selectTab`,function(){return n.resizeGrid2()}),uD(44,`
        `),mi(45,`h4`),uD(46,`Grid 2 - Load a JSON dataset through Http-Client`),Pc(),uD(47,`
        `),mi(48,`angular-slickgrid`,10),kp(`onAngularGridCreated`,function(d){return n.angularGrid2Ready(d.detail)}),uD(49,`
        `),Pc(),uD(50,`
      `),Pc(),uD(51,`
    `),Pc(),uD(52,`
  `),Pc(),uD(53,`
`),Pc(),uD(54,`
`)),a&2&&(gv(34),Np(`active`,!0),gv(5),Np(`columns`,n.columns1)(`options`,n.gridOptions1)(`dataset`,n.dataset1),gv(9),Np(`columns`,n.columns2)(`options`,n.gridOptions2)(`dataset`,n.dataset2))},dependencies:[W,oe,dW],encapsulation:2})}}return o})();export{M as Example22Component};