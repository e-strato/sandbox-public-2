import{j as a}from"./iframe-BXr4R8OR.js";import{t as m}from"./data-Cov7CHJ7.js";import{T as i}from"./ToursTable-DUOQcmBH.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./index-CdqiQb1C.js";import"./ToursTable-HbHg2ud7.js";import"./Button-DPw_3G_3.js";import"./Icon-DlGiVyf9.js";import"./Widget-CyBvPwfy.js";import"./TableFilter-D1G9YOig.js";import"./Segment-CAo6lrVF.js";import"./Popover-DynNzlHg.js";import"./index-BTO78y3k.js";import"./demo-a-Aug59y.js";import"./Skeleton-DCpLQ7bR.js";import"./WidgetStatus-DkX4K8c_.js";import"./EmptyState-CPUy90oF.js";import"./Table-DG-Ofj83.js";/* empty css              */import"./Cell-1q0fDkhq.js";import"./EntityTag-GEvAHhmy.js";import"./Flag-B72mIpEa.js";import"./HeroIcon-CiopJdRx.js";import"./Position-C2PXXSRf.js";import"./PlayerPhoto-DylAIgo8.js";import"./PosIcon-DUmu9mhm.js";import"./TeamLogo-JtovpRPA.js";import"./Tooltip-Duy9FDJi.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-DjrhQOOD.js";import"./Row-4w5vjE7e.js";import"./TierTag-C3h1Xp7w.js";const L={title:"Движок/Турниры/Таблица/ToursTable v2",component:i,parameters:{layout:"padded",docs:{description:{component:"Таблица турниров — даты, турнир тегом, стадия, участники, место, призовые; фильтр. На странице «Список турниров» — прошедшие (bare, без фильтра). Данные — снимок базы."}}},decorators:[s=>a.jsx("div",{style:{width:1376},children:a.jsx(s,{})})],args:{rows:m()},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}}},r={name:"Все турниры · с фильтром"},o={name:"Прошедшие · как на странице",args:{rows:m().filter(s=>s.state==="done"),title:"Прошедшие турниры",filter:!1,bare:!0}},t={args:{status:"loading"}},e={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};const M=["ВсеТурниры","Прошедшие","Загрузка","Ошибка"];export{M as __namedExportsOrder,L as default,r as ВсеТурниры,t as Загрузка,e as Ошибка,o as Прошедшие};
