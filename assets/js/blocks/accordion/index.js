(()=>{var{__:e}=window.wp.i18n,{useBlockProps:Lo,RichText:co,InspectorControls:Wo,PanelColorSettings:v}=window.wp.blockEditor,{SelectControl:so,RangeControl:Eo,ToggleControl:W,Button:H,Tooltip:E,__experimentalToggleGroupControl:ro,__experimentalToggleGroupControlOption:F,TabPanel:Fo}=window.wp.components,{useState:w,useEffect:po,useRef:Vo}=window.wp.element,{useBlockId:Go,animations:U,animationPreview:go}=digi.utils,{tabIcons:X}=digi.icons,{ResponsiveControl:R,DimensionControl:V,TypographyControl:bo,BoxShadowControl:qo,CustomTabPanel:Jo,TabPanelBody:S}=digi.components,Ko=({attributes:_,setAttributes:i,clientId:N})=>{let{id:l,anchor:A,visibility:g,customClasses:T,items:s,titleColor:B,titleHoverColor:I,titleActiveColor:j,backgroundColor:L,backgroundHoverColor:r,backgroundActiveColor:Y,contentColor:Z,contentHoverColor:G,borderColor:oo,borderHoverColor:q,borderRadius:z,borderWidth:O,borderStyle:D,boxShadow:k,boxShadowHover:b,padding:u,margin:h,titleTypography:a,contentTypography:c,iconPosition:J,iconColor:eo,iconHoverColor:K,iconActiveColor:to,iconSize:M,animation:d,allowMultipleOpen:io,iconType:Q}=_;Go(l,N,i);let[m,fo]=w(window.digi.responsiveState.activeDevice);po(()=>window.digi.responsiveState.subscribe(t=>{fo(t)}),[]);let[no,vo]=w(()=>{if(window.digi.uiState){let o=window.digi.uiState.getActiveTab(N);if(o)return o}return"options"}),[Zo,ko]=w("normal"),[oe,Co]=w("normal"),[ee,yo]=w("normal"),[te,$o]=w("normal"),[ie,xo]=w("normal"),wo=()=>{let o=[...s,{id:`item-${s.length+1}-${Date.now().toString(36)}`,title:e("New Accordion Item","digiblocks"),content:e("Add your content here.","digiblocks"),isOpen:!1}];i({items:o})},So=o=>{let t=[...s];t.splice(o,1),i({items:t})},To=(o,t)=>{let n=[...s];n[t].title=o,i({items:n})},Ho=(o,t)=>{let n=[...s];n[t].content=o,i({items:n})},_o=o=>{let t=[...s];io||t.forEach((n,x)=>{x!==o&&(t[x].isOpen=!1)}),t[o].isOpen=!t[o].isOpen,i({items:t})},No=o=>{if(o===0)return;let t=[...s],n=t[o];t[o]=t[o-1],t[o-1]=n,i({items:t})},Bo=o=>{if(o===s.length-1)return;let t=[...s],n=t[o];t[o]=t[o+1],t[o+1]=n,i({items:t})},Io=o=>{let t=s[o],n=Date.now(),x={...t,id:`accordion-item-${N.substr(0,8)}-${n}`,isOpen:!1},P=[...s];P.splice(o+1,0,x),i({items:P})},zo=[{label:e("None","digiblocks"),value:"none"},{label:e("Solid","digiblocks"),value:"solid"},{label:e("Dotted","digiblocks"),value:"dotted"},{label:e("Dashed","digiblocks"),value:"dashed"},{label:e("Double","digiblocks"),value:"double"},{label:e("Groove","digiblocks"),value:"groove"},{label:e("Inset","digiblocks"),value:"inset"},{label:e("Outset","digiblocks"),value:"outset"},{label:e("Ridge","digiblocks"),value:"ridge"}],Oo=[{label:e("None","digiblocks"),value:"none"},...Object.keys(U).map(o=>({label:o.replace(/-/g," ").replace(/\b\w/g,t=>t.toUpperCase()),value:o}))],lo=Vo(null);po(()=>{if(d&&d!=="none"){let o=setTimeout(()=>{go(l,d,U,lo)},100);return()=>clearTimeout(o)}},[d]);let Do=()=>{go(l,d,U,lo)},Mo=[{name:"options",title:e("Options","digiblocks"),icon:X.optionsIcon},{name:"style",title:e("Style","digiblocks"),icon:X.styleIcon},{name:"advanced",title:e("Advanced","digiblocks"),icon:X.advancedIcon}],Po=o=>{let t=M[m]||16;return Q==="plusMinus"?wp.element.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg"},wp.element.createElement("path",{d:o?"M19 13H5v-2h14v2z":"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"})):Q==="arrowUpDown"?wp.element.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg"},wp.element.createElement("path",{d:o?"M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z":"M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"})):null},Uo=()=>{let o=window.digi.responsiveState.activeDevice,t="";if(D&&D!=="none"){let f=O&&O[o]?O[o]:{top:1,right:1,bottom:1,left:1,unit:"px"},$=z&&z[o]?z[o]:{top:8,right:8,bottom:8,left:8,unit:"px"};t=`
                border-style: ${D};
                border-color: ${oo||"#e0e0e0"};
                border-width: ${f.top}${f.unit} ${f.right}${f.unit} ${f.bottom}${f.unit} ${f.left}${f.unit};
                border-radius: ${$.top}${$.unit} ${$.right}${$.unit} ${$.bottom}${$.unit} ${$.left}${$.unit};
            `}else t="border-style: none;";let n="box-shadow: none;";k&&k.enable&&(n=`box-shadow: ${k.position==="inset"?"inset ":""}${k.horizontal}px ${k.vertical}px ${k.blur}px ${k.spread}px ${k.color};`);let x="";b&&b.enable&&(x=`box-shadow: ${b.position==="inset"?"inset ":""}${b.horizontal}px ${b.vertical}px ${b.blur}px ${b.spread}px ${b.color};`);let P=`padding: ${u[o].top}${u[o].unit} ${u[o].right}${u[o].unit} ${u[o].bottom}${u[o].unit} ${u[o].left}${u[o].unit};`,jo=`margin: ${h[o].top}${h[o].unit} ${h[o].right}${h[o].unit} ${h[o].bottom}${h[o].unit} ${h[o].left}${h[o].unit};`,C="";a&&(a.fontFamily&&(C+=`font-family: ${a.fontFamily};`),a.fontSize&&a.fontSize[o]&&(C+=`font-size: ${a.fontSize[o]}${a.fontSizeUnit||"px"};`),a.fontWeight&&(C+=`font-weight: ${a.fontWeight};`),a.fontStyle&&(C+=`font-style: ${a.fontStyle};`),a.textTransform&&(C+=`text-transform: ${a.textTransform};`),a.textDecoration&&(C+=`text-decoration: ${a.textDecoration};`),a.lineHeight&&a.lineHeight[o]&&(C+=`line-height: ${a.lineHeight[o]}${a.lineHeightUnit||"em"};`),a.letterSpacing&&a.letterSpacing[o]&&(C+=`letter-spacing: ${a.letterSpacing[o]}${a.letterSpacingUnit||"px"};`));let y="";c&&(c.fontFamily&&(y+=`font-family: ${c.fontFamily};`),c.fontSize&&c.fontSize[o]&&(y+=`font-size: ${c.fontSize[o]}${c.fontSizeUnit||"px"};`),c.fontWeight&&(y+=`font-weight: ${c.fontWeight};`),c.fontStyle&&(y+=`font-style: ${c.fontStyle};`),c.textTransform&&(y+=`text-transform: ${c.textTransform};`),c.textDecoration&&(y+=`text-decoration: ${c.textDecoration};`),c.lineHeight&&c.lineHeight[o]&&(y+=`line-height: ${c.lineHeight[o]}${c.lineHeightUnit||"em"};`),c.letterSpacing&&c.letterSpacing[o]&&(y+=`letter-spacing: ${c.letterSpacing[o]}${c.letterSpacingUnit||"px"};`));let ao="";return d&&d!=="none"&&U[d]&&(ao=U[d].keyframes),`
            /* Accordion item */
            .${l} .digiblocks-accordion-item {
                overflow: hidden;
                background-color: ${L||"#ffffff"};
                ${t}
                ${n}
				${jo}
                transition: all 0.3s ease;
            }

			/* Hover effects */
            .${l} .digiblocks-accordion-item:hover {
                ${r?`background-color: ${r};`:""}
                ${q?`border-color: ${q};`:""}
				${b&&b.enable?x:""}
            }
            
            /* Accordion header */
            .${l} .digiblocks-accordion-header {
                position: relative;
                cursor: pointer;
                ${P}
                display: flex;
                align-items: center;
                justify-content: space-between;
				gap: .75rem;
                ${J==="left"?"flex-direction: row-reverse;":""}
                ${J==="left"?"justify-content: flex-end;":""}
                transition: background-color 0.3s ease;
            }
            
            /* Accordion title */
            .${l} .digiblocks-accordion-title {
                margin: 0;
                color: ${B};
                flex: 1;
                ${C}
                transition: color 0.3s ease;
            }
            
            /* Hover effects for title */
            .${l} .digiblocks-accordion-header:hover .digiblocks-accordion-title {
                ${I?`color: ${I};`:""}
            }
            
            /* Accordion title active state */
            .${l} .digiblocks-accordion-item.is-active .digiblocks-accordion-title {
                color: ${j||"#1e73be"};
            }
            
            /* Accordion icon */
            .${l} .digiblocks-accordion-icon {
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            /* SVG icon fill color */
            .${l} .digiblocks-accordion-icon svg {
                fill: ${eo};
                width: ${M[o]}px;
                height: ${M[o]}px;
                transition: transform 0.3s ease, fill 0.3s ease;
            }
            
            /* Hover effects for icon */
            .${l} .digiblocks-accordion-header:hover .digiblocks-accordion-icon svg {
                ${K?`fill: ${K};`:""}
            }
            
            /* Active icon color */
            .${l} .digiblocks-accordion-item.is-active .digiblocks-accordion-icon svg {
                fill: ${to||"#1e73be"};
            }
            
            /* Active header background */
            .${l} .digiblocks-accordion-item.is-active .digiblocks-accordion-header {
                background-color: ${Y||"#f7f7f7"};
            }
            
            /* Accordion content */
            .${l} .digiblocks-accordion-content {
                overflow: hidden;
                ${P}
                color: ${Z||"#666666"};
                ${y}
                transition: color 0.3s ease;
            }
            
            /* Hover effects for content */
            .${l} .digiblocks-accordion-item:hover .digiblocks-accordion-content {
                ${G?`color: ${G};`:""}
            }
            
            .${l} .digiblocks-accordion-content p:first-child {
                margin-top: 0;
            }
            
            .${l} .digiblocks-accordion-content p:last-child {
                margin-bottom: 0;
            }
            
            /* Item controls in editor */
			.${l} .digiblocks-accordion-item {
				position: relative;
			}

			.${l} .digiblocks-accordion-item-controls {
				display: flex;
				gap: 5px;
				position: absolute;
				right: 10px;
				top: 0;
				background-color: #fff;
				padding: 2px;
				border-radius: 3px;
				box-shadow: 0 1px 3px rgba(0,0,0,0.12);
				z-index: 10;
			}
            
            /* Animation keyframes */
            ${ao}

			/* Visibility Controls */
			${g.desktop?`
				@media (min-width: 992px) {
					.${l} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${g.tablet?`
				@media (min-width: 768px) and (max-width: 991px) {
					.${l} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${g.mobile?`
				@media (max-width: 767px) {
					.${l} {
						opacity: 0.5 !important;
					}
				}
			`:""}
        `},Ro=()=>{switch(no){case"options":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"components-panel__body is-opened"},wp.element.createElement(W,{label:e("Allow Multiple Open","digiblocks"),checked:io,onChange:o=>i({allowMultipleOpen:o}),help:e("If enabled, multiple accordion items can be open at the same time.","digiblocks"),__nextHasNoMarginBottom:!0}),wp.element.createElement(ro,{label:e("Icon Type","digiblocks"),value:Q,onChange:o=>i({iconType:o}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(F,{value:"plusMinus",label:e("Plus/Minus","digiblocks")}),wp.element.createElement(F,{value:"arrowUpDown",label:e("Up/Down","digiblocks")})),wp.element.createElement(ro,{label:e("Icon Position","digiblocks"),value:J,onChange:o=>i({iconPosition:o}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(F,{value:"left",label:e("Left","digiblocks")}),wp.element.createElement(F,{value:"right",label:e("Right","digiblocks")})),wp.element.createElement(R,{label:e("Icon Size","digiblocks")},wp.element.createElement(Eo,{value:M[m],onChange:o=>i({iconSize:{...M,[m]:o}}),min:12,max:48,step:1,__nextHasNoMarginBottom:!0,__next40pxDefaultSize:!0}))));case"style":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(S,{tab:"style",name:"colors",title:e("Colors","digiblocks"),initialOpen:!0},wp.element.createElement(Fo,{className:"digiblocks-control-tabs",activeClass:"active-tab",tabs:[{name:"normal",title:e("Normal","digiblocks"),className:"digiblocks-tab-1 normal"},{name:"hover",title:e("Hover","digiblocks"),className:"digiblocks-tab-2 hover"}],onSelect:o=>{ko(o),Co(o),yo(o),$o(o),xo(o)}},o=>o.name==="normal"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(v,{title:e("Title Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:B,onChange:t=>i({titleColor:t}),label:e("Title Color","digiblocks")},{value:j,onChange:t=>i({titleActiveColor:t}),label:e("Active Title Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Icon Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:eo,onChange:t=>i({iconColor:t}),label:e("Icon Color","digiblocks")},{value:to,onChange:t=>i({iconActiveColor:t}),label:e("Active Icon Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Background Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:L,onChange:t=>i({backgroundColor:t}),label:e("Background Color","digiblocks")},{value:Y,onChange:t=>i({backgroundActiveColor:t}),label:e("Active Background Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Content Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:Z,onChange:t=>i({contentColor:t}),label:e("Content Text Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Border Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:oo,onChange:t=>i({borderColor:t}),label:e("Border Color","digiblocks")}]})):wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(v,{title:e("Title Hover Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:I,onChange:t=>i({titleHoverColor:t}),label:e("Title Hover Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Icon Hover Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:K,onChange:t=>i({iconHoverColor:t}),label:e("Icon Hover Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Background Hover Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:r,onChange:t=>i({backgroundHoverColor:t}),label:e("Background Hover Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Content Hover Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:G,onChange:t=>i({contentHoverColor:t}),label:e("Content Hover Color","digiblocks")}]}),wp.element.createElement(v,{title:e("Border Hover Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:q,onChange:t=>i({borderHoverColor:t}),label:e("Border Hover Color","digiblocks")}]})))),wp.element.createElement(S,{tab:"style",name:"typo",title:e("Typography","digiblocks"),initialOpen:!1},wp.element.createElement(bo,{label:e("Title Typography","digiblocks"),value:a,onChange:o=>i({titleTypography:o}),defaults:{fontSize:{desktop:18,tablet:16,mobile:16},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}}),wp.element.createElement(bo,{label:e("Content Typography","digiblocks"),value:c,onChange:o=>i({contentTypography:o}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}})),wp.element.createElement(S,{tab:"style",name:"border",title:e("Border & Shadow","digiblocks"),initialOpen:!1},wp.element.createElement(so,{label:e("Border Style","digiblocks"),value:D,options:zo,onChange:o=>i({borderStyle:o}),__nextHasNoMarginBottom:!0,__next40pxDefaultSize:!0}),D!=="none"&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(R,{label:e("Border Width","digiblocks")},wp.element.createElement(V,{values:O[m],onChange:o=>i({borderWidth:{...O,[m]:o}})})),wp.element.createElement(R,{label:e("Border Radius","digiblocks")},wp.element.createElement(V,{values:z[m],onChange:o=>i({borderRadius:{...z,[m]:o}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]}))),wp.element.createElement(qo,{normalValue:k,hoverValue:b,onNormalChange:o=>i({boxShadow:o}),onHoverChange:o=>i({boxShadowHover:o})})),wp.element.createElement(S,{tab:"style",name:"spacing",title:e("Spacing","digiblocks"),initialOpen:!1},wp.element.createElement(R,{label:e("Padding","digiblocks")},wp.element.createElement(V,{values:u[m],onChange:o=>i({padding:{...u,[m]:o}})})),wp.element.createElement(R,{label:e("Margin","digiblocks")},wp.element.createElement(V,{values:h[m],onChange:o=>i({margin:{...h,[m]:o}})}))));case"advanced":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(S,{tab:"advanced",name:"animation",title:e("Animation","digiblocks"),initialOpen:!0},wp.element.createElement(so,{label:e("Animation","digiblocks"),value:d,options:Oo,onChange:o=>i({animation:o}),__nextHasNoMarginBottom:!0,__next40pxDefaultSize:!0}),d&&d!=="none"&&wp.element.createElement("div",{style:{marginTop:"10px"}},wp.element.createElement(H,{variant:"secondary",isSecondary:!0,onClick:Do,style:{width:"100%"}},e("Preview Animation","digiblocks")))),wp.element.createElement(S,{tab:"advanced",name:"visibility",title:e("Visibility","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control__help",style:{padding:"12px",backgroundColor:"#f0f6fc",border:"1px solid #c3ddfd",borderRadius:"4px",marginBottom:"16px"}},wp.element.createElement("strong",null,e("Editor Note:","digiblocks")),wp.element.createElement("br",null),e("Hidden elements appear with reduced opacity in the editor for easy editing. Visibility changes only take effect on the frontend.","digiblocks")),wp.element.createElement(W,{label:e("Hide on Desktop","digiblocks"),checked:g.desktop,onChange:o=>i({visibility:{...g,desktop:o}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(W,{label:e("Hide on Tablet","digiblocks"),checked:g.tablet,onChange:o=>i({visibility:{...g,tablet:o}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(W,{label:e("Hide on Mobile","digiblocks"),checked:g.mobile,onChange:o=>i({visibility:{...g,mobile:o}}),__nextHasNoMarginBottom:!0})),wp.element.createElement(S,{tab:"advanced",name:"additional",title:e("Additional","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control html-anchor-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"html-anchor"},e("HTML anchor","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"html-anchor",value:A||"",onChange:o=>i({anchor:o.target.value}),"aria-describedby":"html-anchor-help",autoCapitalize:"none",autoComplete:"off"})),wp.element.createElement("p",{id:"html-anchor-help",className:"components-base-control__help"},e(`Enter a word or two \u2014 without spaces \u2014 to make a unique web address just for this block, called an "anchor". Then, you'll be able to link directly to this section of your page.`,"digiblocks")," ",wp.element.createElement("a",{className:"components-external-link",href:"https://wordpress.org/documentation/article/page-jumps/",target:"_blank",rel:"external noreferrer noopener"},wp.element.createElement("span",{className:"components-external-link__contents"},e("Learn more about anchors","digiblocks")),wp.element.createElement("span",{className:"components-external-link__icon","aria-label":"(opens in a new tab)"},"\u2197")))),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"additional-css-classes"},e("Additional CSS class(es)","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"additional-css-classes",value:T||"",onChange:o=>i({customClasses:o.target.value}),"aria-describedby":"additional-css-classes-help",autoComplete:"off"})),wp.element.createElement("p",{id:"additional-css-classes-help",className:"components-base-control__help"},e("Separate multiple classes with spaces.","digiblocks")))));default:return null}},Ao=Lo({className:`digiblocks-accordion ${l} ${T||""}`,id:A||null});return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(Wo,null,wp.element.createElement(Jo,{tabs:Mo,activeTab:no,onSelect:o=>{requestAnimationFrame(()=>{vo(o)})}},Ro())),wp.element.createElement("style",{dangerouslySetInnerHTML:{__html:Uo()}}),wp.element.createElement("div",{...Ao},wp.element.createElement("div",{className:"digiblocks-accordion-wrapper"},s.map((o,t)=>wp.element.createElement("div",{key:o.id,className:`digiblocks-accordion-item ${o.isOpen?"is-active":""}`},wp.element.createElement("div",{className:"digiblocks-accordion-header",onClick:()=>_o(t)},wp.element.createElement(co,{tagName:"h4",className:"digiblocks-accordion-title",value:o.title,onChange:n=>To(n,t),placeholder:e("Accordion Title","digiblocks")}),wp.element.createElement("span",{className:"digiblocks-accordion-icon"},Po(o.isOpen))),wp.element.createElement("div",{className:"digiblocks-accordion-content",style:{display:o.isOpen?"block":"none"}},wp.element.createElement(co,{tagName:"div",value:o.content,onChange:n=>Ho(n,t),placeholder:e("Add your content here.","digiblocks")})),wp.element.createElement("div",{className:"digiblocks-accordion-item-controls"},wp.element.createElement(E,{text:e("Move Up","digiblocks")},wp.element.createElement(H,{className:"digiblocks-accordion-item-move-up",onClick:n=>{n.stopPropagation(),No(t)},icon:"arrow-up-alt2",disabled:t===0,isSmall:!0})),wp.element.createElement(E,{text:e("Move Down","digiblocks")},wp.element.createElement(H,{className:"digiblocks-accordion-item-move-down",onClick:n=>{n.stopPropagation(),Bo(t)},icon:"arrow-down-alt2",disabled:t===s.length-1,isSmall:!0})),wp.element.createElement(E,{text:e("Duplicate","digiblocks")},wp.element.createElement(H,{className:"digiblocks-accordion-item-duplicate",onClick:n=>{n.stopPropagation(),Io(t)},icon:"admin-page",isSmall:!0})),wp.element.createElement(E,{text:e("Remove","digiblocks")},wp.element.createElement(H,{className:"digiblocks-accordion-item-remove",onClick:n=>{n.stopPropagation(),So(t)},icon:"trash",isSmall:!0}))))),wp.element.createElement(H,{variant:"primary",icon:"plus",onClick:wo,style:{width:"100%",marginTop:"20px",justifyContent:"center"}},e("Add Accordion Item","digiblocks")))))},mo=Ko;var{useBlockProps:Qo,RichText:uo}=window.wp.blockEditor,Xo=({attributes:_})=>{let{id:i,anchor:N,customClasses:l,items:A,iconPosition:g,iconType:T,allowMultipleOpen:s,animation:B}=_,I=r=>T==="plusMinus"?wp.element.createElement("svg",{width:"24",height:"24",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg"},wp.element.createElement("path",{d:r?"M19 13H5v-2h14v2z":"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"})):T==="arrowUpDown"?wp.element.createElement("svg",{width:"24",height:"24",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg"},wp.element.createElement("path",{d:r?"M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z":"M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"})):null,j=["digiblocks-accordion",i,g==="left"?"icon-position-left":"icon-position-right",s?"allow-multiple-open":"single-open",B!=="none"?`animate-${B}`:"",l||""].filter(Boolean).join(" "),L=Qo.save({className:j,id:N||null,"data-icon-type":T});return wp.element.createElement("div",{...L},wp.element.createElement("div",{className:"digiblocks-accordion-wrapper"},A.map(r=>wp.element.createElement("div",{key:r.id,className:`digiblocks-accordion-item ${r.isOpen?"is-active":""}`,"data-item-id":r.id},wp.element.createElement("div",{className:"digiblocks-accordion-header"},wp.element.createElement(uo.Content,{tagName:"h4",className:"digiblocks-accordion-title",value:r.title}),wp.element.createElement("span",{className:"digiblocks-accordion-icon"},I(r.isOpen))),wp.element.createElement("div",{className:"digiblocks-accordion-content",style:{display:r.isOpen?"block":"none"}},wp.element.createElement(uo.Content,{tagName:"div",value:r.content}))))))},ho=Xo;var{__:p}=window.wp.i18n,{registerBlockType:Yo}=window.wp.blocks;Yo("digiblocks/accordion",{apiVersion:2,title:digiBlocksData.blocks.accordion.title,category:"digiblocks",icon:{src:()=>{let{viewbox:_,path:i}=digiBlocksData.blocks.accordion.icon;return wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:`0 0 ${_}`,className:"digiblocks-editor-icons"},wp.element.createElement("path",{d:i}))}},description:digiBlocksData.blocks.accordion.description,keywords:[p("accordion","digiblocks"),p("toggle","digiblocks"),p("collapse","digiblocks"),p("faq","digiblocks")],supports:{html:!1,className:!1,customClassName:!1,anchor:!1},attributes:{id:{type:"string",default:""},anchor:{type:"string",default:""},visibility:{type:"object",default:{desktop:!1,tablet:!1,mobile:!1}},customClasses:{type:"string",default:""},items:{type:"array",default:[{id:"item-1",title:p("Accordion Item 1","digiblocks"),content:p("Add your content here. Edit or remove this text inline or in the module Content settings.","digiblocks"),isOpen:!0},{id:"item-2",title:p("Accordion Item 2","digiblocks"),content:p("Add your content here. Edit or remove this text inline or in the module Content settings.","digiblocks"),isOpen:!1}]},titleColor:{type:"string",default:""},titleHoverColor:{type:"string",default:""},titleActiveColor:{type:"string",default:"#1e73be"},backgroundColor:{type:"string",default:"#ffffff"},backgroundHoverColor:{type:"string",default:""},backgroundActiveColor:{type:"string",default:"#f7f7f7"},contentColor:{type:"string",default:"#666666"},contentHoverColor:{type:"string",default:""},borderColor:{type:"string",default:"#e0e0e0"},borderHoverColor:{type:"string",default:""},borderRadius:{type:"object",default:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},borderWidth:{type:"object",default:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},borderStyle:{type:"string",default:"solid"},boxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},boxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},padding:{type:"object",default:{desktop:{top:20,right:20,bottom:20,left:20,unit:"px"},tablet:{top:15,right:15,bottom:15,left:15,unit:"px"},mobile:{top:10,right:10,bottom:10,left:10,unit:"px"}}},margin:{type:"object",default:{desktop:{top:0,right:0,bottom:30,left:0,unit:"px"},tablet:{top:0,right:0,bottom:25,left:0,unit:"px"},mobile:{top:0,right:0,bottom:20,left:0,unit:"px"}}},titleTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:18,tablet:16,mobile:16},fontSizeUnit:"px",fontWeight:"600",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},contentTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},iconPosition:{type:"string",default:"right"},iconColor:{type:"string",default:""},iconHoverColor:{type:"string",default:""},iconActiveColor:{type:"string",default:"#1e73be"},iconSize:{type:"object",default:{desktop:16,tablet:14,mobile:12}},animation:{type:"string",default:"none"},allowMultipleOpen:{type:"boolean",default:!1},iconType:{type:"string",default:"plusMinus"}},example:{attributes:{items:[{id:"item-1",title:p("Accordion Item 1","digiblocks"),content:p("This is some sample content for the accordion item.","digiblocks"),isOpen:!0},{id:"item-2",title:p("Accordion Item 2","digiblocks"),content:p("Click on an accordion item to see it expand.","digiblocks"),isOpen:!1}]}},edit:mo,save:ho});})();
