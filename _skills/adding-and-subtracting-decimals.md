---
layout: skill
title: Adding and Subtracting Decimals
skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--adding-and-subtracting-decimals
objective: Add and subtract decimals accurately by aligning digits of the same place value, including using placeholder zeros and exchanging where necessary.
hero:
  left: 8.6 + 3.78
  right: '12.38'
  caption: Align the decimal points, not the final digits.
video_id: ''
video_title: Adding and subtracting decimals
video_plan:
- Recall integer and decimal place value, including tenths, hundredths and thousandths. Show that 8.6 and 8.60 are equivalent.
- Demonstrate aligning decimal points in written addition using 8.6 + 3.78. Show the place-value columns and carry digits.
- 'Demonstrate subtraction with different numbers of decimal places, including exchanges through zeros: 10.2 − 3.78.'
- Use a whole number with a decimal and include three decimal places. Explain why a placeholder zero to the right of a decimal does not change its value.
- Check results using estimation and inverse operations; interpret answers in money and measure contexts.
examples:
- heading: Add decimals with equal numbers of decimal places
  prompt: Calculate 5.27 + 2.48.
  steps:
  - Line up ones, tenths and hundredths.
  - 'Hundredths: 7 + 8 = 15. Write 5 hundredths and carry 1 tenth.'
  - 'Tenths: 2 + 4 + 1 = 7. Ones: 5 + 2 = 7.'
  answer: '7.75'
  note: The decimal point stays between the ones and tenths columns.
- heading: Add decimals with different lengths
  prompt: Calculate 8.6 + 3.78.
  steps:
  - Write 8.6 as 8.60 to align both numbers to hundredths.
  - 'Hundredths: 0 + 8 = 8. Tenths: 6 + 7 = 13; carry 1 to the ones.'
  - 'Ones: 8 + 3 + 1 = 12; carry 1 to the tens.'
  answer: '12.38'
  note: Adding a placeholder zero to the right of the decimal does not change its value.
- heading: Subtract with exchanges
  prompt: Calculate 10.2 − 3.78.
  steps:
  - Write 10.2 as 10.20.
  - 'Exchange 1 tenth for 10 hundredths: 10 − 8 = 2 hundredths; 1 tenth remains.'
  - To subtract 7 tenths, exchange 1 ten for 10 ones, then 1 one for 10 tenths. There are 9 ones and 11 tenths.
  - 11 − 7 = 4 tenths; 9 − 3 = 6 ones.
  answer: '6.42'
  note: When a column is too small, exchange from the next available place value to its left.
- heading: Subtract a decimal from a whole number
  prompt: Calculate 7 − 2.456.
  steps:
  - Write 7 as 7.000.
  - 'Exchange through the decimal columns: 7 ones become 6 ones, 9 tenths, 9 hundredths and 10 thousandths.'
  - Subtract in each column from right to left.
  answer: '4.544'
  note: Check by adding 4.544 + 2.456 = 7.
diagnostic:
- prompt: Which calculation correctly aligns decimal place values for 4.7 + 1.26?
  options:
  - text: 4.07 + 1.26
    correct: false
    feedback: 4.07 is not the same value as 4.7.
  - text: 4.70 + 1.26
    correct: true
    feedback: Correct. 4.7 has 7 tenths and zero hundredths.
  - text: 47 + 1.26
    correct: false
    feedback: Removing a decimal point changes the value.
  - text: 4.7 + 12.6
    correct: false
    feedback: Moving the decimal point changes the value.
- prompt: What is 6.4 − 2.87?
  options:
  - text: '4.47'
    correct: false
    feedback: Do not subtract the smaller digit from the larger digit in each column. Exchange when needed.
  - text: '3.57'
    correct: false
    feedback: Check the tenths and hundredths exchanges.
  - text: '3.53'
    correct: true
    feedback: Correct. Write 6.4 as 6.40, then subtract 2.87.
  - text: '4.13'
    correct: false
    feedback: Align the decimal points, not the last digits.
- prompt: What is a sensible estimate for 19.86 + 8.391?
  options:
  - text: '2.8'
    correct: false
    feedback: Both numbers are greater than 8, so this cannot be the total.
  - text: '282'
    correct: false
    feedback: This suggests the decimal point is misplaced.
  - text: '12'
    correct: false
    feedback: This is nearer the difference, not the sum.
  - text: '28'
    correct: true
    feedback: Correct. Round 19.86 to 20 and 8.391 to 8; 20 + 8 = 28.
