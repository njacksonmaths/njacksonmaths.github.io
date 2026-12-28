---
layout: skill
title: Collecting Positive Like Terms
skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-positive-like-terms
objective: Simplify sums of like terms with positive whole-number coefficients by adding their coefficients and leaving the variable part unchanged.
hero:
  left: 3𝑥+2𝑥
  right: 5𝑥
  caption: Add the coefficients; keep the same variable.
video_id: ''
video_title: Collecting positive like terms
video_plan:
- Recap like terms and the meaning of a coefficient. Represent 3𝑥+2𝑥 using equal variable tiles.
- 'Add the numerical coefficients and keep the letter unchanged: 3𝑥+2𝑥=5𝑥.'
- Interpret an unwritten coefficient as 1, so 𝑎+4𝑎=5𝑎.
- Group terms containing different letters before collecting; never add unlike terms together.
- Collect constants separately and simplify expressions containing two letters and numbers.
- 'Spot common mistakes: multiplying coefficients, adding powers, deleting an unmatched term and stopping before all like terms have been collected.'
examples:
- heading: Add the coefficients
  prompt: Simplify 3𝑥+5𝑥.
  steps:
  - Both terms contain the same letter 𝑥.
  - 'Add the coefficients: 3+5=8.'
  - Keep the variable part 𝑥.
  answer: 8𝑥
  note: The result is eight lots of x, not eight plus x.
- heading: A coefficient of 1
  prompt: Simplify 𝑎+6𝑎+2𝑎.
  steps:
  - The first term 𝑎 has an implied coefficient of 1.
  - 'Add the coefficients: 1+6+2=9.'
  - Keep the letter 𝑎.
  answer: 9𝑎
  note: A letter on its own represents one lot of that variable.
- heading: Collect different groups
  prompt: Simplify 4𝑝+3𝑞+2𝑝+𝑞.
  steps:
  - 'Group terms with matching letters: 4𝑝+2𝑝+3𝑞+𝑞.'
  - 'Collect the p terms: 4𝑝+2𝑝=6𝑝.'
  - 'Collect the q terms: 3𝑞+𝑞=4𝑞.'
  answer: 6𝑝+4𝑞
  note: Do not combine the p and q terms; they have different variable parts.
- heading: Numbers belong in their own group
  prompt: Simplify 5+3𝑚+2+4𝑚+𝑛.
  steps:
  - 'The m terms combine: 3𝑚+4𝑚=7𝑚.'
  - There is only one n term, so keep 𝑛.
  - 'Collect the constants: 5+2=7.'
  answer: 7𝑚+𝑛+7
  note: You can write the groups in any order. They represent the same sum.
diagnostic:
- prompt: What is 4𝑥+3𝑥 simplified?
  options:
  - text: 12𝑥
    correct: false
    feedback: The coefficients should be added, not multiplied.
  - text: 7𝑥²
    correct: false
    feedback: Addition of like terms does not change the power of the variable.
  - text: 7𝑥
    correct: true
    feedback: Correct. Four lots and three lots of x make seven lots of x.
  - text: 7+𝑥
    correct: false
    feedback: The number 7 multiplies x; it is not a separate constant.
- prompt: Simplify 𝑎+5𝑎+3𝑏.
  options:
  - text: 8𝑎𝑏
    correct: false
    feedback: Unlike letters cannot be combined. Also, the first a has coefficient 1.
  - text: 5𝑎+3𝑏
    correct: false
    feedback: Remember that a lone a represents one lot of a.
  - text: 9𝑎
    correct: false
    feedback: The b term cannot become an a term.
  - text: 6𝑎+3𝑏
    correct: true
    feedback: Correct. Add the a coefficients and keep the b term.
- prompt: Which expression is fully simplified and equivalent to 3𝑚+4+2𝑚+5?
  options:
  - text: 5𝑚+9
    correct: true
    feedback: Correct. The coefficients add to 5 and the constants add to 9.
  - text: 14𝑚
    correct: false
    feedback: Constants do not contain m; keep them separate.
  - text: 3𝑚+2𝑚+9
    correct: false
    feedback: This is equivalent, but the m terms can still be collected.
  - text: 5𝑚+4+5
    correct: false
    feedback: The m terms are collected, but the constants still need adding.
