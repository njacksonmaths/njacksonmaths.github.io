---
layout: skill
title: Multiplying and Dividing Surds
skill_id: skill-number--surds-and-exact-values--calculating-with-surds--multiplying-and-dividing-surds
objective: Use the product and quotient rules for square roots to calculate with surds, then express each answer exactly in its simplest form.
hero:
  left: √3 × √8
  right: 2√6
  caption: Multiply the radicands, then simplify.
video_id: ''
video_title: Multiplying and dividing surds
video_plan:
- Introduce the radical product rule for non-negative radicands and the quotient rule for a positive denominator radicand.
- Multiply or divide the numerical coefficients separately from the radicands.
- Extract square factors after applying each rule; recognise when products or quotients are whole numbers.
- Simplify exact fractional results, including when a quotient of radicands has a square denominator.
- Apply the rules to exact measurements such as a rectangular area or missing length.
- Contrast radical multiplication with adding and subtracting like surds.
examples:
- heading: Multiply two radicals
  prompt: Simplify √3 × √8.
  steps:
  - 'Multiply the radicands: √3 × √8 = √(3 × 8) = √24.'
  - 'Extract the largest square factor: √24 = √(4 × 6).'
  - Take the square root of 4.
  answer: 2√6
  note: The radicands multiply; they are not added.
- heading: Multiply with coefficients
  prompt: Simplify 3√2 × 2√18.
  steps:
  - 'Multiply the coefficients: 3 × 2 = 6.'
  - 'Multiply the radicals: √2 × √18 = √36.'
  - Since √36 = 6, multiply 6 × 6.
  answer: '36'
  note: A product involving surds can be a whole number.
- heading: Divide with coefficients
  prompt: Simplify 6√48/3√2.
  steps:
  - 'Divide the coefficients: 6/3 = 2.'
  - 'Divide the radicands inside one square root: √48/√2 = √(48/2) = √24.'
  - Simplify √24 = 2√6, then multiply by 2.
  answer: 4√6
  note: Both the numerator and the denominator are positive, so the radical quotient rule applies.
- heading: Keep fractional results exact
  prompt: Simplify √6/√8.
  steps:
  - 'Use the quotient rule: √6/√8 = √(6/8).'
  - Reduce the fraction inside the root to √(3/4).
  - The square root of 4 is 2, so √(3/4) = √3/2.
  answer: √3/2
  note: Keep the fraction exact. Rationalising arbitrary surd denominators is covered in a later skill.
diagnostic:
- prompt: Simplify √2 × √7.
  options:
  - text: √9
    correct: false
    feedback: This adds the radicands; multiply them instead.
  - text: 2√7
    correct: false
    feedback: There is no square factor of 4 in 14.
  - text: √14
    correct: true
    feedback: Correct. √2 × √7 = √(2 × 7) = √14.
  - text: '14'
    correct: false
    feedback: The square root is still needed.
- prompt: Simplify 4√3 × 2√6.
  options:
  - text: 8√18
    correct: false
    feedback: This is equivalent but √18 still has a square factor of 9.
  - text: 24√2
    correct: true
    feedback: Correct. 4 × 2 = 8 and √18 = 3√2.
  - text: 6√18
    correct: false
    feedback: Multiply the coefficients, do not add.
  - text: 8√9
    correct: false
    feedback: The radicands multiply, not add.
- prompt: Simplify 3√20/2√5.
  options:
  - text: '3'
    correct: true
    feedback: Correct. 3/2 × √(20/5) = 3/2 × 2 = 3.
  - text: 3√4/2
    correct: false
    feedback: This is equivalent but can be simplified further to a whole number.
  - text: 3/2
    correct: false
    feedback: The radical quotient equals 2, not 1.
  - text: '6'
    correct: false
    feedback: Remember to divide the coefficients as well.
