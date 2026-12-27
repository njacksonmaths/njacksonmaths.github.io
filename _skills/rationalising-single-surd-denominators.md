---
layout: skill
title: Rationalising Single-Surd Denominators
skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-single-surd-denominators
objective: Multiply the numerator and denominator of a fraction by a matching radical to remove a single surd from the denominator while preserving its exact value.
hero:
  left: 1/√3
  right: √3/3
  caption: Multiply top and bottom by the same radical.
video_id: ''
video_title: Rationalising single-surd denominators
video_plan:
- Explain why a rationalised fraction has a rational denominator, even if the numerator contains a surd.
- Recall that multiplying by the same non-zero quantity over itself is multiplying by 1.
- Rationalise unit fractions by multiplying both numerator and denominator by the matching radical.
- Retain a numerical coefficient in a surd denominator and multiply the numerators and denominators separately.
- Rationalise when the numerator already contains a surd, using the radical product rule.
- Check that the denominator is rational and simplify straightforward numerical factors and radical products.
examples:
- heading: Rationalise a unit fraction
  prompt: Rationalise the denominator of 1/√3.
  steps:
  - 'Multiply numerator and denominator by √3: 1/√3 × √3/√3.'
  - The numerator becomes √3; the denominator is √3 × √3 = 3.
  - Write the equivalent fraction with a rational denominator.
  answer: √3/3
  note: Multiplying by √3/√3 is multiplying by 1, so the value is unchanged.
- heading: Rationalise a non-unit numerator
  prompt: Rationalise the denominator of 5/√7.
  steps:
  - Multiply by √7/√7.
  - 'Multiply the numerator: 5 × √7 = 5√7.'
  - 'Multiply the denominator: √7 × √7 = 7.'
  answer: 5√7/7
  note: Multiply both parts of the fraction by the same radical.
- heading: Keep the denominator coefficient
  prompt: Rationalise the denominator of 3/2√5.
  steps:
  - The denominator is 2√5, but the radical to multiply by is √5.
  - 3/2√5 × √5/√5 = (3 × √5)/(2√5 × √5).
  - The denominator becomes 2 × 5 = 10, and the numerator is 3√5.
  answer: 3√5/10
  note: The coefficient 2 remains as a factor of the rational denominator.
- heading: A surd in the numerator
  prompt: Rationalise the denominator of √2/√5.
  steps:
  - Multiply by √5/√5.
  - 'Use the product rule: √2 × √5 = √10.'
  - The denominator becomes √5 × √5 = 5.
  answer: √10/5
  note: The result is in simplest surd form and the denominator is rational.
diagnostic:
- prompt: Which multiplier rationalises 1/√7 without changing its value?
  options:
  - text: √7/√7
    correct: true
    feedback: Correct. This equals 1 and makes the denominator 7.
  - text: 1/√7
    correct: false
    feedback: This changes the value and does not multiply the numerator by the same radical.
  - text: 7/7
    correct: false
    feedback: This equals 1, but the denominator would still contain √7.
  - text: √7/1
    correct: false
    feedback: This multiplier does not equal 1, so it changes the value.
- prompt: Rationalise 3/2√3.
  options:
  - text: 3√3/3
    correct: false
    feedback: The coefficient 2 in the denominator must not disappear.
  - text: 3/6
    correct: false
    feedback: The numerator must also be multiplied by √3.
  - text: √3/3
    correct: false
    feedback: This is not equivalent to 3 over 2√3.
  - text: √3/2
    correct: true
    feedback: Correct. Multiply by √3/√3 to obtain 3√3/6, then cancel 3.
- prompt: Which fraction has a rational denominator?
  options:
  - text: 1/√2
    correct: false
    feedback: The denominator contains an irrational root.
  - text: √3/√5
    correct: false
    feedback: The denominator still contains √5.
  - text: √7/7
    correct: true
    feedback: Correct. The denominator is the whole number 7.
  - text: 3/2√3
    correct: false
    feedback: The denominator is an irrational surd term.