practice:
- heading: Add coefficients of one variable
  items:
  - prompt: Simplify 2𝑥+6𝑥.
    solution: 'Add the coefficients: 2+6=8. Keep 𝑥, giving 8𝑥.'
    answer_type: algebra
    answer: 8x
    variables:
    - x
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 7𝑎+5𝑎.
    solution: 7+5=12, so the result is 12𝑎.
    answer_type: algebra
    answer: 12a
    variables:
    - a
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 𝑏+4𝑏.
    solution: The first coefficient is 1. 1+4=5, so 𝑏+4𝑏=5𝑏.
    answer_type: algebra
    answer: 5b
    variables:
    - b
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 3𝑛+𝑛+8𝑛.
    solution: 3+1+8=12. The result is 12𝑛.
    answer_type: algebra
    answer: 12n
    variables:
    - n
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
- heading: Group two or more different letters
  items:
  - prompt: Simplify 3𝑥+2𝑦+4𝑥.
    solution: Collect 3𝑥+4𝑥=7𝑥. Keep 2𝑦, giving 7𝑥+2𝑦.
    answer_type: algebra
    answer: 7x+2y
    variables:
    - x
    - y
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 5𝑝+𝑞+2𝑝+3𝑞.
    solution: 5𝑝+2𝑝=7𝑝 and 𝑞+3𝑞=4𝑞, giving 7𝑝+4𝑞.
    answer_type: algebra
    answer: 7p+4q
    variables:
    - p
    - q
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 2𝑎+6𝑏+3𝑐+5𝑎+𝑏.
    solution: 'Collect 2𝑎+5𝑎=7𝑎 and 6𝑏+𝑏=7𝑏. Keep 3𝑐. Answer: 7𝑎+7𝑏+3𝑐.'
    answer_type: algebra
    answer: 7a+7b+3c
    variables:
    - a
    - b
    - c
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 2𝑚+4𝑛+3𝑝 as far as possible.
    solution: The letters are all different, so no like terms can be collected. The expression is already simplified.
    answer_type: algebra
    answer: 2m+4n+3p
    variables:
    - m
    - n
    - p
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
- heading: Collect constants as well as variable terms
  items:
  - prompt: Simplify 2𝑥+3+5𝑥+4.
    solution: 'The x coefficients add to 7; the constants add to 7. Answer: 7𝑥+7.'
    answer_type: algebra
    answer: 7x+7
    variables:
    - x
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 6+4𝑟+2+5𝑠+𝑟.
    solution: 4𝑟+𝑟=5𝑟 and 6+2=8. Keep 5𝑠, giving 5𝑟+5𝑠+8.
    answer_type: algebra
    answer: 5r+5s+8
    variables:
    - r
    - s
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 𝑎+2𝑏+3+𝑎+5𝑏+4.
    solution: 'The groups produce 2𝑎, 7𝑏 and 7. Answer: 2𝑎+7𝑏+7.'
    answer_type: algebra
    answer: 2a+7b+7
    variables:
    - a
    - b
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - prompt: Simplify 5𝑚+3𝑛+2+4𝑚+𝑛+6𝑚+7.
    solution: '5+4+6=15 m terms, 3+1=4 n terms and 2+7=9 constants. Answer: 15𝑚+4𝑛+9.'
    answer_type: algebra
    answer: 15m+4n+9
    variables:
    - m
    - n
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
challenge:
  prompt: Consider the expression 2𝑎+3𝑏+4+𝑎+2𝑏+5. (a) Write the fully simplified expression. (b) Fill the missing term so that 4𝑝+𝑞+2𝑝 plus your term gives 6𝑝+5𝑞. (c) A rectangle has two sides each of length 3𝑥+2
    cm and two sides each of length 𝑥+4 cm. Write its perimeter as a fully simplified expression in cm. Explain why the letters and numbers are collected separately.
  answer_type: multi_part
  parts:
  - label: a) Simplified expression
    answer_type: algebra
    answer: 3a+5b+9
    variables:
    - a
    - b
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - label: b) Missing term
    answer_type: algebra
    answer: 4q
    variables:
    - q
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  - label: c) Perimeter in cm
    answer_type: algebra
    answer: 8x+12
    variables:
    - x
    required_form: simplified
    input_hint: Enter the fully simplified expression. Add coefficients of like terms. Use letters and +; terms may be in any order.
  solution: '(a) Collect the a terms to get 3𝑎, the b terms to get 5𝑏 and the constants to get 9. Answer: 3𝑎+5𝑏+9. (b) The p terms already add to 6𝑝. One lot of q needs four more lots to make 5𝑞, so the missing term is 4𝑞. (c) Add the four side lengths:
    3𝑥+2+𝑥+4+3𝑥+2+𝑥+4. The x coefficients total 8 and the constants total 12. Perimeter: 8𝑥+12 cm.'
