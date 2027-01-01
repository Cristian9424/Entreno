{
const VER='2.3.0';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const ms=s=>parse(s).getTime();
const TODAY=iso(new Date());
const DW=['dom','lun','mar','mié','jue','vie','sáb'],MO=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const dlabel=s=>{const d=parse(s);return `${DW[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}`};
const dshort=t=>{const d=new Date(t);return `${d.getDate()} ${MO[d.getMonth()]}`};
const fmt=(x,d=1)=>x==null||isNaN(x)?'—':(Math.round(x*10**d)/10**d).toLocaleString('es-CL',{maximumFractionDigits:d});
const sgn=(x,d=1)=>(x>0?'+':x<0?'−':'±')+fmt(Math.abs(x),d);
const r2=x=>Math.round(x*100)/100,r5=x=>Math.max(0,Math.round(x/5)*5);
const num=v=>v===''||v==null||isNaN(+v)?null:+v;
const monday=s=>{const d=parse(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return iso(d)};
const lsGet=(k,d=null)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

// id, nombre, cat, unidad, base, pp, pc, pg  (valores por "base" unidades)
const F0=[['pollo','Pechuga de pollo al horno','P','g',80,1,0,0],['molida7','Carne molida 7 %','P','g',95,1,0,.75],['molida10','Carne molida 10 %','P','g',100,1,0,1],['albondigas','Albóndigas de carne molida 7 % (cocidas, con poco aceite)','P','g',95,1,0,.95],['posta','Posta rosada','P','g',85,1,0,.25],['pollo_ganso','Pollo ganso (vacuno, cocido)','P','g',85,1,0,.4],['cerdo','Pulpa de cerdo al horno (cocida)','P','g',90,1,0,.5],['lomo','Lomo liso','P','g',95,1,0,1],['trucha','Trucha al horno','P','g',100,1,0,1],['salmon','Salmón','P','g',110,1,0,1.33],['atun','Atún en aceite (lata escurrida)','P','un',1,1,0,.75],['huevo','Huevo entero','P','un',1,.25,0,.5],['ysop','Yogur de proteína Soprole','P','un',1,.4,0,0],['quill_nat','Yogur griego Quillayes Proteína natural (pote 800 g)','P','g',100,.38,.11,.25],
['arroz','Arroz cocido','C','g',110,0,1,0],['fideos','Fideos cocidos','C','g',105,0,1,0],['fideos_int','Fideos integrales cocidos','C','g',105,0,1,0],['molisana_int','Fideos Molisana integrales (cocidos)','C','g',100,0,.94,0],['cuscus','Cuscús cocido','C','g',130,0,1,0],['papa','Papa cocida','C','g',150,0,1,0],['camote','Camote cocido o asado','C','g',145,0,1,0],['papas_mayo','Papas mayo (papa con mayonesa)','C','g',100,.1,.4,.9],['galleta_jengibre','Galleta de jengibre casera (Navidad)','C','g',100,.2,2.3,1.2],['marraqueta','Marraqueta / pan','C','g',55,0,1,0],['ciabatta','Ciabatta','C','g',62,0,1,0],['hallulla','Hallulla','C','un',1,0,2,1],['molde','Pan de molde (rebanada)','C','un',1,0,.5,0],['avena','Avena (pesada cruda)','C','g',50,0,1,0],['platano','Plátano mediano','C','un',1,0,1,0],['pina','Piña','C','g',230,0,1,0],['frutillas','Frutillas','C','g',390,0,1,0],['durazno','Durazno','C','g',315,0,1,0],['arandanos','Arándanos','C','g',205,0,1,0],['cerezas','Cerezas (pesadas con cuesco)','C','g',205,0,1,0],['manzana','Manzana (con cáscara, sin corazón)','C','g',215,0,1,0],['mandarina','Mandarina (pelada)','C','g',225,0,1,0],['mandarina_un','Mandarina mediana (unidad)','C','un',1,0,.35,0],['choclo','Choclo entero','C','un',1,0,1,0],['zapallo','Zapallo (trozo)','C','un',1,0,.25,0],
['trutro_sp','Trutro de pollo sin piel (cocido, sin hueso)','P','g',95,1,0,1],['trutro_cp','Trutro de pollo con piel (cocido, sin hueso)','P','g',105,1,0,1.6],['carne_asada','Carne asada (corte medio: asiento, punta paleta)','P','g',90,1,0,1.1],['carne_asada_g','Carne asada grasa (lomo vetado, entraña, punta picana)','P','g',100,1,0,2],['chuleta_asada','Chuleta de cerdo asada (sin hueso)','P','g',95,1,0,1.3],['costillar_asado','Costillar de cerdo asado (sin hueso)','P','g',90,1,0,2.6],['chorizo','Chorizo parrillero asado (1 unidad)','P','un',1,.5,0,2.2],['pollo_asado','Pollo asado con piel (pollería)','P','g',90,1,0,.75],['pollo_asado_sp','Pollo asado sin piel','P','g',85,1,0,.3],['chaufa','Arroz chaufa','C','g',125,0,1,.6],['papas_fritas','Papas fritas','C','g',85,0,1,1.3],['ensalada','Ensalada o verduras (libre)','C','un',1,0,0,0],['ravioli','Ravioli de carne Trattoria (cocido)','C','g',100,.26,.99,.32],['pancarne','Pan de carne con huevo (cocido)','P','g',100,.75,.15,1.2],['burgazo_venice','Hamburguesa Venice Beach doble (Burgazo)','O','un',1,2.2,1.7,6],['pb_clasica','Hamburguesa Clásica Protein Beast (pan de papa)','O','un',1,2.86,1.9,1.5],['pb_camote','Papas camote Protein Beast (porción)','O','un',1,.11,1.32,1.35],['mela_positano','Positano La Mela: pan pita + mechada + queso mantecoso','O','un',1,1.65,2,2.05],['jugo_frutos_rojos','Jugo de pulpa de frutos rojos con azúcar (vaso ~350 ml)','O','un',1,0,1.5,0],['palta','Palta','G','g',65,0,0,1],['aceite','Aceite','G','cda',1,0,0,1],['nueces','Nueces o almendras','G','g',15,0,0,1],['piel','Piel de pollo (presa)','G','un',1,0,0,1]
].map(a=>({id:a[0],n:a[1],c:a[2],u:a[3],b:a[4],pp:a[5],pc:a[6],pg:a[7]}));
let F=F0.slice(),FB=Object.fromEntries(F.map(f=>[f.id,f]));
const CATS=[['P','Proteínas'],['C','Carbohidratos'],['G','Grasas'],['O','Comidas fuera']];
function setCustom(list){const own=(list||[]).filter(v=>v&&v.id&&v.n).map(v=>({id:v.id,n:v.n,c:['P','C','G','O'].includes(v.c)?v.c:'O',u:v.u==='un'?'un':v.u==='cda'?'cda':'g',b:+v.b>0?+v.b:(v.u==='g'?100:1),pp:+v.pp||0,pc:+v.pc||0,pg:+v.pg||0,a:Array.isArray(v.a)?v.a.filter(x=>typeof x==='string'):[],creado:v.creado,mio:true}));
 F=[...F0,...own];FB=Object.fromEntries(F.map(f=>[f.id,f]));buildFoodSelect();if(typeof buildAlias==='function'&&typeof ALX!=='undefined')buildAlias()}
function buildFoodSelect(){const sel=$('#aF'),cur=sel.value;sel.innerHTML=CATS.map(([c,l])=>`<optgroup label="${l}">${F.filter(f=>f.c===c).map(f=>`<option value="${f.id}">${esc(f.n)}${f.mio?' ★':''}</option>`).join('')}</optgroup>`).join('')+'<optgroup label="Otro"><option value="manual">Otro (ingresar porciones)</option></optgroup>';if(cur&&[...sel.options].some(o=>o.value===cur))sel.value=cur}
const UL={g:'g',un:'un.',cda:'cda'};
const PROG={1:{t:'Upper'},2:{t:'Lower'},3:{t:'Upper'},4:{t:'Lower'}};
const BIG=[['Sentadilla','var(--pp)'],['Press de banca','var(--brand)'],['Peso muerto','var(--pg)']];
const INI=['Sentadilla','Press de banca','Peso muerto','Press militar'];
const MEDS=[['cintura','Cintura'],['pecho','Pecho'],['biceps','Bíceps'],['muslo','Muslo'],['cuello','Cuello'],['peso','Peso']];

const S={dias:{},ses:{},med:{},cfg:{},coach:null,day:TODAY,tab:'hoy'};
const cfg=()=>({altura:174.5,pesoRef:88,semana:6,proxDia:1,pesa:false,...S.cfg});
let loaded=false;
const st=t=>{$('#st').textContent=t};

// ---------- guardado local inmediato ----------
let stT=null;
function queue(path,data){Store.put(path,data).then(ok=>{st(ok?'Guardado ✓':'⚠ Revisa el almacenamiento');clearTimeout(stT);stT=setTimeout(()=>st(navigator.onLine?'En el teléfono ✓':'Sin señal · guardado ✓'),2500)})}

// ---------- cálculo ----------
// calendario fijo desde 17-12-2026: mar = corto (Torso A); vie, sáb, dom = entreno; lun, mié, jue = descanso
const defTipo=d=>{const w=parse(d).getDay();return [5,6,0].includes(w)?'entreno':w===2?'corto':'descanso'};
const dayDoc=d=>S.dias[d]||{tipo:defTipo(d),oficina:false,items:[],aj:{pc:0,pg:0}};
function saveDay(patch){const d=S.day;S.dias[d]={...dayDoc(d),...patch,fecha:d};queue('dias/'+d,S.dias[d]);renderHoy()}
const tot=dd=>(dd.items||[]).reduce((t,i)=>({pp:t.pp+(+i.pp||0),pc:t.pc+(+i.pc||0),pg:t.pg+(+i.pg||0)}),{pp:0,pc:0,pg:0});
// presupuesto por tipo de día, con fecha de vigencia (cada día usa el tramo vigente en su fecha)
const PRES_DEF=[
 {desde:'2000-01-01',entreno:{pp:6.5,pc:10,pg:6},corto:{pp:6.5,pc:9,pg:6},descanso:{pp:6.5,pc:7,pg:6}},
 {desde:'2026-12-19',entreno:{pp:6.5,pc:11,pg:6},corto:{pp:6.5,pc:10,pg:6},descanso:{pp:6.5,pc:7,pg:6}}];
const presList=()=>Array.isArray(S.cfg&&S.cfg.pres)&&S.cfg.pres.length?S.cfg.pres:PRES_DEF;
const presFor=f=>presList().filter(p=>p&&p.desde<=f).sort((a,b)=>a.desde<b.desde?-1:1).pop()||PRES_DEF[0];
const TK=dd=>dd.tipo==='entreno'?'entreno':dd.tipo==='corto'?'corto':'descanso';
const bud=(dd,f)=>{const p=presFor(f||dd.fecha||TODAY),k=TK(dd),b=p[k]||PRES_DEF[0][k],a=dd.aj||{};return{pp:+b.pp,pc:+b.pc+(+a.pc||0),pg:+b.pg+(+a.pg||0)}};
function validPres(l){const D=/^\d{4}-\d{2}-\d{2}$/,nm=v=>typeof v==='number'&&isFinite(v)&&v>=0;
 if(!Array.isArray(l)||!l.length)return '"config.pres" debe ser una lista con al menos un tramo.';
 for(const [i,p] of l.entries()){if(!p||typeof p!=='object'||!D.test(String(p.desde)))return `tramo ${i+1}: "desde" debe ser AAAA-MM-DD.`;
  for(const k of ['entreno','corto','descanso']){const b=p[k];if(!b||!['pp','pc','pg'].every(m=>nm(b[m])))return `tramo ${i+1} (${p.desde}): "${k}" necesita pp, pc y pg numéricos ≥ 0.`}}
 return null}
const meals=dd=>dd.oficina?['Desayuno','Media mañana','Almuerzo','Colación 17:00','Cena']:['Desayuno','Almuerzo','Colación','Cena'];
const portions=(f,q)=>{const k=q/f.b;return{pp:r2(f.pp*k),pc:r2(f.pc*k),pg:r2(f.pg*k)}};
const ptxt=o=>[['pp','PP'],['pc','PC'],['pg','PG']].filter(([k])=>Math.abs(o[k]||0)>=.05).map(([k,l])=>fmt(o[k],2)+' '+l).join(' · ')||'libre';
const e1=s=>{const kg=+s.kg,r=+s.r;if(!kg||!r)return 0;const rir=s.rpe?Math.max(0,10-s.rpe):0;return kg*(1+Math.min(r+rir,15)/30)};
const bestE=(ses,name)=>{const e=(ses.ej||[]).find(x=>x.n===name);return e&&!isT(e)?Math.max(0,...(e.s||[]).filter(z=>z.k!=='cal').map(e1)):0};
const navy=(cue,cin,h)=>cin>cue?495/(1.0324-.19077*Math.log10(cin-cue)+.15456*Math.log10(h))-450:null;
const medList=()=>Object.values(S.med).filter(m=>m.fecha).sort((a,b)=>a.fecha<b.fecha?-1:1);
const sesList=()=>Object.values(S.ses).filter(s=>s.fecha).sort((a,b)=>a.fecha<b.fecha?-1:1);
const lastMed=k=>{const l=medList().filter(m=>m[k]!=null);return l[l.length-1]};

// ---------- HOY ----------
const PCH=['pollo','trutro_sp','albondigas','molida7','posta','cerdo','lomo','trucha','salmon'],CCH=['arroz','fideos','fideos_int','molisana_int','papa','marraqueta','cuscus'];
let pref={p:'pollo',c:'arroz',...(lsGet('recomp-pref',{})||{})};
buildFoodSelect();
['ene','ham'].forEach(k=>{$('#'+k).innerHTML=[1,2,3,4,5].map(v=>`<button data-v="${v}" aria-pressed="false">${v}</button>`).join('')});

function renderHoy(){
 const d=S.day,dd=dayDoc(d),t=tot(dd),b=bud(dd,d),c=cfg();
 $('#dlab').textContent=(d===TODAY?'Hoy, ':'')+dlabel(d);
 {const p=presFor(d);$('#tE').textContent=`Entreno · ${fmt(p.entreno.pc)} PC`;$('#tC').textContent=`Corto · ${fmt(p.corto.pc)} PC`;$('#tD').textContent=`Descanso · ${fmt(p.descanso.pc)} PC`}
 $('#tE').setAttribute('aria-pressed',dd.tipo==='entreno');$('#tC').setAttribute('aria-pressed',dd.tipo==='corto');$('#tD').setAttribute('aria-pressed',dd.tipo!=='entreno'&&dd.tipo!=='corto');
 $('#ofi').checked=!!dd.oficina;$('#ped').checked=!!dd.pedido;$('#cre').checked=!!dd.creatina;
 const setv=(id,v)=>{const el=$('#'+id);if(document.activeElement!==el)el.value=v??''};
 setv('hor',dd.hora||'');$('#horW').hidden=!(dd.tipo==='entreno'||dd.tipo==='corto');setv('ajc',dd.aj?.pc?String(dd.aj.pc).replace('.',','):'');setv('ajg',dd.aj?.pg?String(dd.aj.pg).replace('.',','):'');setv('pas',dd.pasos);setv('sue',dd.sueno);setv('not',dd.notas);setv('pes',dd.peso);
 $('#pesW').hidden=!c.pesa;
 ['ene','ham'].forEach(k=>{const v=dd[k==='ene'?'energia':'hambre'];document.querySelectorAll('#'+k+' button').forEach(bt=>bt.setAttribute('aria-pressed',+bt.dataset.v===v))});
 $('#meters').innerHTML=[['pp','Proteína','PP',25,'var(--pp)'],['pc','Carbohidratos','PC',30,'var(--pc)'],['pg','Grasas','PG',10,'var(--pg)']].map(([k,l,u,g,col])=>{
  const rem=b[k]-t[k],over=rem<-.24,pct=Math.min(100,b[k]>0?t[k]/b[k]*100:0);
  return `<div class="mt"><div class="mh"><b>${l}</b><span class="num"><strong>${fmt(t[k])}</strong> / ${fmt(b[k])} ${u}</span></div>
  <div class="bar${over?' over':''}" style="--n:${Math.max(1,Math.round(b[k]))}"><i style="width:${pct}%;background:${col}"></i></div>
  <div class="mut">${over?`Te pasaste ${fmt(-rem)} ${u}`:rem<=.24?'Cumplido':`Quedan ${fmt(rem)} ${u} (~${Math.round(rem*g)} g de ${l.toLowerCase()})`}</div></div>`}).join('');
 // sugerencia
 const ml=meals(dd);let last=-1;ml.forEach((m,i)=>{if((dd.items||[]).some(x=>x.m===m))last=i});
 const omit=dd.omit||[],after=ml.slice(last+1),rest=after.filter(m=>!omit.includes(m)),rem={pp:b.pp-t.pp,pc:b.pc-t.pc,pg:b.pg-t.pg};
 let h='<h2>Qué comer con lo que te queda</h2>';
 if(rem.pp<=.24&&rem.pc<=.24&&rem.pg<=.24)h+='<p>Presupuesto del día completo. Si tienes hambre, usa verduras libres para darle volumen al plato.</p>';
 else{const fp=FB[pref.p]||FB.pollo,fc=FB[pref.c]||FB.arroz,snack=m=>/Colación|Media/.test(m),wd=parse(d).getDay(),hora=dd.hora||(dd.tipo==='entreno'||dd.tipo==='corto'?({0:'11:30',2:'19:30',5:'18:00',6:'11:30'})[wd]??null:null),hr=hora?(+hora.slice(0,2))+(+hora.slice(3,5))/60:null,
  TM={'Desayuno':dd.oficina?6.75:8.5,'Media mañana':10.5,'Almuerzo':13.75,'Colación':17,'Colación 17:00':17,'Cena':20.75},tm=m=>TM[m]??12,
  postM=hr==null?null:rest.filter(x=>tm(x)>=hr).sort((a,b)=>tm(a)-tm(b))[0],
  tag=m=>hr==null?'':(tm(m)<=hr-.5&&tm(m)>=hr-3.5)?'pre':m===postM?'post':'',
  late=hr!=null&&hr>=18,W=m=>{const g=tag(m);return g==='pre'?(late?1.2:1.4):g==='post'?(late?1:1.6):hr!=null?(late?.9:.8):1};
  const plan={};let rp=rem.pp,rc=rem.pc,rg=rem.pg;
  rest.filter(snack).forEach(m=>{const pre=tag(m)==='pre';plan[m]={pp:.4,pc:pre?2:1,pg:0,txt:pre?'Yogur de proteína + 1 plátano + 50 g de avena (o 55 g de pan)':'Yogur de proteína + 1 plátano (u otra fruta)'};rp-=.4;rc-=plan[m].pc});
  const mains=rest.filter(m=>!snack(m)),ld=mains.filter(m=>m!=='Desayuno'),wsum=mains.reduce((a,m)=>a+W(m),0)||1;
  if(mains.includes('Desayuno')){const bpc=Math.max(0,Math.min(3,rc*W('Desayuno')/wsum)),pan=Math.min(165,r5(bpc*55)),eg=3;plan.Desayuno={pp:eg*.25,pc:pan/55,pg:eg*.5+.5,txt:`${eg} huevos revueltos + ${pan} g de pan + café (incluye ~½ cda de aceite)`};rp-=plan.Desayuno.pp;rc-=plan.Desayuno.pc;rg-=plan.Desayuno.pg}
  const w2=ld.reduce((a,m)=>a+W(m),0)||1;
  // gramos según las porciones reales de cada alimento por su base; la proteína y la grasa del carbohidrato (ej.: fideos Molisana) se descuentan
  ld.forEach(m=>{const ppT=Math.max(0,rp)/ld.length,pc=Math.max(0,rc)*W(m)/w2,cg=pc>.1?r5(pc/(fc.pc||1)*fc.b):0,cpp=cg/fc.b*(fc.pp||0),cpg=cg/fc.b*(fc.pg||0),pp=Math.max(0,ppT-cpp),pg0=pp/(fp.pp||1)*fp.pg,pg=Math.max(0,Math.max(0,rg)/ld.length-pg0-cpg),pal=Math.min(100,r5(pg*65)),parts=[];
   if(pp>.1)parts.push(`${r5(pp/(fp.pp||1)*fp.b)} g de ${fp.n.toLowerCase()}`);if(cg>0)parts.push(`${cg} g de ${fc.n.toLowerCase()}`);if(pal>0)parts.push(`${pal} g de palta`);
   plan[m]={pp:pp+cpp,pc:cg/fc.b*(fc.pc||1),pg:pg0+cpg+pal/65,txt:(parts.join(' + ')||'—')+' + verduras libres'}});
  h+=rest.map(m=>{const p=plan[m];if(!p)return '';const g=tag(m);return `<div class="ml"><b>${esc(m)}${g==='pre'?' · pre-entreno':g==='post'?' · post-entreno':''}</b><div style="font-size:17px">${esc(p.txt)}</div><div class="mut">≈ ${esc(ptxt(p))}</div></div>`}).join('');
  if(hr!=null)h+=`<p class="mut">Entreno a las ${esc(hora)}${dd.hora?'':' (hora habitual; cámbiala arriba si no es así)'}: ${late?'como terminas tarde, la cena post-entreno va moderada para no afectar el sueño y el resto se reparte en el día.':'más carbohidratos en la comida previa y en la posterior.'}</p>`;
  if(rem.pc<-.24||rem.pg<-.24)h+='<p class="mut">Si te pasaste, descuéntalo de la próxima comida. Lo que importa es el promedio de la semana.</p>';}
 if(!dd.creatina&&(rest.includes('Almuerzo')||last===ml.indexOf('Almuerzo')))h+='<p><b>Recuerda la creatina (5 g) con el almuerzo.</b></p>';
 if(after.length>1)h+=`<div class="mut" style="margin-top:10px">¿En qué comidas lo vas a repartir? Toca para quitar una.</div><div class="chips" id="omit" style="margin-top:6px">${after.map(m=>`<button data-om="${esc(m)}" aria-pressed="${!omit.includes(m)}">${esc(m)}</button>`).join('')}</div>`;
 h+=`<div class="g2" style="margin-top:8px"><label class="f">Proteína<select id="sP">${PCH.map(i=>`<option value="${i}"${i===pref.p?' selected':''}>${esc(FB[i].n)}</option>`).join('')}</select></label><label class="f">Carbohidrato<select id="sC">${CCH.map(i=>`<option value="${i}"${i===pref.c?' selected':''}>${esc(FB[i].n)}</option>`).join('')}</select></label></div>`;
 $('#sug').innerHTML=h;
 // selector de comida
 const cur=$('#aM').value;$('#aM').innerHTML=ml.map(m=>`<option>${esc(m)}</option>`).join('');
 $('#aM').value=ml.includes(cur)&&S._mDay===d?cur:(rest[0]||ml[ml.length-1]);S._mDay=d;
 // items
 $('#items').innerHTML=ml.map(m=>{const its=(dd.items||[]).map((x,i)=>({...x,i})).filter(x=>x.m===m);const mt=tot({items:its});
  return `<div class="meal"><h3><span>${esc(m)}</span><span class="mut num">${its.length?ptxt(mt):''}</span></h3>${its.map(x=>`<div class="it"><div class="grow"><span>${esc(x.n)}${x.q?` <span class="mut num" style="display:inline">${fmt(x.q,1)} ${esc(UL[x.u]||'')}</span>`:''}</span><span class="mut">${esc(ptxt(x))}</span></div><button data-del="${x.i}" aria-label="Quitar">✕</button></div>`).join('')||'<div class="mut" style="padding:4px 0">Sin registro</div>'}</div>`}).join('')
  +((dd.items||[]).some(x=>x.m&&!ml.includes(x.m))?'<p class="mut">Hay comidas registradas con otro horario (oficina/normal); cuentan igual en el total.</p>':'');
 // recientes
 const seen=new Set(),rec=[];Object.keys(S.dias).filter(k=>k!==d).sort().reverse().forEach(k=>(S.dias[k].items||[]).forEach(x=>{const key=x.f+'|'+x.q+'|'+x.n;if(x.f&&!seen.has(key)&&rec.length<10){seen.add(key);rec.push(x)}}));
 S._rec=rec;$('#recW').hidden=!rec.length;$('#rec').innerHTML=rec.map((x,i)=>`<button data-rec="${i}">${esc(x.n)} ${x.q?fmt(x.q,1)+' '+esc(UL[x.u]||''):''}</button>`).join('');
 // avisos
 const lm=lastMed('cintura'),next=lm?addD(lm.fecha,14):TODAY;
 let due=d===TODAY&&next<=TODAY?`<div class="alert"><b>Toca medir.</b> Ve a Progreso → Registrar medidas (en ayunas).</div>`:'';
 const le=lsGet('entreno-lastexp');if(d===TODAY&&(!le||Date.now()-le>7*864e5))due+=`<div class="alert"><b>${le?'Pasó una semana desde tu último respaldo.':'Aún no exportas un respaldo.'}</b> Ve a Progreso → Exportar respaldo y adjúntalo en el check-in.</div>`;
 $('#due').innerHTML=due;
 preview();
}
function preview(){const f=FB[$('#aF').value],q=num($('#aQ').value);$('#manual').hidden=$('#aF').value!=='manual';$('#aQ').parentElement.hidden=!f;
 if(!f){$('#aPv').textContent='';return}
 $('#aU').textContent=`(${UL[f.u]})`;$('#aQ').placeholder=f.u==='g'?`1 porción = ${f.b} g`:'1';
 $('#aPv').innerHTML=q?`= <b>${esc(ptxt(portions(f,q)))}</b>`:`<span class="mut">${f.u==='g'?`${f.b} g = ${esc(ptxt(portions(f,f.b)))}`:`1 ${UL[f.u]} = ${esc(ptxt(portions(f,1)))}`}</span>`}
// ---------- dictado local: se interpreta en el teléfono, sin internet ni costo ----------
lsSet('recomp-ai',null); // borra la clave de la API si quedó guardada de la v2.0.0
const AL={pollo:['pollo','pechuga','pechuga de pollo','pollo al horno','pechuga al horno'],molida7:['carne molida','molida','molida 7','carne molida 7','molida al 7','carne molida al 7'],molida10:['molida 10','carne molida 10','molida al 10','carne molida al 10'],albondigas:['albondiga'],posta:['posta','posta rosada'],pollo_ganso:['pollo ganso','ganso'],cerdo:['cerdo','pulpa de cerdo','pulpa','cerdo al horno'],lomo:['lomo','lomo liso'],trucha:['trucha'],salmon:['salmon','salmone'],atun:['atun','lata de atun','tarro de atun'],huevo:['huevo'],ysop:['yogur soprole','yogurt soprole','yogur de proteina','yogurt de proteina','yogur proteina','soprole'],quill_nat:['quillaye','yogur griego','yogurt griego','yogur quillaye','yogurt quillaye','griego'],
arroz:['arroz','arroz blanco'],fideos:['fideo','tallarine','tallarin','pasta','spaghetti','espagueti'],fideos_int:['fideo integral','pasta integral','tallarine integrale'],molisana_int:['molisana','fideo molisana','fideo molisana integrale','fideo integrale molisana'],cuscus:['cuscus','cous cous'],papa:['papa','papa cocida','pure','pure de papa'],camote:['camote','camote asado'],papas_mayo:['papa mayo','papa con mayonesa','papa con mayo'],galleta_jengibre:['galleta','galleta de jengibre'],marraqueta:['marraqueta','pan','pane','pan batido'],ciabatta:['ciabatta','chiabata','ciabata'],hallulla:['hallulla','hayulla'],molde:['pan de molde','pan molde','rebanada'],avena:['avena'],platano:['platano'],pina:['pina'],frutillas:['frutilla'],durazno:['durazno'],arandanos:['arandano'],cerezas:['cereza','guinda'],manzana:['manzana'],mandarina:['mandarina'],mandarina_un:['mandarina'],choclo:['choclo'],zapallo:['zapallo'],
trutro_sp:['trutro','trutro sin piel','trutro de pollo','trutro de pollo sin piel'],trutro_cp:['trutro con piel','trutro de pollo con piel'],carne_asada:['carne asada','asado','asiento','punta paleta','carne'],carne_asada_g:['lomo vetado','entrana','punta picana','carne asada grasa'],chuleta_asada:['chuleta','chuleta de cerdo'],costillar_asado:['costillar','costilla','costilla de cerdo'],chorizo:['chorizo','longaniza'],pollo_asado:['pollo asado','pollo asado con piel'],pollo_asado_sp:['pollo asado sin piel'],chaufa:['chaufa','arroz chaufa'],papas_fritas:['papa frita','frita'],ensalada:['ensalada','verdura','lechuga','tomate'],ravioli:['ravioli','raviole'],pancarne:['pan de carne','pan de carne con huevo'],burgazo_venice:['burgazo','venice beach','venice'],pb_clasica:['protein beast','hamburguesa protein beast','clasica protein beast'],pb_camote:['papa camote','camote protein beast'],mela_positano:['positano','la mela'],jugo_frutos_rojos:['jugo','jugo de frutos rojos'],palta:['palta'],aceite:['aceite','aceite de oliva'],nueces:['nuez','nuece','almendra'],piel:['piel','piel de pollo']};
// peso típico de 1 unidad (cocido, comestible) para alimentos que se pesan en gramos
const UW={pollo:170,marraqueta:100,ciabatta:90,palta:130,manzana:180,durazno:150,papa:150,camote:150,trutro_sp:100,trutro_cp:110,salmon:150,trucha:150,chuleta_asada:120,quill_nat:150,galleta_jengibre:13};
const normT=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const stem=w=>w.length>3&&w.endsWith('s')?w.slice(0,-1):w;
const NW={un:1,una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintiun:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100,ciento:100,doscientos:200,doscientas:200,trescientos:300,trescientas:300,cuatrocientos:400,cuatrocientas:400,quinientos:500,quinientas:500,seiscientos:600,seiscientas:600,setecientos:700,setecientas:700,ochocientos:800,ochocientas:800,novecientos:900,novecientas:900,mil:1000,medio:.5,media:.5,cuarto:.25,cuartos:.25};
const UNW={g:'g',gr:'g',grs:'g',gramo:'g',gramos:'g',kg:'kg',kilo:'kg',kilos:'kg',cda:'cda',cdas:'cda',cucharada:'cda',cucharadas:'cda',cdta:'cdta',cdtas:'cdta',cucharadita:'cdta',cucharaditas:'cdta',unidad:'un',unidades:'un',porcion:'por',porciones:'por'};
const SEPW=new Set(['y','e','con','mas','ademas','tambien','luego','despues','junto','acompanado','acompanada','acompanados','acompanadas','otro','otra']);
const STOPW=new Set(['de','del','la','el','los','las','lo','al','a','en','mi','me','para','por','que','unos','unas','poco','algo','comi','almorce','cene','desayune','tome','hoy','fue','era','como','cocido','cocida','cocidos','cocidas','horno','casero','casera','tipo','aprox','aproximadamente','mas','o','menos','tambien','solo','unico','plato','porcion','x','trozo','trozos','taza','tazas','pote','potes','vaso','vasos','bolsa','punado','poquito','pedazo','pedazos','cucharon','cucharones','racion','rico','rica','grande','chico','chica','mediano','mediana','pequeno','pequena','cocinado','cocinada','frio','fria','caliente']);
let ALX=[];
function buildAlias(){ALX=[];const add=(id,ph,bonus)=>{const t=normT(ph).match(/\d+(?:\.\d+)?|[a-z]+/g);if(t)ALX.push({id,t:t.map(w=>/^\d/.test(w)?w:stem(w)),sc:t.length*10+bonus})};
 for(const[id,l]of Object.entries(AL))if(FB[id])l.forEach(p=>add(id,p,0));
 F.filter(f=>f.mio).forEach(f=>{add(f.id,f.n.split(/[(:\-–]/)[0],1);(f.a||[]).forEach(p=>add(f.id,p,1))});
 ALX.sort((a,b)=>b.t.length-a.t.length||b.sc-a.sc)}
function dicTokens(txt){let s=normT(txt).replace(/(\d+)\s*\/\s*(\d+)/g,(_,a,b)=>String(+a/+b)).replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)([a-z])/g,'$1 $2').replace(/([a-z])(\d)/g,'$1 $2');
 const raw=s.match(/\d+(?:\.\d+)?|[a-z]+|[,;.\n]/g)||[],out=[];
 for(let i=0;i<raw.length;i++){const w=raw[i];
  if(/^\d/.test(w)||(w in NW&&!(w==='un'&&false))){ // número en cifras o palabras (incluye "treinta y cinco", "una y media", "un cuarto")
   let v=0,j=i,any=false;
   while(j<raw.length){const x=raw[j];
    if(/^\d/.test(x)){if(any&&v>=1&&+x>=1)break;v+=+x;any=true;j++;continue}
    if(x in NW){const n=NW[x];if(x==='mil')v=(v||1)*1000;else if(x==='cuarto'||x==='cuartos')v=(v||1)*.25;else if(n===.5)v=v?v+.5:.5;else{if(any&&n<100&&v%100&&v%10===0&&n>=10)break;v+=n}any=true;j++;continue}
    if(x==='y'&&any&&j+1<raw.length){const nx=raw[j+1];if(nx==='medio'||nx==='media'||(v>=20&&v%10===0&&v<100&&NW[nx]>=1&&NW[nx]<=9)){j++;continue}}
    break}
   out.push({t:'n',v,raw:raw.slice(i,j).join(' ')});i=j-1;
   if(raw[i+1]&&UNW[raw[i+1]]){out.push({t:'u',u:UNW[raw[i+1]],raw:raw[i+1]});i++}continue}
  if(/[,;.\n]/.test(w)||SEPW.has(w)){out.push({t:'s',raw:w});continue}
  out.push({t:'w',s:stem(w),raw:w})}
 return out}
function dicParse(txt){const tk=dicTokens(txt),items=[];
 const eq=(tok,a)=>tok&&(tok.t==='w'?tok.s===a:tok.t==='n'?String(tok.v)===a:tok.t==='s'?tok.raw===a:false);
 // coincidencias más largas primero, de izquierda a derecha (así "pollo asado sin piel" gana a "pollo")
 for(let i=0;i<tk.length;i++){if(tk[i].t==='u')continue;let best=null;
  for(const a of ALX){if(best&&a.t.length<best.len)break;if(a.t.every((w,k)=>eq(tk[i+k],w))){const c={ids:[a.id],len:a.t.length,sc:a.sc};if(!best)best=c;else if(a.t.length===best.len){if(a.sc>best.sc){best.sc=a.sc;best.ids.unshift(a.id)}else if(!best.ids.includes(a.id))best.ids.push(a.id)}}}
  if(best){tk.splice(i,best.len,{t:'f',ids:best.ids,sc:best.sc,raw:tk.slice(i,i+best.len).map(x=>x.raw).join(' ')})}}
 const fresh=()=>({q:null,u:null,f:null,words:[],extra:[],raw:[],gap:false});let cur=fresh();
 const close=()=>{const c=cur;cur=fresh();
  if(c.f){const it=dicItem(c);if(c.extra.length&&!it.warn)it.warn=`No usé: «${c.extra.join(' ')}». Si importa, agrégalo aparte.`;items.push(it);return}
  if(c.words.length){items.push({txt:c.raw.join(' '),q:c.q,u:c.u,f:'',warn:''});return}
  const p=items[items.length-1];if(c.q!=null&&c.q<1&&p&&p.f&&FB[p.f]&&FB[p.f].u!=='g'){p.q=r2((p.q||0)+c.q);Object.assign(p,portions(FB[p.f],p.q))}};
 for(let i=0;i<tk.length;i++){const t=tk[i];
  if(t.t==='s'){close();continue}
  if(t.t==='n'){
   const nu=tk[i+1]&&tk[i+1].t==='u'?tk[i+1].u:null,fg=cur.f&&cur.f.ids.some(id=>FB[id]&&FB[id].u==='g');
   if(cur.f&&(cur.q==null||(fg&&(nu==='g'||nu==='kg')&&cur.u!=='g'&&cur.u!=='kg'))){ // cantidad después del alimento ("pollo 200 g", "un yogur de 150 g") salvo que venga otro alimento a continuación
    let j=i+1;if(nu)j++;while(tk[j]&&tk[j].t==='w'&&STOPW.has(tk[j].raw))j++;
    if(!(tk[j]&&tk[j].t==='f')){cur.q=t.v;cur.u=null;cur.raw.push(t.raw);continue}}
   if(cur.f||cur.words.length||cur.q!=null)close();cur.q=t.v;cur.raw.push(t.raw);continue}
  if(t.t==='u'){cur.u=t.u;cur.raw.push(t.raw);continue}
  if(t.t==='f'){if(cur.f&&cur.gap)close();if(cur.words.length){cur.extra.push(...cur.words);cur.words=[]}if(!cur.f||t.sc>cur.f.sc)cur.f=t;cur.gap=false;cur.raw.push(t.raw);continue}
  cur.raw.push(t.raw);if(STOPW.has(t.raw)||STOPW.has(t.s))continue;
  if(cur.f){cur.gap=true;cur.extra.push(t.raw)}else cur.words.push(t.raw)}
 close();return items}
function dicItem(c){const wantG=c.u==='g'||c.u==='kg'||(c.u==null&&c.q!=null&&c.q>=15),wantC=c.u==='cda'||c.u==='cdta';
 const ids=c.f.ids.filter(id=>FB[id]),pick=ids.find(id=>wantC?FB[id].u==='cda':wantG?FB[id].u==='g':FB[id].u!=='g')||ids[0],f=FB[pick];
 let q,warn='';const g=c.u==='kg'?c.q*1000:c.u==='g'?c.q:null;
 if(c.u==='por')q=(c.q||1)*f.b;
 else if(f.u==='g'){const uw=UW[f.id];if(g!=null)q=g;else if(c.q!=null&&c.q>=15)q=c.q;
  else if(uw){const n=c.q??1;q=n*uw;warn=`Sin gramos: anoté ${fmt(n,2)} × ~${uw} g. Corrige si lo pesaste.`}
  else if(c.q==null){q=f.b;warn=`Sin cantidad: anoté 1 porción (${fmt(f.b)} g). Corrige los gramos.`}
  else{q=c.q*f.b;warn=`«${fmt(c.q,2)}» sin gramos: anoté ${fmt(c.q,2)} porción${c.q>1?'es':''} de ${fmt(f.b)} g. Corrige si no es así.`}}
 else if(f.u==='cda'){q=c.u==='cdta'?r2((c.q||1)/3):(c.q||1)}
 else{if(g!=null||(c.u==null&&c.q!=null&&c.q>=15)){q=1;warn='Este alimento se cuenta por unidad: anoté 1. Corrige si fueron más.'}else q=c.q||1}
 q=r2(q);return{f:f.id,txt:c.raw.join(' '),q,u:f.u,warn,...portions(f,q)}}
let dicItems=[],rec=null;
const foodOpts=sel=>'<option value="">— Elegir alimento —</option>'+CATS.map(([c,l])=>`<optgroup label="${l}">${F.filter(f=>f.c===c).map(f=>`<option value="${f.id}"${f.id===sel?' selected':''}>${esc(f.n)}${f.mio?' ★':''}</option>`).join('')}</optgroup>`).join('')+`<optgroup label="Otro"><option value="manual"${sel==='manual'?' selected':''}>Ingresar porciones a mano</option></optgroup>`;
const dicPend=()=>dicItems.filter(x=>!x.f||(x.f==='manual'&&!x.pp&&!x.pc&&!x.pg));
function dicRow(x,i){const f=FB[x.f];
 return `<div class="it dr" data-i="${i}"><div class="grow"><select data-df="${i}" aria-label="Alimento">${foodOpts(x.f)}</select>
 ${f?`<div class="row" style="align-items:center;gap:8px;margin-top:6px"><input type="text" inputmode="decimal" data-dq="${i}" value="${x.q??''}" style="width:90px" aria-label="Cantidad"><span class="mut">${esc(UL[f.u])}</span><span class="mut grow" data-dp="${i}" style="text-align:right">${esc(ptxt(x))}</span></div>`:''}
 ${x.f==='manual'?`<div class="g3" style="margin-top:6px">${['pp','pc','pg'].map(k=>`<label class="f">${k.toUpperCase()}<input type="text" inputmode="decimal" data-dm="${i}" data-k="${k}" value="${x[k]||''}"></label>`).join('')}</div>`:''}
 ${x.warn?`<span class="mut" style="color:var(--warn,#b7791f)">${esc(x.warn)}</span>`:''}
 ${!x.f?`<span class="mut" style="color:var(--warn,#b7791f)">No lo reconocí: «${esc(x.txt)}». Elige un alimento, ingresa porciones o pídeselo a Claude (abajo).</span>`:x.txt?`<span class="mut">Dijiste: «${esc(x.txt)}»</span>`:''}
 </div><button data-ddel="${i}" aria-label="Quitar">✕</button></div>`}
function dicTotal(){const e=$('#dicTot');if(e)e.textContent='Total: '+ptxt(tot({items:dicItems.filter(x=>x.f)}))}
function dicRender(){const w=$('#dicR');if(!dicItems.length){w.innerHTML='';return}const unk=dicItems.filter(x=>!x.f);
 w.innerHTML=dicItems.map(dicRow).join('')+`<p class="mut" id="dicTot" style="margin:8px 0"></p>`
 +(unk.length?`<details class="dic2" style="margin:8px 0"><summary><b>${unk.length} sin reconocer: crear con Claude</b> (sin costo extra)</summary>
  <p class="mut">1. Copia la consulta y pégala en un chat de Claude (idealmente en tu proyecto de nutrición). 2. Copia el JSON que te responda y pégalo aquí. Quedan guardados en tu lista (★) y la próxima vez los reconozco solo.</p>
  <button id="dicCopy" style="width:100%">Copiar consulta para Claude</button>
  <label class="f" style="margin-top:8px">Respuesta de Claude<textarea id="dicJ" rows="3" placeholder='{"app":"entreno","alimentos":[…]}'></textarea></label>
  <button id="dicJGo" style="width:100%">Guardar alimentos y reinterpretar</button></details>`:'')
 +`<button class="pri" id="dicAdd" style="width:100%">Agregar a ${esc($('#aM').value||'la comida')}</button>`;dicTotal()}
function dicInterpret(){const txt=$('#dicT').value.trim(),m=$('#dicM');if(!txt){m.textContent='Dicta o escribe qué comiste.';return}
 dicItems=dicParse(txt).slice(0,25);
 if(!dicItems.length){m.textContent='No encontré alimentos. Prueba con «qué y cuánto», ej.: 200 g de pollo y 300 de arroz.';dicRender();return}
 const u=dicItems.filter(x=>!x.f).length,w=dicItems.filter(x=>x.warn).length;
 m.textContent=`${dicItems.length} alimento${dicItems.length>1?'s':''}.${w?` ${w} con cantidad por revisar.`:''}${u?` ${u} sin reconocer.`:''} Revisa y agrega.`;dicRender()}
$('#dicGo').onclick=dicInterpret;
function claudePrompt(){const unk=dicItems.filter(x=>!x.f).map(x=>'- '+x.txt).join('\n');
 return `Necesito agregar alimentos nuevos a mi app Recomp (registro de comidas por porciones).
Porciones: 1 PP = 25 g de proteína, 1 PC = 30 g de carbohidratos, 1 PG = 10 g de grasa. La proteína solo cuenta en la fuente principal (carnes, pescado, huevo, lácteos proteicos), no en acompañamientos (arroz, pan, fideos, legumbres de acompañamiento, verduras). La grasa cuenta siempre. Pesos en cocido salvo que el alimento diga otra cosa. Estima valores realistas para Chile y redondea a 0,05.

Alimentos tal como los dicté:
${unk}

Responde SOLO con este JSON, un objeto por alimento. c = categoría (P proteína, C carbohidrato, G grasa, O comida fuera o preparación mixta); u = "g", "un" o "cda"; b = cantidad base en esa unidad (100 si es "g", 1 si es "un" o "cda"); pp, pc, pg = porciones por esa base; a = palabras con que lo diría al dictar (singular, sin tildes):
{"app":"entreno","alimentos":[{"n":"Sopaipilla","c":"C","u":"un","b":1,"pp":0,"pc":0.8,"pg":0.6,"a":["sopaipilla"]}]}`}
async function copyTxt(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();return ok}}
function cleanFood(v){if(!v||typeof v!=='object'||typeof v.n!=='string'||!v.n.trim())return null;const nums=['pp','pc','pg'].map(k=>+v[k]);if(nums.some(x=>!isFinite(x)||x<0||x>20))return null;
 const u=['g','un','cda'].includes(v.u)?v.u:'g';return{n:v.n.trim().slice(0,70),c:['P','C','G','O'].includes(v.c)?v.c:'O',u,b:+v.b>0?+v.b:(u==='g'?100:1),pp:r2(nums[0]),pc:r2(nums[1]),pg:r2(nums[2]),a:Array.isArray(v.a)?v.a.filter(s=>typeof s==='string'&&s.trim()).map(s=>s.trim().slice(0,40)).slice(0,8):[]}}
