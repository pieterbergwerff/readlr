import{j as e}from"./jsx-runtime-D_zvdyIk.js";function p({source:s,type:u,published:m,title:h,children:g}){const x=[{label:"Source",value:s},{label:"Type",value:u},{label:"Published",value:m},{label:"Title",value:h}];return e.jsxs("article",{className:"flex-1 min-h-0 max-w-[980px] rounded-[22px] border border-stroke-soft bg-surface-18 p-[18px] overflow-hidden grid grid-rows-[auto_1fr] gap-3.5",children:[e.jsx("div",{className:"grid gap-2.5 pb-3 border-b border-stroke-soft",children:x.map(n=>e.jsxs("div",{className:"grid grid-cols-[110px_1fr] gap-2.5 items-baseline text-[13px]",children:[e.jsx("div",{className:"text-muted text-right select-none font-extrabold",children:n.label}),e.jsx("div",{className:"text-fg-86 break-words font-[750]",children:n.value})]},n.label))}),e.jsx("div",{className:"min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain text-fg-86 text-sm leading-[1.65] pr-2 custom-scrollbar",children:g})]})}p.__docgenInfo={description:"",methods:[],displayName:"EntryCard",props:{source:{required:!0,tsType:{name:"string"},description:""},type:{required:!0,tsType:{name:"string"},description:""},published:{required:!0,tsType:{name:"string"},description:""},title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const y={title:"Organisms/EntryCard",component:p,decorators:[s=>e.jsx("div",{style:{height:400,display:"flex"},children:e.jsx(s,{})})]},r={args:{source:"Design Team",type:"RSS",published:"Today • 09:14",title:"Design review — feedback & next steps",children:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"This pane is scrollable. The content here demonstrates the reader view."}),e.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at lectus vel nunc aliquet egestas."}),e.jsx("p",{children:"More content to demonstrate scrolling behavior within the card."})]})}},t={args:{source:"Billing",type:"JSON",published:"Yesterday • 16:02",title:"Your invoice is ready",children:e.jsx("p",{children:"Short entry."})}};var i,a,o;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    source: "Design Team",
    type: "RSS",
    published: "Today \\u2022 09:14",
    title: "Design review \\u2014 feedback & next steps",
    children: <>
        <p>This pane is scrollable. The content here demonstrates the reader view.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at lectus vel nunc aliquet egestas.</p>
        <p>More content to demonstrate scrolling behavior within the card.</p>
      </>
  }
}`,...(o=(a=r.parameters)==null?void 0:a.docs)==null?void 0:o.source}}};var l,d,c;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    source: "Billing",
    type: "JSON",
    published: "Yesterday \\u2022 16:02",
    title: "Your invoice is ready",
    children: <p>Short entry.</p>
  }
}`,...(c=(d=t.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};const v=["Default","ShortContent"];export{r as Default,t as ShortContent,v as __namedExportsOrder,y as default};
