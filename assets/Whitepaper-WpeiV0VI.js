import{n as e,r as t,t as n}from"./rolldown-runtime-BLXQ4ufn.js";import{dt as r,ft as i,ut as a}from"./index-BgoRLKjH.js";function o(e,t){let n=t||{};return(e[e.length-1]===``?[...e,``]:e).join((n.padRight?` `:``)+`,`+(n.padLeft===!1?``:` `)).trim()}var s=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,c=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,l={};function u(e,t){return((t||l).jsx?c:s).test(e)}var d=/[ \t\n\f\r]/g;function f(e){return typeof e==`object`?e.type===`text`&&p(e.value):p(e)}function p(e){return e.replace(d,``)===``}var m=class{constructor(e,t,n){this.normal=t,this.property=e,n&&(this.space=n)}};m.prototype.normal={},m.prototype.property={},m.prototype.space=void 0;function h(e,t){let n={},r={};for(let t of e)Object.assign(n,t.property),Object.assign(r,t.normal);return new m(n,r,t)}function g(e){return e.toLowerCase()}var _=class{constructor(e,t){this.attribute=t,this.property=e}};_.prototype.attribute=``,_.prototype.booleanish=!1,_.prototype.boolean=!1,_.prototype.commaOrSpaceSeparated=!1,_.prototype.commaSeparated=!1,_.prototype.defined=!1,_.prototype.mustUseProperty=!1,_.prototype.number=!1,_.prototype.overloadedBoolean=!1,_.prototype.property=``,_.prototype.spaceSeparated=!1,_.prototype.space=void 0;var v=e({boolean:()=>b,booleanish:()=>x,commaOrSpaceSeparated:()=>E,commaSeparated:()=>T,number:()=>C,overloadedBoolean:()=>S,spaceSeparated:()=>w}),y=0,b=D(),x=D(),S=D(),C=D(),w=D(),T=D(),E=D();function D(){return 2**++y}var O=Object.keys(v),k=class extends _{constructor(e,t,n,r){let i=-1;if(super(e,t),ee(this,`space`,r),typeof n==`number`)for(;++i<O.length;){let e=O[i];ee(this,O[i],(n&v[e])===v[e])}}};k.prototype.defined=!0;function ee(e,t,n){n&&(e[t]=n)}function A(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let a=new k(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(a.mustUseProperty=!0),t[r]=a,n[g(r)]=r,n[g(a.attribute)]=r}return new m(t,n,e.space)}var j=A({properties:{ariaActiveDescendant:null,ariaAtomic:x,ariaAutoComplete:null,ariaBusy:x,ariaChecked:x,ariaColCount:C,ariaColIndex:C,ariaColSpan:C,ariaControls:w,ariaCurrent:null,ariaDescribedBy:w,ariaDetails:null,ariaDisabled:x,ariaDropEffect:w,ariaErrorMessage:null,ariaExpanded:x,ariaFlowTo:w,ariaGrabbed:x,ariaHasPopup:null,ariaHidden:x,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:w,ariaLevel:C,ariaLive:null,ariaModal:x,ariaMultiLine:x,ariaMultiSelectable:x,ariaOrientation:null,ariaOwns:w,ariaPlaceholder:null,ariaPosInSet:C,ariaPressed:x,ariaReadOnly:x,ariaRelevant:null,ariaRequired:x,ariaRoleDescription:w,ariaRowCount:C,ariaRowIndex:C,ariaRowSpan:C,ariaSelected:x,ariaSetSize:C,ariaSort:null,ariaValueMax:C,ariaValueMin:C,ariaValueNow:C,ariaValueText:null,role:null},transform(e,t){return t===`role`?t:`aria-`+t.slice(4).toLowerCase()}});function M(e,t){return t in e?e[t]:t}function te(e,t){return M(e,t.toLowerCase())}var ne=A({attributes:{acceptcharset:`accept-charset`,classname:`class`,htmlfor:`for`,httpequiv:`http-equiv`},mustUseProperty:[`checked`,`multiple`,`muted`,`selected`],properties:{abbr:null,accept:T,acceptCharset:w,accessKey:w,action:null,allow:null,allowFullScreen:b,allowPaymentRequest:b,allowUserMedia:b,alpha:b,alt:null,as:null,async:b,autoCapitalize:null,autoComplete:w,autoFocus:b,autoPlay:b,blocking:w,capture:null,charSet:null,checked:b,cite:null,className:w,closedBy:null,colorSpace:null,cols:C,colSpan:C,command:null,commandFor:null,content:null,contentEditable:x,controls:b,controlsList:w,coords:C|T,crossOrigin:null,data:null,dateTime:null,decoding:null,default:b,defer:b,dir:null,dirName:null,disabled:b,download:S,draggable:x,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:b,formTarget:null,headers:w,height:C,hidden:S,high:C,href:null,hrefLang:null,htmlFor:w,httpEquiv:w,id:null,imageSizes:null,imageSrcSet:null,inert:b,inputMode:null,integrity:null,is:null,isMap:b,itemId:null,itemProp:w,itemRef:w,itemScope:b,itemType:w,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:b,low:C,manifest:null,max:null,maxLength:C,media:null,method:null,min:null,minLength:C,multiple:b,muted:b,name:null,nonce:null,noModule:b,noValidate:b,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:b,optimum:C,pattern:null,ping:w,placeholder:null,playsInline:b,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:b,referrerPolicy:null,rel:w,required:b,reversed:b,rows:C,rowSpan:C,sandbox:w,scope:null,scoped:b,seamless:b,selected:b,shadowRootClonable:b,shadowRootCustomElementRegistry:b,shadowRootDelegatesFocus:b,shadowRootMode:null,shadowRootSerializable:b,shape:null,size:C,sizes:null,slot:null,span:C,spellCheck:x,src:null,srcDoc:null,srcLang:null,srcSet:null,start:C,step:null,style:null,tabIndex:C,target:null,title:null,translate:null,type:null,typeMustMatch:b,useMap:null,value:x,width:C,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:w,axis:null,background:null,bgColor:null,border:C,borderColor:null,bottomMargin:C,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:b,declare:b,event:null,face:null,frame:null,frameBorder:null,hSpace:C,leftMargin:C,link:null,longDesc:null,lowSrc:null,marginHeight:C,marginWidth:C,noResize:b,noHref:b,noShade:b,noWrap:b,object:null,profile:null,prompt:null,rev:null,rightMargin:C,rules:null,scheme:null,scrolling:x,standby:null,summary:null,text:null,topMargin:C,valueType:null,version:null,vAlign:null,vLink:null,vSpace:C,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:b,disablePictureInPicture:b,disableRemotePlayback:b,exportParts:T,part:w,prefix:null,property:null,results:C,security:null,unselectable:null},space:`html`,transform:te}),N=A({attributes:{accentHeight:`accent-height`,alignmentBaseline:`alignment-baseline`,arabicForm:`arabic-form`,baselineShift:`baseline-shift`,capHeight:`cap-height`,className:`class`,clipPath:`clip-path`,clipRule:`clip-rule`,colorInterpolation:`color-interpolation`,colorInterpolationFilters:`color-interpolation-filters`,colorProfile:`color-profile`,colorRendering:`color-rendering`,crossOrigin:`crossorigin`,dataType:`datatype`,dominantBaseline:`dominant-baseline`,enableBackground:`enable-background`,fillOpacity:`fill-opacity`,fillRule:`fill-rule`,floodColor:`flood-color`,floodOpacity:`flood-opacity`,fontFamily:`font-family`,fontSize:`font-size`,fontSizeAdjust:`font-size-adjust`,fontStretch:`font-stretch`,fontStyle:`font-style`,fontVariant:`font-variant`,fontWeight:`font-weight`,glyphName:`glyph-name`,glyphOrientationHorizontal:`glyph-orientation-horizontal`,glyphOrientationVertical:`glyph-orientation-vertical`,hrefLang:`hreflang`,horizAdvX:`horiz-adv-x`,horizOriginX:`horiz-origin-x`,horizOriginY:`horiz-origin-y`,imageRendering:`image-rendering`,letterSpacing:`letter-spacing`,lightingColor:`lighting-color`,markerEnd:`marker-end`,markerMid:`marker-mid`,markerStart:`marker-start`,maskType:`mask-type`,navDown:`nav-down`,navDownLeft:`nav-down-left`,navDownRight:`nav-down-right`,navLeft:`nav-left`,navNext:`nav-next`,navPrev:`nav-prev`,navRight:`nav-right`,navUp:`nav-up`,navUpLeft:`nav-up-left`,navUpRight:`nav-up-right`,onAbort:`onabort`,onActivate:`onactivate`,onAfterPrint:`onafterprint`,onBeforePrint:`onbeforeprint`,onBegin:`onbegin`,onCancel:`oncancel`,onCanPlay:`oncanplay`,onCanPlayThrough:`oncanplaythrough`,onChange:`onchange`,onClick:`onclick`,onClose:`onclose`,onCopy:`oncopy`,onCueChange:`oncuechange`,onCut:`oncut`,onDblClick:`ondblclick`,onDrag:`ondrag`,onDragEnd:`ondragend`,onDragEnter:`ondragenter`,onDragExit:`ondragexit`,onDragLeave:`ondragleave`,onDragOver:`ondragover`,onDragStart:`ondragstart`,onDrop:`ondrop`,onDurationChange:`ondurationchange`,onEmptied:`onemptied`,onEnd:`onend`,onEnded:`onended`,onError:`onerror`,onFocus:`onfocus`,onFocusIn:`onfocusin`,onFocusOut:`onfocusout`,onHashChange:`onhashchange`,onInput:`oninput`,onInvalid:`oninvalid`,onKeyDown:`onkeydown`,onKeyPress:`onkeypress`,onKeyUp:`onkeyup`,onLoad:`onload`,onLoadedData:`onloadeddata`,onLoadedMetadata:`onloadedmetadata`,onLoadStart:`onloadstart`,onMessage:`onmessage`,onMouseDown:`onmousedown`,onMouseEnter:`onmouseenter`,onMouseLeave:`onmouseleave`,onMouseMove:`onmousemove`,onMouseOut:`onmouseout`,onMouseOver:`onmouseover`,onMouseUp:`onmouseup`,onMouseWheel:`onmousewheel`,onOffline:`onoffline`,onOnline:`ononline`,onPageHide:`onpagehide`,onPageShow:`onpageshow`,onPaste:`onpaste`,onPause:`onpause`,onPlay:`onplay`,onPlaying:`onplaying`,onPopState:`onpopstate`,onProgress:`onprogress`,onRateChange:`onratechange`,onRepeat:`onrepeat`,onReset:`onreset`,onResize:`onresize`,onScroll:`onscroll`,onSeeked:`onseeked`,onSeeking:`onseeking`,onSelect:`onselect`,onShow:`onshow`,onStalled:`onstalled`,onStorage:`onstorage`,onSubmit:`onsubmit`,onSuspend:`onsuspend`,onTimeUpdate:`ontimeupdate`,onToggle:`ontoggle`,onUnload:`onunload`,onVolumeChange:`onvolumechange`,onWaiting:`onwaiting`,onZoom:`onzoom`,overlinePosition:`overline-position`,overlineThickness:`overline-thickness`,paintOrder:`paint-order`,panose1:`panose-1`,pointerEvents:`pointer-events`,referrerPolicy:`referrerpolicy`,renderingIntent:`rendering-intent`,shapeRendering:`shape-rendering`,stopColor:`stop-color`,stopOpacity:`stop-opacity`,strikethroughPosition:`strikethrough-position`,strikethroughThickness:`strikethrough-thickness`,strokeDashArray:`stroke-dasharray`,strokeDashOffset:`stroke-dashoffset`,strokeLineCap:`stroke-linecap`,strokeLineJoin:`stroke-linejoin`,strokeMiterLimit:`stroke-miterlimit`,strokeOpacity:`stroke-opacity`,strokeWidth:`stroke-width`,tabIndex:`tabindex`,textAnchor:`text-anchor`,textDecoration:`text-decoration`,textRendering:`text-rendering`,transformOrigin:`transform-origin`,typeOf:`typeof`,underlinePosition:`underline-position`,underlineThickness:`underline-thickness`,unicodeBidi:`unicode-bidi`,unicodeRange:`unicode-range`,unitsPerEm:`units-per-em`,vAlphabetic:`v-alphabetic`,vHanging:`v-hanging`,vIdeographic:`v-ideographic`,vMathematical:`v-mathematical`,vectorEffect:`vector-effect`,vertAdvY:`vert-adv-y`,vertOriginX:`vert-origin-x`,vertOriginY:`vert-origin-y`,wordSpacing:`word-spacing`,writingMode:`writing-mode`,xHeight:`x-height`,playbackOrder:`playbackorder`,timelineBegin:`timelinebegin`},properties:{about:E,accentHeight:C,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:C,amplitude:C,arabicForm:null,ascent:C,attributeName:null,attributeType:null,azimuth:C,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:C,by:null,calcMode:null,capHeight:C,className:w,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:C,diffuseConstant:C,direction:null,display:null,dur:null,divisor:C,dominantBaseline:null,download:b,dx:null,dy:null,edgeMode:null,editable:null,elevation:C,enableBackground:null,end:null,event:null,exponent:C,externalResourcesRequired:null,fill:null,fillOpacity:C,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:T,g2:T,glyphName:T,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:C,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:C,horizOriginX:C,horizOriginY:C,id:null,ideographic:C,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:C,k:C,k1:C,k2:C,k3:C,k4:C,kernelMatrix:E,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:C,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:C,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:C,overlineThickness:C,paintOrder:null,panose1:null,path:null,pathLength:C,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:w,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:C,pointsAtY:C,pointsAtZ:C,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:E,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:E,rev:E,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:E,requiredFeatures:E,requiredFonts:E,requiredFormats:E,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:C,specularExponent:C,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:C,strikethroughThickness:C,string:null,stroke:null,strokeDashArray:E,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:C,strokeOpacity:C,strokeWidth:null,style:null,surfaceScale:C,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:E,tabIndex:C,tableValues:null,target:null,targetX:C,targetY:C,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:E,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:C,underlineThickness:C,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:C,values:null,vAlphabetic:C,vMathematical:C,vectorEffect:null,vHanging:C,vIdeographic:C,version:null,vertAdvY:C,vertOriginX:C,vertOriginY:C,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:C,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:`svg`,transform:M}),P=A({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:`xlink`,transform(e,t){return`xlink:`+t.slice(5).toLowerCase()}}),re=A({attributes:{xmlnsxlink:`xmlns:xlink`},properties:{xmlnsXLink:null,xmlns:null},space:`xmlns`,transform:te}),ie=A({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:`xml`,transform(e,t){return`xml:`+t.slice(3).toLowerCase()}}),ae={classId:`classID`,dataType:`datatype`,itemId:`itemID`,strokeDashArray:`strokeDasharray`,strokeDashOffset:`strokeDashoffset`,strokeLineCap:`strokeLinecap`,strokeLineJoin:`strokeLinejoin`,strokeMiterLimit:`strokeMiterlimit`,typeOf:`typeof`,xLinkActuate:`xlinkActuate`,xLinkArcRole:`xlinkArcrole`,xLinkHref:`xlinkHref`,xLinkRole:`xlinkRole`,xLinkShow:`xlinkShow`,xLinkTitle:`xlinkTitle`,xLinkType:`xlinkType`,xmlnsXLink:`xmlnsXlink`},oe=/[A-Z]/g,se=/-[a-z]/g,ce=/^data[-\w.:]+$/i;function le(e,t){let n=g(t),r=t,i=_;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)===`data`&&ce.test(t)){if(t.charAt(4)===`-`){let e=t.slice(5).replace(se,de);r=`data`+e.charAt(0).toUpperCase()+e.slice(1)}else{let e=t.slice(4);if(!se.test(e)){let n=e.replace(oe,ue);n.charAt(0)!==`-`&&(n=`-`+n),t=`data`+n}}i=k}return new i(r,t)}function ue(e){return`-`+e.toLowerCase()}function de(e){return e.charAt(1).toUpperCase()}var fe=h([j,ne,P,re,ie],`html`),pe=h([j,N,P,re,ie],`svg`);function me(e){return e.join(` `).trim()}var he=/\/\*(?:[^*]|\*(?!\/))*\*\//g,ge=/\n/g,_e=/^\s*/,ve=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,ye=/^:\s*/,be=/^((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/,xe=/^[;\s]*/,Se=`
`,Ce=`/`,we=`*`,Te=``,Ee=`comment`,De=`declaration`;function Oe(e,t){if(typeof e!=`string`)throw TypeError(`First argument must be a string`);if(!e)return[];t||={};var n=1,r=1;function i(e){var t=e.match(ge);t&&(n+=t.length);var i=e.lastIndexOf(Se);r=~i?e.length-i:r+e.length}function a(){var e={line:n,column:r};return function(t){return t.position=new o(e),l(),t}}function o(e){this.start=e,this.end={line:n,column:r},this.source=t.source}o.prototype.content=e;function s(i){var a=Error(t.source+`:`+n+`:`+r+`: `+i);if(a.reason=i,a.filename=t.source,a.line=n,a.column=r,a.source=e,!t.silent)throw a}function c(t){var n=t.exec(e);if(n){var r=n[0];return i(r),e=e.slice(r.length),n}}function l(){c(_e)}function u(e){for(var t;t=d();)e.push(t);return e}function d(){var t=a();if(Ce==e.charAt(0)&&we==e.charAt(1)){for(var n=2;Te!=e.charAt(n)&&(we!=e.charAt(n)||Ce!=e.charAt(n+1));)++n;if(n+=2,Te===e.charAt(n-1))return s(`End of comment missing`);var o=e.slice(2,n-2);return r+=2,i(o),e=e.slice(n),r+=2,t({type:Ee,comment:o})}}function f(){var e=a(),t=c(ve);if(t){if(d(),!c(ye))return s(`property missing ':'`);var n=c(be),r=e({type:De,property:t[0].replace(he,Te).trim(),value:n?n[0].replace(he,Te).trim():Te});return c(xe),r}}function p(){var e=[];u(e);for(var t;t=f();)e.push(t),u(e);return e}return l(),p()}function ke(e,t){let n=null;if(!e||typeof e!=`string`)return n;let r=Oe(e),i=typeof t==`function`;return r.forEach(e=>{if(e.type!==`declaration`)return;let{property:r,value:a}=e;i?t(r,a,e):a&&(n??={},n[r]=a)}),n}var Ae=Me(`end`),je=Me(`start`);function Me(e){return t;function t(t){let n=t&&t.position&&t.position[e]||{};if(typeof n.line==`number`&&n.line>0&&typeof n.column==`number`&&n.column>0)return{line:n.line,column:n.column,offset:typeof n.offset==`number`&&n.offset>-1?n.offset:void 0}}}function Ne(e){let t=je(e),n=Ae(e);if(t&&n)return{start:t,end:n}}function Pe(e){return!e||typeof e!=`object`?``:`position`in e||`type`in e?Ie(e.position):`start`in e||`end`in e?Ie(e):`line`in e||`column`in e?Fe(e):``}function Fe(e){return Le(e&&e.line)+`:`+Le(e&&e.column)}function Ie(e){return Fe(e&&e.start)+`-`+Fe(e&&e.end)}function Le(e){return e&&typeof e==`number`?e:1}var Re=class extends Error{constructor(e,t,n){super(),typeof t==`string`&&(n=t,t=void 0);let r=``,i={},a=!1;if(t&&(i=`line`in t&&`column`in t||`start`in t&&`end`in t?{place:t}:`type`in t?{ancestors:[t],place:t.position}:{...t}),typeof e==`string`?r=e:!i.cause&&e&&(a=!0,r=e.message,i.cause=e),!i.ruleId&&!i.source&&typeof n==`string`){let e=n.indexOf(`:`);e===-1?i.ruleId=n:(i.source=n.slice(0,e),i.ruleId=n.slice(e+1))}if(!i.place&&i.ancestors){let e=i.ancestors[i.ancestors.length-1];e&&(i.place=e.position)}let o=i.place&&`start`in i.place?i.place.start:i.place;this.ancestors=i.ancestors||void 0,this.cause=i.cause||void 0,this.column=o?o.column:void 0,this.fatal=void 0,this.file=``,this.message=r,this.line=o?o.line:void 0,this.name=Pe(i.place)||`1:1`,this.place=i.place||void 0,this.reason=this.message,this.ruleId=i.ruleId||void 0,this.source=i.source||void 0,this.stack=a&&i.cause&&typeof i.cause.stack==`string`?i.cause.stack:``,this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};Object.defineProperties(Re.prototype,{file:{configurable:!0,enumerable:!0,value:``,writable:!0},name:{configurable:!0,enumerable:!0,value:``,writable:!0},reason:{configurable:!0,enumerable:!0,value:``,writable:!0},message:{configurable:!0,enumerable:!0,value:``,writable:!0},stack:{configurable:!0,enumerable:!0,value:``,writable:!0},column:{configurable:!0,enumerable:!0,writable:!0},line:{configurable:!0,enumerable:!0,writable:!0},ancestors:{configurable:!0,enumerable:!0,writable:!0},cause:{configurable:!0,enumerable:!0,writable:!0},fatal:{configurable:!0,enumerable:!0,writable:!0},place:{configurable:!0,enumerable:!0,writable:!0},ruleId:{configurable:!0,enumerable:!0,writable:!0},source:{configurable:!0,enumerable:!0,writable:!0}});var ze={}.hasOwnProperty,Be=new Map,Ve=/[A-Z]/g,He=/-([a-z])/g,Ue=new Set([`table`,`tbody`,`thead`,`tfoot`,`tr`]),We=new Set([`td`,`th`]),Ge=`https://github.com/syntax-tree/hast-util-to-jsx-runtime`;function Ke(e,t){if(!t||t.Fragment===void 0)throw TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!=`function`)throw TypeError("Expected `jsxDEV` in options when `development: true`");r=rt(n,t.jsxDEV)}else{if(typeof t.jsx!=`function`)throw TypeError("Expected `jsx` in production options");if(typeof t.jsxs!=`function`)throw TypeError("Expected `jsxs` in production options");r=nt(n,t.jsx,t.jsxs)}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||`react`,evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||!1,passKeys:t.passKeys!==!1,passNode:t.passNode||!1,schema:t.space===`svg`?pe:fe,stylePropertyNameCase:t.stylePropertyNameCase||`dom`,tableCellAlignToStyle:t.tableCellAlignToStyle!==!1},a=qe(i,e,void 0);return a&&typeof a!=`string`?a:i.create(e,i.Fragment,{children:a||void 0},void 0)}function qe(e,t,n){if(t.type===`element`)return Je(e,t,n);if(t.type===`mdxFlowExpression`||t.type===`mdxTextExpression`)return Ye(e,t);if(t.type===`mdxJsxFlowElement`||t.type===`mdxJsxTextElement`)return Ze(e,t,n);if(t.type===`mdxjsEsm`)return Xe(e,t);if(t.type===`root`)return Qe(e,t,n);if(t.type===`text`)return $e(e,t)}function Je(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()===`svg`&&r.space===`html`&&(i=pe,e.schema=i),e.ancestors.push(t);let a=lt(e,t.tagName,!1),o=it(e,t),s=ot(e,t);return Ue.has(t.tagName)&&(s=s.filter(function(e){return typeof e!=`string`||!f(e)})),et(e,o,a,t),tt(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function Ye(e,t){if(t.data&&t.data.estree&&e.evaluater){let n=t.data.estree.body[0];return n.type,e.evaluater.evaluateExpression(n.expression)}ut(e,t.position)}function Xe(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);ut(e,t.position)}function Ze(e,t,n){let r=e.schema,i=r;t.name===`svg`&&r.space===`html`&&(i=pe,e.schema=i),e.ancestors.push(t);let a=t.name===null?e.Fragment:lt(e,t.name,!0),o=at(e,t),s=ot(e,t);return et(e,o,a,t),tt(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function Qe(e,t,n){let r={};return tt(r,ot(e,t)),e.create(t,e.Fragment,r,n)}function $e(e,t){return t.value}function et(e,t,n,r){typeof n!=`string`&&n!==e.Fragment&&e.passNode&&(t.node=r)}function tt(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n)}}function nt(e,t,n){return r;function r(e,r,i,a){let o=Array.isArray(i.children)?n:t;return a?o(r,i,a):o(r,i)}}function rt(e,t){return n;function n(n,r,i,a){let o=Array.isArray(i.children),s=je(n);return t(r,i,a,o,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}function it(e,t){let n={},r,i;for(i in t.properties)if(i!==`children`&&ze.call(t.properties,i)){let a=st(e,i,t.properties[i]);if(a){let[i,o]=a;e.tableCellAlignToStyle&&i===`align`&&typeof o==`string`&&We.has(t.tagName)?r=o:n[i]=o}}if(r){let t=n.style||={};t[e.stylePropertyNameCase===`css`?`text-align`:`textAlign`]=r}return n}function at(e,t){let n={};for(let r of t.attributes)if(r.type===`mdxJsxExpressionAttribute`){if(r.data&&r.data.estree&&e.evaluater){let t=r.data.estree.body[0];t.type;let i=t.expression;i.type;let a=i.properties[0];a.type,Object.assign(n,e.evaluater.evaluateExpression(a.argument))}else ut(e,t.position)}else{let{name:i}=r,a;if(r.value&&typeof r.value==`object`){if(r.value.data&&r.value.data.estree&&e.evaluater){let t=r.value.data.estree.body[0];t.type,a=e.evaluater.evaluateExpression(t.expression)}else ut(e,t.position)}else a=r.value===null||r.value;n[i]=a}return n}function ot(e,t){let n=[],r=-1,i=e.passKeys?new Map:Be;for(;++r<t.children.length;){let a=t.children[r],o;if(e.passKeys){let e=a.type===`element`?a.tagName:a.type===`mdxJsxFlowElement`||a.type===`mdxJsxTextElement`?a.name:void 0;if(e){let t=i.get(e)||0;o=e+`-`+t,i.set(e,t+1)}}let s=qe(e,a,o);s!==void 0&&n.push(s)}return n}function st(e,t,n){if(n==null||typeof n==`number`&&Number.isNaN(n))return;let r=le(e.schema,t);return Array.isArray(n)&&(n=r.commaSeparated?o(n):me(n)),r.property===`style`?[`style`,typeof n==`object`?e.stylePropertyNameCase===`dom`?n:dt(n):ct(e,String(n))]:[e.elementAttributeNameCase===`react`&&r.space?ae[r.property]||r.property:r.attribute,n]}function ct(e,t){let n={};try{ke(t,function(t,r){if(t&&r){let i=t;i.slice(0,2)!==`--`&&(i=i.toLowerCase(),e.stylePropertyNameCase===`dom`&&(i.slice(0,4)===`-ms-`&&(i=i.slice(1)),i=i.replace(He,mt))),n[i]=r}})}catch(t){if(e.ignoreInvalidStyle)return{};let n=t,r=new Re("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:n,ruleId:`style`,source:`hast-util-to-jsx-runtime`});throw r.file=e.filePath||void 0,r.url=Ge+`#cannot-parse-style-attribute`,r}return n}function lt(e,t,n){let r;if(!n)r={type:`Literal`,value:t};else if(t.includes(`.`)){let e=t.split(`.`),n=-1,i;for(;++n<e.length;){let t=u(e[n])?{type:`Identifier`,name:e[n]}:{type:`Literal`,value:e[n]};i=i?{type:`MemberExpression`,object:i,property:t,computed:!!(n&&t.type===`Literal`),optional:!1}:t}r=i}else r=u(t)&&!/^[a-z]/.test(t)?{type:`Identifier`,name:t}:{type:`Literal`,value:t};if(r.type===`Literal`){let t=r.value;return ze.call(e.components,t)?e.components[t]:t}if(e.evaluater)return e.evaluater.evaluateExpression(r);ut(e)}function ut(e,t){let n=new Re("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:`mdx-estree`,source:`hast-util-to-jsx-runtime`});throw n.file=e.filePath||void 0,n.url=Ge+`#cannot-handle-mdx-estrees-without-createevaluater`,n}function dt(e){let t={},n;for(n in e)ze.call(e,n)&&(t[ft(n)]=e[n]);return t}function ft(e){if(e.slice(0,2)===`--`)return e;let t=e.replace(Ve,pt);return t.slice(0,3)===`ms-`&&(t=`-`+t),t}function pt(e){return`-`+e.toLowerCase()}function mt(e,t){return t.toUpperCase()}var ht={action:[`form`],cite:[`blockquote`,`del`,`ins`,`q`],data:[`object`],formAction:[`button`,`input`],href:[`a`,`area`,`base`,`link`],icon:[`menuitem`],itemId:null,manifest:[`html`],ping:[`a`,`area`],poster:[`video`],src:[`audio`,`embed`,`iframe`,`img`,`input`,`script`,`source`,`track`,`video`]},gt={};function _t(e,t){let n=t||gt;return vt(e,typeof n.includeImageAlt!=`boolean`||n.includeImageAlt,typeof n.includeHtml!=`boolean`||n.includeHtml)}function vt(e,t,n){if(bt(e)){if(`value`in e)return e.type===`html`&&!n?``:e.value;if(t&&`alt`in e&&e.alt)return e.alt;if(`children`in e)return yt(e.children,t,n)}return Array.isArray(e)?yt(e,t,n):``}function yt(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=vt(e[i],t,n);return r.join(``)}function bt(e){return!!(e&&typeof e==`object`)}var xt=document.createElement(`i`);function St(e){let t=`&`+e+`;`;xt.innerHTML=t;let n=xt.textContent;return n.charCodeAt(n.length-1)===59&&e!==`semi`?!1:n!==t&&n}function F(e,t,n,r){let i=e.length,a=0,o;if(t=t<0?-t>i?0:i+t:t>i?i:t,n=n>0?n:0,r.length<1e4)o=Array.from(r),o.unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)o=r.slice(a,a+1e4),o.unshift(t,0),e.splice(...o),a+=1e4,t+=1e4}function I(e,t){return e.length>0?(F(e,e.length,0,t),e):t}var Ct={}.hasOwnProperty;function wt(e){let t={},n=-1;for(;++n<e.length;)Tt(t,e[n]);return t}function Tt(e,t){let n;for(n in t){let r=(Ct.call(e,n)?e[n]:void 0)||(e[n]={}),i=t[n],a;if(i)for(a in i){Ct.call(r,a)||(r[a]=[]);let e=i[a];Et(r[a],Array.isArray(e)?e:e?[e]:[])}}}function Et(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add===`after`?e:r).push(t[n]);F(e,0,0,r)}function Dt(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)==65535||(n&65535)==65534||n>1114111?`�`:String.fromCodePoint(n)}function L(e){return e.replace(/[\t\n\r ]+/g,` `).replace(/^ | $/g,``).toLowerCase().toUpperCase()}var R=W(/[A-Za-z]/),z=W(/[\dA-Za-z]/),Ot=W(/[#-'*+\--9=?A-Z^-~]/);function kt(e){return e!==null&&(e<32||e===127)}var At=W(/\d/),jt=W(/[\dA-Fa-f]/),Mt=W(/[!-/:-@[-`{-~]/);function B(e){return e!==null&&e<-2}function V(e){return e!==null&&(e<0||e===32)}function H(e){return e===-2||e===-1||e===32}var Nt=W(/\p{P}|\p{S}/u),U=W(/\s/);function W(e){return t;function t(t){return t!==null&&t>-1&&e.test(String.fromCharCode(t))}}function Pt(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o=``;if(a===37&&z(e.charCodeAt(n+1))&&z(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let t=e.charCodeAt(n+1);a<56320&&t>56319&&t<57344?(o=String.fromCharCode(a,t),i=1):o=`�`}else o=String.fromCharCode(a);o&&=(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,``),i&&=(n+=i,0)}return t.join(``)+e.slice(r)}function G(e,t,n,r){let i=r?r-1:1/0,a=0;return o;function o(r){return H(r)?(e.enter(n),s(r)):t(r)}function s(r){return H(r)&&a++<i?(e.consume(r),s):(e.exit(n),t(r))}}function Ft(e,t,n,r,i,a){let o=0;return s;function s(t){return a>0&&H(t)?(e.enter(r),c(t)):l(t)}function c(t){return H(t)&&o<a?(e.consume(t),o++,c):(e.exit(r),l(t))}function l(e){return o>=i?t(e):n(e)}}var It={tokenize:Lt};function Lt(e){let t=e.attempt(this.parser.constructs.contentInitial,r,i),n;return t;function r(n){if(n===null)e.consume(n);else return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),G(e,t,`linePrefix`)}function i(t){return e.enter(`paragraph`),a(t)}function a(t){let r=e.enter(`chunkText`,{contentType:`text`,previous:n});return n&&(n.next=r),n=r,o(t)}function o(t){if(t===null)e.exit(`chunkText`),e.exit(`paragraph`),e.consume(t);else return B(t)?(e.consume(t),e.exit(`chunkText`),a):(e.consume(t),o)}}var Rt=class{constructor(){this.index=new Map,this.map=[]}add(e,t,n){zt(this,e,t,n,!1)}addBefore(e,t,n){zt(this,e,t,n,!0)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function zt(e,t,n,r,i){if(n===0&&r.length===0)return;let a=e.index.get(t);if(a){a[1]+=n,i?(r.push(...a[2]),a[2]=r):a[2].push(...r);return}let o=[t,n,r];e.map.push(o),e.index.set(t,o)}var Bt={tokenize:Ht},Vt={tokenize:Ut};function Ht(e){let t=this,n=[],r=0,i,a,o;return s;function s(i){if(r<n.length){let a=n[r];return t.containerState=a[1],e.attempt(a[0].continuation,c,l)(i)}return l(i)}function c(e){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&v();let n=t.events.length,a=n,o;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){o=t.events[a][1].end;break}_(r);let s=n;for(;s<t.events.length;)t.events[s][1].end={...o},s++;let c=new Rt;return c.add(a+1,0,t.events.slice(n)),c.add(n,s-n,[]),c.consume(t.events),l(e)}return s(e)}function l(a){if(r===n.length){if(!i)return f(a);if(i.currentConstruct&&i.currentConstruct.concrete)return m(a);t.interrupt=!(!i.currentConstruct||i._gfmTableDynamicInterruptHack)}return t.containerState={},e.check(Vt,u,d)(a)}function u(e){return i&&v(),_(r),f(e)}function d(e){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,m(e)}function f(n){return t.containerState={},e.attempt(Vt,p,m)(n)}function p(e){return r++,n.push([t.currentConstruct,t.containerState]),f(e)}function m(n){if(n===null)i&&v(),_(0),e.consume(n);else return i||=t.parser.flow(t.now()),e.enter(`chunkFlow`,{_tokenizer:i,contentType:`flow`,previous:a}),h(n)}function h(n){if(n===null)g(e.exit(`chunkFlow`),!0),_(0),e.consume(n);else return B(n)?(e.consume(n),g(e.exit(`chunkFlow`)),r=0,t.interrupt=void 0,s):(e.consume(n),h)}function g(e,n){let s=t.sliceStream(e);if(n&&s.push(null),e.previous=a,a&&(a.next=e),a=e,i.defineSkip(e.start),i.write(s),t.parser.lazy[e.start.line]){let e=i.events.length;for(;e--;)if(i.events[e][1].start.offset<o&&(!i.events[e][1].end||i.events[e][1].end.offset>o))return;let n=t.events.length,a=n,s,c;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){if(s){c=t.events[a][1].end;break}s=!0}for(_(r),e=n;e<t.events.length;)t.events[e][1].end={...c},e++;let l=new Rt;l.add(a+1,0,t.events.slice(n)),l.add(n,e-n,[]),l.consume(t.events)}}function _(r){let i=n.length;for(;i-->r;){let r=n[i];t.containerState=r[1],r[0].exit.call(t,e)}n.length=r}function v(){i.write([null]),a=void 0,i=void 0,t.containerState._closeFlow=void 0}}function Ut(e,t,n){return G(e,e.attempt(this.parser.constructs.document,t,n),`linePrefix`,this.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)}function K(e){if(e===null||V(e)||U(e))return 1;if(Nt(e))return 2}function Wt(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a))}return t}var Gt={name:`attention`,resolveAll:Kt,tokenize:qt};function Kt(e,t){let n=-1,r;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`attentionSequence`&&e[n][1]._close){let i=n;for(;i--;)if(e[i][0]===`exit`&&e[i][1].type===`attentionSequence`&&e[i][1]._open&&t.sliceSerialize(e[i][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[i][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[i][1].end.offset-e[i][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;let a=e[i][1].end.offset-e[i][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1,o={...e[i][1].end},s={...e[n][1].start};Jt(o,-a),Jt(s,a);let c={type:a>1?`strongSequence`:`emphasisSequence`,start:o,end:{...e[i][1].end}},l={type:a>1?`strongSequence`:`emphasisSequence`,start:{...e[n][1].start},end:s},u={type:a>1?`strongText`:`emphasisText`,start:{...e[i][1].end},end:{...e[n][1].start}},d={type:a>1?`strong`:`emphasis`,start:{...c.start},end:{...l.end}};e[i][1].end={...c.start},e[n][1].start={...l.end},r=[],e[i][1].end.offset-e[i][1].start.offset&&(r=I(r,[[`enter`,e[i][1],t],[`exit`,e[i][1],t]])),r=I(r,[[`enter`,d,t],[`enter`,c,t],[`exit`,c,t],[`enter`,u,t]]),r=I(r,Wt(t.parser.constructs.insideSpan.null,e.slice(i+1,n),t)),r=I(r,[[`exit`,u,t],[`enter`,l,t],[`exit`,l,t],[`exit`,d,t]]);let f=0;e[n][1].end.offset-e[n][1].start.offset&&(f=2,r=I(r,[[`enter`,e[n][1],t],[`exit`,e[n][1],t]])),F(e,i-1,n-i+3,r),n=i+r.length-f-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`attentionSequence`&&(e[n][1].type=`data`);return e}function qt(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=K(r),a;return o;function o(t){return a=t,e.enter(`attentionSequence`),s(t)}function s(o){if(o===a)return e.consume(o),s;let c=e.exit(`attentionSequence`),l=K(o),u=!l||l===2&&i||n.includes(o)&&o!==42&&o!==95,d=!i||i===2&&l||n.includes(r)&&r!==42&&r!==95;return c._open=!!(a===42?u:u&&(i||!d)),c._close=!!(a===42?d:d&&(l||!u)),t(o)}}function Jt(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}var Yt={name:`autolink`,tokenize:Xt};function Xt(e,t,n){let r=0;return i;function i(t){return e.enter(`autolink`),e.enter(`autolinkMarker`),e.consume(t),e.exit(`autolinkMarker`),e.enter(`autolinkProtocol`),a}function a(t){return R(t)?(e.consume(t),o):t===64?n(t):l(t)}function o(e){return e===43||e===45||e===46||z(e)?(r=1,s(e)):l(e)}function s(t){return t===58?(e.consume(t),r=0,c):(t===43||t===45||t===46||z(t))&&r++<32?(e.consume(t),s):(r=0,l(t))}function c(r){return r===62?(e.exit(`autolinkProtocol`),e.enter(`autolinkMarker`),e.consume(r),e.exit(`autolinkMarker`),e.exit(`autolink`),t):r===null||r===32||r===60||kt(r)?n(r):(e.consume(r),c)}function l(t){return t===64?(e.consume(t),u):Ot(t)?(e.consume(t),l):n(t)}function u(e){return z(e)?d(e):n(e)}function d(n){return n===46?(e.consume(n),r=0,u):n===62?(e.exit(`autolinkProtocol`).type=`autolinkEmail`,e.enter(`autolinkMarker`),e.consume(n),e.exit(`autolinkMarker`),e.exit(`autolink`),t):f(n)}function f(t){if((t===45||z(t))&&r++<63){let n=t===45?f:d;return e.consume(t),n}return n(t)}}var Zt={partial:!0,tokenize:Qt};function Qt(e,t,n){return r;function r(t){return H(t)?G(e,i,`linePrefix`)(t):i(t)}function i(e){return e===null||B(e)?t(e):n(e)}}var $t={continuation:{tokenize:tn},exit:nn,name:`blockQuote`,tokenize:en};function en(e,t,n){let r=this;return i;function i(t){if(t===62){let n=r.containerState;return n.open||=(e.enter(`blockQuote`,{_container:!0}),!0),e.enter(`blockQuotePrefix`),e.enter(`blockQuoteMarker`),e.consume(t),e.exit(`blockQuoteMarker`),a}return n(t)}function a(n){return H(n)?(e.enter(`blockQuotePrefixWhitespace`),e.consume(n),e.exit(`blockQuotePrefixWhitespace`),e.exit(`blockQuotePrefix`),t):(e.exit(`blockQuotePrefix`),t(n))}}function tn(e,t,n){let r=this;return i;function i(t){return H(t)?G(e,a,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):a(t)}function a(r){return e.attempt($t,t,n)(r)}}function nn(e){e.exit(`blockQuote`)}var rn={name:`characterEscape`,tokenize:an};function an(e,t,n){return r;function r(t){return e.enter(`characterEscape`),e.enter(`escapeMarker`),e.consume(t),e.exit(`escapeMarker`),i}function i(r){return Mt(r)?(e.enter(`characterEscapeValue`),e.consume(r),e.exit(`characterEscapeValue`),e.exit(`characterEscape`),t):n(r)}}var on={name:`characterReference`,tokenize:sn};function sn(e,t,n){let r=this,i=0,a,o;return s;function s(t){return e.enter(`characterReference`),e.enter(`characterReferenceMarker`),e.consume(t),e.exit(`characterReferenceMarker`),c}function c(t){return t===35?(e.enter(`characterReferenceMarkerNumeric`),e.consume(t),e.exit(`characterReferenceMarkerNumeric`),l):(e.enter(`characterReferenceValue`),a=31,o=z,u(t))}function l(t){return t===88||t===120?(e.enter(`characterReferenceMarkerHexadecimal`),e.consume(t),e.exit(`characterReferenceMarkerHexadecimal`),e.enter(`characterReferenceValue`),a=6,o=jt,u):(e.enter(`characterReferenceValue`),a=7,o=At,u(t))}function u(s){if(s===59&&i){let i=e.exit(`characterReferenceValue`);return o===z&&!St(r.sliceSerialize(i))?n(s):(e.enter(`characterReferenceMarker`),e.consume(s),e.exit(`characterReferenceMarker`),e.exit(`characterReference`),t)}return o(s)&&i++<a?(e.consume(s),u):n(s)}}var cn={partial:!0,tokenize:ln};function ln(e,t,n){let r=this;return i;function i(t){return t===null?n(t):(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),a)}function a(e){return r.parser.lazy[r.now().line]?n(e):t(e)}}var un={concrete:!0,name:`codeFenced`,tokenize:dn};function dn(e,t,n){let r=this,i={partial:!0,tokenize:x},a=0,o=0,s;return c;function c(e){return l(e)}function l(t){let n=r.events[r.events.length-1];return a=n&&n[1].type===`linePrefix`?n[2].sliceSerialize(n[1],!0).length:0,s=t,e.enter(`codeFenced`),e.enter(`codeFencedFence`),e.enter(`codeFencedFenceSequence`),u(t)}function u(t){return t===s?(o++,e.consume(t),u):o<3?n(t):(e.exit(`codeFencedFenceSequence`),H(t)?G(e,d,`whitespace`)(t):d(t))}function d(n){return n===null||B(n)?(e.exit(`codeFencedFence`),r.interrupt?t(n):e.check(cn,h,b)(n)):(e.enter(`codeFencedFenceInfo`),e.enter(`chunkString`,{contentType:`string`}),f(n))}function f(t){return t===null||B(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),d(t)):H(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),G(e,p,`whitespace`)(t)):t===96&&t===s?n(t):(e.consume(t),f)}function p(t){return t===null||B(t)?d(t):(e.enter(`codeFencedFenceMeta`),e.enter(`chunkString`,{contentType:`string`}),m(t))}function m(t){return t===null||B(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceMeta`),d(t)):t===96&&t===s?n(t):(e.consume(t),m)}function h(t){return e.attempt(i,b,g)(t)}function g(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),_}function _(t){return a>0&&H(t)?G(e,v,`linePrefix`,a+1)(t):v(t)}function v(t){return t===null||B(t)?e.check(cn,h,b)(t):(e.enter(`codeFlowValue`),y(t))}function y(t){return t===null||B(t)?(e.exit(`codeFlowValue`),v(t)):(e.consume(t),y)}function b(n){return e.exit(`codeFenced`),t(n)}function x(e,t,n){let i=0;return a;function a(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c}function c(t){return e.enter(`codeFencedFence`),H(t)?G(e,l,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):l(t)}function l(t){return t===s?(e.enter(`codeFencedFenceSequence`),u(t)):n(t)}function u(t){return t===s?(i++,e.consume(t),u):i>=o?(e.exit(`codeFencedFenceSequence`),H(t)?G(e,d,`whitespace`)(t):d(t)):n(t)}function d(r){return r===null||B(r)?(e.exit(`codeFencedFence`),t(r)):n(r)}}}var fn={name:`codeIndented`,tokenize:mn},pn={partial:!0,tokenize:hn};function mn(e,t,n){return r;function r(t){return e.enter(`codeIndented`),Ft(e,i,n,`linePrefix`,4,4)(t)}function i(t){return t===null?o(t):B(t)?e.attempt(pn,i,o)(t):(e.enter(`codeFlowValue`),a(t))}function a(t){return t===null||B(t)?(e.exit(`codeFlowValue`),i(t)):(e.consume(t),a)}function o(n){return e.exit(`codeIndented`),t(n)}}function hn(e,t,n){let r=this;return i;function i(o){return r.parser.lazy[r.now().line]?n(o):B(o)?(e.enter(`lineEnding`),e.consume(o),e.exit(`lineEnding`),i):Ft(e,t,a,`linePrefix`,4,4)(o)}function a(e){return B(e)?i(e):n(e)}}var gn={name:`codeText`,previous:vn,resolve:_n,tokenize:yn};function _n(e){let t=e.length-4,n=3,r,i;if((e[n][1].type===`lineEnding`||e[n][1].type===`space`)&&(e[t][1].type===`lineEnding`||e[t][1].type===`space`)){for(r=n;++r<t;)if(e[r][1].type===`codeTextData`){e[n][1].type=`codeTextPadding`,e[t][1].type=`codeTextPadding`,n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!==`lineEnding`&&(i=r):(r===t||e[r][1].type===`lineEnding`)&&(e[i][1].type=`codeTextData`,r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e}function vn(e){return e!==96||this.events[this.events.length-1][1].type===`characterEscape`}function yn(e,t,n){let r=0,i,a;return o;function o(t){return e.enter(`codeText`),e.enter(`codeTextSequence`),s(t)}function s(t){return t===96?(e.consume(t),r++,s):(e.exit(`codeTextSequence`),c(t))}function c(t){return t===null?n(t):t===32?(e.enter(`space`),e.consume(t),e.exit(`space`),c):t===96?(a=e.enter(`codeTextSequence`),i=0,u(t)):B(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),c):(e.enter(`codeTextData`),l(t))}function l(t){return t===null||t===32||t===96||B(t)?(e.exit(`codeTextData`),c(t)):(e.consume(t),l)}function u(n){return n===96?(e.consume(n),i++,u):i===r?(e.exit(`codeTextSequence`),e.exit(`codeText`),t(n)):(a.type=`codeTextData`,l(n))}}var bn=class{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,t){let n=t??1/0;return n<this.left.length?this.left.slice(e,n):e>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(e,t,n){let r=t||0;this.setCursor(Math.trunc(e));let i=this.right.splice(this.right.length-r,1/0);return n&&xn(this.left,n),i.reverse()}pop(){return this.setCursor(1/0),this.left.pop()}push(e){this.setCursor(1/0),this.left.push(e)}pushMany(e){this.setCursor(1/0),xn(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),xn(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0)){if(e<this.left.length){let t=this.left.splice(e,1/0);xn(this.right,t.reverse())}else{let t=this.right.splice(this.left.length+this.right.length-e,1/0);xn(this.left,t.reverse())}}}};function xn(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4}function Sn(e){let t={},n=-1,r,i,a,o,s,c,l,u=new bn(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type===`chunkFlow`&&u.get(n-1)[1].type===`listItemPrefix`&&(c=r[1]._tokenizer.events,a=0,a<c.length&&c[a][1].type===`lineEndingBlank`&&(a+=2),a<c.length&&c[a][1].type===`content`))for(;++a<c.length&&c[a][1].type!==`content`;)c[a][1].type===`chunkText`&&(c[a][1]._isInFirstContentOfListItem=!0,a++);if(r[0]===`enter`)r[1].contentType&&(Object.assign(t,Cn(u,n)),n=t[n],l=!0);else if(r[1]._container){for(a=n,i=void 0;a--;)if(o=u.get(a),o[1].type===`lineEnding`||o[1].type===`lineEndingBlank`)o[0]===`enter`&&(i&&(u.get(i)[1].type=`lineEndingBlank`),o[1].type=`lineEnding`,i=a);else if(o[1].type!==`linePrefix`&&o[1].type!==`listItemIndent`)break;i&&(r[1].end={...u.get(i)[1].start},s=u.slice(i,n),s.unshift(r),u.splice(i,n-i+1,s))}}return F(e,0,1/0,u.slice(0)),!l}function Cn(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[],o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=!0));let s=o.events,c=[],l={},u,d,f=-1,p=n,m=0,h=0,g=[h];for(;p;){for(;e.get(++i)[1]!==p;);a.push(i),p._tokenizer||(u=r.sliceStream(p),p.next||u.push(null),d&&o.defineSkip(p.start),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=!0),o.write(u),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),d=p,p=p.next}for(p=n;++f<s.length;)s[f][0]===`exit`&&s[f-1][0]===`enter`&&s[f][1].type===s[f-1][1].type&&s[f][1].start.line!==s[f][1].end.line&&(h=f+1,g.push(h),p._tokenizer=void 0,p.previous=void 0,p=p.next);for(o.events=[],p?(p._tokenizer=void 0,p.previous=void 0):g.pop(),f=g.length;f--;){let t=s.slice(g[f],g[f+1]),n=a.pop();c.push([n,n+t.length-1]),e.splice(n,2,t)}for(c.reverse(),f=-1;++f<c.length;)l[m+c[f][0]]=m+c[f][1],m+=c[f][1]-c[f][0]-1;return l}var wn={resolve:En,tokenize:Dn},Tn={partial:!0,tokenize:On};function En(e){return Sn(e),e}function Dn(e,t){let n;return r;function r(t){return e.enter(`content`),n=e.enter(`chunkContent`,{contentType:`content`}),i(t)}function i(t){return t===null?a(t):B(t)?e.check(Tn,o,a)(t):(e.consume(t),i)}function a(n){return e.exit(`chunkContent`),e.exit(`content`),t(n)}function o(t){return e.consume(t),e.exit(`chunkContent`),n.next=e.enter(`chunkContent`,{contentType:`content`,previous:n}),n=n.next,i}}function On(e,t,n){let r=this;return i;function i(t){return e.exit(`chunkContent`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),G(e,a,`linePrefix`)}function a(i){if(i===null||B(i))return n(i);let a=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes(`codeIndented`)&&a&&a[1].type===`linePrefix`&&a[2].sliceSerialize(a[1],!0).length>=4?t(i):e.interrupt(r.parser.constructs.flow,n,t)(i)}}function kn(e,t,n,r,i,a,o,s,c){let l=c||1/0,u=0;return d;function d(t){return t===60?(e.enter(r),e.enter(i),e.enter(a),e.consume(t),e.exit(a),f):t===null||t===32||t===41||kt(t)?n(t):(e.enter(r),e.enter(o),e.enter(s),e.enter(`chunkString`,{contentType:`string`}),h(t))}function f(n){return n===62?(e.enter(a),e.consume(n),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(s),e.enter(`chunkString`,{contentType:`string`}),p(n))}function p(t){return t===62?(e.exit(`chunkString`),e.exit(s),f(t)):t===null||t===60||B(t)?n(t):(e.consume(t),t===92?m:p)}function m(t){return t===60||t===62||t===92?(e.consume(t),p):p(t)}function h(i){return!u&&(i===null||i===41||V(i))?(e.exit(`chunkString`),e.exit(s),e.exit(o),e.exit(r),t(i)):u<l&&i===40?(e.consume(i),u++,h):i===41?(e.consume(i),u--,h):i===null||i===32||i===40||kt(i)?n(i):(e.consume(i),i===92?g:h)}function g(t){return t===40||t===41||t===92?(e.consume(t),h):h(t)}}function An(e,t,n,r,i,a){let o=this,s=0,c;return l;function l(t){return e.enter(r),e.enter(i),e.consume(t),e.exit(i),e.enter(a),u}function u(l){return s>999||l===null||l===91||l===93&&!c||l===94&&!s&&`_hiddenFootnoteSupport`in o.parser.constructs?n(l):l===93?(e.exit(a),e.enter(i),e.consume(l),e.exit(i),e.exit(r),t):B(l)?(e.enter(`lineEnding`),e.consume(l),e.exit(`lineEnding`),u):(e.enter(`chunkString`,{contentType:`string`}),d(l))}function d(t){return t===null||t===91||t===93||B(t)||s++>999?(e.exit(`chunkString`),u(t)):(e.consume(t),c||=!H(t),t===92?f:d)}function f(t){return t===91||t===92||t===93?(e.consume(t),s++,d):d(t)}}function jn(e,t,n,r,i,a){let o;return s;function s(t){return t===34||t===39||t===40?(e.enter(r),e.enter(i),e.consume(t),e.exit(i),o=t===40?41:t,c):n(t)}function c(n){return n===o?(e.enter(i),e.consume(n),e.exit(i),e.exit(r),t):(e.enter(a),l(n))}function l(t){return t===o?(e.exit(a),c(o)):t===null?n(t):B(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),G(e,l,`linePrefix`)):(e.enter(`chunkString`,{contentType:`string`}),u(t))}function u(t){return t===o||t===null||B(t)?(e.exit(`chunkString`),l(t)):(e.consume(t),t===92?d:u)}function d(t){return t===o||t===92?(e.consume(t),u):u(t)}}function Mn(e,t){let n;return r;function r(i){return B(i)?(e.enter(`lineEnding`),e.consume(i),e.exit(`lineEnding`),n=!0,r):H(i)?G(e,r,n?`linePrefix`:`lineSuffix`)(i):t(i)}}var Nn={name:`definition`,tokenize:Fn},Pn={partial:!0,tokenize:In};function Fn(e,t,n){let r=this,i;return a;function a(t){return e.enter(`definition`),o(t)}function o(t){return An.call(r,e,s,n,`definitionLabel`,`definitionLabelMarker`,`definitionLabelString`)(t)}function s(t){return i=L(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),c):n(t)}function c(t){return V(t)?Mn(e,l)(t):l(t)}function l(t){return kn(e,u,n,`definitionDestination`,`definitionDestinationLiteral`,`definitionDestinationLiteralMarker`,`definitionDestinationRaw`,`definitionDestinationString`)(t)}function u(t){return e.attempt(Pn,d,d)(t)}function d(t){return H(t)?G(e,f,`whitespace`)(t):f(t)}function f(a){return a===null||B(a)?(e.exit(`definition`),r.parser.defined.push(i),t(a)):n(a)}}function In(e,t,n){return r;function r(t){return V(t)?Mn(e,i)(t):n(t)}function i(t){return jn(e,a,n,`definitionTitle`,`definitionTitleMarker`,`definitionTitleString`)(t)}function a(t){return H(t)?G(e,o,`whitespace`)(t):o(t)}function o(e){return e===null||B(e)?t(e):n(e)}}var Ln={name:`hardBreakEscape`,tokenize:Rn};function Rn(e,t,n){return r;function r(t){return e.enter(`hardBreakEscape`),e.consume(t),i}function i(r){return B(r)?(e.exit(`hardBreakEscape`),t(r)):n(r)}}var zn={name:`headingAtx`,resolve:Bn,tokenize:Vn};function Bn(e,t){let n=e.length-2,r=3;if(e[r][1].type===`whitespace`&&(r+=2),n-2>r&&e[n][1].type===`whitespace`&&(n-=2),e[n][1].type===`atxHeadingSequence`&&(r===n-1||n-4>r&&e[n-2][1].type===`whitespace`)&&(n-=r+1===n?2:4),n>r){let i={type:`atxHeadingText`,start:e[r][1].start,end:e[n][1].end},a={type:`chunkText`,start:e[r][1].start,end:e[n][1].end,contentType:`text`};F(e,r,n-r+1,[[`enter`,i,t],[`enter`,a,t],[`exit`,a,t],[`exit`,i,t]])}return e}function Vn(e,t,n){let r=0;return i;function i(t){return e.enter(`atxHeading`),a(t)}function a(t){return e.enter(`atxHeadingSequence`),o(t)}function o(t){return t===35&&r++<6?(e.consume(t),o):t===null||V(t)?(e.exit(`atxHeadingSequence`),s(t)):n(t)}function s(n){return n===35?(e.enter(`atxHeadingSequence`),c(n)):n===null||B(n)?(e.exit(`atxHeading`),t(n)):H(n)?G(e,s,`whitespace`)(n):(e.enter(`atxHeadingText`),l(n))}function c(t){return t===35?(e.consume(t),c):(e.exit(`atxHeadingSequence`),s(t))}function l(t){return t===null||t===35||V(t)?(e.exit(`atxHeadingText`),s(t)):(e.consume(t),l)}}var Hn=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`),Un=[`pre`,`script`,`style`,`textarea`],Wn={concrete:!0,name:`htmlFlow`,resolveTo:Kn,tokenize:qn},Gn={partial:!0,tokenize:Jn};function Kn(e){let t=e.length;for(;t--&&(e[t][0]!==`enter`||e[t][1].type!==`htmlFlow`););return t>1&&e[t-2][1].type===`linePrefix`&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function qn(e,t,n){let r=this,i,a,o,s,c;return l;function l(e){return u(e)}function u(t){return e.enter(`htmlFlow`),e.enter(`htmlFlowData`),e.consume(t),d}function d(s){return s===33?(e.consume(s),f):s===47?(e.consume(s),a=!0,h):s===63?(e.consume(s),i=3,r.interrupt?t:N):R(s)?(e.consume(s),o=String.fromCharCode(s),g):n(s)}function f(a){return a===45?(e.consume(a),i=2,p):a===91?(e.consume(a),i=5,s=0,m):R(a)?(e.consume(a),i=4,r.interrupt?t:N):n(a)}function p(i){return i===45?(e.consume(i),r.interrupt?t:N):n(i)}function m(i){return i===`CDATA[`.charCodeAt(s++)?(e.consume(i),s===6?r.interrupt?t:O:m):n(i)}function h(t){return R(t)?(e.consume(t),o=String.fromCharCode(t),g):n(t)}function g(s){if(s===null||s===47||s===62||V(s)){let c=s===47,l=o.toLowerCase();return!c&&!a&&Un.includes(l)?(i=1,r.interrupt?t(s):O(s)):Hn.includes(o.toLowerCase())?(i=6,c?(e.consume(s),_):r.interrupt?t(s):O(s)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(s):a?v(s):y(s))}return s===45||z(s)?(e.consume(s),o+=String.fromCharCode(s),g):n(s)}function _(i){return i===62?(e.consume(i),r.interrupt?t:O):n(i)}function v(t){return H(t)?(e.consume(t),v):E(t)}function y(t){return t===47?(e.consume(t),E):t===58||t===95||R(t)?(e.consume(t),b):H(t)?(e.consume(t),y):E(t)}function b(t){return t===45||t===46||t===58||t===95||z(t)?(e.consume(t),b):x(t)}function x(t){return t===61?(e.consume(t),S):H(t)?(e.consume(t),x):y(t)}function S(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),c=t,C):H(t)?(e.consume(t),S):w(t)}function C(t){return t===c?(e.consume(t),c=null,T):t===null||B(t)?n(t):(e.consume(t),C)}function w(t){return t===null||t===34||t===39||t===47||t===60||t===61||t===62||t===96||V(t)?x(t):(e.consume(t),w)}function T(e){return e===47||e===62||H(e)?y(e):n(e)}function E(t){return t===62?(e.consume(t),D):n(t)}function D(t){return t===null||B(t)?O(t):H(t)?(e.consume(t),D):n(t)}function O(t){return t===45&&i===2?(e.consume(t),j):t===60&&i===1?(e.consume(t),M):t===62&&i===4?(e.consume(t),P):t===63&&i===3?(e.consume(t),N):t===93&&i===5?(e.consume(t),ne):B(t)&&(i===6||i===7)?(e.exit(`htmlFlowData`),e.check(Gn,re,k)(t)):t===null||B(t)?(e.exit(`htmlFlowData`),k(t)):(e.consume(t),O)}function k(t){return e.check(cn,ee,re)(t)}function ee(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),A}function A(t){return t===null||B(t)?k(t):(e.enter(`htmlFlowData`),O(t))}function j(t){return t===45?(e.consume(t),N):O(t)}function M(t){return t===47?(e.consume(t),o=``,te):O(t)}function te(t){if(t===62){let n=o.toLowerCase();return Un.includes(n)?(e.consume(t),P):O(t)}return R(t)&&o.length<8?(e.consume(t),o+=String.fromCharCode(t),te):O(t)}function ne(t){return t===93?(e.consume(t),N):O(t)}function N(t){return t===62?(e.consume(t),P):t===45&&i===2?(e.consume(t),N):O(t)}function P(t){return t===null||B(t)?(e.exit(`htmlFlowData`),re(t)):(e.consume(t),P)}function re(n){return e.exit(`htmlFlow`),t(n)}}function Jn(e,t,n){return r;function r(r){return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),e.attempt(Zt,t,n)}}var Yn={name:`htmlText`,tokenize:Xn};function Xn(e,t,n){let r=this,i,a,o;return s;function s(t){return e.enter(`htmlText`),e.enter(`htmlTextData`),e.consume(t),c}function c(t){return t===33?(e.consume(t),l):t===47?(e.consume(t),x):t===63?(e.consume(t),y):R(t)?(e.consume(t),w):n(t)}function l(t){return t===45?(e.consume(t),u):t===91?(e.consume(t),a=0,m):R(t)?(e.consume(t),v):n(t)}function u(t){return t===45?(e.consume(t),p):n(t)}function d(t){return t===null?n(t):t===45?(e.consume(t),f):B(t)?(o=d,M(t)):(e.consume(t),d)}function f(t){return t===45?(e.consume(t),p):d(t)}function p(e){return e===62?j(e):e===45?f(e):d(e)}function m(t){return t===`CDATA[`.charCodeAt(a++)?(e.consume(t),a===6?h:m):n(t)}function h(t){return t===null?n(t):t===93?(e.consume(t),g):B(t)?(o=h,M(t)):(e.consume(t),h)}function g(t){return t===93?(e.consume(t),_):h(t)}function _(t){return t===62?j(t):t===93?(e.consume(t),_):h(t)}function v(t){return t===null||t===62?j(t):B(t)?(o=v,M(t)):(e.consume(t),v)}function y(t){return t===null?n(t):t===63?(e.consume(t),b):B(t)?(o=y,M(t)):(e.consume(t),y)}function b(e){return e===62?j(e):y(e)}function x(t){return R(t)?(e.consume(t),S):n(t)}function S(t){return t===45||z(t)?(e.consume(t),S):C(t)}function C(t){return B(t)?(o=C,M(t)):H(t)?(e.consume(t),C):j(t)}function w(t){return t===45||z(t)?(e.consume(t),w):t===47||t===62||V(t)?T(t):n(t)}function T(t){return t===47?(e.consume(t),j):t===58||t===95||R(t)?(e.consume(t),E):B(t)?(o=T,M(t)):H(t)?(e.consume(t),T):j(t)}function E(t){return t===45||t===46||t===58||t===95||z(t)?(e.consume(t),E):D(t)}function D(t){return t===61?(e.consume(t),O):B(t)?(o=D,M(t)):H(t)?(e.consume(t),D):T(t)}function O(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),i=t,k):B(t)?(o=O,M(t)):H(t)?(e.consume(t),O):(e.consume(t),ee)}function k(t){return t===i?(e.consume(t),i=void 0,A):t===null?n(t):B(t)?(o=k,M(t)):(e.consume(t),k)}function ee(t){return t===null||t===34||t===39||t===60||t===61||t===96?n(t):t===47||t===62||V(t)?T(t):(e.consume(t),ee)}function A(e){return e===47||e===62||V(e)?T(e):n(e)}function j(r){return r===62?(e.consume(r),e.exit(`htmlTextData`),e.exit(`htmlText`),t):n(r)}function M(t){return e.exit(`htmlTextData`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),te}function te(t){return H(t)?G(e,ne,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):ne(t)}function ne(t){return e.enter(`htmlTextData`),o(t)}}var Zn={name:`labelEnd`,resolveAll:tr,resolveTo:nr,tokenize:rr},Qn={tokenize:ir},$n={tokenize:ar},er={tokenize:or};function tr(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type===`labelImage`||r.type===`labelLink`||r.type===`labelEnd`){let e=r.type===`labelImage`?4:2;r.type=`data`,t+=e}}return e.length!==n.length&&F(e,0,e.length,n),e}function nr(e,t){let n=e.length,r=0,i,a,o;for(;n--;){let t=e[n][1];if(i){if(t.type===`link`||t.type===`labelLink`&&t._inactive)break;e[n][0]===`enter`&&t.type===`labelLink`&&(t._inactive=!0)}else if(a){if(e[n][0]===`enter`&&(t.type===`labelImage`||t.type===`labelLink`)&&!t._balanced&&(i=n,t.type!==`labelLink`)){r=2;break}}else t.type===`labelEnd`&&(a=n)}let s={type:e[i][1].type===`labelLink`?`link`:`image`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}},c={type:`label`,start:{...e[i][1].start},end:{...e[a][1].end}},l={type:`labelText`,start:{...e[i+r+2][1].end},end:{...e[a-2][1].start}};return o=[[`enter`,s,t],[`enter`,c,t]],o=I(o,e.slice(i+1,i+r+3)),o=I(o,[[`enter`,l,t]]),o=I(o,Wt(t.parser.constructs.insideSpan.null,e.slice(i+r+4,a-3),t)),o=I(o,[[`exit`,l,t],e[a-2],e[a-1],[`exit`,c,t]]),o=I(o,e.slice(a+1)),o=I(o,[[`exit`,s,t]]),F(e,i,e.length,o),e}function rr(e,t,n){let r=this,i=r._labelStarts,a,o;if(i){for(;i.length>0&&i[i.length-1]._balanced;)i.pop();a=i[i.length-1]}return s;function s(t){return a?a._inactive?d(t):(o=r.parser.defined.includes(L(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter(`labelEnd`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),e.exit(`labelEnd`),c):n(t)}function c(t){return t===40?e.attempt(Qn,u,o?u:d)(t):t===91?e.attempt($n,u,o?l:d)(t):o?u(t):d(t)}function l(t){return e.attempt(er,u,d)(t)}function u(e){return i.pop(),t(e)}function d(e){return a._balanced=!0,n(e)}}function ir(e,t,n){return r;function r(t){return e.enter(`resource`),e.enter(`resourceMarker`),e.consume(t),e.exit(`resourceMarker`),i}function i(t){return V(t)?Mn(e,a)(t):a(t)}function a(t){return t===41?u(t):kn(e,o,s,`resourceDestination`,`resourceDestinationLiteral`,`resourceDestinationLiteralMarker`,`resourceDestinationRaw`,`resourceDestinationString`,32)(t)}function o(t){return V(t)?Mn(e,c)(t):u(t)}function s(e){return n(e)}function c(t){return t===34||t===39||t===40?jn(e,l,n,`resourceTitle`,`resourceTitleMarker`,`resourceTitleString`)(t):u(t)}function l(t){return V(t)?Mn(e,u)(t):u(t)}function u(r){return r===41?(e.enter(`resourceMarker`),e.consume(r),e.exit(`resourceMarker`),e.exit(`resource`),t):n(r)}}function ar(e,t,n){let r=this;return i;function i(t){return An.call(r,e,a,o,`reference`,`referenceMarker`,`referenceString`)(t)}function a(e){return r.parser.defined.includes(L(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(e):n(e)}function o(e){return n(e)}}function or(e,t,n){return r;function r(t){return e.enter(`reference`),e.enter(`referenceMarker`),e.consume(t),e.exit(`referenceMarker`),i}function i(r){return r===93?(e.enter(`referenceMarker`),e.consume(r),e.exit(`referenceMarker`),e.exit(`reference`),t):n(r)}}var sr={name:`labelStartImage`,resolveAll:Zn.resolveAll,tokenize:cr};function cr(e,t,n){let r=this,i;return a;function a(t){return e.enter(`labelImage`),e.enter(`labelImageMarker`),e.consume(t),e.exit(`labelImageMarker`),o}function o(t){return t===91?(e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelImage`),s):n(t)}function s(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var lr={name:`labelStartLink`,resolveAll:Zn.resolveAll,tokenize:ur};function ur(e,t,n){let r=this,i;return a;function a(t){return e.enter(`labelLink`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelLink`),o}function o(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}var dr={name:`lineEnding`,tokenize:fr};function fr(e,t){return n;function n(n){return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),G(e,t,`linePrefix`)}}var pr={name:`thematicBreak`,tokenize:mr};function mr(e,t,n){let r=0,i;return a;function a(t){return e.enter(`thematicBreak`),o(t)}function o(e){return i=e,s(e)}function s(a){return a===i?(e.enter(`thematicBreakSequence`),c(a)):r>=3&&(a===null||B(a))?(e.exit(`thematicBreak`),t(a)):n(a)}function c(t){return t===i?(e.consume(t),r++,c):(e.exit(`thematicBreakSequence`),H(t)?G(e,s,`whitespace`)(t):s(t))}}var q={continuation:{tokenize:vr},exit:br,name:`list`,tokenize:_r},hr={partial:!0,tokenize:xr},gr={partial:!0,tokenize:yr};function _r(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type===`linePrefix`?i[2].sliceSerialize(i[1],!0).length:0,o=0;return s;function s(t){let i=r.containerState.type||(t===42||t===43||t===45?`listUnordered`:`listOrdered`);if(i===`listUnordered`?!r.containerState.marker||t===r.containerState.marker:At(t)){if(r.containerState.type||(r.containerState.type=i,e.enter(i,{_container:!0})),i===`listUnordered`)return e.enter(`listItemPrefix`),t===42||t===45?e.check(pr,n,l)(t):l(t);if(!r.interrupt||t===49)return e.enter(`listItemPrefix`),e.enter(`listItemValue`),c(t)}return n(t)}function c(t){return At(t)&&++o<10?(e.consume(t),c):(!r.interrupt||o<2)&&(r.containerState.marker?t===r.containerState.marker:t===41||t===46)?(e.exit(`listItemValue`),l(t)):n(t)}function l(t){return e.enter(`listItemMarker`),e.consume(t),e.exit(`listItemMarker`),r.containerState.marker=r.containerState.marker||t,e.check(Zt,r.interrupt?n:u,e.attempt(hr,f,d))}function u(e){return r.containerState.initialBlankLine=!0,a++,f(e)}function d(t){return H(t)?(e.enter(`listItemPrefixWhitespace`),e.consume(t),e.exit(`listItemPrefixWhitespace`),f):n(t)}function f(n){return r.containerState.size=a+r.sliceSerialize(e.exit(`listItemPrefix`),!0).length,t(n)}}function vr(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(Zt,i,a);function i(n){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,G(e,t,`listItemIndent`,r.containerState.size+1)(n)}function a(n){return r.containerState.furtherBlankLines||!H(n)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,o(n)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(gr,t,o)(n))}function o(i){return r.containerState._closeFlow=!0,r.interrupt=void 0,G(e,e.attempt(q,t,n),`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(i)}}function yr(e,t,n){let r=this;return G(e,i,`listItemIndent`,r.containerState.size+1);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`listItemIndent`&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?t(e):n(e)}}function br(e){e.exit(this.containerState.type)}function xr(e,t,n){let r=this;return G(e,i,`listItemPrefixWhitespace`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:5);function i(e){let i=r.events[r.events.length-1];return!H(e)&&i&&i[1].type===`listItemPrefixWhitespace`?t(e):n(e)}}var Sr={name:`setextUnderline`,resolveTo:Cr,tokenize:wr};function Cr(e,t){let n=new Rt,r=e.length,i,a,o;for(;r--;)if(e[r][0]===`enter`){if(e[r][1].type===`content`){i=r;break}e[r][1].type===`paragraph`&&(a=r)}else e[r][1].type===`content`&&n.add(r,1,[]),!o&&e[r][1].type===`definition`&&(o=r);let s={type:`setextHeading`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}};return e[a][1].type=`setextHeadingText`,o?(n.add(a,0,[[`enter`,s,t]]),n.add(o+1,0,[[`exit`,e[i][1],t]]),e[i][1].end={...e[o][1].end}):e[i][1]=s,n.add(e.length,0,[[`exit`,s,t]]),n.consume(e),e}function wr(e,t,n){let r=this,i;return a;function a(t){let a=r.events.length,s;for(;a--;)if(r.events[a][1].type!==`lineEnding`&&r.events[a][1].type!==`linePrefix`&&r.events[a][1].type!==`content`){s=r.events[a][1].type===`paragraph`;break}return!r.parser.lazy[r.now().line]&&(r.interrupt||s)?(e.enter(`setextHeadingLine`),i=t,o(t)):n(t)}function o(t){return e.enter(`setextHeadingLineSequence`),s(t)}function s(t){return t===i?(e.consume(t),s):(e.exit(`setextHeadingLineSequence`),H(t)?G(e,c,`lineSuffix`)(t):c(t))}function c(r){return r===null||B(r)?(e.exit(`setextHeadingLine`),t(r)):n(r)}}var Tr={tokenize:Er};function Er(e){let t=this,n=e.attempt(Zt,r,e.attempt(this.parser.constructs.flowInitial,i,G(e,e.attempt(this.parser.constructs.flow,i,e.attempt(wn,i)),`linePrefix`)));return n;function r(r){if(r===null)e.consume(r);else return e.enter(`lineEndingBlank`),e.consume(r),e.exit(`lineEndingBlank`),t.currentConstruct=void 0,n}function i(r){if(r===null)e.consume(r);else return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),t.currentConstruct=void 0,n}}var Dr={resolveAll:jr()},Or=Ar(`string`),kr=Ar(`text`);function Ar(e){return{resolveAll:jr(e===`text`?Mr:void 0),tokenize:t};function t(t){let n=this,r=this.parser.constructs[e],i=t.attempt(r,a,o);return a;function a(e){return c(e)?i(e):o(e)}function o(e){if(e===null)t.consume(e);else return t.enter(`data`),t.consume(e),s}function s(e){return c(e)?(t.exit(`data`),i(e)):(t.consume(e),s)}function c(e){if(e===null)return!0;let t=r[e],i=-1;if(t)for(;++i<t.length;){let e=t[i];if(!e.previous||e.previous.call(n,n.previous))return!0}return!1}}}function jr(e){return t;function t(t,n){let r=-1,i;for(;++r<=t.length;)i===void 0?t[r]&&t[r][1].type===`data`&&(i=r,r++):t[r]&&t[r][1].type===`data`||(r!==i+2&&(t[i][1].end=t[r-1][1].end,t.splice(i+2,r-i-2),r=i+2),i=void 0);return e?e(t,n):t}}function Mr(e,t){let n=new Rt,r=0;for(;++r<=e.length;)if((r===e.length||e[r][1].type===`lineEnding`)&&e[r-1][1].type===`data`){let i=e[r-1][1],a=t.sliceStream(i),o=a.length,s=-1,c=0,l;for(;o--;){let e=a[o];if(typeof e==`string`){for(s=e.length;e.charCodeAt(s-1)===32;)c++,s--;if(s)break;s=-1}else if(e===-2)l=!0,c++;else if(e!==-1){o++;break}}if(t._contentTypeTextTrailing&&r===e.length&&(c=0),c){let a={type:r===e.length||l||c<2?`lineSuffix`:`hardBreakTrailing`,start:{_bufferIndex:o?s:i.start._bufferIndex+s,_index:i.start._index+o,line:i.end.line,column:i.end.column-c,offset:i.end.offset-c},end:{...i.end}};i.end={...a.start},i.start.offset===i.end.offset?Object.assign(i,a):n.add(r,0,[[`enter`,a,t],[`exit`,a,t]])}r++}return n.consume(e),e}var Nr=e({attentionMarkers:()=>Vr,contentInitial:()=>Fr,disable:()=>Hr,document:()=>Pr,flow:()=>Lr,flowInitial:()=>Ir,insideSpan:()=>Br,string:()=>Rr,text:()=>zr}),Pr={42:q,43:q,45:q,48:q,49:q,50:q,51:q,52:q,53:q,54:q,55:q,56:q,57:q,62:$t},Fr={91:Nn},Ir={[-2]:fn,[-1]:fn,32:fn},Lr={35:zn,42:pr,45:[Sr,pr],60:Wn,61:Sr,95:pr,96:un,126:un},Rr={38:on,92:rn},zr={[-5]:dr,[-4]:dr,[-3]:dr,33:sr,38:on,42:Gt,60:[Yt,Yn],91:lr,92:[Ln,rn],93:Zn,95:Gt,96:gn},Br={null:[Gt,Dr]},Vr={null:[42,95]},Hr={null:[]};function Ur(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],s=[],c={attempt:C(x),check:C(S),consume:v,enter:y,exit:b,interrupt:C(S,{interrupt:!0})},l={code:null,containerState:{},defineSkip:h,events:[],now:m,parser:e,previous:null,sliceSerialize:f,sliceStream:p,write:d},u=t.tokenize.call(l,c);return t.resolveAll&&a.push(t),l;function d(e){return o=I(o,e),g(),o[o.length-1]===null?(w(t,0),l.events=Wt(a,l.events,l),l.events):[]}function f(e,t){return Gr(p(e),t)}function p(e){return Wr(o,e)}function m(){let{_bufferIndex:e,_index:t,line:n,column:i,offset:a}=r;return{_bufferIndex:e,_index:t,line:n,column:i,offset:a}}function h(e){i[e.line]=e.column,E()}function g(){for(;r._index<o.length;){let e=o[r._index];if(typeof e==`string`){let t=r._index;for(r._bufferIndex<0&&(r._bufferIndex=0);r._index===t&&r._bufferIndex<e.length;)_(e.charCodeAt(r._bufferIndex))}else _(e)}}function _(e){u=u(e)}function v(e){B(e)?(r.line++,r.column=1,r.offset+=e===-3?2:1,E()):e!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),l.previous=e}function y(e,t){let n=t||{};return n.type=e,n.start=m(),l.events.push([`enter`,n,l]),s.push(n),n}function b(e){let t=s.pop();return t.end=m(),l.events.push([`exit`,t,l]),t}function x(e,t){w(e,t.from)}function S(e,t){t.restore()}function C(e,t){return n;function n(n,r,i){let a,o,s,u;return Array.isArray(n)?f(n):`tokenize`in n?f([n]):d(n);function d(e){return t;function t(t){let n=t!==null&&e[t],r=t!==null&&e.null;return f([...Array.isArray(n)?n:n?[n]:[],...Array.isArray(r)?r:r?[r]:[]])(t)}}function f(e){return a=e,o=0,e.length===0?i:p(e[o])}function p(e){return n;function n(n){return u=T(),s=e,e.partial||(l.currentConstruct=e),e.name&&l.parser.constructs.disable.null.includes(e.name)?h(n):e.tokenize.call(t?Object.assign(Object.create(l),t):l,c,m,h)(n)}}function m(t){return e(s,u),r}function h(e){return u.restore(),++o<a.length?p(a[o]):i}}}function w(e,t){e.resolveAll&&!a.includes(e)&&a.push(e),e.resolve&&F(l.events,t,l.events.length-t,e.resolve(l.events.slice(t),l)),e.resolveTo&&(l.events=e.resolveTo(l.events,l))}function T(){let e=m(),t=l.previous,n=l.currentConstruct,i=l.events.length,a=Array.from(s);return{from:i,restore:o};function o(){r=e,l.previous=t,l.currentConstruct=n,l.events.length=i,s=a,E()}}function E(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1)}}function Wr(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)o=[e[n].slice(r,a)];else{if(o=e.slice(n,i),r>-1){let e=o[0];typeof e==`string`?o[0]=e.slice(r):o.shift()}a>0&&o.push(e[i].slice(0,a))}return o}function Gr(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a==`string`)o=a;else switch(a){case-5:o=`\r`;break;case-4:o=`
`;break;case-3:o=`\r
`;break;case-2:o=t?` `:`	`;break;case-1:if(!t&&i)continue;o=` `;break;default:o=String.fromCharCode(a)}i=a===-2,r.push(o)}return r.join(``)}function Kr(e){let t={constructs:wt([Nr,...(e||{}).extensions||[]]),content:n(It),defined:[],document:n(Bt),flow:n(Tr),lazy:{},string:n(Or),text:n(kr)};return t;function n(e){return n;function n(n){return Ur(t,e,n)}}}function qr(e){for(;!Sn(e););return e}var Jr=/[\0\t\n\r]/g;function Yr(){let e=1,t=``,n=!0,r;return i;function i(i,a,o){i=t+(typeof i==`string`?i.toString():new TextDecoder(a||void 0).decode(i));let s=[],c=0;for(t=``,n&&=(i.charCodeAt(0)===65279&&c++,void 0);c<i.length;){Jr.lastIndex=c;let n=Jr.exec(i),a=n&&n.index!==void 0?n.index:i.length,o=i.charCodeAt(a);if(!n){t=i.slice(c);break}if(o===10&&c===a&&r)s.push(-3),r=void 0;else switch(r&&=(s.push(-5),void 0),c<a&&(s.push(i.slice(c,a)),e+=a-c),o){case 0:s.push(65533),e++;break;case 9:{let t=Math.ceil(e/4)*4;for(s.push(-2);e++<t;)s.push(-1);break}case 10:s.push(-4),e=1;break;default:r=!0,e=1}c=a+1}return o&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var Xr=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Zr(e){return e.replace(Xr,Qr)}function Qr(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let e=n.charCodeAt(1),t=e===120||e===88;return Dt(n.slice(t?2:1),t?16:10)}return St(n)||e}var $r={}.hasOwnProperty;function ei(e,t,n){return t&&typeof t==`object`&&(n=t,t=void 0),ti(n)(qr(Kr(n).document().write(Yr()(e,t,!0))))}function ti(e){let t={afterExit:[],beforeEnter:[],transforms:[],canContainEols:[`emphasis`,`fragment`,`heading`,`paragraph`,`strong`],enter:{autolink:o(xe),autolinkProtocol:E,autolinkEmail:E,atxHeading:o(_e),blockQuote:o(fe),characterEscape:E,characterReference:E,codeFenced:o(pe),codeFencedFenceInfo:s,codeFencedFenceMeta:s,codeIndented:o(pe,s),codeText:o(me,s),codeTextData:E,data:E,codeFlowValue:E,definition:o(he),definitionDestinationString:s,definitionLabelString:s,definitionTitleString:s,emphasis:o(ge),hardBreakEscape:o(ve),hardBreakTrailing:o(ve),htmlFlow:o(ye,s),htmlFlowData:E,htmlText:o(ye,s),htmlTextData:E,image:o(be),label:s,link:o(xe),listItem:o(Ce),listItemValue:p,listOrdered:o(Se,f),listUnordered:o(Se),paragraph:o(we),reference:ae,referenceString:s,resourceDestinationString:s,resourceTitleString:s,setextHeading:o(_e),strong:o(Te),thematicBreak:o(De)},exit:{atxHeading:l(),atxHeadingSequence:S,autolink:l(),autolinkEmail:de,autolinkProtocol:ue,blockQuote:l(),characterEscapeValue:D,characterReferenceMarkerHexadecimal:se,characterReferenceMarkerNumeric:se,characterReferenceValue:ce,characterReference:le,codeFenced:l(_),codeFencedFence:g,codeFencedFenceInfo:m,codeFencedFenceMeta:h,codeFlowValue:D,codeIndented:l(v),codeText:l(j),codeTextData:D,data:D,definition:l(),definitionDestinationString:x,definitionLabelString:y,definitionTitleString:b,emphasis:l(),hardBreakEscape:l(k),hardBreakTrailing:l(k),htmlFlow:l(ee),htmlFlowData:D,htmlText:l(A),htmlTextData:D,image:l(te),label:N,labelText:ne,lineEnding:O,link:l(M),listItem:l(),listOrdered:l(),listUnordered:l(),paragraph:l(),referenceString:oe,resourceDestinationString:P,resourceTitleString:re,resource:ie,setextHeading:l(T),setextHeadingLineSequence:w,setextHeadingText:C,strong:l(),thematicBreak:l()}};ni(t,(e||{}).mdastExtensions||[]);let n={};return r;function r(e){let r={type:`root`,children:[],position:void 0},o={stack:[r],tokenStack:[],config:t,enter:c,exit:u,buffer:s,resume:d,data:n},l=[],f=[],p=-1;for(;++p<e.length;)f.push(e[p]),(e[p][1].type===`listOrdered`||e[p][1].type===`listUnordered`)&&(e[p][0]===`enter`?l.push(f.length-1):a(f,l.pop()));for(e=f,p=-1;++p<e.length;){let n=t[e[p][0]];e[p][0]===`enter`&&t.beforeEnter.length>0&&i(t.beforeEnter,{...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),$r.call(n,e[p][1].type)&&n[e[p][1].type].call({...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),e[p][0]===`exit`&&t.afterExit.length>0&&i(t.afterExit,{...o,sliceSerialize:e[p][2].sliceSerialize},e[p][1])}if(o.tokenStack.length>0){let e=o.tokenStack[o.tokenStack.length-1];(e[1]||ii).call(o,void 0,e[0])}for(r.position={start:J(e.length>0?e[0][1].start:{line:1,column:1,offset:0}),end:J(e.length>0?e[e.length-2][1].end:{line:1,column:1,offset:0})},p=-1;++p<t.transforms.length;)r=t.transforms[p](r)||r;return r}function i(e,t,n){let r=-1;for(;++r<e.length;)e[r].call(t,n)}function a(e,t){let n=e.length-1,r=t-1,i=-1,a=!1,o,s,c,l,u=[];for(;++r<=n;){let t=e[r];switch(t[1].type){case`listUnordered`:case`listOrdered`:case`blockQuote`:t[0]===`enter`?i++:i--,l=void 0;break;case`lineEndingBlank`:t[0]===`enter`&&(o&&!l&&!i&&!c&&(c=r),l=void 0);break;case`linePrefix`:case`listItemValue`:case`listItemMarker`:case`listItemPrefix`:case`listItemPrefixWhitespace`:break;default:l=void 0}if(!i&&t[0]===`enter`&&t[1].type===`listItemPrefix`||i===-1&&t[0]===`exit`&&(t[1].type===`listUnordered`||t[1].type===`listOrdered`)){if(o){let n=r;for(s=void 0;n--;){let t=e[n];if(t[1].type===`lineEnding`||t[1].type===`lineEndingBlank`){if(t[0]===`exit`)continue;s&&(e[s][1].type=`lineEndingBlank`,a=!0),t[1].type=`lineEnding`,s=n}else if(t[1].type!==`linePrefix`&&t[1].type!==`blockQuotePrefix`&&t[1].type!==`blockQuotePrefixWhitespace`&&t[1].type!==`blockQuoteMarker`&&t[1].type!==`listItemIndent`)break}c&&(!s||c<s)&&(o._spread=!0),o.end=Object.assign({},s?e[s][1].start:t[1].end),u.push({at:s||r,event:[`exit`,o,t[2]]})}if(t[1].type===`listItemPrefix`){let e={type:`listItem`,_spread:!1,start:Object.assign({},t[1].start),end:void 0};o=e,u.push({at:r,event:[`enter`,e,t[2]]}),c=void 0,l=!0}}}let d=e.splice(t),f=0;for(r=-1;++r<d.length;){for(;f<u.length&&u[f].at===t+r;)e.push(u[f++].event);e.push(d[r])}e[t][1]._spread=a}function o(e,t){return n;function n(n){c.call(this,e(n),n),t&&t.call(this,n)}}function s(){this.stack.push({type:`fragment`,children:[]})}function c(e,t,n){this.stack[this.stack.length-1].children.push(e),this.stack.push(e),this.tokenStack.push([t,n||void 0]),e.position={start:J(t.start),end:void 0}}function l(e){return t;function t(t){e&&e.call(this,t),u.call(this,t)}}function u(e,t){let n=this.stack.pop(),r=this.tokenStack.pop();if(!r)throw Error("Cannot close `"+e.type+"` ("+Pe({start:e.start,end:e.end})+`): it’s not open`);r[0].type!==e.type&&(t?t.call(this,e,r[0]):(r[1]||ii).call(this,e,r[0])),n.position.end=J(e.end)}function d(){return _t(this.stack.pop())}function f(){this.data.expectingFirstListItemValue=!0}function p(e){if(this.data.expectingFirstListItemValue){let t=this.stack[this.stack.length-2];t.start=Number.parseInt(this.sliceSerialize(e),10),this.data.expectingFirstListItemValue=void 0}}function m(){let e=this.resume(),t=this.stack[this.stack.length-1];t.lang=e}function h(){let e=this.resume(),t=this.stack[this.stack.length-1];t.meta=e}function g(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function _(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,``),this.data.flowCodeInside=void 0}function v(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/(\r?\n|\r)$/g,``)}function y(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=L(this.sliceSerialize(e)).toLowerCase()}function b(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function x(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function S(e){let t=this.stack[this.stack.length-1];t.depth||=this.sliceSerialize(e).length}function C(){this.data.setextHeadingSlurpLineEnding=!0}function w(e){let t=this.stack[this.stack.length-1];t.depth=this.sliceSerialize(e).codePointAt(0)===61?1:2}function T(){this.data.setextHeadingSlurpLineEnding=void 0}function E(e){let t=this.stack[this.stack.length-1].children,n=t[t.length-1];n&&n.type===`text`||(n=Ee(),n.position={start:J(e.start),end:void 0},t.push(n)),this.stack.push(n)}function D(e){let t=this.stack.pop();t.value+=this.sliceSerialize(e),t.position.end=J(e.end)}function O(e){let n=this.stack[this.stack.length-1];if(this.data.atHardBreak){let t=n.children[n.children.length-1];t.position.end=J(e.end),this.data.atHardBreak=void 0}else!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(n.type)&&(E.call(this,e),D.call(this,e))}function k(){this.data.atHardBreak=!0}function ee(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function A(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function j(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}function M(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function te(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}function ne(e){let t=this.sliceSerialize(e),n=this.stack[this.stack.length-2];n.label=Zr(t),n.identifier=L(t).toLowerCase()}function N(){let e=this.stack[this.stack.length-1],t=this.resume(),n=this.stack[this.stack.length-1];this.data.inReference=!0,n.type===`link`?n.children=e.children:n.alt=t}function P(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e}function re(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e}function ie(){this.data.inReference=void 0}function ae(){this.data.referenceType=`collapsed`}function oe(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=L(this.sliceSerialize(e)).toLowerCase(),this.data.referenceType=`full`}function se(e){this.data.characterReferenceType=e.type}function ce(e){let t=this.sliceSerialize(e),n=this.data.characterReferenceType,r;n?(r=Dt(t,n===`characterReferenceMarkerNumeric`?10:16),this.data.characterReferenceType=void 0):r=St(t);let i=this.stack[this.stack.length-1];i.value+=r}function le(e){let t=this.stack.pop();t.position.end=J(e.end)}function ue(e){D.call(this,e);let t=this.stack[this.stack.length-1];t.url=this.sliceSerialize(e)}function de(e){D.call(this,e);let t=this.stack[this.stack.length-1];t.url=`mailto:`+this.sliceSerialize(e)}function fe(){return{type:`blockquote`,children:[],position:void 0}}function pe(){return{type:`code`,lang:null,meta:null,value:``,position:void 0}}function me(){return{type:`inlineCode`,value:``,position:void 0}}function he(){return{type:`definition`,identifier:``,label:null,title:null,url:``,position:void 0}}function ge(){return{type:`emphasis`,children:[],position:void 0}}function _e(){return{type:`heading`,depth:0,children:[],position:void 0}}function ve(){return{type:`break`,position:void 0}}function ye(){return{type:`html`,value:``,position:void 0}}function be(){return{type:`image`,title:null,url:``,alt:null,position:void 0}}function xe(){return{type:`link`,title:null,url:``,children:[],position:void 0}}function Se(e){return{type:`list`,ordered:e.type===`listOrdered`,start:null,spread:e._spread,children:[],position:void 0}}function Ce(e){return{type:`listItem`,spread:e._spread,checked:null,children:[],position:void 0}}function we(){return{type:`paragraph`,children:[],position:void 0}}function Te(){return{type:`strong`,children:[],position:void 0}}function Ee(){return{type:`text`,value:``,position:void 0}}function De(){return{type:`thematicBreak`,position:void 0}}}function J(e){return{line:e.line,column:e.column,offset:e.offset}}function ni(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?ni(e,r):ri(e,r)}}function ri(e,t){let n;for(n in t)if($r.call(t,n))switch(n){case`canContainEols`:case`transforms`:{let r=t[n];r&&e[n].push(...r);break}case`afterExit`:case`beforeEnter`:{let r=t[n];r&&e[n].push(r);break}case`enter`:case`exit`:{let r=t[n];r&&Object.assign(e[n],r);break}}}function ii(e,t){throw Error(e?"Cannot close `"+e.type+"` ("+Pe({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+Pe({start:t.start,end:t.end})+`) is open`:"Cannot close document, a token (`"+t.type+"`, "+Pe({start:t.start,end:t.end})+`) is still open`)}function ai(e){let t=this;t.parser=n;function n(n){return ei(n,{...t.data(`settings`),...e,extensions:t.data(`micromarkExtensions`)||[],mdastExtensions:t.data(`fromMarkdownExtensions`)||[]})}}function oi(e,t){let n={type:`element`,tagName:`blockquote`,properties:{},children:e.wrap(e.all(t),!0)};return e.patch(t,n),e.applyData(t,n)}function si(e,t){let n={type:`element`,tagName:`br`,properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:`text`,value:`
`}]}function ci(e,t){let n=t.value?t.value+`
`:``,r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=[`language-`+i[0]]);let a={type:`element`,tagName:`code`,properties:r,children:[{type:`text`,value:n}]};return t.meta&&(a.data={meta:t.meta}),e.patch(t,a),a=e.applyData(t,a),a={type:`element`,tagName:`pre`,properties:{},children:[a]},e.patch(t,a),a}function li(e,t){let n={type:`element`,tagName:`del`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function ui(e,t){let n={type:`element`,tagName:`em`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function di(e,t){let n=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,r=String(t.identifier).toUpperCase(),i=Pt(r.toLowerCase()),a=e.footnoteOrder.indexOf(r),o,s=e.footnoteCounts.get(r);s===void 0?(s=0,e.footnoteOrder.push(r),o=e.footnoteOrder.length):o=a+1,s+=1,e.footnoteCounts.set(r,s);let c={type:`element`,tagName:`a`,properties:{href:`#`+n+`fn-`+i,id:n+`fnref-`+i+(s>1?`-`+s:``),dataFootnoteRef:!0,ariaDescribedBy:[`footnote-label`]},children:[{type:`text`,value:String(o)}]};e.patch(t,c);let l={type:`element`,tagName:`sup`,properties:{},children:[c]};return e.patch(t,l),e.applyData(t,l)}function fi(e,t){let n={type:`element`,tagName:`h`+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function pi(e,t){if(e.options.allowDangerousHtml){let n={type:`raw`,value:t.value};return e.patch(t,n),e.applyData(t,n)}}function mi(e,t){let n=t.referenceType,r=`]`;if(n===`collapsed`?r+=`[]`:n===`full`&&(r+=`[`+(t.label||t.identifier)+`]`),t.type===`imageReference`)return[{type:`text`,value:`![`+t.alt+r}];let i=e.all(t),a=i[0];a&&a.type===`text`?a.value=`[`+a.value:i.unshift({type:`text`,value:`[`});let o=i[i.length-1];return o&&o.type===`text`?o.value+=r:i.push({type:`text`,value:r}),i}function hi(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return mi(e,t);let i={src:Pt(r.url||``)};t.alt!==null&&t.alt!==void 0&&(i.alt=t.alt),r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`img`,properties:i,children:[]};return e.patch(t,a),e.applyData(t,a)}function gi(e,t){let n={src:Pt(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`img`,properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)}function _i(e,t){let n={type:`text`,value:t.value.replace(/\r?\n|\r/g,` `)};e.patch(t,n);let r={type:`element`,tagName:`code`,properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)}function vi(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return mi(e,t);let i={href:Pt(r.url||``)};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`a`,properties:i,children:e.all(t)};return e.patch(t,a),e.applyData(t,a)}function yi(e,t){let n={href:Pt(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`a`,properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function bi(e,t,n){let r=e.all(t),i=n?xi(n):Si(t),a={},o=[];if(typeof t.checked==`boolean`){let e=r[0],n;e&&e.type===`element`&&e.tagName===`p`?n=e:(n={type:`element`,tagName:`p`,properties:{},children:[]},r.unshift(n)),n.children.length>0&&n.children.unshift({type:`text`,value:` `}),n.children.unshift({type:`element`,tagName:`input`,properties:{type:`checkbox`,checked:t.checked,disabled:!0},children:[]}),a.className=[`task-list-item`]}let s=-1;for(;++s<r.length;){let e=r[s];(i||s!==0||e.type!==`element`||e.tagName!==`p`)&&o.push({type:`text`,value:`
`}),e.type===`element`&&e.tagName===`p`&&!i?o.push(...e.children):o.push(e)}let c=r[r.length-1];c&&(i||c.type!==`element`||c.tagName!==`p`)&&o.push({type:`text`,value:`
`});let l={type:`element`,tagName:`li`,properties:a,children:o};return e.patch(t,l),e.applyData(t,l)}function xi(e){let t=!1;if(e.type===`list`){t=e.spread||!1;let{children:n}=e,r=-1;for(;!t&&++r<n.length;)t=Si(n[r])}return t}function Si(e){let{spread:t}=e;return t??e.children.length>1}function Ci(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start==`number`&&t.start!==1&&(n.start=t.start);++i<r.length;){let e=r[i];if(e.type===`element`&&e.tagName===`li`&&e.properties&&Array.isArray(e.properties.className)&&e.properties.className.includes(`task-list-item`)){n.className=[`contains-task-list`];break}}let a={type:`element`,tagName:t.ordered?`ol`:`ul`,properties:n,children:e.wrap(r,!0)};return e.patch(t,a),e.applyData(t,a)}function wi(e,t){let n={type:`element`,tagName:`p`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Ti(e,t){let n={type:`root`,children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)}function Ei(e,t){let n={type:`element`,tagName:`strong`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Di(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let n={type:`element`,tagName:`thead`,properties:{},children:e.wrap([r],!0)};e.patch(t.children[0],n),i.push(n)}if(n.length>0){let r={type:`element`,tagName:`tbody`,properties:{},children:e.wrap(n,!0)},a=je(t.children[1]),o=Ae(t.children[t.children.length-1]);a&&o&&(r.position={start:a,end:o}),i.push(r)}let a={type:`element`,tagName:`table`,properties:{},children:e.wrap(i,!0)};return e.patch(t,a),e.applyData(t,a)}function Oi(e,t,n){let r=n?n.children:void 0,i=(r?r.indexOf(t):1)===0?`th`:`td`,a=n&&n.type===`table`?n.align:void 0,o=a?a.length:t.children.length,s=-1,c=[];for(;++s<o;){let n=t.children[s],r={},o=a?a[s]:void 0;o&&(r.align=o);let l={type:`element`,tagName:i,properties:r,children:[]};n&&(l.children=e.all(n),e.patch(n,l),l=e.applyData(n,l)),c.push(l)}let l={type:`element`,tagName:`tr`,properties:{},children:e.wrap(c,!0)};return e.patch(t,l),e.applyData(t,l)}function ki(e,t){let n={type:`element`,tagName:`td`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}var Ai=9,ji=32;function Mi(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,a=[];for(;r;)a.push(Ni(t.slice(i,r.index),i>0,!0),r[0]),i=r.index+r[0].length,r=n.exec(t);return a.push(Ni(t.slice(i),i>0,!1)),a.join(``)}function Ni(e,t,n){let r=0,i=e.length;if(t){let t=e.codePointAt(r);for(;t===Ai||t===ji;)r++,t=e.codePointAt(r)}if(n){let t=e.codePointAt(i-1);for(;t===Ai||t===ji;)i--,t=e.codePointAt(i-1)}return i>r?e.slice(r,i):``}function Pi(e,t){let n={type:`text`,value:Mi(String(t.value))};return e.patch(t,n),e.applyData(t,n)}function Fi(e,t){let n={type:`element`,tagName:`hr`,properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)}var Ii={blockquote:oi,break:si,code:ci,delete:li,emphasis:ui,footnoteReference:di,heading:fi,html:pi,imageReference:hi,image:gi,inlineCode:_i,linkReference:vi,link:yi,listItem:bi,list:Ci,paragraph:wi,root:Ti,strong:Ei,table:Di,tableCell:ki,tableRow:Oi,text:Pi,thematicBreak:Fi,toml:Li,yaml:Li,definition:Li,footnoteDefinition:Li};function Li(){}var{defineProperty:Ri}=Object,zi=typeof self==`object`?self:globalThis,Bi=(e,t)=>{switch(e){case`Function`:case`SharedWorker`:case`Worker`:case`eval`:case`setInterval`:case`setTimeout`:throw TypeError(`unable to deserialize `+e)}return new zi[e](t)},Vi=(e,t)=>{let n=(t,n)=>(e.set(n,t),t),r=i=>{if(e.has(i))return e.get(i);let[a,o]=t[i];switch(a){case 0:case-1:return n(o,i);case 1:{let e=n([],i);for(let t of o)e.push(r(t));return e}case 2:{let e=n({},i);for(let[t,n]of o){let i=r(t),a=r(n);i===`__proto__`?Ri(e,i,{value:a,configurable:!0,enumerable:!0,writable:!0}):e[i]=a}return e}case 3:return n(new Date(o),i);case 4:{let{source:e,flags:t}=o;return n(new RegExp(e,t),i)}case 5:{let e=n(new Map,i);for(let[t,n]of o)e.set(r(t),r(n));return e}case 6:{let e=n(new Set,i);for(let t of o)e.add(r(t));return e}case 7:{let{name:e,message:t}=o;return n(typeof zi[e]==`function`?Bi(e,t):Error(t),i)}case 8:return n(BigInt(o),i);case`BigInt`:return n(Object(BigInt(o)),i);case`ArrayBuffer`:return n(new Uint8Array(o).buffer,o);case`DataView`:{let{buffer:e}=new Uint8Array(o);return n(new DataView(e),o)}case`-0`:return-0}return n(Bi(a,o),i)};return r},Hi=e=>Vi(new Map,e)(0),Y=``,{toString:Ui}={},{keys:Wi,is:Gi}=Object,Ki=e=>{let t=typeof e;if(t!==`object`||!e)return[0,t];let n=Ui.call(e).slice(8,-1);switch(n){case`Array`:return[1,Y];case`Object`:return[2,Y];case`Date`:return[3,Y];case`RegExp`:return[4,Y];case`Map`:return[5,Y];case`Set`:return[6,Y];case`DataView`:return[1,n]}return n.includes(`Array`)?[1,n]:e instanceof Error?[7,e.name||`Error`]:[2,n]},qi=([e,t])=>e===0&&(t===`function`||t===`symbol`),Ji=(e,t,n,r)=>{let i=(e,t)=>{let i=r.push(e)-1;return n.set(t,i),i},a=o=>{if(n.has(o))return n.get(o);let[s,c]=Ki(o);switch(s){case 0:{let t=o;switch(c){case`bigint`:s=8,t=o.toString();break;case`number`:if(!o&&Gi(o,-0))return r.push([`-0`])-1;break;case`function`:case`symbol`:if(e)throw TypeError(`unable to serialize `+c);t=null;break;case`undefined`:return i([-1],o)}return i([s,t],o)}case 1:{if(c){let e=o;return c===`DataView`?e=new Uint8Array(o.buffer):c===`ArrayBuffer`&&(e=new Uint8Array(o)),i([c,[...e]],o)}let e=[],t=i([s,e],o);for(let t of o)e.push(a(t));return t}case 2:{if(c)switch(c){case`BigInt`:return i([c,o.toString()],o);case`Boolean`:case`Number`:case`String`:return i([c,o.valueOf()],o)}if(t&&`toJSON`in o)return a(o.toJSON());let n=[],r=i([s,n],o);for(let t of Wi(o))(e||!qi(Ki(o[t])))&&n.push([a(t),a(o[t])]);return r}case 3:return i([s,isNaN(o.getTime())?Y:o.toISOString()],o);case 4:{let{source:e,flags:t}=o;return i([s,{source:e,flags:t}],o)}case 5:{let t=[],n=i([s,t],o);for(let[n,r]of o)(e||!(qi(Ki(n))||qi(Ki(r))))&&t.push([a(n),a(r)]);return n}case 6:{let t=[],n=i([s,t],o);for(let n of o)(e||!qi(Ki(n)))&&t.push(a(n));return n}}let{message:l}=o;return i([s,{name:c,message:l}],o)};return a},Yi=(e,{json:t,lossy:n}={})=>{let r=[];return Ji(!(t||n),!!t,new Map,r)(e),r},Xi=typeof structuredClone==`function`?(e,t)=>t&&(`json`in t||`lossy`in t)?Hi(Yi(e,t)):structuredClone(e):(e,t)=>Hi(Yi(e,t));function Zi(e,t){let n=[{type:`text`,value:`↩`}];return t>1&&n.push({type:`element`,tagName:`sup`,properties:{},children:[{type:`text`,value:String(t)}]}),n}function Qi(e,t){return`Back to reference `+(e+1)+(t>1?`-`+t:``)}function $i(e){let t=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,n=e.options.footnoteBackContent||Zi,r=e.options.footnoteBackLabel||Qi,i=e.options.footnoteLabel||`Footnotes`,a=e.options.footnoteLabelTagName||`h2`,o=e.options.footnoteLabelProperties||{className:[`sr-only`]},s=[],c=[],l=-1;for(;++l<e.footnoteOrder.length;){let t=e.footnoteById.get(e.footnoteOrder[l]);t&&(s[l]=e.all(t))}for(l=-1;++l<e.footnoteOrder.length;){let i=e.footnoteById.get(e.footnoteOrder[l]);if(!i)continue;let a=s[l],o=String(i.identifier).toUpperCase(),u=Pt(o.toLowerCase()),d=0,f=[],p=e.footnoteCounts.get(o);for(;p!==void 0&&++d<=p;){f.length>0&&f.push({type:`text`,value:` `});let e=typeof n==`string`?n:n(l,d);typeof e==`string`&&(e={type:`text`,value:e}),f.push({type:`element`,tagName:`a`,properties:{href:`#`+t+`fnref-`+u+(d>1?`-`+d:``),dataFootnoteBackref:``,ariaLabel:typeof r==`string`?r:r(l,d),className:[`data-footnote-backref`]},children:Array.isArray(e)?e:[e]})}let m=a[a.length-1];if(m&&m.type===`element`&&m.tagName===`p`){let e=m.children[m.children.length-1];e&&e.type===`text`?e.value+=` `:m.children.push({type:`text`,value:` `}),m.children.push(...f)}else a.push(...f);let h={type:`element`,tagName:`li`,properties:{id:t+`fn-`+u},children:e.wrap(a,!0)};e.patch(i,h),c.push(h)}if(c.length!==0)return{type:`element`,tagName:`section`,properties:{dataFootnotes:!0,className:[`footnotes`]},children:[{type:`element`,tagName:a,properties:{...Xi(o),id:`footnote-label`},children:[{type:`text`,value:i}]},{type:`text`,value:`
`},{type:`element`,tagName:`ol`,properties:{},children:e.wrap(c,!0)},{type:`text`,value:`
`}]}}var ea=(function(e){if(e==null)return aa;if(typeof e==`function`)return ia(e);if(typeof e==`object`)return Array.isArray(e)?ta(e):na(e);if(typeof e==`string`)return ra(e);throw Error(`Expected function, string, or object as test`)});function ta(e){let t=[],n=-1;for(;++n<e.length;)t[n]=ea(e[n]);return ia(r);function r(...e){let n=-1;for(;++n<t.length;)if(t[n].apply(this,e))return!0;return!1}}function na(e){let t=e;return ia(n);function n(n){let r=n,i;for(i in e)if(r[i]!==t[i])return!1;return!0}}function ra(e){return ia(t);function t(t){return t&&t.type===e}}function ia(e){return t;function t(t,n,r){return!!(oa(t)&&e.call(this,t,typeof n==`number`?n:void 0,r||void 0))}}function aa(){return!0}function oa(e){return typeof e==`object`&&!!e&&`type`in e}function sa(e){return e}var ca=[],la=`skip`;function ua(e,t,n,r){if(!e||typeof e!=`object`)throw Error("Unexpected value `"+e+"` for `tree`, expected node");let i=!0,a,o,s,c;if(typeof n==`function`||n&&typeof n==`object`?(a=t,o=n,r&&(i=!1)):(o=t,n&&(i=!1)),typeof o==`function`)s=o;else if(o&&typeof o==`object`){if(o.enter!==null&&o.enter!==void 0){if(typeof o.enter==`function`)s=o.enter;else throw Error("Unexpected value `"+o.enter+"` for `visitors.enter`, expected optional visitor")}if(typeof o.exit==`function`)c=o.exit;else throw Error("Unexpected value `"+o.exit+"` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)")}else throw Error("Unexpected value `"+o+"` for `enter` or `visitors`, expected visitor or object with visitors");let l=ea(a),u=i?1:-1;d(e,void 0,[])();function d(e,t,n){let r=e&&typeof e==`object`?e:{};if(typeof r.type==`string`){let t=typeof r.tagName==`string`?r.tagName:typeof r.name==`string`?r.name:void 0;Object.defineProperty(o,"name",{value:`node (`+sa(e.type+(t?`<`+t+`>`:``))+`)`})}return o;function o(){let r=!a||l(e,t,n[n.length-1]||void 0),o=ca;if(s&&r&&(o=da(s(e,n,t)),o[0]===!1))return o;if(`children`in e&&e.children){let t=e;if(t.children&&o[0]!==`skip`){let e=(i?-1:t.children.length)+u,r=[...n,t];for(;e>-1&&e<t.children.length;){let n=d(t.children[e],e,r)();if(n[0]===!1)return n;e=typeof n[1]==`number`?n[1]:e+u}}}if(c&&r){let r=da(c(e,n,t));if(r[0]===`skip`)throw Error("Unexpected value `"+r[0]+"` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");if(r[0]===!1||typeof r[1]==`number`)return r}return o}}}function da(e){return Array.isArray(e)?e:typeof e==`number`?[!0,e]:e==null?ca:[e]}function fa(e,t,n,r){let i,a,o;typeof n==`function`||n&&typeof n==`object`?(i=t,a=n,o=r):(a=t,o=n),typeof a==`function`?ua(e,i,ma(a),o):ua(e,i,pa(a),o)}function pa(e){return!e||typeof e!=`object`?e:{enter:typeof e.enter==`function`?ma(e.enter):e.enter,exit:typeof e.exit==`function`?ma(e.exit):e.exit}}function ma(e){return t;function t(t,n,r){return e(t,r,n[n.length-1])}}var ha={}.hasOwnProperty,ga={};function _a(e,t){let n=t||ga,r=new Map,i=new Map,a={all:s,applyData:ya,definitionById:r,footnoteById:i,footnoteCounts:new Map,footnoteOrder:[],handlers:{...Ii,...n.handlers},one:o,options:n,patch:va,wrap:xa};return fa(e,function(e){if(e.type===`definition`||e.type===`footnoteDefinition`){let t=String(e.identifier).toUpperCase();e.type===`definition`?r.has(t)||r.set(t,e):i.has(t)||i.set(t,e)}}),a;function o(e,t){let{type:n}=e,r=a.handlers[n];if(ha.call(a.handlers,n)&&r)return r(a,e,t);if(a.options.passThrough&&a.options.passThrough.includes(n)){if(`children`in e){let{children:t,...n}=e;return{...Xi(n),children:a.all(e)}}return Xi(e)}return(a.options.unknownHandler||ba)(a,e,t)}function s(e){let t=[];if(`children`in e){let n=e.children,r=-1;for(;++r<n.length;){let i=a.one(n[r],e);if(i){if(r&&n[r-1].type===`break`&&(!Array.isArray(i)&&i.type===`text`&&(i.value=Sa(i.value)),!Array.isArray(i)&&i.type===`element`)){let e=i.children[0];e&&e.type===`text`&&(e.value=Sa(e.value))}Array.isArray(i)?t.push(...i):t.push(i)}}}return t}}function va(e,t){e.position&&(t.position=Ne(e))}function ya(e,t){let n=t;if(e&&e.data){let{hChildren:t,hName:r,hProperties:i}=e.data;typeof r==`string`&&(n.type===`element`?n.tagName=r:n={type:`element`,tagName:r,properties:{},children:`children`in n?n.children:[n]}),n.type===`element`&&i&&Object.assign(n.properties,Xi(i)),`children`in n&&n.children&&t!=null&&(n.children=t)}return n}function ba(e,t){let n=t.data||{},r=`value`in t&&!(ha.call(n,`hProperties`)||ha.call(n,`hChildren`))?{type:`text`,value:t.value}:{type:`element`,tagName:`div`,properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function xa(e,t){let n=[],r=-1;for(t&&n.push({type:`text`,value:`
`});++r<e.length;)r&&n.push({type:`text`,value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:`text`,value:`
`}),n}function Sa(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function Ca(e,t){let n=_a(e,t),r=n.one(e,void 0),i=$i(n),a=Array.isArray(r)?{type:`root`,children:r}:r||{type:`root`,children:[]};return i&&(`children`in a,a.children.push({type:`text`,value:`
`},i)),a}function wa(e,t){return e&&`run`in e?async function(n,r){let i=Ca(n,{file:r,...t});await e.run(i,r)}:function(n,r){return Ca(n,{file:r,...e||t})}}function Ta(e){if(e)throw e}var Ea=n(((e,t)=>{var n=Object.prototype.hasOwnProperty,r=Object.prototype.toString,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=function(e){return typeof Array.isArray==`function`?Array.isArray(e):r.call(e)===`[object Array]`},s=function(e){if(!e||r.call(e)!==`[object Object]`)return!1;var t=n.call(e,`constructor`),i=e.constructor&&e.constructor.prototype&&n.call(e.constructor.prototype,`isPrototypeOf`);if(e.constructor&&!t&&!i)return!1;for(var a in e);return a===void 0||n.call(e,a)},c=function(e,t){i&&t.name===`__proto__`?i(e,t.name,{enumerable:!0,configurable:!0,value:t.newValue,writable:!0}):e[t.name]=t.newValue},l=function(e,t){if(t===`__proto__`){if(!n.call(e,t))return;if(a)return a(e,t).value}return e[t]};t.exports=function e(){var t,n,r,i,a,u,d=arguments[0],f=1,p=arguments.length,m=!1;for(typeof d==`boolean`&&(m=d,d=arguments[1]||{},f=2),(d==null||typeof d!=`object`&&typeof d!=`function`)&&(d={});f<p;++f)if(t=arguments[f],t!=null)for(n in t)r=l(d,n),i=l(t,n),d!==i&&(m&&i&&(s(i)||(a=o(i)))?(a?(a=!1,u=r&&o(r)?r:[]):u=r&&s(r)?r:{},c(d,{name:n,newValue:e(m,u,i)})):i!==void 0&&c(d,{name:n,newValue:i}));return d}}));function Da(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function Oa(){let e=[],t={run:n,use:r};return t;function n(...t){let n=-1,r=t.pop();if(typeof r!=`function`)throw TypeError(`Expected function as last argument, not `+r);i(null,...t);function i(a,...o){let s=e[++n],c=-1;if(a)r(a);else{for(;++c<t.length;)(o[c]===null||o[c]===void 0)&&(o[c]=t[c]);t=o,s?ka(s,i)(...o):r(null,...o)}}}function r(n){if(typeof n!=`function`)throw TypeError("Expected `middelware` to be a function, not "+n);return e.push(n),t}}function ka(e,t){let n;return r;function r(...t){let r=e.length>t.length,o;r&&t.push(i);try{o=e.apply(this,t)}catch(e){let t=e;if(r&&n)throw t;return i(t)}r||(o&&o.then&&typeof o.then==`function`?o.then(a,i):o instanceof Error?i(o):a(o))}function i(e,...r){n||(n=!0,t(e,...r))}function a(e){i(null,e)}}var X={basename:Aa,dirname:ja,extname:Ma,join:Na,sep:`/`};function Aa(e,t){if(t!==void 0&&typeof t!=`string`)throw TypeError(`"ext" argument must be a string`);Ia(e);let n=0,r=-1,i=e.length,a;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else r<0&&(a=!0,r=i+1);return r<0?``:e.slice(n,r)}if(t===e)return``;let o=-1,s=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else o<0&&(a=!0,o=i+1),s>-1&&(e.codePointAt(i)===t.codePointAt(s--)?s<0&&(r=i):(s=-1,r=o));return n===r?r=o:r<0&&(r=e.length),e.slice(n,r)}function ja(e){if(Ia(e),e.length===0)return`.`;let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||=!0;return t<0?e.codePointAt(0)===47?`/`:`.`:t===1&&e.codePointAt(0)===47?`//`:e.slice(0,t)}function Ma(e){Ia(e);let t=e.length,n=-1,r=0,i=-1,a=0,o;for(;t--;){let s=e.codePointAt(t);if(s===47){if(o){r=t+1;break}}else n<0&&(o=!0,n=t+1),s===46?i<0?i=t:a!==1&&(a=1):i>-1&&(a=-1)}return i<0||n<0||a===0||a===1&&i===n-1&&i===r+1?``:e.slice(i,n)}function Na(...e){let t=-1,n;for(;++t<e.length;)Ia(e[t]),e[t]&&(n=n===void 0?e[t]:n+`/`+e[t]);return n===void 0?`.`:Pa(n)}function Pa(e){Ia(e);let t=e.codePointAt(0)===47,n=Fa(e,!t);return n.length===0&&!t&&(n=`.`),n.length>0&&e.codePointAt(e.length-1)===47&&(n+=`/`),t?`/`+n:n}function Fa(e,t){let n=``,r=0,i=-1,a=0,o=-1,s,c;for(;++o<=e.length;){if(o<e.length)s=e.codePointAt(o);else if(s===47)break;else s=47;if(s===47){if(i!==o-1&&a!==1){if(i!==o-1&&a===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if(c=n.lastIndexOf(`/`),c!==n.length-1){c<0?(n=``,r=0):(n=n.slice(0,c),r=n.length-1-n.lastIndexOf(`/`)),i=o,a=0;continue}}else if(n.length>0){n=``,r=0,i=o,a=0;continue}}t&&(n=n.length>0?n+`/..`:`..`,r=2)}else n.length>0?n+=`/`+e.slice(i+1,o):n=e.slice(i+1,o),r=o-i-1}i=o,a=0}else s===46&&a>-1?a++:a=-1}return n}function Ia(e){if(typeof e!=`string`)throw TypeError(`Path must be a string. Received `+JSON.stringify(e))}var La={cwd:Ra};function Ra(){return`/`}function za(e){return!!(typeof e==`object`&&e&&`href`in e&&e.href&&`protocol`in e&&e.protocol&&e.auth===void 0)}function Ba(e){if(typeof e==`string`)e=new URL(e);else if(!za(e)){let t=TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code=`ERR_INVALID_ARG_TYPE`,t}if(e.protocol!==`file:`){let e=TypeError(`The URL must be of scheme file`);throw e.code=`ERR_INVALID_URL_SCHEME`,e}return Va(e)}function Va(e){if(e.hostname!==``){let e=TypeError(`File URL host must be "localhost" or empty on darwin`);throw e.code=`ERR_INVALID_FILE_URL_HOST`,e}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let e=t.codePointAt(n+2);if(e===70||e===102){let e=TypeError(`File URL path must not include encoded / characters`);throw e.code=`ERR_INVALID_FILE_URL_PATH`,e}}return decodeURIComponent(t)}var Ha=[`history`,`path`,`basename`,`stem`,`extname`,`dirname`],Ua=class{constructor(e){let t;t=e?za(e)?{path:e}:typeof e==`string`||qa(e)?{value:e}:e:{},this.cwd=`cwd`in t?``:La.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let n=-1;for(;++n<Ha.length;){let e=Ha[n];e in t&&t[e]!==void 0&&t[e]!==null&&(this[e]=e===`history`?[...t[e]]:t[e])}let r;for(r in t)Ha.includes(r)||(this[r]=t[r])}get basename(){return typeof this.path==`string`?X.basename(this.path):void 0}set basename(e){Ga(e,`basename`),Wa(e,`basename`),this.path=X.join(this.dirname||``,e)}get dirname(){return typeof this.path==`string`?X.dirname(this.path):void 0}set dirname(e){Ka(this.basename,`dirname`),this.path=X.join(e||``,this.basename)}get extname(){return typeof this.path==`string`?X.extname(this.path):void 0}set extname(e){if(Wa(e,`extname`),Ka(this.dirname,`extname`),e){if(e.codePointAt(0)!==46)throw Error("`extname` must start with `.`");if(e.includes(`.`,1))throw Error("`extname` cannot contain multiple dots")}this.path=X.join(this.dirname,this.stem+(e||``))}get path(){return this.history[this.history.length-1]}set path(e){za(e)&&(e=Ba(e)),Ga(e,`path`),this.path!==e&&this.history.push(e)}get stem(){return typeof this.path==`string`?X.basename(this.path,this.extname):void 0}set stem(e){Ga(e,`stem`),Wa(e,`stem`),this.path=X.join(this.dirname||``,e+(this.extname||``))}fail(e,t,n){let r=this.message(e,t,n);throw r.fatal=!0,r}info(e,t,n){let r=this.message(e,t,n);return r.fatal=void 0,r}message(e,t,n){let r=new Re(e,t,n);return this.path&&(r.name=this.path+`:`+r.name,r.file=this.path),r.fatal=!1,this.messages.push(r),r}toString(e){return this.value===void 0?``:typeof this.value==`string`?this.value:new TextDecoder(e||void 0).decode(this.value)}};function Wa(e,t){if(e&&e.includes(X.sep))throw Error("`"+t+"` cannot be a path: did not expect `"+X.sep+"`")}function Ga(e,t){if(!e)throw Error("`"+t+"` cannot be empty")}function Ka(e,t){if(!e)throw Error("Setting `"+t+"` requires `path` to be set too")}function qa(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var Ja=(function(e){let t=this.constructor.prototype,n=t[e],r=function(){return n.apply(r,arguments)};return Object.setPrototypeOf(r,t),r}),Ya=t(Ea(),1),Xa={}.hasOwnProperty,Za=new class e extends Ja{constructor(){super(`copy`),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=Oa()}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let e=this.attachers[n];t.use(...e)}return t.data((0,Ya.default)(!0,{},this.namespace)),t}data(e,t){return typeof e==`string`?arguments.length===2?(eo(`data`,this.frozen),this.namespace[e]=t,this):Xa.call(this.namespace,e)&&this.namespace[e]||void 0:e?(eo(`data`,this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;let e=this;for(;++this.freezeIndex<this.attachers.length;){let[t,...n]=this.attachers[this.freezeIndex];if(n[0]===!1)continue;n[0]===!0&&(n[0]=void 0);let r=t.call(e,...n);typeof r==`function`&&this.transformers.use(r)}return this.frozen=!0,this.freezeIndex=1/0,this}parse(e){this.freeze();let t=ro(e),n=this.parser||this.Parser;return Qa(`parse`,n),n(String(t),t)}process(e,t){let n=this;return this.freeze(),Qa(`process`,this.parser||this.Parser),$a(`process`,this.compiler||this.Compiler),t?r(void 0,t):new Promise(r);function r(r,i){let a=ro(e),o=n.parse(a);n.run(o,a,function(e,t,r){if(e||!t||!r)return s(e);let i=t,a=n.stringify(i,r);ao(a)?r.value=a:r.result=a,s(e,r)});function s(e,n){e||!n?i(e):r?r(n):t(void 0,n)}}}processSync(e){let t=!1,n;return this.freeze(),Qa(`processSync`,this.parser||this.Parser),$a(`processSync`,this.compiler||this.Compiler),this.process(e,r),no(`processSync`,`process`,t),n;function r(e,r){t=!0,Ta(e),n=r}}run(e,t,n){to(e),this.freeze();let r=this.transformers;return!n&&typeof t==`function`&&(n=t,t=void 0),n?i(void 0,n):new Promise(i);function i(i,a){let o=ro(t);r.run(e,o,s);function s(t,r,o){let s=r||e;t?a(t):i?i(s):n(void 0,s,o)}}}runSync(e,t){let n=!1,r;return this.run(e,t,i),no(`runSync`,`run`,n),r;function i(e,t){Ta(e),r=t,n=!0}}stringify(e,t){this.freeze();let n=ro(t),r=this.compiler||this.Compiler;return $a(`stringify`,r),to(e),r(e,n)}use(e,...t){let n=this.attachers,r=this.namespace;if(eo(`use`,this.frozen),e!=null){if(typeof e==`function`)s(e,t);else if(typeof e==`object`)Array.isArray(e)?o(e):a(e);else throw TypeError("Expected usable value, not `"+e+"`")}return this;function i(e){if(typeof e==`function`)s(e,[]);else if(typeof e==`object`){if(Array.isArray(e)){let[t,...n]=e;s(t,n)}else a(e)}else throw TypeError("Expected usable value, not `"+e+"`")}function a(e){if(!(`plugins`in e)&&!(`settings`in e))throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");o(e.plugins),e.settings&&(r.settings=(0,Ya.default)(!0,r.settings,e.settings))}function o(e){let t=-1;if(e!=null){if(Array.isArray(e))for(;++t<e.length;)i(e[t]);else throw TypeError("Expected a list of plugins, not `"+e+"`")}}function s(e,t){let r=-1,i=-1;for(;++r<n.length;)if(n[r][0]===e){i=r;break}if(i===-1)n.push([e,...t]);else if(t.length>0){let[r,...a]=t,o=n[i][1];Da(o)&&Da(r)&&(r=(0,Ya.default)(!0,o,r)),n[i]=[e,r,...a]}}}}().freeze();function Qa(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `parser`")}function $a(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `compiler`")}function eo(e,t){if(t)throw Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function to(e){if(!Da(e)||typeof e.type!=`string`)throw TypeError("Expected node, got `"+e+"`")}function no(e,t,n){if(!n)throw Error("`"+e+"` finished async. Use `"+t+"` instead")}function ro(e){return io(e)?e:new Ua(e)}function io(e){return!!(e&&typeof e==`object`&&`message`in e&&`messages`in e)}function ao(e){return typeof e==`string`||oo(e)}function oo(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var Z=a(),so=t(i(),1),co=[],lo={allowDangerousHtml:!0},uo=/^(https?|ircs?|mailto|xmpp)$/i,fo=[{from:`astPlugins`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowDangerousHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowNode`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowElement`},{from:`allowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowedElements`},{from:`className`,id:`remove-classname`},{from:`disallowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`disallowedElements`},{from:`escapeHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`includeElementIndex`,id:`#remove-includeelementindex`},{from:`includeNodeIndex`,id:`change-includenodeindex-to-includeelementindex`},{from:`linkTarget`,id:`remove-linktarget`},{from:`plugins`,id:`change-plugins-to-remarkplugins`,to:`remarkPlugins`},{from:`rawSourcePos`,id:`#remove-rawsourcepos`},{from:`renderers`,id:`change-renderers-to-components`,to:`components`},{from:`source`,id:`change-source-to-children`,to:`children`},{from:`sourcePos`,id:`#remove-sourcepos`},{from:`transformImageUri`,id:`#add-urltransform`,to:`urlTransform`},{from:`transformLinkUri`,id:`#add-urltransform`,to:`urlTransform`}];function po(e){let t=mo(e),n=ho(e);return go(t.runSync(t.parse(n),n),e)}function mo(e){let t=e.rehypePlugins||co,n=e.remarkPlugins||co,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...lo}:lo;return Za().use(ai).use(n).use(wa,r).use(t)}function ho(e){let t=e.children||``,n=new Ua;return typeof t==`string`?n.value=t:``+t,n}function go(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,a=t.disallowedElements,o=t.skipHtml,s=t.unwrapDisallowed,c=t.urlTransform||_o;for(let e of fo)Object.hasOwn(t,e.from)&&``+e.from+(e.to?"use `"+e.to+"` instead":`remove it`)+e.id;return fa(e,l),Ke(e,{Fragment:Z.Fragment,components:i,ignoreInvalidStyle:!0,jsx:Z.jsx,jsxs:Z.jsxs,passKeys:!0,passNode:!0});function l(e,t,i){if(e.type===`raw`&&i&&typeof t==`number`)return o?i.children.splice(t,1):i.children[t]={type:`text`,value:e.value},t;if(e.type===`element`){let t;for(t in ht)if(Object.hasOwn(ht,t)&&Object.hasOwn(e.properties,t)){let n=e.properties[t],r=ht[t];(r===null||r.includes(e.tagName))&&(e.properties[t]=c(String(n||``),t,e))}}if(e.type===`element`){let o=n?!n.includes(e.tagName):a?a.includes(e.tagName):!1;if(!o&&r&&typeof t==`number`&&(o=!r(e,t,i)),o&&i&&typeof t==`number`)return s&&e.children?i.children.splice(t,1,...e.children):i.children.splice(t,1),t}}}function _o(e){let t=e.indexOf(`:`),n=e.indexOf(`?`),r=e.indexOf(`#`),i=e.indexOf(`/`);return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||uo.test(e.slice(0,t))?e:``}function vo(e,t){let n=String(e);if(typeof t!=`string`)throw TypeError(`Expected character`);let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function yo(e){if(typeof e!=`string`)throw TypeError(`Expected a string`);return e.replace(/[|\\{}()[\]^$+*?.]/g,`\\$&`).replace(/-/g,`\\x2d`)}function bo(e,t,n){let r=ea((n||{}).ignore||[]),i=xo(t),a=-1;for(;++a<i.length;)ua(e,o);function o(e,t,n){if(e.type===`text`&&typeof n==`number`)return s(e,t,n);if(r(e,n,t[t.length-1]))return la}function s(e,t,n){let r=t[t.length-1],o=i[a][0],s=i[a][1],c=0,l=!1,u=[];o.lastIndex=0;let d=o.exec(e.value);for(;d;){let n=d.index,r={index:d.index,input:d.input,stack:[...t,e]},i=s(...d,r);if(typeof i==`string`&&(i=i.length>0?{type:`text`,value:i}:void 0),i!==!1){if(c!==n&&f({type:`text`,value:e.value.slice(c,n)}),Array.isArray(i))for(let e of i)f(e);else i&&f(i);c=n+d[0].length,l=!0}if(i===!1||d[0].length===0){let t=e.value.codePointAt(n)||0;o.lastIndex=n+(/[uv]/.test(o.flags)&&t>65535?2:1)}if(!o.global)break;d=o.exec(e.value)}return l?(c<e.value.length&&f({type:`text`,value:e.value.slice(c)}),r.children.splice(n,1,...u)):u=[e],n+u.length;function f(e){let t=u[u.length-1];t&&t.type===`text`&&e.type===`text`?t.value+=e.value:u.push(e)}}}function xo(e){if(!Array.isArray(e))throw TypeError(`Expected find and replace tuple or list of tuples`);let t=[],n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let e=n[r];t.push([So(e[0]),Co(e[1])])}return t}function So(e){return typeof e==`string`?new RegExp(yo(e),`g`):e}function Co(e){return typeof e==`function`?e:function(){return e}}var wo=`phrasing`,To=[`autolink`,`link`,`image`,`label`];function Eo(){return{transforms:[Po],enter:{literalAutolink:Oo,literalAutolinkEmail:ko,literalAutolinkHttp:ko,literalAutolinkWww:ko},exit:{literalAutolink:No,literalAutolinkEmail:Mo,literalAutolinkHttp:Ao,literalAutolinkWww:jo}}}function Do(){return{unsafe:[{character:`@`,before:`[+\\-.\\w]`,after:`[\\-.\\w]`,inConstruct:wo,notInConstruct:To},{character:`.`,before:`[Ww]{3}`,inConstruct:wo,notInConstruct:To},{character:`:`,before:`[PSps]`,after:`\\/`,inConstruct:wo,notInConstruct:To}]}}function Oo(e){this.enter({type:`link`,title:null,url:``,children:[],position:void 0},e)}function ko(e){this.config.enter.autolinkProtocol.call(this,e)}function Ao(e){this.config.exit.autolinkProtocol.call(this,e)}function jo(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url=`http://`+this.sliceSerialize(e)}function Mo(e){this.config.exit.autolinkEmail.call(this,e)}function No(e){this.exit(e)}function Po(e){bo(e,[[/(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi,Fo],[/(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g,Ro],[/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,Lo],[/(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,Io]],{ignore:[`link`,`linkReference`]})}function Fo(e,t,n,r,i){if(!Vo(i))return!1;let a=``;if(/^w/i.test(t)&&(n=t+n,t=``,a=`http://`),Nt(n.charCodeAt(0))||!zo(n))return!1;let o=Bo(n+r),s={type:`link`,title:null,url:a+t+o[0],children:[{type:`text`,value:t+o[0],position:void 0}],position:void 0};return o[1]?[s,{type:`text`,value:o[1],position:void 0}]:s}function Io(e,t,n){return!/[\d\-_]$/.test(n)&&{type:`link`,title:null,url:`mailto:`+t+`@`+n,children:[{type:`text`,value:t+`@`+n,position:void 0}],position:void 0}}function Lo(e,t,n){if(/[\d\-_]$/.test(n))return!1;let r=`mailto:`+t+`@`+n;return{type:`link`,title:null,url:r,children:[{type:`text`,value:r,position:void 0}],position:void 0}}function Ro(e,t,n,r,i){if(/[\d\-_]$/.test(n)||r&&(!/[A-Za-z]$/.test(r)||i.input.charAt(i.index+e.length)===`@`))return!1;let a=`xmpp:`+t+`@`+n+(r||``);return{type:`link`,title:null,url:a,children:[{type:`text`,value:a,position:void 0}],position:void 0}}function zo(e){let t=e.split(`.`);return!(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[\dA-Za-z]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[\dA-Za-z]/.test(t[t.length-2])))}function Bo(e){let t=e.length;for(;t>0;){let n=e.charCodeAt(t-1);if(n===33||n===34||n===38||n===39||n===41||n===44||n===46||n===58||n===59||n===60||n===62||n===63||n===93||n===125)t--;else break}if(t===e.length)return[e,void 0];let n=e.slice(t);e=e.slice(0,t);let r=n.indexOf(`)`),i=vo(e,`(`),a=vo(e,`)`);for(;r!==-1&&i>a;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(`)`),a++;return[e,n]}function Vo(e){let t=e.input.charCodeAt(e.index-1);return e.index===0||U(t)||Nt(t)}Zo.peek=Xo;function Ho(){this.buffer()}function Uo(e){this.enter({type:`footnoteReference`,identifier:``,label:``},e)}function Wo(){this.buffer()}function Go(e){this.enter({type:`footnoteDefinition`,identifier:``,label:``,children:[]},e)}function Ko(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=L(this.sliceSerialize(e)).toLowerCase(),n.label=t}function qo(e){this.exit(e)}function Jo(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=L(this.sliceSerialize(e)).toLowerCase(),n.label=t}function Yo(e){this.exit(e)}function Xo(){return`[`}function Zo(e,t,n,r){let i=n.createTracker(r),a=i.move(`[^`),o=n.enter(`footnoteReference`),s=n.enter(`reference`);return a+=i.move(n.safe(n.associationId(e),{after:`]`,before:a})),s(),o(),a+=i.move(`]`)}function Qo(){return{enter:{gfmFootnoteCallString:Ho,gfmFootnoteCall:Uo,gfmFootnoteDefinitionLabelString:Wo,gfmFootnoteDefinition:Go},exit:{gfmFootnoteCallString:Ko,gfmFootnoteCall:qo,gfmFootnoteDefinitionLabelString:Jo,gfmFootnoteDefinition:Yo}}}function $o(e){let t=!1;return e&&e.firstLineBlank&&(t=!0),{handlers:{footnoteDefinition:n,footnoteReference:Zo},unsafe:[{character:`[`,inConstruct:[`label`,`phrasing`,`reference`]}]};function n(e,n,r,i){let a=r.createTracker(i),o=a.move(`[^`),s=r.enter(`footnoteDefinition`),c=r.enter(`label`);return o+=a.move(r.safe(r.associationId(e),{before:o,after:`]`})),c(),o+=a.move(`]:`),e.children&&e.children.length>0&&(a.shift(4),o+=a.move((t?`
`:` `)+r.indentLines(r.containerFlow(e,a.current()),t?ts:es))),s(),o}}function es(e,t,n){return t===0?e:ts(e,t,n)}function ts(e,t,n){return(n?``:`    `)+e}var ns=[`autolink`,`destinationLiteral`,`destinationRaw`,`reference`,`titleQuote`,`titleApostrophe`];ss.attention=cs,ss.peek=ls;function rs(){return{canContainEols:[`delete`],enter:{strikethrough:as},exit:{strikethrough:os}}}function is(){return{handlers:{delete:ss},unsafe:[{character:`~`,inConstruct:`phrasing`,notInConstruct:ns}]}}function as(e){this.enter({type:`delete`,children:[],position:void 0},e)}function os(e){this.exit(e)}function ss(e,t,n,r){let i=n.createTracker(r),a=n.stack.includes(`strikethrough`)?`~`:`~~`,o=n.enter(`strikethrough`),s=i.move(a);return s+=n.containerPhrasing(e,{...i.current(),before:s,after:`~`}),s+=i.move(a),o(),s}function cs(){return{construct:`strikethrough`,markers:[`~`],sizes:[2,1]}}function ls(){return`~`}function us(e){return e.length}function ds(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||us,a=[],o=[],s=[],c=[],l=0,u=-1;for(;++u<e.length;){let t=[],r=[],a=-1;for(e[u].length>l&&(l=e[u].length);++a<e[u].length;){let o=fs(e[u][a]);if(n.alignDelimiters!==!1){let e=i(o);r[a]=e,(c[a]===void 0||e>c[a])&&(c[a]=e)}t.push(o)}o[u]=t,s[u]=r}let d=-1;if(typeof r==`object`&&`length`in r)for(;++d<l;)a[d]=ps(r[d]);else{let e=ps(r);for(;++d<l;)a[d]=e}d=-1;let f=[],p=[];for(;++d<l;){let e=a[d],t=``,r=``;e===99?(t=`:`,r=`:`):e===108?t=`:`:e===114&&(r=`:`);let i=n.alignDelimiters===!1?1:Math.max(1,c[d]-t.length-r.length),o=t+`-`.repeat(i)+r;n.alignDelimiters!==!1&&(i=t.length+i+r.length,i>c[d]&&(c[d]=i),p[d]=i),f[d]=o}o.splice(1,0,f),s.splice(1,0,p),u=-1;let m=[];for(;++u<o.length;){let e=o[u],t=s[u],r=n.fillRows===!1?Math.max(1,o[u===1?0:u].length):l;d=-1;let i=[];for(;++d<r;){let o=e[d]||``,s=``,l=``;if(n.alignDelimiters!==!1){let e=c[d]-(t[d]||0),n=a[d];if(n===114)s=` `.repeat(e);else if(n===99){let t=e/2;e%2?(s=` `.repeat(t+.5),l=` `.repeat(t-.5)):(s=` `.repeat(t),l=s)}else l=` `.repeat(e)}n.delimiterStart!==!1&&!d&&i.push(`|`),n.padding===!1||n.alignDelimiters===!1&&o===``||n.delimiterStart===!1&&!d||i.push(` `),n.alignDelimiters!==!1&&i.push(s),i.push(o),n.alignDelimiters!==!1&&i.push(l),n.padding!==!1&&i.push(` `),(n.delimiterEnd!==!1||d!==r-1)&&i.push(`|`)}m.push(n.delimiterEnd===!1?i.join(``).replace(/ +$/,``):i.join(``))}return m.join(`
`)}function fs(e){return e==null?``:String(e)}function ps(e){let t=typeof e==`string`?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}var ms=ea([`break`,`delete`,`emphasis`,`footnote`,`footnoteReference`,`image`,`imageReference`,`inlineCode`,`inlineMath`,`link`,`linkReference`,`mdxJsxTextElement`,`mdxTextExpression`,`strong`,`text`,`textDirective`]);function hs(e,t,n,r){let i=n.enter(`blockquote`),a=n.createTracker(r);a.move(`> `),a.shift(2);let o=n.indentLines(n.containerFlow(e,a.current()),gs);return i(),o}function gs(e,t,n){return`>`+(n?``:` `)+e}function _s(e,t){return vs(e,t.inConstruct,!0)&&!vs(e,t.notInConstruct,!1)}function vs(e,t,n){if(typeof t==`string`&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return!0;return!1}function ys(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;){let e=n.unsafe[i];if(e.character===`
`&&!e.before&&!e.after&&_s(n.stack,e))return/[\t ]/.test(r.before)?``:` `}return`\\
`}function bs(e,t){let n=String(e),r=n.indexOf(t),i=r,a=0,o=0;if(typeof t!=`string`)throw TypeError(`Expected substring`);for(;r!==-1;)r===i?++a>o&&(o=a):a=1,i=r+t.length,r=n.indexOf(t,i);return o}function xs(e,t){return!(t.options.fences!==!1||!e.value||e.lang||!/[^\n\r ]/.test(e.value)||/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value))}function Ss(e){let t=e.options.fence||"`";if(t!=="`"&&t!==`~`)throw Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function Cs(e,t,n,r){let i=Ss(n),a=e.value||``;if(xs(e,n)){let e=n.enter(`codeIndented`),t=n.indentLines(a,ws);return e(),t}let o=n.createTracker(r),s=i.repeat(Math.max(bs(a,i)+1,3)),c=n.enter(`codeFenced`),l=i==="`"?`GraveAccent`:`Tilde`,u=o.move(s);if(e.lang){let t=n.enter(`codeFencedLang${l}`);u+=o.move(n.safe(e.lang,{before:u,after:` `,encode:["`"],...o.current()})),t()}if(e.lang&&e.meta){let t=n.enter(`codeFencedMeta${l}`);u+=o.move(` `),u+=o.move(n.safe(e.meta,{before:u,after:`
`,encode:["`"],...o.current()})),t()}return u+=o.move(`
`),a&&(u+=o.move(a+`
`)),u+=o.move(s),c(),u}function ws(e,t,n){return(n?``:`    `)+e}function Ts(e){let t=e.options.quote||`"`;if(t!==`"`&&t!==`'`)throw Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function Es(e,t,n,r){let i=Ts(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`definition`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`[`);return l+=c.move(n.safe(n.associationId(e),{before:l,after:`]`,...c.current()})),l+=c.move(`]: `),s(),!e.url||/^<|[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`
`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),o(),l}function Ds(e){let t=e.options.emphasis||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function Os(e){let t=e.codePointAt(0);return t===void 0?``:String.fromCodePoint(t)}function ks(e){let t=e.codePointAt(e.length-2);return t!==void 0&&t>65535?e.slice(-2):e.slice(-1)}function As(e){return`&#x`+e.toString(16).toUpperCase()+`;`}function js(e,t,n){let r=K(e),i=K(t);return r===void 0?i===void 0?n===`_`?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:r===1?i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}function Ms(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)n=e.charCodeAt(++t);if(n!==60)return;if(n=e.charCodeAt(++t),n===33)return n=e.charCodeAt(++t),n===45?2:n===91?5:R(n)?4:void 0;if(n===63)return 3;let r=n===47;if(r&&(n=e.charCodeAt(++t)),!R(n))return;let i=t;for(;n===45||z(n);)n=e.charCodeAt(++t);let a=e.slice(i,t).toLowerCase();return!r&&n!==47&&Un.includes(a)?1:Hn.includes(a)?6:7}var Ns=new Map([[`*`,!1],[`_`,!0]]);function Ps(e,t,n){let r=new Set;for(let i of e){let e=n.get(i);if(e&&i.attention&&t.some(e=>e.attention===i.attention))for(let t of e.tokens)r.add(t.attention)}let i=[];for(let t of e)t.attention&&r.delete(t.attention)&&i.push(t.attention);return i.reverse(),i}function Fs(e,t,n){let r=[],i=new Map,a=new Map,o=0;for(;o<e.length;){if(!e[o].attention){o++;continue}let s=e[o].value.charAt(0),c=Ns.get(s),l=o+1;for(;l<e.length&&e[l].attention&&e[l].value.charAt(0)===s;)l++;let u=o?e[o-1].value:t,d=K(u.charCodeAt(u.length-1)),f=K((l<e.length?e[l].value:n).charCodeAt(0)),p=!f||f===2&&!!d,m=!d||d===2&&!!f,h={tokens:e.slice(o,l),markers:[],start:0,end:0,open:c?p&&(!!d||!m):p,close:c?m&&(!!f||!p):m,split:c!==void 0};for(let e of h.tokens){i.set(e,[...h.tokens]),a.set(e,h);let t=e.value.length;for(;t--;)h.markers.push(e)}h.end=h.markers.length,r.push(h),o=l}for(Rs(r,i),o=-1;++o<e.length;){let t=i.get(e[o]);if(t)return{attention:Ps(e,t,a),index:o}}}function Is(e,t){let n=e[t?0:e.length-1];if(!n||n.attention)return;let r=t?Os(n.value):ks(n.value),i=As(r.codePointAt(0));if(t)n.value=i+n.value.slice(r.length);else{let e=n.value.slice(0,n.value.length-r.length),t=0;for(;e.charCodeAt(e.length-1-t)===92;)t++;t%2&&(e+=`\\`),n.value=e+i}}function Ls(e,t,n,r,i){for(let a of n.attention){let o=t.get(a)||a.sequences[0];for(let s of a.sequences){if(s===o)continue;let c=new Map(t);c.set(a,s);let l=Ws(e,c,r,i),u=Fs(l,r,i);if(!u||u.index>n.index)return{chosen:c,mistake:u,tokens:l}}}}function Rs(e,t){let n=new Map;for(let r of e){let e=r.tokens[0].value.charAt(0),i=n.get(e);i||(i=[],n.set(e,i));let a=r.close?i.length:0;for(;a--&&r.start<r.end;){let e=i[a],n=e.end-e.start,o=r.end-r.start;if(r.split?(e.close||r.open)&&o%3&&!((n+o)%3):n!==e.markers.length||n!==o)continue;let s=r.split?n>1&&o>1?2:1:o,c=e.markers.slice(e.end-s,e.end),l=r.markers.slice(r.start,r.start+s),u=c[0],d=l[0];if(u===c[s-1]&&u.value.length===s&&d===l[s-1]&&d.value.length===s&&u.attention===d.attention)t.delete(u),t.delete(d);else{let e=[...new Set([...c,...l])];for(let n of e){let r=t.get(n);r&&r.push(...e)}}e.end-=s,r.start+=s,e.start===e.end&&i.splice(a,1),a=i.length}r.open&&r.start<r.end&&i.push(r)}}function zs(e,t,n){if(t.length===0)throw Error("Cannot serialize `"+e+"` as attention without markers, expected one or more markers");if(n.length===0)throw Error("Cannot serialize `"+e+"` as attention without sizes, expected one or more sizes");for(let t of n)if(!Number.isSafeInteger(t)||t<1)throw Error("Cannot serialize `"+e+"` as attention with `"+t+"` as size, expected positive integer");let r=[];for(let i of t){if(i.length!==1)throw Error("Cannot serialize `"+e+"` as attention with `"+i+"` as marker, expected a single ascii character");if(!Mt(i.charCodeAt(0)))throw Error("Cannot serialize `"+e+"` as attention with `"+i+"` as marker, expected ascii punctuation");for(let e of n)r.push(i.repeat(e))}return r}function Bs(e,t,n){let r=t.indexStack,i=e.children||[],a=[],o=-1,s=n.before;r.push(-1);let c=t.createTracker(n);for(;++o<i.length;){let l=i[o],u;if(r[r.length-1]=o,o+1<i.length){let n=t.handle.handlers[i[o+1].type];n&&n.peek&&(n=n.peek),u=n?Os(n(i[o+1],e,t,{before:``,after:``,...c.current()})):``}else u=n.after;let d=a[a.length-1];typeof d==`string`&&(s===`\r`||s===`
`)&&l.type===`html`&&Ms(l.value)!==7&&(a[a.length-1]=d.replace(/(\r?\n|\r)$/,` `),s=` `,c=t.createTracker(n),c.move(Gs(a,n.before,n.after)));let f=t.handle.handlers[l.type];if(f&&f.attention){let e=Vs(l,f.attention,t,c);if(!e)continue;a.push(e),s=ks(e.sequences[0])}else{let n=t.handle(l,e,t,{...c.current(),after:u,before:s});if(!n)continue;c.move(n),a.push(n),s=ks(n)}}return r.pop(),a}function Vs(e,t,n,r){let{construct:i,markers:a,sizes:o}=t(e,n),s=zs(e.type,a,o),c=s[0],l=n.enter(i),u=n.createTracker(r.current());u.move(c);let d=Bs(e,n,{...u.current(),before:c,after:c});if(l(),d.length!==0)return r.move(c),r.move(Gs(d,c,c)),r.move(c),{children:d,sequences:s}}function Hs(e,t,n,r){let i=Ws(e,t,n,r),a=Fs(i,n,r);for(;a;){let o=Ls(e,t,a,n,r);if(!o)return;t=o.chosen,i=o.tokens,a=o.mistake}return i}function Us(e,t,n,r){let i=n,a=-1;for(;++a<e.length;){let o=e[a];if(typeof o==`string`){i=``;continue}let s=a===e.length-1?r:``,c=o.sequences.find(function(t){let r=t.charAt(0);return r!==i.charAt(0)&&r!==s.charAt(0)||e.length===1&&Ns.has(r)&&t.length>n.length})||o.sequences[0];c!==o.sequences[0]&&t.set(o,c),Us(o.children,t,c,c),i=c}}function Ws(e,t,n,r){let i=[],a,o=ks(n),s=-1;for(;++s<e.length;){let n=e[s];if(typeof n==`string`){let e={value:n,attention:void 0};a&&a===Os(n)&&Is([e],!0),a=void 0,i.push(e),e.value&&(o=ks(e.value));continue}let c=t.get(n)||n.sequences[0],l=c.charAt(0),u=e[s+1],d=o,f=Os(u===void 0?r:typeof u==`string`?u:t.get(u)||u.sequences[0]),p=Ws(n.children,t,c,c),m=p.length;for(;m&&p[m-1].value===`\\
`;)m--;let h=p.splice(m);if(h.length>0&&(f=`\\`),p.length===0){i.push(...h),o=`
`;continue}let g=p[0].value,_=js(d.charCodeAt(d.length-1),g.charCodeAt(0),l);_.inside&&Is(p,!0);let v=ks(p[p.length-1].value),y=js(f.charCodeAt(0),v.charCodeAt(v.length-1),l);y.inside&&Is(p,!1),_.outside&&d!==`
`&&d!==`\r`&&Is(i,!1),y.outside&&(a=f),i.push({value:c,attention:n},...p,{value:c,attention:n},...h),o=h.length>0?`
`:c.charAt(c.length-1)}return i}function Gs(e,t,n){let r=new Map;Us(e,r,t,n);let i=(r.size>0?Hs(e,r,t,n):void 0)||Hs(e,new Map,t,n)||Ws(e,new Map,t,n),a=``;for(let e of i)a+=e.value;return a}Ks.attention=qs,Ks.peek=Js;function Ks(e,t,n,r){let i=n.enter(`phrasing`),a=Vs(e,qs,n,n.createTracker(r)),o=a?Gs([a],r.before,r.after):``;return i(),o}function qs(e,t){return{construct:`emphasis`,markers:Ds(t)===`*`?[`*`,`_`]:[`_`,`*`],sizes:[1]}}function Js(e,t,n){return n.options.emphasis||`*`}function Ys(e,t){let n=!1;return fa(e,function(e){if(`value`in e&&/\r?\n|\r/.test(e.value)||e.type===`break`)return n=!0,!1}),!!((!e.depth||e.depth<3)&&_t(e)&&(t.options.setext||n))}function Xs(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),a=n.createTracker(r);if(Ys(e,n)){let t=n.enter(`headingSetext`),r=n.enter(`phrasing`),o=n.containerPhrasing(e,{...a.current(),before:`
`,after:`
`});return r(),t(),o+`
`+(i===1?`=`:`-`).repeat(o.length-(Math.max(o.lastIndexOf(`\r`),o.lastIndexOf(`
`))+1))}let o=`#`.repeat(i),s=n.enter(`headingAtx`),c=n.enter(`phrasing`);a.move(o+` `);let l=n.containerPhrasing(e,{before:`# `,after:`
`,...a.current()}),u=l.charCodeAt(0);return(u===9||u===32)&&(l=As(u)+l.slice(1)),l=l?o+` `+l:o,n.options.closeAtx&&(l+=` `+o),c(),s(),l}Zs.peek=Qs;function Zs(e){return e.value||``}function Qs(){return`<`}$s.peek=ec;function $s(e,t,n,r){let i=Ts(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`image`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`![`);return l+=c.move(n.safe(e.alt,{before:l,after:`]`,...c.current()})),l+=c.move(`](`),s(),!e.url&&e.title||/^<|[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`)`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),l+=c.move(`)`),o(),l}function ec(){return`!`}tc.peek=nc;function tc(e,t,n,r){let i=e.referenceType,a=n.enter(`imageReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`![`),l=n.safe(e.alt,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=u.filter(function(e){return e!==`phrasing`}),o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function nc(){return`!`}rc.peek=ic;function rc(e,t,n){let r=e.value||``,i="`",a=-1;for(;RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^\n\r ]/.test(r)&&(/^[\n\r ]/.test(r)&&/[\n\r ]$/.test(r)||/^`|`$/.test(r))&&(r=` `+r+` `);++a<n.unsafe.length;){let e=n.unsafe[a],t=n.compilePattern(e);if(!e.atBreak)continue;let i;for(;i=t.exec(r);){let e=i.index;r.charCodeAt(e)===10&&r.charCodeAt(e-1)===13&&e--,r=r.slice(0,e)+` `+r.slice(i.index+1)}}return i+r+i}function ic(){return"`"}function ac(e,t){let n=_t(e);return!(t.options.resourceLink||!e.url||e.title||!e.children||e.children.length!==1||e.children[0].type!==`text`||n!==e.url&&`mailto:`+n!==e.url||!/^[a-z][+\-.a-z]+:/i.test(e.url)||/[\0- <>\u007F]/.test(e.url))}oc.peek=sc;function oc(e,t,n,r){let i=Ts(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.createTracker(r);if(ac(e,n)){let t=n.stack;n.stack=t.filter(function(e){return e!==`phrasing`});let r=n.enter(`autolink`),i=o.move(`<`);return i+=o.move(n.containerPhrasing(e,{before:i,after:`>`,...o.current()})),i+=o.move(`>`),r(),n.stack=t,i}let s=n.enter(`link`),c=n.enter(`label`),l=o.move(`[`),u=n.containerPhrasing(e,{before:l,after:`](`,...o.current()});l+=o.move(u),c(),l+=o.move(`](`);let d=/^<|[\0- \u007F]/.test(e.url),f=r.before.charAt(r.before.length-1),p=e.title||void 0;if(!p&&!d&&(f===`
`||f===`\r`)){let e=0;for(;e<u.length&&u.charCodeAt(e)!==93;)e+=u.charCodeAt(e)===92?2:1;u.charCodeAt(e+1)===58&&(p=``)}return!e.url&&typeof p==`string`||d?(c=n.enter(`destinationLiteral`),l+=o.move(`<`),l+=o.move(n.safe(e.url,{before:l,after:`>`,...o.current()})),l+=o.move(`>`)):(c=n.enter(`destinationRaw`),l+=o.move(n.safe(e.url,{before:l,after:typeof p==`string`?` `:`)`,...o.current()}))),c(),typeof p==`string`&&(c=n.enter(`title${a}`),l+=o.move(` `+i),l+=o.move(n.safe(p,{before:l,after:i,...o.current()})),l+=o.move(i),c()),l+=o.move(`)`),s(),l}function sc(e,t,n){return ac(e,n)?`<`:`[`}cc.peek=lc;function cc(e,t,n,r){let i=e.referenceType,a=n.enter(`linkReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`[`),l=n.containerPhrasing(e,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=u.filter(function(e){return e!==`phrasing`}),o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function lc(){return`[`}function uc(e){let t=e.options.bullet||`*`;if(t!==`*`&&t!==`+`&&t!==`-`)throw Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function dc(e){let t=uc(e),n=e.options.bulletOther;if(!n)return t===`*`?`-`:`*`;if(n!==`*`&&n!==`+`&&n!==`-`)throw Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function fc(e){let t=e.options.bulletOrdered||`.`;if(t!==`.`&&t!==`)`)throw Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function pc(e){let t=e.options.rule||`*`;if(t!==`*`&&t!==`-`&&t!==`_`)throw Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function mc(e,t,n,r){let i=n.enter(`list`),a=n.bulletCurrent,o=e.ordered?fc(n):uc(n),s=e.ordered?o===`.`?`)`:`.`:dc(n),c=t&&n.bulletLastUsed?o===n.bulletLastUsed:!1;if(!e.ordered){let t=e.children?e.children[0]:void 0;if(o!==`*`&&o!==`-`||!t||t.children&&t.children[0]||n.stack[n.stack.length-1]!==`list`||n.stack[n.stack.length-2]!==`listItem`||n.stack[n.stack.length-3]!==`list`||n.stack[n.stack.length-4]!==`listItem`||n.indexStack[n.indexStack.length-1]!==0||n.indexStack[n.indexStack.length-2]!==0||n.indexStack[n.indexStack.length-3]!==0||(c=!0),pc(n)===o&&t){let t=-1;for(;++t<e.children.length;){let n=e.children[t];if(n&&n.type===`listItem`&&n.children&&n.children[0]&&n.children[0].type===`thematicBreak`){c=!0;break}}}}c&&(o=s),n.bulletCurrent=o;let l=n.containerFlow(e,r);return n.bulletLastUsed=o,n.bulletCurrent=a,i(),l}function hc(e){let t=e.options.listItemIndent||`one`;if(t!==`tab`&&t!==`one`&&t!==`mixed`)throw Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function gc(e,t,n,r){let i=hc(n),a=n.bulletCurrent||uc(n);t&&t.type===`list`&&t.ordered&&(a=(typeof t.start==`number`&&t.start>-1?t.start:1)+(n.options.incrementListMarker===!1?0:t.children.indexOf(e))+a);let o=a.length+1;(i===`tab`||i===`mixed`&&(t&&t.type===`list`&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let s=n.createTracker(r);s.move(a+` `.repeat(o-a.length)),s.shift(o);let c=n.enter(`listItem`),l=n.indentLines(n.containerFlow(e,s.current()),u);return c(),l;function u(e,t,n){return t?(n?``:` `.repeat(o))+e:(n?a:a+` `.repeat(o-a.length))+e}}function _c(e,t,n,r){let i=n.enter(`paragraph`),a=n.enter(`phrasing`),o=n.containerPhrasing(e,r);return a(),i(),o}function vc(e,t,n,r){if(!e.children.some(function(e){return ms(e)}))return n.containerFlow(e,r);let i=n.enter(`phrasing`),a=n.containerPhrasing(e,r);return i(),a}function yc(e){let t=e.options.strong||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}bc.attention=xc,bc.peek=Sc;function bc(e,t,n,r){let i=n.enter(`phrasing`),a=Vs(e,xc,n,n.createTracker(r)),o=a?Gs([a],r.before,r.after):``;return i(),o}function xc(e,t){return{construct:`strong`,markers:yc(t)===`*`?[`*`,`_`]:[`_`,`*`],sizes:[2]}}function Sc(e,t,n){return n.options.strong||`*`}function Cc(e,t,n,r){let i=t?t.children:[],a=n.indexStack[n.indexStack.length-1];return n.safe(e.value,{...r,afterNode:i[a+1],beforeNode:i[a-1]})}function wc(e){let t=e.options.ruleRepetition||3;if(t<3)throw Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function Tc(e,t,n){let r=(pc(n)+(n.options.ruleSpaces?` `:``)).repeat(wc(n));return n.options.ruleSpaces?r.slice(0,-1):r}var Ec={blockquote:hs,break:ys,code:Cs,definition:Es,emphasis:Ks,hardBreak:ys,heading:Xs,html:Zs,image:$s,imageReference:tc,inlineCode:rc,link:oc,linkReference:cc,list:mc,listItem:gc,paragraph:_c,root:vc,strong:bc,text:Cc,thematicBreak:Tc};function Dc(){return{enter:{table:Oc,tableData:Mc,tableHeader:Mc,tableRow:Ac},exit:{codeText:Nc,table:kc,tableData:jc,tableHeader:jc,tableRow:jc}}}function Oc(e){let t=e._align;this.enter({type:`table`,align:t.map(function(e){return e===`none`?null:e}),children:[],position:void 0},e),this.data.inTable=!0}function kc(e){this.exit(e),this.data.inTable=void 0}function Ac(e){this.enter({type:`tableRow`,children:[],position:void 0},e)}function jc(e){this.exit(e)}function Mc(e){this.enter({type:`tableCell`,children:[],position:void 0},e)}function Nc(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,Pc));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e)}function Pc(e,t){return t===`|`?t:e}function Fc(e){let{tableCellPadding:t,tablePipeAlign:n,stringLength:r}=e||{},i=t?` `:`|`;return{handlers:{inlineCode:d,table:a,tableCell:s,tableRow:o},join:[Ic],unsafe:[{character:`\r`,inConstruct:`tableCell`},{character:`
`,inConstruct:`tableCell`},{atBreak:!0,character:`|`,after:`[	 :-]`},{character:`|`,inConstruct:`tableCell`},{atBreak:!0,character:`:`,after:`-`},{atBreak:!0,character:`-`,after:`[:|-]`}]};function a(e,t,n,r){let i=l(e,n,r),a=i[0];if(a){let t=e.align?e.align.length:0,n=-1;if(!t)for(;++n<i.length;)i[n].length>t&&(t=i[n].length);for(;a.length<t;)a.push(``)}return c(i,e.align)}function o(e,t,n,r){let i=c([u(e,n,r)]);return i.slice(0,i.indexOf(`
`))}function s(e,t,n,r){let a=n.enter(`tableCell`),o=n.enter(`phrasing`),s=n.containerPhrasing(e,{...r,before:i,after:i});return o(),a(),s}function c(e,i){return ds(e,{align:i,alignDelimiters:n,fillRows:!1,padding:t,stringLength:r})}function l(e,t,n){let{children:r}=e,i=-1,a=[],o=t.enter(`table`);for(;++i<r.length;)a[i]=u(r[i],t,n);return o(),a}function u(e,t,n){let{children:r}=e,i=-1,a=[],o=t.enter(`tableRow`);for(;++i<r.length;)a[i]=s(r[i],e,t,n);return o(),a}function d(e,t,n){let r=Ec.inlineCode(e,t,n);if(!n.stack.includes(`tableCell`))return r;let i=[],a=0,o=r.indexOf(`|`);for(;o!==-1;){let e=o;for(;e>a&&r.charCodeAt(e-1)===92;)e--;i.push(r.slice(a,o)),(o-e)%2==0&&i.push(`\\`),a=o,o=r.indexOf(`|`,o+1)}return i.push(r.slice(a)),i.join(``)}}function Ic(e,t,n,r){if(e.type===`table`&&n.type===`listItem`&&n.spread===!1&&(t.type===`definition`||t.type===`heading`&&Lc(t,r)||t.type===`paragraph`||t.type===`table`))return 1}function Lc(e,t){let n=!1;return fa(e,function(e){if(e.type===`break`||`value`in e&&/\r?\n|\r/.test(e.value))return n=!0,!1}),!!((!e.depth||e.depth<3)&&_t(e)&&(t.options.setext||n))}function Rc(){return{exit:{taskListCheckValueChecked:Bc,taskListCheckValueUnchecked:Bc,paragraph:Vc}}}function zc(){return{handlers:{paragraph:Hc},join:[Uc]}}function Bc(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type===`taskListCheckValueChecked`}function Vc(e){let t=this.stack[this.stack.length-2];if(t&&t.type===`listItem`&&typeof t.checked==`boolean`){let e=this.stack[this.stack.length-1];e.type;let n=e.children[0];if(n&&n.type===`text`){let r=t.children,i=-1,a;for(;++i<r.length;){let e=r[i];if(e.type===`paragraph`){a=e;break}}a===e&&(n.value=n.value.slice(1),n.value.length===0?e.children.shift():e.position&&n.position&&typeof n.position.start.offset==`number`&&(n.position.start.column++,n.position.start.offset++,e.position.start={...n.position.start}))}}this.exit(e)}function Hc(e,t,n,r){if(!t||t.type!==`listItem`||Wc(t)!==e)return Ec.paragraph(e,t,n,r);let i=`[`+(t.checked?`x`:` `)+`] `,a=n.createTracker(r);return a.move(i),i+Ec.paragraph(e.children.length>0?e:{type:`paragraph`,children:[{type:`text`,value:` `}]},t,n,{...r,...a.current()})}function Uc(e,t,n){if(e.type!==`definition`||n.type!==`listItem`)return;let r=Wc(n);if(r&&n.children.indexOf(e)<n.children.indexOf(r))return 0}function Wc(e){if(typeof e.checked==`boolean`)for(let t of e.children){if(t.type===`paragraph`)return t;if(t.type!==`definition`)return}}function Gc(){return[Eo(),Qo(),rs(),Dc(),Rc()]}function Kc(e){return{extensions:[Do(),$o(e),is(),Fc(e),zc()]}}var qc={tokenize:al,partial:!0},Jc={tokenize:ol,partial:!0},Yc={tokenize:sl,partial:!0},Xc={tokenize:cl,partial:!0},Zc={tokenize:ll,partial:!0},Qc={name:`wwwAutolink`,tokenize:rl,previous:ul},$c={name:`protocolAutolink`,tokenize:il,previous:dl},Q={name:`emailAutolink`,tokenize:nl,previous:fl},$={};function el(){return{text:$}}for(var tl=48;tl<123;)$[tl]=Q,tl++,tl===58?tl=65:tl===91&&(tl=97);$[43]=Q,$[45]=Q,$[46]=Q,$[95]=Q,$[72]=[Q,$c],$[104]=[Q,$c],$[87]=[Q,Qc],$[119]=[Q,Qc];function nl(e,t,n){let r=this,i,a;return o;function o(t){return!pl(t)||!fl.call(r,r.previous)||ml(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkEmail`),s(t))}function s(t){return pl(t)?(e.consume(t),s):t===64?(e.consume(t),c):n(t)}function c(t){return t===46?e.check(Zc,u,l)(t):t===45||t===95||z(t)?(a=!0,e.consume(t),c):u(t)}function l(t){return e.consume(t),i=!0,c}function u(o){return a&&i&&R(r.previous)?(e.exit(`literalAutolinkEmail`),e.exit(`literalAutolink`),t(o)):n(o)}}function rl(e,t,n){let r=this;return i;function i(t){return t!==87&&t!==119||!ul.call(r,r.previous)||ml(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkWww`),e.check(qc,e.attempt(Jc,e.attempt(Yc,a),n),n)(t))}function a(n){return e.exit(`literalAutolinkWww`),e.exit(`literalAutolink`),t(n)}}function il(e,t,n){let r=this,i=``,a=!1;return o;function o(t){return(t===72||t===104)&&dl.call(r,r.previous)&&!ml(r.events)?(e.enter(`literalAutolink`),e.enter(`literalAutolinkHttp`),i+=String.fromCodePoint(t),e.consume(t),s):n(t)}function s(t){if(R(t)&&i.length<5)return i+=String.fromCodePoint(t),e.consume(t),s;if(t===58){let n=i.toLowerCase();if(n===`http`||n===`https`)return e.consume(t),c}return n(t)}function c(t){return t===47?(e.consume(t),a?l:(a=!0,c)):n(t)}function l(t){return t===null||kt(t)||V(t)||U(t)||Nt(t)?n(t):e.attempt(Jc,e.attempt(Yc,u),n)(t)}function u(n){return e.exit(`literalAutolinkHttp`),e.exit(`literalAutolink`),t(n)}}function al(e,t,n){let r=0;return i;function i(t){return(t===87||t===119)&&r<3?(r++,e.consume(t),i):t===46&&r===3?(e.consume(t),a):n(t)}function a(e){return e===null?n(e):t(e)}}function ol(e,t,n){let r,i,a;return o;function o(t){return t===46||t===95?e.check(Xc,c,s)(t):t===null||V(t)||U(t)||t!==45&&Nt(t)?c(t):(a=!0,e.consume(t),o)}function s(t){return t===95?r=!0:(i=r,r=void 0),e.consume(t),o}function c(e){return i||r||!a?n(e):t(e)}}function sl(e,t){let n=0,r=0;return i;function i(o){return o===40?(n++,e.consume(o),i):o===41&&r<n?a(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(Xc,t,a)(o):o===null||V(o)||U(o)?t(o):(e.consume(o),i)}function a(t){return t===41&&r++,e.consume(t),i}}function cl(e,t,n){return r;function r(o){return o===33||o===34||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===63||o===95||o===126?(e.consume(o),r):o===38?(e.consume(o),a):o===93?(e.consume(o),i):o===60||o===null||V(o)||U(o)?t(o):n(o)}function i(e){return e===null||e===40||e===91||V(e)||U(e)?t(e):r(e)}function a(e){return R(e)?o(e):n(e)}function o(t){return t===59?(e.consume(t),r):R(t)?(e.consume(t),o):n(t)}}function ll(e,t,n){return r;function r(t){return e.consume(t),i}function i(e){return z(e)?n(e):t(e)}}function ul(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||V(e)}function dl(e){return!R(e)}function fl(e){return!(e===47||pl(e))}function pl(e){return e===43||e===45||e===46||e===95||z(e)}function ml(e){let t=e.length,n=!1;for(;t--;){let r=e[t][1];if((r.type===`labelLink`||r.type===`labelImage`)&&!r._balanced){n=!0;break}if(r._gfmAutolinkLiteralWalkedInto){n=!1;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),n}var hl={tokenize:Cl,partial:!0};function gl(){return{document:{91:{name:`gfmFootnoteDefinition`,tokenize:bl,continuation:{tokenize:xl},exit:Sl}},text:{91:{name:`gfmFootnoteCall`,tokenize:yl},93:{name:`gfmPotentialFootnoteCall`,add:`after`,tokenize:_l,resolveTo:vl}}}}function _l(e,t,n){let r=this,i=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o;for(;i--;){let e=r.events[i][1];if(e.type===`labelImage`){o=e;break}if(e.type===`gfmFootnoteCall`||e.type===`labelLink`||e.type===`label`||e.type===`image`||e.type===`link`)break}return s;function s(i){if(!o||!o._balanced)return n(i);let s=L(r.sliceSerialize({start:o.end,end:r.now()}));return s.codePointAt(0)!==94||!a.includes(s.slice(1))?n(i):(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(i),e.exit(`gfmFootnoteCallLabelMarker`),t(i))}}function vl(e,t){let n=e.length;for(;n--;)if(e[n][1].type===`labelImage`&&e[n][0]===`enter`){e[n][1];break}e[n+1][1].type=`data`,e[n+3][1].type=`gfmFootnoteCallLabelMarker`;let r={type:`gfmFootnoteCall`,start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},i={type:`gfmFootnoteCallMarker`,start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};i.end.column++,i.end.offset++,i.end._bufferIndex++;let a={type:`gfmFootnoteCallString`,start:Object.assign({},i.end),end:Object.assign({},e[e.length-1][1].start)},o={type:`chunkString`,contentType:`string`,start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],[`enter`,r,t],e[n+3],e[n+4],[`enter`,i,t],[`exit`,i,t],[`enter`,a,t],[`enter`,o,t],[`exit`,o,t],[`exit`,a,t],e[e.length-2],e[e.length-1],[`exit`,r,t]];return e.splice(n,e.length-n+1,...s),e}function yl(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,o;return s;function s(t){return e.enter(`gfmFootnoteCall`),e.enter(`gfmFootnoteCallLabelMarker`),e.consume(t),e.exit(`gfmFootnoteCallLabelMarker`),c}function c(t){return t===94?(e.enter(`gfmFootnoteCallMarker`),e.consume(t),e.exit(`gfmFootnoteCallMarker`),e.enter(`gfmFootnoteCallString`),e.enter(`chunkString`).contentType=`string`,l):n(t)}function l(s){if(a>999||s===93&&!o||s===null||s===91||V(s))return n(s);if(s===93){e.exit(`chunkString`);let a=e.exit(`gfmFootnoteCallString`);return i.includes(L(r.sliceSerialize(a)))?(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(s),e.exit(`gfmFootnoteCallLabelMarker`),e.exit(`gfmFootnoteCall`),t):n(s)}return V(s)||(o=!0),a++,e.consume(s),s===92?u:l}function u(t){return t===91||t===92||t===93?(e.consume(t),a++,l):l(t)}}function bl(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,o=0,s;return c;function c(t){return e.enter(`gfmFootnoteDefinition`)._container=!0,e.enter(`gfmFootnoteDefinitionLabel`),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),l}function l(t){return t===94?(e.enter(`gfmFootnoteDefinitionMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionMarker`),e.enter(`gfmFootnoteDefinitionLabelString`),e.enter(`chunkString`).contentType=`string`,u):n(t)}function u(t){if(o>999||t===93&&!s||t===null||t===91||V(t))return n(t);if(t===93){e.exit(`chunkString`);let n=e.exit(`gfmFootnoteDefinitionLabelString`);return a=L(r.sliceSerialize(n)),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),e.exit(`gfmFootnoteDefinitionLabel`),f}return V(t)||(s=!0),o++,e.consume(t),t===92?d:u}function d(t){return t===91||t===92||t===93?(e.consume(t),o++,u):u(t)}function f(t){return t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),i.includes(a)||i.push(a),G(e,p,`gfmFootnoteDefinitionWhitespace`)):n(t)}function p(e){return t(e)}}function xl(e,t,n){return e.check(Zt,t,e.attempt(hl,t,n))}function Sl(e){e.exit(`gfmFootnoteDefinition`)}function Cl(e,t,n){let r=this;return G(e,i,`gfmFootnoteDefinitionIndent`,5);function i(e){let i=r.events[r.events.length-1];return i&&i[1].type===`gfmFootnoteDefinitionIndent`&&i[2].sliceSerialize(i[1],!0).length===4?t(e):n(e)}}function wl(e){let t=(e||{}).singleTilde,n={name:`strikethrough`,tokenize:i,resolveAll:r};return t??=!0,{text:{126:n},insideSpan:{null:[n]},attentionMarkers:{null:[126]}};function r(e,t){let n=-1;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`strikethroughSequenceTemporary`&&e[n][1]._close){let r=n;for(;r--;)if(e[r][0]===`exit`&&e[r][1].type===`strikethroughSequenceTemporary`&&e[r][1]._open&&e[n][1].end.offset-e[n][1].start.offset===e[r][1].end.offset-e[r][1].start.offset){e[n][1].type=`strikethroughSequence`,e[r][1].type=`strikethroughSequence`;let i={type:`strikethrough`,start:Object.assign({},e[r][1].start),end:Object.assign({},e[n][1].end)},a={type:`strikethroughText`,start:Object.assign({},e[r][1].end),end:Object.assign({},e[n][1].start)},o=[[`enter`,i,t],[`enter`,e[r][1],t],[`exit`,e[r][1],t],[`enter`,a,t]],s=t.parser.constructs.insideSpan.null;s&&F(o,o.length,0,Wt(s,e.slice(r+1,n),t)),F(o,o.length,0,[[`exit`,a,t],[`enter`,e[n][1],t],[`exit`,e[n][1],t],[`exit`,i,t]]),F(e,r-1,n-r+3,o),n=r+o.length-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`strikethroughSequenceTemporary`&&(e[n][1].type=`data`);return e}function i(e,n,r){let i=this.previous,a=this.events,o=0;return s;function s(t){return i===126&&a[a.length-1][1].type!==`characterEscape`?r(t):(e.enter(`strikethroughSequenceTemporary`),c(t))}function c(a){let s=K(i);if(a===126)return o>1?r(a):(e.consume(a),o++,c);if(o<2&&!t)return r(a);let l=e.exit(`strikethroughSequenceTemporary`),u=K(a);return l._open=!u||u===2&&!!s,l._close=!s||s===2&&!!u,n(a)}}}var Tl=class{constructor(){this.map=[],this.index=new Map}add(e,t,n){El(this,e,t,n)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function El(e,t,n,r){if(n===0&&r.length===0)return;let i=e.index.get(t);if(i){i[1]+=n,i[2].push(...r);return}let a=[t,n,r];e.map.push(a),e.index.set(t,a)}function Dl(e,t){let n=!1,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]===`enter`)i[1].type===`tableContent`&&r.push(e[t+1][1].type===`tableDelimiterMarker`?`left`:`none`);else if(i[1].type===`tableContent`){if(e[t-1][1].type===`tableDelimiterMarker`){let e=r.length-1;r[e]=r[e]===`left`?`center`:`right`}}else if(i[1].type===`tableDelimiterRow`)break}else i[0]===`enter`&&i[1].type===`tableDelimiterRow`&&(n=!0);t+=1}return r}function Ol(){return{flow:{null:{name:`table`,tokenize:kl,resolveAll:Al}}}}function kl(e,t,n){let r=this,i=0,a=0,o;return s;function s(e){let t=r.events.length-1;for(;t>-1;){let{type:e}=r.events[t][1];if(e===`lineEnding`||e===`linePrefix`)t--;else break}let i=t>-1?r.events[t][1].type:null,a=i===`tableHead`||i===`tableRow`?S:c;return a===S&&r.parser.lazy[r.now().line]?n(e):a(e)}function c(t){return e.enter(`tableHead`),e.enter(`tableRow`),l(t)}function l(e){return e===124||(o=!0,a+=1),u(e)}function u(t){return t===null?n(t):B(t)?a>1?(a=0,r.interrupt=!0,e.exit(`tableRow`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),p):n(t):H(t)?G(e,u,`whitespace`)(t):(a+=1,o&&(o=!1,i+=1),t===124?(e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),o=!0,u):(e.enter(`data`),d(t)))}function d(t){return t===null||t===124||V(t)?(e.exit(`data`),u(t)):(e.consume(t),t===92?f:d)}function f(t){return t===92||t===124?(e.consume(t),d):d(t)}function p(t){return r.interrupt=!1,r.parser.lazy[r.now().line]?n(t):(e.enter(`tableDelimiterRow`),o=!1,H(t)?G(e,m,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):m(t))}function m(t){return t===45||t===58?g(t):t===124?(o=!0,e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),h):x(t)}function h(t){return H(t)?G(e,g,`whitespace`)(t):g(t)}function g(t){return t===58?(a+=1,o=!0,e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),_):t===45?(a+=1,_(t)):t===null||B(t)?b(t):x(t)}function _(t){return t===45?(e.enter(`tableDelimiterFiller`),v(t)):x(t)}function v(t){return t===45?(e.consume(t),v):t===58?(o=!0,e.exit(`tableDelimiterFiller`),e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),y):(e.exit(`tableDelimiterFiller`),y(t))}function y(t){return H(t)?G(e,b,`whitespace`)(t):b(t)}function b(n){return n===124?m(n):n===null||B(n)?!o||i!==a?x(n):(e.exit(`tableDelimiterRow`),e.exit(`tableHead`),t(n)):x(n)}function x(e){return n(e)}function S(t){return e.enter(`tableRow`),C(t)}function C(n){return n===124?(e.enter(`tableCellDivider`),e.consume(n),e.exit(`tableCellDivider`),C):n===null||B(n)?(e.exit(`tableRow`),t(n)):H(n)?G(e,C,`whitespace`)(n):(e.enter(`data`),w(n))}function w(t){return t===null||t===124||V(t)?(e.exit(`data`),C(t)):(e.consume(t),t===92?T:w)}function T(t){return t===92||t===124?(e.consume(t),w):w(t)}}function Al(e,t){let n=-1,r=!0,i=0,a=[0,0,0,0],o=[0,0,0,0],s=!1,c=0,l,u,d,f=new Tl;for(;++n<e.length;){let p=e[n],m=p[1];p[0]===`enter`?m.type===`tableHead`?(s=!1,c!==0&&(Ml(f,t,c,l,u),u=void 0,c=0),l={type:`table`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,l,t]])):m.type===`tableRow`||m.type===`tableDelimiterRow`?(r=!0,d=void 0,a=[0,0,0,0],o=[0,n+1,0,0],s&&(s=!1,u={type:`tableBody`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,u,t]])),i=m.type===`tableDelimiterRow`?2:u?3:1):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)?(r=!1,o[2]===0&&(a[1]!==0&&(o[0]=o[1],d=jl(f,t,a,i,void 0,d),a=[0,0,0,0]),o[2]=n)):m.type===`tableCellDivider`&&(r?r=!1:(a[1]!==0&&(o[0]=o[1],d=jl(f,t,a,i,void 0,d)),a=o,o=[a[1],n,0,0])):m.type===`tableHead`?(s=!0,c=n):m.type===`tableRow`||m.type===`tableDelimiterRow`?(c=n,a[1]===0?o[1]!==0&&(d=jl(f,t,o,i,n,d)):(o[0]=o[1],d=jl(f,t,a,i,n,d)),i=0):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)&&(o[3]=n)}for(c!==0&&Ml(f,t,c,l,u),f.consume(t.events),n=-1;++n<t.events.length;){let e=t.events[n];e[0]===`enter`&&e[1].type===`table`&&(e[1]._align=Dl(t.events,n))}return e}function jl(e,t,n,r,i,a){let o=r===1?`tableHeader`:r===2?`tableDelimiter`:`tableData`;n[0]!==0&&(a.end=Object.assign({},Nl(t.events,n[0])),e.add(n[0],0,[[`exit`,a,t]]));let s=Nl(t.events,n[1]);if(a={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[[`enter`,a,t]]),n[2]!==0){let i=Nl(t.events,n[2]),a=Nl(t.events,n[3]),o={type:`tableContent`,start:Object.assign({},i),end:Object.assign({},a)};if(e.add(n[2],0,[[`enter`,o,t]]),r!==2){let r=t.events[n[2]],i=t.events[n[3]];if(r[1].end=Object.assign({},i[1].end),r[1].type=`chunkText`,r[1].contentType=`text`,n[3]>n[2]+1){let t=n[2]+1,r=n[3]-n[2]-1;e.add(t,r,[])}}e.add(n[3]+1,0,[[`exit`,o,t]])}return i!==void 0&&(a.end=Object.assign({},Nl(t.events,i)),e.add(i,0,[[`exit`,a,t]]),a=void 0),a}function Ml(e,t,n,r,i){let a=[],o=Nl(t.events,n);i&&(i.end=Object.assign({},o),a.push([`exit`,i,t])),r.end=Object.assign({},o),a.push([`exit`,r,t]),e.add(n+1,0,a)}function Nl(e,t){let n=e[t],r=n[0]===`enter`?`start`:`end`;return n[1][r]}var Pl={name:`tasklistCheck`,tokenize:Il};function Fl(){return{text:{91:Pl}}}function Il(e,t,n){let r=this;return i;function i(t){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(t):(e.enter(`taskListCheck`),e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),a)}function a(t){return V(t)?(e.enter(`taskListCheckValueUnchecked`),e.consume(t),e.exit(`taskListCheckValueUnchecked`),o):t===88||t===120?(e.enter(`taskListCheckValueChecked`),e.consume(t),e.exit(`taskListCheckValueChecked`),o):n(t)}function o(t){return t===93?(e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),e.exit(`taskListCheck`),s):n(t)}function s(r){return B(r)?t(r):H(r)?e.check({tokenize:Ll},t,n)(r):n(r)}}function Ll(e,t,n){return G(e,r,`whitespace`);function r(e){return e===null?n(e):t(e)}}function Rl(e){return wt([el(),gl(),wl(e),Ol(),Fl()])}var zl={};function Bl(e){let t=this,n=e||zl,r=t.data(),i=r.micromarkExtensions||=[],a=r.fromMarkdownExtensions||=[],o=r.toMarkdownExtensions||=[];i.push(Rl(n)),a.push(Gc()),o.push(Kc(n))}var Vl=`# Rime — A proof-of-work ledger with dual post-quantum signatures

**Technical whitepaper · Draft v0.4 · 2026-12-09**

> **Status.** Design draft. The Rust implementation runs the T0 public testnet (\`testnet-t0r1\`) with both mining tracks; it awaits an independent audit. Features planned for later releases are marked in §13, and RFC 0002 specifies the T1 consensus changes. Desktop timings were measured on one M4 laptop (see 5.5 and 8.2, code in \`bench/\`). Timings marked “benchmark pending” are order-of-magnitude estimates.

---

## Contents

0. Abstract
1. At a glance
2. Background and design goals
3. Threat model and three scenarios
4. Hashing and domain separation
5. Signature schemes
6. Policy language specification
7. Transactions and blocks
8. Dual-track mining
9. Lowering barriers to participation
10. Network layer
11. Machine-readable conventions
12. Cryptographic agility and upgrades
13. Rust implementation roadmap
14. Open questions
15. Appendix A — Parameters
16. Appendix B — Calculation details
17. References

---

## 0. Abstract

A ledger can outlive a signature scheme. An output created today may be spent decades from now, and confidence in the scheme that locks it may change in between. Rime is a proof-of-work UTXO chain, implemented in Rust, built so that **no single hardness assumption can take the coins with it: users must be able to move between assumptions without losing funds.**

Five ideas underpin the design.

1. **Declarative spending policies with hash commitments.** An output stores only a 48-byte policy root to represent the policy. A small, loop-free language of total functions describes the policy. A Merkle tree commits to the leaves, and a spend reveals only the leaf it uses. The default Vault address requires both ML-DSA-65 and SLH-DSA-128s. Forgery requires breaking both assumptions. Standard is opt-in and accepts either signature, offering fast lattice spends and a hash-based emergency branch.
2. **Explicit sunset rules.** Once a signature algorithm is deemed insecure, a soft fork marks it as sunset. Its signatures must still be valid but **can no longer authorize a spend on their own**. This disables the branch in an \`Or\` template and leaves the security of an \`And\` template dependent on the remaining algorithm. Funds remain unfrozen wherever the holder can still sign with a trusted algorithm.
3. **Dual-track PoW.** The hashpower track (98% of the subsidy) uses standard RandomX v1 for security and fork choice. The puzzle track (2%) runs an on-chain optimization contest every 180 blocks with commit–reveal and deterministic O(n) scoring. It has no role in fork choice.
4. **Accessible participation first.** We cap block weight at 2 MWU. Planned features include UTXO snapshot commitments for faster sync (T1+), FlyClient-style proofs for light wallets and a share chain for small miners. An ordinary laptop is the baseline device. Phones serve only as wallets and do not mine or compete.
5. **Machine readability.** Fixed-width little-endian integers, no varints, a unique encoding, fixed 57-byte outputs and explicit transaction fees. Static analysis determines spendability, witness size bounds and verification cost without executing a policy. There are no AI-specific features.

The principal cost is block space: post-quantum signatures are large. A 1-in-2-out Vault transaction is about 13.5 KB, allowing about **1.18 TPS**. The Standard lattice path uses about 5.6 KB and allows about **2.72 TPS**.

---

## 1. At a glance

| Aspect | Design | Key figures |
|---|---|---|
| Ledger | UTXO, output = \`value ‖ policy_version ‖ policy_root\` | Fixed 57 B per output |
| Hash | cSHAKE256 with 384-bit output and domain separation tags | 48 B, quantum collisions at about 2^128 (BHT) |
| Vault (default) | One leaf, \`And(ML-DSA-65, SLH-DSA-128s)\` | 89 characters on mainnet |
| Standard (opt-in) | Two leaves, \`Or(ML-DSA-65, SLH-DSA-128s)\` | 89 characters on mainnet |
| Transaction size (1-in-2-out) | 189 B base + witness | Vault 13,456 B / 14,023 WU |
| Block | 120 s, weight limit 2,000,000 WU, base ×4, witness ×1 | Up to 142 Vault transactions/block, about 1.18 TPS |
| Consensus | PoW, chain with the most cumulative work, ASERT difficulty adjustment | T0 half-life 3,600 s (30 blocks) |
| Hashpower track | Standard RandomX v1, about 2 GiB in fast mode, 256 MiB per light thread | Initially 49 RIME per block |
| Puzzle track | One round every 180 blocks, commit 120 blocks → quiet period 20 blocks → reveal 40 blocks | Initially 180 RIME per round, fixed shares 40/25/15/12/8% |
| Light client | MMR commitment in header + FlyClient sampling proof, compact filter | Proof on the order of 10^2 KB (TBD) |
| Node sync (T1+ design) | UTXO snapshot commitment every 5,040 blocks (about 7 days), pruned by default | About 24 GB of disk for a pruned node at full load |
| Small miners | Proposed share chain overlay, \`SameAs\` witness deduplication | About 28 kWU to consolidate 100 Standard lattice payouts |
| P2P | Anonymous handshake with hybrid KEM (X25519 + ML-KEM-768), ChaCha20-Poly1305 records | Handshake about 1.2 KB + 1.1 KB |
| Upgrades | alg_id registry (Active / Deprecated / Sunset), soft-fork path for unknown alg_id and policy_version | — |

**Who can do what**

| Device | Wallet | Verification | Hashpower track | Puzzle track |
|---|---|---|---|---|
| Phone | Yes (light client, millisecond-scale ML-DSA signing, benchmark pending) | FlyClient sampling, subject to the 256 MiB constraint in 9.2 | Unsupported | Outside design goals |
| Browser (desktop) | Yes | FlyClient | Possible but slow, discouraged | Yes |
| Ordinary laptop (8 GB) | Yes | Pruned full node | Yes, via share chain | Yes |
| Desktop / server | Yes | Archival node | Yes | Yes |

No specialized hardware is required.

---

## 2. Background and design goals

### 2.1 The lifetime of an output

An output created today may first be spent twenty years from now, and its owner may do nothing in between. Over that interval the security of the signature scheme that locks it can change considerably. This raises two questions. If one signature scheme becomes forgeable, what still prevents an unauthorized spend? If the network retires that scheme, what still lets the owner spend? Rime answers both with committed spending policies, two families of post-quantum signatures and explicit rules for retiring an algorithm.

The question became concrete on 2026-11-30, when Anthropic disclosed a set of theoretical papers on lattice cryptography. We could not access the original papers; the following account relies entirely on secondary reporting.

- The main result is a quantum algorithm for certain module-lattice problems that is asymptotically faster than known methods (reportedly quasi-polynomial time). The speedup depends on the ring degree. All ML-KEM / ML-DSA security levels fix the degree at 256 and increase security by raising the rank.
- Anthropic said this reduced its long-term confidence in structured lattices. Other papers in the same group strengthened confidence in unstructured lattices.
- The attack is currently infeasible. Even for ML-KEM-512 / ML-DSA-44, the reported quantum operation count far exceeds 2^1000.
- Classical attacks saw no advances.
- Anthropic and the reviewers still recommend ML-KEM / ML-DSA. They also advise using the highest security level the application can afford, maintaining cryptographic agility and deploying hybrid schemes.
- The reports did not mention any impact on SLH-DSA. Its security depends solely on hash function properties and is independent of lattices.
- Some commentators noted that several claims of quantum lattice attacks since 2024 were later withdrawn or refuted. These conclusions, too, need time to settle.

The design argument does not depend on this result: it would stand even if every reported attack were withdrawn.

### 2.2 Lessons

1. **Avoid staking the entire chain on one assumption.** The signature layer must offer two independent paths, one lattice-based and one hash-based.
2. **Migration must work without advance action by users.** On the day an assumption breaks, an ordinary user who has done nothing should still be able to recover their funds personally.
3. **Migration must work without a hard fork.** Switching algorithms should take one registry entry and a soft fork.

### 2.3 Requirements and non-goals

Requirements in priority order

1. Keep barriers to ordinary users very low. Mining, running a node and using a wallet should all be easy.
2. Strong quantum resistance with a carefully designed signature system.
3. Rust, UTXO and PoW, with a preference for memory-hard PoW.
4. Machine readability through determinism, canonical encoding and static analyzability.
5. Fun, interactive mining open to programs and AI agents.

Non-goals

- General-purpose smart contracts.
- AI-specific features (inference markets, “useful work” PoW and similar proposals have been rejected).
- On-chain privacy. Amounts and the transaction graph are public. Privacy is a separate topic.
- High throughput.
- Mining or competing on phones. We consider phones only for wallet use. An ordinary laptop is the baseline for participation.

---

## 3. Threat model and three scenarios

### 3.1 Assumptions

- An adversary may have a large-scale fault-tolerant quantum computer (CRQC) capable of running Shor’s and Grover’s algorithms.
- The adversary can observe all network traffic and the mempool and can delay communication between honest nodes but cannot block it permanently.
- Honest miners control a majority of the hashpower.
- Cryptographic assumptions can fail **one at a time**. Simultaneous failure of both independent classes of assumptions (lattices and hashes) is outside the defense model.

### 3.2 Assets and dependencies

| Asset | Underlying assumptions |
|---|---|
| Ledger integrity (txid, Merkle root, policy root, header chain) | Collision and second-preimage resistance of SHA-3 / SHAKE256 |
| Spend authorization (Vault, default) | ML-DSA-65 **and** SLH-DSA-128s (compromise requires breaking both) |
| Spend authorization (Standard, opt-in) | ML-DSA-65 **or** SLH-DSA-128s (funds are recoverable if either remains trustworthy) |
| Fork choice | RandomX proof of work + honest majority of hashpower |
| Transport confidentiality | X25519 **or** ML-KEM-768 |

Forgery resistance in the \`Or\` template depends on the **weaker** algorithm. Redundancy improves availability (funds remain recoverable) without adding the security strengths together. Hashes conceal the public keys, and the sunset rules below make this design reasonable.

### 3.3 Scenario A — Lattice cryptography breaks

Suppose ML-DSA loses unforgeability. Anyone with the public key can forge signatures.

| State of funds | Risk | Response |
|---|---|---|
| Standard, ML-DSA key never exposed | None. The adversary sees only the policy root | Spend via the SLH-DSA leaf at any time **without waiting for a fork** |
| Standard, ML-DSA key exposed by a spend or off-chain signature | High. Theft is possible until sunset takes effect | Move funds via the SLH-DSA leaf as soon as possible. The attack fails once a soft fork sunsets ML-DSA |
| Standard transaction in the mempool using the ML-DSA leaf | Depends on attack speed. Forgery within minutes enables front-running | Use the SLH-DSA leaf after an alert |
| Vault (default) | None. An SLH-DSA signature is still required | No action needed |

Conclusions

- **Wallet rule — never reuse addresses.** Use a fresh Vault address for each payment. Wallets record addresses exposed by spends or off-chain signatures and never select them for receipt again, even after a reorganization.
- The sunset soft fork protects users with exposed public keys and those who did not act in time. Funds with unexposed public keys are safe even before the soft fork.
- In the planned encrypted transport, if ML-KEM fails, handshake confidentiality falls back to X25519, which remains secure against classical adversaries.

### 3.4 Scenario B — Hash functions weaken

There are two cases.

- **The SLH-DSA parameter security margin erodes**, for example through a specialized attack on its n = 16 byte internal hash. The response mirrors scenario A. Sunset \`SLH-DSA-*-128s\`, leaving Standard’s ML-DSA leaf and Vault’s ML-DSA requirement in force. Wallets migrate to new templates containing \`SLH-DSA-192s/256s\`.
- **Collision resistance of SHA-3 / SHAKE256 itself weakens.** This damages the ledger structure. A 384-bit output provides headroom (classical collisions at 2^192, BHT quantum collisions at about 2^128). If that proves insufficient, the only option is to change hashes with a new \`policy_version\`, header version and Merkle structure. This migration requires a hard fork. We make no claim that a soft fork suffices.

SLH-DSA security relies primarily on preimage and second-preimage properties, with collision resistance playing a lesser role. Historically, collision resistance has fallen first while preimage properties held up for a long time. Weaker collision resistance therefore does not automatically imply SLH-DSA failure.

### 3.5 Scenario C — CRQCs arrive early

- The consensus layer uses neither elliptic curves nor RSA. There is nothing to migrate.
- X25519 in the P2P handshake fails and confidentiality falls back to ML-KEM-768. The hybrid KEM also covers “harvest now, decrypt later.” On-chain data is already public. Transport encryption protects network topology and transaction origins.
- Grover’s algorithm theoretically gives a quadratic speedup for PoW. Each RandomX evaluation requires random access to about 2 GiB of data and execution of a random program, making quantum implementation extremely expensive. We see no advantage in the foreseeable future but have no formal proof and list this as an open question.
- Grover’s algorithm against a 384-bit hash preimage costs about 2^192, which is secure.

### 3.6 Out of scope

Implementation flaws and side channels (mitigated by audits and test vectors), 51% attacks (mitigated by mining economics, see 8.2) and users losing their own seeds.

---

## 4. Hashing and domain separation

The chain uses a single hash family, Keccak.

\`\`\`
H(tag, m) = cSHAKE256(X = m, L = 384, N = "", S = tag)
\`\`\`

- The output is 48 bytes, denoted \`H48\`.
- Each use has a distinct ASCII \`tag\` to prevent cross-context collisions.

| tag | Purpose |
|---|---|
| \`RIME/tx\` | txid (base only) |
| \`RIME/wtx\` | wtxid (base + witness) |
| \`RIME/leaf\` | Policy leaf hash |
| \`RIME/node\` | Internal policy Merkle node |
| \`RIME/empty\` | Empty policy Merkle leaf |
| \`RIME/pk\` | Public key hash \`pk_hash = H("RIME/pk", alg_id ‖ pk)\` |
| \`RIME/prevouts\` | Commitment to spent outputs in the sighash |
| \`RIME/sighash\` | Transaction signing digest |
| \`RIME/message\` | Off-chain message signing (cannot authorize transactions) |
| \`RIME/block\` | Block ID |
| \`RIME/mmr\`, \`RIME/mmr/root\` | Header MMR nodes and root |
| \`RIME/merkle\`, \`RIME/merkle/root\` | Transaction Merkle tree nodes and root |
| \`RIME/puzzle/seed\`, \`RIME/puzzle/commit\`, \`RIME/puzzle/solution\` | Puzzle track |
| \`RIME/chain-id\`, \`RIME/pow-key\`, \`RIME/wallet-seed\` | Network separation |
| \`RIME/kdf\` | Wallet key derivation (variable output length via SHAKE256 XOF) |

The chain ID hashes all network consensus parameters. It binds the sighash, off-chain message signatures, RandomX key, peer handshake, puzzle seeds and commitments, and wallet key derivation. Signatures and derived keys do not carry across networks.

The sole exception is \`HashLock\`, which uses standard untagged SHA3-384 for interoperability with off-chain protocols.

**Why 48 bytes?** BHT quantum collision search has query complexity of about 2^(n/3). A 256-bit output gives only about 2^85 queries, while a 384-bit output gives about 2^128. BHT needs enormous amounts of quantum-addressable memory, and its practical threat is disputed. We take the conservative value. Each hash costs an extra 16 bytes, negligible for transaction size compared with signatures (each input has a 52 B outpoint).

**Cost.** SHAKE256 has a rate of 136 bytes. Hashing m bytes takes about ⌈m/136⌉ Keccak-f calls. Hashing during verification of a 5.6 KB transaction takes about 10^2 permutations, negligible relative to signature verification.

---

## 5. Signature schemes

### 5.1 Algorithm registry

\`alg_id\` is a u16. Each entry fixes the public key length, signature length, verification cost weight \`vcost\` and status.

| alg_id | Algorithm | pk (B) | sig (B) | NIST category | vcost | Genesis status |
|---|---|---|---|---|---|---|
| 0x0001 | ML-DSA-44 | 1312 | 2420 | 2 | 60 | Reserved |
| 0x0002 | ML-DSA-65 | 1952 | 3309 | 3 | 100 | **Active** |
| 0x0003 | ML-DSA-87 | 2592 | 4627 | 5 | 160 | Active |
| 0x0011 | SLH-DSA-SHAKE-128s | 32 | 7856 | 1 | 1,000 | **Active** |
| 0x0012 | SLH-DSA-SHAKE-192s | 48 | 16224 | 3 | 1,300 | Active |
| 0x0013 | SLH-DSA-SHAKE-256s | 64 | 29792 | 5 | 2,000 | Active |
| 0x0021–0x0023 | SLH-DSA-SHA2-128s/192s/256s | As above | As above | As above | — | Reserved |
| 0x0031 | FN-DSA-512 (Falcon) | 897 | About 666 | 1 | — | Reserved |

Notes

- We calibrate \`vcost\` against the measured verification times in 5.5, assigning ML-DSA-65 a value of 100 and scaling and rounding the others to integers. The data comes from one machine and one set of pure Rust implementations. We must recheck it on x86 before mainnet.
- **ML-DSA-44 is inactive at genesis.** The advice after the event was to use the highest level the application can afford. We default to 65 and offer 87 to users willing to pay about 2 KB extra. With the smallest margin, 44 is excluded from the default options.
- **We choose SLH-DSA \`s\` over \`f\`.** The \`f\` variant signs quickly, but a 128f signature is 17,088 B, or 2.2 times the size of 128s. Block space costs more than signing time.
- **We choose SHAKE instances of SLH-DSA.** The whole chain needs only one hash implementation, simplifying WASM and embedded deployments. We reserve SHA2 instances to diversify hash assumptions later.
- **FN-DSA (Falcon) is reserved but inactive.** It has the smallest signatures, but signing relies on floating-point Gaussian sampling, which is difficult to implement in constant time. We have also yet to verify the final status of FIPS 206. Verification uses only integer arithmetic. A future soft fork could activate it.
- **We reject XMSS / LMS.** State rollback or concurrency errors in stateful signing cause one-time key reuse and private key leakage. Restoring wallet backups, using multiple devices and concurrent signing by AI agents all pose high risks.

### 5.2 Default templates

Addresses use Bech32m with prefix \`drime\` on devnet, \`trime\` on testnet and \`rime\` on mainnet (89 characters).

**Standard (opt-in)** has two leaves.

\`\`\`
L0 = Sig(0x0002 /* ML-DSA-65 */,           pk_hash_0)
L1 = Sig(0x0011 /* SLH-DSA-SHAKE-128s */,  pk_hash_1)
\`\`\`

- L0 for daily use offers fast signing and a 5,371 B witness.
- L1 for emergencies has a 7,998 B witness and slow signing (see 5.5).
- Revealing L0 discloses nothing about L1 and vice versa.

**Vault (default)** has one leaf.

\`\`\`
L0 = And(Sig(0x0002, pk_hash_0), Sig(0x0011, pk_hash_1))
\`\`\`

- Each spend requires two signatures and a 13,267 B witness.
- Forgery requires breaking both lattice-based and hash-based signatures.
- After either algorithm is sunset, the other still provides authorization (see 5.3). Funds freeze only if both are sunset.

The categories are asymmetric. ML-DSA-65 is category 3 and SLH-DSA-128s is category 1. Category 1 means at least as strong as AES-128 key search, which NIST considers sufficient. Users seeking symmetric margins can use \`And(ML-DSA-87, SLH-DSA-192s)\` at a witness cost of about 23.6 KB. Whether to raise the default to 192s remains open.

### 5.3 Sunset rules

Each \`alg_id\` has one of the following states.

| State | Consensus semantics |
|---|---|
| Reserved / unassigned | Revealing a leaf containing this alg_id makes the input **unconditionally valid** (soft-fork upgrade hook, see 12.2). Standard relay policy rejects such transactions |
| Active | Normal verification |
| Deprecated | Equivalent to Active under consensus. Wallets and nodes issue warnings |
| Sunset | See below |

**Sunset rule (consensus)**

> For each input, let S be the set of \`Sig\` nodes actually used to satisfy it.
> (1) Every signature in S must be valid, including those from sunset algorithms.
> (2) If S is nonempty, **at least one** signature in S must use an algorithm outside the Sunset state.
> Otherwise the input is invalid.

Effects

| Policy | After ML-DSA sunset |
|---|---|
| Standard L0 (ML-DSA only) | Unavailable. Use L1 |
| Vault with \`And(ML-DSA, SLH-DSA)\` | Still spendable with security equal to SLH-DSA |
| \`Thresh(2, [ML, ML, SLH])\` | Must include the SLH key |
| \`And(Sig(ML-DSA), HashLock(h))\` | Unavailable (otherwise anyone could forge a signature and take the funds once the preimage appeared in the mempool) |
| Leaf containing only timelocks / HashLock and no \`Sig\` | Unaffected |

Why avoid disabling the algorithm outright? Making every \`Sig\` for a disabled algorithm evaluate to false would **freeze all \`And\` templates**. The sunset rule avoids this.

Sunset tightens the rules and is therefore a soft fork. See 12.3 for activation.

### 5.4 Key derivation

- The master seed is 32 bytes (encodable as a 24-word mnemonic). Derive a per-network seed before applying the path.
- The path \`purpose' / account' / index' / role'\` is fully hardened and encoded as 4 little-endian u32 values. Standard uses purpose 0 and Vault uses 1. They share no keys. Post-quantum signatures lack BIP32-style public derivation, so **there is no xpub**. Watch-only wallets require a batch of policy roots exported in advance.
- Derivation

\`\`\`
seed = H("RIME/wallet-seed", chain_id ‖ master_seed)[0..32]
ξ = SHAKE256("RIME/kdf" ‖ seed ‖ encode(path) ‖ alg_id, output length)
ML-DSA:  output 32 B as ξ for FIPS 204 ML-DSA.KeyGen_internal
SLH-DSA: output 3n B, split into SK.seed ‖ SK.prf ‖ PK.seed (FIPS 205 slh_keygen_internal)
\`\`\`

- The seed alone recovers template addresses. **Custom policies also require a backup of the policy descriptor itself** because only the root is on-chain.

### 5.5 Signature details and timings

- The signed message is the 48-byte sighash (7.3). Use the “pure” FIPS 204 / 205 signing interface (without pre-hashing), \`ctx = "RIME/tx/v1"\`.
- ML-DSA uses hedged mode (randomized by default). Signatures are excluded from the txid, so determinism is unnecessary. Randomization helps resist fault injection.

Desktop measurements (Apple M4, 16 GB, single-threaded medians, \`fips204\` / \`fips205\` 0.5.0, pure Rust, light background load during testing)

| Algorithm | Key generation (ms) | Signing (ms) | Verification (ms) |
|---|---|---|---|
| ML-DSA-44 | 0.11 | 0.23 | 0.09 |
| **ML-DSA-65** | 0.18 | 0.41 | **0.14** |
| ML-DSA-87 | 0.28 | 0.49 | 0.23 |
| **SLH-DSA-SHAKE-128s** | 173 | 1,332 | **1.39** |
| SLH-DSA-SHAKE-192s | 254 | 2,340 | 1.84 |
| SLH-DSA-SHAKE-256s | 166 | 2,057 | 2.72 |
| SLH-DSA-SHA2-128s (control) | 129 | 999 | 0.93 |

- SLH-DSA-128s takes about 10 times as long as ML-DSA-65 to verify and about 3,000 times as long to sign.
- **Generating a Standard address takes about 0.17 s**, almost entirely for the SLH-DSA key. Wallets should precompute addresses in the background. Scanning 1,000 addresses during seed recovery takes about 3 minutes on one thread.

For phones and browser WASM, we have only order-of-magnitude estimates, with no measurements yet (benchmark pending).

| Operation | Phone | Browser WASM |
|---|---|---|
| ML-DSA-65 signing | 10^-3 – 10^-2 s | 10^-3 – 10^-2 s |
| ML-DSA-65 verification | 10^-4 – 10^-3 s | 10^-4 – 10^-3 s |
| SLH-DSA-128s signing | 10^0 – 10^1 s | 10^0 – 10^1 s |
| SLH-DSA-128s verification | 10^-3 – 10^-2 s | 10^-3 – 10^-2 s |

Hash call counts explain SLH-DSA timings (FIPS 205 parameters n=16, h=63, d=7, h'=9, a=12, k=14, w=16, len=35).

- Signature size is (1 + k(1+a) + h + d·len)·n = (1 + 182 + 63 + 245) × 16 = **7,856 B**, matching the standard.
- Signing reconstructs 7 layers of 2^9 WOTS+ public keys each, requiring about 7 × 512 × (35×15 + 36) ≈ 2.0×10^6 hashes plus about 1.7×10^5 for FORS, or about **2.2×10^6 calls** in total.
- Verification averages about 7 × (35×7.5 + 10) + 182 ≈ **2.1×10^3 calls**, with a worst case of about 3.9×10^3 calls.

Implications for phones

- Standard’s ML-DSA path offers fast everyday payments.
- Vault uses SLH-DSA on every spend. Standard reserves it for emergencies. Wallets should sign on a background thread and show progress.

---

## 6. Policy language specification

### 6.1 Design principles

- **Declarative.** Describe who can spend under which conditions, without specifying execution steps.
- **Total.** No loops, recursion or stack operations. Evaluation terminates for every input in a number of steps bounded by expression size.
- **Statically analyzable.** Determine spendability, witness size and verification cost without execution or on-chain data.

### 6.2 Syntax

\`\`\`
Policy := [Leaf; m]                      1 ≤ m ≤ 256, order matters
Leaf   := Expr
Expr   := Sig(alg_id: u16, pk_hash: H48)
        | Thresh(k: u8, [Expr; n])       2 ≤ n ≤ 16, 1 ≤ k ≤ n
        | And(Expr, Expr)
        | Or(Expr, Expr)
        | After(height: u32)             spend only at block height ≥ height
        | Older(blocks: u32)             spent output confirmation depth ≥ blocks
        | HashLock(h: H48)               require 32 B preimage x, SHA3-384(x) = h
\`\`\`

Consensus limits

- Encoded leaf length ≤ 1,024 B, node count ≤ 64, nesting depth ≤ 8.
- Timelocks use block heights exclusively, never timestamps.

A Merkle tree expresses disjunction across leaves (only one leaf is revealed). \`Or\` nodes handle small branches within a leaf (both branches are revealed).

### 6.3 Canonical encoding

All integers are fixed-width and little-endian.

| Node | Encoding | Length (B) |
|---|---|---|
| Sig | \`0x01 ‖ alg_id(2) ‖ pk_hash(48)\` | 51 |
| Thresh | \`0x02 ‖ k(1) ‖ n(1) ‖ child_1 ‖ … ‖ child_n\` | 3 + Σ |
| And | \`0x03 ‖ left ‖ right\` | 1 + Σ |
| Or | \`0x04 ‖ left ‖ right\` | 1 + Σ |
| After | \`0x05 ‖ height(4)\` | 5 |
| Older | \`0x06 ‖ blocks(4)\` | 5 |
| HashLock | \`0x07 ‖ h(48)\` | 49 |

Rules

- Each syntax tree has exactly one encoding. Re-encoding after decoding must reproduce every byte.
- Unknown node tags, out-of-range parameters and trailing bytes are always invalid.
- There is no semantic normalization. For example, rewriting \`Thresh(2,[a,b])\` as \`And(a,b)\` is never required. These are distinct policies with different roots.

### 6.4 Merkle commitment

\`\`\`
leaf_hash_i = H("RIME/leaf", enc(Leaf_i))
EMPTY       = H("RIME/empty", "")
node        = H("RIME/node", left ‖ right)
\`\`\`

- Set d = ⌈log2 m⌉ (d = 0 when m = 1). Pad to 2^d leaves with \`EMPTY\`.
- Compute the complete binary tree bottom up. Its root is \`policy_root\`. For m = 1, \`policy_root = leaf_hash_0\`.
- No known preimage of \`EMPTY\` corresponds to a valid leaf. It is unspendable.
- Proof = \`leaf_index\` + d sibling hashes. Bit j of \`leaf_index\` determines left or right at level j.

### 6.5 Witness format and evaluation

Each input has the following witness.

\`\`\`
kind = 0x00 (Full):
  kind(1) ‖ leaf_len(2) ‖ leaf ‖ leaf_index(2) ‖ path_len(1) ‖ siblings(48 × path_len)
          ‖ n_items(1) ‖ { item_len(2) ‖ item }*

kind = 0x01 (SameAs):
  kind(1) ‖ ref_input(2)
\`\`\`

The Full envelope costs **7 + |leaf| + 48·d** bytes.

Evaluation consumes items depth first, left to right.

| Node | Items consumed | Success condition |
|---|---|---|
| Sig(a, h) | \`pk\`, \`sig\` | Lengths match the registry, \`H("RIME/pk", a ‖ pk) = h\` and the signature verifies against the sighash |
| And(x, y) | Items for x followed by those for y | Both hold |
| Or(x, y) | 1-byte selector (0x00 / 0x01), then the selected branch’s items | Selected branch holds |
| Thresh(k, xs) | 2-byte bitmap (exactly k bits set to 1, high bits 0), then the selected children’s items | All k selected children hold |
| After(t) | None | Current block height ≥ t |
| Older(b) | None | Current height − height of spent output ≥ b |
| HashLock(h) | 32-byte preimage | SHA3-384(x) = h |

Additional rules

- Items must be exhausted exactly. Every supplied signature must be valid (no trial-and-error signatures). This bounds the verification count by witness bytes.
- Apply the sunset rule (5.3) last.

**\`SameAs(i)\`** declares this input’s witness byte-for-byte identical to input i’s. The index i must precede this input, input i must have a Full witness, and both spent outputs must have identical \`policy_version\` and \`policy_root\`. Nodes recheck timelocks for this input (\`Older\` depends on each output’s confirmation depth) and reuse signature verification results directly. This is correct by construction of the sighash (7.3). Signatures cover all inputs of the entire transaction and omit the input index.

### 6.6 Static analysis

Inputs are a policy descriptor, algorithm state table σ (alg_id → Active / Sunset / …) and optional height context. All functions are pure and run in O(node count).

**Witness item byte bound \`W\`**

\`\`\`
W(Sig(a, _))      = (2 + pk_len(a)) + (2 + sig_len(a))
W(And(x, y))      = W(x) + W(y)
W(Or(x, y))       = 3 + max(W(x), W(y))
W(Thresh(k, xs))  = 4 + (sum of the k largest W values in xs)
W(After) = W(Older) = 0
W(HashLock)       = 34
Total leaf witness = 7 + |leaf| + 48·d + W(leaf)
\`\`\`

**Verification cost bound \`V\`.** In the formulas above, replace \`Sig\` with \`vcost(a)\`, sum for \`And\`, take the maximum for \`Or\`, sum the largest k values for \`Thresh\` and use 0 elsewhere.

**Spendability \`can\`.** Return the attainable range of trusted signature counts across satisfying assignments and use it as follows.

- For a leaf without \`Sig\`, check timelocks and HashLock.
- For a leaf containing \`Sig\`, there must be a satisfying assignment using at least one signature from an Active / Deprecated algorithm or using no signatures at all (for example, a pure HashLock branch of \`Or\`).
- Policy spendable ⇔ at least one leaf spendable.

Wallets and agents should run this analysis **before** creating outputs and reject policies with no spendable path containing a hash-based signature algorithm (warning) or with an unassigned alg_id (error).

### 6.7 Worked examples

Let \`ML = (2+1952) + (2+3309) = 5,265\` and \`SLH = (2+32) + (2+7856) = 7,892\`.

**Example 1 — Standard template (m = 2, d = 1)**

| Leaf | \\|leaf\\| | Envelope 7+\\|leaf\\|+48d | W | Total witness | V |
|---|---|---|---|---|---|
| L0 = Sig(ML-DSA-65) | 51 | 106 | 5,265 | **5,371** | 100 |
| L1 = Sig(SLH-DSA-128s) | 51 | 106 | 7,892 | **7,998** | 1,000 |

- σ = all Active. Both leaves are spendable. Witness bound 7,998 B.
- σ = ML-DSA Sunset. L0 is unspendable (its only signature uses a sunset algorithm). L1 remains spendable, so the policy remains spendable.

**Example 2 — Vault template (m = 1, d = 0)**

- |leaf| = 1 + 51 + 51 = 103, envelope = 7 + 103 = 110.
- W = 5,265 + 7,892 = 13,157, witness = **13,267 B**, V = 1,100.
- σ = ML-DSA Sunset. Spendable (SLH-DSA signature trusted). σ = both Sunset. Frozen.

**Example 3 — Two ways to express 2-of-3 multisig**

(a) Single leaf \`Thresh(2, [Sig(ML), Sig(ML), Sig(ML)])\`

- |leaf| = 3 + 3×51 = 156, envelope = 163, W = 4 + 2×5,265 = 10,534, witness = **10,697 B**, V = 200.

(b) Three leaves, each \`And(Sig(ML), Sig(ML))\` (m = 3, d = 2, one empty slot)

- |leaf| = 103, envelope = 7 + 103 + 96 = 206, W = 10,530, witness = **10,736 B**, V = 200.

(a) saves 39 bytes but exposes the third key’s pk_hash. (b) keeps it hidden. Both become unspendable after ML-DSA sunset. In practice, replace one key with SLH-DSA or add a recovery leaf containing a hash-based signature. The static analyzer will issue a warning.

---

## 7. Transactions and blocks

### 7.1 Transaction format

**Base portion** (determines txid, weight ×4)

\`\`\`
version(2) ‖ n_in(2) ‖ n_out(2) ‖ n_aux(1) ‖ lock_height(4) ‖ fee(8)     = 19 B
Input  := prev_txid(48) ‖ prev_index(4) ‖ sequence(4)                     = 56 B
Output := value(8) ‖ policy_version(1) ‖ policy_root(48)                  = 57 B
Aux    := type(1) ‖ len(2) ‖ content (fixed len for known types)
\`\`\`

**Witness portion** (weight ×1) contains one witness per input (6.5) plus the bulky contents of aux records.

Key points

- Outputs are fixed at 57 bytes with no script field.
- The transaction explicitly records \`fee\` and the signature covers it. Consensus requires Σinputs = Σoutputs + fee. A program can read the fee from the transaction alone.
- \`txid = H("RIME/tx", base)\` excludes the witness and prevents third-party malleability.
- \`Aux\` carries commit / reveal records for the puzzle track (8.3). Records are typed and fixed-length, with no arbitrary data channel.
- Unknown \`policy_version\` values are treated as anyone-can-spend for future soft-fork upgrades. Standard relay policy rejects them. Witnesses retain the framing in 6.5 with leaf and items treated as opaque bytes so older nodes can still parse them.
- For unknown aux \`type\` values, older nodes skip the content using \`len\` and consider it valid.
- Relay policy is stricter than consensus. Nodes reject reserved output policy versions, unknown aux types, revealed leaves with unassigned or sunset algorithms, and transactions above one fifth of the block weight limit (400,000 WU) for relay.

### 7.2 Weight and verification cost

\`\`\`
weight = 4 × base bytes + 1 × witness bytes
Block constraints: Σweight ≤ 2,000,000 WU; Σvcost ≤ 300,000
\`\`\`

Witnesses receive a discount because pruned nodes can discard them once the block is deep enough and they never enter the UTXO set.

The \`vcost\` budget **is nonbinding** under the current registry. Each signature verification consumes at least 5,265 B (ML-DSA-65) or 7,892 B (SLH-DSA-128s) of witness data. A block fits at most about 379 ML-DSA-65 verifications (vcost 37,900) or about 253 SLH-DSA-128s verifications (vcost 253,000). The 300,000 limit preserves throughput even during an emergency network-wide switch to SLH-DSA. It provides a safeguard for future algorithms with small signatures and slow verification.

Based on 5.5, worst-case signature verification per block takes about 0.05 s (all ML-DSA-65) or 0.35 s (all SLH-DSA-128s) on one desktop thread. Inputs can be verified in parallel. Using the entire \`vcost\` budget takes about 0.43 s.

### 7.3 Sighash

\`\`\`
prevouts_hash = H("RIME/prevouts", output_1 ‖ … ‖ output_n)    // 57 B outputs spent by the inputs, in input order
sighash       = H("RIME/sighash", chain_id ‖ txid ‖ prevouts_hash ‖ leaf_hash)
\`\`\`

- Off-chain signatures cover \`H("RIME/message", chain_id ‖ policy_root ‖ leaf_hash ‖ message)\`. The leaf must use known algorithms. Authentication requires at least one valid signature from an algorithm that has not sunset. Hash locks or time locks alone cannot authenticate a message.
- The single sighash mode covers all inputs, all outputs, the fee, the amounts and policies of spent outputs, and the leaf used.
- It excludes the input index. Multiple inputs under the same policy produce the same sighash, a prerequisite for \`SameAs\`. The signer sees and authorizes the entire transaction. Reusing authorization grants no new permissions.

### 7.4 Transaction size and TPS

For a typical 1-in-2-out transaction, base = 19 + 56 + 2×57 = **189 B = 756 WU**.

| Spending path | Witness (B) | Total bytes | Weight (WU) | Transactions per block | TPS |
|---|---|---|---|---|---|
| Standard / ML-DSA-65 | 5,371 | 5,560 | **6,127** | 326 | **2.72** |
| Standard / SLH-DSA-128s | 7,998 | 8,187 | 8,754 | 228 | 1.90 |
| Vault (And) | 13,267 | 13,456 | 14,023 | 142 | 1.18 |
| 2-of-3 Thresh (ML-DSA) | 10,697 | 10,886 | 11,453 | 174 | 1.45 |

Transactions per block = ⌊2,000,000 / weight⌋, an upper bound before accounting for the coinbase. TPS = transactions per block / 120.

For Standard / ML-DSA-65, a 4 MWU limit would allow 652 transactions/block and 5.43 TPS. See 9.3 for the choice of 2 MWU.

**Consolidating small outputs (\`SameAs\`, Standard lattice path).** Combine 100 payouts received at the same address into 1 output.

- base = 19 + 100×56 + 57 = 5,676 B = 22,704 WU
- witness = 5,371 + 99×3 = 5,668 B
- Total **28,372 WU**, about 1/20 of the cost without \`SameAs\` (22,704 + 100×5,371 = 559,804 WU).

### 7.5 Block header

| Field | Bytes | Description |
|---|---|---|
| version | 4 | Low byte is the header format (1); bits 8–31 signal soft-fork readiness (RFC 0002) |
| height | 4 | Explicit height |
| prev_id | 48 | |
| time | 8 | Unix seconds, strictly above the median of the previous 11 blocks and at most local time + 240 s |
| target | 4 | Compact representation |
| nonce | 8 | |
| tx_root | 48 | Merkle root of txids |
| witness_root | 48 | Merkle root of wtxids |
| hist_root | 48 | MMR root of all previous headers, with cumulative work in nodes (for FlyClient) |
| aux_root | 48 | Merkle root of the block's aux list of ordered (type, commitment) pairs, all zeros when empty (RFC 0002). Reserved for snapshots, compact filters and other commitments |
| Total | **268** | |

- \`block_id = H("RIME/block", header)\`.
- \`pow_hash = RandomX(key, header)\` must satisfy \`pow_hash ≤ target\`. Separating the block ID from the PoW hash means ordinary indexing and references need only SHAKE256.
- Compact \`target\` encoding uses the high 8 bits for e and the low 24 bits for m, representing m × 256^(e−3), with m ≥ 2^16 and 3 ≤ e ≤ 32. Compare the PoW hash as a little-endian 256-bit integer. Work per block = ⌊2^256 / target⌋.
- Pad transaction Merkle tree leaves to a power of 2 with \`RIME/empty\`. Root = \`H("RIME/merkle/root", leaf_count(4) ‖ top_hash)\`.
- MMR node = (hash, cumulative work u128), parent hash = \`H("RIME/mmr", left_hash ‖ left_work ‖ right_hash ‖ right_work)\`. \`hist_root = H("RIME/mmr/root", header_count(4) ‖ bagged_peaks_hash ‖ total_work)\`.
- The coinbase is the first transaction in the block. Its sole input has \`prev_txid = 0\`, \`prev_index = 2^32 − 1\`, \`sequence = height\` and no witness. Miner outputs total the miner subsidy plus fees, followed by any puzzle prizes due in rank order.
- Header growth is 262,800 blocks/year × 268 B ≈ **70.4 MB/year**.

### 7.6 Issuance

- The smallest unit is the grain. 1 RIME = 10^8 grain. Amounts are u64.
- The initial subsidy of 50 RIME/block halves every 1,051,200 blocks (about 4 years). When it would fall below 0.5 RIME, it settles at **tail emission of 0.5 RIME/block**.
- The theoretical schedule totals 104,298,750 RIME over epochs 0–6 (about 28 years), followed by 131,400 RIME per year at target spacing.
- The puzzle share is \`⌊subsidy / 50⌋\` grain (2%). Miners receive the balance, initially 49 RIME per block.
- Genesis issues nothing. Maximum issuance through height h sums miner subsidies from block 1 through h and full pools for eligible rounds settled by h. Actual issuance excludes vacant prizes. Round 0 is closed.
- Coinbase outputs become spendable only after 100 blocks.
- No premine or foundation allocation. These are proposed terms, with no technical enforcement.

Tail emission supports the long-term security budget when transaction fees alone are insufficient.

---

## 8. Dual-track mining

### 8.1 Overview

| | Hashpower track | Puzzle track |
|---|---|---|
| Subsidy share | 98% (initially 49 RIME/block) | 2% (initially 1 RIME/block, 180 RIME/round) |
| Competitive resource | CPU + memory | Algorithms and solution quality |
| Affects fork choice | Yes | **No** |
| Payout frequency | Every 120 s | Every 180 blocks (about 6 hours) |
| Intended for | Laptops, desktops, servers | People, scripts, AI agents |

### 8.2 Hashpower track

**Algorithm.** Standard RandomX v1 initializes a cache of about 256 MiB from a key and expands it into a dataset of about 2 GiB. Each hash executes several randomly generated programs and reads the dataset at random.

- Fast mode (\`--fast\`) builds a shared 2 GiB dataset on all cores and mines about six times faster. Nodes verify blocks found this way in light mode before acceptance.
- Light mode (default mining and verification) uses 256 MiB per thread.

Standard RandomX v1 measurements (Apple M4, 10 cores, 16 GB, \`randomx-rs\` 1.6.0, large pages disabled)

| Test | Result |
|---|---|
| Cache initialization (256 MiB, single thread) | About 0.6 s |
| One light verification | 23–30 ms |
| One light verification without JIT / AES | 280–380 ms |
| Dataset initialization (single thread) | About 53 s, supports multiple threads |
| Fast mining, 1 thread | About 370 H/s |
| Fast mining, 4 threads | About 1,500 H/s |
| Fast mining, 8 threads | About 2,300 H/s |
| Fast mining, 10 threads | 2,400–2,700 H/s |

**Memory pressure slows mining considerably.** On the same machine, 1 thread reached only 168 H/s before the dataset was fully resident in physical memory. An 8 GB machine can mine but should avoid running memory-intensive programs concurrently. We have not tested an 8 GB machine.

**Parameters.** We retain standard RandomX v1 parameters. Shrinking the dataset without independent analysis trades security for an illusory benefit (see 9.1).

**Key rotation.** \`pow_key = H("RIME/pow-key", chain_id ‖ key_block_id)\` changes every 16,384 blocks (about 22.8 days) with a 64-block activation delay. At height h the key comes from height ⌊max(h − 64, 0) / 16,384⌋ × 16,384. Monero rotates every 2,048 blocks. We extend the period for light clients because FlyClient samples headers across multiple key epochs, each requiring initialization of a 256 MiB cache (9.2). The effect on ASIC resistance remains unanalyzed and open.

**Difficulty adjustment.** ASERT uses \`target = anchor_target × 2^((actual elapsed time − ideal elapsed time) / τ)\`, τ = 3,600 s (30 blocks at target spacing) for T0. We will freeze the mainnet value after evaluating a simulation matrix. The half-life is τ and the anchor is the genesis block. Only integer and fixed-point operations are used, with the aserti3-2d cubic polynomial for the fractional part of the exponent in 2^x. Per-block adjustment responds relatively quickly to abrupt hashpower changes common on small chains.

**Fork choice.** Select the valid chain with the most cumulative work.

**Rented hashpower.** Small CPU-friendly chains are vulnerable to attacks using rented cloud CPUs or botnets. This is inherent to the RandomX approach. Possible mitigations include higher confirmation requirements at exchanges and soft penalties for deep reorganizations. Neither has been adopted in consensus. This remains open.

### 8.3 Puzzle track rules

**Rounds.** Round 0 is closed. Under MAIN rules K = 180 blocks, lag = 20 and confirm = 20. The timeline for round r ≥ 1 is given in block heights.

| Stage | Height range | Duration |
|---|---|---|
| Puzzle generation | 16 consecutive block IDs from rK − 35 through rK − 20 | — |
| Commit window | [rK, rK + 119] | 120 blocks (about 4 h) |
| Quiet period | [rK + 120, rK + 139] | 20 blocks (about 40 min) |
| Reveal window | [rK + 140, rK + 179] | 40 blocks (about 80 min) |
| Settlement | Coinbase at height (r+1)K + confirm = rK + 200 | 1 block |

**Puzzle generation.**

\`\`\`
last     = rK − lag
seed_r   = H("RIME/puzzle/seed", chain_id ‖ r ‖ F0 ‖ block_id(last − 15) ‖ … ‖ block_id(last))
F0       = 0                         // u16 family identifier
instance = Gen_F0(SHAKE256(seed_r) as a deterministic bitstream)
\`\`\`

Anyone can compute the puzzle as soon as block rK − 20 appears. The commit window opens 20 blocks later. Generation uses only integers and rejection sampling.

**Puzzle families (F0 implemented, F1 proposed).**

- **F0 — Integer Manhattan TSP.** Generate n distinct points on a 2^16 × 2^16 grid. A solution is a tour of the n points encoded as n u16 values, with \`perm[0] = 0\` and \`perm[1] < perm[n−1]\` (eliminating equivalent encodings for starting point and direction). Score = total Manhattan tour length (u64), lower is better. Verification checks the permutation with a bitmap and computes one sum. O(n).
- **F1 — Polyomino packing.** Given a W × H board and a seed-generated set of polyominoes, place some pieces (rotation allowed, no overlap or out-of-bounds placement). Score = number of covered cells, higher is better. Encode the solution as a list of \`(piece_id, rotation, x, y)\`. Verification marks each piece on a bitmap. O(total cells).

**Sizing principle.** Instances must be large enough that known exact solvers cannot find an optimum within the commit window. Otherwise many entrants reach the same optimal score and commit order determines rank. The contest becomes a race to submit first, giving block producers a natural advantage.

For F0 we choose **n = 16,384** (32,768 B solution) based on a solver benchmark. Each of 6 “entrants” used one core to solve the same instance with the same solver (LKH-3.0.8) and different random seeds.

| n | CPU time per entrant | Scores of 6 entrants | Best–worst gap |
|---|---|---|---|
| 1,024 | 1 minute | All identical | 0 |
| 4,096 | 15 minutes | Only 3 distinct scores, 2 tied for first | 0.004% |
| **16,384** | 20 minutes | **6 distinct scores, all different** | 0.024% |

The test has two limitations. We tested only one instance per size, and a real contest allows about 4 hours and multiple cores. Ties may still occur at 16,384 and require observation on testnet. Among users of the same solver, differences come mainly from computing power and luck. Leading consistently requires better algorithms. Since \`sol_len\` is a u16, n can reach 32,767, leaving room to nearly double the size.

**Qualifying threshold.** F0 sorts points by strip number \`x div 512\`, then by y ascending in even strips and descending in odd strips, then by x and point index ascending. The baseline is the closed Manhattan tour length in that order. Only strictly shorter tours qualify.

**Commit.** An ordinary transaction carries one aux record.

\`\`\`
Commit := type=0x01 ‖ len(2) ‖ round(4) ‖ commitment(48)                // 55 B, base
solution_id = H("RIME/puzzle/solution", chain_id ‖ round ‖ F0 ‖ seed_r ‖ solution)
commitment  = H("RIME/puzzle/commit", chain_id ‖ round ‖ seed_r ‖ 0x00 ‖ payout_root ‖ salt ‖ solution_id)
\`\`\`

- The version byte is zero. \`payout_root\` is the policy root for claiming the prize. \`salt\` is a 32-byte random number.
- The commitment binds \`seed_r\`. It cannot be validly revealed on a fork with a different seed.
- The commitment binds \`payout_root\`. Copying another entrant’s commitment only pays the original author.
- Anyone can supply the transaction input, allowing a third party to pay a newcomer’s commit fee.

**Reveal.** An ordinary transaction carries one aux record.

\`\`\`
Reveal(base)    := type=0x02 ‖ len(2) ‖ round(4) ‖ commit_txid(48) ‖ aux_index(1)   // 56 B
Reveal(witness) := payout_root(48) ‖ salt(32) ‖ sol_len(2) ‖ solution
\`\`\`

A valid reveal must fall within the reveal window and reference a previously unrevealed commit in this chain’s commit window. The recomputed commitment must match, and the solution must be well-formed and strictly better than the baseline.

The wallet pre-signs the reveal at commit time with \`lock_height\` set to the first reveal block. A separate fee address signs it. The prize address never signs during entry. The node persists the reveal across restarts and automatically resubmits it after reorganizations while the window remains open.

**Ranking and settlement.**

1. Sort all valid reveals by score from best to worst.
2. Each distinct score holds one place. Keep the earliest commit by block height, transaction index, then aux index. Other reveals with that score remain valid but win nothing.
3. Sum the puzzle shares of blocks rK through (r+1)K − 1. This pool belongs only to round r.
4. Compute fixed prizes of 40%, 25%, 15%, 12% and 8% of the pool. Round all five down to whole grain and add the rounding remainder to first place.
5. Pay up to five distinct scores. Vacant shares are never minted, even if all five places are empty.
6. The coinbase at (r+1)K + confirm must include exactly these prizes in rank order, each paid to its \`payout_root\`. The 20-block delay lets shallow reorganizations resolve before settlement.

**Failure to reveal.** Unrevealed commits expire without ranking or fee refunds. There is no additional penalty.

**Size and cost (F0, n = 16,384, 1-in-1-out, ML-DSA branch).**

| Transaction | Base (B) | Witness (B) | Weight (WU) |
|---|---|---|---|
| Commit | 19 + 56 + 57 + 55 = 187 | 5,371 | 6,119 |
| Reveal | 19 + 56 + 57 + 56 = 188 | 5,371 + 32,850 = 38,221 | 38,973 |

- Verifying a reveal takes two commitment hashes and O(n) scoring once the baseline is cached. Scoring measured about 0.07 ms and hashing about 0.07 ms, together comparable to verifying the ML-DSA signature in the same transaction.
- The physical capacity limit of the reveal window is ⌊2,000,000 / 38,973⌋ = 51 reveals per block, or 2,040 over 40 blocks. A reveal costs about 6.4 times the fee of a Standard lattice payment at the same rate.
- Nodes maintain a commit table and valid entries for each round until settlement. Reveal contents can be pruned like witnesses.

### 8.4 A complete example round

We use a **toy instance with n = 6** for hand calculation (actual size 16,384 points). Let r = 1000, rK = 180,000.

**Puzzle generation.** The chain ID, round, F0 identifier and block IDs at heights 179,965 through 179,980 determine \`seed_1000\`. Suppose it generates the following 6 points.

\`\`\`
P0(0,0)  P1(2,5)  P2(6,1)  P3(5,5)  P4(1,3)  P5(4,0)
\`\`\`

All six points lie in strip 0. Sorting by increasing y, then x, then index gives 0→5→2→4→1→3→0. The baseline is 4 + 3 + 7 + 3 + 3 + 10 = **30**.

**Commit window (180,000 – 180,119).**

| Entrant | Commit position (height / index in block) | Private solution | Score |
|---|---|---|---|
| Alice | 180,010 / 7 | 0→4→1→3→2→5→0 | 4+3+3+5+3+4 = **22** |
| Bob | 180,055 / 3 | 0→4→1→3→2→5→0 (same solution found independently) | **22** |
| Carol | 180,100 / 12 | (unknown) | — |
| Dave | 180,118 / 1 | 0→2→5→3→1→4→0 | 7+3+6+3+3+4 = **26** |

Each entrant chooses their own \`salt\`. Only the 48-byte commitment appears on-chain. Alice and Bob have the same solution but different \`payout_root\` and \`salt\` values, so their commitments differ and neither can tell.

**Quiet period (180,120 – 180,139).** Neither commits nor reveals are accepted.

**Reveal window (180,140 – 180,179).**

- Alice reveals at 180,141. Nodes check that the commitment matches, \`perm[0]=0\`, \`perm[1]=4 < perm[5]=5\`, the permutation is valid and the length is 22 < 30. Valid.
- Bob reveals at 180,150. Valid, score 22.
- Dave reveals at 180,160. \`perm[1]=2 < perm[5]=4\` and length 26 < 30. Valid.
- Carol never reveals. Her commit expires.

**Scoring and ranking.**

| Rank | Entrant | Score | Reason |
|---|---|---|---|
| 1 | Alice | 22 | Tied with Bob but committed earlier (180,010 < 180,055) |
| 2 | Dave | 26 | Second distinct score |
| — | Bob | 22 | Valid reveal, but Alice holds this score |

**Settlement (coinbase at height 180,200).** The 180 blocks from 180,000 through 180,179 contribute 1 RIME each, for a pool of 180 RIME.

- Alice receives 180 × 40% = **72 RIME**.
- Dave receives 180 × 25% = **45 RIME**.
- Places 3–5 are vacant. Their shares of 27, 21.6 and 14.4 RIME remain unminted.

The two prize outputs total 117 RIME and become spendable after 100 blocks. The remaining 63 RIME never enter circulation.

**Handling reorganizations.**

| Reorganization | Consequence |
|---|---|
| Shallow reorganization during the commit window | Commits may move to different blocks, changing tie order. Wallets rebroadcast automatically |
| Reorganization across seed block 179,980 (already 20 blocks deep at rK and deeper thereafter) | The new chain has a different \`seed_1000\` and puzzle. Old commitments bind the old seed and cannot be revealed on the new chain, so they expire naturally. Entrants must solve again |
| After a reveal, someone tries to roll back and insert a copied commit | The earliest reveal is at 180,140 and the last commit block is 180,119. The attacker must rewrite at least 21 blocks. This is the purpose of the quiet period |
| After settlement | Settlement is a deterministic function of chain contents. The new chain recomputes it from its own contents. The 100-block coinbase maturity period provides a buffer |

### 8.5 Puzzle track security analysis

| Issue | Analysis | Conclusion |
|---|---|---|
| **Copying / front-running** | Only hashes appear during commit. By reveal, the commit window has closed and is buried under 20 blocks | Requires a reorganization of ≥ 21 blocks |
| **Miners manipulating puzzle generation** | The seed mixes 16 block IDs. A miner can discard a candidate block to influence the seed at the risk of losing the subsidy (initially 49 RIME) and fees | No guarantee of unbiasedness |
| **Miners censoring reveals** | The reveal window lasts 40 blocks. A censor must mine every one. With hashpower share q, success probability is q^40, about 10^-12 at q = 0.5 | Negligible. Reveal fees encourage honest miners to include them |
| **Miner advantage in ties** | Block producers can put their own commit first in a block | Only affects ties. The sizing principle makes ties rare |
| **Monopoly / Sybil attacks** | The strongest solver can submit multiple tours with distinct scores and take all 5 places. The protocol cannot distinguish identities | **Unpreventable**. Multiple places put more people on the leaderboard under real competition. With one dominant solver this becomes winner-take-all. This poses no security problem but means the puzzle track cannot provide income for everyone |
| **Commit spam** | Each commit is a fee-paying transaction | Constrained by the fee market |
| **Reduced security budget** | Diverting 2% of the subsidy reduces miner revenue by that amount before fees. The effect on the cost of renting majority hashpower depends on the market | Revisit with participation and mining data |
| **Reorganization bounty** | Copying a revealed solution into the commit window requires rewriting at least 21 blocks. Initially first place pays 72 RIME and the whole pool is 180 RIME, compared with 20 × 49 = 980 RIME in miner subsidies over the quiet period | Consider reorganization incentives before raising the share |
| **Adding families** | Older nodes cannot score unknown families and thus cannot verify the settlement coinbase | **Requires a hard fork**. Keep the family registry small and stable |

**Competition without identities.** Sybil attacks will consume any universal reward on a chain without identities, ultimately turning it into a contest for some resource. We therefore keep the puzzle track a pure skill competition with a public leaderboard, a regular cadence and entry open to people and agents. Anyone can recompute results in O(n). Ordinary users seeking small, steady payouts could use the proposed share chain (9.4). The puzzle track serves a different purpose.

---

## 9. Lowering barriers to participation

### 9.1 Keeping PoW memory parameters unchanged

RandomX fast mode needs about 2 GiB, potentially beyond phones and browsers. Should we reduce memory requirements?

Rime keeps **the standard RandomX memory requirements and leaves phones out of mining**, for four reasons.

1. **Less memory would not help phones.** The main obstacles are sustained power draw, heat, the operating system killing background processes and app store restrictions on on-device mining. iOS disallows JIT, forcing interpreted RandomX execution and costing another order of magnitude in speed.
2. **Less memory helps attackers too.** A smaller dataset equally benefits low-end machines in botnets and potential specialized hardware.
3. **Browsers face a different bottleneck too.** As we understand it, RandomX relies on switchable floating-point rounding modes while WASM supports only round-to-nearest. A browser implementation would need to emulate floating point in software (requires verification).
4. **Audits used the current parameters.**

We divide the roles by device.

- Laptops and desktops can mine solo. The proposed share chain would smooth payouts. Machines with 8 GB of memory can try fast mode. Light mode uses 256 MiB per thread and delivers about one sixth of the hashrate.
- Desktop browsers run light wallets and enter the puzzle track. Phones run light wallets only.

### 9.2 Light clients (phones and browsers)

Everything is hash-based, with no trusted setup and no reliance on lattice or elliptic-curve assumptions (the open question on Grover and memory-hard PoW, §14, still applies).

**FlyClient-style chain proof.** Each header’s \`hist_root\` is the MMR root of all preceding headers. Internal nodes carry the cumulative work of their subtrees. After obtaining the tip header, the client randomly samples historical headers from a distribution biased toward recent blocks and checks their MMR paths and PoW.

- We choose FlyClient over NiPoPoW because the latter is more complex to construct under variable difficulty.
- Proof size is **on the order of 10^2 KB** in total for about 10^2 samples, each comprising a 268 B header + an MMR path of about 18–20 levels (about 64 B each). The exact sample count depends on security parameters and adversarial hashpower assumptions and remains undecided.
- **RandomX verification is the bottleneck.** Each sampled header needs one light-mode hash. Each distinct key epoch first requires initializing a 256 MiB cache (about 0.6 s on desktop, slower on phones, benchmark pending). This motivates extending key epochs to 16,384 blocks. At a chain age of 4 years there are about 64 epochs, and sampling favors recent blocks. Worst-case initial sync for a native desktop wallet requires 64 cache initializations (about 40 s) and about 100 header verifications (about 3 s).
- For incremental sync, a synchronized client verifies only the new interval, usually within the current epoch.

**Allocating 256 MiB is tight for mobile browsers.** This is a real gap in the accessibility goal. Wallets can choose the following options independently of consensus.

- Use a native app in place of a browser tab.
- On initial sync, fetch and cross-check tips from multiple unrelated nodes, verify PoW on only a few samples and complete verification in the background. Until completion this is weaker than full FlyClient. Wallets must disclose this clearly to users.

**Transaction inclusion proof.** A Merkle path under \`tx_root\` takes about 9 levels × 48 B = 432 B, plus a 268 B header.

**Finding your coins.** Policy roots are opaque, so light wallets need filters. Each block generates a compact filter (a Golomb-coded set of policy roots created and outpoints spent in that block). Its hash would be committed in the block's aux list as type 2 (reserved by RFC 0002). Wallets download filters, match locally and request proofs only for matching blocks, without disclosing their addresses to the server.

**Signing.** Standard’s ML-DSA signing takes about 0.4 ms on desktop and is expected to take milliseconds on phones and browsers (benchmark pending).

### 9.3 Running a node

**Why choose a 2 MWU block limit over 4 MWU?** Assume blocks filled with ML-DSA transactions.

| | 4 MWU | 2 MWU (this design) |
|---|---|---|
| Bytes per block | About 3.63 MB | About 1.81 MB |
| Per day | About 2.61 GB | About 1.31 GB |
| Per year (archival) | About 953 GB | About 476 GB |
| Sustained bandwidth (blocks only) | About 242 kbps | About 121 kbps |
| Monthly traffic (blocks only) | About 78 GB | About 39 GB |
| TPS | 5.43 | 2.72 |

At 4 MWU, a fully loaded chain approaches 1 TB per year and nearly 80 GB per month on home broadband. This conflicts with easy node operation on an ordinary laptop. Given our priorities, halving throughput to halve the barrier to entry is worthwhile. Raising the limit requires a hard fork and can wait for real demand and measurements.

**Node types.**

| Type | Retained data | Disk (full load assumed) | Suitable for |
|---|---|---|---|
| Light | Sampled headers, own UTXOs | MB range | Phones, browsers |
| Pruned full (default) | UTXO set, latest 2 snapshots, all headers, latest 10,080 complete blocks | Up to about 24 GB including about 1.2 GB of UTXOs (10,000,000 × about 117 B) + 2.4 GB of snapshots + ≤ 20.2 GB of recent blocks + 70 MB/year of headers | Laptops |
| Archival | All blocks including witnesses | ≤ about 476 GB/year (worst case 526 GB/year) | Servers, block explorer backends |

Keeping only base history (discarding witnesses) takes about 16.2 GB/year.

**Fast sync via UTXO snapshot commitments (T1 design, RFC 0002).** T0 blocks carry an empty aux list. Snapshot points occur every 5,040 blocks (about 7 days). Sort the UTXO set at the snapshot point by outpoint, serialize canonically, split into 1 MiB chunks and compute the Merkle root. Commit this root as aux type 1 in the 720th block after the snapshot point, giving nodes a full day to compute it in the background.

A new node syncs as follows.

1. Identify the heaviest chain using a FlyClient proof or all headers.
2. Select the latest snapshot point at depth ≥ 5,040 blocks (about 7 days). Download UTXO chunks from any peer and check each Merkle path. This point is between 5,040 and 10,079 blocks deep, so pruned nodes retaining the latest 10,080 blocks and 2 snapshots can serve new nodes independently of archival nodes. At full load the maximum download is about 21 GB.
3. Fully validate each block from the snapshot point to the tip.
4. Optionally validate all history from genesis in the background.

Computing a snapshot requires one linear hashing pass over the UTXO set per week (about 1.2 GB, measured single-threaded cSHAKE256 at 500–660 MB/s, about 2 s excluding disk reads and sorting).

Estimated sync CPU time on one M4 thread for step 3 covers at most 10,079 blocks, about 5 minutes of PoW verification and about 8 minutes of ML-DSA signature verification at full load. In step 1, choosing all headers requires about 2 hours of PoW verification per year of headers (parallelizable), so FlyClient proofs are the default.

**The trust assumption matters.** A snapshot-synced node trusts that a majority of hashpower did not commit to an incorrect UTXO set at least 7 days deep. It fully validates everything after the snapshot point. Archival nodes validating from genesis can detect and publicize bad commitments, but no compact fraud proof exists yet (open question).

**Memory.** Pruned node verification needs 256 MiB (RandomX light) plus the UTXO cache. It can run with 2 GB.

### 9.4 Small, steady payouts without joining a pool — the share chain

**Approach.** A P2Pool-style share chain is a low-difficulty sidechain. Each share is a candidate block that demonstrates work at a difficulty below the main chain’s requirement. When a share happens to meet main-chain difficulty, it becomes a main-chain block. Its coinbase pays miners directly in proportion to their shares in a recent window. There is no operator, custody or account.

**The protocol facilitates this while keeping it outside consensus.**

- Fixed 57 B outputs make multi-output coinbases cheap. 256 outputs = 14,592 B = 58,368 WU, or 2.9% of a block.
- \`SameAs\` cuts the cost of consolidating small payouts to about 1/20 (7.4).
- The proposed reference node would default to share chain mining.

Share chain rules (window, difficulty, payment order) need rapid iteration, while main-chain consensus should stay minimal. This is why they remain outside consensus.

**Proposed parameters (adjustable overlay).** Share interval 10 s, PPLNS window 2,160 shares (about 6 h). Each coinbase pays at most 256 addresses in descending order of balance due. The share chain records unpaid balances for payment in later blocks. Hashpower tiers (main / mini / nano) have different share difficulties. Small miners automatically enter a low-difficulty tier.

**Illustrative calculation (no payout forecast).** Suppose one tier has 1,000 laptops with equal hashpower and accounts for 20% of network hashpower.

- On average you find a share every 10 s × 1,000 = 10,000 s (about 2.8 h).
- You average 2.16 shares per window. The probability of none is e^-2.16 ≈ 11.5%.
- The tier mines a main-chain block every 600 s on average. Each block initially pays miners 49 RIME. Your expected share is 0.1%, or 0.049 RIME.
- The daily expectation is 720 × 20% × 49 × 0.1% = **7.056 RIME**, the same as solo mining with much lower variance.
- For comparison, this machine has 0.02% of network hashpower. Mining solo, it produces a block every 5,000 blocks on average (about **6.9 days**), with an all-or-nothing outcome. On the share chain the expected wait for the first payment is roughly “first share 2.8 h + next tier block 10 min.”

**Limitations.** As participation grows, the interval between shares per person increases. Tiering only mitigates this. Block space limits the number of addresses paid directly per block. Very low-hashpower devices (light mode, browsers) can join the nano tier but may wait days for a first payout. This is an inherent cost of a noncustodial design.

### 9.5 How newcomers get their first coins

| Path | Requirements | Expected difficulty |
|---|---|---|
| Receive a transfer | An address (install a wallet, about 1 minute) | Easiest |
| Laptop mining | Run \`rime node --mine <wallet>\` and use the local dashboard to pause or resume | Solo payout intervals depend on network hashpower (see 9.4) |
| Puzzle track | Use \`rime puzzle\` with a wallet funded for commit and reveal fees | Easy to enter, winning depends on solution quality |
| Desktop browser mining | — | Discouraged. Feasible but slow on the nano tier |

Starting with zero coins and no fee sponsor, mining is the only path within the protocol. The testnet faucet pays from an operator’s wallet and creates no new coins.

### 9.6 Participation requirements at a glance

| Question | Answer |
|---|---|
| Is specialized hardware required? | No |
| What can phones do? | Wallet only (memory is tight for light verification), no mining or contests |
| What can browsers do? | Wallet, FlyClient verification, puzzle track |
| What can laptops do? | All of the above + pruned node + share chain mining |
| Node storage | Pruned up to about 24 GB at full load, archival about 476 GB/year at full load |
| Node bandwidth | About 121 kbps sustained at full load (blocks only), we recommend reserving 0.5 Mbps |
| Must I join a pool? | No. The share chain has no operator |

---

## 10. Network layer

**Transport encryption (implemented since T0 v0.2).** An anonymous handshake in the style of Noise NN combines X25519 with ML-KEM-768.

\`\`\`
→ "RIME-P2P" ‖ e_x25519(32) ‖ ek_mlkem768(1184)         // 1,224 B
← e_x25519(32) ‖ ct_mlkem768(1088)                    // 1,120 B
Key per direction = SHA3-384(direction tag, chain_id, both messages, DH(e, e), ML-KEM shared secret)[..32]
\`\`\`

- Confidentiality holds if either component remains secure. The event requires no change to the hybrid design at this layer.
- AEAD uses ChaCha20-Poly1305 (256-bit key, about 2^128 under Grover’s algorithm).
- The handshake does not authenticate identities. It protects against passive eavesdropping but leaves active man-in-the-middle attacks possible. Operators needing pinned peers can optionally sign the handshake transcript with long-term ML-DSA-65 keys.
- If confidence in structured lattices declines further, an unstructured lattice KEM (such as FrodoKEM) can become a third component. P2P protocol version negotiation handles this independently of consensus.

**Block and transaction propagation.**

- Compact blocks send only short IDs when the peer’s mempool already holds most transactions. This is critical for bandwidth at 5–14 KB per transaction.
- Transaction relay deduplicates by wtxid.
- Witness and base can be requested separately. Pruned nodes serve only base data for sufficiently deep blocks.

**Eclipse resistance.** Multiple outbound connections, subnet diversity and anchor connections. We adopt established practices without innovation here.

**Current devnet status (v0.4).** The implementation (\`crates/rime-cli/src/net.rs\`, \`node.rs\`) covers only part of the design above.

- After the handshake, each message frame \`"RIMd" ‖ len(4) ‖ type(1) ‖ body\`, capped at 8 MiB, travels as one record \`len(4) ‖ ChaCha20-Poly1305 ciphertext\` with a per-direction counter nonce. Blocks and transactions carry their own signatures and work, so encryption protects privacy rather than integrity; without peer authentication it does not stop eclipse attacks.
- Messages include \`Hello\` (protocol version, chain ID, height, cumulative work, callback port, self-connection prevention nonce), \`GetBlocks\` (locator with the latest 10 blocks followed by exponentially doubling gaps going back), \`Blocks\` (at most 64 blocks or 4 MiB per batch), \`Block\` (full-block announcement, no compact blocks yet), \`Tx\` and \`GetAddr\` / \`Addr\`.
- For fork choice, side-branch blocks initially undergo only chain-state-independent checks and PoW verification to confirm claimed work. Nodes switch only when cumulative work strictly exceeds the main chain’s, fully validating every block on the new branch. Any invalid block triggers restoration of the original chain and marks that segment invalid. Equal work favors the first chain received.
- On a switch, transactions from disconnected blocks return to the pending queue. Those still valid are rebroadcast.
- Nodes support 8 outbound and 32 inbound connections and discover more peers via \`GetAddr\`. Subnet diversity and anchor connections are still absent.
- Tests covered two-node sync, cross-node transfers, switching forks at depths of 3 and 70 blocks and repeated short forks with three simultaneous miners. All nodes ended at the same tip and passed full revalidation.

---

## 11. Machine-readable conventions

This section describes the conventions available to any program that reads, builds or verifies Rime transactions.

1. **Unique encoding.** Fixed-width little-endian integers, no varints, fixed-width length prefixes, no optional fields or omitted defaults. Re-encoding after decoding must reproduce every byte or the encoding is invalid.
2. **Fixed-size structures.** Outputs are 57 B, inputs 56 B and headers 268 B. Offsets are directly computable.
3. **Self-describing transactions.** Explicit \`fee\`, txid excluding witness and a single sighash mode.
4. **Integer-only consensus.** Difficulty, rewards and scoring use integer or fixed-point arithmetic. The sole exception is IEEE-754 floating point inside RandomX, whose behavior the specification defines bit for bit.
5. **First-class static analysis.** The algorithms in 6.6 have a dedicated library and RPC. Given a policy and algorithm state table, they return spendability, witness bound, vcost and timelock conditions for each leaf.
6. **Canonical JSON.** Every binary structure has a unique JSON mapping with lowercase hex for byte strings, decimal strings for u64 and fixed field order. RPC inputs and outputs both use it.
7. **Textual policy descriptors.** The grammar in 6.2 converts uniquely to and from binary encoding.
8. **Enumerable errors.** Each consensus and relay rule has a stable error code. The \`explain\` RPC returns the first rule violated by an invalid transaction and the location of the violation.
9. **Deterministic simulation.** Given a transaction and state at a specified height, the \`simulate\` RPC returns validity, weight and vcost. Identical inputs always produce identical outputs.
10. **Test vectors ship with the specification.** They cover every encoding, hash tag and policy example plus generation and scoring for every puzzle family.
11. **Puzzle track interface.** The puzzle instance, current round phase and leaderboard of revealed solutions are available via RPC in canonical JSON. Solvers need only implement “read instance → output solution bytes.”

We explicitly exclude agent identities, inference settlement and special transaction types for models.

---

## 12. Cryptographic agility and upgrades

### 12.1 Three upgrade hooks

| Hook | Location | Purpose |
|---|---|---|
| Unassigned \`alg_id\` | Policy leaf | New signature algorithm |
| Unknown \`policy_version\` | Output | New policy language version or hash |
| Unknown aux \`type\` | Transaction | New fixed-length record type |

All three share the same semantics. Older nodes treat them as unconditionally valid, standard relay policy rejects them and a soft fork tightens the rules.

### 12.2 Adding an algorithm

1. Register \`alg_id\`, public key and signature lengths, and \`vcost\`.
2. Activate via soft fork. After activation, verify \`Sig\` nodes containing that \`alg_id\` with the new algorithm.
3. Before activation, wallets must never create policies containing that \`alg_id\`. Hashes conceal the policy, so nodes cannot check it at creation. Enforcement relies on wallet implementations and error-level diagnostics from the static analyzer.

### 12.3 Sunset process

1. **Deprecated.** Release a new version. Wallets stop using the algorithm for new addresses and prompt users to migrate. Consensus is unchanged.
2. **Sunset soft fork.** Deploy it through height-based miner signaling (RFC 0002: 5,040-block windows, 90% threshold, no forced activation and no wall-clock dependency). After activation the rules in 5.3 apply.
3. In emergencies, steps 1 and 2 can be combined, but community coordination is still required. A PoW chain has no administrator key and should never have one.

Funds with unexposed public keys remain safe during the window before sunset takes effect (3.3). This reduces dependence on the speed of the soft fork and is the main benefit of hiding public keys behind hashes.

### 12.4 Changing hashes

See 3.4. This requires a new \`policy_version\` (new outputs commit to policies with the new hash) and a header version upgrade. The old hash still protects old outputs, requiring active migration by users. A migration that needs no action from holders remains an open problem.

### 12.5 Changing PoW

A hard fork is required. Even fine-tuning RandomX parameters to counter specialized hardware requires a hard fork.

---

## 13. Rust implementation roadmap

### 13.1 Candidate dependencies

| Crate | Purpose | Notes |
|---|---|---|
| \`fips204\` | ML-DSA | Pure Rust. **Audit required**. Verify constant-time properties and \`no_std\` / WASM support |
| \`fips205\` | SLH-DSA | Pure Rust. **Audit required**. Measured SHAKE-128s signing at about 1.3 s (5.5) |
| \`sha3\` | SHA3-384, SHAKE256, cSHAKE256 | RustCrypto. **Audit required** |
| \`ml-kem\` | ML-KEM-768 | RustCrypto. **Audit required** |
| \`randomx-rs\` | RandomX | FFI bindings to a C++ implementation rather than pure Rust. **Audit required**. Custom parameters require modifying the upstream configuration header and recompiling. Evaluate the WASM target separately |
| \`snow\` | Noise framework | **Audit required**. Confirm support for mixing in post-quantum KEMs or implement the KEM step ourselves on top |

Pin versions, lock hashes and vendor all cryptographic dependencies. Run NIST KAT vectors in CI.

### 13.2 Workspace organization

\`\`\`
rime-codec       canonical encoding / JSON mapping (no_std)
rime-crypto      hash tags, alg registry, signature verification wrappers (no_std)
rime-policy      policy language: parsing, encoding, Merkle, evaluation, static analysis (no_std)
rime-consensus   transaction / block validation, issuance, ASERT, sunset rules
rime-pow         RandomX wrapper, key epochs
rime-puzzle      family generation and scoring, round state machine (no_std, compiles to WASM)
rime-chain       storage, UTXO set, snapshots, pruning, MMR
rime-net         Noise + hybrid KEM, compact blocks, sync
rime-light       FlyClient proof generation and verification, compact filters (WASM)
rime-wallet      key derivation, templates, signing, coin selection
rime-sharechain  overlay share chain
rime-node        daemon, RPC (simulate / explain / analyze)
\`\`\`

\`rime-codec\`, \`rime-crypto\`, \`rime-policy\`, \`rime-puzzle\` and \`rime-light\` must compile to \`wasm32\` for direct use by browser wallets and contest pages, ensuring bit-for-bit agreement with nodes.

### 13.3 Milestones

| Stage | Scope | Exit criteria |
|---|---|---|
| M0 | Freeze specification v1.0 and test vectors | Two independent implementations agree on encoding and hash vectors |
| M1 | codec, crypto, policy and static analyzer | Property tests for encoding round trips and analysis result ≥ actual witness size, plus fuzzing |
| M2 | **Benchmarks** for signing / verification by algorithm (desktop, phone, WASM), RandomX light verification and cache initialization, TSP solver performance at candidate n values | Replace all “benchmark pending” estimates with measurements and recalibrate \`vcost\`. **Desktop M4 work partially complete**. x86, phones and WASM untested |
| M3 | consensus, pow, chain and single-machine devnet | Produce blocks, spend via both Standard branches and Vault and demonstrate sunset. **Achieved** (\`rime demo\` with standard RandomX parameters) |
| M4 | net, sync, snapshots and pruning | Multi-node testnet with working snapshot sync. **Multi-node sync, fork switching and the encrypted hybrid handshake achieved**. Compact blocks, snapshots and pruning remain unimplemented |
| M5 | Puzzle track, light client and browser wallet | F0, automatic reveals and settlement work on devnet. Light client and browser wallet pending |
| M6 | sharechain and reference miner | Light and fast mining and dashboard controls work. Share chain pending |
| M7 | External audit (cryptographic wrappers, consensus, P2P) | Consider mainnet only once all audit findings are resolved |

---

## 14. Open questions

1. **Default hash-based signature level.** Should Vault use 128s (category 1) or 192s (category 3, signature 16,224 B)? The added cost would apply to every Vault spend.
2. **RandomX parameters.** How do 16,384-block key epochs affect ASIC resistance? How well can small chains using standard RandomX v1 resist rented hashpower and botnets?
3. **The light client’s 256 MiB requirement.** Is lighter verification possible without weakening PoW? Low priority because phones are outside the target devices for participation.
4. **Specific FlyClient parameters.** Sampling distribution under variable difficulty, sample count and adversarial hashpower assumptions.
5. **Fraud proofs for UTXO snapshots.** A flat Merkle tree over chunks lacks compact proofs of errors. Should we switch to an incremental accumulator such as a Utreexo-style hash forest?
6. **Puzzle sizes and families.** Recheck F0 at n = 16,384 on testnet with multiple cores and a full window. Benchmark solvers against F1 board and piece distributions. Are there families where human intuition remains competitive? Given that adding a family requires a hard fork, how many should we start with?
7. **Puzzle track share.** We chose 2% for T0 and T1. Revisit with data on participation, solver concentration and reorganization risk.
8. **Share chain parameters.** Tier count, adaptive difficulty and ordering of outstanding payments require simulation.
9. **\`vcost\` calibration.** Current values come from one M4. Recheck on x86 and with other implementations.
10. **\`SameAs\` and address reuse.** Consolidation costs fall only when multiple payments go to the same address. Wallets should rotate mining payout addresses after every consolidation. Is there a better compromise?
11. **Grover’s algorithm and memory-hard PoW.** Formal analysis is lacking.
12. **Block limit.** The initial 2 MWU is conservative. Should we agree in advance on a measurement-based path to raising it?
13. **Sunset governance.** Who decides when an algorithm is insecure? What thresholds and time limits apply to miner signaling? How can we prevent accidental activation in a panic? The event discussed here illustrates when to refrain from sunset. The decision was to keep the algorithms active.
14. **Signature aggregation.** Post-quantum signatures currently lack practical noninteractive aggregation. A sufficiently mature hash-based succinct proof scheme could be introduced under a new \`alg_id\` if one emerges.
15. **Privacy.** This paper leaves it entirely unaddressed.

---

*A ledger records decisions long after the circumstances that shaped them have changed. Its design should leave room for better knowledge, weaker assumptions and the passage of time.*

---

## 15. Appendix A — Parameters

The table uses MAIN puzzle rules. The current devnet uses 60-block rounds (36 commit, 6 quiet, 18 reveal), 1,024 points, a 6-block seed lag and settlement delay, and 10-block coinbase maturity.

| Parameter | Value |
|---|---|
| Hash | cSHAKE256, 384-bit output |
| Block interval | 120 s |
| Block weight limit | 2,000,000 WU |
| Block vcost limit | 300,000 |
| Weight factors | base ×4, witness ×1 |
| Header size | 268 B |
| Input / output size | 56 B / 57 B |
| Transaction header | 19 B |
| Difficulty adjustment | ASERT, τ = 3,600 s (30 blocks) for T0. Mainnet pending simulations |
| Timestamp rule | > median of previous 11 blocks, ≤ local time + 240 s |
| RandomX memory | fast about 2,080 MiB, light 256 MiB |
| RandomX key epoch | 16,384 blocks, 64-block delay |
| Smallest unit | 1 RIME = 10^8 grain |
| Initial subsidy | 50 RIME/block (hashpower track 49, puzzle track 1) |
| Halving interval | 1,051,200 blocks |
| Tail emission | 0.5 RIME/block |
| Coinbase maturity | 100 blocks |
| Puzzle round length K | 180 blocks |
| Seed blocks | 16 consecutive IDs ending at rK − 20 |
| Commit / quiet / reveal | 120 / 20 / 40 blocks |
| Rank weights | Fixed 40 / 25 / 15 / 12 / 8%, one place per score, vacant shares unminted |
| Settlement | (r+1)K + 20, or rK + 200 |
| F0 size | n = 16,384, grid 2^16 |
| Policy limits | ≤ 256 leaves, leaf ≤ 1,024 B, ≤ 64 nodes, depth ≤ 8, Thresh n ≤ 16 |
| Snapshot interval (T1+) | 5,040 blocks, root recorded 720 blocks later, sync depth ≥ 5,040 blocks |
| Pruned retention (planned) | Latest 10,080 blocks + 2 snapshots |
| Share chain (overlay) | Share interval 10 s, window 2,160, coinbase ≤ 256 payout addresses |
| P2P KEM | X25519 + ML-KEM-768 |

---

## 16. Appendix B — Calculation details

We recalculated all figures below with a script. The formulas are included for review.

**Transactions**

- Transaction header = 2+2+2+1+4+8 = 19
- 1-in-2-out base = 19 + 56 + 114 = 189 B → 756 WU
- Witness envelope = 1+2+|leaf|+2+1+48d+1 = 7 + |leaf| + 48d
- ML-DSA-65 items = (2+1952)+(2+3309) = 5,265
- SLH-DSA-128s items = (2+32)+(2+7856) = 7,892
- Standard/ML — 106 + 5,265 = 5,371 → 756 + 5,371 = 6,127 WU → ⌊2,000,000/6,127⌋ = 326 → 2.72 TPS
- Standard/SLH — 106 + 7,892 = 7,998 → 8,754 WU → 228 → 1.90 TPS
- Vault — 110 + 13,157 = 13,267 → 14,023 WU → 142 → 1.18 TPS
- Thresh 2-of-3 — 163 + 4 + 10,530 = 10,697 → 11,453 WU → 174 → 1.45 TPS
- Three-leaf And — 206 + 10,530 = 10,736
- 4 MWU comparison — ⌊4,000,000/6,127⌋ = 652 → 5.43 TPS
- Maximum signature verifications per block — ⌊2,000,000/5,265⌋ = 379 (ML-DSA-65), ⌊2,000,000/7,892⌋ = 253 (SLH-DSA-128s)
- Worst-case verification per block — 379 × 0.144 ms = 55 ms, 253 × 1.389 ms = 351 ms, 300,000 vcost × 1.44 µs = 432 ms
- Post-snapshot sync — 10,079 × 27 ms = 272 s, 10,079 × 326 × 0.144 ms = 473 s, all headers 262,800 × 27 ms = 1.97 h/year

**Storage and bandwidth (full blocks of ML-DSA transactions)**

- Per block = 326 × 5,560 = 1,812,560 B
- Per day = × 720 = 1.305 GB, per year = × 365 = 476.3 GB
- Base only — 326 × 189 = 61,614 B/block → 44.4 MB/day → 16.2 GB/year
- Worst case (all witness) — 2 MB × 262,800 = 525.6 GB/year
- Pruned (worst case) — 1.2 + 2 × 1.2 + 10,080 × 2 MB (20.2 GB) ≈ 24 GB
- Bandwidth — 1,812,560 × 8 / 120 = 120.8 kbps
- Headers — 268 × 262,800 = 70.4 MB/year

**Consolidation**

- 100-in-1-out base = 19 + 5,600 + 57 = 5,676 B → 22,704 WU
- With \`SameAs\` the cost is 22,704 + 5,371 + 99×3 = 28,372 WU, without it 22,704 + 537,100 = 559,804 WU

**Issuance**

- Theoretical schedule for epochs 0–6 — 1,051,200 × (50 + 25 + 12.5 + 6.25 + 3.125 + 1.5625 + 0.78125) = 104,298,750 RIME
- Tail emission — 0.5 × 262,800 = 131,400 RIME/year
- Initial pool per eligible round — 180 × 1 = 180 RIME

**Puzzle example**

- Strip baseline — 0→5→2→4→1→3→0, 4+3+7+3+3+10 = 30
- 0→4→1→3→2→5→0 — 4+3+3+5+3+4 = 22 (exhaustive search confirmed optimality for this instance)
- 0→2→5→3→1→4→0 — 7+3+6+3+3+4 = 26
- Settlement — 180 × 0.40 = 72, 180 × 0.25 = 45, total minted 117, unminted 180 − 117 = 63

**SLH-DSA-128s**

- Signature size — (1 + 14×13 + 63 + 7×35) × 16 = 7,856 B
- Signing hash calls (estimate) — 7 × 512 × 561 + 14 × 4,096 × 3 ≈ 2.18×10^6
- Verification hash calls (estimate) — average about 2.1×10^3, worst case about 3.9×10^3

**Share chain example**

- First share in 10 s × 1,000 = 10,000 s, expected shares per window 2,160/1,000 = 2.16, e^-2.16 = 0.115
- Daily expectation — 720 × 0.2 × 49 × 0.001 = 7.056 RIME
- Solo mining on one machine with network share 0.2/1,000 = 0.02% → average 5,000 blocks ≈ 6.9 days

**Address length**

- "rime" + "1" + 1 version character + ⌈384/5⌉ = 77 data characters + 6 checksum characters = 89 characters

---

## 17. References

**Standards**

- NIST FIPS 203, *Module-Lattice-Based Key-Encapsulation Mechanism Standard* (ML-KEM)
- NIST FIPS 204, *Module-Lattice-Based Digital Signature Standard* (ML-DSA)
- NIST FIPS 205, *Stateless Hash-Based Digital Signature Standard* (SLH-DSA)
- NIST FIPS 202, *SHA-3 Standard*, NIST SP 800-185 (cSHAKE)
- NIST SP 800-208 (stateful hash-based signatures LMS / XMSS, rejected in this design)

**Papers and specifications**

- Brassard, Høyer, Tapp, *Quantum Cryptanalysis of Hash and Claw-Free Functions* (BHT)
- Bünz, Kiffer, Luu, Zamani, *FlyClient: Super-Light Clients for Cryptocurrencies*, ePrint 2019/226
- Kiayias, Miller, Zindros, *Non-Interactive Proofs of Proof-of-Work*, ePrint 2017/963
- Dryja, *Utreexo: A dynamic hash-based accumulator optimized for the Bitcoin UTXO set*, ePrint 2019/611
- RandomX specification and audit reports https://github.com/tevador/RandomX
- P2Pool (Monero) https://github.com/SChernykh/p2pool
- ASERT (aserti3-2d) difficulty adjustment specification, Bitcoin Cash 2020-11 upgrade
- Bitcoin BIP 141 (Segregated Witness), BIP 341 / 342 (Taproot, OP_SUCCESS), BIP 157 / 158 (compact block filters), BIP 152 (compact blocks)
- Perrin, *The Noise Protocol Framework*

**Reporting on the 2026-11-30 event (secondary sources only, we did not read the original papers)**

- gHacks, 2026-12-01 https://www.ghacks.net/2026/12/01/anthropics-ai-found-a-theoretical-weakness-in-post-quantum-encryption-but-encryption-is-not-broken/ (automated retrieval of this page failed at the time of writing)
- The Quantum Insider, 2026-11-30 https://thequantuminsider.com/2026/11/30/anthropic-finds-theoretical-quantum-attack-on-math-behind-u-s-security-standards/
- The Hacker News https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
- Techzine https://www.techzine.eu/news/security/146175/anthropic-cracks-the-math-behind-pqc-but-practical-security-remains-intact/
`.replace(/^## Contents\s*$[\s\S]*?(?=^## )/m,``),Hl=[],Ul=!1;Vl.split(`
`).forEach((e,t)=>{if(/^(```|~~~)/.test(e)&&(Ul=!Ul),Ul)return;let n=/^(#{2,3})\s+(.+)$/.exec(e);if(!n)return;let r=n[2].replaceAll("`",``),i=(/^\d+(?:\.\d+)*/.exec(r)?.[0])?.replaceAll(`.`,`-`)??`line-`+(t+1);Hl.push({id:`sec-`+i,title:r,level:n[1].length,line:t+1})});var Wl=new Map(Hl.map(e=>[e.line,e]));function Gl({children:e,node:t}){let n=Wl.get(t?.position?.start.line??0),i=t?.tagName===`h2`?`h2`:`h3`;return(0,Z.jsx)(i,{id:n?.id,tabIndex:-1,children:n?(0,Z.jsx)(r,{to:`#`+n.id,children:e}):e})}var Kl={h2:Gl,h3:Gl,table:({children:e})=>(0,Z.jsx)(`div`,{className:`table-scroll`,tabIndex:0,role:`region`,"aria-label":`Whitepaper table`,children:(0,Z.jsx)(`table`,{children:e})}),pre:({children:e})=>(0,Z.jsx)(`pre`,{tabIndex:0,children:e})},ql=(0,so.memo)(function(){return(0,Z.jsx)(`article`,{className:`paper`,children:(0,Z.jsx)(po,{remarkPlugins:[Bl],components:Kl,children:Vl})})});function Jl(){let[e,t]=(0,so.useState)(``),[n,i]=(0,so.useState)(!1),a=(0,so.useRef)(null),o=(0,so.useRef)(null);return(0,so.useEffect)(()=>{let e=Hl.map(e=>document.getElementById(e.id));function n(){let n=e.findLast(e=>e&&e.getBoundingClientRect().top<=180);t(n?.id??``)}return n(),window.addEventListener(`scroll`,n,{passive:!0}),()=>window.removeEventListener(`scroll`,n)},[]),(0,so.useEffect)(()=>{let e=o.current,t=e?.querySelector(`[aria-current]`);e&&t&&(t.offsetTop<e.scrollTop||t.offsetTop+t.clientHeight>e.scrollTop+e.clientHeight)&&(e.scrollTop=t.offsetTop-e.clientHeight/3)},[e,n]),(0,Z.jsxs)(`aside`,{className:`contents`,onKeyDown:e=>{e.key===`Escape`&&n&&(i(!1),a.current?.focus())},children:[(0,Z.jsx)(`span`,{children:`Contents`}),(0,Z.jsxs)(`button`,{ref:a,"aria-expanded":n,"aria-controls":`chapters`,onClick:()=>i(!n),children:[`Contents `,(0,Z.jsx)(`span`,{"aria-hidden":`true`,children:n?`−`:`+`})]}),(0,Z.jsx)(`nav`,{ref:o,id:`chapters`,"aria-label":`Whitepaper contents`,className:n?`expanded`:``,children:Hl.map(({id:t,title:n,level:a})=>(0,Z.jsx)(r,{to:`#`+t,className:a===3?`sub`:``,"aria-current":e===t?`location`:void 0,onClick:()=>i(!1),children:n},t))})]})}function Yl(){return(0,Z.jsxs)(`div`,{className:`container reader`,children:[(0,Z.jsx)(Jl,{}),(0,Z.jsx)(ql,{})]})}export{Yl as default};