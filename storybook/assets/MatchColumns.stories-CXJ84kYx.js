import{j as a}from"./iframe-BPJjqHQj.js";import{s as m}from"./WidgetStatus-DHW9oZ9z.js";import{M as e}from"./MatchColumns-CcVSDrLU.js";import{a as n}from"./view-BL_ertbM.js";import{n as c}from"./news-BcTh-sjV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./Button-Dtz-7sqW.js";import"./Icon-jerTkkgW.js";import"./EmptyState-CS83OgE6.js";import"./Skeleton-WQWKlbyz.js";import"./NewsRow-B0E3Ycu-.js";import"./TierTag-CenAnK4j.js";import"./Title-Bqac4vVC.js";import"./db-C0JPCiI4.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
