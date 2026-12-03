import{t as h}from"./storyArgs-VP07hJqQ.js";import{r as m,j as e}from"./iframe-7-wv0Y_I.js";import{N as v}from"./News-8RSFd1-x.js";import"./NewsRow-VAr5HR4R.js";import"./NewsMore-B1q4jRzt.js";import"./NewsPill-BxBxAoWp.js";import"./index-Bzw9eapr.js";import{S as x}from"./SiteHeader-ByPKXf3x.js";import{F as T}from"./Format-DnPQRWz3.js";import{G as w}from"./GroupStage-w9uoTKpY.js";import{T as j}from"./TourHeader-Bs1CAc9O.js";import{H as E}from"./HeroStats-Hnta-oBW.js";import{P as _}from"./Participants-Cz7xQXWj.js";import{P as y}from"./Positions-CfFQKtAW.js";import{T as I}from"./state-CEC3NBVu.js";import"./WidgetStatus-DvUgRq8K.js";import"./Button-Cfw35Ac8.js";import"./Icon-DkeCo-Ek.js";import"./EmptyState-Bub_iy39.js";import"./Skeleton-BkeAS_Z0.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-BNKGYOu3.js";import"./Segment-Cqq1orQV.js";import"./WidgetDock-D0Gag2Ra.js";import"./db-C0JPCiI4.js";import"./data-Ci0nZWky.js";import"./EntityTag-DpYA8VGo.js";import"./Avatar-BnAgjjFf.js";import"./TierTag-KbNWy6yZ.js";import"./SearchField-BmfspQEv.js";import"./data-BBGomvQF.js";import"./Wallet-Cr3WUsyZ.js";import"./Points-DOcLgml5.js";import"./tour-D2y84aCP.js";import"./format-foynSphd.js";import"./HeroIcon-xIuQQCOL.js";import"./Position-ND6WFt-C.js";import"./heroes-B2nRBXZG.js";import"./Flag-zLf8aNPr.js";import"./teams-Cv1vkDPB.js";import"./PosIcon-Cq5iFcXm.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
