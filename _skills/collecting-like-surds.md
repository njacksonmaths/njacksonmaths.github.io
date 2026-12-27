---
layout: skill
title: Collecting Like Surds
skill_id: skill-number--surds-and-exact-values--simplifying-surds--collecting-like-surds
objective: Combine integer coefficients of identical simplified radicals, keep unlike surds separate, and identify like surds by simplifying their radicands first.
hero:
  left: 3√2 + 4√2
  right: 7√2
  caption: Combine the coefficients, not the radicands.
video_id: ''
video_title: Collecting like surds
video_plan:
- Connect collecting like surds to collecting like terms in algebra.
- Add the integer coefficients when the simplified radical parts match.
- Keep terms with different square-free radicands separate.
- Retain signs when subtracting terms and remove groups whose coefficients sum to zero.
- Simplify radicals first to reveal terms that were not visibly alike.
- Use exact radical notation rather than decimal approximations.
examples:
- heading: Collect identical radicals
  prompt: 'Collect like surds: 3√2 + 4√2.'
  steps:
  - 'Simplify each radical if necessary: 3√2 + 4√2.'
  - 'For the √2 group, combine the coefficients: 3 + 4 = 7.'
  - 'Collect the non-zero groups: 7√2.'
  answer: 7√2
  note: Just as 3x + 4x = 7x, the common radical remains unchanged.
- heading: Make separate groups
  prompt: 'Collect like surds: 3√2 + 4√5 + 2√2.'
  steps:
  - 'Simplify each radical if necessary: 3√2 + 4√5 + 2√2.'
  - 'For the √2 group, combine the coefficients: 3 + 2 = 5.'
  - 'For the √5 group, combine the coefficients: 4 = 4.'
  - 'Collect the non-zero groups: 5√2 + 4√5.'
  answer: 5√2 + 4√5
  note: The √2 terms can be combined; the √5 term stays separate.
- heading: Keep the signs
  prompt: 'Collect like surds: 5√3 − 7√3 + 2√5.'
  steps:
  - 'Simplify each radical if necessary: 5√3 − 7√3 + 2√5.'
  - 'For the √3 group, combine the coefficients: 5 − 7 = −2.'
  - 'For the √5 group, combine the coefficients: 2 = 2.'
  - 'Collect the non-zero groups: −2√3 + 2√5.'
  answer: −2√3 + 2√5
  note: A negative coefficient stays negative. The answer is −2√3 + 2√5.
- heading: Simplify before collecting
  prompt: 'Collect like surds: √12 + √27.'
  steps:
  - 'Simplify each radical if necessary: 2√3 + 3√3.'
  - 'For the √3 group, combine the coefficients: 2 + 3 = 5.'
  - 'Collect the non-zero groups: 5√3.'
  answer: 5√3
  note: The starting radicands differ, but √12 = 2√3 and √27 = 3√3. They are like surds once simplified.
diagnostic:
- prompt: Simplify 4√3 + 2√3.
  options:
  - text: 6√6
    correct: false
    feedback: Add the coefficients, not the radicands.
  - text: 6√3
    correct: true
    feedback: Correct. 4 + 2 = 6 and the radical stays √3.
  - text: 8√3
    correct: false
    feedback: That multiplies the coefficients.
  - text: √18
    correct: false
    feedback: This is not equal to six lots of √3.
- prompt: Which pair can be collected after simplification?
  options:
  - text: √2 and √5
    correct: false
    feedback: The simplified radicands 2 and 5 differ.
  - text: √3 and √7
    correct: false
    feedback: The simplified radicands 3 and 7 differ.
  - text: √12 and √27
    correct: true
    feedback: Correct. √12 = 2√3 and √27 = 3√3.
  - text: √6 and √10
    correct: false
    feedback: Both are already square-free and their radicands differ.
- prompt: Simplify 5√2 − 5√2 + 3√7.
  options:
  - text: 3√7
    correct: true
    feedback: Correct. The √2 coefficients sum to zero, so only 3√7 remains.
  - text: 10√2 + 3√7
    correct: false
    feedback: The second coefficient is negative, not positive.
  - text: 3√9
    correct: false
    feedback: The radicands must not be added.
  - text: '0'
    correct: false
    feedback: The √2 terms cancel, but the √7 term remains.
