(()=>{const gs=[...document.querySelectorAll(".gun")],say=document.getElementById("say"),ad=document.getElementById("gunad"),dol=document.getElementById("dol"),az=matchMedia("(prefers-reduced-motion:reduce)").matches,B=+gs[gs.length-1].dataset.t,dil=document.documentElement.lang,bos=ad.dataset.bos,ek=ad.dataset.ek;
let v=0,hedef=-1,raf,acik=false;const yaz=n=>say.textContent=(dil==="tr"?"₺":"$")+Math.round(n).toLocaleString(dil==="tr"?"tr-TR":"en-US");
function git(t){if(t===hedef)return;hedef=t;dol.style.setProperty("--o",t/B);cancelAnimationFrame(raf);if(az||!acik){v=t;yaz(v);return}
const b=v,s=performance.now();(function ad(n){const p=Math.min(1,Math.max(0,(n-s)/500));v=b+(t-b)*(1-(1-p)**3);yaz(v);if(p<1)raf=requestAnimationFrame(ad)})(s)}
function bak(){let g=null;const y=innerHeight*.62;for(const x of gs)if(x.getBoundingClientRect().top<y)g=x;ad.textContent=(g?g.dataset.g:bos)+ek;git(g?+g.dataset.t:0)}
addEventListener("scroll",bak,{passive:true});addEventListener("resize",bak);bak();requestAnimationFrame(()=>requestAnimationFrame(()=>{acik=true;document.documentElement.classList.add("hazir")}))})();
