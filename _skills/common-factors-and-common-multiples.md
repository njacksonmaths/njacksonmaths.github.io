---
layout: skill
title: Common Factors and Common Multiples
skill_id: skill-number--properties-of-number--factors-and-multiples--common-factors-and-common-multiples
objective: Find numbers that are factors of both given numbers or multiples of both given numbers, using complete factor lists and appropriately extended multiple lists.
hero:
  left: 4 × 6
  right: '24'
  caption: 24 is a common multiple of 4 and 6
video_id: ''
video_title: Finding shared factors and shared multiples
video_plan:
- 'Retrieve the difference between factors and multiples. Explain the word common: a value shared by both lists.'
- Find complete factor lists for 18 and 24 using factor pairs. Highlight 1, 2, 3 and 6 as the common factors.
- Compare factor lists for 16 and 25. Show that 1 may be the only common positive factor, but there is always at least one.
- Generate multiples of 4 and 6 up to 36. Identify 12, 24 and 36 in both lists, explaining that positive common multiples continue indefinitely.
- Find common multiples within a given interval, ensuring the lists reach the upper endpoint. Discuss why the highest common factor and lowest common multiple will be study topics later.
examples:
- heading: Find all common positive factors
  prompt: Find all the common positive factors of 18 and 24.
  steps:
  - 'Factors of 18: 1, 2, 3, 6, 9, 18.'
  - 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.'
  - Identify every number that appears in BOTH lists.
  answer: 1, 2, 3, 6
  note: Each common factor divides both numbers exactly. Do not include numbers from just one list.
- heading: Recognise when 1 is the only common factor
  prompt: Find all the common positive factors of 16 and 25.
  steps:
  - 'Factors of 16: 1, 2, 4, 8, 16.'
  - 'Factors of 25: 1, 5, 25.'
  - Only 1 appears in both lists.
  answer: '1'
  note: Every pair of positive whole numbers has 1 as a common factor.
- heading: Find the first common positive multiples
  prompt: Find the first three common positive multiples of 4 and 6.
  steps:
  - 'Multiples of 4: 4, 8, 12, 16, 20, 24, 28, 32, 36, …'
  - 'Multiples of 6: 6, 12, 18, 24, 30, 36, …'
  - The first three shared values are 12, 24 and 36.
  answer: 12, 24, 36
  note: There are infinitely many common multiples. The question asks for the first three positive ones, so do not include 0.
- heading: Find common multiples within an interval
  prompt: List all common multiples of 8 and 12 from 30 to 100 inclusive.
  steps:
  - 'Multiples of 8 in the interval: 32, 40, 48, 56, 64, 72, 80, 88, 96.'
  - 'Multiples of 12 in the interval: 36, 48, 60, 72, 84, 96.'
  - Compare both lists. Include every shared value within the interval.
  answer: 48, 72, 96
  note: 24 is also a common multiple, but lies outside the requested interval.
diagnostic:
- prompt: Which list contains all the common positive factors of 12 and 20?
  options:
  - text: 1, 2, 4, 5
    correct: false
    feedback: 5 divides 20 but not 12.
  - text: 1, 2, 4
    correct: true
    feedback: Correct. Each of these divides both 12 and 20 exactly.
  - text: 2, 4
    correct: false
    feedback: 1 is also a factor of both numbers.
  - text: 12, 20
    correct: false
    feedback: Neither 12 nor 20 divides both numbers.
- prompt: Which number is a common multiple of 6 and 8?
  options:
  - text: '18'
    correct: false
    feedback: 18 is divisible by 6, but not by 8.
  - text: '16'
    correct: false
    feedback: 16 is divisible by 8, but not by 6.
  - text: '48'
    correct: true
    feedback: Correct. 48 = 6 × 8 and 48 = 8 × 6.
  - text: '36'
    correct: false
    feedback: 36 is divisible by 6, but not by 8.