const newFoodId=n=>'u_'+normT(n).replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,30)+'_'+Date.now().toString(36).slice(-4)+Math.random().toString(36).slice(2,4);
async function saveOwnFoods(list,map){let n=0;for(const v of list){const c=cleanFood(v);if(!c)continue;const ex=F.find(f=>f.mio&&(f.id===v.id||normT(f.n)===normT(c.n))),id=ex?ex.id:(typeof v.id==='string'&&v.id.startsWith('u_')?v.id:newFoodId(c.n));
  if(map&&v.id)map[v.id]=id;await Store.put('alimentos/'+id,{id,...c,creado:ex&&ex.creado||TODAY});n++}
 if(n)setCustom(Object.entries(Store.all()).filter(([k])=>k.startsWith('alimentos/')).map(([,v])=>v));return n}
function parseLoose(t){const s=String(t||''),a=s.indexOf('{'),b=s.lastIndexOf('}'),a2=s.indexOf('['),b2=s.lastIndexOf(']');
 try{if(a>=0&&b>a){const o=JSON.parse(s.slice(a,b+1));return Array.isArray(o.alimentos)?o.alimentos:[o]}}catch(e){}
 try{if(a2>=0&&b2>a2){const o=JSON.parse(s.slice(a2,b2+1));if(Array.isArray(o))return o}}catch(e){}return null}
