---
layout: skill
title: HCF by Listing Factors
skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-by-listing-factors
objective: Find the highest common factor of two positive whole numbers by making complete factor lists, identifying the common factors and choosing the largest shared value.
hero:
  left: HCF(18, 24)
  right: '6'
  caption: 6 is the largest factor shared by 18 and 24
video_id: ''
video_title: Finding the highest common factor by listing factors
video_plan:
- Retrieve factor pairs and common factors. Define the highest common factor (HCF) as the largest positive whole number that divides each given number exactly.
- Model listing all positive factors of 18 and 24 systematically using pairs. Highlight shared factors 1, 2, 3 and 6 and select the largest.
- Compare two numbers with no common factor other than 1, explaining that the HCF is 1 rather than zero.
- Explore cases where the smaller number divides the larger exactly, so the smaller number is the HCF.
- Check incomplete or incorrect factor lists, and use HCF in a simple equal-grouping example. Save prime-factor methods for a later skill.
examples:
- heading: List factors and choose the highest common one
  prompt: Find the HCF of 18 and 24.
  steps:
  - 'Factors of 18: 1, 2, 3, 6, 9, 18.'
  - 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.'
  - The common factors are 1, 2, 3 and 6.
  - Choose the largest shared number, 6.
  answer: HCF = 6
  note: A common factor is not necessarily the highest common factor.
- heading: Recognise when the HCF is 1
  prompt: Find the HCF of 16 and 25.
  steps:
  - 'Factors of 16: 1, 2, 4, 8, 16.'
  - 'Factors of 25: 1, 5, 25.'
  - Only 1 appears in both lists.
  answer: HCF = 1
  note: Every positive whole number is divisible by 1. The HCF is therefore never 0.
- heading: Recognise when one number divides the other
  prompt: Find the HCF of 12 and 36.
  steps:
  - 'Factors of 12: 1, 2, 3, 4, 6, 12.'
  - 'Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36.'
  - Every positive factor of 12 is also a factor of 36. The highest is 12.
  answer: HCF = 12
  note: The HCF cannot exceed the smaller of two numbers. When the smaller divides the larger exactly, it is the HCF.
- heading: Apply the method to larger numbers
  prompt: Find the HCF of 54 and 72.
  steps:
  - 'Factors of 54: 1, 2, 3, 6, 9, 18, 27, 54.'
  - 'Factors of 72: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72.'
  - 'Common factors: 1, 2, 3, 6, 9, 18.'
  answer: HCF = 18
  note: The factor-pair method ensures each list is complete before you choose the highest.
diagnostic:
- prompt: The common positive factors of 24 and 40 are 1, 2, 4 and 8. What is their HCF?
  options:
  - text: '4'
    correct: false
    feedback: 4 is a common factor but is not the highest.
  - text: '8'
    correct: true
    feedback: Correct. 8 is the largest value shared by both factor lists.
  - text: '24'
    correct: false
    feedback: 24 is not a factor of 40.
  - text: '40'
    correct: false
    feedback: 40 is not a factor of 24.
- prompt: What is the HCF of 9 and 14?
  options:
  - text: '0'
    correct: false
    feedback: 1 is a positive factor of both, so the HCF cannot be 0.
  - text: '7'
    correct: false
    feedback: 7 divides 14 but not 9.
  - text: '1'
    correct: true
    feedback: Correct. The two lists share only 1.
  - text: '126'
    correct: false
    feedback: 126 is a common multiple, not a common factor.
- prompt: Which statement about the HCF of two positive whole numbers is always true?
  options:
  - text: It is no larger than the smaller number.
    correct: true
    feedback: Correct. A positive factor cannot exceed the number it divides.
  - text: It must equal the smaller number.
    correct: false
    feedback: For example, the HCF of 6 and 8 is 2, not 6.
  - text: It must be prime.
    correct: false
    feedback: For example, the HCF of 12 and 24 is composite (12).
  - text: It is always even.
    correct: false
    feedback: For example, the HCF of 9 and 15 is 3.
