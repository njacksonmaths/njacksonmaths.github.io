---
layout: skill
title: Expanding a Constant Times a Bracket
skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-a-constant-times-a-bracket
objective: Expand a single bracket by multiplying every term inside it by a positive numerical multiplier, preserving signs and powers.
hero:
  left: 3(2𝑥+4)
  right: 6𝑥+12
  caption: 'Multiply both terms by 3: 3×2𝑥+3×4=6𝑥+12.'
video_id: ''
video_title: Expanding a constant times a bracket
video_plan:
- Review coefficients, terms and constants. Identify the multiplier outside the bracket.
- Use a distributive grid to show why each term inside the bracket is multiplied by the outside number.
- Expand a bracket containing addition, then a bracket containing subtraction.
- Keep the sign attached to its term and multiply the coefficient, including an implicit coefficient of 1.
- Extend to three terms, different variables and powers. The outside number does not change the exponents.
- Check an expansion by substituting a convenient value into both expressions.
examples:
- heading: Multiply both terms
  prompt: Expand 3(𝑥+4).
  steps:
  - 'Multiply the first term: 3×𝑥=3𝑥.'
  - 'Multiply the second term: 3×4=12.'
  - Write the sum of the products.
  answer: 3𝑥+12
  note: Both terms must be multiplied by 3.
- heading: Multiply a coefficient
  prompt: Expand 4(2𝑎+5).
  steps:
  - 'Multiply the coefficient of a: 4×2𝑎=8𝑎.'
  - 'Multiply the constant: 4×5=20.'
  - Combine the products as an expression.
  answer: 8𝑎+20
  note: The variable a stays the same.
- heading: Expand a bracket with subtraction
  prompt: Expand 5(𝑝−3).
  steps:
  - 'Multiply the p term: 5×𝑝=5𝑝.'
  - 'Treat −3 as the second signed term: 5×(−3)=−15.'
  - Write the two products together.
  answer: 5𝑝−15
  note: The negative sign belongs to the constant.
- heading: Keep the sign of an algebraic term
  prompt: Expand 3(−2𝑚+4).
  steps:
  - 'Multiply the signed coefficient: 3×(−2𝑚)=−6𝑚.'
  - 'Multiply the constant: 3×4=12.'
  - Write the expanded expression.
  answer: −6𝑚+12
  note: A positive number multiplied by a negative coefficient gives a negative coefficient.
- heading: Expand every term, including powers
  prompt: Expand 2(3𝑥²−𝑥+5).
  steps:
  - 'Multiply the first term: 2×3𝑥²=6𝑥².'
  - 'Multiply the second term: 2×(−𝑥)=−2𝑥.'
  - 'Multiply the constant: 2×5=10.'
  answer: 6𝑥²−2𝑥+10
  note: Multiply coefficients only; multiplying by a number does not change the power of x.
diagnostic:
- prompt: Expand 4(𝑥+3).
  options:
  - text: 4𝑥+3
    correct: false
    feedback: You multiplied the first term, but the constant also needs multiplying.
  - text: 4𝑥+12
    correct: true
    feedback: Correct. Multiply x and 3 separately by 4.
  - text: 𝑥+12
    correct: false
    feedback: Both terms, including x, need multiplying by 4.
  - text: 7𝑥
    correct: false
    feedback: Unlike terms cannot be collected. Distribute the 4 first.
- prompt: Expand 3(2𝑎−5).
  options:
  - text: 6𝑎+15
    correct: false
    feedback: The product of positive 3 and negative 5 is negative.
  - text: 6𝑎−5
    correct: false
    feedback: Remember to multiply the second term as well.
  - text: 6𝑎−15
    correct: true
    feedback: 'Correct: 3×2𝑎=6𝑎 and 3×(−5)=−15.'
  - text: 5𝑎−15
    correct: false
    feedback: Multiply the coefficient 2 by 3 rather than adding them.
- prompt: Expand 2(4𝑦²+3𝑦−1).
  options:
  - text: 8𝑦²+6𝑦−2
    correct: true
    feedback: 'Correct: multiply each coefficient and constant by 2.'
  - text: 8𝑦⁴+6𝑦−2
    correct: false
    feedback: The power of y does not change when multiplying by 2.
  - text: 8𝑦²+3𝑦−1
    correct: false
    feedback: All three terms must be multiplied by 2.
  - text: 14𝑦²−2
    correct: false
    feedback: Terms in y squared and y are unlike terms; keep them separate.
