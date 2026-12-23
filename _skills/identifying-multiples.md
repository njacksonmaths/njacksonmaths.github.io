---
layout: skill
title: Identifying Multiples
skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-multiples
objective: Generate multiples of a given number by using integer multipliers, identify whether a number is a multiple and find all multiples within a specified interval.
hero:
  left: 7 × 6
  right: '42'
  caption: 42 is a multiple of 7 and of 6
video_id: ''
video_title: Generating and recognising multiples
video_plan:
- 'Retrieve times-table facts: 5 × 1, 5 × 2, 5 × 3 and so on. Show how counting in fives produces positive multiples.'
- Use a number line to model equal jumps of a fixed size. Include zero and negative multiples, explaining that an integer multiplier may be positive, zero or negative.
- Show how to check a multiple by dividing the candidate by the base number. Compare a whole-number quotient with a division that has a remainder.
- Find all multiples of 8 between 50 and 90 inclusive, locating the first one in the interval and adding 8 until the next value exceeds the interval.
- 'Distinguish factors and multiples using 6 × 4 = 24: 24 is a multiple of 6 and 4; 6 and 4 are factors of 24.'
examples:
- heading: Generate the first positive multiples
  prompt: List the first five positive multiples of 7.
  steps:
  - Start with 7 × 1 = 7.
  - Multiply 7 by 2, 3, 4 and 5, or repeatedly add 7.
  - The values are 7, 14, 21, 28 and 35.
  answer: 7, 14, 21, 28, 35
  note: Zero is a multiple of 7 but is not positive. The first positive multiple is 7.
- heading: Find multiples in an interval
  prompt: List all multiples of 8 between 50 and 90 inclusive.
  steps:
  - 8 × 6 = 48, which is below 50. The next multiple is 56.
  - Add 8 to generate 64, 72, 80 and 88.
  - The next multiple is 96, which exceeds 90, so stop.
  answer: 56, 64, 72, 80, 88
  note: Inclusive means an endpoint is allowed if it is itself a multiple.
- heading: Check whether a number is a multiple
  prompt: Are 117 and 118 multiples of 9?
  steps:
  - 117 ÷ 9 = 13, an integer, so 117 = 9 × 13.
  - 118 = 9 × 13 + 1. Dividing by 9 leaves a remainder of 1.
  - Only 117 is a multiple of 9.
  answer: 117 is a multiple; 118 is not.
  note: For a positive base, a number is an integer multiple exactly when dividing by the base gives an integer quotient.
- heading: Recognise zero and negative multiples
  prompt: Which of −24, 0, 18 and 25 are multiples of 6?
  steps:
  - −24 = 6 × (−4), so −24 is a multiple.
  - 0 = 6 × 0 and 18 = 6 × 3. Both are multiples of 6.
  - 25 lies between 24 and 30, so 25 is not a multiple.
  answer: −24, 0, 18
  note: Multiples can be negative, zero or positive. If a question asks for positive multiples only, do not include zero or negatives.
diagnostic:
- prompt: Which number is a multiple of 6?
  options:
  - text: '8'
    correct: false
    feedback: 8 is not in the six times table.
  - text: '42'
    correct: true
    feedback: Correct. 6 × 7 = 42.
  - text: '32'
    correct: false
    feedback: 32 lies between 30 and 36.
  - text: '6.5'
    correct: false
    feedback: 6 × an integer cannot equal 6.5.
- prompt: Which statement about multiples of 9 is true?
  options:
  - text: 9 is the only multiple of 9.
    correct: false
    feedback: 9 × 2, 9 × 3 and so on give infinitely many more.
  - text: 0 is not a multiple of 9.
    correct: false
    feedback: 0 = 9 × 0, so it is a multiple.
  - text: −18 is a multiple of 9.
    correct: true
    feedback: Correct. 9 × (−2) = −18.
  - text: Every multiple of 9 is positive.
    correct: false
    feedback: Integer multipliers may be negative or zero.
