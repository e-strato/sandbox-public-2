import{j as n}from"./iframe-7-wv0Y_I.js";import{s as c}from"./storyArgs-Dip-X86f.js";import{T as p}from"./Tournament-B1frJ-57.js";import"./preload-helper-PPVm8Dsz.js";import"./stats-KIo8Sang.js";import"./db-C0JPCiI4.js";import"./format-foynSphd.js";import"./gold-DgFad3K0.js";import"./index-Bzw9eapr.js";import"./refs-jDo2IhOK.js";import"./EntityTag-DpYA8VGo.js";import"./Avatar-BnAgjjFf.js";import"./Icon-DkeCo-Ek.js";const h={title:"Движок/Матч/Статистика/На турнире/Tournament v2",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"«На турнире» — во всех состояниях: до матча («ещё не встречались»), идёт и после — свои команды и очные"}}},argTypes:{state:c(),data:{control:!1,description:"Данные блока; нет — по состоянию (statsTournament)"}},decorators:[m=>n.jsx("div",{style:{width:1040,background:"var(--w-bg)"},children:n.jsx(m,{})})]},r={name:"До матча",args:{state:"pre0"}},e={args:{state:"draft"}},s={name:"Пики готовы",args:{state:"pre"}},a={name:"Первые 12′",args:{state:"live12"}},t={args:{state:"live"}},o={args:{state:"post"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...o.parameters?.docs?.source}}};const w=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После"];export{t as Live,w as __namedExportsOrder,h as default,r as ДоМатча,e as Драфт,a as Первые12,s as ПикиГотовы,o as После};
