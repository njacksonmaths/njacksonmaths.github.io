---
layout: skill
title: Simplifying Surds Using Square Factors
skill_id: skill-number--surds-and-exact-values--simplifying-surds--simplifying-surds-using-square-factors
objective: Simplify square roots by extracting perfect-square factors and leaving a square-free radicand, preserving the exact value.
hero:
  left: √72
  right: 6√2
  caption: 72 = 36 × 2, so extract the square root of 36.
video_id: ''
video_title: Simplifying surds using square factors
video_plan:
- Recall square numbers and the distinction between rational and irrational square roots.
- 'Introduce the product rule for non-negative radicands: the square root of a product equals the product of the square roots.'
- Identify perfect-square factors and split the radicand into a square factor and its partner.
- Extract the square root of the square factor, and check the remaining radicand for further square factors.
- Compare simplifying in stages with choosing the largest perfect-square factor immediately.
- Include an existing outside coefficient, perfect squares and surds that are already simplified.
examples:
- heading: Extract one perfect-square factor
  prompt: Simplify √20 fully.
  steps:
  - 'The largest perfect-square factor of 20 is 4: 20 = 4 × 5.'
  - 'Use the product rule: √20 = √(4 × 5) = √4 × √5.'
  - √4 = 2. Extract 2 from the radical.
  - The answer is 2√5. 5 has no square factor greater than 1.
  answer: 2√5
  note: Use 4 × 5 rather than 2 × 10 because 4 is a perfect square.
- heading: Simplify in stages
  prompt: Simplify √72 fully.
  steps:
  - 'A square factor is 4: 72 = 4 × 18.'
  - √72 = √(4 × 18) = 2√18.
  - '18 still has the square factor 9: 2√18 = 2 × √(9 × 2) = 2 × 3√2.'
  - 6√2 is fully simplified because 2 has no square factor greater than 1.
  answer: 6√2
  note: Choosing 36 × 2 at the beginning gives the same result in one extraction.
- heading: Use the largest square factor
  prompt: Simplify √180 fully.
  steps:
  - 'The largest perfect-square factor of 180 is 36: 180 = 36 × 5.'
  - 'Use the product rule: √180 = √(36 × 5) = √36 × √5.'
  - √36 = 6. Extract 6 from the radical.
  - The answer is 6√5. 5 has no square factor greater than 1.
  answer: 6√5
  note: Extracting the largest perfect-square factor always leaves a square-free radicand.
- heading: Multiply an existing coefficient
  prompt: Simplify 3√24 fully.
  steps:
  - 'The largest perfect-square factor of 24 is 4: 24 = 4 × 6.'
  - 'Use the product rule: √24 = √(4 × 6) = √4 × √6.'
  - √4 = 2. Multiply 3 by 2 to give 6.
  - The answer is 6√6. 6 has no square factor greater than 1.
  answer: 6√6
  note: The 3 is already outside the root. Multiply it by the square root of the extracted square factor.
diagnostic:
- prompt: Which factor pair makes √50 easiest to simplify?
  options:
  - text: 2 × 25
    correct: true
    feedback: Correct. 25 is a perfect square, so √50 = 5√2.
  - text: 5 × 10
    correct: false
    feedback: Neither factor is a perfect square.
  - text: 50 × 1
    correct: false
    feedback: 1 is a perfect square but extracting it does not simplify the surd.
  - text: 4 × 12
    correct: false
    feedback: 4 × 12 = 48, not 50.
- prompt: A pupil writes √72 = 2√18. What should happen next?
  options:
  - text: 'Stop: the answer is fully simplified.'
    correct: false
    feedback: 18 still has square factor 9.
  - text: Multiply 2 by 18 to give 36.
    correct: false
    feedback: A number inside a root cannot be moved outside without taking a square root.
  - text: Extract 9 from 18 to obtain 6√2.
    correct: true
    feedback: Correct. 2√18 = 2 × 3√2 = 6√2.
  - text: Extract 9 to give 18√2.
    correct: false
    feedback: The square root of 9 is 3, not 9.
- prompt: Simplify 3√12 fully.
  options:
  - text: 3√3
    correct: false
    feedback: You must also multiply by √4 = 2.
  - text: 12√3
    correct: false
    feedback: Extract the square root of 4, which is 2, not 4.
  - text: 6√3
    correct: true
    feedback: Correct. 3 × √(4 × 3) = 3 × 2√3 = 6√3.
  - text: 6√12
    correct: false
    feedback: The factor of 4 must be removed from the radicand.
