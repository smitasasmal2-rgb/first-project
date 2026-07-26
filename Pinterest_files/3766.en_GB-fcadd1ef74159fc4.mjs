(self.modernJsonp=self.modernJsonp||[]).push([[3766],{605054(e,t,n){n.d(t,{},{A:'-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Fira Sans","Droid Sans","Helvetica Neue",Helvetica,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","ヒラギノ角ゴ Pro W3","Hiragino Kaku Gothic Pro",メイリオ,Meiryo,"ＭＳ Ｐゴシック",Arial,sans-serif'})},568902(e,t,n){var a=n(444385),o=n(859471),i=n(510384),r=n(391555),s=n(136510),l=n(121703),u=n(562615);function c({accessibilityLabel:e,fixedPosition:t,rounding:n}){(0,o.useEffect)(()=>{(0,a.A)("LoadingMask","/app/packages/LoadingMask.tsx")},[]);let d=(0,l.A)();return(0,u.jsxs)(i.A,{children:[(0,u.jsx)(i.A,{alignItems:"center",bottom:!0,display:"flex",justifyContent:"center",left:!0,opacity:100,position:t?"fixed":"absolute",right:!0,top:!0,zIndex:new r.r(101),children:(0,u.jsx)(s.A,{accessibilityLabel:e||d.bt("Loading", "Loading", "Label for loading spinner", undefined, true),show:!0})}),(0,u.jsx)(i.A,{bottom:!0,color:"default",left:!0,opacity:70,position:t?"fixed":"absolute",right:!0,rounding:null!=n?({1:100,2:200,3:300,4:400,5:500,6:600,7:700,8:800,0:0,circle:"circle",pill:"pill"})[n]:void 0,top:!0,zIndex:new r.r(100)})]})}n.d(t,{A:()=>c})},237294(e,t,n){let{Provider:a,get:o,getMaybe:i}=(0,n(198666).A)("AuthenticationError");n.d(t,{},{J0:a,kM:o,wX:i})},727915(e,t,n){var a=n(658991);n.d(t,{},{A:e=>a.A.fromPlainObject({message:e.bt("Something went wrong at our end. Please try again.", "Something went wrong on our end. Please try again.", "authentication.api.defaultErrorMessage", undefined, true)})})},865482(e,t,n){n.d(t,{i:()=>R});var a=n(859471),o=n(57424),i=n(237294),r=n(727915),s=n(332724),l=n(85005),u=n(383478),c=n(772163),d=n(497526),_=n(5013);let p=({eventType:e,loginAttemptContextEvent:t,logContextEvent:n})=>{let a=(0,d.y1)();n({...t,aux_data:{...t?.aux_data,upsell_reason:t?.aux_data?.upsell_reason??a.getItem(s.LU),upsell_view_count:a.getItem(s.We)??0,is_ui_unification:!0},event_type:e}),7536===e&&a.setItem(s.We,0)},g=({container:e,error:t,isAutologin:n=!1,loginAttemptContextEvent:a,loginType:o,logContextEvent:i,trackConversion:r,trackLogin:s,trigger:c="other"})=>{p({eventType:7535,loginAttemptContextEvent:a,logContextEvent:i}),r({action:n?"autologin":"login",event:"fail",trigger:c,type:o}),s({event:"login_api_call_failure",provider:o}),t&&(({container:e,error:t,loginType:n})=>{let a=(0,l.A)(t,"http_status")??(0,l.A)(t,"httpStatus"),o=429===a?429:(0,l.A)(t,"api_error_code"),i="number"==typeof o&&u.cY.has(o)?u.cY.get(o):o;(0,_.PM)(`unauth_web_client_login_api_error.${String(i??"unknown")}.${e??"unknown_container"}.${n}`,{apiErrorCode:o,container:e,errorDescription:i,httpStatus:a,message:(0,l.A)(t,"message")?.toString()})})({container:e,error:t,loginType:o})};var m=n(764674),w=n(855298),h=n(896050),f=n(796264),b=n(121703),y=n(469078);n(854255);var v=n(279358),k=n(795015),A=n(570959),x=n(874359),S=n(601233),L=n(235569),E=n(116713),P=n(658991),I=n(718829),j=n(372193),C=n(763863),T=n(860055),O=n(629087),M=n(144095);let R=({isAutologin:e,url:t,loginType:n})=>{let s=(0,b.A)(),{appTypeDetailed:l,experimentsClient:u}=(0,E.jS)(),d=(0,w.A)(),R=(0,C.A)(),G=(0,h.YG)(),N=(0,T.qJ)(),U=(0,k.A)(),{arkoseContext:$,getBotDetectionTokens:F,isBotDetectionChallengeRequired:z}=(0,o.K)()??{},W=(0,i.wX)(),[D,B]=(0,a.useState)(!1),[V,K]=(0,a.useState)(null),H=(0,M.AJ)()??"unspecified_handler_id",q=(0,a.useMemo)(()=>(0,r.A)(s),[s]),J=(0,a.useCallback)(({container:e,error:t,loginAttemptContextEvent:a,trigger:o,isAutologinAttempt:i})=>{let r=t??q;g({isAutologin:i,logContextEvent:d,trackConversion:R,trackLogin:_.XB,loginAttemptContextEvent:a,trigger:o,loginType:n,container:e,error:r}),K(r),"object"==typeof r&&null!==r&&r.data&&("view_component"in r.data||"phone_number_end"in r.data)&&W?.setError(r)},[q,W,d,n,R]);return{loginWrapper:(0,a.useCallback)(a=>async({autologin:o,handler:i="unspecified_handler",loggingOptions:r,...s})=>{let{loggingData:w={},loginAttemptContextEvent:h}=r??{},{container:b="unspecified_container",component:k="unspecified",trigger:E="other"}=w,C={...s,referrer:(0,O.w)(),visited_pages_before_login:JSON.stringify(G)||void 0,ui_component:`${b}.${k}`,web_handler:`${i}_${H}`},T=o??e;u.flush(),y.A.pause(!1),B(!0),K(null),W?.setError(null),(({isAutologin:e=!1,loginAttemptContextEvent:t,loginType:n,logContextEvent:a,trackConversion:o,trackLogin:i,trigger:r="other"})=>{p({eventType:7534,loginAttemptContextEvent:t,logContextEvent:a}),o({action:e?"autologin":"login",event:"attempt",trigger:r,type:n}),i({event:"login_api_call_start",provider:n})})({isAutologin:T,logContextEvent:d,trackConversion:R,trackLogin:_.XB,loginAttemptContextEvent:h,trigger:E,loginType:n}),(({event:e,isAutologin:t,tags:n})=>{(0,m.GV)(`client.events.login.${t?"auto":"manual"}.${e}`,{sampleRate:1,tags:n})})({event:"attempt",isAutologin:T,tags:{app:l,source:t}});try{if(await z?.({source:f.D1.LOGIN,action:N?L.gm:L.pW,authType:n}))return g({isAutologin:T,logContextEvent:d,trackConversion:R,trackLogin:_.XB,loginAttemptContextEvent:h,trigger:E,loginType:n,container:b}),Promise.reject({isBotDetectionChallengeRequired:!0});let e=F?.();e?.arkoseSessionToken&&(C.arkose_session_token=e.arkoseSessionToken),e?.recaptchaV3Token&&(C.token=e.recaptchaV3Token);let t=await a(C),o=t.resource_response?.client_context;(({clientContext:e={},isAutologin:t=!1,isDesktop:n=!1,loginAttemptContextEvent:a,loginType:o,logContextEvent:i,trackConversion:r,trackLogin:s,trigger:l="other"})=>{(0,c.A)({country:e?.country,countryFromHostName:e?.country_from_hostname,countryFromIp:e?.country_from_ip,regionFromIp:e?.region_from_ip,deviceType:n?"Desktop":"Mobile",eventCategory:"Logins"}),p({eventType:7536,loginAttemptContextEvent:a,logContextEvent:i}),r({action:t?"autologin":"login",event:"success",trigger:l,type:o}),s({event:"login_api_call_success",provider:o})})({isAutologin:T,logContextEvent:d,trackConversion:R,trackLogin:_.XB,loginAttemptContextEvent:h,trigger:E,loginType:n,isDesktop:N,clientContext:o}),(0,A.cn)(n),u.checkExperiment("lop_unauth_to_auth_exp_decache").anyEnabled&&(0,S.A)({resourceResponse:t,experimentsClient:u,caller:"useLoginWrapper"});let i=(0,v.A)(t);U({userId:i,caller:"useLoginWrapper"}),(0,x.lS)();let r=u.checkExperiment("web_unauth_only_sw",{dangerouslySkipActivation:!0}).anyEnabled,s=u.checkExperiment("mweb_unauth_only_sw",{dangerouslySkipActivation:!0}).anyEnabled;return r?await (0,I.A)("login_unauth_only_sw"):s?await (0,j.A)():u.checkExperiment("web_install_sw_on_unauth_landing",{dangerouslySkipActivation:!0}).anyEnabled||await (0,I.A)("login"),"username_or_email"in C&&A.Ay.storeLoginCredentialsToBrowser({username_or_email:C.username_or_email,password:C.password}),t}catch(e){throw J({error:(e instanceof P.A,e),loginAttemptContextEvent:h,trigger:E,container:b,isAutologinAttempt:T}),await $?.refreshDataExchangeBlob?.(),e}finally{B(!1)}},[z,u,U,H,J,e,N,d,n,$,R,G]),isLoading:D,error:V}}},448761(e,t,n){var a=n(444385),o=n(859471),i=n(510384),r=n(917363),s=n(301591),l=n(258354),u=n(974784),c=n(121703),d=n(562615);n.d(t,{},{A:()=>{(0,o.useEffect)(()=>{(0,a.A)("SignupWelcomeLoading","/app/packages/desktopLoginModal/SignupWelcomeLoading.tsx")},[]);let e=(0,c.A)();return(0,d.jsx)(i.A,{alignItems:"center",display:"flex",height:"100%",justifyContent:"center",position:"absolute",width:"100%",children:(0,d.jsxs)(i.A,{color:"default",height:600,minWidth:"500px",rounding:200,width:"30%",children:[(0,d.jsxs)(i.A,{alignItems:"center",direction:"column",display:"flex",height:"99%",justifyContent:"center",padding:12,children:[(0,d.jsx)(i.A,{alignItems:"center",color:"primary",display:"flex",height:60,justifyContent:"center",marginBottom:4,rounding:"circle",width:60,children:(0,d.jsx)(r.A,{accessibilityLabel:e.bt("Loading state for Google one-tap registration", "Loading state for google one tap registration", " - ", undefined, true),color:"inverse",icon:"pin",size:"28"})}),(0,d.jsx)(i.A,{dangerouslySetInlineStyle:{__style:{"text-align":"center"}},paddingY:5,children:(0,d.jsx)(s.A,{children:e.bt("Welcome to Pinterest!", "Welcome to Pinterest!", "Welcome to Pinterest!", undefined, true)})}),(0,d.jsx)(l.A,{align:"center",overflow:"normal",size:"400",children:e.bt("Your answers to the next questions will help us find the right ideas for you", "Your answers to the next questions will help us find the right ideas for you", "loading state description while waiting for google one tap registration to complete", undefined, true)})]}),(0,d.jsx)(i.A,{width:"100%",children:(0,d.jsx)(u.A,{duration:6e3,finalProgress:95,shape:"rounded"})})]})})}})},920964(e,t,n){var a=n(859471),o=n(198666);let i=(0,a.createContext)(null),{Provider:r,get:s}=(0,o.A)("DesktopCoreLogin");n.d(t,{},{FE:i,Mm:s,Z0:r,fF:()=>(0,a.use)(i)})},689718(e,t,n){var a=n(121703),o=n(63612);let i=new Set;n.d(t,{},{Q:e=>{i.forEach(t=>t(e))},h:e=>{let t=(0,a.A)();(0,o.A)(()=>{let n=n=>{e(n||t.bt("Unknown error", "Unknown Error", "unauth.error.modal.unknown", undefined, true))};return i.add(n),()=>{i.delete(n)}})}})},680774(e,t,n){var a=n(764674);n.d(t,{},{A:(e,t)=>(0,a.GV)(`pinner_conversion.upsell.dweb_signup_modal.${e}`,{flushImmediate:!0,sampleRate:1,tags:t})})},889891(e,t,n){n.d(t,{hD:()=>f,uH:()=>b,d2:()=>_,EV:()=>m,sc:()=>p,tg:()=>w});var a=n(128002);let o=(0,a.Ay)("unauth_login_modal_nav",{annotateExperiments:["unauth_dweb_login_modal_pwt_test"],suppressOnPopNavigation:!0}),i=(0,a.Ay)("unauth_login_modal",{annotateExperiments:["unauth_dweb_login_modal_pwt_test"],suppressOnPopNavigation:!0}),r=(0,a.Ay)("unauth_signup_modal_nav",{annotateExperiments:["unauth_mweb_signup_modal_pwt_test","unauth_dweb_signup_modal_pwt_test"],suppressOnPopNavigation:!0}),s=(0,a.Ay)("unauth_signup_modal",{annotateExperiments:["unauth_mweb_signup_modal_pwt_test","unauth_dweb_signup_modal_pwt_test"],suppressOnPopNavigation:!0});var l=n(365240);let u={"www/index.js":"homepage","www/pin/[id].js":"closeup","www/pin/[id]/sent.js":"closeup","www/pin/[id]/visual-search.js":"closeup","www/search.js":"search","www/search/[scope].js":"search","www/[username]/[slug].js":"board","www/[username].js":"profile","www/[username]/_boards.js":"profile","www/[username]/_created.js":"profile","www/[username]/_saved.js":"profile","www/[username]/_pins.js":"profile","www/[username]/_profile.js":"profile"},c=e=>e&&u[e]||"other",d=(e,t)=>n=>{let a=e();switch(n.type){case"triggered":for(let[e,o]of(a.start({startTime:t(n)}),a.annotate("modal_triggered"),a.binaryAnnotate("nav_to_trigger_ms",Math.max(0,Math.round(n.triggerTime)),"I32"),Object.entries(n.annotations)))void 0!==o&&a.binaryAnnotate(e,o,"STRING");break;case"pageContentsRenderStart":a.annotate("page_contents_render_start");break;case"rendered":a.annotate("modal_rendered");break;case"buttonsInteractive":a.annotate("buttons_interactive"),a.stop(n.rafTimestamp)}},_=d(function(){return i},e=>e.triggerTime),p=d(function(){return s},e=>e.triggerTime),g=e=>t=>{let n=e();switch(t.type){case"navStarted":n.start({startTime:0}),n.annotate("page_mounted");break;case"navPageRecorded":n.annotate("nav_page_recorded");break;case"triggered":for(let[e,a]of(n.annotate("modal_triggered"),n.binaryAnnotate("nav_to_trigger_ms",Math.max(0,Math.round(t.triggerTime)),"I32"),Object.entries(t.annotations)))void 0!==a&&n.binaryAnnotate(e,a,"STRING");break;case"modalChunkLoaded":n.annotate("modal_chunk_loaded");break;case"signupFormMounted":n.annotate("signup_form_mounted");break;case"arkoseSdkLoading":n.annotate("arkose_sdk_loading");break;case"arkoseSdkLoaded":n.annotate("arkose_sdk_loaded");break;case"pageContentsRenderStart":n.annotate("page_contents_render_start");break;case"rendered":n.annotate("modal_rendered");break;case"buttonsInteractive":n.annotate("buttons_interactive"),n.stop(t.rafTimestamp);break;case"abort":n.abort("modal_not_triggered")}},m=g(function(){return o}),w=g(function(){return r}),h=()=>"u">typeof performance&&"function"==typeof performance.now?performance.now():0,f=({store:e,flowType:t,track:n,trackNav:a})=>{let o=e.getState().upsell?.modal?.isShown===!0;return e.subscribe(()=>{let i=e.getState().upsell?.modal,r=i?.isShown===!0;if(r&&!o&&i.displayProps&&i.displayProps.signupFlow.type===t){let e,t={type:"triggered",triggerTime:h(),annotations:(e=i.displayProps,{surface:"dweb",page_type:c((0,l.q)()),signup_flow_type:e.signupFlow.type,container:e.container||void 0,reason:e.reason||void 0,source:e.source||void 0,attribution_label:e.attributionLabel||void 0})};n(t),a&&"UPSELL_LOGIN_OR_SIGNUP"===i.displayProps.reason&&a(t)}o=r})},b=({store:e,track:t,trackNav:n})=>{let a=e.getState().upsell?.mWebSignupModal?.modal?.isShown===!0;return e.subscribe(()=>{let o=e.getState().upsell?.mWebSignupModal?.modal,i=o?.isShown===!0;if(i&&!a&&o.displayProps?.trigger&&o.displayProps?.headingType){let e,a={type:"triggered",triggerTime:h(),annotations:(e={headingType:o.displayProps.headingType,trigger:o.displayProps.trigger},{surface:"mweb",page_type:c((0,l.q)()),heading_type:e.headingType,trigger_reason:e.trigger.reason||void 0,attribution_label:e.trigger.attributionLabel||void 0})};t(a),n&&(n({type:"navStarted"}),n(a))}a=i})}},203889(e,t,n){var a=n(859471),o=n(468905),i=n(57424),r=n(332724),s=n(466623),l=n(896050),u=n(581885),c=n(796264),d=n(279358),_=n(795015),p=n(383478),g=n(355769),m=n(570959),w=n(874359),h=n(601233),f=n(783947),b=n(518687),y=n(772163),v=n(235569),k=n(718829),A=n(497526),x=n(5013),S=n(763863),L=n(629087),E=n(365240),P=n(764674);function I(){let e=(0,g.KA)(),t=(0,b.A)(),{logContextEvent:n}=(0,s.o)(),I=(0,S.A)(),j=(0,f.A)(),C=(0,_.A)(),T=(0,l.YG)(),{arkoseContext:O,getBotDetectionTokens:M,isBotDetectionChallengeRequired:R}=(0,i.K)()??{};return(0,a.useCallback)(async({creds:a,isAccountSwitch:i,loggingOptions:{loggingData:s={},loginAttemptContextEvent:l},recaptchaV2Token:_})=>{t();let g=!!(a.facebook_autologin||a.autologin),f=(0,m.m)(a),b=e=>{let t=a.google_open_id_token?"google":"facebook";g&&(0,x.OW)({event:e,provider:t})},S=e=>{g||(0,x.XB)({event:e,provider:(0,m.Ds)(a)})},G=e=>{n({...l,event_type:e,aux_data:{...l.aux_data,upsell_reason:l.aux_data?.upsell_reason||(g?"autologin":(0,A.y1)().getItem(r.LU)),upsell_view_count:(0,A.y1)().getItem(r.We)??0}}),7536===e&&((0,m.cn)((0,m.Ds)(a)),(0,A.y1)().setItem(r.We,0))};if(G(7534),I({action:g?"autologin":"login",event:"attempt",trigger:s.trigger,type:f}),b("login_api_call_start"),S("login_api_call_start"),await R?.({source:c.D1.LOGIN,action:v.gm,authType:f}))return Promise.reject({isBotDetectionChallengeRequired:!0});let N=s?.component??"unspecified",U=s?.container??"unspecified_container",$=`${U}.${N}`,F=(0,L.w)(),z=7===e.appType?7:5,W=M?.();return o.A.create("UserSessionResource",{...a,...F?{referrer:F}:Object.freeze({}),get_user:!0,app_type_from_client:z,visited_pages_before_login:JSON.stringify(T)||null,...W,recaptchaV2Token:_,ui_component:$,handler:(0,E.q)()}).callCreate({showError:!1,async:!0}).then(e=>{let{country:t,country_from_hostname:n,country_from_ip:o,region_from_ip:i}=e.client_context||Object.freeze({});if(e.auxData?.x_pinterest_sli_endpoint_name==="v3_login_mfa_resend")return Promise.resolve(e);(e=>{let t="referrer_unknown";try{let e=document.referrer;t=e?e.indexOf("/t.co/")>-1?"twitter":e.indexOf("google.")>-1?"google":e.indexOf("bing.")>-1?"bing":e.indexOf("facebook.")>-1?"facebook":"other":"direct"}catch{}let n=s===Object(s)?s.container:"container_unknown";(0,x.PM)("login.referrer."+t+"."+f),(0,x.PM)("login.container."+String(n)+"."+f),(0,x.PM)("login.type."+f);let o=f||"method_unknown",i=s.page||"page_unknown";a.facebook_autologin?((0,x.PM)("web_autologin_facebook"),(0,x.PM)("new_web_autologin_facebook",{page:i,referrer:t,container:n})):((0,x.PM)(`web_login.${o}.success.${i}.${String(n)}.${t}.tier1`),(0,P.GV)(`web_login.${o}.success.${i}.${String(n)}.${t}.tier1`),(0,x.PM)(`new_web_login.${o}.success`,{page:i,referrer:t,container:n})),(0,y.A)({country:e?.country,countryFromHostName:e?.countryFromHostName,countryFromIp:e?.countryFromIp,regionFromIp:e?.regionFromIp,deviceType:"Desktop",eventCategory:"Logins"}),G(7536),I({action:g?"autologin":"login",event:"success",trigger:s&&s.trigger,type:f})})({country:t,countryFromHostName:n,countryFromIp:o,regionFromIp:i}),b("login_api_call_success"),S("login_api_call_success"),(0,u.q)(!1),j.checkExperiment("lop_unauth_to_auth_exp_decache").anyEnabled&&(0,h.A)({resourceResponse:e,experimentsClient:j,caller:"useDesktopLogin"}),C({userId:(0,d.A)(e),caller:"useDesktopLogin"}),(0,w.lS)();let r=j.checkExperiment("web_install_sw_on_unauth_landing",{dangerouslySkipActivation:!0}).anyEnabled;return j.checkExperiment("web_unauth_only_sw",{dangerouslySkipActivation:!0}).anyEnabled?(0,k.A)("login_unauth_only_sw").then(()=>e):r?Promise.resolve(e):(0,k.A)("login").then(()=>e)},async e=>((({error:e})=>{if(!e)return;let t=429===e.http_status?429:e.api_error_code,n=t;t&&p.cY.has(t)&&(n=p.cY.get(t));let{container:a,trigger:o}=s;if((0,x.PM)(`unauth_web_client_login_api_error.${String(n)}.${a||"unknow_container"}.${f}`,{apiErrorCode:t,container:a,errorDescription:n,httpStatus:e.http_status,message:e.message?.toString()}),9===t){let e=j.checkExperiment("dweb_unauth_login_modal_redesign",{dangerouslySkipActivation:!0}).group;e&&(0,P.GV)("dweb_login_redesign.login_blocked",{tags:{experiment_group:e,container:a||"unknown",method:f}})}G(7535),I({action:g?"autologin":"login",event:"fail",trigger:o,type:f})})({error:e}),b("login_api_call_failure"),S("login_api_call_failure"),await O?.refreshDataExchangeBlob?.(),Promise.reject(e)))},[t,I,n,e.appType,T,C,j,R,O])}n.d(t,{A:()=>I})},32731(e,t,n){var a=n(859471),o=n(773920),i=n(132864),r=n(896050),s=n(680774),l=n(504487),u=n(557167),c=n(5013),d=n(579104),_=n(893702),p=n(142563),g=n(732716),m=n(756615),w=n(114467),h=n(63612),f=n(186702);let b=e=>{switch(e){case"todayArticleFeed":return{eligible:!0,container:"todayArticleFeed"};case"todayTab":return{eligible:!0,container:"todayTab"};default:return{eligible:!1}}};n.d(t,{},{A:({pageType:e})=>{let t,n=(0,p.vp)();t=n?{modal:n}:{modal:{isShown:!1}};let y=(0,_.A)(),{loginForMore:v}=(0,f.x)(),k=(0,r.$5)(),A=Date.now(),x=k.filter(e=>A-e.ts<=i.tg).length,S=(0,o.Zp)(),{trackConversionUpsellForContext:L}=(0,d.m)(),E=({shouldDoSideEffects:t})=>{t&&v&&b(e).eligible&&v.setVisible(!1),(0,s.A)("dispatch_dismiss",{shouldDoSideEffects:t}),y((0,g.M)())},P=e=>{y((0,g.$B)(e))},I=!!v?.visible,j=(0,a.useRef)(I);return(0,a.useEffect)(()=>{if(I!==j.current){j.current=I;let t=b(e);t.eligible&&(I?P({signupFlow:{type:"login"},attributionLabel:"loginForMoreIsVisible",container:t.container,reason:"UPSELL_LOGIN_OR_SIGNUP"}):E({shouldDoSideEffects:!0}))}}),(0,h.A)(()=>{(0,c.PM)(`unauth_web.unauth_page_wrapper.${e}.mounted.is_mobile_false`),"p100"===(0,w.A)(window.location.search).utm_source&&(0,l.T)()}),{hideDesktopSignupModal:E,pinImageClickHandler:({event:e,pinId:t,seoUrl:n,linkTarget:a,componentType:o,viewParameter:i})=>{e&&e.preventDefault(),(0,l.j)()||y((0,g.KP)(t,n??void 0,o,i??void 0));let r=(0,m.A)((0,u.Gw)({pinId:t,seoUrl:n}),{});if("duploClientNav"===a)S(r);else{let e=window.open(r,"_blank");e?.focus()}},pinLinkClickHandler:()=>{(0,l.j)()||y((0,g.J3)(x+1))},modalOpened:!!t?.modal?.isShown,showDesktopSignupModal:P,signupModalState:t,showGoogleOneTapTriggeredModal:e=>{switch(e.type){case"CLICK_LOGIN_BUTTON":P({signupFlow:{type:"login"},attributionLabel:"tap_googleOneTap_login",source:"login",container:"google_one_tap_modal",reason:"CLICK_LOGIN_OR_SIGNUP"});break;case"LOGIN_ERROR":P({signupFlow:{type:"login"},source:"login",reason:"CLICK_LOGIN_OR_SIGNUP",attributionLabel:"tap_googleOneTap_loginError"});break;case"MFA":P({signupFlow:{type:"loginMfa",creds:{google_open_id_token:e.mfaGoogleOpenId}},reason:"CLICK_LOGIN_OR_SIGNUP",attributionLabel:"tap_googleOneTap_mfa"});break;case"GDPR_REQUIRES_AGE":P({signupFlow:{type:"socialSignupWithAge",registrationCredentials:e.socialRegistrationCredentials},reason:"CLICK_LOGIN_OR_SIGNUP",attributionLabel:"tap_googleOneTap_gdprRequiresAge"})}},trackConversionUpsellForContext:L}}})},282757(e,t,n){var a=n(391555),o=n(657104),i=n(587334);let r=new a.K([o.rj,i.A]),s=new a.K([r]);n.d(t,{},{G:r,S:s})},277494(e,t,n){var a=n(605054);let o=`
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
nav,
section,
ul {
  display: block;
}

audio,
canvas,
video {
  display: inline-block;
}

audio:not([controls]) {
  display: none;
}

html {
  font-size: 100%;
  text-size-adjust: none;
}

a:hover,
a:active {
  outline: 0;
}

sub,
sup {
  position: relative;
  font-size: 75%;
  line-height: 0;
  vertical-align: baseline;
}
sup {
  top: -0.5em;
}
sub {
  bottom: -0.25em;
}

img {
  max-width: 100%;
  width: auto;
  height: auto;

  vertical-align: middle;
  border: 0;
  -ms-interpolation-mode: bicubic;
}

#map_canvas img {
  max-width: none;
}

fieldset {
  border: 0;
  margin: 0;
  padding: 0;
}

button,
input,
select,
textarea {
  font-size: 100%;
  margin: 0;
  vertical-align: middle;
}
button,
input {
  overflow: visible;
  line-height: normal;
}
button::-moz-focus-inner,
input::-moz-focus-inner {
  padding: 0;
  border: 0;
}
button,
input[type='button'],
input[type='reset'],
input[type='submit'] {
  cursor: pointer;
  -webkit-appearance: button;
}
textarea {
  overflow: auto;
  vertical-align: top;
}
body {
  margin: 0;
}
h1, h2, h3, h4, h5, h6 {
  margin: 0;
}
figure {
  margin: 0;
}`,i=`
html {
  background-color: #fff;
}

html, body {
  font-family: ${a.A};
  color: rgb(33, 25, 34);
  font-size: 12px;
  height: 100%;
}

body {
  position: relative;
  overflow-y: overlay;
  overflow-x: hidden;
}

input::-ms-clear {
  display: none;
}

ul {
  margin: 0;
  padding: 0;
}

ul li {
  list-style: none;
  padding: 0;
}

button, input, select, textarea {
  font-family: ${a.A};
  font-size: 100%;
  vertical-align: middle;
  margin: 0px;
}

.SkipToContent {
  display: none;
}
`;n.d(t,{},{A:o+i})},504487(e,t,n){var a=n(468113),o=n(581885),i=n(181279);n.d(t,{},{T:()=>{(0,i.V2)().setItem(a.E7,"OPEN_UNAUTH")},j:()=>(0,o.U)()||"OPEN_UNAUTH"===(0,i.V2)().getItem(a.E7)})},581885(e,t,n){var a=n(497526);n.d(t,{},{U:()=>!!a.Ay.getItem("uoiou"),q:e=>{a.Ay.setItem("uoiou",!!e)}})},536732(e,t,n){var a=n(451621),o=n(429992);n.d(t,{},{A:(e,t,n)=>{let i;(0,o.WW)({...(0,o.WE)(),[e.id]:((i={id:e.id,username:e.username,email:e.email,fullName:e.fullName||e.full_name,imageMediumUrl:e.imageMediumUrl||e.image_medium_url,imageLargeUrl:e.imageLargeUrl||e.image_large_url}).fullName&&i.imageMediumUrl&&i.imageLargeUrl||(0,a.A)("utils.incomplete_user_values"),e.partner?.is_create)?{...i,partner:{is_create:!0}}:i}),t&&n&&(0,a.A)("new_account_add_success",{method:t,user_added:e.id},n)}})},451621(e,t,n){var a=n(679902),o=n(429992),i=n(5013);let r="web_account_switcher";n.d(t,{},{A:(e,t,n)=>{let s=(0,o.mg)();if(!s){let e;e=(0,a.A)(),(0,i.fu)(`${r}.utils.group_created`,{group_id:e,group_count:(0,o.c1)()}),s=e,(0,o.WU)(s)}let l={group_count:(0,o.c1)()},u="";n&&(u="account_switcher_modal"===n?"modal.":"flyout."),(0,i.fu)(`${r}.${u}${e}`,{...t,...l})}})},355769(e,t,n){let{Provider:a,get:o}=(0,n(198666).A)("AuthenticationContext");function i(){return o().loginContext}function r(){return o().logout}n.d(t,{KA:()=>i,Wn:()=>r},{Rg:a})},718829(e,t,n){var a=n(764674);async function o(e){let t=navigator.serviceWorker;if((0,a.GV)("web_service_worker.clear_app_shell",{sampleRate:.1,tags:{source:e||"unknown"}}),t&&window.caches){let t=(await window.caches.keys()).find(e=>e.startsWith("workbox-precaching"));t?((0,a.GV)("web_service_worker.clear_app_shell.precache.exist",{sampleRate:.1,tags:{source:e||"unknown"}}),(await window.caches.open(t)).delete("/sw-shell.html"),(0,a.GV)("web_service_worker.clear_app_shell.delete",{sampleRate:.1,tags:{source:e||"unknown"}})):(0,a.GV)("web_service_worker.clear_app_shell.precache.not_exist",{sampleRate:.1,tags:{source:e}})}}async function i(e){let t=navigator.serviceWorker;if((0,a.GV)("web_service_worker.unregister",{sampleRate:.1,tags:{source:e||"unknown"}}),t&&t.getRegistration)try{let n=await t.getRegistration();n?((0,a.GV)("web_service_worker.unregister.registration.exist",{sampleRate:.1,tags:{source:e||"unknown"}}),await n.unregister(),(0,a.GV)("web_service_worker.unregister.success",{sampleRate:.1,tags:{source:e||"unknown"}}),o(e)):(0,a.GV)("web_service_worker.unregister.registration.not_exist",{sampleRate:.1,tags:{source:e||"unknown"}})}catch(t){(0,a.GV)("web_service_worker.unregister.fail",{sampleRate:.1,tags:{source:e||"unknown"}})}}n.d(t,{A:()=>i})},61693(e,t,n){var a=n(859471);let o="u">typeof window?a.useLayoutEffect:a.useEffect,i="u"<typeof window;function r(e,{defaultValue:t=!1,initializeWithValue:n=!0}={}){let s=e=>i?t:window.matchMedia(e).matches,[l,u]=(0,a.useState)(()=>n?s(e):t);function c(){u(s(e))}return o(()=>{let t=window.matchMedia(e);return c(),"function"==typeof t.addListener?t.addListener(c):"function"==typeof t.addEventListener&&t.addEventListener("change",c),()=>{"function"==typeof t.removeListener?t.removeListener(c):"function"==typeof t.removeEventListener&&t.removeEventListener("change",c)}},[e]),l}n.d(t,{A:()=>r})},957891(e,t,n){var a=n(391555),o=n(273e3);let i=new a.r(5),r=o.Bf;n.d(t,{},{a:i,v:r})},231100(e,t,n){var a=n(859471),o=n(562615);let i=(0,a.createContext)(void 0);function r({children:e}){let[t,n]=(0,a.useState)(!1),s=(0,a.useCallback)(()=>{n(!0)},[]),l=(0,a.useCallback)(()=>{n(!1)},[]),u=(0,a.useMemo)(()=>({showHalfSheetUpsell:t,triggerHalfSheetUpsell:s,dismissHalfSheetUpsell:l}),[t,s,l]);return(0,o.jsx)(i,{value:u,children:e})}i.displayName="PostLoginHalfSheetUpsellContext",n.d(t,{a:()=>r},{A:i})},194816(e,t,n){var a=n(444385),o=n(859471),i=n(773920),r=n(274956),s=n(52710),l=n(783947),u=n(116713),c=n(475051),d=n(776445),_=n(114467),p=n(860055),g=n(562615);let m="UnauthMobileSocialBoardLandingPageContext",w="UnauthDesktopSocialBoardLandingPageContext";function h(e,t){return t?{inviterAvatarUrl:e.image_medium_url||"",inviterName:e.full_name||e.first_name||"",inviterFirstName:e.first_name||"",showDefaultUpsell:!0}:null}function f(e,t){return{experimentGroup:e,isEnabled:t}}let b=(0,o.createContext)({key:"",data:null});n.d(t,{},{Ap:e=>{if(e&&e.key===w&&e.data)return e.data},XM:()=>{let e=(0,o.use)(b);return e.key===m?e:null},f2:()=>{let e=(0,o.use)(b);return e.key===w?e:null},g$:({children:e})=>{(0,o.useEffect)(()=>{(0,a.A)("SocialBoardLandingPageContext","/app/www/lib/SocialBoardLandingPageContext.tsx")},[]);let t=(0,i.zy)(),{isSocialBot:n,isBot:y}=(0,u._8)(),v=(0,r.A)(),k=v&&v.isAuth,A=(0,p.qJ)(),{checkExperiment:x}=(0,l.A)(),S=(0,o.useMemo)(()=>(0,s.iK)(t)&&(0,_.A)(t.search).invite_code||"",[t]),L=!k&&!A,E=!k&&A,P=(0,o.useMemo)(()=>!y&&!n&&L&&S?x("ce_mweb_blp_blocking_upsell"):{anyEnabled:!1,group:void 0},[y,n,L,S,x]),I=(0,o.useMemo)(()=>!y&&!n&&E&&S?x("ce_dweb_blp_blocking_upsell"):{anyEnabled:!1,group:void 0},[y,n,E,S,x]),j=(0,o.useMemo)(()=>!!S&&!y&&!n&&(L?P.anyEnabled:!!E&&I.anyEnabled),[S,y,n,L,E,P.anyEnabled,I.anyEnabled]),C=(0,c.A)(S&&j?{url:"/v3/invite_code/{invite_code}/",params:{invite_code:S,fields:d.f}}:null),T=C.isLoaded?C.data:null,O=(0,o.useMemo)(()=>{if(!T||!j||!T.sender)return{key:"",data:null};let e=T.sender,t=P.group;if(L&&t){let n=P.anyEnabled,a=h(e,n);return{key:m,data:{inviter:e,upsellData:a,experimentData:f(t,n)}}}let n=I.group;if(E&&n){let t=I.anyEnabled,a=h(e,t);return{key:w,data:{inviter:e,upsellData:a,experimentData:f(n,t)}}}return{key:"",data:null}},[T,L,E,j,P.group,P.anyEnabled,I.group,I.anyEnabled]);return(0,g.jsx)(b,{value:O,children:e})}})},149081(e,t,n){var a=n(734623);let o=Object.freeze({"/:username":"profile","/:username/:slug/:section_slug":"board","/:username/:slug":"board","/csrf_error":"csrfError","/email_verification_error":"emailVerificationError","/email/remove":"emailRemove","/email/subscription":"emailSubscription","/answers/:questionTerm/:topic_id":"answers","/ideas":"ideasRoot","/ideas/:interest/:id":"ideasHub","/invited":"invited","/password/reset":"passwordReset","/pin/:id":"pin","/pin/:id/feedback":"pinFeedBack","/pin/:id/sent":"pinFeedBack","/pin/:id/visual-search":"flashlight","/pin/create/:method":"pinBookmarklet","/pw/:username":"resetPasswordUsername","/panic/":"panic","/search/:scope":"search","/shopping":"shoppingRoot","/shopping/:category/:id":"shoppingCategory","/today":"todayTab","/today/:term/:title/:articleId":"todayArticleFeed","/today/popular/:interest/:interestId":"todayArticleInterestFeed","/tv":"LiveSessionEvent","/tv/:pin_id":"liveSessionCloseup","/unlink":"unlinkAccount","/videos":"videosRoot","/videos/:category/:id":"videosCategory"});n.d(t,{},{A:()=>o[(0,a.A)().replace(/\/$/,"")]||"unknown"})},657104(e,t,n){let a=new(n(391555)).r(1e4);n.d(t,{},{Gi:"related_interests_module",TZ:"seasonal_interests_module",V6:"related_searches_module",aT:"recommended_boards_module",rj:a})},587334(e,t,n){let a=n(957891).v;n.d(t,{},{A:a})},734623(e,t,n){var a=n(773920);function o(){let e=(0,a.g)(),t=(0,a.zy)(),n=Object.entries(e).reduce((e,[t,n])=>(n&&(e[n]=t),e),{});return t.pathname.split("/").map(e=>n[e]?`:${n[e]}`:e).join("/")}n.d(t,{A:()=>o})}}]);
//# sourceMappingURL=https://sm.pinimg.com/webapp/3766.en_GB-fcadd1ef74159fc4.mjs.map