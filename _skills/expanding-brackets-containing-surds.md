---
layout: skill
title: Expanding Brackets Containing Surds
skill_id: skill-number--surds-and-exact-values--calculating-with-surds--expanding-brackets-containing-surds
objective: Distribute multiplication across brackets containing radical terms, simplify each product and collect like terms to obtain an exact expanded expression.
hero:
  left: (2 + √3)(4 + √3)
  right: 11 + 6√3
  caption: Multiply every pair, simplify each product, then collect.
video_id: ''
video_title: Expanding brackets containing surds
video_plan:
- Recall distributing a multiplier across every term in a bracket.
- Apply the product rule for radicals and simplify products such as √3 × √3 = 3.
- Use a 2-by-2 multiplication grid to expand double brackets.
- Handle negative terms, including a product of two negative terms.
- Expand a squared bracket as the product of two identical brackets; include both cross terms.
- Collect only like simplified terms and apply expansion to exact areas.
examples:
- heading: Expand one bracket
  prompt: Expand and simplify √3(2 + √3).
  steps:
  - Multiply √3 by both terms in the bracket.
  - √3 × 2 = 2√3 and √3 × √3 = √9 = 3.
  - 'Add the products: 2√3 + 3.'
  answer: 3 + 2√3
  note: A surd multiplied by itself gives its radicand.
- heading: Expand two brackets
  prompt: Expand and simplify (2 + √3)(4 + √3).
  steps:
  - Multiply every term in the first bracket by every term in the second.
  - The four products are 8, 2√3, 4√3 and 3.
  - 'Collect the whole numbers: 8 + 3 = 11. Collect the √3 terms: 2√3 + 4√3 = 6√3.'
  answer: 11 + 6√3
  note: A 2-by-2 grid ensures that all four products are included.
- heading: Keep the signs
  prompt: Expand and simplify (5 + 2√3)(1 − √3).
  steps:
  - 'Multiply: 5 × 1 = 5; 5 × (−√3) = −5√3.'
  - 2√3 × 1 = 2√3; 2√3 × (−√3) = −6.
  - 'Collect: 5 − 5√3 + 2√3 − 6 = −1 − 3√3.'
  answer: −1 − 3√3
  note: A positive term multiplied by a negative term gives a negative product.
- heading: Expand a squared bracket
  prompt: Expand and simplify (2 − 3√5)².
  steps:
  - Rewrite as (2 − 3√5)(2 − 3√5).
  - The four products are 4, −6√5, −6√5 and 45.
  - 'Collect: 4 + 45 − 12√5 = 49 − 12√5.'
  answer: 49 − 12√5
  note: Do not just square the two terms. Include both cross products, and remember that a negative times a negative gives a positive.
diagnostic:
- prompt: Expand √2(3 + √2).
  options:
  - text: 3√2 + √4
    correct: false
    feedback: This is equivalent but √4 should be simplified to 2.
  - text: 3√2 + 2
    correct: true
    feedback: Correct. Multiply both terms; √2 × √2 = 2.
  - text: 3 + 2
    correct: false
    feedback: The first product is 3√2, not 3.
  - text: √2 + 3
    correct: false
    feedback: The multiplier must be applied to both terms.
- prompt: In the expansion of (3 + √5)(2 − √5), what is the product of √5 and −√5?
  options:
  - text: '5'
    correct: false
    feedback: The product of a positive and negative term is negative.
  - text: −10
    correct: false
    feedback: The radicands multiply and the root simplifies to 5.
  - text: −5
    correct: true
    feedback: Correct. √5 × (−√5) = −√25 = −5.
  - text: '0'
    correct: false
    feedback: The terms cancel only if added, not multiplied.
- prompt: Expand (3 + √2)².
  options:
  - text: 11 + 6√2
    correct: true
    feedback: Correct. There are two cross products of 3√2, and √2 × √2 = 2.
  - text: '11'
    correct: false
    feedback: You have omitted both cross products.
  - text: 11 + 3√2
    correct: false
    feedback: There are two cross products, not one.
  - text: 9 + 2√2
    correct: false
    feedback: The product √2 × √2 is 2.
practice:
- heading: Expand a single bracket
  items:
  - prompt: Expand and simplify √7(4 + √7).
    solution: 'Multiply both terms: √7 × 4 + √7 × √7 = 4√7 + 7.'
    answer_type: surd
    required_form: simplified_surd
    answer: 7+4sqrt(7)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify 2√5(3 − √5).
    solution: 'Multiply both terms: 2√5 × 3 = 6√5 and 2√5 × (−√5) = −10. Answer: 6√5 − 10.'
    answer_type: surd
    required_form: simplified_surd
    answer: -10+6sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify 3(√12 − √3).
    solution: 'Expand: 3√12 − 3√3 = 6√3 − 3√3 = 3√3.'
    answer_type: surd
    required_form: simplified_surd
    answer: 3sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify −2√2(3 + √8).
    solution: 'First product = −6√2. Second product = −2√16 = −8. Answer: −8 − 6√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: -8-6sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
