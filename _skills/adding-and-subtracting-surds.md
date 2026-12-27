---
layout: skill
title: Adding and Subtracting Surds
skill_id: skill-number--surds-and-exact-values--calculating-with-surds--adding-and-subtracting-surds
objective: Simplify radicals before adding or subtracting surd expressions, combine only like terms and keep exact coefficients and signs.
hero:
  left: √48 − √12
  right: 2√3
  caption: Simplify first, then subtract the coefficients.
video_id: ''
video_title: Adding and subtracting surds
video_plan:
- Recall that only terms with the same simplified radical can be collected.
- Simplify each radical using square factors before adding or subtracting.
- Keep unlike surds separate and collect whole-number terms separately.
- When subtracting an expression, reverse the sign of every term in the second expression.
- Add and subtract fractional coefficients exactly using a common denominator.
- Apply the method to sums and differences of exact lengths.
examples:
- heading: Simplify and add
  prompt: Simplify √20 + √45.
  steps:
  - 'Extract square factors: √20 = 2√5 and √45 = 3√5.'
  - Both radicals are now √5, so collect the coefficients.
  - 2√5 + 3√5 = 5√5.
  answer: 5√5
  note: The original radicands were different, but they become alike after simplification.
- heading: Simplify and subtract
  prompt: Simplify 2√12 − √75.
  steps:
  - √12 = 2√3, so 2√12 = 4√3.
  - √75 = 5√3.
  - 'Subtract the coefficients: 4√3 − 5√3 = −√3.'
  answer: −√3
  note: The result of subtracting two positive surds can be negative.
- heading: Subtract a grouped expression
  prompt: Simplify (√48 + 2√5) − (√12 + √20).
  steps:
  - Simplify the radicals to give (4√3 + 2√5) − (2√3 + 2√5).
  - 'Subtract both terms in the second bracket: 4√3 + 2√5 − 2√3 − 2√5.'
  - 'Collect like surds: the √5 terms cancel and 4√3 − 2√3 = 2√3.'
  answer: 2√3
  note: The minus sign outside the bracket applies to every term inside it.
- heading: Use exact fractional coefficients
  prompt: Simplify √50/2 − √8/3.
  steps:
  - 'Simplify the numerators: √50 = 5√2 and √8 = 2√2.'
  - The expression is 5√2/2 − 2√2/3.
  - 'Use a common denominator of 6: 15√2/6 − 4√2/6 = 11√2/6.'
  answer: 11√2/6
  note: Subtract the coefficients as fractions; the radical stays √2.
diagnostic:
- prompt: Simplify √12 + √27.
  options:
  - text: √39
    correct: false
    feedback: You cannot add radicands in this way.
  - text: 5√3
    correct: true
    feedback: Correct. √12 = 2√3 and √27 = 3√3.
  - text: √15
    correct: false
    feedback: This subtracts the radicands instead of adding like terms.
  - text: 5√6
    correct: false
    feedback: The shared radical remains √3.
- prompt: 'Remove the brackets: (3√2 + √5) − (√2 − 2√5).'
  options:
  - text: 3√2 + √5 − √2 − 2√5
    correct: false
    feedback: The last term is being subtracted from a negative, so its sign changes.
  - text: 3√2 + √5 + √2 − 2√5
    correct: false
    feedback: Reverse both signs in the second bracket.
  - text: 3√2 + √5 − √2 + 2√5
    correct: true
    feedback: Correct. Subtracting the second bracket reverses both its signs.
  - text: 3√2 − √5 − √2 + 2√5
    correct: false
    feedback: The first bracket is not subtracted, so its signs stay unchanged.
- prompt: Simplify √8/2 + √18/3.
  options:
  - text: 2√2
    correct: true
    feedback: Correct. √8/2 = √2 and √18/3 = √2.
  - text: 5√2/5
    correct: false
    feedback: Simplify the radicals first and add the exact coefficients.
  - text: √26/5
    correct: false
    feedback: Neither the radicands nor the denominators can be added directly.
  - text: 2√4
    correct: false
    feedback: The shared radical stays √2.
practice:
- heading: Simplify before adding or subtracting
  items:
  - prompt: Simplify √28 + √63.
    solution: '√28 = 2√7 and √63 = 3√7. Add the coefficients: 5√7.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(7)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify √98 − √18.
    solution: '√98 = 7√2 and √18 = 3√2. Subtract the coefficients: 4√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 4sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify 3√8 + 2√18.
    solution: 3√8 = 6√2 and 2√18 = 6√2. Therefore 6√2 + 6√2 = 12√2.
    answer_type: surd
    required_form: simplified_surd
    answer: 12sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify 2√27 − √147.
    solution: 2√27 = 6√3 and √147 = 7√3. Hence 6√3 − 7√3 = −√3.
    answer_type: surd
    required_form: simplified_surd
    answer: -sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
