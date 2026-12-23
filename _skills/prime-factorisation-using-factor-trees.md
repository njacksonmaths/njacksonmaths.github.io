---
layout: skill
title: Prime Factorisation Using Factor Trees
skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-factor-trees
objective: Decompose a positive whole number greater than 1 into a product of prime factors using a factor tree, retaining every occurrence of each prime.
hero:
  left: 2 × 2 × 3
  right: '12'
  caption: 12 expressed as a product of prime factors
video_id: ''
video_title: Writing numbers as products of primes using factor trees
video_plan:
- Retrieve factor pairs and prime factors. Explain the difference between listing distinct prime factors and writing a product equal to the original number.
- 'Demonstrate a factor tree for 24: split 24 into 4 × 6, then split 4 and 6. Circle prime leaves and continue splitting composite leaves.'
- Read the prime leaves, including repeats, and write 24 = 2 × 2 × 2 × 3. Multiply to check the answer.
- Construct two different factor trees for 36, using 4 × 9 and 6 × 6 as first splits. Both lead to the same prime factors with the same multiplicities.
- Show how to correct an incomplete tree or a product containing a composite factor. Leave index notation to the following learning episode.
examples:
- heading: Build a factor tree
  prompt: Write 24 as a product of prime factors.
  steps:
  - Split 24 into 4 × 6.
  - Split 4 into 2 × 2 and 6 into 2 × 3.
  - All leaves are prime. Read every leaf, including repeated 2s.
  - 'Check: 2 × 2 × 2 × 3 = 24.'
  answer: 2 × 2 × 2 × 3
  note: The product must equal the original number. Do not just list the distinct prime factors 2 and 3.
- heading: Use a different first split
  prompt: Write 36 as a product of prime factors using 6 × 6.
  steps:
  - Split 36 into 6 × 6.
  - Each 6 splits into 2 × 3.
  - 'Read the leaves: 2, 3, 2, 3. Reorder if desired.'
  answer: 2 × 2 × 3 × 3
  note: Starting with 4 × 9 would also give the same four prime factors.
- heading: Keep prime branches unchanged
  prompt: Write 45 as a product of prime factors.
  steps:
  - Split 45 into 5 × 9.
  - 5 is prime, so stop that branch.
  - Split 9 into 3 × 3. Both leaves are prime.
  answer: 3 × 3 × 5
  note: Do not split a prime into 1 × itself. A prime leaf is already complete.
- heading: Check the product
  prompt: A pupil writes 70 = 7 × 10 as a prime factorisation. Correct it.
  steps:
  - 7 is prime, but 10 is composite.
  - Split 10 into 2 × 5.
  - The prime leaves are 7, 2 and 5. Multiply to check.
  answer: 2 × 5 × 7
  note: The original equality is correct, but the factorisation is incomplete until every factor is prime.
diagnostic:
- prompt: Which product is the complete prime factorisation of 12?
  options:
  - text: 2 × 6
    correct: false
    feedback: 6 is composite, so split it further.
  - text: 2 × 2 × 3
    correct: true
    feedback: Correct. Every factor is prime, and the product is 12.
  - text: 2 × 3
    correct: false
    feedback: This product equals 6; one factor of 2 is missing.
  - text: 1 × 12
    correct: false
    feedback: 1 is not prime and 12 is composite.
- prompt: A factor tree for 18 ends with leaves 2, 3 and 3. What should you write?
  options:
  - text: 2 × 3
    correct: false
    feedback: This misses one of the 3s and gives 6.
  - text: 2 × 9
    correct: false
    feedback: 9 is composite.
  - text: 2 × 3 × 3
    correct: true
    feedback: Correct. Every prime leaf is included exactly as many times as it appears.
  - text: 3 × 3
    correct: false
    feedback: This misses 2.
- prompt: Two correct factor trees for the same number have different first splits. What is true of their finished prime leaves?
  options:
  - text: They have the same prime factors with the same multiplicities, possibly in a different order.
    correct: true
    feedback: Correct. Prime factorisation is unique up to order.
  - text: They must have different prime factors.
    correct: false
    feedback: Different valid splits still lead to the same prime product.
  - text: Only one of the two factor trees can be correct.
    correct: false
    feedback: Both can be correct.
  - text: They can end with a composite factor.
    correct: false
    feedback: Every final leaf must be prime.
