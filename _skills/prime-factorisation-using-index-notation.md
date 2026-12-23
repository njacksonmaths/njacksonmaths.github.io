---
layout: skill
title: Prime Factorisation Using Index Notation
skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-index-notation
objective: Express a whole number as a product of prime powers by grouping repeated prime factors and writing their multiplicities as indices.
hero:
  left: 2³ × 3²
  right: '72'
  caption: The indices record three copies of 2 and two copies of 3
video_id: ''
video_title: Writing prime factorisations using index notation
video_plan:
- Retrieve prime factorisation using factor trees. Read all prime leaves, retaining repetitions.
- Show that 2 × 2 × 2 = 2³ and 3 × 3 = 3². Connect the base to the prime factor and the index to its number of occurrences.
- Group like prime factors in a product and combine them into one power per base. A prime that appears once is usually written without an index.
- Model writing 72 and 180 in index notation. Multiply the powers to verify the full expression equals the original number.
- Compare correct and incorrect expressions, including a composite base, a missing repeated factor, and a repeated prime base that has not been combined.
examples:
- heading: Group repeated prime factors
  prompt: Write 24 as a product of prime factors using index notation.
  steps:
  - 'Use a factor tree: 24 = 2 × 2 × 2 × 3.'
  - The prime 2 occurs three times, giving 2³.
  - The prime 3 occurs once, so write 3 without an index.
  answer: 2³ × 3
  note: The index 3 tells us there are three copies of the factor 2, not that we multiply 2 by 3.
- heading: Write more than one repeated prime as a power
  prompt: Write 72 as a product of prime factors in index notation.
  steps:
  - 72 = 8 × 9.
  - 8 = 2 × 2 × 2 and 9 = 3 × 3.
  - Group the three 2s as 2³ and the two 3s as 3².
  answer: 2³ × 3²
  note: Each distinct prime appears once as a base. The indices record the repetitions.
- heading: Find and compress a larger prime product
  prompt: Write 180 as a product of prime factors in index notation.
  steps:
  - 180 = 18 × 10.
  - 18 = 2 × 3 × 3 and 10 = 2 × 5.
  - Collect two 2s, two 3s and one 5.
  - 'Check: 4 × 9 × 5 = 180.'
  answer: 2² × 3² × 5
  note: A single copy of 5 is normally written as 5 rather than 5¹. Both notations have the same value.
- heading: Recover the original number
  prompt: A number has prime factorisation 2⁴ × 3 × 7. Find the number.
  steps:
  - Evaluate 2⁴ = 16.
  - 'Multiply the prime powers: 16 × 3 × 7.'
  - 16 × 21 = 336.
  answer: '336'
  note: Evaluate each power before multiplying. The index is not an additional factor.
diagnostic:
- prompt: Which expression is the prime factorisation of 48 in index notation?
  options:
  - text: 2³ × 3
    correct: false
    feedback: This equals 24; one copy of 2 is missing.
  - text: 2⁴ × 3
    correct: true
    feedback: Correct. 2⁴ = 16, and 16 × 3 = 48.
  - text: 2 × 4 × 3
    correct: false
    feedback: 4 is composite and the product is only 24.
  - text: 4² × 3
    correct: false
    feedback: The value is 48, but the base 4 is composite.
- prompt: What does the index 3 mean in the prime power 5³?
  options:
  - text: Multiply 5 by 3.
    correct: false
    feedback: 5 × 3 is 15, not 5³.
  - text: Add 5 three times.
    correct: false
    feedback: That is repeated addition, not multiplication.
  - text: Multiply three copies of 5.
    correct: true
    feedback: Correct. 5³ = 5 × 5 × 5.
  - text: Multiply three copies of 3.
    correct: false
    feedback: The base tells you which number is repeated.
- prompt: Why is 2 × 2 × 3² not fully written in index notation?
  options:
  - text: The repeated base 2 should be combined as 2².
    correct: true
    feedback: Correct. The full index form is 2² × 3².
  - text: 3 is not prime.
    correct: false
    feedback: 3 is prime.
  - text: The index 2 should be left out.
    correct: false
    feedback: 3 occurs twice, so its index 2 is essential.
  - text: The multiplication symbol should be removed.
    correct: false
    feedback: Multiplication between different prime powers is required.
