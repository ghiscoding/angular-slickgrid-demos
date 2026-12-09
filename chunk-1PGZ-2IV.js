import{$t as Fc,Dn as bI,Fn as kI,Hn as uD,In as kp,Jt as Bc,Nn as jc,Rn as mi,Wn as xp,an as JE,at as eP,dn as Np,hn as RD,jn as gv,ln as Lp,pn as Pc,rn as Ip,rt as dW,yn as TI}from"./main-FY5BBAWE.js";function D(e,b){if(e&1&&(uD(0,`
      `),Fc(1,`div`),uD(2),jc(),uD(3,`
    `)),e&2){let o=kI();gv(2),Bc(`You've clicked me `,o.clickedTimes,` time(s)`)}}function G(e,b){e&1&&(uD(0,`
      `),mi(1,`h3`),uD(2,`Grid with header and footer slot`),Pc(),uD(3,`
    `))}function F(e,b){e&1&&(uD(0,`
      `),xp(1,`custom-footer`),uD(2,`
    `))}var w=995;var I=(()=>{class e{constructor(){this.clickedTimes=0}clickMe(){this.clickedTimes++}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=JE({type:e,selectors:[[`custom-footer`]],decls:4,vars:1,consts:[[3,`click`]],template:function(i,n){i&1&&(Fc(0,`button`,0),Lp(`click`,function(){return n.clickMe()}),uD(1,`I'm a button from an Angular component (click me)`),jc(),uD(2,`
    `),TI(3,D,4,1)),i&2&&(gv(3),bI(n.clickedTimes?3:-1))},encapsulation:2})}}return e})();var z=(()=>{class e{constructor(){this.columns=[],this.hideSubTitle=!1}angularGridReady(o){this.angularGrid=o}ngOnInit(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0},{id:`%`,name:`% Complete`,field:`percentComplete`,sortable:!0},{id:`start`,name:`Start`,field:`start`,formatter:eP.dateIso},{id:`finish`,name:`Finish`,field:`finish`,formatter:eP.dateIso},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,sortable:!0}],this.gridOptions={enableAutoResize:!1,enableSorting:!0,gridHeight:225,gridWidth:800},this.dataset=this.mockData(w)}mockData(o){let i=[];for(let n=0;n<o;n++){let l=2e3+Math.floor(Math.random()*10),d=Math.floor(Math.random()*11),_=Math.floor(Math.random()*29),y=Math.round(Math.random()*100);i[n]={id:n,title:`Task `+n,duration:Math.round(Math.random()*100)+``,percentComplete:y,start:new Date(l,d+1,_),finish:new Date(l+1,d+1,_),effortDriven:n%5===0}}return i}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let o=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[o](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=JE({type:e,selectors:[[`ng-component`]],decls:37,vars:3,consts:[[`slickgridHeader`,``],[`slickgridFooter`,``],[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example29.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`gridId`,`grid1`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(i,n){i&1&&(mi(0,`div`,2),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 29: Custom header & footer Templates
    `),mi(4,`span`,3),uD(5,`
      `),mi(6,`a`,4),uD(7,`
        `),xp(8,`span`,5),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,6),kp(`click`,function(){return n.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,7),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`

  `),mi(18,`div`,8),uD(19,`
    Basic Grid with templates for custom headers and footers
    `),mi(20,`ul`),uD(21,`
      `),mi(22,`li`),uD(23,`Pass in custom templates to be rendered at predefined header and footer destinations`),Pc(),uD(24,`
    `),Pc(),uD(25,`
  `),Pc(),uD(26,`

  `),mi(27,`angular-slickgrid`,9),kp(`onAngularGridCreated`,function(d){return n.angularGridReady(d.detail)}),uD(28,`
    `),Ip(29,G,4,0,`ng-template`,null,0,RD),uD(31,`

    `),Ip(32,F,3,0,`ng-template`,null,1,RD),uD(34,`
  `),Pc(),uD(35,`
`),Pc(),uD(36,`
`)),i&2&&(gv(27),Np(`columns`,n.columns)(`options`,n.gridOptions)(`dataset`,n.dataset))},dependencies:[dW,I],encapsulation:2})}}return e})();export{z as Example29Component};