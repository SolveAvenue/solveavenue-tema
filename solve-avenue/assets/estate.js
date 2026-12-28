// El barrio: casas en perspectiva isométrica dibujadas por código. SV.estate() es la vista completa y SV.model(id), una casa sola.
{
const S=20,P=(x,y,z=0)=>[+((x-y)*.866*S).toFixed(1),+((x+y)*.5*S-z*S).toFixed(1)];
const poly=(pts,f,a='')=>`<path d="M${pts.map(p=>P(...p).join(' ')).join('L')}Z" fill="${f}"${a}/>`;
const hull=p=>{p=[...p].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=q=>{const r=[];for(const k of q){while(r.length>1&&c(r[r.length-2],r[r.length-1],k)<=0)r.pop();r.push(k)}r.pop();return r};return[...h(p),...h([...p].reverse())]};
const shade=(x,y,w,d,h)=>{const b=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]];return poly(hull([...b,...b.map(([a,c])=>[a+h*.75,c-h*.12])]),'var(--shade)')};
const L='var(--wl)',R='var(--wr)',T='var(--wt)';
const box=(x,y,z,w,d,h,t=T,l=L,r=R)=>poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],l)+poly([[x+w,y+d,z],[x+w,y,z],[x+w,y,z+h],[x+w,y+d,z+h]],r)+poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],t);
// ventanas: en la cara izquierda (y fija) o derecha (x fija)
const wl=(x,y,z,w,h,f='var(--glass)')=>poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],f);
const wr=(x,y,z,d,h,f='var(--glass2)')=>poly([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],f);
const mull=(x,y,z,w,h,n)=>Array.from({length:n-1},(_,i)=>wl(x+w*(i+1)/n-.04,y,z,.08,h,L)).join('');
// tejados a dos aguas, con la cumbrera a lo largo de x o de y
const gx=(x,y,z,w,d,h,c,o=.35)=>{const m=y+d/2,k=h*o/(d/2);return poly([[x-o,y-o,z-k],[x+w+o,y-o,z-k],[x+w+o,m,z+h],[x-o,m,z+h]],c[1])+poly([[x+w,y,z],[x+w,y+d,z],[x+w,m,z+h]],R)+poly([[x-o,y+d+o,z-k],[x+w+o,y+d+o,z-k],[x+w+o,m,z+h],[x-o,m,z+h]],c[0])+poly([[x+w+o,y+d+o,z-k],[x+w+o,m,z+h],[x+w+o,m,z+h-.22],[x+w+o,y+d+o,z-k-.22]],c[2])+poly([[x+w+o,y-o,z-k],[x+w+o,m,z+h],[x+w+o,m,z+h-.22],[x+w+o,y-o,z-k-.22]],c[2])+poly([[x-o,y+d+o,z-k],[x+w+o,y+d+o,z-k],[x+w+o,y+d+o,z-k-.2],[x-o,y+d+o,z-k-.2]],c[2])};
const gy=(x,y,z,w,d,h,c,o=.35)=>{const m=x+w/2,k=h*o/(w/2);return poly([[x-o,y-o,z-k],[x-o,y+d+o,z-k],[m,y+d+o,z+h],[m,y-o,z+h]],c[0])+poly([[x,y+d,z],[x+w,y+d,z],[m,y+d,z+h]],L)+poly([[x+w+o,y-o,z-k],[x+w+o,y+d+o,z-k],[m,y+d+o,z+h],[m,y-o,z+h]],c[1])+poly([[x-o,y+d+o,z-k],[m,y+d+o,z+h],[m,y+d+o,z+h-.22],[x-o,y+d+o,z-k-.22]],c[2])+poly([[x+w+o,y+d+o,z-k],[m,y+d+o,z+h],[m,y+d+o,z+h-.22],[x+w+o,y+d+o,z-k-.22]],c[2])+poly([[x+w+o,y+d+o,z-k],[x+w+o,y-o,z-k],[x+w+o,y-o,z-k-.2],[x+w+o,y+d+o,z-k-.2]],c[2])};
const tree=(x,y,s=1)=>{const[a,b]=P(x,y),r=S*s;return `<ellipse cx="${a+r*.75}" cy="${b+r*.05}" rx="${r*1.15}" ry="${r*.45}" fill="var(--shade)"/><path d="M${a} ${b}v${-r*1.1}" stroke="var(--trunk)" stroke-width="${r*.16}"/><circle cx="${a}" cy="${b-r*1.85}" r="${r}" fill="var(--leaf2)"/><path d="M${a-r} ${b-r*1.85}a${r} ${r} 0 0 1 ${r*1.55} ${-r*.83}q${-r*.1} ${r*1.2} ${-r*1.25} ${r*1.45}a${r} ${r} 0 0 1 ${-r*.3} ${-r*.62}z" fill="var(--leaf)"/>`};
const pine=(x,y,s=1)=>{const[a,b]=P(x,y),r=S*s;return `<ellipse cx="${a+r*.6}" cy="${b}" rx="${r}" ry="${r*.35}" fill="var(--shade)"/><path d="M${a-r*.75} ${b-r*.3}L${a} ${b-r*3.6}L${a+r*.75} ${b-r*.3}Q${a} ${b+r*.15} ${a-r*.75} ${b-r*.3}z" fill="var(--leaf2)"/><path d="M${a-r*.75} ${b-r*.3}L${a} ${b-r*3.6}L${a+r*.05} ${b-r*.05}Q${a-r*.4} ${b-r*.05} ${a-r*.75} ${b-r*.3}z" fill="var(--leaf)"/>`};
const hedge=(x,y,w,d)=>shade(x,y,w,d,.6)+box(x,y,0,w,d,.6,'var(--leaf)','var(--leaf2)','var(--leaf3)');
const ro=n=>[`var(--${n}1)`,`var(--${n}2)`,`var(--${n}3)`];
const slab=(x,y,w,d,f='var(--path)')=>poly([[x,y],[x+w,y],[x+w,y+d],[x,y+d]],f);
// Cada casa ocupa una parcela de 11 × 11
const H={
move:()=>{const c=ro('move');return slab(1,8.2,3.2,2.8)+slab(6.6,7,1,4)
+shade(1,3.4,3.4,4.6,2.6)+shade(4.4,1.6,5,5.4,5.2)+tree(2,1.6,1.05)
+box(1,3.4,0,3.4,4.6,2.4)+gx(1,3.4,2.4,3.4,4.6,1.5,c)+wl(1.5,8,0,2.4,1.8,'var(--door)')+[.45,.9,1.35].map(z=>wl(1.5,8,z,2.4,.05,L)).join('')
+box(4.4,1.6,0,5,5.4,4.6)+gy(4.4,1.6,4.6,5,5.4,2.3,c)
+wl(6.6,7,0,1,2,'var(--move1)')+wl(4.9,7,.7,1.2,1.2)+wl(8,7,.7,1,1.2)+[4.9,6.5,8].map(x=>wl(x,7,2.9,1,1.2)).join('')+wr(9.4,2.3,.7,1.5,1.2)+wr(9.4,4.8,.7,1.5,1.2)+wr(9.4,2.3,2.9,1.5,1.2)+wr(9.4,4.8,2.9,1.5,1.2)
+shade(1.7,8.9,1.7,1.9,1)+box(1.7,8.7,.25,1.7,2.2,.6,'var(--car)','var(--car2)','var(--car3)')+box(1.9,9,.85,1.3,1.4,.5,'var(--car)','var(--glass)','var(--glass2)')+box(5.6,8.4,0,.9,.9,.8,'#d9b27c','#c0925a','#a37844')+box(5.7,9.6,0,.7,.7,.55,'#d9b27c','#c0925a','#a37844')+hedge(8.6,8.2,2,.6)+tree(10.3,9.8,.75)},
kitchen:()=>{const c=ro('kitchen');return slab(1.4,6.4,8,1.8)+slab(5,8.2,1,2.8)+shade(1.4,2.2,8,4.2,3.2)+tree(1.2,1.2,1)
+box(1.4,2.2,0,8,4.2,3)+gx(1.4,2.2,3,8,4.2,2.2,c)+box(3,3.3,4.2,.8,.8,1.9)
+wl(1.9,6.4,.15,3.4,2.3)+mull(1.9,6.4,.15,3.4,2.3,4)+wl(5.8,6.4,0,1,2.2,'var(--kitchen1)')+wl(7.3,6.4,.9,1.6,1.3)+mull(7.3,6.4,.9,1.6,1.3,2)+wr(9.4,2.9,.9,2.8,1.3)
+box(2.2,7,.0,2.6,.8,.7,'var(--wood)','var(--wood2)','var(--wood3)')
+[0,1,2].map(i=>box(6.8+i*1.3,8.7,0,.9,1.9,.3,'var(--soil)','var(--wood2)','var(--wood3)')+[0,1,2].map(j=>{const[a,b]=P(7.25+i*1.3,9+j*.6,.4);return`<circle cx="${a}" cy="${b-2}" r="6" fill="${i==1?'var(--kitchen1)':'var(--leaf)'}"/>`}).join('')).join('')+tree(2,9.7,.8)},
calm:()=>{const c=ro('calm');return slab(1.6,6.2,8,1.2)+shade(1.6,1.8,4.4,4.4,3)+shade(6,2.8,3.8,3.4,2.4)+pine(1,1.4,1.1)+pine(9.8,1.3,1.2)
+box(1.6,1.8,0,4.4,4.4,3.2)+box(1.3,1.5,3.2,5,5,.35,c[0],c[1],c[2])+wl(2,6.2,.1,1,2.1,'var(--calm1)')+wl(3.4,6.2,.9,2.1,1.7)+mull(3.4,6.2,.9,2.1,1.7,2)

+box(6,2.8,0,3.8,3.4,2.2)+box(5.8,2.6,2.2,4.3,3.9,.3,c[0],c[1],c[2])+wl(6.3,6.2,.1,3.2,1.9)+mull(6.3,6.2,.1,3.2,1.9,3)+wr(9.8,3.3,.1,2.4,1.9)
+slab(5.6,8,4.4,2.3,'var(--wt)')+slab(5.85,8.2,3.9,1.9,'var(--water)')+poly([[6.4,8.7],[8.2,8.7],[8.4,8.85],[6.6,8.85]],'var(--water2)')+box(2.2,8.6,0,2,.6,.45,'var(--wood)','var(--wood2)','var(--wood3)')+pine(1.2,9.9,.8)+tree(4.6,10.2,.6)},
people:()=>{const c=ro('people');return slab(1.6,7,8,1.4)+slab(3.1,8.4,.9,2.6)+slab(7.1,8.4,.9,2.6)+shade(1.6,2.6,4,4.4,6.2)+shade(5.6,2.6,4,4.4,5)+tree(1.1,1.5,1)
+box(1.6,2.6,0,4,4.4,6.2,T,'var(--people1)','var(--people2)')+box(1.5,2.5,6.2,4.2,4.6,.35,'var(--roof)')
+box(5.6,2.6,0,4,4.4,4.8,T)+box(5.5,2.5,4.8,4.2,4.6,.35,c[0],c[1],c[2])
+wl(3.1,7,.3,.9,2,'var(--door)')+[0,2.2,4.1].flatMap(z=>[2,4.4].map(x=>wl(x,7,z+.7,.8,1.3))).join('')+wl(3.15,7,2.9,.8,1.3)+wl(3.15,7,4.8,.8,1.3)+box(3,7,0,1.1,.5,.3)
+wl(7.1,7,.3,.9,2,'var(--people1)')+[0,2.2].flatMap(z=>[6,8.4].map(x=>wl(x,7,z+.7,.8,1.3))).join('')+wl(7.15,7,2.9,.8,1.3)+box(7,7,0,1.1,.5,.3)+[0,2.2].flatMap(z=>[3.2,5.2].map(y=>wr(9.6,y,z+.7,1,1.3))).join('')
+hedge(4.4,9.2,2.2,.6)+box(8.7,9.1,.45,1.3,1.3,.12,'var(--wood)','var(--wood2)','var(--wood3)')+box(9.2,9.6,0,.3,.3,.45,'var(--wood)','var(--wood2)','var(--wood3)')+tree(1.4,9.8,.8)},
travel:()=>{const c=ro('travel');return slab(1.2,7,8.4,1.3)+slab(3,8.3,1,2.7)+shade(1.4,2.4,5,4.6,3.6)+shade(6.4,3.6,3.2,3.4,2.4)+pine(1,1.4,1.05)
+box(6.4,3.6,0,3.2,3.4,2.5)+box(6.2,3.4,2.5,3.6,3.8,.3,c[0],c[1],c[2])+box(1.4,2.4,0,5,4.6,3.4)+gy(1.4,2.4,3.4,5,4.6,3,c,.5)
+wl(3.1,7,.1,1,2,'var(--travel1)')+wl(1.8,7,.8,.9,1.2)+wl(4.7,7,.8,1.2,1.2)+wl(2.7,7,3.3,2.4,1.5)+mull(2.7,7,3.3,2.4,1.5,3)+box(2.3,7,2.9,3.2,.6,.25,'var(--wood)','var(--wood2)','var(--wood3)')+wl(6.8,7,.1,2.4,1.9)+mull(6.8,7,.1,2.4,1.9,3)+wr(9.6,4.2,.8,2.1,1.1)
+box(4.7,8.8,.1,.6,.5,1,'var(--kitchen1)','var(--kitchen2)','var(--kitchen3)')+box(5.6,9,.1,.8,.5,.7,'var(--travel1)','var(--travel2)','var(--travel3)')
+shade(7.4,8.7,2.6,1.5,1.4)+box(7.4,8.7,.25,2.6,1.5,.65,'var(--travel1)','var(--travel1)','var(--travel2)')+box(7.4,8.7,.9,2.6,1.5,.75,'var(--car)','var(--car2)','var(--car3)')+wl(7.7,10.2,1.05,.9,.45)+wl(8.9,10.2,1.05,.8,.45)+wr(10,8.95,1.05,1,.45)+tree(1.5,9.8,.75)}};
H.upkeep=()=>{const c=ro('upkeep');return slab(1.4,6.8,8.2,1.2)+slab(3.4,8,1,3)+shade(1.4,2,5,4.8,5)+shade(6.4,3.2,3.2,3.6,2.4)+tree(1,1.2,.9)
+box(1.4,2,0,5,4.8,4.4)+gx(1.4,2,4.4,5,4.8,1.9,c)+[0,1,2].map(i=>poly([[2+i*1.35,6.3,4.720],[3.2+i*1.35,6.3,4.720],[3.2+i*1.35,5,5.75],[2+i*1.35,5,5.75]],'var(--glass)')).join('')
+wl(3.4,6.8,0,1,2,'var(--upkeep1)')+wl(1.9,6.8,.8,1.1,1.200)+wl(4.8,6.8,.8,1.1,1.200)+[1.9,3.35,4.8].map(x=>wl(x,6.8,2.7,1.1,1.200)).join('')
+box(6.4,3.2,0,3.2,3.6,2.200)+box(6.2,3,2.200,3.6,4,.3,c[0],c[1],c[2])+wl(6.8,6.8,0,2.400,1.800,'var(--door)')+[.45,.9,1.350].map(z=>wl(6.8,6.8,z,2.400,.05,L)).join('')+wr(9.6,3.7,.8,1.1,.9,'var(--upkeep3)')+wr(9.6,5.200,.8,1,.9)
+box(7,8.900,0,.8,.8,1.200,'var(--upkeep1)','var(--upkeep2)','var(--upkeep3)')+box(8.200,8.900,0,.8,.8,1.200,'var(--leaf)','var(--leaf2)','var(--leaf3)')+hedge(5.200,9.800,1.4,.5)+tree(1.500,9.700,.8)};
H.garden=()=>{const c=ro('garden');return slab(1.200,6.300,8.600,1)+slab(4.900,7.300,.9,3.700)+shade(1.200,2.200,4.200,4.100,3)+shade(6.200,2.800,3.600,3.500,2.600)+tree(1,1,.9)
+box(1.200,2.200,0,4.200,4.100,2.600)+gy(1.200,2.200,2.600,4.200,4.100,1.900,c)+wl(1.700,6.300,0,1.300,2.100,'var(--door)')+wl(3.500,6.300,.9,1.300,1.100)+mull(3.500,6.300,.9,1.300,1.100,2)
+box(6.200,2.800,0,3.600,3.500,1.900,'var(--water2)','var(--glass)','var(--glass2)')+gy(6.200,2.800,1.900,3.600,3.500,1.300,['var(--water2)','var(--water)','var(--wl)'],.1)+mull(6.200,6.300,0,3.600,1.900,5)+[3.5,4.2,4.9,5.6].map(y=>wr(9.8,y,0,.07,1.900,R)).join('')
+[0,1,2].map(i=>box(6.500+i*1.350,8,0,1,2.300,.35,'var(--soil)','var(--wood2)','var(--wood3)')+[0,1,2,3].map(j=>{const[a,b]=P(7+i*1.350,8.350+j*.55,.45);return`<circle cx="${a}" cy="${b-3}" r="6" fill="${i==1?'var(--garden1)':'var(--leaf)'}"/>`}).join('')).join('')
+box(1.500,8.200,.5,2,.8,.15,'var(--wood)','var(--wood2)','var(--wood3)')+box(1.600,8.300,0,.2,.6,.5,'var(--wood)','var(--wood2)','var(--wood3)')+box(3.200,8.300,0,.2,.6,.5,'var(--wood)','var(--wood2)','var(--wood3)')+tree(1.700,10.200,.7)};
const lawn=slab(0,0,11,11,'var(--lawn)')+poly([[0,11,0],[11,11,0],[11,11,-.35],[0,11,-.35]],'var(--lawn2)')+poly([[11,11,0],[11,0,0],[11,0,-.35],[11,11,-.35]],'var(--lawn3)');
SV.model=id=>`<svg class="model" viewBox="-205 -125 410 365" aria-hidden="true">${lawn}${H[id]()}</svg>`;
// El barrio: siete parcelas en una cuadrícula de tres por tres; quedan libres [0,28] y [28,0]. Para pasar de nueve hay que ampliar el plano. at = posición de la etiqueta en % del dibujo.
const at={move:[0,14],kitchen:[14,0],travel:[14,14],calm:[14,28],people:[28,14],upkeep:[0,0],garden:[28,28]},vb=[-470,-200,940,1020];
SV.estate=()=>{const G=[11.4,25.4],road=G.map(g=>slab(-60,g,150,2.2,'var(--road)')+slab(g,-60,2.2,150,'var(--road)')).join('')+G.map(g=>[g-.4,g+2.2].map(q=>slab(-60,q,150,.4)+slab(q,-60,.4,150)).join('')).join('')+G.flatMap(g=>G.map(h=>slab(g,h-.4,2.2,3,'var(--road)')+slab(g-.4,h,3,2.2,'var(--road)'))).join('');
const dash=Array.from({length:52},(_,i)=>i*2.8-59.2).filter(v=>G.every(g=>v<g-1.6||v>g+2.4)).map(v=>G.map(g=>slab(v,g+1.02,1.3,.14,'var(--path)')+slab(g+1.02,v,.14,1.3,'var(--path)')).join('')).join('');
const far=[[-5,5],[5,-5],[-5,-3],[-3,-6],[-8,9],[9,-8],[-9,2],[2,-10],[-4,17],[-5,22],[-10,15],[-9,20],[17,-4],[22,-5],[15,-10],[20,-9],[29,3],[33,2],[31,7],[35,8],[36,3],[3,29],[2,33],[7,31],[8,35],[3,36],[29,-6],[34,-5],[-6,29],[-5,34]].map(([x,y],i)=>i%3?tree(x,y,.95+i%2*.25):pine(x,y,1.15)).join(''),near=[[43,31],[45,35],[31,43],[36,44],[43,38],[38,45],[43,17],[42,22],[44,27],[17,43],[22,42],[27,44],[33,42],[42,33]].map(([x,y],i)=>i%2?pine(x,y,1.1):tree(x,y,1.1)).join('');
return`<svg viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${road}${dash}${Object.values(at).map(([x,y])=>slab(x,y,11,11,'var(--lawn)')).join('')}${far}${Object.keys(at).sort((a,b)=>at[a][0]+at[a][1]-at[b][0]-at[b][1]).map(k=>{const[a,b]=P(...at[k]);return`<g transform="translate(${a} ${b})">${H[k]()}</g>`}).join('')}${near}</svg>`};
SV.pin=id=>{const[a,b]=P(at[id][0]+5.5,at[id][1]+4.5,{upkeep:8.4,garden:6.4,people:8.6,move:8.6,kitchen:8.6,travel:8.4,calm:5.6}[id]);return[((a-vb[0])/vb[2]*100).toFixed(1),((b-vb[1])/vb[3]*100).toFixed(1)]};
}
