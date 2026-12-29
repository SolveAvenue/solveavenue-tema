// Convierte los textos en páginas. Lo usan build.mjs (web real) y la vista previa.
// href(id, idioma) da la dirección de una herramienta, de una casa o de la portada si id es null.
SV.count=(l,h)=>{const n=SV.all(l).filter(i=>SV.houseOf(i)==h).length;return n+' '+(l=='es'?n==1?'herramienta':'herramientas':n==1?'tool':'tools')};
// Distintivo de una casa: el icono de su herramienta principal sobre su color
SV.badge=h=>`<span class="badge ${h}">${SV.icon(SV.houses[h].face)}</span>`;
SV.head=(l,href,id)=>{const hs=Object.keys(SV.houses),on=h=>h==id||id&&!SV.houses[id]&&SV.houseOf(id)==h?' aria-current="true"':'',home=l=='es'?'Inicio':'Home',extra=SV.extraLinks?.(l)||[];
// En ordenador las secciones van a la vista; en móvil y tableta, dentro del botón Menú.
return`<header class="top"><a class="brand" href="${href(null)}">${SV.brand}</a><nav class="bar" aria-label="${SV.ui[l].houses}"><a href="${href(null)}"${id?'':' aria-current="true"'}>${home}</a>${hs.map(h=>`<a href="${href(h)}"${on(h)}>${SV.houses[h][l].s}</a>`).join('')}${extra.map(([u,n])=>`<a href="${u}">${n}</a>`).join('')}</nav><details class="menu"><summary><i aria-hidden="true"></i>${l=='es'?'Menú':'Menu'}</summary><nav aria-label="Menu"><a class="start-link" href="${href(null)}"><span><b>${home}</b></span></a>${hs.map(h=>`<a href="${href(h)}"${on(h)}>${SV.badge(h)}<span><b>${SV.houses[h][l].n}</b><small>${SV.count(l,h)}</small></span></a>`).join('')}${extra.map(([u,n])=>`<a class="start-link" href="${u}"><span><b>${n}</b></span></a>`).join('')}</nav></details><a class="sa-lang" href="${href(SV.has(l=='es'?'en':'es',id)?id:SV.subs[id].p,l=='es'?'en':'es')}" lang="${l=='es'?'en':'es'}" hreflang="${l=='es'?'en':'es'}">${SV.ui[l].other}</a></header>`};
SV.foot=l=>`<footer class="foot"><p>${SV.ui[l].foot}</p><p>${SV.ui[l].help}</p></footer>`;
// Fila de una herramienta: icono, nombre y habitación. Con long, también lo que hace.
SV.row=(l,i,href,long)=>{const h=SV.houseOf(i),H=SV.houses[h];return`<a class="tl ${h}" href="${href(i)}"><span class="ti">${SV.icon(i)}</span><span class="tx"><b>${SV.t[l][i].n}</b><small>${SV.subs[i]?SV.t[l][SV.subs[i].p].n:H[l].rooms[H.tools.indexOf(i)]}</small>${long?`<span class="d">${SV.t[l][i].d}</span>`:''}</span></a>`};
SV.rooms=(l,h,href,long)=>`<div class="rooms${long?' long':''}">${SV.houses[h].tools.map(i=>SV.row(l,i,href,long)).join('')}</div>`;
// Casos concretos que cuelgan de una herramienta: su página, sus hermanas y la herramienta general
SV.more=(l,id,href)=>{const p=SV.subs[id]?.p||id,k=[...(id==p?[]:[p]),...SV.kids(l,p).filter(i=>i!=id)];return SV.topic[p]&&k.length?`<section class="others topic"><h2>${SV.topic[p][l]}</h2><div class="rooms three">${k.map(i=>SV.row(l,i,href)).join('')}</div></section>`:''};
SV.cases=(l,href,h)=>{if(h)return Object.keys(SV.topic).filter(p=>SV.houseOf(p)==h&&SV.kids(l,p).length).map(p=>`<section class="others topic"><h2>${SV.topic[p][l]}</h2><div class="rooms three">${SV.kids(l,p).map(i=>SV.row(l,i,href)).join('')}</div></section>`).join('');const k=SV.all(l).filter(i=>SV.subs[i]&&(!h||SV.houseOf(i)==h));return k.length?`<section class="others topic"><h2>${SV.ui[l].cases}</h2><div class="rooms three">${k.map(i=>SV.row(l,i,href)).join('')}</div></section>`:''};
SV.search=l=>`<form id="find" role="search"><input id="q" type="search" autocomplete="off" placeholder="${SV.ui[l].ph}" aria-label="${SV.ui[l].ph}"><div id="hits" role="status"></div></form>`;
SV.home=(l,href)=>{const u=SV.ui[l];return`<div class="hero">${SV.head(l,href,null)}<div class="lead"><h1>${u.h1}</h1><p>${u.sub}</p><p class="who-line">${SV.homeLine?.(l)||''}</p>${SV.search(l)}<nav class="pop" aria-label="${u.pop}"><span>${u.pop}</span>${u.popl.map(([i,n])=>`<a href="${href(i)}">${n}</a>`).join('')}</nav></div><div class="map"><div class="scene">${SV.estate()}${Object.keys(SV.houses).map(h=>{const[x,y]=SV.pin(h);return`<a class="pin ${h}" style="left:${x}%;top:${y}%" href="${href(h)}">${SV.badge(h)}<span class="long">${SV.houses[h][l].n}</span><span class="short">${SV.houses[h][l].s}</span></a>`}).join('')}</div></div></div>
<main>${SV.feats(l,href)}<h2 class="hh">${u.all}</h2>${Object.keys(SV.houses).map(h=>{const H=SV.houses[h][l];return`<section class="house ${h}"><div class="face">${SV.model(h)}</div><div class="who"><h2><a href="${href(h)}">${H.n}</a></h2><p>${H.d}</p></div>${SV.rooms(l,h,href)}</section>`}).join('')}${SV.author?.(l)||''}</main>`+SV.foot(l)};
SV.housePage=(l,h,href)=>{const H=SV.houses[h][l],u=SV.ui[l];return`<div class="band">${SV.head(l,href,h)}<div class="intro"><div><p class="crumb"><a href="${href(null)}">${u.home}</a></p><h1>${H.n}</h1><p>${H.d}</p></div>${SV.model(h)}</div></div><main class="${h}">${SV.houseIntro?.(l,h)||''}${SV.houseExtra?.(l,h,href)||''}${SV.example?.(l,h)||''}${SV.xp?.(l,h)||''}${SV.guideLink?.(l,h)||''}${SV.rooms(l,h,href,true)}${SV.cases(l,href,h)}${SV.houseFaq?.(l,h)||''}<section class="others"><h2>${u.more}</h2><div class="chips">${Object.keys(SV.houses).filter(x=>x!=h).map(x=>`<a class="chip" href="${href(x)}">${SV.badge(x)}<b>${SV.houses[x][l].n}</b></a>`).join('')}</div></section></main>`+SV.foot(l)};
SV.page=(l,id,href)=>{const u=SV.ui[l],t=SV.t[l][id],tb=SV.table(id,l),h=SV.houseOf(id),H=SV.houses[h];return`<div class="band">${SV.head(l,href,id)}<div class="intro"><div><p class="crumb"><a href="${href(null)}">${u.home}</a><a href="${href(h)}">${H[l].n}</a>${SV.subs[id]?`<a href="${href(SV.subs[id].p)}">${SV.t[l][SV.subs[id].p].n}</a>`:`<span>${H[l].rooms[H.tools.indexOf(id)]}</span>`}</p><h1>${t.h1}</h1><p>${t.d}</p></div>${SV.model(h)}</div></div>
<main class="${h}"><section id="tool" class="tool" data-tool="${id}"></section>${SV.helpBox?.(l,id)||''}${SV.fig?.(l,id)||''}
<div class="read${id=='maleta'||id=='bancal'?' stack':''}">${id=='maleta'||id=='bancal'?`${tb?`<section><h2>${u.size}</h2><table><thead><tr>${tb.h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${tb.r.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></section>`:''}`:''}<section><h2>${u.how}</h2><p>${t.how}</p>${SV.guide?.[l]?.[id]||''}<h2 class="sp">${u.faq}</h2>${t.faq.map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join('')}${t.src.length?`<p class="src">${u.src}: ${t.src.map(([n,x])=>`<a href="${x}" target="_blank" rel="noopener">${n}</a>`).join(', ')}.</p>`:''}${t.more?`<p>${t.more[0]} <a href="${t.more[2]}">${t.more[1]}</a>.</p>`:''}</section>${id=='maleta'||id=='bancal'?'':`${tb?`<section><h2>${u.size}</h2><table><thead><tr>${tb.h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${tb.r.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></section>`:''}`}</div>
${SV.byline?.(l,id)||''}${SV.more(l,id,href)}<section class="others"><h2>${u.rel}</h2><div class="rooms three">${t.rel.map(i=>SV.row(l,i,href)).join('')}</div></section></main>`+SV.foot(l)};
SV.any=(l,id,href)=>!id?SV.home(l,href):SV.houses[id]?SV.housePage(l,id,href):SV.page(l,id,href);
// El menú de casas se cierra al pulsar fuera o con Escape
if(typeof document!='undefined'){const shut=e=>document.querySelectorAll('.menu[open]').forEach(m=>{if(e.type=='keydown'?e.key=='Escape':!m.contains(e.target))m.open=false});document.addEventListener('click',shut);document.addEventListener('keydown',shut)}
// Pone en marcha lo interactivo de la página que haya en pantalla.
SV.start=(l,href)=>{SV.href=href;SV.answerOff?.();const tool=document.getElementById('tool');if(tool)SV.mount[tool.dataset.tool](tool,l);
if(SV.startFeats)SV.startFeats(l);
SV.fold();if(tool){SV.answer(tool,l);SV.shareBox(tool,l)}
const q=document.getElementById('q');if(!q)return;const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),stop=new Set('que como para por con una uno los las del no puedo estoy esto tengo necesito quiero me mi en el la un de es se si al hay hacer the and how what for can does with do is it my am to in of cant not dont need want have this feeling feel'.split(' '));let hits=[];
q.oninput=()=>{const w=norm(q.value).split(/[^a-z0-9]+/).filter(x=>x.length>1&&!stop.has(x));
const sc=SV.all(l).map(i=>{const t=SV.t[l][i],ti=norm(t.h1+' '+t.r).split(/[^a-z0-9]+/),bag=[...norm(t.kw).split(' '),...ti];return[i,w.reduce((a,x)=>a+(ti.includes(x)?3:bag.includes(x)?2:x.length>2&&bag.some(b=>b.startsWith(x)||(b.length>3&&x.startsWith(b)&&x.length-b.length<3))?1:0),0)]});
const top=Math.max(...sc.map(x=>x[1]));hits=w.length?sc.filter(x=>x[1]>0&&x[1]>=top/2).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,5):[];
document.getElementById('hits').innerHTML=hits.length?hits.map(i=>`<a href="${href(i)}">${SV.icon(i)}<b>${SV.t[l][i].h1}</b></a>`).join(''):w.length?`<p>${SV.ui[l].nores}</p>`:''};
document.getElementById('find').onsubmit=e=>{e.preventDefault();if(hits[0])location.href=href(hits[0])}};