practice:
- heading: Multiply radicals
  items:
  - prompt: Simplify √6 × √2.
    solution: √6 × √2 = √12 = √(4 × 3) = 2√3.
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify √5 × √20.
    solution: √5 × √20 = √100 = 10.
    answer_type: integer
    answer: '10'
    decimal_places: 0
  - prompt: Simplify 2√3 × 4√5.
    solution: 'Multiply the coefficients: 2 × 4 = 8. Multiply the radicals: √3 × √5 = √15. The result is 8√15.'
    answer_type: surd
    required_form: simplified_surd
    answer: 8sqrt(15)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify 3√6 × 2√15.
    solution: 3 × 2 = 6 and √6 × √15 = √90 = 3√10. Therefore 6 × 3√10 = 18√10.
    answer_type: surd
    required_form: simplified_surd
    answer: 18sqrt(10)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
- heading: Divide radicals
  items:
  - prompt: Simplify √75/√3.
    solution: √75/√3 = √(75/3) = √25 = 5.
    answer_type: integer
    answer: '5'
    decimal_places: 0
  - prompt: Simplify √72/√6.
    solution: √72/√6 = √(72/6) = √12 = 2√3.
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify 8√18/2√3.
    solution: 8/2 = 4 and √18/√3 = √6. The answer is 4√6.
    answer_type: surd
    required_form: simplified_surd
    answer: 4sqrt(6)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: Simplify 9√20/6√2.
    solution: 'Divide the coefficients: 9/6 = 3/2. Divide the radicands: √(20/2) = √10. The answer is 3√10/2.'
    answer_type: surd
    required_form: simplified_surd
    answer: 3sqrt(10)/2
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
- heading: Mixed exact calculations
  items:
  - prompt: Simplify √3/√12.
    solution: √3/√12 = √(3/12) = √(1/4) = 1/2.
    answer_type: fraction
    required_form: simplest_form
    answer: 1/2
  - prompt: Simplify 5√6/3√8.
    solution: 'The coefficient quotient is 5/3. The radical quotient is √(6/8) = √(3/4) = √3/2. Multiply: 5√3/6.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(3)/6
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: A rectangle has side lengths 3√2 cm and 2√10 cm. Find its exact area in cm².
    solution: Area = 3√2 × 2√10 = 6√20 = 6 × 2√5 = 12√5 cm².
    answer_type: surd
    required_form: simplified_surd
    answer: 12sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - prompt: A rectangle has area 18√6 cm² and width 3√2 cm. Find its exact length in cm.
    solution: Length = 18√6/3√2. The coefficient quotient is 18/3 = 6 and the radical quotient is √(6/2) = √3. Length = 6√3 cm.
    answer_type: surd
    required_form: simplified_surd
    answer: 6sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
challenge:
  prompt: Rectangle A has length 4√3 cm and width 3√8 cm. Rectangle B has the same area and width 2√2 cm. Rectangle C also has the same area, with sides k√2 cm and 6√3 cm. Find (a) the exact area of rectangle A in cm², (b) the exact length of rectangle B in cm, and (c) the value of k.
  answer_type: multi_part
  parts:
  - label: a) Area (cm²)
    answer_type: surd
    required_form: simplified_surd
    answer: 24sqrt(6)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - label: b) Length (cm)
    answer_type: surd
    required_form: simplified_surd
    answer: 12sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the simplest exact answer without units.
  - label: c) k
    answer_type: integer
    answer: '4'
    decimal_places: 0
  solution: (a) Area A = 4√3 × 3√8 = 12√24 = 24√6 cm². (b) Length B = 24√6/2√2 = 12√3 cm. (c) Area C = k√2 × 6√3 = 6k√6. As this equals 24√6, 6k = 24 and k = 4.
related:
- kind: Prerequisite
  title: Simplifying Surds Using Square Factors
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--simplifying-surds-using-square-factors
  description: Extract square factors after applying a radical rule.
- kind: Prerequisite
  title: Multiplying Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--multiplying-fractions
  description: Multiply and reduce exact fractional coefficients.
- kind: Related skill
  title: Expanding Brackets Containing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--expanding-brackets-containing-surds
  description: Apply the product rule to bracket expansion.
