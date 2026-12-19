/* njacksonmaths formative marking engine. Exact arithmetic; no eval().
   A deliberately bounded grammar, designed for KS3/GCSE expressions. */
(function(root,factory){
  const engine=factory();
  if(typeof module==='object'&&module.exports)module.exports=engine;
  if(root)root.NJAnswers=engine;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
class CheckError extends Error{constructor(message,status='invalid'){super(message);this.status=status;}}
const fail=(message,status='invalid')=>{throw new CheckError(message,status);};
const result=(status,message,extra={})=>({status,message,...extra});
const ok=()=>result('correct','Correct!');
const wrong=()=>result('incorrect','Not quite. Check your answer and try again.');
const form=msg=>result('form',msg);
const unable=msg=>result('unable',msg||'This form cannot be checked reliably. Try a supported form or compare with the worked solution.');
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a;}
function Q(n,d=1n){
 n=BigInt(n);d=BigInt(d);if(!d)fail('Division by zero is undefined.');
 if(d<0n){n=-n;d=-d}
 const g=gcd(n,d);if(abs(n).toString().length>500||d.toString().length>500)fail('The expression is too large to check.','unable');
 return {n:n/g,d:d/g};
}
const zero=()=>Q(0n),one=()=>Q(1n);
const qa=(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d);
const qn=a=>Q(-a.n,a.d);
const qs=(a,b)=>qa(a,qn(b));
const qm=(a,b)=>Q(a.n*b.n,a.d*b.d);
const qd=(a,b)=>Q(a.n*b.d,a.d*b.n);
const qe=(a,b)=>a.n===b.n&&a.d===b.d;
const qcmp=(a,b)=>{const x=a.n*b.d-b.n*a.d;return x===0n?0:x>0n?1:-1};
const qabs=a=>Q(abs(a.n),a.d);
const qstr=a=>a.d===1n?String(a.n):a.n+'/'+a.d;
function qp(a,b){if(!Number.isInteger(b)||Math.abs(b)>100)fail('This power is too large to check.','unable');return b<0?Q(a.d**BigInt(-b),a.n**BigInt(-b)):Q(a.n**BigInt(b),a.d**BigInt(b));}
function decimal(s){
 let m=String(s).trim().match(/^([+-]?)(\d+(?:\.\d*)?|\.\d+)(?:e([+-]?\d+))?$/i);
 if(!m)fail('Enter a valid number.');
 const [i,f='']=m[2].split('.');const power=Number(m[3]||0)-f.length;
 if(Math.abs(power)>100||i.length+f.length>120)fail('This number is too large to check.','unable');
 let n=BigInt((i||'0')+f)*(m[1]==='-'?-1n:1n);
 return power>=0?Q(n*10n**BigInt(power)):Q(n,10n**BigInt(-power));
}
const superDigits={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+'};
function normalize(input){
 let s=String(input??'').trim();
 if(s.length>300)fail('Please enter a shorter answer.','unable');
 s=s.replace(/[−–—]/g,'-').replace(/[×·∙]/g,'*').replace(/[÷⁄]/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/＝/g,'=').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,x=>'^('+Array.from(x,c=>superDigits[c]).join('')+')');
 // Thousands separators only when they occur inside a valid grouped decimal.
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 return s;
}
function tokenize(input){
 const s=normalize(input);let pos=0;const t=[];
 while(pos<s.length){
  const rest=s.slice(pos);let m;
  if((m=rest.match(/^\s+/))){pos+=m[0].length;continue;}
  if((m=rest.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/))){t.push({k:'n',v:m[0]});pos+=m[0].length;continue;}
  if(rest.startsWith('sqrt')){t.push({k:'sqrt'});pos+=4;continue;}
  if(rest.startsWith('pi')){t.push({k:'v',v:'pi'});pos+=2;continue;}
  if((m=rest.match(/^[a-zA-Z]/))){t.push({k:'v',v:m[0]});pos++;continue;}
  if('+-*/^()'.includes(rest[0])){t.push({k:rest[0]});pos++;continue;}
  fail('I could not read this notation. Use numbers, letters, brackets, /, ^ and sqrt().');
 }
 if(t.length>220)fail('Please enter a shorter expression.','unable');
 t.push({k:'end'});return t;
}
function parse(s){
 const tokens=tokenize(s);let i=0,depth=0;
 const peek=()=>tokens[i].k;
 const take=k=>{if(peek()!==k)fail('Check your brackets and mathematical notation.');return tokens[i++];};
 const node=(k,a,b)=>({k,a,b});
 function expr(){let a=term();while(['+','-'].includes(peek())){const op=tokens[i++].k;a=node(op,a,term());}return a;}
 function term(){let a=unary();while(true){const k=peek();if(k==='*'||k==='/'){i++;a=node(k,a,unary());}else if(['n','v','sqrt','('].includes(k)){// implicit multiplication, but not two adjacent numerals
    if(a.k==='n'&&k==='n')fail('Separate numbers with an operation sign.');
    a=node('*',a,unary());
  }else break;}return a;}
 function unary(){if(++depth>60)fail('Too many nested operations.','unable');let a;if(peek()==='+'){i++;a=unary();}else if(peek()==='-'){i++;a=node('neg',unary());}else a=power();depth--;return a;}
 function power(){let a=atom();if(peek()==='^'){i++;a=node('^',a,unary());}return a;}
 function atom(){const k=peek();if(k==='n'){const raw=take('n').v;return {k:'n',q:decimal(raw),raw};}if(k==='v')return {k:'v',v:take('v').v};if(k==='sqrt'){i++;return node('sqrt',atom());}if(k==='('){i++;const a=expr();take(')');return a;}fail('Enter a complete mathematical expression.');}
 if(peek()==='end')fail('Enter an answer first.');
 const a=expr();take('end');return a;
}
// Rational constants.
function constant(a){
 switch(a.k){
 case 'n':return a.q;
 case 'neg':return qn(constant(a.a));
 case '+':return qa(constant(a.a),constant(a.b));
 case '-':return qs(constant(a.a),constant(a.b));
 case '*':return qm(constant(a.a),constant(a.b));
 case '/':return qd(constant(a.a),constant(a.b));
 case '^':{const b=constant(a.b);if(b.d!==1n)fail('Use integer powers in this answer.','unable');return qp(constant(a.a),Number(b.n));}
 default:fail('This answer should be numerical.','invalid');
 }
}
function rationalInput(s){
 s=normalize(s);const mixed=s.match(/^([+-]?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
 if(mixed){const n=Q(BigInt(mixed[3]),BigInt(mixed[4]));if(qcmp(n,one())>=0)fail('The fractional part of a mixed number must be less than 1.');const v=qa(Q(BigInt(mixed[2])),n);return mixed[1]==='-'?qn(v):v;}
 return constant(parse(s));
}
// Exact polynomials over rational coefficients. Monomial keys are sorted symbol sequences.
const pc=q=>q.n===0n?new Map():new Map([['',q]]);
const pv=v=>new Map([[v,one()]]);
function pAdd(a,b){const c=new Map(a);for(const[k,v]of b){const n=qa(c.get(k)||zero(),v);if(n.n)c.set(k,n);else c.delete(k);}if(c.size>400)fail('This expression has too many terms to check.','unable');return c;}
const pScale=(a,q)=>q.n?new Map([...a].map(([k,v])=>[k,qm(v,q)])):new Map();
const pSub=(a,b)=>pAdd(a,pScale(b,Q(-1n)));
function pMul(a,b){if(a.size*b.size>20000)fail('This expression has too many terms to check.','unable');let c=new Map();for(const[ak,av]of a)for(const[bk,bv]of b){const k=[...ak.split(';').filter(Boolean),...bk.split(';').filter(Boolean)].sort().join(';');if(k.split(';').length>24)fail('This degree is too large to check.','unable');const q=qa(c.get(k)||zero(),qm(av,bv));if(q.n)c.set(k,q);else c.delete(k);}if(c.size>400)fail('This expression has too many terms to check.','unable');return c;}
function pPow(a,n){if(n<0||n>24)fail('Use a smaller integer power.','unable');let c=pc(one());while(n){if(n%2)c=pMul(c,a);n=Math.floor(n/2);if(n)a=pMul(a,a);}return c;}
const pEq=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.has(k)&&qe(v,b.get(k)));
const pConst=a=>a.size===0?zero():a.size===1&&a.has('')?a.get(''):null;
function pSig(a){if(!a.size)return '0';const pairs=[...a].sort((x,y)=>x[0].localeCompare(y[0]));const lead=pairs[0][1];return pairs.map(([k,v])=>k+':'+qstr(qd(v,lead))).join('|');}
const sameSet=(a,b)=>a.size===b.size&&[...a].every(x=>b.has(x));
const union=(...s)=>new Set(s.flatMap(a=>[...a]));
function symbols(a,out=new Set()){if(a.k==='v')out.add(a.v);if(a.a)symbols(a.a,out);if(a.b)symbols(a.b,out);return out;}
function polynomial(a){const r=rf(a);const d=pConst(r.d);if(!d||r.domain.size)fail('This operation requires a polynomial without variable denominators.','unable');return pScale(r.n,qd(one(),d));}
function factorDomain(a,p){
 if(!p.size)fail('An expression has a zero denominator.');
 if(pConst(p)!==null)return new Set();
 // If the denominator is a monomial, its domain is the non-zero factor variables.
 if(p.size===1){const k=[...p.keys()][0];return new Set(k.split(';').map(v=>pSig(pv(v))));}
 if(a.k==='*')return union(factorDomain(a.a,rf(a.a).n),factorDomain(a.b,rf(a.b).n));
 if(a.k==='^')return factorDomain(a.a,rf(a.a).n);
 if(a.k==='neg')return factorDomain(a.a,p);
 return new Set([pSig(p)]);
}
function rf(a){
 if(a.k==='n')return {n:pc(a.q),d:pc(one()),domain:new Set()};
 if(a.k==='v')return {n:pv(a.v),d:pc(one()),domain:new Set()};
 if(a.k==='sqrt')fail('Variable roots and surds require a specialised answer type.','unable');
 if(a.k==='neg'){const x=rf(a.a);return {...x,n:pScale(x.n,Q(-1n))};}
 if(a.k==='^'){
  const x=rf(a.a),exp=constant(a.b);if(exp.d!==1n)fail('Use integer powers in this algebra question.','unable');
  const i=Number(exp.n);if(Math.abs(i)>24)fail('This degree is too large to check.','unable');
  if(i===0&&!x.n.size)fail('0 to the power of 0 is undefined.');
  if(i===0&&pConst(x.n)===null)return {n:pc(one()),d:pc(one()),domain:union(x.domain,factorDomain(a.a,x.n))};
  if(i<0)return {n:pPow(x.d,-i),d:pPow(x.n,-i),domain:union(x.domain,factorDomain(a.a,x.n))};
  return {n:pPow(x.n,i),d:pPow(x.d,i),domain:x.domain};
 }
 const a1=rf(a.a),a2=rf(a.b),dom=union(a1.domain,a2.domain);
 if(a.k==='+')return {n:pAdd(pMul(a1.n,a2.d),pMul(a2.n,a1.d)),d:pMul(a1.d,a2.d),domain:dom};
 if(a.k==='-')return {n:pSub(pMul(a1.n,a2.d),pMul(a2.n,a1.d)),d:pMul(a1.d,a2.d),domain:dom};
 if(a.k==='*')return {n:pMul(a1.n,a2.n),d:pMul(a1.d,a2.d),domain:dom};
 if(a.k==='/')return {n:pMul(a1.n,a2.d),d:pMul(a1.d,a2.n),domain:union(dom,factorDomain(a.b,a2.n))};
 fail('Unsupported algebraic expression.','unable');
}
function declaredDomain(spec){let out=new Set();for(const v of spec.domain_nonzero||[]){const a=parse(v);out=union(out,factorDomain(a,polynomial(a)));}return out;}
function compareRational(a,b,spec){
 const x=rf(a),y=rf(b);
 if(!pEq(pMul(x.n,y.d),pMul(y.n,x.d)))return false;
 const known=declaredDomain(spec),remaining=s=>new Set([...s].filter(v=>!known.has(v)));
 if(!sameSet(remaining(x.domain),remaining(y.domain)))fail('These expressions agree where both are defined, but their domains may differ. Check the original restrictions.','unable');
 return true;
}
function flattenSum(a,sign=1,arr=[]){
 if(a.k==='+'){flattenSum(a.a,sign,arr);flattenSum(a.b,sign,arr);}
 else if(a.k==='-'){flattenSum(a.a,sign,arr);flattenSum(a.b,-sign,arr);}
 else if(a.k==='neg'){flattenSum(a.a,-sign,arr);}
 else arr.push({a,sign});
 return arr;
}
function productFactors(a,out=[]){
 if(a.k==='*'){productFactors(a.a,out);productFactors(a.b,out);}
 else if(a.k==='neg'){out.push({k:'n',q:Q(-1n),raw:'-1'});productFactors(a.a,out);}
 else out.push(a);
 return out;
}
function termIsMonomial(a){
 if(a.k==='n'||a.k==='v')return true;
 if(a.k==='neg')return termIsMonomial(a.a);
 if(a.k==='*')return termIsMonomial(a.a)&&termIsMonomial(a.b);
 if(a.k==='/')return termIsMonomial(a.a)&&symbols(a.b).size===0;
 if(a.k==='^'){
  const exp=constant(a.b);
  return a.a.k==='v'&&exp.d===1n&&exp.n>=2n;
 }
 return false;
}
function expandedForm(a){
 if(a.k==='n'&&a.q.n===0n)return true;
 const seen=new Set();
 for(const t of flattenSum(a)){
  if(!termIsMonomial(t.a))return false;
  const p=polynomial(t.a);if(p.size!==1)return false;
  const k=[...p.keys()][0];if(seen.has(k))return false;seen.add(k);
  // reject repeat variable factors and numerical multiplications which could be collected.
  const factors=productFactors(t.a);
  const variables=new Set();let numerals=0;
  for(const f of factors){const s=symbols(f);if(!s.size){if(++numerals>1)return false;}else for(const v of s){if(variables.has(v))return false;variables.add(v);}}
 }
 return true;
}
function factorList(a){
 let factors=[],outer=one(),primitive=true,constantFactors=0;
 function walk(t,multiple=1){
  if(multiple>24)fail('Too many factors.','unable');
  if(t.k==='*'){walk(t.a,multiple);walk(t.b,multiple);return}
  if(t.k==='neg'){outer=qm(outer,qp(Q(-1n),multiple));walk(t.a,multiple);return}
  if(t.k==='^'&&symbols(t.a).size){const ex=constant(t.b);if(ex.d!==1n||ex.n<1n||ex.n>24n)fail('Use positive integer exponents in factored form.','form');walk(t.a,multiple*Number(ex.n));return}
  const p=polynomial(t),c=pConst(p);
  if(c!==null){outer=qm(outer,qp(c,multiple));constantFactors++;return;}
  if([...p.values()].every(q=>q.d===1n)){
   const g=[...p.values()].reduce((g,q)=>gcd(g,q.n),0n);if(g>1n)primitive=false;
  }
  for(let i=0;i<multiple;i++)factors.push(pSig(p));
 }
 walk(a);return {factors:factors.sort(),primitive,outer,constantFactors};
}
function algebraCheck(input,spec){
 const a=parse(input),b=parse(spec.answer);
 const allowed=new Set(spec.variables||[...symbols(b),...(spec.domain_nonzero||[]).flatMap(x=>[...symbols(parse(x))])]);
 for(const v of symbols(a))if(!allowed.has(v))return result('incorrect','Check the letters in your expression; '+v+' is not expected here.');
 if(!compareRational(a,b,spec))return wrong();
 const req=spec.required_form;
 if(req==='expanded'||req==='expanded_and_collected'||req==='simplified'){
  if(!expandedForm(a))return form('Your expression is equivalent, but expand and collect the like terms fully.');
 }else if(req==='factorised'||req==='fully_factorised'){
  const af=factorList(a),bf=factorList(b);
  if(JSON.stringify(af.factors)!==JSON.stringify(bf.factors)||(qcmp(qabs(bf.outer),one())>0&&qcmp(qabs(af.outer),one())<=0)||(req==='fully_factorised'&&(!af.primitive||af.constantFactors>1)))return form('Your expression is equivalent, but factorise it fully in the requested form.');
 }
 return ok();
}
// Exact rational surds: a linear combination of sqrt(squarefree positive integers).
const rc=q=>q.n?new Map([[1,q]]):new Map();
function squarefree(n){
 if(n<=0n)fail('Use a positive radicand inside the square root.');
 if(n>100000000n)fail('This radical is too large to check exactly.','unable');
 let square=1n,remaining=n;
 for(let f=2n;f*f<=remaining;f+=(f===2n?1n:2n)){const sq=f*f;while(remaining%sq===0n){remaining/=sq;square*=f;}}
 return [square,Number(remaining)];
}
function radd(a,b){let c=new Map(a);for(const[k,v]of b){const q=qa(c.get(k)||zero(),v);if(q.n)c.set(k,q);else c.delete(k)}return c;}
const rscale=(a,q)=>new Map([...a].filter(()=>q.n).map(([k,v])=>[k,qm(v,q)]));
function rmul(a,b){let c=new Map();for(const[ak,av]of a)for(const[bk,bv]of b){const [f,k]=squarefree(BigInt(ak)*BigInt(bk));const q=qa(c.get(k)||zero(),qm(Q(f),qm(av,bv)));if(q.n)c.set(k,q);else c.delete(k);}if(c.size>50)fail('Too many surd terms.','unable');return c;}
function rinv(a){
 if(a.size===1){const[k,v]=[...a][0];return new Map([[k,qd(one(),qm(v,Q(k)))]]);}
 if(a.size===2&&a.has(1)){const[k,v]=[...a].find(([k])=>k!==1);const r=a.get(1);const den=qs(qm(r,r),qm(Q(k),qm(v,v)));return new Map([[1,qd(r,den)],[k,qd(qn(v),den)]]);}
 fail('This denominator is too complicated for exact surd checking.','unable');
}
function reval(a){
 if(a.k==='n')return rc(a.q);
 if(a.k==='v')fail('Surd answers in this version must be numerical.','unable');
 if(a.k==='sqrt'){
  const q=constant(a.a);if(q.n<0n)fail('The square root of a negative number is not real.');if(q.n===0n)return new Map();
  const [f,k]=squarefree(q.n*q.d);return new Map([[k,Q(f,q.d)]]);
 }
 if(a.k==='neg')return rscale(reval(a.a),Q(-1n));
 if(a.k==='^'){const p=constant(a.b);if(p.d!==1n||abs(p.n)>12n)fail('Use small integer powers with surds.','unable');let x=reval(a.a),r=rc(one()),n=Number(p.n);if(n<0){x=rinv(x);n=-n;}for(let i=0;i<n;i++)r=rmul(r,x);return r;}
 const x=reval(a.a),y=reval(a.b);
 if(a.k==='+')return radd(x,y);if(a.k==='-')return radd(x,rscale(y,Q(-1n)));if(a.k==='*')return rmul(x,y);if(a.k==='/')return rmul(x,rinv(y));fail('Unsupported surd notation.','unable');
}
const req=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.has(k)&&qe(v,b.get(k)));
function simplifiedSurd(a){
 const seen=new Set();
 for(const t of flattenSum(a)){
  let roots=0,bad=false;
  function inspect(n,den=false){
   if(n.k==='sqrt'){roots++;const v=constant(n.a);if(den||v.d!==1n||v.n<=1n||squarefree(v.n)[0]!==1n)bad=true;return;}
   if(n.k==='+'||n.k==='-'){bad=true;return;}
   if(n.k==='/'&&symbols(n.b).size)bad=true;
   if(n.a)inspect(n.a,den);if(n.b)inspect(n.b,den||n.k==='/');
  }
  inspect(t.a);if(bad||roots>1)return false;
  const p=reval(t.a);if(p.size!==1)return false;const k=[...p.keys()][0];if(seen.has(k))return false;seen.add(k);
 }
 return true;
}
function surdCheck(input,spec){const a=parse(input),b=parse(spec.answer);if(!req(reval(a),reval(b)))return wrong();if(spec.required_form==='simplified_surd'&&!simplifiedSurd(a))return form('Your answer is equivalent. Simplify the surds fully and remove any surd from the denominator.');return ok();}
function strictNumber(s){s=normalize(s);if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))fail('Enter the numerical answer, with no unit or calculation.');return decimal(s);}
function exactWithin(a,b,spec){if(spec.tolerance!==undefined){const t=decimal(spec.tolerance);if(t.n<0n)fail('The answer tolerance is invalid.','unable');return qcmp(qabs(qs(a,b)),t)<=0;}return qe(a,b);}
function decimalPlaces(s){const m=normalize(s).match(/^[+-]?\d*\.(\d+)$/);return m?m[1].length:/^[+-]?\d+$/.test(s)?0:null;}
function significantFigures(s){const m=normalize(s).match(/^[+-]?(\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i);if(!m)return null;const mant=m[1];const stripped=mant.replace('.','').replace(/^0+/,'');if(!stripped)return mant.includes('.')?mant.split('.')[1].length:1;
 if(!mant.includes('.')&&!/e/i.test(s)&&/0$/.test(mant))return null;return stripped.length;}
function numberCheck(input,spec){
 const a=spec.allow_expression?rationalInput(input):strictNumber(input),b=rationalInput(spec.answer);
 if(!exactWithin(a,b,spec))return wrong();
 if((spec.answer_type||spec.type)==='integer'&&a.d!==1n)return form('Write your answer as a whole number.');
 if(spec.decimal_places!==undefined&&decimalPlaces(String(input).trim())!==Number(spec.decimal_places))return form('Correct value. Write it to '+spec.decimal_places+' decimal places.');
 if(spec.significant_figures!==undefined){const sf=significantFigures(String(input));if(sf!==null&&sf!==Number(spec.significant_figures))return form('Correct value. Write it to '+spec.significant_figures+' significant figures.');}
 return ok();
}
function fractionCheck(input,spec){
 const a=rationalInput(input),b=rationalInput(spec.answer);if(!qe(a,b))return wrong();
 const s=normalize(input).replace(/\s+/g,''),raw=s.match(/^([+-]?\d+)\/([+]?[1-9]\d*)$/);
 if(spec.required_form==='fraction'||spec.required_form==='simplest_form'){
  if(!raw)return form('Correct value. Write your answer as a fraction.');
  if(spec.required_form==='simplest_form'&&gcd(BigInt(raw[1]),BigInt(raw[2]))!==1n)return form('Your fraction is equivalent, but simplify it to its lowest terms.');
 }else if(spec.required_form==='mixed_number'){
  const m=normalize(input).match(/^([+-]?\d+)\s+(\d+)\s*\/\s*([1-9]\d*)$/);
  if(!m||BigInt(m[2])<=0n||BigInt(m[2])>=BigInt(m[3])||gcd(BigInt(m[2]),BigInt(m[3]))!==1n)return form('Correct value. Write a simplified mixed number.');
 }
 return ok();
}
function ratioParts(s){let p=Array.isArray(s)?s:String(s).split(':');if(p.length<2||p.length>10)fail('Use a colon between each part of the ratio.');const a=p.map(rationalInput);if(a.some(x=>x.n<0n)||a.every(x=>!x.n))fail('Enter a non-negative ratio with at least one non-zero part.');return a;}
function ratioCheck(input,spec){
 const a=ratioParts(input),b=ratioParts(spec.answer);if(a.length!==b.length)return wrong();const i=b.findIndex(x=>x.n!==0n);
 if(!a[i].n||!a.every((x,j)=>qe(qm(x,b[i]),qm(b[j],a[i]))))return wrong();
 if(spec.required_form==='simplest_form'&&(a.some(x=>x.d!==1n)||a.reduce((g,x)=>gcd(g,x.n),0n)!==1n))return form('Your ratio is equivalent, but write it as the smallest whole-number parts.');
 return ok();
}
function standardCheck(input,spec){
 const a=parse(input),b=rationalInput(spec.answer);if(!qe(constant(a),b))return wrong();
 const s=normalize(input);if(spec.allow_e_notation&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)[eE][+-]?\d+$/.test(s)){let c=decimal(s.split(/[eE]/)[0]);if(qcmp(qabs(c),one())>=0&&qcmp(qabs(c),Q(10n))<0)return ok();}
 let c=a.k==='neg'?a.a:a;
 if(c.k==='*'){
  const [l,r]=[c.a,c.b],power=r.k==='^'?r:l.k==='^'?l:null,coef=power===r?l:r;
  if(power&&power.a.k==='n'&&qe(power.a.q,Q(10n))&&(coef.k==='n'||coef.k==='neg'&&coef.a.k==='n')){
   const x=qabs(constant(coef)),ex=constant(power.b);
   if(ex.d===1n&&qcmp(x,one())>=0&&qcmp(x,Q(10n))<0)return ok();
  }
 }
 return form('Correct value. Write it in standard form: a × 10^n, with 1 ≤ |a| < 10 and an integer power.');
}
function relation(s,opRE){const x=normalize(s).split(opRE);if(x.length<3||x.some(t=>!t.trim()))fail('Enter a complete relation.');return x;}
function equationCheck(input,spec){
 const s=normalize(input).split('='),t=normalize(spec.answer).split('=');
 if(s.length!==2||t.length!==2)fail('Enter one complete equation using an equals sign.');
 const al=parse(s[0]),ar=parse(s[1]),bl=parse(t[0]),br=parse(t[1]);
 const a=polynomial({k:'-',a:al,b:ar}),b=polynomial({k:'-',a:bl,b:br});
 if(pSig(a)!==pSig(b))return wrong();
 if(spec.subject){
  const isolate=(left,right)=>left.k==='v'&&left.v===spec.subject&&!symbols(right).has(spec.subject);
  if(!isolate(al,ar)&&!(spec.required_form!=='subject_left'&&isolate(ar,al)))return form('Equivalent equation. Make '+spec.subject+' the subject.');
 }
 return ok();
}
function inequalityBounds(s,variable){
 const bound={lo:null,hi:null};let invalid=false;
 function add(v,op){
  const low=op==='>'||op==='>=',key=low?'lo':'hi',closed=op.includes('=');
  const old=bound[key];if(!old||low&&qcmp(v,old.v)>0||!low&&qcmp(v,old.v)<0)bound[key]={v,closed};
  else if(qcmp(v,old.v)===0)old.closed=old.closed&&closed;
 }
 const flip={'<':'>','>':'<','<=':'>=','>=':'<='};
 for(const seg of normalize(s).split(/\s+and\s+|;/i)){
  const parts=relation(seg,/(<=|>=|<|>)/);
  if(parts.length%2===0)fail('Enter an inequality using <, >, ≤ or ≥.');
  for(let i=1;i<parts.length;i+=2){
   let op=parts[i];const p=polynomial({k:'-',a:parse(parts[i-1]),b:parse(parts[i+1])});
   if([...p.keys()].some(k=>k!==''&&k!==variable))fail('Only linear inequalities in '+variable+' are supported.','unable');
   const c=p.get(variable)||zero(),k=p.get('')||zero();if(!c.n)fail('This inequality has no variable term.','unable');
   if(c.n<0n)op=flip[op];add(qd(qn(k),c),op);
  }
 }
 if(bound.lo&&bound.hi){const c=qcmp(bound.lo.v,bound.hi.v);invalid=c>0||c===0&&(!bound.lo.closed||!bound.hi.closed);}
 if(invalid)fail('This gives an empty interval; empty-set checking requires a specialised question.','unable');
 return bound;
}
const sameBound=(a,b)=>a===null&&b===null||a!==null&&b!==null&&a.closed===b.closed&&qe(a.v,b.v);
function inequalityCheck(input,spec){const a=inequalityBounds(input,spec.variable||'x'),b=inequalityBounds(spec.answer,spec.variable||'x');return sameBound(a.lo,b.lo)&&sameBound(a.hi,b.hi)?ok():wrong();}
function listInput(input){
 if(Array.isArray(input))return input;
 let s=String(input).trim();
 const pairs={'(':')','{':'}','[':']'};
 if(pairs[s[0]]===s.at(-1)){
  let level=0,whole=true;
  for(let i=0;i<s.length;i++){if('({['.includes(s[i]))level++;if(')}]'.includes(s[i]))level--;if(level===0&&i<s.length-1){whole=false;break;}}
  if(whole)s=s.slice(1,-1);
 }
 let depth=0,start=0,parts=[];
 for(let i=0;i<s.length;i++){
  if('({['.includes(s[i]))depth++;
  if(')}]'.includes(s[i]))depth--;
  if(depth!==0)continue;
  const m=s.slice(i).match(/^(?:,|;|\s+(?:or|and)\s+)/i);
  if(m){parts.push(s.slice(start,i).trim());i+=m[0].length-1;start=i+1;}
 }
 parts.push(s.slice(start).trim());
 return parts.filter(Boolean);
}
function tupleCheck(input,spec){
 const a=listInput(input),b=listInput(spec.answer);
 if(a.length!==b.length)return result('incorrect','Enter '+b.length+' components, in the correct order.');
 const n=a.filter((x,i)=>exactWithin(rationalInput(x),rationalInput(b[i]),spec)).length;
 return n===b.length?ok():n>0?result('partial',n+' of '+b.length+' components are correct.'):wrong();
}
function solutionSetCheck(input,spec){
 const strip=x=>String(x).replace(/^\s*[a-zA-Z]\s*=\s*/,'');
 const a=listInput(input).map(x=>reval(parse(strip(x)))),b=listInput(spec.answer).map(x=>reval(parse(strip(x))));
 const unique=arr=>arr.filter((x,i)=>!arr.slice(0,i).some(y=>req(x,y)));
 const aa=unique(a),bb=unique(b);const found=bb.filter(x=>aa.some(y=>req(x,y))).length;
 if(found===bb.length&&aa.length===bb.length)return ok();
 if(found>0)return result('partial',found+' of '+bb.length+' required solutions found.'+(aa.length>found?' Check for extra incorrect solutions.':' Check for any missing solutions.'));
 return wrong();
}
function textCheck(input,spec){const norm=x=>String(x).trim().toLocaleLowerCase('en-GB').replace(/\s+/g,' ').replace(/[–—]/g,'-');return [spec.answer,...(spec.accepted||[])].map(norm).includes(norm(input))?ok():wrong();}
function bearingCheck(input,spec){const s=normalize(input).replace(/°$/,'').trim();const a=strictNumber(s),b=rationalInput(spec.answer);if(!qe(a,b))return wrong();if(spec.required_form!=='value_only'&&!/^\d{3}$/.test(s))return form('Correct angle. Bearings are written using three figures.');return ok();}
function percentCheck(input,spec){let s=normalize(input);let has=s.endsWith('%');if(has)s=s.slice(0,-1);if(!exactWithin(strictNumber(s),rationalInput(spec.answer),spec))return wrong();if(spec.required_form==='percent'&&spec.unit!=='%'&&!has)return form('Correct value. Add the percentage sign.');return ok();}
function pointSetCheck(input,spec){
 if(!Array.isArray(input)||!Array.isArray(spec.answer))fail('Plot the points on the grid first.');
 const a=input,b=spec.answer;
 const eq=(p,q)=>Array.isArray(p)&&Array.isArray(q)&&p.length===2&&q.length===2&&p.every((v,i)=>exactWithin(rationalInput(v),rationalInput(q[i]),spec));
 const unique=arr=>arr.filter((p,i)=>!arr.slice(0,i).some(q=>eq(p,q)));
 const aa=unique(a),bb=unique(b);
 const good=bb.filter(x=>aa.some(y=>eq(x,y))).length;
 if(good===bb.length&&aa.length===bb.length)return ok();
 if(good>0)return result('partial',good+' of '+bb.length+' points correct.'+(aa.length>good?' Remove incorrect extra points.':' Check for missing points.'));
 return wrong();
}
// Graphical marking consumes mathematical coordinates and values, never screen pixels.
// UI snapping is independent from marking tolerance; by default values are exact.
function distinctPoints(points){
 if(!Array.isArray(points)||points.length>100||points.some(p=>!Array.isArray(p)||p.length!==2))fail('Plot valid points on the grid.');
 return points.map(p=>p.map(rationalInput));
}
function straightLineCheck(input,spec){
 const a=distinctPoints(input),b=distinctPoints(spec.answer);
 if(b.length!==2||b.every(p=>p.every((v,j)=>qe(v,b[0][j]))))return unable('The reference line requires two distinct points.');
 if(a.length!==2||a[1].every((v,j)=>qe(v,a[0][j])))return result('invalid','Choose two distinct points to draw the line.');
 const dx=qs(b[1][0],b[0][0]),dy=qs(b[1][1],b[0][1]);
 const good=a.filter(p=>qe(qm(qs(p[0],b[0][0]),dy),qm(qs(p[1],b[0][1]),dx))).length;
 if(good===2)return ok();
 if(good===1)return result('partial','One point lies on the correct line. Check the other point.');
 return wrong();
}
function chartPointsCheck(input,spec){
 let expected=distinctPoints(spec.answer);const got=distinctPoints(input);
 if(!expected.length)return unable('The diagram needs at least one reference point.');
 if(!got.length)return result('invalid','Plot at least one point before checking.');
 const type=spec.answer_type||spec.type;
 if(type==='scatter_plot')expected=expected.filter((p,i)=>!expected.slice(0,i).some(q=>p.every((v,k)=>qe(v,q[k]))));
 if(type!=='scatter_plot'){
  const repeatX=a=>a.some((p,i)=>a.slice(0,i).some(q=>qe(p[0],q[0])));
  if(repeatX(expected))return unable('A connected graph requires distinct horizontal coordinates.');
  if(repeatX(got))return result('incorrect','Each horizontal value should have only one plotted point.');
 }
 // Match each plotted point to at most one expected point, even with tolerance.
 const same=(p,q)=>p.every((v,i)=>exactWithin(v,q[i],spec)),match=new Array(got.length).fill(-1);
 function augment(i,seen){for(let j=0;j<got.length;j++)if(!seen[j]&&same(got[j],expected[i])){seen[j]=true;if(match[j]===-1||augment(match[j],seen)){match[j]=i;return true}}return false}
 let good=0;for(let i=0;i<expected.length;i++)if(augment(i,new Array(got.length).fill(false)))good++;
 if(good===expected.length&&got.length===expected.length)return ok();
 return result(good?'partial':'incorrect',good+' of '+expected.length+' points correct.'+(got.length>good?' Check for extra or misplaced points.':' Check for missing points.'));
}
function chartValuesCheck(input,spec){
 const a=input,b=spec.answer,type=spec.answer_type||spec.type;
 if(!Array.isArray(b)||!b.length||b.length>100)return unable('This diagram has no valid reference values.');
 if(!Array.isArray(a)||a.length!==b.length)return result('invalid','Complete the diagram values.');
 const blank=v=>v===null||v===undefined||typeof v==='string'&&!v.trim();
 const valid=a.map(v=>blank(v)?null:rationalInput(v)),target=b.map(rationalInput);
 if(valid.every(v=>v===null))return result('invalid','Draw or enter at least one value.');
 if(['bar_chart','histogram','pie_chart'].includes(type)&&valid.some(v=>v!==null&&v.n<0n))return result('incorrect','Heights and sector angles cannot be negative.');
 const full=valid.every(v=>v!==null);
 if(type==='box_plot'&&b.length!==5)return unable('A box plot requires exactly five reference values.');
 if(type==='box_plot'&&full&&valid.some((v,i)=>i>0&&qcmp(v,valid[i-1])<0))return result('incorrect','The minimum, lower quartile, median, upper quartile and maximum must be in order.');
 if(type==='pie_chart'){
  if(!qe(target.reduce(qa,zero()),Q(360n)))return unable('The reference sector angles must add to 360°.');
  if(valid.some(v=>v!==null&&qcmp(v,Q(360n))>0))return result('incorrect','Each sector must be at most 360°.');
 }
 const good=valid.filter((v,i)=>v!==null&&exactWithin(v,target[i],spec)).length;
 if(type==='pie_chart'&&full&&!exactWithin(valid.reduce(qa,zero()),Q(360n),{tolerance:spec.total_tolerance??0})){
  return result(good?'partial':'incorrect',good+' of '+b.length+' sector angles correct. The angles must also total 360°.');
 }
 if(good===b.length)return ok();
 const noun=type==='pie_chart'?'sector angles':type==='box_plot'?'summary values':type==='histogram'?'frequency densities':'bar heights';
 return result(good?'partial':'incorrect',good+' of '+b.length+' '+noun+' correct.'+(full?' Check the remaining values.':' Complete the remaining entries.'));
}
function stemLeafCheck(input,spec){
 if(!Array.isArray(input)||!Array.isArray(spec.answer)||input.length!==spec.answer.length)return result('invalid','Complete each row of the stem-and-leaf diagram.');
 const read=(v)=>{if(Array.isArray(v))return v.map(String);const s=String(v??'').trim();return s?s.split(/[\s,]+/):[];};
 const a=input.map(read),b=spec.answer.map(read);
 if(a.every(r=>!r.length)&&b.some(r=>r.length))return result('invalid','Enter the leaves before checking.');
 if(a.some(row=>row.some(d=>!/^\d$/.test(d))))return result('invalid','Enter single-digit leaves separated by spaces.');
 if(b.some(row=>row.some(d=>!/^\d$/.test(d))||row.some((v,i)=>i>0&&v<row[i-1])))return unable('The reference leaves must be sorted single digits.');
 const same=(x,y)=>x.join(' ')===y.join(' ');
 const good=a.filter((r,i)=>same(r,b[i])).length;
 if(good===b.length)return ok();
 if(a.every((r,i)=>same([...r].sort(),b[i])))return form('All leaves are correct. Put the leaves in ascending order within each row.');
 return result(good?'partial':'incorrect',good+' of '+b.length+' rows correct. Include repeated values and order the leaves.');
}
// Advanced graphical marking. Student canvas interactions provide mathematical values,
// not image pixels. Tolerances are author-configured in mathematical units.
const advancedNum=x=>x!==null&&x!==undefined&&String(x).trim()!==''&&Number.isFinite(Number(x))?Number(x):NaN;
const advancedPoint=p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(advancedNum(v)))?p.map(advancedNum):null;
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const vsub=(p,q)=>[p[0]-q[0],p[1]-q[1]];
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
const dotProduct=(a,b)=>a[0]*b[0]+a[1]*b[1];
const closePoint=(p,q,t)=>dist(p,q)<=t+1e-9;
const numericClose=(p,q,t)=>Math.abs(p-q)<=t+1e-9;
const toleranceFor=(spec,fallback=0)=>{const v=advancedNum(spec.tolerance??fallback);if(!Number.isFinite(v)||v<0)fail('Invalid tolerance.','unable');return v};
const feedbackCount=(good,total,noun)=>good===total?ok():result(good?'partial':'incorrect',good+' of '+total+' '+noun+' correct. Check the remaining entries.');
function axisSetupCheck(input,spec){
 if(!input||typeof input!=='object')return result('invalid','Choose and label both axes first.');
 const normalizeLabel=v=>String(v??'').toLowerCase().trim().replace(/\s+/g,' ').replace(/\s*([()])\s*/g,'$1');
 let good=0,any=false;const details=[];
 for(const name of ['x','y']){
  const ref=spec.answer?.[name],rule=spec.axis_rules?.[name]||{},a=input[name]||{};
  if(!ref)return unable('Each axis needs an authored model.');
  if(Object.values(a).some(v=>String(v??'').trim()))any=true;
  const labels=rule.labels||[ref.label];
  if(labels.map(normalizeLabel).includes(normalizeLabel(a.label)))good++;else details.push(name+'-axis label');
  const min=advancedNum(a.min),max=advancedNum(a.max),tick=advancedNum(a.tick);
  const vals=rule.values||[ref.min,ref.max],lo=Math.min(...vals),hi=Math.max(...vals),width=max-min,intervals=width/tick;
  const valid=Number.isFinite(min)&&Number.isFinite(max)&&Number.isFinite(tick)&&tick>0&&max>min;
  const cover=valid&&min<=lo+1e-8&&max>=hi-1e-8&&(!rule.start_at_zero||numericClose(min,0,1e-8));
  if(cover)good++;else details.push(name+'-axis range');
  const count=intervals>=Number(rule.min_intervals??3)-1e-8&&intervals<=Number(rule.max_intervals??15)+1e-8;
  const nice=!rule.allowed_ticks||rule.allowed_ticks.some(v=>numericClose(tick,Number(v),1e-8));
  const util=(hi-lo)/width;
  if(valid&&numericClose(intervals,Math.round(intervals),1e-8)&&count&&nice&&util>=Number(rule.min_utilisation??.5)-1e-8)good++;else details.push(name+'-axis scale');
 }
 if(!any)return result('invalid','Choose axis labels and enter their scales.');
 const axisResult=good===6?ok():result(good?'partial':'incorrect',good+' of 6 axis requirements correct. Review '+details.join(', ')+'.');
 if(!Array.isArray(spec.answer.points))return axisResult;
 const points=chartPointsCheck(input.points||[],{...spec,answer_type:spec.plot_kind==='line_graph'?'line_graph':'scatter_plot',answer:spec.answer.points});
 if(axisResult.status==='correct'&&points.status==='correct')return ok();
 return result(good>0||points.status==='correct'||points.status==='partial'?'partial':'incorrect',(good===6?'Axes correct. ':axisResult.message+' ')+points.message);
}
function bestFitCheck(input,spec){
 const p=Array.isArray(input)?input.map(advancedPoint):[],ref=Array.isArray(spec.answer)?spec.answer.map(advancedPoint):[];
 if(ref.length!==2||ref.some(x=>!x)||numericClose(ref[0][0],ref[1][0],1e-10))return unable('The reference line needs two different x-values.');
 if(p.length!==2||p.some(x=>!x)||dist(p[0],p[1])<1e-9)return result('invalid','Select two distinct points to draw the line.');
 const dx=p[1][0]-p[0][0];if(Math.abs(dx)<1e-9)return wrong();
 const m=(p[1][1]-p[0][1])/dx,b=p[0][1]-m*p[0][0];
 const mr=(ref[1][1]-ref[0][1])/(ref[1][0]-ref[0][0]),br=ref[0][1]-mr*ref[0][0];
 const anchors=spec.fit_anchors||ref.map(a=>a[0]),tol=toleranceFor(spec,1),span=Number(spec.minimum_span??0);
 if(!Array.isArray(anchors)||anchors.length!==2||anchors.some(x=>!Number.isFinite(advancedNum(x)))||anchors[0]===anchors[1]||!Number.isFinite(span)||span<0)return unable('Invalid line-of-best-fit marking criteria.');
 if(Math.abs(dx)+1e-9<span)return result('invalid','Choose two points farther apart along your line.');
 const good=anchors.filter(x=>numericClose(m*x+b,mr*x+br,tol)).length;
 return good===2?ok():result(good?'partial':'incorrect',good?'The line fits one end of the data well. Adjust its gradient or position.':'Aim for a line that follows the trend through the middle of the data.');
}
function multiSeriesCheck(input,spec){
 const expected=spec.answer;if(!Array.isArray(expected)||!expected.length||!Array.isArray(spec.series)||!spec.series.length||expected.some(r=>!Array.isArray(r)||r.length!==spec.series.length||r.some(v=>!Number.isFinite(advancedNum(v))||Number(v)<0)))return unable('Invalid multi-series reference values.');
 if(!Array.isArray(input)||input.length!==expected.length||input.some((r,i)=>!Array.isArray(r)||r.length!==expected[i].length))return result('invalid','Complete the chart values.');
 const t=toleranceFor(spec),flat=input.flat();if(flat.every(v=>v===null||v===undefined||String(v).trim()===''))return result('invalid','Draw or enter at least one bar.');
 if(flat.some(v=>v!==null&&v!==undefined&&String(v).trim()!==''&&(!Number.isFinite(advancedNum(v))||Number(v)<0)))return result('invalid','Use non-negative numerical bar values.');
 const good=expected.reduce((sum,row,i)=>sum+row.filter((v,j)=>numericClose(advancedNum(input[i][j]),Number(v),t)).length,0);
 return feedbackCount(good,expected.length*spec.series.length,'series values');
}
function backToBackCheck(input,spec){
 const a=input,b=spec.answer;if(!Array.isArray(a)||!Array.isArray(b)||!b.length||a.length!==b.length||b.some(r=>!Array.isArray(r)||r.length!==2)||a.some(r=>!Array.isArray(r)||r.length!==2))return result('invalid','Complete both sides of the stem-and-leaf diagram.');
 const leaves=v=>Array.isArray(v)?v.map(String):String(v??'').trim()?String(v).trim().split(/[\s,]+/):[];
 const actual=a.map(r=>r.map(leaves)),expected=b.map(r=>r.map(leaves));
 if(actual.flat(2).some(v=>!/^\d$/.test(v)))return result('invalid','Use single-digit leaves separated by spaces.');
 if(expected.flat(2).some(v=>!/^\d$/.test(v)))return unable('Invalid reference leaves.');
 if(actual.flat(2).length===0&&expected.flat(2).length)return result('invalid','Enter the leaves first.');
 const same=(x,y)=>x.join(' ')===y.join(' ');let good=0,unordered=0;
 for(let i=0;i<b.length;i++)for(let j=0;j<2;j++){const ar=actual[i][j],br=expected[i][j];if(same(ar,br))good++;if(same([...ar].sort(),[...br].sort()))unordered++}
 if(good===2*b.length)return ok();if(unordered===2*b.length)return form('The leaves are correct. Put the left leaves in descending order and right leaves in ascending order, so the smallest are nearest the stem.');
 return feedbackCount(good,2*b.length,'sides of rows');
}
function polygonCheck(input,spec){
 const expected=Array.isArray(spec.answer)?spec.answer.map(advancedPoint):[],actual=Array.isArray(input)?input.map(advancedPoint):[],t=toleranceFor(spec);
 if(expected.length<3||expected.some(p=>!p))return unable('A reference polygon needs at least three vertices.');
 if(!actual.length)return result('invalid','Plot the transformed vertices in boundary order.');
 if(actual.some(p=>!p))return result('invalid','Use valid coordinates.');
 if(actual.some((p,i)=>actual.slice(0,i).some(q=>closePoint(p,q,t/10))))return wrong();
 if(actual.length===expected.length){
  for(let i=0;i<expected.length;i++)for(const dir of [1,-1])if(actual.every((p,j)=>closePoint(p,expected[(i+dir*j+expected.length)%expected.length],t)))return ok();
 }
 // Partial credit for correctly placed vertices, matched once each.
 const used=new Set();let good=0;
 for(const p of actual){const at=expected.findIndex((q,i)=>!used.has(i)&&closePoint(p,q,t));if(at>=0){used.add(at);good++}}
 if(good===expected.length&&actual.length===expected.length)return form('All vertices are correct. Join them in the correct boundary order.');
 return result(good?'partial':'incorrect',good+' of '+expected.length+' vertices correctly positioned. Check the shape and order.');
}
function primitive(o){
 if(!o||!['point','segment','line','ray','circle'].includes(o.kind))return null;
 const a=advancedPoint(o.a),b=o.kind==='point'?null:advancedPoint(o.b);
 if(!a||o.kind!=='point'&&(!b||dist(a,b)<1e-9))return null;
 return {kind:o.kind,a,b};
}
function primitiveMatches(p,q,t,angleTol){
 if(!p||!q||p.kind!==q.kind)return false;
 if(p.kind==='point')return closePoint(p.a,q.a,t);
 if(p.kind==='circle')return closePoint(p.a,q.a,t)&&numericClose(dist(p.a,p.b),dist(q.a,q.b),t);
 if(p.kind==='segment')return closePoint(p.a,q.a,t)&&closePoint(p.b,q.b,t)||closePoint(p.a,q.b,t)&&closePoint(p.b,q.a,t);
 const u=vsub(p.b,p.a),v=vsub(q.b,q.a),ul=Math.hypot(...u),vl=Math.hypot(...v);
 const sine=Math.abs(cross(u,v))/(ul*vl),nearLine=Math.abs(cross(v,vsub(p.a,q.a)))/vl<=t+1e-9;
 if(sine>Math.sin(angleTol*Math.PI/180)+1e-9||!nearLine)return false;
 if(p.kind==='ray')return closePoint(p.a,q.a,t)&&dotProduct(u,v)>0;
 return true;
}
function constructionCheck(input,spec){
 if(!Array.isArray(input)||!input.length)return result('invalid','Construct the required objects first.');
 const got=input.map(primitive),ref=Array.isArray(spec.answer)?spec.answer.map(primitive):[],t=toleranceFor(spec,.12),angle=Number(spec.angle_tolerance??3);
 if(!ref.length||ref.some(p=>!p)||!Number.isFinite(angle)||angle<0||angle>20)return unable('Invalid construction marking criteria.');
 if(got.some(p=>!p))return result('invalid','Use distinct, valid construction points.');
 const targets=[ref,...(spec.alternatives||[]).map(a=>a.map(primitive))].filter(a=>a.length&&!a.some(p=>!p));
 const countMatch=wanted=>{const matching=new Array(got.length).fill(-1);function augment(i,seen){for(let j=0;j<got.length;j++)if(!seen[j]&&primitiveMatches(got[j],wanted[i],t,angle)){seen[j]=true;if(matching[j]===-1||augment(matching[j],seen)){matching[j]=i;return true}}return false}let good=0;for(let i=0;i<wanted.length;i++)if(augment(i,new Array(got.length).fill(false)))good++;return [good,wanted.length]};
 // A reference solution may use any valid congruent orientation in alternatives.
 const results=targets.map(countMatch),best=results.reduce((a,b)=>b[0]/b[1]>a[0]/a[1]?b:a);
 const complete=results.some(([n,total])=>n===total&&(spec.allow_extra!==false||got.length===total));
 if(!complete)return result(best[0]?'partial':'incorrect',best[0]+' of '+best[1]+' required construction objects correct.');
 const rule=spec.compass_evidence;
 if(rule?.kind==='perpendicular_bisector'){
  const a=advancedPoint(rule.a),b=advancedPoint(rule.b);if(!a||!b||dist(a,b)<=1e-9)return unable('Invalid compass evidence anchors.');
  const circles=got.filter(p=>p.kind==='circle');
  const has=circles.some(p=>closePoint(p.a,a,t)&&circles.some(q=>p!==q&&closePoint(q.a,b,t)&&numericClose(dist(p.a,p.b),dist(q.a,q.b),t)&&dist(p.a,p.b)>dist(a,b)/2+t/2));
  if(!has)return result('partial','The final construction is correct. Include two equal-radius compass circles centred on the endpoints, with radius greater than half the segment.');
 }
 if(rule?.kind==='angle_bisector'){
  const o=advancedPoint(rule.vertex),a=advancedPoint(rule.arm1),b=advancedPoint(rule.arm2);
  if(!o||!a||!b||dist(o,a)<1e-9||dist(o,b)<1e-9)return unable('Invalid angle-bisector compass evidence.');
  const dirs=[vsub(a,o),vsub(b,o)],circles=got.filter(p=>p.kind==='circle'),radius=p=>dist(p.a,p.b);
  const onRay=(q,d)=>dotProduct(vsub(q,o),d)>0&&Math.abs(cross(vsub(q,o),d))/Math.hypot(...d)<=t+1e-9;
  const has=circles.some(start=>closePoint(start.a,o,t)&&circles.some(p=>p!==start&&onRay(p.a,dirs[0])&&numericClose(dist(p.a,o),radius(start),t)&&circles.some(q=>q!==start&&q!==p&&onRay(q.a,dirs[1])&&numericClose(dist(q.a,o),radius(start),t)&&numericClose(radius(p),radius(q),t)&&radius(p)>dist(p.a,q.a)/2+t/2)));
  if(!has)return result('partial','The bisector is correct. Include a circle centred on the angle vertex, then equal-radius circles centred on its two intersections with the arms.');
 }
 return ok();
}

