import{t as s}from"./storyArgs-VP07hJqQ.js";import{T as a}from"./Ticker-DvJyQZU5.js";import"./WidgetStatus-DvUgRq8K.js";import"./iframe-7-wv0Y_I.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./Button-Cfw35Ac8.js";import"./Icon-DkeCo-Ek.js";import"./EmptyState-Bub_iy39.js";import"./Skeleton-BkeAS_Z0.js";import"./db-C0JPCiI4.js";import"./format-foynSphd.js";import"./EntityTag-DpYA8VGo.js";import"./Avatar-BnAgjjFf.js";import"./state-CEC3NBVu.js";const{tour:m}=s,S={title:"Движок/Турнир/Бегущая строка/Ticker v1",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Бегущая строка матчей турнира — под верхним меню, во всю ширину, текстом (созвон 20.11, 85-24). Навёл — встала. Стоит на странице турнира v5."}}},argTypes:{tour:m}},r={name:"TI 2026 · идёт",args:{tour:"ti"}},e={name:"Universe Ep. 7 · прошёл",args:{tour:"ep7"}},o={name:"Матч — ссылка",args:{tour:"ti",matchHref:t=>"#"+t.id}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · идёт',
  args: {
    tour: 'ti'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · прошёл',
  args: {
    tour: 'ep7'
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Матч — ссылка',
  args: {
    tour: 'ti',
    matchHref: m => '#' + m.id
  }
}`,...o.parameters?.docs?.source}}};const h=["TI","Universe","Ссылки"];export{r as TI,e as Universe,h as __namedExportsOrder,S as default,o as Ссылки};
