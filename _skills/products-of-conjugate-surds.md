---
layout: skill
title: Products of Conjugate Surds
skill_id: skill-number--surds-and-exact-values--calculating-with-surds--products-of-conjugate-surds
objective: Recognise conjugate brackets, explain the cancellation of irrational cross products, and calculate their exact product using the difference of two squares.
hero:
  left: (3 + √2)(3 − √2)
  right: '7'
  caption: The opposite cross products cancel.
video_id: ''
video_title: Products of conjugate surds
video_plan:
- Recognise conjugate brackets of the form (A + B) and (A − B).
- Expand using four products and show that −AB and +AB cancel.
- Derive (A + B)(A − B) = A² − B².
- Square each entire term, including any coefficient or fractional coefficient.
- Calculate examples with two radical terms, negative results and rational fractional results.
- Distinguish conjugate brackets from squared brackets and near misses; connect cancellation to later rationalising-denominators skills.
examples:
- heading: Expand and cancel
  prompt: Calculate (3 + √2)(3 − √2).
  steps:
  - 'Expand the two brackets: 9 − 3√2 + 3√2 − 2.'
  - The two cross products −3√2 and +3√2 cancel.
  - The remaining terms give 9 − 2.
  answer: '7'
  note: The opposite signs of the cross products remove the irrational terms.
- heading: Square the coefficient as well
  prompt: Calculate (5 + 2√3)(5 − 2√3).
  steps:
  - Identify A = 5 and B = 2√3.
  - 'Use A² − B²: 5² − (2√3)².'
  - 'Square the whole of 2√3: 2² × 3 = 12. Therefore 25 − 12 = 13.'
  answer: '13'
  note: The coefficient 2 must also be squared; the square is 12, not 6.
- heading: Two radical terms and a negative result
  prompt: Calculate (2√3 + 3√2)(2√3 − 3√2).
  steps:
  - The brackets have the form (A + B)(A − B).
  - The first square is (2√3)² = 12; the second square is (3√2)² = 18.
  - 'Subtract in the correct order: 12 − 18.'
  answer: −6
  note: The product can be negative because the second bracket is negative.
- heading: Exact fractional result
  prompt: Calculate (3/2 + √2/2)(3/2 − √2/2).
  steps:
  - 'Square each entire term: (3/2)² = 9/4 and (√2/2)² = 2/4.'
  - 'Subtract with a common denominator: 9/4 − 2/4.'
  - Reduce if possible; 7/4 is already in lowest terms.
  answer: 7/4
  note: A product of conjugate surds is rational, but not necessarily a whole number.
diagnostic:
- prompt: Which bracket is the conjugate of (4 + 2√3) for the difference-of-squares identity?
  options:
  - text: (4 − 2√3)
    correct: true
    feedback: Correct. Keep the first term and reverse the sign of the second.
  - text: (4 − √3)
    correct: false
    feedback: The magnitude of the second term must stay the same.
  - text: (4 + 2√3)
    correct: false
    feedback: This gives a squared bracket, not the conjugate pair.
  - text: (−4 − 2√3)
    correct: false
    feedback: The first term should remain unchanged.
- prompt: Calculate (3 + 2√5)(3 − 2√5).
  options:
  - text: −1
    correct: false
    feedback: This squares the radical but not its coefficient. The second square is 20.
  - text: '29'
    correct: false
    feedback: Subtract the square of the second term, rather than add it.
  - text: −11
    correct: true
    feedback: Correct. 3² − (2√5)² = 9 − 20 = −11.
  - text: '11'
    correct: false
    feedback: The first square is smaller, so the result is negative.
- prompt: Which calculation has cancelling cross products because the brackets are conjugates?
  options:
  - text: (3 + √2)(3 + √2)
    correct: false
    feedback: 'This is a square: the two cross products have the same sign.'
  - text: (3 + √2)(3 − √5)
    correct: false
    feedback: The radical terms are different, so the cross products do not cancel.
  - text: (3 + √2)(4 − √2)
    correct: false
    feedback: The first terms differ, so the two cross products do not have the same magnitude.
  - text: (3 + √2)(3 − √2)
    correct: true
    feedback: Correct. Both terms match in magnitude, with opposite signs for the second term.
