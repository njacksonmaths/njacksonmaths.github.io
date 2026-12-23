---
layout: skill
title: Primes and Composite Numbers
skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--primes-and-composite-numbers
objective: Classify positive whole numbers as prime, composite or neither by examining their distinct positive factors, and identify prime numbers systematically.
hero:
  left: 1 × 17
  right: '17'
  caption: '17 has exactly two distinct positive factors: 1 and 17'
video_id: ''
video_title: Recognising prime and composite numbers
video_plan:
- Retrieve factors and factor pairs. Compare 7 counters arranged only as 1 × 7 with 12 counters arranged into several different rectangles.
- Define prime numbers as positive whole numbers with exactly two distinct positive factors, and composite numbers as integers greater than 1 with more than two distinct positive factors.
- Explain why 1 is neither prime nor composite and why 2 is the only even prime.
- Use factor pairs to decide whether larger numbers are prime or composite. Test candidate divisors in order until the next candidate squared exceeds the target.
- Introduce a sieve of the numbers from 1 to 100, crossing out multiples of 2, 3, 5 and 7 other than those primes. Discuss why the remaining numbers are prime.
examples:
- heading: Recognise a prime number
  prompt: Is 13 prime or composite?
  steps:
  - 'Systematically test possible smaller factors: 1, 2 and 3.'
  - 1 × 13 = 13. Neither 2 nor 3 divides 13 exactly.
  - 4² = 16 > 13, so no new smaller factor can be found.
  - The factors are 1 and 13.
  answer: 13 is prime.
  note: 'A prime number has exactly two distinct positive factors: 1 and itself.'
- heading: Recognise a composite number
  prompt: Is 21 prime or composite?
  steps:
  - 21 = 1 × 21.
  - 21 = 3 × 7, giving two additional factors.
  - The factors are 1, 3, 7 and 21.
  answer: 21 is composite.
  note: One factor pair other than 1 × the number is enough to prove that a number greater than 1 is composite.
- heading: Explain the special cases
  prompt: Classify 1 and 2 as prime, composite or neither.
  steps:
  - 1 has exactly one distinct positive factor, 1.
  - It does not have two factors or more than two factors, so 1 is neither prime nor composite.
  - 2 has exactly two distinct factors, 1 and 2.
  answer: 1 is neither; 2 is prime.
  note: 2 is the only even prime. Every even whole number greater than 2 has 2 as an additional factor.
- heading: Check a larger number systematically
  prompt: Decide whether 97 is prime.
  steps:
  - 97 is odd, so it is not divisible by 2. Its digit sum is 16, so it is not divisible by 3.
  - Test 4, 5, 6, 7, 8 and 9. None divides 97 exactly. For example, 7 × 13 = 91 and 7 × 14 = 98.
  - 10² = 100 > 97, so all possible smaller factors have been checked.
  - Only 1 × 97 is a factor pair.
  answer: 97 is prime.
  note: You do not have to test every number below 97. It is enough to check possible smaller factor-pair members.
diagnostic:
- prompt: Which statement correctly defines a prime number?
  options:
  - text: It has exactly one positive factor.
    correct: false
    feedback: 1 has one positive factor and is not prime.
  - text: It has exactly two distinct positive factors.
    correct: true
    feedback: Correct. Its factors are 1 and the number itself.
  - text: It is an odd number.
    correct: false
    feedback: 9 is odd and composite; 2 is even and prime.
  - text: It has no positive factors.
    correct: false
    feedback: Every positive integer has at least the factor 1.
- prompt: Which number is composite?
  options:
  - text: '2'
    correct: false
    feedback: '2 has exactly two distinct factors: 1 and 2.'
  - text: '13'
    correct: false
    feedback: 13 has exactly two distinct factors.
  - text: '27'
    correct: true
    feedback: Correct. 27 = 3 × 9, so it has factors other than 1 and itself.
  - text: '29'
    correct: false
    feedback: 29 has no factor other than 1 and itself.
- prompt: Why is 1 not prime?
  options:
  - text: It has only one distinct positive factor.
    correct: true
    feedback: Correct. A prime must have exactly two distinct positive factors.
  - text: It is an odd number.
    correct: false
    feedback: Many prime numbers are odd.
  - text: It has three positive factors.
    correct: false
    feedback: It has only one.
  - text: It is less than 10.
    correct: false
    feedback: 2, 3, 5 and 7 are all primes less than 10.