practice:
- heading: Choose the highest common factor
  items:
  - prompt: The common factors of 16 and 40 are 1, 2, 4 and 8. Find their HCF.
    answer_type: integer
    answer: '8'
    solution: The highest number in the shared list is 8.
    misconceptions:
    - answer: '4'
      feedback: 4 is common, but 8 is larger.
  - prompt: Find the HCF of 12 and 20 by listing factors.
    answer_type: integer
    answer: '4'
    solution: |-
      Factors of 12: 1, 2, 3, 4, 6, 12.
      Factors of 20: 1, 2, 4, 5, 10, 20.
      The common factors are 1, 2, 4; the highest is 4.
  - prompt: Find the HCF of 16 and 24 by listing factors.
    answer_type: integer
    answer: '8'
    solution: |-
      Factors of 16: 1, 2, 4, 8, 16.
      Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.
      Common factors: 1, 2, 4, 8. The HCF is 8.
  - prompt: Find the HCF of 15 and 28.
    answer_type: integer
    answer: '1'
    solution: |-
      Factors of 15: 1, 3, 5, 15.
      Factors of 28: 1, 2, 4, 7, 14, 28.
      Only 1 is common.
    misconceptions:
    - answer: '0'
      feedback: 1 is a factor of every positive whole number.
- heading: Use complete factor lists
  items:
  - prompt: Find the HCF of 18 and 30.
    answer_type: integer
    answer: '6'
    solution: |-
      Factors of 18: 1, 2, 3, 6, 9, 18.
      Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30.
      Common factors: 1, 2, 3, 6. HCF = 6.
  - prompt: Find the HCF of 36 and 54.
    answer_type: integer
    answer: '18'
    solution: |-
      Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36.
      Factors of 54: 1, 2, 3, 6, 9, 18, 27, 54.
      Common factors: 1, 2, 3, 6, 9, 18. HCF = 18.
    misconceptions:
    - answer: '9'
      feedback: 9 is a common factor, but 18 divides both numbers and is larger.
  - prompt: Find the HCF of 25 and 75.
    answer_type: integer
    answer: '25'
    solution: |-
      Factors of 25: 1, 5, 25.
      Factors of 75: 1, 3, 5, 15, 25, 75.
      25 divides both exactly, so it is the highest common factor.
  - prompt: Find the HCF of 48 and 60.
    answer_type: integer
    answer: '12'
    solution: |-
      Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.
      Factors of 60: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60.
      Common factors: 1, 2, 3, 4, 6, 12. HCF = 12.
- heading: Reason and solve problems
  items:
  - prompt: Find the HCF of 45 and 75.
    answer_type: integer
    answer: '15'
    solution: |-
      Factors of 45: 1, 3, 5, 9, 15, 45.
      Factors of 75: 1, 3, 5, 15, 25, 75.
      The highest common factor is 15.
  - prompt: 'Extension: Find the HCF of 24, 36 and 60.'
    answer_type: integer
    answer: '12'
    solution: Factors common to 24 and 36 are 1, 2, 3, 4, 6 and 12. All six also divide 60 exactly. The highest is 12.
  - prompt: A teacher has 30 red counters and 42 blue counters. She makes the greatest possible number of identical bags, using every counter. Find the number of bags and how many red and blue counters are in each bag.
    answer_type: multi_part
    parts:
    - label: Greatest number of bags
      answer_type: integer
      answer: '6'
    - label: Red counters per bag
      answer_type: integer
      answer: '5'
    - label: Blue counters per bag
      answer_type: integer
      answer: '7'
    solution: |-
      Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30.
      Factors of 42: 1, 2, 3, 6, 7, 14, 21, 42.
      The highest shared factor is 6, so make 6 bags. 30 ÷ 6 = 5 red counters and 42 ÷ 6 = 7 blue counters in each bag.
  - prompt: Which number has an HCF of exactly 15 with 60?
    answer_type: choice
    answer: '45'
    choices:
    - '25'
    - '30'
    - '36'
    - '45'
    solution: HCF(25, 60) = 5; HCF(30, 60) = 30; HCF(36, 60) = 12; HCF(45, 60) = 15. The correct number is 45.