$('#dicR').onclick=async e=>{const d=e.target.closest('[data-ddel]');if(d){dicItems.splice(+d.dataset.ddel,1);dicRender();return}
 if(e.target.id==='dicCopy'){const ok=await copyTxt(claudePrompt());$('#dicM').textContent=ok?'Consulta copiada. Pégala en Claude y trae su respuesta.':'No pude copiar: mantén presionado el texto para copiarlo.';return}
 if(e.target.id==='dicJGo'){const l=parseLoose($('#dicJ').value);if(!l){$('#dicM').textContent='No encontré un JSON válido en la respuesta. Copia la respuesta completa de Claude.';return}
  const n=await saveOwnFoods(l);if(!n){$('#dicM').textContent='El JSON no trae alimentos válidos (faltan n, pp, pc o pg).';return}
  dicInterpret();$('#dicM').textContent=`${n} alimento${n>1?'s':''} guardado${n>1?'s':''} en tu lista (★). `+$('#dicM').textContent;return}
 if(e.target.id==='dicAdd'&&dicItems.length){const p=dicPend().length;if(p){$('#dicM').textContent=`Quedan ${p} sin resolver: elige un alimento, ingresa porciones o quítalos con ✕.`;return}
  const mm=$('#aM').value,dd=dayDoc(S.day);
  saveDay({items:[...(dd.items||[]),...dicItems.map(x=>x.f==='manual'?{f:'manual',n:x.txt?x.txt.slice(0,70):'Otro',m:mm,pp:x.pp||0,pc:x.pc||0,pg:x.pg||0}:{f:x.f,n:FB[x.f].n,q:x.q,u:x.u,m:mm,pp:x.pp,pc:x.pc,pg:x.pg})]});
  $('#dicM').textContent=`Agregado a ${mm}.`;dicItems=[];$('#dicT').value='';dicRender()}};
$('#dicR').onchange=e=>{const s=e.target.closest('[data-df]');if(s){const i=+s.dataset.df,x=dicItems[i],f=FB[s.value];x.f=s.value;x.warn='';
  if(f){const q=x.u===f.u&&x.q?x.q:(f.u==='g'?f.b:1);Object.assign(x,{q,u:f.u},portions(f,q))}else{x.q=null;x.pp=x.pc=x.pg=0}dicRender()}};
$('#dicR').oninput=e=>{const q=e.target.closest('[data-dq]');if(q){const i=+q.dataset.dq,x=dicItems[i],f=FB[x.f],v=num(String(q.value).replace(',','.'));if(f&&v!=null&&v>=0){x.q=v;x.warn='';Object.assign(x,portions(f,v));const p=$(`[data-dp="${i}"]`);if(p)p.textContent=ptxt(x);dicTotal()}return}
 const m=e.target.closest('[data-dm]');if(m){const x=dicItems[+m.dataset.dm],v=num(String(m.value).replace(',','.'));x[m.dataset.k]=v!=null&&v>=0?r2(v):0;dicTotal()}};
buildAlias();
// micrófono: reconocimiento de voz del navegador si existe; si no, el micrófono del teclado
(()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition,b=$('#dicMic');if(!SR){b.hidden=true;return}
 b.onclick=()=>{if(rec){rec.stop();return}rec=new SR();rec.lang='es-CL';rec.interimResults=true;rec.continuous=false;const base=$('#dicT').value?$('#dicT').value.trim()+' ':'';
  rec.onresult=ev=>{let t='';for(const r of ev.results)t+=r[0].transcript;$('#dicT').value=base+t};
  rec.onend=()=>{rec=null;b.textContent='🎤 Dictar';b.classList.remove('on')};rec.onerror=ev=>{$('#dicM').textContent=ev.error==='not-allowed'?'Permite el micrófono para dictar (o usa el micrófono del teclado).':'No se pudo escuchar. Usa el micrófono del teclado.'};
  try{rec.start();b.textContent='■ Detener';b.classList.add('on');$('#dicM').textContent='Escuchando…'}catch(e){rec=null}}})();
function addItem(it){const dd=dayDoc(S.day);saveDay({items:[...(dd.items||[]),it]})}
$('#aF').onchange=()=>{$('#aQ').value='';preview()};$('#aQ').oninput=preview;
$('#aAdd').onclick=()=>{const m=$('#aM').value,id=$('#aF').value;
 if(id==='manual'){const o={pp:num($('#mP').value)||0,pc:num($('#mC').value)||0,pg:num($('#mG').value)||0};const n=$('#mN').value.trim()||'Otro';if(!o.pp&&!o.pc&&!o.pg)return;addItem({f:'manual',n,m,...o});['mN','mP','mC','mG'].forEach(k=>$('#'+k).value='');return}
 const f=FB[id],q=num($('#aQ').value)||(f.u==='g'?f.b:1);addItem({f:id,n:f.n,q,u:f.u,m,...portions(f,q)});$('#aQ').value='';preview()};
$('#rec').onclick=e=>{const b=e.target.closest('[data-rec]');if(!b)return;const x=S._rec[+b.dataset.rec];addItem({...x,m:$('#aM').value})};
$('#items').onclick=e=>{const b=e.target.closest('[data-del]');if(!b)return;const dd=dayDoc(S.day);saveDay({items:(dd.items||[]).filter((_,i)=>i!==+b.dataset.del)})};
$('#sug').onclick=e=>{const b=e.target.closest('[data-om]');if(!b)return;const dd=dayDoc(S.day),o=new Set(dd.omit||[]),m=b.dataset.om;o.has(m)?o.delete(m):o.add(m);const after=meals(dd).filter(x=>!(dd.items||[]).some(i=>i.m===x));if(after.every(x=>o.has(x)))return;saveDay({omit:[...o]})};
$('#sug').onchange=e=>{if(e.target.id==='sP')pref.p=e.target.value;if(e.target.id==='sC')pref.c=e.target.value;lsSet('recomp-pref',pref);renderHoy()};
$('#tE').onclick=()=>saveDay({tipo:'entreno',tipoManual:true});$('#tC').onclick=()=>saveDay({tipo:'corto',tipoManual:true});$('#tD').onclick=()=>saveDay({tipo:'descanso',tipoManual:true});
$('#ofi').onchange=e=>saveDay({oficina:e.target.checked});$('#hor').onchange=e=>saveDay({hora:e.target.value||null});$('#ped').onchange=e=>saveDay({pedido:e.target.checked});$('#cre').onchange=e=>saveDay({creatina:e.target.checked});
// ajuste del día: acepta "-1", "−1" o "-1,5" y botones de ±0,5 (el teclado numérico de Android no trae signo menos)
const ajNum=v=>{const t=String(v??'').trim().replace(/[−–—]/g,'-').replace(',','.');if(t===''||t==='-'||t==='.'||t==='-.')return 0;const n=Number(t);return isFinite(n)?n:null};
const ajSet=()=>{const pc=ajNum($('#ajc').value),pg=ajNum($('#ajg').value);if(pc==null||pg==null)return;saveDay({aj:{pc,pg}})};$('#ajc').oninput=ajSet;$('#ajg').oninput=ajSet;
document.querySelectorAll('[data-aj]').forEach(b=>b.onclick=()=>{const el=$('#'+b.dataset.aj),v=(ajNum(el.value)||0)+(+b.dataset.d);el.value=v?String(Math.round(v*100)/100).replace('.',','):'';ajSet()});
$('#pas').oninput=e=>saveDay({pasos:num(e.target.value)});$('#sue').oninput=e=>saveDay({sueno:num(e.target.value)});$('#pes').oninput=e=>saveDay({peso:num(e.target.value)});$('#not').oninput=e=>saveDay({notas:e.target.value});
$('#ene').onclick=e=>{const b=e.target.closest('button');if(b)saveDay({energia:+b.dataset.v})};$('#ham').onclick=e=>{const b=e.target.closest('button');if(b)saveDay({hambre:+b.dataset.v})};
$('#dprev').onclick=()=>{S.day=addD(S.day,-1);renderHoy()};$('#dnext').onclick=()=>{S.day=addD(S.day,1);renderHoy()};

// ---------- ENTRENO ----------
const TPL_DEF={inicio:'2026-12-07',dias:[
 {id:'A',n:'Torso A',min:60,calMin:6,calNota:'Bici o remo 3 min + movilidad de hombros y torácica, rotación externa con banda',ej:[
  {n:'Press de banca',t:'top',r:5,rpe:8,bo:2,bor:'6–8',boMax:4,rest:180,g:'Pecho'},
  {n:'Remo con mancuerna a una mano (apoyado)',t:'acc',cal1:true,s:3,lo:8,hi:12,rpe:8,rest:120,g:'Espalda',nota:'Descanso tras hacer ambos brazos'},
  {n:'Press militar de pie',t:'acc',cal1:true,s:3,lo:6,hi:8,rpe:7,rest:120,g:'Hombro',fino:true,nota:'Secundario liviano: glúteos apretados, sin arquear la espalda'},
  {n:'Encogimientos con barra',t:'acc',cal1:true,s:3,lo:10,hi:15,rpe:8.5,rest:90,g:'Trapecio',nota:'Con straps'},
  {n:'Curl con barra',t:'acc',cal1:true,s:3,lo:8,hi:12,rpe:9,rest:90,g:'Bíceps',ss:'a'},
  {n:'Press francés',t:'acc',s:3,lo:10,hi:15,rpe:9,rest:90,g:'Tríceps',ss:'a',nota:'Baja la barra detrás de la cabeza (no a la frente) para estirar más la cabeza larga'},
  {n:'Dominadas (opcional, en casa)',t:'acc',s:2,lo:6,hi:12,rpe:8,rest:120,g:'Espalda',nota:'En casa, si te da el tiempo · agarre prono, peso corporal'}]},
 {id:'B',n:'Pierna B',min:90,calMin:8,calNota:'Bici 3 min + movilidad de cadera, puente de glúteo 1×10, bisagra de cadera con palo 1×10',ej:[
  {n:'Peso muerto',t:'top',r:5,rpe:8,bo:2,bor:'5–6',boMax:3,rest:240,g:'Isquios',nota:'Convencional · nunca sobre RPE 8,5'},
  {n:'Hack squat',t:'acc',s:3,lo:8,hi:10,rpe:8,rest:150,g:'Cuádriceps'},
  {n:'Sentadilla búlgara',t:'acc',s:2,lo:8,hi:10,rpe:8,rest:90,g:'Cuádriceps',nota:'Repeticiones por pierna'},
  {n:'Curl femoral sentado',t:'acc',cal1:true,s:3,lo:8,hi:12,rpe:8,rest:90,g:'Isquios',nota:'RPE ≤ 8 · atento al isquio izquierdo'},
  {n:'Encogimientos',t:'acc',s:3,lo:10,hi:15,rpe:8.5,rest:75,g:'Trapecio',nota:'Barra o mancuernas, con straps'},
  {n:'Elevaciones laterales (pierna)',t:'acc',cal1:true,s:3,lo:12,hi:20,rpe:9,rest:60,g:'Deltoide lateral',fino:true},
  {n:'Gemelos',t:'acc',cal1:true,s:3,lo:10,hi:15,rpe:9,rest:60,g:'Gemelos'},
  {n:'Rueda abdominal o plancha con carga',t:'acc',s:2,lo:8,hi:15,rpe:8,rest:60,g:'Core'}]},
 {id:'C',n:'Torso B',min:90,calMin:6,calNota:'Bici o remo 3 min + movilidad de hombros, rotación externa con banda, colgarse de la barra 20 s',ej:[
  {n:'Press militar',t:'top',r:5,rpe:8,bo:2,bor:'6–8',boMax:4,rest:180,g:'Hombro',fino:true,nota:'Sentado con respaldo · lleva discos fraccionales'},
  {n:'Press de banca con pausa',t:'acc',cal1:true,s:3,lo:6,hi:8,rpe:8,rest:150,g:'Pecho',nota:'Pausa de 1 s en el pecho'},
  {n:'Dominadas',t:'acc',cal1:true,s:4,lo:6,hi:12,rpe:8,rest:120,g:'Espalda',nota:'O jalón al pecho; lastradas si pasas de 12'},
  {n:'Remo en T con apoyo de pecho',t:'acc',s:3,lo:8,hi:12,rpe:8,rest:90,g:'Espalda'},
  {n:'Press inclinado con mancuernas',t:'acc',s:3,lo:8,hi:12,rpe:8,rest:120,g:'Pecho'},
  {n:'Elevaciones laterales (torso)',t:'acc',s:4,lo:12,hi:20,rpe:9,rest:60,g:'Deltoide lateral',fino:true,nota:'Última serie con descendentes'},
  {n:'Curl bayesiano en polea',t:'acc',s:3,lo:8,hi:12,rpe:9,rest:60,g:'Bíceps',ss:'b',nota:'De espaldas a la polea, brazo hacia atrás (bicep estirado) · misma estación que el tríceps'},
  {n:'Extensión de tríceps en polea sobre la cabeza',t:'acc',s:3,lo:10,hi:15,rpe:9,rest:60,g:'Tríceps',ss:'b'},
  {n:'Deltoide posterior',t:'acc',s:2,lo:12,hi:20,rpe:9,rest:60,g:'Deltoide posterior'}]},
 {id:'D',n:'Pierna A',min:75,calMin:8,calNota:'Bici 3 min + movilidad de cadera y tobillo, sentadilla goblet 1×8',ej:[
  {n:'Sentadilla',t:'top',r:5,rpe:8,bo:2,bor:'6–8',boMax:4,rest:210,g:'Cuádriceps',nota:'Barra media'},
  {n:'Prensa',t:'acc',s:3,lo:8,hi:12,rpe:8,rest:120,g:'Cuádriceps'},
  {n:'Curl femoral sentado',t:'acc',cal1:true,s:3,lo:8,hi:12,rpe:8,rest:90,g:'Isquios',nota:'RPE ≤ 8 · atento al isquio izquierdo'},
  {n:'Extensión de cuádriceps',t:'acc',s:3,lo:10,hi:15,rpe:9,rest:75,g:'Cuádriceps'},
  {n:'Elevaciones laterales (pierna)',t:'acc',cal1:true,s:3,lo:12,hi:20,rpe:9,rest:60,g:'Deltoide lateral',fino:true},
  {n:'Gemelos',t:'acc',cal1:true,s:3,lo:10,hi:15,rpe:9,rest:60,g:'Gemelos',nota:'Pausa de 1–2 s abajo'},
  {n:'Hiperextensiones (banco romano)',t:'acc',s:2,lo:10,hi:15,rpe:6.5,rest:75,g:'Espalda baja',nota:'Columna neutra, movimiento desde la cadera · RPE 6–7, nunca al fallo · carga con disco o mancuerna solo si sobran 4+ reps'}]}
]};
const MAIN=['Sentadilla','Press de banca','Peso muerto','Press militar'];
// ---- programa: validación, historial, migraciones ----
const IDS=['A','B','C','D'];
function validProg(p){
 if(!p||typeof p!=='object'||Array.isArray(p))return 'el programa no es un objeto.';
 if(p.inicio!=null&&!/^\d{4}-\d{2}-\d{2}$/.test(String(p.inicio)))return '"inicio" debe tener formato AAAA-MM-DD.';
 if(!Array.isArray(p.dias)||!p.dias.length)return 'no trae días ("dias" vacío o ausente).';
 const seen=new Set();
 for(let di=0;di<p.dias.length;di++){const d=p.dias[di],w=`día ${di+1}${d&&d.id?` (${d.id})`:''}`;
  if(!d||typeof d!=='object')return `${w}: no es un objeto.`;
  if(!IDS.includes(d.id))return `${w}: "id" debe ser A, B, C o D.`;
  if(seen.has(d.id))return `${w}: el id ${d.id} está repetido.`;seen.add(d.id);
  if(typeof d.n!=='string'||!d.n.trim())return `${w}: falta el nombre ("n").`;
  if(!Array.isArray(d.ej)||!d.ej.length)return `${w}: no trae ejercicios ("ej").`;
  if(d.calMin!=null&&!(typeof d.calMin==='number'&&d.calMin>0))return `${w}: "calMin" debe ser un número > 0 (minutos).`;
  if(d.calNota!=null&&typeof d.calNota!=='string')return `${w}: "calNota" debe ser texto.`;
  for(let ei=0;ei<d.ej.length;ei++){const x=d.ej[ei],we=`${w}, ejercicio ${ei+1}${x&&x.n?` (${x.n})`:''}`,nm=v=>typeof v==='number'&&isFinite(v);
   if(!x||typeof x!=='object')return `${we}: no es un objeto.`;
   if(typeof x.n!=='string'||!x.n.trim())return `${we}: falta el nombre ("n").`;
   if(x.t!=='top'&&x.t!=='acc')return `${we}: "t" debe ser "top" o "acc".`;
   if(x.t==='top'&&!(nm(x.r)&&x.r>0))return `${we}: un ejercicio "top" necesita "r" (reps del top set).`;
   if(x.t==='top'&&!(nm(x.rpe)&&x.rpe>0&&x.rpe<=10))return `${we}: un ejercicio "top" necesita "rpe" entre 1 y 10.`;
   if(x.t==='acc'&&!(nm(x.lo)&&nm(x.hi)&&x.lo>0&&x.lo<=x.hi))return `${we}: un ejercicio "acc" necesita "lo" y "hi" (lo ≤ hi).`;
   if(x.kg!=null&&!(nm(x.kg)&&x.kg>=0))return `${we}: "kg" debe ser un número ≥ 0.`;
   if(x.bopct!=null&&!(nm(x.bopct)&&x.bopct>0&&x.bopct<=50))return `${we}: "bopct" debe estar entre 1 y 50.`;
   if(x.cal!=null&&!(Array.isArray(x.cal)&&x.cal.every(c=>c&&typeof c==='object'&&nm(c.p)&&c.p>0&&c.p<1&&nm(c.r)&&c.r>0)))return `${we}: "cal" debe ser una lista de {p, r} con 0 < p < 1 y r > 0.`;
   for(const k of ['calRest','preTop'])if(x[k]!=null&&!(nm(x[k])&&x[k]>0))return `${we}: "${k}" debe ser un número > 0 (segundos).`;
   if(x.u!=null&&!(x.u==='s'&&x.t==='acc'))return `${we}: "u" solo puede ser "s" y solo en ejercicios "acc".`;
   if(x.cal1!=null&&typeof x.cal1!=='boolean')return `${we}: "cal1" debe ser true o false.`;
  }}
 return null}
