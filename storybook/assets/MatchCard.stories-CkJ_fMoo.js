import{j as c}from"./iframe-BPJjqHQj.js";import{a as i}from"./data-DjsObWy1.js";import{M as p,a as d}from"./MatchCard-B6gNucEz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./db-C0JPCiI4.js";import"./Button-Dtz-7sqW.js";import"./Icon-jerTkkgW.js";import"./Skeleton-WQWKlbyz.js";import"./Cell-C8p-qXG4.js";import"./EntityTag-DXjjjIuC.js";import"./Avatar-TOVF9drM.js";import"./Flag-IJn3tAfl.js";import"./HeroIcon-CeEMPqFV.js";import"./Position-Btpg_YOy.js";import"./PlayerPhoto-MSysF0E_.js";import"./PosIcon-ikXGgmdy.js";import"./TeamLogo-CABANeOW.js";import"./Tooltip-BKuupZsi.js";import"./index-BZ4bPWFM.js";import"./format-foynSphd.js";/* empty css             */const e=r=>i().find(r)??i()[0],A={title:"Движок/Расписание/Карточка матча/MatchCard v2",component:p,parameters:{layout:"padded"},decorators:[r=>c.jsx("div",{style:{width:1376},children:c.jsx(r,{})})]},s={args:{m:e(r=>r.state==="live")}},t={args:{m:e(r=>r.state==="soon")}},a={name:"Скоро · напомнить включено",args:{m:e(r=>r.state==="soon"),reminded:!0}},o={name:"Ждёт соперника",args:{m:e(r=>r.state==="tba")}},m={args:{m:e(r=>r.state==="done")}},n={render:()=>c.jsx(d,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'live')
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'soon')
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Скоро · напомнить включено',
  args: {
    m: first(m => m.state === 'soon'),
    reminded: true
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};const B=["Live","Скоро","Напоминание","Ждёт","Итог","Загрузка"];export{s as Live,B as __namedExportsOrder,A as default,o as Ждёт,n as Загрузка,m as Итог,a as Напоминание,t as Скоро};