practice:
- heading: Collect identical surds
  items:
  - prompt: 'Collect like surds: 2√3 + 5√3.'
    solution: 'Simplify each radical if necessary: 2√3 + 5√3. For the √3 group, combine the coefficients: 2 + 5 = 7. Collect the non-zero groups: 7√3.'
    answer_type: surd
    required_form: simplified_surd
    answer: 7sqrt(3)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: √7 + 4√7.'
    solution: 'Simplify each radical if necessary: √7 + 4√7. For the √7 group, combine the coefficients: 1 + 4 = 5. Collect the non-zero groups: 5√7.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(7)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: 8√2 − 3√2.'
    solution: 'Simplify each radical if necessary: 8√2 − 3√2. For the √2 group, combine the coefficients: 8 − 3 = 5. Collect the non-zero groups: 5√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(2)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: 4√5 − 4√5.'
    solution: 'Simplify each radical if necessary: 4√5 − 4√5. For the √5 group, combine the coefficients: 4 − 4 = 0. Collect the non-zero groups: 0.'
    answer_type: integer
    answer: '0'
    decimal_places: 0
- heading: Separate groups of like surds
  items:
  - prompt: 'Collect like surds: 3√2 + 4√3 + 5√2.'
    solution: 'Simplify each radical if necessary: 3√2 + 4√3 + 5√2. For the √2 group, combine the coefficients: 3 + 5 = 8. For the √3 group, combine the coefficients: 4 = 4. Collect the non-zero groups: 8√2 + 4√3.'
    answer_type: surd
    required_form: simplified_surd
    answer: 8sqrt(2) + 4sqrt(3)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: 2√5 + 6√7 + √5 + 3√7.'
    solution: 'Simplify each radical if necessary: 2√5 + 6√7 + √5 + 3√7. For the √5 group, combine the coefficients: 2 + 1 = 3. For the √7 group, combine the coefficients: 6 + 3 = 9. Collect the non-zero groups: 3√5 + 9√7.'
    answer_type: surd
    required_form: simplified_surd
    answer: 3sqrt(5) + 9sqrt(7)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: 7√3 − 4√5 − 2√3.'
    solution: 'Simplify each radical if necessary: 7√3 − 4√5 − 2√3. For the √3 group, combine the coefficients: 7 − 2 = 5. For the √5 group, combine the coefficients: −4 = −4. Collect the non-zero groups: 5√3 − 4√5.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(3) - 4sqrt(5)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: 3√2 − 5√2 + 2√7 − √7.'
    solution: 'Simplify each radical if necessary: 3√2 − 5√2 + 2√7 − √7. For the √2 group, combine the coefficients: 3 − 5 = −2. For the √7 group, combine the coefficients: 2 − 1 = 1. Collect the non-zero groups: −2√2 + √7.'
    answer_type: surd
    required_form: simplified_surd
    answer: -2sqrt(2) + sqrt(7)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
- heading: Simplify radicals before collecting
  items:
  - prompt: 'Collect like surds: √8 + √18.'
    solution: 'Simplify each radical if necessary: 2√2 + 3√2. For the √2 group, combine the coefficients: 2 + 3 = 5. Collect the non-zero groups: 5√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(2)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: √12 + √27 + 2√5.'
    solution: 'Simplify each radical if necessary: 2√3 + 3√3 + 2√5. For the √3 group, combine the coefficients: 2 + 3 = 5. For the √5 group, combine the coefficients: 2 = 2. Collect the non-zero groups: 5√3 + 2√5.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(3) + 2sqrt(5)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: 2√20 − √45.'
    solution: 'Simplify each radical if necessary: 4√5 − 3√5. For the √5 group, combine the coefficients: 4 − 3 = 1. Collect the non-zero groups: √5.'
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(5)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
  - prompt: 'Collect like surds: √16 + √9 + 3√2 + 2√2.'
    solution: 'Simplify each radical if necessary: 4 + 3 + 3√2 + 2√2. For the whole-number group, combine the coefficients: 4 + 3 = 7. For the √2 group, combine the coefficients: 3 + 2 = 5. Collect the non-zero groups: 7 + 5√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 7 + 5sqrt(2)
    input_hint: Use sqrt(...) for square roots, e.g. 3sqrt(2)-sqrt(5). Give the exact expression with like terms collected.
challenge:
  prompt: The expression 2√12 + √27 + a√3 + b√20 − 3√5 simplifies to 12√3 + 7√5, where a and b are whole numbers. Find a and b.
  answer_type: multi_part
  parts:
  - label: a
    answer_type: integer
    answer: '5'
    decimal_places: 0
  - label: b
    answer_type: integer
    answer: '5'
    decimal_places: 0
  solution: 'Simplify the radicals: 2√12 = 4√3, √27 = 3√3 and b√20 = 2b√5. Group like surds to get (7 + a)√3 + (2b − 3)√5. Match coefficients of like radicals to obtain 7 + a = 12 and 2b − 3 = 7. Hence a = 5 and b = 5.'
