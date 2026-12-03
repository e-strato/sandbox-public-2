import{j as c}from"./iframe-7-wv0Y_I.js";import{a as i}from"./data-DjsObWy1.js";import{M as p,a as d}from"./MatchCard-B-HdDjYZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./db-C0JPCiI4.js";import"./Button-Cfw35Ac8.js";import"./Icon-DkeCo-Ek.js";import"./Skeleton-BkeAS_Z0.js";import"./Cell-BuK3tvcC.js";import"./EntityTag-DpYA8VGo.js";import"./Avatar-BnAgjjFf.js";import"./Flag-zLf8aNPr.js";import"./HeroIcon-xIuQQCOL.js";import"./Position-ND6WFt-C.js";import"./PlayerPhoto-qnPIsky0.js";import"./PosIcon-Cq5iFcXm.js";import"./TeamLogo-DytURf7F.js";import"./Tooltip-CbfvLSzl.js";import"./index-C2ZIJRcR.js";import"./format-foynSphd.js";/* empty css             */const e=r=>i().find(r)??i()[0],A={title:"Движок/Расписание/Карточка матча/MatchCard v2",component:p,parameters:{layout:"padded"},decorators:[r=>c.jsx("div",{style:{width:1376},children:c.jsx(r,{})})]},s={args:{m:e(r=>r.state==="live")}},t={args:{m:e(r=>r.state==="soon")}},a={name:"Скоро · напомнить включено",args:{m:e(r=>r.state==="soon"),reminded:!0}},o={name:"Ждёт соперника",args:{m:e(r=>r.state==="tba")}},m={args:{m:e(r=>r.state==="done")}},n={render:()=>c.jsx(d,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