- heading: Expand two brackets
  items:
  - prompt: Expand and simplify (1 + √3)(5 + √3).
    solution: The four products are 5, √3, 5√3 and 3. Collect to obtain 8 + 6√3.
    answer_type: surd
    required_form: simplified_surd
    answer: 8+6sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify (3 + √2)(2 + √5).
    solution: The four products are 6, 3√5, 2√2 and √10. They have distinct radical parts and cannot be collected further.
    answer_type: surd
    required_form: simplified_surd
    answer: 6+2sqrt(2)+3sqrt(5)+sqrt(10)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify (4 + 2√3)(1 − √3).
    solution: The four products are 4, −4√3, 2√3 and −6. Collect to obtain −2 − 2√3.
    answer_type: surd
    required_form: simplified_surd
    answer: -2-2sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify (√2 + √3)(√2 + 2√3).
    solution: The four products are 2, 2√6, √6 and 6. Collect to obtain 8 + 3√6.
    answer_type: surd
    required_form: simplified_surd
    answer: 8+3sqrt(6)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
- heading: Squared brackets, fractional coefficients and exact area
  items:
  - prompt: Expand and simplify (4 + √2)².
    solution: 'Rewrite as (4 + √2)(4 + √2). Products: 16, 4√2, 4√2, 2. Collect: 18 + 8√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 18+8sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify (3 − 2√5)².
    solution: 'The four products are 9, −6√5, −6√5 and 20. Collect: 29 − 12√5.'
    answer_type: surd
    required_form: simplified_surd
    answer: 29-12sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Expand and simplify √2/2 × (4 + 2√2).
    solution: 'Multiply each term: √2/2 × 4 = 2√2 and √2/2 × 2√2 = 2. Answer: 2 + 2√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 2+2sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: A rectangle has sides 2 + √6 cm and 4 + √6 cm. Find its exact area in cm².
    solution: Area = (2 + √6)(4 + √6) = 8 + 2√6 + 4√6 + 6 = 14 + 6√6 cm².
    answer_type: surd
    required_form: simplified_surd
    answer: 14+6sqrt(6)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
challenge:
  prompt: Rectangle A has length 4 + √3 cm and width 3 + 2√3 cm. Square B has side length 2 + √3 cm. Find (a) the exact area of rectangle A in cm², (b) the exact area of square B in cm², and (c) the exact difference between their areas in cm². Give each expression fully expanded and simplified.
  answer_type: multi_part
  parts:
  - label: a) Rectangle A area (cm²)
    answer_type: surd
    required_form: simplified_surd
    answer: 18+11sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - label: b) Square B area (cm²)
    answer_type: surd
    required_form: simplified_surd
    answer: 7+4sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - label: c) Difference (cm²)
    answer_type: surd
    required_form: simplified_surd
    answer: 11+7sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  solution: '(a) Expand (4 + √3)(3 + 2√3) = 12 + 8√3 + 3√3 + 6 = 18 + 11√3 cm². (b) Expand (2 + √3)² = 4 + 2√3 + 2√3 + 3 = 7 + 4√3 cm². (c) Rectangle A is larger because its constant and √3 coefficients are both larger. Subtract the expressions: (18 + 11√3) − (7 + 4√3) = 11 + 7√3 cm².'
related:
- kind: Prerequisite
  title: Multiplying and Dividing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--multiplying-and-dividing-surds
  description: Apply the product rule to radical terms.
- kind: Prerequisite
  title: Expanding Two Linear Binomials
  skill_id: skill-algebra--quadratic-algebra--expanding-double-brackets--expanding-two-linear-binomials
  description: Multiply every term of each binomial by every term of the other.
- kind: Related skill
  title: Adding and Subtracting Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--adding-and-subtracting-surds
  description: Collect like terms after expansion.
- kind: Related skill
  title: Rationalising Binomial Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-binomial-denominators
  description: Use expanded products in rationalising exact fractions.
- kind: Next skill
  title: Products of Conjugate Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--products-of-conjugate-surds
  description: Explore the special case in which the cross terms cancel.
