const paths={
 home:'M3 10l9-7 9 7v10H15v-7H9v7H3Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 repeat:'M3 5v6h6M4 10a8.5 8.5 0 1 1 1 7M12 8v5l3 2',
 stats:'M4 20v-8h3v8zM11 20V4h3v16zM18 20V8h3v12Z',
 moon:'M20 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11 12Z',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7h.01',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
 list:'M9 5h12M9 12h12M9 19h12M2 4l2 2 2-3M2 11l2 2 2-3M2 18l2 2 2-3',
 arrow:'M4 12h16m-7-7 7 7-7 7',right:'M9 5l7 7-7 7',back:'M20 12H4m7 7-7-7 7-7',
 check:'M4 12l5 5L20 6',close:'M6 6l12 12M6 18 18 6',
 medal:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7',
 alert:'M11 4q1-2 2 0l9 15q1 2-2 2H4q-3 0-2-2ZM12 9v5m0 3v.1',
 wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 10h20M3 13q7-1 7 8M21 13q-7-1-7 8M12 13v1',
 users:'M16 21v-2a6 5 0 0 0-6-5H8q-6 0-6 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4a4 4 0 0 1 0 7m1 4q4 1 4 6',
 person:'M17 7a5 5 0 1 1-10 0 5 5 0 1 1 10 0M4 21a8 6 0 0 1 16 0',
 walk:'M16 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M4 12l2-3 6-2 4 5h4M12 8l-2 6 5 3 1 5M10 14l-2 5-4 3',
 traffic:'M7 2h10v20H7ZM12 6v1m0 4v1m0 4v1M4 6h3m10 0h3M4 12h3m10 0h3',
 rain:'M6 15a5 5 0 0 1 0-10 7 7 0 0 1 13 3q6 4 0 7M9 14l-2 5m7-5-3 8m7-5-1 3',
 leaf:'M4 20L16 8M6 18C-4 2 14 7 21 2c1 12-3 21-15 16',
 sign:'M12 2l10 10-10 10L2 12ZM8 15v-4h8m-3-3 3 3-3 3',
 id:'M2 5h20v14H2ZM10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 16q3-5 6 0M14 10h5m-5 4h3',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1'
};
const ic=k=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog');
const btn=(a,t,c='')=>'<button class="'+c+'" data-a="'+a+'">'+t+'</button>';
const link=(p,t)=>'<a href="libro.pdf#page='+p+'" target="_blank" rel="noopener">'+ic('book')+t+'</a>';
const key='rutaB.v1';let db={stats:{},history:[],session:null},view='home',last=null;
try{db=JSON.parse(localStorage.getItem(key))||db}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{$('#warning').textContent='No se pudo guardar en este navegador. El progreso durará solo esta sesión.'}}
function theme(){
 const dark=db.dark??matchMedia('(prefers-color-scheme:dark)').matches;
 document.body.classList.toggle('dark',dark);
 $('#theme').innerHTML=ic(dark?'sun':'moon');
 $('#theme').ariaLabel='Usar modo '+(dark?'claro':'oscuro');
}
theme();$('#help').innerHTML=ic('help');
function show(name,html,keep=false){
 view=name;document.body.classList.toggle('playing',view==='play');
 $('nav').innerHTML=[['home','home','Inicio'],['study','book','Estudiar'],['errors','repeat','Errores'],['stats','stats','Progreso']].map(([a,k,t])=>btn(a,ic(k)+t,view===a?'active':'')).join('');
 main.innerHTML=html;
 if(!keep){main.focus({preventScroll:true});scrollTo(0,0)}
}
function dialog(title,body){
 modal.innerHTML='<div class="line"><h2 id="dt">'+title+'</h2><button aria-label="Cerrar" data-a="close">'+ic('close')+'</button></div>'+body;
 if(!modal.open)modal.showModal()
}
const wrong=()=>banco.filter(q=>db.stats[q.id]?.error);
function counts(items=banco){
 let n=0,seen=0,b=0;
 items.forEach(q=>{const r=db.stats[q.id];if(r){seen++;n+=r.n;b+=r.bien}});
 return {n,seen,b,p:n?Math.round(b/n*100)+'%':'—'}
}
function summary(){
 const c=counts();
 return '<div class="metrics panel">'+[
 ['book',c.seen+'<small> / '+banco.length+'</small>','Preguntas vistas','study'],
 ['target',c.p,'Aciertos','stats'],['medal',db.history.length,'Simulacros','stats'],
 ['repeat',wrong().length,'Por repasar','errors']].map(([k,v,t,a],i)=>btn(a,'<i class="tile c'+i+'">'+ic(k)+'</i><span><strong>'+v+'</strong><small>'+t+'</small></span>')).join('')+'</div>'
}
function chapter(c){
 const x=counts(c.items);
 return btn('chapter:'+c.n,'<i class="tile c'+((c.n-1)%6)+'">'+ic(c.icono)+'</i><span><small>'+(c.n<10?'Capítulo '+c.n:'Anexo '+(c.n===10?1:3))+' · '+c.items.length+' preguntas</small><strong>'+c.nombre+'</strong>'+(x.n?'<small>'+x.seen+' vistas · '+x.p+' de acierto</small>':'')+'</span>'+ic('right'),'chapter panel')
}
function home(){
 const s=db.session;
 show('home','<section class="hero"><div><span class="eyebrow"><i class="flag"></i> LICENCIA DE CONDUCIR · CHILE</span><h1>'+(s?'Continúa tu '+(s.mode==='exam'?'simulacro':s.mode==='study'?'estudio':'repaso'):'Simulacro Clase B')+'</h1><div class="spec">'+(s?ic('list')+'Pregunta '+(s.i+1)+' de '+s.items.length+(s.end?' '+ic('clock')+'<span id="clock"></span>':''):ic('list')+'35 preguntas '+ic('clock')+'45 min '+ic('medal')+'38 puntos')+'</div>'+btn(s?'resume':'exam',(s?'Continuar':'Comenzar simulacro')+ic('arrow'),'primary white')+'</div></section>'+
 '<div class="line"><h2>Tu progreso</h2>'+btn('stats','Ver detalles '+ic('right'),'text')+'</div>'+summary()+
 '<div class="line"><h2>Estudiar por capítulo</h2>'+btn('study','Ver todos '+ic('right'),'text')+'</div><div class="grid">'+capitulos.slice(0,4).map(chapter).join('')+'</div>')
 tick()
}
function study(){
 show('study','<h1>Estudiar por capítulo</h1><p>Practica sin reloj. Cada respuesta incluye una explicación y la página del libro.</p><div class="grid">'+capitulos.slice(0,9).map(chapter).join('')+'</div><h2>Anexos</h2><div class="grid">'+capitulos.slice(9).map(chapter).join('')+'</div>')
}
function errors(){
 const w=wrong();
 show('errors','<h1>Repaso de errores</h1>'+(w.length?'<p>Pendientes de repaso · '+w.length+'. Cada pregunta sale de la lista cuando aciertas.</p>'+btn('review','Repasar errores '+ic('arrow'),'primary')+'<h2>Por capítulo</h2><div class="grid">'+capitulos.filter(c=>c.items.some(q=>w.includes(q))).map(c=>btn('review:'+c.n,ic(c.icono)+'<span>'+c.nombre+'</span><b>'+c.items.filter(q=>w.includes(q)).length+'</b>'+ic('right'),'panel chapter')).join('')+'</div>':'<div class="panel center"><i class="tile c2">'+ic('check')+'</i><h2>Sin errores pendientes</h2><p>Aquí podrás practicar las preguntas incorrectas y las que dejes en blanco en un simulacro.</p>'+btn('study','Estudiar por capítulo','primary')+'</div>'))
}
function progress(){
 show('stats','<h1>Tu progreso</h1>'+summary()+'<h2>Historial de simulacros</h2><div class="panel padded history">'+(db.history.length?db.history.map((h,i)=>'<div class="line"><span>'+new Date(h.date).toLocaleString('es-CL',{dateStyle:'medium',timeStyle:'short'})+'</span><b class="'+(h.points>=33?'good':'bad')+'">'+h.points+'/38 · '+(h.points>=33?'Aprobado':'Reprobado')+'</b></div>').join(''):'Aún no completas un simulacro.')+'</div><h2>Aciertos por capítulo</h2><p>Incluye todos los intentos de estudio, repaso y simulacro. Las preguntas omitidas en el examen cuentan como errores.</p><div class="panel padded">'+capitulos.map(c=>{
  const x=counts(c.items);return '<div class="line"><span>'+c.nombre+'<small>'+x.b+' de '+x.n+' respuestas</small></span><b>'+x.p+'</b></div><progress value="'+x.b+'" max="'+(x.n||1)+'"></progress>'
 }).join('')+'</div>')
}
function request(mode,n=0,all=false){
 if(db.session){dialog('Tienes una sesión en curso','<p>Termínala antes de iniciar otra. El reloj del simulacro sigue corriendo aunque salgas.</p>'+btn('resume','Volver a la sesión','primary'));return}
 const c=capitulos[n-1];
 if(mode==='exam')return dialog('Simulacro Clase B','<p>35 preguntas en 45 minutos. Tres valen doble. Apruebas con <b>33 de 38 puntos</b>.</p><p>Elige una alternativa. Puedes volver y cambiarla antes de entregar. Al agotarse el tiempo se corrige automáticamente.</p><p>Práctica independiente con preguntas originales.</p>'+btn('start:exam','Iniciar ahora '+ic('arrow'),'primary'));
 if(mode==='study'&&!all)return dialog(c.nombre,'<p>'+c.items.length+' preguntas · Corrección inmediata</p><p>'+link(c.pagina,'Leer desde la página '+c.pagina)+'</p>'+btn('start:study:'+n,'Practicar '+Math.min(10,c.items.length)+' preguntas','primary')+(c.items.length>10?btn('start:study:'+n+':all','Todo el capítulo','secondary'):''));
 start(mode,n)
}
function start(mode,n=0,all=false){
 if(db.session)return play();
 let items;
 if(mode==='exam')items=simulacro(db.stats);
 else{
  const pool=mode==='study'?capitulos[n-1].items:wrong().filter(q=>!n||q.capitulo===n);
  if(!pool.length)return errors();
  items=prioridad(pool,db.stats).slice(0,all||mode==='review'?pool.length:10).map(q=>ficha(q))
 }
 db.session={mode,n,i:0,items,end:mode==='exam'?Date.now()+2700000:null};save();play()
}
function choices(f,graded){
 const q=porId[f.id];
 // La letra depende de la posición en este intento. La respuesta se guarda por índice del banco.
 const rows=f.orden.map((id,i)=>{
  const picked=f.r===id,letter='<b>'+'ABC'[i]+'</b>',text=q.alternativas[id];
  if(!graded){
   return '<button data-a="pick:'+id+'" aria-pressed="'+picked+'" class="choice'+(picked?' selected':'')+'">'+letter+'<span>'+text+'</span>'+(picked?ic('check'):'')+'</button>';
  }
  const right=id===q.correcta;
  const label=right?(picked?'Tu respuesta correcta':'Respuesta correcta'):picked?'Tu respuesta incorrecta':'';
  const status=label?'<strong>'+ic(right?'check':'close')+label+'</strong>':'';
  return '<li class="choice'+(right?' yes':picked?' no':'')+'">'+letter+'<span>'+status+text+'</span></li>';
 }).join('');
 return graded?'<ol class="choices graded" aria-label="Alternativas en el orden del intento">'+rows+'</ol>':'<div class="choices">'+rows+'</div>';
}
function feedback(f){
 const q=porId[f.id];
 return '<div class="feedback '+(correcta(f)?'yes':'no')+'"><b>Explicación</b><p>'+q.explicacion+'</p>'+link(q.pagina,'Libro · pág. '+q.pagina)+'</div>'
}
function play(keep=false){
 const s=db.session;if(!s)return home();
 const exam=!!s.end,f=s.items[s.i],q=porId[f.id],done=!exam&&f.r!==null,end=s.i===s.items.length-1;
 const num=s.items.filter(j=>j.r!==null).length;
 show('play','<div class="quiz"><div class="line">'+btn('leave',ic('back')+' Salir','text')+'<b>'+(exam?'Simulacro':s.mode==='review'?'Repaso':'Estudio')+'</b>'+(exam?'<span class="time">'+ic('clock')+'<b id="clock"></b></span>':'<span>'+num+' de '+s.items.length+'</span>')+'</div>'+
 '<div class="panel padded"><div class="line"><b>Pregunta '+(s.i+1)+' de '+s.items.length+'</b>'+(exam?btn('map',num+(num===1?' respondida ':' respondidas ')+ic('list'),'text'):'')+'</div><progress max="'+s.items.length+'" value="'+num+'"></progress><small>'+capitulos[q.capitulo-1].nombre+'</small>'+
  (q.senal?dibujo(q.senal):'')+'<h2>'+q.pregunta+'</h2>'+choices(f,done)+(done?feedback(f):'')+
 '<div class="actions">'+(s.i?btn('prev',ic('back')+'Anterior','secondary'):'')+(end?btn(exam?'confirm':'finish',exam?'Entregar':'Ver resultado','primary'):btn('next','Siguiente'+ic('arrow'),'primary')).replace('<button ',!exam&&!done?'<button disabled ':'<button ')+'</div></div>'+(exam?btn('confirm','Finalizar simulacro','text'):'')+'</div>',keep);
 tick();
 if(done&&keep)main.querySelector('.actions').scrollIntoView({block:'nearest'})
}
function finish(timeout=false,partial=false){
 const s=db.session;if(!s)return;
 if(modal.open)modal.close();
 const items=partial?s.items.filter(f=>f.r!==null):s.items;
 if(s.end){items.forEach(f=>registrar(db.stats,f));db.history.unshift({date:Math.min(s.end,Date.now()),points:puntaje(items)})}
 last={...s,items,timeout};db.session=null;save();
 if(view!=='play'&&timeout){home();dialog('Se acabó el tiempo','<p>Se guardó tu simulacro.</p>'+btn('result','Ver resultado','primary'))}
 else if(!items.length)home();else result()
}
function result(){
 const {items,end,timeout}=last,points=puntaje(items),ok=items.filter(correcta).length;
 const overall=end?(points>=33?'¡Aprobaste!':'Sigue practicando'):'Práctica finalizada';
 show('result','<div class="quiz"><section class="panel center"><h1>'+overall+'</h1><strong class="score">'+points+' / '+(end?38:items.length)+'</strong>'+ (end?' puntos':' aciertos')+'<p>'+(timeout?'Tiempo agotado. ':'')+ok+' correctas · '+(items.length-ok)+' por repasar'+(end?' · Mínimo 33 puntos':'')+'</p><div class="actions">'+btn('home','Inicio','secondary')+(wrong().length?btn('errors','Repasar errores','primary'):btn('study','Seguir estudiando','primary'))+'</div></section><h2>Revisión de respuestas</h2>'+items.map((f,i)=>{
  const q=porId[f.id];return '<details class="panel" '+(!correcta(f)?'open':'')+'><summary><b class="'+(correcta(f)?'good':'bad')+'">'+(i+1)+' · '+(correcta(f)?'Correcta':f.r===null?'Omitida':'Incorrecta')+(f.puntos===2?' · Doble':'')+'</b><p>'+q.pregunta+'</p></summary>'+(q.senal?dibujo(q.senal):'')+choices(f,true)+feedback(f)+'</details>'
 }).join('')+'</div>')
}
function tick(){
 const s=db.session;if(!s?.end)return false;
 const sec=Math.ceil((s.end-Date.now())/1000);
 if(sec<=0){finish(true);return true}
 const el=$('#clock');if(el){el.textContent=[Math.floor(sec/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':');el.classList.toggle('urgent',sec<300)}
 return false
}
function dispatch(action){
 if(tick())return;
 const [a,k,v,t]=action.split(':'),n=Number(k)||0,s=db.session;
 if(a==='theme'){db.dark=!document.body.classList.contains('dark');theme();save();return}
 if(a==='help')return dialog('Acerca de Ruta B','<p>Simulador independiente basado en el libro de CONASET de febrero de 2026. Las '+banco.length+' preguntas y sus dibujos son de práctica. El banco oficial es reservado.</p><p>Usamos tres opciones con una respuesta correcta. La distribución por tema es propia.</p><p>'+link(1,'Consultar el libro completo')+'</p><p><a href="https://mejoresconductores.conaset.cl/DudasFrecuentes/LicenciaClaseB/" target="_blank" rel="noopener">Reglas del examen · CONASET ↗</a></p><h3>Estudiar sin conexión</h3><p id="ready">'+offline+'</p><p>En Chrome usa el menú para instalar. En Safari elige Compartir y Agregar a inicio. Tu progreso se guarda solo en este navegador y dispositivo.</p>');
 if(modal.open)modal.close();
 if(a==='close')return;
 if(a==='resume')return play();
 if(a==='result')return result();
 if(a==='start')return start(k,+v||0,t==='all');
 if(['home','study','errors','stats'].includes(a)){
  if(view==='play')return dispatch('leave');
  return ({home,study,errors,stats:progress})[a]()
 }
 if(a==='exam'||a==='chapter'||a==='review')return request(a==='chapter'?'study':a,n);
 if(!s)return;
 const f=s.items[s.i];
 if(a==='leave')return dialog('¿Salir de la sesión?','<p>'+(s.end?'Puedes volver desde Inicio. El tiempo seguirá corriendo.':'Puedes retomarla desde Inicio o terminar con lo que llevas.')+'</p>'+btn('store','Guardar y salir','primary')+btn(s.end?'confirm':'partial',s.end?'Entregar simulacro':'Terminar práctica','secondary'));
 if(a==='store')return home();
 if(a==='partial')return finish(false,true);
 if(a==='map')return dialog('Ir a pregunta','<p>En azul aparecen las preguntas respondidas.</p><div class="numbers">'+s.items.map((j,i)=>btn('jump:'+i,i+1,(s.i===i?'current ':'')+(j.r!==null?'answered':''))).join('')+'</div>'+btn('confirm','Finalizar simulacro','primary'));
 if(a==='confirm'){
  const l=s.items.filter(j=>j.r===null).length;
  return dialog('¿Entregar simulacro?','<p>'+(l?'Sin responder · '+l+'. Se contarán como errores.':'Respondiste todas las preguntas.')+' Después de entregar no se pueden cambiar las respuestas.</p>'+btn('finish','Entregar y corregir','primary')+btn('map','Revisar preguntas','secondary'))
 }
 if(a==='finish')return finish();
 if(a==='pick'){
  if(!s.end&&f.r!==null)return;
  f.r=n;if(!s.end)registrar(db.stats,f);save();return play(true)
 }
 if(a==='jump')s.i=n;
 if(a==='prev')s.i--;
 if(a==='next')s.i++;
 save();play()
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)dispatch(b.dataset.a)});
let offline='Para habilitar el uso sin conexión, abre la web publicada con Internet y espera la descarga.';
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 offline='Descargando el simulador y el libro. Espera a que aparezca la confirmación.';
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
 offline='Listo para estudiar sin conexión. El simulador y el libro están guardados en este navegador.';
 if($('#ready'))$('#ready').textContent=offline
 }).catch(()=>{offline='No se completó la descarga. Vuelve a abrir el sitio con conexión.';if($('#ready'))$('#ready').textContent=offline})
}
setInterval(tick,500);document.addEventListener('visibilitychange',tick);
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){db=JSON.parse(e.newValue);theme();modal.close();home()}});
home();