practice:
- heading: Two terms with addition
  items:
  - prompt: Expand 2(𝑥+6).
    solution: 2×𝑥+2×6=2𝑥+12.
    answer_type: algebra
    answer: 2x+12
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 5(𝑎+3).
    solution: 5×𝑎+5×3=5𝑎+15.
    answer_type: algebra
    answer: 5a+15
    variables:
    - a
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 3(4𝑏+2).
    solution: 3×4𝑏+3×2=12𝑏+6.
    answer_type: algebra
    answer: 12b+6
    variables:
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 7(2𝑝+5).
    solution: 7×2𝑝+7×5=14𝑝+35.
    answer_type: algebra
    answer: 14p+35
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Subtraction and signed terms
  items:
  - prompt: Expand 4(𝑦−3).
    solution: 4×𝑦+4×(−3)=4𝑦−12.
    answer_type: algebra
    answer: 4y-12
    variables:
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 6(2𝑚−5).
    solution: 6×2𝑚+6×(−5)=12𝑚−30.
    answer_type: algebra
    answer: 12m-30
    variables:
    - m
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 3(−4𝑛+7).
    solution: 3×(−4𝑛)+3×7=−12𝑛+21.
    answer_type: algebra
    answer: -12n+21
    variables:
    - n
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 8(2−3𝑞).
    solution: 8×2+8×(−3𝑞)=16−24𝑞.
    answer_type: algebra
    answer: 16-24q
    variables:
    - q
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Several terms, variables and powers
  items:
  - prompt: Expand 4(2𝑎+3𝑏).
    solution: 4×2𝑎+4×3𝑏=8𝑎+12𝑏.
    answer_type: algebra
    answer: 8a+12b
    variables:
    - a
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 5(2𝑥−𝑦+3).
    solution: 5×2𝑥+5×(−𝑦)+5×3=10𝑥−5𝑦+15.
    answer_type: algebra
    answer: 10x-5y+15
    variables:
    - x
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 3(2𝑝²−4𝑝+1).
    solution: 3×2𝑝²+3×(−4𝑝)+3×1=6𝑝²−12𝑝+3.
    answer_type: algebra
    answer: 6p^2-12p+3
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 7(−3𝑟²+2𝑠−4).
    solution: 7×(−3𝑟²)+7×2𝑠+7×(−4)=−21𝑟²+14𝑠−28.
    answer_type: algebra
    answer: -21r^2+14s-28
    variables:
    - r
    - s
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
challenge:
  prompt: (a) Expand 5(2𝑎−3𝑏+4). (b) Which positive integer multiplier makes the expansion of 3𝑥−2 equal to 12𝑥−8? (c) A pupil writes 4(2𝑝−5)=8𝑝−5. Correct the expanded expression and explain the mistake.
  answer_type: multi_part
  parts:
  - label: a) Expanded expression
    answer_type: algebra
    answer: 10a-15b+20
    variables:
    - a
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - label: b) Missing multiplier
    answer_type: integer
    answer: '4'
  - label: c) Corrected expansion
    answer_type: algebra
    answer: 8p-20
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  solution: (a) 5×2𝑎+5×(−3𝑏)+5×4=10𝑎−15𝑏+20. (b) The multiplier is 4 because 4×3=12 and 4×(−2)=−8. (c) 4(2𝑝−5)=8𝑝−20. The pupil multiplied only the first term; the constant −5 also needs multiplying by 4.
related:
- kind: Prerequisite
  title: Coefficients, Terms and Constants
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--coefficients-terms-and-constants
  description: Recognise the signed coefficient and the variable part of each term.
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Use multiplication facts to calculate each product.
- kind: Related skill
  title: Factorising a Common Numerical Factor
  skill_id: skill-algebra--algebraic-notation-and-expressions--factorising-into-a-single-bracket--factorising-a-common-numerical-factor
  description: Reverse expansion by taking out a common numerical factor.
- kind: Related skill
  title: Expanding Brackets with Negative Multipliers
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-brackets-with-negative-multipliers
  description: Distribute a negative outside multiplier across a bracket.
- kind: Next skill
  title: Expanding a Variable Times a Bracket
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-a-variable-times-a-bracket
  description: Distribute an algebraic multiplier across every term.