challenge:
  prompt: A whole number lies from 30 to 100 inclusive. Its HCF with 48 is exactly 12. Find every possible number. Investigate the candidates by listing factors rather than assuming every multiple of 12 works.
  answer_type: multi_part
  parts:
  - label: All multiples of 12 from 30 to 100
    answer_type: solution_set
    answer:
    - 36
    - 48
    - 60
    - 72
    - 84
    - 96
    input_hint: Separate your numbers with commas.
  - label: All numbers whose HCF with 48 is exactly 12
    answer_type: solution_set
    answer:
    - 36
    - 60
    - 84
    input_hint: Separate your numbers with commas.
  - label: All common positive factors of 48 and 72
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 3
    - 4
    - 6
    - 8
    - 12
    - 24
    input_hint: Separate your numbers with commas.
  - label: HCF of 48 and 72
    answer_type: integer
    answer: '24'
  solution: |-
    If the HCF is 12, the unknown number must be divisible by 12. The candidates are 36, 48, 60, 72, 84 and 96.
    Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Comparing with the factors of each candidate gives HCFs 12, 48, 12, 24, 12 and 48 respectively.
    In particular, 48 and 72 share 1, 2, 3, 4, 6, 8, 12 and 24, so their HCF is 24 rather than 12.
    The three solutions are 36, 60 and 84.
related:
- kind: Prerequisite
  title: Common Factors and Common Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--common-factors-and-common-multiples
  description: Identify values shared by complete factor lists.
- kind: Next skill
  title: LCM by Listing Multiples
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-by-listing-multiples
  description: Select the first common positive multiple from multiple lists.
- kind: Related skill
  title: HCF Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-using-prime-factors
  description: Use prime factorisations to find the HCF efficiently.
- kind: Related skill
  title: HCF and LCM Problem Solving
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-and-lcm-problem-solving
  description: Decide whether a grouping or repeating-event problem requires HCF or LCM.
- kind: Related skill
  title: Simplifying to Lowest Terms
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--simplifying-to-lowest-terms
  description: Use the HCF of the numerator and denominator to simplify fractions.
---