const LAT='Elevaciones laterales';
const latName=dia=>['B','D','X',2,4].includes(dia)?LAT+' (pierna)':LAT+' (torso)';
function migBD(s){if(!s||s.diaV1||!(s.fecha<'2026-12-17')||(s.dia!=='B'&&s.dia!=='D'))return false;s.diaV1=s.dia;s.dia=s.dia==='B'?'D':'B';return true}
function migSes(s){let ch=migBD(s);(s&&s.ej||[]).forEach(e=>{if(e.n===LAT){e.n=latName(s.dia);ch=true}});(s&&s.omit||[]).forEach(e=>{if(e&&e.n===LAT){e.n=latName(s.dia);ch=true}});return ch}
function migProg(p){let ch=false;if(p&&Array.isArray(p.dias)&&p.dias.some(d=>d&&d.id==='X')){p.dias=p.dias.filter(d=>!(d&&d.id==='X'));ch=true}(p&&Array.isArray(p.dias)?p.dias:[]).forEach(d=>(d&&Array.isArray(d.ej)?d.ej:[]).forEach(e=>{if(e&&e.n===LAT){e.n=latName(d.id);ch=true}}));return ch}
const stampNow=()=>{const d=new Date();return `${iso(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`};
function progHist(){return Object.entries(Store.all()).filter(([k])=>k.startsWith('programa/hist/')).map(([k,v])=>({k,f:k.slice(14),v})).sort((a,b)=>a.f<b.f?1:-1)}
function autoBk(){return Object.entries(Store.all()).filter(([k])=>k.startsWith('respaldo/')).map(([k,v])=>({k,f:k.slice(9),v})).sort((a,b)=>a.f<b.f?1:-1)}
async function setProg(p,motivo){const prev=JSON.parse(JSON.stringify(tpl()));
 if(JSON.stringify(prev)===JSON.stringify(p))return false;
 const ok1=await Store.put('programa/hist/'+stampNow(),{guardado:stampNow(),motivo,programa:prev});
 for(const h of progHist().slice(10))await Store.del(h.k);
 TPL=p;const ok2=await Store.put('programa/main',p);return ok1&&ok2}
const bpOf=x=>x.bopct!=null?x.bopct:10;
async function setProgSilent(p){await Store.put('programa/main',p)}
// ---- calentamiento: aproximaciones ----
const BIG3=['Sentadilla','Peso muerto','Press de banca'];
function calScheme(x){if(x.t==='top'){if(Array.isArray(x.cal))return x.cal;return BIG3.includes(x.n)?[{p:.4,r:8},{p:.6,r:5},{p:.75,r:3},{p:.875,r:1}]:[{p:.5,r:5},{p:.7,r:3},{p:.85,r:1}]}return x.cal1===true?[{p:.6,r:8}]:[]}
const calMinKg=x=>x.t!=='top'?0:x.n==='Peso muerto'?60:BIG3.includes(x.n)?20:0;
const calKg=(x,base,p)=>base==null||p==null?null:Math.min(base,Math.max(calMinKg(x),rnd(base*p,stepOf(x))));
// en accesorios a peso corporal (0 kg), la aproximación es la mitad de las reps mínimas (≥3), no 8
const bwR=x=>Math.max(3,Math.round((x.lo||6)/2));
const isT=x=>!!x&&x.u==='s';
const uR=x=>isT(x)?'s':'reps';
const fR=(x,r)=>r==null?'—':isT(x)?`${fmt(r,0)} s`:fmt(r,0);
const e1x=(x,z)=>isT(x)?0:e1(z);
const mkCal=(x,base)=>calScheme(x).map(c=>({k:'cal',p:c.p,kg:calKg(x,base,c.p),r:isT(x)?Math.max(5,Math.round((x.lo||10)/2)):(x.t!=='top'&&base===0?bwR(x):c.r),rpe:null,done:false}));
const workBase=x=>{const w=x.sets.find(z=>z.k!=='cal');return w?w.kg:null};
function recalcCal(x){const base=workBase(x),ch=[];x.sets.forEach((z,j)=>{if(z.k==='cal'&&!z.done&&z.p!=null){z.kg=calKg(x,base,z.p);if(!isT(x)&&x.t!=='top'&&base===0&&z.r===8)z.r=bwR(x);ch.push(j)}});return ch}
const effSets=e=>(e&&e.s||[]).filter(z=>z.k!=='cal');
const boKg=(x,top)=>rnd(top*(1-bpOf(x)/100),stepOf(x));
let SWS=null,swIv=null;
let TPL=null,ED=null,restEnd=0,restDur=1,restIv=null,clockIv=null,discArm=false,swapI=-1,buzzed=false,wake=null;
{const l=lsGet('recomp-ed');if(l&&l.fecha&&l.ej)ED=l}
const edLocal=()=>lsSet('recomp-ed',ED);
const tpl=()=>TPL||TPL_DEF;
const ssOn=()=>!!ED&&ED.ss!==false;
const ssPartner=i=>{const x=ED.ej[i];if(!x||!x.ss||!ssOn())return -1;const j=ED.ej.findIndex((y,k)=>k!==i&&y.ss===x.ss);return j};
const restTx=s=>s>=60?`${Math.floor(s/60)}:${pad(s%60)}`:`${s} s`;
const tDay=id=>tpl().dias.find(d=>d.id===id);
const progWeek=f=>Math.max(1,Math.floor((ms(monday(f))-ms(monday(tpl().inicio||'2026-12-07')))/6048e5)+1);
// calendario fijo: mar → A, vie → B, sáb → C, dom → D; si ya se hizo o es lun/mié/jue → primer día A–D pendiente de la semana
const DIA_SEM={2:'A',5:'B',6:'C',0:'D'};
function sugDay(f){const s=S.ses[f];if(s&&typeof s.dia==='string')return s.dia;const w0=monday(f),done=new Set(sesList().filter(x=>x.fecha>=w0&&x.fecha<f).map(x=>x.dia)),m=DIA_SEM[parse(f).getDay()];if(m&&!done.has(m))return m;return ['A','B','C','D'].find(i=>!done.has(i))||'A'}
const dayName=id=>tDay(id)?.n||String(id);
const sesName=s=>s.nombre||(typeof s.dia==='number'?`70's · S${s.semana} D${s.dia} ${PROG[s.dia]?.t||''}`:dayName(s.dia));
const rnd=(x,st)=>Math.max(0,Math.round(x/st)*st);
const stepOf=x=>x.fino?1.25:2.5;
const entFocus=()=>{const a=document.activeElement;return !!(a&&a.closest&&a.closest('#entreno')&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))};
function histEx(name,before){const out=[];sesList().filter(s=>s.fecha<before).reverse().forEach(s=>{const e=(s.ej||[]).find(y=>y.n===name);const w=effSets(e);if(e&&w.some(z=>z.kg!=null&&+z.kg>=0&&+z.r>0))out.push({...e,s:w,fecha:s.fecha})});return out}
const exE1=e=>{const t=(e.s||[]).filter(z=>z.k==='top');const l=t.length?t:(e.s||[]);return Math.max(0,...l.map(e1))};
function ready(f){const d=S.dias[f]||{};return{low:(d.sueno!=null&&d.sueno<6)||(d.energia!=null&&d.energia<=2),d}}
function sugFor(x,f){const h=histEx(x.n,f),last=h[0],rd=ready(f),o={};
 if(last){const b=isT(x)?last.s.reduce((a,c)=>(+c.r||0)>(+a.r||0)?c:a,last.s[0]):last.s.reduce((a,c)=>e1(c)>e1(a)?c:a,last.s[0]);o.prev=`${fmt(b.kg,2)} kg × ${fR(x,b.r)}${b.rpe?' @'+fmt(b.rpe):''} (${dshort(ms(last.fecha))})`}
 if(x.kg!=null){const fx='Carga fijada en el programa (descarga o retorno).';o.fixed=true;if(x.t==='top'){o.top=x.kg;o.rpe=x.rpe;o.bo=x.bo||2;o.why=fx;if(last)o.e1=exE1(last)}else{o.kg=x.kg;o.why=fx}return o}
 if(!last)return o;
 if(x.t==='top'){const st=stepOf(x),topZ=e=>e.s.find(q=>q.k==='top'&&q.kg!=null&&+q.r>0),topE=e=>{const z=topZ(e);return z?e1(z):0};
  // solo sesiones del mismo ejercicio con top set (k:"top"); no 70's ni series acc
  const tops=h.filter(e=>topZ(e)),lt=tops[0];let motivo;o.rpe=x.rpe;
  if(lt){const ts=topZ(lt),kg=+ts.kg,rp=ts.rpe!=null?+ts.rpe:null,down=()=>{const v=rnd(kg*.975,st);return v<kg?v:Math.max(0,kg-st)};let top,acc;
   if(+ts.r<x.r){top=down();acc=`−2,5 % (hiciste ${fmt(ts.r,0)} de ${x.r} reps)`}
   else if(rp==null){top=kg;acc='repetir carga (sin RPE registrado)'}
   else if(rp<=x.rpe){top=kg+st;acc=`+${fmt(st,2)} kg`}
   else if(rp<=x.rpe+.5){top=kg;acc='repetir carga'}
   else{top=down();acc='−2,5 %'}
   if(rd.low&&top>kg){top=kg;acc='repetir carga (hoy no subas: recuperación baja)'}
   o.top=top;o.e1=topE(lt);motivo=`Última: ${fmt(kg,2)}×${fmt(ts.r,0)}${rp!=null?' @'+fmt(rp):''} → ${acc}`}
  else{const E=exE1(last),rpe=rd.low?Math.min(7,x.rpe):x.rpe;o.e1=E;o.rpe=rpe;o.top=rnd(.975*E/(1+(x.r+10-rpe)/30),st);
   motivo=`Sin top set previo: desde tu 1RM estimado (${fmt(E,0)} kg) → ${x.r} reps @${fmt(rpe)}`}
  let n,why;
  if(tops.length>=2){const L=tops.slice(0,2).map(topE),boL=lt.s.filter(z=>z.k==='bo').length||x.bo||2;n=boL;why='los mismos de la última vez';
   if(L[0]>=L[1]*1.005){n=Math.min(x.boMax||4,boL+1);why=n>boL?'el 1RM del top set subió, suma 1':'ya estás en el máximo'}
   else if(L[0]<L[1]*.98){n=Math.max(1,boL-1);why='el 1RM del top set bajó, 1 menos y prioriza la técnica'}}
  else{n=x.bo||2;why='sin top sets previos para comparar, los del programa'}
  if(rd.low){n=Math.max(1,n-1);why='recuperación baja, 1 menos'}
  o.bo=n;o.motivo=motivo;o.why=`Back-offs: ${why}.`;return o}
 const kg=Math.max(0,...last.s.map(z=>+z.kg||0)),allTop=last.s.every(z=>+z.r>=x.hi),rOk=Math.max(0,...last.s.map(z=>+z.rpe||0))<=x.rpe+.5,low=last.s.some(z=>+z.r<x.lo);
 const st=x.fino?1:(isT(x)?2.5:(kg>=40?2.5:2));
 // bajada: 2 últimas sesiones con la misma carga y, en ambas, ≥1 serie efectiva bajo el piso del rango con RPE ≥ 9,5
 const h2=h.slice(0,2),lk=e=>Math.max(0,...e.s.map(z=>+z.kg||0)),bad=e=>e.s.filter(z=>z.r!=null&&+z.r<x.lo&&z.rpe!=null&&+z.rpe>=9.5);
 if(!x.hold&&h2.length===2&&lk(h2[0])===lk(h2[1])&&bad(h2[0]).length&&bad(h2[1]).length){
  const rp=[...bad(h2[0]),...bad(h2[1])].map(z=>+z.rpe),r1=Math.min(...rp),r2=Math.max(...rp),base=`2 sesiones bajo ${x.lo} ${uR(x)} @${r1===r2?fmt(r1):fmt(r1)+'–'+fmt(r2)}`;
  if(kg===0){o.kg=0;o.motivo='2 sesiones bajo el rango: considera asistencia o una serie menos';o.why=`Peso corporal: no se baja la carga (${base}).`}
  else{let nk=rnd(kg*.95,st);if(nk>=kg)nk=Math.max(0,kg-st);o.kg=nk;o.motivo=`${base} → −${fmt(kg-nk,2)} kg`;o.why=`Baja a ${fmt(nk,2)} kg; desde ahí sigue la doble progresión.`}
  if(rd.low)o.why+=' Hoy deja 1 repetición más en reserva.';return o}
 if(x.hold){o.kg=kg;o.why='Mismo peso que la última vez: hoy se cuida la espalda.'}
 else if(allTop&&rOk){o.kg=rnd(kg+st,x.fino?.5:1.25);o.why=`Completaste ${x.hi}${isT(x)?' s':''} en todas: sube a ${fmt(o.kg,2)} kg.`}
 else if(low){o.kg=kg;o.why=`Mismo peso; busca llegar a ${x.lo}${isT(x)?' s':''} en todas las series.`}
 else{o.kg=kg;o.why=isT(x)?'Mismo peso; intenta sumar segundos en alguna serie.':'Mismo peso; intenta +1 repetición en alguna serie.'}
 if(rd.low)o.why+=' Hoy deja 1 repetición más en reserva.';return o}
function mkEx(x,f){const g=sugFor(x,f);let sets;
 if(x.t==='top'){const n=g.bo||x.bo||2,bk=g.top!=null?boKg(x,g.top):null;sets=[{k:'top',kg:g.top??null,r:null,rpe:null,done:false},...Array.from({length:n},()=>({k:'bo',kg:bk,r:null,rpe:null,done:false}))]}
 else sets=Array.from({length:x.s||3},()=>({k:'',kg:g.kg??null,r:null,rpe:null,done:false}));
 const base=x.t==='top'?(g.top??null):(g.kg??null);sets=[...mkCal(x,base),...sets];
 return{...x,sets,com:'',mol:false}}
function saveDraft(){edLocal();if(ED)queue('borrador/actual',{activo:true,d:ED})}
function newDraft(f,id,start){const d=tDay(id);if(!d)return;S._msg='';const t0=Date.now();ED={fecha:f,dia:id,nombre:d.n,inicio:start?t0:null,fin:null,fase:start?'cal':'trabajo',calIni:start?t0:null,calFin:null,calMin:+d.calMin>0?+d.calMin:6,calNota:d.calNota||'',ej:d.ej.map(x=>mkEx(x,f)),rpe:null,notas:'',ss:lsGet('entreno-ss-'+id,true)!==false};saveDraft();renderEnt()}
const mmss=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+pad(m):m)+':'+pad(x)};
function deloadCheck(){let down=0;MAIN.forEach(n=>{const h=histEx(n,'9999-12-31').slice(0,3).map(exE1);if(h.length===3&&h[0]<h[1]&&h[1]<h[2])down++});
 if(down>=2)return 'Tu 1RM estimado bajó 2 sesiones seguidas en dos o más básicos: considera una semana de descarga (−40 % de series, RPE 6–7).';
 const w=progWeek(TODAY);return w>=8?`Llevas ${w} semanas de bloque: toca planificar una descarga.`:''}
