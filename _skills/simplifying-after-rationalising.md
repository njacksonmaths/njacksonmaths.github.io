---
layout: skill
title: Simplifying After Rationalising
skill_id: skill-number--surds-and-exact-values--rationalising-denominators--simplifying-after-rationalising
objective: Reduce a rationalised expression to its simplest exact form by extracting square factors from the numerator and cancelling common numerical factors.
hero:
  left: 6√12/24
  right: √3/2
  caption: Extract the square factor, then reduce the coefficient.
video_id: ''
video_title: Simplifying after rationalising
video_plan:
- Distinguish a rational denominator from a fully simplified exact answer.
- Extract the largest square factor from the numerator radical.
- Reduce the numerical coefficient and denominator by their greatest common factor.
- Combine rationalising, extracting square factors and cancelling common factors in one calculation.
- Recognise when a radical simplifies to a whole number or exact fraction.
- Check equivalent forms and explain why a radical cannot simply be cancelled against a whole-number denominator.
examples:
- heading: Reduce a numerical coefficient
  prompt: Simplify the rationalised fraction 6√3/12.
  steps:
  - The radicand 3 is square-free, so the radical is already simplified.
  - The coefficient 6 and denominator 12 have a common factor of 6.
  - Divide both by 6.
  answer: √3/2
  note: Cancel the numerical coefficients, not the radical itself.
- heading: Extract a square factor first
  prompt: Simplify the rationalised fraction 2√18/12.
  steps:
  - 18 = 9 × 2, so √18 = 3√2.
  - 'Substitute: 2√18/12 = 6√2/12.'
  - Divide numerator coefficient and denominator by their greatest common factor, 6.
  answer: √2/2
  note: After extracting a square factor, check again for a numerical common factor.
- heading: Rationalise and fully simplify
  prompt: Rationalise and simplify 5/2√20.
  steps:
  - 'Multiply top and bottom by √20: 5√20/40. The denominator is rational.'
  - Simplify √20 = 2√5, giving 10√5/40.
  - Cancel the common factor of 10.
  answer: √5/4
  note: You could also simplify 2√20 = 4√5 first and then rationalise. Both approaches give the same simplest exact answer.
- heading: A rational answer
  prompt: Rationalise and simplify 3√8/2√18.
  steps:
  - 'Multiply numerator and denominator by √18: 3√144/36.'
  - √144 = 12, so the numerator becomes 36.
  - 36/36 = 1.
  answer: '1'
  note: Not every rationalised answer contains a surd. If the radical is a perfect square, simplify it fully.
diagnostic:
- prompt: Which expression is the simplest form of 6√3/12?
  options:
  - text: 6√3/12
    correct: false
    feedback: The denominator is rational, but the numerical coefficient can still be reduced.
  - text: √3/2
    correct: true
    feedback: Correct. Divide 6 and 12 by 6.
  - text: √3/12
    correct: false
    feedback: Dividing the numerator alone changes the value.
  - text: 1/2
    correct: false
    feedback: The √3 must remain; it is not a common factor of numerator and denominator.
- prompt: What is the simplest exact form of √48/6?
  options:
  - text: √8
    correct: false
    feedback: You cannot cancel 6 directly against the radicand.
  - text: 4√3/6
    correct: false
    feedback: Correct value, but the coefficient and denominator share a factor of 2.
  - text: 2√3/3
    correct: true
    feedback: Correct. √48 = 4√3, then simplify 4/6.
  - text: 2√2/3
    correct: false
    feedback: 48 = 16 × 3, so the simplified radical is √3.
- prompt: Which of these is fully simplified?
  options:
  - text: 6√2/12
    correct: false
    feedback: 6 and 12 share a common factor.
  - text: √18/3
    correct: false
    feedback: 18 contains the square factor 9.
  - text: 2/√3
    correct: false
    feedback: The denominator is not rational.
  - text: √2/2
    correct: true
    feedback: Correct. The denominator is rational, 2 is square-free and 1 and 2 have no common factor.
