(()=>{var{__:o}=window.wp.i18n,{useBlockProps:Je,InspectorControls:Ke,PanelColorSettings:T,RichText:be}=window.wp.blockEditor,{TextControl:O,ToggleControl:C,SelectControl:E,RangeControl:ue,TabPanel:Qe,Notice:Xe,Button:Ze,__experimentalToggleGroupControl:Ae,__experimentalToggleGroupControlOption:He}=window.wp.components,{useState:ze,useEffect:De,useRef:eo}=window.wp.element,{useBlockId:oo,getDimensionCSS:H,animations:z,animationPreview:Me}=digi.utils,{tabIcons:me}=digi.icons,{ResponsiveButtonGroup:to,ResponsiveControl:m,DimensionControl:D,TypographyControl:V,BoxShadowControl:he,CustomTabPanel:lo,TabPanelBody:u,ResponsiveRangeControl:Pe}=digi.components,io=({attributes:S,setAttributes:t,clientId:M})=>{let{id:i,anchor:P,visibility:g,customClasses:L,layout:b,align:h,title:G,showTitle:R,description:U,showDescription:F,emailPlaceholder:j,namePlaceholder:B,buttonText:q,showNameField:N,successMessage:W,errorMessage:ke,titleColor:xe,titleHoverColor:Y,descriptionColor:ve,inputTextColor:I,inputBackgroundColor:ye,inputBorderColor:we,inputBorderFocusColor:J,inputPlaceholderColor:$e,buttonTextColor:K,buttonBackgroundColor:Q,buttonTextHoverColor:Ce,buttonBackgroundHoverColor:Se,buttonBorderColor:X,buttonBorderHoverColor:Be,backgroundColor:Z,backgroundHoverColor:A,containerBorderColor:Ne,containerBorderHoverColor:ee,titleTypography:a,contentTypography:r,textTypography:n,buttonTypography:s,containerBorderRadius:oe,containerBorderWidth:te,containerBorderStyle:le,inputBorderRadius:ie,inputBorderWidth:ne,inputBorderStyle:ae,buttonBorderRadius:re,buttonBorderWidth:se,buttonBorderStyle:de,spacing:$,inputSpacing:_,padding:ce,margin:pe,boxShadow:f,boxShadowHover:k,buttonBoxShadow:x,buttonBoxShadowHover:v,inputBoxShadow:y,inputBoxShadowHover:w,animation:c}=S;oo(i,M,t);let[d,Ue]=ze(window.digi.responsiveState.activeDevice),[_e,Fe]=ze(()=>{if(window.digi.uiState){let e=window.digi.uiState.getActiveTab(M);if(e)return e}return"options"});De(()=>window.digi.responsiveState.subscribe(l=>{Ue(l)}),[]);let Te=eo(null);De(()=>{if(c&&c!=="none"){let e=setTimeout(()=>{Me(i,c,z,Te)},100);return()=>clearTimeout(e)}},[c]);let je=()=>{Me(i,c,z,Te)},We=[{label:o("None","digiblocks"),value:"none"},...Object.keys(z).map(e=>({label:e.replace(/-/g," ").replace(/\b\w/g,l=>l.toUpperCase()),value:e}))],so=[{label:o("Stacked","digiblocks"),value:"stacked"},{label:o("Inline","digiblocks"),value:"inline"}],ge=[{label:o("None","digiblocks"),value:"none"},{label:o("Solid","digiblocks"),value:"solid"},{label:o("Dashed","digiblocks"),value:"dashed"},{label:o("Dotted","digiblocks"),value:"dotted"},{label:o("Double","digiblocks"),value:"double"}],Ie=[{name:"options",title:o("Options","digiblocks"),icon:me.optionsIcon},{name:"style",title:o("Style","digiblocks"),icon:me.styleIcon},{name:"advanced",title:o("Advanced","digiblocks"),icon:me.advancedIcon}],Oe=[{name:"normal",title:o("Normal","digiblocks"),className:"digiblocks-tab-1 normal"},{name:"hover",title:o("Hover","digiblocks"),className:"digiblocks-tab-2 hover"}],Ee=()=>{let e=d,l="";return c&&c!=="none"&&z[c]&&(l=z[c].keyframes),`
            /* Newsletter Block - ${i} */
            .${i} {
                ${H(ce,"padding",e)}
                ${H(pe,"margin",e)}
                ${Z?`background-color: ${Z};`:""}
                ${f?.enable?`box-shadow: ${f.horizontal}px ${f.vertical}px ${f.blur}px ${f.spread}px ${f.color};`:""}
				${le!=="none"?"border: "+(te[e]||1)+"px "+(le||"solid")+" "+Ne+";":"border: none;"}
                ${H(oe,"border-radius",e)}
                transition: all 0.3s ease;
                text-align: ${h[e]==="center"?"center":h[e]==="right"?"right":"left"};
            }

            .${i}:hover {
                ${A?`background-color: ${A};`:""}
                ${ee?`border-color: ${ee};`:""}
                ${k?.enable?`box-shadow: ${k.horizontal}px ${k.vertical}px ${k.blur}px ${k.spread}px ${k.color};`:""}
            }

            /* Newsletter Title */
            .${i} .digiblocks-newsletter-title {
                color: ${xe};
                margin-top: 0;
                margin-bottom: ${$[e]?.value||20}${$[e]?.unit||"px"};
                ${a.fontFamily?`font-family: ${a.fontFamily};`:""}
                ${a.fontSize?.[e]?`font-size: ${a.fontSize[e]}${a.fontSizeUnit||"px"};`:""}
                ${a.fontWeight?`font-weight: ${a.fontWeight};`:""}
                ${a.fontStyle?`font-style: ${a.fontStyle};`:""}
                ${a.textTransform?`text-transform: ${a.textTransform};`:""}
                ${a.textDecoration?`text-decoration: ${a.textDecoration};`:""}
                ${a.lineHeight?.[e]?`line-height: ${a.lineHeight[e]}${a.lineHeightUnit||"em"};`:""}
                ${a.letterSpacing?.[e]?`letter-spacing: ${a.letterSpacing[e]}${a.letterSpacingUnit||"px"};`:""}
                transition: color 0.3s ease;
            }

            .${i}:hover .digiblocks-newsletter-title {
                ${Y?`color: ${Y};`:""}
            }

            /* Newsletter Description */
            .${i} .digiblocks-newsletter-description {
                color: ${ve};
                margin-bottom: ${$[e]?.value||20}${$[e]?.unit||"px"};
                ${r.fontFamily?`font-family: ${r.fontFamily};`:""}
                ${r.fontSize?.[e]?`font-size: ${r.fontSize[e]}${r.fontSizeUnit||"px"};`:""}
                ${r.fontWeight?`font-weight: ${r.fontWeight};`:""}
                ${r.fontStyle?`font-style: ${r.fontStyle};`:""}
                ${r.textTransform?`text-transform: ${r.textTransform};`:""}
                ${r.textDecoration?`text-decoration: ${r.textDecoration};`:""}
                ${r.lineHeight?.[e]?`line-height: ${r.lineHeight[e]}${r.lineHeightUnit||"em"};`:""}
                ${r.letterSpacing?.[e]?`letter-spacing: ${r.letterSpacing[e]}${r.letterSpacingUnit||"px"};`:""}
            }

            /* Newsletter Form */
            .${i} .digiblocks-newsletter-form {
                display: flex;
                ${b==="stacked"?"flex-direction: column;":"flex-direction: row;"}
                gap: ${_[e]?.value||10}${_[e]?.unit||"px"};
                ${b==="inline"&&h[e]==="center"?"justify-content: center;":""}
                ${b==="inline"&&h[e]==="right"?"justify-content: flex-end;":""}
            }

            /* Form Fields */
            .${i} .digiblocks-newsletter-fields {
                display: flex;
                ${b==="stacked"?"flex-direction: column;":"flex-direction: row;"}
                gap: ${_[e]?.value||10}${_[e]?.unit||"px"};
                ${b==="inline"?"flex: 1;":"width: 100%;"}
            }

            .${i} .digiblocks-newsletter-field {
                ${b==="stacked"?"width: 100%;":"flex: 1;"}
            }

            /* Input Container with Icon */
            .${i} .digiblocks-newsletter-input-container {
                position: relative;
                width: 100%;
                display: flex;
                align-items: center;
            }

            .${i} .digiblocks-newsletter-input-icon {
                position: absolute;
                left: 16px;
                top: 50%;
                transform: translateY(-50%);
                ${n.fontSize?.[e]?`width: ${n.fontSize[e]}${n.fontSizeUnit||"px"};`:"width: 1em;"}
                ${n.fontSize?.[e]?`height: ${n.fontSize[e]}${n.fontSizeUnit||"px"};`:"height: 1em;"}
                fill: ${I};
                pointer-events: none;
                z-index: 2;
                opacity: 0.7;
                transition: all 0.3s ease;
            }

            /* Input Styles */
            .${i} .digiblocks-newsletter-input {
                width: 100%;
                padding: 12px 16px 12px 50px;
                color: ${I};
                background-color: ${ye};
				${ae!=="none"?"border: "+(ne[e]||1)+"px "+(ae||"solid")+" "+we+";":"border: none;"}
                ${H(ie,"border-radius",e)}
                ${y?.enable?`box-shadow: ${y.horizontal}px ${y.vertical}px ${y.blur}px ${y.spread}px ${y.color};`:""}
                ${n.fontFamily?`font-family: ${n.fontFamily};`:""}
                ${n.fontSize?.[e]?`font-size: ${n.fontSize[e]}${n.fontSizeUnit||"px"};`:""}
                ${n.fontWeight?`font-weight: ${n.fontWeight};`:""}
                ${n.fontStyle?`font-style: ${n.fontStyle};`:""}
                ${n.textTransform?`text-transform: ${n.textTransform};`:""}
                ${n.textDecoration?`text-decoration: ${n.textDecoration};`:""}
                ${n.lineHeight?.[e]?`line-height: ${n.lineHeight[e]}${n.lineHeightUnit||"em"};`:""}
                ${n.letterSpacing?.[e]?`letter-spacing: ${n.letterSpacing[e]}${n.letterSpacingUnit||"px"};`:""}
                transition: all 0.3s ease;
                outline: none;
				box-shadow: none;
            }

            .${i} .digiblocks-newsletter-input::placeholder {
                color: ${$e};
            }

            .${i} .digiblocks-newsletter-input:focus {
                border-color: ${J};
                ${w?.enable?`box-shadow: ${w.horizontal}px ${w.vertical}px ${w.blur}px ${w.spread}px ${w.color};`:""}
            }

            .${i} .digiblocks-newsletter-input:focus + .digiblocks-newsletter-input-icon {
                opacity: 1;
                fill: ${J||I};
            }

            /* Button Styles */
            .${i} .digiblocks-newsletter-button {
                padding: 12px 24px;
                color: ${K};
                background-color: ${Q};
				${de!=="none"?"border: "+(se[e]||1)+"px "+(de||"solid")+" "+X+";":"border: none;"}
                ${H(re,"border-radius",e)}
                ${x?.enable?`box-shadow: ${x.horizontal}px ${x.vertical}px ${x.blur}px ${x.spread}px ${x.color};`:""}
                ${s.fontFamily?`font-family: ${s.fontFamily};`:""}
                ${s.fontSize?.[e]?`font-size: ${s.fontSize[e]}${s.fontSizeUnit||"px"};`:""}
                ${s.fontWeight?`font-weight: ${s.fontWeight};`:""}
                ${s.fontStyle?`font-style: ${s.fontStyle};`:""}
                ${s.textTransform?`text-transform: ${s.textTransform};`:""}
                ${s.textDecoration?`text-decoration: ${s.textDecoration};`:""}
                ${s.lineHeight?.[e]?`line-height: ${s.lineHeight[e]}${s.lineHeightUnit||"em"};`:""}
                ${s.letterSpacing?.[e]?`letter-spacing: ${s.letterSpacing[e]}${s.letterSpacingUnit||"px"};`:""}
                cursor: pointer;
                transition: all 0.3s ease;
                ${b==="stacked"?"width: 100%;":"white-space: nowrap;"}
            }

            .${i} .digiblocks-newsletter-button:hover {
                color: ${Ce||K};
                background-color: ${Se||Q};
                border-color: ${Be||X};
                ${v?.enable?`box-shadow: ${v.horizontal}px ${v.vertical}px ${v.blur}px ${v.spread}px ${v.color};`:""}
            }

            /* Messages */
            .${i} .digiblocks-newsletter-message {
                margin-top: ${$[e]}px;
                padding: 12px;
                border-radius: 4px;
                display: none;
            }

            .${i} .digiblocks-newsletter-message.success {
                background-color: #d4edda;
                color: #155724;
                border: 1px solid #c3e6cb;
            }

            .${i} .digiblocks-newsletter-message.error {
                background-color: #f8d7da;
                color: #721c24;
                border: 1px solid #f5c6cb;
            }

            /* Animation keyframes */
            ${l}

			/* Responsive */
			@media (max-width: 767px) {
				.${i} .digiblocks-newsletter-form {
					flex-direction: column;
				}
			}

			/* Visibility Controls */
			${g.desktop?`
				@media (min-width: 992px) {
					.${i} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${g.tablet?`
				@media (min-width: 768px) and (max-width: 991px) {
					.${i} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${g.mobile?`
				@media (max-width: 767px) {
					.${i} {
						opacity: 0.5 !important;
					}
				}
			`:""}
        `},Ve=()=>{switch(_e){case"options":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(u,{tab:"options",name:"content",title:o("Content","digiblocks"),initialOpen:!0},wp.element.createElement(Xe,{status:"warning",isDismissible:!1,className:"digiblocks-notice components-base-control"},wp.element.createElement(wp.element.Fragment,null,o("Configure your newsletter platform in ","digiblocks"),wp.element.createElement("a",{href:"/wp-admin/admin.php?page=digiblocks-settings",target:"_blank",rel:"noopener noreferrer"},o("DigiBlocks Settings","digiblocks")),o(" to enable subscriptions.","digiblocks"))),wp.element.createElement(C,{label:o("Show Title","digiblocks"),checked:R,onChange:e=>t({showTitle:e}),__nextHasNoMarginBottom:!0}),wp.element.createElement(C,{label:o("Show Description","digiblocks"),checked:F,onChange:e=>t({showDescription:e}),__nextHasNoMarginBottom:!0}),wp.element.createElement(C,{label:o("Show Name Field","digiblocks"),checked:N,onChange:e=>t({showNameField:e}),__nextHasNoMarginBottom:!0}),wp.element.createElement(O,{label:o("Email Placeholder","digiblocks"),value:j,onChange:e=>t({emailPlaceholder:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),N&&wp.element.createElement(O,{label:o("Name Placeholder","digiblocks"),value:B,onChange:e=>t({namePlaceholder:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(O,{label:o("Success Message","digiblocks"),value:W,onChange:e=>t({successMessage:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(O,{label:o("Error Message","digiblocks"),value:ke,onChange:e=>t({errorMessage:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})),wp.element.createElement(u,{tab:"options",name:"layout",title:o("Layout","digiblocks"),initialOpen:!1},wp.element.createElement(Ae,{label:o("Layout","digiblocks"),value:b,onChange:e=>t({layout:e}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(He,{value:"stacked",label:o("Stacked","digiblocks")}),wp.element.createElement(He,{value:"inline",label:o("Inline","digiblocks")})),wp.element.createElement(to,{label:o("Alignment","digiblocks"),value:h,onChange:e=>t({align:e}),options:[{label:o("Left","digiblocks"),value:"left"},{label:o("Center","digiblocks"),value:"center"},{label:o("Right","digiblocks"),value:"right"}]}),wp.element.createElement(Pe,{label:o("Content Spacing","digiblocks"),value:$,onChange:e=>t({spacing:e}),units:[{label:"px",value:"px"},{label:"em",value:"em"},{label:"rem",value:"rem"}],defaultUnit:"px",min:0,max:100,step:1,defaultValues:{desktop:{value:20,unit:"px"},tablet:{value:20,unit:"px"},mobile:{value:20,unit:"px"}}}),wp.element.createElement(Pe,{label:o("Field Spacing","digiblocks"),value:_,onChange:e=>t({inputSpacing:e}),units:[{label:"px",value:"px"},{label:"em",value:"em"},{label:"rem",value:"rem"}],defaultUnit:"px",min:0,max:50,step:1,defaultValues:{desktop:{value:10,unit:"px"},tablet:{value:8,unit:"px"},mobile:{value:6,unit:"px"}}})));case"style":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(u,{tab:"style",name:"colors",title:o("Colors","digiblocks"),initialOpen:!0},wp.element.createElement(Qe,{className:"digiblocks-control-tabs",activeClass:"active-tab",tabs:Oe},e=>e.name==="normal"?wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(T,{title:o("Text Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:xe,onChange:l=>t({titleColor:l}),label:o("Title Color","digiblocks")},{value:ve,onChange:l=>t({descriptionColor:l}),label:o("Description Color","digiblocks")}]}),wp.element.createElement(T,{title:o("Input Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:I,onChange:l=>t({inputTextColor:l}),label:o("Input Text Color","digiblocks")},{value:ye,onChange:l=>t({inputBackgroundColor:l}),label:o("Input Background","digiblocks")},{value:we,onChange:l=>t({inputBorderColor:l}),label:o("Input Border","digiblocks")},{value:J,onChange:l=>t({inputBorderFocusColor:l}),label:o("Input Border Focus","digiblocks")},{value:$e,onChange:l=>t({inputPlaceholderColor:l}),label:o("Placeholder Color","digiblocks")}]}),wp.element.createElement(T,{title:o("Button Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:K,onChange:l=>t({buttonTextColor:l}),label:o("Button Text","digiblocks")},{value:Q,onChange:l=>t({buttonBackgroundColor:l}),label:o("Button Background","digiblocks")},{value:X,onChange:l=>t({buttonBorderColor:l}),label:o("Button Border","digiblocks")}]}),wp.element.createElement(T,{title:o("Background Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:Z,onChange:l=>t({backgroundColor:l}),label:o("Background Color","digiblocks")},{value:Ne,onChange:l=>t({containerBorderColor:l}),label:o("Border Color","digiblocks")}]})):wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(T,{title:o("Hover Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:Y,onChange:l=>t({titleHoverColor:l}),label:o("Title Hover Color","digiblocks")},{value:Ce,onChange:l=>t({buttonTextHoverColor:l}),label:o("Button Text Hover","digiblocks")},{value:Se,onChange:l=>t({buttonBackgroundHoverColor:l}),label:o("Button Background Hover","digiblocks")},{value:Be,onChange:l=>t({buttonBorderHoverColor:l}),label:o("Button Border Hover","digiblocks")},{value:A,onChange:l=>t({backgroundHoverColor:l}),label:o("Background Hover","digiblocks")},{value:ee,onChange:l=>t({containerBorderHoverColor:l}),label:o("Border Hover","digiblocks")}]})))),wp.element.createElement(u,{tab:"style",name:"typography",title:o("Typography","digiblocks"),initialOpen:!1},wp.element.createElement(V,{label:o("Title Typography","digiblocks"),value:a,onChange:e=>t({titleTypography:e}),defaults:{fontSize:{desktop:24,tablet:22,mobile:20},fontWeight:"600",lineHeight:{desktop:1.4,tablet:1.3,mobile:1.2}}}),wp.element.createElement(V,{label:o("Description Typography","digiblocks"),value:r,onChange:e=>t({contentTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3}}}),wp.element.createElement(V,{label:o("Input Typography","digiblocks"),value:n,onChange:e=>t({textTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3}}}),wp.element.createElement(V,{label:o("Button Typography","digiblocks"),value:s,onChange:e=>t({buttonTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontWeight:"500",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3}}})),wp.element.createElement(u,{tab:"style",name:"borders",title:o("Borders & Radius","digiblocks"),initialOpen:!1},wp.element.createElement("h4",null,o("Container Border","digiblocks")),wp.element.createElement(E,{label:o("Container Border Style","digiblocks"),value:le,options:ge,onChange:e=>t({containerBorderStyle:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(m,{label:o("Container Border Width","digiblocks")},wp.element.createElement(ue,{value:te[d],onChange:e=>t({containerBorderWidth:{...te,[d]:e}}),min:0,max:10,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})),wp.element.createElement(m,{label:o("Container Border Radius","digiblocks")},wp.element.createElement(D,{values:oe[d],onChange:e=>t({containerBorderRadius:{...oe,[d]:e}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]})),wp.element.createElement("h4",null,o("Input Border","digiblocks")),wp.element.createElement(E,{label:o("Input Border Style","digiblocks"),value:ae,options:ge,onChange:e=>t({inputBorderStyle:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(m,{label:o("Input Border Width","digiblocks")},wp.element.createElement(ue,{value:ne[d],onChange:e=>t({inputBorderWidth:{...ne,[d]:e}}),min:0,max:10,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})),wp.element.createElement(m,{label:o("Input Border Radius","digiblocks")},wp.element.createElement(D,{values:ie[d],onChange:e=>t({inputBorderRadius:{...ie,[d]:e}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]})),wp.element.createElement("h4",null,o("Button Border","digiblocks")),wp.element.createElement(E,{label:o("Button Border Style","digiblocks"),value:de,options:ge,onChange:e=>t({buttonBorderStyle:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(m,{label:o("Button Border Width","digiblocks")},wp.element.createElement(ue,{value:se[d],onChange:e=>t({buttonBorderWidth:{...se,[d]:e}}),min:0,max:10,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0})),wp.element.createElement(m,{label:o("Button Border Radius","digiblocks")},wp.element.createElement(D,{values:re[d],onChange:e=>t({buttonBorderRadius:{...re,[d]:e}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]}))),wp.element.createElement(u,{tab:"style",name:"shadow",title:o("Box Shadow","digiblocks"),initialOpen:!1},wp.element.createElement(he,{label:o("Container Shadow","digiblocks"),normalValue:f,hoverValue:k,onNormalChange:e=>t({boxShadow:e}),onHoverChange:e=>t({boxShadowHover:e})}),wp.element.createElement(he,{label:o("Input Shadow","digiblocks"),normalValue:y,hoverValue:w,onNormalChange:e=>t({inputBoxShadow:e}),onHoverChange:e=>t({inputBoxShadowHover:e})}),wp.element.createElement(he,{label:o("Button Shadow","digiblocks"),normalValue:x,hoverValue:v,onNormalChange:e=>t({buttonBoxShadow:e}),onHoverChange:e=>t({buttonBoxShadowHover:e})})),wp.element.createElement(u,{tab:"style",name:"spacing",title:o("Spacing","digiblocks"),initialOpen:!1},wp.element.createElement(m,{label:o("Padding","digiblocks")},wp.element.createElement(D,{values:ce[d],onChange:e=>t({padding:{...ce,[d]:e}})})),wp.element.createElement(m,{label:o("Margin","digiblocks")},wp.element.createElement(D,{values:pe[d],onChange:e=>t({margin:{...pe,[d]:e}})}))));case"advanced":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(u,{tab:"advanced",name:"animation",title:o("Animation","digiblocks"),initialOpen:!0},wp.element.createElement(E,{label:o("Animation Effect","digiblocks"),value:c,options:We,onChange:e=>t({animation:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),c&&c!=="none"&&wp.element.createElement("div",{style:{marginTop:"10px"}},wp.element.createElement(Ze,{variant:"secondary",isSecondary:!0,onClick:je,style:{width:"100%"}},o("Preview Animation","digiblocks")))),wp.element.createElement(u,{tab:"advanced",name:"visibility",title:o("Visibility","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control__help",style:{padding:"12px",backgroundColor:"#f0f6fc",border:"1px solid #c3ddfd",borderRadius:"4px",marginBottom:"16px"}},wp.element.createElement("strong",null,o("Editor Note:","digiblocks")),wp.element.createElement("br",null),o("Hidden elements appear with reduced opacity in the editor for easy editing. Visibility changes only take effect on the frontend.","digiblocks")),wp.element.createElement(C,{label:o("Hide on Desktop","digiblocks"),checked:g.desktop,onChange:e=>t({visibility:{...g,desktop:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(C,{label:o("Hide on Tablet","digiblocks"),checked:g.tablet,onChange:e=>t({visibility:{...g,tablet:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(C,{label:o("Hide on Mobile","digiblocks"),checked:g.mobile,onChange:e=>t({visibility:{...g,mobile:e}}),__nextHasNoMarginBottom:!0})),wp.element.createElement(u,{tab:"advanced",name:"additional",title:o("Additional","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control html-anchor-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"html-anchor"},o("HTML anchor","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"html-anchor",value:P||"",onChange:e=>t({anchor:e.target.value}),"aria-describedby":"html-anchor-help",autoCapitalize:"none",autoComplete:"off"})),wp.element.createElement("p",{id:"html-anchor-help",className:"components-base-control__help"},o(`Enter a word or two \u2014 without spaces \u2014 to make a unique web address just for this block, called an "anchor". Then, you'll be able to link directly to this section of your page.`,"digiblocks")," ",wp.element.createElement("a",{className:"components-external-link",href:"https://wordpress.org/documentation/article/page-jumps/",target:"_blank",rel:"external noreferrer noopener"},wp.element.createElement("span",{className:"components-external-link__contents"},o("Learn more about anchors","digiblocks")),wp.element.createElement("span",{className:"components-external-link__icon","aria-label":"(opens in a new tab)"},"\u2197")))),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"additional-css-classes"},o("Additional CSS class(es)","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"additional-css-classes",value:L||"",onChange:e=>t({customClasses:e.target.value}),"aria-describedby":"additional-css-classes-help",autoComplete:"off"})),wp.element.createElement("p",{id:"additional-css-classes-help",className:"components-base-control__help"},o("Separate multiple classes with spaces.","digiblocks")))));default:return null}},Ge=c!=="none"?` animate-${c}`:"",qe=`digiblocks-newsletter ${i}${Ge} ${L||""}`,Ye=Je({className:qe,id:P||null});return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(Ke,null,wp.element.createElement(lo,{tabs:Ie,activeTab:_e,onSelect:Fe},Ve())),wp.element.createElement("style",{dangerouslySetInnerHTML:{__html:Ee()}}),wp.element.createElement("div",{...Ye},R&&wp.element.createElement(be,{tagName:"h3",className:"digiblocks-newsletter-title",value:G,onChange:e=>t({title:e}),placeholder:o("Subscribe to our Newsletter","digiblocks")}),F&&wp.element.createElement(be,{tagName:"p",className:"digiblocks-newsletter-description",value:U,onChange:e=>t({description:e}),placeholder:o("Stay updated with our latest news and offers","digiblocks")}),wp.element.createElement("form",{className:"digiblocks-newsletter-form",onSubmit:e=>e.preventDefault()},wp.element.createElement("div",{className:"digiblocks-newsletter-fields"},N&&wp.element.createElement("div",{className:"digiblocks-newsletter-field"},wp.element.createElement("div",{className:"digiblocks-newsletter-input-container"},wp.element.createElement("input",{type:"text",className:"digiblocks-newsletter-input",placeholder:B,disabled:!0}),wp.element.createElement("svg",{className:"digiblocks-newsletter-input-icon",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 448 512",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M320 128a96 96 0 1 0 -192 0 96 96 0 1 0 192 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM32 480l384 0c-1.2-79.7-66.2-144-146.3-144l-91.4 0c-80 0-145 64.3-146.3 144zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z"})))),wp.element.createElement("div",{className:"digiblocks-newsletter-field"},wp.element.createElement("div",{className:"digiblocks-newsletter-input-container"},wp.element.createElement("input",{type:"email",className:"digiblocks-newsletter-input",placeholder:j,disabled:!0}),wp.element.createElement("svg",{className:"digiblocks-newsletter-input-icon",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M392 32L120 32c-13.3 0-24 10.7-24 24l0 166.5L77.5 207.2c-4.2-3.4-8.7-6.3-13.5-8.6L64 56C64 25.1 89.1 0 120 0L392 0c30.9 0 56 25.1 56 56l0 142.6c-4.8 2.3-9.3 5.2-13.4 8.6L416 222.5 416 56c0-13.3-10.7-24-24-24zM35 256c-1.6 0-3 1.3-3 3l0 189c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32l0-189c0-1.6-1.3-3-3-3c-.7 0-1.3 .2-1.9 .7L294.5 405.1C283.7 414 270 418.9 256 418.9s-27.7-4.9-38.5-13.8L36.8 256.7c-.5-.4-1.2-.7-1.9-.7zM0 259c0-19.3 15.6-35 35-35c8.1 0 15.9 2.8 22.2 7.9L237.8 380.3c5.1 4.2 11.6 6.5 18.2 6.5s13.1-2.3 18.2-6.5L454.9 231.9c6.3-5.1 14.1-7.9 22.2-7.9c19.3 0 35 15.6 35 35l0 189c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 259zM176 128l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 96l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16z"}))))),wp.element.createElement(be,{tagName:"button",className:"digiblocks-newsletter-button",value:q,onChange:e=>t({buttonText:e}),placeholder:o("Subscribe","digiblocks")})),wp.element.createElement("div",{className:"digiblocks-newsletter-message success"},W),wp.element.createElement("div",{className:"digiblocks-newsletter-message error"},ke)))},Le=io;var{useBlockProps:no,RichText:fe}=window.wp.blockEditor,ao=({attributes:S})=>{let{id:t,anchor:M,customClasses:i,title:P,showTitle:g,description:L,showDescription:b,emailPlaceholder:h,namePlaceholder:G,buttonText:R,showNameField:U,successMessage:F,errorMessage:j,animation:B}=S,q=B!=="none"?` animate-${B}`:"",N=`digiblocks-newsletter ${t}${q} ${i||""}`,W=no.save({className:N,id:M||null});return wp.element.createElement("div",{...W},g&&wp.element.createElement(fe.Content,{tagName:"h3",className:"digiblocks-newsletter-title",value:P}),b&&wp.element.createElement(fe.Content,{tagName:"p",className:"digiblocks-newsletter-description",value:L}),wp.element.createElement("form",{className:"digiblocks-newsletter-form",method:"post"},wp.element.createElement("div",{className:"digiblocks-newsletter-fields"},U&&wp.element.createElement("div",{className:"digiblocks-newsletter-field"},wp.element.createElement("div",{className:"digiblocks-newsletter-input-container"},wp.element.createElement("input",{type:"text",name:"digiblocks_newsletter_name",className:"digiblocks-newsletter-input",placeholder:G,required:U}),wp.element.createElement("svg",{className:"digiblocks-newsletter-input-icon",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 448 512",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M320 128a96 96 0 1 0 -192 0 96 96 0 1 0 192 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM32 480l384 0c-1.2-79.7-66.2-144-146.3-144l-91.4 0c-80 0-145 64.3-146.3 144zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z"})))),wp.element.createElement("div",{className:"digiblocks-newsletter-field"},wp.element.createElement("div",{className:"digiblocks-newsletter-input-container"},wp.element.createElement("input",{type:"email",name:"digiblocks_newsletter_email",className:"digiblocks-newsletter-input",placeholder:h,required:!0}),wp.element.createElement("svg",{className:"digiblocks-newsletter-input-icon",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"1em",height:"1em"},wp.element.createElement("path",{d:"M392 32L120 32c-13.3 0-24 10.7-24 24l0 166.5L77.5 207.2c-4.2-3.4-8.7-6.3-13.5-8.6L64 56C64 25.1 89.1 0 120 0L392 0c30.9 0 56 25.1 56 56l0 142.6c-4.8 2.3-9.3 5.2-13.4 8.6L416 222.5 416 56c0-13.3-10.7-24-24-24zM35 256c-1.6 0-3 1.3-3 3l0 189c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32l0-189c0-1.6-1.3-3-3-3c-.7 0-1.3 .2-1.9 .7L294.5 405.1C283.7 414 270 418.9 256 418.9s-27.7-4.9-38.5-13.8L36.8 256.7c-.5-.4-1.2-.7-1.9-.7zM0 259c0-19.3 15.6-35 35-35c8.1 0 15.9 2.8 22.2 7.9L237.8 380.3c5.1 4.2 11.6 6.5 18.2 6.5s13.1-2.3 18.2-6.5L454.9 231.9c6.3-5.1 14.1-7.9 22.2-7.9c19.3 0 35 15.6 35 35l0 189c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 259zM176 128l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 96l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16l-160 0c-8.8 0-16-7.2-16-16s7.2-16 16-16z"}))))),wp.element.createElement("button",{type:"submit",className:"digiblocks-newsletter-button"},wp.element.createElement(fe.Content,{value:R})),wp.element.createElement("input",{type:"hidden",name:"action",value:"digiblocks_newsletter_subscribe"}),wp.element.createElement("input",{type:"hidden",name:"digiblocks_newsletter_nonce",value:""}),wp.element.createElement("input",{type:"hidden",name:"block_id",value:t})),wp.element.createElement("div",{className:"digiblocks-newsletter-message success",style:{display:"none"}},F),wp.element.createElement("div",{className:"digiblocks-newsletter-message error",style:{display:"none"}},j))},Re=ao;var{__:p}=window.wp.i18n,{registerBlockType:ro}=window.wp.blocks;ro("digiblocks/newsletter",{apiVersion:2,title:digiBlocksData.blocks.newsletter.title,category:"digiblocks",icon:{src:()=>{let{viewbox:S,path:t}=digiBlocksData.blocks.newsletter.icon;return wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:`0 0 ${S}`,className:"digiblocks-editor-icons"},wp.element.createElement("path",{d:t}))}},description:digiBlocksData.blocks.newsletter.description,keywords:[p("newsletter","digiblocks"),p("subscribe","digiblocks"),p("email","digiblocks"),p("mailchimp","digiblocks")],supports:{html:!1,className:!1,customClassName:!1,anchor:!1},attributes:{id:{type:"string",default:""},anchor:{type:"string",default:""},visibility:{type:"object",default:{desktop:!1,tablet:!1,mobile:!1}},customClasses:{type:"string",default:""},layout:{type:"string",default:"stacked"},align:{type:"object",default:{desktop:"left",tablet:"left",mobile:"left"}},title:{type:"string",default:p("Subscribe to our Newsletter","digiblocks")},showTitle:{type:"boolean",default:!0},description:{type:"string",default:p("Stay updated with our latest news and offers","digiblocks")},showDescription:{type:"boolean",default:!0},emailPlaceholder:{type:"string",default:p("Enter your email address","digiblocks")},namePlaceholder:{type:"string",default:p("Enter your name","digiblocks")},buttonText:{type:"string",default:p("Subscribe","digiblocks")},showNameField:{type:"boolean",default:!1},successMessage:{type:"string",default:p("Thank you for subscribing!","digiblocks")},errorMessage:{type:"string",default:p("Something went wrong. Please try again.","digiblocks")},titleColor:{type:"string",default:""},titleHoverColor:{type:"string",default:""},descriptionColor:{type:"string",default:"#666666"},inputTextColor:{type:"string",default:""},inputBackgroundColor:{type:"string",default:"#ffffff"},inputBorderColor:{type:"string",default:"#e0e0e0"},inputBorderFocusColor:{type:"string",default:"#4a6cf7"},inputPlaceholderColor:{type:"string",default:"#999999"},buttonTextColor:{type:"string",default:"#ffffff"},buttonBackgroundColor:{type:"string",default:"#4a6cf7"},buttonTextHoverColor:{type:"string",default:""},buttonBackgroundHoverColor:{type:"string",default:""},buttonBorderColor:{type:"string",default:""},buttonBorderHoverColor:{type:"string",default:""},backgroundColor:{type:"string",default:""},backgroundHoverColor:{type:"string",default:""},containerBorderColor:{type:"string",default:""},containerBorderHoverColor:{type:"string",default:""},titleTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:24,tablet:22,mobile:20},fontSizeUnit:"px",fontWeight:"600",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.4,tablet:1.3,mobile:1.2},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},contentTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"normal",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},textTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"normal",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},buttonTypography:{type:"object",default:{fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"500",fontStyle:"normal",textTransform:"none",textDecoration:"none",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"}},containerBorderRadius:{type:"object",default:{desktop:{top:4,right:4,bottom:4,left:4,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},containerBorderWidth:{type:"object",default:{desktop:1,tablet:1,mobile:1}},containerBorderStyle:{type:"string",default:"none"},inputBorderRadius:{type:"object",default:{desktop:{top:4,right:4,bottom:4,left:4,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},inputBorderWidth:{type:"object",default:{desktop:1,tablet:1,mobile:1}},inputBorderStyle:{type:"string",default:"solid"},buttonBorderRadius:{type:"object",default:{desktop:{top:4,right:4,bottom:4,left:4,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},buttonBorderWidth:{type:"object",default:{desktop:1,tablet:1,mobile:1}},buttonBorderStyle:{type:"string",default:"solid"},spacing:{type:"object",default:{desktop:{value:20,unit:"px"},tablet:{value:15,unit:"px"},mobile:{value:10,unit:"px"}}},inputSpacing:{type:"object",default:{desktop:{value:10,unit:"px"},tablet:{value:8,unit:"px"},mobile:{value:6,unit:"px"}}},padding:{type:"object",default:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},margin:{type:"object",default:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},boxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},boxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.2)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},buttonBoxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},buttonBoxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.15)",horizontal:0,vertical:2,blur:8,spread:0,position:"outset"}},inputBoxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},inputBoxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.15)",horizontal:0,vertical:2,blur:4,spread:0,position:"outset"}},animation:{type:"string",default:"none"}},example:{attributes:{title:p("Subscribe to our Newsletter","digiblocks"),description:p("Stay updated with our latest news and offers","digiblocks"),layout:"stacked",showTitle:!0,showDescription:!0,showNameField:!1,buttonText:p("Subscribe","digiblocks")}},edit:Le,save:Re});})();
