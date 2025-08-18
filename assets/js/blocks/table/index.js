(()=>{var{__:o}=window.wp.i18n,{useBlockProps:Xe,RichText:ge,InspectorControls:Ye,PanelColorSettings:Z,BlockControls:Ze}=window.wp.blockEditor,{SelectControl:I,RangeControl:Ie,ToggleControl:O,Button:P,ToolbarGroup:Ne,ToolbarButton:j,BaseControl:ee,Popover:eo,__experimentalToggleGroupControl:q,__experimentalToggleGroupControlOption:w}=window.wp.components,{useState:J,useEffect:pe,useRef:oo}=window.wp.element,{useBlockId:lo,getDimensionCSS:fe,animations:Q,animationPreview:He}=digi.utils,{tabIcons:he}=digi.icons,{ResponsiveControl:ue,DimensionControl:ke,TypographyControl:me,BoxShadowControl:to,CustomTabPanel:io,TabPanelBody:B}=digi.components,ao=({attributes:W,setAttributes:a,clientId:X})=>{let{id:l,anchor:$,visibility:m,customClasses:A,tableData:n,hasHeader:_,hasFooter:h,tableBorderColor:N,tableBorderWidth:L,tableBorderStyle:v,cellPadding:U,tableBorderCollapse:y,headerBackgroundColor:p,headerTextColor:f,headingTypography:s,bodyBackgroundColor:S,altRowBackgroundColor:H,bodyTextColor:ve,textTypography:b,footerBackgroundColor:ye,footerTextColor:xe,contentTypography:g,borderRadius:le,boxShadow:z,boxShadowHover:C,margin:E,cellAlignment:we,headerAlignment:te,footerAlignment:$e,tablePreset:Me,responsiveMode:ie,animation:x,firstColHeader:G,cellControls:u}=W;lo(l,X,a);let[D,De]=J(window.digi.responsiveState.activeDevice),[so,co]=J(!1),[Be,Pe]=J(()=>{if(window.digi.uiState){let e=window.digi.uiState.getActiveTab(X);if(e)return e}return"options"}),[i,ae]=J({row:-1,col:-1}),[Le,ne]=J(!1);pe(()=>window.digi.responsiveState.subscribe(t=>{De(t)}),[]),pe(()=>{(!n||n.length===0)&&a({tableData:[["Header 1","Header 2","Header 3"],["Row 1, Cell 1","Row 1, Cell 2","Row 1, Cell 3"],["Row 2, Cell 1","Row 2, Cell 2","Row 2, Cell 3"]]}),u||a({cellControls:{}})},[n,u,a]);let Se=oo(null);pe(()=>{if(x&&x!=="none"){let e=setTimeout(()=>{He(l,x,Q,Se)},100);return()=>clearTimeout(e)}},[x]);let Ue=()=>{He(l,x,Q,Se)},Fe=[{label:o("Solid","digiblocks"),value:"solid"},{label:o("Dotted","digiblocks"),value:"dotted"},{label:o("Dashed","digiblocks"),value:"dashed"},{label:o("Double","digiblocks"),value:"double"},{label:o("None","digiblocks"),value:"none"}],Oe=[{label:o("Default","digiblocks"),value:"default"},{label:o("Striped","digiblocks"),value:"striped"},{label:o("Bordered","digiblocks"),value:"bordered"},{label:o("Borderless","digiblocks"),value:"borderless"},{label:o("Modern","digiblocks"),value:"modern"},{label:o("Minimal","digiblocks"),value:"minimal"}],je=[{label:o("None","digiblocks"),value:"none"},...Object.keys(Q).map(e=>({label:e.replace(/-/g," ").replace(/\b\w/g,t=>t.toUpperCase()),value:e}))],We=[{name:"options",title:o("Options","digiblocks"),icon:he.optionsIcon},{name:"style",title:o("Style","digiblocks"),icon:he.styleIcon},{name:"advanced",title:o("Advanced","digiblocks"),icon:he.advancedIcon}],K=e=>{if(!n||n.length===0)return;let t=[...n],r=t[0].length,c=Array(r).fill("");t.splice(e+1,0,c),a({tableData:t})},Ae=e=>{if(!n||n.length<=1)return;let t=[...n];t.splice(e,1),a({tableData:t})},V=e=>{if(!n||n.length===0)return;let t=n.map(r=>{let c=[...r];return c.splice(e+1,0,""),c});a({tableData:t})},Ee=e=>{if(!n||n[0].length<=1)return;let t=n.map(r=>{let c=[...r];return c.splice(e,1),c});a({tableData:t})},re=(e,t,r)=>{let c=[...n];c[t][r]=e,a({tableData:c})},se=(e,t)=>{ae({row:e,col:t})},Te=(e,t,r)=>{if(!u)return null;let c=`${e}-${t}`;return u[c]&&u[c][r]?u[c][r]:null},Y=(e,t,r,c)=>{let d=`${e}-${t}`,k={...u||{}};k[d]||(k[d]={}),k[d][r]=c,a({cellControls:k})},F=(e,t,r)=>{if(!u)return;let c=`${e}-${t}`,d={...u};d[c]&&d[c][r]&&(delete d[c][r],Object.keys(d[c]).length===0&&delete d[c],a({cellControls:d}))},Ge=e=>{let t={};switch(e){case"striped":t={tablePreset:e,tableBorderStyle:"solid",tableBorderWidth:1,tableBorderColor:"#dee2e6",tableBorderCollapse:"collapse",headerBackgroundColor:"#f8f9fa",headerTextColor:"#212529",bodyBackgroundColor:"#ffffff",altRowBackgroundColor:"#f2f2f2",bodyTextColor:"#212529"};break;case"bordered":t={tablePreset:e,tableBorderStyle:"solid",tableBorderWidth:2,tableBorderColor:"#dee2e6",tableBorderCollapse:"collapse",headerBackgroundColor:"#f8f9fa",headerTextColor:"#212529",bodyBackgroundColor:"#ffffff",altRowBackgroundColor:"",bodyTextColor:"#212529"};break;case"borderless":t={tablePreset:e,tableBorderStyle:"none",tableBorderWidth:0,tableBorderColor:"transparent",tableBorderCollapse:"collapse",headerBackgroundColor:"transparent",headerTextColor:"#212529",bodyBackgroundColor:"transparent",altRowBackgroundColor:"",bodyTextColor:"#212529"};break;case"modern":t={tablePreset:e,tableBorderStyle:"solid",tableBorderWidth:1,tableBorderColor:"#e0e0e0",tableBorderCollapse:"separate",headerBackgroundColor:"#4a6cf7",headerTextColor:"#ffffff",bodyBackgroundColor:"#ffffff",altRowBackgroundColor:"#f8f9fa",bodyTextColor:"#212529",boxShadow:{enable:!0,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:4,blur:15,spread:0,position:"outset"},borderRadius:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}};break;case"minimal":t={tablePreset:e,tableBorderStyle:"solid",tableBorderWidth:1,tableBorderColor:"#e0e0e0",tableBorderCollapse:"collapse",headerBackgroundColor:"#ffffff",headerTextColor:"#212529",bodyBackgroundColor:"#ffffff",altRowBackgroundColor:"",bodyTextColor:"#212529",boxShadow:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"},borderRadius:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}};break;default:t={tablePreset:"default",tableBorderStyle:"solid",tableBorderWidth:1,tableBorderColor:"#e0e0e0",tableBorderCollapse:"collapse",headerBackgroundColor:"#f8f9fa",headerTextColor:"#333333",bodyBackgroundColor:"#ffffff",altRowBackgroundColor:"",bodyTextColor:"#666666",boxShadow:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"},borderRadius:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}}}a(t)},Ke=()=>{let e=window.digi.responsiveState.activeDevice;if(!l)return"";let t=be=>{switch(be){case"left":return"flex-start";case"center":return"center";case"right":return"flex-end";default:return"flex-start"}},r="";v!=="none"?r=`
                border-style: ${v};
                border-width: ${L}px;
                border-color: ${N};
            `:r="border: none;";let c="box-shadow: none;";z&&z.enable&&(c=`box-shadow: ${z.position==="inset"?"inset ":""}${z.horizontal}px ${z.vertical}px ${z.blur}px ${z.spread}px ${z.color};`);let d="";C&&C.enable&&(d=`box-shadow: ${C.position==="inset"?"inset ":""}${C.horizontal}px ${C.vertical}px ${C.blur}px ${C.spread}px ${C.color};`);let k=`${fe(le,"border-radius",e)}`,de=`${fe(U,"padding",e)}`,Qe=`${fe(E,"margin",e)}`,T="";s&&(s.fontFamily&&(T+=`font-family: ${s.fontFamily};`),s.fontSize&&s.fontSize[e]&&(T+=`font-size: ${s.fontSize[e]}${s.fontSizeUnit||"px"};`),s.fontWeight&&(T+=`font-weight: ${s.fontWeight};`),s.fontStyle&&(T+=`font-style: ${s.fontStyle};`),s.textTransform&&(T+=`text-transform: ${s.textTransform};`),s.textDecoration&&(T+=`text-decoration: ${s.textDecoration};`),s.lineHeight&&s.lineHeight[e]&&(T+=`line-height: ${s.lineHeight[e]}${s.lineHeightUnit||"em"};`),s.letterSpacing&&s.letterSpacing[e]&&(T+=`letter-spacing: ${s.letterSpacing[e]}${s.letterSpacingUnit||"px"};`));let R="";b&&(b.fontFamily&&(R+=`font-family: ${b.fontFamily};`),b.fontSize&&b.fontSize[e]&&(R+=`font-size: ${b.fontSize[e]}${b.fontSizeUnit||"px"};`),b.fontWeight&&(R+=`font-weight: ${b.fontWeight};`),b.fontStyle&&(R+=`font-style: ${b.fontStyle};`),b.textTransform&&(R+=`text-transform: ${b.textTransform};`),b.textDecoration&&(R+=`text-decoration: ${b.textDecoration};`),b.lineHeight&&b.lineHeight[e]&&(R+=`line-height: ${b.lineHeight[e]}${b.lineHeightUnit||"em"};`),b.letterSpacing&&b.letterSpacing[e]&&(R+=`letter-spacing: ${b.letterSpacing[e]}${b.letterSpacingUnit||"px"};`));let M="";return g&&(g.fontFamily&&(M+=`font-family: ${g.fontFamily};`),g.fontSize&&g.fontSize[e]&&(M+=`font-size: ${g.fontSize[e]}${g.fontSizeUnit||"px"};`),g.fontWeight&&(M+=`font-weight: ${g.fontWeight};`),g.fontStyle&&(M+=`font-style: ${g.fontStyle};`),g.textTransform&&(M+=`text-transform: ${g.textTransform};`),g.textDecoration&&(M+=`text-decoration: ${g.textDecoration};`),g.lineHeight&&g.lineHeight[e]&&(M+=`line-height: ${g.lineHeight[e]}${g.lineHeightUnit||"em"};`),g.letterSpacing&&g.letterSpacing[e]&&(M+=`letter-spacing: ${g.letterSpacing[e]}${g.letterSpacingUnit||"px"};`)),`
            /* Table Block - ${l} */
            .${l} {
                ${Qe}
                ${c}
                ${k}
                width: 100%;
                transition: all 0.3s ease;
            }

			/* Hover effects */
            ${C&&C.enable?`
                .${l}:hover {
                    ${d}
                }
            `:""}
            
            /* Set up main table styles */
            .${l} .digiblocks-table {
                width: 100%;
                border-collapse: ${y};
                border-spacing: 0;
                color: ${ve};
                ${R}
                ${r}
                ${k}
            }
            
            /* Table header styles */
            .${l} .digiblocks-table thead th {
                background-color: ${p};
                color: ${f};
                ${T}
                ${de}
                vertical-align: middle;
                border: ${L}px ${v} ${N};
            }

            .${l} .digiblocks-table thead th .digiblocks-cell-content {
                justify-content: ${t(te)};
            }
            
            /* Table body styles */
            .${l} .digiblocks-table tbody td {
                background-color: ${S};
                ${de}
                vertical-align: middle;
                border: ${L}px ${v} ${N};
            }

            .${l} .digiblocks-table tbody td .digiblocks-cell-content {
                justify-content: ${t(we)};
            }
            
            /* First column styles if it's a header */
            ${G?`
            .${l} .digiblocks-table tbody td:first-child {
                background-color: ${p};
                color: ${f};
                ${T}
                font-weight: bold;
            }

            .${l} .digiblocks-table tbody td:first-child .digiblocks-cell-content {
                justify-content: ${t(te)};
            }
            `:""}
            
            /* Alternating row styles if enabled */
            ${H?`
            .${l} .digiblocks-table tbody tr:nth-child(even) td {
                background-color: ${H};
            }
            ${G?`
            .${l} .digiblocks-table tbody tr:nth-child(even) td:first-child {
                background-color: ${p};
            }
            `:""}
            `:""}
            
            /* Footer styles if enabled */
            ${h?`
            .${l} .digiblocks-table tfoot td {
                background-color: ${ye};
                color: ${xe};
                ${M}
                ${de}
                vertical-align: middle;
                border: ${L}px ${v} ${N};
            }

            .${l} .digiblocks-table tfoot td .digiblocks-cell-content {
                justify-content: ${t($e)};
            }
            `:""}
            
            /* Responsive styles */
            @media (max-width: 767px) {
                /* Stack mode */
                ${ie==="stack"?`
                .${l} {
					border-radius: 0;
					box-shadow: none;
                }

                .${l} .digiblocks-table {
                    border-collapse: collapse;
					border: 0;
					border-radius: 0;
                }
                
                .${l} .digiblocks-table thead,
                .${l} .digiblocks-table tfoot {
                    display: none;
                }

				.${l} .digiblocks-table tbody {
					display: flex;
					flex-direction: column;
					gap: 1rem;
				}
                
                .${l} .digiblocks-table tbody tr {
                    display: block;
                    border: ${L}px ${v} ${N};
					${c}
					transition: all 0.3s ease;
                }

				/* Hover effects */
				${C&&C.enable?`
				.${l} .digiblocks-table tbody tr:hover {
						${d}
					}
				`:""}
                
                .${l} .digiblocks-table tbody td {
                    display: flex;
                    justify-content: space-between;
					gap: 1rem;
                    text-align: right;
                    border-bottom: 1px solid ${N};
                    border-top: none;
                    border-left: none;
                    border-right: none;
                }
                
                .${l} .digiblocks-table tbody td::before {
                    content: attr(data-label);
                    font-weight: bold;
                    text-align: left;
                    flex: 1;
                }
                
                .${l} .digiblocks-table tbody td:last-child {
                    border-bottom: none;
                }
                
                ${G?`
                .${l} .digiblocks-table tbody td:first-child {
                    text-align: center;
                    background-color: ${p};
                    color: ${f};
                    justify-content: center;
                }
                
                .${l} .digiblocks-table tbody td:first-child::before {
                    content: '';
                    display: none;
                }
                `:""}
                `:""}
                
                /* Scroll mode */
                ${ie==="scroll"?`
                .${l} {
                    overflow-x: auto;
                }
                
                .${l} .digiblocks-table {
                    min-width: 600px; /* Ensure it's wider than most mobile screens */
                }
                `:""}
            }
            
            /* Cell content layout */
            .${l} .digiblocks-cell-content {
                display: flex;
                align-items: center;
                gap: 6px;
            }
            
            .${l} .digiblocks-cell-icon {
                flex-shrink: 0;
            }
            
            /* Cell control icons */
            .${l} .digiblocks-table .digiblocks-cell-icon {
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }
            
            .${l} .digiblocks-table .digiblocks-cell-check {
                color: #28a745;
            }
            
            .${l} .digiblocks-table .digiblocks-cell-warning {
                color: #dca236;
            }
            
            .${l} .digiblocks-table .digiblocks-cell-cross {
                color: #dc3545;
            }
            
            .${l} .digiblocks-table .digiblocks-cell-stars {
                color: #ffc107;
                display: inline-flex;
				gap: 5px;
            }
            
            /* Selected cell highlight */
            .${l} .digiblocks-table .digiblocks-selected-cell {
                position: relative;
                outline: 2px solid #4a6cf7;
                outline-offset: -2px;
                z-index: 1;
            }
            
            /* Cell Controls Toolbar */
            .${l} .digiblocks-cell-controls-toolbar {
                margin-bottom: 15px;
                padding: 12px;
                background-color: #f0f0f1;
                border-radius: 4px;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
            }
            
            .${l} .digiblocks-cell-controls-label {
                font-weight: bold;
            }

			.${l} .digiblocks-cell-controls-buttons .components-button-group {
                display: flex;
                align-items: center;
            }

			.${l} .digiblocks-cell-controls-buttons .digiblocks-cell-control-check-button {
                color: #28a745;
            }

			.${l} .digiblocks-cell-controls-buttons .digiblocks-cell-control-warning-button {
                color: #dca236;
            }

			.${l} .digiblocks-cell-controls-buttons .digiblocks-cell-control-cross-button {
                color: #dc3545;
            }

			.${l} .digiblocks-cell-controls-buttons .digiblocks-cell-control-rating-button {
                color: #ffc107;
            }

			.${l} .digiblocks-cell-controls-buttons .digiblocks-cell-control-remove-button {
                color: #fe5252;
            }
            
            .components-popover.digiblocks-cell-control-popover .components-popover__content {
				min-width: 200px;
				padding: 1rem;
			}
            
            .components-popover.digiblocks-cell-control-popover .components-popover__content h3 {
				font-size: 1rem;
				margin: 0 0 1rem;
			}

			.components-popover.digiblocks-cell-control-popover .components-button-group {
				display: flex;
			}

			.components-popover.digiblocks-cell-control-popover .components-button-group button {
				flex: 1;
			}
            
            /* Table instructions */
            .${l} .digiblocks-table-instructions {
                margin-bottom: 15px;
                font-style: italic;
                color: #555;
            }
            
            /* Editor controls */
            .${l} .digiblocks-table-controls {
                margin-top: 20px;
                margin-bottom: 10px;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 10px;
            }
            
            .${l} .digiblocks-row-controls,
            .${l} .digiblocks-col-controls {
                position: relative;
            }
            
            .${l} .digiblocks-cell-control-panel {
                position: absolute;
                top: 100%;
                left: 0;
                background: white;
                padding: 10px;
                border: 1px solid #ccc;
                border-radius: 4px;
                box-shadow: 0 2px 5px rgba(0,0,0,0.15);
                z-index: 100;
                width: 240px;
            }
            
            .${l} .digiblocks-cell-control-panel h3 {
                margin-top: 0;
                font-size: 14px;
                margin-bottom: 10px;
            }
            
            .${l} .digiblocks-control-buttons {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
                margin-top: 5px;
            }
            
            /* Table caption if any */
            .${l} .digiblocks-table-caption {
                text-align: center;
                margin-bottom: 10px;
                font-style: italic;
            }
            
            /* Animation CSS for the table */
            ${x&&x!=="none"&&Q[x]?Q[x].keyframes:""}

			/* Visibility Controls */
			${m.desktop?`
				@media (min-width: 992px) {
					.${l} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${m.tablet?`
				@media (min-width: 768px) and (max-width: 991px) {
					.${l} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${m.mobile?`
				@media (max-width: 767px) {
					.${l} {
						opacity: 0.5 !important;
					}
				}
			`:""}
        `},Ve=()=>i.row===-1||i.col===-1?null:wp.element.createElement("div",{className:"digiblocks-cell-controls-toolbar"},wp.element.createElement("div",{className:"digiblocks-cell-controls-label"},o("Selected Cell:","digiblocks")," Row ",i.row+1,", Column ",i.col+1),wp.element.createElement("div",{className:"digiblocks-cell-controls-buttons"},wp.element.createElement("div",{className:"components-button-group"},wp.element.createElement(P,{className:"digiblocks-cell-control-check-button",icon:()=>wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"})),label:o("Add Check","digiblocks"),onClick:()=>{F(i.row,i.col,"stars"),Y(i.row,i.col,"icon","check")}}),wp.element.createElement(P,{className:"digiblocks-cell-control-warning-button",icon:()=>wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24l0 112c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-112c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"})),label:o("Add Warning","digiblocks"),onClick:()=>{F(i.row,i.col,"stars"),Y(i.row,i.col,"icon","warning")}}),wp.element.createElement(P,{className:"digiblocks-cell-control-cross-button",icon:()=>wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"})),label:o("Add Cross","digiblocks"),onClick:()=>{F(i.row,i.col,"stars"),Y(i.row,i.col,"icon","cross")}}),wp.element.createElement(P,{className:"digiblocks-cell-control-rating-button",icon:()=>wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"16",height:"16",fill:"currentColor"},wp.element.createElement("path",{d:"M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327l4.898.696c.441.062.612.636.282.95l-3.522 3.356l.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"})),label:o("Add Rating","digiblocks"),onClick:()=>{F(i.row,i.col,"icon"),ne(!0)}}),Te(i.row,i.col,"icon")||Te(i.row,i.col,"stars")?wp.element.createElement(P,{className:"digiblocks-cell-control-remove-button",icon:()=>wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 448 512",width:"16",height:"16",fill:"currentColor"},wp.element.createElement("path",{d:"M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z"})),label:o("Remove Icons","digiblocks"),onClick:()=>{F(i.row,i.col,"icon"),F(i.row,i.col,"stars")}}):null),Le&&wp.element.createElement(eo,{className:"digiblocks-cell-control-popover",onClose:()=>ne(!1),position:"bottom center"},wp.element.createElement("div",{className:"digiblocks-rating-selector"},wp.element.createElement("h3",null,o("Select Rating","digiblocks")),wp.element.createElement(q,{isBlock:!0,onChange:e=>{Y(i.row,i.col,"stars",e.toString()),ne(!1)},__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},[1,2,3,4,5].map(e=>wp.element.createElement(w,{key:`star-${e}`,value:e,label:e.toString()}))))))),ce=(e,t)=>{if(!u)return null;let r=`${e}-${t}`;if(!u[r])return null;if(u[r].icon)switch(u[r].icon){case"check":return wp.element.createElement("span",{className:"digiblocks-cell-icon digiblocks-cell-check"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"})));case"warning":return wp.element.createElement("span",{className:"digiblocks-cell-icon digiblocks-cell-warning"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24l0 112c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-112c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"})));case"cross":return wp.element.createElement("span",{className:"digiblocks-cell-icon digiblocks-cell-cross"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"})));default:return null}if(u[r].stars){let c=parseInt(u[r].stars)||0,d=[];for(let k=0;k<5;k++)k<c?d.push(wp.element.createElement("span",{key:`star-${k}`,className:"digiblocks-cell-icon"},wp.element.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor"},wp.element.createElement("path",{d:"M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327l4.898.696c.441.062.612.636.282.95l-3.522 3.356l.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"})))):d.push(wp.element.createElement("span",{key:`star-empty-${k}`,className:"digiblocks-cell-icon"},wp.element.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",opacity:"0.5"},wp.element.createElement("path",{d:"M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256l4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73l3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L7.538.792c-.197-.39-.73-.39-.927 0L4.427 5.124l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73z"}))));return wp.element.createElement("div",{className:"digiblocks-cell-stars"},d)}return null},qe=()=>{switch(Be){case"options":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(B,{tab:"options",name:"general-settings",title:o("Table Structure","digiblocks"),initialOpen:!0},wp.element.createElement(O,{label:o("Enable Header Row","digiblocks"),checked:_,onChange:()=>a({hasHeader:!_}),help:o("Display the first row as table header.","digiblocks"),__nextHasNoMarginBottom:!0}),wp.element.createElement(O,{label:o("Enable Footer Row","digiblocks"),checked:h,onChange:()=>a({hasFooter:!h}),help:o("Display the last row as table footer.","digiblocks"),__nextHasNoMarginBottom:!0}),wp.element.createElement(O,{label:o("First Column as Header","digiblocks"),checked:G,onChange:()=>a({firstColHeader:!G}),help:o("Use the first column as a header column.","digiblocks"),__nextHasNoMarginBottom:!0})),wp.element.createElement(B,{tab:"options",name:"preset-settings",title:o("Table Presets","digiblocks"),initialOpen:!1},wp.element.createElement(I,{label:o("Table Style Preset","digiblocks"),value:Me,options:Oe,onChange:e=>Ge(e),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})),wp.element.createElement(B,{tab:"options",name:"responsive-settings",title:o("Responsive Settings","digiblocks"),initialOpen:!1},wp.element.createElement(ee,{label:o("Mobile Behavior","digiblocks"),__nextHasNoMarginBottom:!0},wp.element.createElement(q,{value:ie,onChange:e=>a({responsiveMode:e}),help:o("How the table should behave on small screens.","digiblocks"),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(w,{value:"stack",label:o("Stack","digiblocks"),"aria-label":o("Stack Behavior","digiblocks")}),wp.element.createElement(w,{value:"scroll",label:o("Scroll","digiblocks"),"aria-label":o("Scroll Behavior","digiblocks")})))));case"style":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(B,{tab:"style",name:"border-settings",title:o("Borders & Shadow","digiblocks"),initialOpen:!0},wp.element.createElement(I,{label:o("Border Style","digiblocks"),value:v,options:Fe,onChange:e=>a({tableBorderStyle:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),v!=="none"&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(Ie,{label:o("Border Width","digiblocks"),value:L,onChange:e=>a({tableBorderWidth:e}),min:1,max:10,step:1,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(Z,{title:o("Border Color","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:N,onChange:e=>a({tableBorderColor:e}),label:o("Border Color","digiblocks")}]})),wp.element.createElement(I,{label:o("Border Collapse","digiblocks"),value:y,options:[{label:o("Collapse","digiblocks"),value:"collapse"},{label:o("Separate","digiblocks"),value:"separate"}],onChange:e=>a({tableBorderCollapse:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(ue,{label:o("Border Radius","digiblocks")},wp.element.createElement(ke,{values:le[D],onChange:e=>a({borderRadius:{...le,[D]:e}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]})),wp.element.createElement(to,{label:o("Box Shadow","digiblocks"),normalValue:z,hoverValue:C,onNormalChange:e=>a({boxShadow:e}),onHoverChange:e=>a({boxShadowHover:e})})),wp.element.createElement(B,{tab:"style",name:"header-settings",title:o("Header Styles","digiblocks"),initialOpen:!1},wp.element.createElement(Z,{title:o("Header Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:p,onChange:e=>a({headerBackgroundColor:e}),label:o("Background Color","digiblocks")},{value:f,onChange:e=>a({headerTextColor:e}),label:o("Text Color","digiblocks")}]}),wp.element.createElement(me,{label:o("Header Typography","digiblocks"),value:s,onChange:e=>a({headingTypography:e}),defaults:{fontSize:{desktop:18,tablet:16,mobile:15},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}}),wp.element.createElement(ee,{label:o("Text Alignment","digiblocks"),__nextHasNoMarginBottom:!0},wp.element.createElement(q,{value:te,onChange:e=>a({headerAlignment:e}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(w,{value:"left",label:o("Left","digiblocks"),"aria-label":o("Left","digiblocks")}),wp.element.createElement(w,{value:"center",label:o("Center","digiblocks"),"aria-label":o("Center","digiblocks")}),wp.element.createElement(w,{value:"right",label:o("Right","digiblocks"),"aria-label":o("Right","digiblocks")})))),wp.element.createElement(B,{tab:"style",name:"body-settings",title:o("Body Styles","digiblocks"),initialOpen:!1},wp.element.createElement(Z,{title:o("Body Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:S,onChange:e=>a({bodyBackgroundColor:e}),label:o("Background Color","digiblocks")},{value:H,onChange:e=>a({altRowBackgroundColor:e}),label:o("Alternate Row Color","digiblocks")},{value:ve,onChange:e=>a({bodyTextColor:e}),label:o("Text Color","digiblocks")}]}),wp.element.createElement(me,{label:o("Body Typography","digiblocks"),value:b,onChange:e=>a({textTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}}),wp.element.createElement(ee,{label:o("Text Alignment","digiblocks"),__nextHasNoMarginBottom:!0},wp.element.createElement(q,{value:we,onChange:e=>a({cellAlignment:e}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(w,{value:"left",label:o("Left","digiblocks"),"aria-label":o("Left","digiblocks")}),wp.element.createElement(w,{value:"center",label:o("Center","digiblocks"),"aria-label":o("Center","digiblocks")}),wp.element.createElement(w,{value:"right",label:o("Right","digiblocks"),"aria-label":o("Right","digiblocks")})))),h&&wp.element.createElement(B,{tab:"style",name:"footer-settings",title:o("Footer Styles","digiblocks"),initialOpen:!1},wp.element.createElement(Z,{title:o("Footer Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:ye,onChange:e=>a({footerBackgroundColor:e}),label:o("Background Color","digiblocks")},{value:xe,onChange:e=>a({footerTextColor:e}),label:o("Text Color","digiblocks")}]}),wp.element.createElement(me,{label:o("Footer Typography","digiblocks"),value:g,onChange:e=>a({contentTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}}),wp.element.createElement(ee,{label:o("Text Alignment","digiblocks"),__nextHasNoMarginBottom:!0},wp.element.createElement(q,{value:$e,onChange:e=>a({footerAlignment:e}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(w,{value:"left",label:o("Left","digiblocks"),"aria-label":o("Left","digiblocks")}),wp.element.createElement(w,{value:"center",label:o("Center","digiblocks"),"aria-label":o("Center","digiblocks")}),wp.element.createElement(w,{value:"right",label:o("Right","digiblocks"),"aria-label":o("Right","digiblocks")})))),wp.element.createElement(B,{tab:"style",name:"spacing",title:o("Spacing","digiblocks"),initialOpen:!1},wp.element.createElement(ue,{label:o("Cell Padding","digiblocks")},wp.element.createElement(ke,{values:U&&U[D]?U[D]:{top:15,right:15,bottom:15,left:15,unit:"px"},onChange:e=>a({cellPadding:{...U,[D]:e}})})),wp.element.createElement(ue,{label:o("Margin","digiblocks")},wp.element.createElement(ke,{values:E&&E[D]?E[D]:{top:0,right:0,bottom:30,left:0,unit:"px"},onChange:e=>a({margin:{...E,[D]:e}})}))));case"advanced":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(B,{tab:"advanced",name:"animation",title:o("Animation","digiblocks"),initialOpen:!0},wp.element.createElement(I,{label:o("Animation Effect","digiblocks"),value:x,options:je,onChange:e=>a({animation:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),x&&x!=="none"&&wp.element.createElement("div",{style:{marginTop:"10px"}},wp.element.createElement(P,{variant:"secondary",isSecondary:!0,onClick:Ue,style:{width:"100%"}},o("Preview Animation","digiblocks")))),wp.element.createElement(B,{tab:"advanced",name:"visibility",title:o("Visibility","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control__help",style:{padding:"12px",backgroundColor:"#f0f6fc",border:"1px solid #c3ddfd",borderRadius:"4px",marginBottom:"16px"}},wp.element.createElement("strong",null,o("Editor Note:","digiblocks")),wp.element.createElement("br",null),o("Hidden elements appear with reduced opacity in the editor for easy editing. Visibility changes only take effect on the frontend.","digiblocks")),wp.element.createElement(O,{label:o("Hide on Desktop","digiblocks"),checked:m.desktop,onChange:e=>a({visibility:{...m,desktop:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(O,{label:o("Hide on Tablet","digiblocks"),checked:m.tablet,onChange:e=>a({visibility:{...m,tablet:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(O,{label:o("Hide on Mobile","digiblocks"),checked:m.mobile,onChange:e=>a({visibility:{...m,mobile:e}}),__nextHasNoMarginBottom:!0})),wp.element.createElement(B,{tab:"advanced",name:"additional",title:o("Additional","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control html-anchor-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"html-anchor"},o("HTML anchor","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"html-anchor",value:$||"",onChange:e=>a({anchor:e.target.value}),"aria-describedby":"html-anchor-help",autoCapitalize:"none",autoComplete:"off"})),wp.element.createElement("p",{id:"html-anchor-help",className:"components-base-control__help"},o(`Enter a word or two \u2014 without spaces \u2014 to make a unique web address just for this block, called an "anchor". Then, you'll be able to link directly to this section of your page.`,"digiblocks")," ",wp.element.createElement("a",{className:"components-external-link",href:"https://wordpress.org/documentation/article/page-jumps/",target:"_blank",rel:"external noreferrer noopener"},wp.element.createElement("span",{className:"components-external-link__contents"},o("Learn more about anchors","digiblocks")),wp.element.createElement("span",{className:"components-external-link__icon","aria-label":"(opens in a new tab)"},"\u2197")))),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"additional-css-classes"},o("Additional CSS class(es)","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"additional-css-classes",value:A||"",onChange:e=>a({customClasses:e.target.value}),"aria-describedby":"additional-css-classes-help",autoComplete:"off"})),wp.element.createElement("p",{id:"additional-css-classes-help",className:"components-base-control__help"},o("Separate multiple classes with spaces.","digiblocks")))));default:return null}},Je=()=>wp.element.createElement("table",{className:"digiblocks-table"},_&&n.length>0&&wp.element.createElement("thead",null,wp.element.createElement("tr",null,n[0].map((e,t)=>wp.element.createElement("th",{key:`header-${t}`,onClick:()=>se(0,t),className:i.row===0&&i.col===t?"digiblocks-selected-cell":""},wp.element.createElement("div",{className:"digiblocks-cell-content"},ce(0,t),wp.element.createElement(ge,{tagName:"span",value:e,onChange:r=>re(r,0,t),placeholder:o("Header text","digiblocks")})))))),wp.element.createElement("tbody",null,n.slice(_?1:0,h?n.length-1:n.length).map((e,t)=>{let r=_?t+1:t;return wp.element.createElement("tr",{key:`row-${r}`},e.map((c,d)=>wp.element.createElement("td",{key:`cell-${r}-${d}`,"data-label":_&&n[0]&&n[0][d]?n[0][d]:"",onClick:()=>se(r,d),className:i.row===r&&i.col===d?"digiblocks-selected-cell":""},wp.element.createElement("div",{className:"digiblocks-cell-content"},ce(r,d),wp.element.createElement(ge,{tagName:"span",value:c,onChange:k=>re(k,r,d),placeholder:o("Cell text","digiblocks")})))))})),h&&n.length>1&&wp.element.createElement("tfoot",null,wp.element.createElement("tr",null,n[n.length-1].map((e,t)=>wp.element.createElement("td",{key:`footer-${t}`,onClick:()=>se(n.length-1,t),className:i.row===n.length-1&&i.col===t?"digiblocks-selected-cell":""},wp.element.createElement("div",{className:"digiblocks-cell-content"},ce(n.length-1,t),wp.element.createElement(ge,{tagName:"span",value:e,onChange:r=>re(r,n.length-1,t),placeholder:o("Footer text","digiblocks")}))))))),_e=Xe({className:`digiblocks-table-block ${l} ${A||""}`,id:$||null});return!n||!Array.isArray(n)||n.length===0?wp.element.createElement("div",{..._e},wp.element.createElement("p",null,o("Initializing table...","digiblocks"))):wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(Ze,null,wp.element.createElement(Ne,null,wp.element.createElement(j,{icon:"table-row-before",label:o("Add Row Before","digiblocks"),onClick:()=>{i.row>=0?K(i.row-1):K(0)}}),wp.element.createElement(j,{icon:"table-row-after",label:o("Add Row After","digiblocks"),onClick:()=>{i.row>=0?K(i.row):K(n.length-1)}}),wp.element.createElement(j,{icon:"table-row-delete",label:o("Delete Row","digiblocks"),onClick:()=>{i.row>=0&&(Ae(i.row),ae({row:-1,col:-1}))},disabled:n.length<=1||i.row<0})),wp.element.createElement(Ne,null,wp.element.createElement(j,{icon:"table-col-before",label:o("Add Column Before","digiblocks"),onClick:()=>{i.col>=0?V(i.col-1):V(0)}}),wp.element.createElement(j,{icon:"table-col-after",label:o("Add Column After","digiblocks"),onClick:()=>{i.col>=0?V(i.col):V(n[0].length-1)}}),wp.element.createElement(j,{icon:"table-col-delete",label:o("Delete Column","digiblocks"),onClick:()=>{i.col>=0&&(Ee(i.col),ae({row:-1,col:-1}))},disabled:n[0].length<=1||i.col<0}))),wp.element.createElement(Ye,null,wp.element.createElement(io,{tabs:We,activeTab:Be,onSelect:Pe},qe())),wp.element.createElement("style",{dangerouslySetInnerHTML:{__html:Ke()}}),wp.element.createElement("div",{..._e},wp.element.createElement("div",{className:"digiblocks-table-instructions"},wp.element.createElement("p",null,o("Click on any cell to select it and add icons, checks, warnings, crosses, or star ratings.","digiblocks"))),i.row!==-1&&i.col!==-1&&Ve(),wp.element.createElement("div",{className:"digiblocks-table-container"},Je()),wp.element.createElement("div",{className:"digiblocks-table-controls"},wp.element.createElement("div",{className:"digiblocks-row-controls"},wp.element.createElement(P,{isPrimary:!0,icon:"plus",onClick:()=>K(n.length-1)},o("Add Row","digiblocks"))),wp.element.createElement("div",{className:"digiblocks-col-controls"},wp.element.createElement(P,{isPrimary:!0,icon:"plus",onClick:()=>V(n[0].length-1)},o("Add Column","digiblocks"))))))},ze=ao;var{__:go}=window.wp.i18n,{useBlockProps:po,RichText:Ce}=window.wp.blockEditor,no=({attributes:W})=>{let{id:a,anchor:X,customClasses:l,tableData:$,hasHeader:m,hasFooter:A,responsiveMode:n,animation:_,cellControls:h}=W,N=["digiblocks-table-block",a,`responsive-${n}`,_!=="none"?`animate-${_}`:"",l||""].filter(Boolean).join(" "),L=(y,p,f)=>{let s=`${y}-${p}`;return h[s]&&h[s][f]?h[s][f]:null},v=(y,p)=>{let f=`${y}-${p}`;if(!h[f])return null;if(h[f].icon)switch(h[f].icon){case"check":return wp.element.createElement("span",{className:"digiblocks-cell-icon digiblocks-cell-check"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"})));case"warning":return wp.element.createElement("span",{className:"digiblocks-cell-icon digiblocks-cell-warning"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24l0 112c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-112c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"})));case"cross":return wp.element.createElement("span",{className:"digiblocks-cell-icon digiblocks-cell-cross"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"20",height:"20",fill:"currentColor"},wp.element.createElement("path",{d:"M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"})));default:return null}if(h[f].stars){let s=parseInt(h[f].stars),S=[];for(let H=0;H<5;H++)H<s?S.push(wp.element.createElement("span",{key:`star-${H}`,className:"digiblocks-cell-icon"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor"},wp.element.createElement("path",{d:"M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327l4.898.696c.441.062.612.636.282.95l-3.522 3.356l.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"})))):S.push(wp.element.createElement("span",{key:`star-empty-${H}`,className:"digiblocks-cell-icon"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",opacity:"0.5"},wp.element.createElement("path",{d:"M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256l4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73l3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L7.538.792c-.197-.39-.73-.39-.927 0L4.427 5.124l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73z"}))));return wp.element.createElement("div",{className:"digiblocks-cell-stars"},S)}return null};return wp.element.createElement("div",{...{className:N,id:X||null}},wp.element.createElement("div",{className:"digiblocks-table-container"},wp.element.createElement("table",{className:"digiblocks-table"},m&&wp.element.createElement("thead",null,wp.element.createElement("tr",null,$[0].map((y,p)=>wp.element.createElement("th",{key:`header-${p}`},wp.element.createElement("div",{className:"digiblocks-cell-content"},v(0,p),wp.element.createElement(Ce.Content,{tagName:"span",value:y})))))),wp.element.createElement("tbody",null,$.slice(m?1:0,A?$.length-1:$.length).map((y,p)=>{let f=m?p+1:p;return wp.element.createElement("tr",{key:`row-${f}`},y.map((s,S)=>wp.element.createElement("td",{key:`cell-${f}-${S}`,"data-label":m?$[0][S]:""},wp.element.createElement("div",{className:"digiblocks-cell-content"},v(f,S),wp.element.createElement(Ce.Content,{tagName:"span",value:s})))))})),A&&wp.element.createElement("tfoot",null,wp.element.createElement("tr",null,$[$.length-1].map((y,p)=>wp.element.createElement("td",{key:`footer-${p}`},wp.element.createElement("div",{className:"digiblocks-cell-content"},v($.length-1,p),wp.element.createElement(Ce.Content,{tagName:"span",value:y})))))))))},Re=no;var{__:oe}=window.wp.i18n,{registerBlockType:ro}=window.wp.blocks;ro("digiblocks/table",{apiVersion:2,title:digiBlocksData.blocks.table.title,category:"digiblocks",icon:{src:()=>{let{viewbox:W,path:a}=digiBlocksData.blocks.table.icon;return wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:`0 0 ${W}`,className:"digiblocks-editor-icons"},wp.element.createElement("path",{d:a}))}},description:digiBlocksData.blocks.table.description,keywords:[oe("table","digiblocks"),oe("comparison","digiblocks"),oe("grid","digiblocks"),oe("cells","digiblocks")],supports:{html:!1,className:!1,customClassName:!1,anchor:!1},attributes:{id:{type:"string",default:""},anchor:{type:"string",default:""},visibility:{type:"object",default:{desktop:!1,tablet:!1,mobile:!1}},customClasses:{type:"string",default:""},tableData:{type:"array",default:[["Header 1","Header 2","Header 3"],["Cell 1,1","Cell 1,2","Cell 1,3"],["Cell 2,1","Cell 2,2","Cell 2,3"]]},hasHeader:{type:"boolean",default:!0},hasFooter:{type:"boolean",default:!1},tableBorderColor:{type:"string",default:"#e0e0e0"},tableBorderWidth:{type:"number",default:1},tableBorderStyle:{type:"string",default:"solid"},cellPadding:{type:"object",default:{desktop:{top:15,right:15,bottom:15,left:15,unit:"px"},tablet:{top:12,right:12,bottom:12,left:12,unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},tableBorderCollapse:{type:"string",default:"collapse"},headerBackgroundColor:{type:"string",default:"#f8f9fa"},headerTextColor:{type:"string",default:"#333333"},headingTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:18,tablet:16,mobile:15},fontSizeUnit:"px",fontWeight:"600",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},bodyBackgroundColor:{type:"string",default:"#ffffff"},altRowBackgroundColor:{type:"string",default:""},bodyTextColor:{type:"string",default:"#666666"},textTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},footerBackgroundColor:{type:"string",default:"#f8f9fa"},footerTextColor:{type:"string",default:"#333333"},contentTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"600",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},borderRadius:{type:"object",default:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},boxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:2,blur:10,spread:0,position:"outset"}},boxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:10,blur:25,spread:0,position:"outset"}},margin:{type:"object",default:{desktop:{top:0,right:0,bottom:30,left:0,unit:"px"},tablet:{top:0,right:0,bottom:25,left:0,unit:"px"},mobile:{top:0,right:0,bottom:20,left:0,unit:"px"}}},cellAlignment:{type:"string",default:"left"},headerAlignment:{type:"string",default:"left"},footerAlignment:{type:"string",default:"left"},tablePreset:{type:"string",default:"default"},responsiveMode:{type:"string",default:"stack"},animation:{type:"string",default:"none"},firstColHeader:{type:"boolean",default:!1},cellControls:{type:"object",default:{}}},example:{attributes:{tableData:[["Feature","Basic","Premium"],["Storage","10GB","1TB"],["Users","1","Unlimited"],["Support","Email","24/7 Phone"],["Price","$9.99","$29.99"]],hasHeader:!0,headerBackgroundColor:"#f8f9fa",bodyBackgroundColor:"#ffffff",altRowBackgroundColor:"#f9f9f9"}},edit:ze,save:Re});})();
