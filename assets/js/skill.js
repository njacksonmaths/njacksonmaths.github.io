
'use strict';
for (const group of document.querySelectorAll('.options')) {

 for (const opt of group.querySelectorAll('button')) {
  opt.setAttribute('aria-pressed','false');
  opt.addEventListener('click',()=>{
   for (const other of group.querySelectorAll('button')) {other.classList.remove('correct','wrong');other.setAttribute('aria-pressed','false');}
   const good=opt.dataset.correct==='true';
   opt.classList.add(good?'correct':'wrong');opt.setAttribute('aria-pressed','true');
   const out=group.parentElement.querySelector('.feedback');
   out.textContent=opt.dataset.feedback;out.className='feedback '+(good?'correct-text':'wrong-text');
  });
 }
}
const practice=[...document.querySelectorAll('#practice .question')];
const all=[...document.querySelectorAll('.question')];
const count=new Set();
const total=practice.length;
function updateProgress(){
 const n=count.size;
 document.getElementById('side-count').textContent=n+'/'+total;
 document.getElementById('main-count').textContent=n+' of '+total+' correct'+(n===total&&total>0?' — excellent work!':'');
 document.getElementById('progress-bar').style.width=(total?n/total*100:0)+'%';
 document.querySelector('.meter').setAttribute('aria-valuenow',String(n));
}
function parseAnswer(input){
 let str=input.trim().replace(/[\s,]/g,'');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(str))return NaN;
 return Number(str);
}
for(const card of all){
 const form=card.querySelector('form'),input=card.querySelector('input'),output=card.querySelector('.feedback');
 const id=card.dataset.q,isPractice=id!=='challenge';
 input.addEventListener('input',()=>{
  if(isPractice&&count.delete(id))updateProgress();
  output.textContent='';output.className='feedback';
  input.removeAttribute('aria-invalid');
 });
 form.addEventListener('submit',e=>{
  e.preventDefault();const value=parseAnswer(input.value),expected=Number(card.dataset.answer);
  if(!Number.isFinite(value)){
   output.textContent='Enter a number only (the unit is already shown).';output.className='feedback wrong-text';input.setAttribute('aria-invalid','true');return;
  }
  const good=Math.abs(value-expected)<1e-8;
  if(good){
   output.textContent='Correct!';output.className='feedback correct-text';input.removeAttribute('aria-invalid');if(isPractice)count.add(id);
  }else{
   output.textContent='Not quite. Check your calculation, then try again.';output.className='feedback wrong-text';input.setAttribute('aria-invalid','true');if(isPractice)count.delete(id);
  }
  updateProgress();
 });
}
let toggle=document.getElementById('toggle-solutions');
const solutions=practice.map(c=>c.querySelector('details'));
function updateToggle(){toggle.textContent=solutions.every(d=>d.open)?'Hide all solutions':'Show all solutions';}
solutions.forEach(d=>d.addEventListener('toggle',updateToggle));
toggle.addEventListener('click',()=>{const shouldOpen=!solutions.every(d=>d.open);solutions.forEach(d=>d.open=shouldOpen);updateToggle();});
document.getElementById('reset').addEventListener('click',()=>{
 for(const card of practice){card.querySelector('form').reset();card.querySelector('input').removeAttribute('aria-invalid');const out=card.querySelector('.feedback');out.textContent='';out.className='feedback';card.querySelector('details').open=false;}
 count.clear();updateToggle();updateProgress();
});
if('IntersectionObserver' in window){
 const links=[...document.querySelectorAll('.side-links a')];
 const obs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){for(const a of links)a.classList.toggle('active',a.hash==='#'+e.target.id);}}},{rootMargin:'-8% 0px -75% 0px',threshold:0});
 document.querySelectorAll('main section').forEach(s=>obs.observe(s));
}
