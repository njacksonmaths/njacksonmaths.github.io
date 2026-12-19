'use strict';
/* All marking rules live in answer-engine.js. This file builds the interface only. */
(function(){
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const btn=(label,cls='reset-btn')=>{const b=el('button',cls,label);b.type='button';return b;};
const opts=(select,values)=>{for(const [v,t] of values){const o=el('option','',t);o.value=v;select.append(o);}};
const mathTypes=new Set(['fraction','ratio','standard_form','surd','algebra','equation','inequality','solution_set']);
const typeOf=s=>s.answer_type||s.type||'number';
const hintText={fraction:'Use / for fractions, e.g. 3/4.',ratio:'Separate the parts with a colon, e.g. 2:3.',standard_form:'Use ^ for powers, e.g. 3.2*10^5.',surd:'Use sqrt(...), e.g. 3sqrt(2).',algebra:'Use ^ for powers, e.g. x^2. Brackets and implicit multiplication are accepted.',equation:'Use = to enter both sides of the equation.',inequality:'Use <, >, <= or >=. A chain such as 2<x<=5 is supported.',solution_set:'Separate solutions with commas, e.g. 2, 3.',bearing:'Enter a three-figure bearing, e.g. 065.',text:'Type your answer.',rounded:'Write the requested number of decimal places or significant figures.'};
let mathLivePromise;
function loadMathLive(){
 if(customElements.get('math-field'))return Promise.resolve();
 if(mathLivePromise)return mathLivePromise;
 mathLivePromise=new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/mathlive@0.111.4';script.async=true;
   let done=false;const timeout=setTimeout(()=>{if(!done){done=true;script.remove();reject(new Error('Math editor did not load.'))}},8000);
   script.onload=()=>{customElements.whenDefined('math-field').then(()=>{if(!done){done=true;clearTimeout(timeout);resolve();}})};
   script.onerror=()=>{if(!done){done=true;clearTimeout(timeout);script.remove();reject(new Error('Math editor did not load.'))}};
   document.head.append(script);
 }).catch(e=>{mathLivePromise=null;throw e});
 return mathLivePromise;
}
function insertAt(input,s){
 const a=input.selectionStart??input.value.length,b=input.selectionEnd??a;
 input.setRangeText(s,a,b,'end');input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));
}
function textControl(spec,label,onChange,allowEditor=true){
 const type=typeOf(spec),box=el('div','answer-control'),wrap=el('label','input-wrap'),input=el('input');
 input.type='text';input.autocomplete='off';input.spellcheck=false;input.placeholder='Answer';input.setAttribute('aria-label',label);
 input.inputMode=['number','integer','decimal','rounded','bearing','percent','percentage'].includes(type)?'decimal':'text';wrap.append(input);
 if(spec.unit){wrap.append(el('span','suffix',spec.unit));}
 box.append(wrap);input.addEventListener('input',onChange);
 let editorPanel=null,editorField=null,editorButton=null;
 if(mathTypes.has(type)){
  box.append(el('p','answer-hint',spec.input_hint||hintText[type]||'Enter a mathematical expression.'));
  const keys=el('div','math-keys');let tokens;
  if(type==='ratio')tokens=[':'];
  else if(type==='fraction')tokens=['/','−'];
  else if(type==='inequality')tokens=['<','>','≤','≥','−'];
  else if(type==='solution_set')tokens=[',','−','√(','/','^'];
  else if(type==='standard_form')tokens=['×','10^','−'];
  else if(type==='surd')tokens=['√(','^','/','−',')'];
  else tokens=['x','y','^2','^','(',')','/','−','×','='];
  for(const token of tokens){const key=btn(token,'math-key');key.setAttribute('aria-label','Insert '+token);key.addEventListener('click',()=>insertAt(input,token));keys.append(key);}
  if(allowEditor&&['algebra','equation','fraction','surd','standard_form','inequality'].includes(type)){
   editorButton=btn('Maths editor','math-editor-toggle');keys.append(editorButton);
   editorButton.addEventListener('click',async()=>{
    if(editorPanel){editorPanel.remove();editorPanel=null;editorField=null;editorButton.textContent='Maths editor';input.focus();return}
    editorButton.disabled=true;editorButton.textContent='Loading…';
    try{
     await loadMathLive();
     editorPanel=el('div','math-editor-panel');editorField=el('math-field','math-field-input');editorField.setAttribute('aria-label',label+' mathematics editor');editorField.setAttribute('math-virtual-keyboard-policy','manual');
     const labelEl=el('p','answer-hint','Type a fresh expression in the editor; select Use expression to transfer it into your answer.');
     const use=btn('Use expression','reset-btn');
     use.addEventListener('click',()=>{try{input.value=editorField.getValue('ascii-math');input.dispatchEvent(new Event('input',{bubbles:true}));editorPanel.remove();editorPanel=null;editorField=null;editorButton.textContent='Maths editor';input.focus();}catch{labelEl.textContent='Could not transfer this notation. Use the ordinary answer field.'}});
     editorPanel.append(labelEl,editorField,use);box.append(editorPanel);editorButton.textContent='Close editor';editorField.focus();
    }catch{editorButton.textContent='Editor unavailable';box.append(el('p','answer-hint','The online editor could not load. The ordinary answer field and symbol buttons still work.'));}
    finally{editorButton.disabled=false;}
   });
  }
  box.append(keys);
 }else if(hintText[type]||spec.input_hint)box.append(el('p','answer-hint',spec.input_hint||hintText[type]));
 return {node:box,read:()=>input.value,reset:()=>{input.value='';if(editorPanel){editorPanel.remove();editorPanel=null;editorField=null;editorButton.textContent='Maths editor';}},invalid:v=>v?input.setAttribute('aria-invalid','true'):input.removeAttribute('aria-invalid')};
}
function tupleControl(spec,label,onChange){
 const box=el('div','answer-control tuple-control'),row=el('div','tuple-fields'),parts=[],type=typeOf(spec);
 const n=Array.isArray(spec.answer)?spec.answer.length:2;
 for(let i=0;i<n;i++){const field=textControl({answer_type:'number'},label+' component '+(i+1),onChange,false);const w=el('div','tuple-cell');w.append(el('span','part-label',type==='coordinate'&&i<2?['x-coordinate','y-coordinate'][i]:'Component '+(i+1)),field.node);row.append(w);parts.push(field);}
 box.append(row);return {node:box,read:()=>parts.map(p=>p.read()),reset:()=>parts.forEach(p=>p.reset()),invalid:v=>parts.forEach(p=>p.invalid(v))};
}
function choiceControl(spec,label,onChange){
 const box=el('div','answer-control'),select=el('select','answer-select');select.setAttribute('aria-label',label);opts(select,[['','Choose an answer'],...(spec.choices||[]).map(x=>[String(x),String(x)])]);select.addEventListener('change',onChange);box.append(select);return {node:box,read:()=>select.value,reset:()=>select.value='',invalid:v=>v?select.setAttribute('aria-invalid','true'):select.removeAttribute('aria-invalid')};
}
function multiControl(spec,label,onChange){
 const box=el('div','answer-control multi-fields'),parts=[],feedbacks=[];
 for(const [i,p] of (spec.parts||[]).entries()){
  const row=el('div','multi-row');row.append(el('span','part-label',p.label||'Part '+(i+1)));const control=makeControl(p,label+' '+(p.label||'part '+(i+1)),onChange);
  const feedback=el('p','part-feedback');feedback.setAttribute('aria-live','polite');row.append(control.node,feedback);box.append(row);parts.push(control);feedbacks.push(feedback);
 }
 return {node:box,read:()=>parts.map(x=>x.read()),reset:()=>{parts.forEach(x=>x.reset());feedbacks.forEach(x=>{x.textContent='';x.className='part-feedback';});},invalid:v=>parts.forEach(x=>x.invalid(v)),showParts:values=>feedbacks.forEach((f,i)=>{const v=values?.[i];f.textContent=v?v.message:'';f.className='part-feedback '+(v?'status-'+v.status:'');})};
}
function plottingControl(spec,label,onChange){
 const box=el('div','answer-control plot-control'),canvas=el('canvas','plot-canvas');canvas.width=440;canvas.height=440;canvas.setAttribute('aria-label','Coordinate grid. Use the fields below for keyboard input.');canvas.setAttribute('role','img');
 const cfg=spec.grid||{},min=Number(cfg.min??-5),max=Number(cfg.max??5),step=Number(cfg.step??1);
 const valid=Number.isFinite(min)&&Number.isFinite(max)&&Number.isFinite(step)&&step>0&&max>min&&(max-min)/step<=30;
 if(!valid){box.append(el('p','answer-hint','This grid has invalid limits.'));return {node:box,read:()=>null,reset(){},invalid(){}};}
 const points=[],pad=38,W=440,H=440,span=max-min,scale=(W-2*pad)/span;
 const px=x=>pad+(x-min)*scale,py=y=>H-pad-(y-min)*scale,rounded=x=>Number((min+Math.round((x-min)/step)*step).toFixed(8));
 const context=canvas.getContext('2d');
 const list=el('p','plot-status','No points plotted.');list.setAttribute('aria-live','polite');
 function draw(){
  if(!context)return;
  const c=context;
  const centralAxes=window.NJGraphs?.drawFourQuadrantAxes(c,W,H,{min,max,tick:step,label:'x'},{min,max,tick:step,label:'y'},{L:pad,R:W-pad,T:pad,B:H-pad,px,py});
  if(!centralAxes){
   c.fillStyle='#fff';c.fillRect(0,0,W,H);c.font='12px system-ui';c.textAlign='center';c.textBaseline='middle';
   for(let i=0;i<=Math.floor(span/step+1e-9);i++){const value=Number((min+i*step).toFixed(8)),x=px(value),y=py(value);c.strokeStyle=value===0?'#173451':'#d5e2eb';c.lineWidth=value===0?2:1;c.beginPath();c.moveTo(x,pad);c.lineTo(x,H-pad);c.moveTo(pad,y);c.lineTo(W-pad,y);c.stroke();c.fillStyle='#53677a';if(i%Math.max(1,Math.ceil(span/step/12))===0){c.fillText(String(value),x,H-pad+14);c.fillText(String(value),pad-17,y);}}
   c.fillStyle='#20364a';c.fillText('x',W-pad+16,H-pad);c.fillText('y',pad,pad-17);
  }
  for(const [x,y] of points){c.beginPath();c.arc(px(x),py(y),6,0,Math.PI*2);c.fillStyle='#185ea7';c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();}
 }
 function update(){draw();list.textContent=points.length?points.map(p=>'('+p.join(', ')+')').join(' · '):'No points plotted.';onChange();}
 function setPoint(x,y){if(x<min||x>max||y<min||y>max||!Number.isFinite(x)||!Number.isFinite(y)){list.textContent='Enter coordinates within the grid.';return;}
  const x1=rounded(x),y1=rounded(y);if(Math.abs(x1-x)>1e-7||Math.abs(y1-y)>1e-7){list.textContent='Use coordinates at the marked grid intervals.';return;}
  const i=points.findIndex(p=>p[0]===x1&&p[1]===y1);if(i>=0)points.splice(i,1);else if(points.length<30)points.push([x1,y1]);update();}
 canvas.addEventListener('pointerdown',e=>{const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;if(x<pad-5||x>W-pad+5||y<pad-5||y>H-pad+5)return;setPoint(rounded(min+(x-pad)/scale),rounded(min+(H-pad-y)/scale));});
 const fields=el('div','plot-fields'),x=textControl({answer_type:'number'},label+' x coordinate',()=>{},false),y=textControl({answer_type:'number'},label+' y coordinate',()=>{},false);
 x.node.querySelector('input').placeholder='x';y.node.querySelector('input').placeholder='y';
 const add=btn('Add / remove point'),clear=btn('Clear points');
 add.addEventListener('click',()=>{if(!x.read().trim()||!y.read().trim()){list.textContent='Enter both coordinates.';return;}setPoint(Number(x.read()),Number(y.read()));x.reset();y.reset();});clear.addEventListener('click',()=>{points.length=0;update();});
 fields.append(x.node,y.node,add,clear);box.append(el('p','answer-hint','Click a grid intersection to toggle a point, or enter the coordinates below.'),canvas,fields,list);draw();
 return {node:box,read:()=>points.slice(),reset:()=>{points.length=0;x.reset();y.reset();draw();list.textContent='No points plotted.';},invalid:()=>{}};
}
function numberLineControl(spec,label,onChange){
 const box=el('div','answer-control'),row=el('div','number-line-fields'),endpoint=textControl({answer_type:'number'},'Endpoint',onChange,false),direction=el('select','answer-select'),closed=el('select','answer-select');
 direction.setAttribute('aria-label','Direction of shading');closed.setAttribute('aria-label','Endpoint type');
 opts(direction,[['','Choose direction'],['<','Left of endpoint'],['>','Right of endpoint']]);opts(closed,[['','Choose endpoint type'],['open','Open circle'],['closed','Closed circle']]);
 const preview=el('canvas','number-line-canvas');preview.width=440;preview.height=100;preview.setAttribute('role','img');preview.setAttribute('aria-label','Preview of selected number line');
 const min=Number(spec.grid?.min??-5),max=Number(spec.grid?.max??5);
 function draw(){const c=preview.getContext('2d');if(!c)return;const left=25,right=415,y=62;const scale=(right-left)/(max-min);c.fillStyle='#fff';c.fillRect(0,0,440,100);c.strokeStyle='#20364a';c.lineWidth=1;c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();
  const markStep=Math.max(1,Math.ceil((max-min)/12));c.font='11px system-ui';c.fillStyle='#53677a';c.textAlign='center';for(let i=min;i<=max;i+=markStep){const x=left+(i-min)*scale;c.beginPath();c.moveTo(x,y-5);c.lineTo(x,y+5);c.stroke();c.fillText(String(i),x,y+20);}
  const n=Number(endpoint.read());if(endpoint.read().trim()&&n>=min&&n<=max&&direction.value&&closed.value){const x=left+(n-min)*scale,end=direction.value==='<'?left:right;c.strokeStyle='#185ea7';c.fillStyle=closed.value==='closed'?'#185ea7':'#fff';c.lineWidth=3;c.beginPath();c.moveTo(x,37);c.lineTo(end,37);c.stroke();c.beginPath();c.arc(x,37,5,0,Math.PI*2);c.fill();c.stroke();c.beginPath();const sign=end===left?1:-1;c.moveTo(end+sign*10,30);c.lineTo(end,37);c.lineTo(end+sign*10,44);c.stroke();}}
 const changed=()=>{draw();onChange();};
 endpoint.node.querySelector('input').addEventListener('input',changed);direction.addEventListener('change',changed);closed.addEventListener('change',changed);
 row.append(endpoint.node,direction,closed);box.append(el('p','answer-hint','Choose the endpoint, direction and open or closed circle.'),row,preview);draw();
 return {node:box,read:()=>{if(!endpoint.read().trim()||!direction.value||!closed.value)return '';return (spec.variable||'x')+direction.value+(closed.value==='closed'?'=':'')+endpoint.read();},reset:()=>{endpoint.reset();direction.value='';closed.value='';draw();},invalid:()=>{}};
}
function makeControl(spec,label,onChange){
 if(window.NJGraphs?.has(typeOf(spec)))return window.NJGraphs.create(spec,label,onChange);
 switch(typeOf(spec)){
  case 'coordinate':case 'vector':return tupleControl(spec,label,onChange);
  case 'multi_part':case 'table':return multiControl(spec,label,onChange);
  case 'choice':return choiceControl(spec,label,onChange);
  case 'coordinate_plot':return plottingControl(spec,label,onChange);
  case 'number_line':return numberLineControl(spec,label,onChange);
  default:return textControl(spec,label,onChange);
 }
}
for(const group of document.querySelectorAll('.options'))for(const opt of group.querySelectorAll('button')){
 opt.setAttribute('aria-pressed','false');opt.addEventListener('click',()=>{
  for(const other of group.querySelectorAll('button')){other.classList.remove('correct','wrong');other.setAttribute('aria-pressed','false');}
  const good=opt.dataset.correct==='true';opt.classList.add(good?'correct':'wrong');opt.setAttribute('aria-pressed','true');
  const out=group.parentElement.querySelector('.feedback');out.textContent=opt.dataset.feedback;out.className='feedback '+(good?'status-correct':'status-incorrect');
 });
}
const practice=[...document.querySelectorAll('#practice .question')],all=[...document.querySelectorAll('.question')],count=new Set(),total=practice.length;
function updateProgress(){
 const n=count.size,side=document.getElementById('side-count'),main=document.getElementById('main-count'),bar=document.getElementById('progress-bar'),meter=document.querySelector('.meter');
 if(side)side.textContent=n+'/'+total;if(main)main.textContent=n+' of '+total+' correct'+(n===total&&total>0?' — excellent work!':'');
 if(bar)bar.style.width=(total?n/total*100:0)+'%';if(meter)meter.setAttribute('aria-valuenow',String(n));
}
const controls=new Map();
for(const card of all){
 const form=card.querySelector('form'),container=card.querySelector('.answer-fields'),output=card.querySelector('.feedback'),id=card.dataset.q,isPractice=practice.includes(card);
 if(!form||!container||!output)continue;
 let spec;try{spec=JSON.parse(card.dataset.spec)}catch{output.textContent='This question has not been configured correctly.';continue;}
 let control;
 const onChange=()=>{if(isPractice&&count.delete(id))updateProgress();output.textContent='';output.className='feedback';if(control){control.invalid(false);control.showParts?.(null);}};
 try{if(window.NJGraphs?.has(typeOf(spec)))card.classList.add('graph-question');control=makeControl(spec,id==='challenge'?'Thinking hard answer':'Question '+id+' answer',onChange);container.append(control.node);controls.set(card,control);}
 catch{output.textContent='This response interface could not be loaded. You can reveal the worked solution.';continue;}
 if(window.NJGraphs?.has(typeOf(spec))){
  const detail=card.querySelector('details.solution');let made=false;
  if(detail)detail.addEventListener('toggle',()=>{if(detail.open&&!made){made=true;try{const model=window.NJGraphs.model(spec);if(model)detail.append(model)}catch{}}});
 }

 form.addEventListener('submit',e=>{
  e.preventDefault();
  const out=window.NJAnswers?window.NJAnswers.check(control.read(),spec):{status:'unable',message:'Answer checking could not load. Reveal the worked solution.'};
  output.textContent=out.message;output.className='feedback status-'+out.status;
  if(control.showParts)control.showParts(out.parts);control.invalid(out.status==='invalid');
  if(isPractice){if(out.status==='correct')count.add(id);else count.delete(id);updateProgress();}
 });
}
const toggle=document.getElementById('toggle-solutions'),reset=document.getElementById('reset'),solutions=practice.map(c=>c.querySelector('details')).filter(Boolean);
function updateToggle(){if(toggle)toggle.textContent=solutions.length&&solutions.every(d=>d.open)?'Hide all solutions':'Show all solutions';}
solutions.forEach(d=>d.addEventListener('toggle',updateToggle));
if(toggle)toggle.addEventListener('click',()=>{const shouldOpen=!solutions.every(d=>d.open);solutions.forEach(d=>d.open=shouldOpen);updateToggle();});
if(reset)reset.addEventListener('click',()=>{for(const card of practice){const c=controls.get(card);c?.reset();c?.invalid(false);c?.showParts?.(null);const out=card.querySelector('.feedback');if(out){out.textContent='';out.className='feedback';}const d=card.querySelector('details');if(d)d.open=false;}count.clear();updateToggle();updateProgress();});
if('IntersectionObserver' in window){
 const links=[...document.querySelectorAll('.side-links a')];const obs=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)for(const a of links)a.classList.toggle('active',a.hash==='#'+e.target.id);},{rootMargin:'-8% 0px -75% 0px',threshold:0});
 document.querySelectorAll('main section').forEach(s=>obs.observe(s));
}
})();
