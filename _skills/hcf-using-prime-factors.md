---
layout: skill
title: HCF Using Prime Factors
skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-using-prime-factors
objective: Use prime factorisations in index notation to find the HCF by selecting the minimum exponent of each prime and multiplying the selected prime powers.
hero:
  left: HCF(72, 120)
  right: '24'
  caption: 2³ × 3 is the largest product of shared prime factors
video_id: ''
video_title: Finding the highest common factor using prime factors
video_plan:
- Retrieve prime factorisation in index notation and connect the HCF to the idea of the largest common factor.
- Compare the prime factors of 72 and 120, initially matching repeated occurrences of common primes. Show that the HCF contains only those matched occurrences.
- Align prime powers in index notation and explain why the smaller exponent must be chosen for each prime. A missing prime has exponent 0.
- Model cases in which the HCF equals the smaller number or is 1, and a three-number extension.
- Check misconceptions about taking the larger exponents, using every prime appearing in either number, and forgetting repeated factors. Emphasise that the minimum-exponent approach replaces lengthy factor listing.
examples:
- heading: Use the smaller exponent of each prime
  prompt: Find the HCF of 72 and 120.
  steps:
  - 72 = 2³ × 3².
  - 120 = 2³ × 3 × 5.
  - 'Prime 2: min(3, 3) = 3. Prime 3: min(2, 1) = 1. Prime 5: min(0, 1) = 0.'
  - 'Multiply the shared prime powers: 2³ × 3 = 8 × 3.'
  answer: HCF = 24
  note: 5 is absent from the prime factorisation of 72, so its exponent in the HCF is 0.
- heading: Compare different powers
  prompt: Find the HCF of 180 and 252.
  steps:
  - 180 = 2² × 3² × 5.
  - 252 = 2² × 3² × 7.
  - 'Take the minimum exponent of each prime: 2² and 3²; neither 5 nor 7 is shared.'
  - 2² × 3² = 4 × 9.
  answer: HCF = 36
  note: A prime must occur in both numbers to be included.
- heading: Find the HCF when no primes are shared
  prompt: Find the HCF of 25 and 48.
  steps:
  - 25 = 5².
  - 48 = 2⁴ × 3.
  - No prime appears in both factorisations. Every minimum exponent is 0.
  - The product of the selected prime powers is 1.
  answer: HCF = 1
  note: 'The HCF is not 0: 1 always divides both positive whole numbers.'
- heading: Extend the method to three numbers
  prompt: Find the HCF of 84, 126 and 210.
  steps:
  - 84 = 2² × 3 × 7.
  - 126 = 2 × 3² × 7.
  - 210 = 2 × 3 × 5 × 7.
  - 'Take the smallest exponent across all three factorisations for each prime: 2¹, 3¹, 5⁰, 7¹.'
  - Multiply 2 × 3 × 7.
  answer: HCF = 42
  note: Each selected prime power must divide all three original numbers.
diagnostic:
- prompt: A = 2⁴ × 3² and B = 2² × 3³. Which product gives their HCF?
  options:
  - text: 2⁴ × 3³
    correct: false
    feedback: These use the larger exponents rather than the smaller ones.
  - text: 2² × 3²
    correct: true
    feedback: Correct. The exponent of each shared prime is the smaller of the two.
  - text: 2 × 3
    correct: false
    feedback: This includes each shared prime only once; repeated factors must be retained where shared.
  - text: 2⁴ × 3²
    correct: false
    feedback: 2⁴ does not divide B exactly.
- prompt: A = 2³ × 5 and B = 2² × 3². Why is 5 not part of the HCF?
  options:
  - text: Because 5 is larger than 3.
    correct: false
    feedback: The size of the prime does not matter; it must be present in both factorisations.
  - text: Because it appears only once in A.
    correct: false
    feedback: A prime appearing once can still be part of the HCF if it is present in both.
  - text: Because its exponent in B is 0.
    correct: true
    feedback: Correct. The smaller exponent is 0, so 5 contributes a factor of 1.
  - text: Because only even primes can be used.
    correct: false
    feedback: Odd primes can be included whenever they are shared.