practice:
- heading: Recognise prime, composite and neither
  items:
  - prompt: Which number is prime?
    answer_type: choice
    answer: '17'
    choices:
    - '15'
    - '17'
    - '21'
    - '27'
    solution: 17 has only the factors 1 and 17. 15 = 3 × 5, 21 = 3 × 7 and 27 = 3 × 9.
  - prompt: Which number is composite?
    answer_type: choice
    answer: '25'
    choices:
    - '3'
    - '7'
    - '19'
    - '25'
    solution: 25 = 5 × 5. Its distinct factors are 1, 5 and 25, so it is composite.
  - prompt: How should the number 1 be classified?
    answer_type: choice
    answer: Neither prime nor composite
    choices:
    - Prime
    - Composite
    - Neither prime nor composite
    solution: 1 has only one distinct positive factor, so it is neither prime nor composite.
  - prompt: What is the only even prime number?
    answer_type: integer
    answer: '2'
    solution: 2 has exactly two positive factors, 1 and 2. Any larger even number is divisible by 2 and therefore has an additional factor.
    misconceptions:
    - answer: '0'
      feedback: 0 is not prime. Prime numbers have exactly two distinct positive factors.
- heading: Use factors to classify numbers
  items:
  - prompt: List all prime numbers from 10 to 30 inclusive.
    answer_type: solution_set
    answer:
    - 11
    - 13
    - 17
    - 19
    - 23
    - 29
    input_hint: Separate your numbers with commas.
    solution: Test divisibility by 2, 3 and 5, since 6² = 36 > 30 and testing 2 also rules out 4 as a divisor. The primes in this interval are 11, 13, 17, 19, 23 and 29.
  - prompt: List all composite numbers from 11 to 20 inclusive.
    answer_type: solution_set
    answer:
    - 12
    - 14
    - 15
    - 16
    - 18
    - 20
    input_hint: Separate your numbers with commas.
    solution: 'The primes in this interval are 11, 13, 17 and 19. All other numbers in the interval have additional factors: 12, 14, 15, 16, 18 and 20.'
  - prompt: Which calculation proves that 49 is composite?
    answer_type: choice
    answer: 7 × 7 = 49
    choices:
    - 1 × 49 = 49
    - 7 × 7 = 49
    - 49 + 1 = 50
    - 49 is odd
    solution: 7 is a factor of 49 other than 1 and 49, so 49 is composite. 1 × 49 alone does not tell us whether 49 is prime.
  - prompt: List the distinct positive factors of 37 and use them to classify 37.
    answer_type: multi_part
    parts:
    - label: Positive factors
      answer_type: solution_set
      answer:
      - 1
      - 37
      input_hint: Separate your numbers with commas.
    - label: Classification
      answer_type: choice
      answer: Prime
      choices:
      - Prime
      - Composite
      - Neither
    solution: Test 2, 3, 4, 5 and 6; none divides 37 exactly. 7² = 49 > 37. Its only positive factors are 1 and 37, so it is prime.
- heading: Reason and solve more challenging problems
  items:
  - prompt: 51 is composite because 51 = 3 × □. Find the missing factor.
    answer_type: integer
    answer: '17'
    solution: 51 ÷ 3 = 17. This gives the factor pair 3 × 17, proving that 51 is composite.
  - prompt: Which of 77, 79, 81, 83, 87 and 91 are prime? List all that apply.
    answer_type: solution_set
    answer:
    - 79
    - 83
    input_hint: Separate your numbers with commas.
    solution: 77 = 7 × 11, 81 = 9 × 9, 87 = 3 × 29 and 91 = 7 × 13. For 79 and 83, none of 2, 3, 4, 5, 6, 7, 8 or 9 divides exactly. 10² is greater than both, so 79 and 83 are prime.
  - prompt: Which statement is ALWAYS true?
    answer_type: choice
    answer: Every composite number has a positive factor other than 1 and itself.
    choices:
    - Every odd number is prime.
    - Every prime number is odd.
    - Every composite number has a positive factor other than 1 and itself.
    - Every composite number is even.
    solution: 'This follows directly from the definition of composite. Counterexamples to the other statements: 9 is odd and composite, 2 is even and prime, and 9 is not even.'
  - prompt: Find a factor pair of 91 in which neither factor is 1. Enter the smaller and larger factors.
    answer_type: multi_part
    parts:
    - label: Smaller factor
      answer_type: integer
      answer: '7'
    - label: Larger factor
      answer_type: integer
      answer: '13'
    solution: 91 is divisible by 7 because 7 × 13 = 91. The non-trivial factor pair is 7 and 13. This proves that 91 is composite.
