import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as W}from"./iframe-Bp3WxrVd.js";import"./preload-helper-PPVm8Dsz.js";const I="_button_uffpw_7",T="_primary_uffpw_47",A="_secondary_uffpw_79",G="_outline_uffpw_111",N="_ghost_uffpw_141",q="_sm_uffpw_171",D="_md_uffpw_179",M="_lg_uffpw_187",V="_fullWidth_uffpw_223",P="_spinner_uffpw_237",E="_spinnerIcon_uffpw_251",O="_spin_uffpw_237",k="_contentLoading_uffpw_263",n={button:I,primary:T,secondary:A,outline:G,ghost:N,sm:q,md:D,lg:M,fullWidth:V,spinner:P,spinnerIcon:E,spin:O,contentLoading:k},r=W.forwardRef(({variant:v="primary",size:x="md",isLoading:a=!1,loadingText:y,fullWidth:B=!1,disabled:b,children:S,className:j,...w},z)=>{const _=b||a,L=[n.button,n[v],n[x],B?n.fullWidth:"",j||""].filter(Boolean).join(" ");return e.jsxs("button",{ref:z,className:L,disabled:_,"aria-disabled":_,"aria-busy":a,...w,children:[a&&e.jsx("span",{className:n.spinner,"aria-hidden":"true",children:e.jsx("svg",{className:n.spinnerIcon,viewBox:"0 0 24 24",fill:"none",children:e.jsx("circle",{cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"3",strokeDasharray:"42",strokeLinecap:"round"})})}),e.jsx("span",{className:a?n.contentLoading:void 0,children:a&&y?y:S})]})});r.displayName="Button";r.__docgenInfo={description:"",methods:[],displayName:"Button",props:{variant:{required:!1,tsType:{name:"union",raw:'"primary" | "secondary" | "outline" | "ghost"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"secondary"'},{name:"literal",value:'"outline"'},{name:"literal",value:'"ghost"'}]},description:"",defaultValue:{value:'"primary"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},isLoading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loadingText:{required:!1,tsType:{name:"string"},description:""},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""}},composes:["ButtonHTMLAttributes"]};const H={title:"Components/Button",component:r,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","outline","ghost"],description:"Variante visual del botón"},size:{control:"select",options:["sm","md","lg"],description:"Tamaño del botón"},isLoading:{control:"boolean",description:"Estado de carga"},disabled:{control:"boolean",description:"Estado deshabilitado"},fullWidth:{control:"boolean",description:"Ancho completo"},children:{control:"text",description:"Contenido del botón"}}},s={args:{children:"Botón primario",variant:"primary"}},t={args:{children:"Botón secundario",variant:"secondary"}},o={args:{children:"Botón outline",variant:"outline"}},i={args:{children:"Botón ghost",variant:"ghost"}},l={args:{children:"Pequeño",size:"sm"}},d={args:{children:"Mediano",size:"md"}},c={args:{children:"Grande",size:"lg"}},u={args:{children:"Deshabilitado",disabled:!0}},p={args:{children:"Guardar",isLoading:!0,loadingText:"Guardando..."}},m={args:{children:"Ancho completo",fullWidth:!0}},g={render:()=>e.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"center"},children:[e.jsx(r,{variant:"primary",children:"Primary"}),e.jsx(r,{variant:"secondary",children:"Secondary"}),e.jsx(r,{variant:"outline",children:"Outline"}),e.jsx(r,{variant:"ghost",children:"Ghost"})]})},h={render:()=>e.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center"},children:[e.jsx(r,{size:"sm",children:"Small"}),e.jsx(r,{size:"md",children:"Medium"}),e.jsx(r,{size:"lg",children:"Large"})]})},f={render:()=>e.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center"},children:[e.jsx(r,{children:"Normal"}),e.jsx(r,{disabled:!0,children:"Disabled"}),e.jsx(r,{isLoading:!0,children:"Loading"})]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Botón primario",
    variant: "primary"
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Botón secundario",
    variant: "secondary"
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Botón outline",
    variant: "outline"
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Botón ghost",
    variant: "ghost"
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Pequeño",
    size: "sm"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Mediano",
    size: "md"
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Grande",
    size: "lg"
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Deshabilitado",
    disabled: true
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Guardar",
    isLoading: true,
    loadingText: "Guardando..."
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Ancho completo",
    fullWidth: true
  }
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    alignItems: "center"
  }}>\r
      <Button variant="primary">Primary</Button>\r
      <Button variant="secondary">Secondary</Button>\r
      <Button variant="outline">Outline</Button>\r
      <Button variant="ghost">Ghost</Button>\r
    </div>
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: "12px",
    alignItems: "center"
  }}>\r
      <Button size="sm">Small</Button>\r
      <Button size="md">Medium</Button>\r
      <Button size="lg">Large</Button>\r
    </div>
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: "12px",
    alignItems: "center"
  }}>\r
      <Button>Normal</Button>\r
      <Button disabled>Disabled</Button>\r
      <Button isLoading>Loading</Button>\r
    </div>
}`,...f.parameters?.docs?.source}}};const J=["Primary","Secondary","Outline","Ghost","Small","Medium","Large","Disabled","Loading","FullWidth","AllVariants","AllSizes","AllStates"];export{h as AllSizes,f as AllStates,g as AllVariants,u as Disabled,m as FullWidth,i as Ghost,c as Large,p as Loading,d as Medium,o as Outline,s as Primary,t as Secondary,l as Small,J as __namedExportsOrder,H as default};
