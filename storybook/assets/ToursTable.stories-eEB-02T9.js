import{j as a}from"./iframe-7-wv0Y_I.js";import{t as m}from"./data-BlHCS3Yg.js";import{T as i}from"./ToursTable-DSmVseRd.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./index-Bzw9eapr.js";import"./ToursTable-CPS3NrmA.js";import"./Button-Cfw35Ac8.js";import"./Icon-DkeCo-Ek.js";import"./Widget-BNKGYOu3.js";import"./TableFilter-KZ80dcbv.js";import"./Segment-Cqq1orQV.js";import"./Popover-D6ZrPmcz.js";import"./index-C2ZIJRcR.js";import"./demo-DKoBP1Fn.js";import"./Skeleton-BkeAS_Z0.js";import"./WidgetStatus-DvUgRq8K.js";import"./EmptyState-Bub_iy39.js";import"./Table-BNUh-m6z.js";/* empty css              */import"./Cell-BuK3tvcC.js";import"./EntityTag-DpYA8VGo.js";import"./Avatar-BnAgjjFf.js";import"./Flag-zLf8aNPr.js";import"./HeroIcon-xIuQQCOL.js";import"./Position-ND6WFt-C.js";import"./PlayerPhoto-qnPIsky0.js";import"./PosIcon-Cq5iFcXm.js";import"./TeamLogo-DytURf7F.js";import"./Tooltip-CbfvLSzl.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-Ba-YWRLU.js";import"./Row-j3dg6nu9.js";import"./TierTag-KbNWy6yZ.js";const M={title:"Движок/Турниры/Таблица/ToursTable v2",component:i,parameters:{layout:"padded",docs:{description:{component:"Таблица турниров — даты, турнир тегом, стадия, участники, место, призовые; фильтр. На странице «Список турниров» — прошедшие (bare, без фильтра). Данные — снимок базы."}}},decorators:[s=>a.jsx("div",{style:{width:1376},children:a.jsx(s,{})})],args:{rows:m()},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}}},r={name:"Все турниры · с фильтром"},o={name:"Прошедшие · как на странице",args:{rows:m().filter(s=>s.state==="done"),title:"Прошедшие турниры",filter:!1,bare:!0}},t={args:{status:"loading"}},e={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Все турниры · с фильтром'
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Прошедшие · как на странице',
  args: {
    rows: tourRows().filter(t => t.state === 'done'),
    title: 'Прошедшие турниры',
    filter: false,
    bare: true
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...e.parameters?.docs?.source}}};const N=["ВсеТурниры","Прошедшие","Загрузка","Ошибка"];export{N as __namedExportsOrder,M as default,r as ВсеТурниры,t as Загрузка,e as Ошибка,o as Прошедшие};