function exCard(x,i,f,live){const g=sugFor(x,f),dis=live?'':' disabled';
 const tgt=x.t==='top'?`top set 1 × ${x.r} @RPE ${fmt(g.rpe||x.rpe)} · back-offs de ${esc(x.bor||'6–8')} reps con −${fmt(bpOf(x))} %`:`${x.sets.filter(z=>z.k!=='cal').length} × ${x.lo}–${x.hi}${isT(x)?' s':''} @RPE ${fmt(x.rpe)}`;
 const nca=x.sets?x.sets.filter(z=>z.k==='cal').length:0;const tgt2=nca?` · ${nca} aproximaci${nca>1?'ones':'ón'} antes (sin RPE, no cuentan)`:'';
 let sug;if(x.t==='top'&&g.top!=null)sug=`Sugerido: <b>${fmt(g.top,2)} kg</b> top · <b>${fmt(boKg(x,g.top),2)} kg</b> × ${g.bo} back-offs${g.e1?` · 1RM est. ${fmt(g.e1,0)} kg`:''}. ${esc(g.why)}`;
 else if(g.kg!=null)sug=`Sugerido: <b>${fmt(g.kg)} kg</b>. ${esc(g.why)}`;
 else sug='Sin historial: elige una carga para el RPE objetivo y la próxima vez te sugiero.';
 // serie a serie contra la sesión anterior del mismo ejercicio: top con top, back-offs con back-offs, resto por posición
 const ph=histEx(x.n,f)[0],pk=k=>ph?ph.s.filter(z=>k==='n'?(z.k!=='top'&&z.k!=='bo'):z.k===k):[],pT=pk('top'),pB=pk('bo'),pN=pk('n');let ti=0,bi=0,ni=0;
 const prevRow=(s,nr)=>{const arr=s.k==='top'?pT:s.k==='bo'?pB:pN,idx=s.k==='top'?ti++:s.k==='bo'?bi++:ni++,p=arr[idx];if(!p||nr)return '';let c='';
  if(s.done&&s.kg!=null&&s.r!=null&&p.kg!=null&&p.r!=null){const k1=+s.kg,r1=+s.r,k0=+p.kg,r0=+p.r;c=(r1>r0&&k1>=k0)||(k1>k0&&r1>=r0)?'up':(r1===r0&&k1===k0)?'eq':'dn'}
  return `<span></span><div class="pvs${c?' '+c:''}">Anterior: ${fmt(p.kg,2)} kg × ${fR(x,p.r)}${p.rpe!=null?' @'+fmt(p.rpe):''}${c==='up'?' · superada':c==='eq'?' · igualada':c==='dn'?' · por debajo':''}</div>`};
 let bo=0,ca=0,nn=0;const miss=S._miss||new Set();const rows=x.sets.map((s,j)=>{if(s.k==='cal'){const lab='A'+(++ca),d3=live?'':' disabled';return `<span class="sl cal" title="Aproximación">${lab}</span><input type="number" inputmode="decimal" step="0.25" class="cal" data-i="${i}" data-j="${j}" data-k="kg" value="${s.kg??''}" aria-label="${esc(x.n)} aproximación ${ca} kg"${d3}><input type="number" inputmode="numeric" step="1" class="cal" data-i="${i}" data-j="${j}" data-k="r" value="${s.r??''}" aria-label="${esc(x.n)} aproximación ${ca} ${isT(x)?'segundos':'reps'}"${d3}><span class="calp">${s.p!=null?Math.round(s.p*1000)/10+' %':'aprox.'}</span><button class="ok cal" data-ok="${i}:${j}" aria-pressed="${!!s.done}" aria-label="Aproximación hecha"${d3}>✓</button>`}
  const lab=s.k==='top'?'Top':s.k==='bo'?'BO '+(++bo):String(++nn),nr=!!s.skip,d2=live&&!nr?'':' disabled';
  return (live?`<button class="sl${s.k==='top'?' top':''}${nr?' nrb':''}" data-nr="${i}:${j}" aria-pressed="${nr}" aria-label="${nr?'Serie '+lab+' marcada como no realizada. Toca para retomarla':'Marcar serie '+lab+' como no realizada'}">${nr?'NR':lab}</button>`:`<span class="sl${s.k==='top'?' top':''}">${lab}</span>`)+[['kg',s.kg,'kg','0.25'],['r',s.r,isT(x)?'segundos':'reps','1'],['rpe',s.rpe,'RPE','0.5']].map(([k,v,l,st])=>{const ph=nr?'':k==='r'?(tgtReps(x,s)??''):k==='rpe'?(x.t==='top'&&s.k==='top'?(g.rpe||x.rpe||''):(x.rpe||'')):'';const inp=`<input type="number" inputmode="decimal" step="${st}" placeholder="${ph}" class="${nr?'nr':''}${miss.has(`${i}:${j}:${k}`)?' miss':''}" data-i="${i}" data-j="${j}" data-k="${k}" value="${nr?'':v??''}" aria-label="${esc(x.n)} ${lab} ${l}"${d2}>`;if(k==='r'&&isT(x)&&live&&!nr){const on=SWS&&SWS.i===i&&SWS.j===j;return `<div class="tw">${inp}<button class="swb${on?' on':''}" data-sw="${i}:${j}" aria-label="${on?'Detener cronómetro':'Iniciar cronómetro'} ${esc(x.n)} ${lab}">${on?'■ '+Math.floor((Date.now()-SWS.t0)/1000):'⏱'}</button></div>`}return inp}).join('')+`<button class="ok${nr?' nr':''}" data-ok="${i}:${j}" aria-pressed="${!!s.done}" aria-label="Serie hecha"${d2}>✓</button>`+prevRow(s,nr)}).join('');
 const allDone=x.sets.some(s=>s.k!=='cal')&&x.sets.every(s=>s.k==='cal'||s.done||s.skip);
 if(live&&x.skip)return `<div class="ex omit"><div class="exh"><h3>${esc(x.n)}</h3><span class="tag">Omitido</span></div><div class="info">No se guarda ni cuenta para tu historial ni para las sugerencias.</div><div class="tools"><button data-a="omit" data-i="${i}">Retomar ejercicio</button></div><div class="row" style="margin-top:8px"><input class="grow" data-com="${i}" placeholder="Motivo (opcional): sin máquina, molestia…" value="${esc(x.com||'')}"></div></div>`;
 return `<div class="ex${allDone?' done':''}"><div class="exh"><h3>${esc(x.n)}</h3><span>${x.t==='top'?'<span class="tag top">Básico</span> ':''}${x.ss&&(!ED||ssOn())?`<span class="tag ss">Superserie ${esc(String(x.ss).toUpperCase())}</span> `:''}${x.g?`<span class="tag">${esc(x.g)}</span>`:''}</span></div>`
 +(x.nota?`<div class="info">${esc(x.nota)}</div>`:'')+`<div class="info">Objetivo: ${tgt}${tgt2}</div><div class="info">${sug}</div>${live!==null&&g.motivo?`<div class="info"><b>${esc(g.motivo)}</b></div>`:''}`+(g.prev?`<div class="info">Anterior: ${esc(g.prev)}</div>`:'')
 +`<div class="sg${isT(x)?' sgT':''}"><span>Serie</span><span>kg</span><span>${isT(x)?'Segundos':'Reps'}</span><span>RPE</span><span></span>${rows}</div>`
 +(live?`<div class="row" style="margin-top:10px"><span class="mut grow">Descanso${x.ss&&ssOn()?' después del par':''}: <b class="num" style="color:var(--ink)">${restTx(x.rest||90)}</b></span><button data-a="rm15" data-i="${i}" style="min-height:38px;padding:4px 10px" aria-label="15 segundos menos de descanso">−15 s</button><button data-a="rp15" data-i="${i}" style="min-height:38px;padding:4px 10px" aria-label="15 segundos más de descanso">+15 s</button></div><div class="tools"><button data-a="add" data-i="${i}">+ serie</button><button data-a="del" data-i="${i}">− serie</button><button data-a="swap" data-i="${i}">Cambiar</button><button data-a="up" data-i="${i}" aria-label="Subir">↑</button><button data-a="dn" data-i="${i}" aria-label="Bajar">↓</button><button data-a="omit" data-i="${i}">Omitir ejercicio</button><button data-a="rm" data-i="${i}">Quitar</button></div>`
 +(swapI===i?`<div class="row" style="margin-top:8px"><input class="grow" id="swN" list="exNames" placeholder="Nuevo ejercicio"><button data-a="swok" data-i="${i}">OK</button></div>`:'')
 +`<div class="row" style="margin-top:8px"><input class="grow" data-com="${i}" placeholder="Comentario: técnica, cambios…" value="${esc(x.com||'')}"><label class="chk"><input type="checkbox" data-mol="${i}"${x.mol?' checked':''}> Molestia</label></div>`:'')+'</div>'}
function renderList(){const f=ED?ED.fecha:(S._ef||TODAY),d=tDay(ED?ED.dia:(S._ed||sugDay(f)));const list=ED?ED.ej:(d?d.ej.map(x=>mkEx(x,f)):[]);$('#eList').innerHTML=list.map((x,i)=>exCard(x,i,f,!!ED)).join('');padRender()}
function renderEnt(){const f=ED?ED.fecha:(S._ef||TODAY),id=ED?ED.dia:(S._ed||sugDay(f)),d=tDay(id),rd=ready(f),dn=S.dias[f]||{};
 let h=`<h2>${ED?(ED.inicio&&!ED.fin?'En curso':'Registro'):'Sesión'}: ${esc(d?d.n:dayName(id))}</h2><div class="mut">Semana ${progWeek(f)} del bloque · ${esc(dlabel(f))}${d&&d.min?` · objetivo ≤ ${d.min} min`:''}</div>`;
 if(S._msg)h+=`<div class="alert ok">${esc(S._msg)}</div>`;
 if(!ED)h+=`<label class="f" style="margin-top:10px">Fecha<input type="date" id="eF" value="${esc(f)}"></label><div class="tchip" id="eDays">${tpl().dias.map(x=>`<button data-d="${esc(x.id)}" aria-pressed="${x.id===id}">${esc(x.n)}</button>`).join('')}</div>`;
 h+=`<div class="g2" style="margin-top:10px"><label class="f">Sueño anoche (h)<input type="number" id="eSue" step="0.5" inputmode="decimal" value="${dn.sueno??''}"></label><label class="f">Energía (1–5)<input type="number" id="eEne" min="1" max="5" step="1" inputmode="numeric" value="${dn.energia??''}"></label></div>`;
 if(rd.low)h+='<div class="alert">Recuperación baja hoy: top sets a RPE 7 y un back-off menos. Las sugerencias ya lo consideran.</div>';
 const dl=deloadCheck();if(dl)h+=`<div class="alert">${esc(dl)}</div>`;
 const fr=d&&d.ej.find(x=>x.fino&&x.t==='top');if(fr)h+=`<div class="alert ok">Lleva los discos fraccionales: hoy toca ${esc(fr.n.toLowerCase())}.</div>`;
 if(!ED)h+='<div class="row" style="margin-top:12px"><button class="pri grow" id="eGo">Iniciar sesión</button><button class="grow" id="eLog">Solo registrar</button></div>';
 if(ED&&ED.fase==='cal'&&ED.calIni){const el=(Date.now()-ED.calIni)/1000,tg=ED.calMin*60;h+=`<div class="calbox"><div class="row"><b class="grow">Calentamiento general</b><span class="mut">objetivo ${fmt(ED.calMin)} min</span></div><span class="clock" id="calClock">${mmss(el)}</span><div class="bar" style="--n:1"><i id="calBar" style="width:${Math.min(100,el/tg*100)}%;background:var(--brand)"></i></div>${ED.calNota?`<p style="margin:6px 0 10px">${esc(ED.calNota)}</p>`:''}<button class="pri" id="calOk" style="width:100%">Listo, ir a los ejercicios</button></div>`}
 if(ED)h+='<p class="mut" style="margin:10px 0 0">Si no hiciste una serie, toca su número para marcarla como no realizada (NR).</p>';
 if(ED&&ED.ej.some(x=>x.ss))h+=`<div class="row" style="margin-top:10px"><span class="grow">Superseries${ssOn()?': sin descanso entre los ejercicios del par':': cada ejercicio con su descanso'}</span><button id="eSS" aria-pressed="${ssOn()}">${ssOn()?'Activadas':'Desactivadas'}</button></div>`;
 if(!ED);else if(ED.inicio&&!ED.fin)h+=`<div class="row" style="margin-top:12px;justify-content:space-between"><span class="clock" id="eClock">${mmss((Date.now()-ED.inicio)/1000)}</span><span class="mut">desde las ${esc(new Date(ED.inicio).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'}))}</span></div>`;
 else if(!ED.inicio)h+='<button id="eStart" style="margin-top:10px;width:100%">Iniciar cronómetro ahora</button>';
 $('#eHead').innerHTML=h;renderList();
 $('#eFoot').hidden=!ED;if(ED){$('#eR').value=ED.rpe??'';$('#eN').value=ED.notas||''}
 const names=new Set();tpl().dias.forEach(x=>x.ej.forEach(e=>names.add(e.n)));sesList().forEach(s=>(s.ej||[]).forEach(e=>names.add(e.n)));
 $('#exNames').innerHTML=[...names].sort().map(n=>`<option value="${esc(n)}">`).join('');
 renderHist();tickClock();wakeSync()}
function renderHist(){const l=sesList().reverse().slice(0,15);
 $('#eHist').innerHTML=l.map(s=>`<details><summary><b>${esc(dlabel(s.fecha))}</b> · ${esc(sesName(s))}${s.dur?` · ${esc(s.dur)} min`:''}${(s.ej||[]).some(e=>e.mol)?' · ⚠ molestia':''}</summary>${s.dur&&(s.durCal!=null||s.durAprox!=null)?`<p class="mut">Calentamiento ${esc(s.durCal??0)} min · aproximaciones ${esc(s.durAprox??0)} min · trabajo efectivo ${esc(Math.max(0,s.dur-(s.durCal||0)-(s.durAprox||0)))} min</p>`:''}<ul>${(s.ej||[]).map(e=>{const w=effSets(e),nc=(e.s||[]).length-w.length,b=isT(e)?w.reduce((a,c)=>(+c.r||0)>(+a.r||0)?c:a,w[0]||{}):w.reduce((a,c)=>e1(c)>e1(a)?c:a,w[0]||{});return `<li>${esc(e.n)}: <span class="num">${w.length} series${nc?` (+${nc} aprox.)`:''} · mejor ${fmt(b.kg,2)} kg × ${fR(e,b.r)}${b.rpe?' @'+fmt(b.rpe):''}${e1x(e,b)?` → 1RM est. ${fmt(e1(b),0)} kg`:''}</span>${e.com?`<div class="mut">${esc(e.com)}</div>`:''}${e.mol?'<div class="mut">⚠ Molestia anotada</div>':''}</li>`}).join('')}</ul>${s.notas?`<p class="mut">${esc(s.notas)}</p>`:''}${typeof s.dia==='string'?`<button data-edit="${esc(s.fecha)}">Editar</button>`:''}</details>`).join('')||'<p class="mut">Aún no hay sesiones.</p>'}

// Descanso: se calcula desde la hora de término, así no se desfasa si bloqueas la pantalla.
function startRest(sec){restEnd=Date.now()+sec*1000;restDur=sec;lsSet('entreno-restdur',sec);buzzed=false;lsSet('entreno-rest',restEnd);$('#rest').hidden=false;document.body.classList.add('sb');$('#rest').classList.remove('idle');clearInterval(restIv);restIv=setInterval(tickRest,500);tickRest()}
function tickRest(){const r=(restEnd-Date.now())/1000;if(r<=-90){stopRest();return}
 if(ED&&ED.inicio&&!ED.fin&&S.tab==='entreno'){$('#restC').hidden=false;$('#restC').textContent=mmss((Date.now()-ED.inicio)/1000)}else $('#restC').hidden=true;if(toast._t)return;
 $('#rest').classList.toggle('go',r<=0);$('#rest').style.setProperty('--p',Math.max(0,Math.min(1,r/restDur)));$('#restT').textContent=r>0?'Descanso '+mmss(r):'A la serie · +'+mmss(-r);
 if(r<=0&&!buzzed){buzzed=true;try{navigator.vibrate&&navigator.vibrate([250,120,250])}catch(e){}}}
function toast(t){const r=$('#rest');$('#restT').textContent=t;r.hidden=false;r.classList.remove('idle');r.classList.add('go');r.style.setProperty('--p',0);document.body.classList.add('sb');clearTimeout(toast._t);toast._t=setTimeout(()=>{toast._t=null;r.classList.remove('go');if(restIv)tickRest();sbarSync()},3500)}
function stopRest(){clearInterval(restIv);restIv=null;$('#rest').classList.remove('go');$('#rest').style.setProperty('--p',0);lsSet('entreno-rest',null);sbarSync()}
function resumeRest(){const r=lsGet('entreno-rest');if(r&&r-Date.now()>-90000){restEnd=r;restDur=lsGet('entreno-restdur',90)||90;buzzed=r<Date.now();$('#rest').hidden=false;document.body.classList.add('sb');clearInterval(restIv);restIv=setInterval(tickRest,500);tickRest()}}
function tickClock(){clearInterval(clockIv);clockIv=null;if(ED&&ED.inicio&&!ED.fin)clockIv=setInterval(()=>{if(!restIv)sbarSync();const c=$('#eClock');if(c&&ED&&ED.inicio)c.textContent=mmss((Date.now()-ED.inicio)/1000);if(ED&&ED.fase==='cal'&&ED.calIni){const el=(Date.now()-ED.calIni)/1000,tg=ED.calMin*60,cc=$('#calClock'),cb=$('#calBar');if(cc)cc.textContent=mmss(el);if(cb)cb.style.width=Math.min(100,el/tg*100)+'%';if(el>=tg&&!ED._calBuzz){ED._calBuzz=true;try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}}},1000)}
// Pantalla encendida mientras hay una sesión en curso.
async function wakeSync(){const want=!!(ED&&ED.inicio&&!ED.fin)&&document.visibilityState==='visible';
 try{if(want&&!wake&&navigator.wakeLock){wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null})}else if(!want&&wake){await wake.release();wake=null}}catch(e){wake=null}}
// ---------- panel de serie (botones ± sin teclado) y barra superior de sesión ----------
const RPES=[6,7,7.5,8,8.5,9,9.5,10];
const live=()=>!!(ED&&S.tab==='entreno');
const pend=(x,s)=>!x.skip&&!s.done&&!s.skip;
function firstPend(i0,j0){if(!ED)return null;const L=[];ED.ej.forEach((x,i)=>x.sets.forEach((s,j)=>L.push([i,j])));
 let st=0;if(i0!=null){st=L.findIndex(([i,j])=>i===i0&&j===j0);st=st<0?0:st}
 for(let k=0;k<L.length;k++){const[i,j]=L[(st+k)%L.length];if(pend(ED.ej[i],ED.ej[i].sets[j]))return{i,j}}return null}
function getAct(){const a=S._act;if(a&&ED&&ED.ej[a.i]&&ED.ej[a.i].sets[a.j]&&pend(ED.ej[a.i],ED.ej[a.i].sets[a.j]))return a;return S._act=firstPend(a?a.i:null,a?a.j:null)}
function setLab(x,j){const s=x.sets[j];if(s.k==='cal')return 'Aproximación '+(x.sets.slice(0,j+1).filter(z=>z.k==='cal').length);if(s.k==='top')return 'Top set';if(s.k==='bo')return 'Back-off '+x.sets.slice(0,j+1).filter(z=>z.k==='bo').length;return 'Serie '+x.sets.slice(0,j+1).filter(z=>z.k!=='cal'&&z.k!=='top'&&z.k!=='bo').length}
function tgtReps(x,s){if(s.k==='cal')return s.r??null;if(s.k==='top')return x.r||null;if(s.k==='bo'){const m=String(x.bor||'').match(/\d+/);return m?+m[0]:(x.r||null)}return x.lo||null}
function kgStep(x,s){if(x.t==='top')return stepOf(x);if(x.fino)return 1;if(isT(x))return 2.5;return (+s.kg||0)>=40?2.5:2}
function padRender(){const p=$('#pad'),on=live()&&!ED.fin;document.body.classList.toggle('padon',on);if(!on){p.hidden=true;return}
 const a=getAct();document.querySelectorAll('#eList .actrow').forEach(e=>e.classList.remove('actrow'));
 if(!a){p.hidden=false;p.innerHTML='<div class="ph"><b class="pn">Todas las series listas</b></div><p class="mut" style="margin:4px 0 0">Anota el RPE de la sesión y termina abajo.</p>';return}
 const x=ED.ej[a.i],s=x.sets[a.j],cal=s.k==='cal',col=lsGet('recomp-padmin',false);
 document.querySelectorAll(`#eList [data-i="${a.i}"][data-j="${a.j}"]`).forEach(e=>e.classList.add('actrow'));
 const rt=tgtReps(x,s),uR2=isT(x)?'s':'reps';
 const head=`<div class="ph"><button data-p="prev" aria-label="Serie anterior">‹</button><div class="pn"><b>${esc(x.n)}</b><span>${esc(setLab(x,a.j))}${rt&&s.r==null?` · objetivo ${rt} ${uR2}`:''}${!cal&&x.rpe?` @${fmt(x.t==='top'?(sugFor(x,ED.fecha).rpe||x.rpe):x.rpe)}`:''}</span></div><button data-p="next" aria-label="Serie siguiente">›</button><button data-p="min" aria-label="${col?'Expandir':'Contraer'} panel">${col?'▴':'▾'}</button></div>`;
 if(col){p.hidden=false;p.innerHTML=head+`<div class="row" style="margin-top:6px;align-items:center"><span class="grow num">${s.kg!=null?fmt(s.kg,2)+' kg':'— kg'} × ${s.r!=null?fR(x,s.r):'—'}${s.rpe!=null?' @'+fmt(s.rpe):''}</span><button class="pri" data-p="ok" style="min-height:44px;padding:0 18px">✓ Hecha</button></div>`;return}
 const stp=(k,lab,v,txt)=>`<div class="stp"><span class="sl2">${lab}</span><button data-p="${k}-" aria-label="Restar ${lab}">−</button><button class="v num" data-p="${k}=" aria-label="Escribir ${lab}">${txt}</button><button data-p="${k}+" aria-label="Sumar ${lab}">+</button></div>`;
 p.hidden=false;p.innerHTML=head+`<div class="st">${stp('kg',`kg (±${fmt(kgStep(x,s),2)})`,s.kg,s.kg!=null?fmt(s.kg,2):'—')}${stp('r',isT(x)?'segundos':'reps',s.r,s.r!=null?fmt(s.r,0):(rt?`<span class="ghost">${rt}</span>`:'—'))}</div>`
  +(cal?'':`<div class="rpe" role="group" aria-label="RPE">${RPES.map(v=>`<button data-p="rpe" data-v="${v}" aria-pressed="${s.rpe!=null&&+s.rpe===v}">${fmt(v)}</button>`).join('')}</div>`)
  +`<button class="pri go" data-p="ok">✓ ${cal?'Aproximación hecha':'Serie hecha'}</button>`}
function padSet(a,k,v){const el=document.querySelector(`#eList input[data-i="${a.i}"][data-j="${a.j}"][data-k="${k}"]`);ED.ej[a.i].sets[a.j][k]=v;
 if(el){el.value=v??'';el.dispatchEvent(new Event('input',{bubbles:true}))}else saveDraft()}
