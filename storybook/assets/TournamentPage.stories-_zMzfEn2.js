import{t as h}from"./storyArgs-BRRmXGUC.js";import{r as m,j as e}from"./iframe-BXr4R8OR.js";import{N as v}from"./News-BMVU1xHe.js";import"./NewsRow-Bw3brqz7.js";import"./NewsMore-jz7id9VL.js";import"./NewsPill-BWn7ExaX.js";import"./index-CdqiQb1C.js";import{S as x}from"./SiteHeader-PN6PAsIW.js";import{F as T}from"./Format-Cql5HiKY.js";import{G as w}from"./GroupStage-CecUarVK.js";import{T as j}from"./TourHeader-B0qXF3nU.js";import{H as E}from"./HeroStats-9Mhj4lcm.js";import{P as _}from"./Participants-CxIzQFZK.js";import{P as y}from"./Positions-Dv5bG0Ji.js";import{T as I}from"./state-CLLdQTgR.js";import"./WidgetStatus-DkX4K8c_.js";import"./Button-DPw_3G_3.js";import"./Icon-DlGiVyf9.js";import"./EmptyState-CPUy90oF.js";import"./Skeleton-DCpLQ7bR.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-CyBvPwfy.js";import"./Segment-CAo6lrVF.js";import"./WidgetDock-CbwSEqwM.js";import"./db-C0JPCiI4.js";import"./data-BFW6UhjA.js";import"./EntityTag-GEvAHhmy.js";import"./TierTag-C3h1Xp7w.js";import"./Avatar-BtJ2Yrmu.js";import"./SearchField-MmFBczKi.js";import"./data-BsQQ_CP2.js";import"./Wallet-snVMnt5e.js";import"./Points-C5pJ0dBA.js";import"./tour-BKp10TPG.js";import"./format-foynSphd.js";import"./HeroIcon-CiopJdRx.js";import"./Position-C2PXXSRf.js";import"./heroes-C9haUPKX.js";import"./Flag-B72mIpEa.js";import"./teams-Cf-bsSed.js";import"./PosIcon-DUmu9mhm.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
 главная колонка — групповой этап, участники, игроки по позициям, статистика героев; справа (340, прилипает) — формат и новости турнира.`,methods:[],displayName:"TournamentPage",props:{tour:{required:!0,tsType:{name:"TourKey"},description:""},who:{required:!0,tsType:{name:"Who"},description:""},viewer:{required:!1,tsType:{name:"Viewer"},description:"",defaultValue:{value:"'in'",computed:!1}}}};const{tour:U,who:N}=h,ge={title:"Сайт/Страницы/Турнир",component:l,parameters:{layout:"fullscreen",viewport:{defaultViewport:"d1440"},docs:{description:{component:"Страница турнира целиком. Состояния — как в песочнице: «Турнир» × «Кто смотрит». Окно — 1440."}}},argTypes:{tour:U,who:N,viewer:{control:"inline-radio",options:["in","guest"],description:"Зритель в шапке сайта: in — вошёл · guest — гость"}}},o={name:"Universe Ep. 7 · Зритель",args:{tour:"ep7",who:"fan"}},s={name:"Universe Ep. 7 · Редактор",args:{tour:"ep7",who:"ed"}},i={name:"TI 2026 · Зритель",args:{tour:"ti",who:"fan"}},a={name:"TI 2026 · Редактор",args:{tour:"ti",who:"ed"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · Зритель',
  args: {
    tour: 'ep7',
    who: 'fan'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · Редактор',
  args: {
    tour: 'ep7',
    who: 'ed'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · Зритель',
  args: {
    tour: 'ti',
    who: 'fan'
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · Редактор',
  args: {
    tour: 'ti',
    who: 'ed'
  }
}`,...a.parameters?.docs?.source}}};const he=["Universe","UniverseEd","TI","TIEd"];export{i as TI,a as TIEd,o as Universe,s as UniverseEd,he as __namedExportsOrder,ge as default};
