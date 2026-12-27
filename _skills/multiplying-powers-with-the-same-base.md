---
layout: skill
title: Multiplying Powers with the Same Base
skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
objective: Multiply powers with a common base by adding their indices, using repeated factors to explain the rule and applying it to numerical and algebraic expressions.
hero:
  left: x³ × x²
  right: x⁵
  caption: Keep the base; add the indices.
video_id: ''
video_title: Multiplying powers with the same base
video_plan:
- Recall the meaning of base and index, and expand a power as repeated multiplication.
- Represent a product with colour-coded groups of repeated factors, then combine them into one power.
- 'Generalise the result: when the bases are the same, add the indices.'
- Use numerical and algebraic bases, recognise an implied index of 1, and multiply three or more powers.
- Multiply coefficients separately from the powers of the common letter.
- Find missing indices and diagnose examples where the multiplication law does not apply.
examples:
- heading: Multiply powers with a numerical base
  prompt: Write 2³ × 2⁴ as a single power of 2.
  steps:
  - Both powers have base 2.
  - The first contains three factors of 2; the second contains four.
  - There are 3 + 4 = 7 factors of 2 altogether.
  answer: 2⁷
  note: Keep the base 2. Add the indices; do not multiply them.
- heading: Multiply algebraic powers
  prompt: Simplify x⁵ × x².
  steps:
  - Both powers have base x.
  - 'Add the indices: 5 + 2 = 7.'
  - Write the result as a single power of x.
  answer: x⁷
  note: x⁵ × x² is multiplication, not addition of like terms.
- heading: Recognise an implied index
  prompt: Simplify a × a⁶ × a².
  steps:
  - 'a is a¹: it represents one factor of a.'
  - All three factors have the same base.
  - 'Add the indices: 1 + 6 + 2 = 9.'
  answer: a⁹
  note: A letter on its own has an index of 1, not 0.
- heading: Multiply coefficients separately
  prompt: Simplify 3p² × 4p⁵.
  steps:
  - 'Multiply the numerical coefficients: 3 × 4 = 12.'
  - 'Multiply the powers of p: p² × p⁵ = p⁷.'
  - Combine the coefficient and the power.
  answer: 12p⁷
  note: The coefficients multiply; the indices of the common letter add.
diagnostic:
- prompt: Simplify x³ × x⁴.
  options:
  - text: x¹²
    correct: false
    feedback: This multiplies the indices. Count all seven factors of x.
  - text: x⁷
    correct: true
    feedback: Correct. 3 + 4 = 7 and the base stays x.
  - text: 2x⁷
    correct: false
    feedback: The factors have coefficient 1. Their product still has coefficient 1.
  - text: x
    correct: false
    feedback: This subtracts the indices, rather than adding them.
- prompt: Simplify a × a⁵.
  options:
  - text: a⁵
    correct: false
    feedback: The first a has an implied index of 1.
  - text: a⁴
    correct: false
    feedback: This subtracts 1 from 5. Multiplication adds the indices.
  - text: a⁶
    correct: true
    feedback: Correct. a¹ × a⁵ = a⁶.
  - text: 2a⁵
    correct: false
    feedback: Adding the displayed letters is not multiplying their powers.
- prompt: Which expression can be simplified using the same-base multiplication law?
  options:
  - text: 5² × 5³
    correct: true
    feedback: Correct. The bases are both 5 and the operation is multiplication.
  - text: 2³ × 3⁴
    correct: false
    feedback: The bases 2 and 3 are different.
  - text: x² + x³
    correct: false
    feedback: This is addition, not multiplication.
  - text: a² × b³
    correct: false
    feedback: The bases a and b are different.
practice:
- heading: Combine numerical and algebraic powers
  items:
  - prompt: Write 3² × 3⁵ as 3ⁿ. Find n.
    answer_type: number
    answer: '7'
    solution: The base is 3; the indices add to 2 + 5 = 7. The product is 3⁷.
  - prompt: Write 10⁴ × 10³ as 10ⁿ. Find n.
    answer_type: number
    answer: '7'
    solution: 4 + 3 = 7, so 10⁴ × 10³ = 10⁷.
  - prompt: Simplify x⁴ × x³.
    answer_type: algebra
    answer: x^7
    variables:
    - x
    required_form: simplified
    solution: Keep x as the base and add 4 + 3 = 7. The answer is x⁷.
  - prompt: Simplify b² × b⁶.
    answer_type: algebra
    answer: b^8
    variables:
    - b
    required_form: simplified
    solution: Both powers have base b. 2 + 6 = 8, so b⁸.
