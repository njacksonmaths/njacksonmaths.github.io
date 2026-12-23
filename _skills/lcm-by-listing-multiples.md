---
layout: skill
title: LCM by Listing Multiples
skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-by-listing-multiples
objective: Find the lowest common multiple of positive whole numbers by listing their positive multiples in order and selecting the first shared value.
hero:
  left: LCM(6, 8)
  right: '24'
  caption: 24 is the first positive multiple shared by 6 and 8
video_id: ''
video_title: Finding the lowest common multiple by listing multiples
video_plan:
- Retrieve multiples and common multiples. Define the lowest common multiple (LCM) as the smallest positive number divisible by each given number.
- List the positive multiples of 6 and 8 in increasing order, stopping at the first shared number, 24.
- Show the case where the larger number is a multiple of the smaller number. Compare 4 and 12.
- Use systematic lists to find the LCM of two numbers sharing no factor other than 1. Address zero and selecting a later common multiple.
- Apply the method to repeating events and distinguish this from grouping problems requiring the HCF.
examples:
- heading: Find the first shared multiple
  prompt: Find the LCM of 6 and 8.
  steps:
  - 'Multiples of 6: 6, 12, 18, 24.'
  - 'Multiples of 8: 8, 16, 24.'
  - The first positive number in both lists is 24.
  answer: LCM = 24
  note: Start at the number itself, not 0. Stop once the first positive shared multiple is identified.
- heading: When one number is a multiple of the other
  prompt: Find the LCM of 4 and 12.
  steps:
  - 'Multiples of 4: 4, 8, 12.'
  - The first positive multiple of 12 is 12.
  - 12 occurs in both lists.
  answer: LCM = 12
  note: When the larger number is a multiple of the smaller, the LCM equals the larger number.
- heading: List multiples of two numbers with only 1 as a common factor
  prompt: Find the LCM of 5 and 7.
  steps:
  - 'Multiples of 5: 5, 10, 15, 20, 25, 30, 35.'
  - 'Multiples of 7: 7, 14, 21, 28, 35.'
  - 35 is the first positive number the lists share.
  answer: LCM = 35
  note: Multiplying the two numbers always gives a common multiple, but it is not always the lowest.
- heading: Find when events next happen together
  prompt: Two lights flash together now. A red light flashes every 9 seconds and a blue light every 12 seconds. When will they next flash together?
  steps:
  - 'Red: 9, 18, 27, 36 seconds after now.'
  - 'Blue: 12, 24, 36 seconds after now.'
  - The earliest shared positive time is 36 seconds.
  answer: 36 seconds later
  note: The LCM finds the shortest positive time until two repeating events next coincide.
diagnostic:
- prompt: The common positive multiples of 4 and 6 start 12, 24, 36, 48. What is the LCM?
  options:
  - text: '0'
    correct: false
    feedback: Zero is a common multiple, but the LCM must be positive.
  - text: '12'
    correct: true
    feedback: Correct. 12 is the first positive value shared by both lists.
  - text: '24'
    correct: false
    feedback: 24 is a common multiple, but 12 is smaller.
  - text: '6'
    correct: false
    feedback: 6 is not a multiple of 4.
- prompt: What is the LCM of 8 and 24?
  options:
  - text: '8'
    correct: false
    feedback: 8 is not a positive multiple of 24.
  - text: '16'
    correct: false
    feedback: 16 is not a multiple of 24.
  - text: '24'
    correct: true
    feedback: Correct. 24 is already a multiple of 8.
  - text: '192'
    correct: false
    feedback: 192 is a common multiple, but 24 is smaller.
- prompt: Which statement about the LCM of two positive whole numbers is always true?
  options:
  - text: It is at least as large as the larger number.
    correct: true
    feedback: Correct. Each positive multiple is at least as large as the number itself.
  - text: It is the product of the numbers.
    correct: false
    feedback: The LCM of 4 and 6 is 12, not 24.
  - text: It is the smaller number.
    correct: false
    feedback: The LCM of 3 and 5 is 15, which is greater than either.
  - text: It is always even.
    correct: false
    feedback: The LCM of 3 and 5 is 15.