$('#pad').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!ED)return;const a=getAct(),op=b.dataset.p;
 if(op==='min'){lsSet('recomp-padmin',!lsGet('recomp-padmin',false));padRender();return}
 if(op==='prev'||op==='next'){const L=[];ED.ej.forEach((x,i)=>x.sets.forEach((s,j)=>{if(pend(x,s))L.push({i,j})}));if(!L.length)return;let k=a?L.findIndex(q=>q.i===a.i&&q.j===a.j):-1;k=(k+(op==='next'?1:-1)+L.length)%L.length;S._act=L[k];padRender();padScroll();return}
 if(!a)return;const x=ED.ej[a.i],s=x.sets[a.j];
 if(op==='ok'){const btn=document.querySelector(`#eList [data-ok="${a.i}:${a.j}"]`);if(!btn)return;btn.click();
  // superserie: alterna al otro ejercicio del par si va atrasado
  const pj=ssPartner(a.i),eff=z=>z.sets.filter(q=>q.k!=='cal'&&(q.done||q.skip)).length;let nx=null;
  if(s.k!=='cal'&&pj>=0&&!ED.ej[pj].skip&&eff(ED.ej[pj])<eff(x)){const jj=ED.ej[pj].sets.findIndex(q=>q.k!=='cal'&&pend(ED.ej[pj],q));if(jj>=0)nx={i:pj,j:jj}}
  S._act=nx||firstPend(a.i,a.j);padRender();if(S._act&&S._act.i!==a.i)padScroll();return}
 if(op==='rpe'){const v=+b.dataset.v;padSet(a,'rpe',s.rpe!=null&&+s.rpe===v?null:v);padRender();return}
 const k=op.slice(0,-1),d=op.slice(-1);
 if(d==='='){const el=document.querySelector(`#eList input[data-i="${a.i}"][data-j="${a.j}"][data-k="${k}"]`);if(el){el.scrollIntoView({block:'center'});el.focus();el.select&&el.select()}return}
 if(k==='kg'){const stp=kgStep(x,s);let v;if(s.kg!=null)v=Math.max(0,+s.kg+(d==='+'?stp:-stp));else{const q=[...x.sets].slice(0,a.j).reverse().find(z=>z.kg!=null);v=q?+q.kg:(d==='+'?stp:0)}padSet(a,'kg',Math.round(v*100)/100)}
 else{const stp=isT(x)?5:1,t=tgtReps(x,s);let v=s.r!=null?+s.r+(d==='+'?stp:-stp):(t??0)+(d==='+'?0:-stp);padSet(a,'r',Math.max(0,v))}
 padRender()};
function padScroll(){const a=S._act;if(!a)return;const el=document.querySelector(`#eList input[data-i="${a.i}"][data-j="${a.j}"]`);if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})}
$('#eList').addEventListener('focusin',e=>{const t=e.target;if(t.matches('input[data-i][data-j]')){S._act={i:+t.dataset.i,j:+t.dataset.j};document.body.classList.add('kb')}else if(t.matches('input,textarea'))document.body.classList.add('kb')});
$('#eList').addEventListener('focusout',()=>{setTimeout(()=>{if(!document.activeElement||!document.activeElement.matches('#eList input,#eList textarea')){document.body.classList.remove('kb');padRender()}},120)});
$('#eFoot').addEventListener('focusin',()=>document.body.classList.add('kb'));$('#eFoot').addEventListener('focusout',()=>setTimeout(()=>document.body.classList.remove('kb'),120));
// barra superior: reloj de la sesión + descanso, siempre visible mientras entrenas
function sbarSync(){const r=$('#rest'),ses=!!(ED&&ED.inicio&&!ED.fin&&S.tab==='entreno'),resting=!!restIv,t=!!toast._t;
 r.classList.toggle('idle',ses&&!resting&&!t);$('#restC').hidden=!ses;if(ses)$('#restC').textContent=mmss((Date.now()-ED.inicio)/1000);
 if(ses&&!resting&&!t)$('#restT').textContent='Sin descanso';
 r.hidden=!(ses||resting||t);document.body.classList.toggle('sb',!r.hidden)}
$('#rest30').onclick=()=>{restEnd=Math.max(restEnd,Date.now())+30000;restDur=Math.max(restDur,(restEnd-Date.now())/1000);buzzed=false;lsSet('entreno-rest',restEnd);tickRest()};$('#restX').onclick=stopRest;
$('#eHead').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.d){S._ed=b.dataset.d;S._msg='';renderEnt();return}
 const f=S._ef||TODAY,id=S._ed||sugDay(f);
 if(b.id==='calOk'&&ED){ED.fase='trabajo';ED.calFin=Date.now();saveDraft();renderEnt();return}
 if(b.id==='eSS'&&ED){ED.ss=!ssOn();lsSet('entreno-ss-'+ED.dia,ED.ss);saveDraft();renderEnt();return}
 if(b.id==='eGo')newDraft(f,id,true);else if(b.id==='eLog')newDraft(f,id,false);else if(b.id==='eStart'&&ED){ED.inicio=Date.now();saveDraft();renderEnt()}};
$('#eHead').oninput=e=>{const t=e.target;if(t.id!=='eSue'&&t.id!=='eEne')return;const f=ED?ED.fecha:(S._ef||TODAY),k=t.id==='eSue'?'sueno':'energia';S.dias[f]={...dayDoc(f),[k]:num(t.value),fecha:f};queue('dias/'+f,S.dias[f])};
$('#eHead').onchange=e=>{const t=e.target;if(t.id==='eF'&&t.value){S._ef=t.value;S._ed=null;S._msg='';renderEnt()}else if(t.id==='eSue'||t.id==='eEne')renderEnt()};
$('#eList').oninput=e=>{const t=e.target;if(!ED)return;if(t.dataset.k){const x=ED.ej[+t.dataset.i],z=x.sets[+t.dataset.j];z[t.dataset.k]=num(t.value);if(t.dataset.k==='kg'&&z.k!=='cal'&&x.sets.findIndex(q=>q.k!=='cal')===+t.dataset.j&&!z.done){recalcCal(x).forEach(j=>{const el=document.querySelector(`#eList input[data-i="${t.dataset.i}"][data-j="${j}"][data-k="kg"]`);if(el&&el!==document.activeElement)el.value=x.sets[j].kg??''})}saveDraft();if(S._miss&&t.value!==''){S._miss.delete(`${t.dataset.i}:${t.dataset.j}:${t.dataset.k}`);t.classList.remove('miss');refreshWarn()}return}if(t.dataset.com!=null){ED.ej[+t.dataset.com].com=t.value;saveDraft()}};
$('#eList').onchange=e=>{const t=e.target;if(ED&&t.dataset.mol!=null){ED.ej[+t.dataset.mol].mol=t.checked;saveDraft()}};
function swStop(save){if(!SWS)return;clearInterval(swIv);swIv=null;const s=SWS;SWS=null;lsSet('entreno-sw',null);
 if(save&&ED&&ED.ej[s.i]&&ED.ej[s.i].sets[s.j]){const z=ED.ej[s.i].sets[s.j];z.r=Math.max(0,Math.round((Date.now()-s.t0)/1000));if(S._miss)S._miss.delete(`${s.i}:${s.j}:r`);saveDraft()}}
function swTick(){if(!SWS)return;const el=(Date.now()-SWS.t0)/1000,b=document.querySelector(`[data-sw="${SWS.i}:${SWS.j}"]`);if(b)b.textContent='■ '+Math.floor(el);
 const x=ED&&ED.ej[SWS.i];if(x&&!SWS.buzz&&x.hi&&el>=x.hi){SWS.buzz=true;lsSet('entreno-sw',SWS);try{navigator.vibrate&&navigator.vibrate([300,120,300])}catch(e){}}}
function swStart(i,j){SWS={i,j,t0:Date.now(),buzz:false};lsSet('entreno-sw',SWS);clearInterval(swIv);swIv=setInterval(swTick,250)}
$('#eList').onclick=e=>{if(!ED)return;const swb=e.target.closest('[data-sw]');
 if(swb){const[i,j]=swb.dataset.sw.split(':').map(Number);if(SWS&&SWS.i===i&&SWS.j===j){swStop(true)}else{if(SWS)swStop(true);swStart(i,j)}renderList();refreshWarn();return}
 const nrb=e.target.closest('[data-nr]');
 if(nrb){const[i,j]=nrb.dataset.nr.split(':').map(Number),s=ED.ej[i].sets[j];s.skip=!s.skip;if(s.skip)s.done=false;if(S._miss)['kg','r','rpe'].forEach(k=>S._miss.delete(`${i}:${j}:${k}`));saveDraft();renderList();refreshWarn();return}
 const ok=e.target.closest('[data-ok]');
 if(ok){const[i,j]=ok.dataset.ok.split(':').map(Number),x=ED.ej[i],s=x.sets[j];s.done=!s.done;s.t=s.done?Date.now():null;
  if(s.done&&ED.fase==='cal'){ED.fase='trabajo';ED.calFin=ED.calFin||Date.now()}
  if(s.done&&s.k==='cal'){const nx=x.sets[j+1];startRest(nx&&nx.k==='cal'?(+x.calRest>0?+x.calRest:(x.t==='top'?75:60)):(x.t==='top'?(+x.preTop>0?+x.preTop:150):60));saveDraft();renderEnt();return}
  if(s.done){if(s.k==='top'&&s.kg)x.sets.forEach(z=>{if(z.k==='bo'&&!z.done&&!z.skip)z.kg=boKg(x,s.kg)});const pj=ssPartner(i);if(pj>i){stopRest();S._toast=`Superserie: ahora ${ED.ej[pj].n}`}else startRest(x.rest||(x.t==='top'?180:90))}
  saveDraft();if(ED.fase==='trabajo'&&$('#calOk'))renderEnt();else renderList();if(S._toast){toast(S._toast);S._toast=null}return}
 const b=e.target.closest('[data-a]');if(!b)return;const i=+b.dataset.i,x=ED.ej[i],a=b.dataset.a;if(!x)return;
 if(a==='add'){const l=x.sets[x.sets.length-1]||{};x.sets.push({k:l.k==='top'?'bo':(l.k||''),kg:l.k==='top'&&l.kg?boKg(x,l.kg):(l.kg??null),r:null,rpe:null,done:false})}
 else if(a==='del'){if(x.sets.length>1)x.sets.pop()}
 else if(a==='swap'){swapI=swapI===i?-1:i}
 else if(a==='swok'){const v=(($('#swN')||{}).value||'').trim();if(v){x.com=(x.com?x.com+' · ':'')+`Cambio: ${x.n} → ${v}`;x.n=v;const g=sugFor(x,ED.fecha);x.sets.forEach(s=>{if(!s.done&&s.k!=='cal')s.kg=x.t==='top'?(s.k==='top'?(g.top??null):(g.top!=null?boKg(x,g.top):null)):(g.kg??null)});if(!x.sets.some(z=>z.k==='cal'&&z.done)){delete x.cal;delete x.cal1;x.sets=[...mkCal(x,workBase(x)),...x.sets.filter(z=>z.k!=='cal')]}}swapI=-1}
 else if(a==='up'&&i>0){[ED.ej[i-1],ED.ej[i]]=[ED.ej[i],ED.ej[i-1]]}
 else if(a==='dn'&&i<ED.ej.length-1){[ED.ej[i+1],ED.ej[i]]=[ED.ej[i],ED.ej[i+1]]}
 else if(a==='rm'){ED.ej.splice(i,1)}
 else if(a==='omit'){x.skip=!x.skip}
 if(['up','dn','rm','omit','add','del'].includes(a))S._miss=null;
 else if(a==='rm15'||a==='rp15'){x.rest=Math.max(15,Math.min(600,(x.rest||90)+(a==='rp15'?15:-15)))}
 saveDraft();renderList();refreshWarn();if(a==='swap'&&swapI===i)setTimeout(()=>{const s=$('#swN');if(s)s.focus()},0)};
$('#eR').oninput=e=>{if(ED){ED.rpe=num(e.target.value);saveDraft()}};$('#eN').oninput=e=>{if(ED){ED.notas=e.target.value;saveDraft()}};
$('#nxAdd').onclick=()=>{if(!ED)return;const n=$('#nxN').value.trim();if(!n)return;const x=$('#nxT').value==='top'?{n,t:'top',r:5,rpe:8,bo:2,bor:'6–8',boMax:4,rest:180,g:''}:{n,t:'acc',s:3,lo:8,hi:12,rpe:8,rest:90,g:''};ED.ej.push(mkEx(x,ED.fecha));$('#nxN').value='';saveDraft();renderList()};
$('#tplSave').onclick=()=>{if(!ED)return;const T=JSON.parse(JSON.stringify(tpl())),d=T.dias.find(x=>x.id===ED.dia);if(!d){$('#tplMsg').textContent='Esta sesión no tiene plantilla.';return}
 d.ej=ED.ej.filter(x=>!x.skip).map(x=>{const o={...x};delete o.sets;delete o.com;delete o.mol;delete o.skip;if(o.t==='top')o.bo=Math.max(1,x.sets.filter(s=>s.k==='bo').length);else o.s=x.sets.filter(s=>s.k!=='cal').length;return o});
 const err=validProg(T);if(err){$('#tplMsg').textContent='No se guardó la plantilla: '+err;return}
 setProg(T,`plantilla de ${d.n} guardada desde una sesión`).then(()=>{$('#tplMsg').textContent=`Plantilla de ${d.n} actualizada. La anterior quedó en Programas anteriores.`;if(S.tab==='progreso')renderProg()})};
$('#eDiscard').onclick=()=>{const b=$('#eDiscard');if(!discArm){discArm=true;b.textContent='Toca otra vez para descartar';setTimeout(()=>{discArm=false;b.textContent='Descartar borrador'},4000);return}
 discArm=false;b.textContent='Descartar borrador';if(SWS)swStop(false);S._miss=null;$('#eWarn').hidden=true;ED=null;edLocal();queue('borrador/actual',{activo:false});stopRest();renderEnt()};
function missing(){const out=[];if(!ED)return out;ED.ej.forEach((x,i)=>{if(x.skip)return;let bo=0,nn=0;x.sets.forEach((s,j)=>{if(s.k==='cal')return;const lab=s.k==='top'?'top set':s.k==='bo'?'back-off '+(++bo):'serie '+(++nn);if(s.skip)return;[['kg','carga (kg)'],['r',isT(x)?'segundos':'repeticiones'],['rpe','RPE']].forEach(([k,l])=>{if(s[k]==null)out.push({i,j,k,txt:`${x.n} · ${lab} · ${l}`})})})});return out}
let finArm=false;
function refreshWarn(){const w=$('#eWarn');if(!w||w.hidden)return;const m=missing();
 if(!m.length){w.className='alert ok';w.innerHTML='<b>Todo completo.</b> Ya puedes terminar la sesión.';S._miss=null;return}
 S._miss=new Set(m.map(o=>`${o.i}:${o.j}:${o.k}`));w.className='alert';
 w.innerHTML=`<b>Faltan ${m.length} dato${m.length>1?'s':''}.</b> Toca cada uno para completarlo. Si no hiciste una serie, toca su número para marcarla como no realizada; si no hiciste un ejercicio, usa «Omitir ejercicio». La carga 0 kg es válida (peso corporal).<ul>${m.map(o=>`<li><button class="lnk" data-go="${o.i}:${o.j}:${o.k}">${esc(o.txt)}</button></li>`).join('')}</ul><button id="eForce" style="width:100%">Terminar igual con campos vacíos</button>`;finArm=false}
$('#eWarn').onclick=e=>{const g=e.target.closest('[data-go]');
 if(g){const[i,j,k]=g.dataset.go.split(':');const el=document.querySelector(`#eList input[data-i="${i}"][data-j="${j}"][data-k="${k}"]`);if(el){el.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(()=>el.focus({preventScroll:true}),400)}return}
 if(e.target.id==='eForce'){const b=e.target;if(!finArm){finArm=true;b.classList.add('pri');b.textContent='Confirma: guardar con campos vacíos';setTimeout(()=>{finArm=false;const x=$('#eForce');if(x){x.classList.remove('pri');x.textContent='Terminar igual con campos vacíos'}},5000);return}
  finArm=false;saveSession()}};
$('#eFin').onclick=()=>{if(!ED)return;const m=missing();
 if(m.length){const w=$('#eWarn');w.hidden=false;refreshWarn();renderList();w.scrollIntoView({block:'center',behavior:'smooth'});return}
 saveSession()};
function saveSession(){if(!ED)return;if(SWS)swStop(true);const omit=[],ej=[];
 ED.ej.forEach(x=>{const om=()=>omit.push({n:x.n,...(x.com?{com:x.com}:{})});if(x.skip){om();return}
  const sets=x.sets.filter(s=>s.k!=='cal'&&!s.skip&&!(s.kg==null&&s.r==null&&s.rpe==null)).map(s=>({kg:s.kg??null,r:s.r??null,...(s.rpe!=null?{rpe:s.rpe}:{}),...(s.k?{k:s.k}:{})}));
  const cals=x.sets.filter(s=>s.k==='cal'&&s.done&&(s.kg!=null||s.r!=null)).map(s=>({k:'cal',kg:s.kg??null,r:s.r??null}));
  const nr=x.sets.filter(s=>s.k!=='cal'&&s.skip).length;
  if(!sets.length){om();return}
  ej.push({n:x.n,g:x.g||'',t:x.t,...(isT(x)?{u:'s'}:{}),s:[...cals,...sets],...(nr?{nr}:{}),...(x.com?{com:x.com}:{}),...(x.mol?{mol:true}:{})})});
 if(!ej.length){$('#eMsg').textContent='Anota al menos una serie antes de guardar.';return}
 const fin=ED.fin||Date.now(),dur=ED.inicio?Math.round((fin-ED.inicio)/60000):null;
 // tiempos: calentamiento general, aproximaciones y trabajo efectivo
 const effT=ED.ej.flatMap(x=>x.skip?[]:x.sets.filter(z=>z.k!=='cal'&&z.done&&z.t).map(z=>z.t));let inicioTrabajo=effT.length?Math.min(...effT):null;
 const calEnd=ED.calFin||(ED.calIni?(Math.min(...[inicioTrabajo,...ED.ej.flatMap(x=>x.sets.filter(z=>z.done&&z.t).map(z=>z.t)),fin].filter(Boolean))):null);
 let durCal=ED.calIni?Math.max(0,Math.round((calEnd-ED.calIni)/60000)):null;
 let apMs=0;ED.ej.forEach(x=>{if(x.skip)return;const c=x.sets.filter(z=>z.k==='cal'&&z.done&&z.t).map(z=>z.t),w=x.sets.filter(z=>z.k!=='cal'&&z.done&&z.t).map(z=>z.t);if(c.length&&w.length){const a=Math.min(...c),b=Math.min(...w);if(b>a)apMs+=b-a}});
 const anyCal=ED.ej.some(x=>x.sets.some(z=>z.k==='cal'&&z.done));let durAprox=anyCal?Math.round(apMs/60000):null;
 if(ED.prevT){if(durCal==null)durCal=ED.prevT.durCal;if(durAprox==null)durAprox=ED.prevT.durAprox;if(inicioTrabajo==null)inicioTrabajo=ED.prevT.inicioTrabajo}
 const durTrab=dur!=null?Math.max(0,dur-(durCal||0)-(durAprox||0)):null;
 const doc={fecha:ED.fecha,dia:ED.dia,nombre:ED.nombre,semana:progWeek(ED.fecha),plan:'v1',ej,...(omit.length?{omit}:{}),rpe:ED.rpe??null,notas:ED.notas||'',inicio:ED.inicio||null,fin:ED.inicio?fin:null,dur,durCal,durAprox,inicioTrabajo};
 S.ses[ED.fecha]=doc;queue('sesiones/'+ED.fecha,doc);
 const dd=dayDoc(ED.fecha),nt=ED.dia==='A'?'corto':'entreno';let tipoMsg='';if(dd.tipo==='descanso'&&!dd.tipoManual&&ED.fecha>='2026-12-17'){S.dias[ED.fecha]={...dd,tipo:nt,fecha:ED.fecha};queue('dias/'+ED.fecha,S.dias[ED.fecha]);tipoMsg=` El día quedó como ${nt==='corto'?'entreno corto':'día de entreno'}.`}
 S._msg=`Sesión guardada${dur?` (${dur} min${durCal!=null||durAprox!=null?`: calentamiento ${durCal??0} · aproximaciones ${durAprox??0} · trabajo efectivo ${durTrab}`:''})`:''}.${tipoMsg}`;ED=null;edLocal();queue('borrador/actual',{activo:false});stopRest();S._ef=null;S._ed=null;S._miss=null;finArm=false;$('#eWarn').hidden=true;$('#eMsg').textContent='';renderEnt();scrollTo({top:0,behavior:'smooth'})}