- kind: Related skill
  title: Rationalising Single-Surd Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-single-surd-denominators
  description: Simplify exact quotients whose denominators still contain surds.
- kind: Related skill
  title: Using Exact Trigonometric Values in Calculations
  skill_id: skill-geometry-and-measures--pythagoras-and-trigonometry--exact-trigonometric-values--using-exact-trigonometric-values-in-calculations
  description: Apply exact surd products and quotients to trigonometry.
- kind: Next skill
  title: Adding and Subtracting Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--adding-and-subtracting-surds
  description: Simplify first, then combine only like surds.
---
<style>
.mds-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
.mds-card,.mds-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.mds-card{background:white}.mds-builder{background:#eef3f4;margin:12px 0}
.mds-card h4,.mds-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.mds-small{font-size:.88rem;color:#526877}
.mds-eq{font-size:clamp(1.12rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.mds-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.mds-rule .mds-eq{margin:6px 0;font-size:clamp(1.15rem,3.5vw,1.65rem)}
.mds-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.mds-coefficient{background:#eaf4ff;border-color:#aacbea;color:#245e90}
.mds-coefficient h4,.mds-coefficient .mds-eq{color:#245e90}
.mds-radical{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}
.mds-radical h4{color:#075d55}
.mds-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.mds-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.mds-field select,.mds-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.mds-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.mds-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.mds-btn:disabled{opacity:.5;cursor:not-allowed}
.mds-btn:focus-visible,.mds-field input:focus-visible,.mds-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.mds-inputs{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;margin:10px 0}
.mds-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.mds-input-card h4{margin:0 0 5px;font-size:.85rem}
.mds-term-input{display:flex;align-items:end;gap:7px;min-width:0}
.mds-term-input .mds-field{flex:1 1 65px}
.mds-symbol{color:#23445e;font-size:1.55rem;font-weight:800;text-align:center}
.mds-root-symbol{padding-bottom:6px}
.mds-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.12rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.85;overflow-wrap:anywhere}
.mds-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.mds-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.mds-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.85rem);font-weight:800;color:#23445e;line-height:1.85;padding:8px 0;overflow-wrap:anywhere}
.mds-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.mds-feedback[data-state=correct]{color:#075d55}.mds-feedback[data-state=retry]{color:#a63b25}
.mds-builder [hidden]{display:none!important}
.mds-panel{margin-top:14px}
@media(max-width:620px){.mds-layout{grid-template-columns:1fr}.mds-inputs{grid-template-columns:1fr}.mds-symbol:not(.mds-root-symbol){font-size:1.3rem}}
@media(max-width:440px){.mds-builder,.mds-card{padding:10px}.mds-btn{font-size:.86rem}}
@media print{.mds-controls,.mds-feedback{display:none!important}}
</style>
<div class="knowledge-text">
<h3>Two rules for calculating with square roots</h3>
<div class="mds-layout"><div class="mds-rule"><h4>Product rule</h4><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of a"><mrow><msqrt><mi>a</mi></msqrt></mrow></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of b"><mrow><msqrt><mi>b</mi></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of (a  times  b)"><mrow><msqrt><mrow><mi>a</mi><mo>×</mo><mi>b</mi></mrow></msqrt></mrow></math></p><p>Multiply the radicands. This applies when a and b are non-negative.</p><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2"><mrow><msqrt><mn>2</mn></msqrt></mrow></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 5"><mrow><msqrt><mn>5</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 10"><mrow><msqrt><mn>10</mn></msqrt></mrow></math></p></div><div class="mds-rule"><h4>Quotient rule</h4><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of a over  square root of b"><mfrac><mrow><msqrt><mi>a</mi></msqrt></mrow><mrow><msqrt><mi>b</mi></msqrt></mrow></mfrac></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of (a over b)"><mrow><msqrt><mfrac><mi>a</mi><mi>b</mi></mfrac></msqrt></mrow></math></p><p>Divide the radicands. This applies when a is non-negative and b is positive.</p><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 40 over  square root of 5"><mfrac><mrow><msqrt><mn>40</mn></msqrt></mrow><mrow><msqrt><mn>5</mn></msqrt></mrow></mfrac></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 8"><mrow><msqrt><mn>8</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 2"><mrow><mn>2</mn><msqrt><mn>2</mn></msqrt></mrow></math></p></div></div>
<p>After applying the rule, simplify the resulting radical. If its radicand is a perfect square, the result is a whole number. In particular, <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 7"><mrow><msqrt><mn>7</mn></msqrt></mrow></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 7"><mrow><msqrt><mn>7</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 49"><mrow><msqrt><mn>49</mn></msqrt></mrow></math> = 7.</p>
<h3>Separate the coefficients and radicals</h3>
<p>When a surd has a numerical coefficient, calculate the coefficients separately from the radical parts. Then multiply the two results together.</p>
<div class="mds-card"><p class="mds-eq" style="text-align:center"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 2"><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 6"><mrow><mn>2</mn><msqrt><mn>6</mn></msqrt></mrow></math></p><div class="mds-layout"><div class="mds-card mds-coefficient"><h4>Coefficients</h4><p class="mds-eq">3 × 2 = 6</p></div><div class="mds-card mds-radical"><h4>Radicals</h4><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 2"><mrow><msqrt><mn>2</mn></msqrt></mrow></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 6"><mrow><msqrt><mn>6</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 12"><mrow><msqrt><mn>12</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math></p></div></div><div class="mds-equation">6 × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3"><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="12 square root of 3"><mrow><mn>12</mn><msqrt><mn>3</mn></msqrt></mrow></math></div></div>
<div class="mds-card" style="margin-top:12px"><p class="mds-eq" style="text-align:center"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 48 over 3 square root of 2"><mfrac><mrow><mn>6</mn><msqrt><mn>48</mn></msqrt></mrow><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></mfrac></math></p><div class="mds-layout"><div class="mds-card mds-coefficient"><h4>Coefficients</h4><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 over 3"><mfrac><mn>6</mn><mn>3</mn></mfrac></math> = 2</p></div><div class="mds-card mds-radical"><h4>Radicals</h4><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 48 over  square root of 2"><mfrac><mrow><msqrt><mn>48</mn></msqrt></mrow><mrow><msqrt><mn>2</mn></msqrt></mrow></mfrac></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 24"><mrow><msqrt><mn>24</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 6"><mrow><mn>2</mn><msqrt><mn>6</mn></msqrt></mrow></math></p></div></div><div class="mds-equation">2 × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 6"><mrow><mn>2</mn><msqrt><mn>6</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 6"><mrow><mn>4</mn><msqrt><mn>6</mn></msqrt></mrow></math></div></div>
<h3>Keep fractional results exact</h3>
<p>If the coefficient quotient is a fraction, keep it exact. Sometimes the fraction inside a square root can also be simplified so its denominator is a perfect square.</p>
<div class="mds-layout"><div class="mds-card"><h4>Fractional coefficient</h4><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 square root of 20 over 6 square root of 2"><mfrac><mrow><mn>9</mn><msqrt><mn>20</mn></msqrt></mrow><mrow><mn>6</mn><msqrt><mn>2</mn></msqrt></mrow></mfrac></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over 2"><mfrac><mn>3</mn><mn>2</mn></mfrac></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 10"><mrow><msqrt><mn>10</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 10 over 2"><mfrac><mrow><mn>3</mn><msqrt><mn>10</mn></msqrt></mrow><mn>2</mn></mfrac></math></p></div><div class="mds-card"><h4>Fraction inside a root</h4><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 6 over  square root of 8"><mfrac><mrow><msqrt><mn>6</mn></msqrt></mrow><mrow><msqrt><mn>8</mn></msqrt></mrow></mfrac></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of (6 over 8)"><mrow><msqrt><mfrac><mn>6</mn><mn>8</mn></mfrac></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of (3 over 4)"><mrow><msqrt><mfrac><mn>3</mn><mn>4</mn></mfrac></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3 over 2"><mfrac><mrow><msqrt><mn>3</mn></msqrt></mrow><mn>2</mn></mfrac></math></p></div></div>
<p class="mds-small">When a quotient leaves an irrational denominator that cannot be cleared by these calculations, use rationalising denominators, which is covered later.</p>
<div class="mds-builder"><h4>Interactive product and quotient explorer</h4><p>Choose a calculation or enter your own surds. Reveal each step to separate the coefficients and radicands, simplify the radical, then combine the results.</p>
<div class="mds-controls"><label class="mds-field" for="mds-preset">Example<select id="mds-preset"><option value="0" selected>√3 × √8</option><option value="1">3√2 × 2√18</option><option value="2">2√5 × 3√7</option><option value="3">√11 × √11</option><option value="4">√75 ÷ √3</option><option value="5">6√48 ÷ 3√2</option><option value="6">3√12 ÷ 2√3</option><option value="7">√6 ÷ √8</option><option value="8">√3 ÷ √12</option><option value="custom">Custom calculation</option></select></label><label class="mds-field" for="mds-op">Operation<select id="mds-op"><option value="multiply">Multiply</option><option value="divide">Divide</option></select></label></div>
<form id="mds-custom-form" novalidate><div class="mds-inputs"><div class="mds-input-card"><h4>First surd</h4><div class="mds-term-input"><label class="mds-field" for="mds-a">Coefficient<input id="mds-a" type="text" inputmode="numeric" maxlength="2" value="1"></label><span class="mds-symbol mds-root-symbol" aria-hidden="true">√</span><label class="mds-field" for="mds-m">Radicand<input id="mds-m" type="text" inputmode="numeric" maxlength="3" value="3"></label></div></div><div id="mds-symbol" class="mds-symbol" aria-hidden="true">×</div><div class="mds-input-card"><h4>Second surd</h4><div class="mds-term-input"><label class="mds-field" for="mds-b">Coefficient<input id="mds-b" type="text" inputmode="numeric" maxlength="2" value="1"></label><span class="mds-symbol mds-root-symbol" aria-hidden="true">√</span><label class="mds-field" for="mds-n">Radicand<input id="mds-n" type="text" inputmode="numeric" maxlength="3" value="8"></label></div></div></div><button class="mds-btn" type="submit">Apply calculation</button></form>
<p class="mds-small">Use whole-number coefficients 1–12 and radicands 1–100. For division, use a perfect-square denominator radicand, or a ratio of radicands whose reduced denominator is a perfect square (including 1).</p><p class="mds-error" id="mds-error" role="status"></p>
<div class="mds-equation" id="mds-original"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 3"><mrow><msqrt><mn>3</mn></msqrt></mrow></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 8"><mrow><msqrt><mn>8</mn></msqrt></mrow></math></div><div class="mds-controls"><button class="mds-btn" id="mds-next-step" type="button">Separate coefficients and radicals</button><button class="mds-btn secondary" id="mds-back" type="button" disabled>Back a step</button><button class="mds-btn secondary" id="mds-show-all" type="button">Show all steps</button></div>
<div id="mds-separate-panel" class="mds-panel" hidden><div class="mds-layout"><div class="mds-card mds-coefficient"><h4>Coefficient calculation</h4><p id="mds-coefficient" class="mds-eq"></p></div><div class="mds-card mds-radical"><h4>Radical calculation</h4><p id="mds-radical" class="mds-eq"></p></div></div></div>
<div id="mds-simplify-panel" class="mds-panel" hidden><h4>Simplify the radical calculation</h4><p id="mds-simplify"></p><div id="mds-root-result" class="mds-equation"></div></div>
<div id="mds-result-panel" class="mds-panel" hidden><h4>Combine and reduce</h4><p id="mds-combine"></p><div id="mds-result" class="mds-equation" aria-live="polite"></div></div></div>
<h3>Apply the rules to exact measurements</h3>
<div class="mds-layout"><div class="mds-card"><h4>Finding a rectangular area</h4><p>Multiply length by width.</p><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 square root of 2"><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></math> × <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 10"><mrow><mn>2</mn><msqrt><mn>10</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 20"><mrow><mn>6</mn><msqrt><mn>20</mn></msqrt></mrow></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="12 square root of 5"><mrow><mn>12</mn><msqrt><mn>5</mn></msqrt></mrow></math> cm²</p></div><div class="mds-card"><h4>Finding a missing rectangular length</h4><p>Divide area by the known width.</p><p class="mds-eq"><math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="18 square root of 6 over 3 square root of 2"><mfrac><mrow><mn>18</mn><msqrt><mn>6</mn></msqrt></mrow><mrow><mn>3</mn><msqrt><mn>2</mn></msqrt></mrow></mfrac></math> = <math class="mds-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="6 square root of 3"><mrow><mn>6</mn><msqrt><mn>3</mn></msqrt></mrow></math> cm</p></div></div>
<h3>Practise products and quotients</h3>
<div class="mds-builder"><div class="mds-controls"><label class="mds-field" for="mds-mode">Question type<select id="mds-mode"><option value="product">Multiply radicals</option><option value="scaledProduct">Multiply with coefficients</option><option value="quotient">Divide radicals</option><option value="scaledQuotient">Divide with coefficients</option><option value="mixed" selected>Mixed practice</option></select></label><button class="mds-btn secondary" id="mds-reset" type="button">Reset practice</button></div>
<div class="mds-recall"><p class="mds-small" id="mds-round">Question 1</p><p>Calculate and give the simplest exact answer.</p><div id="mds-question" class="mds-question" aria-live="polite"></div><form id="mds-answer-form" novalidate><div class="mds-controls"><label class="mds-field" for="mds-answer">Exact answer<input id="mds-answer" type="text" autocomplete="off" maxlength="180" placeholder="e.g. 3sqrt(2)/2"></label><button class="mds-btn" id="mds-check" type="submit">Check answer</button></div></form>
<p class="mds-small">Use sqrt(...) or √ for square roots, e.g. 3sqrt(2)/2. Give a simplified radical, exact fraction or whole number.</p><p class="mds-feedback" id="mds-feedback" role="status"></p><div class="mds-controls"><button class="mds-btn secondary" id="mds-reveal" type="button">Reveal answer</button><button class="mds-btn" id="mds-next" type="button" disabled>Next question</button></div><p class="mds-small" id="mds-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="mds-small">Questions are shuffled without repeats within each round. Revealing the answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> adding the radicands when multiplying, adding coefficients instead of multiplying them, forgetting to divide coefficients, or leaving a square factor under a radical.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall square factors and simplifying surds, and multiplying and simplifying fractions. Adding and subtracting surds use a different rule: only like surds can be collected.</p></div></div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a||1;}
function fraction(p,d){const g=gcd(p,d);return [p/g,d/g];}
function factor(n){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;return [k,n/(k*k)];}
function term(p,n,d=1,ascii=false){const v=n===1?String(p):(p===1?'':String(p))+(ascii?'sqrt('+n+')':'√'+n);return v+(d===1?'':'/'+d);}
function radical(c,n){return (c===1?'':String(c))+'√'+n;}
function frac(p,d){return d===1?String(p):p+'/'+d;}
function spec(p,r,d){const answer=term(p,r,d,true);if(r===1)return d===1?{answer_type:'integer',answer,decimal_places:0}:{answer_type:'fraction',required_form:'simplest_form',answer};return {answer_type:'surd',required_form:'simplified_surd',answer};}
function model(op,a,m,b,n){
 if(![a,m,b,n].every(Number.isInteger)||a<1||a>12||b<1||b>12||m<1||m>100||n<1||n>100)throw Error('Use whole-number coefficients from 1 to 12 and radicands from 1 to 100.');
 if(!['multiply','divide'].includes(op))throw Error('Choose an operation.');
 const product=op==='multiply',original=radical(a,m)+(product?' × ':'/')+radical(b,n),coeffP=product?a*b:a,coeffD=product?1:b;
 const [cp,cd]=fraction(coeffP,coeffD);let [rn,rd]=product?[m*n,1]:fraction(m,n);if(!Number.isInteger(Math.sqrt(rd))&&Number.isInteger(Math.sqrt(n))){rn=m;rd=n;}const sd=Math.sqrt(rd);
 if(!Number.isInteger(sd))throw Error('Choose a perfect-square denominator radicand, or a radicand quotient whose reduced denominator is a perfect square (including 1). Other quotients are covered in rationalising denominators.');
 const [k,r]=factor(rn),[p,d]=fraction(cp*k,cd*sd);
 const coefWork=product?a+' × '+b+' = '+cp:a+'/'+b+(cp!==a||cd!==b||cd===1?' = '+frac(cp,cd):'');
 const radWork=product?'√'+m+' × √'+n+' = √('+m+' × '+n+') = √'+rn:'√'+m+'/√'+n+' = √('+m+'/'+n+')'+(rn===m&&rd===n?'':' = '+(rd===1?'√'+rn:'√('+rn+'/'+rd+')'));
 const simplRoot=(k>1?'√'+rn+' = √('+k*k+' × '+r+') = '+term(k,r)+'.':rn===1?'√1 = 1.':'√'+rn+' is already simplified.')+(rd>1?' Also, √'+rd+' = '+sd+'.':'');
 const rootSimplified=term(k,r,sd);
 const exact=term(p,r,d), combineWork=frac(cp,cd)+' × '+rootSimplified+' = '+exact;
 return {op,a,m,b,n,original,coefWork,radWork,simplRoot,rootSimplified,combineWork,exact,p,r,d,rn,rd,k,sd,cp,cd,spec:spec(p,r,d)};
}
const presets=[['multiply',1,3,1,8],['multiply',3,2,2,18],['multiply',2,5,3,7],['multiply',1,11,1,11],['divide',1,75,1,3],['divide',6,48,3,2],['divide',3,12,2,3],['divide',1,6,1,8],['divide',1,3,1,12]];
const banks={
 product:[[1,2,1,3],[1,3,1,12],[1,5,1,20],[1,6,1,15],[1,7,1,14],[1,10,1,15],[1,2,1,18],[1,8,1,27],[1,5,1,5],[1,13,1,13],[1,12,1,18],[1,2,1,50]],
 scaledProduct:[[2,3,4,5],[3,2,2,8],[5,3,2,12],[2,6,3,15],[4,5,3,10],[2,7,5,7],[3,8,2,2],[4,2,2,6],[2,12,3,27],[3,5,4,20],[5,2,2,7],[3,6,2,3]],
 quotient:[[1,28,1,7],[1,50,1,2],[1,54,1,3],[1,63,1,7],[1,98,1,2],[1,45,1,5],[1,24,1,3],[1,72,1,6],[1,15,1,15],[1,12,1,48],[1,6,1,8],[1,5,1,20]],
 scaledQuotient:[[6,18,3,2],[4,75,2,3],[5,48,2,3],[6,48,3,2],[3,12,2,3],[2,45,3,5],[4,32,3,2],[9,20,2,4],[3,50,4,2],[5,18,6,2],[2,3,3,12],[5,6,3,8]]
};
function questions(mode){return Object.entries(banks).flatMap(([group,rows])=>rows.map((args,i)=>({...model(group.toLowerCase().includes('quotient')?'divide':'multiply',...args),id:group+i,group}))).filter(q=>mode==='mixed'||q.group===mode);}
function parseIntField(value,min,max){const s=String(value??'').trim();if(!/^\d{1,3}$/.test(s)||+s<min||+s>max)throw Error('Enter whole numbers from '+min+' to '+max+'.');return +s;}
function grade(q,v,engine){if(!String(v??'').trim())return {state:'empty',message:'Enter an exact answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the solution instead.'};const result=engine.check(v,q.spec);return result.status==='correct'?{state:'correct',message:'Correct! '+q.combineWork+'.'}:result.status==='form'?{state:'retry',message:'The value is equivalent, but simplify fully. Leave no square factors under radicals and reduce fractions.'}:['invalid','unable'].includes(result.status)?{state:'retry',message:result.message}:{state:'retry',message:'Not quite. Check the coefficients separately from the radicands, then simplify.'};}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,presets,grade,factor,fraction};
if(typeof document==='undefined')return;
// Structured mathematical notation for the standalone page and Jekyll layout.
const tokenRE=/(?<![\w\d])(?:\d*√(?:\d+|[a-z])|\d+|[a-z])\/(?:\d*√(?:\d+|[a-z])|\d+|[a-z])(?![\w\d])|\d*√\((?:\d+|[a-z])(?:\s*[×/]\s*(?:\d+|[a-z]))+\)|\d*√(?:\d+|[a-z])/g;
function mn(tag,txt){const x=document.createElementNS(NS,tag);if(txt!==undefined)x.textContent=String(txt);return x;}
function splitTop(s,chr){let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;else if(depth===0&&s[i]===chr)return [s.slice(0,i).trim(),s.slice(i+1).trim()];}return null;}
function atom(s){s=s.trim();const f=splitTop(s,'/');if(f){const a=mn('mfrac');a.append(atom(f[0]),atom(f[1]));return a;}const times=splitTop(s,'×');if(times){const a=mn('mrow');a.append(atom(times[0]),mn('mo','×'),atom(times[1]));return a;}const m=s.match(/^(\d*)√(?:\((.*)\)|(\d+|[a-z]))$/);if(m){const a=mn('mrow'),r=mn('msqrt');r.append(atom(m[2]||m[3]));if(m[1])a.append(mn('mn',m[1]));a.append(r);return a;}return mn(/^[a-z]$/.test(s)?'mi':'mn',s);}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const m of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,m.index)));const math=mn('math');math.classList.add('mds-math');math.setAttribute('aria-label',m[0].replaceAll('√',' square root of ').replaceAll('/',' over ').replaceAll('×',' times '));math.append(atom(m[0]));parent.append(math);cursor=m.index+m[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=document.createElement('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function setup(){
 const by=id=>document.getElementById('mds-'+id),preset=by('preset');if(!preset)return;
 const op=by('op'),a=by('a'),m=by('m'),b=by('b'),n=by('n'),error=by('error'),nextStep=by('next-step'),back=by('back'),all=by('show-all');let q,stage=0;
 function render(){appendExpression(by('original'),q.original);by('symbol').textContent=q.op==='multiply'?'×':'÷';by('separate-panel').hidden=stage<1;by('simplify-panel').hidden=stage<2;by('result-panel').hidden=stage<3;nextStep.textContent=['Separate coefficients and radicals','Simplify the radical','Combine and reduce','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;all.disabled=stage===3;if(stage>=1){appendExpression(by('coefficient'),q.coefWork);appendExpression(by('radical'),q.radWork);}if(stage>=2){appendExpression(by('simplify'),q.simplRoot);appendExpression(by('root-result'),q.rootSimplified);}if(stage>=3){appendExpression(by('combine'),q.combineWork);appendExpression(by('result'),q.exact);}}
 function load(row){q=model(...row);stage=0;[op.value,a.value,m.value,b.value,n.value]=row.map(String);error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const el of [op,a,m,b,n])el.addEventListener('input',()=>{preset.value='custom';by('symbol').textContent=op.value==='multiply'?'×':'÷';});
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{load([op.value,parseIntField(a.value,1,12),parseIntField(m.value,1,100),parseIntField(b.value,1,12),parseIntField(n.value,1,100)]);preset.value='custom';}catch(e){error.textContent=e.message;}});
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
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;input.value=item.spec.answer;say(item.coefWork+'. '+item.radWork+'. '+item.simplRoot+' Combine: '+item.combineWork+'.');freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();upgrade(document.querySelector('main')||document.body);
 // The shared layout writes diagnostic feedback after the page initially renders.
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
