---
layout: skill
title: Writing Exact Values in Simplest Surd Form
skill_id: skill-number--surds-and-exact-values--simplifying-surds--writing-exact-values-in-simplest-surd-form
objective: Express exact answers using fully simplified surds, collecting like terms where necessary, and distinguish exact values from rounded approximations.
hero:
  left: √72
  right: 6√2
  caption: Same exact value; no square factors remain in the radicand.
video_id: ''
video_title: Writing exact values in simplest surd form
video_plan:
- Distinguish an exact radical from a rounded calculator display.
- Extract square factors and multiply any existing coefficient.
- Simplify first and collect like terms where necessary.
- Apply the method to exact lengths using square area and Pythagoras’ theorem.
- Keep fractional coefficients exact and reduce them where possible.
- Recognise when an exact answer is a whole number rather than a surd.
examples:
- heading: Write a fully simplified exact value
  prompt: Write √72 in simplest surd form.
  steps:
  - 'Identify the largest square factor: 72 = 36 × 2.'
  - Rewrite √72 = √(36 × 2) = 6√2.
  - Check that 2 has no square factor greater than 1.
  answer: 6√2
  note: A rounded answer such as 8.485 is an approximation, not the requested exact answer.
- heading: Find an exact perimeter
  prompt: A square has area 18 cm². Find its exact perimeter.
  steps:
  - The side length is √18 cm.
  - 'Simplify: √18 = √(9 × 2) = 3√2.'
  - 'Multiply the side length by 4: 4 × 3√2 = 12√2.'
  answer: 12√2 cm
  note: Keep the side length exact throughout the calculation.
- heading: Find an exact missing length
  prompt: A right-angled triangle has perpendicular sides 4 cm and 8 cm. Find the exact hypotenuse.
  steps:
  - Using Pythagoras’ theorem, c² = 4² + 8² = 80.
  - 'Take the positive square root: c = √80.'
  - 'Extract the square factor: √80 = √(16 × 5) = 4√5.'
  answer: 4√5 cm
  note: Use the positive root because c is a length.
- heading: Keep a fractional coefficient exact
  prompt: Write √50/2 in simplest surd form.
  steps:
  - 'Simplify the numerator: √50 = √(25 × 2) = 5√2.'
  - 'Divide by 2: 5√2/2.'
  - The radicand is square-free and the coefficient fraction is in lowest terms.
  answer: 5√2/2
  note: A fraction can be retained in an exact surd answer.
diagnostic:
- prompt: Which is √48 in its simplest exact form?
  options:
  - text: √48
    correct: false
    feedback: This is exact, but 48 still has a square factor of 16.
  - text: '6.928'
    correct: false
    feedback: This is a rounded approximation.
  - text: 4√3
    correct: true
    feedback: Correct. 48 = 16 × 3, and 3 is square-free.
  - text: 12√4
    correct: false
    feedback: This equals 24 rather than √48.
- prompt: A calculator shows 8.485 to three decimal places for √72. Which notation is correct?
  options:
  - text: √72 = 8.485
    correct: false
    feedback: The display is rounded, so the values are not exactly equal.
  - text: √72 ≈ 8.485
    correct: true
    feedback: Correct. Use approximately equal to for a rounded value.
  - text: √72 = 8.5
    correct: false
    feedback: This is also rounded, not exact.
  - text: √72 = 36√2
    correct: false
    feedback: The coefficient is the square root of 36, not 36.
- prompt: Write √50/2 in simplest exact form.
  options:
  - text: '3.536'
    correct: false
    feedback: This is rounded.
  - text: 5√2
    correct: false
    feedback: Remember to divide by 2.
  - text: √50/2
    correct: false
    feedback: Correct value, but the numerator is not fully simplified.
  - text: 5√2/2
    correct: true
    feedback: Correct. The radical is simplified and the division remains exact.
practice:
- heading: Exact values and simplest form
  items:
  - prompt: Write √98 in simplest surd form.
    solution: 98 = 49 × 2, so √98 = 7√2.
    answer_type: surd
    required_form: simplified_surd
    answer: 7sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: Write √108 in simplest surd form.
    solution: 108 = 36 × 3, so √108 = 6√3.
    answer_type: surd
    required_form: simplified_surd
    answer: 6sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: Simplify √20 + √45. Give the exact answer.
    solution: '√20 = 2√5 and √45 = 3√5. Collect like surds: 2√5 + 3√5 = 5√5.'
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: Simplify 2√12 − √27. Give the exact answer.
    solution: √12 = 2√3 and √27 = 3√3. Therefore 4√3 − 3√3 = √3.
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
- heading: Exact lengths and perimeters
  items:
  - prompt: A square has area 80 cm². Find its exact side length in cm.
    solution: Side length = √80 = √(16 × 5) = 4√5 cm.
    answer_type: surd
    required_form: simplified_surd
    answer: 4sqrt(5)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: A square has area 27 cm². Find its exact perimeter in cm.
    solution: Side length = √27 = 3√3 cm. Perimeter = 4 × 3√3 = 12√3 cm.
    answer_type: surd
    required_form: simplified_surd
    answer: 12sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: A right-angled triangle has perpendicular sides 5 cm and 5 cm. Find its exact hypotenuse in cm.
    solution: c² = 5² + 5² = 50. Therefore c = √50 = 5√2 cm.
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: A right-angled triangle has hypotenuse 11 cm and one shorter side 7 cm. Find the exact remaining length in cm.
    solution: x² = 11² − 7² = 72. Therefore x = √72 = 6√2 cm.
    answer_type: surd
    required_form: simplified_surd
    answer: 6sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
