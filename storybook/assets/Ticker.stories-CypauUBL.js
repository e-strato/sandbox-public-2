import{t as s}from"./storyArgs-CJYBDl-o.js";import{T as a}from"./Ticker-D5NvbV1C.js";import"./WidgetStatus-sny8bnZR.js";import"./iframe-ClM6T4zh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CdqiQb1C.js";import"./Button-BninOYs4.js";import"./Icon-Dqnku6rc.js";import"./EmptyState-DGb4d6T4.js";import"./Skeleton-Bb1BneZh.js";import"./db-C0JPCiI4.js";import"./format-foynSphd.js";import"./EntityTag-8PQMt7zz.js";import"./state-CLLdQTgR.js";const{tour:m}=s,E={title:"Движок/Турнир/Бегущая строка/Ticker v1",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Бегущая строка матчей турнира — под верхним меню, во всю ширину, текстом (созвон 20.11, 85-24). Навёл — встала. Стоит на странице турнира v5."}}},argTypes:{tour:m}},r={name:"TI 2026 · идёт",args:{tour:"ti"}},e={name:"Universe Ep. 7 · прошёл",args:{tour:"ep7"}},o={name:"Матч — ссылка",args:{tour:"ti",matchHref:t=>"#"+t.id}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const S=["TI","Universe","Ссылки"];export{r as TI,e as Universe,S as __namedExportsOrder,E as default,o as Ссылки};