practice:
- heading: Extract a square factor
  items:
  - prompt: Simplify √12 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(3)
    solution: 'The largest perfect-square factor of 12 is 4: 12 = 4 × 3. Use the product rule: √12 = √(4 × 3) = √4 × √3. √4 = 2. Extract 2 from the radical. The answer is 2√3. 3 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Simplify √20 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(5)
    solution: 'The largest perfect-square factor of 20 is 4: 20 = 4 × 5. Use the product rule: √20 = √(4 × 5) = √4 × √5. √4 = 2. Extract 2 from the radical. The answer is 2√5. 5 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Simplify √45 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 3sqrt(5)
    solution: 'The largest perfect-square factor of 45 is 9: 45 = 9 × 5. Use the product rule: √45 = √(9 × 5) = √9 × √5. √9 = 3. Extract 3 from the radical. The answer is 3√5. 5 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Simplify √98 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 7sqrt(2)
    solution: 'The largest perfect-square factor of 98 is 49: 98 = 49 × 2. Use the product rule: √98 = √(49 × 2) = √49 × √2. √49 = 7. Extract 7 from the radical. The answer is 7√2. 2 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
- heading: Use larger square factors or simplify in stages
  items:
  - prompt: Simplify √72 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 6sqrt(2)
    solution: 'The largest perfect-square factor of 72 is 36: 72 = 36 × 2. Use the product rule: √72 = √(36 × 2) = √36 × √2. √36 = 6. Extract 6 from the radical. The answer is 6√2. 2 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Simplify √180 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 6sqrt(5)
    solution: 'The largest perfect-square factor of 180 is 36: 180 = 36 × 5. Use the product rule: √180 = √(36 × 5) = √36 × √5. √36 = 6. Extract 6 from the radical. The answer is 6√5. 5 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Simplify √288 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 12sqrt(2)
    solution: 'The largest perfect-square factor of 288 is 144: 288 = 144 × 2. Use the product rule: √288 = √(144 × 2) = √144 × √2. √144 = 12. Extract 12 from the radical. The answer is 12√2. 2 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Simplify √500 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 10sqrt(5)
    solution: 'The largest perfect-square factor of 500 is 100: 500 = 100 × 5. Use the product rule: √500 = √(100 × 5) = √100 × √5. √100 = 10. Extract 10 from the radical. The answer is 10√5. 5 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
- heading: Simplify with coefficients and in context
  items:
  - prompt: Simplify 3√24 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 6sqrt(6)
    solution: 'The largest perfect-square factor of 24 is 4: 24 = 4 × 6. Use the product rule: √24 = √(4 × 6) = √4 × √6. √4 = 2. Multiply 3 by 2 to give 6. The answer is 6√6. 6 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Simplify 2√108 fully.
    answer_type: surd
    required_form: simplified_surd
    answer: 12sqrt(3)
    solution: 'The largest perfect-square factor of 108 is 36: 108 = 36 × 3. Use the product rule: √108 = √(36 × 3) = √36 × √3. √36 = 6. Multiply 2 by 6 to give 12. The answer is 12√3. 3 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: Write √37 in simplest form, leaving it unchanged if it is already simplified.
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(37)
    solution: 37 has no square factor greater than 1. √37 is already in its simplest form.
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
  - prompt: A square has area 200 cm². Write its exact side length in simplest surd form (in cm).
    answer_type: surd
    required_form: simplified_surd
    answer: 10sqrt(2)
    solution: 'The largest perfect-square factor of 200 is 100: 200 = 100 × 2. Use the product rule: √200 = √(100 × 2) = √100 × √2. √100 = 10. Extract 10 from the radical. The answer is 10√2. 2 has no square factor greater than 1.'
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2). Give a whole number if the root is rational.
challenge:
  prompt: N is a whole number from 50 to 250 inclusive. When √N is simplified fully, it has the form a√3, where a is a positive whole number. Find the smallest possible N, the greatest possible N, the total number of possible N values and the greatest possible a.
  answer_type: multi_part
  parts:
  - label: Smallest N
    answer_type: integer
    answer: '75'
    decimal_places: 0
  - label: Greatest N
    answer_type: integer
    answer: '243'
    decimal_places: 0
  - label: Number of possible values
    answer_type: integer
    answer: '5'
    decimal_places: 0
  - label: Greatest a
    answer_type: integer
    answer: '9'
    decimal_places: 0
  solution: If √N = a√3, square both sides to obtain N = 3a². For the given interval, 3 × 4² = 48 is too small and 3 × 10² = 300 is too large. The possible a values are 5, 6, 7, 8 and 9. Their N values are 75, 108, 147, 192 and 243. There are 5 values, with smallest N = 75, greatest N = 243 and greatest a = 9. Because 3 is square-free, each a√3 is fully simplified.