- heading: Exact values with division
  items:
  - prompt: Write √50/2 in simplest exact form.
    solution: Simplify √50 = 5√2. The exact answer is 5√2/2.
    answer_type: surd
    required_form: simplified_surd
    answer: 5sqrt(2)/2
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: Write √48/6 in simplest exact form.
    solution: √48 = 4√3. Divide by 6 to obtain 4√3/6, which reduces to 2√3/3.
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(3)/3
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - prompt: Calculate √81/3 exactly.
    solution: √81 = 9. Divide 9 by 3 to obtain 3, an exact whole number.
    answer_type: integer
    answer: '3'
    decimal_places: 0
  - prompt: A length of √75 cm is divided into 5 equal parts. Find the exact length of one part in cm.
    solution: '√75 = 5√3. Divide by 5: 5√3/5 = √3 cm.'
    answer_type: surd
    required_form: simplified_surd
    answer: sqrt(3)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
challenge:
  prompt: Square A has area 72 cm² and square B has area 32 cm². Find (a) the combined perimeter of the two separate squares in cm, (b) the difference between their side lengths in cm, and (c) the area in cm² of a third square whose side length is the sum of their side lengths. Give exact answers.
  answer_type: multi_part
  parts:
  - label: a) Combined perimeter (cm)
    answer_type: surd
    required_form: simplified_surd
    answer: 40sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - label: b) Difference in side lengths (cm)
    answer_type: surd
    required_form: simplified_surd
    answer: 2sqrt(2)
    input_hint: Use sqrt(...) for roots, e.g. 5sqrt(2)/2. Give the exact value without units.
  - label: c) Area (cm²)
    answer_type: integer
    answer: '200'
    decimal_places: 0
  solution: The side lengths are √72 = 6√2 cm and √32 = 4√2 cm. (a) The combined perimeter is 4 × 6√2 + 4 × 4√2 = 40√2 cm. (b) The difference in side lengths is 6√2 − 4√2 = 2√2 cm. (c) The new side length is 10√2 cm. Squaring this length gives 100 × 2 = 200 cm².
related:
- kind: Prerequisite
  title: Simplifying Surds Using Square Factors
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--simplifying-surds-using-square-factors
  description: Extract square factors from a radical.
- kind: Prerequisite
  title: Collecting Like Surds
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--collecting-like-surds
  description: Combine coefficients of like radicals.
- kind: Related skill
  title: Recognising Irrational Roots
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--recognising-irrational-roots
  description: Distinguish irrational roots from rational roots.
- kind: Related skill
  title: Solving Quadratics with Irrational Roots
  skill_id: skill-algebra--quadratic-algebra--the-quadratic-formula--solving-quadratics-with-irrational-roots
  description: Express irrational solutions in exact form.
- kind: Related skill
  title: Rationalising Single-Surd Denominators
  skill_id: skill-number--surds-and-exact-values--rationalising-denominators--rationalising-single-surd-denominators
  description: Rewrite exact fractions with rational denominators.
- kind: Next skill
  title: Multiplying and Dividing Surds
  skill_id: skill-number--surds-and-exact-values--calculating-with-surds--multiplying-and-dividing-surds
  description: Use surd rules to calculate exact products and quotients.
