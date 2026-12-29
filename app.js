{const $=i=>document.getElementById(i),A=s=>[...document.querySelectorAll(s)],WA='https://wa.me/'+(document.body.dataset.wa||'306951354534')+'?text=';
/* субботы сезона: апрель–октябрь */
const D=$('d'),N=$('n'),T=$('t'),L=$('list'),ask=$('ask');
if(D){const now=new Date(),d=new Date(now.getFullYear(),now.getMonth(),now.getDate());d.setDate(d.getDate()+((6-d.getDay()+7)%7||7));
 let c=0;while(c<30){const m=d.getMonth();if(m>2&&m<10){const s=d.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}).replace(' г.','');D.add(new Option('с '+s,s));c++}d.setDate(d.getDate()+7)}}
/* выбор даты и гостей переходит со страницы на страницу */
let st={};try{st=JSON.parse(sessionStorage.fs||'{}')}catch{}
const has=(s,v)=>s&&v!=null&&[...s.options].some(o=>o.value===v)&&(s.value=v);
let type=L&&new URLSearchParams(location.search).get('t')||'';
if(L&&!document.querySelector(`#seg [data-t="${type}"]`))type='';
const restore=()=>{has(D,st.d);has(N,st.n)};restore();
const save=()=>{if(D)st.d=D.value;if(N)st.n=N.value;try{sessionStorage.fs=JSON.stringify(st)}catch{}};
const guests=()=>N&&+N.value?', гостей: '+['','1–4','5–6','7–8','9–10'][N.selectedIndex]:'',when=()=>D&&D.value?', начало '+D.value:'';
const list=()=>{if(!L)return;let c=0;for(const e of L.children){const on=(!type||e.dataset.t===type)&&(!N||+e.dataset.g>=+N.value);e.hidden=!on;c+=on}
 if($('no'))$('no').hidden=!!c;A('#seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===type));
 if($('cnt'))$('cnt').textContent=D.value?`Цена за неделю. Начало ${D.value}: свободна ли яхта, уточним в ответе.`:'Цена за неделю, начало в субботу.'};
const link=()=>{if(!ask)return;const v=ask.dataset;if(!v.p){ask.href=WA+encodeURIComponent(`Здравствуйте! Хочу арендовать ${v.n}${when()}${guests()}. Свободна ли яхта?`);
 $('nt').textContent=+N.value>+v.g?`На этой яхте помещается до ${v.g} гостей. Напишите нам, подберём вариант побольше.`:'Свободна ли яхта на ваши даты, уточним в ответе.'}};
const F=$('f'),msg=()=>{const n=$('fn').value.trim(),m=$('fm').value.trim(),i=$('fy').selectedIndex,y=F.dataset.y,rent=!i;
 $('send').href=WA+encodeURIComponent([`Здравствуйте!${n?' Меня зовут '+n+'.':''} Интересует: ${$('fy').value.toLowerCase()}${y&&i<2?' '+y:''}${rent?when()+guests():''}.`,m].filter(Boolean).join('\n'))};
const all=()=>{list();link();msg()};
[D,N,T].forEach(s=>s&&s.addEventListener('change',()=>{save();all()}));
if($('seg'))$('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b){type=b.dataset.t;if(!type&&N){N.value='0';save()}history.replaceState(null,'',type?'?t='+type:location.pathname);all()}});
if($('find'))$('find').addEventListener('submit',e=>{e.preventDefault();save();location.href='book.html'+(T.value?'?t='+T.value:'')});
A('[data-q]').forEach(a=>a.addEventListener('click',()=>{$('fy').selectedIndex=+a.dataset.q;msg()}));
F.addEventListener('input',msg);F.addEventListener('submit',e=>e.preventDefault());all();
addEventListener('pageshow',e=>{if(e.persisted){try{st=JSON.parse(sessionStorage.fs||'{}')}catch{}restore()}all()});
const h=$('h'),m=$('m'),mt=v=>{h.classList.toggle('open',v);m.setAttribute('aria-expanded',h.classList.contains('open'))},sc=()=>h.classList.toggle('on',scrollY>40);
addEventListener('scroll',sc,{passive:true});sc();m.onclick=()=>mt();$('nav').onclick=()=>mt(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('open')){mt(false);m.focus()}});document.addEventListener('click',e=>{if(!h.contains(e.target))mt(false)});
let past=false,end=false;const fb=()=>$('fab').classList.toggle('on',past&&!end);
new IntersectionObserver(([e])=>{past=!e.isIntersecting&&e.boundingClientRect.top<0;fb()}).observe(document.querySelector('[data-top]'));
new IntersectionObserver(([e])=>{end=e.isIntersecting||e.boundingClientRect.top<0;fb()}).observe($('contact'));}
