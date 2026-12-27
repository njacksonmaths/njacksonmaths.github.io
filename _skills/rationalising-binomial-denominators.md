---
layout: skill
title: Rationalising Binomial Denominators
skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-binomial-denominators
objective: Rationalise a denominator containing two terms by multiplying by its conjugate, then simplify the exact result.
hero:
  left: 1/(3 + √2)
  right: (3 − √2)/7
  caption: Multiply by the conjugate to remove the surd from the denominator.
video_id: ''
video_title: Rationalising binomial denominators
video_plan:
- Identify the conjugate of a denominator containing two terms.
- Multiply numerator and denominator by the same conjugate.
- Expand the denominator using the difference of two squares; explain why the cross terms cancel.
- Expand and simplify the numerator, including cases with a surd numerator.
- Move a negative denominator sign to the numerator and cancel common numerical factors.
examples:
- heading: A sum in the denominator
  prompt: Rationalise and simplify 1/(3 + √2).
  steps:
  - The conjugate of 3 + √2 is 3 − √2.
  - Multiply the fraction by (3 − √2)/(3 − √2).
  - The numerator is 3 − √2. The denominator is 3² − (√2)² = 9 − 2 = 7.
  answer: (3 − √2)/7
  note: Changing only the sign of the second term creates the conjugate.
- heading: A difference in the denominator
  prompt: Rationalise and simplify 1/(4 − √5).
  steps:
  - The conjugate of 4 − √5 is 4 + √5.
  - Multiply by (4 + √5)/(4 + √5).
  - The numerator is 4 + √5. The denominator is 16 − 5 = 11.
  answer: (4 + √5)/11
  note: The denominator is a difference of squares even when the first denominator has a minus sign.
- heading: Cancel a common factor
  prompt: Rationalise and simplify 2/(4 + 2√3).
  steps:
  - Multiply by (4 − 2√3)/(4 − 2√3).
  - 'Expand the numerator: 2(4 − 2√3) = 8 − 4√3.'
  - The denominator is 4² − (2√3)² = 16 − 12 = 4.
  - Simplify (8 − 4√3)/4 by dividing every numerator term and the denominator by 4.
  answer: 2 − √3
  note: Remember to divide both numerator terms by the common factor.
- heading: A negative rational denominator
  prompt: Rationalise and simplify 1/(1 + √3).
  steps:
  - Multiply by (1 − √3)/(1 − √3).
  - The denominator is 1 − 3 = −2, giving (1 − √3)/(−2).
  - Multiply numerator and denominator by −1, changing both signs in the numerator.
  answer: (−1 + √3)/2
  note: A positive denominator is preferred in the final exact answer.
diagnostic:
- prompt: What is the conjugate of 5 − 2√3?
  options:
  - text: −5 + 2√3
    correct: false
    feedback: This is the negative of the original expression, not its conjugate.
  - text: 5 + 2√3
    correct: true
    feedback: Correct. Only the sign between the terms changes.
  - text: 5 − √3
    correct: false
    feedback: The coefficient 2 must not change.
  - text: 5 − 2√3
    correct: false
    feedback: This is the original expression.
- prompt: What is the denominator after multiplying 1/(2 + √7) by its conjugate over itself?
  options:
  - text: '11'
    correct: false
    feedback: The denominator is a difference, not a sum, of squares.
  - text: '3'
    correct: false
    feedback: Use 4 − 7, not 7 − 4.
  - text: −3
    correct: true
    feedback: Correct. 2² − (√7)² = 4 − 7 = −3.
  - text: 4 − 7√7
    correct: false
    feedback: Squaring √7 gives 7.
- prompt: Which is the fully simplified rationalised form of 2/(4 + 2√3)?
  options:
  - text: (8 − 4√3)/4
    correct: false
    feedback: Equivalent, but there is still a common numerical factor of 4.
  - text: 2 − 4√3
    correct: false
    feedback: Divide both numerator terms by 4.
  - text: 2 + √3
    correct: false
    feedback: The signs of the two terms are not correct.
  - text: 2 − √3
    correct: true
    feedback: Correct. Every numerator coefficient and the denominator have been divided by 4.