- prompt: 4 × 6 = 24. Which statement is correct?
  options:
  - text: 24 is a multiple of 6.
    correct: true
    feedback: Correct. Multiplying 6 by 4 gives 24.
  - text: 24 is a factor of 6.
    correct: false
    feedback: 24 does not divide 6 exactly.
  - text: 6 is a multiple of 24.
    correct: false
    feedback: 6 does not equal 24 times an integer.
  - text: 4 is a multiple of 6.
    correct: false
    feedback: 4 does not equal 6 times an integer.
practice:
- heading: Generate and recognise positive multiples
  items:
  - prompt: List the first five positive multiples of 4.
    answer_type: solution_set
    answer:
    - 4
    - 8
    - 12
    - 16
    - 20
    input_hint: Separate your numbers with commas.
    solution: 4 × 1 = 4, 4 × 2 = 8, 4 × 3 = 12, 4 × 4 = 16 and 4 × 5 = 20.
  - prompt: List the first four positive multiples of 9.
    answer_type: solution_set
    answer:
    - 9
    - 18
    - 27
    - 36
    input_hint: Separate your numbers with commas.
    solution: 9 × 1, 9 × 2, 9 × 3 and 9 × 4 give 9, 18, 27, 36.
  - prompt: 'Find the missing number in these consecutive positive multiples of 15: 15, 30, □, 60, 75.'
    answer_type: integer
    answer: '45'
    solution: 30 + 15 = 45; 45 + 15 = 60.
    misconceptions:
    - answer: '40'
      feedback: The difference between consecutive multiples is 15.
  - prompt: Which of the following numbers is a multiple of 7?
    answer_type: choice
    answer: '56'
    choices:
    - '39'
    - '45'
    - '56'
    - '64'
    solution: 7 × 8 = 56. None of the other options can be written as 7 times an integer.
- heading: Find multiples within intervals and check divisibility
  items:
  - prompt: List all multiples of 11 from 30 to 75 inclusive.
    answer_type: solution_set
    answer:
    - 33
    - 44
    - 55
    - 66
    input_hint: Separate your numbers with commas.
    solution: 11 × 2 = 22 < 30. Start with 11 × 3 = 33; then 44, 55, 66. 77 > 75.
  - prompt: Find the smallest three-digit positive multiple of 12.
    answer_type: integer
    answer: '108'
    solution: 12 × 8 = 96, which has two digits. 12 × 9 = 108, the next multiple.
    misconceptions:
    - answer: '96'
      feedback: 96 is only a two-digit number.
    - answer: '120'
      feedback: 108 = 12 × 9 is smaller and also has three digits.
  - prompt: 143 is a multiple of 13. Find the integer that multiplies 13 to give 143.
    answer_type: integer
    answer: '11'
    solution: 143 ÷ 13 = 11, so 13 × 11 = 143.
  - prompt: 100 is not a multiple of 9. Find the consecutive multiples of 9 that lie immediately below and immediately above 100.
    answer_type: multi_part
    parts:
    - label: Multiple below 100
      answer_type: integer
      answer: '99'
    - label: Multiple above 100
      answer_type: integer
      answer: '108'
    solution: 9 × 11 = 99, and 9 × 12 = 108. Therefore 99 < 100 < 108, and 100 is not a multiple.