practice:
- heading: Build simple factor trees
  items:
  - prompt: Use a factor tree to write 18 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 3
    - 3
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 18 = 2 × 9, and 9 = 3 × 3. Therefore 18 = 2 × 3 × 3.
  - prompt: Use a factor tree to write 20 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 5
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 20 = 4 × 5, and 4 = 2 × 2. Therefore 20 = 2 × 2 × 5.
  - prompt: 'Complete the prime product: 24 = 2 × 2 × □ × 3.'
    answer_type: integer
    answer: '2'
    solution: 2 × 2 × 3 = 12, so the missing factor is 24 ÷ 12 = 2.
  - prompt: A factor tree has a branch ending in 15. Which split completes that branch?
    answer_type: choice
    answer: 3 × 5
    choices:
    - 1 × 15
    - 3 × 5
    - 2 × 7
    - 5 × 5
    solution: 3 × 5 = 15, and both 3 and 5 are prime. 1 × 15 does not complete the branch.
- heading: Write complete prime products
  items:
  - prompt: Write 36 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 3
    - 3
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 36 = 4 × 9 = (2 × 2) × (3 × 3) = 2 × 2 × 3 × 3.
  - prompt: Write 48 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 2
    - 2
    - 3
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 48 = 6 × 8. Split 6 into 2 × 3 and 8 into 2 × 4, then 4 into 2 × 2. The product is 2 × 2 × 2 × 2 × 3.
  - prompt: Write 72 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 2
    - 3
    - 3
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 72 = 8 × 9. 8 = 2 × 2 × 2 and 9 = 3 × 3. So 72 = 2 × 2 × 2 × 3 × 3.
  - prompt: Write 105 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 3
    - 5
    - 7
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 105 = 15 × 7. Split 15 into 3 × 5. The product is 3 × 5 × 7.
- heading: Use deeper factor trees
  items:
  - prompt: Write 84 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 3
    - 7
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 84 = 12 × 7. Split 12 into 3 × 4, then 4 into 2 × 2. The prime product is 2 × 2 × 3 × 7.
  - prompt: Write 126 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 3
    - 3
    - 7
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 126 = 14 × 9. Split 14 into 2 × 7 and 9 into 3 × 3. Therefore 126 = 2 × 3 × 3 × 7.
  - prompt: Write 180 as a product of prime factors.
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 3
    - 3
    - 5
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 180 = 18 × 10. 18 = 2 × 3 × 3 and 10 = 2 × 5. So 180 = 2 × 2 × 3 × 3 × 5.
  - prompt: A pupil starts a factor tree for 144 with 12 × 12. Another uses 9 × 16. Write the complete prime product that both trees produce.
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 2
    - 2
    - 3
    - 3
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
    solution: 12 = 2 × 2 × 3, so 12 × 12 gives 2 × 2 × 2 × 2 × 3 × 3. Alternatively, 9 = 3 × 3 and 16 = 2 × 2 × 2 × 2, giving the same product.
challenge:
  prompt: Two pupils build factor trees for 360. One starts with 4 × 90; the other starts with 8 × 45. Complete the important branches and write the prime factorisation of 360, preserving every repeated factor.
  answer_type: multi_part
  parts:
  - label: Prime product for 90
    answer_type: prime_product
    answer:
    - 2
    - 3
    - 3
    - 5
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
  - label: Prime product for 8
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 2
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
  - label: Prime product for 360
    answer_type: prime_product
    answer:
    - 2
    - 2
    - 2
    - 3
    - 3
    - 5
    input_hint: Use × or * for multiplication. Write every repeated prime separately (no powers).
  - label: Why do the two trees give the same prime product?
    answer_type: choice
    answer: Every complete prime factorisation of a number has the same primes with the same multiplicities.
    choices:
    - Every complete prime factorisation of a number has the same primes with the same multiplicities.
    - The first factor pair must always be the same.
    - Repeated prime factors are ignored.
    - Composite factors can remain as final leaves.
  solution: |-
    First tree: 360 = 4 × 90. Split 4 into 2 × 2. Split 90 into 9 × 10, then 9 into 3 × 3 and 10 into 2 × 5.
    Second tree: 360 = 8 × 45. Split 8 into 2 × 4, then 4 into 2 × 2. Split 45 into 5 × 9, then 9 into 3 × 3.
    Both trees have leaves 2, 2, 2, 3, 3, 5.
    Thus 360 = 2 × 2 × 2 × 3 × 3 × 5. The prime factorisation is unique apart from the order of factors.
related:
- kind: Prerequisite
  title: Finding Prime Factors
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--finding-prime-factors
  description: Recognise prime divisors and distinguish them from composite factors.