practice:
- heading: Simplify already rationalised fractions
  items:
  - prompt: Simplify 8√5/12.
    solution: The numerator radical is square-free. Divide the coefficient 8 and denominator 12 by 4 to get 2√5/3.
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: 2sqrt(5)/3
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Simplify 9√3/15.
    solution: 'The greatest common factor of 9 and 15 is 3. Divide both numerical parts by 3: 3√3/5.'
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: 3sqrt(3)/5
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Simplify √45/12.
    solution: √45 = 3√5. So √45/12 = 3√5/12 = √5/4.
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: sqrt(5)/4
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Simplify 3√48/18.
    solution: '√48 = 4√3. Thus 3√48/18 = 12√3/18. Divide both numerical parts by 6: 2√3/3.'
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: 2sqrt(3)/3
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
- heading: Rationalise and then simplify
  items:
  - prompt: Rationalise and simplify 6/√10.
    solution: 'Multiply by √10/√10 to get 6√10/10. Divide the coefficient and denominator by 2: 3√10/5.'
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: 3sqrt(10)/5
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Rationalise and simplify 8/2√6.
    solution: 'Multiply by √6/√6 to get 8√6/12. Cancel a common factor of 4: 2√6/3.'
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: 2sqrt(6)/3
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Rationalise and simplify 5/√20.
    solution: 'Multiply by √20/√20: 5√20/20. Extract the square factor to get 10√5/20. Cancel 10: √5/2.'
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: sqrt(5)/2
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Rationalise and simplify 3/2√12.
    solution: Multiply by √12/√12 to obtain 3√12/24. Since √12 = 2√3, this is 6√3/24 = √3/4.
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: sqrt(3)/4
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
- heading: Further simplification and exact values
  items:
  - prompt: Rationalise and simplify √18/√2.
    solution: Multiply by √2/√2 to obtain √36/2 = 6/2 = 3.
    answer_type: integer
    answer: '3'
    decimal_places: 0
  - prompt: Rationalise and simplify 5√8/2√6.
    solution: 'Multiply by √6/√6: 5√48/12. Since √48 = 4√3, the numerator becomes 20√3. Divide both numerical parts by 4 to get 5√3/3.'
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: 5sqrt(3)/3
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Simplify −6√20/12.
    solution: √20 = 2√5. Thus −6√20/12 = −12√5/12 = −√5.
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: -sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - prompt: Rationalise and simplify 2√20/3√8.
    solution: 'Multiply by √8/√8: 2√160/24. Simplify √160 = 4√10 to give 8√10/24 = √10/3.'
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: sqrt(10)/3
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
challenge:
  prompt: Two pupils calculate different-looking exact expressions. (a) Rationalise and simplify 6/√12. (b) Rationalise and simplify 9√8/6√6. (c) Find the positive whole number k such that (k × √27)/18 has the same exact value as both expressions. Show that the values agree after simplification.
  answer_type: multi_part
  parts:
  - label: a) First exact value
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - label: b) Second exact value
    answer_type: surd
    required_form: simplified_surd
    require_reduced_surd_coefficient: true
    answer: sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(3)/6. Give the simplest exact answer with a rational denominator and reduced coefficient.
  - label: c) k
    answer_type: integer
    answer: '6'
    decimal_places: 0
  solution: '(a) Multiply by √12/√12: 6√12/12 = 12√3/12 = √3. (b) Multiply by √6/√6: 9√48/36 = 36√3/36 = √3. (c) Since √27 = 3√3, the expression is (3 × k × √3)/18. For it to equal √3, 3k = 18, so k = 6.'
related:
- kind: Prerequisite
  title: Rationalising Single-Surd Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-single-surd-denominators
  description: Remove the radical from the denominator.
- kind: Prerequisite
  title: Simplifying Surds Using Square Factors
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--simplifying-surds-using-square-factors
  description: Extract the largest square factor from the numerator.
- kind: Related skill
  title: Multiplying and Dividing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--multiplying-and-dividing-surds
  description: Simplify the products formed during rationalising.
- kind: Related skill
  title: Writing Exact Values in Simplest Surd Form
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--writing-exact-values-in-simplest-surd-form
  description: Check the radical and numerical coefficient of the exact answer.
- kind: Next skill
  title: Rationalising Binomial Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-binomial-denominators
  description: Use conjugates to rationalise denominators with two terms.
