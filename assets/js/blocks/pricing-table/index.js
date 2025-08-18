(()=>{var{__:t}=window.wp.i18n,{useBlockProps:kt,RichText:O,InspectorControls:xt,PanelColorSettings:G,LinkControl:yt}=window.wp.blockEditor,{SelectControl:E,RangeControl:Le,ToggleControl:de,Button:H,Tooltip:q,__experimentalToggleGroupControl:Ct,__experimentalToggleGroupControlOption:we}=window.wp.components,{useState:ge,useEffect:xe,useRef:vt}=window.wp.element,{useBlockId:St,getDimensionCSS:Q,animations:Be,animationPreview:Ve}=digi.utils,{tabIcons:He}=digi.icons,{ResponsiveControl:J,DimensionControl:K,TypographyControl:pe,BoxShadowControl:$t,CustomTabPanel:Tt,TabPanelBody:S,FontAwesomeControl:_t}=digi.components,wt=({attributes:X,setAttributes:l,clientId:ue})=>{let{id:o,anchor:he,visibility:$,customClasses:Y,tables:a,columns:Z,tableStyle:me,align:j,animation:w,titleTypography:A,headingTypography:r,textTypography:N,contentTypography:ee,buttonTypography:ye,padding:te,margin:oe,borderRadius:ie,borderWidth:le,borderStyle:ne,borderColor:ze,boxShadow:B,boxShadowHover:k,buttonRadius:Ne,buttonPadding:_,buttonBorderStyle:ae,buttonBorderWidth:re,buttonBorderColor:_e,buttonBorderHoverColor:Ce,showRibbon:ke,ribbonStyle:Ue,ribbonPosition:z,tableTextColor:L,tableBackgroundColor:Pe,headerBackgroundColor:Re,buttonTextColor:ve,buttonBackgroundColor:Se,buttonTextHoverColor:De,buttonBackgroundHoverColor:Fe,ribbonTextColor:se,ribbonBackgroundColor:ce}=X;St(o,ue,l);let[f,Ee]=ge(window.digi.responsiveState.activeDevice),[zt,Nt]=ge(!1),[We,qe]=ge(()=>{if(window.digi.uiState){let e=window.digi.uiState.getActiveTab(ue);if(e)return e}return"options"}),[s,V]=ge(0),[Oe,Qe]=ge(!1);xe(()=>{let e=()=>window.digi&&window.digi.components&&window.digi.components.FontAwesomeControl?(Qe(!0),!0):!1;if(!e()){let i=setTimeout(()=>{e()&&clearTimeout(i)},500);return()=>clearTimeout(i)}},[]),xe(()=>window.digi.responsiveState.subscribe(i=>{Ee(i)}),[]),xe(()=>{(!a||a.length===0)&&l({tables:[{id:`table-1-${Date.now().toString(36)}`,title:t("Basic Plan","digiblocks"),price:"$19",period:"/month",description:t("Great for starters","digiblocks"),iconValue:null,features:[{text:t("1 Website","digiblocks"),enabled:!0},{text:t("5GB Storage","digiblocks"),enabled:!0},{text:t("10k Visits Monthly","digiblocks"),enabled:!0},{text:t("Premium Support","digiblocks"),enabled:!1}],buttonText:t("Get Started","digiblocks"),buttonUrl:"",buttonOpenInNewTab:!1,buttonRel:"",isHighlighted:!1,ribbonText:t("Popular","digiblocks"),backgroundColor:"",headerBackgroundColor:"",textColor:"",buttonBackgroundColor:"",buttonTextColor:""},{id:`table-2-${Date.now().toString(36)}`,title:t("Pro Plan","digiblocks"),price:"$49",period:"/month",description:t("For growing businesses","digiblocks"),iconValue:null,features:[{text:t("5 Websites","digiblocks"),enabled:!0},{text:t("20GB Storage","digiblocks"),enabled:!0},{text:t("50k Visits Monthly","digiblocks"),enabled:!0},{text:t("Premium Support","digiblocks"),enabled:!0}],buttonText:t("Get Started","digiblocks"),buttonUrl:"",buttonOpenInNewTab:!1,buttonRel:"",isHighlighted:!0,ribbonText:t("Popular","digiblocks"),backgroundColor:"",headerBackgroundColor:"",textColor:"",buttonBackgroundColor:"",buttonTextColor:""}],columns:2,tableStyle:"style1",align:"center",showRibbon:!0,ribbonStyle:"corner",ribbonPosition:"right",titleTypography:A||{fontSize:{desktop:24,tablet:20,mobile:18},fontSizeUnit:"px",lineHeight:{desktop:1.4,tablet:1.3,mobile:1.2},lineHeightUnit:"em",fontWeight:"",fontFamily:""},headingTypography:r||{fontSize:{desktop:36,tablet:30,mobile:26},fontSizeUnit:"px",lineHeight:{desktop:1.2,tablet:1.2,mobile:1.2},lineHeightUnit:"em",fontWeight:"bold",fontFamily:""},textTypography:N||{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.6,tablet:1.5,mobile:1.4},lineHeightUnit:"em",fontWeight:"",fontFamily:""},contentTypography:ee||{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.6,tablet:1.5,mobile:1.4},lineHeightUnit:"em",fontWeight:"",fontFamily:""},buttonTypography:ye||{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",fontWeight:"",fontFamily:""}})},[a,l]);let Me=vt(null);xe(()=>{if(w&&w!=="none"){let e=setTimeout(()=>{Ve(o,w,Be,Me)},100);return()=>clearTimeout(e)}},[w]);let Je=()=>{Ve(o,w,Be,Me)},Ke=[{label:t("Style 1","digiblocks"),value:"style1"},{label:t("Style 2","digiblocks"),value:"style2"},{label:t("Style 3","digiblocks"),value:"style3"},{label:t("Style 4","digiblocks"),value:"style4"},{label:t("Minimal","digiblocks"),value:"minimal"}],Xe=[{label:t("Corner","digiblocks"),value:"corner"},{label:t("Banner","digiblocks"),value:"banner"},{label:t("Side","digiblocks"),value:"side"},{label:t("Flag","digiblocks"),value:"flag"}],Ye=[{label:t("Right","digiblocks"),value:"right"},{label:t("Left","digiblocks"),value:"left"}],je=[{label:t("None","digiblocks"),value:"none"},{label:t("Solid","digiblocks"),value:"solid"},{label:t("Dotted","digiblocks"),value:"dotted"},{label:t("Dashed","digiblocks"),value:"dashed"},{label:t("Double","digiblocks"),value:"double"}],Ze=[{label:t("None","digiblocks"),value:"none"},...Object.keys(Be).map(e=>({label:e.replace(/-/g," ").replace(/\b\w/g,i=>i.toUpperCase()),value:e}))],Ae=[{name:"options",title:t("Options","digiblocks"),icon:He.optionsIcon},{name:"style",title:t("Style","digiblocks"),icon:He.styleIcon},{name:"advanced",title:t("Advanced","digiblocks"),icon:He.advancedIcon}],et=()=>{let e=[...a,{id:`table-${a.length+1}-${Date.now().toString(36)}`,title:t("New Plan","digiblocks"),price:"$29",period:"/month",description:t("Add your description","digiblocks"),iconValue:null,features:[{text:t("Feature 1","digiblocks"),enabled:!0},{text:t("Feature 2","digiblocks"),enabled:!0},{text:t("Feature 3","digiblocks"),enabled:!1}],buttonText:t("Get Started","digiblocks"),buttonUrl:"",buttonOpenInNewTab:!1,buttonRel:"",isHighlighted:!1,ribbonText:t("Popular","digiblocks"),backgroundColor:"",headerBackgroundColor:"",textColor:"",buttonBackgroundColor:"",buttonTextColor:""}];l({tables:e}),V(e.length-1)},tt=e=>{if(a.length<=1)return;let i=[...a];i.splice(e,1),l({tables:i}),s>=i.length&&V(i.length-1)},ot=e=>{let n={...a[e],id:`table-${a.length+1}-${Date.now().toString(36)}`},u=[...a];u.splice(e+1,0,n),l({tables:u}),V(e+1)},it=e=>{if(e===0)return;let i=[...a],n=i[e];i[e]=i[e-1],i[e-1]=n,l({tables:i}),V(e-1)},lt=e=>{if(e===a.length-1)return;let i=[...a],n=i[e];i[e]=i[e+1],i[e+1]=n,l({tables:i}),V(e+1)},T=(e,i,n)=>{let u=[...a];u[e]={...u[e],[i]:n},l({tables:u})},nt=e=>{let i=[...a];i[e].features.push({text:t("New Feature","digiblocks"),enabled:!0}),l({tables:i})},at=(e,i)=>{if(a[e].features.length<=1)return;let n=[...a];n[e].features.splice(i,1),l({tables:n})},rt=(e,i,n,u)=>{let x=[...a];x[e].features[i]={...x[e].features[i],[n]:u},l({tables:x})},st=(e,i)=>{let n=[...a];n[e].features[i].enabled=!n[e].features[i].enabled,l({tables:n})},ct=e=>{l({tableStyle:e});let i={};switch(e){case"style1":i={tableBackgroundColor:"#ffffff",headerBackgroundColor:"#f8f9fa",tableTextColor:"#333333",buttonBackgroundColor:"#4a6cf7",buttonTextColor:"#ffffff",buttonBackgroundHoverColor:"#3151e1",buttonTextHoverColor:"#ffffff",ribbonBackgroundColor:"#4a6cf7",ribbonTextColor:"#ffffff",borderStyle:"solid",borderWidth:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},borderColor:"#e6e6e6",borderRadius:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},boxShadow:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}};break;case"style2":i={tableBackgroundColor:"#ffffff",headerBackgroundColor:"#4a6cf7",tableTextColor:"#333333",buttonBackgroundColor:"#4a6cf7",buttonTextColor:"#ffffff",buttonBackgroundHoverColor:"#3151e1",buttonTextHoverColor:"#ffffff",ribbonBackgroundColor:"#ff9800",ribbonTextColor:"#ffffff",borderStyle:"none",borderWidth:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},borderColor:"#e6e6e6",borderRadius:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},boxShadow:{enable:!0,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:4,blur:15,spread:0,position:"outset"}};break;case"style3":i={tableBackgroundColor:"#ffffff",headerBackgroundColor:"#ffffff",tableTextColor:"#333333",buttonBackgroundColor:"#4a6cf7",buttonTextColor:"#ffffff",buttonBackgroundHoverColor:"#3151e1",buttonTextHoverColor:"#ffffff",ribbonBackgroundColor:"#ff5252",ribbonTextColor:"#ffffff",borderStyle:"solid",borderWidth:{desktop:{top:3,right:3,bottom:3,left:3,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},borderColor:"#4a6cf7",borderRadius:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},boxShadow:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}};break;case"style4":i={tableBackgroundColor:"#f8f9fa",headerBackgroundColor:"#ffffff",tableTextColor:"#333333",buttonBackgroundColor:"#333333",buttonTextColor:"#ffffff",buttonBackgroundHoverColor:"#000000",buttonTextHoverColor:"#ffffff",ribbonBackgroundColor:"#333333",ribbonTextColor:"#ffffff",borderStyle:"none",borderWidth:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},borderColor:"#e6e6e6",borderRadius:{desktop:{top:16,right:16,bottom:16,left:16,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},boxShadow:{enable:!0,color:"rgba(0, 0, 0, 0.08)",horizontal:0,vertical:10,blur:25,spread:0,position:"outset"}};break;case"minimal":i={tableBackgroundColor:"transparent",headerBackgroundColor:"transparent",tableTextColor:"#333333",buttonBackgroundColor:"transparent",buttonTextColor:"#4a6cf7",buttonBackgroundHoverColor:"transparent",buttonTextHoverColor:"#3151e1",ribbonBackgroundColor:"#f8f9fa",ribbonTextColor:"#333333",borderStyle:"solid",borderWidth:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},borderColor:"#e6e6e6",borderRadius:{desktop:{top:"",right:"",bottom:0,left:0,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}},boxShadow:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}};break;default:i={}}l(i)},bt=Oe?window.digi.components.FontAwesomeControl:null,dt=()=>{let e=f,i="";ne&&ne!=="none"?i=`
				border-style: ${ne};
				border-color: ${ze||"#e6e6e6"};
				${Q(le,"border-width",e)}
				${Q(ie,"border-radius",e)}
			`:i="border: none;";let n="box-shadow: none;";B&&B.enable&&(n=`box-shadow: ${B.position==="inset"?"inset ":""}${B.horizontal}px ${B.vertical}px ${B.blur}px ${B.spread}px ${B.color};`);let u="";k&&k.enable&&(u=`box-shadow: ${k.position==="inset"?"inset ":""}${k.horizontal}px ${k.vertical}px ${k.blur}px ${k.spread}px ${k.color};`);let x=`${Q(te,"padding",e)}`,ut=`${Q(oe,"margin",e)}`,U={fontFamily:"",fontSize:{desktop:24,tablet:20,mobile:18},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.4,tablet:1.3,mobile:1.2},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"},P={fontFamily:"",fontSize:{desktop:36,tablet:30,mobile:26},fontSizeUnit:"px",fontWeight:"bold",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.2,tablet:1.2,mobile:1.2},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"},R={fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.6,tablet:1.5,mobile:1.4},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"},D={fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.6,tablet:1.5,mobile:1.4},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"},F={fontFamily:"",fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",fontWeight:"",fontStyle:"normal",textTransform:"",textDecoration:"",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em",letterSpacing:{desktop:0,tablet:0,mobile:0},letterSpacingUnit:"px"},y="",c=A||U;c.fontFamily&&(y+=`font-family: ${c.fontFamily};`),c.fontSize&&c.fontSize[e]?y+=`font-size: ${c.fontSize[e]}${c.fontSizeUnit||"px"};`:U.fontSize&&U.fontSize[e]&&(y+=`font-size: ${U.fontSize[e]}px;`),c.fontWeight&&(y+=`font-weight: ${c.fontWeight};`),c.fontStyle&&(y+=`font-style: ${c.fontStyle};`),c.textTransform&&(y+=`text-transform: ${c.textTransform};`),c.textDecoration&&(y+=`text-decoration: ${c.textDecoration};`),c.lineHeight&&c.lineHeight[e]?y+=`line-height: ${c.lineHeight[e]}${c.lineHeightUnit||"em"};`:U.lineHeight&&U.lineHeight[e]&&(y+=`line-height: ${U.lineHeight[e]}em;`),c.letterSpacing&&c.letterSpacing[e]&&(y+=`letter-spacing: ${c.letterSpacing[e]}${c.letterSpacingUnit||"px"};`);let h="",b=r||P;b.fontFamily&&(h+=`font-family: ${b.fontFamily};`),b.fontSize&&b.fontSize[e]?h+=`font-size: ${b.fontSize[e]}${b.fontSizeUnit||"px"};`:P.fontSize&&P.fontSize[e]&&(h+=`font-size: ${P.fontSize[e]}px;`),b.fontWeight?h+=`font-weight: ${b.fontWeight};`:h+="font-weight: bold;",b.fontStyle&&(h+=`font-style: ${b.fontStyle};`),b.textTransform&&(h+=`text-transform: ${b.textTransform};`),b.textDecoration&&(h+=`text-decoration: ${b.textDecoration};`),b.lineHeight&&b.lineHeight[e]?h+=`line-height: ${b.lineHeight[e]}${b.lineHeightUnit||"em"};`:P.lineHeight&&P.lineHeight[e]&&(h+=`line-height: ${P.lineHeight[e]}em;`),b.letterSpacing&&b.letterSpacing[e]&&(h+=`letter-spacing: ${b.letterSpacing[e]}${b.letterSpacingUnit||"px"};`);let m="",d=N||R;d.fontFamily&&(m+=`font-family: ${d.fontFamily};`),d.fontSize&&d.fontSize[e]?m+=`font-size: ${d.fontSize[e]}${d.fontSizeUnit||"px"};`:R.fontSize&&R.fontSize[e]&&(m+=`font-size: ${R.fontSize[e]}px;`),d.fontWeight&&(m+=`font-weight: ${d.fontWeight};`),d.fontStyle&&(m+=`font-style: ${d.fontStyle};`),d.textTransform&&(m+=`text-transform: ${d.textTransform};`),d.textDecoration&&(m+=`text-decoration: ${d.textDecoration};`),d.lineHeight&&d.lineHeight[e]?m+=`line-height: ${d.lineHeight[e]}${d.lineHeightUnit||"em"};`:R.lineHeight&&R.lineHeight[e]&&(m+=`line-height: ${R.lineHeight[e]}em;`),d.letterSpacing&&d.letterSpacing[e]&&(m+=`letter-spacing: ${d.letterSpacing[e]}${d.letterSpacingUnit||"px"};`);let C="",g=ee||D;g.fontFamily&&(C+=`font-family: ${g.fontFamily};`),g.fontSize&&g.fontSize[e]?C+=`font-size: ${g.fontSize[e]}${g.fontSizeUnit||"px"};`:D.fontSize&&D.fontSize[e]&&(C+=`font-size: ${D.fontSize[e]}px;`),g.fontWeight&&(C+=`font-weight: ${g.fontWeight};`),g.fontStyle&&(C+=`font-style: ${g.fontStyle};`),g.textTransform&&(C+=`text-transform: ${g.textTransform};`),g.textDecoration&&(C+=`text-decoration: ${g.textDecoration};`),g.lineHeight&&g.lineHeight[e]?C+=`line-height: ${g.lineHeight[e]}${g.lineHeightUnit||"em"};`:D.lineHeight&&D.lineHeight[e]&&(C+=`line-height: ${D.lineHeight[e]}em;`),g.letterSpacing&&g.letterSpacing[e]&&(C+=`letter-spacing: ${g.letterSpacing[e]}${g.letterSpacingUnit||"px"};`);let v="",p=ye||F;p.fontFamily&&(v+=`font-family: ${p.fontFamily};`),p.fontSize&&p.fontSize[e]?v+=`font-size: ${p.fontSize[e]}${p.fontSizeUnit||"px"};`:F.fontSize&&F.fontSize[e]&&(v+=`font-size: ${F.fontSize[e]}px;`),p.fontWeight&&(v+=`font-weight: ${p.fontWeight};`),p.fontStyle&&(v+=`font-style: ${p.fontStyle};`),p.textTransform&&(v+=`text-transform: ${p.textTransform};`),p.textDecoration&&(v+=`text-decoration: ${p.textDecoration};`),p.lineHeight&&p.lineHeight[e]?v+=`line-height: ${p.lineHeight[e]}${p.lineHeightUnit||"em"};`:F.lineHeight&&F.lineHeight[e]&&(v+=`line-height: ${F.lineHeight[e]}em;`),p.letterSpacing&&p.letterSpacing[e]&&(v+=`letter-spacing: ${p.letterSpacing[e]}${p.letterSpacingUnit||"px"};`);let ht=Ne||4,mt=_&&_[e]?`${Q(_,"padding",e)}`:"padding: 10px 20px",$e="";ae&&ae!=="none"?$e=`
				border-style: ${ae};
				border-color: ${_e||Se||"#4a6cf7"};
				${Q(re,"border-width",e)}
			`:$e="border: none;";let W="";switch(me){case"style1":W=`
					.${o} .digiblocks-pricing-table {
						text-align: center;
					}
					
					.${o} .digiblocks-pricing-table-header {
						display: flex;
						flex-direction: column;
						gap: 10px;
						padding: 20px;
						border-bottom: 1px solid #e6e6e6;
					}
					
					.${o} .digiblocks-pricing-table-features {
						padding: 20px;
					}
					
					.${o} .digiblocks-pricing-table-footer {
						padding: 20px;
						border-top: 1px solid #e6e6e6;
					}
				`;break;case"style2":W=`
					.${o} .digiblocks-pricing-table {
						text-align: center;
						overflow: hidden;
					}
					
					.${o} .digiblocks-pricing-table-header {
						padding: 30px 20px;
						margin: -1px -1px 0 -1px;
						color: #ffffff;
					}
					
					.${o} .digiblocks-pricing-table-title {
						color: #ffffff !important;
					}
					
					.${o} .digiblocks-pricing-table-price {
						color: #ffffff !important;
					}
					
					.${o} .digiblocks-pricing-table-description {
						color: rgba(255, 255, 255, 0.8) !important;
					}
					
					.${o} .digiblocks-pricing-table-features {
						padding: 30px 20px;
					}
					
					.${o} .digiblocks-pricing-table-footer {
						padding: 30px 20px;
					}
					
					.${o} .digiblocks-pricing-table-highlighted {
						transform: scale(1.05);
						z-index: 1;
					}
				`;break;case"style3":W=`
					.${o} .digiblocks-pricing-table {
						text-align: center;
					}
					
					.${o} .digiblocks-pricing-table-header {
						padding: 30px 20px;
					}
					
					.${o} .digiblocks-pricing-table-features {
						padding: 20px;
					}
					
					.${o} .digiblocks-pricing-table-footer {
						padding: 30px 20px;
					}
					
					.${o} .digiblocks-pricing-table-highlighted {
						border-top-width: 10px !important;
					}
				`;break;case"style4":W=`
					.${o} .digiblocks-pricing-table {
						text-align: center;
						border-radius: 16px;
					}
					
					.${o} .digiblocks-pricing-table-header {
						padding: 40px 20px 20px;
						border-radius: 16px 16px 0 0;
					}
					
					.${o} .digiblocks-pricing-table-price {
						font-size: 3rem;
						line-height: 1;
					}
					
					.${o} .digiblocks-pricing-table-features {
						padding: 20px 30px;
					}
					
					.${o} .digiblocks-pricing-table-footer {
						padding: 20px 20px 40px;
					}
					
					.${o} .digiblocks-pricing-table-button {
						padding: 15px 35px;
						border-radius: 50px;
					}
				`;break;case"minimal":W=`
					.${o} .digiblocks-pricing-table {
						text-align: center;
					}
					
					.${o} .digiblocks-pricing-table-header {
						padding: 20px;
						border-bottom: 1px solid #e6e6e6;
					}
					
					.${o} .digiblocks-pricing-table-features {
						padding: 20px;
					}
					
					.${o} .digiblocks-pricing-table-footer {
						padding: 20px;
						border-top: 1px solid #e6e6e6;
					}
					
					.${o} .digiblocks-pricing-table-button {
						background: transparent;
						border: 1px solid #4a6cf7;
						padding: 10px 25px;
					}
					
					.${o} .digiblocks-pricing-table-button:hover {
						background: #f8f9fa;
					}
				`;break;default:W=""}let I="";if(ke)switch(Ue){case"corner":I=`
						.${o} .digiblocks-pricing-table-ribbon {
							position: absolute;
							top: 0;
							${z==="right"?"right":"left"}: 0;
							background: ${ce||"#4a6cf7"};
							color: ${se||"#ffffff"};
							padding: 5px 10px;
							font-size: 12px;
							font-weight: bold;
							text-transform: uppercase;
							z-index: 2;
							${z==="right"?"border-radius: 0 0 0 4px;":"border-radius: 0 0 4px 0;"}
						}
					`;break;case"banner":I=`
						.${o} .digiblocks-pricing-table-highlighted {
							overflow: hidden;
						}

						.${o} .digiblocks-pricing-table-ribbon {
							position: absolute;
							top: 7px;
							${z==="right"?"right":"left"}: -24px;
							background: ${ce||"#4a6cf7"};
							color: ${se||"#ffffff"};
							padding: 5px 30px;
							font-size: 12px;
							font-weight: bold;
							transform: ${z==="right"?"rotate(45deg)":"rotate(-45deg)"};
							z-index: 2;
							transform-origin: center center;
						}
					`;break;case"side":I=`
						.${o} .digiblocks-pricing-table-ribbon {
							position: absolute;
							top: 30px;
							${z==="right"?"right":"left"}: 0;
							background: ${ce||"#4a6cf7"};
							color: ${se||"#ffffff"};
							padding: 5px 10px;
							font-size: 12px;
							font-weight: bold;
							${z==="right"?"border-radius: 4px 0 0 4px;":"border-radius: 0 4px 4px 0;"}
							z-index: 2;
						}
					`;break;case"flag":I=`
						.${o} .digiblocks-pricing-table-ribbon {
							position: absolute;
							top: 15px;
							${z==="right"?"right":"left"}: 15px;
							background: ${ce||"#4a6cf7"};
							color: ${se||"#ffffff"};
							padding: 8px 15px;
							font-size: 12px;
							font-weight: bold;
							border-radius: 50px;
							z-index: 2;
						}
					`;break;default:I=""}return`
			/* Pricing Table Block - ${o} */
			.${o} {
				${ut}
				width: 100%;
				position: relative;
			}
			
			/* Grid container for tables */
			.${o} .digiblocks-pricing-tables-container {
				display: grid;
				gap: 30px;
				grid-template-columns: repeat(${Z}, 1fr);
			}
			
			/* Individual pricing table */
			.${o} .digiblocks-pricing-table {
				display: flex;
				flex-direction: column;
				background-color: ${Pe||"#ffffff"};
				color: ${L||"#333333"};
				${i}
				${n}
				${x}
				position: relative;
				transition: all 0.3s ease;
			}
			
			/* Highlighted table */
			.${o} .digiblocks-pricing-table-highlighted {
				z-index: 1;
			}
			
			/* Hover effect */
			.${o} .digiblocks-pricing-table:hover {
				${k&&k.enable?u:""}
			}
			
			/* Header section */
			.${o} .digiblocks-pricing-table-header {
				background-color: ${Re||"transparent"};
				text-align: center;
			}
			
			/* Icon */
			.${o} .digiblocks-pricing-table-icon {
				display: inline-flex;
				justify-content: center;
			}

			.${o} .digiblocks-pricing-table-icon span {
				display: flex;
			}
			
			.${o} .digiblocks-pricing-table-icon svg {
				width: 50px;
				height: 50px;
			}
			
			${a.map((be,Te)=>`
				/* Custom colors for table ${Te+1} */
				.${o} .digiblocks-pricing-table:nth-child(${Te+1}) .digiblocks-pricing-table-icon svg {
					fill: ${be.iconColor||L||"#333333"};
					transition: fill 0.3s ease;
				}
				
				.${o} .digiblocks-pricing-table:nth-child(${Te+1}):hover .digiblocks-pricing-table-icon svg {
					fill: ${be.iconHoverColor||be.iconColor||L||"#333333"};
				}
			`).join("")}
			
			/* Title */
			.${o} .digiblocks-pricing-table-title {
				margin: 0;
				color: ${L||"#333333"};
				${y}
			}
			
			/* Price section */
			.${o} .digiblocks-pricing-table-price {
				color: ${L||"#333333"};
				${h}
			}
			
			.${o} .digiblocks-pricing-table-period {
				${m}
				opacity: 0.8;
			}
			
			/* Description */
			.${o} .digiblocks-pricing-table-description {
				${m}
			}
			
			/* Features section */
			.${o} .digiblocks-pricing-table-feature-wrapper {
				display: flex;
				align-items: center;
				justify-content: ${j==="center"?"center":j==="right"?"flex-end":"space-between"};
				gap: 10px;
			}

			.${o} .digiblocks-pricing-table-feature-item {
				display: flex;
				align-items: center;
				justify-content: ${j==="center"?"center":j==="right"?"flex-end":"flex-start"};
				gap: 10px;
				${C}
			}
			
			.${o} .digiblocks-pricing-table-feature-icon {
				display: inline-flex;
				align-items: center;
			}
			
			.${o} .digiblocks-pricing-table-feature-icon span {
				display: flex;
			}
			
			.${o} .digiblocks-pricing-table-feature-check {
				color: #28a745;
			}
			
			.${o} .digiblocks-pricing-table-feature-cross {
				color: #dc3545;
			}
			
			.${o} .digiblocks-pricing-table-feature-text {
				flex: 1;
			}
			
			.${o} .digiblocks-pricing-table-feature-disabled {
				opacity: 0.5;
				text-decoration: line-through;
			}
			
			/* Footer section */
			.${o} .digiblocks-pricing-table-footer {
				margin-top: auto;
				text-align: center;
			}
			
			/* Button */
			.${o} .digiblocks-pricing-table-button {
				background-color: ${Se||"#4a6cf7"};
				color: ${ve||"#ffffff"};
				${mt}
				border-radius: ${ht}px;
				cursor: pointer;
				display: inline-block;
				text-decoration: none;
				transition: all 0.3s ease;
				${$e}
				${v}
			}
			
			.${o} .digiblocks-pricing-table-button:hover {
				background-color: ${Fe||"#3151e1"};
				color: ${De||"#ffffff"};
				${Ce?`border-color: ${Ce};`:""}
			}
			
			/* Ribbon */
			${I}
			
			/* Table-specific styles */
			${W}
			
			/* Editor controls */
			.${o} .digiblocks-pricing-table-controls {
				margin-top: 20px;
				margin-bottom: 20px;
				display: flex;
				flex-wrap: wrap;
				gap: 10px;
				justify-content: center;
			}
			
			.${o} .digiblocks-table-item-controls {
				position: absolute;
				top: 5px;
				left: 5px;
				display: flex;
				gap: 5px;
				z-index: 10;
				background: rgba(255, 255, 255, 0.9);
				border-radius: 4px;
				padding: 3px;
			}
			
			.${o} .digiblocks-feature-item-controls {
				display: flex;
				gap: 5px;
			}
			
			/* Responsive styles */
			@media (max-width: 991px) {
				.${o} .digiblocks-pricing-tables-container {
					grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
				}
				
				.${o} .digiblocks-pricing-table-highlighted {
					transform: none !important;
				}
			}
			
			@media (max-width: 767px) {
				.${o} .digiblocks-pricing-tables-container {
					grid-template-columns: 1fr;
				}
			}

			/* Visibility Controls */
			${$.desktop?`
				@media (min-width: 992px) {
					.${o} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${$.tablet?`
				@media (min-width: 768px) and (max-width: 991px) {
					.${o} {
						opacity: 0.5 !important;
					}
				}
			`:""}

			${$.mobile?`
				@media (max-width: 767px) {
					.${o} {
						opacity: 0.5 !important;
					}
				}
			`:""}
		`},gt=(e,i)=>wp.element.createElement("div",{key:e.id,className:`digiblocks-pricing-table ${s===i?"digiblocks-table-active":""} ${e.isHighlighted?"digiblocks-pricing-table-highlighted":""}`,onClick:()=>V(i),style:e.backgroundColor?{backgroundColor:e.backgroundColor}:null},wp.element.createElement("div",{className:"digiblocks-table-item-controls"},wp.element.createElement(q,{text:t("Move Left","digiblocks")},wp.element.createElement(H,{icon:"arrow-left-alt2",isSmall:!0,onClick:n=>{n.stopPropagation(),it(i)},disabled:i===0})),wp.element.createElement(q,{text:t("Move Right","digiblocks")},wp.element.createElement(H,{icon:"arrow-right-alt2",isSmall:!0,onClick:n=>{n.stopPropagation(),lt(i)},disabled:i===a.length-1})),wp.element.createElement(q,{text:t("Duplicate","digiblocks")},wp.element.createElement(H,{icon:"admin-page",isSmall:!0,onClick:n=>{n.stopPropagation(),ot(i)}})),wp.element.createElement(q,{text:t("Remove","digiblocks")},wp.element.createElement(H,{icon:"trash",isSmall:!0,onClick:n=>{n.stopPropagation(),tt(i)},disabled:a.length<=1}))),ke&&e.isHighlighted&&wp.element.createElement("div",{className:"digiblocks-pricing-table-ribbon"},wp.element.createElement(O,{tagName:"span",value:e.ribbonText,onChange:n=>T(i,"ribbonText",n),placeholder:t("Popular","digiblocks")})),wp.element.createElement("div",{className:"digiblocks-pricing-table-header",style:e.headerBackgroundColor?{backgroundColor:e.headerBackgroundColor}:null},e.iconValue&&e.iconValue.svg&&wp.element.createElement("div",{className:"digiblocks-pricing-table-icon"},wp.element.createElement("span",{dangerouslySetInnerHTML:{__html:e.iconValue.svg}})),wp.element.createElement(O,{tagName:"h3",className:"digiblocks-pricing-table-title",value:e.title,onChange:n=>T(i,"title",n),placeholder:t("Plan Title","digiblocks"),style:e.textColor?{color:e.textColor}:null}),wp.element.createElement("div",{className:"digiblocks-pricing-table-price",style:e.textColor?{color:e.textColor}:null},wp.element.createElement(O,{tagName:"span",className:"digiblocks-pricing-table-amount",value:e.price,onChange:n=>T(i,"price",n),placeholder:t("$0","digiblocks")}),wp.element.createElement(O,{tagName:"span",className:"digiblocks-pricing-table-period",value:e.period,onChange:n=>T(i,"period",n),placeholder:t("/month","digiblocks")})),wp.element.createElement(O,{tagName:"div",className:"digiblocks-pricing-table-description",value:e.description,onChange:n=>T(i,"description",n),placeholder:t("Short description","digiblocks"),style:e.textColor?{color:e.textColor}:null})),wp.element.createElement("div",{className:"digiblocks-pricing-table-features"},e.features.map((n,u)=>wp.element.createElement("div",{key:`feature-${u}`,className:"digiblocks-pricing-table-feature-wrapper"},wp.element.createElement("div",{className:`digiblocks-pricing-table-feature-item ${n.enabled?"":"digiblocks-pricing-table-feature-disabled"}`},wp.element.createElement("div",{className:"digiblocks-pricing-table-feature-icon"},n.enabled?wp.element.createElement("span",{className:"digiblocks-pricing-table-feature-check"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"16",height:"16",fill:"currentColor"},wp.element.createElement("path",{d:"M470.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L192 338.7 425.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"}))):wp.element.createElement("span",{className:"digiblocks-pricing-table-feature-cross"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 320 512",width:"16",height:"16",fill:"currentColor"},wp.element.createElement("path",{d:"M310.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 210.7 54.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L114.7 256 9.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 301.3 265.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L205.3 256 310.6 150.6z"})))),wp.element.createElement(O,{tagName:"div",className:"digiblocks-pricing-table-feature-text",value:n.text,onChange:x=>rt(i,u,"text",x),placeholder:t("Feature","digiblocks"),style:e.textColor?{color:e.textColor}:null})),wp.element.createElement("div",{className:"digiblocks-feature-item-controls"},wp.element.createElement(q,{text:n.enabled?t("Disable","digiblocks"):t("Enable","digiblocks")},wp.element.createElement(H,{icon:n.enabled?"visibility":"hidden",isSmall:!0,onClick:x=>{x.stopPropagation(),st(i,u)}})),wp.element.createElement(q,{text:t("Remove","digiblocks")},wp.element.createElement(H,{icon:"trash",isSmall:!0,onClick:x=>{x.stopPropagation(),at(i,u)},disabled:e.features.length<=1}))))),wp.element.createElement(H,{variant:"secondary",isSmall:!0,onClick:n=>{n.stopPropagation(),nt(i)},style:{width:"100%",marginTop:"10px"}},t("Add Feature","digiblocks"))),e.buttonUrl&&e.buttonUrl.trim()!==""&&wp.element.createElement("div",{className:"digiblocks-pricing-table-footer"},wp.element.createElement("div",{className:"digiblocks-pricing-table-button",style:e.buttonBackgroundColor?{backgroundColor:e.buttonBackgroundColor,color:e.buttonTextColor||ve||"#ffffff"}:null},wp.element.createElement(O,{tagName:"span",value:e.buttonText,onChange:n=>T(i,"buttonText",n),placeholder:t("Get Started","digiblocks")})))),pt=()=>{switch(We){case"options":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(S,{tab:"options",name:"layout",title:t("Layout","digiblocks"),initialOpen:!0},wp.element.createElement(Le,{label:t("Columns","digiblocks"),value:Z,onChange:e=>l({columns:e}),min:1,max:4,step:1,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(E,{label:t("Table Style","digiblocks"),value:me,options:Ke,onChange:e=>ct(e),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(Ct,{label:t("Alignment","digiblocks"),value:j,onChange:e=>l({align:e}),isBlock:!0,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0},wp.element.createElement(we,{value:"left",label:t("Left","digiblocks")}),wp.element.createElement(we,{value:"center",label:t("Center","digiblocks")}),wp.element.createElement(we,{value:"right",label:t("Right","digiblocks")}))),wp.element.createElement(S,{tab:"options",name:"ribbon",title:t("Ribbon","digiblocks"),initialOpen:!1},wp.element.createElement(de,{label:t("Show Ribbon","digiblocks"),checked:ke,onChange:e=>l({showRibbon:e}),help:t("Display a ribbon on highlighted tables.","digiblocks"),__nextHasNoMarginBottom:!0}),ke&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(E,{label:t("Ribbon Style","digiblocks"),value:Ue,options:Xe,onChange:e=>l({ribbonStyle:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(E,{label:t("Ribbon Position","digiblocks"),value:z,options:Ye,onChange:e=>l({ribbonPosition:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(G,{title:t("Ribbon Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:ce,onChange:e=>l({ribbonBackgroundColor:e}),label:t("Background Color","digiblocks")},{value:se,onChange:e=>l({ribbonTextColor:e}),label:t("Text Color","digiblocks")}]}))),wp.element.createElement(S,{tab:"options",name:"table-config",title:t("Table Settings","digiblocks"),initialOpen:!1},a[s]&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement("h3",null,t("Editing Table","digiblocks")," #",s+1),wp.element.createElement(de,{label:t("Highlight This Table","digiblocks"),checked:a[s].isHighlighted,onChange:e=>T(s,"isHighlighted",e),help:t("Apply special styling to highlight this table.","digiblocks"),__nextHasNoMarginBottom:!0}),Oe?wp.element.createElement(bt,{label:t("Select Icon","digiblocks"),value:a[s].iconValue,onChange:e=>T(s,"iconValue",e)}):wp.element.createElement("div",{style:{textAlign:"center",padding:"20px 0"}},wp.element.createElement("div",{className:"components-spinner"}),wp.element.createElement("p",null,t("Loading icon selector...","digiblocks"))),a[s]&&a[s].iconValue&&wp.element.createElement(G,{title:t("Icon Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:a[s].iconColor,onChange:e=>T(s,"iconColor",e),label:t("Icon Color","digiblocks")},{value:a[s].iconHoverColor,onChange:e=>T(s,"iconHoverColor",e),label:t("Icon Hover Color","digiblocks")}]}),wp.element.createElement("div",{style:{marginTop:"15px",marginBottom:"10px"}},wp.element.createElement("p",null,wp.element.createElement("strong",null,t("Button Link","digiblocks"))),wp.element.createElement(yt,{value:a[s].buttonUrl?{url:a[s].buttonUrl,opensInNewTab:!!a[s].buttonOpenInNewTab,rel:a[s].buttonRel||""}:void 0,settings:[{id:"opensInNewTab",title:t("Open in new tab","digiblocks")},{id:"rel",title:t("Add noopener noreferrer","digiblocks")}],onChange:e=>{if(e&&e.url){let i=[...a];i[s]={...i[s],buttonUrl:e.url,buttonOpenInNewTab:!!e.opensInNewTab,buttonRel:e.rel||""},l({tables:i})}},onRemove:()=>{let e=[...a];e[s]={...e[s],buttonUrl:"",buttonOpenInNewTab:!1,buttonRel:""},l({tables:e})},suggestionsQuery:{type:"post",subtype:"any"},forceIsEditingLink:!a[s].buttonUrl})))));case"style":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(S,{tab:"style",name:"colors",title:t("Colors","digiblocks"),initialOpen:!0},wp.element.createElement(G,{title:t("Table Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:Pe,onChange:e=>l({tableBackgroundColor:e}),label:t("Background Color","digiblocks")},{value:Re,onChange:e=>l({headerBackgroundColor:e}),label:t("Header Background","digiblocks")},{value:L,onChange:e=>l({tableTextColor:e}),label:t("Text Color","digiblocks")}]}),wp.element.createElement(G,{title:t("Button Colors","digiblocks"),initialOpen:!1,enableAlpha:!0,colorSettings:[{value:Se,onChange:e=>l({buttonBackgroundColor:e}),label:t("Background Color","digiblocks")},{value:ve,onChange:e=>l({buttonTextColor:e}),label:t("Text Color","digiblocks")},{value:Fe,onChange:e=>l({buttonBackgroundHoverColor:e}),label:t("Hover Background","digiblocks")},{value:De,onChange:e=>l({buttonTextHoverColor:e}),label:t("Hover Text","digiblocks")}]})),wp.element.createElement(S,{tab:"style",name:"typography",title:t("Typography","digiblocks"),initialOpen:!1},wp.element.createElement(pe,{label:t("Title Typography","digiblocks"),value:A,onChange:e=>l({titleTypography:e}),defaults:{fontSize:{desktop:24,tablet:20,mobile:18},fontSizeUnit:"px",lineHeight:{desktop:1.4,tablet:1.3,mobile:1.2},lineHeightUnit:"em"}}),wp.element.createElement(pe,{label:t("Price Typography","digiblocks"),value:r,onChange:e=>l({headingTypography:e}),defaults:{fontSize:{desktop:36,tablet:30,mobile:26},fontSizeUnit:"px",lineHeight:{desktop:1.2,tablet:1.2,mobile:1.2},lineHeightUnit:"em"}}),wp.element.createElement(pe,{label:t("Description Typography","digiblocks"),value:N,onChange:e=>l({textTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.6,tablet:1.5,mobile:1.4},lineHeightUnit:"em"}}),wp.element.createElement(pe,{label:t("Features Typography","digiblocks"),value:ee,onChange:e=>l({contentTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.6,tablet:1.5,mobile:1.4},lineHeightUnit:"em"}}),wp.element.createElement(pe,{label:t("Button Typography","digiblocks"),value:ye,onChange:e=>l({buttonTypography:e}),defaults:{fontSize:{desktop:16,tablet:15,mobile:14},fontSizeUnit:"px",lineHeight:{desktop:1.5,tablet:1.4,mobile:1.3},lineHeightUnit:"em"}})),wp.element.createElement(S,{tab:"style",name:"borders",title:t("Borders & Shadow","digiblocks"),initialOpen:!1},wp.element.createElement(E,{label:t("Border Style","digiblocks"),value:ne,options:je,onChange:e=>l({borderStyle:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),ne!=="none"&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(J,{label:t("Border Width","digiblocks")},wp.element.createElement(K,{values:le&&le[f]?le[f]:{top:1,right:1,bottom:1,left:1,unit:"px"},onChange:e=>l({borderWidth:{...le,[f]:e}})})),wp.element.createElement(G,{title:t("Border Color","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:ze,onChange:e=>l({borderColor:e}),label:t("Border Color","digiblocks")}]})),wp.element.createElement(J,{label:t("Border Radius","digiblocks")},wp.element.createElement(K,{values:ie&&ie[f]?ie[f]:{top:8,right:8,bottom:8,left:8,unit:"px"},onChange:e=>l({borderRadius:{...ie,[f]:e}}),units:[{label:"px",value:"px"},{label:"%",value:"%"}]})),wp.element.createElement($t,{normalValue:B,hoverValue:k,onNormalChange:e=>l({boxShadow:e}),onHoverChange:e=>l({boxShadowHover:e})})),wp.element.createElement(S,{tab:"style",name:"button-style",title:t("Button Style","digiblocks"),initialOpen:!1},wp.element.createElement(Le,{label:t("Border Radius","digiblocks"),value:Ne,onChange:e=>l({buttonRadius:e}),min:0,max:50,step:1,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),wp.element.createElement(E,{label:t("Border Style","digiblocks"),value:ae,options:je,onChange:e=>l({buttonBorderStyle:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),ae!=="none"&&wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(J,{label:t("Border Width","digiblocks")},wp.element.createElement(K,{values:re&&re[f]?re[f]:{top:1,right:1,bottom:1,left:1,unit:"px"},onChange:e=>l({buttonBorderWidth:{...re,[f]:e}})})),wp.element.createElement(G,{title:t("Border Colors","digiblocks"),initialOpen:!0,enableAlpha:!0,colorSettings:[{value:_e,onChange:e=>l({buttonBorderColor:e}),label:t("Border Color","digiblocks")},{value:Ce,onChange:e=>l({buttonBorderHoverColor:e}),label:t("Border Hover Color","digiblocks")}]})),wp.element.createElement(J,{label:t("Button Padding","digiblocks")},wp.element.createElement(K,{values:_&&_[f]?_[f]:{top:10,right:20,bottom:10,left:20,unit:"px"},onChange:e=>l({buttonPadding:{..._,[f]:e}})}))),wp.element.createElement(S,{tab:"style",name:"spacing",title:t("Spacing","digiblocks"),initialOpen:!1},wp.element.createElement(J,{label:t("Padding","digiblocks")},wp.element.createElement(K,{values:te&&te[f]?te[f]:{top:0,right:0,bottom:0,left:0,unit:"px"},onChange:e=>l({padding:{...te,[f]:e}})})),wp.element.createElement(J,{label:t("Margin","digiblocks")},wp.element.createElement(K,{values:oe&&oe[f]?oe[f]:{top:0,right:0,bottom:30,left:0,unit:"px"},onChange:e=>l({margin:{...oe,[f]:e}})}))));case"advanced":return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(S,{tab:"advanced",name:"animation",title:t("Animation","digiblocks"),initialOpen:!0},wp.element.createElement(E,{label:t("Animation Effect","digiblocks"),value:w,options:Ze,onChange:e=>l({animation:e}),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),w&&w!=="none"&&wp.element.createElement("div",{style:{marginTop:"10px"}},wp.element.createElement(H,{variant:"secondary",isSecondary:!0,onClick:Je,style:{width:"100%"}},t("Preview Animation","digiblocks")))),wp.element.createElement(S,{tab:"advanced",name:"visibility",title:t("Visibility","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control__help",style:{padding:"12px",backgroundColor:"#f0f6fc",border:"1px solid #c3ddfd",borderRadius:"4px",marginBottom:"16px"}},wp.element.createElement("strong",null,t("Editor Note:","digiblocks")),wp.element.createElement("br",null),t("Hidden elements appear with reduced opacity in the editor for easy editing. Visibility changes only take effect on the frontend.","digiblocks")),wp.element.createElement(de,{label:t("Hide on Desktop","digiblocks"),checked:$.desktop,onChange:e=>l({visibility:{...$,desktop:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(de,{label:t("Hide on Tablet","digiblocks"),checked:$.tablet,onChange:e=>l({visibility:{...$,tablet:e}}),__nextHasNoMarginBottom:!0}),wp.element.createElement(de,{label:t("Hide on Mobile","digiblocks"),checked:$.mobile,onChange:e=>l({visibility:{...$,mobile:e}}),__nextHasNoMarginBottom:!0})),wp.element.createElement(S,{tab:"advanced",name:"additional",title:t("Additional","digiblocks"),initialOpen:!1},wp.element.createElement("div",{className:"components-base-control html-anchor-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"html-anchor"},t("HTML anchor","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"html-anchor",value:he||"",onChange:e=>l({anchor:e.target.value}),"aria-describedby":"html-anchor-help",autoCapitalize:"none",autoComplete:"off"})),wp.element.createElement("p",{id:"html-anchor-help",className:"components-base-control__help"},t(`Enter a word or two \u2014 without spaces \u2014 to make a unique web address just for this block, called an "anchor". Then, you'll be able to link directly to this section of your page.`,"digiblocks")," ",wp.element.createElement("a",{className:"components-external-link",href:"https://wordpress.org/documentation/article/page-jumps/",target:"_blank",rel:"external noreferrer noopener"},wp.element.createElement("span",{className:"components-external-link__contents"},t("Learn more about anchors","digiblocks")),wp.element.createElement("span",{className:"components-external-link__icon","aria-label":"(opens in a new tab)"},"\u2197")))),wp.element.createElement("div",{className:"components-base-control"},wp.element.createElement("div",{className:"components-base-control__field"},wp.element.createElement("label",{className:"components-base-control__label",htmlFor:"additional-css-classes"},t("Additional CSS class(es)","digiblocks")),wp.element.createElement("input",{className:"components-text-control__input",type:"text",id:"additional-css-classes",value:Y||"",onChange:e=>l({customClasses:e.target.value}),"aria-describedby":"additional-css-classes-help",autoComplete:"off"})),wp.element.createElement("p",{id:"additional-css-classes-help",className:"components-base-control__help"},t("Separate multiple classes with spaces.","digiblocks")))));default:return null}},ft=kt({className:`digiblocks-pricing-table-block ${o} ${Y||""}`,id:he||null});return wp.element.createElement(wp.element.Fragment,null,wp.element.createElement(xt,null,wp.element.createElement(Tt,{tabs:Ae,activeTab:We,onSelect:qe},pt())),wp.element.createElement("style",{dangerouslySetInnerHTML:{__html:dt()}}),wp.element.createElement("div",{...ft},wp.element.createElement("div",{className:"digiblocks-pricing-tables-container"},a.map((e,i)=>gt(e,i))),wp.element.createElement("div",{className:"digiblocks-pricing-table-controls"},wp.element.createElement(H,{variant:"primary",icon:"plus",onClick:et},t("Add Pricing Table","digiblocks")))))},Ie=wt;var{__:Pt}=window.wp.i18n,{useBlockProps:Rt,RichText:M}=window.wp.blockEditor,Bt=({attributes:X})=>{let{id:l,anchor:ue,customClasses:o,tables:he,columns:$,tableStyle:Y,align:a,animation:Z,showRibbon:me,ribbonStyle:j,ribbonPosition:w}=X,A=["digiblocks-pricing-table-block",l,`align-${a}`,Z!=="none"?`animate-${Z}`:"",Y?`style-${Y}`:"",o||""].filter(Boolean).join(" ");return wp.element.createElement("div",{className:A,id:ue||null},wp.element.createElement("div",{className:"digiblocks-pricing-tables-container"},he.map(r=>wp.element.createElement("div",{key:r.id,className:`digiblocks-pricing-table ${r.isHighlighted?"digiblocks-pricing-table-highlighted":""}`,style:r.backgroundColor?{backgroundColor:r.backgroundColor}:null},me&&r.isHighlighted&&wp.element.createElement("div",{className:"digiblocks-pricing-table-ribbon"},wp.element.createElement(M.Content,{value:r.ribbonText})),wp.element.createElement("div",{className:"digiblocks-pricing-table-header",style:r.headerBackgroundColor?{backgroundColor:r.headerBackgroundColor}:null},r.iconValue&&r.iconValue.svg&&wp.element.createElement("div",{className:"digiblocks-pricing-table-icon"},wp.element.createElement("span",{dangerouslySetInnerHTML:{__html:r.iconValue.svg}})),wp.element.createElement(M.Content,{tagName:"h3",className:"digiblocks-pricing-table-title",value:r.title,style:r.textColor?{color:r.textColor}:null}),wp.element.createElement("div",{className:"digiblocks-pricing-table-price",style:r.textColor?{color:r.textColor}:null},wp.element.createElement(M.Content,{tagName:"span",className:"digiblocks-pricing-table-amount",value:r.price}),wp.element.createElement(M.Content,{tagName:"span",className:"digiblocks-pricing-table-period",value:r.period})),wp.element.createElement(M.Content,{tagName:"div",className:"digiblocks-pricing-table-description",value:r.description,style:r.textColor?{color:r.textColor}:null})),wp.element.createElement("div",{className:"digiblocks-pricing-table-features"},r.features.map((N,ee)=>wp.element.createElement("div",{key:`feature-${ee}`,className:`digiblocks-pricing-table-feature-item ${N.enabled?"":"digiblocks-pricing-table-feature-disabled"}`},wp.element.createElement("div",{className:"digiblocks-pricing-table-feature-icon"},N.enabled?wp.element.createElement("span",{className:"digiblocks-pricing-table-feature-check"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 512 512",width:"16",height:"16",fill:"currentColor"},wp.element.createElement("path",{d:"M470.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L192 338.7 425.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"}))):wp.element.createElement("span",{className:"digiblocks-pricing-table-feature-cross"},wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 320 512",width:"16",height:"16",fill:"currentColor"},wp.element.createElement("path",{d:"M310.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 210.7 54.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L114.7 256 9.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 301.3 265.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L205.3 256 310.6 150.6z"})))),wp.element.createElement(M.Content,{tagName:"div",className:"digiblocks-pricing-table-feature-text",value:N.text,style:r.textColor?{color:r.textColor}:null})))),r.buttonUrl&&r.buttonUrl.trim()!==""&&wp.element.createElement("div",{className:"digiblocks-pricing-table-footer"},wp.element.createElement("a",{href:r.buttonUrl||"#",className:"digiblocks-pricing-table-button",style:r.buttonBackgroundColor?{backgroundColor:r.buttonBackgroundColor,color:r.buttonTextColor||"#ffffff"}:null,target:r.buttonOpenInNewTab?"_blank":void 0,rel:r.buttonOpenInNewTab?`noopener noreferrer ${r.buttonRel||""}`.trim():r.buttonRel||void 0},wp.element.createElement(M.Content,{tagName:"span",value:r.buttonText})))))))},Ge=Bt;var{__:fe}=window.wp.i18n,{registerBlockType:Ht}=window.wp.blocks;Ht("digiblocks/pricing-table",{apiVersion:2,title:digiBlocksData.blocks["pricing-table"].title,category:"digiblocks",icon:{src:()=>{let{viewbox:X,path:l}=digiBlocksData.blocks["pricing-table"].icon;return wp.element.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:`0 0 ${X}`,className:"digiblocks-editor-icons"},wp.element.createElement("path",{d:l}))}},description:digiBlocksData.blocks["pricing-table"].description,keywords:[fe("pricing","digiblocks"),fe("price","digiblocks"),fe("table","digiblocks"),fe("plan","digiblocks"),fe("subscription","digiblocks")],supports:{html:!1,className:!1,customClassName:!1,anchor:!1},attributes:{id:{type:"string"},anchor:{type:"string"},visibility:{type:"object",default:{desktop:!1,tablet:!1,mobile:!1}},customClasses:{type:"string"},tables:{type:"array",default:[]},columns:{type:"number",default:2},tableStyle:{type:"string",default:"style1"},align:{type:"string",default:"center"},animation:{type:"string",default:"none"},titleTypography:{type:"object",default:{}},headingTypography:{type:"object",default:{}},textTypography:{type:"object",default:{}},contentTypography:{type:"object",default:{}},buttonTypography:{type:"object",default:{}},padding:{type:"object",default:{desktop:{top:"",right:"",bottom:"",left:"",unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},margin:{type:"object",default:{desktop:{top:0,right:0,bottom:30,left:0,unit:"px"},tablet:{top:0,right:0,bottom:20,left:0,unit:"px"},mobile:{top:0,right:0,bottom:15,left:0,unit:"px"}}},borderRadius:{type:"object",default:{desktop:{top:8,right:8,bottom:8,left:8,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},borderStyle:{type:"string",default:"solid"},borderWidth:{type:"object",default:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},borderColor:{type:"string",default:"#e6e6e6"},boxShadow:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.1)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},boxShadowHover:{type:"object",default:{enable:!1,color:"rgba(0, 0, 0, 0.15)",horizontal:0,vertical:0,blur:0,spread:0,position:"outset"}},buttonRadius:{type:"number",default:4},buttonPadding:{type:"object",default:{desktop:{top:10,right:20,bottom:10,left:20,unit:"px"},tablet:{top:8,right:16,bottom:8,left:16,unit:"px"},mobile:{top:6,right:12,bottom:6,left:12,unit:"px"}}},buttonBorderStyle:{type:"string",default:"none"},buttonBorderWidth:{type:"object",default:{desktop:{top:1,right:1,bottom:1,left:1,unit:"px"},tablet:{top:"",right:"",bottom:"",left:"",unit:"px"},mobile:{top:"",right:"",bottom:"",left:"",unit:"px"}}},buttonBorderColor:{type:"string",default:""},buttonBorderHoverColor:{type:"string",default:""},showRibbon:{type:"boolean",default:!0},ribbonStyle:{type:"string",default:"corner"},ribbonPosition:{type:"string",default:"right"},tableTextColor:{type:"string",default:"#333333"},tableBackgroundColor:{type:"string",default:"#ffffff"},headerBackgroundColor:{type:"string",default:"#f8f9fa"},buttonTextColor:{type:"string",default:"#ffffff"},buttonBackgroundColor:{type:"string",default:"#4a6cf7"},buttonTextHoverColor:{type:"string",default:"#ffffff"},buttonBackgroundHoverColor:{type:"string",default:"#3151e1"},ribbonTextColor:{type:"string",default:"#ffffff"},ribbonBackgroundColor:{type:"string",default:"#4a6cf7"}},example:{attributes:{tables:[{id:"table-1-example",title:"Basic Plan",price:"$19",period:"/month",description:"Great for starters",features:[{text:"1 Website",enabled:!0},{text:"5GB Storage",enabled:!0},{text:"Premium Support",enabled:!1}],buttonText:"Get Started",isHighlighted:!1,ribbonText:"Popular"}],columns:1,tableStyle:"style1",showRibbon:!0}},edit:Ie,save:Ge});})();