- kind: Related skill
  title: Primes and Composite Numbers
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--primes-and-composite-numbers
  description: Identify which leaves are prime and which must be split further.
- kind: Next skill
  title: Prime Factorisation Using Index Notation
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-index-notation
  description: Write repeated prime factors using powers.
- kind: Related skill
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Later use index laws to combine repeated factors.
---

<style>
.ft-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ft-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.ft-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(205px,100%),1fr));gap:.7rem;margin:.7rem 0}
.ft-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.ft-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.ft-diagram{padding:7px 2px;overflow-x:auto;max-width:100%;text-align:center}
.ft-subtree{display:flex;flex-direction:column;align-items:center;min-width:max-content;margin:auto;position:relative}
.ft-diagram>.ft-subtree{width:max-content}
.ft-node{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;padding:6px;min-width:36px;min-height:36px;border:1px solid #a8c6cc;border-radius:8px;font-size:.95rem;font-weight:750;color:#23445e;background:#edf3f4;position:relative;z-index:1;white-space:nowrap}
.ft-node.ft-prime{border:2px solid #087c73;border-radius:50%;color:#075d55;background:#dceeea;min-width:36px;width:auto;aspect-ratio:1}
.ft-node.ft-composite{background:#fbeed8;border-color:#dbb87d;color:#855617;cursor:pointer;min-height:42px;min-width:42px}
.ft-node.ft-composite[aria-pressed="true"]{outline:3px solid #278a83;outline-offset:2px}
.ft-node.ft-composite:hover{background:#f8e3be}
.ft-children{display:flex;justify-content:center;align-items:flex-start;padding-top:18px;position:relative}
.ft-children:before{content:"";position:absolute;top:0;left:50%;width:1px;height:9px;background:#91a8b0}
.ft-branch{position:relative;display:flex;justify-content:center;align-items:flex-start;padding:8px 4px 0;min-width:max-content}
.ft-branch:before{content:"";position:absolute;top:-9px;left:50%;height:17px;width:1px;background:#91a8b0}
.ft-branch:after{content:"";position:absolute;top:-9px;height:1px;background:#91a8b0}
.ft-branch:first-child:after{left:50%;right:0}
.ft-branch:last-child:after{left:0;right:50%}
.ft-answer{font-weight:750;color:#075d55;margin:.65rem 0;overflow-wrap:anywhere}
.ft-explorer{max-width:760px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.ft-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.ft-field{flex:1;min-width:90px}
.ft-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.ft-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.ft-submit,.ft-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.ft-submit:not(:disabled):hover{background:#086960}
.ft-reset{color:#23445e;background:white;border-color:#a8c6cc}
.ft-reset:not(:disabled):hover{background:#dceeea}
.ft-submit:disabled,.ft-reset:disabled{opacity:.55;cursor:not-allowed}
.ft-explorer input:focus-visible,.ft-submit:focus-visible,.ft-reset:focus-visible,.ft-node:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.ft-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.ft-choice{font-size:.95rem;font-weight:750;color:#23445e;margin:.65rem 0}
.ft-status{color:#526877;font-weight:700;margin:.65rem 0 0;min-height:1.3rem;overflow-wrap:anywhere}
.ft-status[data-outcome="correct"]{color:#075d55}
.ft-status[data-outcome="error"]{color:#855617}
.ft-legend{display:flex;flex-wrap:wrap;gap:7px 12px;align-items:center;margin:.4rem 0;color:#526877;font-size:.83rem}
.ft-symbol{display:inline-block;border:2px solid #087c73;background:#dceeea;border-radius:50%;width:18px;height:18px;vertical-align:middle}
.ft-symbol.ft-unfinished{border:1px solid #dbb87d;background:#fbeed8;border-radius:5px}
</style>
<div class="knowledge-text">
<h3>What is a prime factorisation?</h3>
<p>Writing a number as a product of prime factors means expressing it as a multiplication of prime numbers that equals the original number. Each prime must be included as many times as it occurs. This is not just a list of distinct prime factors.</p>
<div class="ft-model"><strong>24 = 4 × 6</strong><div class="ft-diagram" role="img" aria-label="Factor tree: 24 splits into 4 and 6; 4 splits into 2 and 2; 6 splits into 2 and 3."><div class="ft-subtree"><span class="ft-node ft-internal">24</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-internal">4</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">2</span></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">2</span></div></div></div></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-internal">6</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">2</span></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">3</span></div></div></div></div></div></div></div></div><p class="ft-answer">24 = 2 × 2 × 2 × 3</p><p class="ft-note">All four leaves are prime. The green circles identify prime leaves. Although 2 is repeated, every 2 is needed for the product to equal 24.</p></div>
<h3>Build a factor tree</h3>
<ol><li>Start with the original number.</li><li>Choose two positive factors greater than 1 whose product is the number. Draw branches to them.</li><li>Circle each prime. Split every composite leaf into two further factors greater than 1.</li><li>When every leaf is prime, write their product. Include repeated primes and multiply to check.</li></ol>
<h3>Different trees, same prime product</h3>
<div class="ft-grid"><div class="ft-card"><strong>36 = 4 × 9</strong><div class="ft-diagram" role="img" aria-label="36 splits into 4 and 9, then 2, 2, 3 and 3."><div class="ft-subtree"><span class="ft-node ft-internal">36</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-internal">4</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">2</span></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">2</span></div></div></div></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-internal">9</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">3</span></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">3</span></div></div></div></div></div></div></div></div><p class="ft-answer">2 × 2 × 3 × 3</p></div><div class="ft-card"><strong>36 = 6 × 6</strong><div class="ft-diagram" role="img" aria-label="36 splits into 6 and 6, then 2, 3, 2 and 3."><div class="ft-subtree"><span class="ft-node ft-internal">36</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-internal">6</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">2</span></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">3</span></div></div></div></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-internal">6</span><div class="ft-children"><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">2</span></div></div><div class="ft-branch"><div class="ft-subtree"><span class="ft-node ft-prime">3</span></div></div></div></div></div></div></div></div><p class="ft-answer">2 × 3 × 2 × 3</p></div></div>
<p class="ft-note">Different first factor pairs can produce different tree shapes. The finished trees always contain the same prime factors with the same multiplicities, so both products are valid.</p>
<h3>Build your own factor tree</h3>
<p>Choose a number from 2 to 500. Select a composite leaf (amber), enter two factors greater than 1 that multiply to it, and split it. Repeat until all the leaves are prime (green circles). Choose any valid factor pair when splitting a composite number.</p>
<div class="ft-explorer" id="ft-explorer">
<form id="ft-start" novalidate><div class="ft-controls"><div class="ft-field"><label for="ft-target">Starting number</label><input id="ft-target" type="text" inputmode="numeric" value="72" maxlength="3" autocomplete="off"></div><button type="submit" class="ft-submit">Start tree</button><button type="button" id="ft-reset" class="ft-reset">Reset tree</button></div></form>
<div class="ft-screen"><div class="ft-legend"><span><span class="ft-symbol"></span> Prime leaf</span><span><span class="ft-symbol ft-unfinished"></span> Composite leaf to split</span></div><div class="ft-diagram" id="ft-diagram" role="group" aria-label="Interactive factor tree"></div><p class="ft-choice" id="ft-choice">Split 72 into two factors</p>
<form id="ft-split" novalidate><div class="ft-controls"><div class="ft-field"><label for="ft-a">First factor</label><input id="ft-a" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><div class="ft-field"><label for="ft-b">Second factor</label><input id="ft-b" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><button class="ft-submit" id="ft-split-button" type="submit">Split leaf</button></div></form>
<p class="ft-note" id="ft-leaves" aria-live="polite">Leaves so far: 72.</p><p class="ft-answer" id="ft-product" aria-live="polite">The prime product will appear when all leaves are prime.</p><p class="ft-status" id="ft-status" role="status" aria-live="polite">Choose two factors greater than 1 for the selected composite number.</p></div>
<p class="ft-note">Try 48, 72, 144 and 360. A prime starting number is already complete. On narrow screens, scroll the tree horizontally if necessary.</p><noscript><p class="ft-note">The interactive tree needs JavaScript. Draw factor trees on paper instead.</p></noscript></div>
<h3>Check the finished factorisation</h3>
<div class="ft-grid"><div class="ft-card"><strong>Every leaf is prime</strong><p>Do not stop at a composite factor such as 9 or 12. Split it further.</p></div><div class="ft-card"><strong>The product equals the target</strong><p>Multiply all leaves. Repeating a prime is often necessary. Do not include 1.</p></div></div>
<div class="warning"><strong>Common mistake:</strong> writing only the distinct prime factors of a number, or stopping a branch at a composite leaf. Both may give an incomplete prime product. For this skill, write repeated primes explicitly; index notation is covered next.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall factor pairs, prime and composite numbers. A prime has exactly two distinct positive factors.</p></div>
</div>
<script>
(function(){
'use strict';
function isPrime(n){if(!Number.isSafeInteger(n)||n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
function makeTree(n){if(!Number.isSafeInteger(n)||n<2||n>500)throw Error('Choose a whole number from 2 to 500.');return {id:'r',value:n,children:[]};}
function leaves(node){return node.children.length?node.children.flatMap(leaves):[node];}
function split(node,id,a,b){
 const target=leaves(node).find(x=>x.id===id);
 if(!target||isPrime(target.value))throw Error('Choose an unsplit composite number.');
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<2||b<2||a*b!==target.value)throw Error('Enter two whole-number factors greater than 1 which multiply to '+target.value+'.');
 function walk(t){return t.id===id?{...t,children:[{id:id+'0',value:a,children:[]},{id:id+'1',value:b,children:[]}]}:{...t,children:t.children.map(walk)};}
 return walk(node);
}
const result=(status,message,extra={})=>({status,message,...extra});
function gradeProduct(input,spec){
 const expected=spec.answer;
 if(!Array.isArray(expected)||!expected.length||!expected.every(isPrime))return result('unable','This prime product is not configured correctly.');
 const target=expected.reduce((v,n)=>v*BigInt(n),1n);
 const raw=String(input??'').trim();
 if(!raw)return result('invalid','Enter a product of prime numbers.');
 if(raw.length>160)return result('invalid','Enter a shorter product.');
 const terms=raw.split(/\s*[×*xX·⋅]\s*/);
 let actual=[],power=false,product=1n;
 for(const term of terms){
  const m=term.trim().match(/^(\d{1,6})(?:\s*\^\s*(\d{1,2}))?$/);
  if(!m)return result('invalid','Write the product using × or *, for example 2 × 2 × 3. Do not include an equals sign.');
  const b=Number(m[1]),e=m[2]===undefined?1:Number(m[2]);
  if(e<1||e>20)return result('invalid','Use repeated prime factors rather than powers.');
  if(m[2]!==undefined)power=true;
  for(let i=0;i<e;i++){actual.push(b);product*=BigInt(b);}
 }
 if(product===target){
  if(power)return result('form','The value is correct. For this skill, write each prime factor separately without powers.');
  if(actual.some(n=>!isPrime(n)))return result('form','The product has the correct value, but every factor must be prime. Split any composite factors, and leave out 1.');
  return result('correct','Correct — every factor is prime and the product is '+target+'.');
 }
 if(actual.every(isPrime)){
  const remaining=expected.slice(),extra=[];
  for(const n of actual){const i=remaining.indexOf(n);if(i<0)extra.push(n);else remaining.splice(i,1);}
  if(extra.length===0&&remaining.length>0&&actual.length>0)return result('partial','These primes are part of the factorisation, but some repeated or additional prime factors are missing.');
 }
 return result('incorrect','Check the multiplication: the product must equal '+target+'.');
}
function hasProduct(spec){return spec?.answer_type==='prime_product'||(spec?.parts||[]).some(hasProduct);}
function checkWithProducts(input,spec,baseCheck){
 if(spec?.answer_type==='prime_product')return gradeProduct(input,spec);
 if((spec?.answer_type==='multi_part'||spec?.answer_type==='table')&&hasProduct(spec)){
  if(!Array.isArray(input))return result('invalid','Complete the answer fields.');
  const parts=(spec.parts||[]).map((p,i)=>checkWithProducts(input[i],p,baseCheck)),correct=parts.filter(x=>x.status==='correct').length;
  if(correct===parts.length)return result('correct','Correct — all parts!',{parts});
  if(parts.every(p=>p.status==='invalid'))return result('invalid','Complete the answer fields.',{parts});
  return result(correct>0||parts.some(p=>p.status==='partial')?'partial':'incorrect',correct+' of '+parts.length+' parts correct.',{parts});
 }
 return baseCheck(input,spec);
}
if(typeof module==='object'&&module.exports)module.exports={isPrime,makeTree,leaves,split,gradeProduct,checkWithProducts};
if(typeof document==='undefined')return;
function installMarking(){
 const engine=window.NJAnswers;
 if(engine&&!engine.primeProductExtension){
  window.NJAnswers=Object.freeze({...engine,primeProductExtension:true,check:(input,spec)=>checkWithProducts(input,spec,engine.check)});
 }
}
function setup(){
 installMarking();
 const panel=document.getElementById('ft-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const startForm=panel.querySelector('#ft-start'),target=panel.querySelector('#ft-target'),diagram=panel.querySelector('#ft-diagram'),splitForm=panel.querySelector('#ft-split'),a=panel.querySelector('#ft-a'),b=panel.querySelector('#ft-b'),choice=panel.querySelector('#ft-choice'),splitButton=panel.querySelector('#ft-split-button'),reset=panel.querySelector('#ft-reset'),status=panel.querySelector('#ft-status'),leafText=panel.querySelector('#ft-leaves'),product=panel.querySelector('#ft-product');
 if([startForm,target,diagram,splitForm,a,b,choice,splitButton,reset,status,leafText,product].some(x=>!x))return;
 panel.dataset.ready='true';let root=null,selected=null;
 function node(tag,cls,text){const e=document.createElement(tag);e.className=cls;if(text!==undefined)e.textContent=text;return e;}
 function drawTree(t){
  const wrap=node('div','ft-subtree');let label;
  if(t.children.length)label=node('span','ft-node ft-internal',String(t.value));
  else if(isPrime(t.value)){label=node('span','ft-node ft-prime',String(t.value));label.setAttribute('aria-label',t.value+', prime leaf');}
  else{
   label=node('button','ft-node ft-composite',String(t.value));label.type='button';label.setAttribute('aria-label','Split composite leaf '+t.value);label.setAttribute('aria-pressed',String(t.id===selected));
   label.addEventListener('click',()=>{selected=t.id;a.value='';b.value='';status.textContent='Choose factors for '+t.value+'.';status.dataset.outcome='';render();a.focus();});
  }
  wrap.append(label);
  if(t.children.length){const branches=node('div','ft-children');for(const child of t.children){const branch=node('div','ft-branch');branch.append(drawTree(child));branches.append(branch);}wrap.append(branches);}
  return wrap;
 }
 function render(){
  diagram.replaceChildren();
  if(!root){choice.textContent='Start a tree first';leafText.textContent='';product.textContent='';a.disabled=b.disabled=splitButton.disabled=reset.disabled=true;return;}
  diagram.append(drawTree(root));reset.disabled=false;
  const ll=leaves(root),unfinished=ll.filter(t=>!isPrime(t.value));
  const chosen=unfinished.find(t=>t.id===selected);
  leafText.textContent='Leaves so far: '+ll.map(t=>t.value).join(', ')+'.';
  if(!unfinished.length){
   choice.textContent='Every leaf is prime';a.disabled=b.disabled=splitButton.disabled=true;
   const sorted=ll.map(t=>t.value).sort((x,y)=>x-y);
   product.textContent=root.value+' = '+sorted.join(' × ');
   status.dataset.outcome='correct';status.textContent='Complete! Every leaf is prime. Include every repeated prime in the product.';
  }else{
   if(!chosen){selected=unfinished[0].id;render();return;}
   choice.textContent='Split '+chosen.value+' into two factors';
   a.disabled=b.disabled=splitButton.disabled=false;product.textContent='The prime product will appear when all leaves are prime.';
  }
 }
 function start(){
  try{
   if(!/^\d{1,3}$/.test(target.value.trim()))throw Error('Choose a whole number from 2 to 500.');
   root=makeTree(Number(target.value));target.removeAttribute('aria-invalid');selected=root.id;a.value=b.value='';status.dataset.outcome='';status.textContent='Choose two factors greater than 1 for the selected composite number.';render();
  }catch(e){root=null;selected=null;target.setAttribute('aria-invalid','true');status.dataset.outcome='error';status.textContent=e.message;render();}
 }
 function number(input){return /^\d{1,3}$/.test(input.value.trim())?Number(input.value):NaN;}
 startForm.addEventListener('submit',e=>{e.preventDefault();start();});
 target.addEventListener('input',()=>{root=null;selected=null;target.removeAttribute('aria-invalid');status.dataset.outcome='';status.textContent='Choose Start tree to load the new number.';render();});
 splitForm.addEventListener('submit',e=>{
  e.preventDefault();if(!root)return;
  try{root=split(root,selected,number(a),number(b));a.value=b.value='';selected=leaves(root).find(t=>!isPrime(t.value))?.id??null;status.dataset.outcome='';status.textContent='Valid factor pair. Select a remaining composite leaf to continue.';render();}
  catch(e){status.dataset.outcome='error';status.textContent=e.message;}
 });
 reset.addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
window.addEventListener('load',installMarking,{once:true});
})();

</script>
