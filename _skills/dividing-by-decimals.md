---
layout: skill
title: Dividing by Decimals
skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-by-decimals
objective: Divide by a decimal by scaling the dividend and divisor by the same power of ten, forming an equivalent calculation with a whole-number divisor.
hero:
  left: 2.4 ÷ 0.6
  right: 24 ÷ 6
  caption: Multiply both numbers by 10; the quotient stays the same.
video_id: ''
video_title: Dividing by decimals
video_plan:
- Use a grouped bar model to explain that 2.4 ÷ 0.6 asks how many groups of 0.6 fit into 2.4. Show the corresponding 24 ÷ 6 model.
- Scale both operands by the same power of ten. Emphasise the smallest suitable factor and why scaling just the divisor changes the quotient.
- Demonstrate 0.84 ÷ 0.07 and 3.6 ÷ 0.12, including the need to use placeholder zeros when multiplying the dividend.
- Model 0.045 ÷ 0.3 = 0.45 ÷ 3; the dividend does not need to become an integer.
- Check through multiplication and estimates; division by a positive decimal less than one increases a positive dividend. Some quotients recur.
examples:
- heading: Scale by 10
  prompt: Calculate 2.4 ÷ 0.6.
  steps:
  - Multiply 0.6 by 10 to make the whole-number divisor 6.
  - 'Multiply 2.4 by the same factor: 2.4 × 10 = 24.'
  - 24 ÷ 6 = 4.
  answer: '4'
  note: 'Check: 4 × 0.6 = 2.4.'
- heading: Scale both numbers by 100
  prompt: Calculate 0.84 ÷ 0.07.
  steps:
  - 0.07 × 100 = 7.
  - 0.84 × 100 = 84.
  - 84 ÷ 7 = 12.
  answer: '12'
  note: Scaling both numbers by 100 preserves the quotient.
- heading: Different numbers of decimal places
  prompt: Calculate 3.6 ÷ 0.12.
  steps:
  - 0.12 × 100 = 12.
  - 3.6 × 100 = 360. You can think of 3.6 as 3.60.
  - 360 ÷ 12 = 30.
  answer: '30'
  note: The scaling factor is decided by the divisor, not the dividend.
- heading: The scaled dividend can remain a decimal
  prompt: Calculate 0.045 ÷ 0.3.
  steps:
  - 0.3 × 10 = 3.
  - 0.045 × 10 = 0.45.
  - 'Use short division: 0.45 ÷ 3 = 0.15.'
  answer: '0.15'
  note: 'Only the divisor needs to become an integer. Check: 0.15 × 0.3 = 0.045.'
diagnostic:
- prompt: Which calculation is equivalent to 5.4 ÷ 0.6?
  options:
  - text: 5.4 ÷ 6
    correct: false
    feedback: Only the divisor has been scaled. The quotient would be ten times smaller.
  - text: 54 ÷ 6
    correct: true
    feedback: Correct. Both operands have been multiplied by 10.
  - text: 54 ÷ 0.6
    correct: false
    feedback: Only the dividend has been scaled. The quotient would be ten times larger.
  - text: 540 ÷ 6
    correct: false
    feedback: The dividend and divisor have been scaled by different factors.
- prompt: What is the smallest power of ten that turns 0.025 into an integer?
  options:
  - text: '10'
    correct: false
    feedback: 0.025 × 10 = 0.25, not an integer.
  - text: '100'
    correct: false
    feedback: 0.025 × 100 = 2.5, not an integer.
  - text: '1000'
    correct: true
    feedback: Correct. 0.025 × 1000 = 25.
  - text: 10,000
    correct: false
    feedback: This would form an integer, but 1000 is smaller.
- prompt: Which statement about 8 ÷ 0.4 is true?
  options:
  - text: The answer must be smaller than 8.
    correct: false
    feedback: Dividing by a positive number less than one increases a positive dividend.
  - text: The answer is 2.
    correct: false
    feedback: 2 × 0.4 = 0.8, not 8.
  - text: The answer is 0.2.
    correct: false
    feedback: 0.2 × 0.4 = 0.08, not 8.
  - text: The answer is 20.
    correct: true
    feedback: Correct. 80 ÷ 4 = 20.