- prompt: Two numbers have no prime factors in common. What is their HCF?
  options:
  - text: '1'
    correct: true
    feedback: Correct. They share no prime factors, but both have 1 as a factor.
  - text: '0'
    correct: false
    feedback: The HCF must be a positive factor.
  - text: The smaller number
    correct: false
    feedback: That is only the HCF if it divides the larger number.
  - text: The product of both numbers
    correct: false
    feedback: The product is a common multiple, not a common factor.
practice:
- heading: Choose the minimum exponents
  items:
  - prompt: Find the HCF of A = 2³ × 3² and B = 2² × 3.
    answer_type: integer
    answer: '12'
    solution: The smaller exponents are 2 for prime 2 and 1 for prime 3. HCF = 2² × 3 = 12.
    misconceptions:
    - answer: '72'
      feedback: 72 uses the higher exponents. Choose the minimum exponent for each prime.
    - answer: '6'
      feedback: Both numbers contain two factors of 2, not just one.
  - prompt: Find the HCF of A = 2² × 5² and B = 2³ × 5 × 7.
    answer_type: integer
    answer: '20'
    solution: Take 2² and 5¹. Prime 7 is missing from A, so its minimum exponent is 0. HCF = 4 × 5 = 20.
  - prompt: Find the HCF of A = 3³ × 7 and B = 3² × 7².
    answer_type: integer
    answer: '63'
    solution: Take 3² and 7¹, giving 9 × 7 = 63.
  - prompt: Find the HCF of A = 2⁴ × 5 and B = 3² × 7.
    answer_type: integer
    answer: '1'
    solution: No primes are shared. HCF = 1.
    misconceptions:
    - answer: '0'
      feedback: The HCF is positive. Both numbers share the factor 1.
- heading: Factorise and calculate
  items:
  - prompt: Find the HCF of 48 and 60 using prime factors.
    answer_type: integer
    answer: '12'
    solution: |-
      48 = 2⁴ × 3.
      60 = 2² × 3 × 5.
      The minimum exponents give 2² × 3 = 12.
  - prompt: Find the HCF of 90 and 126 using prime factors.
    answer_type: integer
    answer: '18'
    solution: |-
      90 = 2 × 3² × 5.
      126 = 2 × 3² × 7.
      The HCF is 2 × 3² = 18.
  - prompt: Find the HCF of 144 and 216 using prime factors.
    answer_type: integer
    answer: '72'
    solution: |-
      144 = 2⁴ × 3².
      216 = 2³ × 3³.
      The HCF is 2³ × 3² = 72.
    misconceptions:
    - answer: '432'
      feedback: This uses the greater exponents and is a common multiple. Take the smaller exponent for the HCF.
  - prompt: Find the HCF of 75 and 300 using prime factors.
    answer_type: integer
    answer: '75'
    solution: |-
      75 = 3 × 5².
      300 = 2² × 3 × 5².
      The HCF is 3 × 5² = 75. Every prime power in 75 is contained in 300.
