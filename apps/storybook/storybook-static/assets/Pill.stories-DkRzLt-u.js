import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{c as k}from"./index-2dOUpm6k.js";function f({icon:o,children:h,onClick:x,active:b,className:v}){return e.jsxs("button",{className:k("inline-flex gap-2 items-center","py-[9px] px-3 rounded-full","border border-stroke-soft bg-surface-45","text-fg-78 cursor-pointer select-none","font-extrabold text-sm","transition-all duration-150 ease-out","hover:bg-surface-70 hover:border-stroke",b&&"bg-accent-soft !border-accent-35",v),onClick:x,type:"button",children:[o&&e.jsx("span",{className:"w-4 h-4 inline-block text-muted","aria-hidden":"true",children:o}),h]})}f.__docgenInfo={description:"",methods:[],displayName:"Pill",props:{icon:{required:!1,tsType:{name:"ReactNode"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},active:{required:!1,tsType:{name:"boolean"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const g=e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",className:"w-4 h-4",children:[e.jsx("path",{d:"M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M12 7v6l4 2",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),j={title:"Molecules/Pill",component:f,argTypes:{active:{control:"boolean"}}},r={args:{children:"Unread",icon:g}},t={args:{children:"Unread",icon:g,active:!0}},n={args:{children:"Date"}};var s,a,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    children: "Unread",
    icon: ClockIcon
  }
}`,...(c=(a=r.parameters)==null?void 0:a.docs)==null?void 0:c.source}}};var i,d,l;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    children: "Unread",
    icon: ClockIcon,
    active: true
  }
}`,...(l=(d=t.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var p,u,m;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    children: "Date"
  }
}`,...(m=(u=n.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};const N=["Default","Active","TextOnly"];export{t as Active,r as Default,n as TextOnly,N as __namedExportsOrder,j as default};