$('#eHist').onclick=e=>{const b=e.target.closest('[data-edit]');if(!b)return;const s=S.ses[b.dataset.edit];if(!s)return;const d=tDay(s.dia);
 ED={fecha:s.fecha,dia:s.dia,nombre:s.nombre||dayName(s.dia),inicio:s.inicio||null,fin:s.fin||null,ej:(s.ej||[]).map(e=>{const base=(d&&d.ej.find(x=>x.n===e.n))||{t:e.t||'acc',s:(e.s||[]).length,lo:8,hi:12,rpe:8,rest:90,g:e.g||''};return{...base,...(e.u==='s'?{u:'s'}:{}),n:e.n,sets:(e.s||[]).map(z=>({k:z.k||'',kg:z.kg??null,r:z.r??null,rpe:z.rpe??null,done:true})),com:e.com||'',mol:!!e.mol}}),rpe:s.rpe??null,notas:s.notas||'',fase:'trabajo',prevT:{durCal:s.durCal??null,durAprox:s.durAprox??null,inicioTrabajo:s.inicioTrabajo??null}};
 (s.omit||[]).forEach(o=>{const b=(d&&d.ej.find(x=>x.n===o.n))||{t:'acc',s:3,lo:8,hi:12,rpe:8,rest:90};ED.ej.push({...b,n:o.n,sets:[{k:'',kg:null,r:null,rpe:null,done:false}],com:o.com||'',mol:false,skip:true})});
 S._miss=null;$('#eWarn').hidden=true;S._msg='';saveDraft();renderEnt();scrollTo({top:0,behavior:'smooth'})};

// ---------- PROGRESO ----------
function weekStats(){const keys=[...Object.keys(S.dias),...Object.keys(S.ses),...Object.keys(S.med),TODAY];let w0=keys.map(monday).sort()[0];const out=[];
 for(let w=w0;w<=monday(TODAY);w=addD(w,7)){const end=addD(w,6),inW=k=>k>=w&&k<=end;
  const ds=Object.values(S.dias).filter(d=>d.fecha&&inW(d.fecha)),logged=ds.filter(d=>(d.items||[]).length),avg=k=>{const v=ds.map(d=>d[k]).filter(x=>x!=null&&x!=='');return v.length?v.reduce((a,b)=>a+ +b,0)/v.length:null};
  const ss=sesList().filter(s=>inW(s.fecha)),ms_=medList().filter(m=>inW(m.fecha)),lift={};BIG.forEach(([n])=>{const v=Math.max(0,...ss.map(s=>bestE(s,n)));if(v)lift[n]=v});
  out.push({w,ses:ss.length,logged:logged.length,prot:logged.filter(d=>tot(d).pp>=6).length,pc:logged.length?logged.reduce((a,d)=>a+tot(d).pc,0)/logged.length:null,pasos:avg('pasos'),sueno:avg('sueno'),ene:avg('energia'),peso:avg('peso'),cin:ms_.length?ms_[ms_.length-1].cintura:null,lift})}
 return out}
function chart(svg,opt){svg._opt=opt;const draw=()=>{const o=svg._opt,W=svg.clientWidth,H=svg.clientHeight;if(!W)return;const pl=44,pr=12,pt=12,pb=24,pts=o.series.flatMap(s=>s.pts);
 if(!pts.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" class="empty">${esc(o.empty)}</text>`;return}
 let xs=pts.map(p=>p.x).concat((o.bars||[]).map(b=>b.x)),x0=Math.min(...xs),x1=Math.max(...xs);if(x1-x0<10*864e5){x0-=4*864e5;x1+=4*864e5}
 let y0=Math.min(...pts.map(p=>p.y)),y1=Math.max(...pts.map(p=>p.y));if(o.zero){y0=Math.min(y0,-1);y1=Math.max(y1,1)}const pd=(y1-y0)*.15||Math.abs(y1)*.05||1;y0-=pd;y1+=pd;
 const X=x=>pl+(x-x0)/(x1-x0)*(W-pl-pr),Y=y=>pt+(1-(y-y0)/(y1-y0))*(H-pt-pb);let g='';
 for(let i=0;i<=4;i++){const v=y0+(y1-y0)*i/4,y=Y(v);g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" class="gl"/><text x="${pl-6}" y="${y+4}" text-anchor="end" class="tk">${esc(o.yf(v))}</text>`}
 if(o.bars){const bw=Math.max(6,Math.min(30,(W-pl-pr)/((x1-x0)/(7*864e5)+1)*.55));o.bars.forEach(b=>{const h=(H-pt-pb)*.4*b.v;if(h>0)g+=`<rect x="${X(b.x)-bw/2}" y="${H-pb-h}" width="${bw}" height="${h}" rx="3" class="bar0"><title>${esc(Math.round(b.v*100)+'% días con proteína')}</title></rect>`})}
 if(o.zero)g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(0)}" y2="${Y(0)}" class="zl"/>`;
 const nT=W<520?3:5;for(let i=0;i<nT;i++){const v=x0+(x1-x0)*i/(nT-1);g+=`<text x="${X(v)}" y="${H-6}" text-anchor="${i===0?'start':i===nT-1?'end':'middle'}" class="tk">${esc(dshort(v))}</text>`}
 o.series.forEach(s=>{if(!s.pts.length)return;const p=[...s.pts].sort((a,b)=>a.x-b.x);g+=`<polyline fill="none" style="stroke:${s.c}" stroke-width="2.5" stroke-linejoin="round" points="${p.map(q=>X(q.x)+','+Y(q.y)).join(' ')}"/>`+p.map(q=>`<circle cx="${X(q.x)}" cy="${Y(q.y)}" r="4" style="fill:${s.c}"><title>${esc(s.n+': '+o.yf(q.y)+' · '+dshort(q.x))}</title></circle>`).join('')});
 svg.innerHTML=g};svg._draw=draw;if(!svg._ro&&window.ResizeObserver){svg._ro=new ResizeObserver(()=>svg._draw());svg._ro.observe(svg)}draw()}
function spark(vals){if(vals.length<2)return'';const a=Math.min(...vals),b=Math.max(...vals),r=b-a||1;return `<svg viewBox="0 0 100 30" preserveAspectRatio="none"><polyline fill="none" style="stroke:var(--brand)" stroke-width="2" vector-effect="non-scaling-stroke" points="${vals.map((v,i)=>`${i/(vals.length-1)*100},${27-(v-a)/r*24}`).join(' ')}"/></svg>`}
function renderProg(){const c=cfg(),ml=medList(),ws=weekStats(),sl=sesList();
 const le=lsGet('entreno-lastexp');$('#bkTx').textContent=`Tus datos se guardan solo en este teléfono. ${le?`Último respaldo: ${dlabel(iso(new Date(le)))}.`:'Aún no exportas ningún respaldo.'} Exporta uno cada semana y adjúntalo en el check-in con Claude.`;
 const mc=lastMed('cintura'),mn=lastMed('cuello'),m0=ml.find(m=>m.cintura!=null);
 const pesoDias=Object.values(S.dias).filter(d=>d.peso).sort((a,b)=>a.fecha<b.fecha?-1:1),wNow=lastMed('peso')?.peso||pesoDias[pesoDias.length-1]?.peso||c.pesoRef,wEst=!(lastMed('peso')||pesoDias.length);
 const bf=mc&&mn?navy(mn.cuello,mc.cintura,c.altura):null,bf0=m0&&m0.cuello?navy(m0.cuello,m0.cintura,c.altura):null;
 const liftNow={},lift0={};BIG.forEach(([n])=>{const v=sl.map(s=>({f:s.fecha,v:bestE(s,n)})).filter(x=>x.v);if(v.length){liftNow[n]=v[v.length-1].v;lift0[n]=v[0].v}});
 const tNow=BIG.reduce((a,[n])=>a+(liftNow[n]||0),0),tAll=BIG.every(([n])=>liftNow[n]);
 $('#kp').innerHTML=[[`Cintura`,mc?`${fmt(mc.cintura)} cm`:'—',mc&&m0?`${sgn(mc.cintura-m0.cintura)} cm desde ${dshort(ms(m0.fecha))}`:''],
  ['% grasa (Navy)',bf?`${fmt(bf)} %`:'—',bf&&bf0?`${sgn(bf-bf0)} pts`:'cuello + cintura'],
  ['Masa magra',bf?`${fmt(wNow*(1-bf/100))} kg`:'—',wEst?`con peso estimado de ${fmt(c.pesoRef)} kg`:`peso ${fmt(wNow)} kg`],
  ['Fuerza (S+B+PM)',tAll?`${fmt(tNow,0)} kg`:'—',tAll?'suma de 1RM estimados':`faltan: ${BIG.filter(([n])=>!liftNow[n]).map(([n])=>n.toLowerCase()).join(', ')}`]]
  .map(([l,v,s])=>`<div><span class="mut">${esc(l)}</span><b class="num">${esc(v)}</b><span class="mut">${esc(s)}</span></div>`).join('');
 const bestSet=(ses,n)=>{const e=(ses.ej||[]).find(x=>x.n===n);if(!e||isT(e))return null;return effSets(e).reduce((a,b)=>!a||e1(b)>e1(a)?b:a,null)};
 const setTx=b=>`${fmt(b.kg)} kg × ${fmt(b.r,0)}${b.rpe?' @'+fmt(b.rpe):''}`;
 const rows=INI.map(n=>{const v=sl.map(s=>({s,b:bestSet(s,n)})).filter(x=>x.b&&e1(x.b));if(!v.length)return '';const a=v[0],z=v.reduce((m,x)=>e1(x.b)>e1(m.b)?x:m,v[0]),l=v[v.length-1],p=(e1(l.b)/e1(a.b)-1)*100;
  return `<div class="ir"><div class="ih"><b>${esc(n)}</b><b class="num" style="color:${p>=0?'var(--pg)':'var(--pp)'}">${sgn(p,0)} %</b></div><div class="mut num">S${esc(a.s.semana)}: ${esc(setTx(a.b))} (~${fmt(e1(a.b),0)} kg) → S${esc(l.s.semana)}: ${esc(setTx(l.b))} (~${fmt(e1(l.b),0)} kg)</div>${z!==l?`<div class="mut">Mejor: ${esc(setTx(z.b))} en S${esc(z.s.semana)} (~${fmt(e1(z.b),0)} kg)</div>`:''}</div>`}).join('');
 $('#ini').innerHTML=rows||'<p class="mut">Aún no hay sesiones.</p>';
 $('#iniTx').textContent=sl.length?`${sl.length} sesiones registradas desde el ${dlabel(sl[0].fecha)}. Cambio = 1RM estimado de la última sesión vs. la primera.`:'';
 const cn=S.coach;$('#coachC').hidden=!(cn&&cn.items&&cn.items.length);
 if(cn&&cn.items){$('#coach').innerHTML=cn.items.map(i=>`<li><span class="dot" style="background:${i.tipo==='ok'?'var(--pg)':i.tipo==='ojo'?'var(--warn)':'var(--mut)'}"></span><span><b>${esc(i.titulo||'')}</b> ${esc(i.texto||'')}</span></li>`).join('');$('#coachF').textContent=cn.fecha?`Actualizado el ${dlabel(cn.fecha)}.`:''}
 const W0=m0?.cintura||95,cur=mc?.cintura||W0,span=W0-85||1,pos=v=>Math.max(0,Math.min(100,(W0-v)/span*100));
 $('#goal').innerHTML=`<i style="width:${pos(cur)}%"></i><s style="left:${pos(88)}%"></s><em style="left:${pos(88)}%">hito 88</em><s style="left:100%"></s><em style="left:calc(100% - 22px)">meta 85</em><u style="left:0">${fmt(W0)} cm</u>`;
 $('#goalTx').textContent=mc?`Cintura actual ${fmt(cur)} cm: te faltan ${fmt(Math.max(0,cur-88))} cm para el hito de ~18 % de grasa y ${fmt(Math.max(0,cur-85))} cm para el punto de corte (~15–16 %).`:'Registra tu primera medida de cintura.';
 const sem=[],add=(c_,t)=>sem.push([c_,t]),G='var(--pg)',Y='var(--warn)',R='var(--pp)',N='var(--mut)';
 const lm=lastMed('cintura'),nx=lm?addD(lm.fecha,14):TODAY;add(nx<=TODAY?Y:G,nx<=TODAY?'Toca medir: registra cintura, cuello y el resto de las medidas.':`Próxima medición: ${dlabel(nx)}.`);
 const cl=ml.filter(m=>m.cintura!=null);if(cl.length>=2){const a=cl[cl.length-1],b=[...cl].reverse().find(m=>(ms(a.fecha)-ms(m.fecha))/864e5>=20);
  if(b){const dlt=a.cintura-b.cintura,wk=Math.round((ms(a.fecha)-ms(b.fecha))/6048e5);dlt<=-.5?add(G,`Cintura ${sgn(dlt)} cm en ${wk} semanas: el déficit funciona.`):add(R,`Cintura sin cambios en ${wk} semanas: baja 1 PC en los días de descanso (de 7 a 6).`)}else add(N,'Cintura: necesito al menos 3 semanas entre mediciones para evaluar.')}else add(N,'Cintura: con la segunda medición empiezo a evaluar la tendencia.');
 BIG.forEach(([n])=>{const v=sl.map(s=>({f:s.fecha,v:bestE(s,n)})).filter(x=>x.v);if(v.length<2){add(N,`${n}: necesito al menos 2 sesiones para ver la tendencia.`);return}const a=v[v.length-1],b=v[0],p=(a.v-b.v)/b.v*100;
  p>=1?add(G,`${n}: 1RM est. ${sgn(p)} % (${fmt(b.v,0)} → ${fmt(a.v,0)} kg).`):p<-3?add(Y,`${n}: 1RM est. ${sgn(p)} %. Si se repite, +1 PC en los días de entreno.`):add(N,`${n}: estable (${fmt(a.v,0)} kg).`)});
 const wkW=ws.filter(w=>w.peso!=null);if(wkW.length>=2){const d=wkW[wkW.length-1].peso-wkW[wkW.length-2].peso;d<-.7?add(Y,`Peso ${sgn(d)} kg en la semana: muy rápido, +1 PC en los días de entreno.`):add(G,`Peso semanal ${sgn(d)} kg (meta: −0,2 a −0,3).`)}
 const lw=ws.filter(w=>w.logged).slice(-1)[0];if(lw){const p=lw.prot/lw.logged;add(p>=.8?G:Y,`Proteína cumplida ${lw.prot} de ${lw.logged} días registrados (semana del ${dshort(ms(lw.w))}).`)}
 const lws=ws[ws.length-1];add(lws.ses>=3?G:N,`Sesiones esta semana: ${lws.ses} de 3 como mínimo.`);
 $('#sem').innerHTML=sem.map(([c_,t])=>`<li><span class="dot" style="background:${c_}"></span><span>${esc(t)}</span></li>`).join('');
 const fz=[],base={};ws.forEach(w=>{const ks=Object.keys(w.lift);ks.forEach(k=>{if(!base[k])base[k]=w.lift[k]});if(ks.length)fz.push({x:ms(w.w)+3*864e5,y:ks.reduce((a,k)=>a+(w.lift[k]/base[k]-1)*100,0)/ks.length})});
 const cz=cl.map(m=>({x:ms(m.fecha),y:(m.cintura/cl[0].cintura-1)*100}));
 chart($('#cC'),{series:[{n:'Fuerza',c:'var(--pp)',pts:fz},{n:'Cintura',c:'var(--brand)',pts:cz}],bars:ws.filter(w=>w.logged).map(w=>({x:ms(w.w)+3*864e5,v:w.prot/w.logged})),zero:true,yf:v=>sgn(v,1)+'%',empty:'Aparece con tus primeras semanas de datos'});
 chart($('#cS'),{series:BIG.map(([n,col])=>({n,c:col,pts:sl.map(s=>({x:ms(s.fecha),y:bestE(s,n)})).filter(p=>p.y)})),yf:v=>fmt(v,0),empty:'Registra sesiones para ver la curva'});
 $('#mini').innerHTML=MEDS.map(([k,l])=>{const v=ml.filter(m=>m[k]!=null);if(!v.length&&k==='peso'&&!c.pesa)return'';const a=v[v.length-1],b=v[0];return `<div><span class="mut">${l}</span><br><b class="num">${a?fmt(a[k])+(k==='peso'?' kg':' cm'):'—'}</b> <span class="mut num">${a&&v.length>1?sgn(a[k]-b[k]):''}</span>${spark(v.map(m=>+m[k]))}</div>`}).join('');
 $('#wk').innerHTML=`<thead><tr><th>Semana</th><th>Ses.</th><th>Proteína</th><th>PC/día</th><th>Pasos</th><th>Sueño</th><th>Energía</th><th>Cintura</th>${c.pesa?'<th>Peso</th>':''}</tr></thead><tbody>${ws.slice().reverse().map(w=>`<tr><td>${esc(dshort(ms(w.w)))}</td><td>${w.ses}</td><td>${w.logged?`${w.prot}/${w.logged}`:'—'}</td><td>${fmt(w.pc)}</td><td>${w.pasos!=null?Math.round(w.pasos).toLocaleString('es-CL'):'—'}</td><td>${fmt(w.sueno)}</td><td>${fmt(w.ene)}</td><td>${fmt(w.cin)}</td>${c.pesa?`<td>${fmt(w.peso)}</td>`:''}</tr>`).join('')}</tbody>`;
 if(!$('#mF').value)$('#mF').value=TODAY;['peso','cintura','cuello','pecho','biceps','muslo'].forEach(k=>{const lmk=lastMed(k);$('#m_'+k).placeholder=lmk?`última: ${fmt(lmk[k])}`:''});
 if(document.activeElement!==$('#cH'))$('#cH').value=c.altura;if(document.activeElement!==$('#cW'))$('#cW').value=c.pesoRef;$('#cP').checked=!!c.pesa;
 renderBk();ownShow();
 $('#ver').textContent=`Versión ${VER} · ${Store.ok?'almacenamiento del teléfono activo':'almacenamiento limitado: exporta respaldos seguido'}`;
}
$('#mSave').onclick=()=>{const f=$('#mF').value||TODAY,o={fecha:f,...(S.med[f]||{})};let any=false;['peso','cintura','cuello','pecho','biceps','muslo'].forEach(k=>{const v=num($('#m_'+k).value);if(v!=null){o[k]=v;any=true}});
 if(!any){$('#mMsg').textContent='Ingresa al menos una medida.';return}S.med[f]=o;queue('medidas/'+f,o);['peso','cintura','cuello','pecho','biceps','muslo'].forEach(k=>$('#m_'+k).value='');$('#mMsg').textContent=`Medidas del ${dlabel(f)} guardadas.`;renderProg()};
function ownShow(){const own=F.filter(f=>f.mio);$('#ownList').innerHTML=own.length?own.map(f=>`<div class="it"><div class="grow"><span>${esc(f.n)} ★</span><span class="mut">${fmt(f.b)} ${esc(UL[f.u]||f.u)} = ${esc(ptxt(f))}${f.a&&f.a.length?` · dicto: ${esc(f.a.join(', '))}`:''}</span></div><button data-odel="${esc(f.id)}" aria-label="Borrar ${esc(f.n)}">✕</button></div>`).join(''):'<p class="mut">Aún no hay. Créalos abajo o desde el dictado con Claude.</p>'}
$('#oSave').onclick=async()=>{const v={n:$('#oN').value,a:$('#oA').value.split(',').map(x=>x.trim()).filter(Boolean),c:$('#oC').value,u:$('#oU').value,b:num(String($('#oB').value).replace(',','.')),pp:num(String($('#oP').value).replace(',','.'))||0,pc:num(String($('#oCc').value).replace(',','.'))||0,pg:num(String($('#oG').value).replace(',','.'))||0};
 if(!v.n.trim()){$('#oMsg').textContent='Falta el nombre.';return}const n=await saveOwnFoods([v]);$('#oMsg').textContent=n?'Guardado en tu lista (★).':'Revisa los valores (porciones entre 0 y 20).';if(n){['oN','oA','oB','oP','oCc','oG'].forEach(k=>$('#'+k).value='');ownShow()}};
$('#ownList').onclick=async e=>{const b=e.target.closest('[data-odel]');if(!b)return;const f=FB[b.dataset.odel];if(!f||!(await ask('¿Borrar este alimento de tu lista?',`<p>${esc(f.n)}. Los registros que ya hiciste con él no cambian.</p>`,'Borrar')))return;await Store.del('alimentos/'+f.id);setCustom(Object.entries(Store.all()).filter(([k])=>k.startsWith('alimentos/')).map(([,v])=>v));ownShow()};
$('#cSave').onclick=()=>{S.cfg={...cfg(),altura:num($('#cH').value)||174.5,pesoRef:num($('#cW').value)||88,pesa:$('#cP').checked};queue('config/main',S.cfg);$('#cMsg').textContent='Ajustes guardados.';renderProg()};

// ---------- respaldo: exportar / importar ----------
function buildExport(){const all=Store.all(),o={app:'entreno',v:1,version:VER,exportado:new Date().toISOString(),dias:{},sesiones:{},medidas:{},config:all['config/main']||{},coach:all['coach/notas']||null,programa:JSON.parse(JSON.stringify(tpl())),alimentos:Object.entries(all).filter(([k])=>k.startsWith('alimentos/')).map(([,v])=>v),borrador:ED};
 Object.entries(all).forEach(([k,v])=>{const[c,id]=k.split('/');if(c==='dias')o.dias[id]=v;else if(c==='sesiones')o.sesiones[id]=v;else if(c==='medidas')o.medidas[id]=v});return o}
async function exportData(){const name=`recomp-${iso(new Date())}.json`,txt=JSON.stringify(buildExport(),null,1),blob=new Blob([txt],{type:'application/json'});
 const done=how=>{lsSet('entreno-lastexp',Date.now());$('#bkMsg').textContent=how;renderProg()};
 try{const file=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Respaldo de Recomp'});done('Respaldo compartido. Si lo mandaste a Claude, escríbele que es tu check-in.');return}}catch(e){if(e&&e.name==='AbortError')return}
 try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);done(`Archivo ${name} guardado en Descargas. Adjúntalo en el check-in.`)}catch(e){$('#bkMsg').textContent='No se pudo exportar en este navegador.'}}