practice:
- heading: Choose the lowest common multiple
  items:
  - prompt: The common positive multiples of 3 and 4 start 12, 24, 36, 48. Find their LCM.
    answer_type: integer
    answer: '12'
    solution: The first positive shared value is 12.
    misconceptions:
    - answer: '24'
      feedback: 24 is a common multiple but is not the lowest.
    - answer: '0'
      feedback: The LCM must be positive.
  - prompt: Find the LCM of 4 and 10 by listing multiples.
    answer_type: integer
    answer: '20'
    solution: |-
      Multiples of 4: 4, 8, 12, 16, 20.
      Multiples of 10: 10, 20.
      The first shared value is 20.
    misconceptions:
    - answer: '40'
      feedback: 40 is common, but 20 is smaller.
  - prompt: Find the LCM of 6 and 9 by listing multiples.
    answer_type: integer
    answer: '18'
    solution: |-
      Multiples of 6: 6, 12, 18.
      Multiples of 9: 9, 18.
      LCM = 18.
  - prompt: Find the LCM of 7 and 21.
    answer_type: integer
    answer: '21'
    solution: |-
      Multiples of 7: 7, 14, 21.
      21 is the first positive multiple of 21. The LCM is 21.
- heading: Compare complete lists up to the first common multiple
  items:
  - prompt: Find the LCM of 8 and 12.
    answer_type: integer
    answer: '24'
    solution: |-
      Multiples of 8: 8, 16, 24.
      Multiples of 12: 12, 24.
      LCM = 24.
    misconceptions:
    - answer: '96'
      feedback: 96 is common, but 24 is smaller.
  - prompt: Find the LCM of 9 and 15.
    answer_type: integer
    answer: '45'
    solution: |-
      Multiples of 9: 9, 18, 27, 36, 45.
      Multiples of 15: 15, 30, 45.
      LCM = 45.
  - prompt: Find the LCM of 11 and 6.
    answer_type: integer
    answer: '66'
    solution: |-
      Multiples of 11: 11, 22, 33, 44, 55, 66.
      Multiples of 6: 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66.
      LCM = 66.
  - prompt: Find the LCM of 14 and 20.
    answer_type: integer
    answer: '140'
    solution: |-
      Multiples of 14: 14, 28, 42, 56, 70, 84, 98, 112, 126, 140.
      Multiples of 20: 20, 40, 60, 80, 100, 120, 140.
      LCM = 140.
- heading: Reason and solve problems
  items:
  - prompt: Find the LCM of 16 and 24.
    answer_type: integer
    answer: '48'
    solution: |-
      Multiples of 16: 16, 32, 48.
      Multiples of 24: 24, 48.
      LCM = 48.
  - prompt: 'Extension: Find the LCM of 4, 6 and 9.'
    answer_type: integer
    answer: '36'
    solution: |-
      Common multiples of 4 and 6 start 12, 24, 36.
      Multiples of 9 start 9, 18, 27, 36.
      36 is the first positive multiple shared by all three.
  - prompt: Two bells ring together at 10:00. The first rings every 8 minutes and the second every 14 minutes. In how many minutes will they next ring together, and how many times will each bell ring after 10:00 up to and including that moment?
    answer_type: multi_part
    parts:
    - label: Minutes until they next ring together
      answer_type: integer
      answer: '56'
    - label: Number of rings of the first bell
      answer_type: integer
      answer: '7'
    - label: Number of rings of the second bell
      answer_type: integer
      answer: '4'
    solution: |-
      Multiples of 8: 8, 16, 24, 32, 40, 48, 56.
      Multiples of 14: 14, 28, 42, 56.
      They coincide 56 minutes later, at 10:56. Counting the multiples gives 7 rings of the first bell and 4 of the second.
  - prompt: Which number has an LCM of exactly 36 with 12?
    answer_type: choice
    answer: '9'
    choices:
    - '6'
    - '8'
    - '9'
    - '24'
    solution: LCM(6, 12) = 12; LCM(8, 12) = 24; LCM(9, 12) = 36; LCM(24, 12) = 24. The correct choice is 9.
