import{j as a}from"./iframe-ClM6T4zh.js";import{t as m}from"./data-Cov7CHJ7.js";import{T as i}from"./ToursTable-BZb5gT-O.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./index-CdqiQb1C.js";import"./ToursTable-LO4yD2Z2.js";import"./Button-BninOYs4.js";import"./Icon-Dqnku6rc.js";import"./Widget-ooeVVjAP.js";import"./TableFilter-BedwhmMQ.js";import"./Segment-BFSfLIP4.js";import"./Popover-CY2aoO9y.js";import"./index-EZkb8OHh.js";import"./demo-DG7UN8Vf.js";import"./Skeleton-Bb1BneZh.js";import"./WidgetStatus-sny8bnZR.js";import"./EmptyState-DGb4d6T4.js";import"./Table-DSzxrvP4.js";/* empty css              */import"./Cell-ZuM8lU3M.js";import"./EntityTag-8PQMt7zz.js";import"./Flag-BH1ZBFLk.js";import"./HeroIcon-D9iHAoEY.js";import"./Position-DPeOYHLi.js";import"./PlayerPhoto-CyPDpmur.js";import"./PosIcon-PZDZHq2a.js";import"./TeamLogo-CO676HI_.js";import"./Tooltip-CD6kO-iC.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-XSafuM4m.js";import"./Row-euPwY_qG.js";import"./TierTag-D9v1rFIS.js";const L={title:"Движок/Турниры/Таблица/ToursTable v2",component:i,parameters:{layout:"padded",docs:{description:{component:"Таблица турниров — даты, турнир тегом, стадия, участники, место, призовые; фильтр. На странице «Список турниров» — прошедшие (bare, без фильтра). Данные — снимок базы."}}},decorators:[s=>a.jsx("div",{style:{width:1376},children:a.jsx(s,{})})],args:{rows:m()},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}}},r={name:"Все турниры · с фильтром"},o={name:"Прошедшие · как на странице",args:{rows:m().filter(s=>s.state==="done"),title:"Прошедшие турниры",filter:!1,bare:!0}},t={args:{status:"loading"}},e={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