practice:
- heading: Recognise the conjugate pattern
  items:
  - prompt: Calculate (4 + √3)(4 − √3).
    solution: The brackets are conjugates. 4² − (√3)² = 16 − 3 = 13.
    answer_type: integer
    answer: '13'
    decimal_places: 0
  - prompt: Calculate (5 + √7)(5 − √7).
    solution: 5² − (√7)² = 25 − 7 = 18.
    answer_type: integer
    answer: '18'
    decimal_places: 0
  - prompt: Calculate (2 + √6)(2 − √6).
    solution: 2² − (√6)² = 4 − 6 = −2.
    answer_type: integer
    answer: '-2'
    decimal_places: 0
  - prompt: Calculate (√11 + √5)(√11 − √5).
    solution: (√11)² − (√5)² = 11 − 5 = 6.
    answer_type: integer
    answer: '6'
    decimal_places: 0
- heading: Coefficients and negative results
  items:
  - prompt: Calculate (4 + 2√5)(4 − 2√5).
    solution: 4² − (2√5)² = 16 − 4 × 5 = 16 − 20 = −4.
    answer_type: integer
    answer: '-4'
    decimal_places: 0
  - prompt: Calculate (7 + 3√2)(7 − 3√2).
    solution: 7² − (3√2)² = 49 − 9 × 2 = 49 − 18 = 31.
    answer_type: integer
    answer: '31'
    decimal_places: 0
  - prompt: Calculate (3√2 + 2√7)(3√2 − 2√7).
    solution: (3√2)² − (2√7)² = 9 × 2 − 4 × 7 = 18 − 28 = −10.
    answer_type: integer
    answer: '-10'
    decimal_places: 0
  - prompt: Calculate (2√3 + √12)(2√3 − √12).
    solution: (2√3)² − (√12)² = 12 − 12 = 0. In fact, √12 = 2√3, so the second bracket is zero.
    answer_type: integer
    answer: '0'
    decimal_places: 0
- heading: Exact fractions and equations
  items:
  - prompt: Calculate (5/2 + √3/2)(5/2 − √3/2).
    solution: (5/2)² − (√3/2)² = 25/4 − 3/4 = 22/4 = 11/2.
    answer_type: fraction
    required_form: simplest_form
    answer: 11/2
  - prompt: Calculate (√5/2 + √2/3)(√5/2 − √2/3).
    solution: 'The squares are 5/4 and 2/9. Subtract using denominator 36: 45/36 − 8/36 = 37/36.'
    answer_type: fraction
    required_form: simplest_form
    answer: 37/36
  - prompt: Find the positive whole number n for which (6 + √n)(6 − √n) = 23.
    solution: 'Use the identity: 36 − n = 23. Hence n = 13.'
    answer_type: integer
    answer: '13'
    decimal_places: 0
  - prompt: A rectangle has length 6 + √11 cm and width 6 − √11 cm. Find its exact area in cm².
    solution: Area = (6 + √11)(6 − √11) = 36 − 11 = 25 cm². The width is positive because √11 is less than 6.
    answer_type: integer
    answer: '25'
    decimal_places: 0
challenge:
  prompt: Each of p, q and r is a positive whole number. Find (a) p if (p + 2√3)(p − 2√3) = 13; (b) q if (2√5 + √q)(2√5 − √q) = −7; and (c) r if (r√2 + √7)(r√2 − √7) = 25.
  answer_type: multi_part
  parts:
  - label: a) p
    answer_type: integer
    answer: '5'
    decimal_places: 0
  - label: b) q
    answer_type: integer
    answer: '27'
    decimal_places: 0
  - label: c) r
    answer_type: integer
    answer: '4'
    decimal_places: 0
  solution: (a) p² − 12 = 13, so p² = 25 and p = 5 because p is positive. (b) 20 − q = −7, so q = 27. (c) 2r² − 7 = 25, so 2r² = 32, r² = 16 and r = 4 because r is positive.
related:
- kind: Prerequisite
  title: Expanding Brackets Containing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--expanding-brackets-containing-surds
  description: Expand two brackets and collect the simplified products.
- kind: Prerequisite
  title: Expanding Conjugate Brackets
  skill_id: skill-algebra--quadratic-algebra--expanding-double-brackets--expanding-conjugate-brackets
  description: Use the difference-of-squares identity for conjugate binomials.
- kind: Related skill
  title: Adding and Subtracting Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--adding-and-subtracting-surds
  description: Collect and cancel opposite radical terms.
- kind: Related skill
  title: Multiplying and Dividing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--multiplying-and-dividing-surds
  description: Simplify the product of radical terms.
