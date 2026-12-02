import{j as a}from"./iframe-ClM6T4zh.js";import{s as m}from"./WidgetStatus-sny8bnZR.js";import{M as e}from"./MatchColumns-DYGaYPYr.js";import{a as n}from"./view-tmpftzu3.js";import{n as c}from"./news-BSEK7L95.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CdqiQb1C.js";import"./Button-BninOYs4.js";import"./Icon-Dqnku6rc.js";import"./EmptyState-DGb4d6T4.js";import"./Skeleton-Bb1BneZh.js";import"./NewsRow-DA_HtFby.js";import"./TierTag-D9v1rFIS.js";import"./Title-LTTKX3gR.js";import"./db-C0JPCiI4.js";const S={title:"Сайт/Новости/Колонки матча/MatchColumns v1",component:e,decorators:[t=>a.jsx("div",{style:{width:1016},children:a.jsx(t,{})})],args:{columns:[]},argTypes:{columns:{description:"Три колонки «Обе команды · команда · команда»: заголовок с лого, сколько новостей, по 6 свежих"},...m}},r={render:()=>a.jsx(e,{columns:n(c().MM.find(t=>t.state==="live"))})},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
