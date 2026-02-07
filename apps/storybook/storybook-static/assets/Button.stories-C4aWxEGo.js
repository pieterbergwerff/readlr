import{j as u}from"./jsx-runtime-D_zvdyIk.js";function c({variant:m="primary",className:d,...p}){return u.jsx("button",{"data-variant":m,className:d,...p})}c.__docgenInfo={description:"",methods:[],displayName:"Button",props:{variant:{required:!1,tsType:{name:"union",raw:'"primary" | "secondary"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'}]},description:"",defaultValue:{value:'"primary"',computed:!1}}},composes:["ButtonHTMLAttributes"]};const y={title:"Atoms/Button",component:c,argTypes:{variant:{control:"select",options:["primary","secondary"]}}},r={args:{children:"Primary Button",variant:"primary"}},a={args:{children:"Secondary Button",variant:"secondary"}};var e,t,n;r.parameters={...r.parameters,docs:{...(e=r.parameters)==null?void 0:e.docs,source:{originalSource:`{
  args: {
    children: "Primary Button",
    variant: "primary"
  }
}`,...(n=(t=r.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};var o,s,i;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    children: "Secondary Button",
    variant: "secondary"
  }
}`,...(i=(s=a.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};const v=["Primary","Secondary"];export{r as Primary,a as Secondary,v as __namedExportsOrder,y as default};