related:
- kind: Prerequisite
  title: Recognising Irrational Roots
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--recognising-irrational-roots
  description: Recognise rational roots and exact irrational values.
- kind: Prerequisite
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Recall perfect-square factors and square roots.
- kind: Related skill
  title: Writing Exact Values in Simplest Surd Form
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--writing-exact-values-in-simplest-surd-form
  description: Use fully simplified radicals in exact answers.
- kind: Related skill
  title: Using Exact Trigonometric Values in Calculations
  skill_id: skill-geometry-and-measures--pythagoras-and-trigonometry--exact-trigonometric-values--using-exact-trigonometric-values-in-calculations
  description: Simplify surds in exact trigonometric calculations.
- kind: Next skill
  title: Collecting Like Surds
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--collecting-like-surds
  description: Combine coefficients of matching simplified radicals.
---
<style>
.ss-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.2}
.ss-card,.ss-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.ss-card{background:white}.ss-builder{background:#eef3f4;margin:12px 0}
.ss-card h4,.ss-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ss-small{font-size:.88rem;color:#526877}
.ss-eq{font-size:clamp(1.1rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.ss-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.ss-rule .ss-eq{margin:6px 0;font-size:clamp(1.25rem,3.5vw,1.75rem)}
.ss-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ss-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ss-field select,.ss-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ss-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ss-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ss-btn:disabled{opacity:.5;cursor:not-allowed}
.ss-btn:focus-visible,.ss-field input:focus-visible,.ss-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ss-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.ss-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.ss-metric{padding:10px 6px;text-align:center;background:white;border:1px solid #d5e0e8;border-radius:8px;min-width:0}
.ss-metric span{display:block;font-size:.85rem;font-weight:700;color:#526877;margin:4px 0}
.ss-metric strong{display:block;font-size:clamp(1.05rem,3vw,1.5rem);color:#23445e;line-height:1.5;overflow-wrap:anywhere}
.ss-status{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:8px;padding:10px;margin:10px 0;color:#075d55;font-weight:700;overflow-wrap:anywhere}
.ss-status[data-state=retry]{background:#fff8e9;border-color:#e6c58a;color:#795617}
.ss-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.ss-history{padding-left:1.6rem;margin:8px 0;color:#23445e}
.ss-history:empty{display:none}
.ss-history li{padding:5px;overflow-wrap:anywhere}
.ss-model{background:#fff;border:1px solid #d5e0e8;border-radius:10px;padding:12px;margin:10px 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:center}
.ss-square-area{position:relative;max-width:210px;margin:auto;width:100%;text-align:center}
.ss-grid{width:100%;aspect-ratio:1;background-color:#b6e2d8;border:2px solid #087b70;background-image:linear-gradient(to right,#087b70 1px,transparent 1px),linear-gradient(to bottom,#087b70 1px,transparent 1px);background-size:50% 50%;display:grid;place-items:center}
.ss-grid-label{padding:3px 6px;border-radius:4px;background:#f3faf8e8;border:1px solid #a8d7ce;font-weight:700;color:#075d55;font-size:.85rem}
.ss-length{text-align:center;font-weight:750;color:#075d55;padding-top:5px;overflow-wrap:anywhere}
.ss-factors{display:grid;gap:7px}
.ss-factors .ss-metric{background:#f7fafb}
.ss-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.05rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.6;overflow-wrap:anywhere}
.ss-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.ss-question{text-align:center;font-size:clamp(1.4rem,4vw,2rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0;overflow-wrap:anywhere}
.ss-answer{display:flex;align-items:end;gap:8px;flex:1 1 260px;min-width:0}
.ss-answer .ss-field{flex:1 1 100px}
.ss-root-symbol{color:#23445e;font-weight:800;font-size:1.6rem;padding-bottom:6px}
.ss-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ss-feedback[data-state=correct]{color:#075d55}.ss-feedback[data-state=retry]{color:#a63b25}
.ss-square-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:6px;margin:10px 0}
.ss-square-fact{background:#f7fafb;border:1px solid #d5e0e8;border-radius:7px;text-align:center;padding:7px 4px;font-variant-numeric:tabular-nums;font-size:.9rem;color:#23445e}
.ss-square-fact strong{display:block;color:#075d55;font-size:1.14rem}
.ss-builder [hidden]{display:none!important}
@media(max-width:620px){.ss-layout,.ss-model{grid-template-columns:1fr}.ss-square-area{max-width:170px}}
@media(max-width:440px){.ss-builder,.ss-card{padding:10px}.ss-btn{font-size:.86rem}}
@media print{.ss-controls,.ss-feedback{display:none!important}}
</style>
<div class="knowledge-text">
<h3>What does it mean to simplify a surd?</h3>
<p>A surd gives an exact irrational root. We can often rewrite a square root in the form a√b, where a is a positive whole number and b is a positive whole number with no perfect-square factor greater than 1. Such a radicand is called <strong>square-free</strong>. If b = 1, write the answer as a whole number.</p>
<div class="ss-rule"><p class="ss-eq"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of a  times  b"><msqrt><mrow><mi>a</mi><mo>×</mo><mi>b</mi></mrow></msqrt></math> = <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of a"><msqrt><mi>a</mi></msqrt></math> × <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of b"><msqrt><mi>b</mi></msqrt></math></p><p>For non-negative a and b, the square root of a product equals the product of the square roots.</p><p class="ss-eq"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4  times  5"><msqrt><mrow><mn>4</mn><mo>×</mo><mn>5</mn></mrow></msqrt></math> = <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4"><msqrt><mn>4</mn></msqrt></math> × <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math> = 2<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math></p></div>
<h3>Recall useful perfect-square factors</h3>
<p>Look for a perfect square that divides the radicand exactly. A factor must multiply by its partner to produce the original number.</p><div class="ss-square-facts"><div class="ss-square-fact">2²<strong>4</strong></div><div class="ss-square-fact">3²<strong>9</strong></div><div class="ss-square-fact">4²<strong>16</strong></div><div class="ss-square-fact">5²<strong>25</strong></div><div class="ss-square-fact">6²<strong>36</strong></div><div class="ss-square-fact">7²<strong>49</strong></div><div class="ss-square-fact">8²<strong>64</strong></div><div class="ss-square-fact">9²<strong>81</strong></div><div class="ss-square-fact">10²<strong>100</strong></div><div class="ss-square-fact">11²<strong>121</strong></div><div class="ss-square-fact">12²<strong>144</strong></div><div class="ss-square-fact">13²<strong>169</strong></div><div class="ss-square-fact">14²<strong>196</strong></div><div class="ss-square-fact">15²<strong>225</strong></div></div>
<h3>Choose a factor pair, extract and check</h3>
<div class="ss-layout"><div class="ss-card"><h4>Simplify in one extraction</h4><p class="ss-eq"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math> = <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 36  times  2"><msqrt><mrow><mn>36</mn><mo>×</mo><mn>2</mn></mrow></msqrt></math></p><p class="ss-eq">= <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 36"><msqrt><mn>36</mn></msqrt></math> × <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> = 6<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></p><p>36 is the largest square factor. The remaining 2 is square-free.</p></div><div class="ss-card"><h4>Simplify in stages</h4><p class="ss-eq"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math> = <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4  times  18"><msqrt><mrow><mn>4</mn><mo>×</mo><mn>18</mn></mrow></msqrt></math> = 2<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 18"><msqrt><mn>18</mn></msqrt></math></p><p class="ss-eq">= 2 × <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 9  times  2"><msqrt><mrow><mn>9</mn><mo>×</mo><mn>2</mn></mrow></msqrt></math> = 6<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></p><p>4 is a valid square factor. After extracting it, 18 still has square factor 9. Continue until fully simplified.</p></div></div>
<p>Both routes produce the same exact value. Choosing the largest square factor first is efficient, but using smaller square factors is also correct if you keep simplifying.</p>
<div class="ss-builder"><h4>Interactive square-factor explorer</h4><p>Choose a surd, select a square factor and extract it. You can use smaller factors in stages or the largest square factor to simplify in one extraction.</p>
<div class="ss-controls"><label class="ss-field" for="ss-preset">Example<select id="ss-preset"><option value="0" selected>√72</option><option value="1">√48</option><option value="2">√180</option><option value="3">√200</option><option value="4">√225 (whole-number result)</option><option value="5">√47 (already simplified)</option><option value="6">3√24</option><option value="7">2√108</option><option value="custom">Custom surd</option></select></label></div>
<form id="ss-custom-form" novalidate><div class="ss-controls"><label class="ss-field" for="ss-coeff">Outside coefficient<input id="ss-coeff" value="1" type="text" inputmode="numeric" maxlength="2"></label><label class="ss-field" for="ss-radicand">Radicand<input id="ss-radicand" value="72" type="text" inputmode="numeric" maxlength="5"></label><button type="submit" class="ss-btn">Apply values</button></div></form><p class="ss-small">Use a whole-number coefficient from 1 to 20 and a whole-number radicand from 1 to 10,000.</p><p class="ss-error" id="ss-error" role="status"></p>
<div class="ss-metrics"><div class="ss-metric"><span>Original expression</span><strong id="ss-initial"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math></strong></div><div class="ss-metric"><span>Current expression</span><strong id="ss-current"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math></strong></div></div>
<p class="ss-small" id="ss-factor-info">Available perfect-square factors: 4, 9, 36.</p>
<div id="ss-options"><div class="ss-controls"><label class="ss-field" for="ss-factor">Choose a square-factor pair<select id="ss-factor"><option value="2">4 × 18 = 72</option><option value="3">9 × 8 = 72</option><option value="6">36 × 2 = 72</option></select></label></div></div>
<div class="ss-model" id="ss-diagram"><div class="ss-square-area"><div class="ss-grid" id="ss-grid" role="img" aria-label="2 by 2 equal square pieces, each of area 18 square units, total area 72"><span class="ss-grid-label" id="ss-grid-text">2 × 2 pieces</span></div><p class="ss-length">Side length: <span id="ss-length">2 × <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 18"><msqrt><mn>18</mn></msqrt></math></span></p></div><div class="ss-factors"><div class="ss-metric"><span>Perfect-square factor (number of equal square pieces)</span><strong id="ss-square">4</strong></div><div class="ss-metric"><span>Remaining factor (area of each piece)</span><strong id="ss-remainder">18</strong></div><p class="ss-small">The diagram represents the radicand only. If there is already a coefficient outside the root, multiply it by the extracted square root.</p></div></div>
<p class="ss-equation" id="ss-preview"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math> = <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4  times  18"><msqrt><mrow><mn>4</mn><mo>×</mo><mn>18</mn></mrow></msqrt></math> = 2<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 18"><msqrt><mn>18</mn></msqrt></math></p>
<div class="ss-controls"><button type="button" class="ss-btn" id="ss-extract">Extract selected square factor</button><button type="button" class="ss-btn secondary" id="ss-largest">Use largest square factor</button><button type="button" class="ss-btn secondary" id="ss-undo" disabled>Undo extraction</button><button type="button" class="ss-btn secondary" id="ss-reset-steps" disabled>Reset steps</button></div>
<ol class="ss-history" id="ss-history" aria-live="polite"></ol><p class="ss-status" data-state="retry" id="ss-status" role="status">The radicand still has a square factor greater than 1. Choose one to extract.</p></div>
<h3>What if a coefficient is already outside?</h3>
<p>When there is a coefficient outside the square root, multiply it by the square root you extract from the radicand. Do not put the existing coefficient inside the radical.</p>
<div class="ss-rule"><p class="ss-eq">3<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 24"><msqrt><mn>24</mn></msqrt></math> = 3 × <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4  times  6"><msqrt><mrow><mn>4</mn><mo>×</mo><mn>6</mn></mrow></msqrt></math> = 3 × 2<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 6"><msqrt><mn>6</mn></msqrt></math> = 6<math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 6"><msqrt><mn>6</mn></msqrt></math></p><p>6 has no square factor greater than 1, so the answer is fully simplified.</p></div>
<h3>Know when to stop</h3>
<div class="ss-layout"><div class="ss-card"><h4>Already simplified</h4><p class="ss-eq"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 37"><msqrt><mn>37</mn></msqrt></math></p><p>37 is square-free. There is no square factor to extract.</p></div><div class="ss-card"><h4>Whole-number result</h4><p class="ss-eq"><math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 81"><msqrt><mn>81</mn></msqrt></math> = <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 81  times  1"><msqrt><mrow><mn>81</mn><mo>×</mo><mn>1</mn></mrow></msqrt></math> = 9</p><p>The remaining root is √1 = 1, so write simply 9. A perfect-square root is rational, not a surd.</p></div></div>
<p>Only the product rule is used here. For example, <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4  times  9"><msqrt><mrow><mn>4</mn><mo>×</mo><mn>9</mn></mrow></msqrt></math> = <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4"><msqrt><mn>4</mn></msqrt></math> × <math class="ss-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 9"><msqrt><mn>9</mn></msqrt></math>, but the analogous rule for addition does not hold: √13 is not equal to 5.</p>
<h3>Practise simplifying</h3>
<div class="ss-builder"><div class="ss-controls"><label class="ss-field" for="ss-mode">Question type<select id="ss-mode"><option value="basic">Extract a square factor</option><option value="larger">Larger radicands</option><option value="coefficient">Existing outside coefficient</option><option value="mixed-form">Already simplified or whole number</option><option value="mixed" selected>Mixed practice</option></select></label><button class="ss-btn secondary" type="button" id="ss-reset">Reset practice</button></div>
<div class="ss-recall"><p class="ss-small" id="ss-round">Question 1</p><p>Simplify fully to the form a√b.</p><div class="ss-question" id="ss-question" aria-live="polite"></div>
<form id="ss-answer-form" novalidate><div class="ss-controls"><div class="ss-answer"><label class="ss-field" for="ss-answer-c">Outside coefficient (a)<input id="ss-answer-c" type="text" inputmode="numeric" maxlength="7" autocomplete="off"></label><span class="ss-root-symbol" aria-hidden="true">√</span><label class="ss-field" for="ss-answer-n">Radicand (b)<input id="ss-answer-n" type="text" inputmode="numeric" maxlength="7" autocomplete="off"></label></div><button type="submit" class="ss-btn" id="ss-check">Check answer</button></div></form><p class="ss-small">For a whole-number answer enter that number as a and enter 1 as b. If the coefficient is 1, enter 1 in the first box.</p>
<p class="ss-feedback" id="ss-feedback" role="status"></p><div class="ss-controls"><button class="ss-btn secondary" type="button" id="ss-reveal">Reveal answer</button><button class="ss-btn" type="button" id="ss-next" disabled>Next question</button></div><p class="ss-small" id="ss-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="ss-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> extracting a factor instead of its square root; not checking for additional square factors; adding instead of multiplying an existing coefficient; assuming the square root distributes over addition; and replacing an exact surd with a rounded decimal.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall square numbers, square roots and the difference between rational and irrational roots.</p></div>
</div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function integer(raw,min,max){const s=String(raw??'').trim();if(!/^\d+$/.test(s)||s.length>10)throw Error('Enter a positive whole number.');const n=Number(s);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error('Enter a whole number from '+min+' to '+max+'.');return n;}
function factors(n){const out=[];for(let k=2;k*k<=n;k++)if(n%(k*k)===0)out.push({k,square:k*k,b:n/(k*k)});return out;}
function simplify(c,n){const fs=factors(n),last=fs[fs.length-1];return last?{c:c*last.k,n:last.b}:{c,n};}
function original(c,n){return (c===1?'':String(c))+'√'+n;}
function expression(c,n){return n===1?String(c):c===1?'√'+n:c+'√'+n;}
function splitStep(c,n,k){if(!Number.isInteger(k)||k<2||n%(k*k)!==0)throw Error('Choose a square factor of the radicand.');return {c:c*k,n:n/(k*k)};}
function explanation(c,n){
 const sol=simplify(c,n),fs=factors(n),largest=fs[fs.length-1];if(!largest)return n===1?original(c,n)+' = '+c+'. Write the whole number without a radical.':expression(c,n)+' is already in simplest form: the radicand has no square factor greater than 1.';
 return n+' = '+largest.square+' × '+largest.b+'. Extract √'+largest.square+' = '+largest.k+(c===1?'.':', then multiply the outside coefficient by '+largest.k+'.')+' The simplified result is '+expression(sol.c,sol.n)+'.'+(sol.n===1?' Write the whole number, not a root of 1.':' The remaining radicand '+sol.n+' is square-free.');
}
const presets=[[1,72],[1,48],[1,180],[1,200],[1,225],[1,47],[3,24],[2,108]];
function questions(mode){
 const all=[],banks=[
 ['basic',[[1,8],[1,12],[1,18],[1,20],[1,27],[1,28],[1,32],[1,45],[1,48],[1,50],[1,63],[1,75]]],
 ['larger',[[1,72],[1,98],[1,108],[1,112],[1,147],[1,180],[1,192],[1,200],[1,242],[1,288],[1,300],[1,432]]],
 ['coefficient',[[2,8],[3,12],[5,18],[2,20],[4,27],[3,28],[2,32],[5,45],[3,48],[4,50],[2,63],[3,75]]],
 ['mixed-form',[[1,2],[1,7],[1,13],[1,42],[2,17],[3,35],[1,25],[1,121],[2,49],[5,4],[1,1],[1,500]]]
 ];
 for(const [group,rows] of banks)for(const [c,n] of rows){all.push({id:group+all.length,group,c,n,answer:simplify(c,n),explain:explanation(c,n)});}
 return mode==='mixed'?all:all.filter(q=>q.group===mode);
}
function grade(q,cRaw,nRaw){
 if(!String(cRaw??'').trim()||!String(nRaw??'').trim())return {state:'empty',message:'Enter both boxes. For a whole-number answer, use radicand 1.'};
 let c,n;try{c=integer(cRaw,1,1000000);n=integer(nRaw,1,1000000);}catch(e){return {state:'retry',message:e.message};}
 const exact=BigInt(c)**2n*BigInt(n)===BigInt(q.c)**2n*BigInt(q.n);
 if(exact&&factors(n).length===0)return {state:'correct',message:'Correct! '+q.explain};
 if(exact)return {state:'retry',message:'Your expression has the correct value, but '+n+' still has a square factor greater than 1. Extract it and try again.'};
 return {state:'retry',message:'Not quite. Find a perfect-square factor of '+q.n+', take its square root, and multiply any outside coefficient. Check that the simplified expression has the original value.'};
}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={integer,factors,simplify,splitStep,expression,explanation,questions,grade,presets};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function mn(tag,text){const node=document.createElementNS(NS,tag);if(text!==undefined)node.textContent=text;return node;}
function atom(s){
 if(s.includes('×')){const r=mn('mrow');for(const [i,part] of s.split('×').entries()){if(i)r.append(mn('mo','×'));r.append(atom(part.trim()));}return r;}
 if(s.includes('/')){const [a,b]=s.split('/');const f=mn('mfrac');f.append(atom(a),atom(b));return f;}
 return mn(/^[a-z]$/.test(s)?'mi':'mn',s);
}
const tokenRE=/√\(\s*((?:\d+|[a-z])(?:\s*×\s*(?:\d+|[a-z]))+)\s*\)|√(\d+|[a-z])|(?<![\w\d])(\d+\/\d+)(?![\w\d])/g;
function mathToken(rad,fraction){
 const math=mn('math');math.classList.add('ss-math');math.setAttribute('aria-label',rad!==undefined?'square root of '+rad.replace(/×/g,' times '):fraction.replace('/',' over '));
 if(rad!==undefined){const root=mn('msqrt');root.append(atom(rad));math.append(root);}else math.append(atom(fraction));
 return math;
}
function appendExpression(parent,s){
 parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const match of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,match.index)),mathToken(match[1]??match[2],match[3]));cursor=match.index+match[0].length;}
 parent.append(document.createTextNode(s.slice(cursor)));
}
function upgrade(root){
 if(!document.createTreeWalker||!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√\/]/.test(t.nodeValue))nodes.push(t);}
 for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=el('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}
}
function setup(){
 const by=id=>document.getElementById('ss-'+id),preset=by('preset');if(!preset)return;
 const radicand=by('radicand'),coeff=by('coeff'),error=by('error'),factor=by('factor'),extract=by('extract'),largestButton=by('largest'),undo=by('undo'),resetSteps=by('reset-steps'),status=by('status'),history=by('history'),diagram=by('diagram'),preview=by('preview'),grid=by('grid'),sq=by('square'),rem=by('remainder'),length=by('length'),initial=by('initial'),current=by('current'),options=by('options'),factorInfo=by('factor-info');
 let start,steps=[],state;
 function drawPreview(){
  const fs=factors(state.n),chosen=fs.find(f=>f.k===Number(factor.value));
  if(!chosen){diagram.hidden=true;preview.textContent='No more square factors greater than 1.';return;}
  diagram.hidden=false;
  sq.textContent=String(chosen.square);rem.textContent=String(chosen.b);
  appendExpression(length,chosen.k+' × √'+chosen.b);
  grid.style.backgroundSize=(100/chosen.k)+'% '+(100/chosen.k)+'%';
  grid.setAttribute('aria-label',chosen.k+' by '+chosen.k+' equal square pieces, each of area '+chosen.b+' square units, total area '+state.n);
  by('grid-text').textContent=chosen.k+' × '+chosen.k+' pieces';
  const result=splitStep(state.c,state.n,chosen.k);
  const split=(state.c===1?'':state.c+' × ')+'√('+chosen.square+' × '+chosen.b+')';
  appendExpression(preview,expression(state.c,state.n)+' = '+split+' = '+expression(result.c,result.n));
 }
 function render(){
  const fs=factors(state.n);
  appendExpression(initial,original(start.c,start.n));appendExpression(current,expression(state.c,state.n));
  factor.replaceChildren();for(const f of fs){const o=el('option','',f.square+' × '+f.b+' = '+state.n);o.value=String(f.k);factor.append(o);}
  options.hidden=fs.length===0;extract.disabled=largestButton.disabled=fs.length===0;undo.disabled=steps.length===0;resetSteps.disabled=steps.length===0;
  if(fs.length){factor.value=String(fs[0].k);factorInfo.textContent='Available perfect-square factors: '+fs.map(f=>f.square).join(', ')+'.';status.dataset.state='retry';status.textContent='The radicand still has a square factor greater than 1. Choose one to extract.';}else{
   factorInfo.textContent='No square factor greater than 1 remains.';status.dataset.state='correct';status.textContent=state.n===1?'Fully simplified: the exact answer is a whole number.':'Fully simplified: the remaining radicand is square-free.';
  }
  history.replaceChildren();for(const item of steps){const line=el('li','');appendExpression(line,expression(item.before.c,item.before.n)+' = '+(item.before.c===1?'':item.before.c+' × ')+'√('+item.k*item.k+' × '+item.after.n+') = '+expression(item.after.c,item.after.n));history.append(line);}
  drawPreview();
 }
 function load(c,n){start={c,n};state={c,n};steps=[];coeff.value=String(c);radicand.value=String(n);error.textContent='';render();}
 function apply(k){const before={...state},after=splitStep(state.c,state.n,k);steps.push({before,after,k});state=after;render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(...presets[Number(preset.value)]);});
 for(const x of [radicand,coeff])x.addEventListener('input',()=>{preset.value='custom';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{load(integer(coeff.value,1,20),integer(radicand.value,1,10000));preset.value='custom';}catch(e){error.textContent=e.message;}});
 factor.addEventListener('change',drawPreview);
 extract.addEventListener('click',()=>{if(!extract.disabled)apply(Number(factor.value));});
 largestButton.addEventListener('click',()=>{const fs=factors(state.n);if(fs.length)apply(fs[fs.length-1].k);});
 undo.addEventListener('click',()=>{if(steps.length){state=steps.pop().before;render();}});
 resetSteps.addEventListener('click',()=>{state={...start};steps=[];render();});
 load(...presets[0]);
 const mode=by('mode'),question=by('question'),round=by('round'),fa=by('answer-c'),fb=by('answer-n'),check=by('check'),feedback=by('feedback'),reveal=by('reveal'),next=by('next'),score=by('score');
 let pool=[],i=0,item,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){appendExpression(feedback,message);feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){fa.disabled=fb.disabled=check.disabled=reveal.disabled=on;}
 function nextItem(){item=pool[i];appendExpression(question,original(item.c,item.n));fa.value=fb.value='';attempted=finished=false;next.disabled=true;freeze(false);say('');update();}
 function startTrainer(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(item,fa.value,fb.value);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 for(const x of [fa,fb])x.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;fa.value=String(item.answer.c);fb.value=String(item.answer.n);say(item.explain);freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',startTrainer);by('reset').addEventListener('click',startTrainer);startTrainer();upgrade(document.querySelector('main')||document.body);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