practice:
- heading: Rationalise unit and non-unit fractions
  items:
  - prompt: Rationalise 1/√5.
    solution: 'Multiply by √5/√5: the numerator is √5 and the denominator is 5.'
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(5)/5
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise 1/√11.
    solution: 'Multiply by √11/√11: the numerator is √11 and the denominator is 11.'
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(11)/11
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise 3/√2.
    solution: 3/√2 × √2/√2 = 3√2/2.
    answer_type: surd
    required_form: simplified_surd
    answer: 3sqrt(2)/2
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise 4/√7.
    solution: Multiply top and bottom by √7 to obtain 4√7/7.
    answer_type: surd
    required_form: simplified_surd
    answer: 4sqrt(7)/7
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
- heading: Denominators containing a numerical coefficient
  items:
  - prompt: Rationalise 1/3√2.
    solution: 'Multiply by √2/√2: numerator √2, denominator 3√2 × √2 = 6.'
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(2)/6
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise 5/2√3.
    solution: 'Multiply by √3/√3: numerator 5√3, denominator 2 × 3 = 6.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(3)/6
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise 3/4√7.
    solution: 'Multiply by √7/√7: numerator 3√7, denominator 4 × 7 = 28.'
    answer_type: surd
    required_form: simplified_surd
    answer: 3sqrt(7)/28
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise 4/2√5 and simplify.
    solution: Multiply by √5/√5 to get 4√5/10. Cancel the common numerical factor of 2 to give 2√5/5.
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(5)/5
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
- heading: Radical numerators and exact values
  items:
  - prompt: Rationalise √3/√7.
    solution: 'Multiply by √7/√7: √3 × √7 = √21 and √7 × √7 = 7.'
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(21)/7
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise 2√3/√5.
    solution: Multiply by √5/√5 to obtain 2√15/5.
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(15)/5
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise √5/2√3.
    solution: 'Multiply by √3/√3: numerator √15, denominator 2 × 3 = 6.'
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(15)/6
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
  - prompt: Rationalise √6/√2 and simplify.
    solution: Multiply by √2/√2 to obtain √12/2 = 2√3/2 = √3.
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the exact answer with a rational denominator.
challenge:
  prompt: Each of p, n and k is a positive whole number. Find (a) p if p/√7 = 3√7, (b) n if 2/√n = √n/3, and (c) k if 3/(k × √5) = √5/15. Use rationalising or equivalent exact calculations.
  answer_type: multi_part
  parts:
  - label: a) p
    answer_type: integer
    answer: '21'
    decimal_places: 0
  - label: b) n
    answer_type: integer
    answer: '6'
    decimal_places: 0
  - label: c) k
    answer_type: integer
    answer: '9'
    decimal_places: 0
  solution: '(a) Multiply by √7: p = 3√7 × √7 = 21. (b) Multiply by √n: 2 = n/3, so n = 6. (c) Rationalise 3/(k × √5) by multiplying top and bottom by √5: 3√5/(5 × k). The coefficients must match: 3/(5 × k) = 1/15. Therefore 45 = 5k, so k = 9.'
related:
- kind: Prerequisite
  title: Multiplying and Dividing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--multiplying-and-dividing-surds
  description: Use √n × √n = n and simplify radical products.
- kind: Prerequisite
  title: Dividing Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--dividing-fractions
  description: Work accurately with exact quotients of fractions.
- kind: Related skill
  title: Writing Exact Values in Simplest Surd Form
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--writing-exact-values-in-simplest-surd-form
  description: Express the numerator exactly with a square-free radical.
- kind: Related skill
  title: Rationalising Binomial Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-binomial-denominators
  description: Use a conjugate when the denominator has two terms.
- kind: Next skill
  title: Simplifying After Rationalising
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--simplifying-after-rationalising
  description: Extract square factors and cancel numerical factors after rationalising.