---
<style>
.es-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.2}
.es-card,.es-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.es-card{background:white}.es-builder{background:#eef3f4;margin:12px 0}
.es-card h4,.es-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.es-small{font-size:.88rem;color:#526877}
.es-eq{font-size:clamp(1.1rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.es-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.es-rule .es-eq{margin:6px 0;font-size:clamp(1.2rem,3.5vw,1.75rem)}
.es-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.es-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.es-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.es-field select,.es-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.es-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.es-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.es-btn:disabled{opacity:.5;cursor:not-allowed}
.es-btn:focus-visible,.es-field input:focus-visible,.es-field select:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.es-input-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0}
.es-input-card{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:9px;min-width:0}
.es-input-card h4{margin:0 0 4px;font-size:.84rem}
.es-term-input{display:flex;align-items:end;gap:8px;min-width:0}
.es-term-input .es-field{flex:1 1 70px}
.es-root-symbol{color:#23445e;font-weight:800;font-size:1.45rem;padding-bottom:6px}
.es-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.05rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.6;overflow-wrap:anywhere}
.es-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));gap:8px;margin:10px 0}
.es-term-card{border:1px solid #d5e0e8;border-radius:8px;background:white;text-align:center;padding:10px;min-width:0}
.es-term-card strong{display:block;font-size:1.16rem;color:#23445e;overflow-wrap:anywhere}
.es-term-card span{display:block;margin:4px 0}
.es-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:9px;margin:10px 0}
.es-group{border:1px solid var(--group-line);background:var(--group-bg);border-radius:9px;padding:12px;min-width:0;color:var(--group-ink)}
.es-colour-0{--group-bg:#e4f4ef;--group-line:#a8d7ce;--group-ink:#075d55}
.es-colour-1{--group-bg:#fff8e9;--group-line:#e6c58a;--group-ink:#795617}
.es-colour-2{--group-bg:#eaf4ff;--group-line:#aacbea;--group-ink:#245e90}
.es-colour-3{--group-bg:#f6eefc;--group-line:#cebae1;--group-ink:#694f83}
.es-group h4{color:var(--group-ink);margin:0 0 8px;font-size:1rem}
.es-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.es-chip{border:1px solid var(--group-line);border-radius:7px;background:white;color:var(--group-ink);font-size:1rem;display:inline-flex;align-items:baseline;gap:1px;font-weight:700;padding:5px 8px;white-space:nowrap}
.es-chip.negative{border-style:dashed}
.es-group-result{font-size:.87rem;font-weight:700;margin:9px 0 5px;overflow-wrap:anywhere}
.es-subtotal{display:block;font-size:1.2rem;color:var(--group-ink);overflow-wrap:anywhere}
.es-step-text{font-size:.9rem;font-weight:750;color:#23445e;margin:12px 0}
.es-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.es-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.es-question{text-align:center;font-size:clamp(1.25rem,3.5vw,1.75rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0;overflow-wrap:anywhere}
.es-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.es-feedback[data-state=correct]{color:#075d55}.es-feedback[data-state=retry]{color:#a63b25}
.es-builder [hidden]{display:none!important}
@media(max-width:620px){.es-layout,.es-input-grid{grid-template-columns:1fr}}
@media(max-width:440px){.es-builder,.es-card{padding:10px}.es-btn{font-size:.86rem}}
@media print{.es-controls,.es-feedback{display:none!important}}
.es-canvas{width:100%;max-width:440px;height:auto;display:block;margin:8px auto;border:1px solid #d5e0e8;border-radius:8px}
.es-approx{background:#fff8e9;border-color:#e6c58a;color:#795617}
.es-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}
.es-option{font:inherit;font-size:1.15rem;color:#23445e;border:1px solid #a6bdc6;background:white;border-radius:8px;padding:12px;cursor:pointer;min-width:0;overflow-wrap:anywhere}
.es-option.chosen{background:#e4f4ef;border:2px solid #08786f;color:#075d55;font-weight:750}
.es-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.es-option:disabled{cursor:default;opacity:.85}
.es-question:empty{display:none}
.es-fields{display:flex;flex-wrap:wrap;align-items:end;gap:8px}
.es-panel{margin-top:12px}
@media(max-width:440px){.es-options{grid-template-columns:1fr}}
</style>
<div class="knowledge-text">
<h3>Exact is not the same as approximate</h3>
<p>An exact value has not been rounded. An irrational square root can be written exactly as a surd, even though its decimal expansion does not terminate or recur. Simplest surd form has no perfect-square factor greater than 1 remaining under the radical.</p>
<div class="es-layout"><div class="es-rule"><h4>Exact</h4><p class="es-eq"><math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math> = 6<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></p><p>Both values are equal; the second is fully simplified.</p></div><div class="es-rule es-approx"><h4>Approximate</h4><p class="es-eq"><math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math> ≈ 8.485</p><p>Rounded to three decimal places. Use ≈, not =.</p></div></div>
<h3>Keep the radical until the end</h3>
<p>First write the exact expression. Extract the largest square factor of each radicand. Then collect like surds or apply any whole-number multiplier or divisor. If the root is a perfect square, simplify to a whole number instead.</p>
<div class="es-card"><p class="es-eq"><math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math> = <math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 36  times  2"><msqrt><mrow><mn>36</mn><mo>×</mo><mn>2</mn></mrow></msqrt></math> = 6<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></p><p class="es-eq"><math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 20"><msqrt><mn>20</mn></msqrt></math> + <math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 45"><msqrt><mn>45</mn></msqrt></math> = 2<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math> + 3<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math> = 5<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 5"><msqrt><mn>5</mn></msqrt></math></p><p class="es-eq"><math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 49"><msqrt><mn>49</mn></msqrt></math> = 7</p></div>
<h3>Exact lengths</h3>
<div class="es-layout"><div class="es-card"><h4>Square of area 18 cm²</h4><p>Side length is the positive square root of the area.</p><p class="es-eq">s = <math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 18"><msqrt><mn>18</mn></msqrt></math> = 3<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> cm</p><p class="es-eq">Perimeter = 12<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> cm</p></div><div class="es-card"><h4>Right-angled triangle</h4><p>For perpendicular sides 6 cm and 6 cm, use Pythagoras’ theorem.</p><p class="es-eq">c² = 6² + 6² = 72</p><p class="es-eq">c = <math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 72"><msqrt><mn>72</mn></msqrt></math> = 6<math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> cm</p></div></div>
<div class="es-builder"><h4>Explore exact measurements</h4><p>Choose a scenario or enter your own values. Reveal the radical, its fully simplified exact form, and the decimal display.</p>
<div class="es-controls"><label class="es-field" for="es-preset">Example<select id="es-preset"><option value="0" selected>Square area 72: side length</option><option value="1">Square area 18: perimeter</option><option value="2">Right triangle: two sides 6 and 6</option><option value="3">Right triangle: hypotenuse 11, side 7</option><option value="4">Split √50 into 2 equal parts</option><option value="5">Square area 49: side length</option><option value="6">Right triangle: two sides 3 and 4</option><option value="7">Split √48 into 6 equal parts</option><option value="custom">Custom calculation</option></select></label></div>
<form id="es-custom-form" novalidate><div class="es-fields"><label class="es-field" for="es-kind">Calculation<select id="es-kind"><option value="side">Square side</option><option value="perimeter">Square perimeter</option><option value="hyp">Triangle hypotenuse</option><option value="leg">Triangle missing shorter side</option><option value="segment">Equal parts of a length</option></select></label><label class="es-field" for="es-a"><span id="es-label-a">Area (cm²)</span><input id="es-a" type="text" inputmode="numeric" maxlength="4" value="72"></label><label class="es-field" id="es-field-b" for="es-b" hidden><span id="es-label-b">Second value</span><input id="es-b" type="text" inputmode="numeric" maxlength="3" value="1"></label><button type="submit" class="es-btn">Apply values</button></div></form>
<p class="es-small">Use positive whole numbers: area or total-length radicand up to 1000; triangle sides up to 100; 2–12 equal parts.</p><p class="es-error" id="es-error" role="status"></p><p id="es-scenario"></p><canvas id="es-canvas" class="es-canvas" width="440" height="260" role="img">A diagram of the chosen measurement problem.</canvas><p class="es-small">Diagram is schematic; use the labelled values, not measurements from the drawing.</p>
<div class="es-controls"><button id="es-next-step" class="es-btn" type="button">Form the radical</button><button id="es-back" class="es-btn secondary" type="button" disabled>Back a step</button><button id="es-show-all" class="es-btn secondary" type="button">Show all steps</button></div>
<div id="es-formula-panel" class="es-panel" hidden><h4>Form the exact expression</h4><p id="es-formula"></p><div id="es-raw" class="es-equation"></div></div>
<div id="es-exact-panel" class="es-panel" hidden><h4>Simplest exact value</h4><p id="es-working"></p><div id="es-exact" class="es-equation" aria-live="polite"></div></div>
<div id="es-approx-panel" class="es-panel" hidden><h4>Compare with a decimal display</h4><label class="es-field" for="es-dp">Decimal places<select id="es-dp"><option value="1">1</option><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option></select></label><div id="es-approx" class="es-equation es-approx" aria-live="polite"></div><p id="es-approx-note" class="es-small"></p></div></div>
<h3>Exact fractions can contain surds</h3>
<p>If a quantity is divided by a whole number, keep that division as a fraction instead of rounding. Simplify the radical in the numerator and reduce the coefficient fraction where possible.</p>
<div class="es-rule"><p class="es-eq"><math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 50 over 2"><mfrac><mrow><msqrt><mn>50</mn></msqrt></mrow><mn>2</mn></mfrac></math> = <math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="5 square root of 2 over 2"><mfrac><mrow><mn>5</mn><msqrt><mn>2</mn></msqrt></mrow><mn>2</mn></mfrac></math></p><p class="es-eq"><math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label=" square root of 48 over 6"><mfrac><mrow><msqrt><mn>48</mn></msqrt></mrow><mn>6</mn></mfrac></math> = <math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 square root of 3 over 6"><mfrac><mrow><mn>4</mn><msqrt><mn>3</mn></msqrt></mrow><mn>6</mn></mfrac></math> = <math class="es-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 square root of 3 over 3"><mfrac><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow><mn>3</mn></mfrac></math></p><p>The radical is square-free and the coefficient fraction is reduced.</p></div>
<h3>Practise writing exact values</h3>
<div class="es-builder"><div class="es-controls"><label class="es-field" for="es-mode">Question type<select id="es-mode"><option value="root">Simplifying exact expressions</option><option value="geometry">Exact lengths</option><option value="scaled">Exact perimeters and equal parts</option><option value="form">Recognising simplest exact form</option><option value="mixed" selected>Mixed practice</option></select></label><button class="es-btn secondary" id="es-reset" type="button">Reset practice</button></div>
<div class="es-recall"><p class="es-small" id="es-round">Question 1</p><p id="es-prompt"></p><div id="es-question" class="es-question" aria-live="polite"></div><div id="es-input-panel"><form id="es-answer-form" novalidate><div class="es-controls"><label class="es-field" for="es-answer">Exact answer<input id="es-answer" type="text" autocomplete="off" maxlength="180" placeholder="e.g. 5sqrt(2)/2"></label><button id="es-check" class="es-btn" type="submit">Check answer</button></div></form><p class="es-small">Use sqrt(...) or √ for square roots, e.g. 5sqrt(2)/2. Give the exact answer without units.</p></div>
<div class="es-options" id="es-choices" hidden></div><button class="es-btn" id="es-choice-check" type="button" hidden>Check answer</button>
<p id="es-feedback" class="es-feedback" role="status"></p><div class="es-controls"><button class="es-btn secondary" id="es-reveal" type="button">Reveal answer</button><button class="es-btn" id="es-next" type="button" disabled>Next question</button></div><p class="es-small" id="es-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="es-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> giving a rounded decimal when an exact answer is required, leaving square factors under a radical, forgetting a coefficient or division, or collecting unlike surds.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to simplify surds using perfect-square factors and collect like surd terms. For the geometry applications, recall the area of a square and Pythagoras’ theorem.</p></div></div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML';
function integer(raw,min,max){const s=String(raw??'').trim();if(!/^\d+$/.test(s)||s.length>8)throw Error('Enter positive whole numbers.');const n=Number(s);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error('Enter a whole number from '+min+' to '+max+'.');return n;}
function gcd(a,b){a=Math.abs(a);while(b){[a,b]=[b,a%b];}return a||1;}
function simplify(p,n,d=1){let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)===0)k=i;p*=k;const g=gcd(p,d);return {p:p/g,n:n/(k*k),d:d/g,k};}
function term(q,ascii=false){
 const {p,n,d}=q,sign=p<0?(ascii?'-':'−'):'',a=Math.abs(p);
 if(p===0)return '0';
 const num=n===1?String(a):(a===1?'':String(a))+(ascii?'sqrt('+n+')':'√'+n);
 return sign+num+(d===1?'':'/'+d);
}
function combine(terms){const m=new Map();for(const [p,n] of terms){const q=simplify(p,n);m.set(q.n,(m.get(q.n)||0)+q.p);}return [...m.entries()].filter(([,p])=>p!==0).sort((a,b)=>a[0]-b[0]).map(([n,p])=>({p,n,d:1}));}
function expression(terms,ascii=false){return terms.map((t,i)=>i===0?term(t,ascii):t.p<0?(ascii?' - ':' − ')+term({...t,p:-t.p},ascii):' + '+term(t,ascii)).join('')||'0';}
function specFor(terms){
 const answer=expression(terms,true);
 if(!terms.length||terms.length===1&&terms[0].n===1&&terms[0].d===1)return {answer_type:'integer',answer,decimal_places:0};
 if(terms.length===1&&terms[0].n===1)return {answer_type:'fraction',required_form:'simplest_form',answer};
 return {answer_type:'surd',required_form:'simplified_surd',answer};
}
function model(kind,a,b=1){
 if(!Number.isInteger(a)||a<1||a>1000)throw Error('Use a whole-number area or length from 1 to 1000.');
 let n,p=1,d=1,formula,prompt,label,raw,working;
 if(kind==='side'){n=a;formula='s² = '+a;prompt='A square has area '+a+' cm². Find its exact side length in cm.';label='Side length';}
 else if(kind==='perimeter'){n=a;p=4;formula='Perimeter = 4 × √'+a;prompt='A square has area '+a+' cm². Find its exact perimeter in cm.';label='Perimeter';}
 else if(kind==='hyp'||kind==='leg'){
  if(a>100||!Number.isInteger(b)||b<1||b>100)throw Error('Use whole-number triangle lengths from 1 to 100.');
  if(kind==='hyp'){n=a*a+b*b;formula='c² = '+a+'² + '+b+'² = '+n;prompt='A right-angled triangle has perpendicular sides '+a+' cm and '+b+' cm. Find the exact hypotenuse in cm.';label='Hypotenuse';}
  else{if(b>=a)throw Error('The hypotenuse must be longer than the known shorter side.');n=a*a-b*b;formula='x² = '+a+'² − '+b+'² = '+n;prompt='A right-angled triangle has hypotenuse '+a+' cm and a shorter side '+b+' cm. Find the exact length of the other shorter side in cm.';label='Missing shorter side';}
 }else if(kind==='segment'){
  if(!Number.isInteger(b)||b<2||b>12)throw Error('Divide into a whole number of equal parts from 2 to 12.');
  n=a;d=b;formula='Part length = √'+a+'/'+b;prompt='A length of √'+a+' cm is divided into '+b+' equal parts. Find the exact length of one part in cm.';label='Length of one part';
 }else throw Error('Choose a calculation type.');
 const q=simplify(p,n,d);raw=term({p,n,d});const exact=term(q);
 const root=simplify(1,n),rootText=term(root);
 working=(root.k>1?'√'+n+' = √('+root.k*root.k+' × '+root.n+') = '+rootText+'.':'√'+n+' is already simplified.');
 if(p!==1)working+=' Multiply by '+p+'.';
 if(d!==1)working+=' Divide by '+d+' and reduce the coefficient fraction if possible.';
 working+=' Exact answer: '+exact+' cm.';
 return {kind,a,b,n,p,d,q,raw,exact,formula,prompt,label,working,decimal:p*Math.sqrt(n)/d,irrational:q.n!==1,spec:specFor([q])};
}
const presets=[['side',72,1],['perimeter',18,1],['hyp',6,6],['leg',11,7],['segment',50,2],['side',49,1],['hyp',3,4],['segment',48,6]];
function questions(mode){
 const all=[];
 const roots=[[[1,24]],[[1,45]],[[1,80]],[[1,117]],[[1,144]],[[1,37]],[[3,20]],[[1,12],[1,27]],[[1,50],[1,8]],[[1,16],[2,3]],[[1,75],[-1,12]],[[3,5],[-3,5]]];
 for(const terms of roots){const t=combine(terms),s=specFor(t),simplified=terms.map(([p,n])=>simplify(p,n));all.push({id:'root'+all.length,group:'root',type:'input',prompt:'Write the exact value in simplest form.',shown:expression(terms.map(([p,n])=>({p,n,d:1}))),spec:s,explain:'Simplify the radicals first: '+expression(simplified)+'. Collect like terms if needed. Exact result: '+expression(t)+'.'});}
 const scaled=[['perimeter',8,1],['perimeter',12,1],['perimeter',45,1],['perimeter',50,1],['perimeter',75,1],['perimeter',81,1],['segment',50,2],['segment',48,6],['segment',75,5],['segment',18,4],['segment',98,3],['segment',100,5]];
 const geometry=[['side',32,1],['side',63,1],['side',108,1],['side',225,1],['hyp',3,3],['hyp',4,8],['hyp',5,10],['hyp',6,12],['leg',7,1],['leg',9,3],['leg',13,5],['leg',15,9]];
 for(const [group,rows] of [['scaled',scaled],['geometry',geometry]])for(const row of rows){const q=model(...row);all.push({id:group+all.length,group,type:'input',prompt:q.prompt+' Give the answer in simplest exact form, without units.',shown:'',spec:q.spec,explain:q.formula+'. '+q.working});}
 for(const [i,n] of [8,12,18,20,27,28,32,45,48,50,63,75].entries()){
  const q=simplify(1,n),correct=term(q),options=['√'+n,correct,Math.sqrt(n).toFixed(3),q.k+'√'+n];
  const order=[0,1,2,3].map(j=>(j+i)%4);all.push({id:'form'+i,group:'form',type:'choice',prompt:'Which is the fully simplified exact value of √'+n+'?',shown:'',options:order.map(j=>options[j]),answer:order.indexOf(1),explain:'√'+n+' is exact but not fully simplified. '+Math.sqrt(n).toFixed(3)+' is rounded. The simplest exact value is '+correct+'.'});
 }
 return mode==='mixed'?all:all.filter(q=>q.group===mode);
}
function grade(q,raw,engine){
 if(raw===null||raw===undefined||raw==='')return {state:'empty',message:'Enter or choose an answer first.'};
 if(q.type==='choice')return raw===q.answer?{state:'correct',message:'Correct! '+q.explain}:{state:'retry',message:'Choose an exact value with no square factors left in the radicand, not a rounded decimal.'};
 const s=String(raw).trim();if(!s)return {state:'empty',message:'Enter an exact answer first.'};
 if(!engine)return {state:'empty',message:'Exact answer checking could not load. Reveal the worked solution.'};
 const r=engine.check(s,q.spec);
 if(r.status==='correct')return {state:'correct',message:'Correct! '+q.explain};
 if(r.status==='form')return {state:'retry',message:'The value is equivalent, but check that all radicals are square-free and like terms are collected. Give the answer in simplest exact form.'};
 if(r.status==='invalid'||r.status==='unable')return {state:'retry',message:r.message};
 return {state:'retry',message:'Not quite. Keep the exact radical rather than its decimal approximation. Calculate and simplify the radicand, then check any coefficient.'};
}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={integer,simplify,term,combine,expression,specFor,model,questions,grade,presets};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function mn(tag,text){const node=document.createElementNS(NS,tag);if(text!==undefined)node.textContent=text;return node;}
function atom(s){
 if(s.includes('×')){const r=mn('mrow');for(const [i,part] of s.split('×').entries()){if(i)r.append(mn('mo','×'));r.append(atom(part.trim()));}return r;}
 if(s.includes('/')){const [a,b]=s.split('/'),f=mn('mfrac');f.append(atom(a),atom(b));return f;}
 const m=s.match(/^(\d*)√(\d+|[a-z])$/);if(m){const r=mn('mrow'),sqrt=mn('msqrt');sqrt.append(atom(m[2]));if(m[1])r.append(mn('mn',m[1]));r.append(sqrt);return r;}
 return mn(/^[a-z]$/.test(s)?'mi':'mn',s);
}
const tokenRE=/(?<![\w\d])(\d*√\d+\/\d+)(?![\w\d])|√\(\s*((?:\d+|[a-z])(?:\s*×\s*(?:\d+|[a-z]))+)\s*\)|√(\d+|[a-z])|(?<![\w\d])(\d+\/\d+)(?![\w\d])/g;
function mathToken(m){
 const math=mn('math');math.classList.add('es-math');math.setAttribute('aria-label',m[0].replace(/√/g,'square root of ').replace(/\//g,' over ').replace(/×/g,' times '));
 if(m[1]||m[4])math.append(atom(m[1]||m[4]));else{const root=mn('msqrt');root.append(atom(m[2]||m[3]));math.append(root);}return math;
}
function appendExpression(parent,s){parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const match of s.matchAll(tokenRE)){parent.append(document.createTextNode(s.slice(cursor,match.index)),mathToken(match));cursor=match.index+match[0].length;}parent.append(document.createTextNode(s.slice(cursor)));}
function upgrade(root){if(!document.createTreeWalker||!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript')&&/[√\/]/.test(t.nodeValue))nodes.push(t);}for(const t of nodes){tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;const frag=document.createDocumentFragment(),tmp=el('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);}}
function drawDiagram(canvas,q){
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const W=440,H=260;canvas.width=W;canvas.height=H;ctx.clearRect(0,0,W,H);ctx.fillStyle='#f7fafb';ctx.fillRect(0,0,W,H);ctx.lineWidth=2;ctx.strokeStyle='#08786f';ctx.fillStyle='#b6e2d8';ctx.font='15px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 const text=(s,x,y)=>{ctx.fillStyle='#23445e';ctx.fillText(s,x,y);};
 if(q.kind==='side'||q.kind==='perimeter'){
  ctx.fillRect(145,35,150,150);ctx.strokeRect(145,35,150,150);
  text('Area = '+q.a+' cm²',220,110);text(q.kind==='side'?'s = ? cm':'side = √'+q.a+' cm',220,207);if(q.kind==='perimeter')text('Perimeter = ? cm',220,231);
  canvas.setAttribute('aria-label','Square with area '+q.a+' square centimetres. Find '+q.label.toLowerCase()+'.');
 }else if(q.kind==='segment'){
  const left=40,right=400,y=120,w=(right-left)/q.b;ctx.strokeStyle='#23445e';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(right,y);ctx.stroke();ctx.fillStyle='#b6e2d8';ctx.fillRect(left,y-7,w,14);ctx.strokeStyle='#08786f';ctx.strokeRect(left,y-7,w,14);
  for(let i=0;i<=q.b;i++){ctx.strokeStyle='#23445e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(left+i*w,y-11);ctx.lineTo(left+i*w,y+11);ctx.stroke();}
  text('Total length = √'+q.a+' cm',220,80);text(q.b+' equal parts',220,153);text('? cm',left+w/2,181);canvas.setAttribute('aria-label','Length split into '+q.b+' equal parts; total length square root of '+q.a+' centimetres.');
 }else{
  const base=q.b,height=q.kind==='hyp'?q.a:Math.sqrt(q.n),scale=Math.min(260/base,150/height),w=Math.max(70,base*scale),h=Math.max(48,height*scale);
  const X=74+(260-w)/2,Y=198,top=Y-h,right=X+w;
  ctx.fillStyle='#b6e2d8';ctx.strokeStyle='#08786f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(right,Y);ctx.lineTo(X,top);ctx.closePath();ctx.fill();ctx.stroke();
  const mark=Math.min(12,w/3,h/3);ctx.strokeStyle='#23445e';ctx.beginPath();ctx.moveTo(X,Y-mark);ctx.lineTo(X+mark,Y-mark);ctx.lineTo(X+mark,Y);ctx.stroke();
  text(q.b+' cm',(X+right)/2,Y+20);text(q.kind==='hyp'?q.a+' cm':'x = ? cm',Math.max(45,X-40),(top+Y)/2);
  text(q.kind==='hyp'?'c = ? cm':q.a+' cm',Math.min(385,(X+right)/2+45),Math.max(17,(top+Y)/2-25));
  canvas.setAttribute('aria-label',q.prompt+' Diagram of a right-angled triangle with the perpendicular sides meeting at the lower left.');
 }
}
function setup(){
 const by=id=>document.getElementById('es-'+id),preset=by('preset');if(!preset)return;
 const kind=by('kind'),a=by('a'),b=by('b'),labelA=by('label-a'),labelB=by('label-b'),fieldB=by('field-b'),error=by('error'),prompt=by('scenario'),canvas=by('canvas'),formulaPanel=by('formula-panel'),formula=by('formula'),raw=by('raw'),exactPanel=by('exact-panel'),exact=by('exact'),working=by('working'),approxPanel=by('approx-panel'),approx=by('approx'),dp=by('dp'),nextStep=by('next-step'),back=by('back'),all=by('show-all');
 let q,stage=0;
 function labels(){const k=kind.value;labelA.textContent=k==='side'||k==='perimeter'?'Area (cm²)':k==='hyp'?'First perpendicular side (cm)':k==='leg'?'Hypotenuse (cm)':'Radicand of total length';fieldB.hidden=k==='side'||k==='perimeter';labelB.textContent=k==='segment'?'Number of equal parts':k==='hyp'?'Second perpendicular side (cm)':'Known shorter side (cm)';}
 function render(){
  appendExpression(prompt,q.prompt);drawDiagram(canvas,q);
  formulaPanel.hidden=stage<1;exactPanel.hidden=stage<2;approxPanel.hidden=stage<3;
  nextStep.textContent=['Form the radical','Show simplest exact value','Compare with decimal display','All steps shown'][stage];nextStep.disabled=stage===3;back.disabled=stage===0;all.disabled=stage===3;
  if(stage>=1){appendExpression(formula,q.formula);appendExpression(raw,q.raw+' cm');}
  if(stage>=2){appendExpression(exact,q.exact+' cm');appendExpression(working,q.working);}
  if(stage>=3){const digits=Number(dp.value),s=q.decimal.toFixed(digits);const decimalExact=q.irrational?false:Math.abs(Number(s)-q.q.p/q.q.d)<1e-12;approx.textContent=(decimalExact?'= ':'≈ ')+s+' cm';by('approx-note').textContent=decimalExact?'This decimal represents the exact rational value.':'The rounded display is not the exact value. Keep the simplified radical or exact fraction when the question asks for it.';}
 }
 function load(row){const next=model(...row);q=next;stage=0;[kind.value,a.value,b.value]=row.map(String);labels();error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const x of [kind,a,b])x.addEventListener('input',()=>{preset.value='custom';labels();});
 kind.addEventListener('change',labels);
 by('custom-form').addEventListener('submit',e=>{e.preventDefault();try{const k=kind.value,aa=integer(a.value,1,k==='hyp'||k==='leg'?100:1000),bb=k==='side'||k==='perimeter'?1:integer(b.value,k==='segment'?2:1,k==='segment'?12:100);load([k,aa,bb]);preset.value='custom';}catch(e){error.textContent=e.message;}});
 nextStep.addEventListener('click',()=>{if(stage<3){stage++;render();}});back.addEventListener('click',()=>{if(stage>0){stage--;render();}});all.addEventListener('click',()=>{stage=3;render();});dp.addEventListener('change',render);load(presets[0]);
 const mode=by('mode'),question=by('question'),qPrompt=by('prompt'),round=by('round'),input=by('answer'),inputPanel=by('input-panel'),choices=by('choices'),check=by('check'),choiceCheck=by('choice-check'),feedback=by('feedback'),reveal=by('reveal'),next=by('next'),score=by('score');
 let pool=[],i=0,item,selected=null,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){appendExpression(feedback,message);feedback.dataset.state=state;}function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function drawChoices(){choices.replaceChildren();if(item.type!=='choice')return;for(const [j,value] of item.options.entries()){const button=el('button','es-option'+(selected===j?' chosen':''));appendExpression(button,value);button.type='button';button.disabled=finished;button.setAttribute('aria-pressed',String(selected===j));button.addEventListener('click',()=>{if(!finished){selected=j;say('');drawChoices();choices.children[j]?.focus();}});choices.append(button);}}
 function freeze(on){input.disabled=check.disabled=choiceCheck.disabled=reveal.disabled=on;drawChoices();}
 function nextItem(){item=pool[i];appendExpression(question,item.shown);appendExpression(qPrompt,item.prompt);selected=null;input.value='';attempted=finished=false;inputPanel.hidden=item.type==='choice';choiceCheck.hidden=item.type!=='choice';choices.hidden=item.type!=='choice';next.disabled=true;say('');freeze(false);update();}
 function startTrainer(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 function evaluate(){if(finished)return;const g=grade(item,item.type==='choice'?selected:input.value,globalThis.NJAnswers);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();evaluate();});choiceCheck.addEventListener('click',evaluate);
 input.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;if(item.type==='choice')selected=item.answer;else input.value=item.spec.answer;say(item.explain);freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',startTrainer);by('reset').addEventListener('click',startTrainer);startTrainer();upgrade(document.querySelector('main')||document.body);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
