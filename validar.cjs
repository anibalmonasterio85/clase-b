// Ejecutar con Node.js desde cualquier directorio. No se necesita instalar paquetes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const files=fs.readdirSync(path.join(__dirname,'banco')).filter(f=>f.endsWith('.js')).sort();
const {banco,capitulos,senales,simulacro,puntaje,registrar,porId}=vm.runInNewContext(
 'const banco=[];\n'+files.map(f=>read('banco/'+f)).join('\n')+'\n'+read('senales.js')+'\n'+read('motor.js')+'\n;({banco,capitulos,senales,simulacro,puntaje,registrar,porId})');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const unique=a=>new Set(a).size===a.length;
assert(banco.length>=400);
assert(unique(banco.map(q=>q.id)),'ID repetido');
assert(unique(banco.map(q=>norm(q.pregunta))),'Enunciado duplicado');
assert(unique(banco.map(q=>norm(q.explicacion))),'Explicación duplicada');
const ranges=[[6,9],[11,31],[33,35],[37,66],[68,75],[77,107],[109,125],[127,134],[136,148],[150,160],[168,169]];
for(const q of banco){
 const [a,b]=ranges[q.capitulo-1];
 assert(q.id.startsWith('B'+String(q.capitulo).padStart(2,'0')+'-')&&/^B\d\d-\d{3}$/.test(q.id),q.id);
 assert(Number.isInteger(q.pagina)&&q.pagina>=a&&q.pagina<=b,q.id);
 assert(q.tipo==='unica'&&Number.isInteger(q.correcta)&&q.correcta>=0&&q.correcta<q.alternativas.length,q.id);
 assert(q.pregunta.trim()&&q.explicacion.trim()&&q.alternativas.length===3&&q.alternativas.every(t=>t.trim())&&unique(q.alternativas.map(norm)),q.id);
 assert(q.senal===null||Object.hasOwn(senales,q.senal),q.id);
 assert.equal(typeof q.doble,'boolean');
}
const sets=banco.map(q=>new Set(norm(q.pregunta).split(' ')));
let max=0,pair='';
for(let i=0;i<sets.length;i++)for(let j=0;j<i;j++){
 const a=sets[i],b=sets[j],common=[...a].filter(t=>b.has(t)).length,similar=common/(a.size+b.size-common);
 if(similar>max){max=similar;pair=banco[i].id+' / '+banco[j].id}
 assert(similar<.80,'Revisar enunciados similares '+banco[i].id+' y '+banco[j].id)
}
console.log('Preguntas válidas',banco.length,'· IDs y enunciados únicos · Sin alternativas repetidas');
console.log('Mayor similitud de vocabulario (Jaccard)',max.toFixed(3),pair);
console.log('Señales SVG vinculadas',new Set(banco.filter(q=>q.senal).map(q=>q.senal)).size);
for(const c of capitulos){assert(c.items.length);console.log(c.nombre,c.items.length)}
const stats={};let orders=new Set();
for(let i=0;i<1000;i++){
 const s=simulacro(stats);
 assert(s.length===35&&unique(s.map(f=>f.id)));
 assert.equal(new Set(s.map(f=>porId[f.id].capitulo)).size,11);
 assert.equal(s.filter(f=>f.puntos===2).length,3);
 assert(s.every(f=>f.puntos===1||porId[f.id].doble));
 assert.equal(puntaje(s),0);
 for(const f of s){
  orders.add(f.orden.join(''));assert.equal([...f.orden].sort().join(''),'012');
  f.r=porId[f.id].correcta;
 }
 assert.equal(puntaje(s),38);
 for(const f of s){if(Math.random()<.25)f.r=null;registrar(stats,f)}
}
assert.equal(orders.size,6);
console.log('1.000 simulacros válidos con 35 preguntas, 3 dobles y máximo de 38 puntos. Se observaron los 6 órdenes de alternativas.');