- heading: Reason and apply the method
  items:
  - prompt: A = 2⁴ × 3 × 5² and B = 2² × 3³ × 7. Complete the exponents in the prime factorisation of the HCF, then calculate the HCF.
    answer_type: multi_part
    parts:
    - label: Exponent of 2
      answer_type: integer
      answer: '2'
    - label: Exponent of 3
      answer_type: integer
      answer: '1'
    - label: Exponent of 5
      answer_type: integer
      answer: '0'
    - label: Exponent of 7
      answer_type: integer
      answer: '0'
    - label: HCF
      answer_type: integer
      answer: '12'
    solution: |-
      The smallest indices are min(4, 2) = 2, min(1, 3) = 1, min(2, 0) = 0, and min(0, 1) = 0.
      HCF = 2² × 3 × 5⁰ × 7⁰ = 12.
  - prompt: 'Extension: Find the HCF of 120, 180 and 300 using prime factors.'
    answer_type: integer
    answer: '60'
    solution: |-
      120 = 2³ × 3 × 5.
      180 = 2² × 3² × 5.
      300 = 2² × 3 × 5².
      HCF = 2² × 3 × 5 = 60.
  - prompt: A florist has 168 red flowers and 252 yellow flowers. She makes the greatest possible number of identical bunches, using all of the flowers. Use prime factors to work out the number of bunches and the number of flowers of each colour per bunch.
    answer_type: multi_part
    parts:
    - label: Number of bunches
      answer_type: integer
      answer: '84'
    - label: Red flowers per bunch
      answer_type: integer
      answer: '2'
    - label: Yellow flowers per bunch
      answer_type: integer
      answer: '3'
    solution: |-
      168 = 2³ × 3 × 7.
      252 = 2² × 3² × 7.
      HCF = 2² × 3 × 7 = 84.
      There are 84 identical bunches, each with 168 ÷ 84 = 2 red and 252 ÷ 84 = 3 yellow flowers.
  - prompt: The HCF of two numbers is 2² × 3. Which pair could be their prime factorisations?
    answer_type: choice
    answer: 2⁴ × 3 and 2² × 3²
    choices:
    - 2³ × 3 and 2 × 3²
    - 2⁴ × 3 and 2² × 3²
    - 2² × 3² and 2³ × 3²
    - 2² × 5 and 2³ × 3
    solution: The minimum exponent of 2 is 2 and of 3 is 1 only for the second pair. The other HCFs are 6, 36 and 4, respectively.
challenge:
  prompt: A = 2⁴ × 3² × 5 and B = 2ᵃ × 3ᵇ × 7, where a and b are positive whole numbers. Their HCF is 72 and B is less than 1000. Find the values of a and b, and the number B.
  answer_type: multi_part
  parts:
  - label: Value of a
    answer_type: integer
    answer: '3'
  - label: Smallest possible value of b before using B < 1000
    answer_type: integer
    answer: '2'
  - label: Actual value of b
    answer_type: integer
    answer: '2'
  - label: Value of B
    answer_type: integer
    answer: '504'
  solution: |-
    72 = 2³ × 3². Since the minimum of 4 and a is 3, a must equal 3.
    The minimum of 2 and b is 2, so b must be at least 2.
    B = 2³ × 3ᵇ × 7 = 56 × 3ᵇ. If b = 2, B = 504. If b = 3, B = 1512; any larger value of b makes B larger still.
    The condition B < 1000 forces b = 2, so B = 504. Check: 720 = 2⁴ × 3² × 5 and 504 = 2³ × 3² × 7; their HCF is 2³ × 3² = 72.
related:
- kind: Prerequisite
  title: Prime Factorisation Using Index Notation
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-index-notation
  description: Express numbers as products of prime powers.
- kind: Prerequisite
  title: HCF by Listing Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-by-listing-factors
  description: Find the largest factor shared by both numbers.
- kind: Next skill
  title: LCM Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-using-prime-factors
  description: Use the maximum exponent of each prime to find the LCM.
- kind: Related skill
  title: HCF and LCM Problem Solving
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-and-lcm-problem-solving
  description: Select the correct common-factor or common-multiple method in context.
- kind: Related skill
  title: LCM by Listing Multiples
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-by-listing-multiples
  description: Recognise the first shared positive multiple.
