---
layout: skill
title: Finding Prime Factors
skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--finding-prime-factors
objective: Identify all the distinct prime factors of a positive whole number by finding its factors and selecting those that are prime.
hero:
  left: 3 × 7
  right: '21'
  caption: Both 3 and 7 are prime factors of 21
video_id: ''
video_title: Finding the prime factors of a number
video_plan:
- 'Retrieve factor pairs and the definition of a prime number. Explain that a prime factor must satisfy two conditions: it divides the target exactly, and it is prime.'
- Model finding the positive factors of 30 using pairs. Highlight 2, 3 and 5; remove 1 and the composite factors.
- List the prime factors of 36, making clear that 2 and 3 are each listed once when distinct prime factors are requested.
- Use factor pairs to find the prime factors of 77. Check both members of each pair so larger primes are not overlooked.
- Discuss the special cases of a prime target number and 1, then practise deciding whether a proposed prime factor is valid. Leave writing a complete product of prime factors for the next episode.
examples:
- heading: Select the prime factors from a complete list
  prompt: Find all the distinct prime factors of 30.
  steps:
  - 'Use pairs: 1 × 30, 2 × 15, 3 × 10 and 5 × 6.'
  - 'List all positive factors: 1, 2, 3, 5, 6, 10, 15, 30.'
  - 1 is neither prime nor composite. The numbers 6, 10, 15 and 30 are composite.
  - Only 2, 3 and 5 are prime.
  answer: 2, 3, 5
  note: Prime factors must be both prime and factors of the target number.
- heading: List distinct prime factors once
  prompt: Find all the distinct prime factors of 36.
  steps:
  - The pairs are 1 × 36, 2 × 18, 3 × 12, 4 × 9 and 6 × 6.
  - The distinct positive factors are 1, 2, 3, 4, 6, 9, 12, 18, 36.
  - Only 2 and 3 are prime.
  answer: 2, 3
  note: This is a list of distinct prime divisors, not a product of prime factors equal to 36.
- heading: Do not overlook a larger prime factor
  prompt: Find all the distinct prime factors of 77.
  steps:
  - 'Find its factor pairs: 1 × 77 and 7 × 11.'
  - Both 7 and 11 have exactly two positive factors.
  - 77 is composite and 1 is not prime.
  answer: 7, 11
  note: 11 is greater than the square root of 77, but it is still a prime divisor. Check both members of each factor pair.
- heading: Handle a prime target and the number 1
  prompt: Find the distinct prime factors of 19 and of 1.
  steps:
  - The positive factors of 19 are 1 and 19.
  - 19 is prime, so 19 is a prime factor of itself.
  - The only positive factor of 1 is 1, which is not prime.
  answer: '19: 19 only. 1: no prime factors.'
  note: 'A prime target has exactly one distinct prime factor: itself. The number 1 has none.'
diagnostic:
- prompt: Which number is a prime factor of 24?
  options:
  - text: '1'
    correct: false
    feedback: 1 divides 24 but is not prime.
  - text: '3'
    correct: true
    feedback: Correct. 3 is prime and 24 = 3 × 8.
  - text: '4'
    correct: false
    feedback: 4 divides 24 but is composite.
  - text: '5'
    correct: false
    feedback: 5 is prime but does not divide 24 exactly.
- prompt: Which list gives all the distinct prime factors of 20?
  options:
  - text: 1, 2, 4, 5, 10, 20
    correct: false
    feedback: These are all the positive factors, including composite ones and 1.
  - text: 2, 2, 5
    correct: false
    feedback: This repeats 2. For a list of distinct prime factors, count it once.
  - text: 2, 5
    correct: true
    feedback: Correct. Both 2 and 5 are prime and divide 20 exactly.
  - text: 2, 3, 5
    correct: false
    feedback: 3 is prime but is not a factor of 20.
- prompt: Why is 7 not a prime factor of 30?
  options:
  - text: 7 is prime but does not divide 30 exactly.
    correct: true
    feedback: Correct. A prime factor must divide the target with no remainder.
  - text: 7 is composite.
    correct: false
    feedback: 7 is prime.
  - text: 7 is smaller than 30.
    correct: false
    feedback: Prime factors are often smaller than the target.
  - text: 30 is not prime.
    correct: false
    feedback: Composite numbers can have prime factors.
