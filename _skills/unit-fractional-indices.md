---
layout: skill
title: Unit Fractional Indices
skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--unit-fractional-indices
objective: Interpret a positive unit fractional index as a root and evaluate powers using the inverse relationship between powers and roots.
hero:
  left: 81^(1/4)
  right: '3'
  caption: 'The fourth root of 81: 3⁴ = 81.'
video_id: ''
video_title: Unit fractional indices
video_plan:
- Recall square roots and cube roots as the inverse operations of squaring and cubing.
- Introduce a fractional index whose numerator is 1, and link its denominator to the order of the root.
- Show why raising a number to a unit fractional power and then to the corresponding integer power returns the original number.
- Use square, cube, fourth and higher roots of perfect powers.
- Apply the rule to zero, fractions and exact decimal powers, and distinguish roots from division.
- Use the principal non-negative root for non-negative bases. Explain that even roots of negative numbers are not real.
examples:
- heading: Index of one half
  prompt: Calculate 144^(1/2).
  steps:
  - An index of 1/2 means take the square root.
  - 144^(1/2) = root(2,144).
  - 12² = 144, so the non-negative square root is 12.
  answer: '12'
  note: Do not divide the base by 2.
- heading: Index of one third
  prompt: Calculate 125^(1/3).
  steps:
  - The denominator of the index is 3, so take the cube root.
  - 125^(1/3) = root(3,125).
  - 5 × 5 × 5 = 125.
  answer: '5'
  note: The denominator indicates the order of the root.
- heading: Index of one fourth
  prompt: Calculate 625^(1/4).
  steps:
  - An index of 1/4 means take the fourth root.
  - 5⁴ = 5 × 5 × 5 × 5 = 625.
  - Therefore root(4,625) = 5.
  answer: '5'
  note: Check by raising your answer to the fourth power.
- heading: A fractional base
  prompt: Calculate (16/81)^(1/2).
  steps:
  - Take the square root of the whole fraction.
  - The square root of 16 is 4; the square root of 81 is 9.
  - The resulting fraction is already in simplest form.
  answer: 4/9
  note: 'Check: squaring 4/9 gives 16/81.'
diagnostic:
- prompt: What is 64^(1/3)?
  options:
  - text: '32'
    correct: false
    feedback: This halves 64. The index means cube root.
  - text: '4'
    correct: true
    feedback: Correct. 4³ = 64.
  - text: '8'
    correct: false
    feedback: This is the square root of 64, not the cube root.
  - text: '192'
    correct: false
    feedback: This multiplies 64 by 3, rather than reversing cubing.
- prompt: Which expression means 81^(1/4)?
  options:
  - text: root(2,81)
    correct: false
    feedback: A square root has an index of one half.
  - text: 81⁴
    correct: false
    feedback: The fractional index reverses raising to the fourth power.
  - text: root(4,81)
    correct: true
    feedback: Correct. The denominator 4 specifies the fourth root.
  - text: 81 ÷ 4
    correct: false
    feedback: A fractional index does not mean division by its denominator.
- prompt: Calculate 49^(1/2).
  options:
  - text: '7'
    correct: true
    feedback: Correct. The principal square root is non-negative.
  - text: −7
    correct: false
    feedback: A non-negative base raised to the power one half gives the non-negative root.
  - text: ±7
    correct: false
    feedback: The equation x² = 49 has two solutions, but this expression has one value.
  - text: '24.5'
    correct: false
    feedback: Find the square root, not half of 49.
practice:
- heading: Evaluate square and cube roots
  items:
  - prompt: Calculate 36^(1/2).
    answer_type: number
    answer: '6'
    solution: 36^(1/2) = root(2,36) = 6 because 6² = 36.
  - prompt: Calculate 216^(1/3).
    answer_type: number
    answer: '6'
    solution: 216^(1/3) = root(3,216) = 6 because 6³ = 216.
  - prompt: Calculate 169^(1/2).
    answer_type: number
    answer: '13'
    solution: 13² = 169, so the answer is 13.
  - prompt: Calculate 1000^(1/3).
    answer_type: number
    answer: '10'
    solution: 10³ = 1000, so root(3,1000) = 10.
