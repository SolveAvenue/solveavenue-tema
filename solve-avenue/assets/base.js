// Ayudas que comparten las herramientas. SV.h.st guarda lo último que puso la persona, solo en su navegador.
{
const KEY='everyday-tools',$=i=>document.getElementById(i);
let ST={};try{ST=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{}
SV.h={$,
save:()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch{}},
st:(id,d)=>ST[id]={...d,...ST[id]},
esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
nf:(v,l,d=0)=>v.toLocaleString(l,{maximumFractionDigits:d}),
opt:(list,on)=>list.map(([v,x])=>`<option value="${v}"${v==on?' selected':''}>${x}</option>`).join(''),
fld:(id,lab,inner)=>`<label for="${id}">${lab}${inner}</label>`,
num:(id,v,a='')=>`<input id="${id}" type="number" inputmode="decimal" min="0" step="any" value="${v}" ${a}>`,
sel:(id,lab,list,on)=>`<label for="${id}">${lab}<select id="${id}">${SV.h.opt(list,on)}</select></label>`,
chk:(id,lab,on)=>`<label class="c"><input type="checkbox" id="${id}"${on?' checked':''}>${lab}</label>`,
seg:(name,list,on,cls='')=>`<div class="row ${cls}" role="group">${list.map(([v,x])=>`<button type="button" data-${name}="${v}" aria-pressed="${v==on}">${x}</button>`).join('')}</div>`,
// modos de una herramienta, como pestañas
tabs:(name,list,on)=>SV.h.seg(name,list,on,'tabs'),
extra:(t,h,open)=>`<details class="extra"${open?' open':''}><summary>${t}</summary><div>${h}</div></details>`,
press:(el,n,b)=>el.querySelectorAll(`[data-${n}]`).forEach(o=>o.setAttribute('aria-pressed',o==b)),
copy:async(s,btn,ok)=>{const was=btn.dataset.was||(btn.dataset.was=btn.textContent);try{await navigator.clipboard.writeText(s);btn.textContent=ok}catch{btn.textContent='✕'}setTimeout(()=>btn.textContent=was,1600)}};
}
// En el móvil las pestañas se desplazan de lado: la elegida queda siempre a la vista.
globalThis.document?.addEventListener('click',e=>{if(e.target.closest?.('.tabs'))requestAnimationFrame(()=>{const t=document.querySelector('.tabs'),a=t?.querySelector('[aria-pressed=true]');if(a){t.scrollLeft=a.offsetLeft-t.offsetLeft-(t.clientWidth-a.offsetWidth)/2;a.focus({preventScroll:true})}})});
