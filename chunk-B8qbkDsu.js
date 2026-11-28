import{B as PA,Nn as mi,Pn as sD,Pt as vI,Ut as Ap,cn as Mp,in as Lc,jn as lv,mn as QE,wn as _p,yt as mW}from"./main-FTFAAJ3N.js";var _=(()=>{class g{constructor(){this.columns=[],this.hideSubTitle=!1,this.dataset=this.mockDataset(1e3)}angularGridReady(a){this.angularGrid=a,this.dataView=a.dataView,this.grid=a.slickGrid,this.gridService=a.gridService}ngOnInit(){this.columns=[{id:`delete`,field:`id`,excludeFromHeaderMenu:!0,formatter:PA.icon,params:{iconCssClass:`mdi mdi-trash-can pointer`},minWidth:30,maxWidth:30,onCellClick:(a,o)=>{console.log(o),confirm(`Are you sure?`)&&this.angularGrid.gridService.deleteItemById(o.dataContext.id)}},{id:`title`,name:`Title`,field:`title`,sortable:!0,editor:{model:vI.longText}},{id:`duration`,name:`Duration (days)`,field:`duration`,sortable:!0,type:`number`,editor:{model:vI.text},onCellChange:(a,o)=>{alert(`onCellChange directly attached to the column definition`),console.log(o)}},{id:`complete`,name:`% Complete`,field:`percentComplete`,formatter:PA.percentCompleteBar,type:`number`,editor:{model:vI.integer}},{id:`start`,name:`Start`,field:`start`,formatter:PA.dateIso,sortable:!0,type:`date`},{id:`finish`,name:`Finish`,field:`finish`,formatter:PA.dateIso,sortable:!0,type:`date`},{id:`effort-driven`,name:`Effort Driven`,field:`effortDriven`,formatter:PA.checkmarkMaterial,type:`number`,editor:{model:vI.checkbox}}],this.gridOptions={asyncEditorLoading:!1,autoResize:{container:`#demo-container`,rightPadding:10},editable:!0,enableColumnPicker:!0,enableCellNavigation:!0,enableSelection:!0}}mockDataset(a){let o=[];for(let n=0;n<a;n++){let r=2e3+Math.floor(Math.random()*10),l=Math.floor(Math.random()*11),m=Math.floor(Math.random()*29),u=Math.round(Math.random()*100);o[n]={id:n,title:`Task `+n,duration:Math.round(Math.random()*100)+``,percentComplete:u,percentCompleteNumber:u,start:new Date(r,l,m),finish:new Date(r,l+1,m),effortDriven:n%5===0}}return o}addNewItem(a){let o=this.createNewItem(1);this.angularGrid.gridService.addItem(o,{position:a})}createNewItem(a=1){let o=this.angularGrid.dataView.getItems(),n=0;o.forEach(p=>{p.id>n&&(n=p.id)});let r=n+a,l=2e3+Math.floor(Math.random()*10),m=Math.floor(Math.random()*11),u=Math.floor(Math.random()*29),b=Math.round(Math.random()*100);return{id:r,title:`Task `+r,duration:Math.round(Math.random()*100)+``,percentComplete:b,percentCompleteNumber:b,start:new Date(l,m,u),finish:new Date(l,m+2,u),effortDriven:!0}}highlighFifthRow(){this.scrollGridTop(),this.angularGrid.gridService.highlightRow(4,1500)}changeDurationBackgroundColor(){this.dataView.getItemMetadata=this.updateItemMetadataForDurationOver40(this.dataView.getItemMetadata),this.grid.invalidate()}updateItemMetadataForDurationOver40(a){return n=>{let r=this.dataView.getItem(n),l={cssClasses:``};return typeof a==`object`&&(l=a(n)),l&&r&&r.duration&&+r.duration>40&&(l.cssClasses=(l.cssClasses||``)+` duration-bg`),l}}updateSecondItem(){this.scrollGridTop();let a=this.angularGrid.gridService.getDataItemByRowNumber(1);a.duration=Math.round(Math.random()*100),this.angularGrid.gridService.updateItem(a)}scrollGridBottom(){this.angularGrid.slickGrid.navigateBottom()}scrollGridTop(){this.angularGrid.slickGrid.navigateTop()}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let a=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[a](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(o){return new(o||g)}}static{this.ɵcmp=QE({type:g,selectors:[[`ng-component`]],decls:120,vars:3,consts:[[`id`,`demo-container`,1,`container-fluid`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example11.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/add-update-highlight`,`target`,`_blank`],[`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/packages/common/src/styles/_variables.scss`,`target`,`_blank`],[`href`,`https://ghiscoding.gitbook.io/angular-slickgrid/grid-functionalities/dynamic-item-metadata`,`target`,`_blank`],[1,`col-sm-12`],[`role`,`group`,1,`btn-group`],[`data-test`,`scroll-top-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-down`,`mdi-rotate-180`],[`data-test`,`scroll-bottom-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-down`],[`data-test`,`add-new-item-top-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[`data-test`,`add-new-item-bottom-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[`data-test`,`update-second-item-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[`data-test`,`highlight-row5-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[`data-test`,`highlight-duration40-btn`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`btn-icon`,3,`click`],[`gridId`,`grid11`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(o,n){o&1&&(mi(0,`div`,0),sD(1,`
  `),mi(2,`h2`),sD(3,`
    Example 11: Add / Update / Highlight a Datagrid Item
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
    Add / Update / Hightlight an Item from the Datagrid (`),mi(20,`a`,7),sD(21,`Wiki docs`),Lc(),sD(22,`).
    `),mi(23,`ul`),sD(24,`
      `),mi(25,`li`)(26,`b`),sD(27,`Note:`),Lc(),sD(28,` this demo is `),mi(29,`b`),sD(30,`only`),Lc(),sD(31,` on the datagrid (client) side, you still need to deal with the backend yourself`),Lc(),sD(32,`
      `),mi(33,`li`),sD(34,`Adding an item, will always be showing as the 1st item in the grid because that is the best visual place to add it`),Lc(),sD(35,`
      `),mi(36,`li`),sD(37,`Add/Update an item requires a valid Slickgrid Selection Model, you have 2 choices to deal with this:`),Lc(),sD(38,`
      `),mi(39,`ul`),sD(40,`
        `),mi(41,`li`),sD(42,`You can enable "enableCheckboxSelector" or "enableSelection" to True`),Lc(),sD(43,`
      `),Lc(),sD(44,`
      `),mi(45,`li`),sD(46,`Click on any of the buttons below to test this out`),Lc(),sD(47,`
      `),mi(48,`li`),sD(49,`
        You can change the highlighted color & animation by changing the
        `),mi(50,`a`,8),sD(51,`SASS Variables`),Lc(),sD(52,`:
      `),Lc(),sD(53,`
      `),mi(54,`ul`),sD(55,`
        `),mi(56,`li`),sD(57,`"$row-highlight-background-color" or "$row-highlight-fade-animation"`),Lc(),sD(58,`
      `),Lc(),sD(59,`
      `),mi(60,`li`),sD(61,`You can also add CSS class(es) on the fly (or on page load) on rows with certain criteria, (e.g. click on last button)`),Lc(),sD(62,`
      `),mi(63,`ul`),sD(64,`
        `),mi(65,`li`),sD(66,`
          Example, click on button "Highlight Rows with Duration over 50" to see row styling changing.
          `),mi(67,`a`,9),sD(68,`Wiki doc`),Lc(),sD(69,`
        `),Lc(),sD(70,`
      `),Lc(),sD(71,`
    `),Lc(),sD(72,`
  `),Lc(),sD(73,`

  `),mi(74,`div`,10),sD(75,`
    `),mi(76,`span`),sD(77,`
      `),mi(78,`label`),sD(79,`Scroll: `),Lc(),sD(80,`
      `),mi(81,`div`,11),sD(82,`
        `),mi(83,`button`,12),Ap(`click`,function(){return n.scrollGridTop()}),sD(84,`
          `),Mp(85,`i`,13),sD(86,`
        `),Lc(),sD(87,`
        `),mi(88,`button`,14),Ap(`click`,function(){return n.scrollGridBottom()}),sD(89,`
          `),Mp(90,`i`,15),sD(91,`
        `),Lc(),sD(92,`
      `),Lc(),sD(93,`
      `),mi(94,`button`,16),Ap(`click`,function(){return n.addNewItem()}),sD(95,`
        Add New Mocked Item
      `),Lc(),sD(96,`
      `),mi(97,`button`,17),Ap(`click`,function(){return n.addNewItem(`bottom`)}),sD(98,`
        Add New Mocked Item (bottom)
      `),Lc(),sD(99,`
      `),mi(100,`button`,18),Ap(`click`,function(){return n.updateSecondItem()}),sD(101,`
        Update 2nd Row Item with Random Duration
      `),Lc(),sD(102,`
      `),mi(103,`button`,19),Ap(`click`,function(){return n.highlighFifthRow()}),sD(104,`
        Highlight 5th Row
      `),Lc(),sD(105,`
      `),mi(106,`button`,20),Ap(`click`,function(){return n.changeDurationBackgroundColor()}),sD(107,`
        Highlight Rows with Duration over 40
      `),Lc(),sD(108,`
    `),Lc(),sD(109,`
    `),Mp(110,`hr`),sD(111,`
  `),Lc(),sD(112,`

  `),mi(113,`div`,10),sD(114,`
    `),mi(115,`angular-slickgrid`,21),Ap(`onAngularGridCreated`,function(l){return n.angularGridReady(l.detail)}),sD(116,`
    `),Lc(),sD(117,`
  `),Lc(),sD(118,`
`),Lc(),sD(119,`
`)),o&2&&(lv(115),_p(`columns`,n.columns)(`options`,n.gridOptions)(`dataset`,n.dataset))},dependencies:[mW],styles:[`.duration-bg{background-color:#e9d4f1!important}
`],encapsulation:2})}}return g})();export{_ as Example11Component};