practice:
- heading: Add decimals
  items:
  - prompt: Calculate 3.45 + 2.18.
    answer_type: decimal
    answer: '5.63'
    solution: 'Line up the decimal points: write 3.45 and 2.18. Work from right to left, exchanging where needed. 3.45 + 2.18 = 5.63.'
  - prompt: Calculate 6.7 + 1.85.
    answer_type: decimal
    answer: '8.55'
    solution: 'Line up the decimal points: write 6.70 and 1.85. Work from right to left, exchanging where needed. 6.7 + 1.85 = 8.55.'
  - prompt: Calculate 12.3 + 0.467.
    answer_type: decimal
    answer: '12.767'
    solution: 'Line up the decimal points: write 12.300 and 0.467. Work from right to left, exchanging where needed. 12.3 + 0.467 = 12.767.'
  - prompt: Calculate 9.98 + 0.047.
    answer_type: decimal
    answer: '10.027'
    solution: 'Line up the decimal points: write 9.980 and 0.047. Work from right to left, exchanging where needed. 9.98 + 0.047 = 10.027.'
- heading: Subtract decimals
  items:
  - prompt: Calculate 9.86 − 3.25.
    answer_type: decimal
    answer: '6.61'
    solution: 'Line up the decimal points: write 9.86 and 3.25. Work from right to left, exchanging where needed. 9.86 − 3.25 = 6.61.'
  - prompt: Calculate 8.4 − 2.76.
    answer_type: decimal
    answer: '5.64'
    solution: 'Line up the decimal points: write 8.40 and 2.76. Work from right to left, exchanging where needed. 8.4 − 2.76 = 5.64.'
  - prompt: Calculate 12 − 4.687.
    answer_type: decimal
    answer: '7.313'
    solution: 'Line up the decimal points: write 12.000 and 4.687. Work from right to left, exchanging where needed. 12 − 4.687 = 7.313.'
  - prompt: Calculate 20.05 − 7.896.
    answer_type: decimal
    answer: '12.154'
    solution: 'Line up the decimal points: write 20.050 and 7.896. Work from right to left, exchanging where needed. 20.05 − 7.896 = 12.154.'
- heading: Apply in context
  items:
  - prompt: A notebook costs £3.75 and a pen costs £1.68. Find the total cost in pounds, to two decimal places.
    answer_type: decimal
    answer: '5.43'
    solution: 3.75 + 1.68 = 5.43. The total is £5.43.
    decimal_places: 2
  - prompt: A runner completes 6.35 km of a 10 km route. How many kilometres remain?
    answer_type: decimal
    answer: '3.65'
    solution: 10.00 − 6.35 = 3.65 km.
  - prompt: A jug contains 2.5 litres of water. 0.375 litres are poured out and 0.84 litres are added. Find the final volume in litres.
    answer_type: decimal
    answer: '2.965'
    solution: 'After pouring out: 2.500 − 0.375 = 2.125. Then 2.125 + 0.840 = 2.965 litres.'
  - prompt: Complete 4.68 + ? = 10.2. Find the missing decimal.
    answer_type: decimal
    answer: '5.52'
    solution: 'Use the inverse operation: 10.20 − 4.68 = 5.52.'
challenge:
  prompt: Two items cost £12.35 altogether. The more expensive item costs £3.75 more than the cheaper item. Find both prices. Give each answer in pounds to two decimal places.
  answer_type: multi_part
  parts:
  - label: More expensive item (£)
    answer_type: decimal
    answer: '8.05'
    decimal_places: 2
  - label: Cheaper item (£)
    answer_type: decimal
    answer: '4.30'
    decimal_places: 2
  solution: |-
    Subtract the difference from the total: £12.35 − £3.75 = £8.60. This is twice the cheaper price. Half of £8.60 is £4.30.
    Add the difference: £4.30 + £3.75 = £8.05.
    Check: £8.05 + £4.30 = £12.35 and £8.05 − £4.30 = £3.75.
related:
- kind: Prerequisite
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Identify tenths, hundredths and thousandths.
- kind: Prerequisite
  title: Written Addition of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-addition-of-integers
  description: Use the written column method and carrying.
- kind: Prerequisite
  title: Written Subtraction of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-subtraction-of-integers
  description: Exchange across place-value columns.