challenge:
  prompt: Two distinct prime numbers have a sum of 40. Find every possible pair, then determine which pair has a difference that is a multiple of 9.
  answer_type: multi_part
  parts:
  - label: All possible smaller primes
    answer_type: solution_set
    answer:
    - 3
    - 11
    - 17
    input_hint: Separate your numbers with commas.
  - label: All possible larger primes
    answer_type: solution_set
    answer:
    - 23
    - 29
    - 37
    input_hint: Separate your numbers with commas.
  - label: All possible differences between the two primes
    answer_type: solution_set
    answer:
    - 6
    - 18
    - 34
    input_hint: Separate your numbers with commas.
  - label: Smaller prime in the pair whose difference is a multiple of 9
    answer_type: integer
    answer: '11'
  - label: Larger prime in that pair
    answer_type: integer
    answer: '29'
  solution: |-
    The smaller prime must be less than 20. Test 2, 3, 5, 7, 11, 13, 17 and 19 and subtract each from 40.
    2 + 38, 5 + 35, 7 + 33, 13 + 27 and 19 + 21 do not have two prime members.
    The valid pairs are 3 + 37, 11 + 29 and 17 + 23.
    Their differences are 34, 18 and 6 respectively. Only 18 is a multiple of 9. The required pair is 11 and 29.
related:
- kind: Prerequisite
  title: Identifying Factors and Factor Pairs
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-factors-and-factor-pairs
  description: Use complete factor lists to classify positive whole numbers.
- kind: Related skill
  title: Divisibility Tests
  skill_id: skill-number--properties-of-number--factors-and-multiples--divisibility-tests
  description: Use quick tests for divisibility when checking for additional factors.
- kind: Next skill
  title: Finding Prime Factors
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--finding-prime-factors
  description: Identify which factors of a number are themselves prime.
- kind: Related skill
  title: Prime Factorisation Using Factor Trees
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-factor-trees
  description: Decompose an integer into prime factors using a factor tree.
- kind: Related skill
  title: Prime Factorisation Using Index Notation
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-index-notation
  description: Express a product of prime factors using powers.
---

