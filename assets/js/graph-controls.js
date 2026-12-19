/* Reusable graphical question controls; marking lives in answer-engine.js.
   Native canvas graphics, pointer interaction, and keyboard-accessible alternatives.
   No external chart libraries or network requests. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.NJGraphs=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const types=new Set(['straight_line','scatter_plot','line_graph','frequency_polygon','cumulative_frequency','bar_chart','histogram','pie_chart','box_plot','stem_leaf']);
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
const btn=(label,cls='reset-btn')=>{const b=el('button',cls,label);b.type='button';return b};
const finite=x=>x!==null&&x!==undefined&&String(x).trim()!==''&&Number.isFinite(Number(x));
const round=x=>Number(x.toFixed(10));
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const near=(x,y)=>Math.abs(x-y)<1e-8*Math.max(1,Math.abs(x),Math.abs(y));
const val=x=>finite(x)?Number(x):null;
function axisConfig(raw={},fallback={}){
 const a={min:Number(raw.min??fallback.min??0),max:Number(raw.max??fallback.max??10),step:Number(raw.step??fallback.step??1),tick:Number(raw.tick??raw.step??fallback.tick??fallback.step??1),label:String(raw.label??fallback.label??'')};
 if(![a.min,a.max,a.step,a.tick].every(Number.isFinite)||a.max<=a.min||a.step<=0||a.tick<=0||(a.max-a.min)/a.step>400||(a.max-a.min)/a.tick>100)throw Error('Invalid graph axis. Check min, max, step and tick.');
 return a;
}
const snap=(x,a)=>round(clamp(a.min+Math.round((x-a.min)/a.step)*a.step,a.min,a.max));
const onAxis=(x,a)=>Number.isFinite(x)&&x>=a.min-1e-8&&x<=a.max+1e-8&&near(snap(x,a),x);
function clipLine(a,b,x,y){
 const dx=b[0]-a[0],dy=b[1]-a[1];if(!dx&&!dy)return [];
 const points=[];
 const add=(X,Y)=>{if(X>=x.min-1e-8&&X<=x.max+1e-8&&Y>=y.min-1e-8&&Y<=y.max+1e-8&&!points.some(p=>near(X,p[0])&&near(Y,p[1])))points.push([round(X),round(Y)])};
 if(dx){for(const X of [x.min,x.max])add(X,a[1]+(X-a[0])*dy/dx)}
 if(dy){for(const Y of [y.min,y.max])add(a[0]+(Y-a[1])*dx/dy,Y)}
 return points.slice(0,2);
}
const palette=['#2166ac','#e6a23c','#278a77','#9a668d','#d65d58','#6677ad','#859b36','#4b8dba','#96623f','#5e6872'];
const ink='#20364a',muted='#53677a',blue='#2166ac',gridColor='#d7e3ec';
function numeric(label,placeholder=''){
 const wrap=el('label','graph-number-field');wrap.append(el('span','part-label',label));
 const input=el('input','graph-number');input.type='text';input.inputMode='decimal';input.autocomplete='off';input.spellcheck=false;input.placeholder=placeholder;input.setAttribute('aria-label',label);wrap.append(input);
 return {wrap,input};
}
function dataTable(spec){
 if(!spec.data_table)return null;
 const {headers,rows,caption}=spec.data_table;if(!Array.isArray(headers)||!Array.isArray(rows)||!headers.length)return null;
 const box=el('div','graph-table-wrap'),table=el('table','graph-data-table');
 if(caption)table.append(el('caption','',caption));
 const head=el('thead'),tr=el('tr');
 headers.forEach(h=>{const th=el('th','',String(h));th.scope='col';tr.append(th)});head.append(tr);table.append(head);
 const body=el('tbody');for(const row of rows){const r=el('tr');for(const item of row)r.append(el('td','',String(item)));body.append(r)}table.append(body);box.append(table);return box;
}
function shell(spec,hint){
 const box=el('div','answer-control graph-control'),table=dataTable(spec);if(table)box.append(table);
 box.append(el('p','answer-hint',spec.input_hint||hint));return box;
}
function canvasFor(box,desc,height=340){
 const canvas=el('canvas','graph-canvas');canvas.width=560;canvas.height=height;canvas.style.aspectRatio='auto';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',desc);box.append(canvas);
 const ctx=canvas.getContext('2d');let fn=()=>{};
 function redraw(){if(ctx)fn(ctx,canvas.width,canvas.height)}
 function fit(){const w=Math.round(canvas.clientWidth||0);if(w>=260&&Math.abs(w-canvas.width)>2){canvas.width=Math.min(720,w);redraw()}}
 if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(fit);observer.observe(canvas)}
 return {canvas,draw(f){fn=f;redraw()},redraw,point(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]}};
}
function line(c,x1,y1,x2,y2,color=ink,width=1){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
}
function text(c,s,x,y,{align='center',font='12px system-ui',color=muted}={}){
 c.textAlign=align;c.textBaseline='middle';c.font=font;c.fillStyle=color;c.fillText(String(s),x,y);
}
function dot(c,x,y,color=blue,r=5){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='white';c.lineWidth=1.3;c.stroke()}
function clear(c,w,h){c.fillStyle='#fff';c.fillRect(0,0,w,h)}
function layout(w,h,x,y){const L=65,R=w-19,T=20,B=h-63;return {L,R,T,B,px:v=>L+(v-x.min)*(R-L)/(x.max-x.min),py:v=>B-(v-y.min)*(B-T)/(y.max-y.min),vx:p=>x.min+(p-L)*(x.max-x.min)/(R-L),vy:p=>y.min+(B-p)*(y.max-y.min)/(B-T)}}
function ticks(a){return Array.from({length:Math.floor((a.max-a.min)/a.tick+1e-9)+1},(_,i)=>round(a.min+i*a.tick))}
// Cartesian grids use the coordinate axes themselves for tick labels. The
// separate edge-axis renderer below is retained for statistical diagrams.
function fourQuadrants(x,y){return x.min<0&&x.max>0&&y.min<0&&y.max>0}
function drawFourQuadrantAxes(c,w,h,x,y,g){
 if(!fourQuadrants(x,y))return false;
 const {L,R,T,B,px,py}=g,ox=px(0),oy=py(0),xt=ticks(x),yt=ticks(y);
 clear(c,w,h);
 const skipX=Math.max(1,Math.ceil((xt.length-1)/Math.max(1,Math.floor((R-L)/32))));
 const skipY=Math.max(1,Math.ceil((yt.length-1)/Math.max(1,Math.floor((B-T)/20))));
 const labelled=(v,i,a,skip)=>{const n=v/a.tick;return (near(n,Math.round(n))?Math.round(n):i)%skip===0};
 xt.forEach(v=>line(c,px(v),T,px(v),B,gridColor));
 yt.forEach(v=>line(c,L,py(v),R,py(v),gridColor));
 // Draw at exactly zero even when the chosen grid increment does not contain zero.
 line(c,L,oy,R,oy,ink,1.8);line(c,ox,T,ox,B,ink,1.8);
 function tickLabel(v,X,Y,align='center'){
  c.textAlign=align;c.textBaseline='middle';c.font='12px system-ui';c.strokeStyle='#fff';c.lineWidth=3;
  if(typeof c.strokeText==='function')c.strokeText(String(v),X,Y);
  text(c,v,X,Y,{align,font:'12px system-ui',color:ink});
 }
 xt.forEach((v,i)=>{if(near(v,0))return;line(c,px(v),oy-3,px(v),oy+3,ink,1);if(labelled(v,i,x,skipX)&&Math.abs(px(v)-ox)>=19)tickLabel(v,px(v),oy+13)});
 yt.forEach((v,i)=>{if(near(v,0))return;line(c,ox-3,py(v),ox+3,py(v),ink,1);if(labelled(v,i,y,skipY)&&Math.abs(py(v)-oy)>=13)tickLabel(v,ox-8,py(v),'right')});
 tickLabel(0,ox-8,oy+13,'right');
 // Short Cartesian axis names belong at the axis tips; descriptive names and
 // units retain their usual outer title positions.
 if(x.label==='x'||x.label==='X')text(c,x.label,Math.min(w-7,R+10),oy,{font:'600 13px system-ui',color:ink});
 else if(x.label)text(c,x.label,(L+R)/2,h-14,{font:'600 13px system-ui',color:ink});
 if(y.label==='y'||y.label==='Y')text(c,y.label,ox,Math.max(8,T-10),{font:'600 13px system-ui',color:ink});
 else if(y.label){c.save();c.translate(13,(T+B)/2);c.rotate(-Math.PI/2);text(c,y.label,0,0,{font:'600 13px system-ui',color:ink});c.restore()}
 return true;
}
function axes(c,w,h,x,y,opts={}){
 const g=layout(w,h,x,y),{L,R,T,B,px,py}=g;
 if(!opts.categories&&drawFourQuadrantAxes(c,w,h,x,y,g))return g;
 clear(c,w,h);
 const xt=ticks(x),yt=ticks(y),skipX=Math.max(1,Math.ceil(xt.length/Math.max(3,Math.floor((R-L)/38)))),skipY=Math.max(1,Math.ceil(yt.length/Math.max(3,Math.floor((B-T)/23))));
 if(!opts.categories)xt.forEach((v,i)=>{line(c,px(v),T,px(v),B,v===0&&x.min<0?ink:gridColor,v===0&&x.min<0?1.6:1);if(i%skipX===0)text(c,v,px(v),B+15)});
 yt.forEach((v,i)=>{line(c,L,py(v),R,py(v),v===0&&y.min<0?ink:gridColor,v===0&&y.min<0?1.6:1);if(i%skipY===0)text(c,v,L-9,py(v),{align:'right'})});
 line(c,L,T,L,B,ink,1.5);line(c,L,B,R,B,ink,1.5);
 text(c,x.label,(L+R)/2,h-14,{font:'600 13px system-ui',color:ink});
 c.save();c.translate(13,(T+B)/2);c.rotate(-Math.PI/2);text(c,y.label,0,0,{font:'600 13px system-ui',color:ink});c.restore();
 return g;
}
function chartTool(spec,label,onChange){
 const type=spec.answer_type||spec.type,graph=spec.graph||{},straight=type==='straight_line',connected=type!=='scatter_plot'&&!straight;
 const x=axisConfig(graph.x,straight?{min:-5,max:5,step:1,label:'x'}:{min:0,max:10,step:1,label:'x'}),y=axisConfig(graph.y,straight?{min:-5,max:5,step:1,label:'y'}:{min:0,max:10,step:1,label:'y'});
 const box=shell(spec,straight?'Select two distinct points on the line. The line extends across the grid. Select a point again to remove it.':connected?'Click grid intersections or enter coordinates. The points are joined from left to right.':'Click grid intersections or enter coordinates. Select an existing point to remove it.');
 const view=canvasFor(box,straight?'Straight line drawing grid; keyboard coordinate controls follow.':'Statistical plotting grid; keyboard coordinate controls follow.');
 const points=[],maxPoints=straight?2:100;let g;
 const fields=el('div','graph-coordinate-fields'),xf=numeric(x.label||'x-coordinate','x'),yf=numeric(y.label||'y-coordinate','y'),add=btn('Add / remove point'),undo=btn('Remove last point'),resetBtn=btn('Clear graph');
 const status=el('p','plot-status','No points plotted.');status.setAttribute('aria-live','polite');
 const draw=()=>view.draw((c,w,h)=>{g=axes(c,w,h,x,y);let path=straight&&points.length===2?clipLine(points[0],points[1],x,y):connected?[...points].sort((a,b)=>a[0]-b[0]||a[1]-b[1]):[];
  c.save();c.beginPath();c.rect(g.L,g.T,g.R-g.L,g.B-g.T);c.clip();for(let i=1;i<path.length;i++)line(c,g.px(path[i-1][0]),g.py(path[i-1][1]),g.px(path[i][0]),g.py(path[i][1]),blue,2.7);c.restore();for(const p of points)dot(c,g.px(p[0]),g.py(p[1]));
 });
 function refresh(notify=true){draw();status.textContent=points.length?points.map(p=>'('+p.join(', ')+')').join(' · '):'No points plotted.';if(notify)onChange()}
 function toggle(X,Y){
  if(!onAxis(X,x)||!onAxis(Y,y)){status.textContent='Choose coordinates within the grid at the marked intervals.';return}
  X=snap(X,x);Y=snap(Y,y);const i=points.findIndex(p=>near(p[0],X)&&near(p[1],Y));
  if(i>=0)points.splice(i,1);
  else if(straight&&points.length===2){status.textContent='Remove one of the two points first, or clear the graph.';return}
  else if(connected&&points.some(p=>near(p[0],X))){status.textContent='Remove the existing point at this horizontal value first.';return}
  else if(points.length<maxPoints)points.push([X,Y]);
  else{status.textContent='The graph has reached its point limit.';return}
  refresh();
 }
 view.canvas.addEventListener('pointerdown',e=>{if(!g)return;const [X,Y]=view.point(e);if(X<g.L-6||X>g.R+6||Y<g.T-6||Y>g.B+6)return;toggle(snap(g.vx(X),x),snap(g.vy(Y),y))});
 add.addEventListener('click',()=>{const X=val(xf.input.value),Y=val(yf.input.value);if(X===null||Y===null){status.textContent='Enter both coordinates.';return}toggle(X,Y);xf.input.value=yf.input.value=''});
 undo.addEventListener('click',()=>{points.pop();refresh()});resetBtn.addEventListener('click',()=>{points.length=0;refresh()});
 fields.append(xf.wrap,yf.wrap,add);const buttons=el('div','graph-actions');buttons.append(undo,resetBtn);box.append(fields,buttons,status);draw();
 return {node:box,read:()=>points.map(p=>p.slice()),setResponse:response=>{points.splice(0,points.length,...response.map(p=>p.map(Number)));refresh(false)},reset:()=>{points.length=0;xf.input.value=yf.input.value='';refresh(false)},invalid:v=>box.toggleAttribute('data-invalid',Boolean(v))};
}
function valueEditor(box,labels,update){
 const fields=el('div','graph-value-fields'),inputs=[];
 for(const label of labels){const f=numeric(label);f.input.addEventListener('input',update);fields.append(f.wrap);inputs.push(f.input)}
 box.append(fields);return inputs;
}
function resetButton(box,fn){const b=btn('Clear diagram');b.addEventListener('click',fn);box.append(b);return b}
function heightsControl(spec,label,onChange){
 const hist=(spec.answer_type||spec.type)==='histogram',graph=spec.graph||{};
 let intervals=[],cats=[];
 if(hist){
  intervals=spec.intervals;if(!Array.isArray(intervals)||!intervals.length||intervals.length>30||intervals.some((p,i)=>!Array.isArray(p)||p.length!==2||!p.every(finite)||Number(p[1])<=Number(p[0])||i&&Number(p[0])<Number(intervals[i-1][1])))throw Error('Invalid histogram intervals.');
  intervals=intervals.map(p=>p.map(Number));
 }else{cats=spec.categories;if(!Array.isArray(cats)||!cats.length||cats.length>24)throw Error('Invalid bar chart categories.')}
 const x=hist?axisConfig(graph.x,{min:intervals[0][0],max:intervals.at(-1)[1],step:1,label:'Value'}):axisConfig({min:0,max:cats.length,step:1,label:graph.x?.label||'Category'});
 const y=axisConfig(graph.y,{min:0,max:10,step:1,label:hist?'Frequency density':'Frequency'});
 if(y.min!==0||hist&&intervals.some(p=>p[0]<x.min||p[1]>x.max))throw Error('Bar and histogram vertical scale must start at zero, and classes must fit.');
 const labels=hist?intervals.map(p=>p[0]+'–'+p[1]):cats.map(String);
 const box=shell(spec,hist?'Click or drag within a class interval to set the frequency density. Bars have their actual class widths. You may enter heights below.':'Click or drag over a category to set the bar height, or enter the heights below.');
 const view=canvasFor(box,hist?'Histogram drawing area with class intervals.':'Bar chart drawing area with labelled categories.');
 let inputs=[],g,active=-1;
 const status=el('p','plot-status','Set a height for every '+(hist?'class.':'category.'));status.setAttribute('aria-live','polite');
 const values=()=>inputs.map(f=>val(f.value));
 const valid=n=>n===null||onAxis(n,y);
 function draw(){view.draw((c,w,h)=>{
  g=axes(c,w,h,x,y,{categories:!hist});
  const vals=values();
  labels.forEach((name,i)=>{
   const pair=hist?intervals[i]:[i+.17,i+.83],left=g.px(pair[0]),right=g.px(pair[1]);const v=vals[i];
   if(!hist){const center=(left+right)/2;const trimmed=name.length>15?name.slice(0,13)+'…':name;const maxWidth=(g.R-g.L)/labels.length-3;c.save();c.beginPath();c.rect(center-maxWidth/2,g.B+2,maxWidth,37);c.clip();text(c,trimmed,center,g.B+17,{font:'11px system-ui'});c.restore()}
   if(v===null||!valid(v))return;const T=g.py(v);c.fillStyle='#82b5dc';c.strokeStyle=blue;c.lineWidth=1.5;c.fillRect(left,T,right-left,g.B-T);c.strokeRect(left,T,right-left,g.B-T);if(v===0)dot(c,(left+right)/2,g.B,blue,3);
  });
 })}
 function update(notify=true){draw();const vals=values();status.textContent=inputs.some(f=>f.value.trim()&&val(f.value)===null)||vals.some(v=>!valid(v))?'Enter heights within the vertical scale at the permitted intervals.':vals.filter(v=>v!==null).length+' of '+labels.length+' heights set.';if(notify)onChange()}
 inputs=valueEditor(box,labels,()=>update());
 function indexAt(p){let v=g.vx(p);return hist?intervals.findIndex(([a,b],i)=>v>=a&&(v<b||i===intervals.length-1&&near(v,b))):clamp(Math.floor(v),0,cats.length-1)}
 function setAt(e,choose){if(!g)return;const [X,Y]=view.point(e);if(choose){if(X<g.L||X>g.R||Y<g.T-4||Y>g.B+8)return;active=indexAt(X);if(active>=0)view.canvas.setPointerCapture?.(e.pointerId)}if(active<0)return;inputs[active].value=String(snap(g.vy(Y),y));update()}
 view.canvas.addEventListener('pointerdown',e=>setAt(e,true));view.canvas.addEventListener('pointermove',e=>{if(active>=0)setAt(e,false)});for(const event of ['pointerup','pointercancel','lostpointercapture'])view.canvas.addEventListener(event,()=>active=-1);
 const reset=()=>{inputs.forEach(f=>f.value='');active=-1;update(false)};resetButton(box,()=>{reset();onChange()});box.append(status);draw();
 return {node:box,read:()=>inputs.some(f=>f.value.trim()&&val(f.value)===null)||values().some(v=>!valid(v))?null:values(),setResponse:a=>{inputs.forEach((f,i)=>f.value=String(a[i]??''));update(false)},reset,invalid:v=>box.toggleAttribute('data-invalid',Boolean(v))};
}
function pieControl(spec,label,onChange){
 const categories=spec.categories;if(!Array.isArray(categories)||!categories.length||categories.length>10)throw Error('A pie chart needs one to ten categories.');
 const box=shell(spec,'Enter the sector angle for each category. The pie chart is drawn clockwise from the top; check that the sectors total 360°.');const view=canvasFor(box,'Pie chart drawn from the sector angles entered below.',277);
 let inputs=[];const status=el('p','plot-status','Total: 0° / 360°');status.setAttribute('aria-live','polite');
 const vals=()=>inputs.map(f=>val(f.value));
 function draw(){view.draw((c,w,h)=>{clear(c,w,h);const cx=w/2,cy=h/2,r=Math.min(w/2-12,h/2-20);c.strokeStyle=ink;c.lineWidth=1.3;c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.stroke();
  let start=-Math.PI/2,sum=0;const values=vals();values.forEach((v,i)=>{if(v===null||v<0||v>360||sum>=360)return;const visible=Math.min(v,360-sum);if(visible<=0)return;const end=start+visible*Math.PI/180;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,r,start,end);c.closePath();c.fillStyle=palette[i%palette.length];c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();if(visible>=19){const a=(start+end)/2;text(c,visible+'°',cx+.61*r*Math.cos(a),cy+.61*r*Math.sin(a),{font:'600 13px system-ui',color:i%10===1?'#263445':'#fff'})}sum+=visible;start=end;});
  c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.strokeStyle=ink;c.lineWidth=1.3;c.stroke();
 })}
 function update(notify=true){draw();const values=vals(),valid=values.every(v=>v===null||v>=0&&v<=360),sum=round(values.reduce((s,v)=>s+(v??0),0));status.textContent=!valid||inputs.some(f=>f.value.trim()&&val(f.value)===null)?'Enter angles between 0° and 360°.':'Total: '+sum+'° / 360°'+(sum>360?' — exceeds a full circle.':sum===360?' — complete circle.':' — remaining angle '+round(360-sum)+'°.');if(notify)onChange()}
 inputs=valueEditor(box,categories.map(s=>String(s)+' (°)'),()=>update());
 const fields=box.querySelector('.graph-value-fields');Array.from(fields.children).forEach((f,i)=>{const key=el('span','graph-swatch');key.style.background=palette[i%palette.length];f.firstChild.prepend(key)});
 const reset=()=>{inputs.forEach(f=>f.value='');update(false)};resetButton(box,()=>{reset();onChange()});box.append(status);draw();
 return {node:box,read:()=>inputs.some(f=>f.value.trim()&&val(f.value)===null)?null:vals(),setResponse:a=>{inputs.forEach((f,i)=>f.value=String(a[i]??''));update(false)},reset,invalid:v=>box.toggleAttribute('data-invalid',Boolean(v))};
}
function boxPlotControl(spec,label,onChange){
 const x=axisConfig(spec.graph?.x,{min:0,max:20,step:1,label:'Value'}),names=['Minimum','Lower quartile','Median','Upper quartile','Maximum'];
 const box=shell(spec,'Select a summary value, then click or drag on the scale. You can also enter the five values directly.');const view=canvasFor(box,'Box plot drawing area with five summary values.',190);
 const which=el('select','answer-select');which.setAttribute('aria-label','Choose summary value to place');names.forEach((n,i)=>{const o=el('option','',n);o.value=String(i);which.append(o)});box.append(which);
 let inputs=[],geom,active=false;
 const status=el('p','plot-status','Set all five summary values.');status.setAttribute('aria-live','polite');
 const vals=()=>inputs.map(f=>val(f.value));
 function draw(){view.draw((c,w,h)=>{clear(c,w,h);const L=34,R=w-22,mid=71,axisY=130,px=v=>L+(v-x.min)*(R-L)/(x.max-x.min);geom={L,R,px,vx:p=>x.min+(p-L)*(x.max-x.min)/(R-L)};
  line(c,L,axisY,R,axisY,ink,1.5);const tt=ticks(x),skip=Math.max(1,Math.ceil(tt.length/Math.max(3,Math.floor((R-L)/35))));
  tt.forEach((v,i)=>{const X=px(v);line(c,X,axisY-4,X,axisY+4,ink);if(i%skip===0)text(c,v,X,axisY+16);line(c,X,23,X,axisY-5,gridColor)});
  text(c,x.label,(L+R)/2,h-12,{font:'600 13px system-ui',color:ink});const v=vals(),proper=v.every(n=>n!==null&&onAxis(n,x))&&v.every((n,i)=>!i||n>=v[i-1]);
  if(proper){const p=v.map(px);line(c,p[0],mid,p[1],mid,blue,2);line(c,p[3],mid,p[4],mid,blue,2);line(c,p[0],mid-18,p[0],mid+18,blue,2);line(c,p[4],mid-18,p[4],mid+18,blue,2);c.fillStyle='#c4def2';c.strokeStyle=blue;c.lineWidth=2;c.fillRect(p[1],mid-30,p[3]-p[1],60);c.strokeRect(p[1],mid-30,p[3]-p[1],60);line(c,p[2],mid-30,p[2],mid+30,ink,2.5)}
  else v.forEach((n,i)=>{if(n!==null&&onAxis(n,x)){line(c,px(n),mid-23+i*5,px(n),mid+23+i*5,palette[i],2);dot(c,px(n),mid-23+i*5,palette[i],3.7)}});
 })}
 function update(notify=true){draw();const v=vals(),invalid=inputs.some(f=>f.value.trim()&&val(f.value)===null)||v.some(n=>n!==null&&!onAxis(n,x));status.textContent=invalid?'Enter values within the scale at the permitted intervals.':v.every(n=>n!==null)&&v.some((n,i)=>i&&n<v[i-1])?'The five values must be in ascending order.':v.filter(n=>n!==null).length+' of 5 summary values set.';if(notify)onChange()}
 inputs=valueEditor(box,names,()=>update());
 function setAt(e,choose){if(!geom)return;const [X]=view.point(e);if(choose){if(X<geom.L-5||X>geom.R+5)return;active=true;view.canvas.setPointerCapture?.(e.pointerId)}if(!active)return;const at=Number(which.value||0);inputs[at].value=String(snap(geom.vx(X),x));update()}
 view.canvas.addEventListener('pointerdown',e=>setAt(e,true));view.canvas.addEventListener('pointermove',e=>{if(active)setAt(e,false)});for(const event of ['pointerup','pointercancel','lostpointercapture'])view.canvas.addEventListener(event,()=>{active=false});
 const reset=()=>{inputs.forEach(f=>f.value='');which.value='0';active=false;update(false)};resetButton(box,()=>{reset();onChange()});box.append(status);draw();
 return {node:box,read:()=>inputs.some(f=>f.value.trim()&&val(f.value)===null)||vals().some(v=>v!==null&&!onAxis(v,x))?null:vals(),setResponse:a=>{inputs.forEach((f,i)=>f.value=String(a[i]??''));update(false)},reset,invalid:v=>box.toggleAttribute('data-invalid',Boolean(v))};
}
function stemLeafControl(spec,label,onChange){
 const stems=spec.stems;if(!Array.isArray(stems)||!stems.length||stems.length>30)throw Error('A stem-and-leaf diagram needs stems.');
 const box=shell(spec,'Enter the leaves for each stem in ascending order, separated by spaces. Include repeated leaves. Leave unused stems blank.'),table=el('table','stem-leaf-table'),head=el('thead'),hr=el('tr');hr.append(el('th','','Stem'),el('th','','Leaves'));head.append(hr);table.append(head);const tbody=el('tbody'),inputs=[];
 stems.forEach(s=>{const row=el('tr'),stub=el('th','',String(s)),cell=el('td'),field=el('input','graph-number');stub.scope='row';field.type='text';field.inputMode='text';field.autocomplete='off';field.setAttribute('aria-label','Leaves for stem '+s);field.placeholder='e.g. 1 3 3 8';field.addEventListener('input',onChange);inputs.push(field);cell.append(field);row.append(stub,cell);tbody.append(row)});table.append(tbody);box.append(table);
 if(spec.key)box.append(el('p','answer-hint','Key: '+spec.key));
 const reset=()=>inputs.forEach(f=>f.value='');resetButton(box,()=>{reset();onChange()});
 return {node:box,read:()=>inputs.map(f=>f.value),setResponse:a=>{inputs.forEach((f,i)=>f.value=Array.isArray(a[i])?a[i].join(' '):String(a[i]??''))},reset,invalid:v=>box.toggleAttribute('data-invalid',Boolean(v))};
}
function create(spec,label,onChange){
 const type=spec.answer_type||spec.type;
 switch(type){case 'straight_line':case 'scatter_plot':case 'line_graph':case 'frequency_polygon':case 'cumulative_frequency':return chartTool(spec,label,onChange);case 'bar_chart':case 'histogram':return heightsControl(spec,label,onChange);case 'pie_chart':return pieControl(spec,label,onChange);case 'box_plot':return boxPlotControl(spec,label,onChange);case 'stem_leaf':return stemLeafControl(spec,label,onChange);default:return null}
}
function model(spec){
 const control=create({...spec,data_table:undefined},'Model diagram',()=>{});if(!control||!control.setResponse)return null;
 control.node.classList.add('graph-model');control.setResponse(spec.answer);
 control.node.querySelectorAll('input,select,button').forEach(f=>{f.disabled=true;f.removeAttribute('placeholder')});
 if((spec.answer_type||spec.type)==='pie_chart'){
  const key=el('div','graph-pie-key');spec.categories.forEach((name,i)=>{const item=el('span','graph-key-item'),swatch=el('span','graph-swatch');swatch.style.background=palette[i%palette.length];item.append(swatch,el('span','',String(name)+' '+spec.answer[i]+'°'));key.append(item)});control.node.append(key);
 }
 const canvas=control.node.querySelector('canvas');if(canvas)canvas.setAttribute('aria-label','Correct model diagram: '+JSON.stringify(spec.answer));
 return control.node;
}
return Object.freeze({create,model,has:t=>types.has(t),axisConfig,snap,onAxis,clipLine,drawFourQuadrantAxes});
});