practice:
- heading: Convert to a whole-number divisor
  items:
  - prompt: Calculate 4.2 ÷ 0.7.
    answer_type: decimal
    answer: '6'
    solution: 'Multiply both numbers by 10: 4.2 ÷ 0.7 = 42 ÷ 7 = 6. Check: 6 × 0.7 = 4.2.'
  - prompt: Calculate 6.4 ÷ 0.8.
    answer_type: decimal
    answer: '8'
    solution: 'Multiply both numbers by 10: 6.4 ÷ 0.8 = 64 ÷ 8 = 8. Check: 8 × 0.8 = 6.4.'
  - prompt: Calculate 7.5 ÷ 2.5.
    answer_type: decimal
    answer: '3'
    solution: 'Multiply both numbers by 10: 7.5 ÷ 2.5 = 75 ÷ 25 = 3. Check: 3 × 2.5 = 7.5.'
  - prompt: Calculate 0.96 ÷ 0.12.
    answer_type: decimal
    answer: '8'
    solution: 'Multiply both numbers by 100: 0.96 ÷ 0.12 = 96 ÷ 12 = 8. Check: 8 × 0.12 = 0.96.'
- heading: Different decimal places
  items:
  - prompt: Calculate 2.8 ÷ 0.04.
    answer_type: decimal
    answer: '70'
    solution: 'Multiply both numbers by 100: 2.8 ÷ 0.04 = 280 ÷ 4 = 70. Check: 70 × 0.04 = 2.8.'
  - prompt: Calculate 0.045 ÷ 0.3.
    answer_type: decimal
    answer: '0.15'
    solution: 'Multiply both numbers by 10: 0.045 ÷ 0.3 = 0.45 ÷ 3 = 0.15. Check: 0.15 × 0.3 = 0.045.'
  - prompt: Calculate 4.5 ÷ 0.025.
    answer_type: decimal
    answer: '180'
    solution: 'Multiply both numbers by 1000: 4.5 ÷ 0.025 = 4500 ÷ 25 = 180. Check: 180 × 0.025 = 4.5.'
  - prompt: Calculate 1.875 ÷ 1.5.
    answer_type: decimal
    answer: '1.25'
    solution: 'Multiply both numbers by 10: 1.875 ÷ 1.5 = 18.75 ÷ 15 = 1.25. Check: 1.25 × 1.5 = 1.875.'
- heading: Apply in context
  items:
  - prompt: A ribbon is 4.8 m long. How many pieces of length 0.3 m can be cut from it?
    answer_type: decimal
    answer: '16'
    solution: 4.8 ÷ 0.3 = 48 ÷ 3 = 16 pieces.
  - prompt: A bag contains 2.7 kg of rice. Each portion is 0.15 kg. How many portions can be made?
    answer_type: decimal
    answer: '18'
    solution: 2.7 ÷ 0.15 = 270 ÷ 15 = 18 portions.
  - prompt: A car travels 63 km in 1.5 hours at a constant speed. Calculate its speed in km/h.
    answer_type: decimal
    answer: '42'
    solution: 63 ÷ 1.5 = 630 ÷ 15 = 42 km/h.
  - prompt: Complete 5.04 ÷ ? = 1.8. Find the missing divisor.
    answer_type: decimal
    answer: '2.8'
    solution: 'Use the inverse: 5.04 ÷ 1.8 = 50.4 ÷ 18 = 2.8. Check: 1.8 × 2.8 = 5.04.'
challenge:
  prompt: A container holds 3.375 litres of juice. It is used to fill bottles of capacity 0.125 litres. A second container holds the same amount of juice, but its bottles have capacity 0.075 litres. Find the number of bottles filled in each case, then find how many more bottles the second container fills.
  answer_type: multi_part
  parts:
  - label: First container
    answer_type: decimal
    answer: '27'
  - label: Second container
    answer_type: decimal
    answer: '45'
  - label: Extra bottles
    answer_type: decimal
    answer: '18'
  solution: |-
    Scale both amounts by 1000.
    3.375 ÷ 0.125 = 3375 ÷ 125 = 27.
    3.375 ÷ 0.075 = 3375 ÷ 75 = 45.
    45 − 27 = 18 extra bottles.