---
<style>
.sar-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
.sar-card,.sar-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.sar-card{background:white}.sar-builder{background:#eef3f4;margin:12px 0}
.sar-card h4,.sar-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.sar-small{font-size:.88rem;color:#526877}
.sar-eq{font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.sar-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.sar-rule .sar-eq{margin:6px 0;font-size:clamp(1.15rem,3.5vw,1.65rem)}
.sar-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.sar-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.sar-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.sar-field select,.sar-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.sar-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.sar-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.sar-btn:disabled{opacity:.5;cursor:not-allowed}
.sar-btn:focus-visible,.sar-field input:focus-visible,.sar-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.sar-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.sar-term-input{display:flex;align-items:end;gap:7px;min-width:0}
.sar-term-input .sar-field{flex:1 1 65px}
.sar-root-symbol{font-size:1.5rem;font-weight:750;color:#23445e;padding-bottom:6px}
.sar-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere}
.sar-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.sar-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.sar-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.75rem);font-weight:800;color:#23445e;line-height:1.85;padding:8px 0;overflow-wrap:anywhere}
.sar-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.sar-feedback[data-state=correct]{color:#075d55}.sar-feedback[data-state=retry]{color:#a63b25}
.sar-builder [hidden]{display:none!important}
.sar-panel{margin-top:14px}
.sar-grid-wrap{margin:12px 0;overflow-x:auto;max-width:100%;border:1px solid #c6dce0;border-radius:10px;background:white}
.sar-grid{width:100%;border-collapse:collapse;table-layout:fixed;min-width:300px;text-align:center}
.sar-grid th,.sar-grid td{padding:10px 8px;vertical-align:middle;border:1px solid #d5e0e8;overflow-wrap:normal}
.sar-grid th{background:#eaf4ff;color:#245e90;font-weight:800;font-size:clamp(.95rem,2.6vw,1.3rem)}
.sar-grid th:first-child{width:24%}.sar-grid .sar-left-head{background:#e4f4ef;color:#075d55}
.sar-grid td{font-size:1rem}
.sar-square{background:#edf8f5;color:#075d55}
.sar-cross{background:#fff6e5;color:#78501a}
.sar-cross.cancelled{background:#f5f1e9}
.sar-cross.cancelled .sar-cell-result{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:#9a5b18}
.sar-cancel-label{display:block;font-size:.72rem;line-height:1.25;color:#78501a;font-weight:700;margin-top:5px}
.sar-cell-equation{display:block;font-size:.91rem;line-height:1.7;word-break:normal}
.sar-cell-result{display:block;font-size:clamp(1.08rem,3vw,1.4rem);font-weight:800;margin-top:4px;line-height:1.6}
.sar-grid-caption{font-size:.88rem;color:#526877;text-align:left;padding:8px 10px;background:#fff;caption-side:top}
.sar-cancel-box{border:1px solid #e6c58a;background:#fff8e9;color:#795617}
.sar-cancel-box .sar-eq{color:#795617}
.sar-pair{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750}
.sar-pair .cancel{border:1px solid #e6c58a;background:#fff8e9;border-radius:8px;padding:4px 12px;color:#795617;text-decoration:line-through;text-decoration-color:#9a5b18}
@media(max-width:620px){.sar-layout{grid-template-columns:1fr}}
@media(max-width:440px){.sar-builder,.sar-card{padding:10px}.sar-btn{font-size:.86rem}.sar-grid th,.sar-grid td{padding:7px 4px}.sar-cell-equation{font-size:.86rem}}
@media print{.sar-controls,.sar-feedback{display:none!important}}
.sar-balance{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center;padding:14px 6px;border:1px solid #c6dce0;background:#fff;border-radius:10px;font-size:clamp(1.3rem,3.8vw,1.9rem);font-weight:750;color:#23445e}
.sar-factor{background:#fff8e9;color:#795617;padding:6px 9px;border:1px solid #e6c58a;border-radius:8px}
.sar-numerator{background:#eaf4ff;border-color:#aacbea;color:#245e90}
.sar-numerator .sar-eq,.sar-numerator h4{color:#245e90}
.sar-denominator{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}
.sar-denominator h4{color:#075d55}
.sar-state{font-size:.8rem;font-weight:750;padding:5px 9px;border-radius:7px;display:inline-block;background:#e4f4ef;color:#075d55;border:1px solid #b9dbd2}
.sar-valid{font-weight:700;color:#075d55}
.sar-rule .sar-eq,.sar-question,.sar-equation{line-height:2}
.sar-math{font-size:1.15em}
.sar-checks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.sar-check{background:#e4f4ef;color:#075d55;border:1px solid #b9dbd2;border-radius:8px;padding:10px;font-weight:700;font-size:.88rem}
.sar-stage{margin:12px 0;padding:12px;border:1px solid #c6dce0;border-radius:9px;background:white}
.sar-stage h4{color:#23445e}
.sar-factor-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px}
.sar-factor-line .sar-factor{font-size:1.2rem;font-weight:750}
@media(max-width:620px){.sar-checks{grid-template-columns:1fr}}
</style>
<div class="knowledge-text">
<h3>Rationalised does not always mean simplified</h3><p>A fraction can have a rational denominator but still contain unnecessary square factors or common numerical factors. In simplest surd form the radicand is square-free, the coefficient fraction is in lowest terms, and the denominator is rational.</p>
<div class="sar-layout"><div class="sar-card"><h4>Rationalised but not simplified</h4><p class="sar-eq"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 12 over 24"><mfrac><mrow><mn>6</mn><msqrt><mn>12</mn></msqrt></mrow><mn>24</mn></mfrac></math></p><p>12 contains a square factor and there may be a common numerical factor after extracting it.</p></div><div class="sar-card sar-denominator"><h4>Fully simplified</h4><p class="sar-eq"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over 2"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mn>2</mn></mfrac></math></p><p>3 is square-free; 1 and 2 have no common factor.</p></div></div>
<h3>Extract first, then cancel the numerical factors</h3>
<div class="sar-stage"><h4>Extract the largest square factor</h4><p class="sar-eq"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of (4  times  3)"><mrow><msqrt><mrow><mn>4</mn><mo>×</mo><mn>3</mn></mrow></msqrt></mrow></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></p><p class="sar-eq"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 12 over 24"><mfrac><mrow><mn>6</mn><msqrt><mn>12</mn></msqrt></mrow><mn>24</mn></mfrac></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="12 square root of 3 over 24"><mfrac><mrow><mn>12</mn><msqrt><mn>3</mn></msqrt></mrow><mn>24</mn></mfrac></math></p></div>
<div class="sar-stage"><h4>Find the greatest common factor</h4><div class="sar-factor-line"><span class="sar-factor">12 ÷ 12 = 1</span><span class="sar-factor">24 ÷ 12 = 2</span></div><p>Divide the coefficient of the surd and the denominator by the same factor. Keep the radical.</p><p class="sar-equation"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="12 square root of 3 over 24"><mfrac><mrow><mn>12</mn><msqrt><mn>3</mn></msqrt></mrow><mn>24</mn></mfrac></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over 2"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mn>2</mn></mfrac></math></p></div>
<div class="sar-checks"><div class="sar-check">✓ Rational denominator</div><div class="sar-check">✓ Square-free radicand</div><div class="sar-check">✓ Reduced coefficient</div></div>
<p>Sometimes only one of these simplification steps is required. For example, <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="8 square root of 5 over 12"><mfrac><mrow><mn>8</mn><msqrt><mn>5</mn></msqrt></mrow><mn>12</mn></mfrac></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5 over 3"><mfrac><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow><mn>3</mn></mfrac></math> because √5 is already simplified.</p>
<h3>Rationalise and simplify in one calculation</h3><p>First clear the surd from the denominator. Then use the same procedure to extract square factors and cancel common numerical factors.</p>
<div class="sar-rule"><p class="sar-eq"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over  square root of 12"><mfrac><mn>3</mn><mrow><msqrt><mn>12</mn></msqrt></mrow></mfrac></math> × <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12 over  square root of 12"><mfrac><mrow><msqrt><mn>12</mn></msqrt></mrow><mrow><msqrt><mn>12</mn></msqrt></mrow></mfrac></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 12 over 12"><mfrac><mrow><mn>3</mn><msqrt><mn>12</mn></msqrt></mrow><mn>12</mn></mfrac></math></p><p class="sar-eq">= <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 3 over 12"><mfrac><mrow><mn>6</mn><msqrt><mn>3</mn></msqrt></mrow><mn>12</mn></mfrac></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over 2"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mn>2</mn></mfrac></math></p><p>You may instead simplify the original denominator to 2√3 before rationalising. Both methods give the same exact result.</p></div>
<h3>When the exact result is rational</h3>
<p>If a product of radicals is a perfect square, simplify it to a whole number. Then reduce the fraction as usual.</p>
<div class="sar-rule"><p class="sar-eq"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 18 over  square root of 2"><mfrac><mrow><msqrt><mn>18</mn></msqrt></mrow><mrow><msqrt><mn>2</mn></msqrt></mrow></mfrac></math> × <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2 over  square root of 2"><mfrac><mrow><msqrt><mn>2</mn></msqrt></mrow><mrow><msqrt><mn>2</mn></msqrt></mrow></mfrac></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 36 over 2"><mfrac><mrow><msqrt><mn>36</mn></msqrt></mrow><mn>2</mn></mfrac></math> = <math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 over 2"><mfrac><mn>6</mn><mn>2</mn></mfrac></math> = 3</p></div>
<div class="sar-builder"><h4>Interactive rationalise-and-simplify explorer</h4><p>Choose a rationalised fraction or one that still needs rationalising. Reveal the stages independently and check all three conditions for simplest exact form.</p>
<div class="sar-controls"><label class="sar-field" for="sar-preset">Example<select id="sar-preset"><option value="0">Cancel numerical common factors</option><option value="1">Extract a square factor, then cancel</option><option value="2" selected>Rationalise a non-square-free denominator</option><option value="3">Surd numerator and denominator</option><option value="4">Coefficients and two radicals</option><option value="5">Rationalise and cancel a coefficient</option><option value="6">Exact fractional result</option><option value="7">Surd quotient simplifies to an integer</option><option value="8">Negative rationalised fraction</option><option value="custom">Custom fraction</option></select></label></div>
<form id="sar-custom-form" novalidate><div class="sar-layout"><div class="sar-input-card"><h4>Numerator</h4><div class="sar-term-input"><label class="sar-field" for="sar-a">Coefficient<input id="sar-a" type="text" maxlength="3" autocomplete="off" value="3"></label><span class="sar-root-symbol" aria-hidden="true">√</span><label class="sar-field" for="sar-m">Radicand<input id="sar-m" type="text" maxlength="3" inputmode="numeric" value="1"></label></div><p class="sar-eq" id="sar-numerator-term">3</p></div><div class="sar-input-card"><h4>Denominator</h4><div class="sar-term-input"><label class="sar-field" for="sar-b">Coefficient<input id="sar-b" type="text" maxlength="3" inputmode="numeric" value="1"></label><span class="sar-root-symbol" aria-hidden="true">√</span><label class="sar-field" for="sar-n">Radicand<input id="sar-n" type="text" maxlength="3" inputmode="numeric" value="12"></label></div><p id="sar-denominator-term" class="sar-eq"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math></p></div></div><div class="sar-controls"><button type="submit" class="sar-btn">Apply fraction</button></div></form>
<p class="sar-small">Use signed non-zero numerator coefficients −50 to 50, positive denominator coefficients 1–100 and radicands 1–100. Use radicand 1 for a whole-number term or already rational denominator. For other denominator radicands, enter a non-square.</p><p id="sar-error" class="sar-error" role="status"></p>
<div class="sar-equation" id="sar-original"><math class="sar-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over  square root of 12"><mfrac><mn>3</mn><mrow><msqrt><mn>12</mn></msqrt></mrow></mfrac></math></div><div class="sar-controls"><button id="sar-next-step" class="sar-btn" type="button">Rationalise denominator</button><button id="sar-back" class="sar-btn secondary" type="button" disabled>Back a step</button><button id="sar-show-all" class="sar-btn secondary" type="button">Show all steps</button></div>
<div id="sar-rational-panel" class="sar-panel sar-stage" hidden><h4>Rational denominator</h4><p id="sar-rational-note"></p><p class="sar-eq" id="sar-rational-work"></p><div id="sar-raw" class="sar-equation"></div><span class="sar-state" id="sar-rational-state"></span></div>
<div id="sar-extract-panel" class="sar-panel sar-stage" hidden><h4>Extract any square factors</h4><p id="sar-root-work" class="sar-eq"></p><div id="sar-extract" class="sar-equation"></div><p id="sar-square-state" class="sar-small"></p></div>
<div id="sar-cancel-panel" class="sar-panel sar-stage" hidden><h4>Cancel the common numerical factor</h4><p id="sar-factor" class="sar-small"></p><p id="sar-coefficient" class="sar-eq"></p><div id="sar-result" class="sar-equation" aria-live="polite"></div><div class="sar-checks"><div class="sar-check">✓ Rational denominator</div><div class="sar-check">✓ Square factors removed</div><div class="sar-check" id="sar-coefficient-state">✓ Reduced coefficient</div></div></div></div>
<h3>Practise fully simplifying</h3>
<div class="sar-builder"><div class="sar-controls"><label class="sar-field" for="sar-mode">Question type<select id="sar-mode"><option value="cancel">Reduce numerical coefficients</option><option value="extract">Extract square factors and simplify</option><option value="rationalise">Rationalise and cancel factors</option><option value="mixed">More involved rationalising and simplifying</option><option value="all" selected>Mixed practice</option></select></label><button class="sar-btn secondary" id="sar-reset" type="button">Reset practice</button></div><div class="sar-recall"><p class="sar-small" id="sar-round">Question 1</p><p>Give the simplest exact value, rationalising first if needed.</p><div class="sar-question" id="sar-question" aria-live="polite"></div><form id="sar-answer-form" novalidate><div class="sar-controls"><label class="sar-field" for="sar-answer">Simplest exact answer<input id="sar-answer" type="text" maxlength="180" autocomplete="off" placeholder="e.g. sqrt(3)/2"></label><button type="submit" class="sar-btn" id="sar-check">Check answer</button></div></form><p class="sar-small">Use sqrt(...) or √ for square roots. For instance, enter sqrt(3)/2, not 6sqrt(3)/12. Give numerical coefficients as reduced fractions or whole numbers.</p><p class="sar-feedback" id="sar-feedback" role="status"></p><div class="sar-controls"><button class="sar-btn secondary" id="sar-reveal" type="button">Reveal answer</button><button class="sar-btn" id="sar-next" type="button" disabled>Next question</button></div><p class="sar-small" id="sar-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="sar-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> stopping as soon as the denominator is rational; cancelling a number against a radicand; extracting a square factor but forgetting to multiply the outside coefficient; and cancelling only the numerator or only the denominator.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall rationalising single-surd denominators, extracting square factors, multiplying radicals and simplifying fractions.</p></div></div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a||1;}
function reduce(p,d){const g=gcd(p,d);return [p/g,d/g];}
function factor(n){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return [k,n/(k*k)];}
function term(p,n,ascii=false){const a=Math.abs(p),sign=p<0?(ascii?'-':'−'):'';if(p===0)return '0';return sign+(n===1?String(a):(a===1?'':String(a))+(ascii?'sqrt('+n+')':'√'+n));}
function fraction(p,n,d,ascii=false){return term(p,n,ascii)+(d===1?'':'/'+d);}
function model(a,m,b,n){
 if(![a,m,b,n].every(Number.isInteger)||!a||Math.abs(a)>50||b<1||b>100||m<1||m>100||n<1||n>100)throw Error('Use a non-zero signed numerator coefficient up to 50, a positive denominator coefficient 1–100 and whole-number radicands 1–100.');
 if(n>1&&Number.isInteger(Math.sqrt(n)))throw Error('That denominator is already rational. Enter the simplified denominator as its coefficient and use radicand 1.');
 const numerator=term(a,m),denominator=term(b,n),original=(a<0?'−':'')+term(Math.abs(a),m)+(b===1&&n===1?'':'/'+denominator);
 const rad=m*n,rawD=b*n,[k,r]=factor(rad),coefficient=a*k,g=gcd(coefficient,rawD),[p,d]=reduce(coefficient,rawD),raw=fraction(a,rad,rawD),extracted=fraction(coefficient,r,rawD),exact=fraction(p,r,d),answer=fraction(p,r,d,true);
 const multiplier=n===1?'1':'√'+n+'/√'+n;
 const combined=n===1?original:original+' × '+multiplier+' = '+raw;
 const rootWork=k>1?'√'+rad+' = √('+k*k+' × '+r+') = '+term(k,r):rad===1?'The numerator is a whole number.':'√'+rad+' has no square factor greater than 1.';
 const coefficientWork=g>1?String(coefficient).replace('-','−')+' ÷ '+g+' = '+String(p).replace('-','−')+'; '+rawD+' ÷ '+g+' = '+d:'The coefficient and denominator have no common factor greater than 1.';
 const spec=r===1?(d===1?{answer_type:'integer',answer,decimal_places:0}:{answer_type:'fraction',answer,required_form:'simplest_form'}):{answer_type:'surd',answer,required_form:'simplified_surd',require_reduced_surd_coefficient:true};
 return {a,m,b,n,numerator,denominator,original,raw,extracted,exact,answer,spec,rad,rawD,k,r,coefficient,g,p,d,multiplier,combined,rootWork,coefficientWork,explain:(n===1?'The denominator is already rational.':('Rationalise: '+combined+'.'))+' '+rootWork+(rootWork.endsWith('.')?' ':'. ')+'After extracting: '+extracted+'. '+coefficientWork+' Final answer: '+exact+'.'};
}
const presets=[[6,3,12,1],[3,12,12,1],[3,1,1,12],[2,6,1,2],[5,8,2,6],[4,1,2,5],[1,18,2,2],[9,8,6,6],[-6,20,12,1]];
const banks={
 cancel:[[6,2,10,1],[8,3,12,1],[9,5,15,1],[12,7,18,1],[10,6,25,1],[14,11,21,1],[15,2,20,1],[16,5,24,1],[18,3,27,1],[20,7,30,1],[-12,2,18,1],[24,13,36,1]],
 extract:[[1,12,5,1],[1,18,7,1],[1,50,3,1],[2,20,14,1],[3,27,10,1],[4,32,25,1],[1,72,10,1],[3,48,8,1],[2,75,15,1],[5,12,18,1],[1,45,12,1],[3,98,14,1]],
 rationalise:[[6,1,1,3],[8,1,2,2],[10,1,1,5],[4,1,2,5],[9,1,3,2],[14,1,2,7],[12,1,3,6],[6,1,4,3],[15,1,3,5],[8,1,4,2],[-6,1,2,3],[12,1,2,6]],
 mixed:[[3,1,1,12],[5,1,2,20],[2,6,1,2],[5,8,2,6],[9,8,6,6],[3,12,2,3],[1,18,2,2],[6,5,2,45],[4,3,2,12],[3,8,2,18],[1,50,3,2],[2,20,3,8]]
};
function questions(mode){return Object.entries(banks).flatMap(([group,rows])=>rows.map((row,i)=>({...model(...row),id:group+i,group}))).filter(q=>mode==='all'||q.group===mode);}
function stripOuter(s){while(s[0]==='('&&s.at(-1)===')'){let depth=0,closed=false;for(let i=0;i<s.length-1;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;if(depth===0){closed=true;break;}}if(closed)break;s=s.slice(1,-1);}return s;}
function reducedCoefficient(input,engine){
 // Verify a single square-free radical written with one reduced rational coefficient.
 // The exact shared checker has already established equality and checked square-free radicals.
 let s=stripOuter(engine.normalize(input).replace(/\s+/g,''));if(s[0]==='-'||s[0]==='+')s=stripOuter(s.slice(1));
 let count=0;s=s.replace(/sqrt(?:\((\d+)\)|(\d+))/g,()=>{count++;return 'R';});if(count!==1)return false;
 let prev;do{prev=s;s=s.replace(/\((R|\d+|\d+\*?R|R\*?\d+)\)/g,'$1');}while(s!==prev);s=stripOuter(s);
 // Accept conventional equivalent placement of the single radical and the reduced coefficient.
 let m=s.match(/^(\d*)\*?R(?:\/(\d+))?$/),p,d,explicit=false;
 if(m){p=m[1]||'1';d=m[2]||'1';explicit=!!m[2];}
 else if((m=s.match(/^R\*?(\d+)(?:\/(\d+))?$/))){p=m[1];d=m[2]||'1';explicit=!!m[2];}
 else if((m=s.match(/^\(?(\d+)\/(\d+)\)?\*?R$/))){p=m[1];d=m[2];explicit=true;}
 else if((m=s.match(/^R\*?\((\d+)\/(\d+)\)$/))){p=m[1];d=m[2];explicit=true;}
 else return false;
 if(p.length>15||d.length>15)return false;
 const pn=Number(p),dn=Number(d);
 return pn>0&&dn>0&&gcd(pn,dn)===1&&(!explicit||dn!==1);
}
function strictCheck(input,spec,engine){
 if(spec?.answer_type==='multi_part'&&Array.isArray(spec.parts)&&spec.parts.some(p=>p.require_reduced_surd_coefficient)&&Array.isArray(input)){
  const parts=spec.parts.map((p,i)=>strictCheck(input[i],p,engine)),good=parts.filter(p=>p.status==='correct').length;
  return good===parts.length?{status:'correct',message:'Correct — all parts!',parts}:{status:good?'partial':'incorrect',message:good+' of '+parts.length+' parts correct.',parts};
 }
 const result=engine.check(input,spec);
 if(result.status==='correct'&&spec?.require_reduced_surd_coefficient&&!reducedCoefficient(input,engine))return {status:'form',message:'Your value is equivalent, but write the coefficient as a reduced fraction (or whole number), with one square-free radical. For example, cancel 2√3/6 to √3/3.'};
 return result;
}
function installStrictChecker(){const engine=globalThis.NJAnswers;if(!engine||engine.sarStrict)return;globalThis.NJAnswers=Object.freeze({...engine,sarStrict:true,check:(v,spec)=>strictCheck(v,spec,engine)});}
function grade(q,v,engine){if(!String(v??'').trim())return {state:'empty',message:'Enter an exact simplified answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the worked solution instead.'};const result=engine.sarStrict?engine.check(v,q.spec):strictCheck(v,q.spec,engine);return result.status==='correct'?{state:'correct',message:'Correct! '+q.explain}:result.status==='form'?{state:'retry',message:result.message}:['invalid','unable'].includes(result.status)?{state:'retry',message:result.message}:{state:'retry',message:'Not quite. Rationalise if necessary, extract the largest square factor, then divide the coefficient and denominator by their common factor.'};}
function integer(s,min,max,nonzero=false){s=String(s??'').trim().replace('−','-');if(!/^[+-]?\d{1,3}$/.test(s)||+s<min||+s>max||nonzero&&+s===0)throw Error('Use whole numbers from '+min+' to '+max+(nonzero?', excluding zero.':'.'));return +s;}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,presets,grade,factor,reduce,integer,reducedCoefficient,strictCheck};
if(typeof document==='undefined')return;
// Fractions with products in the numerator and denominator, as well as single radical tokens.
const tokenRE=/(?<![\w\d])(?:\((?:\d*√\d+|\d+|[a-z])(?:\s*×\s*(?:\d*√\d+|\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])|\d+|[a-z])\/(?:\((?:\d*√\d+|\d+|[a-z])(?:\s*×\s*(?:\d*√\d+|\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])|\d+|[a-z])(?![\w\d])|\d*√\((?:\d+|[a-z])(?:\s*[×/]\s*(?:\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])/g;
function mn(tag,txt){const x=document.createElementNS(NS,tag);if(txt!==undefined)x.textContent=String(txt);return x;}
function splitTop(s,chr){let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;else if(depth===0&&s[i]===chr)return [s.slice(0,i).trim(),s.slice(i+1).trim()];}return null;}
function atom(s){s=s.trim();if(s[0]==='('&&s.at(-1)===')'&&!splitTop(s,'/'))return atom(s.slice(1,-1));const f=splitTop(s,'/');if(f){const a=mn('mfrac');a.append(atom(f[0]),atom(f[1]));return a;}const times=splitTop(s,'×');if(times){const a=mn('mrow');a.append(atom(times[0]),mn('mo','×'),atom(times[1]));return a;}const m=s.match(/^(\d*)√(?:\((.*)\)|(\d+|[a-z]))$/);if(m){const a=mn('mrow'),r=mn('msqrt');r.append(atom(m[2]||m[3]));if(m[1])a.append(mn('mn',m[1]));a.append(r);return a;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const m of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,m.index)));const math=mn('math');math.classList.add('sar-math');math.setAttribute('aria-label',m[0].replaceAll('√',' square root of ').replaceAll('/',' over ').replaceAll('×',' times '));math.append(atom(m[0]));parent.append(math);cursor=m.index+m[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=document.createElement('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function setup(){
 const by=id=>document.getElementById('sar-'+id),preset=by('preset');if(!preset)return;installStrictChecker();
 const nextStep=by('next-step'),back=by('back'),all=by('show-all'),error=by('error'),a=by('a'),m=by('m'),b=by('b'),n=by('n');let q,stage=0;
 function render(){
  appendExpression(by('original'),q.original);appendExpression(by('numerator-term'),q.numerator);appendExpression(by('denominator-term'),q.denominator);
  by('rational-panel').hidden=stage<1;by('extract-panel').hidden=stage<2;by('cancel-panel').hidden=stage<3;
  nextStep.textContent=[q.n===1?'Confirm rational denominator':'Rationalise denominator','Extract square factors','Cancel common factors and check','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;all.disabled=stage===3;
  if(stage>=1){by('rational-note').textContent=q.n===1?'The denominator is already rational. No rationalising multiplier is needed.':'Multiply the numerator and denominator by the same radical.';appendExpression(by('rational-work'),q.combined);appendExpression(by('raw'),q.raw);by('rational-state').textContent='Denominator = '+q.rawD+' (rational)';}
  if(stage>=2){appendExpression(by('root-work'),q.rootWork);appendExpression(by('extract'),q.extracted);by('square-state').textContent=q.r===1?'The root simplifies to a whole number.':'The remaining radicand '+q.r+' is square-free.';}
  if(stage>=3){appendExpression(by('coefficient'),q.coefficientWork);by('factor').textContent=q.g===1?'No common factor greater than 1':'Greatest common factor = '+q.g;appendExpression(by('result'),q.exact);by('coefficient-state').textContent='Coefficient and denominator are coprime';}
 }
 function load(row){q=model(...row);stage=0;[a.value,m.value,b.value,n.value]=row.map(String);error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const f of [a,m,b,n])f.addEventListener('input',()=>{preset.value='custom';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{load([integer(a.value,-50,50,true),integer(m.value,1,100),integer(b.value,1,100),integer(n.value,1,100)]);preset.value='custom';}catch(e){error.textContent=e.message;}});
 nextStep.addEventListener('click',()=>{if(stage<3){stage++;render();}});back.addEventListener('click',()=>{if(stage>0){stage--;render();}});all.addEventListener('click',()=>{stage=3;render();});load(presets[2]);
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