---
<style>
.ebs-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
.ebs-card,.ebs-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.ebs-card{background:white}.ebs-builder{background:#eef3f4;margin:12px 0}
.ebs-card h4,.ebs-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ebs-small{font-size:.88rem;color:#526877}
.ebs-eq{font-size:clamp(1.12rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.ebs-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.ebs-rule .ebs-eq{margin:6px 0;font-size:clamp(1.15rem,3.5vw,1.65rem)}
.ebs-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.ebs-coefficient{background:#eaf4ff;border-color:#aacbea;color:#245e90}
.ebs-coefficient h4,.ebs-coefficient .ebs-eq{color:#245e90}
.ebs-radical{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}
.ebs-radical h4{color:#075d55}
.ebs-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ebs-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ebs-field select,.ebs-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ebs-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ebs-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ebs-btn:disabled{opacity:.5;cursor:not-allowed}
.ebs-btn:focus-visible,.ebs-field input:focus-visible,.ebs-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ebs-inputs{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;margin:10px 0}
.ebs-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.ebs-input-card h4{margin:0 0 5px;font-size:.85rem}
.ebs-term-input{display:flex;align-items:end;gap:7px;min-width:0}
.ebs-term-input .ebs-field{flex:1 1 65px}
.ebs-symbol{color:#23445e;font-size:1.55rem;font-weight:800;text-align:center}
.ebs-root-symbol{padding-bottom:6px}
.ebs-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.12rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere}
.ebs-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.ebs-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.ebs-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.85rem);font-weight:800;color:#23445e;line-height:1.85;padding:8px 0;overflow-wrap:anywhere}
.ebs-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ebs-feedback[data-state=correct]{color:#075d55}.ebs-feedback[data-state=retry]{color:#a63b25}
.ebs-builder [hidden]{display:none!important}
.ebs-panel{margin-top:14px}
@media(max-width:620px){.ebs-layout{grid-template-columns:1fr}.ebs-inputs{grid-template-columns:1fr}.ebs-symbol:not(.ebs-root-symbol){font-size:1.3rem}}
@media(max-width:440px){.ebs-builder,.ebs-card{padding:10px}.ebs-btn{font-size:.86rem}}
@media print{.ebs-controls,.ebs-feedback{display:none!important}}
.ebs-input-card .ebs-term-input + .ebs-term-input{margin-top:8px;padding-top:8px;border-top:1px solid #d5e0e8}
.ebs-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}
.ebs-group{border:1px solid var(--group-line);background:var(--group-bg);border-radius:9px;padding:12px;min-width:0;color:var(--group-ink)}
.ebs-colour-0{--group-bg:#e4f4ef;--group-line:#a8d7ce;--group-ink:#075d55}
.ebs-colour-1{--group-bg:#fff8e9;--group-line:#e6c58a;--group-ink:#795617}
.ebs-colour-2{--group-bg:#eaf4ff;--group-line:#aacbea;--group-ink:#245e90}
.ebs-colour-3{--group-bg:#f6eefc;--group-line:#cebae1;--group-ink:#694f83}
.ebs-group h4,.ebs-group .ebs-eq{color:var(--group-ink)}
.ebs-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
.ebs-chip{border:1px solid var(--group-line);border-radius:7px;background:white;color:var(--group-ink);font-size:1.1rem;display:inline-flex;align-items:baseline;gap:1px;font-weight:700;padding:5px 8px;white-space:nowrap}
.ebs-chip.negative{border-style:dashed}
.ebs-group .ebs-small{color:var(--group-ink);font-weight:650}
@media(max-width:620px){.ebs-groups{grid-template-columns:1fr}}
.ebs-grid-wrap{margin:12px 0;overflow-x:auto;max-width:100%;border:1px solid #c6dce0;border-radius:10px;background:white}
.ebs-grid{width:100%;border-collapse:collapse;table-layout:fixed;min-width:300px;text-align:center}
.ebs-grid th,.ebs-grid td{padding:10px 8px;vertical-align:middle;border:1px solid #d5e0e8;overflow-wrap:normal}
.ebs-grid th{background:#eaf4ff;color:#245e90;font-weight:800;font-size:clamp(.95rem,2.6vw,1.3rem)}
.ebs-grid th:first-child{width:24%}.ebs-grid .ebs-left-head{background:#e4f4ef;color:#075d55}
.ebs-grid td{min-height:72px;background:#f7fafb;color:#526877;font-size:1rem}
.ebs-grid td.revealed{background:#edf8f5;color:#075d55}
.ebs-grid td.active{background:#d6efe8;box-shadow:inset 0 0 0 2px #08786f}
.ebs-cell-equation{display:block;font-size:.91rem;line-height:1.7;word-break:normal}
.ebs-cell-result{display:block;font-size:clamp(1.08rem,3vw,1.4rem);font-weight:800;margin-top:4px;color:#075d55;line-height:1.6}
.ebs-grid-caption{font-size:.88rem;color:#526877;text-align:left;padding:8px 10px;background:#fff;caption-side:top}
.ebs-grid td.not-yet{color:#6b7a85;font-size:.9rem;font-weight:650}
.ebs-rect{display:grid;grid-template-columns:minmax(75px,1fr) minmax(0,3fr);grid-template-rows:auto 105px;align-items:center;gap:6px;text-align:center;max-width:480px;margin:0 auto;background:#f7fafb;border:1px solid #d5e0e8;border-radius:10px;padding:12px}.ebs-rect-length{grid-column:2;grid-row:1}.ebs-rect-width{grid-column:1;grid-row:2}
.ebs-rect-body{grid-column:2;grid-row:2;display:flex;align-items:center;justify-content:center;height:100%;background:#d6efe8;border:2px solid #08786f;font-size:.9rem;font-weight:700;color:#075d55}
@media(max-width:440px){.ebs-grid th,.ebs-grid td{padding:7px 4px}.ebs-cell-equation{font-size:.86rem}}
</style>
<div class="knowledge-text">
<h3>Multiply every term in a bracket</h3>
<p>Use the same distributive law as when expanding algebraic brackets. Multiply the term outside by every term inside. If both terms in a product contain radicals, multiply the radicands and simplify.</p>
<div class="ebs-rule"><p class="ebs-eq"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>(2 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>)</p><p class="ebs-eq">= 2 × <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> × <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math></p><p class="ebs-eq">= <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> + 3</p></div>
<h3>Expanding two brackets using a grid</h3>
<p>Write the two signed terms from the first bracket down the left side and the two from the second bracket across the top. Multiply each row term by each column term.</p>
<div class="ebs-card"><p class="ebs-eq" style="text-align:center">(2 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>)(4 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>)</p>
<div class="ebs-grid-wrap"><table class="ebs-grid"><caption class="ebs-grid-caption">The four products</caption><thead><tr><th scope="col">×</th><th scope="col">4</th><th scope="col"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math></th></tr></thead><tbody><tr><th class="ebs-left-head" scope="row">2</th><td class="revealed"><span class="ebs-cell-equation">2 × 4</span><strong class="ebs-cell-result">8</strong></td><td class="revealed"><span class="ebs-cell-equation">2 × <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math></span><strong class="ebs-cell-result"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></strong></td></tr><tr><th class="ebs-left-head" scope="row"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math></th><td class="revealed"><span class="ebs-cell-equation"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> × 4</span><strong class="ebs-cell-result"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 3"><mrow><mn>4</mn><msqrt><mn>3</mn></msqrt></mrow></math></strong></td><td class="revealed"><span class="ebs-cell-equation"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> × <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math></span><strong class="ebs-cell-result">3</strong></td></tr></tbody></table></div>
<div class="ebs-layout"><div class="ebs-group ebs-colour-0"><h4>Whole numbers</h4><p class="ebs-eq">8 + 3 = 11</p></div><div class="ebs-group ebs-colour-2"><h4><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> terms</h4><p class="ebs-eq"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 3"><mrow><mn>4</mn><msqrt><mn>3</mn></msqrt></mrow></math> = <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 3"><mrow><mn>6</mn><msqrt><mn>3</mn></msqrt></mrow></math></p></div></div><div class="ebs-equation">11 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 3"><mrow><mn>6</mn><msqrt><mn>3</mn></msqrt></mrow></math></div></div>
<h3>Negative terms and squared brackets</h3><p>Keep the sign with each term as you multiply. A negative times a negative produces a positive. A squared bracket is two identical brackets multiplied together, not just the squares of the separate terms.</p>
<div class="ebs-layout"><div class="ebs-card"><h4>Negative term</h4><p class="ebs-eq">(5 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math>)(1 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>)</p><p class="ebs-eq">= 5 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="5 square root of 3"><mrow><mn>5</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> − 6</p><p class="ebs-eq">= −1 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 3"><mrow><mn>3</mn><msqrt><mn>3</mn></msqrt></mrow></math></p></div><div class="ebs-card"><h4>Squared bracket</h4><p class="ebs-eq">(2 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math>)²</p><p class="ebs-eq">= (2 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math>)(2 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math>)</p><p class="ebs-eq">= 4 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math> − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math> + 5 = 9 − <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 5"><mrow><mn>4</mn><msqrt><mn>5</mn></msqrt></mrow></math></p></div></div>
<div class="ebs-builder"><h4>Interactive bracket expansion grid</h4><p>Choose an example or enter your own factors. Reveal each cell to see the product before collecting like terms.</p>
<div class="ebs-controls"><label class="ebs-field" for="ebs-preset">Example<select id="ebs-preset"><option value="0">√3(2 + √3)</option><option value="1">2√5(3 − √5)</option><option value="2" selected>(2 + √3)(4 + √3)</option><option value="3">(5 + 2√3)(1 − √3)</option><option value="4">(√2 + √3)(√2 + 2√3)</option><option value="5">(2 − 3√5)²</option><option value="6">Single bracket with fractional multiplier</option><option value="7">Negative outside multiplier</option><option value="custom">Custom factors</option></select></label></div>
<form id="ebs-custom-form" novalidate><div class="ebs-inputs"><div class="ebs-input-card"><h4>First factor</h4><div class="ebs-term-input"><label class="ebs-field" for="ebs-c1">Coefficient<input id="ebs-c1" type="text" maxlength="7" autocomplete="off"></label><span class="ebs-symbol ebs-root-symbol" aria-hidden="true">√</span><label class="ebs-field" for="ebs-n1">Radicand<input id="ebs-n1" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div><div class="ebs-term-input"><label class="ebs-field" for="ebs-c2">Coefficient (optional)<input id="ebs-c2" type="text" maxlength="7" autocomplete="off"></label><span class="ebs-symbol ebs-root-symbol" aria-hidden="true">√</span><label class="ebs-field" for="ebs-n2">Radicand<input id="ebs-n2" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div></div><div class="ebs-symbol" aria-hidden="true">×</div><div class="ebs-input-card"><h4>Second factor</h4><div class="ebs-term-input"><label class="ebs-field" for="ebs-c3">Coefficient<input id="ebs-c3" type="text" maxlength="7" autocomplete="off"></label><span class="ebs-symbol ebs-root-symbol" aria-hidden="true">√</span><label class="ebs-field" for="ebs-n3">Radicand<input id="ebs-n3" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div><div class="ebs-term-input"><label class="ebs-field" for="ebs-c4">Coefficient (optional)<input id="ebs-c4" type="text" maxlength="7" autocomplete="off"></label><span class="ebs-symbol ebs-root-symbol" aria-hidden="true">√</span><label class="ebs-field" for="ebs-n4">Radicand<input id="ebs-n4" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div></div></div><button class="ebs-btn" type="submit">Apply factors</button></form>
<p class="ebs-small">Enter one or two terms per factor, with at least one two-term bracket. Use signed non-zero whole numbers or fractions (for example −3/2, with numerator and denominator up to 12) for coefficients and whole-number radicands 1–100. Radicand 1 represents a rational term. Leave both fields blank for an unused term.</p><p id="ebs-error" class="ebs-error" role="status"></p>
<div id="ebs-original" class="ebs-equation">(2 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>)(4 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math>)</div><div class="ebs-controls"><button class="ebs-btn" id="ebs-next-step" type="button">Reveal next product</button><button class="ebs-btn secondary" id="ebs-back" type="button" disabled>Back a step</button><button class="ebs-btn secondary" id="ebs-show-all" type="button">Show all steps</button></div>
<p id="ebs-step-count" class="ebs-small" aria-live="polite">Products revealed: 0 / 4</p><div id="ebs-grid" class="ebs-grid-wrap"></div><p id="ebs-current" class="ebs-eq" aria-live="polite">Start with the first row and first column.</p>
<div id="ebs-collect-panel" class="ebs-panel" hidden><h4>Write out the simplified products</h4><div id="ebs-expanded" class="ebs-equation"></div><h4>Collect like terms</h4><div id="ebs-groups" class="ebs-groups"></div><p class="ebs-small">Each group has the same radical part. Dashed chips represent negative terms.</p><div id="ebs-result" class="ebs-equation" aria-live="polite"></div></div></div>
<h3>Exact areas</h3><p>Multiplying lengths involving surds can require expanding brackets. Keep the lengths exact throughout the calculation.</p>
<div class="ebs-card"><div class="ebs-rect" role="img" aria-label="Schematic rectangle with length 4 plus square root of 6 centimetres, and width 2 plus square root of 6 centimetres."><span class="ebs-rect-length">4 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 6"><mrow><msqrt><mn>6</mn></msqrt></mrow></math> cm</span><span class="ebs-rect-width">2 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 6"><mrow><msqrt><mn>6</mn></msqrt></mrow></math> cm</span><div class="ebs-rect-body">Area = ?</div></div><p class="ebs-small">Schematic rectangle, not to scale.</p><p class="ebs-eq">(2 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 6"><mrow><msqrt><mn>6</mn></msqrt></mrow></math>)(4 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 6"><mrow><msqrt><mn>6</mn></msqrt></mrow></math>) = 8 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 6"><mrow><mn>2</mn><msqrt><mn>6</mn></msqrt></mrow></math> + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 6"><mrow><mn>4</mn><msqrt><mn>6</mn></msqrt></mrow></math> + 6 = 14 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 6"><mrow><mn>6</mn><msqrt><mn>6</mn></msqrt></mrow></math> cm²</p></div>
<h3>Fractional coefficients</h3><p>Use exactly the same distributive law if a multiplier is a fraction. Multiply its coefficient and radical part separately.</p><div class="ebs-rule"><p class="ebs-eq"><math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2 over 2"><mfrac><mrow><msqrt><mn>2</mn></msqrt></mrow><mn>2</mn></mfrac></math> × (4 + <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 2"><mrow><mn>2</mn><msqrt><mn>2</mn></msqrt></mrow></math>)</p><p class="ebs-eq">= <math class="ebs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 2"><mrow><mn>2</mn><msqrt><mn>2</mn></msqrt></mrow></math> + 2</p></div>
<h3>Practise expanding brackets</h3>
<div class="ebs-builder"><div class="ebs-controls"><label class="ebs-field" for="ebs-mode">Question type<select id="ebs-mode"><option value="single">Single brackets</option><option value="double">Double brackets (positive terms)</option><option value="signed">Double brackets (signed terms)</option><option value="mixed">Squared brackets and fractional coefficients</option><option value="mixed-all" selected>Mixed practice</option></select></label><button class="ebs-btn secondary" id="ebs-reset" type="button">Reset practice</button></div><div class="ebs-recall"><p id="ebs-round" class="ebs-small">Question 1</p><p>Expand fully and give the simplest exact expression.</p><div id="ebs-question" class="ebs-question" aria-live="polite"></div><form id="ebs-answer-form" novalidate><div class="ebs-controls"><label class="ebs-field" for="ebs-answer">Expanded answer<input id="ebs-answer" type="text" maxlength="180" autocomplete="off" placeholder="e.g. 11+6sqrt(3)"></label><button class="ebs-btn" id="ebs-check" type="submit">Check answer</button></div></form><p class="ebs-small">Use sqrt(...) or √ for square roots, e.g. 11+6sqrt(3). Either order of unlike terms is accepted. For fractions, use notation such as 3sqrt(2)/2.</p><p id="ebs-feedback" class="ebs-feedback" role="status"></p><div class="ebs-controls"><button class="ebs-btn secondary" id="ebs-reveal" type="button">Reveal answer</button><button class="ebs-btn" id="ebs-next" type="button" disabled>Next question</button></div><p class="ebs-small" id="ebs-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="ebs-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> multiplying only the first term of a bracket; missing cross products in double brackets; forgetting negative signs; leaving square factors inside radicals; or collecting unlike surds.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplying surds, the distributive law for expanding double brackets, and adding and subtracting like surds.</p></div></div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a||1;}
function reduce(p,d){const g=gcd(p,d);return [p/g,d/g];}
function factor(n){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return [k,n/(k*k)];}
function simp([p,n,d=1]){const [k,b]=factor(n),[a,c]=reduce(p*k,d);return [a,b,c];}
function number(p,d=1,ascii=false){return (p<0?(ascii?'-':'−'):'')+Math.abs(p)+(d===1?'':'/'+d);}
function term([p,n,d=1],ascii=false){if(!p)return '0';const a=Math.abs(p),v=n===1?String(a):(a===1?'':String(a))+(ascii?'sqrt('+n+')':'√'+n);return (p<0?(ascii?'-':'−'):'')+v+(d===1?'':'/'+d);}
function expr(terms,ascii=false){return terms.filter(t=>t[0]!==0).map(([p,n,d],i)=>i===0?term([p,n,d],ascii):(p<0?(ascii?' - ':' − '):' + ')+term([Math.abs(p),n,d],ascii)).join('')||'0';}
function bracket(terms){return terms.length===1?term(terms[0]):'('+expr(terms)+')';}
function factorText(terms){return terms.length===1&&terms[0][0]<0?'('+term(terms[0])+')':bracket(terms);}
function original(l,r){return JSON.stringify(l)===JSON.stringify(r)&&l.length===2?bracket(l)+'²':l.length===1?bracket(l)+(l[0][2]!==1?' × ':'')+bracket(r):r.length===1?bracket(l)+' × '+factorText(r):bracket(l)+bracket(r);}
function product(a,b){const [c,m,d]=a,[e,n,f]=b,[p,g]=reduce(c*e,d*f),raw=[p,m*n,g],answer=simp(raw),source=term(a)+' × '+factorText([b]),rawText=term(raw),exact=term(answer);return {a,b,source,raw,rawText,answer,exact,work:source+' = '+rawText+(rawText===exact?'':' = '+exact)};}
function collect(terms){const m=new Map();for(const t of terms){const [p,n,d]=simp(t);if(!m.has(n))m.set(n,[]);m.get(n).push([p,n,d]);}return [...m.entries()].sort((a,b)=>a[0]-b[0]).map(([n,ts])=>{const [p,d]=ts.reduce(([a,b],[c,,e])=>reduce(a*e+c*b,b*e),[0,1]);return {n,terms:ts,result:[p,n,d],coefficients:expr(ts.map(([a,,b])=>[a,1,b]))+' = '+number(p,d)};});}
function specFor(terms){const ts=terms.filter(t=>t[0]!==0),answer=expr(ts,true);if(!ts.length||ts.length===1&&ts[0][1]===1&&ts[0][2]===1)return {answer_type:'integer',answer,decimal_places:0};if(ts.length===1&&ts[0][1]===1)return {answer_type:'fraction',required_form:'simplest_form',answer};return {answer_type:'surd',required_form:'simplified_surd',answer};}
function model(left,right){
 if(![left,right].every(ts=>Array.isArray(ts)&&ts.length>=1&&ts.length<=2)||left.length+right.length<3)throw Error('Enter one or two terms in each factor, with at least one two-term bracket.');
 const valid=t=>{const [p,n,d=1]=t;return Number.isInteger(p)&&p!==0&&Math.abs(p)<=12&&Number.isInteger(n)&&n>=1&&n<=100&&Number.isInteger(d)&&d>=1&&d<=12;};
 if(![...left,...right].every(valid))throw Error('Use non-zero signed numerators up to 12, denominators 1–12 and radicands 1–100.');
 left=left.map(([p,n,d=1])=>[p,n,d]);right=right.map(([p,n,d=1])=>[p,n,d]);
 const cells=left.flatMap((a,i)=>right.map((b,j)=>({...product(a,b),i,j}))),groups=collect(cells.map(c=>c.answer)),result=groups.map(g=>g.result).filter(t=>t[0]!==0),expanded=expr(cells.map(c=>c.answer)),answer=expr(result),start=original(left,right);
 return {left,right,cells,groups,result,original:start,expanded,answer,spec:specFor(result),explain:'Multiply each pair: '+cells.map(c=>c.work).join('; ')+'. Expanded expression: '+expanded+'. Collect like terms: '+answer+'.'};
}
const presets=[
 [[[1,3]],[[2,1],[1,3]]],
 [[[2,5]],[[3,1],[-1,5]]],
 [[[2,1],[1,3]],[[4,1],[1,3]]],
 [[[5,1],[2,3]],[[1,1],[-1,3]]],
 [[[1,2],[1,3]],[[1,2],[2,3]]],
 [[[2,1],[-3,5]],[[2,1],[-3,5]]],
 [[[1,2,2]],[[4,1],[2,2]]],
 [[[-2,2]],[[3,1],[1,8]]]
];
const banks={
 single:[
 [[[1,2]],[[3,1],[1,2]]],[[[2,3]],[[4,1],[-1,3]]],[[[3,1]],[[1,5],[2,3]]],[[[2,2]],[[1,3],[3,2]]],[[[1,5]],[[1,20],[2,2]]],[[[-3,1]],[[2,1],[-1,7]]],
 [[[-2,3]],[[1,3],[5,1]]],[[[3,2]],[[2,8],[-1,10]]],[[[1,6]],[[2,3],[4,1]]],[[[2,7]],[[3,1],[1,28]]],[[[3,1]],[[1,12],[-1,3]]],[[[1,8]],[[1,18],[2,1]]]
 ],
 double:[
 [[[1,1],[1,2]],[[3,1],[1,2]]],[[[2,1],[2,3]],[[4,1],[1,3]]],[[[3,1],[1,2]],[[2,1],[1,5]]],[[[1,2],[1,3]],[[1,2],[2,3]]],[[[4,1],[1,5]],[[1,1],[3,5]]],[[[2,3],[1,7]],[[1,3],[2,7]]],
 [[[1,1],[1,6]],[[2,1],[2,6]]],[[[1,5],[2,2]],[[1,5],[1,2]]],[[[3,1],[1,8]],[[5,1],[1,2]]],[[[2,1],[1,7]],[[3,1],[1,14]]],[[[1,12],[1,5]],[[1,3],[1,5]]],[[[2,2],[3,1]],[[1,8],[2,1]]]
 ],
 signed:[
 [[[2,1],[1,3]],[[4,1],[-1,3]]],[[[5,1],[2,3]],[[1,1],[-1,3]]],[[[3,1],[-1,2]],[[2,1],[1,2]]],[[[2,1],[-1,5]],[[3,1],[-1,5]]],[[[1,2],[-1,3]],[[2,2],[1,3]]],[[[3,1],[-2,7]],[[1,1],[1,7]]],
 [[[1,5],[-1,2]],[[2,5],[-3,2]]],[[[4,1],[1,6]],[[2,1],[-2,6]]],[[[1,3],[-2,2]],[[3,3],[1,2]]],[[[2,1],[-1,8]],[[1,1],[1,2]]],[[[-2,1],[1,5]],[[3,1],[2,5]]],[[[1,12],[-1,7]],[[1,3],[1,7]]]
 ],
 mixed:[
 [[[2,1],[1,2]],[[2,1],[1,2]]],[[[3,1],[1,5]],[[3,1],[1,5]]],[[[2,1],[-1,3]],[[2,1],[-1,3]]],[[[1,2],[1,3]],[[1,2],[1,3]]],[[[4,1],[-1,7]],[[4,1],[-1,7]]],[[[2,3],[1,2]],[[2,3],[1,2]]],
 [[[1,2,2]],[[4,1],[2,2]]],[[[1,3,2]],[[2,1],[-1,3]]],[[[1,2],[1,1,2]],[[3,1],[1,2]]],[[[2,1],[1,5,3]],[[3,1],[1,5]]],[[[-1,5,2]],[[2,1],[1,20]]],[[[1,1,2],[1,2]],[[1,1,2],[1,2]]]
 ]
};
function questions(mode){return Object.entries(banks).flatMap(([group,rows])=>rows.map((row,i)=>({...model(...row),id:group+i,group}))).filter(q=>mode==='mixed-all'||q.group===mode);}
function grade(q,v,engine){if(!String(v??'').trim())return {state:'empty',message:'Enter an expanded exact answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the worked solution instead.'};const result=engine.check(v,q.spec);return result.status==='correct'?{state:'correct',message:'Correct! '+q.explain}:result.status==='form'?{state:'retry',message:'The value is equivalent, but expand every bracket, simplify the radicals and collect like terms.'}:['invalid','unable'].includes(result.status)?{state:'retry',message:result.message}:{state:'retry',message:'Not quite. Multiply each term by every term in the other factor, keep the signs, and collect the simplified products.'};}
function parseCoefficient(raw){const s=String(raw??'').trim().replace(/−/g,'-').replace(/\s/g,'');const m=s.match(/^([+-]?\d{1,2})(?:\/(\d{1,2}))?$/);if(!m||+m[1]===0||Math.abs(+m[1])>12||+(m[2]||1)<1||+(m[2]||1)>12)throw Error('Use a signed non-zero whole number or fraction such as -3/2, with numerator and denominator at most 12.');return [+m[1],+(m[2]||1)];}
function parseRadicand(raw){const s=String(raw??'').trim();if(!/^\d{1,3}$/.test(s)||+s<1||+s>100)throw Error('Use a whole-number radicand from 1 to 100.');return +s;}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,presets,grade,factor,reduce,simp,expr,parseCoefficient,parseRadicand};
if(typeof document==='undefined')return;
// Structured mathematical notation for the standalone page and Jekyll layout.
const tokenRE=/(?<![\w\d])(?:\d*√(?:\d+|[a-z])|\d+|[a-z])\/(?:\d*√(?:\d+|[a-z])|\d+|[a-z])(?![\w\d])|\d*√\((?:\d+|[a-z])(?:\s*[×/]\s*(?:\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])/g;
function mn(tag,txt){const x=document.createElementNS(NS,tag);if(txt!==undefined)x.textContent=String(txt);return x;}
function splitTop(s,chr){let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;else if(depth===0&&s[i]===chr)return [s.slice(0,i).trim(),s.slice(i+1).trim()];}return null;}
function atom(s){s=s.trim();const f=splitTop(s,'/');if(f){const a=mn('mfrac');a.append(atom(f[0]),atom(f[1]));return a;}const times=splitTop(s,'×');if(times){const a=mn('mrow');a.append(atom(times[0]),mn('mo','×'),atom(times[1]));return a;}const m=s.match(/^(\d*)√(?:\((.*)\)|(\d+|[a-z]))$/);if(m){const a=mn('mrow'),r=mn('msqrt');r.append(atom(m[2]||m[3]));if(m[1])a.append(mn('mn',m[1]));a.append(r);return a;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const m of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,m.index)));const math=mn('math');math.classList.add('ebs-math');math.setAttribute('aria-label',m[0].replaceAll('√',' square root of ').replaceAll('/',' over ').replaceAll('×',' times '));math.append(atom(m[0]));parent.append(math);cursor=m.index+m[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=document.createElement('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setup(){
 const by=id=>document.getElementById('ebs-'+id),preset=by('preset');if(!preset)return;
 const error=by('error'),nextStep=by('next-step'),back=by('back'),all=by('show-all'),fields=Array.from({length:4},(_,i)=>[by('c'+(i+1)),by('n'+(i+1))]);let q,stage=0;
 function render(){
  appendExpression(by('original'),q.original);const count=q.cells.length,complete=stage===count+1;
  by('collect-panel').hidden=!complete;by('step-count').textContent=complete?'All products collected.':'Products revealed: '+Math.min(stage,count)+' / '+count;
  nextStep.textContent=stage<count?'Reveal next product':stage===count?'Collect like terms':'All steps shown';nextStep.disabled=complete;back.disabled=stage===0;all.disabled=complete;
  const grid=by('grid');grid.replaceChildren();const table=el('table','ebs-grid'),cap=el('caption','ebs-grid-caption','Multiply each row term by each column term.'),thead=el('thead'),head=el('tr'),corner=el('th','','×');corner.setAttribute('scope','col');head.append(corner);
  for(const t of q.right){const th=el('th');th.setAttribute('scope','col');appendExpression(th,term(t));head.append(th);}thead.append(head);const tb=el('tbody');
  for(const [i,t] of q.left.entries()){const row=el('tr'),th=el('th','ebs-left-head');th.setAttribute('scope','row');appendExpression(th,term(t));row.append(th);for(let j=0;j<q.right.length;j++){const index=i*q.right.length+j,c=q.cells[index],shown=index<stage;const td=el('td',shown?'revealed'+(index===stage-1?' active':''):'not-yet');if(shown){const action=el('span','ebs-cell-equation'),ans=el('strong','ebs-cell-result');appendExpression(action,c.source+(c.rawText===c.exact?'':' = '+c.rawText));appendExpression(ans,c.exact);td.append(action,ans);}else td.textContent='?';row.append(td);}tb.append(row);}
  table.append(cap,thead,tb);grid.append(table);if(stage>0&&stage<=count)appendExpression(by('current'),q.cells[stage-1].work);else by('current').textContent=stage===0?'Start with the first row and first column.':'Every pair has now been multiplied.';
  if(complete){appendExpression(by('expanded'),q.expanded);const gbox=by('groups');gbox.replaceChildren();for(const [i,g] of q.groups.entries()){const box=el('div','ebs-group ebs-colour-'+i%4),h=el('h4');appendExpression(h,g.n===1?'Whole-number terms':'√'+g.n+' terms');const chips=el('div','ebs-chips');for(const t of g.terms){const chip=el('span','ebs-chip'+(t[0]<0?' negative':''));appendExpression(chip,(t[0]>0?'+':'')+term(t));chips.append(chip);}const c=el('p','ebs-small');appendExpression(c,'Coefficients: '+g.coefficients);const result=el('strong','ebs-eq');appendExpression(result,g.result[0]===0?'0 (cancels)':term(g.result));box.append(h,chips,c,result);gbox.append(box);}appendExpression(by('result'),q.answer);}
 }
 function load(row){q=model(...row);stage=0;for(const [i,[c,n]] of fields.entries()){const t=i<2?q.left[i]:q.right[i-2];c.value=t?number(t[0],t[2],true):'';n.value=t?String(t[1]):'';}error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const f of fields.flat())f.addEventListener('input',()=>{preset.value='custom';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{const ts=[[],[]];for(const [i,[c,n]] of fields.entries()){if(!c.value.trim()&&!n.value.trim())continue;if(!c.value.trim()||!n.value.trim())throw Error('Complete both fields for a term, or leave both blank.');const [p,d]=parseCoefficient(c.value);ts[i<2?0:1].push([p,parseRadicand(n.value),d]);}load(ts);preset.value='custom';}catch(e){error.textContent=e.message;}});
 nextStep.addEventListener('click',()=>{if(stage<q.cells.length+1){stage++;render();}});back.addEventListener('click',()=>{if(stage>0){stage--;render();}});all.addEventListener('click',()=>{stage=q.cells.length+1;render();});load(presets[2]);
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
