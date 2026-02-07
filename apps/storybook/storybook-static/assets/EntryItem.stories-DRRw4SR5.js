import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{c as n}from"./index-2dOUpm6k.js";function v({feed:h,time:w,title:y,excerpt:T,selected:j,compact:D,onClick:_}){return e.jsx("article",{className:n("relative rounded-[18px] border border-stroke-soft","bg-surface-20 overflow-hidden cursor-pointer","transition-all duration-150 ease-out","hover:bg-surface-32 hover:border-stroke hover:-translate-y-px",j&&"bg-linear-to-b from-accent-soft to-transparent !border-accent-35 shadow-[inset_0_0_0_1px_var(--blue-25)]"),role:"listitem",onClick:_,children:e.jsxs("div",{className:n("grid gap-1.5 relative z-[1]",D?"py-2.5 px-3":"py-3 px-3.5"),children:[e.jsxs("div",{className:"flex justify-between gap-2.5 items-baseline",children:[e.jsx("div",{className:"font-[850] text-sm text-fg-86 overflow-hidden text-ellipsis whitespace-nowrap max-w-[220px]",children:h}),e.jsx("div",{className:"text-muted-2 text-[13px] whitespace-nowrap tabular-nums",children:w})]}),e.jsx("div",{className:"font-black text-base tracking-[-0.1px] overflow-hidden text-ellipsis whitespace-nowrap",children:y}),e.jsx("div",{className:"text-muted text-[13px] overflow-hidden text-ellipsis whitespace-nowrap",children:T})]})})}v.__docgenInfo={description:"",methods:[],displayName:"EntryItem",props:{feed:{required:!0,tsType:{name:"string"},description:""},time:{required:!0,tsType:{name:"string"},description:""},title:{required:!0,tsType:{name:"string"},description:""},excerpt:{required:!0,tsType:{name:"string"},description:""},read:{required:!1,tsType:{name:"boolean"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:""},compact:{required:!1,tsType:{name:"boolean"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const k={title:"Molecules/EntryItem",component:v,argTypes:{read:{control:"boolean"},selected:{control:"boolean"},compact:{control:"boolean"}}},r={args:{feed:"Design Team",time:"09:14",title:"Design review — feedback & next steps",excerpt:"Updated spacing, toolbar states, and empty view…"}},t={args:{...r.args,selected:!0}},s={args:{...r.args,read:!0}},a={args:{...r.args,compact:!0}};var o,i,c;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    feed: "Design Team",
    time: "09:14",
    title: "Design review \\u2014 feedback & next steps",
    excerpt: "Updated spacing, toolbar states, and empty view\\u2026"
  }
}`,...(c=(i=r.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var d,p,l;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    selected: true
  }
}`,...(l=(p=t.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var m,u,g;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    read: true
  }
}`,...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var x,f,b;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    compact: true
  }
}`,...(b=(f=a.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};const S=["Default","Selected","Read","Compact"];export{a as Compact,r as Default,s as Read,t as Selected,S as __namedExportsOrder,k as default};