---
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.ecb-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.ecb-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.ecb-field{display:grid;gap:5px;flex:1;min-width:145px;color:#415b70;font-weight:650;font-size:.85rem}.ecb-field select,.ecb-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.ecb-field input{font-size:1.15rem}.ecb-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.ecb-btn.secondary{background:#fff;color:#1c6b86}.ecb-btn:disabled,.ecb-keyline button:disabled{opacity:.48;cursor:not-allowed}.ecb-btn:focus-visible,.ecb-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.ecb-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.ecb-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.ecb-result .ecb-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.ecb-result[hidden],.ecb-equation[hidden]{display:none!important}.ecb-small{font-size:.85rem;color:#526877;margin:6px 0}.ecb-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.ecb-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.ecb-feedback[data-state=retry]{background:#fff1e3;color:#944511}.ecb-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.ecb-keyline span{display:contents}.ecb-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer;min-width:36px}
.ecb-grid-wrap{overflow-x:auto;margin:13px 0}.ecb-dgrid{border-collapse:separate;border-spacing:5px;width:100%;table-layout:fixed;min-width:270px;color:#173451}.ecb-dgrid th,.ecb-dgrid td{padding:12px 5px;text-align:center;border-radius:7px;border:1px solid #bed3dd;background:white;font-size:clamp(1rem,2.5vw,1.45rem)}.ecb-dgrid th{background:#e3edf4;font-weight:650}.ecb-dgrid th:first-child{width:17%;background:#d6e5ed}.ecb-dgrid td.pending{border-style:dashed;color:#758894;background:#f7fafb}.ecb-dgrid td.done{background:#e4f4eb;color:#175e45;border-color:#a6d2be}.ecb-dgrid th.current,.ecb-dgrid td.current{background:#d9f0e8;border:2px solid #21816d;color:#155d4d}.ecb-grid-detail{font-size:.85rem;color:#486174;margin-top:6px;font-weight:500}.ecb-grid-product{font-weight:700;font-size:1.1em}.ecb-step-label{font-size:.88rem;font-weight:700;color:#416175}.ecb-rule{padding:14px;border-left:4px solid #26816e;background:#edf7f3;border-radius:8px;margin:12px 0}
@media(max-width:560px){.ecb-box{padding:10px}.ecb-controls{align-items:stretch}.ecb-btn{flex:1}.ecb-dgrid th,.ecb-dgrid td{padding:8px 3px}.ecb-grid-detail{font-size:.72rem}}
</style>
<div class="knowledge-text">
<h3>Multiply every term inside the bracket</h3>
<p>Expanding means removing the brackets by multiplying each term inside them by the multiplier outside. The expressions before and after expanding have the same value for every value of the letters.</p>
<div class="ecb-rule"><strong>The distributive law</strong><div class="ecb-equation">𝑘(𝑎+𝑏)=𝑘𝑎+𝑘𝑏</div><p>Here the number k multiplies both terms. For subtraction, 𝑘(𝑎−𝑏)=𝑘𝑎−𝑘𝑏.</p></div>
<h3>Use a distributive grid</h3>
<p>Put the outside multiplier on the left. Put each signed term inside the bracket across the top. Multiply the number on the left by each term to fill the grid.</p>
<div class="ecb-grid-wrap"><table class="ecb-dgrid" aria-label="Distributive grid for three times two x plus four"><thead><tr><th scope="col">×</th><th scope="col">2𝑥</th><th scope="col">4</th></tr></thead><tbody><tr><th scope="row">3</th><td class="done"><div class="ecb-grid-detail">3×2𝑥</div><div class="ecb-grid-product">6𝑥</div></td><td class="done"><div class="ecb-grid-detail">3×4</div><div class="ecb-grid-product">12</div></td></tr></tbody></table></div>
<div class="ecb-equation">3(2𝑥+4)=6𝑥+12</div>
<p>Keep each sign with its term. For example, 4(2𝑥−3) contains the terms 2𝑥 and −3. The products are 8𝑥 and −12, giving 8𝑥−12. A term such as −𝑥 has coefficient −1.</p>
<p>If there are three terms, multiply all three. If a letter has a power, multiply only its coefficient: 3(2𝑥²−5)=6𝑥²−15. The exponent stays the same.</p>
<div class="ecb-box"><h4>Interactive distributive grid</h4><p>Choose a bracket and a positive multiplier, then multiply one term at a time.</p>
<div class="ecb-controls"><label class="ecb-field" for="ecb-preset">Bracket<select id="ecb-preset"><option value="0">x + 4</option><option value="1">2x + 3</option><option value="2">a − 5</option><option value="3">3p − 2</option><option value="4">−2m + 5</option><option value="5">2x + 3y</option><option value="6">2a − b + 4</option><option value="7">2x² − 3x + 1</option></select></label><label class="ecb-field" for="ecb-multiplier">Multiplier<select id="ecb-multiplier"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></label><button class="ecb-btn secondary" type="button" id="ecb-model-reset">Reset model</button></div>
<div id="ecb-expression" class="ecb-equation">3(𝑥+4)</div><p class="ecb-step-label" id="ecb-model-status" role="status"></p><div class="ecb-grid-wrap" id="ecb-model"></div><div id="ecb-result" class="ecb-result" hidden>Expanded expression<div class="ecb-equation" id="ecb-result-expression"></div></div><div class="ecb-controls"><button class="ecb-btn secondary" id="ecb-back" type="button" disabled>Previous step</button><button class="ecb-btn" id="ecb-forward" type="button">Multiply next term</button></div></div>
<h3>Practise expanding brackets</h3><div class="ecb-box"><div class="ecb-controls"><label class="ecb-field" for="ecb-mode">Practice type<select id="ecb-mode"><option value="basic">Two positive terms</option><option value="signed">Subtraction and signed terms</option><option value="multi">Several terms and variables</option><option value="powers">Powers and coefficients</option><option value="all" selected>All questions</option></select></label><button class="ecb-btn secondary" id="ecb-reset" type="button">Reset practice</button></div>
<p class="ecb-small" id="ecb-round" aria-live="polite">Question 1</p><div class="ecb-equation" id="ecb-question" aria-live="polite"></div>
<form id="ecb-answer-form" novalidate><label class="ecb-field" for="ecb-answer">Expanded expression<input id="ecb-answer" type="text" autocomplete="off" spellcheck="false" maxlength="90" placeholder="e.g. 6x+12"></label><div class="ecb-keyline" id="ecb-keys"><span id="ecb-variables"></span><button type="button" data-insert="+">+</button><button type="button" data-insert="−">−</button><button type="button" data-insert="^2" aria-label="Insert squared exponent">²</button><button type="button" data-insert="^3" aria-label="Insert cubed exponent">³</button><button type="button" data-insert="^">^</button></div><div class="ecb-equation" id="ecb-preview" aria-label="Notation preview" hidden></div><p class="ecb-small">Enter the fully expanded expression, using ^ for powers. Equivalent expanded expressions in a different term order are accepted.</p><div class="ecb-controls"><button class="ecb-btn" id="ecb-check" type="submit">Check answer</button><button class="ecb-btn secondary" id="ecb-reveal" type="button">Reveal answer</button><button class="ecb-btn" id="ecb-next" type="button" disabled>Next question</button></div></form><p class="ecb-feedback" id="ecb-feedback" role="status"></p><p class="ecb-small" id="ecb-score" aria-live="polite">First answers correct: 0 / 0</p><p class="ecb-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive grid and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> multiplying only the first term; losing a negative sign; adding coefficients instead of multiplying them; changing the power of a letter; collecting unlike terms.</div><div class="recap" id="prerequisite"><strong>Before you begin:</strong> identify the terms, coefficients and constants in an expression, and recall multiplication facts and the rules for multiplying signed numbers.</div></div>
<script>
/* Page-local algebra notation rendering and preview; original marking data is unchanged. */
(function(){
'use strict';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const supers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-'};
const deitalic=s=>String(s).replace(/[\u{1D434}-\u{1D467}ℎ]/gu,c=>c.normalize('NFKC'));
function normalize(s){return deitalic(s).trim().replace(/[−–—]/g,'-').replace(/[×·∙]/g,'*').replace(/[÷⁄]/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,x=>'^('+Array.from(x,c=>supers[c]).join('')+')');}
function parse(raw){
 const s=normalize(raw);if(!s||s.length>300)throw Error('Incomplete expression');let pos=0,t=[];
 while(pos<s.length){const r=s.slice(pos),m=r.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|^sqrt|^pi|^[A-Za-z]|^(?:<=|>=|[=≡<>+*/^()\-])|^\s+/);if(!m)throw Error('Unreadable notation');let v=m[0];pos+=v.length;if(!v.trim())continue;let k=/^(?:\d|\.)/.test(v)?'n':v==='sqrt'?'sqrt':/^[a-z]/i.test(v)?'v':v;t.push({k,v});if(t.length>220)throw Error('Expression too long');}
 t.push({k:'end'});let i=0,depth=0;const peek=()=>t[i].k,take=k=>{if(peek()!==k)throw Error('Incomplete expression');return t[i++];};
 function relation(){let a=expr();while(['=','≡','<','>','<=','>='].includes(peek()))a={k:take(peek()).k,a,b:expr()};return a;}
 function expr(){let a=term();while(['+','-'].includes(peek()))a={k:take(peek()).k,a,b:term()};return a;}
 function term(){let a=unary();while(true){let k=peek();if(k==='*'||k==='/'){take(k);a={k,a,b:unary(),explicit:true};}else if(['n','v','sqrt','('].includes(k)){if(a.k==='n'&&k==='n')throw Error('Separate numbers');a={k:'*',a,b:unary(),explicit:false};}else return a;}}
 function unary(){if(++depth>60)throw Error('Too many operations');let a;if(peek()==='-'||peek()==='+'){let op=take(peek()).k;a={k:op==='-'?'neg':'pos',a:unary()};}else a=power();depth--;return a;}
 function power(){let a=atom();if(peek()==='^'){take('^');a={k:'^',a,b:unary()};}return a;}
 function atom(){let k=peek();if(k==='n'||k==='v')return take(k);if(k==='('){take('(');let a=expr();take(')');return {k:'group',a};}if(k==='sqrt'){take('sqrt');return {k:'sqrt',a:atom()};}throw Error('Incomplete expression');}
 const a=relation();take('end');return a;
}
const row=(...p)=>'<mrow>'+p.join('')+'</mrow>',op=s=>'<mo>'+escape(s)+'</mo>',unGroup=a=>a.k==='group'?a.a:a;
function render(a){
 switch(a.k){
 case 'n':return '<mn>'+escape(a.v)+'</mn>';
 case 'v':return '<mi>'+escape(a.v==='pi'?'π':a.v)+'</mi>';
 case 'group':return row(op('('),render(a.a),op(')'));
 case 'sqrt':return '<msqrt>'+render(unGroup(a.a))+'</msqrt>';
 case 'neg':case 'pos':return row(op(a.k==='neg'?'−':'+'),render(a.a));
 case '/':return '<mfrac>'+render(unGroup(a.a))+render(unGroup(a.b))+'</mfrac>';
 case '^':return '<msup>'+render(a.a)+render(unGroup(a.b))+'</msup>';
 case '*':return row(render(a.a),op(a.explicit?'×':'\u2062'),render(a.b));
 default:return row(render(a.a),op({'-':'−','<=':'≤','>=':'≥'}[a.k]||a.k),render(a.b));
 }
}
function math(raw){const s=String(raw);return '<math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="'+escape(s)+'">'+render(parse(s))+'</math>';}
function staticMath(raw){
 const value=String(raw),encoded=encodeURIComponent(value).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
 return '<math class=nj-algebra-math data-nj-expression='+encoded+'>'+render(parse(value))+'</math>';
}
// In Jekyll, display fields may be inserted as HTML or escaped as text,
// and skill.js uses textContent for diagnostic feedback. Repair the latter
// by decoding only our expression attribute and re-rendering the parsed AST.
// Never insert the original HTML as executable markup.
const displayToken=/<math\s+class=(?:"nj-algebra-math"|'nj-algebra-math'|nj-algebra-math)\s+data-nj-expression=(?:"([A-Za-z0-9%._~+-]+)"|'([A-Za-z0-9%._~+-]+)'|([A-Za-z0-9%._~+-]+))\s*>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧|([0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*[\u{1D434}-\u{1D467}ℎ⁄⁰¹²³⁴⁵⁶⁷⁸⁹][0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*(?<!\.))/gu;
function formatText(value){
 const s=String(value);let last=0,out='';
 for(const m of s.matchAll(displayToken)){
  out+=escape(s.slice(last,m.index));let raw=m[4]??(m[5]===undefined?undefined:deitalic(m[5]));
  try{if(raw===undefined)raw=decodeURIComponent(m[1]??m[2]??m[3]);out+=math(raw);}
  catch{out+=escape(m[5]??raw??m[0]);}
  last=m.index+m[0].length;
 }
 return out+escape(s.slice(last));
}
const api={parse,math,staticMath,formatText,normalize};
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
if((window.NJAlgebraInput?.pageDisplayRevision||0)>=2)return;
const existing=window.NJAlgebraInput;
api.pageDisplayRevision=2;window.NJAlgebraInput=api;
const installed=new WeakMap();
function attach(input,spec,control){
 if(installed.has(input))return;
 const preview=document.createElement('div');preview.className='nj-algebra-preview';preview.hidden=true;preview.setAttribute('aria-label','Notation preview');
 const update=()=>{const value=input.value.trim();if(!value){preview.hidden=true;preview.replaceChildren();return;}preview.hidden=false;try{const mixed=spec.answer_type==='fraction'&&normalize(value).match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/);preview.innerHTML='<span class="nj-preview-label">As written</span>'+(mixed?math(mixed[1])+' '+math(mixed[2]+'/'+mixed[3]):math(value));preview.dataset.valid='true';}catch{preview.textContent='Keep typing to complete the notation.';preview.dataset.valid='false';}};
 const buttons=control.querySelector('.math-keys');if(buttons){
  const vars=spec.answer_type==='fraction'?[]:Array.isArray(spec.variables)?spec.variables.filter(v=>/^[a-zA-Z]$/.test(v)):['x','y'];
  const existing=Array.from(buttons.querySelectorAll('.math-key'));for(const b of existing)if(['x','y','='].includes(b.textContent)&&(b.textContent!=='='||spec.answer_type==='algebra'))b.remove();
  for(const token of [...new Set((spec.answer_type==='fraction'?['.','/','−']:[...vars,'+','÷']))].reverse()){
   if(Array.from(buttons.querySelectorAll('.math-key')).some(b=>b.textContent===token))continue;
   const b=document.createElement('button');b.type='button';b.className='math-key';b.textContent=token;b.setAttribute('aria-label','Insert '+token);
   b.addEventListener('click',()=>{input.setRangeText(token,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));});buttons.prepend(b);
  }
  buttons.after(preview);
 }else control.append(preview);
 installed.set(input,update);input.addEventListener('input',update);update();
}
function scan(fractionOnly=false){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  const forms=spec.answer_type==='multi_part'?(spec.parts||[]).map((p,i)=>[p,card.querySelectorAll('.multi-row')[i]]):[[spec,card]];
  for(const [p,root] of forms){if(!root||!(fractionOnly?['fraction']:['algebra','equation','inequality','fraction']).includes(p.answer_type))continue;const input=root.querySelector('.answer-control input[type=text]');if(input)attach(input,p,input.closest('.answer-control'));}
 }
 if(!fractionOnly)for(const node of document.querySelectorAll('[data-nj-algebra-preview]')){const input=node.querySelector('input[type=text]');if(input)attach(input,{answer_type:'algebra',variables:(node.dataset.variables||'xy').split('')},node);}
}
const skip='script,style,math,textarea,input,pre,code,select,option,noscript,svg,[contenteditable]';
function upgrade(root){
 if(!root||!document.createTreeWalker)return;
 function convert(t){
  if(t.parentElement?.closest(skip))return;
  const value=t.nodeValue||'';
  if(![...value.matchAll(displayToken)].length)return;
  const wrapper=document.createElement('span');
  wrapper.innerHTML=formatText(value);
  t.replaceWith(...wrapper.childNodes);
 }
 if(root.nodeType===3){convert(root);return;}
 if(root.nodeType===1&&root.closest(skip))return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(tw.nextNode())nodes.push(tw.currentNode);
 for(const t of nodes)convert(t);
}
const delegate=existing&&typeof existing.scan==='function'&&typeof existing.refresh==='function';
function scanAll(){if(delegate){existing.scan();scan(true);}else scan();}
function setup(){
 if(!document.getElementById('nj-algebra-input-styles')){
  const css=document.createElement('style');css.id='nj-algebra-input-styles';css.textContent='.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.22}.nj-algebra-preview{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#f5f9fb;border:1px solid #c9dce4;border-radius:7px;color:#23445e;padding:8px;min-height:34px;overflow:auto;margin-top:5px}.nj-algebra-preview[hidden]{display:none!important}.nj-preview-label{font-size:.75rem;color:#526877;font-weight:650}.nj-algebra-preview math{font-size:1.35em}.nj-algebra-preview[data-valid=false]{color:#795617;font-size:.82rem}';document.head.append(css);
 }
 scanAll();upgrade(document.body);
 if(typeof MutationObserver==='function'){
  const ob=new MutationObserver(records=>{let need=false;for(const r of records){
   if(r.type==='characterData'){upgrade(r.target);continue;}
   for(const node of r.addedNodes){upgrade(node);if(node.nodeType===1&&(node.matches?.('.answer-control,.question,[data-nj-algebra-preview]')||node.querySelector?.('.answer-control,[data-nj-algebra-preview]')))need=true;}
  }if(need)scanAll();});ob.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
 document.addEventListener('click',e=>{if(e.target.closest?.('#reset,[data-algebra-clear]'))queueMicrotask(()=>{for(const input of document.querySelectorAll('input[type=text]'))api.refresh(input);});});
}
api.scan=scanAll;api.refresh=input=>{const own=installed.get(input);if(own)own();else if(delegate)existing.refresh(input);};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>

<script>
(function(){
'use strict';
const T=(c,v='')=>({c,v});
const presets=[
 {name:'x + 4',k:3,terms:[T(1,'x'),T(4)]},
 {name:'2x + 3',k:4,terms:[T(2,'x'),T(3)]},
 {name:'a − 5',k:5,terms:[T(1,'a'),T(-5)]},
 {name:'3p − 2',k:3,terms:[T(3,'p'),T(-2)]},
 {name:'−2m + 5',k:4,terms:[T(-2,'m'),T(5)]},
 {name:'2x + 3y',k:2,terms:[T(2,'x'),T(3,'y')]},
 {name:'2a − b + 4',k:3,terms:[T(2,'a'),T(-1,'b'),T(4)]},
 {name:'2x² − 3x + 1',k:2,terms:[T(2,'x^2'),T(-3,'x'),T(1)]}
];
function term(t){const abs=Math.abs(t.c);return (t.c<0?'-':'')+(t.v?(abs===1?'':abs)+t.v:String(abs));}
function expression(terms){return terms.map((t,i)=>(i&&t.c>0?'+':'')+term(t)).join('');}
function plan(k,terms){
 const inside=expression(terms),source=k+'('+inside+')';
 const products=terms.map(t=>{const out=T(k*t.c,t.v);return {input:term(t),calculation:k+'*'+(t.c<0?'('+term(t)+')':term(t)),product:term(out),out};});
 return {k,source,products,answer:expression(products.map(t=>t.out))};
}
const rawBanks={
basic:[[2,[1,'x'],[3]],[3,[1,'a'],[5]],[4,[1,'b'],[2]],[5,[1,'p'],[6]],[6,[2,'q'],[3]],[7,[3,'r'],[2]],[2,[5,'m'],[4]],[8,[2,'n'],[1]],[3,[6,'y'],[5]],[4,[3,'t'],[7]],[9,[1,'s'],[4]],[5,[4,'w'],[8]]],
signed:[[2,[1,'x'],[-7]],[3,[2,'a'],[-4]],[4,[-1,'b'],[6]],[5,[3,'p'],[-2]],[6,[-2,'q'],[5]],[7,[2,'r'],[-3]],[8,[1,'m'],[-5]],[3,[-4,'n'],[-2]],[4,[5],[-2,'y']],[9,[3,'t'],[-1]],[2,[-6,'s'],[7]],[5,[-1,'w'],[-4]]],
multi:[[2,[1,'x'],[3,'y']],[3,[2,'a'],[-1,'b']],[4,[3,'p'],[2,'q'],[5]],[5,[2,'m'],[-3,'n'],[1]],[6,[1,'r'],[1,'s'],[-4]],[7,[-2,'u'],[3,'v'],[2]],[8,[2,'a'],[-1,'c'],[-1]],[3,[1,'p'],[2,'q'],[-3,'r']],[4,[-3,'x'],[-2,'y'],[4]],[9,[2,'m'],[3,'n']],[2,[5],[-4,'b'],[3,'c']],[5,[1,'a'],[-1,'b'],[-1,'c']]],
powers:[[2,[3,'x^2'],[4]],[3,[2,'a^2'],[-1,'a']],[4,[1,'b^2'],[-3]],[5,[-2,'p^2'],[1,'p'],[2]],[6,[3,'q^2'],[-2,'q'],[1]],[7,[1,'r^3'],[-1,'r^2']],[8,[2,'m^2'],[-3,'n']],[3,[4,'x^3'],[-2,'x'],[-1]],[4,[-1,'y^2'],[2,'y'],[-6]],[9,[2,'t^2'],[5]],[10,[-3,'s^2'],[4,'u'],[-2]],[12,[1,'w^3'],[-2,'w^2'],[3]]]
};
function questions(mode='all'){
 return Object.entries(rawBanks).flatMap(([g,rows])=>rows.map(([k,...ts],i)=>{const terms=ts.map(([c,v=''])=>T(c,v)),p=plan(k,terms),variables=[...new Set(terms.flatMap(t=>t.v.match(/[a-z]/g)||[]))].sort();return {id:g+i,group:g,terms,k,source:p.source,answer:p.answer,spec:{answer_type:'algebra',answer:p.answer,variables,required_form:'expanded_and_collected'},why:p.products.map(t=>'⟦'+t.calculation+'='+t.product+'⟧').join('; ')+'. So ⟦'+p.source+'='+p.answer+'⟧.'};})).filter(q=>mode==='all'||q.group===mode);
}
// The shared engine treats a leading signed coefficient as two numeric
// factors. For this skill only, verify an otherwise equivalent expression
// consisting of distinct, conventionally written signed monomials.
function conventional(value,engine){
 const s=engine.normalize(String(value)).replace(/\^\(\s*(\d+)\s*\)/g,'^$1');
 const re=/([+-]?)\s*(?:(\d+(?:\.\d+)?)\s*(?:\*\s*)?([a-zA-Z])(?:\s*\^\s*(\d+))?|([a-zA-Z])(?:\s*\^\s*(\d+))?|(\d+(?:\.\d+)?))\s*/gy;
 const seen=new Set();let at=0;
 while(at<s.length){re.lastIndex=at;const m=re.exec(s);if(!m||(at>0&&!m[1]))return false;const key=m[3]||m[5]? (m[3]||m[5])+'^'+(m[4]||m[6]||'1'):'constant';if(seen.has(key)||Number(m[2]??m[7]??1)===0)return false;seen.add(key);at=re.lastIndex;}
 return seen.size>0;
}
function mark(value,spec,engine){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.required_form==='expanded_and_collected')){
  if(!Array.isArray(value))return {status:'invalid',message:'Complete the answer fields.'};
  const parts=spec.parts.map((p,i)=>mark(value[i],p,engine)),good=parts.filter(p=>p.status==='correct').length;
  return {status:good===parts.length?'correct':good?'partial':'incorrect',message:good===parts.length?'Correct — all parts!':good+' of '+parts.length+' parts correct.',parts};
 }
 const r=engine.check(value,spec);
 if(spec?.answer_type==='algebra'&&spec.required_form==='expanded_and_collected'&&r.status==='form'&&conventional(value,engine)&&engine.check(value,{...spec,required_form:undefined}).status==='correct')return {status:'correct',message:'Correct!'};
 return r;
}
function grade(q,value,engine){
 if(!String(value??'').trim())return {state:'empty',message:'Enter your expanded expression first.'};
 if(!engine)return {state:'empty',message:'Answer checking did not load. Reveal the answer instead.'};
 const r=mark(value,q.spec,engine);
 return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?r.message:'Not quite. Multiply every signed term by the outside number. Keep variables and powers unchanged.'};
}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,plan,questions,grade,mark,expression};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('ecb-'+id),math=s=>window.NJAlgebraInput.math(String(s)),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){
 const preset=by('preset');if(!preset)return;
 if(window.NJAnswers&&!window.NJAnswers.constantExpansionForm){const base=window.NJAnswers;window.NJAnswers=Object.freeze({...base,constantExpansionForm:true,check:(v,s)=>mark(v,s,base)});}
 if(!window.NJAlgebraInput){by('model-status').textContent='Reload to use the notation renderer.';return;}
 const multiplier=by('multiplier'),model=by('model'),forward=by('forward'),back=by('back');let stage=0,selected=presets[0],p;
 function cell(tag,cls,expr,scope){const n=el(tag,cls);if(scope)n.setAttribute('scope',scope);n.innerHTML=math(expr);return n;}
 function draw(){
  p=plan(+multiplier.value,selected.terms);
  const count=p.products.length;stage=Math.max(0,Math.min(stage,count));by('expression').innerHTML=math(p.source);
  const table=el('table','ecb-dgrid'),thead=el('thead'),row=el('tr'),tbody=el('tbody'),row2=el('tr');table.setAttribute('aria-label','Distributive multiplication grid');const cross=el('th','','×');cross.setAttribute('scope','col');row.append(cross);row2.append(cell('th','',p.k,'row'));
  p.products.forEach((prod,i)=>{const active=stage===i+1,done=stage>i;row.append(cell('th',active?'current':'',prod.input,'col'));const td=el('td',active?'current':done?'done':'pending');if(done){const detail=el('div','ecb-grid-detail'),product=el('div','ecb-grid-product');detail.innerHTML=math(prod.calculation);product.innerHTML=math(prod.product);td.append(detail,product);}else{td.textContent='?';td.setAttribute('aria-label','Product not yet revealed');}row2.append(td);});
  thead.append(row);tbody.append(row2);table.append(thead,tbody);model.replaceChildren(table);
  const done=stage===count;by('result').hidden=!done;by('result-expression').innerHTML=done?math(p.source+'='+p.answer):'';
  by('model-status').textContent=stage===0?'Ready: identify the '+count+' signed terms.':done?'All '+count+' terms multiplied. Write the sum of the products.':'Term '+stage+' of '+count+' multiplied. ';
  back.disabled=stage===0;forward.disabled=done;forward.textContent=done?'Expansion complete':'Multiply next term';
 }
 function reset(){selected=presets[+preset.value];multiplier.value=String(selected.k);stage=0;draw();}
 preset.addEventListener('change',reset);multiplier.addEventListener('change',()=>{stage=0;draw();});forward.addEventListener('click',()=>{stage++;draw();});back.addEventListener('click',()=>{stage--;draw();});by('model-reset').addEventListener('click',reset);reset();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),status=by('feedback');let pool,i,q,attempted,finished,score,n;
 function updatePreview(){const node=by('preview'),v=input.value.trim();if(!v){node.hidden=true;node.replaceChildren();return;}node.hidden=false;try{node.innerHTML=math(v);}catch{node.textContent='Finish entering the expression.';}}
 function say(text,state=''){status.innerHTML=fmt(text);status.dataset.state=state;}
 function stats(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+score+' / '+n;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function item(){q=pool[i];by('question').innerHTML=math(q.source);const vars=by('variables');vars.replaceChildren();for(const v of q.spec.variables){const b=el('button','',v);b.type='button';b.dataset.insert=v;b.setAttribute('aria-label','Insert '+v);vars.append(b);}input.value='';updatePreview();attempted=finished=false;next.disabled=true;freeze(false);say('');stats();}
 function start(){pool=shuffle(questions(mode.value));i=0;score=n=0;item();}
 function record(correct){if(!attempted){n++;score+=correct?1:0;attempted=true;}next.disabled=false;stats();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(q,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{updatePreview();if(!finished)say('');});by('keys').addEventListener('click',e=>{const b=e.target.closest('[data-insert]');if(b&&!b.disabled)insert(b.dataset.insert);});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);input.value=q.answer;updatePreview();say(q.why);finished=true;freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const prev=q.id;pool=shuffle(questions(mode.value));if(pool[0].id===prev)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;item();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