related:
- kind: Prerequisite
  title: Dividing Decimals by Integers
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-decimals-by-integers
  description: Use written division when the divisor is a whole number.
- kind: Prerequisite · next skill
  title: Multiplying and Dividing by Powers of Ten
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
  description: Scale numbers by 10, 100 and 1000 using place value.
- kind: Related skill
  title: Comparing Quantities Through Unit Rates
  skill_id: skill-ratio-proportion-and-rates-of-change--direct-and-inverse-proportion--unitary-method--comparing-quantities-through-unit-rates
  description: Divide by a quantity to compare rates per unit.
- kind: Related skill
  title: Bounds for Multiplication and Division
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-multiplication-and-division
  description: Apply division to calculate upper and lower bounds.
- kind: Related skill
  title: Calculating Gradient from a Graph
  skill_id: skill-algebra--coordinates-and-straight-line-graphs--gradient-and-intercepts--calculating-gradient-from-a-graph
  description: Divide a change in vertical coordinate by a change in horizontal coordinate.
---
<style>
.dc-model{margin:12px 0;padding:12px;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.dc-scroll{overflow-x:auto;margin:10px 0;padding:3px}
.dc-table{border-collapse:collapse;table-layout:fixed;width:100%;max-width:660px;margin:0 auto;background:white;font-variant-numeric:tabular-nums;color:#23445e;border-radius:6px}
.dc-table th,.dc-table td{border:1px solid #cbdde3;text-align:center;padding:7px 3px;line-height:1.3}
.dc-table thead th{background:#eaf3f2;font-size:.77rem;font-weight:750;color:#365a6b}
.dc-table th.dc-rowlabel{width:84px;text-align:left;font-size:.76rem;background:#edf5f5;padding-left:7px}
.dc-table td{font-size:1.18rem;font-weight:700;height:38px}
.dc-table .dc-point{width:16px;font-size:1.25rem;background:#f5f8fa;color:#075d55;font-weight:800}
.dc-table .dc-active{background:#fff1cb!important;outline:2px solid #c0954b;outline-offset:-2px}
.dc-table .dc-pad{color:#1d6a65;background:#e6f3ee;font-weight:600}
.dc-table .dc-blank{color:#8da7b2}
.dc-table .dc-carry{font-size:.8rem;font-weight:750;color:#1a766c;height:26px}
.dc-table .dc-exchanged{color:#9a5212;background:#fff0d9;font-weight:800}
.dc-table .dc-result-row td,.dc-table .dc-result-row th{border-top:3px solid #244b62;color:#075d55;background:#eff6f4;font-weight:800}
.dc-note{font-size:.88rem;color:#526877;margin:8px 0}
.dc-equation{font-size:1.25rem;color:#075d55;font-weight:750;text-align:center;line-height:1.5;margin:10px 0}
.dc-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.dc-toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:9px 0}
.dc-field{display:flex;flex-direction:column;gap:5px;color:#23445e;font-size:.88rem;font-weight:750;min-width:100px}
.dc-field input,.dc-field select{font:inherit;padding:9px;border:1px solid #a6bdc6;background:white;color:#23445e;border-radius:7px;box-sizing:border-box;min-width:0;width:140px;max-width:100%}
.dc-field input[aria-invalid=true]{border-color:#ac761c;background:#fff4e0}
.dc-btn{background:#087c73;border:1px solid #087c73;color:white;border-radius:8px;min-height:43px;padding:9px 13px;font-weight:750;cursor:pointer}
.dc-btn.secondary{background:white;color:#23445e;border-color:#9ab7bf}
.dc-btn:disabled{opacity:.55;cursor:not-allowed}
.dc-btn:focus-visible,.dc-field input:focus-visible,.dc-field select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.dc-panel{margin:12px 0;padding:12px;background:white;border:1px solid #cbdbde;border-radius:10px}
.dc-panel[hidden],.dc-step[hidden],.dc-field[hidden],.dc-btn[hidden]{display:none!important}
.dc-feedback{min-height:1.4em;font-weight:700;color:#526877;margin:8px 0}
.dc-feedback[data-outcome=correct]{color:#075d55}.dc-feedback[data-outcome=retry]{color:#855617}
.dc-step{border-top:1px solid #cadce0;padding-top:10px;margin-top:12px}
.dc-column-prompt{font-weight:750;color:#23445e;font-size:1.06rem;line-height:1.5}
.dc-short input{width:82px;text-align:center;font-size:1.12rem}
.dc-legend{display:flex;flex-wrap:wrap;gap:9px;color:#526877;font-size:.85rem;margin:7px 0}
.dc-legend i{width:13px;height:13px;display:inline-block;border:1px solid #90a8b2;border-radius:3px;margin-right:5px;vertical-align:middle}
.dc-legend .pad{background:#e6f3ee}.dc-legend .exchange{background:#fff0d9}.dc-legend .active{background:#fff1cb;border-color:#c0954b}
@media(max-width:420px){.dc-panel,.dc-explorer{padding:9px}.dc-table th.dc-rowlabel{width:69px}.dc-table td{font-size:1.03rem;padding:5px 2px}}


.ds-strips{display:grid;gap:13px;margin:12px auto;max-width:600px}
.ds-strip-label{font-weight:750;color:#23445e;font-size:.93rem;margin:0 0 5px}
.ds-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid #137f78;border-radius:5px;overflow:hidden;background:#e6f3ee}
.ds-strip span{border-right:1px solid #137f78;text-align:center;font-weight:750;color:#075d55;font-size:1.02rem;padding:12px 3px}
.ds-strip span:last-child{border-right:0}
.ds-arrow-label{text-align:center;color:#075d55;font-weight:750;background:#e6f3ee;padding:8px;border-radius:6px}
.ds-scale{display:grid;grid-template-columns:minmax(0,1fr) minmax(64px,100px) minmax(0,1fr);gap:6px;align-items:center;margin:12px auto;max-width:640px}
.ds-box{background:white;border:1px solid #cbdde3;border-radius:7px;text-align:center;padding:10px 4px;font-size:1.2rem;font-weight:750;color:#23445e;overflow-wrap:anywhere}
.ds-box span{display:block;font-size:.72rem;font-weight:700;color:#526877;margin-bottom:4px}
.ds-box.ds-new{background:#e6f3ee;color:#075d55;border-color:#acd5c9}
.ds-factor{font-size:.88rem;text-align:center;font-weight:750;color:#075d55;background:#e6f3ee;padding:8px 2px;border-radius:6px}
.ds-head{font-size:.78rem;font-weight:700;text-align:center;color:#526877}
.ds-phase{border-top:1px solid #cadce0;padding-top:12px;margin-top:12px}
.ds-phase[hidden],.dc-toolbar[hidden]{display:none!important}
.ds-phase h4{color:#23445e;margin:0 0 7px;font-size:1.05rem}
.ds-prompt{font-size:1.05rem;font-weight:750;color:#23445e}
.ds-feedback{min-height:1.45em}
.ds-equivalence{font-size:1.14rem;font-weight:750;color:#075d55;text-align:center;overflow-wrap:anywhere}
.ds-inverse{color:#526877;font-size:.85rem;text-align:center}
@media(max-width:420px){.ds-box{font-size:1rem;padding:8px 3px}.ds-scale{gap:4px;grid-template-columns:minmax(0,1fr) 62px minmax(0,1fr)}.ds-strip span{font-size:.88rem}}
</style>

<div class="knowledge-text">
<h3>Why scaling both numbers works</h3>
<p>Division asks how many groups of the divisor fit into the dividend. For example, 2.4 ÷ 0.6 asks how many groups of 0.6 fit into 2.4. Multiply the size of every group and the total by 10: there are still exactly four groups.</p>
<div class="dc-model"><div class="ds-strips"><div><p class="ds-strip-label">Total: 2.4</p><div class="ds-strip" aria-label="2.4 divided into four equal groups of 0.6"><span>0.6</span><span>0.6</span><span>0.6</span><span>0.6</span></div></div><div class="ds-arrow-label">Scale every amount by 10 ↓</div><div><p class="ds-strip-label">Total: 24</p><div class="ds-strip" aria-label="24 divided into four equal groups of 6"><span>6</span><span>6</span><span>6</span><span>6</span></div></div></div><p class="dc-equation">2.4 ÷ 0.6 = 24 ÷ 6 = 4</p><p class="dc-note">The number of equal groups remains unchanged.</p></div>
<h3>Make the divisor a whole number</h3>
<p>Multiply the divisor by the smallest suitable power of ten (10, 100, 1000, and so on). Multiply the dividend by exactly the same factor. Then divide using your usual method.</p>
<div class="dc-model"><p><strong>Calculate 0.84 ÷ 0.07.</strong></p><div class="ds-scale"><div class="ds-head">Original</div><div></div><div class="ds-head">Scaled</div>
<div class="ds-box"><span>Dividend</span>0.84</div><div class="ds-factor">× 100 →</div><div class="ds-box ds-new"><span>Dividend</span>84</div>
<div class="ds-box"><span>Divisor</span>0.07</div><div class="ds-factor">× 100 →</div><div class="ds-box ds-new"><span>Divisor</span>7</div></div><p class="dc-equation">0.84 ÷ 0.07 = 84 ÷ 7 = 12</p></div>
<h3>Use the same scaling factor even if the numbers have different decimal places</h3>
<div class="dc-model"><p><strong>Calculate 3.6 ÷ 0.12.</strong></p><div class="ds-scale"><div class="ds-head">Original</div><div></div><div class="ds-head">Scaled</div>
<div class="ds-box"><span>Dividend</span>3.6</div><div class="ds-factor">× 100 →</div><div class="ds-box ds-new"><span>Dividend</span>360</div>
<div class="ds-box"><span>Divisor</span>0.12</div><div class="ds-factor">× 100 →</div><div class="ds-box ds-new"><span>Divisor</span>12</div></div><p class="dc-note">3.6 is the same as 3.60, so multiplying it by 100 gives 360, not 36.</p><p class="dc-equation">3.6 ÷ 0.12 = 360 ÷ 12 = 30</p></div>
<div class="dc-model"><p><strong>Calculate 0.045 ÷ 0.3.</strong></p><div class="ds-scale"><div class="ds-head">Original</div><div></div><div class="ds-head">Scaled</div>
<div class="ds-box"><span>Dividend</span>0.045</div><div class="ds-factor">× 10 →</div><div class="ds-box ds-new"><span>Dividend</span>0.45</div>
<div class="ds-box"><span>Divisor</span>0.3</div><div class="ds-factor">× 10 →</div><div class="ds-box ds-new"><span>Divisor</span>3</div></div><p class="dc-note">Multiplying by 10 is enough. The divisor is now a whole number, although the dividend is still a decimal.</p><p class="dc-equation">0.045 ÷ 0.3 = 0.45 ÷ 3 = 0.15</p></div>
<h3>Check the size of your answer</h3>
<p>If you divide a positive number by a number between zero and one, the result is larger than the dividend. If you divide by a number greater than one, the result is smaller. Check your answer using multiplication: quotient × divisor = dividend.</p>
<h3>Explore equivalent divisions</h3>
<p>Enter a non-negative dividend up to 999.999 and a positive non-integer decimal divisor up to 999.999. Choose the scaling factor, form the equivalent division and calculate the quotient.</p>
<div class="dc-explorer" id="ds-explorer">
<form class="dc-toolbar" id="ds-start" novalidate><label class="dc-field" for="ds-a">Dividend<input id="ds-a" type="text" inputmode="decimal" maxlength="7" value="2.4" autocomplete="off"></label><label class="dc-field" for="ds-b">Decimal divisor<input id="ds-b" type="text" inputmode="decimal" maxlength="7" value="0.6" autocomplete="off"></label><button class="dc-btn" type="submit">Set up calculation</button><button class="dc-btn secondary" type="button" id="ds-example">Try another example</button></form>
<p id="ds-setup-feedback" class="dc-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="ds-panel" hidden><p class="dc-equation" id="ds-problem"></p>
<div class="ds-phase"><h4>Choose the scaling factor</h4>
<form class="dc-toolbar" id="ds-factor-form" novalidate><label class="dc-field" for="ds-factor">Multiply by<select id="ds-factor"><option value="">Choose a factor</option><option value="10">10</option><option value="100">100</option><option value="1000">1000</option></select></label><button class="dc-btn" type="submit">Check factor</button></form><p class="dc-feedback" id="ds-factor-feedback" role="status" aria-live="polite"></p></div>
<div class="ds-phase" id="ds-scale-step" hidden><h4>Scale both numbers</h4>
<div class="ds-scale"><div class="ds-head">Original</div><div></div><div class="ds-head">Scaled</div><div class="ds-box"><span>Dividend</span><strong id="ds-orig-a"></strong></div><div class="ds-factor" id="ds-factor-a"></div><div class="ds-box ds-new"><span>Dividend</span><strong id="ds-new-a">?</strong></div><div class="ds-box"><span>Divisor</span><strong id="ds-orig-b"></strong></div><div class="ds-factor" id="ds-factor-b"></div><div class="ds-box ds-new"><span>Divisor</span><strong id="ds-new-b">?</strong></div></div>
<form class="dc-toolbar" id="ds-scale-form" novalidate><label class="dc-field" for="ds-scaled-a">Scaled dividend<input id="ds-scaled-a" inputmode="decimal" maxlength="10" autocomplete="off"></label><label class="dc-field" for="ds-scaled-b">Scaled divisor<input id="ds-scaled-b" inputmode="decimal" maxlength="10" autocomplete="off"></label><button class="dc-btn" type="submit">Check scaling</button></form><p id="ds-scale-feedback" class="dc-feedback" role="status" aria-live="polite"></p><p class="ds-equivalence" id="ds-equation" aria-live="polite"></p></div>
<div class="ds-phase" id="ds-quotient-step" hidden><h4>Calculate the quotient</h4><p class="ds-prompt" id="ds-quotient-prompt"></p>
<form class="dc-toolbar" id="ds-quotient-form" novalidate><label class="dc-field" for="ds-quotient">Quotient<input id="ds-quotient" inputmode="decimal" maxlength="29" autocomplete="off"></label><button class="dc-btn" type="submit">Check answer</button></form><p class="dc-feedback" id="ds-quotient-feedback" role="status" aria-live="polite"></p><p class="ds-inverse" id="ds-inverse"></p></div>
</div><button type="button" class="dc-btn secondary" id="ds-reset">Reset calculation</button><noscript><p>The interactive activity requires JavaScript. Use the worked models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> multiplying only the divisor (or moving the decimal point by a different number of places in each operand). The quotient is unchanged only when both are multiplied by the same non-zero factor. For 2.4 ÷ 0.6, calculate 24 ÷ 6, not 2.4 ÷ 6.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall place value when scaling by powers of ten and short division with an integer divisor.</p></div>
</div>
<script>
(function(){
'use strict';
function parseDecimal(raw,maxInt=3,maxFrac=3){
 const s=String(raw).trim(),re=new RegExp('^(?:\\d{1,'+maxInt+'}(?:\\.\\d{1,'+maxFrac+'})?|\\.\\d{1,'+maxFrac+'})$');
 if(!re.test(s))return null;
 const [i,f='']=s.split('.'),integer=String(Number(i||'0')),precision=f.length;
 return {integer,fraction:f,precision,value:BigInt(integer+f),display:integer+(precision?'.'+f:'')};
}
const pow10=p=>10n**BigInt(p);
function format(n,p){let s=String(n).padStart(p+1,'0');if(!p)return s;return s.slice(0,-p)+'.'+s.slice(-p);}
function minimal(n,p){while(p&&n%10n===0n){n/=10n;p--;}return format(n,p);}
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}
function equivalent(a,b){const p=Math.max(a.precision,b.precision);return a.value*pow10(p-a.precision)===b.value*pow10(p-b.precision);}
function create(rawA,rawB){
 const A=parseDecimal(rawA),B=parseDecimal(rawB);
 if(!A||!B)throw Error('Enter non-negative decimal numbers up to 999.999 with at most three decimal places.');
 if(B.value===0n)throw Error('Division by zero is undefined. Enter a positive decimal divisor.');
 if(B.value%pow10(B.precision)===0n)throw Error('The divisor is already a whole number. Choose a non-integer decimal divisor.');
 let k=B.precision,n=B.value;while(k&&n%10n===0n){n/=10n;k--;}
 const factor=10**k,scaledA=k>=A.precision?format(A.value*pow10(k-A.precision),0):minimal(A.value,A.precision-k),scaledB=String(n);
 const num=A.value*pow10(B.precision),den=B.value*pow10(A.precision),g=gcd(num,den),rn=num/g,rd=den/g;
 let d=rd,two=0,five=0;while(d%2n===0n){d/=2n;two++;}while(d%5n===0n){d/=5n;five++;}
 const terminates=d===1n,p=Math.max(two,five),quotient=terminates?minimal(rn*pow10(p)/rd,p):null;
 return {A,B,k,factor,scaledA,scaledB,terminates,p,quotient,rn,rd};
}
function gradeFactor(s,raw){
 if(String(raw)===String(s.factor))return {status:'correct',message:'Correct. Multiply both numbers by '+s.factor+'.'};
 const f=Number(raw);
 if(![10,100,1000].includes(f))return {status:'retry',message:'Choose 10, 100 or 1000.'};
 return {status:'retry',message:f<s.factor?'The divisor would still have a non-zero decimal part. Choose a larger power of ten.':'This would work, but a smaller power of ten makes the divisor an integer. Use the smallest one.'};
}
function gradeScale(s,rawA,rawB){
 const a=parseDecimal(rawA,6,3),b=parseDecimal(rawB,6,3),ea=parseDecimal(s.scaledA,6,3),eb=parseDecimal(s.scaledB,6,3);
 if(!a||!b)return {status:'retry',message:'Enter two valid non-negative numbers.'};
 const ac=equivalent(a,ea),bc=equivalent(b,eb);
 if(ac&&bc)return {status:'correct',message:'Correct. Scaling both numbers by the same factor preserves the quotient.'};
 if(!bc)return {status:'retry',message:'Check the divisor: multiply '+s.B.display+' by '+s.factor+' to form a whole number.'};
 return {status:'retry',message:'The divisor is correct. Multiply the dividend '+s.A.display+' by the very same factor, '+s.factor+'.'};
}
function gradeFinal(s,raw){
 if(!s.terminates)return {status:'retry',message:'This quotient recurs, so there is no exact terminating decimal answer.'};
 const a=parseDecimal(raw,6,22);if(!a)return {status:'retry',message:'Enter a non-negative decimal or whole number.'};
 return a.value*s.rd===s.rn*pow10(a.precision)?{status:'correct',message:'Correct. The quotient is unchanged.'}:{status:'retry',message:'Now divide '+s.scaledA+' by '+s.scaledB+'. Check the decimal places and use multiplication to check.'};
}
if(typeof module==='object'&&module.exports)module.exports={parseDecimal,format,minimal,gcd,equivalent,create,gradeFactor,gradeScale,gradeFinal};
if(typeof document==='undefined')return;
function setup(){
 const root=document.getElementById('ds-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#ds-'+id),a=get('a'),b=get('b'),start=get('start'),example=get('example'),feedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),factorForm=get('factor-form'),factor=get('factor'),factorFeedback=get('factor-feedback'),scaleStep=get('scale-step'),scaleForm=get('scale-form'),scaledA=get('scaled-a'),scaledB=get('scaled-b'),scaleFeedback=get('scale-feedback'),origA=get('orig-a'),origB=get('orig-b'),factorA=get('factor-a'),factorB=get('factor-b'),newA=get('new-a'),newB=get('new-b'),equation=get('equation'),quotientStep=get('quotient-step'),quotientPrompt=get('quotient-prompt'),quotientForm=get('quotient-form'),quotient=get('quotient'),quotientFeedback=get('quotient-feedback'),inverse=get('inverse'),reset=get('reset');
 const examples=[['2.4','0.6'],['0.84','0.07'],['3.6','0.12'],['0.045','0.3'],['7.5','2.5'],['4.5','0.025'],['2.5','0.50'],['1','0.3'],['0','0.25']];
 let i=0,s=null;
 function say(el,text,status=''){el.textContent=text;el.dataset.outcome=status;}
 function clearAfterFactor(){scaleStep.hidden=true;scaledA.value='';scaledB.value='';newA.textContent='?';newB.textContent='?';equation.textContent='';say(scaleFeedback,'');clearAfterScale();}
 function clearAfterScale(){quotientStep.hidden=true;quotientForm.hidden=false;quotient.value='';say(quotientFeedback,'');inverse.textContent='';}
 function clear(){s=null;panel.hidden=true;factor.value='';say(factorFeedback,'');clearAfterFactor();}
 function load(){clear();a.removeAttribute('aria-invalid');b.removeAttribute('aria-invalid');try{s=create(a.value,b.value);}catch(err){say(feedback,err.message,'retry');if(!parseDecimal(a.value))a.setAttribute('aria-invalid','true');const bv=parseDecimal(b.value);if(!bv||bv.value%pow10(bv.precision)===0n)b.setAttribute('aria-invalid','true');return;}
  say(feedback,'Choose the smallest power of ten that turns the divisor into a whole number.','');problem.textContent=s.A.display+' ÷ '+s.B.display;origA.textContent=s.A.display;origB.textContent=s.B.display;panel.hidden=false;
 }
 start.addEventListener('submit',e=>{e.preventDefault();load();});
 example.addEventListener('click',()=>{i=(i+1)%examples.length;[a.value,b.value]=examples[i];load();});
 reset.addEventListener('click',load);
 [a,b].forEach(el=>el.addEventListener('input',()=>{clear();say(feedback,'Set up the new calculation.');}));
 factor.addEventListener('change',()=>{clearAfterFactor();say(factorFeedback,'');});
 factorForm.addEventListener('submit',e=>{e.preventDefault();if(!s)return;clearAfterFactor();const g=gradeFactor(s,factor.value);say(factorFeedback,g.message,g.status);if(g.status==='correct'){factorA.textContent='× '+s.factor;factorB.textContent='× '+s.factor;scaleStep.hidden=false;}});
 [scaledA,scaledB].forEach(el=>el.addEventListener('input',()=>{clearAfterScale();newA.textContent='?';newB.textContent='?';equation.textContent='';say(scaleFeedback,'');}));
 scaleForm.addEventListener('submit',e=>{e.preventDefault();if(!s||scaleStep.hidden)return;clearAfterScale();const g=gradeScale(s,scaledA.value,scaledB.value);say(scaleFeedback,g.message,g.status);if(g.status!=='correct'){newA.textContent='?';newB.textContent='?';equation.textContent='';return;}
  newA.textContent=s.scaledA;newB.textContent=s.scaledB;equation.textContent=s.A.display+' ÷ '+s.B.display+' = '+s.scaledA+' ÷ '+s.scaledB;
  quotientStep.hidden=false;
  if(s.terminates){quotientForm.hidden=false;quotientPrompt.textContent='Calculate '+s.scaledA+' ÷ '+s.scaledB+'. Use written division if needed.';}
  else{quotientForm.hidden=true;quotientPrompt.textContent='The scaled division is correct, but its quotient has a recurring decimal expansion. There is no exact terminating decimal answer. Try another example for the final calculation.';}
 });
 quotient.addEventListener('input',()=>{say(quotientFeedback,'');inverse.textContent='';});
 quotientForm.addEventListener('submit',e=>{e.preventDefault();if(!s||quotientStep.hidden||quotientForm.hidden)return;const g=gradeFinal(s,quotient.value);say(quotientFeedback,g.message,g.status);inverse.textContent=g.status==='correct'?'Check: '+s.quotient+' × '+s.B.display+' = '+s.A.display+'.':'';});
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