- heading: Evaluate higher roots and identify the base
  items:
  - prompt: Calculate 16^(1/4).
    answer_type: number
    answer: '2'
    solution: 2⁴ = 16, so 16^(1/4) = 2.
  - prompt: Calculate 243^(1/5).
    answer_type: number
    answer: '3'
    solution: 3⁵ = 243, so the fifth root is 3.
  - prompt: Calculate 4096^(1/6).
    answer_type: number
    answer: '4'
    solution: 4⁶ = 4096, so the sixth root is 4.
  - prompt: Find x if x^(1/3) = 7.
    answer_type: number
    answer: '343'
    solution: Raise both sides to power 3. x = 7³ = 343.
- heading: Evaluate fractional and decimal bases
  items:
  - prompt: Calculate 0.81^(1/2).
    answer_type: number
    answer: '0.9'
    solution: 0.9² = 0.81, so 0.81^(1/2) = 0.9.
  - prompt: Calculate 0.008^(1/3).
    answer_type: number
    answer: '0.2'
    solution: 0.2³ = 0.008, so the cube root is 0.2.
  - prompt: Calculate (25/49)^(1/2). Give your answer as a fraction in simplest form.
    answer_type: fraction
    answer: 5/7
    required_form: simplest_form
    solution: 'Take the square root of the numerator and denominator: 5/7.'
  - prompt: Calculate (27/64)^(1/3). Give your answer as a fraction in simplest form.
    answer_type: fraction
    answer: 3/4
    required_form: simplest_form
    solution: 'Take the cube root of each part: 3/4.'
challenge:
  prompt: The numbers a and b are positive. a^(1/3) = 4 and b^(1/4) = 3. Find a and b. Then find the value of (ab)^(1/2). Finally find the positive integer n for which 64^(1/n) = 2.
  answer_type: multi_part
  parts:
  - label: a
    answer_type: number
    answer: '64'
  - label: b
    answer_type: number
    answer: '81'
  - label: Square root of ab
    answer_type: number
    answer: '72'
  - label: n
    answer_type: number
    answer: '6'
  solution: a = 4³ = 64. b = 3⁴ = 81. The product ab = 5184 = 8² × 9² = 72², so its square root is 72. Since 2⁶ = 64, n = 6.
related:
- kind: Prerequisite
  title: Square Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
  description: Reverse squaring to find the principal square root.
- kind: Prerequisite
  title: Cube Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cube-roots
  description: Reverse cubing to find the real cube root.
- kind: Related skill
  title: Rearranging Formulae Involving Powers and Roots
  skill_id: skill-algebra--equations-and-formulae--rearranging-formulae--rearranging-formulae-involving-powers-and-roots
  description: Use powers and roots to isolate a variable.
- kind: Related skill
  title: Finding an Unknown Repeated Change Factor
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--repeated-percentage-change-and-depreciation--finding-an-unknown-repeated-change-factor
  description: Use roots to reverse repeated multiplication.
- kind: Next skill
  title: Non-Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--non-unit-fractional-indices
  description: Combine a root with an integer power.
