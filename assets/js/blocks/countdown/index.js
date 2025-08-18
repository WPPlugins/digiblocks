(()=>{var{__:e}=window.wp.i18n,{useBlockProps:Qo,InspectorControls:Ho,PanelColorSettings:To,BlockControls:Xo,AlignmentToolbar:Yo}=window.wp.blockEditor,{SelectControl:so,RangeControl:Do,TabPanel:Zo,ToggleControl:$,TextControl:eo,DateTimePicker:Ao,Button:oe,__experimentalToggleGroupControl:ee,__experimentalToggleGroupControlOption:ie,BaseControl:te}=window.wp.components,{useState:io,useEffect:uo,useRef:Mo}=window.wp.element,{useBlockId:ne,getDimensionCSS:C,animations:po,animationPreview:zo}=digi.utils,{tabIcons:mo}=digi.icons,{ResponsiveControl:G,DimensionControl:co,TypographyControl:Po,BoxShadowControl:le,CustomTabPanel:Lo,TabPanelBody:E}=digi.components,ae=({attributes:J,setAttributes:i,clientId:to})=>{let{id:t,anchor:no,visibility:g,customClasses:W,endDate:f,showDays:h,showHours:N,showMinutes:v,showSeconds:p,daysLabel:R,hoursLabel:_,minutesLabel:K,secondsLabel:F,digitColor:s,digitBackground:m,digitHoverColor:w,digitHoverBackground:z,labelColor:b,labelHoverColor:lo,separatorColor:Q,separatorHoverColor:ko,boxStyle:ao,boxBorderRadius:q,boxPadding:y,boxMargin:X,boxBorderWidth:Y,boxBorderColor:fo,showBoxShadow:Z,boxShadow:B,boxShadowHover:H,itemSpacing:j,align:V,labelPosition:k,labelSpacing:U,titleTypography:l,contentTypography:a,expiredMessage:ho,animation:P,displaySeparator:T,separatorType:vo,boxesEqual:ro,style:x}=J;ne(t,to,i);let[d,Ro]=io(window.digi.responsiveState.activeDevice),[A,wo]=io({days:30,hours:23,minutes:59,seconds:59}),[yo,re]=io(!1),bo=Mo(null);uo(()=>window.digi.responsiveState.subscribe(n=>{Ro(n)}),[]);let[go,xo]=io(()=>{if(window.digi.uiState){let o=window.digi.uiState.getActiveTab(to);if(o)return o}return"options"}),[be,ge]=io("normal");uo(()=>{if(!f){let n=new Date;n.setDate(n.getDate()+7),i({endDate:n.toISOString()})}let o=()=>{let n=new Date,u=new Date;f?u=new Date(f):u.setDate(u.getDate()+30);let r=u-n;if(r>0){let c=Math.floor(r/864e5),D=Math.floor(r%(1e3*60*60*24)/(1e3*60*60)),M=Math.floor(r%(1e3*60*60)/(1e3*60)),S=Math.floor(r%(1e3*60)/1e3);wo({days:c,hours:D,minutes:M,seconds:S})}else wo({days:0,hours:0,minutes:0,seconds:0})};return o(),bo.current=setInterval(o,1e3),()=>{bo.current&&clearInterval(bo.current)}},[f,i]);let So=Mo(null);uo(()=>{if(P&&P!=="none"){let o=setTimeout(()=>{zo(t,P,po,So)},100);return()=>clearTimeout(o)}},[P]);let jo=()=>{zo(t,P,po,So)},Uo=[{label:e("Default","digiblocks"),value:"default"},{label:e("Filled","digiblocks"),value:"filled"},{label:e("Outlined","digiblocks"),value:"outlined"},{label:e("Pill","digiblocks"),value:"pill"},{label:e("Rounded","digiblocks"),value:"rounded"},{label:e("Circle","digiblocks"),value:"circle"}],Eo=[{label:e("Bottom","digiblocks"),value:"bottom"},{label:e("Top","digiblocks"),value:"top"},{label:e("Inside","digiblocks"),value:"inside"}],Wo=[{label:e("Boxes","digiblocks"),value:"boxes"},{label:e("Simple","digiblocks"),value:"simple"}],Fo=[{label:e("Colon","digiblocks"),value:"colon"},{label:e("Hyphen","digiblocks"),value:"hyphen"},{label:e("Slash","digiblocks"),value:"slash"},{label:e("Dot","digiblocks"),value:"dot"}],qo=[{label:e("None","digiblocks"),value:"none"},...Object.keys(po).map(o=>({label:o.replace(/-/g," ").replace(/\b\w/g,n=>n.toUpperCase()),value:o}))],$o=[{name:"options",title:e("Options","digiblocks"),icon:mo.optionsIcon},{name:"style",title:e("Style","digiblocks"),icon:mo.styleIcon},{name:"advanced",title:e("Advanced","digiblocks"),icon:mo.advancedIcon}],Vo=[{name:"normal",title:e("Normal","digiblocks"),className:"digiblocks-tab-1 normal"},{name:"hover",title:e("Hover","digiblocks"),className:"digiblocks-tab-2 hover"}],L=o=>o.toString().padStart(2,"0"),Go=()=>{let o=d,n=j&&j[o]!==void 0?j[o]:20,u=U&&U[o]!==void 0?U[o]:5,r="";l&&(l.fontFamily&&(r+=`font-family: ${l.fontFamily};`),l.fontSize&&l.fontSize[o]&&(r+=`font-size: ${l.fontSize[o]}${l.fontSizeUnit||"px"};`),l.fontWeight&&(r+=`font-weight: ${l.fontWeight};`),l.fontStyle&&(r+=`font-style: ${l.fontStyle};`),l.textTransform&&(r+=`text-transform: ${l.textTransform};`),l.lineHeight&&l.lineHeight[o]&&(r+=`line-height: ${l.lineHeight[o]}${l.lineHeightUnit||"em"};`),l.letterSpacing&&l.letterSpacing[o]&&(r+=`letter-spacing: ${l.letterSpacing[o]}${l.letterSpacingUnit||"px"};`));let c="";a&&(a.fontFamily&&(c+=`font-family: ${a.fontFamily};`),a.fontSize&&a.fontSize[o]&&(c+=`font-size: ${a.fontSize[o]}${a.fontSizeUnit||"px"};`),a.fontWeight&&(c+=`font-weight: ${a.fontWeight};`),a.fontStyle&&(c+=`font-style: ${a.fontStyle};`),a.textTransform&&(c+=`text-transform: ${a.textTransform};`),a.lineHeight&&a.lineHeight[o]&&(c+=`line-height: ${a.lineHeight[o]}${a.lineHeightUnit||"em"};`),a.letterSpacing&&a.letterSpacing[o]&&(c+=`letter-spacing: ${a.letterSpacing[o]}${a.letterSpacingUnit||"px"};`));let D="";Z&&B&&B.enable&&(D=`box-shadow: ${B.position==="inset"?"inset ":""}${B.horizontal}px ${B.vertical}px ${B.blur}px ${B.spread}px ${B.color};`);let M="";Z&&H&&H.enable&&(M=`box-shadow: ${H.position==="inset"?"inset ":""}${H.horizontal}px ${H.vertical}px ${H.blur}px ${H.spread}px ${H.color};`);let S="";if(x==="boxes")switch(ao){case"filled":S=`
                        .${t} .digiblocks-countdown-item-inner {
                            background-color: ${m||"#f0f0f0"};
                            color: ${s};
							${C(y,"padding",o)}
							${C(q,"border-radius",o)}
                            ${D}
                        }
                        .${t} .digiblocks-countdown-item:hover .digiblocks-countdown-item-inner {
                            background-color: ${z||m||"#e0e0e0"};
                            color: ${w||s};
                            ${M}
                        }
                    `;break;case"outlined":S=`
                        .${t} .digiblocks-countdown-item-inner {
                            background-color: transparent;
                            color: ${s};
							${C(y,"padding",o)}
							border-style: solid;
							${C(Y,"border-width",o)}
							border-color: ${fo||"#e0e0e0"};
							${C(q,"border-radius",o)}
							${C(y,"padding",o)}
                            ${D}
                        }
                        .${t} .digiblocks-countdown-item:hover .digiblocks-countdown-item-inner {
                            background-color: ${z||"transparent"};
                            color: ${w||s};
                            ${M}
                        }
                    `;break;case"pill":S=`
                        .${t} .digiblocks-countdown-item-inner {
                            background-color: ${m||"#f0f0f0"};
                            color: ${s};
                            border-radius: 50px;
							${C(y,"padding",o)}
                            ${D}
                        }
                        .${t} .digiblocks-countdown-item:hover .digiblocks-countdown-item-inner {
                            background-color: ${z||m||"#e0e0e0"};
                            color: ${w||s};
                            ${M}
                        }
                    `;break;case"rounded":S=`
                        .${t} .digiblocks-countdown-item-inner {
                            background-color: ${m||"#f0f0f0"};
                            color: ${s};
                            border-radius: 8px;
							${C(y,"padding",o)}
                            ${D}
                        }
                        .${t} .digiblocks-countdown-item:hover .digiblocks-countdown-item-inner {
                            background-color: ${z||m||"#e0e0e0"};
                            color: ${w||s};
                            ${M}
                        }
                    `;break;case"circle":S=`
                        .${t} .digiblocks-countdown-item-inner {
                            background-color: ${m||"#f0f0f0"};
                            color: ${s};
                            border-radius: 50%;
                            aspect-ratio: 1/1;
                            display: flex;
                            justify-content: center;
                            align-items: center;
							${C(y,"padding",o)}
                            ${D}
                        }
                        .${t} .digiblocks-countdown-item:hover .digiblocks-countdown-item-inner {
                            background-color: ${z||m||"#e0e0e0"};
                            color: ${w||s};
                            ${M}
                        }
                    `;break;case"default":default:S=`
                        .${t} .digiblocks-countdown-item-inner {
                            color: ${s};
                            ${D}
                        }
                        .${t} .digiblocks-countdown-item:hover .digiblocks-countdown-item-inner {
                            color: ${w||s};
                            ${M}
                        }
                    `;break}else S=`
                .${t} .digiblocks-countdown-item-inner {
                    color: ${s};
                }
                .${t} .digiblocks-countdown-item:hover .digiblocks-countdown-item-inner {
                    color: ${w||s};
                }
            `;let _o="";if(T){let O="";switch(vo){case"colon":O=":";break;case"hyphen":O="-";break;case"slash":O="/";break;case"dot":O="\u2022";break;default:O=":";break}_o=`
                .${t} .digiblocks-countdown-separator {
                    color: ${Q};
                    font-size: ${l&&l.fontSize&&l.fontSize[o]?l.fontSize[o]+(l.fontSizeUnit||"px"):"2rem"};
                }
                .${t} .digiblocks-countdown-separator::before {
                    content: "${O}";
                }
                .${t}:hover .digiblocks-countdown-separator {
                    color: ${ko||Q};
                }
            `}let Bo="";x==="boxes"&&ro&&(Bo=`
                .${t} .digiblocks-countdown-item {
                    flex: 1 0 0;
                }
                .${t} .digiblocks-countdown-item-inner {
                    width: 100%;
                    text-align: center;
                    box-sizing: border-box;
                }
            `);let oo="";return k==="top"?oo=`
                .${t} .digiblocks-countdown-item {
                    flex-direction: column-reverse;
                }
                .${t} .digiblocks-countdown-label {
                    margin-bottom: ${u}px;
                    margin-top: 0;
                }
            `:k==="inside"?x==="boxes"?oo=`
                    .${t} .digiblocks-countdown-item {
                        flex-direction: column;
                    }
                    .${t} .digiblocks-countdown-digit {
                        margin-bottom: ${u}px;
                    }
                    .${t} .digiblocks-countdown-label {
                        margin-top: 0;
                    }
                    .${t} .digiblocks-countdown-item-inner {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                    }
                `:oo=`
                    .${t} .digiblocks-countdown-item {
                        flex-direction: column;
                    }
                    .${t} .digiblocks-countdown-label {
                        margin-top: ${u}px;
                    }
                `:oo=`
                .${t} .digiblocks-countdown-item {
                    flex-direction: column;
                }
                .${t} .digiblocks-countdown-label {
                    margin-top: ${u}px;
                }
            `,`
            /* Countdown Block - ${t} */
            .${t} {
				${C(X,"margin",o)}
                text-align: ${V};
                display: block;
            }
            
            .${t} .digiblocks-countdown-container {
                display: inline-flex;
                flex-wrap: wrap;
                justify-content: ${V==="center"?"center":V==="right"?"flex-end":"flex-start"};
                gap: ${n}px;
            }
            
            .${t} .digiblocks-countdown-item {
                display: flex;
                align-items: center;
            }
            
            .${t} .digiblocks-countdown-item-inner {
                transition: all 0.3s ease;
            }
            
            .${t} .digiblocks-countdown-digit {
                ${r}
            }
            
            .${t} .digiblocks-countdown-label {
                ${c}
                color: ${b||"#666666"};
                transition: color 0.3s ease;
            }
            
            .${t}:hover .digiblocks-countdown-label {
                color: ${lo||b||"#666666"};
            }
            
            .${t} .digiblocks-countdown-expired {
                ${r}
                color: ${s};
                text-align: ${V};
            }
            
            /* Box style specific */
            ${S}
            
            /* Separator styles */
            ${_o}
            
            /* Equal width styles */
            ${Bo}
            
            /* Label positioning */
            ${oo}

			/* Visibility Controls */
			${g.desktop?`
				@media (min-width: 992px) {
					.${t} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${g.tablet?`
				@media (min-width: 768px) and (max-width: 991px) {
					.${t} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${g.mobile?`
				@media (max-width: 767px) {
					.${t} {
						opacity: 0.5 !important;
					}
				}
			`:""}
        `},Co=()=>{switch(go){case"options":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"components-panel__body is-opened"},wp.element.createElement(ee,{label:e("Style","digiblocks"),value:x,onChange:o=>i({style:o}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},Wo.map(o=>wp.element.createElement(ie,{key:o.value,value:o.value,label:o.label}))),x==="boxes"&&wp.element.createElement(so,{label:e("Box Style","digiblocks"),value:ao,options:Uo,onChange:o=>i({boxStyle:o}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),x==="boxes"&&wp.element.createElement($,{label:e("Equal Width Boxes","digiblocks"),checked:!!ro,onChange:()=>i({boxesEqual:!ro}),help:e("Make all countdown boxes the same width","digiblocks"),__nextHasNoMarginBottom:!0}),wp.element.createElement(so,{label:e("Label Position","digiblocks"),value:k,options:Eo,onChange:o=>i({labelPosition:o}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement($,{label:e("Show Separators","digiblocks"),checked:!!T,onChange:()=>i({displaySeparator:!T}),__nextHasNoMarginBottom:!0}),T&&wp.element.createElement(so,{label:e("Separator Type","digiblocks"),value:vo,options:Fo,onChange:o=>i({separatorType:o}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(te,{label:e("End Date & Time","digiblocks"),id:"countdown-date-time",__nextHasNoMarginBottom:!0},wp.element.createElement(Ao,{currentDate:f,onChange:o=>i({endDate:o}),is12Hour:!0})),wp.element.createElement(eo,{label:e("Expired Message","digiblocks"),value:ho,onChange:o=>i({expiredMessage:o}),placeholder:e("Time's up!","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(eo,{label:e("Days Label","digiblocks"),value:R,onChange:o=>i({daysLabel:o}),placeholder:e("Days","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(eo,{label:e("Hours Label","digiblocks"),value:_,onChange:o=>i({hoursLabel:o}),placeholder:e("Hours","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(eo,{label:e("Minutes Label","digiblocks"),value:K,onChange:o=>i({minutesLabel:o}),placeholder:e("Minutes","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(eo,{label:e("Seconds Label","digiblocks"),value:F,onChange:o=>i({secondsLabel:o}),placeholder:e("Seconds","digiblocks"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement($,{label:e("Show Days","digiblocks"),checked:h,onChange:()=>i({showDays:!h}),__nextHasNoMarginBottom:!0}),wp.element.createElement($,{label:e("Show Hours","digiblocks"),checked:N,onChange:()=>i({showHours:!N}),__nextHasNoMarginBottom:!0}),wp.element.createElement($,{label:e("Show Minutes","digiblocks"),checked:v,onChange:()=>i({showMinutes:!v}),__nextHasNoMarginBottom:!0}),wp.element.createElement($,{label:e("Show Seconds","digiblocks"),checked:p,onChange:()=>i({showSeconds:!p}),__nextHasNoMarginBottom:!0})));case"style":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(E,{tab:"style",name:"colors",title:e("Colors","digiblocks"),initialOpen:!0},wp.element.createElement(Zo,{className:"digiblocks-control-tabs",activeClass:"active-tab",tabs:Vo},o=>o.name==="normal"?wp.element.createElement(To,{title:e("Normal Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:s,onChange:n=>i({digitColor:n}),label:e("Digit Color","digiblocks")},...x==="boxes"?[{value:m,onChange:n=>i({digitBackground:n}),label:e("Box Background","digiblocks")}]:[],{value:b,onChange:n=>i({labelColor:n}),label:e("Label Color","digiblocks")},...T?[{value:Q,onChange:n=>i({separatorColor:n}),label:e("Separator Color","digiblocks")}]:[],...x==="boxes"&&ao==="outlined"?[{value:fo,onChange:n=>i({boxBorderColor:n}),label:e("Border Color","digiblocks")}]:[]]}):wp.element.createElement(To,{title:e("Hover Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:w,onChange:n=>i({digitHoverColor:n}),label:e("Digit Color","digiblocks")},...x==="boxes"?[{value:z,onChange:n=>i({digitHoverBackground:n}),label:e("Box Background","digiblocks")}]:[],{value:lo,onChange:n=>i({labelHoverColor:n}),label:e("Label Color","digiblocks")},...T?[{value:ko,onChange:n=>i({separatorHoverColor:n}),label:e("Separator Color","digiblocks")}]:[]]}))),wp.element.createElement(E,{tab:"style",name:"typography",title:e("Typography","digiblocks"),initialOpen:!1},wp.element.createElement(Po,{label:e("Digit Typography","digiblocks"),value:l,onChange:o=>i({titleTypography:o}),defaults:{fontSize:{desktop:32,tablet:28,mobile:24},fontSizeUnit:"px",lineHeight:{desktop:1.2,tablet:1.2,mobile:1.2},lineHeightUnit:"em",fontWeight:"600"}}),wp.element.createElement(Po,{label:e("Label Typography","digiblocks"),value:a,onChange:o=>i({contentTypography:o}),defaults:{fontSize:{desktop:14,tablet:13,mobile:12},fontSizeUnit:"px",lineHeight:{desktop:1.4,tablet:1.4,mobile:1.4},lineHeightUnit:"em"}})),x==="boxes"&&wp.element.createElement(E,{tab:"style",name:"boxStyles",title:e("Box Style","digiblocks"),initialOpen:!1},wp.element.createElement(G,{label:e("Border Radius","digiblocks")},wp.element.createElement(co,{values:q&&q[d]?q[d]:{top:4,right:4,bottom:4,left:4,unit:"px"},onChange:o=>i({boxBorderRadius:{...q,[d]:o}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]})),ao==="outlined"&&wp.element.createElement(G,{label:e("Border Width","digiblocks")},wp.element.createElement(co,{values:Y&&Y[d]?Y[d]:{top:1,right:1,bottom:1,left:1,unit:"px"},onChange:o=>i({boxBorderWidth:{...Y,[d]:o}})})),wp.element.createElement(G,{label:e("Padding","digiblocks")},wp.element.createElement(co,{values:y&&y[d]?y[d]:{top:10,right:10,bottom:10,left:10,unit:"px"},onChange:o=>i({boxPadding:{...y,[d]:o}})})),wp.element.createElement(G,{label:e("Margin","digiblocks")},wp.element.createElement(co,{values:X&&X[d]?X[d]:{top:0,right:0,bottom:0,left:0,unit:"px"},onChange:o=>i({boxMargin:{...X,[d]:o}})})),wp.element.createElement($,{label:e("Box Shadow","digiblocks"),checked:!!Z,onChange:()=>i({showBoxShadow:!Z}),__nextHasNoMarginBottom:!0}),Z&&wp.element.createElement(le,{normalValue:B,hoverValue:H,onNormalChange:o=>i({boxShadow:o}),onHoverChange:o=>i({boxShadowHover:o})})),wp.element.createElement(E,{tab:"style",name:"spacing",title:e("Spacing","digiblocks"),initialOpen:!1},wp.element.createElement(G,{label:e("Items Spacing","digiblocks")},wp.element.createElement(Do,{value:j&&j[d]!==void 0?j[d]:20,onChange:o=>i({itemSpacing:{...j,[d]:o}}),min:0,max:100,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})),wp.element.createElement(G,{label:e("Label Spacing","digiblocks")},wp.element.createElement(Do,{value:U&&U[d]!==void 0?U[d]:5,onChange:o=>i({labelSpacing:{...U,[d]:o}}),min:0,max:50,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}))));case"advanced":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(E,{tab:"advanced",name:"animation",title:e("Animation","digiblocks"),initialOpen:!0},wp.element.createElement(so,{label:e("Animation Effect","digiblocks"),value:P,options:qo,onChange:o=>i({animation:o}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),P&&P!=="none"&&wp.element.createElement("div",{style:{marginTop:"10px"}},wp.element.createElement(oe,{variant:"secondary",isSecondary:!0,onClick:jo,disabled:yo,style:{width:"100%"}},e(yo?"Animating...":"Preview Animation","digiblocks")))),wp.element.createElement(E,{tab:"advanced",name:"visibility",title:e("Visibility","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control__help",style:{padding:"12px",backgroundColor:"#f0f6fc",border:"1px solid #c3ddfd",borderRadius:"4px",marginBottom:"16px"}},wp.element.createElement("strong",null,e("Editor Note:","digiblocks")),wp.element.createElement("br",null),e("Hidden elements appear with reduced opacity in the editor for easy editing. Visibility changes only take effect on the frontend.","digiblocks")),wp.element.createElement($,{label:e("Hide on Desktop","digiblocks"),checked:g.desktop,onChange:o=>i({visibility:{...g,desktop:o}}),__nextHasNoMarginBottom:!0}),wp.element.createElement($,{label:e("Hide on Tablet","digiblocks"),checked:g.tablet,onChange:o=>i({visibility:{...g,tablet:o}}),__nextHasNoMarginBottom:!0}),wp.element.createElement($,{label:e("Hide on Mobile","digiblocks"),checked:g.mobile,onChange:o=>i({visibility:{...g,mobile:o}}),__nextHasNoMarginBottom:!0})),wp.element.createElement(E,{tab:"advanced",name:"additional",title:e("Additional","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control html-anchor-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"html-anchor"},e("HTML anchor","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"html-anchor",value:no||"",onChange:o=>i({anchor:o.target.value}),"aria-describedby":"html-anchor-help",autoCapitalize:"none",autoComplete:"off"})),wp.element.createElement("p",{id:"html-anchor-help",className:"components-base-control__help"},e(`Enter a word or two \u2014 without spaces \u2014 to make a unique web address just for this block, called an "anchor". Then, you'll be able to link directly to this section of your page.`,"digiblocks")," ",wp.element.createElement("a",{className:"components-external-link",href:"https://wordpress.org/documentation/article/page-jumps/",target:"_blank",rel:"external noreferrer noopener"},wp.element.createElement("span",{className:"components-external-link__contents"},e("Learn more about anchors","digiblocks")),wp.element.createElement("span",{className:"components-external-link__icon","aria-label":"(opens in a new tab)"},"\u2197")))),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"additional-css-classes"},e("Additional CSS class(es)","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"additional-css-classes",value:W||"",onChange:o=>i({customClasses:o.target.value}),"aria-describedby":"additional-css-classes-help",autoComplete:"off"})),wp.element.createElement("p",{id:"additional-css-classes-help",className:"components-base-control__help"},e("Separate multiple classes with spaces.","digiblocks")))));default:return null}},No=Qo({className:`digiblocks-countdown ${t} ${W||""}`,id:no||null});if(!h&&!N&&!v&&!p)return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(Ho,null,wp.element.createElement(Lo,{tabs:$o,activeTab:go,onSelect:xo},Co())),wp.element.createElement("div",{...No,style:{textAlign:V}},wp.element.createElement("div",{className:"digiblocks-countdown-error"},e("Please enable at least one time unit in the block settings.","digiblocks"))));let Jo=()=>{let{days:o,hours:n,minutes:u,seconds:r}=A,c=[];return h&&(c.push(wp.element.createElement("div",{key:"days",className:"digiblocks-countdown-item digiblocks-countdown-days"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},k==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(o)),wp.element.createElement("div",{className:"digiblocks-countdown-label"},R||e("Days","digiblocks"))):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(o))),k!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},R||e("Days","digiblocks")))),T&&(N||v||p)&&c.push(wp.element.createElement("div",{key:"days-separator",className:"digiblocks-countdown-separator"}))),N&&(c.push(wp.element.createElement("div",{key:"hours",className:"digiblocks-countdown-item digiblocks-countdown-hours"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},k==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(n)),wp.element.createElement("div",{className:"digiblocks-countdown-label"},_||e("Hours","digiblocks"))):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(n))),k!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},_||e("Hours","digiblocks")))),T&&(v||p)&&c.push(wp.element.createElement("div",{key:"hours-separator",className:"digiblocks-countdown-separator"}))),v&&(c.push(wp.element.createElement("div",{key:"minutes",className:"digiblocks-countdown-item digiblocks-countdown-minutes"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},k==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(u)),wp.element.createElement("div",{className:"digiblocks-countdown-label"},K||e("Minutes","digiblocks"))):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(u))),k!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},K||e("Minutes","digiblocks")))),T&&p&&c.push(wp.element.createElement("div",{key:"minutes-separator",className:"digiblocks-countdown-separator"}))),p&&c.push(wp.element.createElement("div",{key:"seconds",className:"digiblocks-countdown-item digiblocks-countdown-seconds"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},k==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(r)),wp.element.createElement("div",{className:"digiblocks-countdown-label"},F||e("Seconds","digiblocks"))):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},L(r))),k!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},F||e("Seconds","digiblocks")))),c},Ko=A.days===0&&A.hours===0&&A.minutes===0&&A.seconds===0;return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(Xo,null,wp.element.createElement(Yo,{value:V,onChange:o=>i({align:o})})),wp.element.createElement(Ho,null,wp.element.createElement(Lo,{tabs:$o,activeTab:go,onSelect:xo},Co())),wp.element.createElement("style",{dangerouslySetInnerHTML:{__html:Go()}}),wp.element.createElement("div",{...No},Ko?wp.element.createElement("div",{className:"digiblocks-countdown-expired"},ho||e("Time's up!","digiblocks")):wp.element.createElement("div",{className:"digiblocks-countdown-container"},Jo())))},Oo=ae;var{useBlockProps:se}=window.wp.blockEditor,de=({attributes:J})=>{let{id:i,anchor:to,customClasses:t,endDate:no,showDays:g,showHours:W,showMinutes:f,showSeconds:h,daysLabel:N,hoursLabel:v,minutesLabel:p,secondsLabel:R,displaySeparator:_,separatorType:K,expiredMessage:F,animation:s,align:m,style:w,boxesEqual:z,labelPosition:b}=J,lo=["digiblocks-countdown",i,`align-${m}`,s!=="none"?`animate-${s}`:"",w==="boxes"?"digiblocks-countdown-boxes":"digiblocks-countdown-simple",z?"digiblocks-countdown-equal-width":"",`digiblocks-countdown-labels-${b}`,_?"digiblocks-countdown-has-separators":"",_?`digiblocks-countdown-separator-${K}`:"",t||""].filter(Boolean).join(" "),Q=se.save({className:lo,id:to||null,"data-end-date":no||"","data-show-days":g?"true":"false","data-show-hours":W?"true":"false","data-show-minutes":f?"true":"false","data-show-seconds":h?"true":"false","data-days-label":N||"Days","data-hours-label":v||"Hours","data-minutes-label":p||"Minutes","data-seconds-label":R||"Seconds","data-expired-message":F||"Time's up!","data-label-position":b||"bottom"});return wp.element.createElement("div",{...Q},wp.element.createElement("div",{className:"digiblocks-countdown-container"},g&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-item digiblocks-countdown-days"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},b==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00"),wp.element.createElement("div",{className:"digiblocks-countdown-label"},N||"Days")):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00")),b!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},N||"Days")),_&&(W||f||h)&&wp.element.createElement("div",{className:"digiblocks-countdown-separator"})),W&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-item digiblocks-countdown-hours"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},b==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00"),wp.element.createElement("div",{className:"digiblocks-countdown-label"},v||"Hours")):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00")),b!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},v||"Hours")),_&&(f||h)&&wp.element.createElement("div",{className:"digiblocks-countdown-separator"})),f&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-item digiblocks-countdown-minutes"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},b==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00"),wp.element.createElement("div",{className:"digiblocks-countdown-label"},p||"Minutes")):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00")),b!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},p||"Minutes")),_&&h&&wp.element.createElement("div",{className:"digiblocks-countdown-separator"})),h&&wp.element.createElement("div",{className:"digiblocks-countdown-item digiblocks-countdown-seconds"},wp.element.createElement("div",{className:"digiblocks-countdown-item-inner"},b==="inside"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00"),wp.element.createElement("div",{className:"digiblocks-countdown-label"},R||"Seconds")):wp.element.createElement("div",{className:"digiblocks-countdown-digit"},"00")),b!=="inside"&&wp.element.createElement("div",{className:"digiblocks-countdown-label"},R||"Seconds"))),wp.element.createElement("div",{className:"digiblocks-countdown-expired",style:{display:"none"}},F||"Time's up!"))},Io=de;var{__:I}=window.wp.i18n,{registerBlockType:ce}=window.wp.blocks;ce("digiblocks/countdown",{apiVersion:2,title:digiBlocksData.blocks.countdown.title,category:"digiblocks",icon:{src:()=>{let{viewbox:J,path:i}=digiBlocksData.blocks.countdown.icon;return wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:`0 0 ${J}`,className:"digiblocks-editor-icons"},wp.element.createElement("path",{d:i}))}},description:digiBlocksData.blocks.countdown.description,keywords:[I("countdown","digiblocks"),I("timer","digiblocks"),I("clock","digiblocks")],supports:{html:!1,className:!1,customClassName:!1,anchor:!1},attributes:{id:{type:"string",default:""},anchor:{type:"string",default:""},visibility:{type:"object",default:{desktop:!1,tablet:!1,mobile:!1}},customClasses:{type:"string",default:""},endDate:{type:"string",default:""},showDays:{type:"boolean",default:!0},showHours:{type:"boolean",default:!0},showMinutes:{type:"boolean",default:!0},showSeconds:{type:"boolean",default:!0},daysLabel:{type:"string",default:I("Days","digiblocks")},hoursLabel:{type:"string",default:I("Hours","digiblocks")},minutesLabel:{type:"string",default:I("Minutes","digiblocks")},secondsLabel:{type:"string",default:I("Seconds","digiblocks")},digitColor:{type:"string",default:""},digitBackground:{type:"string",default:"#f0f0f0"},digitHoverColor:{type:"string",default:""},digitHoverBackground:{type:"string",default:""},labelColor:{type:"string",default:"#666666"},labelHoverColor:{type:"string",default:""},separatorColor:{type:"string",default:""},separatorHoverColor:{type:"string",default:""},boxStyle:{type:"string",default:"default"},boxBorderRadius:{type:"object",default:{desktop:{top:4,right:4,bottom:4,left:4,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},boxPadding:{type:"object",default:{desktop:{top:10,right:10,bottom:10,left:10,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},boxMargin:{type:"object",default:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},boxBorderWidth:{type:"object",default:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},boxBorderColor:{type:"string",default:"#e0e0e0"},showBoxShadow:{type:"boolean",default:!1},boxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},boxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},itemSpacing:{type:"object",default:{desktop:48,tablet:30,mobile:16}},align:{type:"string",default:"center"},labelPosition:{type:"string",default:"bottom"},labelSpacing:{type:"object",default:{desktop:5,tablet:4,mobile:3}},titleTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:70,tablet:38,mobile:26},fontSizeUnit:"px",fontWeight:"600",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.2,tablet:1.2,mobile:1.2},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},contentTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:14,mobile:12},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.4,tablet:1.4,mobile:1.4},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},expiredMessage:{type:"string",default:I("Time's up!","digiblocks")},animation:{type:"string",default:"none"},displaySeparator:{type:"boolean",default:!1},separatorType:{type:"string",default:"colon"},boxesEqual:{type:"boolean",default:!1},style:{type:"string",default:"boxes"}},example:{attributes:{endDate:new Date(Date.now()+2592e6).toISOString(),style:"boxes",boxStyle:"filled",digitColor:"#ffffff",digitBackground:"#1e73be",labelColor:"#333333",showDays:!0,showHours:!0,showMinutes:!0,showSeconds:!0,titleTypography:{fontSize:{desktop:32}},contentTypography:{fontSize:{desktop:14}}}},edit:Oo,save:Io});})();