related:
- kind: Prerequisite
  title: Simplifying Surds Using Square Factors
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--simplifying-surds-using-square-factors
  description: Extract square factors so like radicals can be identified.
- kind: Prerequisite
  title: Collecting Positive Like Terms
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-positive-like-terms
  description: Combine coefficients of identical algebraic terms.
- kind: Related skill
  title: Recognising Irrational Roots
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--recognising-irrational-roots
  description: Recognise exact irrational square roots.
- kind: Related skill
  title: Adding and Subtracting Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--adding-and-subtracting-surds
  description: Extend collection to calculations with surds.
- kind: Next skill
  title: Writing Exact Values in Simplest Surd Form
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--writing-exact-values-in-simplest-surd-form
  description: Express complete exact answers with fully simplified surds.
---
<style>
.cs-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.2}
.cs-card,.cs-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.cs-card{background:white}.cs-builder{background:#eef3f4;margin:12px 0}
.cs-card h4,.cs-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.cs-small{font-size:.88rem;color:#526877}
.cs-eq{font-size:clamp(1.1rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.cs-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.cs-rule .cs-eq{margin:6px 0;font-size:clamp(1.2rem,3.5vw,1.75rem)}
.cs-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.cs-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.cs-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.cs-field select,.cs-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.cs-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.cs-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.cs-btn:disabled{opacity:.5;cursor:not-allowed}
.cs-btn:focus-visible,.cs-field input:focus-visible,.cs-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.cs-input-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0}
.cs-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.cs-input-card h4{margin:0 0 4px;font-size:.84rem}
.cs-term-input{display:flex;align-items:end;gap:8px;min-width:0}
.cs-term-input .cs-field{flex:1 1 70px}
.cs-root-symbol{color:#23445e;font-weight:800;font-size:1.45rem;padding-bottom:6px}
.cs-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.05rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.6;overflow-wrap:anywhere}
.cs-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));gap:8px;margin:10px 0}
.cs-term-card{border:1px solid #d5e0e8;border-radius:8px;background:white;text-align:center;padding:10px;min-width:0}
.cs-term-card strong{display:block;font-size:1.16rem;color:#23445e;overflow-wrap:anywhere}
.cs-term-card span{display:block;margin:4px 0}
.cs-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:9px;margin:10px 0}
.cs-group{border:1px solid var(--group-line);background:var(--group-bg);border-radius:9px;padding:12px;min-width:0;color:var(--group-ink)}
.cs-colour-0{--group-bg:#e4f4ef;--group-line:#a8d7ce;--group-ink:#075d55}
.cs-colour-1{--group-bg:#fff8e9;--group-line:#e6c58a;--group-ink:#795617}
.cs-colour-2{--group-bg:#eaf4ff;--group-line:#aacbea;--group-ink:#245e90}
.cs-colour-3{--group-bg:#f6eefc;--group-line:#cebae1;--group-ink:#694f83}
.cs-group h4{color:var(--group-ink);margin:0 0 8px;font-size:1rem}
.cs-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.cs-chip{border:1px solid var(--group-line);border-radius:7px;background:white;color:var(--group-ink);font-size:1rem;display:inline-flex;align-items:baseline;gap:1px;font-weight:700;padding:5px 8px;white-space:nowrap}
.cs-chip.negative{border-style:dashed}
.cs-group-result{font-size:.87rem;font-weight:700;margin:9px 0 5px;overflow-wrap:anywhere}
.cs-subtotal{display:block;font-size:1.2rem;color:var(--group-ink);overflow-wrap:anywhere}
.cs-step-text{font-size:.9rem;font-weight:750;color:#23445e;margin:12px 0}
.cs-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.cs-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.cs-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.75rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0;overflow-wrap:anywhere}
.cs-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.cs-feedback[data-state=correct]{color:#075d55}.cs-feedback[data-state=retry]{color:#a63b25}
.cs-builder [hidden]{display:none!important}
@media(max-width:620px){.cs-layout,.cs-input-grid{grid-template-columns:1fr}}
@media(max-width:440px){.cs-builder,.cs-card{padding:10px}.cs-btn{font-size:.86rem}}
@media print{.cs-controls,.cs-feedback{display:none!important}}
</style>
<div class="knowledge-text">
<h3>Like surds behave like like terms</h3>
<p>A simplified radical is like a variable in an algebraic expression: it identifies the type of term. For example, 3 lots of <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> plus 4 lots of <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> make 7 lots of <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math>. The radicand stays the same; only the coefficient changes.</p>
<div class="cs-rule"><p class="cs-eq">3x + 4x = 7x</p><p class="cs-eq">3<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> + 4<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> = 7<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></p><p>Collect only terms with the same simplified radical.</p></div>
<h3>Separate the groups</h3>
<p>Unlike surds have different square-free radicands. They cannot be collected into a single like term. In the following expression, the two <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> terms belong together but the <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math> term belongs in its own group.</p>
<div class="cs-card"><p class="cs-eq">3<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> + 4<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math> + 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></p><div class="cs-groups">
<div class="cs-group cs-colour-0"><h4><math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> group</h4><div class="cs-chips"><span class="cs-chip">+3<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></span><span class="cs-chip">+2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></span></div><p class="cs-group-result">Coefficients: 3 + 2 = 5</p><strong class="cs-subtotal">5<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></strong></div>
<div class="cs-group cs-colour-1"><h4><math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math> group</h4><div class="cs-chips"><span class="cs-chip">+4<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math></span></div><p class="cs-group-result">Coefficient: 4</p><strong class="cs-subtotal">4<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math></strong></div></div>
<p class="cs-eq">= 5<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> + 4<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math></p></div>
<h3>Keep the sign with each term</h3>
<div class="cs-layout"><div class="cs-card"><h4>Subtract within a group</h4><p class="cs-eq">7<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math> − 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math> = 5<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math></p><p>The second coefficient is −2.</p></div><div class="cs-card"><h4>A group may cancel</h4><p class="cs-eq">4<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 7"><msqrt><mn>7</mn></msqrt></math> − 4<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 7"><msqrt><mn>7</mn></msqrt></math> + 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math> = 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math></p><p>The two <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 7"><msqrt><mn>7</mn></msqrt></math> coefficients sum to zero, so that group disappears.</p></div></div>
<h3>Simplify first if the radicands differ</h3>
<p>Two terms might have different radicands at first but become alike after simplification. Check both radicals before deciding whether they can be collected.</p>
<div class="cs-rule"><p class="cs-eq"><math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 12"><msqrt><mn>12</mn></msqrt></math> + <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 27"><msqrt><mn>27</mn></msqrt></math></p><p class="cs-eq">= 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math> + 3<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math></p><p class="cs-eq">= 5<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math></p><p>12 = 4 × 3 and 27 = 9 × 3. Both simplified radicands are 3.</p></div>
<div class="cs-builder"><h4>Interactive simplify, group and collect explorer</h4><p>Choose an expression or enter your own. Reveal the steps to simplify each radical, group like terms and add their signed coefficients.</p>
<div class="cs-controls"><label class="cs-field" for="cs-preset">Example<select id="cs-preset"><option value="0">3√2 + 4√2</option><option value="1">5√3 − 2√3</option><option value="2">3√2 + 4√5 + 2√2</option><option value="3" selected>√12 + √27</option><option value="4">2√8 − √18 + 3√5</option><option value="5">4√7 − 4√7</option><option value="6">√16 + 2√3 + √9</option><option value="7">√50 + 2√8 − 3√2 + √5</option><option value="custom">Custom expression</option></select></label></div>
<form id="cs-custom-form" novalidate><div class="cs-input-grid"><div class="cs-input-card"><h4>Term 1</h4><div class="cs-term-input"><label class="cs-field" for="cs-c1">Signed coefficient<input id="cs-c1" type="text" maxlength="3" value="1" autocomplete="off"></label><span class="cs-root-symbol" aria-hidden="true">√</span><label class="cs-field" for="cs-n1">Radicand<input id="cs-n1" type="text" maxlength="4" inputmode="numeric" value="12" autocomplete="off"></label></div></div><div class="cs-input-card"><h4>Term 2</h4><div class="cs-term-input"><label class="cs-field" for="cs-c2">Signed coefficient<input id="cs-c2" type="text" maxlength="3" value="1" autocomplete="off"></label><span class="cs-root-symbol" aria-hidden="true">√</span><label class="cs-field" for="cs-n2">Radicand<input id="cs-n2" type="text" maxlength="4" inputmode="numeric" value="27" autocomplete="off"></label></div></div><div class="cs-input-card"><h4>Term 3</h4><div class="cs-term-input"><label class="cs-field" for="cs-c3">Signed coefficient<input id="cs-c3" type="text" maxlength="3" value="" autocomplete="off"></label><span class="cs-root-symbol" aria-hidden="true">√</span><label class="cs-field" for="cs-n3">Radicand<input id="cs-n3" type="text" maxlength="4" inputmode="numeric" value="" autocomplete="off"></label></div></div><div class="cs-input-card"><h4>Term 4</h4><div class="cs-term-input"><label class="cs-field" for="cs-c4">Signed coefficient<input id="cs-c4" type="text" maxlength="3" value="" autocomplete="off"></label><span class="cs-root-symbol" aria-hidden="true">√</span><label class="cs-field" for="cs-n4">Radicand<input id="cs-n4" type="text" maxlength="4" inputmode="numeric" value="" autocomplete="off"></label></div></div></div><button type="submit" class="cs-btn">Apply terms</button></form>
<p class="cs-small">Enter 2–4 terms. Use signed whole-number coefficients from −12 to 12, excluding zero, and whole-number radicands from 1 to 1000. Use radicand 1 for a whole-number term. Leave both fields blank for any unused term.</p><p class="cs-error" id="cs-error" role="status"></p>
<div class="cs-equation" id="cs-original"><math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 12"><msqrt><mn>12</mn></msqrt></math> + <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 27"><msqrt><mn>27</mn></msqrt></math></div><p class="cs-step-text" id="cs-step-text">Step 1: start with the original expression.</p>
<div class="cs-controls"><button class="cs-btn" type="button" id="cs-next-step">Simplify terms</button><button class="cs-btn secondary" type="button" id="cs-back" disabled>Back a step</button><button class="cs-btn secondary" type="button" id="cs-show-all">Show all steps</button><button class="cs-btn secondary" type="button" id="cs-reset-steps" disabled>Start over</button></div>
<div id="cs-simplify-panel" hidden><h4>Simplify each signed term</h4><div class="cs-metrics" id="cs-simplified"></div></div>
<div id="cs-group-panel" hidden><h4>Group the matching simplified radicals</h4><div class="cs-groups" id="cs-groups"></div><p class="cs-small">Each colour and heading marks a different simplified radical. Dashed chips have negative coefficients.</p></div>
<div id="cs-result-panel" hidden><h4>Fully collected expression</h4><div class="cs-equation" id="cs-result" aria-live="polite"></div></div></div>
<h3>Whole-number terms form a separate group</h3>
<p>Some square roots simplify to integers. Collect the whole-number terms with each other, not with irrational roots.</p>
<div class="cs-card"><p class="cs-eq"><math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 16"><msqrt><mn>16</mn></msqrt></math> + 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math> + <math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 9"><msqrt><mn>9</mn></msqrt></math></p><p class="cs-eq">= 4 + 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math> + 3 = 7 + 2<math class="cs-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math></p><p>The whole numbers 4 and 3 combine. The surd term stays separate.</p></div>
<h3>Practise collecting like surds</h3>
<div class="cs-builder"><div class="cs-controls"><label class="cs-field" for="cs-mode">Question type<select id="cs-mode"><option value="same">Same radical: positive coefficients</option><option value="groups">Different radical groups</option><option value="signed">Signed coefficients and cancellation</option><option value="simplify">Simplify before collecting</option><option value="mixed" selected>Mixed practice</option></select></label><button class="cs-btn secondary" type="button" id="cs-reset">Reset practice</button></div>
<div class="cs-recall"><p class="cs-small" id="cs-round">Question 1</p><p>Simplify fully and collect like surds.</p><div class="cs-question" id="cs-question" aria-live="polite"></div>
<form id="cs-answer-form" novalidate><div class="cs-controls"><label class="cs-field" for="cs-answer">Exact answer<input id="cs-answer" type="text" maxlength="180" autocomplete="off" placeholder="e.g. 3sqrt(2)-sqrt(5)"></label><button type="submit" class="cs-btn" id="cs-check">Check answer</button></div></form><p class="cs-small">Use sqrt(...) or √ for square roots, signed integer coefficients, and + or − between terms. Either order of unlike terms is accepted. If all terms cancel, enter 0.</p>
<p class="cs-feedback" id="cs-feedback" role="status"></p><div class="cs-controls"><button class="cs-btn secondary" type="button" id="cs-reveal">Reveal answer</button><button class="cs-btn" type="button" id="cs-next" disabled>Next question</button></div><p class="cs-small" id="cs-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="cs-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> adding the radicands, combining unlike surds, forgetting a negative sign, failing to simplify radicals before grouping, or keeping terms with a zero coefficient.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall collecting like algebraic terms and simplifying surds using perfect-square factors.</p></div>
</div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function integer(raw,min,max){const s=String(raw??'').trim().replace('−','-');if(!/^[+-]?\d+$/.test(s)||s.length>10)throw Error('Enter whole numbers only.');const n=Number(s);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error('Enter whole numbers from '+min+' to '+max+'.');return n;}
function simplify(c,n){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return [c*k,n/(k*k)];}
function combine(terms){
 const groups=new Map();
 for(const [c,n] of terms){const [a,b]=simplify(c,n);if(!groups.has(b))groups.set(b,[]);groups.get(b).push(a);}
 return [...groups.entries()].sort((a,b)=>a[0]-b[0]).map(([n,cs])=>({n,cs,total:cs.reduce((a,b)=>a+b,0)}));
}
function expr(terms,ascii=false){
 const parts=[];for(const [c,n] of terms){if(c===0)continue;const mag=Math.abs(c),t=n===1?String(mag):(mag===1?'':String(mag))+(ascii?'sqrt('+n+')':'√'+n);parts.push((parts.length?(c<0?(ascii?' - ':' − '):' + '):(c<0?(ascii?'-':'−'):''))+t);}
 return parts.join('')||'0';
}
function answerTerms(terms){return combine(terms).filter(g=>g.total!==0).map(g=>[g.total,g.n]);}
function explain(terms){
 const simplified=terms.map(([c,n])=>simplify(c,n)),groups=combine(terms);
 const details=groups.map(g=>{const s=g.cs.map((c,i)=>i===0?String(c).replace('-','−'):c<0?' − '+(-c):' + '+c).join('');return (g.n===1?'Whole numbers':'√'+g.n+' coefficients')+': '+s+' = '+String(g.total).replace('-','−');});
 return 'Simplify each term: '+expr(simplified)+'. '+details.join('; ')+'. Result: '+expr(answerTerms(terms))+'.';
}
function parseInput(raw){
 const s=String(raw??'').toLowerCase().trim().replace(/\s/g,'').replace(/−/g,'-').replace(/×/g,'*');
 if(!s||s.length>180)throw Error('Enter an exact expression such as 3sqrt(2)-sqrt(5), or 0.');
 const rx=/([+-]?)(?:(\d+)(?:\*)?)?(?:sqrt\((\d+)\)|√\((\d+)\)|√(\d+))|([+-]?)(\d+)/gy,terms=[];
 let pos=0;
 while(pos<s.length){
  rx.lastIndex=pos;const m=rx.exec(s);if(!m||m.index!==pos)throw Error('Use signed integer terms with sqrt(...), for example 3sqrt(2)-sqrt(5).');
  const root=m[3]??m[4]??m[5],sgn=root!==undefined?m[1]:m[6];
  if(pos!==0&&!sgn)throw Error('Separate terms using + or −.');
  const c=integer(root!==undefined?(m[2]??'1'):m[7],0,100000),n=root!==undefined?integer(root,1,10000):1;
  terms.push({c:(sgn==='-'?-1:1)*c,n,root:root!==undefined});pos=rx.lastIndex;
  if(terms.length>12)throw Error('Use a fully collected expression with at most 12 terms.');
 }
 return terms;
}
function grade(q,raw){
 if(!String(raw??'').trim())return {state:'empty',message:'Enter an exact simplified expression first.'};
 let terms;try{terms=parseInput(raw);}catch(e){return {state:'retry',message:e.message};}
 const actual=answerTerms(terms.map(t=>[t.c,t.n])),correct=answerTerms(q.terms);
 if(JSON.stringify(actual)!==JSON.stringify(correct))return {state:'retry',message:'Not quite. Simplify each radical, then combine only the coefficients of matching radicals. Keep the signs with their terms.'};
 if(terms.length===1&&!terms[0].root&&terms[0].c===0)return {state:'correct',message:'Correct! '+q.explain};
 const seen=new Set();for(const t of terms){if(t.c===0||t.root&&(t.n===1||simplify(1,t.n)[0]!==1)||seen.has(t.n))return {state:'retry',message:'Your expression has the correct value, but is not fully collected. Simplify the radicals, combine repeated terms and omit zero terms.'};seen.add(t.n);}
 return {state:'correct',message:'Correct! '+q.explain};
}
const presets=[
 [[3,2],[4,2]],[[5,3],[-2,3]],[[3,2],[4,5],[2,2]],
 [[1,12],[1,27]],[[2,8],[-1,18],[3,5]],[[4,7],[-4,7]],
 [[1,16],[2,3],[1,9]],[[1,50],[2,8],[-3,2],[1,5]]
];
function questions(mode){
 const all=[],banks=[
 ['same',[
 [[3,2],[4,2]],[[2,3],[1,3]],[[1,5],[6,5]],[[4,7],[5,7]],[[8,11],[3,11]],[[2,13],[7,13]],
 [[1,2],[1,2],[3,2]],[[2,5],[3,5],[4,5]],[[6,10],[1,10]],[[7,6],[2,6]],[[3,17],[5,17]],[[4,19],[1,19]]]],
 ['groups',[
 [[3,2],[4,5],[2,2]],[[2,3],[5,7],[3,3]],[[1,2],[1,3],[1,2],[2,3]],[[4,5],[2,7],[3,5],[1,7]],
 [[5,2],[3,3],[1,5]],[[2,11],[4,2],[1,11]],[[3,6],[2,10],[4,6],[3,10]],[[1,13],[5,7],[2,13],[1,7]],
 [[2,2],[3,3],[4,5],[3,2]],[[4,3],[1,11],[3,3]],[[5,17],[2,19],[1,17],[1,19]],[[2,7],[3,5],[4,7]]]],
 ['signed',[
 [[5,3],[-2,3]],[[3,2],[-7,2]],[[4,7],[-4,7]],[[1,5],[-3,5],[6,5]],
 [[7,2],[3,3],[-2,2]],[[5,5],[-1,7],[-3,5]],[[2,3],[-4,3],[5,11]],
 [[-2,6],[6,6],[-1,10]],[[1,2],[-1,2],[3,5]],[[2,13],[-2,13],[3,17],[-3,17]],
 [[-3,5],[1,5],[2,7]],[[4,2],[-1,3],[-6,2],[5,3]]]],
 ['simplify',[
 [[1,12],[1,27]],[[1,8],[1,18]],[[1,20],[1,45]],[[1,50],[2,8]],[[2,12],[-1,27]],[[3,8],[1,32]],
 [[1,28],[1,63],[2,5]],[[2,8],[-1,18],[3,5]],[[1,75],[2,12],[1,7]],[[1,16],[2,3],[1,9]],
 [[1,48],[-1,12],[1,27]],[[1,50],[2,8],[-3,2],[1,5]]]]
 ];
 for(const [group,rows] of banks)for(const terms of rows)all.push({id:group+all.length,group,terms,expression:expr(terms),answer:expr(answerTerms(terms),true),explain:explain(terms)});
 return mode==='mixed'?all:all.filter(q=>q.group===mode);
}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={integer,simplify,combine,expr,answerTerms,explain,parseInput,grade,questions,presets};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function mn(tag,text){const node=document.createElementNS(NS,tag);if(text!==undefined)node.textContent=text;return node;}
function atom(s){if(s.includes('×')){const r=mn('mrow');for(const [i,part] of s.split('×').entries()){if(i)r.append(mn('mo','×'));r.append(atom(part.trim()));}return r;}if(s.includes('/')){const [a,b]=s.split('/'),f=mn('mfrac');f.append(atom(a),atom(b));return f;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
const tokenRE=/√\(\s*((?:\d+|[a-z])(?:\s*×\s*(?:\d+|[a-z]))+)\s*\)|√(\d+|[a-z])|(?<![\w\d])(\d+\/\d+)(?![\w\d])/g;
function mathToken(rad,fraction){const math=mn('math');math.classList.add('cs-math');math.setAttribute('aria-label',rad!==undefined?'square root of '+rad.replace(/×/g,' times '):fraction.replace('/',' over '));if(rad!==undefined){const root=mn('msqrt');root.append(atom(rad));math.append(root);}else math.append(atom(fraction));return math;}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const match of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,match.index)),mathToken(match[1]??match[2],match[3]));cursor=match.index+match[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√\/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=el('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function signedTerm(c,n){return (c<0?'−':'+')+expr([[Math.abs(c),n]]);}
function setup(){
 const by=id=>document.getElementById('cs-'+id),preset=by('preset');if(!preset)return;
 const error=by('error'),original=by('original'),simplifyPanel=by('simplify-panel'),simple=by('simplified'),groupPanel=by('group-panel'),groups=by('groups'),resultPanel=by('result-panel'),result=by('result'),nextStep=by('next-step'),back=by('back'),all=by('show-all'),resetSteps=by('reset-steps'),stepText=by('step-text');
 const fields=Array.from({length:4},(_,i)=>[by('c'+(i+1)),by('n'+(i+1))]);
 let terms=[],stage=0;
 function render(){
  appendExpression(original,expr(terms));simplifyPanel.hidden=stage<1;groupPanel.hidden=stage<2;resultPanel.hidden=stage<3;
  const names=['Step 1: start with the original expression.','Step 2: simplify each term independently.','Step 3: group matching simplified radicals.','Step 4: add or subtract coefficients within each group.'];
  stepText.textContent=names[stage];nextStep.textContent=['Simplify terms','Group like terms','Collect coefficients','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;resetSteps.disabled=stage===0;all.disabled=stage===3;
  simple.replaceChildren();
  if(stage>=1)for(const [c,n] of terms){const [a,b]=simplify(c,n),card=el('div','cs-term-card');const left=el('strong',''),right=el('strong','');appendExpression(left,signedTerm(c,n));appendExpression(right,signedTerm(a,b));card.append(left,el('span','cs-small',a===c&&b===n?'Already simplified':'Simplify'),right);simple.append(card);}
  groups.replaceChildren();
  if(stage>=2)for(const [i,g] of combine(terms).entries()){
   const box=el('div','cs-group cs-colour-'+i%4),title=el('h4','');appendExpression(title,g.n===1?'Whole-number terms':'Group: √'+g.n);box.append(title);
   const chips=el('div','cs-chips');
   for(const c of g.cs){const chip=el('span','cs-chip'+(c<0?' negative':''));appendExpression(chip,signedTerm(c,g.n));chips.append(chip);}
   box.append(chips);
   if(stage>=3){const row=el('p','cs-group-result');const signed=g.cs.map((c,j)=>j===0?String(c).replace('-','−'):c<0?' − '+(-c):' + '+c).join('');const sum=String(g.total).replace('-','−');appendExpression(row,'Coefficients: '+signed+' = '+sum);box.append(row);const subtotal=el('strong','cs-subtotal');appendExpression(subtotal,g.total===0?'0 (cancels)':expr([[g.total,g.n]]));box.append(subtotal);}
   groups.append(box);
  }
  if(stage===3)appendExpression(result,expr(answerTerms(terms)));
 }
 function load(rows){terms=rows.map(t=>t.slice());stage=0;for(const [i,[c,n]] of fields.entries()){c.value=terms[i]?String(terms[i][0]):'';n.value=terms[i]?String(terms[i][1]):'';}error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const pair of fields)for(const x of pair)x.addEventListener('input',()=>{preset.value='custom';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{const rows=[];for(const [c,n] of fields){if(!c.value.trim()&&!n.value.trim())continue;if(!c.value.trim()||!n.value.trim())throw Error('Complete both fields for each term, or leave both blank.');const coefficient=integer(c.value,-12,12);if(coefficient===0)throw Error('Use a non-zero coefficient for each term.');rows.push([coefficient,integer(n.value,1,1000)]);}if(rows.length<2)throw Error('Enter at least two terms.');load(rows);preset.value='custom';}catch(e){error.textContent=e.message;}});
 nextStep.addEventListener('click',()=>{if(stage<3){stage++;render();}});back.addEventListener('click',()=>{if(stage>0){stage--;render();}});all.addEventListener('click',()=>{stage=3;render();});resetSteps.addEventListener('click',()=>{stage=0;render();});load(presets[3]);
 const mode=by('mode'),question=by('question'),round=by('round'),input=by('answer'),check=by('check'),feedback=by('feedback'),reveal=by('reveal'),next=by('next'),score=by('score');
 let pool=[],i=0,item,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){appendExpression(feedback,message);feedback.dataset.state=state;}function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;}
 function nextItem(){item=pool[i];appendExpression(question,item.expression);input.value='';attempted=finished=false;next.disabled=true;freeze(false);say('');update();}
 function startTrainer(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(item,input.value);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;input.value=item.answer;say(item.explain);freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',startTrainer);by('reset').addEventListener('click',startTrainer);startTrainer();upgrade(document.querySelector('main')||document.body);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