practice:
- heading: Recognise prime factors
  items:
  - prompt: Which of the following is a prime factor of 30?
    answer_type: choice
    answer: '5'
    choices:
    - '1'
    - '4'
    - '5'
    - '6'
    solution: 5 is prime and 30 = 5 × 6. 1 is not prime, 4 is not a factor, and 6 is composite.
  - prompt: Which number is a factor of 45 but NOT a prime factor?
    answer_type: choice
    answer: '9'
    choices:
    - '3'
    - '5'
    - '9'
    - '7'
    solution: 45 = 9 × 5, so 9 is a factor. It is composite because 9 = 3 × 3. 3 and 5 are prime factors; 7 is not a factor.
  - prompt: Which prime number is NOT a factor of 42?
    answer_type: choice
    answer: '5'
    choices:
    - '2'
    - '3'
    - '5'
    - '7'
    solution: 42 = 2 × 21 = 3 × 14 = 7 × 6. 42 ÷ 5 leaves a remainder.
  - prompt: List all the distinct prime factors of 29.
    answer_type: solution_set
    answer:
    - 29
    input_hint: Separate distinct prime factors with commas. Do not repeat a factor.
    solution: 29 is prime. Its positive factors are 1 and 29. Only 29 is prime.
- heading: Find all distinct prime factors
  items:
  - prompt: Find all the distinct prime factors of 18.
    answer_type: solution_set
    answer:
    - 2
    - 3
    input_hint: Separate distinct prime factors with commas. Do not repeat a factor.
    solution: 'Factor pairs: 1 × 18, 2 × 9, 3 × 6. The only prime factors are 2 and 3.'
  - prompt: Find all the distinct prime factors of 28.
    answer_type: solution_set
    answer:
    - 2
    - 7
    input_hint: Separate distinct prime factors with commas. Do not repeat a factor.
    solution: 'Factor pairs: 1 × 28, 2 × 14, 4 × 7. The only prime factors are 2 and 7.'
  - prompt: Find all the distinct prime factors of 60.
    answer_type: solution_set
    answer:
    - 2
    - 3
    - 5
    input_hint: Separate distinct prime factors with commas. Do not repeat a factor.
    solution: 'Factor pairs: 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10. The prime factors are 2, 3 and 5.'
  - prompt: Find all the distinct prime factors of 77.
    answer_type: solution_set
    answer:
    - 7
    - 11
    input_hint: Separate distinct prime factors with commas. Do not repeat a factor.
    solution: 'Factor pairs: 1 × 77 and 7 × 11. Both 7 and 11 are prime.'
- heading: Check completeness and reason
  items:
  - prompt: Find all the distinct prime factors of 84.
    answer_type: solution_set
    answer:
    - 2
    - 3
    - 7
    input_hint: Separate distinct prime factors with commas. Do not repeat a factor.
    solution: 'Factor pairs: 1 × 84, 2 × 42, 3 × 28, 4 × 21, 6 × 14, 7 × 12. Of these factors, only 2, 3 and 7 are prime.'
  - prompt: Find all the distinct prime factors of 121.
    answer_type: solution_set
    answer:
    - 11
    input_hint: Separate distinct prime factors with commas. Do not repeat a factor.
    solution: The pairs are 1 × 121 and 11 × 11. 11 is prime and appears once in the distinct list. 121 is composite.
  - prompt: How many distinct prime factors does 1 have?
    answer_type: choice
    answer: '0'
    choices:
    - '0'
    - '1'
    - '2'
    - Infinitely many
    solution: 1 has just one positive factor, namely 1, and 1 is not prime. Therefore it has no prime factors.
  - prompt: List all the positive factors of 42, then list only its distinct prime factors.
    answer_type: multi_part
    parts:
    - label: All positive factors
      answer_type: solution_set
      answer:
      - 1
      - 2
      - 3
      - 6
      - 7
      - 14
      - 21
      - 42
      input_hint: Separate your numbers with commas.
    - label: Distinct prime factors
      answer_type: solution_set
      answer:
      - 2
      - 3
      - 7
      input_hint: Separate your numbers with commas.
    solution: |-
      The pairs are 1 × 42, 2 × 21, 3 × 14 and 6 × 7.
      Positive factors: 1, 2, 3, 6, 7, 14, 21, 42.
      Only 2, 3 and 7 are prime. Therefore the distinct prime factors are 2, 3 and 7.
