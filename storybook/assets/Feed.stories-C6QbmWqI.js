import{j as r,r as l}from"./iframe-7-wv0Y_I.js";import{s as g}from"./WidgetStatus-DvUgRq8K.js";import{F as c}from"./Feed-CuvXUO1U.js";import{f,m as x,t as j}from"./view-BL_ertbM.js";import{n as h}from"./news-BcTh-sjV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./Button-Cfw35Ac8.js";import"./Icon-DkeCo-Ek.js";import"./EmptyState-Bub_iy39.js";import"./Skeleton-BkeAS_Z0.js";import"./TierTag-KbNWy6yZ.js";import"./Title-CXqhA41-.js";import"./db-C0JPCiI4.js";function p({match:a}){const[m,i]=l.useState(16),n=a?h().MM.find(u=>u.state==="live"):null,d=f({match:n?.id},n?x(n):j({}).used,m);return r.jsx(c,{...d,onMore:()=>i(m+16)})}const N={title:"Сайт/Новости/Лента/Feed v1",component:c,decorators:[a=>r.jsx("div",{style:{width:1016},children:r.jsx(a,{})})],args:{days:[],more:0,rest:0},argTypes:{days:{description:"Дни ленты, свежие сверху: заголовок дня, сколько новостей, карточки по две в ряд"},more:{description:"Сколько ещё подгрузит «Показать ещё»"},rest:{description:"Сколько всего осталось; 0 — кнопки «Показать ещё» нет"},onMore:{description:"Нажали «Показать ещё»"},...g}},e={name:"Матч выбран",render:()=>r.jsx(p,{match:!0})},s={name:"Матч не выбран",render:()=>r.jsx(p,{})},t={args:{status:"loading"}},o={args:{status:"error"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Матч выбран',
  render: () => <Живая match />
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Матч не выбран',
  render: () => <Живая />
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...o.parameters?.docs?.source}}};const O=["МатчВыбран","МатчНеВыбран","Загрузка","Ошибка"];export{O as __namedExportsOrder,N as default,t as Загрузка,e as МатчВыбран,s as МатчНеВыбран,o as Ошибка};