- kind: Related skill
  title: Rationalising Binomial Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-binomial-denominators
  description: Use conjugates to produce rational denominators.
- kind: Next skill
  title: Rationalising Single-Surd Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-single-surd-denominators
  description: Use a matching radical to remove a surd from a denominator.
---
<style>
.pcs-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
.pcs-card,.pcs-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.pcs-card{background:white}.pcs-builder{background:#eef3f4;margin:12px 0}
.pcs-card h4,.pcs-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.pcs-small{font-size:.88rem;color:#526877}
.pcs-eq{font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.pcs-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.pcs-rule .pcs-eq{margin:6px 0;font-size:clamp(1.15rem,3.5vw,1.65rem)}
.pcs-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.pcs-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.pcs-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.pcs-field select,.pcs-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.pcs-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.pcs-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.pcs-btn:disabled{opacity:.5;cursor:not-allowed}
.pcs-btn:focus-visible,.pcs-field input:focus-visible,.pcs-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.pcs-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.pcs-term-input{display:flex;align-items:end;gap:7px;min-width:0}
.pcs-term-input .pcs-field{flex:1 1 65px}
.pcs-root-symbol{font-size:1.5rem;font-weight:750;color:#23445e;padding-bottom:6px}
.pcs-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere}
.pcs-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.pcs-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.pcs-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.75rem);font-weight:800;color:#23445e;line-height:1.85;padding:8px 0;overflow-wrap:anywhere}
.pcs-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.pcs-feedback[data-state=correct]{color:#075d55}.pcs-feedback[data-state=retry]{color:#a63b25}
.pcs-builder [hidden]{display:none!important}
.pcs-panel{margin-top:14px}
.pcs-grid-wrap{margin:12px 0;overflow-x:auto;max-width:100%;border:1px solid #c6dce0;border-radius:10px;background:white}
.pcs-grid{width:100%;border-collapse:collapse;table-layout:fixed;min-width:300px;text-align:center}
.pcs-grid th,.pcs-grid td{padding:10px 8px;vertical-align:middle;border:1px solid #d5e0e8;overflow-wrap:normal}
.pcs-grid th{background:#eaf4ff;color:#245e90;font-weight:800;font-size:clamp(.95rem,2.6vw,1.3rem)}
.pcs-grid th:first-child{width:24%}.pcs-grid .pcs-left-head{background:#e4f4ef;color:#075d55}
.pcs-grid td{font-size:1rem}
.pcs-square{background:#edf8f5;color:#075d55}
.pcs-cross{background:#fff6e5;color:#78501a}
.pcs-cross.cancelled{background:#f5f1e9}
.pcs-cross.cancelled .pcs-cell-result{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:#9a5b18}
.pcs-cancel-label{display:block;font-size:.72rem;line-height:1.25;color:#78501a;font-weight:700;margin-top:5px}
.pcs-cell-equation{display:block;font-size:.91rem;line-height:1.7;word-break:normal}
.pcs-cell-result{display:block;font-size:clamp(1.08rem,3vw,1.4rem);font-weight:800;margin-top:4px;line-height:1.6}
.pcs-grid-caption{font-size:.88rem;color:#526877;text-align:left;padding:8px 10px;background:#fff;caption-side:top}
.pcs-cancel-box{border:1px solid #e6c58a;background:#fff8e9;color:#795617}
.pcs-cancel-box .pcs-eq{color:#795617}
.pcs-pair{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750}
.pcs-pair .cancel{border:1px solid #e6c58a;background:#fff8e9;border-radius:8px;padding:4px 12px;color:#795617;text-decoration:line-through;text-decoration-color:#9a5b18}
@media(max-width:620px){.pcs-layout{grid-template-columns:1fr}}
@media(max-width:440px){.pcs-builder,.pcs-card{padding:10px}.pcs-btn{font-size:.86rem}.pcs-grid th,.pcs-grid td{padding:7px 4px}.pcs-cell-equation{font-size:.86rem}}
@media print{.pcs-controls,.pcs-feedback{display:none!important}}
</style>
<div class="knowledge-text">
<h3>Recognise conjugate brackets</h3>
<p>Two brackets of the form (A + B) and (A − B) are conjugate brackets. The first term is the same, and the second term has the same magnitude but the opposite sign. A and B can be whole numbers or surd terms.</p>
<div class="pcs-layout"><div class="pcs-card"><h4>Conjugates</h4><p class="pcs-eq">(4 + <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)(4 − <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)</p><p>4 stays the same; the sign of 2√3 changes.</p></div><div class="pcs-card"><h4>Not conjugates</h4><p class="pcs-eq">(4 + <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)(4 − <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>)</p><p>The second terms have different magnitudes.</p></div></div>
<h3>Why the cross products cancel</h3>
<div class="pcs-card"><p class="pcs-eq" style="text-align:center">(5 + <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)(5 − <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)</p><div class="pcs-grid-wrap"><table class="pcs-grid"><caption class="pcs-grid-caption">Four products from expanding the brackets</caption><thead><tr><th scope="col">×</th><th scope="col">5</th><th scope="col">−<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></th></tr></thead><tbody><tr><th scope="row" class="pcs-left-head">5</th><td class="pcs-square"><span class="pcs-cell-equation">5 × 5</span><strong class="pcs-cell-result">25</strong></td><td class="pcs-cross"><span class="pcs-cell-equation">5 × (−<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)</span><strong class="pcs-cell-result">−<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="10 square root of 3"><mrow><mn>10</mn><msqrt><mn>3</mn></msqrt></mrow></math></strong></td></tr><tr><th scope="row" class="pcs-left-head"><math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></th><td class="pcs-cross"><span class="pcs-cell-equation"><math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> × 5</span><strong class="pcs-cell-result"><math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="10 square root of 3"><mrow><mn>10</mn><msqrt><mn>3</mn></msqrt></mrow></math></strong></td><td class="pcs-square"><span class="pcs-cell-equation"><math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> × (−<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)</span><strong class="pcs-cell-result">−12</strong></td></tr></tbody></table></div>
<div class="pcs-card pcs-cancel-box"><h4>Opposite cross products</h4><div class="pcs-pair"><span class="cancel">−<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="10 square root of 3"><mrow><mn>10</mn><msqrt><mn>3</mn></msqrt></mrow></math></span><span>+</span><span class="cancel"><math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="10 square root of 3"><mrow><mn>10</mn><msqrt><mn>3</mn></msqrt></mrow></math></span><span>= 0</span></div><p>The amber cells add to zero, leaving the two green cells.</p></div><div class="pcs-equation">25 − 12 = 13</div></div>
<h3>The difference of two squares</h3>
<div class="pcs-rule"><p class="pcs-eq">(A + B)(A − B)</p><p class="pcs-eq">= A² − AB + AB − B²</p><p class="pcs-eq">= A² − B²</p><p>The cross products cancel because they are equal in magnitude and opposite in sign.</p></div>
<p>For two single surd terms, both squares are rational, so the product is rational. Square the whole term, including its coefficient. For example, (<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)² = 2² × 3 = 12. The product may be positive, negative or zero.</p>
<div class="pcs-builder"><h4>Interactive conjugate product explorer</h4><p>Choose A and B. The explorer forms (A + B)(A − B), shows all four products, cancels the opposite cross products, then calculates the difference of squares.</p>
<div class="pcs-controls"><label class="pcs-field" for="pcs-preset">Example<select id="pcs-preset"><option value="0">(3 + √2)(3 − √2)</option><option value="1" selected>(5 + 2√3)(5 − 2√3)</option><option value="2">Negative product: (2 + √7)(2 − √7)</option><option value="3">Two radical terms: (√5 + √3)(√5 − √3)</option><option value="4">Radical first: (2√2 + 3)(2√2 − 3)</option><option value="5">Two radical coefficients</option><option value="6">Fractional coefficients</option><option value="7">Equal terms: product zero</option><option value="custom">Custom terms</option></select></label></div>
<form id="pcs-custom-form" novalidate><div class="pcs-layout"><div class="pcs-input-card"><h4>Term A</h4><div class="pcs-term-input"><label class="pcs-field" for="pcs-a-c">Coefficient<input id="pcs-a-c" type="text" maxlength="6" autocomplete="off" value="5"></label><span class="pcs-root-symbol" aria-hidden="true">√</span><label class="pcs-field" for="pcs-a-n">Radicand<input id="pcs-a-n" type="text" maxlength="3" inputmode="numeric" value="1"></label></div><p id="pcs-a-term" class="pcs-eq">5</p></div><div class="pcs-input-card"><h4>Term B</h4><div class="pcs-term-input"><label class="pcs-field" for="pcs-b-c">Coefficient<input id="pcs-b-c" type="text" maxlength="6" autocomplete="off" value="2"></label><span class="pcs-root-symbol" aria-hidden="true">√</span><label class="pcs-field" for="pcs-b-n">Radicand<input id="pcs-b-n" type="text" maxlength="3" inputmode="numeric" value="3"></label></div><p id="pcs-b-term" class="pcs-eq"><math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></p></div></div><div class="pcs-controls"><button class="pcs-btn" type="submit">Apply terms</button></div></form><p class="pcs-small">Use positive whole numbers or fractions (numerators and denominators 1–12) for coefficients and whole-number radicands 1–100. Radicand 1 represents a rational term.</p><p class="pcs-error" id="pcs-error" role="status"></p><p class="pcs-small" id="pcs-rational-note" hidden>Both terms simplify to rational values. The identity still applies, but neither term is an irrational surd.</p>
<div id="pcs-original" class="pcs-equation">(5 + <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)(5 − <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)</div><div class="pcs-controls"><button id="pcs-next-step" type="button" class="pcs-btn">Expand all four products</button><button id="pcs-back" class="pcs-btn secondary" type="button" disabled>Back a step</button><button id="pcs-show-all" class="pcs-btn secondary" type="button">Show all steps</button></div>
<div id="pcs-grid-panel" class="pcs-panel" hidden><h4>Expand all four products</h4><div id="pcs-grid" class="pcs-grid-wrap"></div><div class="pcs-equation" id="pcs-expanded"></div></div>
<div id="pcs-cancel-panel" class="pcs-panel pcs-card pcs-cancel-box" hidden><h4>Cancel the cross products</h4><p id="pcs-cross" class="pcs-eq"></p><p>The two opposite products add to zero. Only the two squares remain.</p><div id="pcs-remaining" class="pcs-equation"></div></div>
<div id="pcs-shortcut-panel" class="pcs-panel" hidden><h4>Use the shortcut A² − B²</h4><p class="pcs-eq" id="pcs-shortcut"></p><div class="pcs-equation" id="pcs-result" aria-live="polite"></div></div></div>
<h3>Two radicals or fractional coefficients</h3>
<div class="pcs-layout"><div class="pcs-card"><h4>Both terms are surds</h4><p class="pcs-eq">(<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math>)(<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> − <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math>)</p><p class="pcs-eq">= (<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)² − (<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math>)² = 12 − 5 = 7</p></div><div class="pcs-card"><h4>Fractional coefficients</h4><p class="pcs-eq">(<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over 2"><mfrac><mn>3</mn><mn>2</mn></mfrac></math> + <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2 over 2"><mfrac><mrow><msqrt><mn>2</mn></msqrt></mrow><mn>2</mn></mfrac></math>)(<math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over 2"><mfrac><mn>3</mn><mn>2</mn></mfrac></math> − <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2 over 2"><mfrac><mrow><msqrt><mn>2</mn></msqrt></mrow><mn>2</mn></mfrac></math>)</p><p class="pcs-eq">= <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 over 4"><mfrac><mn>9</mn><mn>4</mn></mfrac></math> − <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 over 4"><mfrac><mn>2</mn><mn>4</mn></mfrac></math> = <math class="pcs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="7 over 4"><mfrac><mn>7</mn><mn>4</mn></mfrac></math></p></div></div>
<p>For the usual rational-plus-surd expression, changing the sign of the surd term provides the conjugate used later to rationalise a binomial denominator. The two-surd pattern also uses the same difference-of-squares identity.</p>
<h3>Practise conjugate products</h3>
<div class="pcs-builder"><div class="pcs-controls"><label class="pcs-field" for="pcs-mode">Question type<select id="pcs-mode"><option value="simple">Whole number and simple surd</option><option value="coefficient">Whole number and coefficient of a surd</option><option value="radical">Two radicals or radical first</option><option value="fractional">Fractional coefficients</option><option value="all" selected>Mixed practice</option></select></label><button id="pcs-reset" class="pcs-btn secondary" type="button">Reset practice</button></div><div class="pcs-recall"><p class="pcs-small" id="pcs-round">Question 1</p><p>Calculate the exact product. Give a whole number or a fraction in lowest terms.</p><div id="pcs-question" class="pcs-question" aria-live="polite"></div><form id="pcs-answer-form" novalidate><div class="pcs-controls"><label class="pcs-field" for="pcs-answer">Exact answer<input id="pcs-answer" type="text" maxlength="180" autocomplete="off" placeholder="e.g. -6 or 7/4"></label><button id="pcs-check" class="pcs-btn" type="submit">Check answer</button></div></form><p class="pcs-small">Keep the sign and use a slash to enter a fraction, for example 7/4.</p><p id="pcs-feedback" class="pcs-feedback" role="status"></p><div class="pcs-controls"><button id="pcs-reveal" class="pcs-btn secondary" type="button">Reveal answer</button><button id="pcs-next" class="pcs-btn" type="button" disabled>Next question</button></div><p class="pcs-small" id="pcs-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="pcs-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> treating a squared bracket as a conjugate product; squaring a radical but not its coefficient; adding instead of subtracting the squares; reversing the order of the squares; or expecting every exact rational result to be positive or an integer.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplying surds, expanding double brackets, collecting like surds and using the difference-of-squares identity.</p></div></div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a||1;}
function reduce(p,d){const g=gcd(p,d);return [p/g,d/g];}
function factor(n){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return [k,n/(k*k)];}
function simp([p,n,d=1]){const [k,b]=factor(n),[a,c]=reduce(p*k,d);return [a,b,c];}
function rational(p,d=1,ascii=false){const sign=p<0?(ascii?'-':'−'):'',v=Math.abs(p);return sign+v+(d===1?'':'/'+d);}
function term([p,n,d=1],ascii=false){if(!p)return '0';const a=Math.abs(p),v=n===1?String(a):(a===1?'':String(a))+(ascii?'sqrt('+n+')':'√'+n);return (p<0?(ascii?'-':'−'):'')+v+(d===1?'':'/'+d);}
function neg([p,n,d]){return [-p,n,d];}
function expr(terms,ascii=false){return terms.filter(t=>t[0]!==0).map(([p,n,d],i)=>i===0?term([p,n,d],ascii):(p<0?(ascii?' - ':' − '):' + ')+term([Math.abs(p),n,d],ascii)).join('')||'0';}
function product(a,b){const [c,m,d]=a,[e,n,f]=b,[p,g]=reduce(c*e,d*f),raw=[p,m*n,g],answer=simp(raw),source=term(a)+' × '+(b[0]<0?'('+term(b)+')':term(b)),rawText=term(raw),exact=term(answer);return {source,raw,rawText,answer,exact,work:source+' = '+rawText+(rawText===exact?'':' = '+exact)};}
function model(a,b){
 const valid=t=>{const [p,n,d=1]=t;return Number.isInteger(p)&&p>=1&&p<=12&&Number.isInteger(n)&&n>=1&&n<=100&&Number.isInteger(d)&&d>=1&&d<=12;};
 if(!valid(a)||!valid(b))throw Error('Use positive numerators and denominators from 1 to 12, and radicands from 1 to 100.');
 a=[a[0],a[1],a[2]||1];b=[b[0],b[1],b[2]||1];const l=[a,b],r=[a,neg(b)],cells=l.flatMap((x,i)=>r.map((y,j)=>({...product(x,y),i,j})));
 const a2=cells[0].answer,b2=product(b,b).answer;
 const [p,d]=reduce(a2[0]*b2[2]-b2[0]*a2[2],a2[2]*b2[2]),result=rational(p,d),answer=rational(p,d,true);
 const original='('+expr(l)+')('+expr(r)+')',expanded=expr(cells.map(c=>c.answer)),cross=expr([cells[1].answer,cells[2].answer])+' = 0',squared='('+term(a)+')² − ('+term(b)+')² = '+term(a2)+' − '+term(b2)+' = '+result;
 const spec=d===1?{answer_type:'integer',answer,decimal_places:0}:{answer_type:'fraction',required_form:'simplest_form',answer};
 return {a,b,l,r,cells,a2,b2,p,d,result,spec,original,expanded,cross,squared,hasSurd:simp(a)[1]!==1||simp(b)[1]!==1,explain:'Use (A + B)(A − B) = A² − B². '+squared+'. The cross products '+cross+'.'};
}
const presets=[
 [[3,1],[1,2]],[[5,1],[2,3]],[[2,1],[1,7]],[[1,5],[1,3]],[[2,2],[3,1]],[[3,2],[2,5]],[[3,1,2],[1,2,2]],[[1,2],[1,2]]
];
const banks={
 simple:[
 [[3,1],[1,5]],[[4,1],[1,7]],[[2,1],[1,6]],[[5,1],[1,11]],[[3,1],[1,10]],[[6,1],[1,13]],[[4,1],[1,15]],[[7,1],[1,17]],[[2,1],[1,3]],[[1,1],[1,2]],[[5,1],[1,26]],[[8,1],[1,19]]
 ],
 coefficient:[
 [[4,1],[2,3]],[[5,1],[3,2]],[[3,1],[2,5]],[[6,1],[2,7]],[[5,1],[2,11]],[[4,1],[3,3]],[[7,1],[3,5]],[[3,1],[4,2]],[[2,1],[2,3]],[[8,1],[3,7]],[[6,1],[4,3]],[[4,1],[2,2]]
 ],
 radical:[
 [[1,7],[1,3]],[[1,5],[1,8]],[[2,3],[3,2]],[[2,5],[1,7]],[[3,2],[2,3]],[[1,17],[2,2]],[[2,6],[3,3]],[[3,5],[2,7]],[[1,20],[1,3]],[[1,8],[2,1]],[[2,2],[3,1]],[[2,3],[1,12]]
 ],
 fractional:[
 [[3,1,2],[1,5,2]],[[5,1,2],[1,3,2]],[[1,1,2],[1,2,2]],[[2,1,3],[1,5,3]],[[3,1,4],[1,2,4]],[[1,7,2],[1,3,2]],[[2,3,3],[1,5,3]],[[1,5,2],[1,2,3]],[[3,1,2],[1,2]],[[1,6,3],[1,3,2]],[[5,1,3],[2,2,3]],[[1,3,2],[1,7,2]]
 ]
};
function questions(mode){return Object.entries(banks).flatMap(([group,rows])=>rows.map((row,i)=>({...model(...row),id:group+i,group}))).filter(q=>mode==='all'||q.group===mode);}
function grade(q,v,engine){if(!String(v??'').trim())return {state:'empty',message:'Enter the exact rational answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the worked solution instead.'};const result=engine.check(v,q.spec);return result.status==='correct'?{state:'correct',message:'Correct! '+q.explain}:result.status==='form'?{state:'retry',message:'The value is equivalent. Give a whole number or a fraction in lowest terms.'}:['invalid','unable'].includes(result.status)?{state:'retry',message:result.message}:{state:'retry',message:'Not quite. Square the entire first term, square the entire second term, then subtract the second square from the first.'};}
function parseCoefficient(raw){const s=String(raw??'').trim().replace(/\s/g,'');const m=s.match(/^(\d{1,2})(?:\/(\d{1,2}))?$/);if(!m||+m[1]<1||+m[1]>12||+(m[2]||1)<1||+(m[2]||1)>12)throw Error('Enter a positive whole number or fraction such as 3/2 (numerator and denominator 1–12).');return [+m[1],+(m[2]||1)];}
function parseRadicand(raw){const s=String(raw??'').trim();if(!/^\d{1,3}$/.test(s)||+s<1||+s>100)throw Error('Use a whole-number radicand from 1 to 100.');return +s;}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,presets,grade,factor,reduce,simp,expr,parseCoefficient,parseRadicand};
if(typeof document==='undefined')return;
const tokenRE=/(?<![\w\d])(?:\d*√(?:\d+|[a-z])|\d+|[a-z])\/(?:\d*√(?:\d+|[a-z])|\d+|[a-z])(?![\w\d])|\d*√\((?:\d+|[a-z])(?:\s*[×/]\s*(?:\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])/g;
function mn(tag,txt){const x=document.createElementNS(NS,tag);if(txt!==undefined)x.textContent=String(txt);return x;}
function splitTop(s,chr){let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;else if(depth===0&&s[i]===chr)return [s.slice(0,i).trim(),s.slice(i+1).trim()];}return null;}
function atom(s){s=s.trim();const f=splitTop(s,'/');if(f){const a=mn('mfrac');a.append(atom(f[0]),atom(f[1]));return a;}const times=splitTop(s,'×');if(times){const a=mn('mrow');a.append(atom(times[0]),mn('mo','×'),atom(times[1]));return a;}const m=s.match(/^(\d*)√(?:\((.*)\)|(\d+|[a-z]))$/);if(m){const a=mn('mrow'),r=mn('msqrt');r.append(atom(m[2]||m[3]));if(m[1])a.append(mn('mn',m[1]));a.append(r);return a;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const m of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,m.index)));const math=mn('math');math.classList.add('pcs-math');math.setAttribute('aria-label',m[0].replaceAll('√',' square root of ').replaceAll('/',' over ').replaceAll('×',' times '));math.append(atom(m[0]));parent.append(math);cursor=m.index+m[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=document.createElement('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setup(){
 const by=id=>document.getElementById('pcs-'+id),preset=by('preset');if(!preset)return;
 const nextStep=by('next-step'),back=by('back'),all=by('show-all'),error=by('error'),aC=by('a-c'),aN=by('a-n'),bC=by('b-c'),bN=by('b-n');let q,stage=0;
 function render(){
  appendExpression(by('original'),q.original);appendExpression(by('a-term'),term(q.a));appendExpression(by('b-term'),term(q.b));by('rational-note').hidden=q.hasSurd;by('grid-panel').hidden=stage<1;by('cancel-panel').hidden=stage<2;by('shortcut-panel').hidden=stage<3;
  nextStep.textContent=['Expand all four products','Cancel the cross products','Use the difference of squares','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;all.disabled=stage===3;
  if(stage>=1){
   const grid=by('grid');grid.replaceChildren();const table=el('table','pcs-grid'),cap=el('caption','pcs-grid-caption','Multiply every row term by every column term.'),thead=el('thead'),head=el('tr'),corner=el('th','','×');corner.setAttribute('scope','col');head.append(corner);
   for(const t of q.r){const th=el('th');th.setAttribute('scope','col');appendExpression(th,term(t));head.append(th);}thead.append(head);const tb=el('tbody');
   for(const [i,t] of q.l.entries()){const row=el('tr'),th=el('th','pcs-left-head');th.setAttribute('scope','row');appendExpression(th,term(t));row.append(th);for(let j=0;j<2;j++){const c=q.cells[i*2+j],cross=i!==j,td=el('td',cross?'pcs-cross'+(stage>=2?' cancelled':''):'pcs-square'),formula=el('span','pcs-cell-equation'),answer=el('strong','pcs-cell-result');appendExpression(formula,c.source+(c.rawText===c.exact?'':' = '+c.rawText));appendExpression(answer,c.exact);td.append(formula,answer);if(cross&&stage>=2)td.append(el('span','pcs-cancel-label','Cancels with other cross product'));row.append(td);}tb.append(row);}
   table.append(cap,thead,tb);grid.append(table);appendExpression(by('expanded'),q.expanded);
  }
  if(stage>=2){appendExpression(by('cross'),q.cross);appendExpression(by('remaining'),expr([q.a2,neg(q.b2)]));}
  if(stage>=3){appendExpression(by('shortcut'),q.squared);appendExpression(by('result'),q.result);}
 }
 function load(row){q=model(...row);stage=0;[aC.value,aN.value,bC.value,bN.value]=[rational(q.a[0],q.a[2],true),String(q.a[1]),rational(q.b[0],q.b[2],true),String(q.b[1])];error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const f of [aC,aN,bC,bN])f.addEventListener('input',()=>{preset.value='custom';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{const [ap,ad]=parseCoefficient(aC.value),[bp,bd]=parseCoefficient(bC.value);load([[ap,parseRadicand(aN.value),ad],[bp,parseRadicand(bN.value),bd]]);preset.value='custom';}catch(e){error.textContent=e.message;}});
 nextStep.addEventListener('click',()=>{if(stage<3){stage++;render();}});back.addEventListener('click',()=>{if(stage>0){stage--;render();}});all.addEventListener('click',()=>{stage=3;render();});load(presets[1]);
 const mode=by('mode'),question=by('question'),round=by('round'),input=by('answer'),check=by('check'),feedback=by('feedback'),reveal=by('reveal'),next=by('next'),score=by('score');let pool=[],i=0,item,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){appendExpression(feedback,message);feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;}
 function nextItem(){item=pool[i];appendExpression(question,item.original);input.value='';attempted=finished=false;next.disabled=true;say('');freeze(false);update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(item,input.value,globalThis.NJAnswers);say(r.message,r.state==='empty'?'retry':r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;input.value=item.spec.answer;say(item.explain);freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();upgrade(document.querySelector('main')||document.body);
 if(typeof MutationObserver==='function'&&document.querySelectorAll){
  for(const node of document.querySelectorAll('.quiz-card .feedback')){
   const observer=new MutationObserver(()=>{if(node.childNodes.length===1&&node.firstChild.nodeType===3){tokenRE.lastIndex=0;if(tokenRE.test(node.textContent))appendExpression(node,node.textContent);}});
   observer.observe(node,{childList:true});
  }
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