- prompt: The first five positive multiples of 6 and the first five of 7 have no shared values. What should you do?
  options:
  - text: Extend the lists until a shared multiple is found.
    correct: true
    feedback: Correct. For example, 42 is a common multiple of 6 and 7.
  - text: Conclude that there are no common multiples.
    correct: false
    feedback: Multiples continue indefinitely; a short list is not conclusive.
  - text: Choose 6 because it is smaller.
    correct: false
    feedback: 6 is not a multiple of 7.
  - text: Choose 1 because it is a common factor.
    correct: false
    feedback: A common factor and a common multiple are different.
practice:
- heading: Find common factors
  items:
  - prompt: List all the common positive factors of 12 and 18.
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 3
    - 6
    input_hint: Separate your numbers with commas.
    solution: |-
      Factors of 12: 1, 2, 3, 4, 6, 12.
      Factors of 18: 1, 2, 3, 6, 9, 18.
      Shared factors: 1, 2, 3, 6.
  - prompt: List all the common positive factors of 20 and 30.
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 5
    - 10
    input_hint: Separate your numbers with commas.
    solution: |-
      Factors of 20: 1, 2, 4, 5, 10, 20.
      Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30.
      Shared factors: 1, 2, 5, 10.
  - prompt: List all the common positive factors of 14 and 25.
    answer_type: solution_set
    answer:
    - 1
    input_hint: Separate your numbers with commas.
    solution: |-
      Factors of 14: 1, 2, 7, 14.
      Factors of 25: 1, 5, 25.
      Only 1 appears in both lists.
  - prompt: Which number is a common factor of 24 and 40?
    answer_type: choice
    answer: '8'
    choices:
    - '6'
    - '8'
    - '10'
    - '12'
    solution: 24 ÷ 8 = 3 and 40 ÷ 8 = 5. Both divisions give integer answers. The other options fail to divide at least one number.
- heading: Find common multiples
  items:
  - prompt: List the first four common positive multiples of 3 and 4.
    answer_type: solution_set
    answer:
    - 12
    - 24
    - 36
    - 48
    input_hint: Separate your numbers with commas.
    solution: Compare successive positive multiples of 3 and 4 up to 48. The shared values are 12, 24, 36 and 48.
  - prompt: List all common positive multiples of 5 and 8 up to 100 inclusive.
    answer_type: solution_set
    answer:
    - 40
    - 80
    input_hint: Separate your numbers with commas.
    solution: |-
      Multiples of 8 up to 100: 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96.
      Only 40 and 80 are also multiples of 5.
  - prompt: Which number is a common multiple of 9 and 12?
    answer_type: choice
    answer: '36'
    choices:
    - '18'
    - '24'
    - '27'
    - '36'
    solution: 36 = 9 × 4 and 36 = 12 × 3. It is a multiple of both.
  - prompt: List all common multiples of 4 and 10 from 30 to 100 inclusive.
    answer_type: solution_set
    answer:
    - 40
    - 60
    - 80
    - 100
    input_hint: Separate your numbers with commas.
    solution: |-
      Multiples of 10 in the interval are 30, 40, 50, 60, 70, 80, 90, 100.
      Check each for divisibility by 4. The shared values are 40, 60, 80 and 100.
- heading: Reason and solve problems
  items:
  - prompt: 'Extension: list all common positive factors of 18, 27 and 45.'
    answer_type: solution_set
    answer:
    - 1
    - 3
    - 9
    input_hint: Separate your numbers with commas.
    solution: |-
      Factors of 18: 1, 2, 3, 6, 9, 18.
      Factors of 27: 1, 3, 9, 27.
      Factors of 45: 1, 3, 5, 9, 15, 45.
      The factors in all three lists are 1, 3, 9.
  - prompt: Sam claims that the common positive factors of 24 and 36 are 1, 2, 4 and 8. Identify the incorrect value in Sam’s list and all missing common factors.
    answer_type: multi_part
    parts:
    - label: Incorrect value
      answer_type: integer
      answer: '8'
    - label: Missing common factors
      answer_type: solution_set
      answer:
      - 3
      - 6
      - 12
      input_hint: Separate your numbers with commas.
    solution: |-
      Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.
      Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36.
      Common factors: 1, 2, 3, 4, 6, 12. 8 is not a factor of 36. Sam missed 3, 6 and 12.
  - prompt: Two lights flash together at time 0. One flashes every 6 seconds and the other every 10 seconds. List every time after 0 and up to 120 seconds inclusive when both flash together.
    answer_type: solution_set
    answer:
    - 30
    - 60
    - 90
    - 120
    input_hint: Separate your numbers with commas.
    solution: Compare the positive multiples of 6 and 10 up to 120. The shared values are 30, 60, 90 and 120 seconds. Time 0 is excluded.
  - prompt: Find all common positive factors of 16 and 24, and all their common positive multiples up to 100 inclusive.
    answer_type: multi_part
    parts:
    - label: Common positive factors
      answer_type: solution_set
      answer:
      - 1
      - 2
      - 4
      - 8
      input_hint: Separate your numbers with commas.
    - label: Common positive multiples up to 100
      answer_type: solution_set
      answer:
      - 48
      - 96
      input_hint: Separate your numbers with commas.
    solution: |-
      Factors of 16: 1, 2, 4, 8, 16. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Shared: 1, 2, 4, 8.
      Positive multiples of 24 up to 100: 24, 48, 72, 96. The values also divisible by 16 are 48 and 96.
