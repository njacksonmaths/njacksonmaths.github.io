
'use strict';
const published=new Map(JSON.parse(document.getElementById('published-index').textContent).map(row=>[row.id,row.url]));
const records=JSON.parse(document.getElementById('curriculum-index').textContent).map(row=>({...row,ready:published.has(row.id),url:published.get(row.id)}));
const panels=[...document.querySelectorAll('.area-panel')];
const menu=[...document.querySelectorAll('.nav-dropdown')];
const mainMenu=document.getElementById('main-menu'),toggle=document.getElementById('mobile-toggle');
const help=document.getElementById('explorer-help');
const input=document.getElementById('search'),form=document.getElementById('search-form'),clear=document.getElementById('clear-search');
const results=document.getElementById('search-results'),list=document.getElementById('result-list'),summary=document.getElementById('results-summary'),more=document.getElementById('show-more');
function closeMenus(){menu.forEach(m=>m.open=false);mainMenu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
toggle.addEventListener('click',()=>{const open=!mainMenu.classList.contains('open');mainMenu.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));if(!open)menu.forEach(m=>m.open=false);});
menu.forEach(m=>m.addEventListener('toggle',()=>{if(m.open)menu.forEach(other=>{if(other!==m)other.open=false;});}));
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus();});
panels.forEach(p=>p.hidden=true);
function openArea(id){const panel=document.getElementById(id);if(!panel||!panel.classList.contains('area-panel'))return null;panels.forEach(p=>p.hidden=p!==panel);help.hidden=true;return panel;}
function showTarget(hash,scroll=true){
 const id=decodeURIComponent(hash.replace(/^#/,''));const target=document.getElementById(id);if(!target)return;
 const area=target.classList.contains('area-panel')?target:target.closest('.area-panel');
 if(area){
   openArea(area.id);
   const topic=target.classList.contains('topic-detail')?target:target.closest('.topic-detail');
   if(topic)topic.open=true;
   document.querySelectorAll('.target-highlight').forEach(el=>el.classList.remove('target-highlight'));
   if(target!==area)target.classList.add('target-highlight');
 }
 if(scroll){requestAnimationFrame(()=>{target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});if(area&&target===area)target.focus({preventScroll:true});});}
}
document.addEventListener('click',e=>{
 const anchor=e.target.closest('a[href^="#"]');if(!anchor)return;
 const hash=anchor.getAttribute('href');if(!hash||hash==='#')return;
 const target=document.getElementById(hash.slice(1));if(!target)return;
 e.preventDefault();closeMenus();if(location.hash!==hash)history.pushState(null,'',hash);showTarget(hash);
});
window.addEventListener('popstate',()=>{if(location.hash)showTarget(location.hash);else window.scrollTo({top:0,behavior:'auto'});});
window.addEventListener('hashchange',()=>{if(location.hash)showTarget(location.hash);});
document.querySelectorAll('[data-open-all]').forEach(b=>b.addEventListener('click',()=>{document.getElementById(b.dataset.openAll).querySelectorAll('details').forEach(d=>d.open=true);}));
document.querySelectorAll('[data-close-all]').forEach(b=>b.addEventListener('click',()=>{document.getElementById(b.dataset.closeAll).querySelectorAll('details').forEach(d=>d.open=false);}));
function normalize(value){return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
const prepared=records.map(r=>({...r,titleNorm:normalize(r.name),fullNorm:normalize(r.name+' '+r.path.join(' '))}));
let matches=[],limit=32;
function find(q){
 const phrase=normalize(q);const tokens=phrase.split(' ').filter(Boolean);if(!tokens.length)return [];
 return prepared.filter(r=>tokens.every(t=>r.fullNorm.includes(t))).map(r=>{
  let score=(r.titleNorm===phrase?120:r.titleNorm.startsWith(phrase)?80:r.titleNorm.includes(phrase)?50:0);
  score+=tokens.filter(t=>r.titleNorm.includes(t)).length*12;
  score+=r.type==='Skill'?3:r.type==='Topic'?2:1;
  if(r.ready)score+=15;
  return {...r,score};
 }).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,'en-GB'));
}
function renderResults(){
 list.replaceChildren();results.hidden=false;
 const q=input.value.trim();
 summary.textContent=matches.length?matches.length+' '+(matches.length===1?'match':'matches')+' for “'+q+'”'+(matches.length>limit?' · showing '+limit:''):'No results for “'+q+'”. Try a shorter phrase or browse the curriculum.';
 for(const r of matches.slice(0,limit)){
  const li=document.createElement('li'),a=document.createElement('a'),path=document.createElement('p'),type=document.createElement('span');
  a.href=r.ready?r.url:'#'+r.id;a.textContent=r.name;
  path.className='result-path';path.textContent=r.path.join(' › ');
  type.className='result-type'+(r.ready?' available':'');
  type.textContent=r.ready?'Learning episode available':r.type==='Skill'?'Skill · planned resource':r.type;
  li.append(a,path,type);list.append(li);
 }
 more.hidden=matches.length<=limit;
}
function runSearch(scroll=false){
 const query=input.value.trim();clear.classList.toggle('visible',!!query);
 if(!query){results.hidden=true;return;}
 matches=find(query);limit=32;renderResults();
 if(scroll)results.scrollIntoView({block:'start',behavior:'smooth'});
}
form.addEventListener('submit',e=>{e.preventDefault();runSearch(true);});
input.addEventListener('input',()=>runSearch(false));
document.querySelectorAll('[data-example]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.example;runSearch(true);}));
clear.addEventListener('click',()=>{input.value='';clear.classList.remove('visible');results.hidden=true;input.focus();});
document.getElementById('close-results').addEventListener('click',()=>{results.hidden=true;input.value='';clear.classList.remove('visible');input.focus();});
more.addEventListener('click',()=>{limit+=32;renderResults();});
if(location.hash)showTarget(location.hash,false);