- heading: Collect groups and subtract expressions
  items:
  - prompt: Simplify √12 + √20 + √27.
    solution: √12 = 2√3, √20 = 2√5 and √27 = 3√3. Collect the √3 terms to get 5√3 + 2√5.
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(3)+2sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify (√48 + 3√2) − (√12 + √18).
    solution: 'Simplify: (4√3 + 3√2) − (2√3 + 3√2). Remove brackets: 4√3 + 3√2 − 2√3 − 3√2. The √2 terms cancel, leaving 2√3.'
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify (2√5 + √8) − (√20 − √18).
    solution: 'Simplify: (2√5 + 2√2) − (2√5 − 3√2). Reverse both signs in the second bracket: 2√5 + 2√2 − 2√5 + 3√2 = 5√2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify (√36 + √45) − (√16 + √20).
    solution: 'Simplify: (6 + 3√5) − (4 + 2√5). Collect whole numbers and √5 terms: 2 + √5.'
    answer_type: surd
    required_form: simplified_surd
    answer: 2+sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
- heading: Fractional coefficients and exact lengths
  items:
  - prompt: Simplify √12/3 + √27/2.
    solution: 'Simplify: 2√3/3 + 3√3/2. Use denominator 6: 4√3/6 + 9√3/6 = 13√3/6.'
    answer_type: surd
    required_form: simplified_surd
    answer: 13sqrt(3)/6
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify √98/2 − √32/3.
    solution: 'Simplify: 7√2/2 − 4√2/3. Use denominator 6: 21√2/6 − 8√2/6 = 13√2/6.'
    answer_type: surd
    required_form: simplified_surd
    answer: 13sqrt(2)/6
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Two lengths are √72 cm and √32 cm. Find their exact total length in cm.
    solution: √72 = 6√2 and √32 = 4√2. Total length = 10√2 cm.
    answer_type: surd
    required_form: simplified_surd
    answer: 10sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Two strips measure 3√12 + √20 cm and √27 + √5 cm. Find the exact difference in their lengths in cm.
    solution: 'Simplify the lengths: 6√3 + 2√5 and 3√3 + √5. Subtract the second expression from the first: (6√3 + 2√5) − (3√3 + √5) = 3√3 + √5 cm.'
    answer_type: surd
    required_form: simplified_surd
    answer: 3sqrt(3)+sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
challenge:
  prompt: Rectangle A has sides 2√12 cm and √45 cm. Rectangle B has sides √27 cm and 2√5 cm. Find (a) the total of their two perimeters in cm, (b) the difference between their perimeters in cm, and (c) the missing side of rectangle C in cm, given that its perimeter equals that of A and one of its sides is 3√3 + √5 cm. Give all answers exactly.
  answer_type: multi_part
  parts:
  - label: a) Total perimeter (cm)
    answer_type: surd
    required_form: simplified_surd
    answer: 14sqrt(3)+10sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - label: b) Difference (cm)
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(3)+2sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - label: c) Missing side (cm)
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(3)+2sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  solution: 'Rectangle A: sides 4√3 and 3√5, so perimeter = 8√3 + 6√5 cm. Rectangle B: sides 3√3 and 2√5, so perimeter = 6√3 + 4√5 cm. (a) Add the perimeters: 14√3 + 10√5 cm. (b) Subtract both terms of the second perimeter: 2√3 + 2√5 cm. (c) Half the perimeter of A is 4√3 + 3√5 cm. Subtract the known side: (4√3 + 3√5) − (3√3 + √5) = √3 + 2√5 cm.'
related:
- kind: Prerequisite
  title: Collecting Like Surds
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--collecting-like-surds
  description: Identify radical groups and collect matching coefficients.
- kind: Related skill
  title: Multiplying and Dividing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--multiplying-and-dividing-surds
  description: Distinguish product and quotient rules from addition and subtraction.
- kind: Related skill
  title: Products of Conjugate Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--products-of-conjugate-surds
  description: Use cancellation of unlike parts when multiplying conjugates.
- kind: Next skill
  title: Expanding Brackets Containing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--expanding-brackets-containing-surds
  description: Multiply terms in brackets, then collect like surds.
