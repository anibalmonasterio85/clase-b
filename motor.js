const porId = Object.fromEntries(banco.map(q=>[q.id,q]));
const capitulos = [
 ['Los siniestros de tránsito','alert',6],
 ['Los principios de la conducción','wheel',11],
 ['Convivencia vial','users',33],
 ['La persona en el tránsito','person',37],
 ['Las y los usuarios vulnerables','walk',68],
 ['Normas de circulación','traffic',77],
 ['Conducción en circunstancias especiales','rain',109],
 ['Conducción eficiente','leaf',127],
 ['Informaciones importantes','info',136],
 ['Señales de tránsito','sign',150],
 ['Tu primera licencia','id',168]
].map(([nombre,icono,pagina],i)=>({n:i+1,nombre,icono,pagina,items:banco.filter(q=>q.capitulo===i+1)}));
function mezclar(items){
 const a=items.slice();
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
// Prioriza las pendientes sin impedir la rotación entre preguntas.
function prioridad(items,stats){
 return items.map(q=>{
  const s=stats[q.id], weight=!s?8:s.error?10:1/(1+s.n);
  return [q,-Math.log(1-Math.random())/weight];
 }).sort((a,b)=>a[1]-b[1]).map(pair=>pair[0]);
}
function simulacro(stats){
 const dobles=prioridad(banco.filter(q=>q.doble),stats).slice(0,3);
 const lote=[...dobles];
 // Cada capítulo recibe un mínimo y los mayores tienen más espacio.
 const cupos=[2,5,2,5,3,6,4,2,3,2,1];
 for(const {n,items} of capitulos){
  const faltan=cupos[n-1]-lote.filter(q=>q.capitulo===n).length;
  if(faltan>0)lote.push(...prioridad(items.filter(q=>!lote.includes(q)),stats).slice(0,faltan));
 }
 // Si tres dobles coincidieran en un capítulo con cupo menor, se preservan las tres.
 while(lote.length>35){
  const i=lote.findIndex(q=>!dobles.includes(q)&&lote.filter(r=>r.capitulo===q.capitulo).length>3);
  lote.splice(i,1);
 }
 return mezclar(lote).map(q=>ficha(q,dobles.includes(q)?2:1));
}
function ficha(q,puntos=1){return {id:q.id,puntos,orden:mezclar([0,1,2]),r:null}}
function correcta(f){return f.r===porId[f.id].correcta}
function puntaje(lote){return lote.reduce((s,f)=>s+(correcta(f)?f.puntos:0),0)}
function registrar(stats,f){
 const s=stats[f.id]??={n:0,bien:0};
 s.n++;s.error=!correcta(f);
 if(!s.error)s.bien++;
}