<style>
.hc-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.hc-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.hc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:.7rem;margin:.7rem 0}
.hc-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.hc-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.hc-chip-row{display:flex;gap:5px;flex-wrap:wrap;margin:.45rem 0}
.hc-chip{display:inline-flex;justify-content:center;align-items:center;min-width:31px;min-height:30px;padding:6px 9px;border-radius:7px;border:1px solid #d9e4e8;background:#f0f3f4;color:#526877;font-weight:700;font-variant-numeric:tabular-nums;box-sizing:border-box}
.hc-chip.hc-shared{background:#dceeea;border-color:#88b9ad;color:#075d55;box-shadow:inset 0 -2px 0 #88b9ad}
.hc-chip.hc-highest{background:#087c73;color:#fff;border-color:#087c73;box-shadow:none}
.hc-shared-card{background:#e5f2ee;border:1px solid #a7c6bc;border-radius:9px;padding:12px;margin-top:.7rem;color:#075d55}
.hc-equation{font-size:1.15rem;font-weight:750;color:#075d55;margin:.6rem 0}
.hc-explorer{max-width:760px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.hc-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.hc-field{flex:1;min-width:96px}
.hc-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.hc-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.hc-submit,.hc-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.hc-submit:not(:disabled):hover{background:#086960}
.hc-reset{color:#23445e;background:white;border-color:#a8c6cc}
.hc-reset:not(:disabled):hover{background:#dceeea}
.hc-submit:disabled,.hc-reset:disabled{opacity:.55;cursor:not-allowed}
.hc-explorer input:focus-visible,.hc-submit:focus-visible,.hc-reset:focus-visible,.hc-option:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.hc-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.hc-option{border:1px solid #a8c6cc;background:white;border-radius:7px;min-height:42px;min-width:42px;padding:6px 9px;font-size:1rem;font-weight:750;color:#23445e;cursor:pointer}
.hc-option[aria-pressed="true"]{background:#dceeea;border-color:#88b9ad;color:#075d55;outline:2px solid #278a83;outline-offset:-1px}
.hc-option[data-result="correct"]{background:#c8e8df;color:#075d55;border-color:#087c73}
.hc-option[data-result="wrong"]{background:#fbeed8;color:#855617;border-color:#dbb87d;outline-color:#b17a23}
.hc-label{font-size:.9rem;font-weight:750;color:#23445e;margin-top:7px}
.hc-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.hc-feedback[data-outcome="correct"]{color:#075d55}
.hc-feedback[data-outcome="retry"],.hc-feedback[data-outcome="error"]{color:#855617}
</style>
<div class="knowledge-text">
<h3>What is the highest common factor?</h3>
<p>The highest common factor (HCF) of two positive whole numbers is the largest positive whole number that divides both numbers exactly. First find every common factor, then choose the highest. For example, compare the factor lists of 18 and 24:</p>
<div class="hc-model"><div class="hc-grid"><div class="hc-card"><strong>Factors of 18</strong><div class="hc-chip-row"><span class="hc-chip hc-shared">1</span><span class="hc-chip hc-shared">2</span><span class="hc-chip hc-shared">3</span><span class="hc-chip hc-shared">6</span><span class="hc-chip">9</span><span class="hc-chip">18</span></div></div>
<div class="hc-card"><strong>Factors of 24</strong><div class="hc-chip-row"><span class="hc-chip hc-shared">1</span><span class="hc-chip hc-shared">2</span><span class="hc-chip hc-shared">3</span><span class="hc-chip">4</span><span class="hc-chip hc-shared">6</span><span class="hc-chip">8</span><span class="hc-chip">12</span><span class="hc-chip">24</span></div></div></div><div class="hc-shared-card"><strong>Common factors</strong><div class="hc-chip-row"><span class="hc-chip hc-shared">1</span><span class="hc-chip hc-shared">2</span><span class="hc-chip hc-shared">3</span><span class="hc-chip hc-shared hc-highest">6</span></div><p class="hc-equation">HCF(18, 24) = 6</p></div><p class="hc-note">6 divides both exactly: 18 ÷ 6 = 3 and 24 ÷ 6 = 4. No larger value in either list is shared.</p></div>
<h3>Use complete factor lists</h3>
<ol><li>List the positive factors of the first number using factor pairs.</li><li>List the positive factors of the second number using factor pairs.</li><li>Identify every number that appears in both lists.</li><li>Select the largest of the shared values.</li></ol>
<div class="hc-grid"><div class="hc-card"><strong>HCF is 1</strong><p>Factors of 8: 1, 2, 4, 8.</p><p>Factors of 15: 1, 3, 5, 15.</p><p class="hc-equation">HCF(8, 15) = 1</p><p class="hc-note">Only 1 is shared.</p></div>
<div class="hc-card"><strong>HCF is the smaller number</strong><p>Factors of 6: 1, 2, 3, 6.</p><p>Factors of 18: 1, 2, 3, 6, 9, 18.</p><p class="hc-equation">HCF(6, 18) = 6</p><p class="hc-note">6 divides 18 exactly.</p></div></div>
<h3>Explore the HCF by comparing factor lists</h3>
<p>Choose two whole numbers from 1 to 120. Examine their complete positive factor lists. Select every common factor, check your selection, then enter the highest shared value.</p>
<div id="hc-explorer" class="hc-explorer">
<form id="hc-form" novalidate><div class="hc-controls"><div class="hc-field"><label for="hc-a">First number</label><input id="hc-a" type="text" inputmode="numeric" value="24" maxlength="3" autocomplete="off"></div><div class="hc-field"><label for="hc-b">Second number</label><input id="hc-b" type="text" inputmode="numeric" value="36" maxlength="3" autocomplete="off"></div><button type="submit" class="hc-submit">List factors</button></div></form>
<div class="hc-grid"><div class="hc-card"><strong id="hc-first-title">Factors of 24</strong><div id="hc-first" class="hc-chip-row"></div></div><div class="hc-card"><strong id="hc-second-title">Factors of 36</strong><div id="hc-second" class="hc-chip-row"></div></div></div>
<div class="hc-screen"><p class="hc-label">Choose every common factor</p><div id="hc-options" class="hc-chip-row" role="group" aria-label="Select common factors"></div><p id="hc-select" class="hc-note" aria-live="polite">Selected: none</p>
<div class="hc-controls"><button type="button" id="hc-check" class="hc-submit">Check common factors</button><button type="button" id="hc-reset" class="hc-reset">Start again</button></div><p id="hc-feedback" class="hc-feedback" role="status" aria-live="polite">Choose every factor that appears in both lists.</p>
<form id="hc-highest-form" novalidate><div class="hc-controls"><div class="hc-field"><label for="hc-highest">Highest common factor</label><input id="hc-highest" type="text" inputmode="numeric" maxlength="3" autocomplete="off" disabled></div><button type="submit" id="hc-highest-button" class="hc-submit" disabled>Check HCF</button></div></form><p id="hc-result" class="hc-feedback" role="status" aria-live="polite">Complete the common-factor selection first.</p></div>
<p class="hc-note">Try 16 and 25, 25 and 75, 48 and 60 or the same number twice. The HCF must be at least 1 and cannot be larger than the smaller number.</p>
<noscript><p class="hc-note">The interactive comparison requires JavaScript. Use the static examples and complete the factor lists on paper instead.</p></noscript></div>
<h3>Use the HCF to make equal groups</h3>
<div class="hc-model"><p>Suppose we have 12 red beads and 18 blue beads and want the greatest number of identical bags, with no beads left over.</p><p>The number of bags must be a common factor of 12 and 18. The largest is 6.</p><div class="hc-grid"><div class="hc-card"><strong>6 identical bags</strong><p>12 ÷ 6 = 2 red beads per bag.</p><p>18 ÷ 6 = 3 blue beads per bag.</p></div><div class="hc-card"><strong>Why HCF?</strong><p>We need the greatest possible number of groups which divides both quantities exactly.</p></div></div></div>
<div class="warning"><strong>Common mistake:</strong> stopping as soon as one common factor has been found. It may not be the highest. Complete both lists in order and select the largest value that appears in both.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall factor pairs and common factors. A factor divides exactly, and a common factor must divide both numbers.</p></div>
</div>
<script>
(function(){
'use strict';
function valid(n){return Number.isSafeInteger(n)&&n>=1&&n<=120;}
function factors(n){
 if(!valid(n))throw Error('Enter whole numbers from 1 to 120.');
 const small=[],large=[];
 for(let d=1;d*d<=n;d++)if(n%d===0){small.push(d);if(d*d!==n)large.push(n/d);}
 return small.concat(large.reverse());
}
function compare(a,b){
 const first=factors(a),second=factors(b),bs=new Set(second),common=first.filter(n=>bs.has(n)),union=[...new Set([...first,...second])].sort((x,y)=>x-y);
 return {a,b,first,second,common,union,hcf:common.at(-1)};
}
function gradeCommon(v,selected){
 const chosen=new Set(selected),truth=new Set(v.common);
 return {correct:v.common.every(x=>chosen.has(x))&&[...chosen].every(x=>truth.has(x)),missing:v.common.filter(x=>!chosen.has(x)),wrong:[...chosen].filter(x=>!truth.has(x)),found:v.common.filter(x=>chosen.has(x))};
}
if(typeof module==='object'&&module.exports)module.exports={factors,compare,gradeCommon};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('hc-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const form=panel.querySelector('#hc-form'),a=panel.querySelector('#hc-a'),b=panel.querySelector('#hc-b'),firstTitle=panel.querySelector('#hc-first-title'),secondTitle=panel.querySelector('#hc-second-title'),first=panel.querySelector('#hc-first'),second=panel.querySelector('#hc-second'),options=panel.querySelector('#hc-options'),check=panel.querySelector('#hc-check'),reset=panel.querySelector('#hc-reset'),feedback=panel.querySelector('#hc-feedback'),select=panel.querySelector('#hc-select'),highestForm=panel.querySelector('#hc-highest-form'),highest=panel.querySelector('#hc-highest'),highestButton=panel.querySelector('#hc-highest-button'),result=panel.querySelector('#hc-result');
 if([form,a,b,firstTitle,secondTitle,first,second,options,check,reset,feedback,select,highestForm,highest,highestButton,result].some(x=>!x))return;
 panel.dataset.ready='true';
 let current=null,chosen=new Set();
 function node(tag,cls,text){const e=document.createElement(tag);e.className=cls;e.textContent=text;return e;}
 function clearHighest(){
  highest.value='';highest.removeAttribute('aria-invalid');highest.disabled=true;highestButton.disabled=true;
  result.dataset.outcome='';result.textContent='Complete the common-factor selection first.';
 }
 function drawList(container,values,shared=null){
  container.replaceChildren();
  for(const value of values){
   const e=node('span','hc-chip'+(shared?.has(value)?' hc-shared':''),String(value));
   if(shared?.has(value))e.setAttribute('aria-label',value+', common factor');
   container.append(e);
  }
 }
 function selectedLabel(){select.textContent=chosen.size?'Selected: '+[...chosen].sort((x,y)=>x-y).join(', '):'Selected: none';}
 function clearMarks(){for(const button of options.querySelectorAll('button')){button.dataset.result='';button.textContent=button.dataset.value;button.setAttribute('aria-label','Select factor '+button.dataset.value);}}
 function selectValue(v,button){
  if(chosen.has(v))chosen.delete(v);else chosen.add(v);
  button.setAttribute('aria-pressed',String(chosen.has(v)));clearMarks();selectedLabel();clearHighest();
  drawList(first,current.first);drawList(second,current.second);
  feedback.dataset.outcome='';feedback.textContent='Check your selection when ready.';
 }
 function clear(){
  current=null;chosen=new Set();first.replaceChildren();second.replaceChildren();options.replaceChildren();firstTitle.textContent='Factors of first number';secondTitle.textContent='Factors of second number';selectedLabel();clearHighest();check.disabled=true;reset.disabled=true;
 }
 function read(input){
  const raw=input.value.trim(),n=Number(raw);
  if(!/^\d{1,3}$/.test(raw)||!valid(n)){input.setAttribute('aria-invalid','true');return null;}
  input.removeAttribute('aria-invalid');return n;
 }
 function build(){
  clear();const x=read(a),y=read(b);
  if(x===null||y===null){feedback.dataset.outcome='error';feedback.textContent='Enter two whole numbers from 1 to 120.';return;}
  current=compare(x,y);firstTitle.textContent='Factors of '+x;secondTitle.textContent='Factors of '+y;
  drawList(first,current.first);drawList(second,current.second);
  for(const v of current.union){
   const button=node('button','hc-option',String(v));button.type='button';button.dataset.value=String(v);button.setAttribute('aria-label','Select factor '+v);button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>selectValue(v,button));options.append(button);
  }
  check.disabled=false;reset.disabled=false;feedback.dataset.outcome='';feedback.textContent='Choose every factor that appears in both lists.';
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();build();});
 for(const input of [a,b])input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');clear();feedback.dataset.outcome='';feedback.textContent='Select List factors to load the new numbers.';});
 check.addEventListener('click',()=>{
  if(!current)return;const grade=gradeCommon(current,chosen);clearMarks();
  for(const button of options.querySelectorAll('button')){
   const v=Number(button.dataset.value);
   if(grade.found.includes(v)){button.dataset.result='correct';button.textContent=v+' ✓';button.setAttribute('aria-label',v+', correct common factor');}
   else if(grade.wrong.includes(v)){button.dataset.result='wrong';button.textContent=v+' ✗';button.setAttribute('aria-label',v+', not a common factor');}
  }
  if(grade.correct){
   const shared=new Set(current.common);drawList(first,current.first,shared);drawList(second,current.second,shared);feedback.dataset.outcome='correct';feedback.textContent='Correct. These are all the common factors: '+current.common.join(', ')+'. Now select the highest.';
   highest.disabled=false;highestButton.disabled=false;result.dataset.outcome='';result.textContent='Enter the highest of the common factors.';
  }else{
   clearHighest();feedback.dataset.outcome='retry';
   const messages=[];
   for(const v of grade.wrong)messages.push(v+' does not divide '+(current.a%v!==0?current.a:current.b)+' exactly.');
   if(grade.missing.length)messages.push('You still need '+grade.missing.length+' common factor'+(grade.missing.length===1?'':'s')+'.');
   else messages.push('Remove the incorrect selections.');
   feedback.textContent=messages.join(' ');
  }
 });
 reset.addEventListener('click',()=>{if(current)build();});
 highest.addEventListener('input',()=>{highest.removeAttribute('aria-invalid');result.dataset.outcome='';result.textContent='Check the highest common factor.';});
 highestForm.addEventListener('submit',ev=>{
  ev.preventDefault();if(!current||highest.disabled)return;
  const raw=highest.value.trim(),n=Number(raw);
  if(!/^\d{1,3}$/.test(raw)||!valid(n)){highest.setAttribute('aria-invalid','true');result.dataset.outcome='error';result.textContent='Enter a positive whole number from 1 to 120.';return;}
  highest.removeAttribute('aria-invalid');
  if(n===current.hcf){result.dataset.outcome='correct';result.textContent='Correct. The HCF of '+current.a+' and '+current.b+' is '+n+'. It is the largest number that divides both exactly.';}
  else{result.dataset.outcome='retry';result.textContent=current.common.includes(n)?n+' is a common factor, but it is not the highest. Look for a larger shared value.':n+' is not a common factor. Choose from your correct selections.';}
 });
 build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