function multiCheck(input,spec){if(!Array.isArray(input))fail('Complete the answer fields.');const fields=spec.parts||[];
 if(!fields.length)fail('This question has no configured parts.','unable');
 const parts=fields.map((f,i)=>check(input[i],f)),good=parts.filter(x=>x.status==='correct').length;
 if(good===fields.length)return result('correct','Correct — all parts!',{parts});
 if(parts.every(x=>x.status==='unable'))return result('unable','Unable to check these parts reliably.',{parts});
 return result(good>0?'partial':'incorrect',good+' of '+fields.length+' parts correct.',{parts});
}
function core(input,spec){
 switch(spec.answer_type||spec.type||'number'){
 case 'number':case 'integer':case 'decimal':case 'rounded':return numberCheck(input,spec);
 case 'fraction':return fractionCheck(input,spec);
 case 'percentage':case 'percent':return percentCheck(input,spec);
 case 'ratio':return ratioCheck(input,spec);
 case 'standard_form':return standardCheck(input,spec);
 case 'surd':return surdCheck(input,spec);
 case 'algebra':return algebraCheck(input,spec);
 case 'equation':return equationCheck(input,spec);
 case 'inequality':case 'number_line':return inequalityCheck(input,spec);
 case 'coordinate':case 'vector':return tupleCheck(input,spec);
 case 'solution_set':return solutionSetCheck(input,spec);
 case 'text':case 'choice':return textCheck(input,spec);
 case 'bearing':return bearingCheck(input,spec);
 case 'coordinate_plot':return pointSetCheck(input,spec);
 case 'straight_line':return straightLineCheck(input,spec);
 case 'axis_setup':return axisSetupCheck(input,spec);
 case 'best_fit_line':return bestFitCheck(input,spec);
 case 'comparative_bar_chart':case 'stacked_bar_chart':return multiSeriesCheck(input,spec);
 case 'back_to_back_stem_leaf':return backToBackCheck(input,spec);
 case 'transformation':return polygonCheck(input,spec);
 case 'construction':return constructionCheck(input,spec);
 case 'scatter_plot':case 'line_graph':case 'frequency_polygon':case 'cumulative_frequency':case 'nonlinear_graph':return chartPointsCheck(input,spec);
 case 'bar_chart':case 'histogram':case 'pie_chart':case 'box_plot':return chartValuesCheck(input,spec);
 case 'stem_leaf':return stemLeafCheck(input,spec);
 case 'multi_part':case 'table':return multiCheck(input,spec);
 default:return unable('This answer type is not implemented yet.');
 }
}
function check(input,spec={}){
 try{
  if(input===null||input===undefined||typeof input==='string'&&!input.trim())return result('invalid','Enter an answer first.');
  if(spec.answer===undefined&&!['multi_part','table'].includes(spec.answer_type||spec.type))return unable('The expected answer has not been configured.');
  const out=core(input,spec);
  if(out.status==='incorrect'&&Array.isArray(spec.misconceptions)){
   for(const m of spec.misconceptions){
    try{const comparison=core(input,{...spec,answer:m.answer,required_form:undefined,subject:undefined,decimal_places:undefined,significant_figures:undefined,misconceptions:undefined});if(comparison.status==='correct'||comparison.status==='form')return result('incorrect',m.feedback);}catch{}
   }
  }
  return out;
 }catch(e){return e instanceof CheckError?result(e.status,e.message):unable('This answer could not be checked reliably. Try a simpler notation or review the solution.');}
}
return Object.freeze({check,normalize});
});
