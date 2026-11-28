import{$t as Jp,B as PA,Dn as eE,In as uD,Nn as mi,Pn as sD,Ut as Ap,_n as TI,b as zt,c as Fn,cn as Mp,en as Jv,f as Le,g as Sn,hn as Qp,in as Lc,jn as lv,mn as QE,qt as DI,tn as Kp,u as In,v as bn,wn as _p,y as ot,yt as mW,zn as wI}from"./main-FTFAAJ3N.js";function I(s,S){if(s&1&&(sD(0,`
          `),mi(1,`option`,17),sD(2),Lc(),sD(3,`
        `)),s&2){let a=S.$implicit;lv(),_p(`ngValue`,a),lv(),Qp(a.name)}}function O(s,S){if(s&1&&(sD(0,`
          `),mi(1,`option`,17),sD(2),Lc(),sD(3,`
        `)),s&2){let a=S.$implicit;lv(),_p(`ngValue`,a),lv(),Qp(a)}}var L=(()=>{class s{constructor(){this.columns=[],this.hideSubTitle=!1,this.operatorList=[`=`,`<`,`<=`,`>`,`>=`,`<>`,`StartsWith`,`EndsWith`],this.selectedOperator=`=`,this.searchValue=``}ngOnInit(){this.prepareGrid()}angularGridReady(a){this.angularGrid=a}prepareGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`},{id:`complete`,name:`% Complete`,field:`percentComplete`,formatter:PA.percentCompleteBar,sortable:!0,type:`number`},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso,sortable:!0,type:`date`},{id:`finish`,name:`Finish`,field:`finish`,formatter:PA.dateIso,sortable:!0,type:`date`},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,formatter:PA.checkmarkMaterial,sortable:!0,type:`number`}],this.selectedColumn=this.columns[0],this.gridOptions={autoHeight:{stickyHeader:!0},autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,showHeaderRow:!1,alwaysShowVerticalScroll:!1,enableColumnPicker:!0,enableCellNavigation:!0,enableSelection:!0};let a=[];for(let r=0;r<100;r++){let i=2e3+Math.floor(Math.random()*10),o=Math.floor(Math.random()*11),l=Math.floor(Math.random()*29),M=Math.round(Math.random()*100);a[r]={id:r,title:`Task `+r,duration:Math.round(Math.random()*100)+``,percentComplete:M,percentCompleteNumber:M,start:new Date(i,o,l),finish:new Date(i,o+1,l),effortDriven:r%5===0}}this.dataset=a}clearGridSearchInput(){this.searchValue=``,this.updateFilter()}updateFilter(){this.angularGrid.filterService.updateSingleFilter({columnId:`${this.selectedColumn.id||``}`,operator:this.selectedOperator,searchTerms:[this.searchValue||``]})}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let a=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[a](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(r){return new(r||s)}}static{this.ɵcmp=QE({type:s,selectors:[[`ng-component`]],decls:80,vars:6,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example21.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`row`,`row-cols-lg-auto`,`g-1`,`align-items-center`],[1,`col`],[`for`,`columnSelect`],[`data-test`,`search-column-list`,`name`,`selectedColumn`,1,`form-select`,3,`ngModelChange`,`ngModel`],[`data-test`,`search-operator-list`,`name`,`selectedOperator`,1,`form-select`,3,`ngModelChange`,`ngModel`],[1,`input-group`],[`type`,`text`,`data-test`,`search-value-input`,`name`,`searchValue`,`placeholder`,`search value`,`autocomplete`,`off`,1,`form-control`,3,`input`,`ngModelChange`,`ngModel`],[`data-test`,`clear-search-value`,1,`btn`,`btn-outline-secondary`,`d-flex`,`align-items-center`,`pl-2`,`pr-2`,3,`click`],[1,`mdi`,`mdi-close`],[`gridId`,`grid21`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[3,`ngValue`]],template:function(r,i){r&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 21: Grid AutoHeight
    `),mi(4,`span`,1),sD(5,`
      `),mi(6,`a`,2),sD(7,`
        `),Mp(8,`span`,3),sD(9,` code
      `),Lc(),sD(10,`
    `),Lc(),sD(11,`
    `),mi(12,`button`,4),Ap(`click`,function(){return i.toggleSubTitle()}),sD(13,`
      `),Mp(14,`span`,5),sD(15,`
    `),Lc(),sD(16,`
  `),Lc(),sD(17,`

  `),mi(18,`div`,6),sD(19,`
    The SlickGrid option "autoHeight" can be used if you wish to keep the full height of the grid without any scrolling
    `),mi(20,`ul`),sD(21,`
      `),mi(22,`li`),sD(23,`You define a fixed grid width via "gridWidth" in the View`),Lc(),sD(24,`
      `),mi(25,`li`),sD(26,`You can still use the "autoResize" for the width to be resized automatically (the height will never change in this case)`),Lc(),sD(27,`
      `),mi(28,`li`),sD(29,`
        This dataset has 100 rows, if you scroll down the page you can see the entire set is shown without any grid scrolling (though you
        might have browser scrolling)
      `),Lc(),sD(30,`
      `),mi(31,`li`),sD(32,`The "autoHeight.stickyHeader" option keeps the column headers visible at the top of the page while scrolling the page.`),Lc(),sD(33,`
    `),Lc(),sD(34,`
  `),Lc(),sD(35,`

  `),mi(36,`div`,7),sD(37,`
    `),mi(38,`div`,8),sD(39,`
      `),mi(40,`label`,9),sD(41,`Single Search:`),Lc(),sD(42,`
    `),Lc(),sD(43,`
    `),mi(44,`div`,8),sD(45,`
      `),mi(46,`select`,10),Jv(),Jp(`ngModelChange`,function(l){return uD(i.selectedColumn,l)||(i.selectedColumn=l),l}),Ap(`ngModelChange`,function(){return i.updateFilter()}),sD(47,`
        `),TI(48,I,4,2,null,null,DI),Lc(),sD(50,`
    `),Lc(),sD(51,`
    `),mi(52,`div`,8),sD(53,`
      `),mi(54,`select`,11),Jv(),Jp(`ngModelChange`,function(l){return uD(i.selectedOperator,l)||(i.selectedOperator=l),l}),Ap(`ngModelChange`,function(){return i.updateFilter()}),sD(55,`
        `),TI(56,O,4,2,null,null,DI),Lc(),sD(58,`
    `),Lc(),sD(59,`

    `),mi(60,`div`,8),sD(61,`
      `),mi(62,`div`,12),sD(63,`
        `),mi(64,`input`,13),Jv(),Ap(`input`,function(){return i.updateFilter()}),Jp(`ngModelChange`,function(l){return uD(i.searchValue,l)||(i.searchValue=l),l}),Lc(),sD(65,`
        `),mi(66,`button`,14),Ap(`click`,function(){return i.clearGridSearchInput()}),sD(67,`
          `),Mp(68,`span`,15),sD(69,`
        `),Lc(),sD(70,`
      `),Lc(),sD(71,`
    `),Lc(),sD(72,`
  `),Lc(),sD(73,`

  `),Mp(74,`hr`),sD(75,`

  `),mi(76,`angular-slickgrid`,16),Ap(`onAngularGridCreated`,function(l){return i.angularGridReady(l.detail)}),sD(77,`
  `),Lc(),sD(78,`
`),Lc(),sD(79,`
`)),r&2&&(lv(46),Kp(`ngModel`,i.selectedColumn),eE(),lv(2),wI(i.columns),lv(6),Kp(`ngModel`,i.selectedOperator),eE(),lv(2),wI(i.operatorList),lv(8),Kp(`ngModel`,i.searchValue),eE(),lv(12),_p(`columns`,i.columns)(`options`,i.gridOptions)(`dataset`,i.dataset))},dependencies:[mW,Fn,In,Sn,Le,ot,bn,zt],styles:[`#grid21 .slick-header-column:last-child .slick-header-menu-button,#grid21 .slick-header-column:last-child .slick-resizable-handle,#grid21 .slick-header-column:last-child .slick-sort-indicator,#grid21 .slick-header-column:last-child .slick-sort-indicator-numbered{margin-right:18px}.duration-bg{background-color:#e9d4f1!important}
`],encapsulation:2})}}return s})();export{L as Example21Component};