challenge:
  prompt: A whole number lies from 1 to 120 inclusive. It is a common multiple of 6 and 10, and its common positive factors with 24 are exactly 1, 2, 3 and 6. Find every possible number and explain why the other candidates do not satisfy both conditions.
  answer_type: multi_part
  parts:
  - label: All common positive multiples of 6 and 10 up to 120
    answer_type: solution_set
    answer:
    - 30
    - 60
    - 90
    - 120
    input_hint: Separate your numbers with commas.
  - label: All numbers satisfying both conditions
    answer_type: solution_set
    answer:
    - 30
    - 90
    input_hint: Separate your numbers with commas.
  - label: Common positive factors of 60 and 24
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 3
    - 4
    - 6
    - 12
    input_hint: Separate your numbers with commas.
  solution: |-
    Common positive multiples of 6 and 10 up to 120 are 30, 60, 90 and 120.
    The positive factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24. Test these against each candidate.
    30 and 90 each share precisely 1, 2, 3 and 6 with 24.
    60 shares 1, 2, 3, 4, 6 and 12, so it has too many common factors.
    120 is a multiple of 24, so it shares every positive factor of 24, including 4, 8, 12 and 24.
    The solutions are 30 and 90.
related:
- kind: Prerequisite
  title: Identifying Factors and Factor Pairs
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-factors-and-factor-pairs
  description: List every positive factor using factor pairs.
- kind: Prerequisite
  title: Identifying Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-multiples
  description: Generate positive multiples and check whether a value is a multiple.
- kind: Related skill
  title: Combining Two Ratios with a Common Term
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--combining-ratios--combining-two-ratios-with-a-common-term
  description: Use a shared multiple to match quantities before combining two ratios.
- kind: Related skill
  title: HCF by Listing Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-by-listing-factors
  description: Select the largest of the shared factors.
- kind: Related skill
  title: LCM by Listing Multiples
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-by-listing-multiples
  description: Select the first positive shared multiple.
- kind: Next skill
  title: Primes and Composite Numbers
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--primes-and-composite-numbers
  description: Classify numbers by their positive factors.
---