- heading: Use implied and missing indices
  items:
  - prompt: Simplify y × y⁸.
    answer_type: algebra
    answer: y^9
    variables:
    - y
    required_form: simplified
    solution: y is y¹, so the index is 1 + 8 = 9.
  - prompt: Simplify a² × a³ × a⁴.
    answer_type: algebra
    answer: a^9
    variables:
    - a
    required_form: simplified
    solution: 'Add all the indices: 2 + 3 + 4 = 9.'
  - prompt: 'Find n: 5³ × 5ⁿ = 5⁹.'
    answer_type: number
    answer: '6'
    solution: 3 + n = 9. Subtract 3 to obtain n = 6.
  - prompt: Which expression is equivalent to p⁶?
    answer_type: choice
    choices:
    - p² × p³
    - p⁴ × p²
    - p³ × p⁴
    - p × p⁴
    answer: p⁴ × p²
    solution: The indices must add to 6. Only 4 + 2 = 6.
- heading: Multiply coefficients and recognise the rule
  items:
  - prompt: Simplify 2x² × 5x³.
    answer_type: algebra
    answer: 10x^5
    variables:
    - x
    required_form: simplified
    solution: 'Multiply coefficients: 2 × 5 = 10. Add indices: 2 + 3 = 5. Therefore 10x⁵.'
  - prompt: Simplify 4a × 3a⁴.
    answer_type: algebra
    answer: 12a^5
    variables:
    - a
    required_form: simplified
    solution: 4 × 3 = 12 and a¹ × a⁴ = a⁵. The answer is 12a⁵.
  - prompt: Simplify 2p² × 3p³ × 4p.
    answer_type: algebra
    answer: 24p^6
    variables:
    - p
    required_form: simplified
    solution: 2 × 3 × 4 = 24 and 2 + 3 + 1 = 6. The answer is 24p⁶.
  - prompt: Which statement is true for every real value of x and y?
    answer_type: choice
    choices:
    - x² × x³ = x⁶
    - x² + x³ = x⁵
    - x² × y³ = x⁵
    - x² × x³ = x⁵
    answer: x² × x³ = x⁵
    solution: For multiplication with the same base, add 2 + 3 = 5. The law does not apply directly to sums or powers of different bases.
challenge:
  prompt: Three powers of x are multiplied to give x²⁶. Their indices are positive integers. The second index is 2 greater than the first. The third index is double the first. Find the three indices in order.
  answer_type: multi_part
  parts:
  - label: First index
    answer_type: number
    answer: '6'
  - label: Second index
    answer_type: number
    answer: '8'
  - label: Third index
    answer_type: number
    answer: '12'
  solution: 'Let the first index be k. The other indices are k + 2 and 2k. Since the bases are all x, the indices add: k + (k + 2) + 2k = 26. Therefore 4k + 2 = 26, so 4k = 24 and k = 6. The three indices are 6, 8 and 12. Check: 6 + 8 + 12 = 26.'
related:
- kind: Prerequisite
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Understand repeated multiplication.
- kind: Prerequisite
  title: Writing Powers in Algebraic Notation
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-powers-in-algebraic-notation
  description: Interpret repeated letter factors using index notation.
- kind: Next skill
  title: Dividing Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
  description: Use subtraction of indices for division with a common base.
- kind: Related skill
  title: Powers of Powers
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-powers
  description: Distinguish multiplying powers from raising a power to a power.
- kind: Related skill
  title: Powers of Products and Quotients
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-products-and-quotients
  description: Extend the rules to products and quotients inside brackets.
