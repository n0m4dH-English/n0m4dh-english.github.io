/* Independent appearance preference; no study data is changed. */
(function(){
"use strict";
const key="nhe-theme-v1",root=document.documentElement;
let theme="dark";
try{const saved=localStorage.getItem(key);if(saved==="light"||saved==="dark")theme=saved;}catch{}
function apply(value){
theme=value==="light"?"light":"dark";
root.dataset.theme=theme;
const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",theme==="light"?"#F0EBD8":"#0D1321");
const btn=document.getElementById("theme-toggle");if(!btn)return;
const next=theme==="dark"?"claro":"oscuro";
btn.querySelector(".theme-symbol").textContent=theme==="dark"?"☀":"☾";
btn.querySelector(".theme-label").textContent="Tema "+next;
btn.setAttribute("aria-label","Cambiar a tema "+next);btn.setAttribute("title","Cambiar a tema "+next);
}
apply(theme);
function init(){const btn=document.getElementById("theme-toggle");if(!btn)return;apply(theme);btn.addEventListener("click",()=>{apply(theme==="dark"?"light":"dark");try{localStorage.setItem(key,theme);}catch{}});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
window.addEventListener("storage",event=>{if(event.key===key&&(event.newValue==="dark"||event.newValue==="light"))apply(event.newValue);});
})();
