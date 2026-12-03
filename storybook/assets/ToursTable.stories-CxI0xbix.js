import{j as a}from"./iframe-BPJjqHQj.js";import{t as m}from"./data-BlHCS3Yg.js";import{T as i}from"./ToursTable-D7Y7udtC.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./index-Bzw9eapr.js";import"./ToursTable-Cqr1Yj3v.js";import"./Button-Dtz-7sqW.js";import"./Icon-jerTkkgW.js";import"./Widget-DLQeT7vS.js";import"./TableFilter-Drz3CQRU.js";import"./Segment-CM-CRBYU.js";import"./Popover-PnNSj--H.js";import"./index-BZ4bPWFM.js";import"./demo-ZsCHG0aR.js";import"./Skeleton-WQWKlbyz.js";import"./WidgetStatus-DHW9oZ9z.js";import"./EmptyState-CS83OgE6.js";import"./Table-Yp2fUxCK.js";/* empty css              */import"./Cell-C8p-qXG4.js";import"./EntityTag-DXjjjIuC.js";import"./Avatar-TOVF9drM.js";import"./Flag-IJn3tAfl.js";import"./HeroIcon-CeEMPqFV.js";import"./Position-Btpg_YOy.js";import"./PlayerPhoto-MSysF0E_.js";import"./PosIcon-ikXGgmdy.js";import"./TeamLogo-CABANeOW.js";import"./Tooltip-BKuupZsi.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-BcTTTb20.js";import"./Row-pdmf3K5V.js";import"./TierTag-CenAnK4j.js";const M={title:"Движок/Турниры/Таблица/ToursTable v2",component:i,parameters:{layout:"padded",docs:{description:{component:"Таблица турниров — даты, турнир тегом, стадия, участники, место, призовые; фильтр. На странице «Список турниров» — прошедшие (bare, без фильтра). Данные — снимок базы."}}},decorators:[s=>a.jsx("div",{style:{width:1376},children:a.jsx(s,{})})],args:{rows:m()},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}}},r={name:"Все турниры · с фильтром"},o={name:"Прошедшие · как на странице",args:{rows:m().filter(s=>s.state==="done"),title:"Прошедшие турниры",filter:!1,bare:!0}},t={args:{status:"loading"}},e={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