practice:
- heading: Convert repeated multiplication to powers
  items:
  - prompt: Write 2 × 2 × 2 × 5 as a product of prime powers.
    answer_type: prime_index
    answer:
    - - 2
      - 3
    - - 5
      - 1
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: There are three 2s and one 5, so the product is 2³ × 5.
  - prompt: Write 3 × 3 × 3 × 7 × 7 using index notation.
    answer_type: prime_index
    answer:
    - - 3
      - 3
    - - 7
      - 2
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: There are three 3s and two 7s, so 3³ × 7².
  - prompt: 'Complete the index: 96 = 2^□ × 3.'
    answer_type: integer
    answer: '5'
    solution: 96 ÷ 3 = 32 = 2 × 2 × 2 × 2 × 2 = 2⁵. The missing index is 5.
    misconceptions:
    - answer: '4'
      feedback: 2⁴ × 3 = 48, not 96.
  - prompt: Which is 2 × 3 × 2 × 5 × 3 written using index notation?
    answer_type: choice
    answer: 2² × 3² × 5
    choices:
    - 2³ × 3 × 5
    - 2² × 3² × 5
    - 2² × 3 × 5²
    - 2 × 3² × 5
    solution: 2 occurs twice, 3 occurs twice, and 5 occurs once.
- heading: Factorise numbers in index notation
  items:
  - prompt: Write 36 as a product of prime factors using index notation.
    answer_type: prime_index
    answer:
    - - 2
      - 2
    - - 3
      - 2
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: 36 = 4 × 9 = 2 × 2 × 3 × 3 = 2² × 3².
  - prompt: Write 80 as a product of prime factors using index notation.
    answer_type: prime_index
    answer:
    - - 2
      - 4
    - - 5
      - 1
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: 80 = 16 × 5 = 2 × 2 × 2 × 2 × 5 = 2⁴ × 5.
  - prompt: Write 108 as a product of prime factors using index notation.
    answer_type: prime_index
    answer:
    - - 2
      - 2
    - - 3
      - 3
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: 108 = 4 × 27 = 2 × 2 × 3 × 3 × 3 = 2² × 3³.
  - prompt: Write 175 as a product of prime factors using index notation.
    answer_type: prime_index
    answer:
    - - 5
      - 2
    - - 7
      - 1
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: 175 = 25 × 7 = 5 × 5 × 7 = 5² × 7.
- heading: Check, interpret and solve problems
  items:
  - prompt: Calculate the whole number represented by 2³ × 3² × 5.
    answer_type: integer
    answer: '360'
    solution: 2³ = 8 and 3² = 9. Then 8 × 9 × 5 = 360.
    misconceptions:
    - answer: '270'
      feedback: Evaluate 2³ as 8, not 2 × 3.
  - prompt: Correct the incomplete index form 144 = 4² × 3² so that every base is prime.
    answer_type: prime_index
    answer:
    - - 2
      - 4
    - - 3
      - 2
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: 4 = 2 × 2, so 4² contains four copies of 2. Therefore 144 = 2⁴ × 3².
  - prompt: Write 420 as a product of prime factors using index notation.
    answer_type: prime_index
    answer:
    - - 2
      - 2
    - - 3
      - 1
    - - 5
      - 1
    - - 7
      - 1
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: 420 = 42 × 10 = (2 × 3 × 7) × (2 × 5) = 2² × 3 × 5 × 7.
  - prompt: Write 648 as a product of prime factors using index notation.
    answer_type: prime_index
    answer:
    - - 2
      - 3
    - - 3
      - 4
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
    solution: 648 = 8 × 81. 8 = 2³ and 81 = 3⁴. Thus 648 = 2³ × 3⁴.
challenge:
  prompt: A number has prime factorisation 2^a × 3^b × 5, where a and b are positive whole numbers. It is equal to 540. Find the indices a and b, write its complete prime factorisation, then find the prime factorisation of 1080.
  answer_type: multi_part
  parts:
  - label: Index a
    answer_type: integer
    answer: '2'
  - label: Index b
    answer_type: integer
    answer: '3'
  - label: Prime factorisation of 540
    answer_type: prime_index
    answer:
    - - 2
      - 2
    - - 3
      - 3
    - - 5
      - 1
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
  - label: Prime factorisation of 1080
    answer_type: prime_index
    answer:
    - - 2
      - 3
    - - 3
      - 3
    - - 5
      - 1
    input_hint: Use ^ for powers and × or * for multiplication. Combine each repeated prime base into one power (e.g. 2^3 × 3^2).
  solution: |-
    540 = 54 × 10 = (2 × 3 × 3 × 3) × (2 × 5).
    Group the two 2s, three 3s and one 5: 540 = 2² × 3³ × 5. Thus a = 2 and b = 3.
    1080 = 2 × 540. There is one additional copy of 2, so 1080 = 2³ × 3³ × 5.