practice:
- heading: Use the conjugate
  items:
  - prompt: Rationalise and simplify 1/(2 + √3).
    solution: Multiply by (2 − √3)/(2 − √3). The denominator is 4 − 3 = 1, giving 2 − √3.
    answer_type: surd
    require_rationalised_binomial: true
    answer: 2-sqrt(3)
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 1/(4 + √7).
    solution: Multiply by (4 − √7)/(4 − √7). The denominator is 16 − 7 = 9, giving (4 − √7)/9.
    answer_type: surd
    require_rationalised_binomial: true
    answer: (4-sqrt(7))/9
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 1/(3 − √5).
    solution: Multiply by (3 + √5)/(3 + √5). The denominator is 9 − 5 = 4, giving (3 + √5)/4.
    answer_type: surd
    require_rationalised_binomial: true
    answer: (3+sqrt(5))/4
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 1/(2 − √7).
    solution: 'Multiply by (2 + √7)/(2 + √7). The denominator is 4 − 7 = −3. Change the signs of both numerator terms and denominator: (−2 − √7)/3.'
    answer_type: surd
    require_rationalised_binomial: true
    answer: (-2-sqrt(7))/3
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
- heading: Coefficients and common factors
  items:
  - prompt: Rationalise and simplify 3/(5 + 2√2).
    solution: 'Multiply by (5 − 2√2)/(5 − 2√2). The numerator is 15 − 6√2 and denominator is 25 − 8 = 17. Answer: (15 − 6√2)/17.'
    answer_type: surd
    require_rationalised_binomial: true
    answer: (15-6sqrt(2))/17
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 2/(3 − √7).
    solution: Multiply by (3 + √7)/(3 + √7). The result is (6 + 2√7)/2 = 3 + √7.
    answer_type: surd
    require_rationalised_binomial: true
    answer: 3+sqrt(7)
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 4/(4 + 2√3).
    solution: Multiply by (4 − 2√3)/(4 − 2√3). The result is (16 − 8√3)/(16 − 12) = (16 − 8√3)/4 = 4 − 2√3.
    answer_type: surd
    require_rationalised_binomial: true
    answer: 4-2sqrt(3)
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 2/(1 − √5).
    solution: Multiply by (1 + √5)/(1 + √5). The result is (2 + 2√5)/(−4). Divide by −2 to obtain (−1 − √5)/2.
    answer_type: surd
    require_rationalised_binomial: true
    answer: (-1-sqrt(5))/2
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
- heading: Surds in both terms or in the numerator
  items:
  - prompt: Rationalise and simplify √2/(3 + √2).
    solution: 'Multiply by (3 − √2)/(3 − √2). The numerator is 3√2 − 2, and denominator is 9 − 2 = 7. Answer: (−2 + 3√2)/7.'
    answer_type: surd
    require_rationalised_binomial: true
    answer: (-2+3sqrt(2))/7
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify √3/(2 − √3).
    solution: 'Multiply by (2 + √3)/(2 + √3). The numerator is 2√3 + 3 and denominator is 4 − 3 = 1. Answer: 3 + 2√3.'
    answer_type: surd
    require_rationalised_binomial: true
    answer: 3+2sqrt(3)
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 1/(√5 + √2).
    solution: Multiply by (√5 − √2)/(√5 − √2). The denominator is 5 − 2 = 3, giving (√5 − √2)/3.
    answer_type: surd
    require_rationalised_binomial: true
    answer: (sqrt(5)-sqrt(2))/3
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - prompt: Rationalise and simplify 2/(3 + √8).
    solution: 'Multiply by (3 − √8)/(3 − √8). The denominator is 9 − 8 = 1. Expand the numerator and use √8 = 2√2: 6 − 4√2.'
    answer_type: surd
    require_rationalised_binomial: true
    answer: 6-4sqrt(2)
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
challenge:
  prompt: (a) Rationalise and simplify 2/(5 + √7). (b) Rationalise and simplify 2/(5 − √7). (c) Find the exact sum of the two original fractions. Explain why their surd terms cancel.
  answer_type: multi_part
  parts:
  - label: a) First exact value
    answer_type: surd
    require_rationalised_binomial: true
    answer: (5-sqrt(7))/9
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - label: b) Second exact value
    answer_type: surd
    require_rationalised_binomial: true
    answer: (5+sqrt(7))/9
    input_hint: Enter (a+b*sqrt(c))/d or equivalent simplified separate fractions.
  - label: c) Exact sum
    answer_type: fraction
    required_form: simplest_form
    answer: 10/9
  solution: (a) Multiply by (5 − √7)/(5 − √7). Denominator 25 − 7 = 18, so (10 − 2√7)/18 = (5 − √7)/9. (b) Similarly, (10 + 2√7)/18 = (5 + √7)/9. (c) The two fractions have the same denominator and opposite surd terms, leaving 10/9.
related:
- kind: Prerequisite
  title: Products of Conjugate Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--products-of-conjugate-surds
  description: Use the difference of two squares.
- kind: Prerequisite
  title: Rationalising Single-Surd Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-single-surd-denominators
  description: Understand multiplying numerator and denominator by the same expression.
- kind: Related skill
  title: Expanding Brackets Containing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--expanding-brackets-containing-surds
  description: Expand products involving radicals.
- kind: Related skill
  title: Simplifying After Rationalising
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--simplifying-after-rationalising
  description: Reduce common factors and simplify radicals.
- kind: Related skill
  title: Adding and Subtracting Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--adding-and-subtracting-surds
  description: Collect like radicals after expansion.
- kind: Next skill
  title: Writing Expressions from Words
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-expressions-from-words
  description: Begin the Algebra strand by translating words to expressions.
