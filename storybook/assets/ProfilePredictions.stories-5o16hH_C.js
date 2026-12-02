import{j as o}from"./iframe-BXr4R8OR.js";import{p as t,o as i}from"./data-Dg5-hDCf.js";import{P as s}from"./ProfilePredictions-DKCapzzR.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./index-CdqiQb1C.js";import"./Widget-CyBvPwfy.js";import"./Icon-DlGiVyf9.js";import"./Segment-CAo6lrVF.js";import"./EntityTag-GEvAHhmy.js";const P={title:"Движок/Профиль/Прогнозы/ProfilePredictions v1",component:s,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Профиль пользователя движка (концепт) — «Прогнозы». Стоит на странице профиля v1."}}},decorators:[e=>o.jsx("div",{className:"eng-surface",style:{padding:20,width:1040},children:o.jsx(e,{})})]},r={render:()=>{const e=t("month");return o.jsx(s,{p:{...e,series:[...i(),...e.series]}})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => {
    const p = profile("month");
    return <ProfilePredictions p={{
      ...p,
      series: [...openSeries(), ...p.series]
    }} />;
  }
}`,...r.parameters?.docs?.source}}};const j=["Месяц"];export{j as __namedExportsOrder,P as default,r as Месяц};
