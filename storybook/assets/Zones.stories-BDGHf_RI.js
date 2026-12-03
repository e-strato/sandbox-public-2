import{j as i}from"./iframe-BPJjqHQj.js";import{a,U as p}from"./examples-C2iZKue2.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./heroes-B2nRBXZG.js";import"./state-CEC3NBVu.js";import"./index-Bzw9eapr.js";import"./players-DuXmPIM_.js";import"./PosIcon-ikXGgmdy.js";import"./TeamLogo-CABANeOW.js";import"./Avatar-TOVF9drM.js";import"./Icon-jerTkkgW.js";import"./demo-DxF7RRR4.js";import"./Button-Dtz-7sqW.js";import"./Widget-DLQeT7vS.js";import"./TableFilter-Drz3CQRU.js";import"./Segment-CM-CRBYU.js";import"./Popover-PnNSj--H.js";import"./index-BZ4bPWFM.js";import"./demo-B1WYjgCD.js";import"./Skeleton-WQWKlbyz.js";import"./WidgetStatus-DHW9oZ9z.js";import"./EmptyState-CS83OgE6.js";import"./Table-Yp2fUxCK.js";/* empty css              */import"./Cell-C8p-qXG4.js";import"./EntityTag-DXjjjIuC.js";import"./Flag-IJn3tAfl.js";import"./HeroIcon-CeEMPqFV.js";import"./Position-Btpg_YOy.js";import"./PlayerPhoto-MSysF0E_.js";import"./Tooltip-BKuupZsi.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-BcTTTb20.js";import"./Row-pdmf3K5V.js";import"./CrossTable-DK87Swj8.js";import"./TableTools-BR-_CoQI.js";import"./tour-D2y84aCP.js";const P={title:"Ядро/Таблица/Зоны",component:a,parameters:{layout:"fullscreen",docs:{description:{component:"Лаба tables-zones (дирижёр 17.11): зоны в таблице — тон строк выходит / вылетает и черта между зонами. Варианты на выбор."}}},decorators:[(t,s)=>i.jsx("div",{style:{padding:16,maxWidth:s.args.narrow?390:1040,background:"var(--w-page)"},children:i.jsx(t,{})})]},o={args:{}},r={name:"Выбрано · телефон",args:{narrow:!0}},n={args:{toneLook:"bg",zoneLook:"line",tone:!0},argTypes:{toneLook:{control:"inline-radio",options:["bg","place","both"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","band4","band8","band-label","band-cut","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]}}},e={render:t=>i.jsx(p,{...t}),args:{group:0,look:"fill",zoneLook:"line"},argTypes:{look:{control:"inline-radio",options:["fill","pill","text"]},toneLook:{control:"inline-radio",options:["bg","place","both","off"]},zoneLook:{control:"inline-radio",options:["line","thick","dash","dots","label","none","black24","black32","black24-2","black28-strong","inset24","inset32","inset24-2","inset28-strong","edge24","edge32","edge24-2","edge28-strong"]},group:{control:{type:"number",min:0,max:1}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...o.parameters?.docs?.source},description:{story:"Выбрано (дирижёр 17.11, v9): слабый фон + кружок места, разделитель — чёрная плашка 32 с внутренним бордером. Это вид по умолчанию.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Выбрано · телефон',
  args: {
    narrow: true
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    toneLook: 'bg',
    zoneLook: 'line',
    tone: true
  },
  argTypes: {
    toneLook: {
      control: 'inline-radio',
      options: ['bg', 'place', 'both']
    },
    zoneLook: {
      control: 'inline-radio',
      options: ['line', 'thick', 'dash', 'dots', 'label', 'none', 'band4', 'band8', 'band-label', 'band-cut', 'black24', 'black32', 'black24-2', 'black28-strong', 'inset24', 'inset32', 'inset24-2', 'inset28-strong', 'edge24', 'edge32', 'edge24-2', 'edge28-strong']
    }
  }
}`,...n.parameters?.docs?.source},description:{story:"Конструктор для лабы v2: переключатели фона и черты меняют args в адресе",...n.parameters?.docs?.description}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: a => <UniverseCross {...a} />,
  args: {
    group: 0,
    look: 'fill',
    zoneLook: 'line'
  },
  argTypes: {
    look: {
      control: 'inline-radio',
      options: ['fill', 'pill', 'text']
    },
    toneLook: {
      control: 'inline-radio',
      options: ['bg', 'place', 'both', 'off']
    },
    zoneLook: {
      control: 'inline-radio',
      options: ['line', 'thick', 'dash', 'dots', 'label', 'none', 'black24', 'black32', 'black24-2', 'black28-strong', 'inset24', 'inset32', 'inset24-2', 'inset28-strong', 'edge24', 'edge32', 'edge24-2', 'edge28-strong']
    },
    group: {
      control: {
        type: 'number',
        min: 0,
        max: 1
      }
    }
  }
}`,...e.parameters?.docs?.source},description:{story:"v3 — шахматка (Universe Ep. 7, группы «каждый с каждым»)",...e.parameters?.docs?.description}}};const Q=["Выбрано","ВыбраноТелефон","Конструктор","Шахматка"];export{Q as __namedExportsOrder,P as default,o as Выбрано,r as ВыбраноТелефон,n as Конструктор,e as Шахматка};