challenge:
  prompt: A positive whole number is less than 24. Its LCM with 12 is exactly 60. Find all possible numbers by listing multiples. Explain why not every factor of 60 works using the checks below.
  answer_type: multi_part
  parts:
  - label: All positive factors of 60 less than 24 (possible candidates)
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 3
    - 4
    - 5
    - 6
    - 10
    - 12
    - 15
    - 20
    input_hint: Separate your numbers with commas.
  - label: All possible numbers whose LCM with 12 is exactly 60
    answer_type: solution_set
    answer:
    - 5
    - 10
    - 15
    - 20
    input_hint: Separate your numbers with commas.
  - label: LCM of 12 and 6
    answer_type: integer
    answer: '12'
  - label: LCM of 12 and 20
    answer_type: integer
    answer: '60'
  solution: |-
    Any possible number must divide 60 exactly. The candidates less than 24 are 1, 2, 3, 4, 5, 6, 10, 12, 15 and 20.
    The multiples of 12 up to 60 are 12, 24, 36, 48, 60. The candidates 1, 2, 3, 4, 6 and 12 divide 12, so their LCM with 12 is only 12.
    The candidates 5, 10, 15 and 20 each divide 60 but none divides 12, 24, 36 or 48. Thus the first common multiple is 60 for each.
    The possible numbers are 5, 10, 15 and 20.
related:
- kind: Prerequisite
  title: Common Factors and Common Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--common-factors-and-common-multiples
  description: Identify multiples shared by two lists.
- kind: Next skill
  title: HCF Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-using-prime-factors
  description: Use prime factorisations to find the highest common factor.
- kind: Related skill
  title: LCM Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-using-prime-factors
  description: Use prime factorisations to find the LCM efficiently.
- kind: Related skill
  title: HCF and LCM Problem Solving
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-and-lcm-problem-solving
  description: Decide whether grouping or repeating events require HCF or LCM.
- kind: Related skill
  title: Combining Two Ratios with a Common Term
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--combining-ratios--combining-two-ratios-with-a-common-term
  description: Scale ratios to match the shared term using a common multiple.
