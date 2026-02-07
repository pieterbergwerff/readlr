import{j as t}from"./jsx-runtime-D_zvdyIk.js";import{c as n}from"./index-2dOUpm6k.js";function p({children:l,count:m,selected:o,onClick:b}){return t.jsxs("button",{className:n("flex items-center justify-between gap-2.5","py-2.5 px-3 rounded-[14px]","border border-transparent","bg-surface-20 text-[13px] font-[750]","transition-all duration-150 ease-out cursor-pointer","hover:bg-surface-40 hover:border-stroke-soft",o&&"bg-linear-to-b from-accent-soft to-transparent !border-accent-35 shadow-[inset_0_0_0_1px_var(--blue-25)]"),onClick:b,"aria-current":o?"page":void 0,type:"button",children:[t.jsx("span",{children:l}),t.jsx("span",{className:n("tabular-nums text-xs text-muted","py-[3px] px-2.5 rounded-full","bg-stroke-25 border border-stroke-35","shrink-0"),children:m})]})}p.__docgenInfo={description:"",methods:[],displayName:"SourceItem",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},count:{required:!0,tsType:{name:"number"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const g={title:"Molecules/SourceItem",component:p,argTypes:{selected:{control:"boolean"}}},e={args:{children:"Tech",count:7}},r={args:{children:"All",count:20,selected:!0}};var s,a,c;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    children: "Tech",
    count: 7
  }
}`,...(c=(a=e.parameters)==null?void 0:a.docs)==null?void 0:c.source}}};var u,d,i;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    children: "All",
    count: 20,
    selected: true
  }
}`,...(i=(d=r.parameters)==null?void 0:d.docs)==null?void 0:i.source}}};const h=["Default","Selected"];export{e as Default,r as Selected,h as __namedExportsOrder,g as default};