related:
- kind: Prerequisite
  title: Prime Factorisation Using Factor Trees
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-factor-trees
  description: Find all prime leaves of a factor tree, retaining repeated factors.
- kind: Related skill
  title: Finding Prime Factors
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--finding-prime-factors
  description: Identify prime divisors before writing their repeated multiplicities.
- kind: Related skill
  title: Writing Powers in Algebraic Notation
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-powers-in-algebraic-notation
  description: Represent repeated multiplication using index notation.
- kind: Related skill
  title: HCF Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-using-prime-factors
  description: Use the minimum shared prime indices to find highest common factors.
- kind: Related skill
  title: LCM Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-using-prime-factors
  description: Use the largest prime indices to find lowest common multiples.
- kind: Next skill
  title: HCF by Listing Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-by-listing-factors
  description: Select the largest shared factor from complete factor lists.
---

<style>
.pi-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.pi-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.pi-static-groups{display:flex;flex-wrap:wrap;gap:8px;margin:.7rem 0;align-items:stretch}
.pi-static-group{border:1px solid #cbdbde;border-radius:9px;background:white;padding:10px;text-align:center;min-width:86px;max-width:100%;box-sizing:border-box}
.pi-prime-tiles{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
.pi-static-group .pi-prime-tiles{justify-content:center}
.pi-tile{display:inline-flex;align-items:center;justify-content:center;min-width:30px;min-height:32px;padding:4px 6px;box-sizing:border-box;border:1px solid #88b9ad;border-radius:7px;background:#dceeea;color:#075d55;font-weight:750;font-variant-numeric:tabular-nums}
.pi-arrow{font-weight:750;color:#526877;margin:.2rem 0}
.pi-power{font-size:1.4rem;font-weight:750;color:#075d55;line-height:1.4}
.pi-answer{font-size:1.12rem;font-weight:750;color:#075d55;margin:.65rem 0;overflow-wrap:anywhere}
.pi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:.7rem;margin:.7rem 0}
.pi-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.pi-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.pi-explorer{max-width:710px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.pi-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.pi-field{flex:1;min-width:145px}
.pi-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.pi-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.pi-submit,.pi-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.pi-submit:not(:disabled):hover{background:#086960}
.pi-reset{color:#23445e;background:white;border-color:#a8c6cc}
.pi-reset:not(:disabled):hover{background:#dceeea}
.pi-submit:disabled,.pi-reset:disabled{opacity:.55;cursor:not-allowed}
.pi-explorer input:focus-visible,.pi-submit:focus-visible,.pi-reset:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.pi-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.pi-group{display:flex;flex-wrap:wrap;align-items:center;gap:9px;justify-content:space-between;padding:10px 0;border-top:1px solid #e2eaec}
.pi-group-left{flex:1;min-width:125px}
.pi-base{display:block;font-size:.91rem;font-weight:750;color:#23445e;margin-bottom:6px}
.pi-index-field{width:112px;min-width:90px}
.pi-index-input[data-result="correct"]{border-color:#087c73;background:#e5f2ee}
.pi-index-input[data-result="incorrect"],.pi-index-input[data-result="invalid"]{border-color:#b17a23;background:#fbeed8}
.pi-mark{display:block;min-height:1.1rem;font-size:.75rem;font-weight:700;color:#526877;margin-top:3px}
.pi-feedback{color:#526877;font-weight:700;margin:.65rem 0 0;min-height:1.3rem;overflow-wrap:anywhere}
.pi-feedback[data-outcome="correct"]{color:#075d55}
.pi-feedback[data-outcome="retry"],.pi-feedback[data-outcome="error"]{color:#855617}
</style>
<div class="knowledge-text">
<h3>What does index notation show?</h3>
<p>When the same prime appears repeatedly in a prime product, write it as a power. The prime is the <strong>base</strong>. The index (exponent) records how many copies of that prime are multiplied together.</p>
<div class="pi-model"><strong>72 = 2 × 2 × 2 × 3 × 3</strong><div class="pi-static-groups"><div class="pi-static-group"><div class="pi-prime-tiles"><span class="pi-tile">2</span><span class="pi-tile">2</span><span class="pi-tile">2</span></div><div class="pi-arrow">↓</div><div class="pi-power">2<sup>3</sup></div></div><div class="pi-static-group"><div class="pi-prime-tiles"><span class="pi-tile">3</span><span class="pi-tile">3</span></div><div class="pi-arrow">↓</div><div class="pi-power">3<sup>2</sup></div></div></div><p class="pi-answer">72 = 2³ × 3²</p><p class="pi-note">There are three copies of 2 and two copies of 3. 2³ means 2 × 2 × 2, not 2 × 3.</p></div>
<h3>Group each distinct prime</h3>
<ol><li>Find the complete prime product, for example by using a factor tree.</li><li>Group all copies of the same prime, even if they appear in a different order in the tree.</li><li>Count the copies in each group. Write that count as the index of the prime base. A prime with one copy is usually written without an index.</li><li>Multiply the prime powers to check the expression equals the original number.</li></ol>
<div class="pi-model"><strong>180 = 2 × 3 × 3 × 2 × 5</strong><div class="pi-static-groups"><div class="pi-static-group"><div class="pi-prime-tiles"><span class="pi-tile">2</span><span class="pi-tile">2</span></div><div class="pi-arrow">↓</div><div class="pi-power">2<sup>2</sup></div></div><div class="pi-static-group"><div class="pi-prime-tiles"><span class="pi-tile">3</span><span class="pi-tile">3</span></div><div class="pi-arrow">↓</div><div class="pi-power">3<sup>2</sup></div></div><div class="pi-static-group"><div class="pi-prime-tiles"><span class="pi-tile">5</span></div><div class="pi-arrow">↓</div><div class="pi-power">5</div></div></div><p class="pi-answer">180 = 2² × 3² × 5</p><p class="pi-note">5 occurs only once, so we normally write 5 instead of 5¹. Each distinct prime appears once as a base.</p></div>
<h3>Explore prime powers</h3>
<p>Choose any whole number from 2 to 1000. Read its repeated prime factors, count the tiles in each group and enter the correct index for each prime. Enter 1 for a prime that appears once; the expression will omit the index 1.</p>
<div id="pi-explorer" class="pi-explorer">
<form id="pi-form" novalidate><div class="pi-controls"><div class="pi-field"><label for="pi-target">Starting number</label><input id="pi-target" type="text" inputmode="numeric" value="360" maxlength="4" autocomplete="off"></div><button type="submit" class="pi-submit">Show prime factors</button></div></form>
<div class="pi-screen"><p class="pi-answer" id="pi-expanded" aria-live="polite">360 = 2 × 2 × 2 × 3 × 3 × 5</p><div id="pi-groups"></div><div class="pi-controls"><button type="button" id="pi-check" class="pi-submit">Check indices</button><button type="button" id="pi-reset" class="pi-reset">Clear indices</button></div><p id="pi-output" class="pi-answer" aria-live="polite"></p><p id="pi-feedback" class="pi-feedback" role="status" aria-live="polite">Count the copies of each prime and enter its index.</p></div>
<p class="pi-note">Try 36, 72, 175, 216, 648 and a prime such as 97. The complete power form records every repeated factor without writing the repeated multiplication.</p><noscript><p class="pi-note">The interactive activity requires JavaScript. Use a factor tree and group the prime leaves on paper instead.</p></noscript></div>
<h3>Check for a fully written prime factorisation</h3>
<div class="pi-grid"><div class="pi-card"><strong>Every base is prime</strong><p class="pi-answer">4² × 3</p><p>Although the value is 48, the base 4 is composite. Rewrite it as 2⁴ × 3.</p></div><div class="pi-card"><strong>Repeated bases are combined</strong><p class="pi-answer">2 × 2 × 3²</p><p>This is equivalent to 36, but the repeated base 2 must be grouped: 2² × 3².</p></div><div class="pi-card"><strong>The product is correct</strong><p class="pi-answer">2³ × 3²</p><p>8 × 9 = 72. The powers have the correct bases and multiplicities.</p></div></div>
<div class="warning"><strong>Common mistake:</strong> interpreting an index as an extra multiplier, losing repeated prime factors, or leaving composite bases in a prime factorisation. Count each prime carefully and check the product.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to build a factor tree and write a number as a product of prime factors. The index of a power records repeated multiplication.</p></div>
</div>
<script>
(function(){
'use strict';
function isPrime(n){if(!Number.isSafeInteger(n)||n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
function factorise(n){
 if(!Number.isSafeInteger(n)||n<2||n>1000)throw Error('Enter a whole number from 2 to 1000.');
 const factors=[],groups=[];
 for(let d=2;d*d<=n;d++){
  let count=0;while(n%d===0){factors.push(d);n/=d;count++;}
  if(count)groups.push({prime:d,exponent:count});
 }
 if(n>1){factors.push(n);groups.push({prime:n,exponent:1});}
 return {factors,groups};
}
const sup=n=>String(n).split('').map(x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(x)]).join('');
const format=groups=>groups.map(g=>String(g.prime)+(g.exponent===1?'':sup(g.exponent))).join(' × ');
const result=(status,message,extra={})=>({status,message,...extra});
function gradeIndex(input,spec){
 const expected=spec.answer;
 if(!Array.isArray(expected)||!expected.length||!expected.every(x=>Array.isArray(x)&&x.length===2&&isPrime(x[0])&&Number.isInteger(x[1])&&x[1]>0&&x[1]<=20))return result('unable','This prime factorisation has not been configured correctly.');
 const target=expected.reduce((v,[p,e])=>v*BigInt(p)**BigInt(e),1n);
 const raw=String(input??'').trim();
 if(!raw)return result('invalid','Enter a product of prime powers.');
 if(raw.length>160)return result('invalid','Enter a shorter expression.');
 const supers='⁰¹²³⁴⁵⁶⁷⁸⁹';
 const normal=raw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>'^'+Array.from(s,c=>supers.indexOf(c)).join('')).replace(/\^\s*\{\s*(\d{1,2})\s*\}/g,'^$1');
 const terms=normal.split(/\s*[×*xX·⋅]\s*/),actual=new Map();
 let value=1n,duplicate=false,zero=false,nonprime=false;
 for(const term of terms){
  const m=term.trim().match(/^(\d{1,6})(?:\s*\^\s*\(?(\d{1,2})\)?)?$/);
  if(!m||((term.includes('(')||term.includes(')'))&&!/\^\s*\(\d{1,2}\)\s*$/.test(term)))return result('invalid','Use ^ for powers and × or * between prime bases, for example 2^3 × 3^2.');
  const p=Number(m[1]),e=m[2]===undefined?1:Number(m[2]);
  if(e>20||p===0)return result('invalid','Use positive whole-number prime bases and indices no greater than 20.');
  value*=BigInt(p)**BigInt(e);
  if(e===0)zero=true;
  if(!isPrime(p))nonprime=true;
  if(actual.has(p))duplicate=true;
  actual.set(p,(actual.get(p)||0)+e);
 }
 if(value===target){
  if(nonprime)return result('form','The value is correct, but every base must be prime. Factorise composite bases and omit 1.');
  if(zero)return result('form','The value is correct, but omit bases with index 0.');
  if(duplicate)return result('form','The value is correct, but combine repeated prime bases into a single power.');
  return result('correct','Correct — the prime bases and their indices give '+target+'.');
 }
 if(!nonprime&&!zero){
  const want=new Map(expected);
  if([...actual].every(([p,e])=>want.has(p)&&e<=want.get(p))&&[...actual.values()].some(e=>e>0))return result('partial','Some prime factors are missing or their indices are too small. Check each exponent.');
 }
 return result('incorrect','Check the prime bases and indices. The product must equal '+target+'.');
}
function hasIndex(spec){return spec?.answer_type==='prime_index'||(spec?.parts||[]).some(hasIndex);}
function checkWithIndex(input,spec,baseCheck){
 if(spec?.answer_type==='prime_index')return gradeIndex(input,spec);
 if((spec?.answer_type==='multi_part'||spec?.answer_type==='table')&&hasIndex(spec)){
  if(!Array.isArray(input))return result('invalid','Complete the answer fields.');
  const parts=(spec.parts||[]).map((p,i)=>checkWithIndex(input[i],p,baseCheck)),correct=parts.filter(x=>x.status==='correct').length;
  if(correct===parts.length)return result('correct','Correct — all parts!',{parts});
  if(parts.every(x=>x.status==='invalid'))return result('invalid','Complete the answer fields.',{parts});
  return result(correct>0||parts.some(x=>x.status==='partial')?'partial':'incorrect',correct+' of '+parts.length+' parts correct.',{parts});
 }
 return baseCheck(input,spec);
}
function gradeExponents(groups,values){
 const parts=groups.map((g,i)=>{
  const raw=String(values[i]??'').trim();
  if(!/^\d{1,2}$/.test(raw))return 'invalid';
  return Number(raw)===g.exponent?'correct':'incorrect';
 });
 return {parts,correct:parts.every(x=>x==='correct')};
}
if(typeof module==='object'&&module.exports)module.exports={isPrime,factorise,format,gradeIndex,checkWithIndex,gradeExponents};
if(typeof document==='undefined')return;
function installMarking(){
 const engine=window.NJAnswers;
 if(engine&&!engine.primeIndexExtension)window.NJAnswers=Object.freeze({...engine,primeIndexExtension:true,check:(input,spec)=>checkWithIndex(input,spec,engine.check)});
}
function setup(){
 installMarking();
 const panel=document.getElementById('pi-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const form=panel.querySelector('#pi-form'),target=panel.querySelector('#pi-target'),expanded=panel.querySelector('#pi-expanded'),rows=panel.querySelector('#pi-groups'),check=panel.querySelector('#pi-check'),reset=panel.querySelector('#pi-reset'),feedback=panel.querySelector('#pi-feedback'),output=panel.querySelector('#pi-output');
 if([form,target,expanded,rows,check,reset,feedback,output].some(x=>!x))return;
 panel.dataset.ready='true';
 let current=null,fields=[];
 const node=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 function clearMarks(){for(const {input,mark} of fields){input.removeAttribute('aria-invalid');input.dataset.result='';mark.textContent='';}}
 function clear(){current=null;fields=[];rows.replaceChildren();expanded.textContent='';output.textContent='';check.disabled=true;reset.disabled=true;}
 function build(){
  clear();
  try{
   if(!/^\d{1,4}$/.test(target.value.trim()))throw Error('Enter a whole number from 2 to 1000.');
   current=factorise(Number(target.value));target.removeAttribute('aria-invalid');
   expanded.textContent=target.value+' = '+current.factors.join(' × ');
   for(const [i,g] of current.groups.entries()){
    const row=node('div','pi-group'),left=node('div','pi-group-left'),label=node('strong','pi-base','Prime base '+g.prime),tiles=node('div','pi-prime-tiles');
    for(let k=0;k<g.exponent;k++)tiles.append(node('span','pi-tile',String(g.prime)));
    left.append(label,tiles);
    const field=node('div','pi-index-field'),caption=node('label','pi-field-label','Index'),input=node('input','pi-index-input'),mark=node('span','pi-mark');
    input.id='pi-index-'+i;caption.htmlFor=input.id;input.type='text';input.inputMode='numeric';input.maxLength=2;input.autocomplete='off';input.setAttribute('aria-label','Index for prime '+g.prime);
    input.addEventListener('input',()=>{clearMarks();output.textContent='';feedback.dataset.outcome='';feedback.textContent='Check your indices when ready.';});
    field.append(caption,input,mark);row.append(left,field);rows.append(row);fields.push({input,mark});
   }
   check.disabled=false;reset.disabled=false;feedback.dataset.outcome='';feedback.textContent='Count the copies of each prime and enter its index.';
  }catch(e){target.setAttribute('aria-invalid','true');feedback.dataset.outcome='error';feedback.textContent=e.message;}
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();build();});
 target.addEventListener('input',()=>{clear();target.removeAttribute('aria-invalid');feedback.dataset.outcome='';feedback.textContent='Select Show prime factors to load the new number.';});
 check.addEventListener('click',()=>{
  if(!current)return;
  const g=gradeExponents(current.groups,fields.map(f=>f.input.value));clearMarks();
  g.parts.forEach((s,i)=>{
   const {input,mark}=fields[i];input.dataset.result=s;mark.textContent=s==='correct'?'✓':s==='invalid'?'Enter a whole number':'Check again';
   if(s!=='correct')input.setAttribute('aria-invalid','true');
  });
  if(g.correct){output.textContent=target.value+' = '+format(current.groups);feedback.dataset.outcome='correct';feedback.textContent='Correct! Each prime base appears once, with its index equal to the number of copies.';}
  else{output.textContent='';feedback.dataset.outcome='retry';feedback.textContent='Check the number of tiles in each group. An index of 1 means the prime is written on its own.';}
 });
 reset.addEventListener('click',()=>{if(!current)return;for(const f of fields)f.input.value='';clearMarks();output.textContent='';feedback.dataset.outcome='';feedback.textContent='Count the copies of each prime and enter its index.';});
 build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
window.addEventListener('load',installMarking,{once:true});
})();

</script>