// Las preguntas frecuentes se abren al tocarlas: la página se ve corta y el texto sigue en ella.
SV.fold=()=>document.querySelectorAll('.read h3').forEach(h=>{const p=h.nextElementSibling;if(p?.tagName!='P'||h.closest('details'))return;const d=document.createElement('details'),s=document.createElement('summary');d.className='q';h.before(d);s.append(h);d.append(s,p)});
// En el móvil el resultado suele quedar fuera de la pantalla: tras tocar un dato, un aviso abajo lo dice y lleva hasta él.
SV.answer=(tool,l)=>{const b=document.createElement('button');b.type='button';b.className='answer';b.hidden=true;document.body.append(b);let on=false;
const big=()=>tool.querySelector('.big'),show=()=>{const r=big(),q=r?.getBoundingClientRect(),t=tool.getBoundingClientRect();b.hidden=!(on&&q&&q.height&&(q.top>innerHeight-60||q.bottom<0)&&t.bottom>120&&t.top<innerHeight);if(!b.hidden){b.innerHTML=`<span></span><small>${l=='es'?'Ver':'See'}</small>`;b.firstChild.textContent=r.textContent}},touch=()=>{on=true;requestAnimationFrame(show)};
b.onclick=()=>big()?.scrollIntoView({behavior:'smooth',block:'center'});tool.addEventListener('input',touch);tool.addEventListener('change',touch);addEventListener('scroll',show,{passive:true});
SV.answerOff=()=>{b.remove();removeEventListener('scroll',show);SV.answerOff=null}};

