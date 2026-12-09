import{An as eh,Bn as oE,Hn as uD,In as kp,Mn as hD,Rn as mi,Vn as th,Wn as xp,Yt as CI,an as JE,at as eP,b as zt,c as Fn,dn as Np,f as Le,g as Sn,jn as gv,pn as Pc,rt as dW,sn as Kp,u as In,un as MI,v as bn,wn as _I,y as ot,zn as nE}from"./main-FY5BBAWE.js";function I(s,S){if(s&1&&(uD(0,`
          `),mi(1,`option`,17),uD(2),Pc(),uD(3,`
        `)),s&2){let a=S.$implicit;gv(),Np(`ngValue`,a),gv(),Kp(a.name)}}function O(s,S){if(s&1&&(uD(0,`
          `),mi(1,`option`,17),uD(2),Pc(),uD(3,`
        `)),s&2){let a=S.$implicit;gv(),Np(`ngValue`,a),gv(),Kp(a)}}var L=(()=>{class s{constructor(){this.columns=[],this.hideSubTitle=!1,this.operatorList=[`=`,`<`,`<=`,`>`,`>=`,`<>`,`StartsWith`,`EndsWith`],this.selectedOperator=`=`,this.searchValue=``}ngOnInit(){this.prepareGrid()}angularGridReady(a){this.angularGrid=a}prepareGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`},{id:`complete`,name:`% Complete`,field:`percentComplete`,formatter:eP.percentCompleteBar,sortable:!0,type:`number`},{id:`start`,name:`Start`,field:`start`,formatter:eP.dateIso,sortable:!0,type:`date`},{id:`finish`,name:`Finish`,field:`finish`,formatter:eP.dateIso,sortable:!0,type:`date`},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,formatter:eP.checkmarkMaterial,sortable:!0,type:`number`}],this.selectedColumn=this.columns[0],this.gridOptions={autoHeight:{stickyHeader:!0},autoResize:{container:`#demo-container`,rightPadding:10},enableFiltering:!0,showHeaderRow:!1,alwaysShowVerticalScroll:!1,enableColumnPicker:!0,enableCellNavigation:!0,enableSelection:!0};let a=[];for(let r=0;r<100;r++){let i=2e3+Math.floor(Math.random()*10),o=Math.floor(Math.random()*11),l=Math.floor(Math.random()*29),M=Math.round(Math.random()*100);a[r]={id:r,title:`Task `+r,duration:Math.round(Math.random()*100)+``,percentComplete:M,percentCompleteNumber:M,start:new Date(i,o,l),finish:new Date(i,o+1,l),effortDriven:r%5===0}}this.dataset=a}clearGridSearchInput(){this.searchValue=``,this.updateFilter()}updateFilter(){this.angularGrid.filterService.updateSingleFilter({columnId:`${this.selectedColumn.id||``}`,operator:this.selectedOperator,searchTerms:[this.searchValue||``]})}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let a=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[a](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(r){return new(r||s)}}static{this.ɵcmp=JE({type:s,selectors:[[`ng-component`]],decls:80,vars:6,consts:[[1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example21.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[1,`row`,`row-cols-lg-auto`,`g-1`,`align-items-center`],[1,`col`],[`for`,`columnSelect`],[`data-test`,`search-column-list`,`name`,`selectedColumn`,1,`form-select`,3,`ngModelChange`,`ngModel`],[`data-test`,`search-operator-list`,`name`,`selectedOperator`,1,`form-select`,3,`ngModelChange`,`ngModel`],[1,`input-group`],[`type`,`text`,`data-test`,`search-value-input`,`name`,`searchValue`,`placeholder`,`search value`,`autocomplete`,`off`,1,`form-control`,3,`input`,`ngModelChange`,`ngModel`],[`data-test`,`clear-search-value`,1,`btn`,`btn-outline-secondary`,`d-flex`,`align-items-center`,`pl-2`,`pr-2`,3,`click`],[1,`mdi`,`mdi-close`],[`gridId`,`grid21`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[3,`ngValue`]],template:function(r,i){r&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 21: Grid AutoHeight
    `),mi(4,`span`,1),uD(5,`
      `),mi(6,`a`,2),uD(7,`
        `),xp(8,`span`,3),uD(9,` code
      `),Pc(),uD(10,`
    `),Pc(),uD(11,`
    `),mi(12,`button`,4),kp(`click`,function(){return i.toggleSubTitle()}),uD(13,`
      `),xp(14,`span`,5),uD(15,`
    `),Pc(),uD(16,`
  `),Pc(),uD(17,`

  `),mi(18,`div`,6),uD(19,`
    The SlickGrid option "autoHeight" can be used if you wish to keep the full height of the grid without any scrolling
    `),mi(20,`ul`),uD(21,`
      `),mi(22,`li`),uD(23,`You define a fixed grid width via "gridWidth" in the View`),Pc(),uD(24,`
      `),mi(25,`li`),uD(26,`You can still use the "autoResize" for the width to be resized automatically (the height will never change in this case)`),Pc(),uD(27,`
      `),mi(28,`li`),uD(29,`
        This dataset has 100 rows, if you scroll down the page you can see the entire set is shown without any grid scrolling (though you
        might have browser scrolling)
      `),Pc(),uD(30,`
      `),mi(31,`li`),uD(32,`The "autoHeight.stickyHeader" option keeps the column headers visible at the top of the page while scrolling the page.`),Pc(),uD(33,`
    `),Pc(),uD(34,`
  `),Pc(),uD(35,`

  `),mi(36,`div`,7),uD(37,`
    `),mi(38,`div`,8),uD(39,`
      `),mi(40,`label`,9),uD(41,`Single Search:`),Pc(),uD(42,`
    `),Pc(),uD(43,`
    `),mi(44,`div`,8),uD(45,`
      `),mi(46,`select`,10),nE(),th(`ngModelChange`,function(l){return hD(i.selectedColumn,l)||(i.selectedColumn=l),l}),kp(`ngModelChange`,function(){return i.updateFilter()}),uD(47,`
        `),_I(48,I,4,2,null,null,CI),Pc(),uD(50,`
    `),Pc(),uD(51,`
    `),mi(52,`div`,8),uD(53,`
      `),mi(54,`select`,11),nE(),th(`ngModelChange`,function(l){return hD(i.selectedOperator,l)||(i.selectedOperator=l),l}),kp(`ngModelChange`,function(){return i.updateFilter()}),uD(55,`
        `),_I(56,O,4,2,null,null,CI),Pc(),uD(58,`
    `),Pc(),uD(59,`

    `),mi(60,`div`,8),uD(61,`
      `),mi(62,`div`,12),uD(63,`
        `),mi(64,`input`,13),nE(),kp(`input`,function(){return i.updateFilter()}),th(`ngModelChange`,function(l){return hD(i.searchValue,l)||(i.searchValue=l),l}),Pc(),uD(65,`
        `),mi(66,`button`,14),kp(`click`,function(){return i.clearGridSearchInput()}),uD(67,`
          `),xp(68,`span`,15),uD(69,`
        `),Pc(),uD(70,`
      `),Pc(),uD(71,`
    `),Pc(),uD(72,`
  `),Pc(),uD(73,`

  `),xp(74,`hr`),uD(75,`

  `),mi(76,`angular-slickgrid`,16),kp(`onAngularGridCreated`,function(l){return i.angularGridReady(l.detail)}),uD(77,`
  `),Pc(),uD(78,`
`),Pc(),uD(79,`
`)),r&2&&(gv(46),eh(`ngModel`,i.selectedColumn),oE(),gv(2),MI(i.columns),gv(6),eh(`ngModel`,i.selectedOperator),oE(),gv(2),MI(i.operatorList),gv(8),eh(`ngModel`,i.searchValue),oE(),gv(12),Np(`columns`,i.columns)(`options`,i.gridOptions)(`dataset`,i.dataset))},dependencies:[dW,Fn,In,Sn,Le,ot,bn,zt],styles:[`#grid21 .slick-header-column:last-child .slick-header-menu-button,#grid21 .slick-header-column:last-child .slick-resizable-handle,#grid21 .slick-header-column:last-child .slick-sort-indicator,#grid21 .slick-header-column:last-child .slick-sort-indicator-numbered{margin-right:18px}.duration-bg{background-color:#e9d4f1!important}
`],encapsulation:2})}}return s})();export{L as Example21Component};