---
<style>
.uf-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.17em;vertical-align:middle;line-height:1.25}
.uf-math[display="block"]{display:block;margin:8px auto}
.uf-card{background:#fff;border:1px solid #d5e0e8;border-radius:10px;padding:14px;min-width:0}
.uf-card h4,.uf-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.uf-small{font-size:.88rem;color:#526877}
.uf-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere}
.uf-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.uf-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.uf-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.uf-field select,.uf-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.uf-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.uf-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.uf-btn:disabled{opacity:.5;cursor:not-allowed}
.uf-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.uf-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.uf-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.uf-rule .uf-eq{margin:8px 0;font-size:clamp(1.4rem,4vw,2.1rem)}
.uf-inverse{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:center;background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:12px 0}
.uf-value{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;color:#075d55;text-align:center;font-size:clamp(1.2rem,3vw,1.65rem);font-weight:800;padding:10px 5px;overflow-wrap:anywhere}
.uf-arrow{display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center;color:#23445e;font-weight:700;font-size:.83rem}
.uf-arrow strong{font-size:1.8rem;line-height:1.15;color:#08786f}
.uf-product{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;padding:12px;background:white;border:1px solid #d5e0e8;border-radius:9px}
.uf-factor{background:#b6e2d8;color:#123e3a;border:1px solid #137e74;border-radius:6px;padding:5px 10px;font-weight:800;font-size:1.25rem;min-width:34px;text-align:center}
.uf-times{color:#526877;font-weight:800}
.uf-equation{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:9px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.1rem,3vw,1.65rem);font-weight:750;color:#075d55;line-height:1.5}
.uf-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.uf-note{background:#fff8e9;border:1px solid #e6c58a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.uf-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.uf-question{text-align:center;font-size:clamp(1.3rem,4vw,1.85rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0}
.uf-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.uf-feedback[data-state=correct]{color:#075d55}.uf-feedback[data-state=retry]{color:#a63b25}
.uf-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.uf-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.uf-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin:12px 0}
.uf-fact{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center}
.uf-fact strong{display:block;color:#075d55;font-size:1.25rem;margin-top:6px}
.uf-builder [hidden]{display:none!important}
@media(max-width:680px){.uf-layout{grid-template-columns:1fr}.uf-inverse{gap:6px;padding:9px}.uf-arrow{font-size:.75rem}.uf-arrow strong{font-size:1.45rem}}
@media(max-width:440px){.uf-builder,.uf-card{padding:10px}.uf-btn{font-size:.86rem}.uf-factor{min-width:26px;padding:4px 6px}.uf-equation{padding:8px}.uf-fact{padding:8px}}
@media print{.uf-controls,.uf-inline-check,.uf-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>Fractional indices and roots</h3>
<p>A unit fraction has numerator 1. When a power has a positive unit fractional index, the denominator tells us which root to find.</p>
<div class="uf-rule"><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="a to the power one over n"><msup><mi>a</mi><mfrac><mn>1</mn><mi>n</mi></mfrac></msup></math> = <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="nth root of a"><mroot><mi>a</mi><mi>n</mi></mroot></math></p><p>For a ≥ 0 and a whole-number root order n ≥ 2.</p></div>
<div class="uf-layout"><div class="uf-card"><h4>One half</h4><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power one over 2"><msup><mn>64</mn><mfrac><mn>1</mn><mn>2</mn></mfrac></msup></math> = <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 64"><msqrt><mn>64</mn></msqrt></math> = 8</p><p>Square root: 8² = 64.</p></div><div class="uf-card"><h4>One third</h4><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="27 to the power one over 3"><msup><mn>27</mn><mfrac><mn>1</mn><mn>3</mn></mfrac></msup></math> = <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="cube root of 27"><mroot><mn>27</mn><mn>3</mn></mroot></math> = 3</p><p>Cube root: 3³ = 27.</p></div><div class="uf-card"><h4>One fourth</h4><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="81 to the power one over 4"><msup><mn>81</mn><mfrac><mn>1</mn><mn>4</mn></mfrac></msup></math> = <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="fourth root of 81"><mroot><mn>81</mn><mn>4</mn></mroot></math> = 3</p><p>Fourth root: 3⁴ = 81.</p></div><div class="uf-card"><h4>One fifth</h4><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="32 to the power one over 5"><msup><mn>32</mn><mfrac><mn>1</mn><mn>5</mn></mfrac></msup></math> = <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="fifth root of 32"><mroot><mn>32</mn><mn>5</mn></mroot></math> = 2</p><p>Fifth root: 2⁵ = 32.</p></div></div>
<h3>Why the denominator gives the order of the root</h3>
<p>Raising a power to another power multiplies the indices. If we raise the unit fractional power to the corresponding whole-number power, the two operations undo each other.</p>
<div class="uf-rule"><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="a to the power one over n, raised to n, equals a to the power one, equals a"><msup><mrow><mo>(</mo><msup><mi>a</mi><mfrac><mn>1</mn><mi>n</mi></mfrac></msup><mo>)</mo></mrow><mi>n</mi></msup><mo>=</mo><msup><mi>a</mi><mn>1</mn></msup><mo>=</mo><mi>a</mi></math></p><p>The indices multiply: <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="one over n times n equals one"><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>×</mo><mi>n</mi><mo>=</mo><mn>1</mn></math>.</p></div>
<div class="uf-builder">
<h4>Interactive powers and roots explorer</h4>
<p>Choose the denominator and a perfect power. Follow the power operation in one direction and the root operation in the other.</p>
<div class="uf-controls"><label class="uf-field" for="uf-order">Denominator of the index<select id="uf-order"><option value="2">2 (square root)</option><option value="3">3 (cube root)</option><option value="4" selected>4 (fourth root)</option><option value="5">5 (fifth root)</option><option value="6">6 (sixth root)</option></select></label><label class="uf-field" for="uf-base">Choose a base<select id="uf-base"><option value="81">81</option></select></label></div>
<label class="uf-inline-check"><input id="uf-hide" type="checkbox"> Hide the root to test yourself</label>
<div class="uf-inverse"><div class="uf-value" id="uf-root-value">3</div><div class="uf-arrow"><span id="uf-power-label">Raise to power 4</span><strong aria-hidden="true">⟶</strong><strong aria-hidden="true">⟵</strong><span id="uf-root-label">Fourth root</span></div><div class="uf-value" id="uf-base-value">81</div></div>
<div id="uf-factors" class="uf-product"><span class="uf-factor">3</span><span class="uf-times">×</span><span class="uf-factor">3</span><span class="uf-times">×</span><span class="uf-factor">3</span><span class="uf-times">×</span><span class="uf-factor">3</span><span class="uf-times">=</span><strong>81</strong></div>
<div id="uf-equation" class="uf-equation" aria-live="polite"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="81 to the power one over 4"><msup><mn>81</mn><mfrac><mn>1</mn><mn>4</mn></mfrac></msup></math> = <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="fourth root of 81"><mroot><mn>81</mn><mn>4</mn></mroot></math> = 3</div>
<p id="uf-note" class="uf-good">Three raised to the fourth power gives eighty-one. The fourth root reverses this operation.</p><button id="uf-reset-model" type="button" class="uf-btn secondary">Reset explorer</button>
</div>
<h3>Recognise perfect powers</h3>
<p>Use familiar power facts in reverse. The denominator changes which fact you need.</p>
<div class="uf-facts"><div class="uf-fact"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power one over 2"><msup><mn>64</mn><mfrac><mn>1</mn><mn>2</mn></mfrac></msup></math><strong>8</strong><span class="uf-small">8<sup>2</sup> = 64</span></div><div class="uf-fact"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="125 to the power one over 3"><msup><mn>125</mn><mfrac><mn>1</mn><mn>3</mn></mfrac></msup></math><strong>5</strong><span class="uf-small">5<sup>3</sup> = 125</span></div><div class="uf-fact"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="81 to the power one over 4"><msup><mn>81</mn><mfrac><mn>1</mn><mn>4</mn></mfrac></msup></math><strong>3</strong><span class="uf-small">3<sup>4</sup> = 81</span></div><div class="uf-fact"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="32 to the power one over 5"><msup><mn>32</mn><mfrac><mn>1</mn><mn>5</mn></mfrac></msup></math><strong>2</strong><span class="uf-small">2<sup>5</sup> = 32</span></div><div class="uf-fact"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="243 to the power one over 5"><msup><mn>243</mn><mfrac><mn>1</mn><mn>5</mn></mfrac></msup></math><strong>3</strong><span class="uf-small">3<sup>5</sup> = 243</span></div><div class="uf-fact"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power one over 6"><msup><mn>64</mn><mfrac><mn>1</mn><mn>6</mn></mfrac></msup></math><strong>2</strong><span class="uf-small">2<sup>6</sup> = 64</span></div></div>
<h3>Fractions and decimals as bases</h3>
<div class="uf-layout"><div class="uf-card"><h4>Fractional base</h4><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(16/81) to the power one over 2"><msup><mrow><mo>(</mo><mfrac><mn>16</mn><mn>81</mn></mfrac><mo>)</mo></mrow><mfrac><mn>1</mn><mn>2</mn></mfrac></msup></math> = <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 over 9"><mfrac><mn>4</mn><mn>9</mn></mfrac></math></p><p>Take the square root of the numerator and denominator.</p></div><div class="uf-card"><h4>Decimal base</h4><p class="uf-eq"><math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="0.125 to the power one over 3"><msup><mn>0.125</mn><mfrac><mn>1</mn><mn>3</mn></mfrac></msup></math> = 0.5</p><p>Check: 0.5 × 0.5 × 0.5 = 0.125.</p></div></div>
<h3>One value, not two</h3>
<p>For a non-negative base, the unit fractional index gives the principal non-negative root. For example, <math class="uf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="49 to the power one over 2"><msup><mn>49</mn><mfrac><mn>1</mn><mn>2</mn></mfrac></msup></math> is 7, not ±7, even though x² = 49 has two real solutions. Zero raised to a positive fractional index is zero.</p>
<p class="uf-note">Odd roots of negative numbers exist in the real numbers, but even roots of negative numbers do not. This episode uses non-negative bases; different calculator conventions can affect how negative bases with fractional indices are evaluated.</p>
<h3>Practise unit fractional indices</h3>
<div class="uf-builder"><div class="uf-controls"><label for="uf-mode" class="uf-field">Question type<select id="uf-mode"><option value="square">Square roots</option><option value="cube">Cube roots</option><option value="higher">Fourth and higher roots</option><option value="fraction">Fractions and decimals</option><option value="mixed">Mixed practice</option></select></label><button id="uf-reset" type="button" class="uf-btn secondary">Reset practice</button></div>
<div class="uf-recall"><p id="uf-round" class="uf-small">Question 1</p><p id="uf-prompt">Calculate the exact value.</p><div id="uf-question" class="uf-question" aria-live="polite"></div>
<form id="uf-form" novalidate><div class="uf-controls"><label for="uf-answer" class="uf-field">Answer<input id="uf-answer" type="text" maxlength="40" autocomplete="off"></label><button type="submit" id="uf-check" class="uf-btn">Check answer</button></div></form><p class="uf-small">Enter an exact value; use / to type a fraction.</p>
<p id="uf-feedback" class="uf-feedback" role="status"></p><div class="uf-controls"><button id="uf-reveal" class="uf-btn secondary" type="button">Reveal answer</button><button id="uf-next" class="uf-btn" type="button" disabled>Next question</button></div><p id="uf-score" class="uf-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="uf-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> dividing the base by the denominator, taking the wrong order of root, raising the base to an integer power instead of taking a root, or giving two values for the principal square root.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall square and cube roots and the power-of-a-power law.</p></div>
</div>
<script>
(function(){
'use strict';
const ORDERS={2:'Square',3:'Cube',4:'Fourth',5:'Fifth',6:'Sixth'};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a;}
function rational(n,d=1n){if(d===0n)throw Error('Zero denominator.');const g=gcd(n,d);return {n:(d<0n?-n:n)/g,d:(d<0n?-d:d)/g};}
function parseExact(s){
 s=String(s).trim().replace(/−/g,'-');let m=s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
 if(m){const d=BigInt(m[2]);if(!d)return null;return rational(BigInt(m[1]),d);}
 m=s.match(/^([+-]?)(\d*)(?:\.(\d+))?$/);
 if(!m||!m[2]&&!m[3]||s.length>40)return null;
 const f=m[3]||'',i=m[2]||'0';return rational(BigInt((m[1]==='-'?'-':'')+i+f),10n**BigInt(f.length));
}
function same(a,b){return a&&b&&a.n===b.n&&a.d===b.d;}
function fmtR(q){return q.d===1n?String(q.n):String(q.n)+'/'+String(q.d);}
function exponent(n){if(!Number.isInteger(n)||n<2||n>6)throw Error('Choose a root order from 2 to 6.');return n;}
function possibilities(n){exponent(n);return Array.from({length:n<=3?13:9},(_,r)=>({r,base:r**n}));}
function model(n,b){const p=possibilities(n).find(x=>x.base===b);if(!p)throw Error('Choose a perfect power in the list.');return {n,b,root:p.r,factors:Array(n).fill(p.r),label:ORDERS[n]+' root'};}
function questions(mode){
 const qs=[];
 function push(group,base,n,answer){const label=ORDERS[n].toLowerCase()+' root';qs.push({id:group+qs.length,group,base:String(base),n,answer:String(answer),explain:'The denominator '+n+' tells you to find the '+label+'. Raising '+answer+' to power '+n+' gives the original base.'});}
 for(let r=1;r<=12;r++)push('square',r*r,2,r);
 for(let r=1;r<=12;r++)push('cube',r**3,3,r);
 for(const n of [4,5,6])for(const r of [2,3,4,5])push('higher',r**n,n,r);
 for(const [b,n,a] of [['0.81',2,'0.9'],['0.125',3,'0.5'],['0.008',3,'0.2'],['1.44',2,'1.2'],['0.0001',4,'0.1'],['2.25',2,'1.5'],['(16/81)',2,'4/9'],['(8/27)',3,'2/3'],['(1/16)',4,'1/2'],['(27/64)',3,'3/4'],['(81/625)',4,'3/5'],['(4/25)',2,'2/5']])push('fraction',b,n,a);
 return mode==='mixed'?qs:qs.filter(q=>q.group===mode);
}
function grade(q,input){if(!String(input).trim())return {state:'empty',message:'Enter an answer first.'};const v=parseExact(input),a=parseExact(q.answer);return same(v,a)?{state:'correct',message:'Correct. '+q.explain}:{state:'retry',message:'Not quite. Find the number whose power of '+q.n+' equals the base. The unit fractional index does not mean division.'};}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,possibilities,questions,parseExact,rational,same,grade,shuffle,fmtR};
if(typeof document==='undefined')return;
const NS='http://www.w3.org/1998/Math/MathML';
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function me(tag,...children){const e=document.createElementNS(NS,tag);for(const c of children){if(typeof c==='string')e.append(document.createTextNode(c));else e.append(c);}return e;}
function atom(s){s=String(s);if(s.startsWith('(')&&s.endsWith(')'))return me('mrow',me('mo','('),atom(s.slice(1,-1)),me('mo',')'));
 if(s.includes('/')){const [a,b]=s.split('/');return me('mfrac',atom(a),atom(b));}
 if(s.startsWith('-')||s.startsWith('−'))return me('mrow',me('mo','−'),atom(s.slice(1)));
 if(/^[A-Za-z]+$/.test(s))return s.length===1?me('mi',s):me('mrow',...Array.from(s,c=>me('mi',c)));
 return me('mn',s);
}
function wrap(content,label){const m=me('math',content);m.setAttribute('class','uf-math');m.setAttribute('aria-label',label);return m;}
function power(b,n){return wrap(me('msup',atom(b),me('mfrac',me('mn','1'),atom(n))),String(b)+' to the power one over '+n);}
function radical(b,n){return wrap(String(n)==='2'?me('msqrt',atom(b)):me('mroot',atom(b),atom(n)),(ORDERS[n]||n+'th')+' root of '+b);}
function valueMath(s){return String(s).includes('/')?wrap(atom(s),String(s).replace('/',' over ')):el('span','',s);}
const notation=/(\((?:\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-z]{1,3})\)|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\^\(1\/([2-9n])\)|root\(([2-9n]),\s*(\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\)|(?<!\w)(\d+\/\d+)(?!\w)/g;
function pieces(s){const a=[];let last=0;notation.lastIndex=0;for(const m of s.matchAll(notation)){if(m.index>last)a.push(document.createTextNode(s.slice(last,m.index)));a.push(m[1]?power(m[1],m[2]):m[3]?radical(m[4],m[3]):valueMath(m[5]));last=m.index+m[0].length;}if(last<s.length)a.push(document.createTextNode(s.slice(last)));return a;}
function enhance(){
 // Front matter is plain text in the shared Jekyll layout. Upgrade displayed math text, not answer specifications or inputs.
 if(!document.createTreeWalker)return;
 const root=document.querySelector('main')||document.body;if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  const p=node.parentElement;if(!p||p.closest('math,script,style,textarea,input,select,option,pre,code,noscript'))continue;
  notation.lastIndex=0;if(notation.test(node.nodeValue))nodes.push(node);
 }
 for(const node of nodes){node.replaceWith(...pieces(node.nodeValue));}
}
function setup(){
 enhance();
 const by=id=>document.getElementById('uf-'+id),order=by('order');if(!order)return;
 const base=by('base'),hide=by('hide'),rootValue=by('root-value'),baseValue=by('base-value'),powerLabel=by('power-label'),rootLabel=by('root-label'),factors=by('factors'),equation=by('equation'),note=by('note');
 function fill(n,desired=3){const options=possibilities(n);base.replaceChildren();for(const p of options){const o=el('option','',p.base);o.value=String(p.base);base.append(o);}const p=options.find(x=>x.r===desired)||options[3];base.value=String(p.base);}
 function render(){const m=model(Number(order.value),Number(base.value)),hidden=hide.checked;rootValue.textContent=hidden?'?':String(m.root);baseValue.textContent=String(m.b);powerLabel.textContent='Raise to power '+m.n;rootLabel.textContent=m.label;
  factors.hidden=hidden;factors.replaceChildren();if(!hidden){m.factors.forEach((r,i)=>{if(i)factors.append(el('span','uf-times','×'));factors.append(el('span','uf-factor',r));});factors.append(el('span','uf-times','='),el('strong','',m.b));}
  equation.replaceChildren(power(m.b,m.n),el('span','','='),radical(m.b,m.n),el('span','','='),el('span','',hidden?'?':String(m.root)));
  note.textContent=hidden?'Which number raised to power '+m.n+' gives '+m.b+'? Uncheck the box to reveal the root.':m.root+' raised to power '+m.n+' gives '+m.b+'. The '+m.label.toLowerCase()+' reverses this operation.';
 }
 let previousOrder=Number(order.value);fill(previousOrder,3);render();
 order.addEventListener('change',()=>{const previous=possibilities(previousOrder).find(p=>p.base===Number(base.value));previousOrder=Number(order.value);fill(previousOrder,previous?.r??3);render();});base.addEventListener('change',render);hide.addEventListener('change',render);
 by('reset-model').addEventListener('click',()=>{order.value='4';previousOrder=4;fill(4,3);hide.checked=false;render();});
 const mode=by('mode'),round=by('round'),question=by('question'),prompt=by('prompt'),answer=by('answer'),form=by('form'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.replaceChildren(...pieces(message));feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){answer.disabled=check.disabled=reveal.disabled=on;}
 function load(){q=pool[i];prompt.textContent='Calculate the exact value.';question.replaceChildren(power(q.base,q.n));answer.value='';attempted=false;finished=false;next.disabled=true;freeze(false);say('');update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};load();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,answer.value);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 answer.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;answer.value=q.answer;freeze(true);say('Answer revealed: '+q.answer+'. '+q.explain);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;load();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