---
<style>
.rbd-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
.rbd-card,.rbd-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.rbd-card{background:white}.rbd-builder{background:#eef3f4;margin:12px 0}
.rbd-card h4,.rbd-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rbd-small{font-size:.88rem;color:#526877}
.rbd-eq{font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.rbd-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.rbd-rule .rbd-eq{margin:6px 0;font-size:clamp(1.15rem,3.5vw,1.65rem)}
.rbd-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.rbd-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.rbd-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.rbd-field select,.rbd-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.rbd-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rbd-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rbd-btn:disabled{opacity:.5;cursor:not-allowed}
.rbd-btn:focus-visible,.rbd-field input:focus-visible,.rbd-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.rbd-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.rbd-term-input{display:flex;align-items:end;gap:7px;min-width:0}
.rbd-term-input .rbd-field{flex:1 1 65px}
.rbd-root-symbol{font-size:1.5rem;font-weight:750;color:#23445e;padding-bottom:6px}
.rbd-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.08rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere}
.rbd-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.rbd-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.rbd-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.75rem);font-weight:800;color:#23445e;line-height:1.85;padding:8px 0;overflow-wrap:anywhere}
.rbd-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.rbd-feedback[data-state=correct]{color:#075d55}.rbd-feedback[data-state=retry]{color:#a63b25}
.rbd-builder [hidden]{display:none!important}
.rbd-panel{margin-top:14px}
.rbd-grid-wrap{margin:12px 0;overflow-x:auto;max-width:100%;border:1px solid #c6dce0;border-radius:10px;background:white}
.rbd-grid{width:100%;border-collapse:collapse;table-layout:fixed;min-width:300px;text-align:center}
.rbd-grid th,.rbd-grid td{padding:10px 8px;vertical-align:middle;border:1px solid #d5e0e8;overflow-wrap:normal}
.rbd-grid th{background:#eaf4ff;color:#245e90;font-weight:800;font-size:clamp(.95rem,2.6vw,1.3rem)}
.rbd-grid th:first-child{width:24%}.rbd-grid .rbd-left-head{background:#e4f4ef;color:#075d55}
.rbd-grid td{font-size:1rem}
.rbd-square{background:#edf8f5;color:#075d55}
.rbd-cross{background:#fff6e5;color:#78501a}
.rbd-cross.cancelled{background:#f5f1e9}
.rbd-cross.cancelled .rbd-cell-result{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:#9a5b18}
.rbd-cancel-label{display:block;font-size:.72rem;line-height:1.25;color:#78501a;font-weight:700;margin-top:5px}
.rbd-cell-equation{display:block;font-size:.91rem;line-height:1.7;word-break:normal}
.rbd-cell-result{display:block;font-size:clamp(1.08rem,3vw,1.4rem);font-weight:800;margin-top:4px;line-height:1.6}
.rbd-grid-caption{font-size:.88rem;color:#526877;text-align:left;padding:8px 10px;background:#fff;caption-side:top}
.rbd-cancel-box{border:1px solid #e6c58a;background:#fff8e9;color:#795617}
.rbd-cancel-box .rbd-eq{color:#795617}
.rbd-pair{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750}
.rbd-pair .cancel{border:1px solid #e6c58a;background:#fff8e9;border-radius:8px;padding:4px 12px;color:#795617;text-decoration:line-through;text-decoration-color:#9a5b18}
@media(max-width:620px){.rbd-layout{grid-template-columns:1fr}}
@media(max-width:440px){.rbd-builder,.rbd-card{padding:10px}.rbd-btn{font-size:.86rem}.rbd-grid th,.rbd-grid td{padding:7px 4px}.rbd-cell-equation{font-size:.86rem}}
@media print{.rbd-controls,.rbd-feedback{display:none!important}}
.rbd-balance{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center;padding:14px 6px;border:1px solid #c6dce0;background:#fff;border-radius:10px;font-size:clamp(1.3rem,3.8vw,1.9rem);font-weight:750;color:#23445e}
.rbd-factor{background:#fff8e9;color:#795617;padding:6px 9px;border:1px solid #e6c58a;border-radius:8px}
.rbd-numerator{background:#eaf4ff;border-color:#aacbea;color:#245e90}
.rbd-numerator .rbd-eq,.rbd-numerator h4{color:#245e90}
.rbd-denominator{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}
.rbd-denominator h4{color:#075d55}
.rbd-state{font-size:.8rem;font-weight:750;padding:5px 9px;border-radius:7px;display:inline-block;background:#e4f4ef;color:#075d55;border:1px solid #b9dbd2}
.rbd-valid{font-weight:700;color:#075d55}
.rbd-rule .rbd-eq,.rbd-question,.rbd-equation{line-height:2}
.rbd-math{font-size:1.15em}
.rbd-checks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.rbd-check{background:#e4f4ef;color:#075d55;border:1px solid #b9dbd2;border-radius:8px;padding:10px;font-weight:700;font-size:.88rem}
.rbd-stage{margin:12px 0;padding:12px;border:1px solid #c6dce0;border-radius:9px;background:white}
.rbd-stage h4{color:#23445e}
.rbd-factor-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px}
.rbd-factor-line .rbd-factor{font-size:1.2rem;font-weight:750}
@media(max-width:620px){.rbd-checks{grid-template-columns:1fr}}
.rbd-fraction-display{font-size:clamp(1.1rem,3.5vw,1.65rem);font-weight:750;text-align:center;line-height:2.1;overflow-wrap:anywhere}
.rbd-grid-wrap{overflow-x:auto;border:1px solid #c6dce0;border-radius:9px;background:white;margin:10px 0;max-width:100%}
.rbd-grid{width:100%;border-collapse:collapse;table-layout:fixed;text-align:center;min-width:300px}
.rbd-grid th,.rbd-grid td{padding:9px 6px;border:1px solid #d5e0e8;vertical-align:middle;font-size:clamp(.95rem,2.4vw,1.2rem);line-height:1.6}
.rbd-grid th{background:#eaf4ff;color:#245e90}
.rbd-grid th:first-child{width:24%}
.rbd-grid .rbd-left-head{background:#e4f4ef;color:#075d55}
.rbd-grid .rbd-cross{background:#fff6e5;color:#795617}
.rbd-grid .rbd-square{background:#e4f4ef;color:#075d55}
.rbd-grid .rbd-cross-result{text-decoration:line-through;text-decoration-color:#9a5b18;text-decoration-thickness:2px}
.rbd-grid .rbd-cell-result{display:block;font-weight:800;font-size:1.2rem}
.rbd-grid-caption{caption-side:top;text-align:left;color:#526877;font-size:.84rem;padding:8px}
.rbd-grid .rbd-small{display:block;font-size:.73rem;color:#795617}
.rbd-term-label{background:#eaf4ff;border:1px solid #aacbea;color:#245e90;border-radius:7px;padding:6px 10px;font-size:1.1rem;font-weight:750}
.rbd-term-label.changed{background:#fff8e9;border-color:#e6c58a;color:#795617}
.rbd-conjugate{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0}
.rbd-den-fields{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
@media(max-width:620px){.rbd-den-fields{grid-template-columns:1fr}}
</style>
<div class="knowledge-text">
<h3>Choose the conjugate</h3><p>A binomial contains two terms. To rationalise a denominator containing two unlike terms, multiply numerator and denominator by the conjugate: keep the terms themselves unchanged and reverse the sign between them.</p>
<div class="rbd-layout"><div class="rbd-card rbd-numerator"><h4>Denominator</h4><p class="rbd-fraction-display">3 + <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2"><mrow><msqrt><mn>2</mn></msqrt></mrow></math></p><p>Original sign: plus</p></div><div class="rbd-card rbd-denominator"><h4>Conjugate</h4><p class="rbd-fraction-display">3 − <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2"><mrow><msqrt><mn>2</mn></msqrt></mrow></math></p><p>Opposite sign: minus</p></div></div>
<h3>Why the denominator becomes rational</h3><p>The product of conjugates is the difference of two squares: (A + B)(A − B) = A² − B². The two cross products cancel.</p>
<div class="rbd-grid-wrap"><table class="rbd-grid"><caption class="rbd-grid-caption">Expanding (3 + √2)(3 − √2)</caption><thead><tr><th>×</th><th scope="col">3</th><th scope="col">−<math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2"><mrow><msqrt><mn>2</mn></msqrt></mrow></math></th></tr></thead><tbody><tr><th scope="row" class="rbd-left-head">3</th><td class="rbd-square">9</td><td class="rbd-cross"><span class="rbd-cross-result">−<math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 2"><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></math></span><span class="rbd-small">Cancels</span></td></tr><tr><th scope="row" class="rbd-left-head"><math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2"><mrow><msqrt><mn>2</mn></msqrt></mrow></math></th><td class="rbd-cross"><span class="rbd-cross-result"><math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 2"><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></math></span><span class="rbd-small">Cancels</span></td><td class="rbd-square">−2</td></tr></tbody></table></div>
<div class="rbd-rule"><p class="rbd-eq">−<math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 2"><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></math> + <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 2"><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></math> = 0</p><p class="rbd-eq">3² − (<math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2"><mrow><msqrt><mn>2</mn></msqrt></mrow></math>)² = 9 − 2 = 7</p></div>
<h3>Multiply the whole fraction by the conjugate over itself</h3><p>The multiplying fraction equals 1, so the value of the original fraction does not change.</p>
<div class="rbd-balance"><math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over (3 +  square root of 2)"><mfrac><mn>1</mn><mrow><mn>3</mn><mo>+</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow></mfrac></math> × <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(3 −  square root of 2) over (3 −  square root of 2)"><mfrac><mrow><mn>3</mn><mo>−</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow><mrow><mn>3</mn><mo>−</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow></mfrac></math> = <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(3 −  square root of 2) over 7"><mfrac><mrow><mn>3</mn><mo>−</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow><mn>7</mn></mfrac></math></div>
<p>Expand the numerator as well as the denominator. If the original numerator contains a surd, multiply it by each term of the conjugate.</p>
<div class="rbd-rule"><p class="rbd-eq"><math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2 over (3 +  square root of 2)"><mfrac><mrow><msqrt><mn>2</mn></msqrt></mrow><mrow><mn>3</mn><mo>+</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow></mfrac></math> × <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(3 −  square root of 2) over (3 −  square root of 2)"><mfrac><mrow><mn>3</mn><mo>−</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow><mrow><mn>3</mn><mo>−</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow></mfrac></math> = <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(3 square root of 2 − 2) over 7"><mfrac><mrow><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow><mo>−</mo><mn>2</mn></mrow><mn>7</mn></mfrac></math></p><p>When both denominator terms are irrational, use the same identity.</p><p class="rbd-eq"><math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over ( square root of 5 +  square root of 2)"><mfrac><mn>1</mn><mrow><mrow><msqrt><mn>5</mn></msqrt></mrow><mo>+</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow></mfrac></math> = <math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="( square root of 5 −  square root of 2) over 3"><mfrac><mrow><mrow><msqrt><mn>5</mn></msqrt></mrow><mo>−</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow><mn>3</mn></mfrac></math></p></div>
<h3>Finish simplifying</h3><p>Extract square factors, collect like terms, move a negative denominator sign into the numerator if necessary, and cancel any common factor of all numerator coefficients and the denominator.</p>
<div class="rbd-checks"><div class="rbd-check">✓ Rational denominator</div><div class="rbd-check">✓ Simplified radicals</div><div class="rbd-check">✓ Positive, reduced denominator</div></div>
<div class="rbd-builder"><h4>Interactive conjugate explorer</h4><p>Choose an example or enter your own fraction. Reveal the conjugate, expand using the product grid and simplify.</p>
<div class="rbd-controls"><label class="rbd-field" for="rbd-preset">Example<select id="rbd-preset"><option value="0" selected>Sum in the denominator</option><option value="1">Difference in the denominator</option><option value="2">Negative rational denominator</option><option value="3">Surd coefficient in denominator</option><option value="4">Cancel common numerical factors</option><option value="5">Surd numerator</option><option value="6">Two irrational denominator terms</option><option value="7">Simplifies to a binomial</option><option value="8">Negative denominator after expansion</option><option value="custom">Custom fraction</option></select></label></div>
<form id="rbd-custom-form" novalidate><div class="rbd-input-card"><h4>Numerator</h4><div class="rbd-term-input"><label class="rbd-field" for="rbd-p">Coefficient<input id="rbd-p" type="text" maxlength="3" inputmode="numeric" autocomplete="off" value="1"></label><span class="rbd-root-symbol" aria-hidden="true">√</span><label class="rbd-field" for="rbd-m">Radicand<input id="rbd-m" type="text" maxlength="3" inputmode="numeric" autocomplete="off" value="1"></label></div></div><div class="rbd-input-card"><h4>Denominator: first term + signed second term</h4><div class="rbd-den-fields"><div class="rbd-term-input"><label class="rbd-field" for="rbd-a">First coefficient<input id="rbd-a" type="text" maxlength="3" inputmode="numeric" autocomplete="off" value="3"></label><span class="rbd-root-symbol" aria-hidden="true">√</span><label class="rbd-field" for="rbd-r">First radicand<input id="rbd-r" type="text" maxlength="3" inputmode="numeric" autocomplete="off" value="1"></label></div><div class="rbd-term-input"><label class="rbd-field" for="rbd-b">Second (signed) coefficient<input id="rbd-b" type="text" maxlength="3" inputmode="numeric" autocomplete="off" value="1"></label><span class="rbd-root-symbol" aria-hidden="true">√</span><label class="rbd-field" for="rbd-n">Second radicand<input id="rbd-n" type="text" maxlength="3" inputmode="numeric" autocomplete="off" value="2"></label></div></div></div><div class="rbd-controls"><button type="submit" class="rbd-btn">Apply fraction</button></div></form>
<p class="rbd-small">Use non-zero signed numerator and second coefficients from −12 to 12, positive first denominator coefficients 1–12 and radicands 1–100. Radicand 1 represents a whole number. A negative second coefficient produces a minus sign. If denominator terms simplify to like surds, collect them first.</p><p id="rbd-error" class="rbd-error" role="status"></p>
<div class="rbd-equation" id="rbd-original"><math class="rbd-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over (3 +  square root of 2)"><mfrac><mn>1</mn><mrow><mn>3</mn><mo>+</mo><mrow><msqrt><mn>2</mn></msqrt></mrow></mrow></mfrac></math></div><div class="rbd-controls"><button id="rbd-next-step" class="rbd-btn" type="button">Choose the conjugate</button><button id="rbd-back" class="rbd-btn secondary" type="button" disabled>Back a step</button><button id="rbd-show-all" class="rbd-btn secondary" type="button">Show all steps</button></div>
<div id="rbd-multiplier-panel" class="rbd-panel rbd-stage" hidden><h4>1. Multiply by the conjugate over itself</h4><div class="rbd-layout"><div class="rbd-card"><h4>Original denominator</h4><p class="rbd-fraction-display" id="rbd-den-original"></p></div><div class="rbd-card rbd-denominator"><h4>Conjugate</h4><p class="rbd-fraction-display" id="rbd-conjugate"></p></div></div><div class="rbd-balance"><span id="rbd-base-fraction"></span><span>×</span><span id="rbd-multiplier"></span></div></div>
<div id="rbd-product-panel" class="rbd-panel rbd-stage" hidden><h4>2. Expand both numerator and denominator</h4><p>Multiply the numerator by each conjugate term.</p><p class="rbd-eq" id="rbd-num-work"></p><p>Expand the denominator. The opposite products cancel.</p><div class="rbd-grid-wrap" id="rbd-grid"></div><div class="rbd-rule rbd-cancel-box"><p class="rbd-eq" id="rbd-cross"></p></div><p class="rbd-eq" id="rbd-den-work"></p><p class="rbd-equation" id="rbd-raw"></p></div>
<div id="rbd-result-panel" class="rbd-panel rbd-stage" hidden><h4>3. Simplify the exact fraction</h4><p id="rbd-sign-note"></p><p class="rbd-eq" id="rbd-positive"></p><p id="rbd-factor"></p><p class="rbd-equation" id="rbd-result" aria-live="polite"></p><div class="rbd-checks"><div class="rbd-check">✓ Rational denominator</div><div class="rbd-check">✓ Simplified radicals</div><div class="rbd-check">✓ Reduced, positive denominator</div></div></div></div>
<h3>Practise rationalising binomials</h3>
<div class="rbd-builder"><div class="rbd-controls"><label class="rbd-field" for="rbd-mode">Question type<select id="rbd-mode"><option value="plus">Sum in denominator</option><option value="minus">Difference in denominator</option><option value="scaled">Coefficients and common factors</option><option value="radical">Surd numerators and two surds</option><option value="all" selected>Mixed practice</option></select></label><button class="rbd-btn secondary" id="rbd-reset" type="button">Reset practice</button></div><div class="rbd-recall"><p class="rbd-small" id="rbd-round">Question 1</p><p>Rationalise the denominator and give the simplest exact answer.</p><div class="rbd-question" id="rbd-question" aria-live="polite"></div><form id="rbd-answer-form" novalidate><div class="rbd-controls"><label class="rbd-field" for="rbd-answer">Simplest exact answer<input id="rbd-answer" type="text" maxlength="180" autocomplete="off" placeholder="e.g. (3-sqrt(2))/7"></label><button type="submit" class="rbd-btn" id="rbd-check">Check answer</button></div></form><p class="rbd-small">Use sqrt(...) or √ for roots. Put the whole numerator in brackets if typing a single fraction. Equivalent reduced separate fractions are also accepted.</p><p class="rbd-feedback" id="rbd-feedback" role="status"></p><div class="rbd-controls"><button class="rbd-btn secondary" id="rbd-reveal" type="button">Reveal answer</button><button class="rbd-btn" id="rbd-next" type="button" disabled>Next question</button></div><p class="rbd-small" id="rbd-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="rbd-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the explorer and trainer. The static examples and worked solutions remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> multiplying only the denominator; changing the sign of both terms rather than the sign between them; forgetting to expand the numerator; adding instead of subtracting the squares; and cancelling a factor from just one numerator term.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall products of conjugate surds, rationalising single-surd denominators, and simplifying after rationalising.</p></div></div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1;}
function factor(n){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return [k,n/(k*k)];}
function simp([p,n]){const [k,r]=factor(n);return [p*k,r];}
function term([p,n],ascii=false){const a=Math.abs(p),sign=p<0?(ascii?'-':'−'):'';if(!p)return '0';return sign+(n===1?String(a):(a===1?'':String(a))+(ascii?'sqrt('+n+')':'√'+n));}
function expr(ts,ascii=false){return ts.filter(t=>t[0]).map(([p,n],i)=>i===0?term([p,n],ascii):(p<0?(ascii?' - ':' − '):' + ')+term([Math.abs(p),n],ascii)).join('')||'0';}
function neg([p,n]){return [-p,n];}
function product(a,b){return [a[0]*b[0],a[1]*b[1]];}
function combine(ts){const map=new Map();for(const [p,n] of ts.map(simp))map.set(n,(map.get(n)||0)+p);return [...map.entries()].sort((a,b)=>a[0]-b[0]).filter(([,p])=>p).map(([n,p])=>[p,n]);}
function frac(ts,d,ascii=false){const s=expr(ts,ascii);return d===1?s:(ts.length>1?'('+s+')':s)+'/'+(d<0?'('+(ascii?'-':'−')+(-d)+')':d);}
function factorText(t){return t[0]<0?'('+term(t)+')':term(t);}
function productEquation(a,b){const raw=product(a,b),s=simp(raw),rawText=term(raw),result=term(s),source=term(a)+' × '+factorText(b);return {a,b,source,raw,s,result,work:source+' = '+rawText+(rawText===result?'':' = '+result)};}
function model(p,m,a,r,b,n){
 if(![p,m,a,r,b,n].every(Number.isInteger)||!p||Math.abs(p)>12||a<1||a>12||!b||Math.abs(b)>12||[m,r,n].some(x=>x<1||x>100))throw Error('Use non-zero signed coefficients up to 12, a positive first denominator coefficient and radicands from 1 to 100.');
 const P=[p,m],A=[a,r],B=[b,n],SA=simp(A),SB=simp(B);
 if(SA[1]===SB[1])throw Error('The denominator terms simplify to the same radical part. Collect them first and use the single-surd method if needed.');
 if(SA[1]===1&&SB[1]===1)throw Error('The denominator is already rational.');
 const D=a*a*r-b*b*n;if(!D)throw Error('The conjugate would be zero. Simplify the denominator first.');
 const den='('+expr([A,B])+')',conjugate='('+expr([A,neg(B)])+')',original=term(P)+'/'+den,multiplier=conjugate+'/'+conjugate;
 const cells=[A,B].flatMap((x,i)=>[A,neg(B)].map((y,j)=>({...productEquation(x,y),i,j})));
 const numProducts=[productEquation(P,A),productEquation(P,neg(B))],rawTerms=numProducts.map(c=>c.s),numerator=combine(rawTerms),sgn=D<0?-1:1,positive=numerator.map(([c,k])=>[sgn*c,k]);let g=Math.abs(D);for(const [c] of positive)g=gcd(g,c);const finalTerms=positive.map(([c,k])=>[c/g,k]),d=Math.abs(D)/g;
 const result=frac(finalTerms,d),answer=frac(finalTerms,d,true);
 const rawNum=expr(numerator),rawFraction=frac(numerator,D),positiveFraction=frac(positive,Math.abs(D));
 const cross=expr([cells[1].s,cells[2].s])+' = 0',denWork='('+term(A)+')² − ('+term([Math.abs(b),n])+')² = '+a*a*r+' − '+b*b*n+' = '+String(D).replace('-','−');
 const spec={answer_type:'surd',answer,require_rationalised_binomial:true,input_hint:'Enter (a+b*sqrt(c))/d, or an equivalent sum of simplified fractions. Keep the denominator rational.'};
 return {p,m,a,r,b,n,P,A,B,D,d,g,den,conjugate,original,multiplier,cells,numProducts,numerator,positive,finalTerms,rawNum,rawFraction,positiveFraction,result,answer,spec,cross,denWork,explain:'Multiply by '+multiplier+'. The numerator products are '+numProducts.map(x=>x.work).join('; ')+'. Denominator: '+denWork+'. Rationalised fraction: '+rawFraction+'. '+(D<0?'Move the negative sign into the numerator. ':'')+(g>1?'Cancel common factor '+g+'. ':'')+'Simplest answer: '+result+'.'};
}
const presets=[[1,1,3,1,1,2],[1,1,4,1,-1,5],[1,1,1,1,1,3],[3,1,5,1,2,2],[2,1,4,1,2,3],[1,2,3,1,1,2],[1,1,1,5,1,2],[2,1,3,1,-1,7],[1,1,1,1,-1,5]];
const banks={
 plus:[[1,1,2,1,1,3],[1,1,3,1,1,5],[1,1,4,1,1,7],[1,1,2,1,1,5],[1,1,5,1,1,6],[1,1,3,1,1,2],[1,1,1,1,1,7],[1,1,6,1,1,11],[1,1,4,1,1,6],[1,1,5,1,1,13],[1,1,2,1,1,7],[1,1,3,1,1,10]],
 minus:[[1,1,2,1,-1,2],[1,1,3,1,-1,5],[1,1,4,1,-1,7],[1,1,1,1,-1,3],[1,1,5,1,-1,6],[1,1,3,1,-1,2],[1,1,2,1,-1,7],[1,1,6,1,-1,11],[1,1,4,1,-1,6],[1,1,5,1,-1,13],[1,1,3,1,-1,10],[1,1,4,1,-1,2]],
 scaled:[[2,1,3,1,1,5],[3,1,5,1,2,2],[2,1,4,1,2,3],[5,1,4,1,-2,3],[3,1,2,1,2,5],[4,1,5,1,-2,3],[2,1,3,1,-1,7],[6,1,5,1,1,7],[3,1,4,1,3,2],[5,1,1,1,-2,3],[4,1,3,1,2,5],[2,1,6,1,-2,7]],
 radical:[[1,2,3,1,1,2],[1,3,2,1,-1,3],[2,5,4,1,1,5],[1,2,1,1,1,3],[1,1,1,5,1,2],[1,1,1,7,-1,3],[2,1,2,3,1,2],[1,3,1,7,1,3],[1,1,1,2,-1,5],[1,1,1,1,1,8],[3,2,1,1,-1,2],[2,3,2,2,-1,5]]
};
function questions(mode){return Object.entries(banks).flatMap(([group,rows])=>rows.map((row,i)=>({...model(...row),id:group+i,group}))).filter(q=>mode==='all'||q.group===mode);}
function stripOuter(s){while(s[0]==='('&&s.at(-1)===')'){let depth=0,closed=false;for(let i=0;i<s.length-1;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;if(depth===0){closed=true;break;}}if(closed)break;s=s.slice(1,-1);}return s;}
function cutTop(s,ch){let level=0;for(let i=0;i<s.length;i++){if(s[i]==='(')level++;else if(s[i]===')')level--;else if(level===0&&s[i]===ch)return [s.slice(0,i),s.slice(i+1)];}return null;}
function splitSum(s){
 s=stripOuter(s);let depth=0,start=0,out=[];
 for(let i=0;i<s.length;i++){const c=s[i];if(c==='(')depth++;else if(c===')')depth--;else if(depth===0&&i>start&&['+','-'].includes(c)&&!['*','/','+','-','^'].includes(s[i-1])){out.push(s.slice(start,i));start=i;}}
 out.push(s.slice(start));return out;
}
function stripTermSign(s){s=stripOuter(s);let sign=1;while(s[0]==='+'||s[0]==='-'){if(s[0]==='-')sign*=-1;s=stripOuter(s.slice(1));}return {s,sign};}
function parseMonomial(input){let {s,sign}=stripTermSign(input);
 let m=s.match(/^\d+$/);if(m){let p=Number(s);return Number.isSafeInteger(p)&&p>0?[sign*p,1]:null;}
 m=s.match(/^(\d*)\*?sqrt(?:\((\d+)\)|(\d+))$/);if(!m){m=s.match(/^sqrt(?:\((\d+)\)|(\d+))\*?(\d+)$/);if(!m)return null;m=[m[0],m[3],m[1],m[2]];}
 const c=Number(m[1]||1),r=Number(m[2]||m[3]);if(!Number.isSafeInteger(c)||!Number.isSafeInteger(r)||c<1||r<=1||r>1000000||factor(r)[0]!==1)return null;return [sign*c,r];
}
function positiveDen(s){s=stripOuter(s);if(!/^\d+$/.test(s))return null;const n=Number(s);return Number.isSafeInteger(n)&&n>1?n:null;}
function parseSeparated(s){
 let {s:t,sign}=stripTermSign(s);const f=cutTop(t,'/');
 if(f){const d=positiveDen(f[1]),m=parseMonomial(f[0]);if(d&&m&&gcd(m[0],d)===1)return [sign*m[0],m[1],d];}
 else {const m=parseMonomial(t);if(m)return [sign*m[0],m[1],1];}
 // A reduced fraction coefficient may be written before or after the radical.
 let m=t.match(/^\(?(\d+)\/(\d+)\)?\*?sqrt(?:\((\d+)\)|(\d+))$/);
 if(!m){const z=t.match(/^sqrt(?:\((\d+)\)|(\d+))\*?\((\d+)\/(\d+)\)$/);if(z)m=[z[0],z[3],z[4],z[1],z[2]];}
 if(m){const c=Number(m[1]),d=Number(m[2]),r=Number(m[3]||m[4]);if(Number.isSafeInteger(c)&&Number.isSafeInteger(d)&&c>0&&d>1&&gcd(c,d)===1&&r>1&&r<=1000000&&factor(r)[0]===1)return [sign*c,r,d];}
 return null;
}
function fullyRationalised(input,engine){
 const s=stripOuter(engine.normalize(input).replace(/\s+/g,''));const whole=stripTermSign(s),f=cutTop(whole.s,'/');
 if(f){const d=positiveDen(f[1]);if(d){
  const l=stripTermSign(f[0]),pieces=splitSum(l.s);
  if(pieces.length<=2){
   const ts=pieces.map(parseMonomial);if(ts.every(Boolean)&&new Set(ts.map(t=>t[1])).size===ts.length){let g=d;for(const t of ts)g=gcd(g,t[0]);if(g===1)return true;}
  }
 }}
 // Also accept an expanded sum of individually reduced rational-denominator terms.
 const pieces=splitSum(s);if(pieces.length>2)return false;
 const ts=pieces.map(parseSeparated);return ts.every(Boolean)&&new Set(ts.map(t=>t[1])).size===ts.length;
}
function strictCheck(input,spec,engine){
 if(spec?.answer_type==='multi_part'&&Array.isArray(spec.parts)&&spec.parts.some(p=>p.require_rationalised_binomial)&&Array.isArray(input)){
  const parts=spec.parts.map((p,i)=>strictCheck(input[i],p,engine)),good=parts.filter(p=>p.status==='correct').length;
  return good===parts.length?{status:'correct',message:'Correct — all parts!',parts}:{status:good?'partial':'incorrect',message:good+' of '+parts.length+' parts correct.',parts};
 }
 const result=engine.check(input,spec);if(!spec?.require_rationalised_binomial)return result;
 if(result.status==='correct'&&!fullyRationalised(input,engine))return {status:'form',message:'Your value is equivalent. Expand the numerator, remove all surds from the denominator, simplify the radicals and reduce common numerical factors. Give a positive denominator.'};
 return result;
}
function installStrictChecker(){const engine=globalThis.NJAnswers;if(!engine||engine.rbdStrict)return;globalThis.NJAnswers=Object.freeze({...engine,rbdStrict:true,check:(v,spec)=>strictCheck(v,spec,engine)});}
function grade(q,v,engine){if(!String(v??'').trim())return {state:'empty',message:'Enter an exact rationalised answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the worked solution instead.'};const result=engine.rbdStrict?engine.check(v,q.spec):strictCheck(v,q.spec,engine);return result.status==='correct'?{state:'correct',message:'Correct! '+q.explain}:result.status==='form'?{state:'retry',message:result.message}:['invalid','unable'].includes(result.status)?{state:'retry',message:result.message}:{state:'retry',message:'Not quite. Multiply the entire numerator and denominator by the conjugate. Expand the numerator and use the difference of two squares for the denominator.'};}
function integer(s,min,max,nonzero=false){s=String(s??'').trim().replace('−','-');if(!/^[+-]?\d{1,3}$/.test(s)||+s<min||+s>max||nonzero&&+s===0)throw Error('Use whole numbers from '+min+' to '+max+(nonzero?', excluding zero.':'.'));return +s;}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,presets,grade,factor,integer,strictCheck,fullyRationalised};
if(typeof document==='undefined')return;
const simple='(?:\\d*√(?:\\d+|[a-z])|\\d+|[a-z])';
const group='\\([−-]?'+simple+'(?:\\s*[+−×-]\\s*'+simple+')*\\)';
const fracToken='(?<![\\w\\d])(?:'+group+'|'+simple+')/(?:'+group+'|'+simple+')(?![\\w\\d])';
const tokenRE=new RegExp(fracToken+'|\\d*√\\((?:\\d+|[a-z])(?:\\s*[×/]\\s*(?:\\d+|[a-z]))+\\)|\\d*√(?:\\d+|[a-z])','g');
function mn(tag,txt){const x=document.createElementNS(NS,tag);if(txt!==undefined)x.textContent=String(txt);return x;}
function atom(str){let s=stripOuter(str.trim()),f=cutTop(s,'/');if(f){const a=mn('mfrac');a.append(atom(f[0]),atom(f[1]));return a;}
 let depth=0;for(let i=0;i<s.length;i++){let ch=s[i];if(ch==='(')depth++;else if(ch===')')depth--;else if(i>0&&depth===0&&['+','−','-'].includes(ch)){const a=mn('mrow');a.append(atom(s.slice(0,i)),mn('mo',ch==='-'?'−':ch),atom(s.slice(i+1)));return a;}}
 if(/^[−-]/.test(s)){const a=mn('mrow');a.append(mn('mo','−'),atom(s.slice(1)));return a;}
 const times=cutTop(s,'×');if(times){const a=mn('mrow');a.append(atom(times[0]),mn('mo','×'),atom(times[1]));return a;}
 const m=s.match(/^(\d*)√(?:\((.*)\)|(\d+|[a-z]))$/);if(m){const a=mn('mrow'),r=mn('msqrt');r.append(atom(m[2]||m[3]));if(m[1])a.append(mn('mn',m[1]));a.append(r);return a;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const m of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,m.index)));const math=mn('math');math.classList.add('rbd-math');math.setAttribute('aria-label',m[0].replaceAll('√',' square root of ').replaceAll('/',' over ').replaceAll('×',' times '));math.append(atom(m[0]));parent.append(math);cursor=m.index+m[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=document.createElement('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function setup(){
 const by=id=>document.getElementById('rbd-'+id),preset=by('preset');if(!preset)return;installStrictChecker();
 const nextStep=by('next-step'),back=by('back'),all=by('show-all'),error=by('error'),fields=['p','m','a','r','b','n'].map(by);let q,stage=0;
 function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
 function grid(){const table=el('table','rbd-grid'),caption=el('caption','rbd-grid-caption','Multiply each term by each term. The two highlighted cross products cancel.');table.append(caption);
  let row=el('tr');row.append(el('th','','×'));for(const t of [q.A,neg(q.B)]){const h=el('th');h.setAttribute('scope','col');appendExpression(h,term(t));row.append(h);}const head=el('thead');head.append(row);table.append(head);const body=el('tbody');
  [q.A,q.B].forEach((t,i)=>{row=el('tr');const h=el('th','rbd-left-head');h.setAttribute('scope','row');appendExpression(h,term(t));row.append(h);q.cells.filter(c=>c.i===i).forEach(c=>{const cross=c.i!==c.j,cell=el('td',cross?'rbd-cross':'rbd-square'),work=el('span','rbd-cell-equation'),result=el('span','rbd-cell-result'+(cross?' rbd-cross-result':''));appendExpression(work,c.source);appendExpression(result,c.result);cell.append(work,result);if(cross)cell.append(el('span','rbd-small','Cancels'));row.append(cell);});body.append(row);});table.append(body);by('grid').replaceChildren(table);
 }
 function render(){
  appendExpression(by('original'),q.original);
  by('multiplier-panel').hidden=stage<1;by('product-panel').hidden=stage<2;by('result-panel').hidden=stage<3;
  nextStep.textContent=['Choose the conjugate','Expand and cancel','Normalise and simplify','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;all.disabled=stage===3;
  if(stage>=1){appendExpression(by('den-original'),q.den);appendExpression(by('conjugate'),q.conjugate);appendExpression(by('base-fraction'),q.original);appendExpression(by('multiplier'),q.multiplier);}
  if(stage>=2){appendExpression(by('num-work'),q.numProducts.map(p=>p.work).join('; '));grid();appendExpression(by('cross'),q.cross);appendExpression(by('den-work'),q.denWork);appendExpression(by('raw'),q.rawFraction);}
  if(stage>=3){by('sign-note').textContent=q.D<0?'The denominator is negative. Multiply both numerator and denominator by −1.':'The denominator is already positive.';appendExpression(by('positive'),q.positiveFraction);by('factor').textContent=q.g>1?'Divide every numerator coefficient and the denominator by '+q.g+'.':'No common numerical factor greater than 1.';appendExpression(by('result'),q.result);}
 }
 function load(row){q=model(...row);stage=0;fields.forEach((f,i)=>f.value=String(row[i]));error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const f of fields)f.addEventListener('input',()=>{preset.value='custom';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{const [p,m,a,r,b,n]=fields.map(f=>f.value);load([integer(p,-12,12,true),integer(m,1,100),integer(a,1,12),integer(r,1,100),integer(b,-12,12,true),integer(n,1,100)]);preset.value='custom';}catch(e){error.textContent=e.message;}});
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