---
<style>
.hp-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.hp-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.hp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:.7rem;margin:.7rem 0}
.hp-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.hp-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.hp-chip-row{display:flex;gap:5px;flex-wrap:wrap;margin:.45rem 0}
.hp-chip{display:inline-flex;justify-content:center;align-items:center;min-width:31px;min-height:30px;padding:6px 9px;border-radius:7px;border:1px solid #d9e4e8;background:#f0f3f4;color:#526877;font-weight:700;font-variant-numeric:tabular-nums;box-sizing:border-box}
.hp-chip.hp-shared{background:#dceeea;border-color:#88b9ad;color:#075d55;box-shadow:inset 0 -2px 0 #88b9ad}
.hp-chip.hp-lowest{background:#087c73;color:#fff;border-color:#087c73;box-shadow:none}
.hp-shared-card{background:#e5f2ee;border:1px solid #a7c6bc;border-radius:9px;padding:12px;margin-top:.7rem;color:#075d55}
.hp-equation{font-size:1.15rem;font-weight:750;color:#075d55;margin:.6rem 0}
.hp-explorer{max-width:760px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.hp-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.hp-field{flex:1;min-width:96px}
.hp-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.hp-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.hp-submit,.hp-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.hp-submit:not(:disabled):hover{background:#086960}
.hp-reset{color:#23445e;background:white;border-color:#a8c6cc}
.hp-reset:not(:disabled):hover{background:#dceeea}
.hp-submit:disabled,.hp-reset:disabled{opacity:.55;cursor:not-allowed}
.hp-explorer input:focus-visible,.hp-submit:focus-visible,.hp-reset:focus-visible,.hp-option:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.hp-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.hp-option{border:1px solid #a8c6cc;background:white;border-radius:7px;min-height:42px;min-width:42px;padding:6px 9px;font-size:1rem;font-weight:750;color:#23445e;cursor:pointer}
.hp-option[aria-pressed="true"]{background:#dceeea;border-color:#88b9ad;color:#075d55;outline:2px solid #278a83;outline-offset:-1px}
.hp-option[data-result="correct"]{background:#c8e8df;color:#075d55;border-color:#087c73}
.hp-option[data-result="wrong"]{background:#fbeed8;color:#855617;border-color:#dbb87d;outline-color:#b17a23}
.hp-label{font-size:.9rem;font-weight:750;color:#23445e;margin-top:7px}
.hp-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.hp-feedback[data-outcome="correct"]{color:#075d55}
.hp-feedback[data-outcome="retry"],.hp-feedback[data-outcome="error"]{color:#855617}

.hp-table-wrap{overflow-x:auto;margin:.7rem 0}.hp-table{width:100%;border-collapse:collapse;text-align:center;font-variant-numeric:tabular-nums}.hp-table th,.hp-table td{padding:9px 6px;border-bottom:1px solid #cbdcde;vertical-align:middle}.hp-table th{color:#23445e;font-size:.83rem}.hp-table td:first-child{font-weight:750}.hp-table td.hp-min{color:#075d55;font-weight:750;background:#e5f2ee}.hp-table input{width:72px;max-width:100%;text-align:center;padding:8px 4px}.hp-table input[data-result="correct"]{border:2px solid #087c73;background:#e5f2ee;color:#075d55}.hp-table input[data-result="wrong"]{border:2px solid #b17a23;background:#fff4e4}.hp-table .hp-no-prime{color:#526877}.hp-product{font-size:1.15rem;font-weight:750;color:#075d55;overflow-wrap:anywhere}.hp-table caption{text-align:left;font-weight:700;color:#23445e;margin-bottom:8px}.hp-table .hp-mark{display:block;font-size:.8rem;margin-top:3px;color:#526877}.hp-explorer button{white-space:normal}.hp-explorer input:disabled{background:#f1f4f5;color:#667781}
@media(max-width:420px){.hp-explorer{padding:10px}.hp-table th,.hp-table td{padding:6px 3px}.hp-table input{width:53px}.hp-table th{font-size:.76rem}}
</style>
<div class="knowledge-text">
<h3>Match the prime factors</h3>
<p>The HCF is the largest positive whole number that divides both given numbers exactly. Rather than listing every factor, we can find it by matching the prime factors of both numbers. Include only prime factors found in both, and match each occurrence once.</p>
<div class="hp-model"><div class="hp-grid"><div class="hp-card"><strong>72 = 2 × 2 × 2 × 3 × 3</strong><div class="hp-chip-row"><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">3</span><span class="hp-chip">3</span></div><p class="hp-note">One 3 remains unmatched.</p></div>
<div class="hp-card"><strong>120 = 2 × 2 × 2 × 3 × 5</strong><div class="hp-chip-row"><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">3</span><span class="hp-chip">5</span></div><p class="hp-note">The factor 5 remains unmatched.</p></div></div>
<div class="hp-shared-card"><strong>Matched prime factors (one occurrence from each number)</strong><div class="hp-chip-row"><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">2</span><span class="hp-chip hp-shared">3</span></div><p class="hp-equation">HCF(72, 120) = 2 × 2 × 2 × 3 = 24</p></div></div>
<h3>Use minimum exponents in index notation</h3>
<p>Prime factorisation in index notation makes repeated factors easier to compare. A prime that is absent has exponent 0. For each prime, select the smallest exponent in the two factorisations.</p>
<div class="hp-model"><p><strong>72 = 2³ × 3²</strong> &nbsp; and &nbsp; <strong>120 = 2³ × 3 × 5</strong></p>
<div class="hp-table-wrap"><table class="hp-table"><caption>Compare exponents of each prime</caption><thead><tr><th scope="col">Prime</th><th scope="col">72 exponent</th><th scope="col">120 exponent</th><th scope="col">Minimum</th><th scope="col">Keep</th></tr></thead><tbody>
<tr><th scope="row">2</th><td>3</td><td>3</td><td class="hp-min">3</td><td>2³</td></tr>
<tr><th scope="row">3</th><td>2</td><td>1</td><td class="hp-min">1</td><td>3¹</td></tr>
<tr><th scope="row">5</th><td>0</td><td>1</td><td class="hp-min">0</td><td>5⁰ = 1</td></tr>
</tbody></table></div><div class="hp-shared-card"><p class="hp-equation">HCF = 2³ × 3¹ × 5⁰ = 24</p><p>Each selected prime power divides both numbers. Increasing any chosen exponent would produce a number that fails to divide at least one of them.</p></div></div>
<ol><li>Find the prime factorisation of each number in index notation.</li><li>Align the primes, using exponent 0 if a prime does not occur.</li><li>Take the minimum exponent for each prime.</li><li>Multiply the selected prime powers to find the HCF.</li></ol>
<div class="hp-grid"><div class="hp-card"><strong>No shared primes</strong><p>16 = 2⁴; 25 = 5².</p><p class="hp-equation">HCF = 1</p><p class="hp-note">All minimum exponents are 0.</p></div><div class="hp-card"><strong>One number divides the other</strong><p>18 = 2 × 3²; 72 = 2³ × 3².</p><p class="hp-equation">HCF = 18</p><p class="hp-note">All prime factors of 18 occur in 72.</p></div></div>
<h3>Compare prime exponents interactively</h3>
<p>Choose two whole numbers from 2 to 500. Their prime factorisations are shown. Enter the smaller exponent in each row (including 0 if a prime is missing), check your choices, then calculate the HCF.</p>
<div id="hp-explorer" class="hp-explorer">
<form id="hp-form" novalidate><div class="hp-controls"><div class="hp-field"><label for="hp-a">First number</label><input id="hp-a" type="text" inputmode="numeric" value="72" maxlength="3" autocomplete="off"></div><div class="hp-field"><label for="hp-b">Second number</label><input id="hp-b" type="text" inputmode="numeric" value="120" maxlength="3" autocomplete="off"></div><button type="submit" class="hp-submit">Compare prime factors</button></div></form>
<div class="hp-grid"><div class="hp-card"><strong>First prime factorisation</strong><p id="hp-fact-a" class="hp-product"></p></div><div class="hp-card"><strong>Second prime factorisation</strong><p id="hp-fact-b" class="hp-product"></p></div></div>
<div class="hp-screen"><div class="hp-table-wrap"><table class="hp-table"><caption>Choose the smaller exponent</caption><thead><tr><th scope="col">Prime</th><th id="hp-head-a" scope="col">First exponent</th><th id="hp-head-b" scope="col">Second exponent</th><th scope="col">Minimum</th></tr></thead><tbody id="hp-rows"></tbody></table></div>
<div class="hp-controls"><button id="hp-check" type="button" class="hp-submit">Check exponents</button><button id="hp-reset" type="button" class="hp-reset">Start again</button></div><p id="hp-feedback" class="hp-feedback" role="status" aria-live="polite"></p>
<p id="hp-product" class="hp-product" aria-live="polite"></p>
<form id="hp-answer-form" novalidate><div class="hp-controls"><div class="hp-field"><label for="hp-answer">Highest common factor</label><input id="hp-answer" type="text" inputmode="numeric" maxlength="3" disabled autocomplete="off"></div><button id="hp-answer-button" type="submit" class="hp-submit" disabled>Check HCF</button></div></form><p id="hp-result" class="hp-feedback" role="status" aria-live="polite">Check the minimum exponents first.</p></div>
<p class="hp-note">Try 25 and 48, 144 and 216, 75 and 300, or two equal numbers. If no prime is shared, the product is 1.</p>
<noscript><p class="hp-note">The interactive comparison requires JavaScript. Use the static examples to practise comparing exponents on paper.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> taking the larger exponent, using each shared prime only once, or including primes that appear in only one number. For the HCF, each selected prime power must divide both numbers exactly, so always choose the minimum exponent.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall finding prime factorisations in index notation and identifying the HCF by listing factors.</p></div>
</div>
<script>
(function(){
'use strict';
function valid(n){return Number.isSafeInteger(n)&&n>=2&&n<=500;}
function powers(n){
 if(!valid(n))throw Error('Use whole numbers from 2 to 500.');
 const out=new Map();let m=n;
 for(let p=2;p*p<=m;p++)while(m%p===0){out.set(p,(out.get(p)||0)+1);m/=p;}
 if(m>1)out.set(m,1);return out;
}
function compare(a,b){
 const A=powers(a),B=powers(b),primes=[...new Set([...A.keys(),...B.keys()])].sort((x,y)=>x-y);
 const rows=primes.map(p=>({p,a:A.get(p)||0,b:B.get(p)||0,min:Math.min(A.get(p)||0,B.get(p)||0)}));
 return {a,b,A,B,rows,hcf:rows.reduce((n,r)=>n*r.p**r.min,1)};
}
function exponent(raw){
 const s=String(raw).trim();return /^\d{1,2}$/.test(s)?Number(s):null;
}
function grade(v,answers){
 const items=v.rows.map((r,i)=>{const n=exponent(answers[i]??'');return {p:r.p,n,correct:n===r.min,feedback:n===null?'Enter a whole number, including 0.':n===r.min?'Correct.':n>r.min?'Too high: it must divide both numbers.':'A larger exponent is shared.'};});
 return {correct:items.every(x=>x.correct),items};
}
function superscript(n){return String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');}
function product(rows,key){return rows.filter(r=>r[key]>0).map(r=>r.p+(r[key]>1?superscript(r[key]):'')).join(' × ')||'1';}
if(typeof module==='object'&&module.exports)module.exports={powers,compare,grade,product};
if(typeof document==='undefined')return;
function setup(){
 const root=document.getElementById('hp-explorer');if(!root||root.dataset.ready==='true')return;
 const get=id=>root.querySelector('#hp-'+id);
 const form=get('form'),a=get('a'),b=get('b'),headA=get('head-a'),headB=get('head-b'),factA=get('fact-a'),factB=get('fact-b'),body=get('rows'),check=get('check'),reset=get('reset'),feedback=get('feedback'),prod=get('product'),answerForm=get('answer-form'),answer=get('answer'),answerButton=get('answer-button'),result=get('result');
 if([form,a,b,headA,headB,factA,factB,body,check,reset,feedback,prod,answerForm,answer,answerButton,result].some(x=>!x))return;
 root.dataset.ready='true';let v=null,fields=[],marks=[];
 function say(e,msg,status=''){e.textContent=msg;e.dataset.outcome=status;}
 function clearAnswer(){answer.value='';answer.removeAttribute('aria-invalid');answer.disabled=answerButton.disabled=true;prod.textContent='';say(result,'Check the minimum exponents first.');}
 function clear(){
  v=null;fields=[];marks=[];body.replaceChildren();headA.textContent='First exponent';headB.textContent='Second exponent';factA.textContent='';factB.textContent='';check.disabled=reset.disabled=true;clearAnswer();
 }
 function read(el){const s=el.value.trim(),n=Number(s);if(!/^\d{1,3}$/.test(s)||!valid(n)){el.setAttribute('aria-invalid','true');return null;}el.removeAttribute('aria-invalid');return n;}
 function el(tag,text=''){const e=document.createElement(tag);e.textContent=text;return e;}
 function edit(){clearAnswer();for(const [i,f] of fields.entries()){f.dataset.result='';f.removeAttribute('aria-invalid');marks[i].textContent='';}say(feedback,'Enter the smaller exponent for each prime, then check.');}
 function build(){
  clear();const i=read(a),j=read(b);if(i===null||j===null){say(feedback,'Enter two whole numbers from 2 to 500.','error');return;}
  v=compare(i,j);headA.textContent=i+' exponent';headB.textContent=j+' exponent';factA.textContent=i+' = '+product(v.rows,'a');factB.textContent=j+' = '+product(v.rows,'b');
  for(const r of v.rows){
   const tr=el('tr'),p=el('th',String(r.p)),ca=el('td',String(r.a)),cb=el('td',String(r.b)),ce=el('td'),inp=el('input'),mark=el('span');
   p.setAttribute('scope','row');if(r.a===0)ca.className='hp-no-prime';if(r.b===0)cb.className='hp-no-prime';
   inp.type='text';inp.inputMode='numeric';inp.maxLength=2;inp.autocomplete='off';inp.setAttribute('aria-label','Minimum exponent for prime '+r.p);
   mark.className='hp-mark';mark.setAttribute('aria-live','polite');inp.addEventListener('input',edit);
   ce.append(inp,mark);tr.append(p,ca,cb,ce);body.append(tr);fields.push(inp);marks.push(mark);
  }
  check.disabled=reset.disabled=false;say(feedback,'Enter the smaller exponent for each prime, then check.');
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();build();});
 for(const inp of [a,b])inp.addEventListener('input',()=>{inp.removeAttribute('aria-invalid');clear();say(feedback,'Select Compare prime factors to load your new numbers.');});
 check.addEventListener('click',()=>{
  if(!v)return;const g=grade(v,fields.map(e=>e.value));clearAnswer();
  g.items.forEach((r,i)=>{fields[i].dataset.result=r.correct?'correct':'wrong';marks[i].textContent=r.correct?'✓':'Try again';if(!r.correct)fields[i].setAttribute('aria-invalid','true');else fields[i].removeAttribute('aria-invalid');});
  if(!g.correct){say(feedback,g.items.filter(x=>!x.correct).map(x=>'Prime '+x.p+': '+x.feedback).join(' '),'retry');return;}
  say(feedback,'Correct. These are the minimum exponents. Multiply the selected prime powers.','correct');
  prod.textContent='HCF = '+product(v.rows,'min');answer.disabled=answerButton.disabled=false;say(result,'Enter the value of this product.');
 });
 answer.addEventListener('input',()=>{answer.removeAttribute('aria-invalid');say(result,'Check your product.');});
 answerForm.addEventListener('submit',ev=>{
  ev.preventDefault();if(!v||answer.disabled)return;
  const raw=answer.value.trim(),n=Number(raw);if(!/^\d{1,3}$/.test(raw)||n<1){answer.setAttribute('aria-invalid','true');say(result,'Enter a positive whole number.','error');return;}
  answer.removeAttribute('aria-invalid');
  if(n===v.hcf)say(result,'Correct. HCF('+v.a+', '+v.b+') = '+n+'.','correct');
  else if(v.a%n===0&&v.b%n===0)say(result,n+' divides both, but it is smaller than the highest common factor. Recalculate the product.','retry');
  else say(result,'Recalculate the product of the selected prime powers. The HCF must divide both numbers exactly.','retry');
 });
 reset.addEventListener('click',build);build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