challenge:
  prompt: 'A whole number is from 30 to 100 inclusive, is a multiple of 12, and has exactly two distinct prime factors: 2 and 3. Find every possible number and identify the extra prime factors that rule out the other candidates.'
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
  - label: All numbers whose distinct prime factors are only 2 and 3
    answer_type: solution_set
    answer:
    - 36
    - 48
    - 72
    - 96
    input_hint: Separate your numbers with commas.
  - label: Extra prime factor of 60
    answer_type: integer
    answer: '5'
  - label: Extra prime factor of 84
    answer_type: integer
    answer: '7'
  solution: |-
    The multiples of 12 in the interval are 36, 48, 60, 72, 84 and 96.
    Finding the prime divisors gives: 36 → 2, 3; 48 → 2, 3; 60 → 2, 3, 5; 72 → 2, 3; 84 → 2, 3, 7; 96 → 2, 3.
    60 has the extra prime factor 5 and 84 has the extra prime factor 7.
    The four solutions are 36, 48, 72 and 96.
related:
- kind: Prerequisite
  title: Primes and Composite Numbers
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--primes-and-composite-numbers
  description: Distinguish prime and composite numbers using their factors.
- kind: Related skill
  title: Identifying Factors and Factor Pairs
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-factors-and-factor-pairs
  description: List every positive divisor using factor pairs.
- kind: Next skill
  title: Prime Factorisation Using Factor Trees
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-factor-trees
  description: Write a whole number as a product of prime factors, including repeats.
- kind: Related skill
  title: Prime Factorisation Using Index Notation
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-index-notation
  description: Record repeated prime factors using powers.
- kind: Related skill
  title: HCF Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-using-prime-factors
  description: Use shared prime factors within a full prime factorisation.
---

