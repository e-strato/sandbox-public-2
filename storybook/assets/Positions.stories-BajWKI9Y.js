import{j as a}from"./iframe-BPJjqHQj.js";import{t as i}from"./storyArgs-BXs7i1T6.js";import{P as p}from"./Positions-BWsKWb0k.js";import"./preload-helper-PPVm8Dsz.js";import"./WidgetStatus-DHW9oZ9z.js";import"./index-Bzw9eapr.js";import"./Button-Dtz-7sqW.js";import"./Icon-jerTkkgW.js";import"./EmptyState-CS83OgE6.js";import"./Skeleton-WQWKlbyz.js";import"./Flag-IJn3tAfl.js";import"./HeroIcon-CeEMPqFV.js";import"./db-C0JPCiI4.js";import"./Position-Btpg_YOy.js";import"./PosIcon-ikXGgmdy.js";import"./Widget-DLQeT7vS.js";import"./teams-Cv1vkDPB.js";import"./state-CEC3NBVu.js";const{tour:m,status:c,onRetry:u}=i,w={title:"Сайт/Турнир/Игроки по позициям/Positions v3",tags:["deprecated"],component:p,parameters:{layout:"fullscreen",docs:{description:{component:"⚠️ Устарело (дирижёр 17.11) → Ядро/Таблица/DataTable v4. Не использовать в новых страницах."}}},decorators:[n=>a.jsx("div",{style:{padding:20},children:a.jsx("div",{style:{width:1016},children:a.jsx(n,{})})})],argTypes:{tour:m,status:c,onRetry:u,pos:{control:"inline-radio",options:[1,2,3,4,5],description:"Позиция при открытии (1–5)"}}},r={name:"Universe Ep. 7",args:{tour:"ep7"}},o={name:"TI 2026",args:{tour:"ti"}},s={name:"TI 2026 · позиция 3",args:{tour:"ti",pos:3}},t={args:{tour:"ti",status:"loading"}},e={args:{tour:"ti",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7',
  args: {
    tour: 'ep7'
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026',
  args: {
    tour: 'ti'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · позиция 3',
  args: {
    tour: 'ti',
    pos: 3
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'loading'
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'error'
  }
}`,...e.parameters?.docs?.source}}};const A=["Universe","TI","Поз3","Загрузка","Ошибка"];export{o as TI,r as Universe,A as __namedExportsOrder,w as default,t as Загрузка,e as Ошибка,s as Поз3};