// Debajo de tres calculadoras: copiar o compartir el resultado con sus medidas, y el código para ponerla en otra web.
SV.shareIds=['cuadros','bancal','pareja'];
SV.shareText=tool=>{const t=e=>{if(!e)return'';if(e.nodeType==3)return e.textContent.replace(/\s+/g,' ').trim();const c=e.cloneNode(true);c.querySelectorAll('[aria-hidden],i,svg').forEach(n=>n.remove());c.querySelectorAll('br').forEach(n=>n.replaceWith('\n'));return c.textContent.replace(/[^\S\n]+/g,' ').trim()},data=[],seen=new Set();
tool.querySelectorAll('input,select,[aria-pressed=true]').forEach(e=>{if(!e.offsetParent&&e.type!='checkbox')return;
if(e.matches('[aria-pressed]')){const q=e.closest('.row')?.previousElementSibling;data.push((q?.matches('.lab')?t(q)+': ':'')+t(e));return}
if(e.type=='checkbox'){if(e.checked)data.push(t(e.closest('label')));return}
const lab=e.closest('label'),name=lab?t([...lab.childNodes].find(n=>n.nodeType==3&&n.textContent.trim())):'',v=e.tagName=='SELECT'?t(e.selectedOptions[0]):e.value.trim();
if(v){const line=(name||e.getAttribute('aria-label')||'')+(name||e.getAttribute('aria-label')?': ':'')+v;data.push(line)}});
const res=[...tool.querySelectorAll('.res>p,.res table tr')].map(e=>e.matches('tr')?[...e.cells].map(t).join(' | '):t(e)).filter(x=>x&&!seen.has(x)&&seen.add(x));
return res.length?[...res,'',...data].join('\n'):''};
SV.shareBox=(tool,l)=>{const id=tool.dataset.tool;if(!SV.shareIds.includes(id))return;const E=l=='es',url=location.origin+location.pathname,
x=E?{s:'Compartir con medidas',c:'Copiar con medidas y enlace',ok:'Copiado',t:'Pon esta calculadora en tu web',p:'Copia este código y pégalo en tu página. Es gratis y no lleva anuncios.',b:'Copiar el código'}
:{s:'Share with measurements',c:'Copy with measurements and link',ok:'Copied',t:'Put this calculator on your site',p:'Copy this code and paste it into your page. It is free and has no ads.',b:'Copy the code'};
const box=document.createElement('div');box.className='share';
box.innerHTML=`<div class="row"><button type="button" data-share="${navigator.share?'s':'c'}">${navigator.share?x.s:x.c}</button></div>`;
if(!SV.embed){const code=`<iframe src="${url}?embed=1" title="${SV.t[l][id].n} | ${SV.brand}" width="100%" height="${{cuadros:1000,bancal:1100,pareja:1500}[id]}" style="border:1px solid #ddd;border-radius:12px" loading="lazy"></iframe>\n<p><a href="${location.origin}/" rel="nofollow">${SV.brand}</a></p>`;
box.innerHTML+=SV.h.extra(x.t,`<p>${x.p}</p><textarea readonly rows="5" aria-label="${x.t}">${SV.h.esc(code)}</textarea><button type="button" data-share="e">${x.b}</button>`)}
tool.after(box);
box.onclick=e=>{const b=e.target.closest('[data-share]');if(!b)return;const k=b.dataset.share;if(k=='e')return SV.h.copy(box.querySelector('textarea').value,b,x.ok);
const text=SV.shareText(tool);if(!text)return;const all=`${SV.t[l][id].n}\n${text}\n\n${url}`;
if(k=='s')navigator.share({text:all}).catch(()=>{});else SV.h.copy(all,b,x.ok)}};
