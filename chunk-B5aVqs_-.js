import{B as PA,Bn as xI,Hn as yp,Jt as Fc,Nn as mi,Pn as sD,Rn as vI,Ut as Ap,Yt as Hc,Zt as II,cn as Mp,dn as Op,in as Lc,jn as lv,ln as ND,mn as QE,pn as Pc,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";function D(e,b){if(e&1&&(sD(0,`
      `),Pc(1,`div`),sD(2),Fc(),sD(3,`
    `)),e&2){let o=xI();lv(2),Hc(`You've clicked me `,o.clickedTimes,` time(s)`)}}function G(e,b){e&1&&(sD(0,`
      `),mi(1,`h3`),sD(2,`Grid with header and footer slot`),Lc(),sD(3,`
    `))}function F(e,b){e&1&&(sD(0,`
      `),Mp(1,`custom-footer`),sD(2,`
    `))}var w=995;var I=(()=>{class e{constructor(){this.clickedTimes=0}clickMe(){this.clickedTimes++}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=QE({type:e,selectors:[[`custom-footer`]],decls:4,vars:1,consts:[[3,`click`]],template:function(i,n){i&1&&(Pc(0,`button`,0),Op(`click`,function(){return n.clickMe()}),sD(1,`I'm a button from an Angular component (click me)`),Fc(),sD(2,`
    `),vI(3,D,4,1)),i&2&&(lv(3),II(n.clickedTimes?3:-1))},encapsulation:2})}}return e})();var z=(()=>{class e{constructor(){this.columns=[],this.hideSubTitle=!1}angularGridReady(o){this.angularGrid=o}ngOnInit(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0},{id:`%`,name:`% Complete`,field:`percentComplete`,sortable:!0},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso},{id:`finish`,name:`Finish`,field:`finish`,formatter:PA.dateIso},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0}],this.gridOptions={enableAutoResize:!1,enableSorting:!0,gridHeight:225,gridWidth:800},this.dataset=this.mockData(w)}mockData(o){let i=[];for(let n=0;n<o;n++){let l=2e3+Math.floor(Math.random()*10),d=Math.floor(Math.random()*11),_=Math.floor(Math.random()*29),y=Math.round(Math.random()*100);i[n]={id:n,title:`Task `+n,duration:Math.round(Math.random()*100)+``,percentComplete:y,start:new Date(l,d+1,_),finish:new Date(l+1,d+1,_),effortDriven:n%5===0}}return i}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let o=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[o](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=QE({type:e,selectors:[[`ng-component`]],decls:37,vars:3,consts:[[`slickgridHeader`,``],[`slickgridFooter`,``],[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example29.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`gridId`,`grid1`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(i,n){i&1&&(mi(0,`div`,2),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 29: Custom header & footer Templates
    `),mi(4,`span`,3),sD(5,`
      `),mi(6,`a`,4),sD(7,`
        `),Mp(8,`span`,5),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,6),Ap(`click`,function(){return n.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,7),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`div`,8),sD(19,`
    Basic Grid with templates for custom headers and footers
    `),mi(20,`ul`),sD(21,`
      `),mi(22,`li`),sD(23,`Pass in custom templates to be rendered at predefined header and footer destinations`),Lc(),sD(24,`
    `),Lc(),sD(25,`
  `),Lc(),sD(26,`

  `),mi(27,`angular-slickgrid`,9),Ap(`onAngularGridCreated`,function(d){return n.angularGridReady(d.detail)}),sD(28,`
    `),yp(29,G,4,0,`ng-template`,null,0,ND),sD(31,`

    `),yp(32,F,3,0,`ng-template`,null,1,ND),sD(34,`
  `),Lc(),sD(35,`
`),Lc(),sD(36,`
`)),i&2&&(lv(27),_p(`columns`,n.columns)(`options`,n.gridOptions)(`dataset`,n.dataset))},dependencies:[mW,I],encapsulation:2})}}return e})();export{z as Example29Component};