<style>
.cm-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.cm-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.cm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:.7rem;margin:.7rem 0}
.cm-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.cm-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.cm-chip-row{display:flex;flex-wrap:wrap;gap:5px;margin:.5rem 0}
.cm-chip{display:inline-flex;padding:6px 9px;min-width:31px;min-height:30px;box-sizing:border-box;justify-content:center;align-items:center;background:#f0f3f4;color:#526877;font-weight:700;border:1px solid #d9e4e8;border-radius:7px;font-variant-numeric:tabular-nums}
.cm-chip.cm-shared{background:#dceeea;border:1px solid #88b9ad;color:#075d55;font-weight:750;box-shadow:inset 0 -2px 0 #88b9ad}
.cm-common-card{background:#e5f2ee;border:1px solid #a7c6bc;border-radius:9px;padding:12px;margin-top:.7rem}
.cm-common-card strong{color:#075d55;display:block}
.cm-explorer{max-width:760px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.cm-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.cm-field{flex:1;min-width:85px}
.cm-wide{flex:1.5;min-width:140px}
.cm-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.cm-explorer input,.cm-explorer select{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.cm-submit{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.cm-submit:hover{background:#086960}
.cm-submit:focus-visible,.cm-explorer input:focus-visible,.cm-explorer select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.cm-empty{color:#526877;font-size:.88rem}
.cm-list-scroll{max-height:190px;overflow:auto;align-content:flex-start}
.cm-status{color:#075d55;font-weight:700;margin:.6rem 0 0;min-height:1.3rem}
.cm-key{display:flex;align-items:center;gap:6px;color:#526877;font-size:.85rem;margin:.4rem 0}
.cm-key .cm-chip{min-width:24px;min-height:21px;padding:2px 6px}
.cm-equation{font-weight:750;color:#075d55;font-size:1.1rem;margin:.5rem 0}
</style>
<div class="knowledge-text">
<h3>What does common mean?</h3>
<p>A common factor divides both numbers exactly. A common multiple is a multiple of both numbers. To find common values, look for numbers that appear in both lists.</p>
<h3>Compare factor lists</h3>
<p>Use factor pairs to make each list complete, then identify the shared values. For example, 12 and 18 have these positive factors:</p>
<div class="cm-model"><div class="cm-grid">
<div class="cm-card"><strong>Factors of 12</strong><div class="cm-chip-row"><span class="cm-chip cm-shared" aria-label="1, shared">1</span><span class="cm-chip cm-shared" aria-label="2, shared">2</span><span class="cm-chip cm-shared" aria-label="3, shared">3</span><span class="cm-chip">4</span><span class="cm-chip cm-shared" aria-label="6, shared">6</span><span class="cm-chip">12</span></div></div>
<div class="cm-card"><strong>Factors of 18</strong><div class="cm-chip-row"><span class="cm-chip cm-shared" aria-label="1, shared">1</span><span class="cm-chip cm-shared" aria-label="2, shared">2</span><span class="cm-chip cm-shared" aria-label="3, shared">3</span><span class="cm-chip cm-shared" aria-label="6, shared">6</span><span class="cm-chip">9</span><span class="cm-chip">18</span></div></div>
</div><div class="cm-common-card"><strong>Common positive factors</strong><div class="cm-chip-row"><span class="cm-chip cm-shared" aria-label="1, shared">1</span><span class="cm-chip cm-shared" aria-label="2, shared">2</span><span class="cm-chip cm-shared" aria-label="3, shared">3</span><span class="cm-chip cm-shared" aria-label="6, shared">6</span></div></div>
<p class="cm-note">Every positive whole number has 1 as a factor, so there is always at least one common positive factor. A list of positive factors is finite.</p></div>
<h3>Compare multiple lists</h3>
<p>List successive positive multiples of both numbers. Continue until you have enough common values, or until both lists reach the specified upper limit. For example, find the common positive multiples of 4 and 6 up to 36.</p>
<div class="cm-model"><div class="cm-grid">
<div class="cm-card"><strong>Multiples of 4 up to 36</strong><div class="cm-chip-row"><span class="cm-chip">4</span><span class="cm-chip">8</span><span class="cm-chip cm-shared" aria-label="12, shared">12</span><span class="cm-chip">16</span><span class="cm-chip">20</span><span class="cm-chip cm-shared" aria-label="24, shared">24</span><span class="cm-chip">28</span><span class="cm-chip">32</span><span class="cm-chip cm-shared" aria-label="36, shared">36</span></div></div>
<div class="cm-card"><strong>Multiples of 6 up to 36</strong><div class="cm-chip-row"><span class="cm-chip">6</span><span class="cm-chip cm-shared" aria-label="12, shared">12</span><span class="cm-chip">18</span><span class="cm-chip cm-shared" aria-label="24, shared">24</span><span class="cm-chip">30</span><span class="cm-chip cm-shared" aria-label="36, shared">36</span></div></div>
</div><div class="cm-common-card"><strong>Common positive multiples up to 36</strong><div class="cm-chip-row"><span class="cm-chip cm-shared" aria-label="12, shared">12</span><span class="cm-chip cm-shared" aria-label="24, shared">24</span><span class="cm-chip cm-shared" aria-label="36, shared">36</span></div></div>
<p class="cm-note">The lists are only complete within the stated interval. There are infinitely many common positive multiples. Zero is also a common integer multiple, but it is not positive.</p></div>
<h3>Explore common factors and common multiples</h3>
<p>Choose two positive whole numbers and compare their factor lists or positive multiple lists. Shared values are highlighted in both lists and collected below. For multiples, vary the upper limit to see how new common multiples appear.</p>
<div id="cm-explorer" class="cm-explorer">
<form id="cm-form" novalidate><div class="cm-controls">
<div class="cm-field"><label for="cm-a">First number</label><input id="cm-a" value="12" inputmode="numeric" autocomplete="off" maxlength="2" type="text"></div>
<div class="cm-field"><label for="cm-b">Second number</label><input id="cm-b" value="18" inputmode="numeric" autocomplete="off" maxlength="2" type="text"></div>
<div class="cm-wide"><label for="cm-mode">Compare</label><select id="cm-mode"><option value="factors" selected>Positive factors</option><option value="multiples">Positive multiples</option></select></div>
<div class="cm-field" id="cm-limit-wrap" hidden><label for="cm-limit">Up to</label><select id="cm-limit" disabled><option value="36">36</option><option value="72" selected>72</option><option value="120">120</option><option value="180">180</option></select></div>
<button type="submit" class="cm-submit">Compare</button></div></form>
<div class="cm-key"><span class="cm-chip cm-shared">✓</span> Highlighted values appear in both lists.</div>
<div class="cm-grid"><div class="cm-card"><strong id="cm-title-a">Positive factors of 12</strong><div class="cm-chip-row cm-list-scroll" id="cm-list-a" role="region" aria-labelledby="cm-title-a" tabindex="0"></div></div>
<div class="cm-card"><strong id="cm-title-b">Positive factors of 18</strong><div class="cm-chip-row cm-list-scroll" id="cm-list-b" role="region" aria-labelledby="cm-title-b" tabindex="0"></div></div></div>
<div class="cm-common-card"><strong id="cm-title-common">Common positive factors</strong><div id="cm-common" class="cm-chip-row cm-list-scroll" role="region" aria-labelledby="cm-title-common" tabindex="0"></div></div>
<p id="cm-status" class="cm-status" role="status" aria-live="polite"></p>
<p class="cm-note">Use numbers from 1 to 60. If the multiple lists are long, scroll within the lists to see the remaining values.</p><noscript><p class="cm-note">The interactive comparison requires JavaScript. Use the static examples and practice questions instead.</p></noscript>
</div>
<h3>Check your lists are complete</h3>
<div class="cm-grid">
<div class="cm-card"><strong>Factors</strong><p>Find every positive factor of each number using factor pairs. The common factors are exactly those that occur in both lists.</p><p class="cm-equation">Factors divide both numbers.</p></div>
<div class="cm-card"><strong>Multiples</strong><p>Extend both lists to the same upper endpoint, or until you have enough shared values. If your lists do not yet overlap, keep going: multiplying the two given numbers always produces a common multiple.</p><p class="cm-equation">Common multiples are divisible by both numbers.</p></div></div>
<div class="warning"><strong>Common mistake:</strong> including every number from the two lists instead of only the shared values, or assuming a short multiple list proves that there are no common multiples. Check each proposed common value against both numbers.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to list all positive factors and generate positive multiples. Finding common values means comparing two sets, not combining every member of the two sets.</p></div>
</div>
<script>
(function(){
'use strict';
function positive(n,max=60){return Number.isSafeInteger(n)&&n>=1&&n<=max;}
function factors(n){
 if(!positive(n))throw Error('Use a whole number from 1 to 60.');
 return Array.from({length:n},(_,i)=>i+1).filter(v=>n%v===0);
}
function multiples(n,limit){
 if(!positive(n)||!positive(limit,180))throw Error('Use a number from 1 to 60 and a limit from 1 to 180.');
 const values=[];for(let i=n;i<=limit;i+=n)values.push(i);return values;
}
function compare(a,b,mode,limit=72){
 if(!positive(a)||!positive(b))throw Error('Enter two whole numbers from 1 to 60.');
 if(mode!=='factors'&&mode!=='multiples')throw Error('Choose factors or positive multiples.');
 const listA=mode==='factors'?factors(a):multiples(a,limit),listB=mode==='factors'?factors(b):multiples(b,limit);
 const inB=new Set(listB),common=listA.filter(n=>inB.has(n));
 return {a,b,mode,limit,listA,listB,common};
}
if(typeof module==='object'&&module.exports)module.exports={factors,multiples,compare};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('cm-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const form=panel.querySelector('#cm-form'),a=panel.querySelector('#cm-a'),b=panel.querySelector('#cm-b'),mode=panel.querySelector('#cm-mode'),limit=panel.querySelector('#cm-limit'),limitWrap=panel.querySelector('#cm-limit-wrap'),titleA=panel.querySelector('#cm-title-a'),titleB=panel.querySelector('#cm-title-b'),listA=panel.querySelector('#cm-list-a'),listB=panel.querySelector('#cm-list-b'),titleCommon=panel.querySelector('#cm-title-common'),common=panel.querySelector('#cm-common'),status=panel.querySelector('#cm-status');
 if([form,a,b,mode,limit,limitWrap,titleA,titleB,listA,listB,titleCommon,common,status].some(x=>!x))return;
 panel.dataset.ready='true';
 const node=(tag,cls,text)=>{const x=document.createElement(tag);x.className=cls;x.textContent=text;return x;};
 function draw(container,values,shared){
  container.replaceChildren();
  if(!values.length){container.append(node('span','cm-empty','None in this range'));return;}
  for(const value of values){
   const isShared=shared.has(value),chip=node('span','cm-chip'+(isShared?' cm-shared':''),String(value));
   if(isShared)chip.setAttribute('aria-label',value+', shared');
   container.append(chip);
  }
 }
 function read(el){
  const raw=el.value.trim();
  if(!/^\d{1,2}$/.test(raw)||!positive(Number(raw))){el.setAttribute('aria-invalid','true');return null;}
  el.removeAttribute('aria-invalid');return Number(raw);
 }
 function render(){
  const m=mode.value,upTo=Number(limit.value);
  limit.disabled=m!=='multiples';limitWrap.hidden=m!=='multiples';
  const x=read(a),y=read(b);
  if(x===null||y===null){
   [listA,listB,common].forEach(el=>el.replaceChildren());titleA.textContent='First number';titleB.textContent='Second number';titleCommon.textContent='Common values';status.textContent='Enter two whole numbers from 1 to 60.';return;
  }
  const v=compare(x,y,m,upTo),shared=new Set(v.common);
  const label=m==='factors'?'Positive factors of ':'Positive multiples of ';
  titleA.textContent=label+x+(m==='multiples'?' up to '+upTo:'');
  titleB.textContent=label+y+(m==='multiples'?' up to '+upTo:'');
  titleCommon.textContent='Common '+(m==='factors'?'positive factors':'positive multiples up to '+upTo);
  draw(listA,v.listA,shared);draw(listB,v.listB,shared);draw(common,v.common,shared);
  if(m==='factors')status.textContent='There '+(v.common.length===1?'is 1 common positive factor.':'are '+v.common.length+' common positive factors.')+' Both complete factor lists are shown.';
  else if(v.common.length===0)status.textContent='No common positive multiples appear within this upper limit. Increase the limit or extend your lists. The product '+x+' × '+y+' = '+(x*y)+' is always a common positive multiple, even if it is outside this range.';
  else status.textContent='There '+(v.common.length===1?'is 1 common positive multiple':'are '+v.common.length+' common positive multiples')+' up to '+upTo+'. There are further common positive multiples beyond this limit.';
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();render();});
 mode.addEventListener('change',render);limit.addEventListener('change',render);
 for(const input of [a,b])input.addEventListener('input',()=>{
  input.removeAttribute('aria-invalid');[listA,listB,common].forEach(el=>el.replaceChildren());titleA.textContent='First number';titleB.textContent='Second number';titleCommon.textContent='Common values';status.textContent='Select Compare to update the lists.';
 });
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
