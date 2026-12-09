const C='winter-arc-v3',DATA='wa-data',CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==DATA).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
const CAT=[[/gym|entren|correr|ejerc|pesas|flex|abdom|f[uú]tbol|cardio|deport/i,'fit'],[/le(er|ctura)|libro|p[aá]gin/i,'lee'],[/agua|vaso|hidrat/i,'agua'],[/estudi|contab|clase|curso|ingl[eé]s|aprend/i,'est'],[/dorm|sue[ñn]o|acost|madrug|levant/i,'sue'],[/redes|celular|tiktok|insta|pantalla|scroll/i,'red']];
const FR={
fit:['¿{h} pendiente? Los grandes entrenan cuando nadie los ve. Tú ni cuando te ven.','Tu cuerpo no va a cambiar mirando el celular. Párate y haz {h}.','Mientras tú descansas, alguien con menos talento te está pasando por encima.','El que quiere ser el mejor no negocia el entreno. Tú llevas todo el día negociando.','{r} días de racha en {h} y la vas a botar por pereza. Qué oso.','Nadie te va a regalar el físico. Se suda. Ve.'],
lee:['Diez páginas, parcero. No te estoy pidiendo una tesis.','Los que ganan leen. Los que pierden hacen scroll. ¿Cuál eres hoy?','{h} sigue sin hacerse. El libro no se lee solo, campeón.','Tu cerebro también se entrena, y hoy lo tienes en la banca.'],
agua:['¿Ni agua puedes tomar? Y así quieres comerte el mundo.','Un vaso. Ya. Esto no se negocia.','Hasta una matica se cuida mejor que tú hoy. Agua.'],
est:['Nadie se volvió crack estudiando "mañana".','Abre el cuaderno. Esa excusa ya me la dijiste ayer.','El que no estudia hoy termina trabajando para el que sí estudió.','{h}: pendiente. Los mediocres también tenían "cosas que hacer".'],
sue:['Los campeones duermen para rendir. Tú trasnochas viendo videos de campeones.','Suelta el celular. Mañana no me vengas con que estás cansado.','El descanso también es entreno. Acuéstate, que mañana hay guerra.'],
red:['Estás viendo la vida de otros en vez de construir la tuya.','Cada scroll es un gol en contra.','Nadie llegó a la cima con el pulgar. Suelta eso.'],
gen:['{h} sigue pendiente. ¿Vas a ser del montón o vas a ser leyenda?','Disciplina es hacerlo cuando no te da la gana. Hoy toca demostrarlo.','Nadie se acuerda del que casi lo hizo.','El Winter Arc no perdona. {h}. Ya.','Llevas {r} días. ¿Los vas a tirar a la basura hoy?','Talento sin trabajo no sirve para nada. Muévete.','Te faltan {n} hábitos. Las excusas no suman puntos.'],
noche:['Quedan {t} horas del día y te faltan {n}. Los grandes cierran el partido, no lo abandonan.','Son las {hh} y sigues en deuda con {h}. El día no espera.','Última llamada: {h}. O lo haces ahora o mañana arrancas de cero.'],
ok:['Hoy cumpliste. No te emociones: mañana se empieza de cero.','Así se hace. Pero un día bueno no hace un campeón. Repítelo mañana.','Día cerrado. Eso es mentalidad de élite. Ahora a descansar.'],
rest:['Hoy es descanso. Descansar también es entrenar… pero no te acostumbres.']};

const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parse=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const add=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return key(d)};
function compose(S){
 const T=key(new Date()),now=new Date(),hr=now.getHours();
 const sched=(h,k)=>k>=h.created&&h.days.includes(parse(k).getDay());
 const val=(h,k)=>(S.log[k]||{})[h.id]||0,done=(h,k)=>val(h,k)>=(h.type==='count'?h.target:1);
 const cur=h=>{let k=T,c=0;if(!(sched(h,k)&&done(h,k)))k=add(k,-1);for(let i=0;i<400&&k>=h.created;i++){if(sched(h,k)){if(!done(h,k))break;c++}k=add(k,-1)}return c};
 const hs=S.habits.filter(h=>sched(h,T)),pend=hs.filter(h=>!done(h,T)),rot=Math.floor(Math.random()*1000);
 const pk=(pool,v)=>{if(!v.r)pool=pool.filter(s=>!s.includes('{r}'));return pool[rot%pool.length].replace(/\{(\w+)\}/g,(_,k)=>v[k]??'')};
 const tk=(S.tasks||[]).filter(t=>t.d<=T&&!t.done);
 if(!hs.length)return tk.length?`Hoy no hay hábitos, pero tienes ${tk.length} ${tk.length===1?'tarea pendiente':'tareas pendientes'}: ${tk[0].t}. Sin excusas.`:pk(FR.rest,{});
 if(!pend.length)return pk(FR.ok,{})+(tk.length?(tk.length===1?' Ojo: te queda 1 tarea.':` Ojo: te quedan ${tk.length} tareas.`):'');
 const h=pend[rot%pend.length],c=(CAT.find(([r])=>r.test(h.name))||[0,'gen'])[1];
 let pool=FR[c].concat(FR.gen);if(hr>=20)pool=FR.noche.concat(FR[c]);
 return pk(pool,{h:h.name,r:cur(h),n:pend.length,t:24-hr,hh:`${hr}:${String(now.getMinutes()).padStart(2,'0')}`});
}
async function state(){try{const r=await (await caches.open(DATA)).match('state.json');return r?await r.json():null}catch(e){return null}}
self.addEventListener('push',e=>{e.waitUntil(state().then(S=>{let b;try{b=S?compose(S):null}catch(x){b=null}
 return self.registration.showNotification('Modo GOAT',{body:b||'Abre la app y cumple tus hábitos. Sin excusas.',icon:'icon-192.png',badge:'icon-192.png',tag:'goat',renotify:true,vibrate:[200,100,200]})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
if(typeof module!=='undefined')module.exports={compose};
