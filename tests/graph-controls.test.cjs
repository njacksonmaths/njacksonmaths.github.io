'use strict';
// A small DOM/canvas test double exercises the control event handlers without a browser.
// It is not a screenshot or a substitute for a real browser visual/accessibility test.
const assert=require('node:assert/strict');
class Node{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.className='';this.textContent='';this.style={};this.attributes={};this.listeners={};this.value='';this.dataset={};this.open=false;this.ops=[];this.classList={add:(...names)=>{this.className=[...new Set((this.className+' '+names.join(' ')).trim().split(/\s+/))].join(' ')},remove:(...names)=>{this.className=this.className.split(/\s+/).filter(n=>!names.includes(n)).join(' ')},contains:n=>this.className.split(/\s+/).includes(n)}}
 append(...nodes){for(const n of nodes){this.children.push(n);n.parentElement=this;if(this.tagName==='SELECT'&&this.children.length===1)this.value=n.value}}
 prepend(n){this.children.unshift(n);n.parentElement=this}
 get firstChild(){return this.children[0]}
 setAttribute(k,v){this.attributes[k]=String(v)}
 removeAttribute(k){delete this.attributes[k]}
 toggleAttribute(k,v){if(v)this.setAttribute(k,'');else this.removeAttribute(k)}
 addEventListener(k,fn){(this.listeners[k]??=[]).push(fn)}
 fire(k,more={}){const e={type:k,pointerId:1,preventDefault(){},...more};for(const f of this.listeners[k]||[])f(e)}
 getContext(){const ops=this.ops;return new Proxy({}, {get(t,k){return (...args)=>ops.push([k,...args])},set(){return true}})}
 getBoundingClientRect(){return {left:0,top:0,width:this.width,height:this.height}}
 setPointerCapture(){}
 querySelectorAll(sel){const pieces=sel.split(',').map(s=>s.trim());const pred=(n,s)=>s.startsWith('.')?n.className.split(/\s+/).includes(s.slice(1)):s.includes('.')?n.tagName===s.split('.')[0].toUpperCase()&&n.classList.contains(s.split('.')[1]):n.tagName===s.toUpperCase();
  const all=[];function walk(n){for(const c of n.children){if(pieces.some(s=>pred(c,s)))all.push(c);walk(c)}}walk(this);return all}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}
}
global.document={createElement:t=>new Node(t)};
global.window=global;
const G=require('../assets/js/graph-controls.js'),E=require('../assets/js/answer-engine.js'),examples=require('./graph-examples.json');
let pass=0;
for(const spec of examples){
 let changes=0;const c=G.create(spec,'Example',()=>changes++);
 c.setResponse(spec.answer);assert.equal(E.check(c.read(),spec).status,'correct',spec.prompt);
 const model=G.model(spec);assert(model.classList.contains('graph-model'));assert(model.querySelectorAll('input').every(f=>f.disabled));
 c.reset();assert.notEqual(E.check(c.read(),spec).status,'correct',spec.prompt);
 pass++;
}
const find=t=>examples.find(s=>s.answer_type===t);
function click(canvas,x,y){canvas.fire('pointerdown',{clientX:x,clientY:y});canvas.fire('pointerup',{clientX:x,clientY:y})}
function setField(f,value){f.value=String(value);f.fire('input')}
function graphPx(canvas,x,y,xa,ya){return [65+(x-xa.min)*(canvas.width-19-65)/(xa.max-xa.min),canvas.height-63-(y-ya.min)*(canvas.height-63-20)/(ya.max-ya.min)]}
{
 const s=find('straight_line');let n=0;const c=G.create(s,'Line',()=>n++),can=c.node.querySelector('canvas');
 for(const [x,y] of [[0,1],[1,3]])click(can,...graphPx(can,x,y,s.graph.x,s.graph.y));
 assert.equal(E.check(c.read(),s).status,'correct');assert.equal(n,2);
 click(can,...graphPx(can,1,3,s.graph.x,s.graph.y));assert.equal(c.read().length,1);
 const f=c.node.querySelectorAll('input');setField(f[0],2);setField(f[1],5);c.node.querySelectorAll('button').find(b=>b.textContent==='Add / remove point').fire('click');assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
{
 const s=find('line_graph'),c=G.create(s,'Series',()=>{}),can=c.node.querySelector('canvas');
 for(const [x,y] of [...s.answer].reverse())click(can,...graphPx(can,x,y,s.graph.x,s.graph.y));
 assert.equal(E.check(c.read(),s).status,'correct');assert(can.ops.some(x=>x[0]==='lineTo'));pass++;
}
{
 const s=find('scatter_plot'),c=G.create(s,'Scatter',()=>{}),can=c.node.querySelector('canvas');
 for(const [x,y] of s.answer)click(can,...graphPx(can,x,y,s.graph.x,s.graph.y));
 assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
{
 const s=find('bar_chart'),c=G.create(s,'Bars',()=>{}),can=c.node.querySelector('canvas');
 for(let i=0;i<s.answer.length;i++)click(can,...graphPx(can,i+.5,s.answer[i],s.graph.x,s.graph.y));
 assert.equal(E.check(c.read(),s).status,'correct');
 const f=c.node.querySelectorAll('input');setField(f[0],0);assert.equal(E.check(c.read(),s).status,'partial');setField(f[0],'');assert.equal(c.read()[0],null);pass++;
}
{
 const s=find('histogram'),c=G.create(s,'Hist',()=>{}),can=c.node.querySelector('canvas');
 for(let i=0;i<s.answer.length;i++){const [a,b]=s.intervals[i];click(can,...graphPx(can,(a+b)/2,s.answer[i],s.graph.x,s.graph.y))}
 assert.equal(E.check(c.read(),s).status,'correct');
 const bars=can.ops.filter(op=>op[0]==='strokeRect').slice(-4);assert(bars[1][3]<bars[0][3]);assert(bars[3][3]>bars[0][3]);pass++;
}
{
 const s=find('pie_chart'),c=G.create(s,'Pie',()=>{});c.node.querySelectorAll('input').forEach((f,i)=>setField(f,s.answer[i]));assert.equal(E.check(c.read(),s).status,'correct');assert(c.node.querySelector('canvas').ops.some(x=>x[0]==='arc'));pass++;
}
{
 const s=find('box_plot'),c=G.create(s,'Box',()=>{}),can=c.node.querySelector('canvas'),select=c.node.querySelector('select');
 for(let i=0;i<5;i++){select.value=String(i);const X=34+(s.answer[i]-s.graph.x.min)*(can.width-22-34)/(s.graph.x.max-s.graph.x.min);click(can,X,80)}
 assert.equal(E.check(c.read(),s).status,'correct');assert(can.ops.some(x=>x[0]==='strokeRect'));pass++;
}
{
 const s=find('stem_leaf'),c=G.create(s,'Stem',()=>{});c.node.querySelectorAll('input').forEach((f,i)=>setField(f,s.answer[i].join(' ')));assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
// Simulate a real lesson card: submit, edit, reveal worked model, reset.
const spec=find('straight_line'),card=new Node('article');card.className='question';card.dataset={q:'1',spec:JSON.stringify(spec)};
const form=new Node('form'),fields=new Node('div');fields.className='answer-fields';form.append(fields);
const output=new Node('p');output.className='feedback';const detail=new Node('details');detail.className='solution';card.append(form,output,detail);
const reset=new Node('button'),count=new Node('span');
document.querySelectorAll=s=>s==='#practice .question'||s==='.question'?[card]:[];
document.getElementById=id=>id==='reset'?reset:id==='main-count'?count:null;
document.querySelector=()=>null;
require('../assets/js/skill.js');
assert(card.classList.contains('graph-question'));
const canvas=fields.querySelector('canvas');
for(const p of spec.answer)click(canvas,...graphPx(canvas,...p,spec.graph.x,spec.graph.y));
form.fire('submit');assert(output.className.includes('status-correct'));assert(count.textContent.startsWith('1 of 1'));
click(canvas,...graphPx(canvas,...spec.answer[1],spec.graph.x,spec.graph.y));assert.equal(output.textContent,'');assert(count.textContent.startsWith('0 of 1'));
detail.open=true;detail.fire('toggle');assert(detail.querySelector('.graph-model'));reset.fire('click');assert.equal(output.textContent,'');assert.equal(detail.open,false);pass++;
// Axis placement checks for four-quadrant question grids and model solutions.
function labels(can,value){return can.ops.filter(op=>op[0]==='fillText'&&op[1]===String(value))}
function nearPx(a,b){return Math.abs(a-b)<.001}
function centralTickAssertions(can,x,y,px,py){
 const ox=px(0),oy=py(0),points=labels(can,2);
 assert(points.some(o=>nearPx(o[2],px(2))&&nearPx(o[3],oy+13)),'positive x tick next to horizontal axis');
 assert(points.some(o=>nearPx(o[2],ox-8)&&nearPx(o[3],py(2))),'positive y tick next to vertical axis');
 assert(labels(can,-2).some(o=>nearPx(o[2],px(-2))&&nearPx(o[3],oy+13)),'negative x tick next to horizontal axis');
 assert(labels(can,-2).some(o=>nearPx(o[2],ox-8)&&nearPx(o[3],py(-2))),'negative y tick next to vertical axis');
 assert(labels(can,0).some(o=>nearPx(o[2],ox-8)&&nearPx(o[3],oy+13)),'origin label');
}
{
 const s=find('straight_line'),c=G.create(s,'Cartesian axes',()=>{}),can=c.node.querySelector('canvas');
 // Use visible labels at all ticks on a taller grid to check both axes.
 const x={min:-4,max:4,step:1,tick:1,label:'x'},y={...x,label:'y'},ss={...s,graph:{x,y}};
 const cc=G.create(ss,'Cartesian axes',()=>{}),qcan=cc.node.querySelector('canvas');
 const px=v=>graphPx(qcan,v,0,x,y)[0],py=v=>graphPx(qcan,0,v,x,y)[1];
 centralTickAssertions(qcan,x,y,px,py);
 assert.equal(labels(qcan,0).length,1,'one origin label');
 const model=G.model(ss),mcan=model.querySelector('canvas');
 centralTickAssertions(mcan,x,y,px,py);
 assert(can.ops.some(op=>op[0]==='fillText'&&op[1]==='x'&&nearPx(op[3],graphPx(can,0,0,s.graph.x,s.graph.y)[1])));
 pass++;
}
{
 const s=find('bar_chart'),c=G.create(s,'First-quadrant bars',()=>{}),can=c.node.querySelector('canvas');
 const y=graphPx(can,0,2,s.graph.x,s.graph.y)[1];
 assert(labels(can,2).some(op=>nearPx(op[2],56)&&nearPx(op[3],y)),'statistical y labels remain at plot edge');
 pass++;
}
{
 // Original square coordinate plotting control is also updated.
 const oldCard=new Node('article');oldCard.className='question';oldCard.dataset={q:'2',spec:JSON.stringify({answer_type:'coordinate_plot',answer:[[-2,1],[3,-2]],grid:{min:-5,max:5,step:1}})};
 const f=new Node('form'),af=new Node('div');af.className='answer-fields';f.append(af);
 const out=new Node('p');out.className='feedback';oldCard.append(f,out);
 document.querySelectorAll=s=>s==='#practice .question'||s==='.question'?[oldCard]:[];
 delete require.cache[require.resolve('../assets/js/skill.js')];require('../assets/js/skill.js');
 const can=af.querySelector('canvas'),px=v=>38+(v+5)*36.4,py=v=>402-(v+5)*36.4;
 centralTickAssertions(can,null,null,px,py);
 assert.equal(labels(can,0).length,1);
 click(can,px(-2),py(1));click(can,px(3),py(-2));f.fire('submit');assert(out.className.includes('status-correct'),'original point plotting still marks correctly');
 pass++;
}
// Advanced components: validate models, per-question reset, and event handlers.
const advanced=require('./advanced-graph-examples.json'),findAdvanced=t=>advanced.find(s=>s.answer_type===t);
for(const spec of advanced){
 const c=G.create(spec,'Advanced',()=>{});c.setResponse(spec.model_answer||spec.answer);assert.equal(E.check(c.read(),spec).status,'correct',spec.prompt);
 const model=G.model(spec);assert(model.classList.contains('graph-model'));assert(model.querySelectorAll('input').every(f=>f.disabled));
 c.reset();assert.notEqual(E.check(c.read(),spec).status,'correct',spec.prompt);pass++;
}
{
 const s=findAdvanced('axis_setup'),c=G.create(s,'Axes',()=>{}),groups=c.node.querySelectorAll('fieldset');
 ['x','y'].forEach((n,i)=>{const group=groups[i],select=group.querySelector('select'),f=group.querySelectorAll('input');select.value=s.answer[n].label;select.fire('change');['min','max','tick'].forEach((k,j)=>setField(f[j],s.answer[n][k]))});
 assert.equal(E.check(c.read(),s).status,'correct');assert(c.node.querySelector('canvas').ops.some(o=>o[0]==='fillText'&&o[1]===s.answer.x.label));pass++;
}
{
 const s=findAdvanced('best_fit_line'),c=G.create(s,'Best fit',()=>{}),can=c.node.querySelector('canvas');
 for(const p of [[1,22],[8,81]])click(can,...graphPx(can,...p,s.graph.x,s.graph.y));assert.equal(E.check(c.read(),s).status,'correct');assert(c.read().length===2);pass++;
}
{
 const s=findAdvanced('comparative_bar_chart'),c=G.create(s,'Comparative',()=>{}),can=c.node.querySelector('canvas');
 for(let i=0;i<s.answer.length;i++)for(let j=0;j<s.series.length;j++)click(can,...graphPx(can,i+.1+.8*(j+.5)/s.series.length,s.answer[i][j],s.graph.x,s.graph.y));
 assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
{
 const s=findAdvanced('stacked_bar_chart'),c=G.create(s,'Stacked',()=>{}),can=c.node.querySelector('canvas'),select=c.node.querySelector('select');
 for(let j=0;j<s.series.length;j++){select.value=String(j);for(let i=0;i<s.answer.length;i++)click(can,...graphPx(can,i+.5,s.answer[i].slice(0,j+1).reduce((a,b)=>a+b,0),s.graph.x,s.graph.y))}
 assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
{
 const s=findAdvanced('back_to_back_stem_leaf'),c=G.create(s,'Stems',()=>{}),f=c.node.querySelectorAll('input');s.answer.flat().forEach((r,i)=>setField(f[i],r.join(' ')));assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
{
 const s=advanced.find(s=>s.breaks),c=G.create(s,'Reciprocal',()=>{}),can=c.node.querySelector('canvas');
 for(const p of s.answer)click(can,...graphPx(can,...p,s.graph.x,s.graph.y));
 assert.equal(E.check(c.read(),s).status,'correct');
 const last=can.ops.slice(can.ops.map(o=>o[0]).lastIndexOf('fillRect'));
 assert.equal(last.filter(o=>o[0]==='bezierCurveTo').length,s.answer.length-2);
 click(can,...graphPx(can,0,0,s.graph.x,s.graph.y));assert.equal(c.read().length,s.answer.length,'undefined point is rejected');pass++;
}
{
 const s=findAdvanced('transformation'),c=G.create(s,'Transformation',()=>{}),can=c.node.querySelector('canvas'),g=G.geometryLayout(can.width,can.height,s.graph.x,s.graph.y);assert.equal(g.px(1)-g.px(0),g.py(0)-g.py(1));
 for(const p of s.answer)click(can,g.px(p[0]),g.py(p[1]));assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
{
 const s=findAdvanced('construction'),c=G.create(s,'Compass',()=>{}),can=c.node.querySelector('canvas'),select=c.node.querySelector('select'),g=G.geometryLayout(can.width,can.height,s.graph.x,s.graph.y);
 for(const o of s.model_answer){select.value=o.kind;select.fire('change');for(const p of [o.a,o.b])click(can,g.px(p[0]),g.py(p[1]))}
 assert.equal(E.check(c.read(),s).status,'correct');assert(c.read().some(o=>o.kind==='circle'));pass++;
}

{
 const s=advanced.find(s=>s.answer_type==='axis_setup'&&s.answer.points),c=G.create(s,'Axes and plotting',()=>{}),can=c.node.querySelector('canvas'),a=JSON.parse(JSON.stringify(s.answer));a.points=[];c.setResponse(a);
 for(const p of s.answer.points)click(can,...graphPx(can,...p,s.answer.x,s.answer.y));
 assert.deepEqual(c.read().points,s.answer.points);assert.equal(E.check(c.read(),s).status,'correct');pass++;
}
console.log(pass+' graphical UI control, model, axis-placement and integration scenarios passed in a DOM/canvas test double.');
