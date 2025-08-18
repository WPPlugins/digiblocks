(()=>{var{__:o}=window.wp.i18n,{useBlockProps:no,RichText:he,InspectorControls:so,PanelColorSettings:M}=window.wp.blockEditor,{SelectControl:Q,RangeControl:ke,ToggleControl:Y,Button:U,TextControl:le,Tooltip:K,TabPanel:ve,__experimentalToggleGroupControl:vo,__experimentalToggleGroupControlOption:$o}=window.wp.components,{useState:ne,useEffect:se,useRef:co}=window.wp.element,{useBlockId:ro,getDimensionCSS:k,animations:G,animationPreview:$e}=digi.utils,{tabIcons:ce}=digi.icons,{ResponsiveControl:j,DimensionControl:X,TypographyControl:xe,BoxShadowControl:go,CustomTabPanel:bo,TabPanelBody:v}=digi.components,po=({attributes:E,setAttributes:a,clientId:B})=>{let{id:i,anchor:R,visibility:x,customClasses:Z,items:c,titleColor:L,titleHoverColor:p,titleActiveColor:u,backgroundColor:I,backgroundHoverColor:C,backgroundActiveColor:S,contentColor:J,contentBackgroundColor:N,borderColor:r,borderHoverColor:w,borderRadius:d,borderWidth:O,borderStyle:q,boxShadow:_,boxShadowHover:T,padding:y,margin:D,titleTypography:l,contentTypography:n,iconPosition:re,iconColor:de,iconHoverColor:ee,iconActiveColor:ge,iconSize:g,animation:h,allowMultipleOpen:oe,iconType:be,titleTag:Ce,questionPrefix:W,questionPrefixColor:ie,answerPrefix:V,answerPrefixColor:te,layout:A,itemsSpacing:P,schemaType:Se,schemaName:Ne}=E;ro(i,B,a);let[pe,_e]=ne(()=>{if(window.digi.uiState){let e=window.digi.uiState.getActiveTab(B);if(e)return e}return"options"}),[b,Te]=ne(window.digi.responsiveState.activeDevice),[ho,ko]=ne(!1);se(()=>window.digi.responsiveState.subscribe(t=>{Te(t)}),[]),se(()=>{if(c&&c.length>0){let e=c.map((t,s)=>t.id?t:{...t,id:`faq-item-${B.substr(0,8)}-${s}`});JSON.stringify(e)!==JSON.stringify(c)&&a({items:e})}},[B,c,a]);let me=co(null);se(()=>{if(h&&h!=="none"){let e=setTimeout(()=>{$e(i,h,G,me)},100);return()=>clearTimeout(e)}},[h]);let He=()=>{$e(i,h,G,me)},ze=[{label:o("Default","digiblocks"),value:"default"},{label:o("None","digiblocks"),value:"none"},{label:o("Solid","digiblocks"),value:"solid"},{label:o("Dotted","digiblocks"),value:"dotted"},{label:o("Dashed","digiblocks"),value:"dashed"},{label:o("Double","digiblocks"),value:"double"},{label:o("Groove","digiblocks"),value:"groove"},{label:o("Inset","digiblocks"),value:"inset"},{label:o("Outset","digiblocks"),value:"outset"},{label:o("Ridge","digiblocks"),value:"ridge"}],Be=[{label:o("None","digiblocks"),value:"none"},...Object.keys(G).map(e=>({label:e.replace(/-/g," ").replace(/\b\w/g,t=>t.toUpperCase()),value:e}))],Pe=[{label:o("Plus/Minus","digiblocks"),value:"plusMinus"},{label:o("Arrow","digiblocks"),value:"arrow"},{label:o("Chevron","digiblocks"),value:"chevron"},{label:o("Triangle","digiblocks"),value:"triangle"},{label:o("Circle Plus/Minus","digiblocks"),value:"circlePlusMinus"}],Me=[{label:o("Right","digiblocks"),value:"right"},{label:o("Left","digiblocks"),value:"left"}],Ie=[{label:o("H2","digiblocks"),value:"h2"},{label:o("H3","digiblocks"),value:"h3"},{label:o("H4","digiblocks"),value:"h4"},{label:o("H5","digiblocks"),value:"h5"},{label:o("H6","digiblocks"),value:"h6"},{label:o("p","digiblocks"),value:"p"},{label:o("div","digiblocks"),value:"div"}],Oe=[{label:o("Boxed","digiblocks"),value:"boxed"},{label:o("Classic","digiblocks"),value:"classic"},{label:o("Separated","digiblocks"),value:"separated"},{label:o("Minimalist","digiblocks"),value:"minimalist"},{label:o("Bordered","digiblocks"),value:"bordered"}],De=[{label:o("Default FAQ Schema","digiblocks"),value:"FAQPage"},{label:o("Q&A Schema","digiblocks"),value:"QAPage"}],Ae=[{name:"options",title:o("Options","digiblocks"),icon:ce.optionsIcon},{name:"style",title:o("Style","digiblocks"),icon:ce.styleIcon},{name:"advanced",title:o("Advanced","digiblocks"),icon:ce.advancedIcon}],fe=[{name:"normal",title:o("Normal","digiblocks"),className:"digiblocks-tab-1 normal"},{name:"hover",title:o("Hover","digiblocks"),className:"digiblocks-tab-2 hover"},{name:"active",title:o("Active","digiblocks"),className:"digiblocks-tab-3 active"}],Fe=()=>{let e=c.length,t={id:`faq-item-${B.substr(0,8)}-${e}`,title:o("New FAQ Question","digiblocks"),content:o("Add your answer here. Edit or remove this text inline or in the module Content settings.","digiblocks"),isOpen:!1};a({items:[...c,t]})},Qe=e=>{let t=[...c];t.splice(e,1),a({items:t})},Re=e=>{let t=c[e],s=Date.now(),m={...t,id:`faq-item-${B.substr(0,8)}-${s}`,isOpen:!1},f=[...c];f.splice(e+1,0,m),a({items:f})},Ue=e=>{if(e===0)return;let t=[...c],s=t[e];t.splice(e,1),t.splice(e-1,0,s),a({items:t})},je=e=>{if(e===c.length-1)return;let t=[...c],s=t[e];t.splice(e,1),t.splice(e+1,0,s),a({items:t})},Ee=e=>{let t=c.map((s,m)=>m===e?{...s,isOpen:!s.isOpen}:!oe&&m!==e&&s.isOpen?{...s,isOpen:!1}:s);a({items:t})},Le=(e,t)=>{let s=[...c];s[t].title=e,a({items:s})},We=(e,t)=>{let s=[...c];s[t].content=e,a({items:s})},Ve=(e,t=be)=>{switch(t){case"plusMinus":return e?wp.element.createElement("span",{className:"digiblocks-faq-icon-minus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M2 8a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11A.5.5 0 0 1 2 8Z"}))):wp.element.createElement("span",{className:"digiblocks-faq-icon-plus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2Z"})));case"arrow":return wp.element.createElement("span",{className:`digiblocks-faq-icon-arrow ${e?"is-open":""}`},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"})));case"chevron":return wp.element.createElement("span",{className:`digiblocks-faq-icon-chevron ${e?"is-open":""}`},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67z"})));case"triangle":return wp.element.createElement("span",{className:`digiblocks-faq-icon-triangle ${e?"is-open":""}`},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{d:"m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"})));case"circlePlusMinus":return e?wp.element.createElement("span",{className:"digiblocks-faq-icon-circle-minus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"}),wp.element.createElement("path",{d:"M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z"}))):wp.element.createElement("span",{className:"digiblocks-faq-icon-circle-plus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"}),wp.element.createElement("path",{d:"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"})));default:return e?wp.element.createElement("span",{className:"digiblocks-faq-icon-minus"},"\u2014"):wp.element.createElement("span",{className:"digiblocks-faq-icon-plus"},"+")}},Ge=()=>{let e=window.digi.responsiveState.activeDevice,t=P[e]!==void 0?P[e]:16,s="";q&&q!=="default"&&q!=="none"?s=`
				border-style: ${q};
				border-color: ${r||"#e0e0e0"};
				${k(O,"border-width",e)}
				${k(d,"border-radius",e)}
			`:s="border: none;";let m="box-shadow: none;";_&&_.enable&&(m=`box-shadow: ${_.position==="inset"?"inset ":""}${_.horizontal}px ${_.vertical}px ${_.blur}px ${_.spread}px ${_.color};`);let f=`${k(y,"padding",e)}`,H="";l&&(l.fontFamily&&(H+=`font-family: ${l.fontFamily};`),l.fontSize&&l.fontSize[e]&&(H+=`font-size: ${l.fontSize[e]}${l.fontSizeUnit||"px"};`),l.fontWeight&&(H+=`font-weight: ${l.fontWeight};`),l.fontStyle&&(H+=`font-style: ${l.fontStyle};`),l.textTransform&&(H+=`text-transform: ${l.textTransform};`),l.textDecoration&&(H+=`text-decoration: ${l.textDecoration};`),l.lineHeight&&l.lineHeight[e]&&(H+=`line-height: ${l.lineHeight[e]}${l.lineHeightUnit||"em"};`),l.letterSpacing&&l.letterSpacing[e]&&(H+=`letter-spacing: ${l.letterSpacing[e]}${l.letterSpacingUnit||"px"};`));let z="";n&&(n.fontFamily&&(z+=`font-family: ${n.fontFamily};`),n.fontSize&&n.fontSize[e]&&(z+=`font-size: ${n.fontSize[e]}${n.fontSizeUnit||"px"};`),n.fontWeight&&(z+=`font-weight: ${n.fontWeight};`),n.fontStyle&&(z+=`font-style: ${n.fontStyle};`),n.textTransform&&(z+=`text-transform: ${n.textTransform};`),n.textDecoration&&(z+=`text-decoration: ${n.textDecoration};`),n.lineHeight&&n.lineHeight[e]&&(z+=`line-height: ${n.lineHeight[e]}${n.lineHeightUnit||"em"};`),n.letterSpacing&&n.letterSpacing[e]&&(z+=`letter-spacing: ${n.letterSpacing[e]}${n.letterSpacingUnit||"px"};`));let ae="";T&&T.enable&&(ae=`box-shadow: ${T.position==="inset"?"inset ":""}${T.horizontal}px ${T.vertical}px ${T.blur}px ${T.spread}px ${T.color};`);let oo=`
			/* FAQ Block - ${i} */
			.${i} {
				${k(D,"margin",e)}
				width: 100%;
			}
			
			/* Base styles for questions and answers */
			.${i} .digiblocks-faq-question {
				cursor: pointer;
				-webkit-user-select: none;
				-moz-user-select: none;
				-ms-user-select: none;
				user-select: none;
				display: flex;
				align-items: center;
				${re==="left"?"flex-direction: row-reverse; justify-content: flex-end;":"justify-content: space-between;"}
			}
			
			.${i} .digiblocks-faq-question-text {
				color: ${L};
				${H}
				margin: 0;
				flex: 1;
				${W?"display: flex; align-items: center; gap: .5rem;":""}
				transition: color 0.3s ease;
			}
			
			.${i} .digiblocks-faq-question-prefix {
				${ie?`color: ${ie};`:""}
				font-weight: bold;
			}
			
			.${i} .digiblocks-faq-answer-prefix {
				${te?`color: ${te};`:""}
				font-weight: bold;
			}
			
			.${i} .digiblocks-faq-answer-content {
				display: flex;
				${V?"display: flex; gap: .5rem;":""}
				color: ${J};
				${z}
			}
			
			/* Handle answer display states */
			.${i} .digiblocks-faq-answer {
				overflow: hidden;
				display: none;
				transition: height 0.3s ease;
			}
			
			.${i} .digiblocks-faq-item.is-active .digiblocks-faq-answer {
				display: block;
			}
			
			/* Icon styles */
			.${i} .digiblocks-faq-question {
				gap: 15px;
			}

			.${i} .digiblocks-faq-question-icon {
				display: flex;
				align-items: center;
				justify-content: center;
				color: ${de};
				transition: all 0.3s ease;
				font-size: ${g[e]}px;
			}
			
			.${i} .digiblocks-faq-question-icon span {
				display: flex;
				align-items: center;
				justify-content: center;
			}
			
			.${i} .digiblocks-faq-question-icon svg {
				width: ${g[e]}px;
				height: ${g[e]}px;
				transition: transform 0.3s ease;
				fill: currentColor;
			}
			
			/* Rotate icons when active */
			.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question-icon .digiblocks-faq-icon-arrow,
			.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question-icon .digiblocks-faq-icon-chevron,
			.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question-icon .digiblocks-faq-icon-triangle {
				transform: rotate(180deg);
			}
			
			.${i} .digiblocks-faq-icon-arrow,
			.${i} .digiblocks-faq-icon-chevron,
			.${i} .digiblocks-faq-icon-triangle {
				display: inline-flex;
				transition: transform 0.3s ease;
			}
			
			/* Handle hover state */
			.${i} .digiblocks-faq-question:hover .digiblocks-faq-question-text {
				${p?`color: ${p};`:""}
			}
			
			.${i} .digiblocks-faq-question:hover .digiblocks-faq-question-icon {
				${ee?`color: ${ee};`:""}
			}
			
			/* Handle active state */
			.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question-text {
				color: ${u};
			}
			
			.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question-icon {
				color: ${ge};
			}

			/* Visibility Controls */
			${x.desktop?`
				@media (min-width: 992px) {
					.${i} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${x.tablet?`
				@media (min-width: 768px) and (max-width: 991px) {
					.${i} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${x.mobile?`
				@media (max-width: 767px) {
					.${i} {
						opacity: 0.5 !important;
					}
				}
			`:""}
		`,F="";switch(A){case"boxed":F=`
					.${i} .digiblocks-faq-item {
						${s}
						${m}
						background-color: ${I||"#ffffff"};
						transition: all 0.3s ease;
						margin-bottom: ${t}px;
					}
					
					.${i} .digiblocks-faq-item:hover {
						${ae}
						${C?`background-color: ${C};`:""}
						${w?`border-color: ${w};`:""}
					}
					
					.${i} .digiblocks-faq-question {
						${f}
					}
					
					.${i} .digiblocks-faq-answer {
						${f}
						border-top: 1px solid ${r||"#e0e0e0"};
						${N?`background-color: ${N};`:""}
					}
					
					.${i} .digiblocks-faq-item.is-active {
						${S?`background-color: ${S};`:""}
					}
				`;break;case"classic":F=`
					.${i} .digiblocks-faq-item {
						border: none;
						border-bottom: 1px solid ${r||"#e0e0e0"};
						background-color: transparent;
						margin-bottom: ${t}px;
						transition: all 0.3s ease;
					}
					
					.${i} .digiblocks-faq-question {
						${f}
					}
					
					.${i} .digiblocks-faq-answer {
						${k(y,"padding",e)}
						padding-top: 0;
					}
				`;break;case"separated":F=`
					.${i} .digiblocks-faq-item {
						margin-bottom: ${t}px;
						transition: all 0.3s ease;
					}
					
					.${i} .digiblocks-faq-question {
						${f}
						${s}
						${m}
						background-color: ${I||"#ffffff"};
					}
					
					.${i} .digiblocks-faq-question:hover {
						${p?`color: ${p};`:""}
						${C?`background-color: ${C};`:""}
						${w?`border-color: ${w};`:""}
						${ae}
					}
					
					.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question {
						${u?`color: ${u};`:""}
						${S?`background-color: ${S};`:""}
					}
					
					.${i} .digiblocks-faq-answer {
						${f}
						${N?`background-color: ${N};`:""}
						${s}
						border-top: none;
						border-top-left-radius: 0;
						border-top-right-radius: 0;
						border-bottom-left-radius: ${d&&d[e]?d[e].left+d[e].unit:"8px"};
						border-bottom-right-radius: ${d&&d[e]?d[e].right+d[e].unit:"8px"};
						margin-top: -1px;
					}
				`;break;case"minimalist":F=`
					.${i} .digiblocks-faq-item {
						margin-bottom: ${t}px;
						transition: all 0.3s ease;
						background-color: transparent;
					}
					
					.${i} .digiblocks-faq-question {
						${f}
						border-bottom: 2px solid ${r||"#e0e0e0"};
					}
					
					.${i} .digiblocks-faq-question:hover {
						${p?`color: ${p};`:""}
						border-color: ${p||w||"#cccccc"};
					}
					
					.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question {
						${u?`color: ${u};`:""}
						border-color: ${u||"#1e73be"};
					}
					
					.${i} .digiblocks-faq-answer {
						${k(y,"padding",e)}
					}
				`;break;case"bordered":F=`
					.${i} .digiblocks-faq-item {
						${s}
						background-color: transparent;
						margin-bottom: ${t}px;
						transition: all 0.3s ease;
						overflow: hidden;
					}
					
					.${i} .digiblocks-faq-item:hover {
						${w?`border-color: ${w};`:""}
					}
					
					.${i} .digiblocks-faq-question {
						${f}
						background-color: ${I||"#f8f9fa"};
					}
					
					.${i} .digiblocks-faq-question:hover {
						${p?`color: ${p};`:""}
						${C?`background-color: ${C};`:""}
					}
					
					.${i} .digiblocks-faq-item.is-active .digiblocks-faq-question {
						${u?`color: ${u};`:""}
						${S?`background-color: ${S};`:""}
					}
					
					.${i} .digiblocks-faq-answer {
						${f}
						${N?`background-color: ${N};`:""}
					}
					
					.${i} .digiblocks-faq-item.is-active {
						border-color: ${u||r||"#1e73be"};
					}
				`;break;default:F=`
					.${i} .digiblocks-faq-item {
						${s}
						${m}
						background-color: ${I||"#ffffff"};
						transition: all 0.3s ease;
						margin-bottom: ${t}px;
					}
					
					.${i} .digiblocks-faq-question {
						${f}
					}
					
					.${i} .digiblocks-faq-answer {
						${f}
						border-top: 1px solid #e0e0e0;
					}
				`}let io=`
			.${i} .digiblocks-faq-item {
				position: relative;
			}
			
			.${i} .digiblocks-faq-item-controls {
				display: flex;
				gap: 5px;
				position: absolute;
				right: 10px;
				top: -28px;
				background-color: #fff;
				padding: 2px;
				border-radius: 3px;
				box-shadow: 0 1px 3px rgba(0,0,0,0.12);
				z-index: 10;
			}
		
			/* Respect the is-active class for showing/hiding answers */
			.${i} .digiblocks-faq-answer {
				display: none;
				transition: height 0.3s ease;
			}
			
			.${i} .digiblocks-faq-item.is-active .digiblocks-faq-answer {
				display: block;
			}
			
			.${i} .digiblocks-faq-schema {
				margin-top: 15px;
			}
		`,to=`
			@media (max-width: 991px) {
				.${i} {
					${D.tablet?`${k(D,"margin","tablet")}`:""}
				}
				
				.${i} .digiblocks-faq-item {
					margin-bottom: ${P.tablet!==void 0?P.tablet:t}px;
				}
				
				.${i} .digiblocks-faq-question,
				.${i} .digiblocks-faq-answer {
					${y.tablet?`${k(y,"padding","tablet")}`:""}
				}
				
				${A==="minimalist"?`
				.${i} .digiblocks-faq-answer {
					${k(y,"padding","tablet")}
					padding-left: 0;
					padding-right: 0;
				}
				`:""}
				
				${g&&g.tablet?`
				.${i} .digiblocks-faq-question-icon {
					font-size: ${g.tablet}px;
				}
				
				.${i} .digiblocks-faq-question-icon svg {
					width: ${g.tablet}px;
					height: ${g.tablet}px;
				}
				`:""}
				
				${l&&l.fontSize&&l.fontSize.tablet?`
				.${i} .digiblocks-faq-question-text {
					font-size: ${l.fontSize.tablet}${l.fontSizeUnit||"px"};
					${l.lineHeight&&l.lineHeight.tablet?`line-height: ${l.lineHeight.tablet}${l.lineHeightUnit||"em"};`:""}
				}
				`:""}
				
				${n&&n.fontSize&&n.fontSize.tablet?`
				.${i} .digiblocks-faq-answer-content {
					font-size: ${n.fontSize.tablet}${n.fontSizeUnit||"px"};
					${n.lineHeight&&n.lineHeight.tablet?`line-height: ${n.lineHeight.tablet}${n.lineHeightUnit||"em"};`:""}
				}
				`:""}
			}
		`,ao=`
			@media (max-width: 767px) {
				.${i} {
					${D.mobile?`${k(D,"margin","mobile")}`:""}
				}
				
				.${i} .digiblocks-faq-item {
					margin-bottom: ${P.mobile!==void 0?P.mobile:t}px;
				}
				
				.${i} .digiblocks-faq-question,
				.${i} .digiblocks-faq-answer {
					${y.mobile?`${k(y,"padding","mobile")}`:""}
				}
				
				${A==="minimalist"?`
				.${i} .digiblocks-faq-answer {
					${k(y,"padding","mobile")}
					padding-left: 0;
					padding-right: 0;
				}
				`:""}
				
				${g&&g.mobile?`
				.${i} .digiblocks-faq-question-icon {
					font-size: ${g.mobile}px;
				}
				
				.${i} .digiblocks-faq-question-icon svg {
					width: ${g.mobile}px;
					height: ${g.mobile}px;
				}
				`:""}
				
				${l&&l.fontSize&&l.fontSize.mobile?`
				.${i} .digiblocks-faq-question-text {
					font-size: ${l.fontSize.mobile}${l.fontSizeUnit||"px"};
					${l.lineHeight&&l.lineHeight.mobile?`line-height: ${l.lineHeight.mobile}${l.lineHeightUnit||"em"};`:""}
				}
				`:""}
				
				${n&&n.fontSize&&n.fontSize.mobile?`
				.${i} .digiblocks-faq-answer-content {
					font-size: ${n.fontSize.mobile}${n.fontSizeUnit||"px"};
					${n.lineHeight&&n.lineHeight.mobile?`line-height: ${n.lineHeight.mobile}${n.lineHeightUnit||"em"};`:""}
				}
				`:""}
			}
		`,ue="";return h&&h!=="none"&&G[h]&&(ue=G[h].keyframes),`
			${oo}
			${F}
			${io}
			${to}
			${ao}
			${ue}
		`},Ze=e=>e==="normal"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Question Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:L,onChange:t=>a({titleColor:t}),label:o("Text Color","digiblocks")},{value:I,onChange:t=>a({backgroundColor:t}),label:o("Background Color","digiblocks")},{value:ie,onChange:t=>a({questionPrefixColor:t}),label:o("Prefix Color","digiblocks"),disableCustomColors:!W}]})):e==="hover"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Question Hover Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:p,onChange:t=>a({titleHoverColor:t}),label:o("Text Color","digiblocks")},{value:C,onChange:t=>a({backgroundHoverColor:t}),label:o("Background Color","digiblocks")}]})):e==="active"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Question Active Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:u,onChange:t=>a({titleActiveColor:t}),label:o("Text Color","digiblocks")},{value:S,onChange:t=>a({backgroundActiveColor:t}),label:o("Background Color","digiblocks")}]})):null,Je=e=>e==="normal"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Icon Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:de,onChange:t=>a({iconColor:t}),label:o("Icon Color","digiblocks")}]})):e==="hover"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Icon Hover Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:ee,onChange:t=>a({iconHoverColor:t}),label:o("Icon Color","digiblocks")}]})):e==="active"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Icon Active Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:ge,onChange:t=>a({iconActiveColor:t}),label:o("Icon Color","digiblocks")}]})):null,Ye=()=>wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Answer Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:J,onChange:e=>a({contentColor:e}),label:o("Text Color","digiblocks")},{value:N,onChange:e=>a({contentBackgroundColor:e}),label:o("Background Color","digiblocks")},{value:te,onChange:e=>a({answerPrefixColor:e}),label:o("Prefix Color","digiblocks"),disableCustomColors:!V}]})),Ke=()=>{switch(pe){case"options":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(v,{tab:"options",name:"content-settings",title:o("Items","digiblocks"),initialOpen:!0},wp.element.createElement(Y,{label:o("Allow Multiple Open","digiblocks"),checked:oe,onChange:()=>a({allowMultipleOpen:!oe}),help:o("When enabled, multiple FAQ items can be open at the same time.","digiblocks"),__nextHasNoMarginBottom:!0}),wp.element.createElement(Q,{label:o("Layout","digiblocks"),value:A,options:Oe,onChange:e=>a({layout:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{htmlFor:"question-prefix",className:"components-base-control__label"},o("Question Prefix","digiblocks")),wp.element.createElement(le,{id:"question-prefix",value:W||"",onChange:e=>a({questionPrefix:e}),placeholder:o("Example: Q:","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement("p",{className:"components-base-control__help"},o("Add a prefix to questions (e.g., 'Q:').","digiblocks")))),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{htmlFor:"answer-prefix",className:"components-base-control__label"},o("Answer Prefix","digiblocks")),wp.element.createElement(le,{id:"answer-prefix",value:V||"",onChange:e=>a({answerPrefix:e}),placeholder:o("Example: A:","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement("p",{className:"components-base-control__help"},o("Add a prefix to answers (e.g., 'A:').","digiblocks")))),wp.element.createElement(j,{label:o("Items Spacing","digiblocks")},wp.element.createElement(ke,{value:P[b],onChange:e=>a({itemsSpacing:{...P,[b]:e}}),min:0,max:100,step:1,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}))),wp.element.createElement(v,{tab:"options",name:"icon-settings",title:o("Icon Settings","digiblocks"),initialOpen:!1},wp.element.createElement(Q,{label:o("Icon Type","digiblocks"),value:be,options:Pe,onChange:e=>a({iconType:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(Q,{label:o("Icon Position","digiblocks"),value:re,options:Me,onChange:e=>a({iconPosition:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(j,{label:o("Icon Size","digiblocks")},wp.element.createElement(ke,{value:g[b],onChange:e=>a({iconSize:{...g,[b]:e}}),min:8,max:100,step:1,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}))),wp.element.createElement(v,{tab:"options",name:"schema-settings",title:o("SEO Schema","digiblocks"),initialOpen:!1},wp.element.createElement(Q,{label:o("Schema Type","digiblocks"),value:Se,options:De,onChange:e=>a({schemaType:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(le,{label:o("Schema Name","digiblocks"),value:Ne,onChange:e=>a({schemaName:e}),placeholder:o("Example: Product FAQ","digiblocks"),help:o("Name for your FAQ schema (e.g., Company FAQ, Product FAQ).","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})),wp.element.createElement(v,{tab:"options",name:"heading-settings",title:o("HTML Settings","digiblocks"),initialOpen:!1},wp.element.createElement(Q,{label:o("Question Tag","digiblocks"),value:Ce,options:Ie,onChange:e=>a({titleTag:e}),help:o("HTML tag for questions. Default is h3.","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})));case"style":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(v,{tab:"style",name:"question-styles",title:o("Question Styles","digiblocks"),initialOpen:!0},wp.element.createElement(ve,{className:"digiblocks-control-tabs",activeClass:"active-tab",tabs:fe},e=>Ze(e.name)),wp.element.createElement(xe,{label:o("Question Typography","digiblocks"),value:l,onChange:e=>a({titleTypography:e}),defaults:{fontSize:{desktop:18,tablet:16,mobile:15},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}})),wp.element.createElement(v,{tab:"style",name:"answer-styles",title:o("Answer Styles","digiblocks"),initialOpen:!1},Ye(),wp.element.createElement(xe,{label:o("Answer Typography","digiblocks"),value:n,onChange:e=>a({contentTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}})),wp.element.createElement(v,{tab:"style",name:"icon-styles",title:o("Icon Styles","digiblocks"),initialOpen:!1},wp.element.createElement(ve,{className:"digiblocks-control-tabs",activeClass:"active-tab",tabs:fe},e=>Je(e.name))),wp.element.createElement(v,{tab:"style",name:"border-box",title:o("Border & Shadow","digiblocks"),initialOpen:!1},A!=="classic"&&A!=="minimalist"&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(Q,{label:o("Border Style","digiblocks"),value:q||"default",options:ze,onChange:e=>{e!=="default"&&e!=="none"&&(q==="default"||q==="none"||!q)&&((!O||Object.keys(O).length===0)&&a({borderWidth:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:1,right:1,bottom:1,left:1,unit:"px"},mobile:{top:1,right:1,bottom:1,left:1,unit:"px"}}}),(!d||Object.keys(d).length===0)&&a({borderRadius:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:8,right:8,bottom:8,left:8,unit:"px"},mobile:{top:8,right:8,bottom:8,left:8,unit:"px"}}})),a({borderStyle:e})},__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),q&&q!=="default"&&q!=="none"&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(M,{title:o("Border Colors","digiblocks"),enableAlpha:!0,colorSettings:[{value:r,onChange:e=>a({borderColor:e}),label:o("Border Color","digiblocks")},{value:w,onChange:e=>a({borderHoverColor:e}),label:o("Border Hover Color","digiblocks")}]}),wp.element.createElement(j,{label:o("Border Width","digiblocks")},wp.element.createElement(X,{values:O&&O[b]?O[b]:{top:1,right:1,bottom:1,left:1,unit:"px"},onChange:e=>a({borderWidth:{...O,[b]:e}})})),wp.element.createElement(j,{label:o("Border Radius","digiblocks")},wp.element.createElement(X,{values:d&&d[b]?d[b]:{top:8,right:8,bottom:8,left:8,unit:"px"},onChange:e=>a({borderRadius:{...d,[b]:e}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]})))),wp.element.createElement(go,{normalValue:_,hoverValue:T,onNormalChange:e=>a({boxShadow:e}),onHoverChange:e=>a({boxShadowHover:e})})),wp.element.createElement(v,{tab:"style",name:"spacing",title:o("Spacing","digiblocks"),initialOpen:!1},wp.element.createElement(j,{label:o("Padding","digiblocks")},wp.element.createElement(X,{values:y[b],onChange:e=>a({padding:{...y,[b]:e}})})),wp.element.createElement(j,{label:o("Margin","digiblocks")},wp.element.createElement(X,{values:D[b],onChange:e=>a({margin:{...D,[b]:e}})}))));case"advanced":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(v,{tab:"advanced",name:"animation",title:o("Animation","digiblocks"),initialOpen:!0},wp.element.createElement(Q,{label:o("Animation Effect","digiblocks"),value:h,options:Be,onChange:e=>a({animation:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),h&&h!=="none"&&wp.element.createElement("div",{style:{marginTop:"10px"}},wp.element.createElement(U,{variant:"secondary",isSecondary:!0,onClick:He,style:{width:"100%"}},o("Preview Animation","digiblocks")))),wp.element.createElement(v,{tab:"advanced",name:"visibility",title:o("Visibility","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control__help",style:{padding:"12px",backgroundColor:"#f0f6fc",border:"1px solid #c3ddfd",borderRadius:"4px",marginBottom:"16px"}},wp.element.createElement("strong",null,o("Editor Note:","digiblocks")),wp.element.createElement("br",null),o("Hidden elements appear with reduced opacity in the editor for easy editing. Visibility changes only take effect on the frontend.","digiblocks")),wp.element.createElement(Y,{label:o("Hide on Desktop","digiblocks"),checked:x.desktop,onChange:e=>a({visibility:{...x,desktop:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(Y,{label:o("Hide on Tablet","digiblocks"),checked:x.tablet,onChange:e=>a({visibility:{...x,tablet:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(Y,{label:o("Hide on Mobile","digiblocks"),checked:x.mobile,onChange:e=>a({visibility:{...x,mobile:e}}),__nextHasNoMarginBottom:!0})),wp.element.createElement(v,{tab:"advanced",name:"additional",title:o("Additional","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control html-anchor-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"html-anchor"},o("HTML anchor","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"html-anchor",value:R||"",onChange:e=>a({anchor:e.target.value}),"aria-describedby":"html-anchor-help",autoCapitalize:"none",autoComplete:"off"})),wp.element.createElement("p",{id:"html-anchor-help",className:"components-base-control__help"},o(`Enter a word or two \u2014 without spaces \u2014 to make a unique web address just for this block, called an "anchor". Then, you'll be able to link directly to this section of your page.`,"digiblocks")," ",wp.element.createElement("a",{className:"components-external-link",href:"https://wordpress.org/documentation/article/page-jumps/",target:"_blank",rel:"external noreferrer noopener"},wp.element.createElement("span",{className:"components-external-link__contents"},o("Learn more about anchors","digiblocks")),wp.element.createElement("span",{className:"components-external-link__icon","aria-label":"(opens in a new tab)"},"\u2197")))),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"additional-css-classes"},o("Additional CSS class(es)","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"additional-css-classes",value:Z||"",onChange:e=>a({customClasses:e.target.value}),"aria-describedby":"additional-css-classes-help",autoComplete:"off"})),wp.element.createElement("p",{id:"additional-css-classes-help",className:"components-base-control__help"},o("Separate multiple classes with spaces.","digiblocks")))))}},Xe=()=>!c||c.length===0?wp.element.createElement("div",{className:"digiblocks-no-items"},wp.element.createElement("p",null,o("No FAQ items found. Please add some items.","digiblocks"))):c.map((e,t)=>{let s=t===c.length-1;return wp.element.createElement("div",{key:e.id,className:`digiblocks-faq-item ${e.isOpen?"is-active":""}`,style:s?{marginBottom:0}:{}},wp.element.createElement("div",{className:"digiblocks-faq-question",onClick:()=>Ee(t)},wp.element.createElement("div",{className:"digiblocks-faq-question-text"},W&&wp.element.createElement("span",{className:"digiblocks-faq-question-prefix"},W),wp.element.createElement(he,{tagName:"span",value:e.title,onChange:m=>Le(m,t),placeholder:o("Enter question...","digiblocks"),allowedFormats:["core/bold","core/italic"],className:"digiblocks-faq-question-text-content"})),wp.element.createElement("span",{className:"digiblocks-faq-question-icon"},Ve(e.isOpen))),wp.element.createElement("div",{className:"digiblocks-faq-answer"},wp.element.createElement("div",{className:"digiblocks-faq-answer-content"},V&&wp.element.createElement("span",{className:"digiblocks-faq-answer-prefix"},V),wp.element.createElement(he,{tagName:"div",value:e.content,onChange:m=>We(m,t),placeholder:o("Enter answer...","digiblocks"),allowedFormats:["core/bold","core/italic","core/link","core/image","core/list"],className:"digiblocks-faq-answer-text"}))),wp.element.createElement("div",{className:"digiblocks-faq-item-controls"},wp.element.createElement(K,{text:o("Move Up","digiblocks")},wp.element.createElement(U,{className:"digiblocks-faq-item-move-up",onClick:()=>Ue(t),icon:"arrow-up-alt2",disabled:t===0,isSmall:!0})),wp.element.createElement(K,{text:o("Move Down","digiblocks")},wp.element.createElement(U,{className:"digiblocks-faq-item-move-down",onClick:()=>je(t),icon:"arrow-down-alt2",disabled:t===c.length-1,isSmall:!0})),wp.element.createElement(K,{text:o("Duplicate","digiblocks")},wp.element.createElement(U,{className:"digiblocks-faq-item-duplicate",onClick:()=>Re(t),icon:"admin-page",isSmall:!0})),wp.element.createElement(K,{text:o("Remove","digiblocks")},wp.element.createElement(U,{className:"digiblocks-faq-item-remove",onClick:()=>Qe(t),icon:"trash",isSmall:!0}))))}),eo=no({className:`digiblocks-faq-block ${i} ${A||"boxed"} ${Z||""}`,id:R||null});return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(so,null,wp.element.createElement(bo,{tabs:Ae,activeTab:pe,onSelect:_e},Ke())),wp.element.createElement("style",{dangerouslySetInnerHTML:{__html:Ge()}}),wp.element.createElement("div",{...eo},wp.element.createElement("div",{className:"digiblocks-faq-items"},Xe()),wp.element.createElement(U,{variant:"primary",icon:"plus",onClick:Fe,style:{width:"100%",marginTop:"20px",justifyContent:"center"}},o("Add FAQ Item","digiblocks"))))},we=po;var{useBlockProps:mo,RichText:qe}=window.wp.blockEditor,fo=({attributes:E})=>{let{id:a,anchor:B,customClasses:i,items:R,titleTag:x,layout:Z,questionPrefix:c,answerPrefix:L,animation:p,allowMultipleOpen:u,iconType:I}=E,C=["digiblocks-faq-block",a,Z||"boxed",i||"",p!=="none"?`animate-${p}`:""].filter(Boolean).join(" "),S=(r,w=I)=>{switch(w){case"plusMinus":return r?wp.element.createElement("span",{className:"digiblocks-faq-icon-minus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M2 8a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11A.5.5 0 0 1 2 8Z"}))):wp.element.createElement("span",{className:"digiblocks-faq-icon-plus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2Z"})));case"arrow":return wp.element.createElement("span",{className:`digiblocks-faq-icon-arrow ${r?"is-open":""}`},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"})));case"chevron":return wp.element.createElement("span",{className:`digiblocks-faq-icon-chevron ${r?"is-open":""}`},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{fillRule:"evenodd",d:"M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67z"})));case"triangle":return wp.element.createElement("span",{className:`digiblocks-faq-icon-triangle ${r?"is-open":""}`},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{d:"m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"})));case"circlePlusMinus":return r?wp.element.createElement("span",{className:"digiblocks-faq-icon-circle-minus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"}),wp.element.createElement("path",{d:"M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z"}))):wp.element.createElement("span",{className:"digiblocks-faq-icon-circle-plus"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"}),wp.element.createElement("path",{d:"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"})));default:return r?wp.element.createElement("span",{className:"digiblocks-faq-icon-minus"},"\u2014"):wp.element.createElement("span",{className:"digiblocks-faq-icon-plus"},"+")}},J=mo.save({className:C,id:B||null,"data-allow-multiple":u?"true":"false"}),N=()=>!R||R.length===0?null:R.map((r,w)=>wp.element.createElement("div",{key:r.id,className:`digiblocks-faq-item ${r.isOpen?"is-active":""}`,"data-item-id":r.id},wp.element.createElement("div",{className:"digiblocks-faq-question"},wp.element.createElement("div",{className:"digiblocks-faq-question-text"},c&&wp.element.createElement("span",{className:"digiblocks-faq-question-prefix"},c),wp.element.createElement(qe.Content,{tagName:x||"h3",value:r.title,className:"digiblocks-faq-question-text-content"})),wp.element.createElement("span",{className:"digiblocks-faq-question-icon"},S(r.isOpen))),wp.element.createElement("div",{className:"digiblocks-faq-answer"},wp.element.createElement("div",{className:"digiblocks-faq-answer-content"},L&&wp.element.createElement("span",{className:"digiblocks-faq-answer-prefix"},L),wp.element.createElement(qe.Content,{tagName:"div",className:"digiblocks-faq-answer-text",value:r.content})))));return wp.element.createElement("div",{...J},wp.element.createElement("div",{className:"digiblocks-faq-items"},N()))},ye=fo;var{__:$}=window.wp.i18n,{registerBlockType:uo}=window.wp.blocks;uo("digiblocks/faq",{apiVersion:2,title:digiBlocksData.blocks.faq.title,category:"digiblocks",icon:{src:()=>{let{viewbox:E,path:a}=digiBlocksData.blocks.faq.icon;return wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:`0 0 ${E}`,className:"digiblocks-editor-icons"},wp.element.createElement("path",{d:a}))}},description:digiBlocksData.blocks.faq.description,keywords:[$("faq","digiblocks"),$("questions","digiblocks"),$("answers","digiblocks"),$("schema","digiblocks")],supports:{html:!1,className:!1,customClassName:!1,anchor:!1},attributes:{id:{type:"string",default:""},anchor:{type:"string",default:""},visibility:{type:"object",default:{desktop:!1,tablet:!1,mobile:!1}},customClasses:{type:"string",default:""},items:{type:"array",default:[{id:"faq-item-1",title:$("What is a frequently asked question?","digiblocks"),content:$("A frequently asked question (FAQ) is a question that is commonly asked by users or customers. FAQs are typically displayed in a list with their answers to help visitors find information quickly.","digiblocks"),isOpen:!0},{id:"faq-item-2",title:$("How do I add more questions and answers?","digiblocks"),content:$('Simply click the "Add FAQ Item" button below to add more questions and answers to your FAQ section. You can also reorder, edit, or remove existing items using the control buttons.',"digiblocks"),isOpen:!1}]},titleColor:{type:"string",default:""},titleHoverColor:{type:"string",default:""},titleActiveColor:{type:"string",default:"#1e73be"},backgroundColor:{type:"string",default:"#ffffff"},backgroundHoverColor:{type:"string",default:""},backgroundActiveColor:{type:"string",default:"#f7f7f7"},contentColor:{type:"string",default:"#666666"},contentBackgroundColor:{type:"string",default:""},borderColor:{type:"string",default:"#e0e0e0"},borderHoverColor:{type:"string",default:""},borderRadius:{type:"object",default:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},borderWidth:{type:"object",default:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},borderStyle:{type:"string",default:"solid"},boxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},boxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},padding:{type:"object",default:{desktop:{top:20,right:20,bottom:20,left:20,unit:"px"},tablet:{top:15,right:15,bottom:15,left:15,unit:"px"},mobile:{top:10,right:10,bottom:10,left:10,unit:"px"}}},margin:{type:"object",default:{desktop:{top:0,right:0,bottom:30,left:0,unit:"px"},tablet:{top:0,right:0,bottom:25,left:0,unit:"px"},mobile:{top:0,right:0,bottom:20,left:0,unit:"px"}}},titleTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:18,tablet:16,mobile:15},fontSizeUnit:"px",fontWeight:"600",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},contentTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},iconPosition:{type:"string",default:"right"},iconColor:{type:"string",default:""},iconHoverColor:{type:"string",default:""},iconActiveColor:{type:"string",default:"#1e73be"},iconSize:{type:"object",default:{desktop:16,tablet:14,mobile:12}},animation:{type:"string",default:"none"},allowMultipleOpen:{type:"boolean",default:!1},iconType:{type:"string",default:"plusMinus"},titleTag:{type:"string",default:"h3"},questionPrefix:{type:"string",default:""},questionPrefixColor:{type:"string",default:""},answerPrefix:{type:"string",default:""},answerPrefixColor:{type:"string",default:""},layout:{type:"string",default:"boxed"},itemsSpacing:{type:"object",default:{desktop:16,tablet:12,mobile:8}},schemaType:{type:"string",default:"FAQPage"},schemaName:{type:"string",default:""}},example:{attributes:{items:[{id:"faq-item-1",title:$("What is a frequently asked question?","digiblocks"),content:$("A frequently asked question (FAQ) is a question that is commonly asked by users or customers.","digiblocks"),isOpen:!0},{id:"faq-item-2",title:$("How do I add more questions?","digiblocks"),content:$('Click the "Add FAQ Item" button to add more questions and answers.',"digiblocks"),isOpen:!1}],layout:"boxed",titleColor:"",titleActiveColor:"#1e73be",backgroundColor:"#ffffff"}},edit:we,save:ye});})();