---
<style>
.ads-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
.ads-card,.ads-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.ads-card{background:white}.ads-builder{background:#eef3f4;margin:12px 0}
.ads-card h4,.ads-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ads-small{font-size:.88rem;color:#526877}
.ads-eq{font-size:clamp(1.12rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.ads-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.ads-rule .ads-eq{margin:6px 0;font-size:clamp(1.15rem,3.5vw,1.65rem)}
.ads-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.ads-coefficient{background:#eaf4ff;border-color:#aacbea;color:#245e90}
.ads-coefficient h4,.ads-coefficient .ads-eq{color:#245e90}
.ads-radical{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}
.ads-radical h4{color:#075d55}
.ads-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ads-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ads-field select,.ads-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ads-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ads-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ads-btn:disabled{opacity:.5;cursor:not-allowed}
.ads-btn:focus-visible,.ads-field input:focus-visible,.ads-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ads-inputs{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;margin:10px 0}
.ads-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.ads-input-card h4{margin:0 0 5px;font-size:.85rem}
.ads-term-input{display:flex;align-items:end;gap:7px;min-width:0}
.ads-term-input .ads-field{flex:1 1 65px}
.ads-symbol{color:#23445e;font-size:1.55rem;font-weight:800;text-align:center}
.ads-root-symbol{padding-bottom:6px}
.ads-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.12rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere}
.ads-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.ads-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.ads-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.85rem);font-weight:800;color:#23445e;line-height:1.85;padding:8px 0;overflow-wrap:anywhere}
.ads-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ads-feedback[data-state=correct]{color:#075d55}.ads-feedback[data-state=retry]{color:#a63b25}
.ads-builder [hidden]{display:none!important}
.ads-panel{margin-top:14px}
@media(max-width:620px){.ads-layout{grid-template-columns:1fr}.ads-inputs{grid-template-columns:1fr}.ads-symbol:not(.ads-root-symbol){font-size:1.3rem}}
@media(max-width:440px){.ads-builder,.ads-card{padding:10px}.ads-btn{font-size:.86rem}}
@media print{.ads-controls,.ads-feedback{display:none!important}}
.ads-input-card .ads-term-input + .ads-term-input{margin-top:8px;padding-top:8px;border-top:1px solid #d5e0e8}
.ads-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}
.ads-group{border:1px solid var(--group-line);background:var(--group-bg);border-radius:9px;padding:12px;min-width:0;color:var(--group-ink)}
.ads-colour-0{--group-bg:#e4f4ef;--group-line:#a8d7ce;--group-ink:#075d55}
.ads-colour-1{--group-bg:#fff8e9;--group-line:#e6c58a;--group-ink:#795617}
.ads-colour-2{--group-bg:#eaf4ff;--group-line:#aacbea;--group-ink:#245e90}
.ads-colour-3{--group-bg:#f6eefc;--group-line:#cebae1;--group-ink:#694f83}
.ads-group h4,.ads-group .ads-eq{color:var(--group-ink)}
.ads-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
.ads-chip{border:1px solid var(--group-line);border-radius:7px;background:white;color:var(--group-ink);font-size:1.1rem;display:inline-flex;align-items:baseline;gap:1px;font-weight:700;padding:5px 8px;white-space:nowrap}
.ads-chip.negative{border-style:dashed}
.ads-group .ads-small{color:var(--group-ink);font-weight:650}
@media(max-width:620px){.ads-groups{grid-template-columns:1fr}}
</style>
<div class="knowledge-text">
<h3>Simplify the radicals first</h3>
<p>To add or subtract surds, simplify each radical and then combine only those terms with the same radical part. Add or subtract the coefficients, not the radicands.</p>
<div class="ads-layout"><div class="ads-rule"><h4>Add like surds</h4><p class="ads-eq"><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 27"><mrow><msqrt><mn>27</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 3"><mrow><mn>3</mn><msqrt><mn>3</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="5 square root of 3"><mrow><mn>5</mn><msqrt><mn>3</mn></msqrt></mrow></math></p></div><div class="ads-rule"><h4>Subtract like surds</h4><p class="ads-eq"><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 48"><mrow><msqrt><mn>48</mn></msqrt></mrow></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 3"><mrow><mn>4</mn><msqrt><mn>3</mn></msqrt></mrow></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></p></div></div>
<p>Unlike radicals stay separate. For example, <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 20"><mrow><msqrt><mn>20</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math>. The terms cannot be collected because 3 and 5 are different square-free radicands.</p>
<h3>Subtracting a whole expression</h3>
<p>If a minus sign precedes a bracket, every sign in the bracket is reversed. This is the same rule used when subtracting algebraic expressions.</p>
<div class="ads-card"><p class="ads-eq" style="text-align:center">(<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 48"><mrow><msqrt><mn>48</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math>) − (<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 20"><mrow><msqrt><mn>20</mn></msqrt></mrow></math>)</p><p class="ads-eq" style="text-align:center">= (<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 3"><mrow><mn>4</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math>) − (<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math>)</p><p class="ads-eq" style="text-align:center">= <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 3"><mrow><mn>4</mn><msqrt><mn>3</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math></p><div class="ads-groups"><div class="ads-group ads-colour-0"><h4><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> terms</h4><div class="ads-chips"><span class="ads-chip">+<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 3"><mrow><mn>4</mn><msqrt><mn>3</mn></msqrt></mrow></math></span><span class="ads-chip negative">−<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></span></div><p>Coefficients: 4 − 2 = 2</p><strong class="ads-eq"><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></strong></div><div class="ads-group ads-colour-1"><h4><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math> terms</h4><div class="ads-chips"><span class="ads-chip">+<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math></span><span class="ads-chip negative">−<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math></span></div><p>Coefficients: 2 − 2 = 0</p><strong class="ads-eq">0 (cancels)</strong></div></div><div class="ads-equation">= <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></div></div>
<p>Remember that subtracting a negative term becomes addition: <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 2"><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></math> − (−<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 2"><mrow><mn>2</mn><msqrt><mn>2</mn></msqrt></mrow></math>) = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="5 square root of 2"><mrow><mn>5</mn><msqrt><mn>2</mn></msqrt></mrow></math>.</p>
<h3>Exact fractional coefficients</h3>
<p>When like surds have fractional coefficients, use a common denominator in exactly the same way as adding or subtracting fractions. The radical remains unchanged.</p>
<div class="ads-rule"><p class="ads-eq"><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 50 over 2"><mfrac><mrow><msqrt><mn>50</mn></msqrt></mrow><mn>2</mn></mfrac></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 8 over 3"><mfrac><mrow><msqrt><mn>8</mn></msqrt></mrow><mn>3</mn></mfrac></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="5 square root of 2 over 2"><mfrac><mrow><mn>5</mn><msqrt><mn>2</mn></msqrt></mrow><mn>2</mn></mfrac></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 2 over 3"><mfrac><mrow><mn>2</mn><msqrt><mn>2</mn></msqrt></mrow><mn>3</mn></mfrac></math></p><p class="ads-eq">= <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="15 square root of 2 over 6"><mfrac><mrow><mn>15</mn><msqrt><mn>2</mn></msqrt></mrow><mn>6</mn></mfrac></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 2 over 6"><mfrac><mrow><mn>4</mn><msqrt><mn>2</mn></msqrt></mrow><mn>6</mn></mfrac></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="11 square root of 2 over 6"><mfrac><mrow><mn>11</mn><msqrt><mn>2</mn></msqrt></mrow><mn>6</mn></mfrac></math></p><p>The coefficient calculation is <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="5 over 2"><mfrac><mn>5</mn><mn>2</mn></mfrac></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 over 3"><mfrac><mn>2</mn><mn>3</mn></mfrac></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="11 over 6"><mfrac><mn>11</mn><mn>6</mn></mfrac></math>.</p></div>
<div class="ads-builder"><h4>Interactive addition and subtraction explorer</h4><p>Choose an example or enter your own expressions. Reveal each step to simplify, handle signs, group matching terms and collect the result.</p>
<div class="ads-controls"><label class="ads-field" for="ads-preset">Example<select id="ads-preset"><option value="0">√12 + √27</option><option value="1">3√8 − √18</option><option value="2">(2√12 + √5) + (√27 + 3√5)</option><option value="3" selected>(√48 + 2√5) − (√12 + √20)</option><option value="4">(2√3 + √7) − (5√3 − 3√7)</option><option value="5">(√16 + 2√5) + (√9 − 2√5)</option><option value="6">Subtract fractional coefficients after simplifying</option><option value="7">Add fractional coefficients</option><option value="8">6√2 − √72</option><option value="custom">Custom calculation</option></select></label><label class="ads-field" for="ads-op">Operation<select id="ads-op"><option value="add">Add expressions</option><option value="subtract" selected>Subtract expressions</option></select></label></div>
<form id="ads-custom-form" novalidate><div class="ads-inputs"><div class="ads-input-card"><h4>First expression</h4><div class="ads-term-input"><label class="ads-field" for="ads-c1">Coefficient<input id="ads-c1" type="text" maxlength="7" autocomplete="off"></label><span class="ads-symbol ads-root-symbol" aria-hidden="true">√</span><label class="ads-field" for="ads-n1">Radicand<input id="ads-n1" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div><div class="ads-term-input"><label class="ads-field" for="ads-c2">Coefficient (optional)<input id="ads-c2" type="text" maxlength="7" autocomplete="off"></label><span class="ads-symbol ads-root-symbol" aria-hidden="true">√</span><label class="ads-field" for="ads-n2">Radicand<input id="ads-n2" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div></div><div id="ads-symbol" class="ads-symbol" aria-hidden="true">−</div><div class="ads-input-card"><h4>Second expression</h4><div class="ads-term-input"><label class="ads-field" for="ads-c3">Coefficient<input id="ads-c3" type="text" maxlength="7" autocomplete="off"></label><span class="ads-symbol ads-root-symbol" aria-hidden="true">√</span><label class="ads-field" for="ads-n3">Radicand<input id="ads-n3" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div><div class="ads-term-input"><label class="ads-field" for="ads-c4">Coefficient (optional)<input id="ads-c4" type="text" maxlength="7" autocomplete="off"></label><span class="ads-symbol ads-root-symbol" aria-hidden="true">√</span><label class="ads-field" for="ads-n4">Radicand<input id="ads-n4" type="text" maxlength="3" inputmode="numeric" autocomplete="off"></label></div></div></div><button class="ads-btn" type="submit">Apply calculation</button></form>
<p class="ads-small">Enter one or two terms per expression. Use signed whole numbers or fractions for coefficients (for example −3/2, with numerator and denominator up to 12) and whole-number radicands 1–500. Radicand 1 represents a whole-number or rational term. Leave unused term fields blank.</p><p class="ads-error" id="ads-error" role="status"></p>
<div class="ads-equation" id="ads-original">(<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 48"><mrow><msqrt><mn>48</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 5"><mrow><mn>2</mn><msqrt><mn>5</mn></msqrt></mrow></math>) − (<math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 20"><mrow><msqrt><mn>20</mn></msqrt></mrow></math>)</div><div class="ads-controls"><button class="ads-btn" id="ads-next-step" type="button">Simplify each radical</button><button class="ads-btn secondary" id="ads-back" type="button" disabled>Back a step</button><button class="ads-btn secondary" id="ads-show-all" type="button">Show all steps</button></div>
<div id="ads-simplify-panel" class="ads-panel" hidden><h4>Simplify the individual radicals</h4><div id="ads-simplified" class="ads-equation"></div></div><div id="ads-sign-panel" class="ads-panel" hidden><h4>Remove brackets and retain the correct signs</h4><p id="ads-rule"></p><div id="ads-expanded" class="ads-equation"></div></div><div id="ads-collect-panel" class="ads-panel" hidden><h4>Collect like terms</h4><div id="ads-groups" class="ads-groups"></div><p class="ads-small">Each colour and heading identifies a different radical group. Dashed chips are negative terms.</p><div id="ads-result" class="ads-equation" aria-live="polite"></div></div></div>
<h3>Apply the method to exact lengths</h3>
<div class="ads-layout"><div class="ads-card"><h4>Total length</h4><p>Combine the lengths without rounding.</p><p class="ads-eq"><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 72"><mrow><msqrt><mn>72</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 32"><mrow><msqrt><mn>32</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 2"><mrow><mn>6</mn><msqrt><mn>2</mn></msqrt></mrow></math> + <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 2"><mrow><mn>4</mn><msqrt><mn>2</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="10 square root of 2"><mrow><mn>10</mn><msqrt><mn>2</mn></msqrt></mrow></math> cm</p></div><div class="ads-card"><h4>Difference in lengths</h4><p>Subtract the shorter length from the longer one.</p><p class="ads-eq"><math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 72"><mrow><msqrt><mn>72</mn></msqrt></mrow></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 32"><mrow><msqrt><mn>32</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 2"><mrow><mn>6</mn><msqrt><mn>2</mn></msqrt></mrow></math> − <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 2"><mrow><mn>4</mn><msqrt><mn>2</mn></msqrt></mrow></math> = <math class="ads-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 2"><mrow><mn>2</mn><msqrt><mn>2</mn></msqrt></mrow></math> cm</p></div></div>
<h3>Practise adding and subtracting surds</h3>
<div class="ads-builder"><div class="ads-controls"><label class="ads-field" for="ads-mode">Question type<select id="ads-mode"><option value="add">Add after simplifying</option><option value="subtract">Subtract after simplifying</option><option value="groups">Grouped expressions</option><option value="fraction">Fractional coefficients</option><option value="mixed" selected>Mixed practice</option></select></label><button class="ads-btn secondary" id="ads-reset" type="button">Reset practice</button></div><div class="ads-recall"><p class="ads-small" id="ads-round">Question 1</p><p>Calculate and give the simplest exact expression.</p><div class="ads-question" id="ads-question" aria-live="polite"></div><form id="ads-answer-form" novalidate><div class="ads-controls"><label class="ads-field" for="ads-answer">Exact answer<input id="ads-answer" type="text" maxlength="180" autocomplete="off" placeholder="e.g. 3sqrt(2)/2-sqrt(5)"></label><button class="ads-btn" id="ads-check" type="submit">Check answer</button></div></form><p class="ads-small">Use sqrt(...) or √ for square roots, e.g. 3sqrt(2)/2-sqrt(5). Either order of unlike terms is accepted. Enter 0 if all terms cancel.</p><p class="ads-feedback" id="ads-feedback" role="status"></p><div class="ads-controls"><button class="ads-btn secondary" id="ads-reveal" type="button">Reveal answer</button><button class="ads-btn" id="ads-next" type="button" disabled>Next question</button></div><p class="ads-small" id="ads-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="ads-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> adding or subtracting radicands; collecting unlike surds; leaving square factors under radicals; changing only the first sign in a subtracted expression; or adding the denominators of fractional coefficients.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall simplifying surds using square factors, collecting like surds and adding or subtracting fractions with different denominators.</p></div></div>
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
function side(terms,forceGroup=false){const t=expr(terms);return terms.length>1||forceGroup&&terms[0][0]<0?'('+t+')':t;}
function operation(op,left,right){return side(left)+(op==='add'?' + ':' − ')+side(right,true);}
function groupsFor(terms){const g=new Map();for(const t of terms){const [p,n,d]=simp(t);if(!g.has(n))g.set(n,[]);g.get(n).push([p,n,d]);}return [...g.entries()].sort((a,b)=>a[0]-b[0]).map(([n,ts])=>{const [p,d]=ts.reduce(([a,b],[c,,e])=>reduce(a*e+c*b,b*e),[0,1]);return {n,terms:ts,result:[p,n,d],coefficients:expr(ts.map(([a,,b])=>[a,1,b]))+' = '+number(p,d)};});}
function specFor(t){const answer=expr(t,true);if(!t.length||t.length===1&&t[0][1]===1&&t[0][2]===1)return {answer_type:'integer',answer,decimal_places:0};if(t.length===1&&t[0][1]===1)return {answer_type:'fraction',required_form:'simplest_form',answer};return {answer_type:'surd',required_form:'simplified_surd',answer};}
function model(op,left,right){
 if(!['add','subtract'].includes(op))throw Error('Choose addition or subtraction.');
 if(![left,right].every(ts=>Array.isArray(ts)&&ts.length>=1&&ts.length<=2))throw Error('Enter one or two terms in each expression.');
 const valid=t=>{const [p,n,d=1]=t;return Number.isInteger(p)&&p!==0&&Math.abs(p)<=12&&Number.isInteger(n)&&n>=1&&n<=500&&Number.isInteger(d)&&d>=1&&d<=12;};
 if(![...left,...right].every(valid))throw Error('Use non-zero signed numerators up to 12, denominators 1–12 and radicands 1–500.');
 left=left.map(([p,n,d=1])=>[p,n,d]);right=right.map(([p,n,d=1])=>[p,n,d]);
 const l=left.map(simp),r=right.map(simp),signed=[...l,...r.map(([p,n,d])=>[op==='add'?p:-p,n,d])],groups=groupsFor(signed),result=groups.map(g=>g.result).filter(t=>t[0]!==0),original=operation(op,left,right),simplified=operation(op,l,r),expanded=expr(signed),answer=expr(result);
 return {op,left,right,original,simplified,expanded,groups,result,answer,spec:specFor(result),explain:'Simplify each radical: '+simplified+'. Remove the brackets and keep the signs: '+expanded+'. '+groups.map(g=>(g.n===1?'Whole-number coefficients':'√'+g.n+' coefficients')+': '+g.coefficients).join('; ')+'. Result: '+answer+'.'};
}
const presets=[
 ['add',[[1,12]],[[1,27]]],
 ['subtract',[[3,8]],[[1,18]]],
 ['add',[[2,12],[1,5]],[[1,27],[3,5]]],
 ['subtract',[[1,48],[2,5]],[[1,12],[1,20]]],
 ['subtract',[[2,3],[1,7]],[[5,3],[-3,7]]],
 ['add',[[1,16],[2,5]],[[1,9],[-2,5]]],
 ['subtract',[[1,50,2]],[[1,8,3]]],
 ['add',[[1,3,2]],[[1,3,4]]],
 ['subtract',[[6,2]],[[1,72]]]
];
const banks={
 add:[
 ['add',[[1,20]],[[1,45]]],['add',[[1,8]],[[1,32]]],['add',[[1,48]],[[1,75]]],['add',[[2,12]],[[1,27]]],['add',[[3,8]],[[2,18]]],['add',[[1,28]],[[1,63]]],
 ['add',[[1,12]],[[1,20]]],['add',[[2,50]],[[1,98]]],['add',[[3,45]],[[2,20]]],['add',[[1,16]],[[1,27]]],['add',[[1,44]],[[2,99]]],['add',[[1,72]],[[1,200]]]
 ],
 subtract:[
 ['subtract',[[1,75]],[[1,12]]],['subtract',[[1,98]],[[1,18]]],['subtract',[[3,12]],[[2,27]]],['subtract',[[1,20]],[[1,45]]],['subtract',[[1,48]],[[1,27]]],['subtract',[[4,8]],[[1,128]]],
 ['subtract',[[1,50]],[[1,12]]],['subtract',[[2,45]],[[3,20]]],['subtract',[[1,63]],[[1,28]]],['subtract',[[1,9]],[[1,18]]],['subtract',[[1,108]],[[1,75]]],['subtract',[[2,44]],[[1,99]]]
 ],
 groups:[
 ['add',[[1,12],[1,5]],[[1,27],[2,5]]],['subtract',[[1,48],[2,7]],[[1,12],[1,7]]],['subtract',[[2,3],[1,8]],[[1,27],[-1,18]]],['subtract',[[1,72],[1,20]],[[1,32],[-1,45]]],['add',[[1,16],[2,2]],[[1,9],[-1,8]]],['subtract',[[1,36],[1,28]],[[1,16],[1,63]]],
 ['add',[[2,12],[-1,50]],[[1,27],[1,8]]],['subtract',[[1,45],[-1,2]],[[1,20],[-1,8]]],['subtract',[[2,5],[3,7]],[[1,20],[1,63]]],['add',[[1,3],[1,5]],[[1,12],[1,80]]],['subtract',[[1,98],[1,27]],[[1,50],[1,12]]],['add',[[1,49],[1,24]],[[-1,25],[-1,54]]]
 ],
 fraction:[
 ['add',[[1,18,2]],[[1,8,3]]],['subtract',[[1,50,2]],[[1,8,3]]],['add',[[1,12,3]],[[1,27,2]]],['subtract',[[3,20,2]],[[1,45,3]]],['add',[[1,3,2]],[[1,3,4]]],['subtract',[[1,7,2]],[[3,7,4]]],
 ['add',[[1,8,2]],[[1,18,3]]],['subtract',[[1,48,6]],[[1,12,3]]],['add',[[1,9,2]],[[1,16,3]]],['subtract',[[1,2,3],[1,5,2]],[[1,8,6],[-1,5,4]]],['add',[[1,75,4]],[[1,12,6]]],['subtract',[[1,20,2]],[[1,27,3]]]
 ]
};
function questions(mode){return Object.entries(banks).flatMap(([group,rows])=>rows.map((row,i)=>({...model(...row),id:group+i,group}))).filter(q=>mode==='mixed'||q.group===mode);}
function grade(q,v,engine){if(!String(v??'').trim())return {state:'empty',message:'Enter an exact simplified answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the worked solution instead.'};const result=engine.check(v,q.spec);return result.status==='correct'?{state:'correct',message:'Correct! '+q.explain}:result.status==='form'?{state:'retry',message:'The value is equivalent, but simplify the radicals, combine matching terms and reduce fractions fully.'}:['invalid','unable'].includes(result.status)?{state:'retry',message:result.message}:{state:'retry',message:'Not quite. Simplify each radical, distribute any subtraction sign to every term in the second expression, then collect only like terms.'};}
function parseCoefficient(raw){const s=String(raw??'').trim().replace(/−/g,'-').replace(/\s/g,'');const m=s.match(/^([+-]?\d{1,2})(?:\/(\d{1,2}))?$/);if(!m||+m[1]===0||Math.abs(+m[1])>12||+(m[2]||1)<1||+(m[2]||1)>12)throw Error('Use a signed non-zero whole number or fraction such as -3/2, with numerator and denominator at most 12.');return [+m[1],+(m[2]||1)];}
function parseRadicand(raw){const s=String(raw??'').trim();if(!/^\d{1,3}$/.test(s)||+s<1||+s>500)throw Error('Use a whole-number radicand from 1 to 500.');return +s;}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,presets,grade,factor,reduce,simp,expr,parseCoefficient,parseRadicand};
if(typeof document==='undefined')return;
// Structured mathematical notation for the standalone page and Jekyll layout.
const tokenRE=/(?<![\w\d])(?:\d*√(?:\d+|[a-z])|\d+|[a-z])\/(?:\d*√(?:\d+|[a-z])|\d+|[a-z])(?![\w\d])|\d*√\((?:\d+|[a-z])(?:\s*[×/]\s*(?:\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])/g;
function mn(tag,txt){const x=document.createElementNS(NS,tag);if(txt!==undefined)x.textContent=String(txt);return x;}
function splitTop(s,chr){let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;else if(depth===0&&s[i]===chr)return [s.slice(0,i).trim(),s.slice(i+1).trim()];}return null;}
function atom(s){s=s.trim();const f=splitTop(s,'/');if(f){const a=mn('mfrac');a.append(atom(f[0]),atom(f[1]));return a;}const times=splitTop(s,'×');if(times){const a=mn('mrow');a.append(atom(times[0]),mn('mo','×'),atom(times[1]));return a;}const m=s.match(/^(\d*)√(?:\((.*)\)|(\d+|[a-z]))$/);if(m){const a=mn('mrow'),r=mn('msqrt');r.append(atom(m[2]||m[3]));if(m[1])a.append(mn('mn',m[1]));a.append(r);return a;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const m of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,m.index)));const math=mn('math');math.classList.add('ads-math');math.setAttribute('aria-label',m[0].replaceAll('√',' square root of ').replaceAll('/',' over ').replaceAll('×',' times '));math.append(atom(m[0]));parent.append(math);cursor=m.index+m[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=document.createElement('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setup(){
 const by=id=>document.getElementById('ads-'+id),preset=by('preset');if(!preset)return;
 const op=by('op'),error=by('error'),nextStep=by('next-step'),back=by('back'),all=by('show-all'),fields=Array.from({length:4},(_,i)=>[by('c'+(i+1)),by('n'+(i+1))]);let q,stage=0;
 function render(){appendExpression(by('original'),q.original);by('symbol').textContent=q.op==='add'?'+':'−';by('simplify-panel').hidden=stage<1;by('sign-panel').hidden=stage<2;by('collect-panel').hidden=stage<3;nextStep.textContent=['Simplify each radical','Remove brackets and keep signs','Group and collect','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;all.disabled=stage===3;
  if(stage>=1)appendExpression(by('simplified'),q.simplified);
  if(stage>=2){appendExpression(by('expanded'),q.expanded);by('rule').textContent=q.op==='add'?'The signs in both expressions stay the same.':'Subtracting the second expression reverses the sign of every term in it.';}
  if(stage>=3){const groups=by('groups');groups.replaceChildren();for(const [i,g] of q.groups.entries()){const box=el('div','ads-group ads-colour-'+i%4),h=el('h4');appendExpression(h,g.n===1?'Whole-number terms':'√'+g.n+' terms');const chips=el('div','ads-chips');for(const t of g.terms){const chip=el('span','ads-chip'+(t[0]<0?' negative':''));appendExpression(chip,(t[0]>0?'+':'')+term(t));chips.append(chip);}const c=el('p','ads-small');appendExpression(c,'Coefficients: '+g.coefficients);const result=el('strong','ads-eq');appendExpression(result,g.result[0]===0?'0 (cancels)':term(g.result));box.append(h,chips,c,result);groups.append(box);}appendExpression(by('result'),q.answer);}
 }
 function load(row){q=model(...row);stage=0;op.value=q.op;for(const [i,[c,n]] of fields.entries()){const t=i<2?q.left[i]:q.right[i-2];c.value=t?number(t[0],t[2],true):'';n.value=t?String(t[1]):'';}error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const f of [op,...fields.flat()])f.addEventListener('input',()=>{preset.value='custom';by('symbol').textContent=op.value==='add'?'+':'−';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{const ts=[[],[]];for(const [i,[c,n]] of fields.entries()){if(!c.value.trim()&&!n.value.trim())continue;if(!c.value.trim()||!n.value.trim())throw Error('Complete both fields for a term, or leave both blank.');const [p,d]=parseCoefficient(c.value);ts[i<2?0:1].push([p,parseRadicand(n.value),d]);}load([op.value,...ts]);preset.value='custom';}catch(e){error.textContent=e.message;}});
 nextStep.addEventListener('click',()=>{if(stage<3){stage++;render();}});back.addEventListener('click',()=>{if(stage>0){stage--;render();}});all.addEventListener('click',()=>{stage=3;render();});load(presets[3]);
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
