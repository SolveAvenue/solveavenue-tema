// ¿A qué altura lo cuelgo?: tele, espejo, perchero y lámpara
{
const{$,nf,num,seg,press,st,save}=SV.h,M=SV.mount;
const N=(id,t,v)=>`<label for="${id}">${t}${num(id,v)}</label>`;
M.altura=(el,lang)=>{const E=lang=='es',U=E?' cm':' in',F=q=>nf(E?Math.round(q):Math.round(q*2)/2,lang,1)+U;
const x=E?{tabs:[['tv','Tele'],['mir','Espejo'],['hook','Perchero'],['lamp','Lámpara']],
tv:{d:'Tamaño de la tele, en pulgadas',eye:'Altura de tus ojos sentado',f:'Alto del mueble de debajo (0 si no hay)',dist:'Distancia del sofá a la tele',t:'Medidas en centímetros, desde el suelo. Los ojos sentados suelen quedar entre 100 y 115 cm.'},
mk:[['sink','Sobre el lavabo'],['furn','Sobre un mueble'],['full','De cuerpo entero'],['wall','Pared libre']],
mir:{sink:'Altura del borde del lavabo',furn:'Alto del mueble',tall:'Estatura de la persona más alta',short:'Estatura de la persona más baja',H:'Alto del espejo',h:'Del borde de arriba al enganche'},
who:[['adult','Adultos'],['tall','Muy altos'],['teen','Adolescentes'],['kid','Niños'],['baby','2 a 4 años'],['wheel','Silla de ruedas']],
hook:{len:'Largo de la prenda más larga',base:'Alto de banco o mueble debajo (0 si no hay)',w:'Ancho de pared disponible',n:'Cuántos ganchos'},
lk:[['dine','Mesa de comedor'],['isle','Isla o barra'],['bed','Mesilla']],
lamp:{s:'Alto de la mesa o barra',c:'Altura del techo',fx:'Alto de la lámpara, sin el cable',bed:'Alto de la cama con colchón',eye:'Tus ojos por encima del colchón, apoyado en la almohada',tab:'Alto de la mesilla',sh:'Alto de la pantalla'}}
:{tabs:[['tv','TV'],['mir','Mirror'],['hook','Coat hooks'],['lamp','Lamp']],
tv:{d:'TV size, in inches',eye:'Your eye height when seated',f:'Height of the stand below (0 if none)',dist:'Distance from the couch to the TV',t:'All in inches, measured from the floor. Seated eyes are usually 40 to 45 inches up.'},
mk:[['sink','Over a sink'],['furn','Over furniture'],['full','Full length'],['wall','Bare wall']],
mir:{sink:'Height of the sink rim',furn:'Height of the furniture',tall:'Height of the tallest person',short:'Height of the shortest person',H:'Mirror height',h:'Top edge down to the hanger'},
who:[['adult','Adults'],['tall','Very tall'],['teen','Teens'],['kid','Kids'],['baby','Ages 2 to 4'],['wheel','Wheelchair']],
hook:{len:'Length of your longest coat',base:'Bench or shoe rack below (0 if none)',w:'Wall width you have',n:'How many hooks'},
lk:[['dine','Dining table'],['isle','Kitchen island'],['bed','Nightstand']],
lamp:{s:'Height of the table or counter',c:'Ceiling height',fx:'Height of the fixture, without the cord',bed:'Bed height with mattress',eye:'Your eyes above the mattress, leaning on pillows',tab:'Nightstand height',sh:'Height of the shade'}};
const s=st('altura-'+lang,E?{tab:'tv',mk:'sink',who:'adult',lk:'dine',d:55,eye:107,f:50,dist:250,sink:85,furn:80,tall:185,short:160,H:120,h:5,len:100,base:0,w:100,n:4,dine:75,isle:90,c:240,fx:30,bed:55,beye:55,tabh:55,sh:25}:{tab:'tv',mk:'sink',who:'adult',lk:'dine',d:55,eye:42,f:20,dist:96,sink:34,furn:32,tall:73,short:63,H:48,h:2,len:40,base:0,w:40,n:4,dine:30,isle:36,c:96,fx:12,bed:24,beye:22,tabh:24,sh:10});
const g=a=>`<div class="g2">${a.join('')}</div>`,I=(k,t)=>N('z'+k,t,s[k]);
el.innerHTML=seg('at',x.tabs,s.tab,'tabs')+`<div class="two"><div id="zf"></div><div class="res" id="wr" aria-live="polite"></div></div>`;
const form=()=>{let h='';
if(s.tab=='tv')h=g([I('d',x.tv.d),I('eye',x.tv.eye),I('f',x.tv.f),I('dist',x.tv.dist)])+`<small>${x.tv.t}</small>`;
if(s.tab=='mir'){h=seg('am',x.mk,s.mk);const m=x.mir;h+=s.mk=='full'?g([I('tall',m.tall),I('short',m.short),I('H',m.H),I('h',m.h)]):g([...(s.mk=='sink'?[I('sink',m.sink)]:s.mk=='furn'?[I('furn',m.furn)]:[]),I('H',m.H),I('h',m.h)])}
if(s.tab=='hook')h=seg('aw',x.who,s.who)+g([I('len',x.hook.len),I('base',x.hook.base),I('w',x.hook.w),I('n',x.hook.n)]);
if(s.tab=='lamp'){const l=x.lamp;h=seg('al',x.lk,s.lk)+(s.lk=='bed'?g([I('bed',l.bed),I('beye',l.eye),I('tabh',l.tab),I('sh',l.sh)]):g([I(s.lk,l.s),I('c',l.c),I('fx',l.fx)]))}
$('zf').innerHTML=h};
const res=(big,cls,lines,svg='')=>$('wr').innerHTML=`<p class="big ${cls}">${big}</p>${lines.filter(Boolean).map(t=>`<p>${t}</p>`).join('')}${svg}`;
// dibujo de perfil: la pieza a su altura sobre una escala desde el suelo
const draw=(top,bot,under,eye,wf=.4,hooks=0)=>{const u=E?1:1/2.54,H=Math.max(230*u,top+20*u),W=H*1.25,Y=q=>H-q;return`<svg viewBox="0 0 ${W} ${H+6*u}" aria-hidden="true"><rect width="${W}" height="${H}" fill="var(--floor)"/><path d="M0 ${H}H${W}" stroke="var(--ink)" stroke-width="${2*u}"/>${under?`<rect x="${W*.22}" y="${Y(under)}" width="${W*.56}" height="${under}" fill="var(--line)"/>`:''}<rect x="${W*(1-wf)/2}" y="${Y(top)}" width="${W*wf}" height="${Math.max(top-bot,2*u)}" fill="var(--card)" stroke="var(--c)" stroke-width="${3*u}"/>${Array.from({length:hooks},(_,i)=>`<circle cx="${W*((1-wf)/2+wf*(i+.5)/hooks)}" cy="${Y(bot)+5*u}" r="${3*u}" fill="var(--ink)"/>`).join('')}${eye?`<path d="M0 ${Y(eye)}H${W}" stroke="var(--no)" stroke-width="${1.5*u}" stroke-dasharray="${6*u} ${5*u}"/>`:''}</svg>`};
const out=()=>{save();const v={};for(const k in s)v[k]=+s[k]||0;const q=E?1:1/2.54;
if(s.tab=='tv'){if(!(v.d&&v.eye&&v.dist))return;const sh=v.d*(E?2.54:1)*.49,gap=8*q,c=v.f?Math.max(v.eye,v.f+gap+sh/2):v.eye,top=c+sh/2,bot=c-sh/2,a=Math.round(Math.atan(Math.max(0,top-v.eye)/v.dist)*180/Math.PI);
res(E?`Centro a ${F(c)} del suelo`:`Center ${F(c)} from the floor`,a>35?'no':c>v.eye+10*q?'mid':'yes',[
E?`El borde de abajo queda a <b>${F(bot)}</b> y el de arriba a <b>${F(top)}</b>. Una tele de ${v.d} pulgadas mide unos ${F(sh)} de alto, más el marco.`:`The bottom edge sits at <b>${F(bot)}</b> and the top at <b>${F(top)}</b>. A ${v.d} inch TV is about ${F(sh)} tall, plus the bezel.`,
c>v.eye+1&&(E?'El mueble obliga a subirla por encima de tus ojos. Un mueble más bajo ayuda.':'The stand pushes it above eye level. A lower stand helps.'),
E?`Para ver el borde de arriba levantas la vista ${a}°. ${a>35?'Pasa de los 35° que se ponen como tope: bájala o usa un soporte inclinable.':'El tope que se suele dar es 35°.'}`:`To see the top edge you look up ${a}°. ${a>35?'That is past the usual 35° limit, so lower it or use a tilting mount.':'The usual limit is 35°.'}`,
E?`Marca en la pared el centro de la tele y coloca el soporte según dónde caigan sus anclajes. ¿Dudas del tamaño? Mira <a href="${SV.href('tele')}">qué tele te conviene</a>.`:`Mark the center of the screen on the wall, then place the mount according to where its arms attach. Not sure about the size? See <a href="${SV.href('tele')}">what size TV to get</a>.`],draw(top,bot,v.f,v.eye))}
if(s.tab=='mir'){let bot,top,l1,big,cls='yes',under=0,eye=0;
if(s.mk=='sink'){bot=v.sink+18*q;if(E)bot=v.sink+18;else bot=v.sink+7;top=bot+v.H;under=v.sink;l1=E?`Deja entre 13 y 25 cm sobre el lavabo y comprueba que el grifo no lo toque.`:`Leave 5 to 10 inches above the sink and check that the faucet clears it.`}
if(s.mk=='furn'){const tallF=v.furn>=(E?76:30);under=v.furn;if(tallF){bot=v.furn+(E?15:6);l1=E?'Sobre un mueble, deja de 10 a 20 cm entre el mueble y el espejo.':'Over furniture, leave 4 to 8 inches between it and the mirror.'}else{bot=(E?152:60)-v.H/2;if(bot<v.furn+(E?10:4))bot=v.furn+(E?15:6);l1=E?'Con un mueble bajo, el centro del espejo va a unos 147 a 157 cm del suelo.':'With low furniture, the mirror center goes 58 to 62 inches up.'}top=bot+v.H}
if(s.mk=='wall'){bot=(E?152:60)-v.H/2;top=bot+v.H;l1=E?'En una pared libre, el centro a unos 152 cm, algo más si en casa sois altos.':'On a bare wall, center it about 60 inches up, a bit higher in a tall household.'}
if(s.mk=='full'){const off=E?11:4.5,se=v.short-off,te=v.tall-off,bmax=se/2,tmin=(te+v.tall)/2,need=tmin-bmax,ok=v.H>=need-.5;eye=te;bot=ok?Math.max(0,((tmin-v.H)+bmax)/2):Math.max(0,bmax);top=bot+v.H;if(!ok)cls='mid';
l1=E?`Para verse de pies a cabeza, el borde de abajo no debe pasar de <b>${F(bmax)}</b> y el de arriba debe llegar a <b>${F(tmin)}</b>. Hace falta un espejo de al menos <b>${F(need)}</b>${ok?'':', y el tuyo se queda corto'}.`:`To see head to toe, the bottom edge should be no higher than <b>${F(bmax)}</b> and the top must reach <b>${F(tmin)}</b>. You need a mirror at least <b>${F(need)}</b> tall${ok?'':', and yours is shorter'}.`}
if(!v.H)return;big=E?`Borde de abajo a ${F(bot)}`:`Bottom edge at ${F(bot)}`;
res(big,cls,[l1,E?`El borde de arriba queda a ${F(top)}. El clavo va a <b>${F(top-v.h)}</b> del suelo.`:`The top edge ends up at ${F(top)}. The nail goes <b>${F(top-v.h)}</b> from the floor.`],draw(top,bot,under,eye,s.mk=='full'?.16:.26))}
if(s.tab=='hook'){const H={adult:[160,63],tall:[170,67],teen:[142,56],kid:[99,39],baby:[69,27],wheel:[112,44]}[s.who][E?0:1],n=Math.max(1,Math.min(20,Math.round(v.n)||1)),sp=v.w/n,low=H-v.len,hit=low<v.base+(E?3:1),at=Array.from({length:n},(_,i)=>F(sp/2+i*sp));
res(E?`Ganchos a ${F(H)} del suelo`:`Hooks ${F(H)} from the floor`,hit?'mid':'yes',[
s.who=='wheel'&&(E?'La norma de accesibilidad de EE. UU. (ADA) pone el máximo en 122 cm; en España consulta el código técnico si es un local.':'The ADA accessibility standard caps reach at 48 inches.'),
v.len&&(hit?(E?`Ojo: tu prenda de ${F(v.len)} llegaría ${v.base?'a tocar el mueble de abajo':'al suelo'}. Sube el perchero o cuélgala en otro sitio.`:`Careful: your ${F(v.len)} coat would reach the ${v.base?'bench below':'floor'}. Move the rail up or hang it elsewhere.`):(E?`La prenda más larga queda a ${F(low)} del suelo.`:`Your longest coat ends ${F(low)} above the floor.`)),
v.w&&(E?`Con ${n} ganchos en ${F(v.w)}, hay ${F(sp)} entre ellos. Márcalos desde el extremo izquierdo a ${at.join(', ')}.`:`With ${n} hooks on ${F(v.w)}, they sit ${F(sp)} apart. Mark them from the left end at ${at.join(', ')}.`),
v.w&&sp<(E?25:10)&&(E?'Quedan muy juntos para abrigos. Con menos de 25 cm se pisan: pon menos ganchos o dos filas (una a 163 cm y otra a 102 cm).':'That is tight for coats. Under 10 inches they crowd each other, so use fewer hooks or two rows (64 and 40 inches).')],draw(H+(E?4:1.5),H-(E?4:1.5),v.base,0,.4,n))}
if(s.tab=='lamp'){if(s.lk=='bed'){const eyeH=v.bed+v.beye,need=eyeH-v.tabh+v.sh;if(!(v.bed&&v.tabh))return;
res(E?`Lámpara de unos ${F(need)}`:`A lamp about ${F(need)} tall`,need>0?'yes':'mid',[
E?`Así el borde de abajo de la pantalla queda a la altura de tus ojos, a ${F(eyeH)} del suelo: ves para leer sin mirar la bombilla.`:`That puts the bottom of the shade at your eye level, ${F(eyeH)} from the floor, so you can read without seeing the bulb.`,
E?'Para un aplique, pon la parte baja de la pantalla a esa misma altura. Es una regla práctica, ajústala sentado en tu cama.':'For a wall sconce, put the bottom of the shade at that same height. This is a rule of thumb, so check it sitting in your own bed.'],draw(v.tabh+need,eyeH,v.tabh,eyeH,.2))}
else{const surf=v[s.lk];if(!(surf&&v.c))return;const extra=Math.max(0,v.c-(E?244:96))*(E?7.5/30:3/12),gap=(E?84:33)+extra,bot=surf+gap,drop=v.c-bot-v.fx;
res(E?`Parte baja a ${F(bot)} del suelo`:`Bottom ${F(bot)} from the floor`,drop<0?'no':'yes',[
E?`Son ${F(gap)} sobre ${s.lk=='dine'?'la mesa':'la encimera'}.${extra>=3*q?' Ya he sumado unos centímetros por el techo alto.':''} Entre 76 y 91 cm es el margen habitual.`:`That is ${F(gap)} above the ${s.lk=='dine'?'table':'counter'}.${extra>=3*q?' I already added a little for the tall ceiling.':''} 30 to 36 inches is the usual range.`,
drop<0?(E?`No cabe: con ese techo la lámpara quedaría más baja. Busca una más plana o de techo.`:`It does not fit: with that ceiling the fixture would hang lower. Pick a shallower one or a flush mount.`):(E?`Deja <b>${F(drop)}</b> de cable o cadena entre el techo y la lámpara.`:`Leave <b>${F(drop)}</b> of cord or chain between the ceiling and the fixture.`)],draw(bot+v.fx,bot,surf,0,.22))}}};
el.oninput=e=>{const k=(e.target.id||'').slice(1);if(e.target.id[0]=='z'&&k in s){s[k]=e.target.value;out()}};
el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;for(const[a,k]of[['at','tab'],['am','mk'],['aw','who'],['al','lk']])if(d[a]){s[k]=d[a];press(el,a,b);form();out()}};
form();out()};
}
