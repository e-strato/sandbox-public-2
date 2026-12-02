import{t as h}from"./storyArgs-CJYBDl-o.js";import{r as m,j as e}from"./iframe-ClM6T4zh.js";import{N as v}from"./News-q3w4-7R9.js";import"./NewsRow-mvVLB_5f.js";import"./NewsMore-Ca5zw_CY.js";import"./NewsPill-DxmX-jzC.js";import"./index-CdqiQb1C.js";import{S as x}from"./SiteHeader-DohoSajr.js";import{F as T}from"./Format-C2x04jGO.js";import{G as w}from"./GroupStage-BvBQVKwp.js";import{T as j}from"./TourHeader-fyluUkcj.js";import{H as E}from"./HeroStats-DrV8fpYT.js";import{P as _}from"./Participants-CT4UHQFr.js";import{P as y}from"./Positions-CRjEKQ0m.js";import{T as I}from"./state-CLLdQTgR.js";import"./WidgetStatus-sny8bnZR.js";import"./Button-BninOYs4.js";import"./Icon-Dqnku6rc.js";import"./EmptyState-DGb4d6T4.js";import"./Skeleton-Bb1BneZh.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-ooeVVjAP.js";import"./Segment-BFSfLIP4.js";import"./WidgetDock-cER3xE3A.js";import"./db-C0JPCiI4.js";import"./data-BFW6UhjA.js";import"./EntityTag-8PQMt7zz.js";import"./TierTag-D9v1rFIS.js";import"./Avatar-C-HS_LLP.js";import"./SearchField-DDX_Niui.js";import"./data-BsQQ_CP2.js";import"./Wallet-C0Nq9xSr.js";import"./Points-BR_rDHf1.js";import"./tour-BKp10TPG.js";import"./format-foynSphd.js";import"./HeroIcon-D9iHAoEY.js";import"./Position-DPeOYHLi.js";import"./heroes-C9haUPKX.js";import"./Flag-BH1ZBFLk.js";import"./teams-Cf-bsSed.js";import"./PosIcon-PZDZHq2a.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
