const nav=document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
let language="ar";
document.getElementById("langBtn").addEventListener("click",()=>{
  language=language==="ar"?"en":"ar";
  document.documentElement.lang=language;
  document.documentElement.dir=language==="ar"?"rtl":"ltr";
  document.body.dir=language==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach(el=>{
    el.innerHTML=el.dataset[language];
  });
  document.getElementById("langBtn").textContent=language==="ar"?"EN":"عربي";
});
