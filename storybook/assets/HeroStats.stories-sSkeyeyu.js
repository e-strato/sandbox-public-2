import{j as a}from"./iframe-BXr4R8OR.js";import{t as n}from"./storyArgs-BRRmXGUC.js";import{H as p}from"./HeroStats-C4OiOa8k.js";import"./preload-helper-PPVm8Dsz.js";import"./WidgetStatus-DkX4K8c_.js";import"./index-CdqiQb1C.js";import"./Button-DPw_3G_3.js";import"./Icon-DlGiVyf9.js";import"./EmptyState-CPUy90oF.js";import"./Skeleton-DCpLQ7bR.js";import"./demo-BvJ9_6yJ.js";import"./Table-DG-Ofj83.js";/* empty css              */import"./Cell-1q0fDkhq.js";import"./EntityTag-GEvAHhmy.js";import"./db-C0JPCiI4.js";import"./Flag-B72mIpEa.js";import"./HeroIcon-CiopJdRx.js";import"./Position-C2PXXSRf.js";import"./PlayerPhoto-DylAIgo8.js";import"./PosIcon-DUmu9mhm.js";import"./TeamLogo-JtovpRPA.js";import"./Tooltip-Duy9FDJi.js";import"./index-BTO78y3k.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-DjrhQOOD.js";import"./Row-4w5vjE7e.js";import"./CrossTable-DVBVUAHj.js";import"./Widget-CyBvPwfy.js";import"./TableTools-CS2flVS7.js";import"./Popover-DynNzlHg.js";import"./TableFilter-D1G9YOig.js";import"./Segment-CAo6lrVF.js";import"./heroes-C9haUPKX.js";import"./state-CLLdQTgR.js";const{tour:c,status:u,onRetry:d}=n,V={title:"Движок/Турнир/Статистика героев/HeroStats v4",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"Движок v2 — процент первым и подсвечен, «Пикрейт», порядок: пикрейт, пики, баны, Radiant, Dire (созвон 20.11, 90-29). На общей таблице (сайт пока на старой — Сайт/Турнир) (Ядро/Таблица/Правила)."}}},decorators:[(m,i)=>a.jsx("div",{style:{padding:i.args.narrow?0:20},children:a.jsx("div",{style:{width:"100%",maxWidth:i.args.narrow?390:1016},children:a.jsx(m,{})})})],argTypes:{tour:c,status:u,onRetry:d,narrow:{control:"boolean",description:"Телефон"}}},r={name:"Universe Ep. 7",args:{tour:"ep7"}},o={name:"TI 2026",args:{tour:"ti"}},t={name:"TI 2026 · телефон",args:{tour:"ti",narrow:!0}},e={args:{tour:"ti",status:"loading"}},s={args:{tour:"ti",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7',
  args: {
    tour: 'ep7'
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026',
  args: {
    tour: 'ti'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · телефон',
  args: {
    tour: 'ti',
    narrow: true
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'loading'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'error'
  }
}`,...s.parameters?.docs?.source}}};const X=["Universe","TI","Телефон","Загрузка","Ошибка"];export{o as TI,r as Universe,X as __namedExportsOrder,V as default,e as Загрузка,s as Ошибка,t as Телефон};
