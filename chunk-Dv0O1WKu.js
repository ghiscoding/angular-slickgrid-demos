import{t as R}from"./chunk-Couf2zyc.js";import{Dn as bI,E as Ce,F as Pe,Fn as kI,Gn as r,Hn as uD,In as kp,Kn as s,Mt as uM,Nt as v,R as Qu,Rn as mi,Tn as au,Wn as xp,an as JE,at as eP,dn as Np,fn as OI,jn as gv,kn as cu,pn as Pc,rt as dW,yn as TI,yt as mk}from"./main-FY5BBAWE.js";function I(m,T){if(m&1){let t=OI();uD(0,`
        `),mi(1,`angular-slickgrid`,26),kp(`onAngularGridCreated`,function(i){au(t);let l=kI();return cu(l.modalGrid=i.detail)}),Pc(),uD(2,`
      `)}if(m&2){let t=kI();gv(),Np(`columns`,t.columns)(`options`,t.smallGridOptions)(`dataset`,t.modalDataset)}}function z(m,T){if(m&1){let t=OI();uD(0,`
        `),mi(1,`angular-slickgrid`,27),kp(`onAngularGridCreated`,function(i){au(t);let l=kI();return cu(l.popoverGrid=i.detail)}),Pc(),uD(2,`
      `)}if(m&2){let t=kI();gv(),Np(`columns`,t.columns)(`options`,t.smallGridOptions)(`dataset`,t.popoverDataset)}}var F=4e3;var O=(()=>{class m{constructor(){this.columns=[],this.dataset=[],this.modalDataset=this.loadData(50),this.popoverDataset=this.loadData(50),this.showModalGrid=!1,this.showPopoverGrid=!1,this.hideSubTitle=!1}angularGridReady(t){this.angularGrid=t}ngOnInit(){this.prepareGrid(),this.smallGridOptions=s(r({},this.gridOptions),{enableAutoResize:!1,gridHeight:400,gridWidth:800,externalResources:[]}),this.dataset=this.loadData(F)}prepareGrid(){this.columns=[{id:`title`,name:`Title`,field:`title`,sortable:!0,filterable:!0,minWidth:100,header:{menu:{commandItems:[{command:`sort-asc`,title:`Sort Ascending`,slotRenderer:t=>`
                  <div class="menu-item">
                    <i class="mdi mdi-sort-ascending menu-item-icon"></i>
                    <span class="menu-item-label">${t.title}</span>
                    <kbd class="key-hint">Alt+\u2191</kbd>
                  </div>
                `},{command:`sort-desc`,title:`Sort Descending`,slotRenderer:()=>{let t=v(`div`,{className:`menu-item`}),n=v(`i`,{className:`mdi mdi-sort-descending menu-item-icon`}),i=v(`span`,{className:`menu-item-label`,textContent:`Sort Descending`}),l=v(`kbd`,{className:`key-hint`,textContent:`Alt+↓`});return t.appendChild(n),t.appendChild(i),t.appendChild(l),t}}]}}},{id:`duration`,name:`Duration`,field:`duration`,sortable:!0,filterable:!0,minWidth:100,header:{menu:{commandItems:[{command:`sort-asc`,title:`Sort Ascending`,iconCssClass:`mdi mdi-sort-ascending`},{command:`sort-desc`,title:`Sort Descending`,iconCssClass:`mdi mdi-sort-descending`},{divider:!0,command:`divider-2`},{command:`column-resize-by-content`,title:`Resize by Content`,slotRenderer:()=>`
                  <div class="menu-item">
                    <i class="mdi mdi-arrow-expand-horizontal menu-item-icon"></i>
                    <span class="menu-item-label">Resize by Content</span>
                    <span class="key-hint danger">NEW</span>
                  </div>
                `},{divider:!0,command:`divider-1`},{command:`clear-filter`,iconCssClass:`mdi mdi-filter-remove-outline`,title:`Remove Filter`},{command:`clear-sort`,title:`Remove Sort`,slotRenderer:()=>`
                  <div class="menu-item">
                    <i class="mdi mdi-sort-variant-off menu-item-icon"></i>
                    <span class="menu-item-label">Remove Sort</span>
                    <span class="round-tag"></span>
                  </div>
                `},{command:`hide-column`,iconCssClass:`mdi mdi-close`,title:`Hide Column`},`divider`,{command:`footer-buttons`,title:`Footer Buttons`,cssClass:`slot-menu-container`,slotRenderer:()=>{let t=v(`div`,{className:`footer-buttons-container`}),n=v(`button`,{className:`footer-btn who-btn btn btn-outline-secondary btn-sm`,textContent:`Who am I?`}),i=v(`button`,{className:`footer-btn update-btn btn btn-outline-secondary btn-sm`,textContent:`Request Update`});return t.appendChild(n),t.appendChild(i),t},action:(t,n)=>{t.target.classList.contains(`who-btn`)?alert(`I am the "${n.column.name}" column`):t.target.classList.contains(`update-btn`)&&alert(`is it done yet?`),t.preventDefault()}}]}}},{id:`start`,name:`Start`,field:`start`,sortable:!0,formatter:eP.dateIso,filterable:!0,filter:{model:Qu.compoundDate},minWidth:100},{id:`finish`,name:`Finish`,field:`finish`,sortable:!0,formatter:eP.dateIso,filterable:!0,filter:{model:Qu.dateRange},minWidth:100},{id:`cost`,name:`Cost`,field:`cost`,width:90,sortable:!0,filterable:!0,formatter:eP.dollar,header:{menu:{commandListBuilder:t=>{let n=[`custom-action`,`custom-actions-divider`,`filter-column`];return[...t.filter(i=>i!==`divider`&&n.includes(i.command)),...t.filter(i=>i===`divider`||!n.includes(i.command))]},commandItems:[{command:`custom-action`,title:`Advanced Export`,slotRenderer:t=>{let n=v(`div`,{className:`menu-item`}),i=v(`div`,{className:`advanced-export-icon`,textContent:`📊`}),l=v(`span`,{textContent:t.title||``,style:{flex:`1`}}),s=v(`kbd`,{className:`key-hint`,textContent:`Ctrl+E`});return n.appendChild(i),n.appendChild(l),n.appendChild(s),n.addEventListener(`mouseover`,()=>{i.style.transform=`scale(1.15)`,i.style.background=`linear-gradient(135deg, #d8dcef 0%, #ffffff 100%)`,n.parentElement.style.backgroundColor=`#854685`,n.parentElement.title=`\u{1F4C8} Export timestamp: ${Pe(/* @__PURE__ */ new Date,`YYYY-MM-DD hh:mm:ss a`)}`,n.style.color=`white`,n.querySelector(`.key-hint`).style.color=`black`}),n.addEventListener(`mouseout`,()=>{i.style.transform=`scale(1)`,i.style.background=`linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,n.parentElement.style.backgroundColor=`white`,n.style.color=`black`,document.querySelector(`.export-timestamp`)?.remove()}),n},action:()=>{alert(`Custom export action triggered!`)}},{divider:!0,command:`custom-actions-divider`},{command:`filter-column`,title:`Filter Column`,slotRenderer:()=>`
                  <div class="menu-item">
                    <i class="mdi mdi-filter menu-item-icon"></i>
                    <span class="menu-item-label">Filter Column</span>
                    <span class="key-hint beta">BETA</span>
                  </div>
                `}]}}},{id:`percentComplete`,name:`% Complete`,field:`percentComplete`,sortable:!0,filterable:!0,type:`number`,filter:{model:Qu.slider,operator:`>=`},header:{menu:{commandItems:[{command:`recalc`,title:`Recalculate`,iconCssClass:`mdi mdi-refresh`,slotRenderer:()=>`
                  <div class="menu-item">
                    <div class="recalc-icon">%</div>
                    <span class="menu-item-label">Recalculate</span>
                  </div>
                `}]}}},{id:`action`,name:`Action`,field:`action`,width:70,minWidth:70,maxWidth:70,cssClass:`justify-center flex`,formatter:()=>`<div class="button-style action-btn"><span class="mdi mdi-chevron-down font-22px color-primary"></span></div>`,excludeFromExport:!0,cellMenu:{hideCloseButton:!1,commandTitle:`Cell Actions`,defaultMenuItemRenderer:t=>`
              <div class="menu-item">
                ${t.iconCssClass?`<i class="${t.iconCssClass}" style="margin-right: 10px; font-size: 18px;"></i>`:`<span style="width: 18px; margin-right: 10px;">◦</span>`}
                <span class="menu-item-label">${t.title}</span>
              </div>
            `,commandItems:[{command:`copy-cell`,title:`Copy Cell Value`,iconCssClass:`mdi mdi-content-copy`,action:(t,n)=>{console.log(`Copy cell value:`,n.dataContext[n.column.field]),alert(`Copied: ${n.dataContext[n.column.field]}`)}},`divider`,{command:`export-row`,title:`Export Row`,iconCssClass:`mdi mdi-download`,action:(t,n)=>{console.log(`Export row:`,n.dataContext),alert(`Export row #${n.dataContext.id}`)}},{command:`export`,title:`Export`,iconCssClass:`mdi mdi-download`,commandItems:[{command:`export-excel`,title:`Export as Excel`,iconCssClass:`mdi mdi-file-excel-outline text-success`,action:(t,n)=>{alert(`Export row #${n.dataContext.id} to Excel`)}},{command:`export-csv`,title:`Export as CSV`,iconCssClass:`mdi mdi-file-document-outline`,action:(t,n)=>{alert(`Export row #${n.dataContext.id} to CSV`)}},{command:`export-pdf`,title:`Export as PDF`,iconCssClass:`mdi mdi-file-pdf-outline text-red`,action:(t,n)=>{alert(`Export row #${n.dataContext.id} to PDF`)}}]},{divider:!0,command:``},{command:`edit-row`,title:`Edit Row`,slotRenderer:(t,n)=>`
                <div class="menu-item">
                    <div class="edit-cell-icon">\u270E</div>
                    <span class="menu-item-label">Edit Row #${n.dataContext.id}</span>
                </div>
              `,action:(t,n)=>{console.log(`Edit row:`,n.dataContext),alert(`Edit row #${n.dataContext.id}`)}},{command:`delete-row`,title:`Delete Row`,iconCssClass:`mdi mdi-delete text-danger`,action:(t,n)=>{let i=n.dataContext;confirm(`Do you really want to delete row (${n.row+1}) with "${i.title}"`)&&[this.angularGrid,this.modalGrid,this.popoverGrid].find(l=>l?.slickGrid===n.grid)?.gridService.deleteItemById(i.id)}}]}}],this.gridOptions={autoResize:{container:`#demo-container`},enableAutoResize:!0,enableCellNavigation:!0,enableFiltering:!0,enableSorting:!0,enableGrouping:!0,enableHeaderMenu:!0,headerMenu:{defaultMenuItemRenderer:t=>`
            <div class="menu-item">
              ${t.iconCssClass?`<i class="${t.iconCssClass} menu-item-icon"></i>`:``}
              <span class="menu-item-label">${t.title}</span>
            </div>
          `},enableCellMenu:!0,enableContextMenu:!0,contextMenu:{commandListBuilder:t=>[{command:`edit-cell`,title:`Edit Cell`,slotRenderer:n=>{let i=v(`div`,{className:`menu-item`}),l=v(`div`,{className:`edit-cell-icon`,textContent:`✎`}),s=v(`span`,{textContent:n.title||``,style:{flex:`1`}}),c=v(`kbd`,{className:`edit-cell`,textContent:`F2`});return i.appendChild(l),i.appendChild(s),i.appendChild(c),i.addEventListener(`mouseover`,()=>{l.style.transform=`rotate(15deg) scale(1.1)`,l.style.boxShadow=`0 2px 8px rgba(0,200,83,0.4)`}),i.addEventListener(`mouseout`,()=>{l.style.transform=`rotate(0deg) scale(1)`,l.style.boxShadow=`none`}),i},action:()=>alert(`Edit cell`)},...t,{divider:!0,command:``},{command:`export`,title:`Export`,iconCssClass:`mdi mdi-download`,commandItems:[{command:`export-excel`,title:`Export as Excel`,iconCssClass:`mdi mdi-file-excel-outline text-success`,action:()=>alert(`Export to Excel`)},{command:`export-csv`,title:`Export as CSV`,iconCssClass:`mdi mdi-file-document-outline`,action:()=>alert(`Export to CSV`)},{command:`export-pdf`,title:`Export as PDF`,iconCssClass:`mdi mdi-file-pdf-outline text-danger`,action:()=>alert(`Export to PDF`)}]},{divider:!0,command:``},{command:`delete-row`,title:`Delete Row`,iconCssClass:`mdi mdi-delete text-danger`,action:()=>alert(`Delete row`)},`divider`,{command:`footer-buttons`,title:`Footer Buttons`,cssClass:`slot-menu-container`,slotRenderer:(n,i)=>{let l=v(`div`,{className:`footer-buttons-container`}),s=v(`button`,{className:`footer-btn edit-btn btn btn-outline-secondary btn-sm`,textContent:`Edit`}),c=v(`button`,{className:`footer-btn delete-btn btn btn-outline-secondary btn-sm`,textContent:`Delete`});return s.addEventListener(`click`,u=>{u.stopPropagation(),alert(`Edit action for row #${i.dataContext.id}`)}),c.addEventListener(`click`,u=>{u.stopPropagation(),alert(`Delete action for row #${i.dataContext.id}`)}),l.appendChild(s),l.appendChild(c),l}}],defaultMenuItemRenderer:t=>`
            <div class="menu-item">
              ${t.iconCssClass?`<i class="${t.iconCssClass} menu-item-icon"></i>`:``}
              <span class="menu-item-label">${t.title}</span>
            </div>
          `},enableGridMenu:!0,gridMenu:{defaultMenuItemRenderer:t=>`
            <div class="menu-item">
              ${t.iconCssClass?`<i class="${t.iconCssClass} menu-item-icon"></i>`:``}
              <span class="menu-item-label">${t.title}</span>
            </div>
          `,commandListBuilder:t=>[...t,{divider:!0,command:``},{command:`export-excel`,title:`Export to Excel`,iconCssClass:`mdi mdi-file-excel-outline`,action:()=>alert(`Export to Excel`)},{command:`export-csv`,title:`Export to CSV`,iconCssClass:`mdi mdi-download`,slotRenderer:n=>`
              <div class="menu-item">
                <i class="${n.iconCssClass} menu-item-icon warn"></i>
                <span class="menu-item-label warn">${n.title}</span>
                <span class="key-hint warn">CUSTOM</span>
              </div>
            `,action:()=>alert(`Export to CSV`)},{command:`refresh-data`,title:`Refresh Data`,iconCssClass:`mdi mdi-refresh`,slotRenderer:n=>{let i=v(`div`,{className:`menu-item`}),l=v(`i`,{className:`${n.iconCssClass} menu-item-icon`}),s=v(`span`,{className:`menu-item-label`,textContent:n.title||``}),c=v(`kbd`,{className:`key-hint`,textContent:`F5`});return i.appendChild(l),i.appendChild(s),i.appendChild(c),i},action:()=>alert(`Refresh data`)}]},externalResources:[new R],customTooltip:{observeAllTooltips:!0}}}openGridInModal(){document.querySelector(`.grid51-dialog`)?.showModal(),this.showModalGrid=!0}openGridInPopover(){document.querySelector(`.grid51-popover`)?.showPopover(),this.showPopoverGrid=!0}closeModal(){document.querySelector(`.grid51-dialog`)?.close()}clearGrouping(){this.angularGrid?.dataView?.setGrouping([])}collapseAllGroups(){this.angularGrid?.dataView?.collapseAllGroups()}expandAllGroups(){this.angularGrid?.dataView?.expandAllGroups()}groupByDuration(){this.angularGrid?.slickGrid?.setSortColumns([{columnId:`duration`,sortAsc:!0}]),this.angularGrid?.dataView?.setGrouping({getter:`duration`,formatter:t=>`Duration: ${t.value} <span class="text-green">(${t.count} items)</span>`,comparer:(t,n)=>uM.numeric(t.value,n.value,Ce.asc),aggregators:[new mk.Avg(`percentComplete`),new mk.Sum(`cost`)],aggregateCollapsed:!1,lazyTotalsCalculation:!0}),this.angularGrid?.slickGrid?.invalidate()}loadData(t){let n=[];for(let i=0;i<t;i++){let l=Math.round(Math.random()*100),s=2e3+Math.floor(Math.random()*10),c=Math.floor(Math.random()*11),u=Math.floor(Math.random()*29),$=Math.round(Math.random()*100);n[i]={id:i,title:`Task `+i,duration:l,cost:Math.round(Math.random()*1e4)/100,percentComplete:$,start:new Date(s,c,u),finish:new Date(s,c+1,u)}}return n}toggleSubTitle(){this.hideSubTitle=!this.hideSubTitle;let t=this.hideSubTitle?`add`:`remove`;document.querySelector(`.subtitle`)?.classList[t](`hidden`),this.angularGrid.resizerService.resizeGrid(0)}static{this.ɵfac=function(n){return new(n||m)}}static{this.ɵcmp=JE({type:m,selectors:[[`ng-component`]],decls:113,vars:5,consts:[[1,`grid51-container`],[1,`float-end`],[`target`,`_blank`,`href`,`https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example51.component.ts`,2,`font-size`,`18px`],[1,`mdi`,`mdi-link-variant`],[`type`,`button`,`data-test`,`toggle-subtitle`,1,`ms-2`,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`title`,`Toggle example sub-title details`,1,`mdi`,`mdi-information-outline`],[1,`subtitle`,`alert`,`alert-light`],[1,`mb-2`],[1,`mdi`,`mdi-information-outline`],[1,`mt-2`],[1,`row`,`mb-2`],[1,`mb-1`],[`data-test`,`clear-grouping-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`collapse-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-collapse`],[`data-test`,`expand-all-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[1,`mdi`,`mdi-arrow-expand`],[`data-test`,`group-duration-sort-value-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,`btn-icon`,3,`click`],[`data-test`,`open-modal-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,3,`click`],[`data-test`,`open-popover-btn`,1,`btn`,`btn-outline-secondary`,`btn-sm`,3,`click`],[`gridId`,`grid51`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[`data-test`,`grid51-dialog`,1,`grid51-dialog`],[`data-test`,`close-modal-btn`,3,`click`],[1,`grid51-modal`],[`popover`,``,`data-test`,`grid51-popover`,1,`grid51-popover`],[1,`grid51-popover-grid`],[`gridId`,`grid51-modal`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`],[`gridId`,`grid51-popover`,3,`onAngularGridCreated`,`columns`,`options`,`dataset`]],template:function(n,i){n&1&&(mi(0,`div`,0),uD(1,`
  `),mi(2,`h2`),uD(3,`
    Example 51: Menus with Slots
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
    `),mi(20,`h5`,7),uD(21,`
      `),xp(22,`span`,8),uD(23,`
      `),mi(24,`strong`),uD(25,`Menu Slots Demo with Custom Renderer`),Pc(),uD(26,`
    `),Pc(),uD(27,`
    `),mi(28,`p`,7),uD(29,`
      Click on the menu buttons to see the new `),mi(30,`strong`),uD(31,`single slot functionality`),Pc(),uD(32,` working across all menu types (Header Menu, Cell
      Menu, Context Menu, Grid Menu):
    `),Pc(),uD(33,`
    `),mi(34,`p`,9),uD(35,`
      `),mi(36,`small`)(37,`strong`),uD(38,`Note:`),Pc(),uD(39,` The demo focuses on the custom rendering capability via `),mi(40,`code`),uD(41,`slotRenderer`),Pc(),uD(42,` and
        `),mi(43,`code`),uD(44,`defaultMenuItemRenderer`),Pc(),uD(45,`, which work across all menu plugins (SlickHeaderMenu, SlickCellMenu, SlickContextMenu,
        SlickGridMenu). Also note that the keyboard shortcuts displayed in the menus (e.g., `),mi(46,`code`),uD(47,`Alt+↑`),Pc(),uD(48,`, `),mi(49,`code`),uD(50,`F5`),Pc(),uD(51,`) are for
        demo purposes only and do not actually trigger any actions.
      `),Pc(),uD(52,`
    `),Pc(),uD(53,`
  `),Pc(),uD(54,`

  `),mi(55,`section`,10),uD(56,`
    `),mi(57,`div`,11),uD(58,`
      `),mi(59,`button`,12),kp(`click`,function(){return i.clearGrouping()}),uD(60,`
        `),mi(61,`span`),uD(62,`Clear grouping`),Pc(),uD(63,`
      `),Pc(),uD(64,`
      `),mi(65,`button`,13),kp(`click`,function(){return i.collapseAllGroups()}),uD(66,`
        `),xp(67,`span`,14),uD(68,`
        `),mi(69,`span`),uD(70,`Collapse all groups`),Pc(),uD(71,`
      `),Pc(),uD(72,`
      `),mi(73,`button`,15),kp(`click`,function(){return i.expandAllGroups()}),uD(74,`
        `),xp(75,`span`,16),uD(76,`
        `),mi(77,`span`),uD(78,`Expand all groups`),Pc(),uD(79,`
      `),Pc(),uD(80,`
      `),mi(81,`button`,17),kp(`click`,function(){return i.groupByDuration()}),uD(82,`
        Group by Duration
      `),Pc(),uD(83,`
      `),mi(84,`button`,18),kp(`click`,function(){return i.openGridInModal()}),uD(85,`Open grid in a modal`),Pc(),uD(86,`
      `),mi(87,`button`,19),kp(`click`,function(){return i.openGridInPopover()}),uD(88,`
        Open grid in a popover
      `),Pc(),uD(89,`
    `),Pc(),uD(90,`
  `),Pc(),uD(91,`

  `),mi(92,`angular-slickgrid`,20),kp(`onAngularGridCreated`,function(s){return i.angularGridReady(s.detail)}),uD(93,`
  `),Pc(),uD(94,`
  `),mi(95,`dialog`,21),uD(96,`
    `),mi(97,`button`,22),kp(`click`,function(){return i.closeModal()}),uD(98,`Close`),Pc(),uD(99,`
    `),mi(100,`div`,23),uD(101,`
      `),TI(102,I,3,3),Pc(),uD(103,`
  `),Pc(),uD(104,`
  `),mi(105,`div`,24),uD(106,`
    `),mi(107,`div`,25),uD(108,`
      `),TI(109,z,3,3),Pc(),uD(110,`
  `),Pc(),uD(111,`
`),Pc(),uD(112,`
`)),n&2&&(gv(92),Np(`columns`,i.columns)(`options`,i.gridOptions)(`dataset`,i.dataset),gv(10),bI(i.showModalGrid?102:-1),gv(7),bI(i.showPopoverGrid?109:-1))},dependencies:[dW],styles:[`.grid51-container{--%NS%slick-menu-item-height: 30px;--%NS%slick-menu-line-height: 30px;--%NS%slick-column-picker-item-height: 28px;--%NS%slick-column-picker-line-height: 28px;--%NS%slick-menu-item-border-radius: 4px;--%NS%slick-menu-item-hover-border: 1px solid #148dff;--%NS%slick-column-picker-item-hover-color: #fff;--%NS%slick-column-picker-item-border-radius: 4px;--%NS%slick-column-picker-item-hover-border: 1px solid #148dff;--%NS%slick-menu-item-hover-color: #fff;--%NS%slick-tooltip-background-color: #4c4c4c;--%NS%slick-tooltip-color: #fff;--%NS%slick-tooltip-font-size: 14px}.grid51-container .slick-cell-menu .slick-menu-item:hover:not(.slick-menu-item-disabled),.grid51-container .slick-context-menu .slick-menu-item:hover:not(.slick-menu-item-disabled),.grid51-container .slick-grid-menu .slick-menu-item:hover:not(.slick-menu-item-disabled),.grid51-container .slick-header-menu .slick-menu-item:hover:not(.slick-menu-item-disabled){color:#0a34b5}.grid51-container .slick-menu-footer{padding:4px 6px;border-top:1px solid #c0c0c0}body .slick-menu-item.slot-menu-container{--%NS%slick-menu-item-height: 40px;--%NS%slick-menu-item-hover-border: 1px solid transparent;--%NS%slick-menu-item-hover-color: transparent !important}body .slick-menu-item.slot-menu-container .footer-buttons-container{display:flex;justify-content:space-between;width:100%;gap:10px}body .slick-menu-item.slot-menu-container .footer-btn{flex:1;justify-content:center}.key-hint{background:#eee;border:1px solid #ccc;border-radius:2px;padding:2px 4px;font-size:10px;margin-left:10px;white-space:nowrap;display:inline-flex;align-items:center;height:20px}.key-hint.beta,.key-hint.danger,.key-hint.warn{color:#fff;font-size:8px;font-weight:700}.key-hint.beta{background:#44f;border:1px solid #5454ff}.key-hint.danger{background:#f44;border:1px solid #fb5a5a}.key-hint.warn{background:#ff9800;border:1px solid #fba321}kbd{background-color:#eee;color:#202020}.edit-cell{border:1px solid #ccc;border-radius:2px;padding:2px 4px;font-size:10px;margin-left:10px;display:inline-flex;align-items:center;height:18px}.export-timestamp{background-color:#4c4c4c;color:#fff;padding:8px;border-radius:4px;position:absolute;z-index:999999}.advanced-export-icon,.edit-cell-icon,.recalc-icon{width:20px;height:20px;border-radius:3px;display:flex;align-items:center;justify-content:center;margin-right:4px;transition:transform .2s;color:#fff;font-size:10px}.advanced-export-icon{background:linear-gradient(135deg,#667eea,#764ba2)}.edit-cell-icon{background:linear-gradient(135deg,#00c853,#64dd17)}.recalc-icon{background:linear-gradient(135deg,#c800a3,#a31189)}.round-tag{width:6px;height:6px;border-radius:50%;display:inline-block;background:#4f4;box-shadow:0 0 4px #4f4;margin-left:10px}.menu-item{display:flex;align-items:center;flex:1;justify-content:space-between}.menu-item .menu-item-label.warn{flex:1;color:#f09000}.menu-item-icon{margin-right:4px;font-size:18px}.menu-item-icon.warn{color:#ff9800}.menu-item-label{flex:1}
`],encapsulation:2})}}return m})();export{O as Example51Component};