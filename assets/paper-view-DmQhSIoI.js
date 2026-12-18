import{F as e,ht as t,it as n,mn as r,rt as i,u as a}from"./three.core-LEg9N_m3.js";import{i as o,s}from"./paper-drawing-QfjzvvdS.js";var c=.001;async function l(l,u,d,f,p,m){let h=o(u);if(h===null)throw Error(`The drawing ${u} is not a PDF or an image.`);if(f.length!==1)throw Error(`The page ${d} of ${u} frames ${f.length} windows, and the paper is one.`);let g=Number(d);if(!Number.isInteger(g)||g<1)throw Error(`The page ${d} of ${u} is not a number from 1.`);let[{minX:_,minY:v,maxX:y,maxY:b}]=f,x=(y-_)/c,S=(b-v)/c,C=await s(l,h,g),w=new a(C);w.colorSpace=r;let T=new t(x,S),E=new n({map:w,side:2}),D={value:1},O={value:0};E.onBeforeCompile=e=>{e.uniforms.uWhiteOut=D,e.uniforms.uDark=O,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWhiteOut;
uniform float uDark;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        if (uWhiteOut > 0.5) {
          float paper = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b);
          float ink = 1.0 - paper;
          diffuseColor.rgb = ink > 0.0 ? (diffuseColor.rgb - paper) / ink : vec3(0.0);
          if (uDark > 0.5) {
            float lift = 1.0 - max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b);
            diffuseColor.rgb = diffuseColor.rgb * (1.0 - lift) + lift;
          }
          diffuseColor.a = ink;
        }`)};let k=e=>{D.value=+!!e,E.transparent=e,E.depthWrite=!e};k(p);let A=e=>{O.value=+!!e};A(m);let j=new i(T,E);j.position.set(x/2,S/2,0);let M=new e;return M.add(j),{metresPerUnit:c,solid:()=>M,setTransparent:k,setDark:A,dispose:()=>{w.dispose(),T.dispose(),E.dispose()}}}export{l as createPaperView};