<style>
.pf-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.pf-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.pf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:.7rem;margin:.7rem 0}
.pf-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.pf-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.pf-chip-row{display:flex;flex-wrap:wrap;gap:6px;margin:.5rem 0 .8rem}
.pf-chip,.pf-pair{padding:6px 9px;min-width:30px;min-height:32px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:1px solid #d9e4e8;border-radius:7px;background:#f0f3f4;color:#526877;font-weight:700;font-variant-numeric:tabular-nums}
.pf-chip.pf-prime{color:#075d55;background:#dceeea;border-color:#88b9ad;font-weight:750}
.pf-pair{background:#e5edf0;color:#23445e;border-color:#cbdbde}
.pf-answer{font-weight:750;color:#075d55;margin:.65rem 0}
.pf-table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:clamp(.82rem,2vw,.97rem)}
.pf-table th,.pf-table td{text-align:left;vertical-align:top;padding:9px 8px;border-bottom:1px solid #d9e4e8;overflow-wrap:anywhere}
.pf-table th{background:#e4eeef;color:#23445e}
.pf-table th:first-child{width:14%}
.pf-table td:first-child{font-weight:750;color:#075d55}
.pf-explorer{max-width:710px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.pf-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.pf-field{flex:1;min-width:145px}
.pf-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.pf-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.pf-submit,.pf-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.pf-submit:not(:disabled):hover{background:#086960}
.pf-reset{color:#23445e;background:white;border-color:#a8c6cc}
.pf-reset:not(:disabled):hover{background:#dceeea}
.pf-submit:disabled,.pf-reset:disabled{opacity:.55;cursor:not-allowed}
.pf-explorer input:focus-visible,.pf-submit:focus-visible,.pf-reset:focus-visible,.pf-factor:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.pf-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.pf-label{font-size:.85rem;font-weight:750;color:#23445e;margin-top:7px}
.pf-factor{border:1px solid #a8c6cc;background:white;border-radius:7px;min-height:43px;min-width:43px;padding:7px 9px;font-size:1rem;font-weight:750;color:#23445e;font-variant-numeric:tabular-nums;cursor:pointer}
.pf-factor[aria-pressed="true"]{background:#dceeea;color:#075d55;border-color:#88b9ad;outline:2px solid #278a83;outline-offset:-1px}
.pf-factor[data-result="correct"]{color:#075d55;background:#c8e8df;border-color:#087c73}
.pf-factor[data-result="wrong"]{color:#855617;background:#fbeed8;border-color:#dbb87d;outline-color:#b17a23}
.pf-feedback{color:#526877;font-weight:700;margin:.65rem 0 0;min-height:1.3rem}
.pf-feedback[data-outcome="correct"]{color:#075d55}
.pf-feedback[data-outcome="retry"],.pf-feedback[data-outcome="error"]{color:#855617}
</style>
<div class="knowledge-text">
<h3>What is a prime factor?</h3>
<p>A prime factor of a positive whole number satisfies two conditions: it divides the number exactly, and it is a prime number. A prime number has exactly two distinct positive factors, 1 and itself.</p>
<div class="pf-model"><p><strong>The positive factors of 30:</strong></p><div class="pf-chip-row"><span class="pf-chip">1</span><span class="pf-chip pf-prime" aria-label="2, prime factor">2 ✓</span><span class="pf-chip pf-prime" aria-label="3, prime factor">3 ✓</span><span class="pf-chip pf-prime" aria-label="5, prime factor">5 ✓</span><span class="pf-chip">6</span><span class="pf-chip">10</span><span class="pf-chip">15</span><span class="pf-chip">30</span></div>
<p class="pf-answer">The distinct prime factors of 30 are 2, 3 and 5.</p>
<p class="pf-note">1 is not prime. The remaining factors (6, 10, 15 and 30) are composite, so they are not prime factors.</p></div>
<h3>Both conditions must be true</h3>
<div class="pf-model"><table class="pf-table" aria-label="Testing candidate prime factors of 24"><thead><tr><th scope="col">Number</th><th scope="col">Factor of 24?</th><th scope="col">Prime?</th><th scope="col">Prime factor?</th></tr></thead><tbody><tr><td>1</td><td>Yes</td><td>No</td><td>No</td></tr><tr><td>2</td><td>Yes</td><td>Yes</td><td>Yes</td></tr><tr><td>3</td><td>Yes</td><td>Yes</td><td>Yes</td></tr><tr><td>4</td><td>Yes</td><td>No</td><td>No</td></tr><tr><td>5</td><td>No</td><td>Yes</td><td>No</td></tr></tbody></table><p class="pf-note">For example, 5 is prime but not a factor of 24. The number 4 is a factor but is not prime.</p></div>
<h3>Find every prime factor systematically</h3>
<p>Write every factor pair, list each distinct factor, then select the numbers that are prime. Remember to check both members of each factor pair: a larger prime divisor can be paired with a smaller one.</p>
<div class="pf-model"><strong>Example: 55</strong><div class="pf-chip-row"><span class="pf-pair">1 × 55</span><span class="pf-pair">5 × 11</span></div><div class="pf-chip-row"><span class="pf-chip">1</span><span class="pf-chip pf-prime" aria-label="5, prime factor">5 ✓</span><span class="pf-chip pf-prime" aria-label="11, prime factor">11 ✓</span><span class="pf-chip">55</span></div><p class="pf-answer">Distinct prime factors: 5 and 11.</p><p class="pf-note">11 is greater than the square root of 55, but is still a prime factor. The smaller member 5 leads us to it.</p></div>
<h3>Practise selecting prime factors</h3>
<p>Enter a number from 1 to 300. Its factor pairs and complete list of positive factors are shown. Select every factor that is prime and check your choice. If the number is 1, select nothing and check.</p>
<div id="pf-explorer" class="pf-explorer">
<form id="pf-form" novalidate><div class="pf-controls"><div class="pf-field"><label for="pf-input">Positive whole number</label><input id="pf-input" type="text" inputmode="numeric" autocomplete="off" maxlength="3" value="36"></div><button type="submit" class="pf-submit">Show factors</button></div></form>
<div class="pf-screen"><p class="pf-label">Factor pairs</p><div class="pf-chip-row" id="pf-pairs"></div><p class="pf-label">Positive factors — select the primes</p><div class="pf-chip-row" id="pf-tiles" role="group" aria-label="Select the prime factors"></div><p id="pf-selected" class="pf-note" aria-live="polite">Selected: none</p><div class="pf-controls"><button type="button" class="pf-submit" id="pf-check">Check selection</button><button type="button" class="pf-reset" id="pf-reset">Clear selection</button></div><p id="pf-feedback" class="pf-feedback" role="status" aria-live="polite">Select all the factors that are prime, then check your selection.</p></div>
<p class="pf-note">Try 30, 36, 77, 121, 29 and 1. Do not select 1, since it is not prime.</p>
<noscript><p class="pf-note">The interactive selector requires JavaScript. Use factor pairs on paper and check each factor for primality instead.</p></noscript>
</div>
<h3>Distinct factors are not a full prime factorisation</h3>
<div class="pf-grid"><div class="pf-card"><strong>36</strong><div class="pf-chip-row"><span class="pf-chip">1</span><span class="pf-chip pf-prime" aria-label="2, prime factor">2 ✓</span><span class="pf-chip pf-prime" aria-label="3, prime factor">3 ✓</span><span class="pf-chip">4</span><span class="pf-chip">6</span><span class="pf-chip">9</span><span class="pf-chip">12</span><span class="pf-chip">18</span><span class="pf-chip">36</span></div><p class="pf-note">The distinct prime factors are 2 and 3, each listed once.</p></div><div class="pf-card"><strong>19</strong><div class="pf-chip-row"><span class="pf-chip">1</span><span class="pf-chip pf-prime" aria-label="19, prime factor">19 ✓</span></div><p class="pf-note">19 is itself prime, so it is its own only distinct prime factor.</p></div><div class="pf-card"><strong>1</strong><div class="pf-chip-row"><span class="pf-chip">1</span></div><p class="pf-note">1 has no prime factors, because its only positive factor is not prime.</p></div></div>
<p>A list of distinct prime factors is different from expressing a number as a product of prime factors. A product may need repeated primes to make the original number. That method is introduced in the next learning episode.</p>
<div class="warning"><strong>Common mistake:</strong> including 1 or composite divisors in a list of prime factors, or including a prime number that does not divide the target. Each answer must pass both tests.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall that a prime number has exactly two distinct positive factors. Use factor pairs to find every positive divisor, with no repeated entries.</p></div>
</div>
<script>
(function(){
'use strict';
function isPrime(n){
 if(!Number.isSafeInteger(n)||n<2)return false;
 for(let d=2;d*d<=n;d++)if(n%d===0)return false;
 return true;
}
function inspect(n){
 if(!Number.isSafeInteger(n)||n<1||n>300)throw Error('Enter a whole number from 1 to 300.');
 const pairs=[];
 for(let d=1;d*d<=n;d++)if(n%d===0)pairs.push([d,n/d]);
 const factors=[...new Set(pairs.flat())].sort((a,b)=>a-b);
 return {n,pairs,factors,primeFactors:factors.filter(isPrime)};
}
function grade(n,chosen){
 const v=inspect(n),selected=new Set(chosen),expected=new Set(v.primeFactors);
 const wrong=[...selected].filter(x=>!expected.has(x)).sort((a,b)=>a-b);
 const missing=v.primeFactors.filter(x=>!selected.has(x));
 return {correct:wrong.length===0&&missing.length===0,wrong,missing,found:v.primeFactors.filter(x=>selected.has(x))};
}
if(typeof module==='object'&&module.exports)module.exports={inspect,isPrime,grade};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('pf-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const form=panel.querySelector('#pf-form'),input=panel.querySelector('#pf-input'),pairs=panel.querySelector('#pf-pairs'),tiles=panel.querySelector('#pf-tiles'),check=panel.querySelector('#pf-check'),reset=panel.querySelector('#pf-reset'),feedback=panel.querySelector('#pf-feedback'),selectedText=panel.querySelector('#pf-selected');
 if([form,input,pairs,tiles,check,reset,feedback,selectedText].some(x=>!x))return;
 panel.dataset.ready='true';
 let current=null,selected=new Set();
 function chip(parent,tag,cls,text){const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el;}
 function tip(){
  selectedText.textContent=selected.size?'Selected: '+[...selected].sort((a,b)=>a-b).join(', '):'Selected: none';
 }
 function clearMarks(){
  for(const b of tiles.querySelectorAll('button')){b.dataset.result='';b.textContent=b.dataset.factor;b.setAttribute('aria-label','Factor '+b.dataset.factor);}
 }
 function choose(value,button){
  if(selected.has(value))selected.delete(value);else selected.add(value);
  button.setAttribute('aria-pressed',String(selected.has(value)));clearMarks();tip();
  feedback.dataset.outcome='';feedback.textContent='Check your selection when you are ready.';
 }
 function build(){
  pairs.replaceChildren();tiles.replaceChildren();selected=new Set();tip();current=null;
  try{
   if(!/^\d{1,3}$/.test(input.value.trim()))throw Error('Enter a whole number from 1 to 300.');
   current=inspect(Number(input.value));input.removeAttribute('aria-invalid');
   for(const [a,b] of current.pairs)chip(pairs,'span','pf-pair',a+' × '+b);
   for(const f of current.factors){
    const b=chip(tiles,'button','pf-factor',String(f));b.type='button';b.dataset.factor=String(f);b.setAttribute('aria-label','Factor '+f);b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>choose(f,b));
   }
   check.disabled=false;reset.disabled=false;feedback.dataset.outcome='';
   feedback.textContent='Select all the factors that are prime, then check your selection.';
  }catch(e){input.setAttribute('aria-invalid','true');check.disabled=true;reset.disabled=true;feedback.dataset.outcome='error';feedback.textContent=e.message;}
 }
 function explainNonPrime(x){
  if(x===1)return '1 is not prime.';
  let d=2;while(d*d<=x&&x%d!==0)d++;
  return x+' = '+d+' × '+(x/d)+', so '+x+' is composite.';
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();build();});
 input.addEventListener('input',()=>{current=null;selected=new Set();pairs.replaceChildren();tiles.replaceChildren();tip();input.removeAttribute('aria-invalid');check.disabled=true;reset.disabled=true;feedback.dataset.outcome='';feedback.textContent='Choose Show factors to load the new number.';});
 check.addEventListener('click',()=>{
  if(!current)return;
  const g=grade(current.n,selected);clearMarks();
  for(const b of tiles.querySelectorAll('button')){
   const f=Number(b.dataset.factor);
   if(g.found.includes(f)){b.dataset.result='correct';b.textContent=f+' ✓';b.setAttribute('aria-label','Factor '+f+', correct prime factor');}
   if(g.wrong.includes(f)){b.dataset.result='wrong';b.textContent=f+' ✗';b.setAttribute('aria-label','Factor '+f+', not prime');}
  }
  if(g.correct){
   feedback.dataset.outcome='correct';
   feedback.textContent=current.n===1?'Correct. 1 has no prime factors because its only positive factor is 1, which is not prime.':'Correct. The distinct prime factors of '+current.n+' are '+current.primeFactors.join(', ')+'. Each divides '+current.n+' exactly and is prime.';
  }else{
   feedback.dataset.outcome='retry';
   const parts=g.wrong.map(explainNonPrime);
   if(g.missing.length)parts.push('You still need to find '+g.missing.length+' prime factor'+(g.missing.length===1?'':'s')+'.');
   if(!g.missing.length)parts.push('Remove the non-prime selection'+(g.wrong.length===1?'':'s')+'.');
   feedback.textContent=parts.join(' ');
  }
 });
 reset.addEventListener('click',()=>{if(current){selected=new Set();for(const b of tiles.querySelectorAll('button'))b.setAttribute('aria-pressed','false');clearMarks();tip();feedback.dataset.outcome='';feedback.textContent='Select all the factors that are prime, then check your selection.';}});
 build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