- kind: Related skill
  title: Adding and Subtracting in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--adding-and-subtracting-in-standard-form
  description: Align powers of ten before calculating.
- kind: Related skill
  title: Substituting Fractions and Decimals
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-fractions-and-decimals
  description: Use decimal arithmetic in algebraic expressions.
- kind: Related skill
  title: Converting Mixed Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-mixed-recurring-decimals-to-fractions
  description: Subtract decimal quantities to eliminate recurring parts.
- kind: Next skill
  title: Multiplying Decimals by Integers
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-decimals-by-integers
  description: Extend place-value calculations to multiplication.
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
</style>

<div class="knowledge-text">
<h3>Line up digits with the same place value</h3>
<p>When adding or subtracting decimals, align the decimal points. Ones must line up with ones, tenths with tenths, hundredths with hundredths, and so on. You can add zeros to the right of a decimal to make the numbers the same length.</p>
<div class="dc-model"><p><strong>8.6 = 8.60</strong>, because both have 8 ones, 6 tenths and no hundredths.</p><div class="dc-scroll"><table class="dc-table" style="min-width:238px"><thead><tr><th class="dc-rowlabel" scope="col">Place value</th><th scope="col">1</th><th class="dc-point" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th></tr></thead><tbody><tr class=""><th scope="row" class="dc-rowlabel">8.6</th><td class="">8</td><td class="dc-point">.</td><td class="">6</td><td class=""></td></tr><tr class=""><th scope="row" class="dc-rowlabel">8.60</th><td class="">8</td><td class="dc-point">.</td><td class="">6</td><td class="dc-pad">0</td></tr></tbody></table></div><p class="dc-note">The green zero is a placeholder; it does not change the value.</p></div>
<h3>Use column addition</h3>
<p>Start at the rightmost column. Whenever a column totals ten or more, write its ones digit and carry the number of tens into the next place-value column.</p>
<div class="dc-model"><p><strong>Calculate 8.6 + 3.78</strong></p><div class="dc-scroll"><table class="dc-table" style="min-width:284px"><thead><tr><th class="dc-rowlabel" scope="col">Place value</th><th scope="col">10</th><th scope="col">1</th><th class="dc-point" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th></tr></thead><tbody><tr class=""><th scope="row" class="dc-rowlabel">Carry</th><td class="dc-carry">1</td><td class="dc-carry">1</td><td class="dc-point"></td><td class="dc-carry"></td><td class="dc-carry"></td></tr><tr class=""><th scope="row" class="dc-rowlabel">First</th><td class=""></td><td class="">8</td><td class="dc-point">.</td><td class="">6</td><td class="dc-pad">0</td></tr><tr class=""><th scope="row" class="dc-rowlabel">+ Second</th><td class=""></td><td class="">3</td><td class="dc-point">.</td><td class="">7</td><td class="">8</td></tr><tr class="dc-result-row"><th scope="row" class="dc-rowlabel">Answer</th><td class="">1</td><td class="">2</td><td class="dc-point">.</td><td class="">3</td><td class="">8</td></tr></tbody></table></div><p class="dc-equation">8.60 + 3.78 = 12.38</p><p class="dc-note">6 tenths + 7 tenths = 13 tenths. That is 1 one and 3 tenths. Keep the decimal point aligned in the answer.</p></div>
<h3>Use column subtraction</h3>
<p>Start at the rightmost column. If the top digit is too small, exchange from the next available place value to its left. For example, 1 one can be exchanged for 10 tenths. Sometimes an exchange must pass through zero columns.</p>
<div class="dc-model"><p><strong>Calculate 10.2 − 3.78</strong></p><div class="dc-scroll"><table class="dc-table" style="min-width:284px"><thead><tr><th class="dc-rowlabel" scope="col">Place value</th><th scope="col">10</th><th scope="col">1</th><th class="dc-point" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th></tr></thead><tbody><tr class=""><th scope="row" class="dc-rowlabel">Original</th><td class="">1</td><td class="">0</td><td class="dc-point">.</td><td class="">2</td><td class="dc-pad">0</td></tr><tr class=""><th scope="row" class="dc-rowlabel">Exchanged</th><td class="dc-exchanged">0</td><td class="dc-exchanged">9</td><td class="dc-point">.</td><td class="dc-exchanged">11</td><td class="dc-exchanged">10</td></tr><tr class=""><th scope="row" class="dc-rowlabel">− Second</th><td class=""></td><td class="">3</td><td class="dc-point">.</td><td class="">7</td><td class="">8</td></tr><tr class="dc-result-row"><th scope="row" class="dc-rowlabel">Answer</th><td class=""></td><td class="">6</td><td class="dc-point">.</td><td class="">4</td><td class="">2</td></tr></tbody></table></div><p class="dc-equation">10.20 − 3.78 = 6.42</p><p class="dc-note">The exchanged top row records the digits used in each column at the time of subtraction. First exchange a tenth into hundredths. Then exchange a ten through the ones column into the tenths column.</p></div>
<h3>Check your answer</h3>
<p>Estimate before calculating. For example, 8.6 + 3.78 is approximately 9 + 4 = 13, so 12.38 is sensible. Check an exact subtraction using addition: 6.42 + 3.78 = 10.20.</p>
<h3>Explore written decimal calculations</h3>
<p>Choose addition or subtraction and enter two non-negative numbers (up to 999.999, with at most three decimal places). The activity lines up the places, adds placeholder zeros and guides you through each column. For subtraction, the first number must be at least as large as the second.</p>
<div class="dc-explorer" id="dc-explorer">
<form class="dc-toolbar" id="dc-start-form" novalidate>
<label class="dc-field" for="dc-op">Operation<select id="dc-op"><option value="+">Add</option><option value="-">Subtract</option></select></label>
<label class="dc-field" for="dc-a">First number<input id="dc-a" type="text" inputmode="decimal" maxlength="7" value="8.6" autocomplete="off"></label>
<label class="dc-field" for="dc-b">Second number<input id="dc-b" type="text" inputmode="decimal" maxlength="7" value="3.78" autocomplete="off"></label>
<button class="dc-btn" type="submit">Set up calculation</button><button class="dc-btn secondary" id="dc-example" type="button">Try another example</button>
</form><p class="dc-feedback" id="dc-setup-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="dc-panel" hidden>
<p class="dc-equation" id="dc-problem"></p><div id="dc-table"></div>
<div class="dc-legend"><span><i class="pad"></i>Placeholder zero</span><span><i class="active"></i>Current column</span><span><i class="exchange"></i>Exchanged digit</span></div>
<div class="dc-step" id="dc-column-step"><p class="dc-column-prompt" id="dc-column-prompt"></p><button id="dc-exchange" class="dc-btn secondary" type="button" hidden>Make an exchange</button>
<form class="dc-toolbar" id="dc-column-form" novalidate>
<label class="dc-field dc-short" for="dc-digit">Answer digit<input id="dc-digit" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label>
<label class="dc-field dc-short" id="dc-carry-field" for="dc-carry">Carry to left (0 or 1)<input id="dc-carry" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label>
<button class="dc-btn" id="dc-check" type="submit">Check column</button>
</form><p id="dc-column-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div class="dc-step" id="dc-final-step" hidden><p id="dc-final-prompt" class="dc-column-prompt">Write the complete answer, including the decimal point.</p><form class="dc-toolbar" id="dc-final-form" novalidate><label class="dc-field" for="dc-answer">Answer<input id="dc-answer" type="text" inputmode="decimal" maxlength="10" autocomplete="off"></label><button class="dc-btn" type="submit">Check answer</button></form><p class="dc-feedback" id="dc-final-feedback" role="status" aria-live="polite"></p></div>
<p class="dc-equation" id="dc-result" aria-live="polite"></p></div>
<button class="dc-btn secondary" id="dc-reset" type="button">Reset calculation</button><noscript><p>The interactive activity requires JavaScript. Use the completed column models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> aligning the final digits instead of the decimal points. For example, 5.6 + 0.28 is not 0.84. Write 5.60 + 0.28 = 5.88.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall decimal place value and written addition and subtraction of integers. A zero added after the final decimal digit does not change the number.</p></div>
</div>
<script>
(function(){
'use strict';
function parseDecimal(raw,maxInt=3,maxFrac=3){
 const s=String(raw).trim(),r=new RegExp('^(?:\\d{1,'+maxInt+'}(?:\\.\\d{1,'+maxFrac+'})?|\\.\\d{1,'+maxFrac+'})$');
 if(!r.test(s))return null;
 const [i,f='']=s.split('.'),integer=String(Number(i||'0')),precision=f.length;
 return {integer,fraction:f,precision,value:Number(integer+f),display:integer+(precision?'.'+f:'')};
}
function formatScaled(n,p){const s=String(n).padStart(p+1,'0');return p?s.slice(0,-p)+'.'+s.slice(-p):s;}
function create(a,b,op){
 const A=parseDecimal(a),B=parseDecimal(b);
 if(!A||!B||!['+','-'].includes(op))throw Error('Enter two non-negative numbers up to 999.999, using at most three decimal places.');
 const p=Math.max(A.precision,B.precision),n=A.value*10**(p-A.precision),m=B.value*10**(p-B.precision);
 if(op==='-'&&n<m)throw Error('For subtraction, the first number must be at least as large as the second.');
 const intWidth=Math.max(A.integer.length,B.integer.length)+(op==='+'?1:0),width=intWidth+p;
 function details(x){const text=x.integer.padStart(intWidth,'0')+x.fraction.padEnd(p,'0');return {digits:[...text].map(Number),leading:intWidth-x.integer.length,pad:x.precision<p?intWidth+x.precision:width};}
 const first=details(A),second=details(B);
 return {A,B,op,p,intWidth,width,n,m,answer:op==='+'?n+m:n-m,first,second,top:[...first.digits],bottom:[...second.digits],changes:Array(width).fill(false),carry:Array(width).fill(0),result:Array(width).fill(null),index:width-1,done:false};
}
function place(s,i){
 const k=s.intWidth-i-1;
 return ({3:'thousands',2:'hundreds',1:'tens',0:'ones','-1':'tenths','-2':'hundredths','-3':'thousandths'})[k];
}
function placeValue(s,i){const k=s.intWidth-i-1;return k>=0?String(10**k):'0.'+'0'.repeat(-k-1)+'1';}
function requiresExchange(s){return !s.done&&s.op==='-'&&s.top[s.index]<s.bottom[s.index];}
function exchange(s){
 if(!requiresExchange(s))throw Error('No exchange is needed in this column.');
 const i=s.index;let j=i-1;while(j>=0&&s.top[j]===0)j--;
 if(j<0)throw Error('No available place to exchange.');
 s.top[j]--;s.changes[j]=true;
 for(let k=j+1;k<i;k++){s.top[k]=9;s.changes[k]=true;}
 s.top[i]+=10;s.changes[i]=true;
 return {from:j,to:i,through:i-j-1};
}
function expected(s){
 if(s.done||requiresExchange(s))return null;
 const i=s.index;
 if(s.op==='-')return {digit:s.top[i]-s.bottom[i],carry:0};
 const sum=s.top[i]+s.bottom[i]+s.carry[i];return {digit:sum%10,carry:Math.floor(sum/10)};
}
function gradeColumn(s,d,c){
 if(s.done)return {status:'retry',message:'The written calculation is complete.'};
 if(requiresExchange(s))return {status:'retry',message:'Exchange from a larger place value first.'};
 const e=expected(s);
 if(!/^\d$/.test(String(d).trim()))return {status:'retry',message:'Enter one answer digit from 0 to 9.'};
 if(s.op==='+'&&s.index>0&&!/^[01]$/.test(String(c).trim()))return {status:'retry',message:'Enter 0 or 1 for the number carried to the next column.'};
 if(Number(d)!==e.digit)return {status:'retry',message:s.op==='+'?'Check the total for this column, including any carried digit. Write the ones digit of that total.':'Subtract the bottom digit from the exchanged top digit.'};
 if(s.op==='+'&&s.index>0&&Number(c)!==e.carry)return {status:'retry',message:'The answer digit is correct. Carry 1 if the column totals at least 10; otherwise carry 0.'};
 return {status:'correct',message:'Correct.'};
}
function advance(s,d,c){
 const g=gradeColumn(s,d,c);if(g.status!=='correct')return g;
 const e=expected(s),i=s.index;s.result[i]=e.digit;
 if(i===0){s.done=true;s.index=-1;return g;}
 if(s.op==='+')s.carry[i-1]=e.carry;
 s.index--;
 // The optional extra leading column is needed only if a carry reaches it.
 if(s.op==='+'&&s.index===0&&s.carry[0]===0&&s.first.leading>0&&s.second.leading>0){s.result[0]=0;s.index=-1;s.done=true;}
 return g;
}
function gradeFinal(s,raw){
 if(!s.done)return {status:'retry',message:'Complete all the columns first.'};
 const v=parseDecimal(raw,4,6);if(!v)return {status:'retry',message:'Enter a valid non-negative decimal or whole number.'};
 const p=Math.max(v.precision,s.p);
 if(v.value*10**(p-v.precision)!==s.answer*10**(p-s.p))return {status:'retry',message:'Read the answer row, making sure the decimal point is in the correct position.'};
 return {status:'correct',message:'Correct. The decimal points are aligned and the calculation is complete.'};
}
if(typeof module==='object'&&module.exports)module.exports={parseDecimal,formatScaled,create,place,placeValue,requiresExchange,exchange,expected,gradeColumn,advance,gradeFinal};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setup(){
 const root=document.getElementById('dc-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#dc-'+id),op=get('op'),a=get('a'),b=get('b'),startForm=get('start-form'),example=get('example'),setupFeedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),tableWrap=get('table'),step=get('column-step'),prompt=get('column-prompt'),exchangeBtn=get('exchange'),columnForm=get('column-form'),digit=get('digit'),carry=get('carry'),carryField=get('carry-field'),check=get('check'),columnFeedback=get('column-feedback'),finalStep=get('final-step'),answer=get('answer'),finalForm=get('final-form'),finalFeedback=get('final-feedback'),result=get('result'),reset=get('reset');
 const examples=[['+','8.6','3.78'],['-','10.2','3.78'],['+','9.985','0.07'],['-','7','2.456'],['+','52.7','8'],['-','100.01','0.999'],['+','0.46','0.008'],['-','6.4','2.87']];
 let s=null,exampleIndex=0;
 function say(node,message,status=''){node.textContent=message;node.dataset.outcome=status;}
 function makeTable(){
  tableWrap.replaceChildren();
  const scroll=el('div','dc-scroll'),table=el('table','dc-table');table.style.minWidth=(84+s.width*46+(s.p?16:0))+'px';table.setAttribute('aria-label','Aligned written '+(s.op==='+'?'addition':'subtraction'));
  const thead=el('thead'),head=el('tr'),firstHead=el('th','dc-rowlabel','Place value');firstHead.scope='col';head.append(firstHead);
  function pointRow(parent,tag,txt){const e=el(tag,'dc-point',txt);if(tag==='th')e.scope='col';parent.append(e);}
  for(let i=0;i<s.width;i++){if(s.p&&i===s.intWidth)pointRow(head,'th','.');const th=el('th',i===s.index?'dc-active':'',placeValue(s,i));th.scope='col';th.setAttribute('aria-label',place(s,i));head.append(th);}
  thead.append(head);table.append(thead);const tbody=el('tbody');
  function row(label,fn,rowClass='',point=true){
   const tr=el('tr',rowClass),th=el('th','dc-rowlabel',label);th.scope='row';tr.append(th);
   for(let i=0;i<s.width;i++){
    if(s.p&&i===s.intWidth)pointRow(tr,'td',point?'.':'');
    const [v,c]=fn(i),cls=(c||'')+(i===s.index?' dc-active':'');
    tr.append(el('td',cls.trim(),v===null?'':v));
   }
   tbody.append(tr);
  }
  function original(detail,i){return [i<detail.leading?'':detail.digits[i],i>=detail.pad?'dc-pad':''];}
  if(s.op==='+')row('Carry',i=>[s.carry[i]||'','dc-carry'],'',false);
  row(s.op==='+'?'First':'Original',i=>original(s.first,i));
  if(s.op==='-'&&s.changes.some(Boolean))row('Exchanged',i=>[i<s.first.leading&&!s.changes[i]?'':s.top[i],s.changes[i]?'dc-exchanged':i>=s.first.pad?'dc-pad':'']);
  row(s.op==='+'?'+ Second':'− Second',i=>original(s.second,i));
  let leading=true;
  row('Answer',i=>{const v=s.result[i];if(s.done&&leading&&i<s.intWidth-1&&v===0)return ['', ''];if(v!==null&&v!==0||i>=s.intWidth-1)leading=false;return[v,''];},'dc-result-row');
  table.append(tbody);scroll.append(table);tableWrap.append(scroll);
 }
 function current(){
  makeTable();digit.value='';carry.value='';digit.removeAttribute('aria-invalid');carry.removeAttribute('aria-invalid');
  if(s.done){step.hidden=true;finalStep.hidden=false;answer.value='';answer.removeAttribute('aria-invalid');say(finalFeedback,'Read the digits in the answer row.');return;}
  step.hidden=false;finalStep.hidden=true;const i=s.index,need=requiresExchange(s);
  exchangeBtn.hidden=!need;digit.disabled=check.disabled=need;carryField.hidden=s.op==='-'||i===0;carry.disabled=need||carryField.hidden;
  const name=place(s,i),x=s.top[i],y=s.bottom[i];
  if(need)prompt.textContent='Current column: '+name+'. '+x+' is smaller than '+y+'. Make an exchange first.';
  else if(s.op==='+')prompt.textContent='Current column: '+name+'. '+x+' + '+y+(s.carry[i]?' + '+s.carry[i]+' carried':'')+'. Write the answer digit'+(carryField.hidden?'.':' and the carry.');
  else prompt.textContent='Current column: '+name+'. '+x+' − '+y+'. Write the answer digit.';
 }
 function clear(){
  s=null;panel.hidden=true;step.hidden=false;finalStep.hidden=true;tableWrap.replaceChildren();result.textContent='';say(columnFeedback,'');say(finalFeedback,'');
 }
 function load(){
  clear();a.removeAttribute('aria-invalid');b.removeAttribute('aria-invalid');
  try{s=create(a.value,b.value,op.value);}catch(err){say(setupFeedback,err.message,'retry');if(!parseDecimal(a.value))a.setAttribute('aria-invalid','true');if(!parseDecimal(b.value))b.setAttribute('aria-invalid','true');return;}
  const pad1=s.A.precision<s.p,pad2=s.B.precision<s.p;
  say(setupFeedback,pad1||pad2?'The decimal points are aligned. Placeholder zeros are shown in green.':'The decimal points and place-value columns are aligned.','correct');
  problem.textContent=s.A.display+' '+(s.op==='+'?'+':'−')+' '+s.B.display;panel.hidden=false;say(columnFeedback,'Start with the rightmost column.');current();
 }
 startForm.addEventListener('submit',ev=>{ev.preventDefault();load();});
 for(const x of [a,b])x.addEventListener('input',()=>{clear();say(setupFeedback,'Choose Set up calculation to use the new numbers.');});
 op.addEventListener('change',()=>{clear();say(setupFeedback,'Choose Set up calculation to use the new operation.');});
 example.addEventListener('click',()=>{exampleIndex=(exampleIndex+1)%examples.length;[op.value,a.value,b.value]=examples[exampleIndex];load();});
 reset.addEventListener('click',load);
 exchangeBtn.addEventListener('click',()=>{if(!s||!requiresExchange(s))return;const ex=exchange(s);current();say(columnFeedback,'Exchanged from the '+place(s,ex.from)+' column'+(ex.through?' through '+ex.through+' intermediate column'+(ex.through===1?'':'s'):'')+' into the '+place(s,ex.to)+' column.','correct');});
 for(const x of [digit,carry])x.addEventListener('input',()=>{digit.removeAttribute('aria-invalid');carry.removeAttribute('aria-invalid');say(columnFeedback,'Check this column.');});
 columnForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||s.done)return;const old=s.index,g=advance(s,digit.value,carryField.hidden?'0':carry.value);
  if(g.status!=='correct'){say(columnFeedback,g.message,'retry');digit.setAttribute('aria-invalid','true');if(!carryField.hidden)carry.setAttribute('aria-invalid','true');return;}
  current();say(columnFeedback,'Correct: '+place(s,old)+' completed.'+(s.done?' Now write the complete answer.':' Move one column left.'),'correct');
 });
 answer.addEventListener('input',()=>{result.textContent='';answer.removeAttribute('aria-invalid');say(finalFeedback,'Check the complete answer.');});
 finalForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||!s.done)return;const g=gradeFinal(s,answer.value);say(finalFeedback,g.message,g.status);result.textContent='';
  if(g.status==='correct'){answer.removeAttribute('aria-invalid');result.textContent=s.A.display+' '+(s.op==='+'?'+':'−')+' '+s.B.display+' = '+formatScaled(s.answer,s.p);}
  else answer.setAttribute('aria-invalid','true');
 });
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