---
<style>
.mp-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.mp-card h4,.mp-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.mp-small{font-size:.88rem;color:#526877}
.mp-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.mp-eq sup,.mp-law sup{font-size:.68em;vertical-align:super}
.mp-law{font-size:clamp(1.3rem,4vw,1.9rem);font-weight:800;color:#075d55;text-align:center;padding:12px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;margin:12px 0;line-height:1.6}
.mp-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.mp-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.mp-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.mp-field select,.mp-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.mp-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.mp-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.mp-btn:disabled{opacity:.5;cursor:not-allowed}
.mp-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.mp-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.mp-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.mp-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.mp-slider{width:100%;accent-color:#08786f;min-height:32px}
.mp-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:700;color:#23445e}
.mp-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.mp-combine{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}
.mp-group{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;flex:1 1 150px;padding:10px;min-width:0}
.mp-group.second{background:#fff8e9;border-color:#e6c58a}
.mp-group h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.mp-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.3;min-height:40px}
.mp-factor{display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:35px;border:1px solid #137e74;border-radius:5px;background:#b6e2d8;color:#123e3a;font-weight:800;padding:3px 8px;font-size:1.15rem;box-sizing:border-box}
.mp-factor.second{background:#ffdb9a;color:#734a13;border-color:#a85f12}
.mp-times{font-weight:800;color:#526877;font-size:1.1rem}
.mp-operator{font-weight:900;font-size:1.5rem;color:#23445e}
.mp-merged{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:12px;margin:9px 0}
.mp-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.mp-swatch{display:inline-block;width:14px;height:14px;background:#b6e2d8;border:1px solid #137e74;border-radius:3px;margin-right:5px;vertical-align:middle}
.mp-swatch.second{background:#ffdb9a;border-color:#a85f12}
.mp-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.mp-metric{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center;min-width:0}
.mp-metric span{display:block;font-size:.8rem;font-weight:700;color:#526877}
.mp-metric strong{display:block;color:#075d55;font-size:1.3rem;overflow-wrap:anywhere}
.mp-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.mp-caution{background:#f9f4e9;border:1px solid #e4c48a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.mp-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.mp-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.55;overflow-wrap:anywhere}
.mp-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.mp-feedback[data-state=correct]{color:#075d55}.mp-feedback[data-state=retry]{color:#a63b25}
.mp-merged[hidden],.mp-good[hidden],.mp-small[hidden]{display:none!important}
@media(max-width:680px){.mp-layout{grid-template-columns:1fr}.mp-combine{gap:6px}.mp-operator{flex:0 0 auto}.mp-group{flex-basis:120px}}
@media(max-width:480px){.mp-builder,.mp-card{padding:10px}.mp-btn{font-size:.87rem}.mp-factor{min-width:28px;padding:3px 6px}.mp-metrics{gap:4px}.mp-metric{padding:8px 4px}}
@media print{.mp-controls,.mp-slider,.mp-inline-check,.mp-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>Understand the base and the index</h3>
<p>In x<sup>3</sup>, <strong>x is the base</strong> and <strong>3 is the index</strong> (or exponent). The index tells us how many copies of the base are multiplied together.</p>
<p class="mp-eq">x<sup>3</sup> = x × x × x</p>
<h3>Why do we add the indices?</h3>
<p>Consider x<sup>3</sup> × x<sup>2</sup>. Expand each power into repeated factors. There are three factors of x in the first power and two factors of x in the second.</p>
<div class="mp-combine"><div class="mp-group"><h4>x<sup>3</sup></h4><div class="mp-factor-row"><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span></div></div><span class="mp-operator">×</span><div class="mp-group second"><h4>x<sup>2</sup></h4><div class="mp-factor-row"><span class="mp-factor second">x</span><span class="mp-times">×</span><span class="mp-factor second">x</span></div></div></div><div class="mp-merged"><h4>All the factors together</h4><div class="mp-factor-row"><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor second">x</span><span class="mp-times">×</span><span class="mp-factor second">x</span></div><p class="mp-eq">3 + 2 = 5 factors of x &nbsp; ⇒ &nbsp; x<sup>5</sup></p></div>
<div class="mp-key"><span><span class="mp-swatch"></span>Factors from the first power</span><span><span class="mp-swatch second"></span>Factors from the second power</span></div>
<p>All five factors are x, so the result is x<sup>5</sup>. The base remains unchanged.</p>
<div class="mp-law">a<sup>m</sup> × a<sup>n</sup> = a<sup>m + n</sup></div>
<p>When multiplying powers with the same base, <strong>keep the base and add the indices</strong>. For this lesson, the indices are positive whole numbers.</p>
<div class="mp-builder"><h4>Interactive index-law explorer</h4><div class="mp-controls"><label class="mp-field" for="mp-base">Common base<select id="mp-base"><option value="x" selected>x</option><option value="a">a</option><option value="y">y</option><option value="2">2</option><option value="3">3</option><option value="5">5</option><option value="10">10</option></select></label><button id="mp-swap" class="mp-btn secondary" type="button">Swap indices</button></div>
<div class="mp-layout"><div><label class="mp-slider-label" for="mp-first-index">First index <strong id="mp-first-value">3</strong></label><input type="range" id="mp-first-index" class="mp-slider" min="1" max="8" step="1" value="3"><div class="mp-slider-end"><span>1</span><span>8</span></div></div><div><label class="mp-slider-label" for="mp-second-index">Second index <strong id="mp-second-value">2</strong></label><input type="range" id="mp-second-index" class="mp-slider" min="1" max="8" step="1" value="2"><div class="mp-slider-end"><span>1</span><span>8</span></div></div></div>
<div class="mp-combine"><div class="mp-group"><h4 id="mp-first-title">x<sup>3</sup></h4><div class="mp-factor-row" id="mp-first-factors"><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span></div></div><span class="mp-operator">×</span><div class="mp-group second"><h4 id="mp-second-title">x<sup>2</sup></h4><div class="mp-factor-row" id="mp-second-factors"><span class="mp-factor second">x</span><span class="mp-times">×</span><span class="mp-factor second">x</span></div></div></div>
<div class="mp-metrics"><div class="mp-metric"><span>First power: number of factors</span><strong id="mp-metric-first">3</strong></div><div class="mp-metric"><span>Second power: number of factors</span><strong id="mp-metric-second">2</strong></div><div class="mp-metric"><span>Total factors</span><strong id="mp-metric-total">5</strong></div></div>
<label class="mp-inline-check"><input type="checkbox" id="mp-show" checked> Show combined factors and result</label>
<p class="mp-eq" id="mp-equation" aria-live="polite">x³ × x² = x⁵</p>
<div class="mp-merged" id="mp-merged"><h4>Combined factors</h4><div class="mp-factor-row" id="mp-combined"><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor">x</span><span class="mp-times">×</span><span class="mp-factor second">x</span><span class="mp-times">×</span><span class="mp-factor second">x</span></div></div>
<p class="mp-good" id="mp-explain">There are 3 factors in the first power and 2 in the second. 3 + 2 = 5 copies of x. The base stays the same.</p>
<p class="mp-small" id="mp-numeric" hidden>Numerical value: <strong id="mp-numeric-value"></strong></p></div>
<h3>Use the same rule with numbers and letters</h3>
<div class="mp-layout"><div class="mp-card"><h4>Numerical powers</h4><p class="mp-eq">2³ × 2⁴ = 2⁷</p><p>3 + 4 = 7. You do not need to calculate 2⁷ if the question asks for a single power.</p></div><div class="mp-card"><h4>Algebraic powers</h4><p class="mp-eq">a⁴ × a³ = a⁷</p><p>4 + 3 = 7. The base is still a, so the result is a⁷.</p></div></div>
<h3>An implied index of 1 and several powers</h3>
<div class="mp-layout"><div class="mp-card"><h4>A letter on its own</h4><p class="mp-eq">y × y⁴ = y⁵</p><p>y = y¹. Add 1 + 4 = 5. Do not treat the first y as having an index of zero.</p></div><div class="mp-card"><h4>Three powers</h4><p class="mp-eq">x² × x³ × x⁴ = x⁹</p><p>All three bases are x. Add every index: 2 + 3 + 4 = 9.</p></div></div>
<h3>Multiply the numerical coefficients separately</h3>
<div class="mp-card"><p class="mp-eq">3x² × 4x³ = 12x⁵</p><div class="mp-layout"><div class="mp-group"><h4>Coefficients</h4><p class="mp-eq">3 × 4 = 12</p></div><div class="mp-group second"><h4>Powers of x</h4><p class="mp-eq">x² × x³ = x⁵</p></div></div><p>Multiply the coefficients, then add the indices of the common base.</p></div>
<h3>Find a missing index</h3>
<p class="mp-eq">x³ × xⁿ = x⁸</p><p>The indices must add to 8. Since 3 + n = 8, n = 8 − 3 = 5.</p>
<h3>When can we use this index law?</h3>
<div class="mp-layout"><div class="mp-card"><h4>Same base and multiplication</h4><p class="mp-eq">x³ × x⁴ = x⁷</p><p class="mp-good">The law applies.</p></div><div class="mp-card"><h4>Different bases</h4><p class="mp-eq">x³ × y⁴ = x³y⁴</p><p class="mp-caution">The two different bases cannot be combined into a single power by adding their indices.</p></div><div class="mp-card"><h4>Addition instead of multiplication</h4><p class="mp-eq">x³ + x⁴</p><p class="mp-caution">These are unlike terms. Do not add the indices.</p></div><div class="mp-card"><h4>Different operation</h4><p class="mp-eq">(x³)⁴</p><p class="mp-caution">This is a power raised to a power, not a product of x³ and x⁴. A different law applies.</p></div></div>
<h3>Practise multiplying powers</h3>
<div class="mp-builder"><div class="mp-controls"><label for="mp-mode" class="mp-field">Question type<select id="mp-mode"><option value="indices">Find the resulting index</option><option value="algebra">Simplify algebraic powers</option><option value="missing">Find missing indices</option><option value="coefficients">Include numerical coefficients</option><option value="mixed">Mixed practice</option></select></label><button class="mp-btn secondary" id="mp-reset" type="button">Reset practice</button></div>
<div class="mp-recall"><p id="mp-round" class="mp-small">Question 1</p><p id="mp-question" class="mp-question" aria-live="polite"></p>
<form id="mp-form" novalidate><div class="mp-controls"><label class="mp-field" for="mp-answer"><span id="mp-answer-label">Index</span><input type="text" id="mp-answer" maxlength="32" autocomplete="off"></label><button class="mp-btn" id="mp-check" type="submit">Check answer</button></div><p class="mp-small" id="mp-hint">Enter the value of n.</p></form>
<p class="mp-feedback" id="mp-feedback" role="status"></p><div class="mp-controls"><button class="mp-btn secondary" id="mp-reveal" type="button">Reveal answer</button><button class="mp-btn" id="mp-next" type="button" disabled>Next question</button></div><p id="mp-score" class="mp-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="mp-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can retry an answer before moving on.</p></div>
<noscript><p>JavaScript is required for the interactive factor model and practice trainer. Use the worked models and explanations above if JavaScript is unavailable.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> multiplying indices, changing the base, forgetting an implied index of 1, adding numerical coefficients, or using the law for addition or different bases.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Understand index notation and repeated multiplication, including the squares of whole numbers.</p></div>
</div>
<script>
(function(){
'use strict';
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',superNum=n=>String(n).split('').map(c=>digits[Number(c)]).join('');
const term=(base,n,showOne=false)=>String(base)+(n===1&&!showOne?'':superNum(n));
function factorModel(base,m,n){
 base=String(base);
 if(!['2','3','5','10','a','x','y'].includes(base)||![m,n].every(k=>Number.isInteger(k)&&k>=1&&k<=8))throw Error('Choose a listed base and indices from 1 to 8.');
 const exponent=m+n,numeric=/^\d+$/.test(base);
 return {base,m,n,exponent,first:Array(m).fill(base),second:Array(n).fill(base),merged:Array.from({length:exponent},(_,i)=>({value:base,group:i<m?1:2})),left:term(base,m,true),right:term(base,n,true),result:term(base,exponent),numeric,value:numeric?String(BigInt(base)**BigInt(exponent)):null};
}
function questions(mode){
 if(!['indices','algebra','missing','coefficients','mixed'].includes(mode))throw Error('Choose a practice mode.');
 const qs=[];
 const pairs=[[1,2],[2,3],[2,5],[3,4],[4,6],[5,7],[1,8],[7,8],[6,6],[3,9]];
 const numbers=['2','3','5','7','10'],letters=['x','a','y','b','p'];
 for(let i=0;i<pairs.length;i++){
  const [m,n]=pairs[i],k=m+n,b=numbers[i%numbers.length],v=letters[i%letters.length];
  if(mode==='indices'||mode==='mixed')qs.push({id:'i'+i,type:'index',prompt:'Write '+term(b,m,true)+' × '+term(b,n,true)+' as '+b+'ⁿ. Find n.',answer:String(k),explain:'Keep the base '+b+' and add '+m+' + '+n+' = '+k+'. The product is '+term(b,k)+'.'});
  if(mode==='algebra'||mode==='mixed')qs.push({id:'a'+i,type:'power',base:v,coefficient:1,exponent:k,prompt:'Simplify '+term(v,m)+' × '+term(v,n)+'.',answer:v+'^'+k,display:term(v,k),explain:'Both factors have base '+v+'. Add '+m+' + '+n+' = '+k+', so the result is '+term(v,k)+'.'});
  if(mode==='missing'||mode==='mixed')qs.push({id:'m'+i,type:'index',prompt:'Find n: '+term(v,m)+' × '+v+'ⁿ = '+term(v,k)+'.',answer:String(n),explain:m+' + n = '+k+', so n = '+k+' − '+m+' = '+n+'.'});
  if(mode==='coefficients'||mode==='mixed'){
   const c=2+i%4,d=3+i%3,coef=c*d;
   qs.push({id:'c'+i,type:'power',base:v,coefficient:coef,exponent:k,prompt:'Simplify '+c+term(v,m)+' × '+d+term(v,n)+'.',answer:coef+v+'^'+k,display:coef+term(v,k),explain:c+' × '+d+' = '+coef+' and '+m+' + '+n+' = '+k+'. Hence '+coef+term(v,k)+'.'});
  }
 }
 if(mode==='algebra'||mode==='mixed'){
  for(const [v,a,b,c] of [['x',2,3,4],['p',1,3,5],['a',4,2,1],['y',3,3,3]]){
   const total=a+b+c;qs.push({id:'t'+v,type:'power',base:v,coefficient:1,exponent:total,prompt:'Simplify '+term(v,a)+' × '+term(v,b)+' × '+term(v,c)+'.',answer:v+'^'+total,display:term(v,total),explain:'Add all three indices: '+a+' + '+b+' + '+c+' = '+total+', so the result is '+term(v,total)+'.'});
  }
 }
 return qs;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function parseIndex(s){s=String(s).trim();return /^\+?\d+(?:\.0+)?$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):null;}
function parseMonomial(s){
 s=String(s).trim().replace(/\s+/g,'').replace(/[×·∙]/g,'*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,x=>'^'+Array.from(x,c=>digits.indexOf(c)).join(''));
 const m=s.match(/^\+?(?:(\d+)(?:\*)?)?([a-zA-Z])(?:\^(?:\((\d+)\)|(\d+)))?$/);
 if(!m)return null;
 const coefficient=Number(m[1]||1),exponent=Number(m[3]||m[4]||1);
 if(!Number.isSafeInteger(coefficient)||!Number.isSafeInteger(exponent))return null;
 return {coefficient,base:m[2],exponent};
}
function grade(q,raw){
 if(!String(raw).trim())return {status:'empty',message:'Enter an answer first.'};
 if(q.type==='index'){
  const n=parseIndex(raw);if(n===null)return {status:'empty',message:'Enter one whole-number index.'};
  return n===Number(q.answer)?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Add the indices when you multiply powers with the same base; use the inverse operation for a missing index.'};
 }
 const m=parseMonomial(raw);
 if(!m)return {status:'retry',message:'Write a single simplified term, such as x^5 or 6x^5. Use ^ for an index.'};
 if(m.base!==q.base)return {status:'retry',message:'Keep the original letter as the base.'};
 if(m.coefficient!==q.coefficient)return {status:'retry',message:'Check the numerical coefficient. Multiply the coefficients separately.'};
 if(m.exponent!==q.exponent)return {status:'retry',message:'Count the repeated factors: add the indices.'};
 return {status:'correct',message:'Correct. '+q.explain};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={factorModel,questions,shuffle,parseIndex,parseMonomial,grade,scoreAttempt,superNum};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function setup(){
 const by=id=>document.getElementById('mp-'+id),base=by('base');if(!base)return;
 const firstIndex=by('first-index'),secondIndex=by('second-index'),firstValue=by('first-value'),secondValue=by('second-value'),firstTitle=by('first-title'),secondTitle=by('second-title'),firstFactors=by('first-factors'),secondFactors=by('second-factors'),combined=by('combined'),merged=by('merged'),show=by('show'),equation=by('equation'),firstMetric=by('metric-first'),secondMetric=by('metric-second'),totalMetric=by('metric-total'),explain=by('explain'),numeric=by('numeric'),numericValue=by('numeric-value'),swap=by('swap');
 function drawFactors(container,factors){container.replaceChildren();for(let i=0;i<factors.length;i++){if(i)container.append(el('span','mp-times','×'));container.append(el('span','mp-factor'+(factors[i].group===2?' second':''),factors[i].value));}}
 function render(){
  const m=factorModel(base.value,Number(firstIndex.value),Number(secondIndex.value)),visible=show.checked;
  firstValue.textContent=m.m;secondValue.textContent=m.n;firstTitle.textContent=m.left;secondTitle.textContent=m.right;firstIndex.setAttribute('aria-valuetext',m.m+' factors');secondIndex.setAttribute('aria-valuetext',m.n+' factors');
  drawFactors(firstFactors,m.first.map(value=>({value,group:1})));drawFactors(secondFactors,m.second.map(value=>({value,group:2})));
  drawFactors(combined,m.merged);firstMetric.textContent=m.m;secondMetric.textContent=m.n;totalMetric.textContent=visible?m.exponent:'?';
  equation.textContent=m.left+' × '+m.right+' = '+(visible?m.result:m.base+'ⁿ');
  merged.hidden=!visible;explain.hidden=!visible;explain.textContent='There are '+m.m+' factors in the first power and '+m.n+' in the second. '+m.m+' + '+m.n+' = '+m.exponent+' copies of '+m.base+'. The base stays the same.';
  numeric.hidden=!visible||!m.numeric;numericValue.textContent=m.numeric?m.result+' = '+m.value:'';
 }
 base.addEventListener('change',render);firstIndex.addEventListener('input',render);secondIndex.addEventListener('input',render);show.addEventListener('change',render);
 swap.addEventListener('click',()=>{const old=firstIndex.value;firstIndex.value=secondIndex.value;secondIndex.value=old;render();});
 const mode=by('mode'),question=by('question'),form=by('form'),answer=by('answer'),answerLabel=by('answer-label'),hint=by('hint'),check=by('check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),score=by('score'),progress=by('round'),feedback=by('feedback');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 let pool=[],q=null,index=0,attempted=false,finished=false,stats={attempted:0,correct:0};
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [answer,check,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;attempted=false;finished=false;answer.value='';answerLabel.textContent=q.type==='index'?'Index':'Simplified expression';hint.textContent=q.type==='index'?'Enter the value of n.':'Use ^ to type indices, for example x^5 or 6x^5.';say(feedback,'');next.disabled=true;updateScore();}
 function start(){pool=shuffle(questions(mode.value));index=0;stats={attempted:0,correct:0};loadQuestion();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,answer.value);say(feedback,g.message,g.status==='empty'?'retry':g.status);if(g.status==='empty')return;stats=scoreAttempt(stats,attempted,g.status==='correct');attempted=true;next.disabled=false;updateScore();if(g.status==='correct'){finished=true;freeze(true);}});
 answer.addEventListener('input',()=>{if(!finished)say(feedback,'');});
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);answer.value=q.answer;say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',start);reset.addEventListener('click',start);render();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