- heading: Work with signed multiples and solve problems
  items:
  - prompt: List all integer multiples of 6 from −20 to 20 inclusive.
    answer_type: solution_set
    answer:
    - -18
    - -12
    - -6
    - 0
    - 6
    - 12
    - 18
    input_hint: Separate your numbers with commas.
    solution: The integer multipliers are −3, −2, −1, 0, 1, 2 and 3. The next multiples outside the interval are −24 and 24.
  - prompt: Which of −24, −18, −16, 0 and 12 are multiples of 8? List all that apply.
    answer_type: solution_set
    answer:
    - -24
    - -16
    - 0
    input_hint: Separate your numbers with commas.
    solution: −24 = 8 × (−3), −16 = 8 × (−2), and 0 = 8 × 0. −18 and 12 do not divide by 8 exactly.
  - prompt: An alarm sounds every 7 minutes after it is switched on, first sounding at 7 minutes. List all the times, in minutes after it is switched on, when it sounds from 30 to 60 minutes inclusive.
    answer_type: solution_set
    answer:
    - 35
    - 42
    - 49
    - 56
    input_hint: Separate your numbers with commas.
    solution: The alarm sounds at positive multiples of 7. 28 is below 30, then 35, 42, 49, 56; 63 is above 60.
  - prompt: Pencils are sold in sealed packs of 18. A teacher needs at least 100 pencils and buys only whole packs. Find the smallest possible number of pencils bought and the number of packs.
    answer_type: multi_part
    parts:
    - label: Smallest number of pencils
      answer_type: integer
      answer: '108'
    - label: Number of packs
      answer_type: integer
      answer: '6'
    solution: 5 packs contain 90 pencils, which is not enough. 6 packs contain 108 pencils, the first multiple of 18 that is at least 100.
challenge:
  prompt: A number has three digits, is a multiple of 12, is between 100 and 200 inclusive, and has digits that add to 9. Find every possible number. Then find the smallest number greater than 200 that still satisfies the multiple and digit-sum conditions.
  answer_type: multi_part
  parts:
  - label: All multiples of 12 from 100 to 200
    answer_type: solution_set
    answer:
    - 108
    - 120
    - 132
    - 144
    - 156
    - 168
    - 180
    - 192
    input_hint: Separate your numbers with commas.
  - label: All numbers in the interval with digit sum 9
    answer_type: solution_set
    answer:
    - 108
    - 144
    - 180
    input_hint: Separate your numbers with commas.
  - label: Next multiple greater than 200 with digit sum 9
    answer_type: integer
    answer: '216'
  solution: |-
    The multiples of 12 in the interval are 108, 120, 132, 144, 156, 168, 180 and 192.
    Their digit sums are 9, 3, 6, 9, 12, 15, 9 and 12 respectively.
    The numbers meeting both conditions are 108, 144 and 180.
    The next multiples of 12 above 200 are 204 (digit sum 6) and 216 (digit sum 9). The next solution is 216.
related:
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Recall times-table products and related division facts.
- kind: Related skill
  title: Common Factors and Common Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--common-factors-and-common-multiples
  description: Find multiples shared by two numbers.
- kind: Related skill
  title: Identifying Factors and Factor Pairs
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-factors-and-factor-pairs
  description: Distinguish factors that divide a target from multiples made by multiplying.
- kind: Next skill
  title: Divisibility Tests
  skill_id: skill-number--properties-of-number--factors-and-multiples--divisibility-tests
  description: Use divisibility rules to check whether one number is a multiple of another.
---

