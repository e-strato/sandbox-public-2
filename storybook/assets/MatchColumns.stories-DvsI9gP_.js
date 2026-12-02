import{j as a}from"./iframe-BXr4R8OR.js";import{s as m}from"./WidgetStatus-DkX4K8c_.js";import{M as e}from"./MatchColumns-DYyTcGkZ.js";import{a as n}from"./view-tmpftzu3.js";import{n as c}from"./news-BSEK7L95.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CdqiQb1C.js";import"./Button-DPw_3G_3.js";import"./Icon-DlGiVyf9.js";import"./EmptyState-CPUy90oF.js";import"./Skeleton-DCpLQ7bR.js";import"./NewsRow-358nZZ1I.js";import"./TierTag-C3h1Xp7w.js";import"./Title-bIb85u5V.js";import"./db-C0JPCiI4.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <MatchColumns columns={matchColumns(newsData().MM.find(m => m.state === 'live')!)} />
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...o.parameters?.docs?.source}}};const D=["Обычные","Загрузка","Ошибка"];export{D as __namedExportsOrder,S as default,s as Загрузка,r as Обычные,o as Ошибка};