---
<style>
.lc-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.lc-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.lc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:.7rem;margin:.7rem 0}
.lc-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.lc-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.lc-chip-row{display:flex;gap:5px;flex-wrap:wrap;margin:.45rem 0}
.lc-chip{display:inline-flex;justify-content:center;align-items:center;min-width:31px;min-height:30px;padding:6px 9px;border-radius:7px;border:1px solid #d9e4e8;background:#f0f3f4;color:#526877;font-weight:700;font-variant-numeric:tabular-nums;box-sizing:border-box}
.lc-chip.lc-shared{background:#dceeea;border-color:#88b9ad;color:#075d55;box-shadow:inset 0 -2px 0 #88b9ad}
.lc-chip.lc-lowest{background:#087c73;color:#fff;border-color:#087c73;box-shadow:none}
.lc-shared-card{background:#e5f2ee;border:1px solid #a7c6bc;border-radius:9px;padding:12px;margin-top:.7rem;color:#075d55}
.lc-equation{font-size:1.15rem;font-weight:750;color:#075d55;margin:.6rem 0}
.lc-explorer{max-width:760px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.lc-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.lc-field{flex:1;min-width:96px}
.lc-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.lc-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.lc-submit,.lc-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.lc-submit:not(:disabled):hover{background:#086960}
.lc-reset{color:#23445e;background:white;border-color:#a8c6cc}
.lc-reset:not(:disabled):hover{background:#dceeea}
.lc-submit:disabled,.lc-reset:disabled{opacity:.55;cursor:not-allowed}
.lc-explorer input:focus-visible,.lc-submit:focus-visible,.lc-reset:focus-visible,.lc-option:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.lc-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.lc-option{border:1px solid #a8c6cc;background:white;border-radius:7px;min-height:42px;min-width:42px;padding:6px 9px;font-size:1rem;font-weight:750;color:#23445e;cursor:pointer}
.lc-option[aria-pressed="true"]{background:#dceeea;border-color:#88b9ad;color:#075d55;outline:2px solid #278a83;outline-offset:-1px}
.lc-option[data-result="correct"]{background:#c8e8df;color:#075d55;border-color:#087c73}
.lc-option[data-result="wrong"]{background:#fbeed8;color:#855617;border-color:#dbb87d;outline-color:#b17a23}
.lc-label{font-size:.9rem;font-weight:750;color:#23445e;margin-top:7px}
.lc-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.lc-feedback[data-outcome="correct"]{color:#075d55}
.lc-feedback[data-outcome="retry"],.lc-feedback[data-outcome="error"]{color:#855617}
</style>
<div class="knowledge-text">
<h3>What is the lowest common multiple?</h3>
<p>The lowest common multiple (LCM) of two positive whole numbers is the smallest positive whole number that is a multiple of both. List the positive multiples in order until you reach the first number that appears in both lists.</p>
<div class="lc-model"><div class="lc-grid"><div class="lc-card"><strong>Multiples of 6</strong><div class="lc-chip-row"><span class="lc-chip">6</span><span class="lc-chip">12</span><span class="lc-chip">18</span><span class="lc-chip lc-shared lc-lowest">24</span><span class="lc-chip">30</span><span class="lc-chip">36</span><span class="lc-chip">42</span><span class="lc-chip lc-shared">48</span></div><p class="lc-note">Add 6 each time.</p></div>
<div class="lc-card"><strong>Multiples of 8</strong><div class="lc-chip-row"><span class="lc-chip">8</span><span class="lc-chip">16</span><span class="lc-chip lc-shared lc-lowest">24</span><span class="lc-chip">32</span><span class="lc-chip">40</span><span class="lc-chip lc-shared">48</span></div><p class="lc-note">Add 8 each time.</p></div></div>
<div class="lc-shared-card"><strong>Common multiples shown</strong><div class="lc-chip-row"><span class="lc-chip lc-shared lc-lowest">24</span><span class="lc-chip lc-shared">48</span></div><p class="lc-equation">LCM(6, 8) = 24</p></div><p class="lc-note">24 = 6 × 4 and 24 = 8 × 3. Both lists reach 24 before any other shared positive number. A later common multiple, such as 48, is not the LCM.</p></div>
<h3>List multiples in increasing order</h3>
<ol><li>Start with each number itself (its first positive multiple).</li><li>Add that number repeatedly to generate its next multiples, without skipping any.</li><li>Extend the lists until a positive number appears in both.</li><li>Choose the first shared value. This is the LCM.</li></ol>
<div class="lc-grid"><div class="lc-card"><strong>LCM equals the larger number</strong><p>Multiples of 3: 3, 6, 9, 12.</p><p>Multiples of 12: 12.</p><p class="lc-equation">LCM(3, 12) = 12</p><p class="lc-note">12 is already a multiple of 3.</p></div>
<div class="lc-card"><strong>The product is not always the LCM</strong><p>Multiples of 4: 4, 8, 12.</p><p>Multiples of 6: 6, 12.</p><p class="lc-equation">LCM(4, 6) = 12</p><p class="lc-note">4 × 6 = 24 is a common multiple, but 12 is smaller.</p></div></div>
<h3>Explore the LCM by extending lists</h3>
<p>Choose two whole numbers from 1 to 15. Start with their first three positive multiples and extend either list as needed. When a number appears in both, enter the smallest shared value and check it.</p>
<div id="lc-explorer" class="lc-explorer">
<form id="lc-form" novalidate><div class="lc-controls"><div class="lc-field"><label for="lc-a">First number</label><input id="lc-a" type="text" inputmode="numeric" value="6" maxlength="2" autocomplete="off"></div><div class="lc-field"><label for="lc-b">Second number</label><input id="lc-b" type="text" inputmode="numeric" value="8" maxlength="2" autocomplete="off"></div><button class="lc-submit" type="submit">Start lists</button></div></form>
<div class="lc-grid"><div class="lc-card"><strong id="lc-title-a">Multiples of 6</strong><div id="lc-list-a" class="lc-chip-row" aria-live="polite"></div><p id="lc-step-a" class="lc-note"></p><button id="lc-add-a" type="button" class="lc-reset">Add next multiple</button></div>
<div class="lc-card"><strong id="lc-title-b">Multiples of 8</strong><div id="lc-list-b" class="lc-chip-row" aria-live="polite"></div><p id="lc-step-b" class="lc-note"></p><button id="lc-add-b" type="button" class="lc-reset">Add next multiple</button></div></div>
<div class="lc-screen"><form id="lc-answer-form" novalidate><div class="lc-controls"><div class="lc-field"><label for="lc-answer">Lowest common multiple</label><input id="lc-answer" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><button type="submit" id="lc-check" class="lc-submit">Check LCM</button><button type="button" id="lc-reset" class="lc-reset">Start again</button></div></form><p id="lc-feedback" class="lc-feedback" role="status" aria-live="polite">Compare the two lists.</p></div>
<p class="lc-note">Try 5 and 7, 4 and 12, 14 and 15, or the same number twice. Extend the list that ends with the smaller number rather than adding unnecessary multiples to the other list. Each list can show up to 15 multiples, enough for every pair in this explorer.</p>
<noscript><p class="lc-note">The explorer requires JavaScript. List multiples on paper and use the static worked examples instead.</p></noscript></div>
<h3>Use the LCM for repeating events</h3>
<div class="lc-model"><p>Two buses depart together now. Bus A departs every 6 minutes and bus B every 10 minutes.</p>
<div class="lc-grid"><div class="lc-card"><strong>Bus A: minutes after now</strong><div class="lc-chip-row"><span class="lc-chip">6</span><span class="lc-chip">12</span><span class="lc-chip">18</span><span class="lc-chip">24</span><span class="lc-chip lc-shared lc-lowest">30</span></div></div><div class="lc-card"><strong>Bus B: minutes after now</strong><div class="lc-chip-row"><span class="lc-chip">10</span><span class="lc-chip">20</span><span class="lc-chip lc-shared lc-lowest">30</span></div></div></div>
<div class="lc-shared-card"><p class="lc-equation">LCM(6, 10) = 30</p><p>The buses next depart together in 30 minutes. The LCM finds the earliest <em>positive</em> time when both schedules coincide.</p></div></div>
<div class="warning"><strong>Common mistake:</strong> choosing 0 or multiplying the original numbers without checking for a smaller positive multiple. Start with each number itself and compare the lists in order.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiples and common multiples. A multiple of a positive whole number is found by multiplying it by a whole number. A common multiple appears in both lists.</p></div>
</div>
<script>
(function(){
'use strict';
const MAX=15, LIMIT=15;
function valid(n){return Number.isSafeInteger(n)&&n>=1&&n<=MAX;}
function multiples(n,k){if(!valid(n)||!Number.isInteger(k)||k<1||k>LIMIT)throw Error('Invalid number or list length.');return Array.from({length:k},(_,i)=>n*(i+1));}
function visible(a,b,ka,kb){
 const first=multiples(a,ka),second=multiples(b,kb),common=first.filter(x=>second.includes(x));
 return {first,second,common};
}
function lcm(a,b){return visible(a,b,LIMIT,LIMIT).common[0];}
function grade(a,b,ka,kb,n){
 const v=visible(a,b,ka,kb);
 if(!Number.isSafeInteger(n)||n<1)return {status:'invalid'};
 if(!v.common.length)return {status:'extend'};
 if(!v.common.includes(n))return {status:'not-visible'};
 if(n!==v.common[0])return {status:'not-lowest'};
 return {status:'correct',value:n};
}
if(typeof module==='object'&&module.exports)module.exports={multiples,visible,lcm,grade};
if(typeof document==='undefined')return;
function setup(){
 const root=document.getElementById('lc-explorer');if(!root||root.dataset.ready==='true')return;
 const get=id=>root.querySelector('#lc-'+id);
 const form=get('form'),a=get('a'),b=get('b'),titleA=get('title-a'),titleB=get('title-b'),listA=get('list-a'),listB=get('list-b'),addA=get('add-a'),addB=get('add-b'),answerForm=get('answer-form'),answer=get('answer'),check=get('check'),reset=get('reset'),feedback=get('feedback'),stepA=get('step-a'),stepB=get('step-b');
 if([form,a,b,titleA,titleB,listA,listB,addA,addB,answerForm,answer,check,reset,feedback,stepA,stepB].some(x=>!x))return;
 root.dataset.ready='true';
 let x=null,y=null,ka=3,kb=3,solved=false;
 function say(message,status=''){feedback.textContent=message;feedback.dataset.outcome=status;}
 function chip(n,highlight,lowest){const e=document.createElement('span');e.className='lc-chip'+(highlight?' lc-shared':'')+(lowest?' lc-lowest':'');e.textContent=String(n);if(highlight)e.setAttribute('aria-label',n+(lowest?', lowest common multiple':', common multiple'));return e;}
 function draw(){
  const v=visible(x,y,ka,kb),shared=solved?new Set(v.common):new Set();
  listA.replaceChildren();listB.replaceChildren();
  for(const n of v.first)listA.append(chip(n,shared.has(n),solved&&n===v.common[0]));
  for(const n of v.second)listB.append(chip(n,shared.has(n),solved&&n===v.common[0]));
  stepA.textContent=ka+' multiples shown · add '+x+' each time';
  stepB.textContent=kb+' multiples shown · add '+y+' each time';
  addA.disabled=ka>=LIMIT;addB.disabled=kb>=LIMIT;
 }
 function clear(){
  x=y=null;ka=kb=3;solved=false;
  titleA.textContent='Multiples of first number';titleB.textContent='Multiples of second number';listA.replaceChildren();listB.replaceChildren();stepA.textContent='';stepB.textContent='';
  answer.value='';answer.removeAttribute('aria-invalid');
  for(const e of [addA,addB,answer,check,reset])e.disabled=true;
 }
 function read(input){const raw=input.value.trim(),n=Number(raw);if(!/^\d{1,2}$/.test(raw)||!valid(n)){input.setAttribute('aria-invalid','true');return null;}input.removeAttribute('aria-invalid');return n;}
 function build(){
  clear();const i=read(a),j=read(b);if(i===null||j===null){say('Enter two whole numbers from 1 to 15.','error');return;}
  x=i;y=j;titleA.textContent='Multiples of '+x;titleB.textContent='Multiples of '+y;
  answer.disabled=check.disabled=reset.disabled=false;draw();say('Compare the two lists. Add more multiples if you cannot find a shared number.');
 }
 function add(which){
  if(x===null)return;
  if(which===0&&ka<LIMIT)ka++;else if(which===1&&kb<LIMIT)kb++;else return;
  solved=false;answer.value='';answer.removeAttribute('aria-invalid');draw();say('Compare the new lists. Which is the first number that appears in both?');
 }
 function edit(){if(x!==null){solved=false;draw();}answer.removeAttribute('aria-invalid');say('Enter the smallest positive multiple you can see in both lists.');}
 form.addEventListener('submit',e=>{e.preventDefault();build();});
 for(const inp of [a,b])inp.addEventListener('input',()=>{inp.removeAttribute('aria-invalid');clear();say('Select Start lists to load your new numbers.');});
 addA.addEventListener('click',()=>add(0));addB.addEventListener('click',()=>add(1));reset.addEventListener('click',build);answer.addEventListener('input',edit);
 answerForm.addEventListener('submit',e=>{
  e.preventDefault();if(x===null)return;
  const raw=answer.value.trim(),n=Number(raw),g=grade(x,y,ka,kb,/^\d{1,3}$/.test(raw)?n:NaN);
  solved=g.status==='correct';draw();
  if(g.status==='invalid'){answer.setAttribute('aria-invalid','true');say('Enter a positive whole number. Zero is excluded from the LCM.','error');return;}
  answer.removeAttribute('aria-invalid');
  if(g.status==='correct')say('Correct. '+n+' is the first positive multiple in both lists: LCM('+x+', '+y+') = '+n+'.','correct');
  else if(g.status==='extend')say('There is not yet a shared number in the lists. Extend the list with the smaller final number first.','retry');
  else if(g.status==='not-visible')say('That number is not shown in both lists. Compare the values that appear in both.','retry');
  else say(n+' is a common multiple, but there is a smaller shared value. Look back towards the start.','retry');
 });
 build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
