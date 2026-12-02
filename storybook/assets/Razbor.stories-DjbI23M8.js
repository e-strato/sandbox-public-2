import{j as i}from"./iframe-ClM6T4zh.js";import{R as o,c as n}from"./Razbor-DQbHIG7d.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./Icon-Dqnku6rc.js";import"./HeroIcon-D9iHAoEY.js";import"./Position-DPeOYHLi.js";import"./TeamLogo-CO676HI_.js";import"./EntityTag-8PQMt7zz.js";import"./gold-CdVhnuz9.js";import"./index-CdqiQb1C.js";import"./clock-B6JCASRA.js";import"./teams-C-4QFYS7.js";import"./format-foynSphd.js";import"./SidePanel-DckkDILg.js";const R={title:"Движок/Матч/Карта/Разбор/Razbor v1",parameters:{layout:"centered"},argTypes:{state:{control:"select",options:["live","post"],description:"Состояние матча"},map:{control:"number",description:"Карта во вкладке; null — текущая"},pick:{control:"object",description:"Что открыто: [{ kind, id }] — последнее на экране"}},render:a=>i.jsx("div",{style:{width:360,height:760,display:"flex"},children:i.jsx(o,{state:a.state,map:a.map,initial:a.pick,children:i.jsx(n,{})})})},r={args:{state:"live",map:2,pick:[{kind:"player",id:321580662}]}},e={args:{state:"live",map:2,pick:[{kind:"team",id:9572001}]}},t={args:{state:"live",map:2,pick:[{kind:"player",id:321580662},{kind:"hero",id:"phantom_lancer"}]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'player',
      id: 321580662
    }]
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'team',
      id: 9572001
    }]
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'player',
      id: 321580662
    }, {
      kind: 'hero',
      id: 'phantom_lancer'
    }]
  }
}`,...t.parameters?.docs?.source}}};const f=["Игрок","Команда","Герой"];export{f as __namedExportsOrder,R as default,t as Герой,r as Игрок,e as Команда};
