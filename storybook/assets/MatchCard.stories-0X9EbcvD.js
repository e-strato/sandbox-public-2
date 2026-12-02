import{j as c}from"./iframe-ClM6T4zh.js";import{a as i}from"./data-Cw_gbHJx.js";import{M as p,a as d}from"./MatchCard-K2ZrrKwT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CdqiQb1C.js";import"./db-C0JPCiI4.js";import"./Button-BninOYs4.js";import"./Icon-Dqnku6rc.js";import"./Skeleton-Bb1BneZh.js";import"./Cell-ZuM8lU3M.js";import"./EntityTag-8PQMt7zz.js";import"./Flag-BH1ZBFLk.js";import"./HeroIcon-D9iHAoEY.js";import"./Position-DPeOYHLi.js";import"./PlayerPhoto-CyPDpmur.js";import"./PosIcon-PZDZHq2a.js";import"./TeamLogo-CO676HI_.js";import"./Tooltip-CD6kO-iC.js";import"./index-EZkb8OHh.js";import"./format-foynSphd.js";/* empty css             */const e=r=>i().find(r)??i()[0],z={title:"Движок/Расписание/Карточка матча/MatchCard v2",component:p,parameters:{layout:"padded"},decorators:[r=>c.jsx("div",{style:{width:1376},children:c.jsx(r,{})})]},s={args:{m:e(r=>r.state==="live")}},a={args:{m:e(r=>r.state==="soon")}},t={name:"Скоро · напомнить включено",args:{m:e(r=>r.state==="soon"),reminded:!0}},o={name:"Ждёт соперника",args:{m:e(r=>r.state==="tba")}},m={args:{m:e(r=>r.state==="done")}},n={render:()=>c.jsx(d,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'live')
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'soon')
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Скоро · напомнить включено',
  args: {
    m: first(m => m.state === 'soon'),
    reminded: true
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Ждёт соперника',
  args: {
    m: first(m => m.state === 'tba')
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'done')
  }
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <MatchCardSkeleton />
}`,...n.parameters?.docs?.source}}};const A=["Live","Скоро","Напоминание","Ждёт","Итог","Загрузка"];export{s as Live,A as __namedExportsOrder,z as default,o as Ждёт,n as Загрузка,m as Итог,t as Напоминание,a as Скоро};