<style>
.mu-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.mu-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.mu-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:.7rem;margin:.7rem 0}
.mu-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.mu-card strong{color:#23445e;display:block;margin-bottom:.3rem}
.mu-multiples{display:flex;flex-wrap:wrap;gap:6px;margin:.6rem 0}
.mu-chip{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;padding:8px 9px;background:#dceeea;border:1px solid #b4d1c7;border-radius:7px;font-weight:750;color:#075d55;min-width:54px}
.mu-chip small{color:#526877;font-weight:600;font-size:.78rem}
.mu-explorer{max-width:680px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.mu-controls{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;margin-bottom:12px}
.mu-select-wrap{flex:1;min-width:130px}
.mu-explorer label{display:block;font-size:.85rem;font-weight:750;color:#23445e;margin-bottom:5px}
.mu-explorer select,.mu-explorer input{font:inherit;box-sizing:border-box;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e}
.mu-control,.mu-check{padding:10px 12px;min-height:43px;border:1px solid #a8c6cc;border-radius:8px;background:white;color:#23445e;font-size:.9rem;font-weight:750;cursor:pointer}
.mu-control:disabled{opacity:.45;cursor:not-allowed}
.mu-control:not(:disabled):hover,.mu-tick:hover{background:#dceeea}
.mu-explorer button:focus-visible,.mu-explorer input:focus-visible,.mu-explorer select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.mu-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:11px}
.mu-scroll{overflow-x:auto;padding:4px 2px}
.mu-line{position:relative;display:grid;grid-template-columns:repeat(11,minmax(0,1fr));min-width:520px;gap:2px;padding:15px 0 3px}
.mu-line:before{content:"";position:absolute;left:4.5%;right:4.5%;height:3px;background:#9bb2bd;top:11px;border-radius:2px}
.mu-tick{position:relative;padding:11px 2px 7px;min-height:46px;border:1px solid transparent;background:white;cursor:pointer;color:#23445e;font:inherit;font-size:.9rem;font-weight:700;border-radius:6px;font-variant-numeric:tabular-nums}
.mu-tick:before{content:"";position:absolute;width:2px;height:9px;top:-8px;left:calc(50% - 1px);background:#526877}
.mu-tick[aria-pressed="true"]{color:#075d55;background:#dceeea;border-color:#88b9ad;outline:2px solid #278a83;outline-offset:-1px}
.mu-tick[aria-pressed="true"]:before{height:13px;width:4px;top:-10px;left:calc(50% - 2px);background:#087c73}
.mu-equation{font-weight:750;font-size:1.22rem;color:#075d55;margin:.65rem 0 .1rem;text-align:center;font-variant-numeric:tabular-nums}
.mu-status{text-align:center;color:#526877;font-size:.91rem;margin:.3rem 0;min-height:1.4rem}
.mu-test-row{display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap}
.mu-test-entry{flex:1;min-width:145px}
.mu-check{background:#087c73;color:white;border-color:#087c73}
.mu-check:hover{background:#086960}
.mu-answer{font-weight:700;color:#075d55;min-height:1.35rem;margin:.5rem 0}
.mu-table{width:100%;border-collapse:collapse;font-size:clamp(.86rem,2.2vw,.96rem);table-layout:fixed}
.mu-table th,.mu-table td{padding:9px 8px;text-align:left;border-bottom:1px solid #d9e4e8;overflow-wrap:anywhere}
.mu-table th{background:#e4eeef;color:#23445e}
.mu-table td:first-child{font-weight:750;color:#075d55}
</style>
<div class="knowledge-text">
<h3>What is a multiple?</h3>
<p>A multiple of a positive whole number is obtained by multiplying it by an integer. For example, the positive multiples of 5 start at 5 and increase by 5 each time. Multiples continue indefinitely in both directions.</p>
<div class="mu-model">
<div class="mu-multiples" aria-label="The first six positive multiples of five"><div class="mu-chip"><small>5 × 1</small>5</div><div class="mu-chip"><small>5 × 2</small>10</div><div class="mu-chip"><small>5 × 3</small>15</div><div class="mu-chip"><small>5 × 4</small>20</div><div class="mu-chip"><small>5 × 5</small>25</div><div class="mu-chip"><small>5 × 6</small>30</div></div>
<p class="mu-note">The first positive multiple is the number itself. Multiplying by 0 gives 0, and multiplying by a negative integer gives a negative multiple.</p>
</div>
<h3>Explore multiples on a number line</h3>
<p>Choose a number, then move left or right along its number line. Each step changes the multiplier by one and changes the multiple by the same fixed amount. Select any marked value to see its multiplication fact.</p>
<div class="mu-explorer" id="mu-explorer">
<div class="mu-controls"><div class="mu-select-wrap"><label for="mu-base">Number</label><select id="mu-base"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6" selected>6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></div><button type="button" id="mu-back" class="mu-control" aria-label="Move one multiple to the left">← Back</button><button type="button" id="mu-forward" class="mu-control" aria-label="Move one multiple to the right">Next →</button><button type="button" id="mu-reset" class="mu-control">Return to 0</button></div>
<div class="mu-screen"><div class="mu-scroll"><div id="mu-line" class="mu-line" role="group" aria-label="Number line with consecutive multiples"></div></div><p id="mu-equation" class="mu-equation" aria-live="polite">6 × 0 = 0</p><p id="mu-status" class="mu-status" aria-live="polite">0 is a multiple of 6 because 6 × 0 = 0.</p><p class="mu-note">This number line shows eleven consecutive multiples. Multiples continue beyond both ends.</p></div>
<p class="mu-note" id="mu-hint">Is your number a multiple of 6?</p>
<form id="mu-form" novalidate><div class="mu-test-row"><div class="mu-test-entry"><label for="mu-test">Test a whole number</label><input type="text" id="mu-test" placeholder="e.g. −18" inputmode="text" autocomplete="off" maxlength="7"></div><button type="submit" class="mu-check">Check multiple</button></div></form>
<p class="mu-answer" id="mu-answer" role="status" aria-live="polite"></p>
<noscript><p class="mu-note">The explorer requires JavaScript. Use the worked examples to practise instead.</p></noscript>
</div>
<h3>Check whether a number is a multiple</h3>
<p>Divide the candidate by the base number. If the quotient is an integer, the candidate is a multiple. If it is not an integer, the candidate is not a multiple.</p>
<div class="mu-grid"><div class="mu-card"><strong>Is 42 a multiple of 6?</strong><p>42 ÷ 6 = 7</p><p class="mu-note">Yes, because 6 × 7 = 42.</p></div><div class="mu-card"><strong>Is 44 a multiple of 6?</strong><p>44 = 6 × 7 + 2</p><p class="mu-note">No, because 44 is between 42 and 48 and is not equal to either.</p></div></div>
<h3>Find all multiples in a given interval</h3>
<p>Find the first multiple at or above the lower endpoint. Continue adding the base number, and stop before you pass the upper endpoint. If either endpoint is a multiple, include it when the question says inclusive.</p>
<div class="mu-model"><p><strong>Example:</strong> all multiples of 7 from 20 to 40 inclusive.</p>
<div class="mu-multiples"><span class="mu-chip"><small>7 × 3</small>21</span><span class="mu-chip"><small>7 × 4</small>28</span><span class="mu-chip"><small>7 × 5</small>35</span></div>
<p class="mu-note">The multiple before 21 is 14, below 20. The next after 35 is 42, above 40. The complete list is 21, 28, 35.</p></div>
<h3>Factors and multiples are different</h3>
<div class="mu-model"><table class="mu-table" aria-label="Comparison of factors and multiples"><thead><tr><th scope="col">Relationship</th><th scope="col">Example</th><th scope="col">Reason</th></tr></thead><tbody><tr><td>Factor</td><td>6 is a factor of 24.</td><td>24 ÷ 6 = 4</td></tr><tr><td>Multiple</td><td>24 is a multiple of 6.</td><td>6 × 4 = 24</td></tr></tbody></table></div>
<div class="warning"><strong>Common mistake:</strong> forgetting that 0 is a multiple, or listing factors instead of multiples. Read whether the question asks for positive multiples, all integer multiples in an interval, or factors. A number has infinitely many integer multiples, but a positive whole number has only finitely many positive factors.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplication facts and their related division facts. Review positive and negative integers and the meaning of zero.</p></div>
</div>
<script>
(function(){
'use strict';
function validBase(n){return Number.isSafeInteger(n)&&n>0&&n<=1000;}
function multiple(n,k){
 if(!validBase(n)||!Number.isSafeInteger(k)||!Number.isSafeInteger(n*k)) throw Error('Use a positive whole number and an integer multiplier.');
 return n*k||0;
}
function inspect(n,t){
 if(!validBase(n)||!Number.isSafeInteger(t)||Math.abs(t)>10000)throw Error('Enter a whole number from −10,000 to 10,000.');
 t=t||0;const q=Math.floor(t/n)||0,r=t-n*q;
 return {n,t,q,r,isMultiple:r===0,lower:q*n,upper:(q+1)*n};
}
function range(n,lo,hi){
 if(!validBase(n)||!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)||lo>hi||hi-lo>10000)throw Error('Choose a valid interval.');
 const a=[];
 for(let k=Math.ceil(lo/n);k<=Math.floor(hi/n);k++)a.push(multiple(n,k));
 return a;
}
if(typeof module==='object'&&module.exports)module.exports={multiple,inspect,range};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('mu-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const base=panel.querySelector('#mu-base'),line=panel.querySelector('#mu-line'),equation=panel.querySelector('#mu-equation'),status=panel.querySelector('#mu-status'),back=panel.querySelector('#mu-back'),forward=panel.querySelector('#mu-forward'),reset=panel.querySelector('#mu-reset'),form=panel.querySelector('#mu-form'),test=panel.querySelector('#mu-test'),answer=panel.querySelector('#mu-answer'),hint=panel.querySelector('#mu-hint');
 if([base,line,equation,status,back,forward,reset,form,test,answer,hint].some(x=>!x))return;
 panel.dataset.ready='true';
 let n=Number(base.value),k=0;
 const fmt=x=>String(x).replace('-','−');
 function clearTest(){answer.textContent='';test.removeAttribute('aria-invalid');hint.textContent='Is your number a multiple of '+n+'?';}
 function render(){
  const value=multiple(n,k);
  for(const button of line.querySelectorAll('button')){
   const chosen=Number(button.dataset.multiplier)===k;
   button.setAttribute('aria-pressed',String(chosen));
  }
  equation.textContent=n+' × '+(k<0?'('+fmt(k)+')':fmt(k))+' = '+fmt(value);
  status.textContent=k===0?'0 is a multiple of '+n+' because '+n+' × 0 = 0.':fmt(value)+' is '+(k<0?'a negative':'a positive')+' multiple of '+n+'.';
  back.disabled=k<=-5;forward.disabled=k>=5;
 }
 function setK(newK){k=Math.max(-5,Math.min(5,newK));render();}
 function rebuild(){
  n=Number(base.value);k=0;line.replaceChildren();
  for(let i=-5;i<=5;i++){
   const b=document.createElement('button');b.type='button';b.className='mu-tick';b.dataset.multiplier=String(i);
   b.textContent=fmt(multiple(n,i));b.setAttribute('aria-label','Select '+fmt(multiple(n,i))+', multiplier '+fmt(i));
   b.addEventListener('click',()=>setK(i));line.append(b);
  }
  render();clearTest();
 }
 base.addEventListener('change',rebuild);
 back.addEventListener('click',()=>setK(k-1));forward.addEventListener('click',()=>setK(k+1));reset.addEventListener('click',()=>setK(0));
 test.addEventListener('input',clearTest);
 form.addEventListener('submit',ev=>{
  ev.preventDefault();const raw=test.value.trim().replace(/−/g,'-');
  if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))||Math.abs(Number(raw))>10000){
   test.setAttribute('aria-invalid','true');answer.textContent='Enter a whole number from −10,000 to 10,000.';return;
  }
  test.removeAttribute('aria-invalid');
  const t=inspect(n,Number(raw));
  if(t.isMultiple)answer.textContent='Yes. '+fmt(t.t)+' = '+n+' × '+(t.q<0?'('+fmt(t.q)+')':fmt(t.q))+', so it is a multiple of '+n+'.';
  else answer.textContent='No. '+fmt(t.t)+' is between '+fmt(t.lower)+' and '+fmt(t.upper)+', two consecutive multiples of '+n+'. It is not an exact multiple.';
 });
 rebuild();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
