import{j as i}from"./iframe-BPJjqHQj.js";import{R as o,c as n}from"./Razbor-Dq4N625V.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./Icon-jerTkkgW.js";import"./HeroIcon-CeEMPqFV.js";import"./Position-Btpg_YOy.js";import"./TeamLogo-CABANeOW.js";import"./Avatar-TOVF9drM.js";import"./EntityTag-DXjjjIuC.js";import"./gold-DgFad3K0.js";import"./index-Bzw9eapr.js";import"./clock-CQMtd1nt.js";import"./teams-G1L-NJU2.js";import"./format-foynSphd.js";import"./SidePanel-Cmg9g3i7.js";const f={title:"Движок/Матч/Карта/Разбор/Razbor v1",parameters:{layout:"centered"},argTypes:{state:{control:"select",options:["live","post"],description:"Состояние матча"},map:{control:"number",description:"Карта во вкладке; null — текущая"},pick:{control:"object",description:"Что открыто: [{ kind, id }] — последнее на экране"}},render:a=>i.jsx("div",{style:{width:360,height:760,display:"flex"},children:i.jsx(o,{state:a.state,map:a.map,initial:a.pick,children:i.jsx(n,{})})})},r={args:{state:"live",map:2,pick:[{kind:"player",id:321580662}]}},e={args:{state:"live",map:2,pick:[{kind:"team",id:9572001}]}},t={args:{state:"live",map:2,pick:[{kind:"player",id:321580662},{kind:"hero",id:"phantom_lancer"}]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const _=["Игрок","Команда","Герой"];export{_ as __namedExportsOrder,f as default,t as Герой,r as Игрок,e as Команда};