function ask(t,html,okTx){return new Promise(res=>{const d=$('#dlg');$('#dlgT').textContent=t;$('#dlgB').innerHTML=html;$('#dlgOk').textContent=okTx||'Aceptar';$('#dlgNo').hidden=okTx===false;
 const done=v=>{try{d.close()}catch(_){}res(v)};$('#dlgOk').onclick=()=>done(true);$('#dlgNo').onclick=()=>done(false);d.oncancel=e=>{e.preventDefault();done(false)};
 if(d.showModal)d.showModal();else res(window.confirm(t))})}
function dlFile(name,obj){const blob=new Blob([JSON.stringify(obj,null,1)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
const plural=(n,a,b)=>`${n} ${n===1?a:b}`;
async function importData(file){const msg=t=>{$('#bkMsg').textContent=t};let o;
 try{o=JSON.parse(await file.text())}catch(e){msg('No se importó nada: el archivo no es un JSON válido.');return}
 if(!o||typeof o!=='object'||Array.isArray(o)){msg('No se importó nada: archivo no reconocido.');return}
 // validación previa: si algo falla, no se guarda nada
 const hasProg=o.programa!=null;
 if(hasProg){if(typeof o.programa==='object')migProg(o.programa);const err=validProg(o.programa);if(err){msg('No se importó nada. Programa inválido: '+err);return}}
 if(o.config&&typeof o.config==='object'&&o.config.pres!=null){const e=validPres(o.config.pres);if(e){msg('No se importó nada. Presupuesto inválido: '+e);return}}
 const hasAj=o.aj!=null;let ajE=[];
 if(hasAj){const D=/^\d{4}-\d{2}-\d{2}$/,nm=v=>v==null||(typeof v==='number'&&isFinite(v));
  if(typeof o.aj!=='object'||Array.isArray(o.aj)){msg('No se importó nada. "aj" debe ser un objeto { "AAAA-MM-DD": { "pc": n, "pg": n } }.');return}
  for(const [f,v] of Object.entries(o.aj)){if(!D.test(f)||!v||typeof v!=='object'||!nm(v.pc)||!nm(v.pg)||(v.pc==null&&v.pg==null)){msg(`No se importó nada. Ajuste del día inválido en "${esc(f)}": usa { "pc": número, "pg": número }.`);return}ajE.push([f,v])}
  ajE.sort((a,b)=>a[0]<b[0]?-1:1)}
 let alE=[];if(o.alimentos!=null){if(!Array.isArray(o.alimentos)||!o.alimentos.every(v=>v&&typeof v==='object'&&(v.id==null||typeof v.id==='string')&&typeof v.n==='string'&&['pp','pc','pg'].every(k=>typeof v[k]==='number'))){msg('No se importó nada. "alimentos" debe ser una lista de { id, n, c, u, b, pp, pc, pg }.');return}alE=o.alimentos.filter(v=>!F0.some(f=>f.id===v.id)).map(v=>v.id?v:{...v,id:newFoodId(v.n)})}
 const hasCoach=o.coach!=null;
 if(hasCoach&&!(typeof o.coach==='object'&&Array.isArray(o.coach.items)&&o.coach.items.every(i=>i&&typeof i==='object'))){msg('No se importó nada. "coach" inválido: debe traer "items" como lista de objetos.');return}
 const cols={dias:{},sesiones:{},medidas:{}},ST={dias:S.dias,sesiones:S.ses,medidas:S.med},sum={};
 for(const c of Object.keys(cols)){const src=o[c];if(src&&typeof src==='object')Object.entries(src).forEach(([id,v])=>{if(v&&typeof v==='object'){if(c==='sesiones')migSes(v);cols[c][id]=v}});
  const ids=Object.keys(cols[c]);sum[c]={nuevos:ids.filter(id=>!(id in ST[c])).length,reemp:ids.filter(id=>id in ST[c]&&JSON.stringify(ST[c][id])!==JSON.stringify(cols[c][id])).length,iguales:ids.filter(id=>id in ST[c]&&JSON.stringify(ST[c][id])===JSON.stringify(cols[c][id])).length}}
 const hasCfg=o.config&&typeof o.config==='object'&&!Array.isArray(o.config)&&Object.keys(o.config).length;
 const progSame=hasProg&&JSON.stringify(o.programa)===JSON.stringify(tpl());
 const anyRec=Object.values(cols).some(x=>Object.keys(x).length);
 if(!anyRec&&!hasCfg&&!hasCoach&&!hasProg&&!ajE.length&&!alE.length){msg('No se importó nada: el archivo no trae datos de Recomp.');return}
 // avisos
 const warn=[];if(o.app!=='entreno')warn.push(o.app==null?'El archivo no indica de qué app es (falta "app": "entreno"). Revisa que sea de Recomp.':`El archivo dice ser de otra app ("${esc(String(o.app))}"), no de Recomp.`);
 const maxOf=obj=>Object.keys(obj).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)).sort().pop()||null;
 // solo cuentan días con registros reales (no los días planificados a futuro sin datos)
 const conDatos=obj=>Object.fromEntries(Object.entries(obj).filter(([,v])=>v&&((v.items||[]).length||['peso','pasos','sueno','energia','hambre'].some(k=>v[k]!=null))));
 const fMax=[maxOf(conDatos(cols.dias)),maxOf(cols.sesiones),maxOf(cols.medidas)].filter(Boolean).sort().pop(),pMax=[maxOf(conDatos(S.dias)),maxOf(S.ses),maxOf(S.med)].filter(Boolean).sort().pop();
 if(fMax&&pMax&&fMax<pMax)warn.push(`El archivo tiene datos hasta el ${esc(dlabel(fMax))}, pero el teléfono ya tiene datos hasta el ${esc(dlabel(pMax))}. Parece un respaldo más antiguo: si reemplaza fechas, perderás lo que cambiaste después.`);
 const L={dias:['día','días'],sesiones:['sesión','sesiones'],medidas:['medida','medidas']},rep=[],add=[];
 for(const c of Object.keys(cols)){if(sum[c].reemp)rep.push(plural(sum[c].reemp,...L[c]));if(sum[c].nuevos)add.push(plural(sum[c].nuevos,...L[c]))}
 if(hasCoach)rep.push('notas del coach');if(hasProg&&!progSame)rep.push('programa (el actual queda en Programas anteriores)');
 const cfgTx=hasCfg?`ajustes: ${Object.keys(o.config).map(esc).join(', ')}`:'';
 let html='';if(warn.length)html+=warn.map(w=>`<div class="alert">${w}</div>`).join('');
 html+=`<p><b>Se reemplazará:</b> ${rep.length?esc(rep.join(', ')):'nada'}.</p>`;
 if(add.length)html+=`<p><b>Se agregará:</b> ${esc(add.join(', '))}.</p>`;
 const ajTx=ajE.map(([f,v])=>`${dlabel(f)} (${[v.pc!=null?sgn(v.pc)+' PC':'',v.pg!=null?sgn(v.pg)+' PG':''].filter(Boolean).join(', ')})`).join(' · ');
 if(alE.length)html+=`<p><b>Alimentos propios:</b> ${esc(alE.map(v=>v.n).join(', '))} (se agregan o actualizan en tu lista).</p>`;
 if(ajE.length)html+=`<p><b>Ajuste del día</b> (reemplaza el ajuste de esas fechas, sin tocar comidas ni registros): ${esc(ajTx)}.</p>`;
 if(cfgTx)html+=`<p><b>Se actualizarán</b> ${cfgTx}.</p>`;
 const same=Object.values(sum).reduce((a,x)=>a+x.iguales,0)+(progSame?1:0);if(same)html+=`<p class="mut">${same} registro${same>1?'s':''} ya está${same>1?'n':''} igual en el teléfono y no cambia${same>1?'n':''}.</p>`;
 html+='<p class="mut">Lo que no viene en el archivo no se toca. Antes de importar se guarda un respaldo automático del estado actual (Progreso → Respaldos automáticos).</p>';
 if(!(await ask('¿Importar este archivo?',html,'Importar'))){msg('Importación cancelada. No se cambió nada.');return}
 // respaldo automático
 const st=stampNow(),bk=buildExport();const okBk=await Store.put('respaldo/'+st,bk);
 if(!okBk){dlFile(`recomp-respaldo-${st.replace(/:/g,'')}.json`,bk)}
 for(const r of autoBk().slice(5))await Store.del(r.k);
 const jobs=[];
 Object.entries(cols.dias).forEach(([id,v])=>{S.dias[id]=v;jobs.push(Store.put('dias/'+id,v))});
 Object.entries(cols.sesiones).forEach(([id,v])=>{S.ses[id]=v;jobs.push(Store.put('sesiones/'+id,v))});
 Object.entries(cols.medidas).forEach(([id,v])=>{S.med[id]=v;jobs.push(Store.put('medidas/'+id,v))});
 if(hasCfg){S.cfg={...S.cfg,...o.config};jobs.push(Store.put('config/main',S.cfg))}
 alE.forEach(v=>jobs.push(Store.put('alimentos/'+v.id,v)));
 ajE.forEach(([f,v])=>{const cur=dayDoc(f),a={pc:+(cur.aj&&cur.aj.pc)||0,pg:+(cur.aj&&cur.aj.pg)||0};if(v.pc!=null)a.pc=v.pc;if(v.pg!=null)a.pg=v.pg;S.dias[f]={...cur,fecha:f,aj:a};jobs.push(Store.put('dias/'+f,S.dias[f]))});
 if(hasCoach){S.coach=o.coach;jobs.push(Store.put('coach/notas',o.coach))}
 if(hasProg&&!progSame)jobs.push(setProg(o.programa,'importado desde archivo'));
 const ok=(await Promise.all(jobs)).every(Boolean);
 if(alE.length)setCustom(Object.entries(Store.all()).filter(([k])=>k.startsWith('alimentos/')).map(([,v])=>v));
 msg(`${ok?'Importado':'Importado con advertencias'}. Reemplazado: ${rep.join(', ')||'nada'}${add.length?`. Agregado: ${add.join(', ')}`:''}${cfgTx?`. Actualizado: ${cfgTx}`:''}${ajE.length?`. Ajuste del día: ${ajTx}`:''}.${okBk?' Respaldo previo guardado.':' No se pudo guardar el respaldo interno: se descargó a tu teléfono.'}`);render()}
function renderBk(){const bl=autoBk(),ph=progHist();
 $('#bkList').innerHTML=bl.length?bl.map(b=>`<div class="it"><div class="grow"><span>${esc(dlabel(b.f.slice(0,10)))} · ${esc(b.f.slice(11,16))}</span><span class="mut">${Object.keys(b.v.sesiones||{}).length} sesiones · ${Object.keys(b.v.dias||{}).length} días</span></div><button class="mini-b" data-bkdl="${esc(b.k)}">Descargar</button></div>`).join(''):'<p class="mut">Aún no hay. Se crea uno cada vez que importas un archivo.</p>';
 $('#bkN').textContent=bl.length;$('#phN').textContent=ph.length;
 $('#phList').innerHTML=ph.length?ph.map(h=>`<div class="it"><div class="grow"><span>${esc(dlabel(h.f.slice(0,10)))} · ${esc(h.f.slice(11,16))}</span><span class="mut">${esc(h.v.motivo||'')} · ${(h.v.programa&&h.v.programa.dias||[]).map(d=>esc(d.n)).join(', ')}</span></div><button class="mini-b" data-phr="${esc(h.k)}">Restaurar</button></div>`).join(''):'<p class="mut">Aún no hay. Cada vez que cambia el programa, el anterior se guarda aquí.</p>'}
$('#bkC').addEventListener('click',async e=>{const d=e.target.closest('[data-bkdl]');if(d){const b=autoBk().find(x=>x.k===d.dataset.bkdl);if(b)dlFile(`recomp-respaldo-${b.f.replace(/:/g,'')}.json`,b.v);return}
 const r=e.target.closest('[data-phr]');if(r){const h=progHist().find(x=>x.k===r.dataset.phr);if(!h||!h.v.programa)return;const p=JSON.parse(JSON.stringify(h.v.programa));migProg(p);const err=validProg(p);if(err){$('#bkMsg').textContent='No se puede restaurar: '+err;return}
  if(!(await ask('¿Restaurar este programa?',`<p>Vuelves al programa guardado el ${esc(dlabel(h.f.slice(0,10)))} a las ${esc(h.f.slice(11,16))}. El programa actual se guarda en el historial, así que puedes deshacerlo.</p><p class="mut">No cambia tu historial de sesiones ni una sesión en curso.</p>`,'Restaurar')))return;
  await setProg(p,'reemplazado al restaurar uno anterior');$('#bkMsg').textContent='Programa restaurado.';render()}});
$('#bkExp').onclick=exportData;$('#bkImpB').onclick=()=>$('#bkImp').click();
$('#bkImp').onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)importData(f);e.target.value=''};

// ---------- navegación y carga ----------
function show(){const t=(location.hash||'#hoy').slice(1);S.tab=['hoy','entreno','progreso'].includes(t)?t:'hoy';
 ['hoy','entreno','progreso'].forEach(k=>{$('#'+k).hidden=k!==S.tab;document.querySelector(`nav a[href="#${k}"]`).setAttribute('aria-current',k===S.tab?'page':'false')});render();padRender();sbarSync()}
function render(){if(!loaded)return;$('#hsub').textContent=`Semana ${progWeek(TODAY)} del bloque. Próxima sesión: ${dayName(sugDay(TODAY))}`;if(S.tab==='hoy')renderHoy();else if(S.tab==='entreno'){if(!entFocus())renderEnt()}else renderProg()}
function apply(all){setCustom(Object.entries(all).filter(([k])=>k.startsWith('alimentos/')).map(([,v])=>v));S.dias={};S.ses={};S.med={};Object.entries(all).forEach(([k,v])=>{const[c,id]=k.split('/');if(c==='dias')S.dias[id]=v;else if(c==='sesiones')S.ses[id]=v;else if(c==='medidas')S.med[id]=v});
 S.cfg=all['config/main']||{};S.coach=all['coach/notas']||null;const p=all['programa/main'];TPL=p&&Array.isArray(p.dias)?p:null;
 const b=all['borrador/actual'];if(!ED&&b&&b.activo&&b.d)ED=b.d}

// ---------- buzón: lo que Claude carga en buzon.json (GitHub) entra solo al abrir la app con internet ----------
async function buzon(){if(!navigator.onLine||!loaded||buzon.on)return;buzon.on=true;
 try{const r=await fetch('buzon.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const o=await r.json().catch(()=>null);if(!o||o.app!=='entreno'||!Array.isArray(o.entradas))return;
  const meta=Store.all()['meta/buzon']||{ids:[]},done=new Set(meta.ids),res=[];
  for(const e of o.entradas){if(!e||typeof e.id!=='string'||done.has(e.id))continue;const map={};let nf=0,ni=0;const dias=[];
   if(Array.isArray(e.alimentos))nf=await saveOwnFoods(e.alimentos,map);
   for(const[d,list]of Object.entries(e.dias&&typeof e.dias==='object'?e.dias:{})){if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Array.isArray(list))continue;const add=[];
    for(const x of list){if(!x||typeof x!=='object')continue;const m=typeof x.m==='string'&&x.m?x.m:'Almuerzo',fid=map[x.f]||x.f,f=FB[fid];
     if(f){const q=+x.q>0?+x.q:(f.u==='g'?f.b:1);add.push({f:f.id,n:f.n,q,u:f.u,m,...portions(f,q),buz:e.id})}
     else if(typeof x.n==='string'){const v=k=>Math.max(0,Math.min(20,+x[k]||0));add.push({f:'manual',n:x.n.slice(0,70),m,pp:r2(v('pp')),pc:r2(v('pc')),pg:r2(v('pg')),buz:e.id})}}
    if(add.length){const dd=dayDoc(d);S.dias[d]={...dd,items:[...(dd.items||[]),...add],fecha:d};await Store.put('dias/'+d,S.dias[d]);ni+=add.length;dias.push(d)}}
   done.add(e.id);res.push({nf,ni,dias,nota:typeof e.nota==='string'?e.nota.slice(0,120):''})}
  if(!res.length)return;await Store.put('meta/buzon',{ids:[...done].slice(-300)});render();
  const ni=res.reduce((a,x)=>a+x.ni,0),nf=res.reduce((a,x)=>a+x.nf,0),ds=[...new Set(res.flatMap(x=>x.dias))].map(dlabel);
  toast(`Claude cargó ${ni?`${ni} alimento${ni>1?'s':''}${ds.length?' en '+ds.join(', '):''}`:''}${ni&&nf?' y ':''}${nf?`${nf} nuevo${nf>1?'s':''} en tu lista ★`:''}.`)}
 catch(e){console.warn('buzon',e)}finally{buzon.on=false}}
addEventListener('hashchange',show);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;
 if(iso(new Date())!==TODAY&&!entFocus()){location.reload();return}
 buzon();if(restIv)tickRest();if(S.tab==='entreno'){const c=$('#eClock');if(c&&ED&&ED.inicio)c.textContent=mmss((Date.now()-ED.inicio)/1000)}wakeSync()});
addEventListener('online',()=>st('En el teléfono ✓'));addEventListener('offline',()=>st('Sin señal · todo se guarda igual'));
async function migrate(){const m=Store.all()['meta/mig']||{};
 if(!m.bd){for(const [id,v] of Object.entries(S.ses)){if(migBD(v))await Store.put('sesiones/'+id,v)}await Store.put('meta/mig',{...m,bd:true});m.bd=true}
 if(m.lat&&!m.sinX){if(TPL&&migProg(TPL)){await setProgSilent(TPL)}await Store.put('meta/mig',{...m,sinX:true});return}
 if(m.lat)return;
 for(const [id,v] of Object.entries(S.ses)){if(migSes(v))await Store.put('sesiones/'+id,v)}
 if(TPL&&migProg(TPL))await Store.put('programa/main',TPL);
 if(ED&&Array.isArray(ED.ej)){let ch=false;ED.ej.forEach(e=>{if(e.n===LAT){e.n=latName(ED.dia);ch=true}});if(ch)saveDraft()}
 await Store.put('meta/mig',{...m,lat:true,sinX:true})}
(async()=>{const all=await Store.init();apply(all);await migrate();loaded=true;{const w=lsGet('entreno-sw');if(w&&ED&&ED.ej[w.i]&&ED.ej[w.i].sets[w.j]){SWS=w;swIv=setInterval(swTick,250)}}st(navigator.onLine?'En el teléfono ✓':'Sin señal · todo se guarda igual');show();resumeRest();buzon()})();
addEventListener('online',()=>buzon());

// ---------- app instalable y actualizaciones ----------
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('sw.js').then(reg=>{const chk=()=>{if(reg.waiting&&navigator.serviceWorker.controller)$('#upd').hidden=false};chk();
  reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed')chk()})});
  setInterval(()=>{if(navigator.onLine)reg.update().catch(()=>{})},3600e3)}).catch(()=>{});
 let reloading=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)return;reloading=true;location.reload()});
 $('#updForce').onclick=async()=>{$('#cMsg').textContent='Actualizando…';try{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('entreno-')&&k!=='entreno-fonts').map(k=>caches.delete(k)));const r=await navigator.serviceWorker.getRegistration();if(r)await r.unregister()}catch(e){}location.reload()};
 $('#updGo').onclick=()=>navigator.serviceWorker.getRegistration().then(r=>{if(r&&r.waiting)r.waiting.postMessage('skip');else location.reload()});
}
}