<style>
.pc-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.pc-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.pc-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr));gap:.7rem;margin:.7rem 0}
.pc-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.pc-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.pc-array{display:grid;gap:3px;width:fit-content;max-width:100%;margin:9px 0}
.pc-array span{width:100%;max-width:16px;aspect-ratio:1;box-sizing:border-box;border:1px solid #087c73;border-radius:3px;background:#39a498}
.pc-answer{color:#075d55;font-weight:750;margin:.65rem 0 0}
.pc-answer[data-kind="composite"]{color:#855617}
.pc-answer[data-kind="error"]{color:#a33c20}
.pc-explorer{max-width:710px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.pc-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.pc-field{flex:1;min-width:145px}
.pc-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.pc-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.pc-submit,.pc-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.pc-submit:not(:disabled):hover{background:#086960}
.pc-reset{color:#23445e;background:white;border-color:#a8c6cc}
.pc-reset:hover{background:#dceeea}
.pc-submit:disabled{opacity:.55;cursor:not-allowed}
.pc-explorer input:focus-visible,.pc-submit:focus-visible,.pc-reset:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.pc-chip-row{display:flex;gap:5px;flex-wrap:wrap;margin:.35rem 0 .8rem;min-height:26px}
.pc-chip{display:inline-flex;justify-content:center;align-items:center;padding:5px 8px;min-width:28px;min-height:29px;box-sizing:border-box;border:1px solid #d9e4e8;border-radius:6px;background:#f0f3f4;color:#526877;font-weight:700;font-variant-numeric:tabular-nums}
.pc-chip.pc-pass{background:#dceeea;color:#075d55;border-color:#88b9ad}
.pc-chip.pc-fail{background:#fbeed8;color:#855617;border-color:#dbb87d}
.pc-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.pc-label{font-size:.85rem;font-weight:750;color:#23445e;margin-top:7px}
.pc-sieve-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;margin:12px 0}
.pc-cell{border:1px solid #d9e4e8;border-radius:5px;background:white;display:flex;align-items:center;justify-content:center;font-size:clamp(.72rem,2vw,.98rem);font-weight:700;min-height:28px;aspect-ratio:1.16;font-variant-numeric:tabular-nums;color:#23445e}
.pc-cell.pc-neither{background:#edf0f0;color:#64717c;border-style:dashed}
.pc-cell.pc-removed{background:#fbeed8;border-color:#dbb87d;color:#855617;text-decoration:line-through}
.pc-cell.pc-prime{background:#dceeea;border-color:#88b9ad;color:#075d55;box-shadow:inset 0 -2px 0 #88b9ad}
.pc-legend{display:flex;flex-wrap:wrap;gap:6px 11px;align-items:center;color:#526877;font-size:.79rem}
.pc-key{display:flex;gap:5px;align-items:center}
.pc-key .pc-cell{width:23px;min-height:21px;font-size:.71rem;aspect-ratio:auto}
.pc-sieve-message{margin:.6rem 0;color:#23445e}
.pc-sieve-summary{font-weight:750;color:#075d55;margin:.6rem 0}
</style>
<div class="knowledge-text">
<h3>Prime, composite or neither?</h3>
<p>A prime number is a positive whole number greater than 1 with exactly two distinct positive factors: 1 and itself. A composite number is a positive whole number greater than 1 with more than two distinct positive factors.</p>
<div class="pc-model"><div class="pc-grid3">
<div class="pc-card"><strong>Prime: 7</strong><div class="pc-array" style="grid-template-columns:repeat(7,minmax(0,1fr));width:min(100%, 130px)" role="img" aria-label="1 rows of 7 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><p>1 × 7 is the only factor pair.</p><p class="pc-note">Factors: 1, 7.</p></div>
<div class="pc-card"><strong>Composite: 12</strong><div class="pc-array" style="grid-template-columns:repeat(12,minmax(0,1fr));width:min(100%, 225px)" role="img" aria-label="1 rows of 12 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><div class="pc-array" style="grid-template-columns:repeat(6,minmax(0,1fr));width:min(100%, 111px)" role="img" aria-label="2 rows of 6 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><div class="pc-array" style="grid-template-columns:repeat(4,minmax(0,1fr));width:min(100%, 73px)" role="img" aria-label="3 rows of 4 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><p>1 × 12, 2 × 6, 3 × 4.</p><p class="pc-note">Factors: 1, 2, 3, 4, 6, 12.</p></div>
<div class="pc-card"><strong>Neither: 1</strong><div class="pc-array" style="grid-template-columns:repeat(1,minmax(0,1fr));width:min(100%, 16px)" role="img" aria-label="1 rows of 1 counters"><span></span></div><p>1 × 1 gives only one distinct factor.</p><p class="pc-note">Factor: 1.</p></div>
</div><p class="pc-note">Turning a rectangle does not create a new factor pair. 2 is the only even prime, and not all odd numbers are prime.</p></div>
<h3>Test a number using its factors</h3>
<p>To decide if a number greater than 1 is prime, look for a factor pair other than 1 × itself. Test trial divisors in order until their squares exceed the target number. One extra factor proves that it is composite. If no extra factors exist, it is prime.</p>
<div class="pc-explorer" id="pc-tester">
<form id="pc-form" novalidate><div class="pc-controls"><div class="pc-field"><label for="pc-input">Positive whole number (1–200)</label><input id="pc-input" type="text" inputmode="numeric" autocomplete="off" maxlength="3" value="49"></div><button type="submit" class="pc-submit">Test number</button></div></form>
<div class="pc-screen"><p class="pc-label">Trial divisors (✓ divides exactly; ✗ leaves a remainder)</p><div class="pc-chip-row" id="pc-trials"></div><p class="pc-label">Factor pairs</p><div class="pc-chip-row" id="pc-pairs"></div><p class="pc-label">Distinct positive factors</p><div class="pc-chip-row" id="pc-factors"></div><p class="pc-answer" id="pc-answer" data-kind="composite" role="status" aria-live="polite">49 is composite because its factors are 1, 7 and 49.</p></div>
<p class="pc-note">Try 1, 2, 37, 49, 91 and 97. Notice that a square-number factor pair such as 7 × 7 gives the factor 7 just once.</p>
<noscript><p class="pc-note">The tester requires JavaScript. Use factor pairs on paper instead.</p></noscript></div>
<h3>Find primes with a sieve</h3>
<p>A sieve finds prime numbers by systematically crossing out composite numbers. In a 1–100 grid, remove 1 from consideration, then keep 2 and cross out all its larger multiples. Repeat with the next smallest unchecked number. Do not cross out the prime itself.</p>
<div class="pc-explorer" id="pc-sieve">
<div class="pc-controls"><button type="button" class="pc-submit" id="pc-next">Remove multiples of 2</button><button type="button" class="pc-reset" id="pc-reset">Start again</button></div>
<div class="pc-legend">
<span class="pc-key"><span class="pc-cell pc-neither">1</span> Neither</span><span class="pc-key"><span class="pc-cell pc-candidate">?</span> Not yet checked</span><span class="pc-key"><span class="pc-cell pc-removed">×</span> Composite</span><span class="pc-key"><span class="pc-cell pc-prime">✓</span> Prime</span>
</div><div class="pc-sieve-grid" id="pc-grid" role="group" aria-label="Numbers from 1 to 100"></div>
<p class="pc-sieve-message" id="pc-sieve-message" aria-live="polite">1 is neither prime nor composite. Begin with 2, the smallest prime.</p><p class="pc-sieve-summary" id="pc-sieve-summary" role="status" aria-live="polite"></p>
<noscript><p class="pc-note">The sieve requires JavaScript. You can make a 1–100 grid on paper and cross out the multiples of 2, 3, 5 and 7.</p></noscript>
</div>
<div class="pc-model"><strong>Why does the sieve stop after 7?</strong><p>Every composite number up to 100 has at least one factor greater than 1 and no greater than 10, because 10 × 10 = 100. If that factor is composite, it has a smaller prime factor. The only primes at most 10 are 2, 3, 5 and 7. Crossing out their larger multiples therefore removes every composite number up to 100.</p><p class="pc-note">There are 25 primes from 1 to 100. Prime numbers continue beyond 100.</p></div>
<div class="warning"><strong>Common mistake:</strong> deciding a number is prime simply because it is odd. For example, 9, 15 and 49 are odd but composite. Check the distinct positive factors.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to find every positive factor using factor pairs. A factor must divide a number exactly, leaving no remainder.</p></div>
</div>
<script>
(function(){
'use strict';
function inspect(n){
 if(!Number.isSafeInteger(n)||n<1||n>200)throw Error('Enter a whole number from 1 to 200.');
 const pairs=[],trials=[];
 for(let d=1;d*d<=n;d++){
  const pass=n%d===0;trials.push({d,pass});
  if(pass)pairs.push([d,n/d]);
 }
 const factors=[...new Set(pairs.flat())].sort((a,b)=>a-b);
 return {n,pairs,trials,factors,kind:n===1?'neither':factors.length===2?'prime':'composite'};
}
const bases=[2,3,5,7];
function sieve(step){
 if(!Number.isInteger(step)||step<0||step>bases.length)throw Error('Choose a sieve step from 0 to 4.');
 const applied=bases.slice(0,step),removed=[],confirmed=[],remaining=[];
 for(let n=2;n<=100;n++){
  if(applied.some(p=>n!==p&&n%p===0))removed.push(n);
  else if(applied.includes(n)||step===bases.length)confirmed.push(n);
  else remaining.push(n);
 }
 return {step,applied,removed,confirmed,remaining};
}
if(typeof module==='object'&&module.exports)module.exports={inspect,sieve,bases};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('pc-tester');
 if(panel&&panel.dataset.ready!=='true'){
  const form=panel.querySelector('#pc-form'),input=panel.querySelector('#pc-input'),pairs=panel.querySelector('#pc-pairs'),factors=panel.querySelector('#pc-factors'),trials=panel.querySelector('#pc-trials'),answer=panel.querySelector('#pc-answer');
  if([form,input,pairs,factors,trials,answer].every(Boolean)){
   panel.dataset.ready='true';
   const chip=(parent,cls,text)=>{const el=document.createElement('span');el.className=cls;el.textContent=text;parent.append(el);};
   function clear(){pairs.replaceChildren();factors.replaceChildren();trials.replaceChildren();}
   function render(){
    clear();
    try{
     if(!/^\d{1,3}$/.test(input.value.trim()))throw Error('Enter a whole number from 1 to 200.');
     const result=inspect(Number(input.value));
     input.removeAttribute('aria-invalid');
     for(const t of result.trials)chip(trials,'pc-chip '+(t.pass?'pc-pass':'pc-fail'),t.d+(t.pass?' ✓':' ✗'));
     for(const [a,b] of result.pairs)chip(pairs,'pc-chip pc-pass',a+' × '+b);
     for(const f of result.factors)chip(factors,'pc-chip pc-pass',String(f));
     answer.dataset.kind=result.kind;
     if(result.kind==='neither')answer.textContent='1 is neither prime nor composite. It has just one positive factor: 1.';
     else if(result.kind==='prime')answer.textContent=result.n+' is prime: it has exactly two distinct positive factors, 1 and '+result.n+'.';
     else answer.textContent=result.n+' is composite: it has '+result.factors.length+' distinct positive factors, including a factor other than 1 and itself.';
    }catch(e){input.setAttribute('aria-invalid','true');answer.dataset.kind='error';answer.textContent=e.message;}
   }
   form.addEventListener('submit',ev=>{ev.preventDefault();render();});
   input.addEventListener('input',()=>{clear();input.removeAttribute('aria-invalid');answer.dataset.kind='';answer.textContent='Select Test number to reveal its factors.';});
   render();
  }
 }
 const gridPanel=document.getElementById('pc-sieve');
 if(!gridPanel||gridPanel.dataset.ready==='true')return;
 const grid=gridPanel.querySelector('#pc-grid'),next=gridPanel.querySelector('#pc-next'),reset=gridPanel.querySelector('#pc-reset'),message=gridPanel.querySelector('#pc-sieve-message'),summary=gridPanel.querySelector('#pc-sieve-summary');
 if([grid,next,reset,message,summary].some(x=>!x))return;
 gridPanel.dataset.ready='true';
 let step=0;
 function drawGrid(){
  const v=sieve(step),removed=new Set(v.removed),confirmed=new Set(v.confirmed);
  grid.replaceChildren();
  for(let n=1;n<=100;n++){
   const el=document.createElement('span');
   const kind=n===1?'neither':removed.has(n)?'removed':confirmed.has(n)?'prime':'candidate';
   el.className='pc-cell pc-'+kind;el.textContent=String(n);
   el.setAttribute('aria-label',n+', '+({neither:'neither prime nor composite',removed:'composite',prime:'prime',candidate:'not yet checked'})[kind]);grid.append(el);
  }
  next.disabled=step===bases.length;
  next.textContent=step===bases.length?'Sieve complete':'Remove multiples of '+bases[step];
  if(step===0){message.textContent='1 is neither prime nor composite. Begin with 2, the smallest prime. Cross out its multiples greater than 2.';summary.textContent='No multiples have been crossed out yet.';}
  else if(step<bases.length){
   const p=bases[step-1];message.textContent='Multiples of '+p+' greater than '+p+' have been crossed out. '+bases[step]+' is the next smallest unchecked number; keep it and cross out its larger multiples.';
   summary.textContent=v.confirmed.length+' primes identified so far; '+v.removed.length+' composite numbers crossed out.';
  }else{
   message.textContent='Every composite number up to 100 has a factor greater than 1 and no greater than 10. After testing 2, 3, 5 and 7, the remaining numbers greater than 1 are all prime.';
   summary.textContent='Complete: '+v.confirmed.length+' primes from 1 to 100. '+v.removed.length+' composite numbers. 1 is neither.';
  }
 }
 next.addEventListener('click',()=>{if(step<bases.length){step++;drawGrid();}});
 reset.addEventListener('click',()=>{step=0;drawGrid();});
 drawGrid();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