---
<style>
.rsd-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
.rsd-card,.rsd-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.rsd-card{background:white}.rsd-builder{background:#eef3f4;margin:12px 0}
.rsd-card h4,.rsd-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rsd-small{font-size:.88rem;color:#526877}
.rsd-eq{font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.rsd-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.rsd-rule .rsd-eq{margin:6px 0;font-size:clamp(1.15rem,3.5vw,1.65rem)}
.rsd-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.rsd-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.rsd-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.rsd-field select,.rsd-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.rsd-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rsd-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rsd-btn:disabled{opacity:.5;cursor:not-allowed}
.rsd-btn:focus-visible,.rsd-field input:focus-visible,.rsd-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.rsd-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.rsd-term-input{display:flex;align-items:end;gap:7px;min-width:0}
.rsd-term-input .rsd-field{flex:1 1 65px}
.rsd-root-symbol{font-size:1.5rem;font-weight:750;color:#23445e;padding-bottom:6px}
.rsd-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere}
.rsd-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.rsd-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.rsd-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.75rem);font-weight:800;color:#23445e;line-height:1.85;padding:8px 0;overflow-wrap:anywhere}
.rsd-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.rsd-feedback[data-state=correct]{color:#075d55}.rsd-feedback[data-state=retry]{color:#a63b25}
.rsd-builder [hidden]{display:none!important}
.rsd-panel{margin-top:14px}
.rsd-grid-wrap{margin:12px 0;overflow-x:auto;max-width:100%;border:1px solid #c6dce0;border-radius:10px;background:white}
.rsd-grid{width:100%;border-collapse:collapse;table-layout:fixed;min-width:300px;text-align:center}
.rsd-grid th,.rsd-grid td{padding:10px 8px;vertical-align:middle;border:1px solid #d5e0e8;overflow-wrap:normal}
.rsd-grid th{background:#eaf4ff;color:#245e90;font-weight:800;font-size:clamp(.95rem,2.6vw,1.3rem)}
.rsd-grid th:first-child{width:24%}.rsd-grid .rsd-left-head{background:#e4f4ef;color:#075d55}
.rsd-grid td{font-size:1rem}
.rsd-square{background:#edf8f5;color:#075d55}
.rsd-cross{background:#fff6e5;color:#78501a}
.rsd-cross.cancelled{background:#f5f1e9}
.rsd-cross.cancelled .rsd-cell-result{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:#9a5b18}
.rsd-cancel-label{display:block;font-size:.72rem;line-height:1.25;color:#78501a;font-weight:700;margin-top:5px}
.rsd-cell-equation{display:block;font-size:.91rem;line-height:1.7;word-break:normal}
.rsd-cell-result{display:block;font-size:clamp(1.08rem,3vw,1.4rem);font-weight:800;margin-top:4px;line-height:1.6}
.rsd-grid-caption{font-size:.88rem;color:#526877;text-align:left;padding:8px 10px;background:#fff;caption-side:top}
.rsd-cancel-box{border:1px solid #e6c58a;background:#fff8e9;color:#795617}
.rsd-cancel-box .rsd-eq{color:#795617}
.rsd-pair{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750}
.rsd-pair .cancel{border:1px solid #e6c58a;background:#fff8e9;border-radius:8px;padding:4px 12px;color:#795617;text-decoration:line-through;text-decoration-color:#9a5b18}
@media(max-width:620px){.rsd-layout{grid-template-columns:1fr}}
@media(max-width:440px){.rsd-builder,.rsd-card{padding:10px}.rsd-btn{font-size:.86rem}.rsd-grid th,.rsd-grid td{padding:7px 4px}.rsd-cell-equation{font-size:.86rem}}
@media print{.rsd-controls,.rsd-feedback{display:none!important}}
.rsd-balance{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center;padding:14px 6px;border:1px solid #c6dce0;background:#fff;border-radius:10px;font-size:clamp(1.3rem,3.8vw,1.9rem);font-weight:750;color:#23445e}
.rsd-factor{background:#fff8e9;color:#795617;padding:6px 9px;border:1px solid #e6c58a;border-radius:8px}
.rsd-numerator{background:#eaf4ff;border-color:#aacbea;color:#245e90}
.rsd-numerator .rsd-eq,.rsd-numerator h4{color:#245e90}
.rsd-denominator{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}
.rsd-denominator h4{color:#075d55}
.rsd-state{font-size:.8rem;font-weight:750;padding:5px 9px;border-radius:7px;display:inline-block;background:#e4f4ef;color:#075d55;border:1px solid #b9dbd2}
.rsd-valid{font-weight:700;color:#075d55}
.rsd-rule .rsd-eq,.rsd-question,.rsd-equation{line-height:2}
.rsd-math{font-size:1.15em}
</style>
<div class="knowledge-text">
<h3>What does rationalising mean?</h3>
<p>Rationalising the denominator means rewriting a fraction so its denominator is a rational number, without changing the exact value of the fraction. A surd can still appear in the numerator.</p>
<div class="rsd-layout"><div class="rsd-card"><h4>Before rationalising</h4><p class="rsd-eq"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over  square root of 3"><mfrac><mn>1</mn><mrow><msqrt><mn>3</mn></msqrt></mrow></mfrac></math></p><p>The denominator is irrational.</p></div><div class="rsd-card rsd-denominator"><h4>After rationalising</h4><p class="rsd-eq"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over 3"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mn>3</mn></mfrac></math></p><span class="rsd-state">Rational denominator</span><p>3 is rational. The fraction has the same exact value.</p></div></div>
<h3>Multiply by a fraction equal to 1</h3>
<p>For a denominator containing a single radical, multiply the numerator and denominator by that same radical. Because the radical is non-zero, the multiplier is equal to 1.</p>
<div class="rsd-balance"><span><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over  square root of 3"><mfrac><mn>1</mn><mrow><msqrt><mn>3</mn></msqrt></mrow></mfrac></math></span><span>×</span><span class="rsd-factor"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over  square root of 3"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mrow><msqrt><mn>3</mn></msqrt></mrow></mfrac></math></span><span>=</span><span><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over 3"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mn>3</mn></mfrac></math></span></div>
<p class="rsd-small" style="text-align:center"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over  square root of 3"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mrow><msqrt><mn>3</mn></msqrt></mrow></mfrac></math> = 1, so the value is preserved.</p>
<div class="rsd-layout"><div class="rsd-card rsd-numerator"><h4>Multiply the numerator</h4><p class="rsd-eq">1 × <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> = <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math></p></div><div class="rsd-card rsd-denominator"><h4>Multiply the denominator</h4><p class="rsd-eq"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> × <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> = 3</p><p class="rsd-valid">The denominator is rational.</p></div></div>
<h3>Keep numerical coefficients in the denominator</h3>
<div class="rsd-rule"><p class="rsd-eq"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over 2 square root of 5"><mfrac><mn>3</mn><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></mfrac></math> × <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5 over  square root of 5"><mfrac><mrow><msqrt><mn>5</mn></msqrt></mrow><mrow><msqrt><mn>5</mn></msqrt></mrow></mfrac></math> = <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(3  times   square root of 5) over (2 square root of 5  times   square root of 5)"><mfrac><mrow><mn>3</mn><mo>×</mo><mrow><msqrt><mn>5</mn></msqrt></mrow></mrow><mrow><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow><mo>×</mo><mrow><msqrt><mn>5</mn></msqrt></mrow></mrow></mfrac></math></p><p class="rsd-eq">= <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 5 over 10"><mfrac><mrow><mn>3</mn><msqrt><mn>5</mn></msqrt></mrow><mn>10</mn></mfrac></math></p><p>The denominator is 2 × 5 = 10. There is no need to multiply by the coefficient 2.</p></div>
<h3>When the numerator already contains a surd</h3>
<p>Use the radical product rule in the numerator, and multiply the radical by itself in the denominator.</p>
<div class="rsd-rule"><p class="rsd-eq"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2 over  square root of 5"><mfrac><mrow><msqrt><mn>2</mn></msqrt></mrow><mrow><msqrt><mn>5</mn></msqrt></mrow></mfrac></math> × <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5 over  square root of 5"><mfrac><mrow><msqrt><mn>5</mn></msqrt></mrow><mrow><msqrt><mn>5</mn></msqrt></mrow></mfrac></math> = <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="( square root of 2  times   square root of 5) over ( square root of 5  times   square root of 5)"><mfrac><mrow><mrow><msqrt><mn>2</mn></msqrt></mrow><mo>×</mo><mrow><msqrt><mn>5</mn></msqrt></mrow></mrow><mrow><mrow><msqrt><mn>5</mn></msqrt></mrow><mo>×</mo><mrow><msqrt><mn>5</mn></msqrt></mrow></mrow></mfrac></math> = <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 10 over 5"><mfrac><mrow><msqrt><mn>10</mn></msqrt></mrow><mn>5</mn></mfrac></math></p></div>
<div class="rsd-builder"><h4>Interactive rationalising explorer</h4><p>Build a fraction with a single radical in the denominator. Reveal the matching multiplier, calculate both products, and then simplify if needed.</p>
<div class="rsd-controls"><label class="rsd-field" for="rsd-preset">Example<select id="rsd-preset"><option value="0" selected>Unit numerator, denominator √3</option><option value="1">Whole-number numerator 5</option><option value="2">Denominator coefficient 2</option><option value="3">Denominator coefficient 4</option><option value="4">Radical numerator √5</option><option value="5">Scaled radical numerator</option><option value="6">Denominator with square factor</option><option value="7">Radical quotient that becomes an integer</option><option value="8">Negative numerator</option><option value="custom">Custom fraction</option></select></label></div>
<form id="rsd-custom-form" novalidate><div class="rsd-layout"><div class="rsd-input-card"><h4>Numerator</h4><div class="rsd-term-input"><label class="rsd-field" for="rsd-a">Coefficient<input id="rsd-a" type="text" maxlength="3" autocomplete="off" value="1"></label><span class="rsd-root-symbol" aria-hidden="true">√</span><label class="rsd-field" for="rsd-m">Radicand<input id="rsd-m" type="text" maxlength="3" inputmode="numeric" value="1"></label></div><p id="rsd-numerator-term" class="rsd-eq">1</p></div><div class="rsd-input-card"><h4>Denominator</h4><div class="rsd-term-input"><label class="rsd-field" for="rsd-b">Coefficient<input id="rsd-b" type="text" maxlength="2" inputmode="numeric" value="1"></label><span class="rsd-root-symbol" aria-hidden="true">√</span><label class="rsd-field" for="rsd-n">Radicand<input id="rsd-n" type="text" maxlength="3" inputmode="numeric" value="3"></label></div><p id="rsd-denominator-term" class="rsd-eq"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math></p></div></div><div class="rsd-controls"><button type="submit" class="rsd-btn">Apply fraction</button></div></form>
<p class="rsd-small">Use non-zero signed numerator coefficients from −12 to 12, positive denominator coefficients 1–12, and radicands 1–100. Radicand 1 represents a whole number. Choose a non-square radicand for the denominator.</p><p class="rsd-error" id="rsd-error" role="status"></p>
<div class="rsd-equation" id="rsd-original"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over  square root of 3"><mfrac><mn>1</mn><mrow><msqrt><mn>3</mn></msqrt></mrow></mfrac></math></div><div class="rsd-controls"><button id="rsd-next-step" class="rsd-btn" type="button">Choose the matching radical</button><button id="rsd-back" class="rsd-btn secondary" type="button" disabled>Back a step</button><button id="rsd-show-all" class="rsd-btn secondary" type="button">Show all steps</button></div>
<div id="rsd-multiplier-panel" class="rsd-panel" hidden><h4>Multiply by the equivalent of 1</h4><div class="rsd-balance"><span id="rsd-base-fraction"></span><span>×</span><span id="rsd-multiplier" class="rsd-factor"></span><span>=</span><span id="rsd-expanded-fraction"></span></div><p class="rsd-small" id="rsd-one"></p></div>
<div id="rsd-product-panel" class="rsd-panel" hidden><div class="rsd-layout"><div class="rsd-card rsd-numerator"><h4>Numerator product</h4><p class="rsd-eq" id="rsd-num-work"></p></div><div class="rsd-card rsd-denominator"><h4>Denominator product</h4><p class="rsd-eq" id="rsd-den-work"></p><span id="rsd-status" class="rsd-state"></span></div></div><div id="rsd-raw" class="rsd-equation"></div></div>
<div id="rsd-simplify-panel" class="rsd-panel" hidden><h4>Simplify the exact answer</h4><p id="rsd-simplify-note"></p><p class="rsd-eq" id="rsd-simplify"></p><div class="rsd-equation" id="rsd-result" aria-live="polite"></div></div></div>
<h3>Check the answer</h3><p>The radical should no longer appear in the denominator. If a numerical common factor or a square factor remains, the result can be simplified. The next skill focuses on these extra simplification steps.</p>
<div class="rsd-rule"><p class="rsd-eq"><math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 over 2 square root of 5"><mfrac><mn>4</mn><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></mfrac></math> × <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5 over  square root of 5"><mfrac><mrow><msqrt><mn>5</mn></msqrt></mrow><mrow><msqrt><mn>5</mn></msqrt></mrow></mfrac></math> = <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 5 over 10"><mfrac><mrow><mn>4</mn><msqrt><mn>5</mn></msqrt></mrow><mn>10</mn></mfrac></math> = <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5 over 5"><mfrac><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow><mn>5</mn></mfrac></math></p><p>First rationalise. Then cancel the common factor of 2.</p></div>
<h3>Practise rationalising single-surd denominators</h3>
<div class="rsd-builder"><div class="rsd-controls"><label class="rsd-field" for="rsd-mode">Question type<select id="rsd-mode"><option value="unit">Unit numerator</option><option value="whole">Whole-number numerator</option><option value="scaled">Denominator coefficients</option><option value="radical">Radical numerators</option><option selected value="all">Mixed practice</option></select></label><button id="rsd-reset" class="rsd-btn secondary" type="button">Reset practice</button></div><div class="rsd-recall"><p class="rsd-small" id="rsd-round">Question 1</p><p>Rationalise the denominator. Simplify any radical products and cancel factors if needed.</p><div class="rsd-question" id="rsd-question" aria-live="polite"></div><form id="rsd-answer-form" novalidate><div class="rsd-controls"><label class="rsd-field" for="rsd-answer">Exact answer<input id="rsd-answer" type="text" maxlength="180" autocomplete="off" placeholder="e.g. sqrt(3)/3"></label><button class="rsd-btn" type="submit" id="rsd-check">Check answer</button></div></form><p class="rsd-small">Use sqrt(...) or √ for square roots. Enter the rationalised fraction, for example sqrt(3)/3, or an exact whole number if appropriate.</p><p id="rsd-feedback" class="rsd-feedback" role="status"></p><div class="rsd-controls"><button id="rsd-reveal" class="rsd-btn secondary" type="button">Reveal answer</button><button id="rsd-next" class="rsd-btn" type="button" disabled>Next question</button></div><p id="rsd-score" class="rsd-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="rsd-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> multiplying only the denominator; using different multipliers for numerator and denominator; forgetting a coefficient in the denominator; dropping a radical from the numerator; or giving a rounded decimal in place of an exact rationalised fraction.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall equivalent fractions, multiplying and dividing surds, and that <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of n"><mrow><msqrt><mi>n</mi></msqrt></mrow></math> × <math class="rsd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of n"><mrow><msqrt><mi>n</mi></msqrt></mrow></math> = n for non-negative n.</p></div></div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a||1;}
function reduce(p,d){const g=gcd(p,d);return [p/g,d/g];}
function factor(n){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return [k,n/(k*k)];}
function term(p,n,ascii=false){const a=Math.abs(p),sign=p<0?(ascii?'-':'−'):'';if(p===0)return '0';return sign+(n===1?String(a):(a===1?'':String(a))+(ascii?'sqrt('+n+')':'√'+n));}
function fraction(p,n,d,ascii=false){const t=term(p,n,ascii);return t+(d===1?'':'/'+d);}
function model(a,m,b,n){
 if(![a,m,b,n].every(Number.isInteger)||!a||Math.abs(a)>12||b<1||b>12||m<1||m>100||n<2||n>100)throw Error('Use a non-zero signed numerator coefficient up to 12, a positive denominator coefficient 1–12, numerator radicand 1–100 and denominator radicand 2–100.');
 if(Number.isInteger(Math.sqrt(n)))throw Error('The denominator is already rational because its radicand is a perfect square. Choose a non-square radicand.');
 const numerator=term(a,m),denominator=term(b,n),original=(a<0?'−':'')+term(Math.abs(a),m)+'/'+denominator,multiplier='√'+n+'/√'+n,rad=m*n,rawP=a,rawD=b*n,[k,r]=factor(rad),[p,d]=reduce(a*k,rawD);
 const raw=fraction(rawP,rad,rawD),extracted=fraction(a*k,r,rawD),exact=fraction(p,r,d),answer=fraction(p,r,d,true);
 const rawNum=term(a,rad),numWork=numerator+' × √'+n+' = '+rawNum,denWork=denominator+' × √'+n+' = '+rawD;
 const long=(a<0?'−':'')+'('+term(Math.abs(a),m)+' × √'+n+')/('+denominator+' × √'+n+')';
 const spec=r===1?(d===1?{answer_type:'integer',answer,decimal_places:0}:{answer_type:'fraction',required_form:'simplest_form',answer}):{answer_type:'surd',answer,required_form:'simplified_surd'};
 let simplifyWork=raw;
 if(extracted!==raw)simplifyWork+=' = '+extracted;
 if(exact!==extracted)simplifyWork+=' = '+exact;
 return {a,m,b,n,numerator,denominator,original,multiplier,rawNum,rawD,raw,extracted,exact,answer,spec,rad,k,r,p,d,numWork,denWork,long,simplifyWork,explain:'Multiply top and bottom by √'+n+'. '+numWork+'; '+denWork+'. The rationalised fraction is '+raw+'. '+(raw!==exact?'Simplify: '+simplifyWork+'.':'It is already in simplest form.')};
}
const presets=[[1,1,1,3],[5,1,1,7],[4,1,2,5],[3,1,4,2],[1,5,1,3],[2,3,1,5],[3,1,1,12],[1,8,1,2],[-3,1,2,7]];
const banks={
 unit:[[1,1,1,2],[1,1,1,3],[1,1,1,5],[1,1,1,6],[1,1,1,7],[1,1,1,10],[1,1,1,11],[1,1,1,13],[1,1,1,14],[1,1,1,15],[1,1,1,17],[1,1,1,19]],
 whole:[[2,1,1,3],[3,1,1,5],[4,1,1,7],[5,1,1,2],[6,1,1,11],[7,1,1,3],[3,1,1,7],[4,1,1,5],[2,1,1,13],[5,1,1,6],[7,1,1,10],[3,1,1,11]],
 scaled:[[1,1,2,7],[1,1,2,3],[1,1,3,2],[3,1,2,5],[5,1,2,7],[2,1,3,5],[3,1,4,7],[4,1,5,3],[5,1,3,2],[7,1,2,3],[-1,1,2,5],[3,1,5,7]],
 radical:[[1,5,1,3],[1,3,1,5],[1,2,1,7],[2,3,1,7],[1,7,2,5],[3,2,2,5],[1,6,1,5],[1,10,1,3],[1,3,2,7],[1,15,3,2],[1,6,1,2],[1,8,1,3]]
};
function questions(mode){return Object.entries(banks).flatMap(([group,rows])=>rows.map((row,i)=>({...model(...row),id:group+i,group}))).filter(q=>mode==='all'||q.group===mode);}
function grade(q,v,engine){if(!String(v??'').trim())return {state:'empty',message:'Enter an exact rationalised answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the worked solution instead.'};const result=engine.check(v,q.spec);return result.status==='correct'?{state:'correct',message:'Correct! '+q.explain}:result.status==='form'?{state:'retry',message:'The value is equivalent, but the denominator must be rational. Simplify any square factors in the numerator and reduce any purely rational fraction.'}:['invalid','unable'].includes(result.status)?{state:'retry',message:result.message}:{state:'retry',message:'Not quite. Multiply both numerator and denominator by the same radical. Keep any numerical coefficient in the denominator.'};}
function integer(s,min,max,nonzero=false){s=String(s??'').trim().replace('−','-');if(!/^[+-]?\d{1,3}$/.test(s)||+s<min||+s>max||nonzero&&+s===0)throw Error('Use whole numbers from '+min+' to '+max+(nonzero?', excluding zero.':'.'));return +s;}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,presets,grade,factor,reduce,integer};
if(typeof document==='undefined')return;
// Fractions with products in the numerator and denominator, as well as single radical tokens.
const tokenRE=/(?<![\w\d])(?:\((?:\d*√\d+|\d+|[a-z])(?:\s*×\s*(?:\d*√\d+|\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])|\d+|[a-z])\/(?:\((?:\d*√\d+|\d+|[a-z])(?:\s*×\s*(?:\d*√\d+|\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])|\d+|[a-z])(?![\w\d])|\d*√\((?:\d+|[a-z])(?:\s*[×/]\s*(?:\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])/g;
function mn(tag,txt){const x=document.createElementNS(NS,tag);if(txt!==undefined)x.textContent=String(txt);return x;}
function splitTop(s,chr){let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;else if(depth===0&&s[i]===chr)return [s.slice(0,i).trim(),s.slice(i+1).trim()];}return null;}
function atom(s){s=s.trim();if(s[0]==='('&&s.at(-1)===')'&&!splitTop(s,'/'))return atom(s.slice(1,-1));const f=splitTop(s,'/');if(f){const a=mn('mfrac');a.append(atom(f[0]),atom(f[1]));return a;}const times=splitTop(s,'×');if(times){const a=mn('mrow');a.append(atom(times[0]),mn('mo','×'),atom(times[1]));return a;}const m=s.match(/^(\d*)√(?:\((.*)\)|(\d+|[a-z]))$/);if(m){const a=mn('mrow'),r=mn('msqrt');r.append(atom(m[2]||m[3]));if(m[1])a.append(mn('mn',m[1]));a.append(r);return a;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const m of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,m.index)));const math=mn('math');math.classList.add('rsd-math');math.setAttribute('aria-label',m[0].replaceAll('√',' square root of ').replaceAll('/',' over ').replaceAll('×',' times '));math.append(atom(m[0]));parent.append(math);cursor=m.index+m[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=document.createElement('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function setup(){
 const by=id=>document.getElementById('rsd-'+id),preset=by('preset');if(!preset)return;
 const nextStep=by('next-step'),back=by('back'),all=by('show-all'),error=by('error'),a=by('a'),m=by('m'),b=by('b'),n=by('n');let q,stage=0;
 function render(){
  appendExpression(by('original'),q.original);appendExpression(by('numerator-term'),q.numerator);appendExpression(by('denominator-term'),q.denominator);
  by('multiplier-panel').hidden=stage<1;by('product-panel').hidden=stage<2;by('simplify-panel').hidden=stage<3;
  nextStep.textContent=['Choose the matching radical','Multiply numerator and denominator','Simplify the exact result','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;all.disabled=stage===3;
  if(stage>=1){appendExpression(by('base-fraction'),q.original);appendExpression(by('multiplier'),q.multiplier);appendExpression(by('expanded-fraction'),q.long);appendExpression(by('one'),q.multiplier+' = 1');}
  if(stage>=2){appendExpression(by('num-work'),q.numWork);appendExpression(by('den-work'),q.denWork);appendExpression(by('raw'),q.raw);by('status').textContent='Denominator is now rational';}
  if(stage>=3){appendExpression(by('simplify'),q.simplifyWork);appendExpression(by('result'),q.exact);by('simplify-note').textContent=q.raw===q.exact?'No further simplification is needed.':'Extract any square factors from the numerator and cancel common numerical factors.';}
 }
 function load(row){q=model(...row);stage=0;[a.value,m.value,b.value,n.value]=row.map(String);error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const f of [a,m,b,n])f.addEventListener('input',()=>{preset.value='custom';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{load([integer(a.value,-12,12,true),integer(m.value,1,100),integer(b.value,1,12),integer(n.value,2,100)]);preset.value='custom';}catch(e){error.textContent=e.message;}});
 nextStep.addEventListener('click',()=>{if(stage<3){stage++;render();}});back.addEventListener('click',()=>{if(stage>0){stage--;render();}});all.addEventListener('click',()=>{stage=3;render();});load(presets[0]);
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
 if(typeof MutationObserver==='function'&&document.querySelectorAll){for(const node of document.querySelectorAll('.quiz-card .feedback')){const observer=new MutationObserver(()=>{if(node.childNodes.length===1&&node.firstChild.nodeType===3){tokenRE.lastIndex=0;if(tokenRE.test(node.textContent))appendExpression(node,node.textContent);}});observer.observe(node,{childList:true});}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