related:
- kind: Prerequisite
  title: Identifying Like and Unlike Terms
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--identifying-like-and-unlike-terms
  description: Recognise the terms that can be combined.
- kind: Prerequisite
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Add numerical coefficients accurately.
- kind: Next skill
  title: Collecting Signed Like Terms
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-signed-like-terms
  description: Extend the same reasoning to negative coefficients and subtraction.
- kind: Related skill
  title: Collecting Terms with Powers and Multiple Variables
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-terms-with-powers-and-multiple-variables
  description: Collect terms by their full variable structure.
- kind: Related skill
  title: Collecting Like Surds
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--collecting-like-surds
  description: Combine coefficients of matching radicals.
---
<style>
.nj-safe-fraction{display:inline-flex;vertical-align:middle;flex-direction:column;align-items:stretch;justify-content:center;text-align:center;line-height:1.1;font-family:"Cambria Math","STIX Two Math",math,serif;margin:0 .12em}
.nj-safe-fraction>span:first-child{border-bottom:1px solid currentColor;padding:0 .16em .08em}
.nj-safe-fraction>span:last-child{padding:.08em .16em 0}
</style>

<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.cpl-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.cpl-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.cpl-field{display:grid;gap:5px;flex:1;min-width:150px;color:#415b70;font-weight:650;font-size:.85rem}.cpl-field select,.cpl-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.cpl-field input{font-size:1.15rem}.cpl-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.cpl-btn.secondary{background:#fff;color:#1c6b86}.cpl-btn:disabled,.cpl-keyline button:disabled{opacity:.48;cursor:not-allowed}.cpl-btn:focus-visible,.cpl-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.cpl-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.cpl-model-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:10px;margin:12px 0}.cpl-model-card{border:1px solid #c6dce0;border-top:4px solid var(--tile-border);background:#fff;padding:12px;border-radius:10px;min-width:0}.cpl-model-heading{font-weight:700;color:#254356;margin:0 0 7px;font-size:1.05rem}.cpl-tiles{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.cpl-tile{display:inline-flex;align-items:center;justify-content:center;min-width:31px;height:33px;border:1px solid var(--tile-border);border-radius:5px;background:var(--tile-bg);color:var(--tile-ink);font-weight:700;font-size:1.1rem;box-sizing:border-box}.cpl-tile.constant{min-width:25px;height:25px;font-size:.9rem}.cpl-model-card.v0,.cpl-tile.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.cpl-model-card.v1,.cpl-tile.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.cpl-model-card.v2,.cpl-tile.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.cpl-model-card.constant,.cpl-tile.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.cpl-group-expression{font-size:1.2rem;color:#23445e;margin:8px 0}.cpl-combined{margin:10px 0 0;padding-top:8px;border-top:1px solid #d6e4e9;font-size:1.35rem;color:#07584f;font-weight:700}.cpl-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.cpl-result .cpl-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.cpl-result[hidden]{display:none!important}.cpl-small{font-size:.85rem;color:#526877;margin:6px 0}.cpl-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.cpl-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.cpl-feedback[data-state=retry]{background:#fff1e3;color:#944511}.cpl-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.cpl-keyline span{display:contents}.cpl-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer}.cpl-table{border-collapse:collapse;width:100%;margin:10px 0}.cpl-table th,.cpl-table td{border:1px solid #cedee6;text-align:center;padding:10px}.cpl-table th{background:#edf5fa;color:#23445e}.cpl-table td{background:white}.cpl-table math{font-size:1.13em}.cpl-step-label{font-size:.88rem;font-weight:700;color:#416175}.cpl-model-card .cpl-tiles:not(:first-of-type){border-top:1px dashed #d5e1e5;padding-top:5px}
@media(max-width:560px){.cpl-box{padding:10px}.cpl-controls{align-items:stretch}.cpl-btn{flex:1}.cpl-model-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cpl-tile{min-width:27px;height:29px}.cpl-table th,.cpl-table td{padding:6px;font-size:.83rem}}
</style>
<div class="knowledge-text"><h3>Collecting like terms means adding their coefficients</h3>
<p>Like terms have the same variable part. Each tile represents one lot of the named variable. Three lots of 𝑥 and two lots of 𝑥 make five lots of 𝑥.</p>
<div class="cpl-model-grid"><div class="cpl-model-card v0"><div class="cpl-model-heading">3𝑥</div><div class="cpl-tiles"><span class="cpl-tile v0">𝑥</span><span class="cpl-tile v0">𝑥</span><span class="cpl-tile v0">𝑥</span></div></div><div class="cpl-model-card v0"><div class="cpl-model-heading">2𝑥</div><div class="cpl-tiles"><span class="cpl-tile v0">𝑥</span><span class="cpl-tile v0">𝑥</span></div></div><div class="cpl-model-card v0"><div class="cpl-model-heading">5𝑥</div><div class="cpl-tiles"><span class="cpl-tile v0">𝑥</span><span class="cpl-tile v0">𝑥</span><span class="cpl-tile v0">𝑥</span><span class="cpl-tile v0">𝑥</span><span class="cpl-tile v0">𝑥</span></div></div></div>
<div class="cpl-equation">3𝑥+2𝑥=5𝑥</div><p>Add 3 and 2, but leave the letter unchanged. The same rule works for more than two like terms. A letter on its own has coefficient 1, so 𝑎+𝑎+3𝑎=5𝑎.</p>
<h3>Collect each kind of term separately</h3><p>Consider 3𝑥+2𝑦+4𝑥+1+𝑦+5. Group terms with matching letters and group the constants together.</p>
<table class="cpl-table"><thead><tr><th scope="col">Group</th><th scope="col">Collect the coefficients</th><th scope="col">Combined term</th></tr></thead><tbody><tr><td>𝑥</td><td>3+4=7</td><td>7𝑥</td></tr><tr><td>𝑦</td><td>2+1=3</td><td>3𝑦</td></tr><tr><td>Constants</td><td>1+5=6</td><td>6</td></tr></tbody></table><div class="cpl-equation">7𝑥+3𝑦+6</div>
<p>Unlike terms remain separate. If a variable appears just once, keep its term. This skill uses positive whole-number coefficients, single-letter terms and positive constants; signed terms and more complicated variable parts are later skills.</p>
<div class="cpl-box"><h4>Interactive collecting model</h4><p>Choose an example. Use the steps to rearrange the tiles into like groups, then combine the coefficients.</p><div class="cpl-controls"><label class="cpl-field" for="cpl-preset">Example<select id="cpl-preset"><option value="0">Two like terms</option><option value="1">Implied coefficient of 1</option><option value="2">Two different letters</option><option value="3">Constants as well as letters</option><option value="4">Three variable groups</option><option value="5">Leave an unlike term unchanged</option><option value="6">Collect only the constants</option><option value="7">No like terms to collect</option></select></label><button type="button" class="cpl-btn secondary" id="cpl-model-reset">Reset model</button></div>
<div class="cpl-equation" id="cpl-expression">3𝑥+2𝑥</div><p class="cpl-step-label" id="cpl-model-status" role="status"></p><div class="cpl-model-grid" id="cpl-model"></div><div class="cpl-result" id="cpl-result" hidden>Fully simplified<div class="cpl-equation" id="cpl-result-expression"></div></div><div class="cpl-controls"><button class="cpl-btn secondary" type="button" id="cpl-back" disabled>Previous step</button><button class="cpl-btn" type="button" id="cpl-forward">Group like terms</button></div></div>
<h3>Practise collecting positive like terms</h3><div class="cpl-box"><div class="cpl-controls"><label class="cpl-field" for="cpl-mode">Practice type<select id="cpl-mode"><option value="single">One variable</option><option value="mixed">Different variables</option><option value="constants">Variables and constants</option><option value="stretch">Mixed challenge</option><option value="all" selected>All questions</option></select></label><button class="cpl-btn secondary" type="button" id="cpl-reset" data-algebra-clear>Reset practice</button></div><p class="cpl-small" id="cpl-round" aria-live="polite">Question 1</p><div class="cpl-equation" id="cpl-question" aria-live="polite"></div>
<form id="cpl-answer-form" novalidate><div data-nj-algebra-preview id="cpl-trainer-control"><label class="cpl-field" for="cpl-answer">Simplify fully<input type="text" id="cpl-answer" autocomplete="off" spellcheck="false" maxlength="150" placeholder="e.g. 5x+3y"></label><div class="cpl-keyline" id="cpl-keys"><span id="cpl-letters"></span><button type="button" data-insert="+" aria-label="Insert plus">+</button><button type="button" data-insert="−" aria-label="Insert minus">−</button><button type="button" data-insert="(" aria-label="Insert open bracket">(</button><button type="button" data-insert=")" aria-label="Insert close bracket">)</button></div></div><p class="cpl-small">Type the simplified expression. Terms can appear in any order, but every group must be fully collected.</p><div class="cpl-controls"><button class="cpl-btn" type="submit" id="cpl-check">Check answer</button><button class="cpl-btn secondary" type="button" id="cpl-reveal">Reveal answer</button><button class="cpl-btn" type="button" id="cpl-next" disabled>Next question</button></div></form><p class="cpl-feedback" id="cpl-feedback" role="status"></p><p class="cpl-small" id="cpl-score" aria-live="polite">First answers correct: 0 / 0</p><p class="cpl-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive model and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> multiplying coefficients instead of adding; changing a letter or its index; adding unlike terms; treating a lone letter as zero; forgetting to collect constants or keep unmatched terms.</div>
<div class="recap" id="prerequisite"><strong>Before you begin:</strong> recognise like terms, identify coefficients, and practise mental addition.</div></div>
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
const displayToken=/<math\s+class=(?:"nj-algebra-math"|'nj-algebra-math'|nj-algebra-math)\s+data-nj-expression=(?:"([A-Za-z0-9%._~+-]+)"|'([A-Za-z0-9%._~+-]+)'|([A-Za-z0-9%._~+-]+))\s*>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧|([0-9\u{1D434}-\u{1D467}ℎ+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*[\u{1D434}-\u{1D467}ℎ][0-9\u{1D434}-\u{1D467}ℎ+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*)/gu;
function formatText(value){
 const s=String(value);let last=0,out='';
 for(const m of s.matchAll(displayToken)){
  out+=escape(s.slice(last,m.index));let raw=m[4]??(m[5]===undefined?undefined:deitalic(m[5]));
  try{if(raw===undefined)raw=decodeURIComponent(m[1]??m[2]??m[3]);out+=math(raw);}
  catch{out+=escape(raw??m[0]);}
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
 const update=()=>{const value=input.value.trim();if(!value){preview.hidden=true;preview.replaceChildren();return;}preview.hidden=false;try{preview.innerHTML='<span class="nj-preview-label">As written</span>'+math(value);preview.dataset.valid='true';}catch{preview.textContent='Keep typing to complete the notation.';preview.dataset.valid='false';}};
 const buttons=control.querySelector('.math-keys');if(buttons){
  const vars=Array.isArray(spec.variables)?spec.variables.filter(v=>/^[a-zA-Z]$/.test(v)):['x','y'];
  const existing=Array.from(buttons.querySelectorAll('.math-key'));for(const b of existing)if(['x','y','='].includes(b.textContent)&&(b.textContent!=='='||spec.answer_type==='algebra'))b.remove();
  for(const token of [...new Set([...vars,'+','÷'])].reverse()){
   if(Array.from(buttons.querySelectorAll('.math-key')).some(b=>b.textContent===token))continue;
   const b=document.createElement('button');b.type='button';b.className='math-key';b.textContent=token;b.setAttribute('aria-label','Insert '+token);
   b.addEventListener('click',()=>{input.setRangeText(token,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));});buttons.prepend(b);
  }
  buttons.after(preview);
 }else control.append(preview);
 installed.set(input,update);input.addEventListener('input',update);update();
}
function scan(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  const forms=spec.answer_type==='multi_part'?(spec.parts||[]).map((p,i)=>[p,card.querySelectorAll('.multi-row')[i]]):[[spec,card]];
  for(const [p,root] of forms){if(!root||!['algebra','equation','inequality'].includes(p.answer_type))continue;const input=root.querySelector('.answer-control input[type=text]');if(input)attach(input,p,input.closest('.answer-control'));}
 }
 for(const node of document.querySelectorAll('[data-nj-algebra-preview]')){const input=node.querySelector('input[type=text]');if(input)attach(input,{answer_type:'algebra',variables:(node.dataset.variables||'xy').split('')},node);}
}
const skip='script,style,math,.nj-safe-fraction,textarea,input,pre,code,select,option,noscript,svg,[contenteditable]';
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
function scanAll(){if(delegate)existing.scan();else scan();}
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
api.scan=scanAll;api.refresh=input=>delegate?existing.refresh(input):installed.get(input)?.();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>

<script>
(function(){
'use strict';
const terms=(...a)=>a.map(([c,v=''])=>({c,v}));
const presets=[
 {name:'Two like terms',terms:terms([3,'x'],[2,'x'])},
 {name:'Implied coefficient of 1',terms:terms([1,'a'],[4,'a'],[2,'a'])},
 {name:'Two different letters',terms:terms([3,'x'],[2,'y'],[2,'x'],[1,'y'])},
 {name:'Constants as well as letters',terms:terms([2,'p'],[3],[4,'p'],[2])},
 {name:'Three variable groups',terms:terms([2,'a'],[3,'b'],[1,'c'],[3,'a'],[2,'b'])},
 {name:'Leave an unlike term unchanged',terms:terms([4,'m'],[3,'n'],[2,'m'])},
 {name:'Collect only the constants',terms:terms([2],[1,'t'],[4],[2,'s'])},
 {name:'No like terms to collect',terms:terms([3,'a'],[2,'b'],[4])}
];
function term(t){return t.v?(t.c===1?'':String(t.c))+t.v:String(t.c);}
function expr(ts){return ts.map(term).join('+');}
function grouping(ts){const map=new Map();ts.forEach(t=>{if(!map.has(t.v))map.set(t.v,{v:t.v,parts:[],sum:0});let g=map.get(t.v);g.parts.push(t);g.sum+=t.c;});return [...map.values()].sort((a,b)=>a.v===b.v?0:!a.v?1:!b.v?-1:a.v.localeCompare(b.v));}
function collect(ts){return expr(grouping(ts).map(g=>({v:g.v,c:g.sum})));}
function spec(ts){return {answer_type:'algebra',answer:collect(ts),variables:grouping(ts).filter(g=>g.v).map(g=>g.v),required_form:'simplified'};}
function explanation(ts){return grouping(ts).map(g=>g.parts.length>1?(g.v?'For ⟦'+g.v+'⟧: ':'Constants: ')+'⟦'+g.parts.map(p=>p.c).join('+')+'='+g.sum+'⟧.':('Keep ⟦'+term(g.parts[0])+'⟧ unchanged.')).join(' ')+' Simplified: ⟦'+collect(ts)+'⟧.';}
const banks={
 single:[
 [[2,'x'],[3,'x']],[[6,'a'],[4,'a']],[[1,'m'],[7,'m']],[[3,'n'],[1,'n'],[2,'n']],[[8,'p'],[5,'p']],[[2,'q'],[9,'q']],[[1,'t'],[1,'t'],[1,'t']],[[3,'b'],[6,'b'],[5,'b']],[[10,'r'],[11,'r']],[[7,'s'],[1,'s']],[[4,'k'],[9,'k'],[2,'k']],[[12,'h'],[8,'h']]],
 mixed:[
 [[3,'x'],[4,'y'],[2,'x']],[[6,'a'],[2,'b'],[1,'a'],[5,'b']],[[1,'p'],[3,'q'],[4,'p'],[1,'q']],[[8,'m'],[2,'n'],[5,'m']],[[3,'s'],[2,'t'],[4,'s'],[7,'t']],[[2,'x'],[3,'y'],[4,'z'],[6,'x']],[[4,'b'],[1,'a'],[3,'b'],[7,'a']],[[5,'p'],[2,'q'],[1,'p'],[1,'q']],[[7,'k'],[3,'l'],[2,'k'],[4,'l']],[[3,'d'],[5,'g'],[2,'f'],[1,'g']],[[6,'r'],[1,'s'],[4,'r'],[2,'s']],[[9,'x'],[1,'y'],[3,'z'],[2,'x'],[3,'y']]],
 constants:[
 [[2,'x'],[5],[3,'x'],[1]],[[7],[4,'p'],[3],[2,'p']],[[1,'a'],[2],[3,'a'],[6]],[[5,'n'],[4],[3,'m'],[6]],[[3],[2,'k'],[8],[4,'k']],[[4,'q'],[1],[1,'q'],[5]],[[2,'x'],[3,'y'],[4],[5,'x'],[2]],[[7,'a'],[4],[2,'b'],[1,'a'],[6]],[[2],[4,'m'],[7]],[[5,'t'],[3],[2,'t'],[8]],[[1,'h'],[3],[2,'h'],[1,'h'],[4]],[[1,'a'],[1,'b'],[1],[2,'a'],[2,'b'],[2]]],
 stretch:[
 [[1,'x'],[2,'y'],[3],[4,'z'],[5,'x'],[6,'y'],[7]],[[8,'b'],[2,'a'],[4,'b'],[1],[3,'a'],[5]],[[12,'p'],[6,'q'],[4,'p'],[3,'q'],[2,'p']],[[7,'s'],[3],[4,'t'],[1,'s'],[2,'t'],[5]],[[1,'m'],[1,'n'],[1,'m'],[1,'n'],[1],[1]],[[13,'x'],[8,'y'],[4,'x'],[6,'y'],[9]],[[4,'a'],[5,'b'],[3,'c'],[8,'a'],[2,'b'],[1,'c']],[[2,'k'],[7],[9,'k'],[1,'l'],[5,'k'],[3]],[[6,'m'],[2,'n'],[4,'p']],[[11,'r'],[5,'s'],[2,'r'],[4,'s'],[3,'r'],[4]],[[3,'p'],[8],[1,'p'],[6,'q'],[4,'q'],[5]],[[2,'x'],[4],[3,'y'],[1,'z'],[6],[4,'x'],[2,'z']]]
};
function questions(mode='all'){return Object.entries(banks).flatMap(([g,rows])=>rows.map((r,i)=>{const ts=terms(...r);return {id:g+i,group:g,terms:ts,source:expr(ts),answer:collect(ts),spec:spec(ts),why:explanation(ts)};})).filter(q=>mode==='all'||q.group===mode);}
function grade(q,value,engine){if(!String(value??'').trim())return {state:'empty',message:'Enter a simplified expression first.'};if(!engine)return {state:'empty',message:'Answer checking did not load. You can reveal the answer.'};const r=engine.check(value,q.spec);return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?'Your expression is equivalent, but it is not fully collected. Add the coefficients of each group and write one term for each letter (and one constant if needed).':'Not quite. Group matching letters, add their coefficients and collect constants separately.'};}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,terms,term,expr,grouping,collect,spec,explanation,questions,grade};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('cpl-'+id),math=s=>window.NJAlgebraInput.math(s),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){const preset=by('preset');if(!preset)return;
 if(!window.NJAlgebraInput){by('model-status').textContent='Notation renderer unavailable. Reload to use the model.';return;}
 let stage=0,ts=presets[0].terms;
 const model=by('model'),forward=by('forward'),back=by('back');
 function tiles(t,colour){const row=el('div','cpl-tiles');for(let k=0;k<t.c;k++){const square=el('span','cpl-tile '+colour);square.innerHTML=math(t.v||'1');row.append(square);}return row;}
 function groupColour(v){if(!v)return 'constant';const vars=grouping(ts).filter(g=>g.v).map(g=>g.v);return 'v'+vars.indexOf(v);}
 function draw(){by('expression').innerHTML=math(expr(ts));model.replaceChildren();const gs=grouping(ts);
  if(stage===0){ts.forEach(t=>{const card=el('div','cpl-model-card '+groupColour(t.v));const h=el('div','cpl-model-heading');h.innerHTML=math(term(t));card.append(h,tiles(t,groupColour(t.v)));model.append(card);});}
  else gs.forEach(g=>{const card=el('div','cpl-model-card '+groupColour(g.v));const h=el('div','cpl-model-heading');h.innerHTML=g.v?'Terms containing '+math(g.v):'Constants';card.append(h);const list=el('div','cpl-group-expression');list.innerHTML=math(expr(g.parts));card.append(list);
   if(stage===1){g.parts.forEach(t=>card.append(tiles(t,groupColour(g.v))));}
   else{const equation=el('div','cpl-group-expression');equation.innerHTML=math(g.parts.map(p=>p.c).join('+')+'='+g.sum);card.append(equation,tiles({c:g.sum,v:g.v},groupColour(g.v)));const result=el('div','cpl-combined');result.innerHTML=math(term({c:g.sum,v:g.v}));card.append(result);}
   model.append(card);});
  by('result').hidden=stage!==2;by('result-expression').innerHTML=math(expr(ts)+'='+collect(ts));by('model-status').textContent=['Step 1 of 3: Represent every term with its own group of tiles.','Step 2 of 3: Put like terms together. Constants form their own group.','Step 3 of 3: Add coefficients within each group. The letters are unchanged.'][stage];
  back.disabled=stage===0;forward.disabled=stage===2;forward.textContent=stage===0?'Group like terms':stage===1?'Collect coefficients':'Collected';
 }
 preset.addEventListener('change',()=>{ts=presets[+preset.value].terms;stage=0;draw();});forward.addEventListener('click',()=>{stage=Math.min(2,stage+1);draw();});back.addEventListener('click',()=>{stage=Math.max(0,stage-1);draw();});by('model-reset').addEventListener('click',()=>{stage=0;draw();});draw();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),status=by('feedback');let pool,i,q,attempted,finished,score,n;
 function say(text,state=''){status.innerHTML=fmt(text);status.dataset.state=state;}
 function stats(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+score+' / '+n;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function item(){q=pool[i];by('question').innerHTML=math(q.source);input.value='';window.NJAlgebraInput.refresh(input);by('letters').replaceChildren();for(const v of q.spec.variables){const b=el('button','',v);b.type='button';b.setAttribute('aria-label','Insert '+v);b.addEventListener('click',()=>insert(v));by('letters').append(b);}attempted=finished=false;next.disabled=true;freeze(false);say('');stats();}
 function start(){pool=shuffle(questions(mode.value));i=0;score=n=0;item();}
 function record(correct){if(!attempted){n++;score+=correct?1:0;attempted=true;}next.disabled=false;stats();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(q,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});for(const b of by('keys').querySelectorAll('[data-insert]'))b.addEventListener('click',()=>insert(b.dataset.insert));
 reveal.addEventListener('click',()=>{if(finished)return;record(false);input.value=q.answer;window.NJAlgebraInput.refresh(input);say(q.why);finished=true;freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const prev=q.id;pool=shuffle(questions(mode.value));if(pool[0].id===prev)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;item();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
