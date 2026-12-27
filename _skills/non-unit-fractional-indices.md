---
layout: skill
title: Non-Unit Fractional Indices
skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--non-unit-fractional-indices
objective: Evaluate positive fractional powers by using both the root specified by the denominator and the power specified by the numerator.
hero:
  left: 64^(2/3)
  right: '16'
  caption: 'Cube root first, then square: 4² = 16.'
video_id: ''
video_title: Non-unit fractional indices
video_plan:
- Recall that a positive unit fractional index means a root.
- Explain the numerator as the power and the denominator as the order of the root.
- Use the power-of-a-power law to connect the root-first and power-first routes.
- Evaluate proper fractional indices using familiar perfect powers.
- Evaluate improper and reducible fractional indices, simplifying the fraction where helpful.
- Apply the rule to fractional and decimal bases and check answers by working backwards.
examples:
- heading: Cube root then square
  prompt: Calculate 27^(2/3).
  steps:
  - The denominator 3 means cube root. root(3,27) = 3.
  - The numerator 2 means square the result.
  - 3² = 9.
  answer: '9'
  note: Take the root first to keep the numbers small.
- heading: Fourth root then cube
  prompt: Calculate 81^(3/4).
  steps:
  - The denominator 4 means fourth root. root(4,81) = 3.
  - The numerator 3 means cube the result.
  - 3³ = 27.
  answer: '27'
  note: Do not swap the numerator and denominator.
- heading: Improper fractional index
  prompt: Calculate 16^(5/4).
  steps:
  - The denominator 4 means fourth root. root(4,16) = 2.
  - The numerator 5 means raise the root to power 5.
  - 2⁵ = 32.
  answer: '32'
  note: An improper fractional index works by the same rule.
- heading: Fractional base
  prompt: Calculate (8/27)^(2/3).
  steps:
  - 'Take the cube root of the whole fraction: 2/3.'
  - Square the numerator and denominator of 2/3.
  - The result is already in simplest form.
  answer: 4/9
  note: The fractional base is separate from the fractional index.
diagnostic:
- prompt: Calculate 64^(2/3).
  options:
  - text: '4'
    correct: false
    feedback: You have found the cube root. The numerator 2 still tells you to square it.
  - text: '16'
    correct: true
    feedback: 'Correct. Take the cube root, then square: 4² = 16.'
  - text: '512'
    correct: false
    feedback: This is the value of 64 to the power three over two, not two over three.
  - text: '32'
    correct: false
    feedback: The denominator specifies the root, not division.
- prompt: Which method evaluates 16^(3/4)?
  options:
  - text: Cube root, then fourth power
    correct: false
    feedback: The numerator gives the power and the denominator gives the root, not the reverse.
  - text: Fourth root only
    correct: false
    feedback: You also need to apply the numerator as a power.
  - text: Fourth root, then cube
    correct: true
    feedback: Correct. Fourth root of 16 is 2, and 2³ = 8.
  - text: Divide by 4, then cube
    correct: false
    feedback: The denominator tells you to take a fourth root, not divide by 4.
- prompt: Which expression is equivalent to 81^(6/8)?
  options:
  - text: 81^(3/4)
    correct: true
    feedback: Correct. Six eighths simplifies to three quarters.
  - text: 81^(4/3)
    correct: false
    feedback: This is the reciprocal of the simplified index.
  - text: 81^(1/2)
    correct: false
    feedback: Six eighths is not equal to one half.
  - text: 81^(6/4)
    correct: false
    feedback: The numerator and denominator must be divided by the same factor.
practice:
- heading: Evaluate proper fractional indices
  items:
  - prompt: Calculate 27^(2/3).
    answer_type: number
    answer: '9'
    solution: root(3,27) = 3, then 3² = 9.
  - prompt: Calculate 16^(3/4).
    answer_type: number
    answer: '8'
    solution: root(4,16) = 2, then 2³ = 8.
  - prompt: Calculate 81^(3/4).
    answer_type: number
    answer: '27'
    solution: root(4,81) = 3, then 3³ = 27.
  - prompt: Calculate 32^(2/5).
    answer_type: number
    answer: '4'
    solution: root(5,32) = 2, then 2² = 4.
- heading: Evaluate improper and reducible fractional indices
  items:
  - prompt: Calculate 9^(3/2).
    answer_type: number
    answer: '27'
    solution: root(2,9) = 3, then 3³ = 27.
  - prompt: Calculate 8^(4/3).
    answer_type: number
    answer: '16'
    solution: root(3,8) = 2, then 2⁴ = 16.
  - prompt: Calculate 64^(4/6).
    answer_type: number
    answer: '16'
    solution: The index 4/6 simplifies to 2/3. The cube root of 64 is 4, then 4² = 16.
  - prompt: Calculate 16^(5/4).
    answer_type: number
    answer: '32'
    solution: root(4,16) = 2, then 2⁵ = 32.
- heading: Evaluate fractional and decimal bases
  items:
  - prompt: Calculate (25/49)^(3/2). Give a fraction in simplest form.
    answer_type: fraction
    answer: 125/343
    required_form: simplest_form
    solution: The square root is 5/7, so cubing gives 125/343.
  - prompt: Calculate (27/64)^(2/3). Give a fraction in simplest form.
    answer_type: fraction
    answer: 9/16
    required_form: simplest_form
    solution: The cube root is 3/4, then squaring gives 9/16.
  - prompt: Calculate 0.008^(2/3).
    answer_type: number
    answer: '0.04'
    solution: root(3,0.008) = 0.2. Square 0.2 to get 0.04.
  - prompt: Calculate 0.81^(3/2).
    answer_type: number
    answer: '0.729'
    solution: root(2,0.81) = 0.9. Cube 0.9 to get 0.729.
challenge:
  prompt: Find the positive integers m and n such that 64^(m/3) = 16 and 81^(3/n) = 27. Then calculate 64^(m/n). Explain your reasoning using the fractional index law.
  answer_type: multi_part
  parts:
  - label: m
    answer_type: number
    answer: '2'
  - label: n
    answer_type: number
    answer: '4'
  - label: Value of the final expression
    answer_type: number
    answer: '8'
  solution: The cube root of 64 is 4, so 4 raised to power m equals 16. Hence m = 2. Since 81 = 3⁴ and 27 = 3³, the fourth root of 81 is 3 and cubing gives 27. Therefore n = 4. The final index is 2/4 = 1/2, so root(2,64) = 8.
related:
- kind: Prerequisite
  title: Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--unit-fractional-indices
  description: Interpret a unit fractional exponent as the corresponding root.
- kind: Prerequisite
  title: Powers of Powers
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-powers
  description: Multiply indices when raising a power to another power.
- kind: Related skill
  title: Finding an Unknown Repeated Change Factor
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--repeated-percentage-change-and-depreciation--finding-an-unknown-repeated-change-factor
  description: Use roots to reverse repeated multiplication.
- kind: Related skill
  title: Direct Proportion with Powers and Roots
  skill_id: skill-ratio-proportion-and-rates-of-change--direct-and-inverse-proportion--algebraic-proportion--direct-proportion-with-powers-and-roots
  description: Apply powers and roots in algebraic variation models.
- kind: Next skill
  title: Negative Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-fractional-indices
  description: Combine a reciprocal with a power and root.
---
<style>
.nf-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.17em;vertical-align:middle;line-height:1.25}
.nf-math[display="block"]{display:block;margin:8px auto}
.nf-card{background:#fff;border:1px solid #d5e0e8;border-radius:10px;padding:14px;min-width:0}
.nf-card h4,.nf-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.nf-small{font-size:.88rem;color:#526877}
.nf-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere}
.nf-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.nf-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.nf-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.nf-field select,.nf-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.nf-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.nf-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.nf-btn:disabled{opacity:.5;cursor:not-allowed}
.nf-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.nf-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.nf-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.nf-rule .nf-eq{margin:8px 0;font-size:clamp(1.4rem,4vw,2.1rem)}
.nf-inverse{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:center;background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:12px 0}
.nf-value{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;color:#075d55;text-align:center;font-size:clamp(1.2rem,3vw,1.65rem);font-weight:800;padding:10px 5px;overflow-wrap:anywhere}
.nf-arrow{display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center;color:#23445e;font-weight:700;font-size:.83rem}
.nf-arrow strong{font-size:1.8rem;line-height:1.15;color:#08786f}
.nf-product{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;padding:12px;background:white;border:1px solid #d5e0e8;border-radius:9px}
.nf-factor{background:#b6e2d8;color:#123e3a;border:1px solid #137e74;border-radius:6px;padding:5px 10px;font-weight:800;font-size:1.25rem;min-width:34px;text-align:center}
.nf-times{color:#526877;font-weight:800}
.nf-equation{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:9px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.1rem,3vw,1.65rem);font-weight:750;color:#075d55;line-height:1.5}
.nf-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.nf-note{background:#fff8e9;border:1px solid #e6c58a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.nf-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.nf-question{text-align:center;font-size:clamp(1.3rem,4vw,1.85rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0}
.nf-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.nf-feedback[data-state=correct]{color:#075d55}.nf-feedback[data-state=retry]{color:#a63b25}
.nf-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.nf-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.nf-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin:12px 0}
.nf-fact{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center}
.nf-fact strong{display:block;color:#075d55;font-size:1.25rem;margin-top:6px}
.nf-builder [hidden]{display:none!important}
@media(max-width:680px){.nf-layout{grid-template-columns:1fr}.nf-inverse{gap:6px;padding:9px}.nf-arrow{font-size:.75rem}.nf-arrow strong{font-size:1.45rem}}
@media(max-width:440px){.nf-builder,.nf-card{padding:10px}.nf-btn{font-size:.86rem}.nf-factor{min-width:26px;padding:4px 6px}.nf-equation{padding:8px}.nf-fact{padding:8px}}
@media print{.nf-controls,.nf-inline-check,.nf-feedback{display:none!important}}
</style>
<style>
.nf-role-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:10px 0}.nf-role{border:1px solid #d5e0e8;background:#fff;border-radius:10px;padding:12px;text-align:center}.nf-role.root{border-color:#a8d7ce;background:#f3faf8}.nf-role.power{border-color:#e6c58a;background:#fff8e9}.nf-role strong{display:block;color:#23445e}.nf-role .nf-eq{margin:4px 0}
.nf-flow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.85fr) minmax(0,1fr) minmax(0,.85fr) minmax(0,1fr);gap:7px;align-items:center;background:white;border:1px solid #d5e0e8;border-radius:10px;padding:12px;margin:10px 0}
.nf-flow .nf-value{height:auto;min-height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.nf-value small{font-size:.69rem;color:#526877;font-weight:650;display:block;line-height:1.35}
.nf-value strong{overflow-wrap:anywhere;max-width:100%}
.nf-flow .nf-arrow{font-size:.8rem;color:#23445e}
.nf-flow .nf-arrow.root{color:#08786f}.nf-flow .nf-arrow.power{color:#895812}.nf-flow .nf-arrow.power strong{color:#895812}
.nf-flow .nf-value.middle{background:#fff8e9;border-color:#e6c58a;color:#895812}
.nf-flow .nf-value.final{background:#e4f4ef;border-color:#a8d7ce}
.nf-route-label{font-weight:700;color:#23445e}
.nf-flow .nf-value[aria-live]{font-weight:800}
.nf-factor-result{font-weight:750;color:#075d55;overflow-wrap:anywhere}
@media(max-width:580px){.nf-flow{grid-template-columns:1fr;padding:10px;gap:4px}.nf-flow .nf-value{min-height:44px}.nf-flow .nf-arrow strong{transform:rotate(90deg);line-height:1.1}.nf-flow .nf-arrow{gap:2px}.nf-role-grid{gap:6px}.nf-role{padding:9px}.nf-value small{font-size:.74rem}}
</style>

<div class="knowledge-text">
<h3>Read the two parts of a fractional index</h3>
<p>The denominator tells us the order of the root. The numerator tells us the power to raise the result to.</p>
<div class="nf-rule"><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="a to the power m over n equals the nth root of a raised to m, equals the nth root of a to the power m"><msup><mi>a</mi><mfrac><mi>m</mi><mi>n</mi></mfrac></msup><mo>=</mo><msup><mrow><mo>(</mo><mroot><mi>a</mi><mi>n</mi></mroot><mo>)</mo></mrow><mi>m</mi></msup><mo>=</mo><mroot><msup><mi>a</mi><mi>m</mi></msup><mi>n</mi></mroot></math></p><p>For a ≥ 0, with positive whole numbers m and n and n ≥ 2.</p></div>
<div class="nf-role-grid"><div class="nf-role root"><strong>Denominator → root</strong><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="two over three; denominator three"><mfrac><mn>2</mn><mn mathcolor="#08786f">3</mn></mfrac></math></p><p>Take the cube root.</p></div><div class="nf-role power"><strong>Numerator → power</strong><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="two over three; numerator two"><mfrac><mn mathcolor="#895812">2</mn><mn>3</mn></mfrac></math></p><p>Square the result.</p></div></div>
<h3>Two valid routes</h3>
<p>The power-of-a-power law multiplies indices, so <math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 over 3"><mfrac><mn>2</mn><mn>3</mn></mfrac></math> can be treated as <math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 3"><mfrac><mn>1</mn><mn>3</mn></mfrac></math> × 2 or 2 × <math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 3"><mfrac><mn>1</mn><mn>3</mn></mfrac></math>. Both routes have the same result for a non-negative base.</p>
<p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power 2 over 3"><msup><mn>64</mn><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> = 16</p>
<p class="nf-route-label">Root first — usually more efficient</p><div class="nf-flow" aria-label="Root first: 64 to 4 to 16"><div class="nf-value"><small>Base</small><strong>64</strong></div><div class="nf-arrow root"><span>Cube root</span><strong aria-hidden="true">⟶</strong></div><div class="nf-value middle"><small>Intermediate</small><strong>4</strong></div><div class="nf-arrow power"><span>Square</span><strong aria-hidden="true">⟶</strong></div><div class="nf-value final"><small>Result</small><strong>16</strong></div></div>
<p class="nf-route-label">Power first</p><div class="nf-flow" aria-label="Power first: 64 to 4096 to 16"><div class="nf-value"><small>Base</small><strong>64</strong></div><div class="nf-arrow power"><span>Square</span><strong aria-hidden="true">⟶</strong></div><div class="nf-value middle"><small>Intermediate</small><strong>4096</strong></div><div class="nf-arrow root"><span>Cube root</span><strong aria-hidden="true">⟶</strong></div><div class="nf-value final"><small>Result</small><strong>16</strong></div></div>
<p>Taking the root first usually keeps intermediate numbers smaller.</p>
<div class="nf-builder"><h4>Interactive power-and-root explorer</h4><p>Change the denominator, numerator and base. Choose the route and compare the intermediate value.</p>
<div class="nf-controls"><label class="nf-field" for="nf-order">Denominator (root)<select id="nf-order"><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></label><label class="nf-field" for="nf-numerator">Numerator (power)<select id="nf-numerator"><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select></label><label class="nf-field" for="nf-base">Base<select id="nf-base"><option value="64">64</option></select></label></div>
<div class="nf-controls"><label class="nf-field" for="nf-route">Order of operations<select id="nf-route"><option value="root">Root first</option><option value="power">Power first</option></select></label><button class="nf-btn secondary" id="nf-reset-model" type="button">Reset explorer</button></div>
<label class="nf-inline-check"><input id="nf-hide" type="checkbox"> Hide intermediate and final values</label>
<div class="nf-equation" id="nf-equation" aria-live="polite"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power 2 over 3"><msup><mn>64</mn><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> = 16</div>
<div class="nf-flow" id="nf-flow"><div class="nf-value"><small>Base</small><strong id="nf-base-value">64</strong></div><div id="nf-arrow-one" class="nf-arrow root"><span id="nf-step-one">Cube root</span><strong aria-hidden="true">⟶</strong></div><div class="nf-value middle"><small>Intermediate</small><strong id="nf-middle">4</strong></div><div id="nf-arrow-two" class="nf-arrow power"><span id="nf-step-two">Square</span><strong aria-hidden="true">⟶</strong></div><div class="nf-value final"><small>Final result</small><strong id="nf-result">16</strong></div></div>
<p class="nf-good" id="nf-note">The cube root of 64 is 4. Squaring 4 gives 16.</p><p class="nf-small" id="nf-simplify"></p></div>
<h3>Proper, improper and reducible fractional indices</h3>
<div class="nf-layout"><div class="nf-card"><h4>Proper fractional index</h4><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="125 to the power 2 over 3"><msup><mn>125</mn><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> = 25</p><p>Cube root of 125 is 5; square 5.</p></div><div class="nf-card"><h4>Improper fractional index</h4><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="25 to the power 3 over 2"><msup><mn>25</mn><mfrac><mn>3</mn><mn>2</mn></mfrac></msup></math> = 125</p><p>Square root of 25 is 5; cube 5.</p></div><div class="nf-card"><h4>Reducible fractional index</h4><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power 4 over 6"><msup><mn>64</mn><mfrac><mn>4</mn><mn>6</mn></mfrac></msup></math> = <math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power 2 over 3"><msup><mn>64</mn><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> = 16</p><p>Simplify the index to two thirds first, or take the sixth root and raise it to power four.</p></div><div class="nf-card"><h4>Index equal to a whole number</h4><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="16 to the power 4 over 2"><msup><mn>16</mn><mfrac><mn>4</mn><mn>2</mn></mfrac></msup></math> = 16² = 256</p><p>Four halves is 2, so the index is equivalent to a whole-number power.</p></div></div>
<h3>Fractional and decimal bases</h3>
<div class="nf-layout"><div class="nf-card"><h4>Fractional base</h4><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(8/27) to the power 2 over 3"><msup><mrow><mo>(</mo><mfrac><mn>8</mn><mn>27</mn></mfrac><mo>)</mo></mrow><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> = <math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 over 9"><mfrac><mn>4</mn><mn>9</mn></mfrac></math></p><p>Cube root of the base gives two thirds; squaring gives four ninths.</p></div><div class="nf-card"><h4>Decimal base</h4><p class="nf-eq"><math class="nf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="0.008 to the power 2 over 3"><msup><mn>0.008</mn><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> = 0.04</p><p>Cube root of 0.008 is 0.2. Squaring 0.2 gives 0.04.</p></div></div>
<p class="nf-note">These rules are being applied to non-negative bases and positive rational indices. A negative fractional index also involves a reciprocal; that is the next skill.</p>
<h3>Practise non-unit fractional indices</h3>
<div class="nf-builder"><div class="nf-controls"><label for="nf-mode" class="nf-field">Question type<select id="nf-mode"><option value="proper">Proper fractional indices</option><option value="improper">Improper fractional indices</option><option value="reducible">Reducible fractional indices</option><option value="fraction">Fractional and decimal bases</option><option value="mixed">Mixed practice</option></select></label><button id="nf-reset" type="button" class="nf-btn secondary">Reset practice</button></div>
<div class="nf-recall"><p id="nf-round" class="nf-small">Question 1</p><p id="nf-prompt">Calculate the exact value.</p><div id="nf-question" class="nf-question" aria-live="polite"></div>
<form id="nf-form" novalidate><div class="nf-controls"><label for="nf-answer" class="nf-field">Answer<input id="nf-answer" type="text" maxlength="40" autocomplete="off"></label><button type="submit" id="nf-check" class="nf-btn">Check answer</button></div></form><p class="nf-small">Enter an exact value; use / to type a fraction.</p>
<p id="nf-feedback" class="nf-feedback" role="status"></p><div class="nf-controls"><button id="nf-reveal" class="nf-btn secondary" type="button">Reveal answer</button><button id="nf-next" class="nf-btn" type="button" disabled>Next question</button></div><p id="nf-score" class="nf-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="nf-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> swapping the root and power, finding only the root, dividing by the denominator, multiplying by the numerator, or forgetting to simplify a reducible index.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall unit fractional indices and the power-of-a-power law.</p></div>
</div>
<script>
(function(){
'use strict';
const ROOTS={2:'Square root',3:'Cube root',4:'Fourth root',5:'Fifth root',6:'Sixth root'};
const POWERS={2:'Square',3:'Cube',4:'Fourth power',5:'Fifth power'};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a;}
function rational(n,d=1n){if(d===0n)throw Error('Zero denominator.');const g=gcd(n,d);return {n:(d<0n?-n:n)/g,d:(d<0n?-d:d)/g};}
function parseExact(s){
 s=String(s).trim().replace(/−/g,'-');if(s.length>40)return null;let m=s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
 if(m){const d=BigInt(m[2]);if(!d)return null;return rational(BigInt(m[1]),d);}
 m=s.match(/^([+-]?)(\d*)(?:\.(\d+))?$/);if(!m||!m[2]&&!m[3])return null;
 const f=m[3]||'',i=m[2]||'0';return rational(BigInt((m[1]==='-'?'-':'')+i+f),10n**BigInt(f.length));
}
function same(a,b){return a&&b&&a.n===b.n&&a.d===b.d;}
function fmtR(q){return q.d===1n?String(q.n):String(q.n)+'/'+String(q.d);}
function powQ(q,n){return rational(q.n**BigInt(n),q.d**BigInt(n));}
function possibilities(n){if(!Number.isInteger(n)||n<2||n>6)throw Error('Choose a denominator between 2 and 6.');return Array.from({length:6},(_,r)=>({r,base:r**n}));}
function model(n,m,b,route='root'){
 if(!Number.isInteger(m)||m<2||m>5||!['root','power'].includes(route))throw Error('Choose a supported numerator and route.');
 const p=possibilities(n).find(x=>x.base===b);if(!p)throw Error('Choose a perfect power in the list.');
 const divisor=Number(gcd(BigInt(m),BigInt(n))),value=BigInt(p.r)**BigInt(m),intermediate=route==='root'?BigInt(p.r):BigInt(b)**BigInt(m);
 return {n,m,b,root:p.r,route,value:String(value),intermediate:String(intermediate),rootLabel:ROOTS[n],powerLabel:POWERS[m],reducedNum:m/divisor,reducedDen:n/divisor,divisor};
}
function questions(mode){
 const qs=[];
 function push(group,base,m,n,root,answer){
  qs.push({id:group+qs.length,group,base:String(base),m,n,root:String(root),answer:String(answer),explain:'Take the '+ROOTS[n].toLowerCase()+' to get '+root+'. Then raise it to power '+m+' to get '+answer+'.'});
 }
 for(const [m,n] of [[2,3],[3,4],[2,5],[4,5]])for(const r of [2,3,4])push('proper',r**n,m,n,r,r**m);
 for(const [m,n] of [[3,2],[5,2],[4,3],[5,3]])for(const r of [2,3,4])push('improper',r**n,m,n,r,r**m);
 for(const [m,n] of [[2,4],[2,6],[3,6],[4,6]])for(const r of [2,3,4])push('reducible',r**n,m,n,r,r**m);
 for(const [b,m,n,r,a] of [
  ['(4/9)',3,2,'2/3','8/27'],['(8/27)',2,3,'2/3','4/9'],['(16/81)',3,4,'2/3','8/27'],['(1/16)',3,4,'1/2','1/8'],['(27/64)',2,3,'3/4','9/16'],['(9/25)',3,2,'3/5','27/125'],
  ['0.25',3,2,'0.5','0.125'],['0.008',2,3,'0.2','0.04'],['0.49',3,2,'0.7','0.343'],['0.0001',3,4,'0.1','0.001'],['1.44',3,2,'1.2','1.728'],['0.064',2,3,'0.4','0.16']
 ])push('fraction',b,m,n,r,a);
 return mode==='mixed'?qs:qs.filter(q=>q.group===mode);
}
function grade(q,input){
 if(!String(input).trim())return {state:'empty',message:'Enter an answer first.'};
 const v=parseExact(input),a=parseExact(q.answer);if(same(v,a))return {state:'correct',message:'Correct. '+q.explain};
 if(same(v,parseExact(q.root))&&q.answer!==q.root)return {state:'retry',message:'You have found the root. Now raise that value to power '+q.m+'.'};
 return {state:'retry',message:'Not quite. The denominator '+q.n+' specifies the root; the numerator '+q.m+' specifies the power.'};
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,possibilities,questions,parseExact,rational,same,powQ,grade,shuffle,fmtR};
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
function wrap(content,label){const m=me('math',content);m.setAttribute('class','nf-math');m.setAttribute('aria-label',label);return m;}
function power(b,m,n){return wrap(me('msup',atom(b),me('mfrac',atom(m),atom(n))),String(b)+' to the power '+m+' over '+n);}
function radical(b,n){return wrap(String(n)==='2'?me('msqrt',atom(b)):me('mroot',atom(b),atom(n)),(ROOTS[n]||n+'th root')+' of '+b);}
function valueMath(s){return String(s).includes('/')?wrap(atom(s),String(s).replace('/',' over ')):el('span','',s);}
const notation=/(\((?:\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-z]{1,3})\)|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\^\(([1-9]\d*|m)\/([2-9]\d*|n)\)|root\(([2-9n]),\s*(\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\)|(?<!\w)(\d+\/\d+)(?!\w)/g;
function pieces(s){const a=[];let last=0;notation.lastIndex=0;for(const m of s.matchAll(notation)){if(m.index>last)a.push(document.createTextNode(s.slice(last,m.index)));a.push(m[1]?power(m[1],m[2],m[3]):m[4]?radical(m[5],m[4]):valueMath(m[6]));last=m.index+m[0].length;}if(last<s.length)a.push(document.createTextNode(s.slice(last)));return a;}
function enhance(){
 if(!document.createTreeWalker)return;
 const root=document.querySelector('main')||document.body;if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  const p=node.parentElement;if(!p||p.closest('math,script,style,textarea,input,select,option,pre,code,noscript'))continue;
  notation.lastIndex=0;if(notation.test(node.nodeValue))nodes.push(node);
 }
 for(const node of nodes){node.replaceWith(...pieces(node.nodeValue));}
}
function setup(){
 enhance();
 const by=id=>document.getElementById('nf-'+id),order=by('order');if(!order)return;
 const numerator=by('numerator'),base=by('base'),route=by('route'),hide=by('hide'),baseValue=by('base-value'),middle=by('middle'),result=by('result'),step1=by('step-one'),step2=by('step-two'),arrow1=by('arrow-one'),arrow2=by('arrow-two'),equation=by('equation'),note=by('note'),simplify=by('simplify');
 function fill(n,desired=4){const options=possibilities(n);base.replaceChildren();for(const p of options){const o=el('option','',p.base);o.value=String(p.base);base.append(o);}const p=options.find(x=>x.r===desired)||options[4];base.value=String(p.base);}
 function render(){
  const v=model(Number(order.value),Number(numerator.value),Number(base.value),route.value),hidden=hide.checked,rootFirst=v.route==='root';
  baseValue.textContent=String(v.b);middle.textContent=hidden?'?':v.intermediate;result.textContent=hidden?'?':v.value;
  step1.textContent=rootFirst?v.rootLabel:v.powerLabel;step2.textContent=rootFirst?v.powerLabel:v.rootLabel;arrow1.className='nf-arrow '+(rootFirst?'root':'power');arrow2.className='nf-arrow '+(rootFirst?'power':'root');
  equation.replaceChildren(power(v.b,v.m,v.n),el('span','','='),el('span','',hidden?'?':v.value));
  if(hidden)note.textContent='Find the intermediate value, then the final result. Uncheck the box to reveal both.';
  else if(rootFirst)note.textContent='The '+v.rootLabel.toLowerCase()+' of '+v.b+' is '+v.root+'. Raising '+v.root+' to power '+v.m+' gives '+v.value+'.';
  else note.textContent='Raising '+v.b+' to power '+v.m+' gives '+v.intermediate+'. Its '+v.rootLabel.toLowerCase()+' is '+v.value+'.';
  simplify.replaceChildren();if(v.divisor>1){simplify.append(el('span','','The index simplifies: '),valueMath(v.m+'/'+v.n),el('span','',' = '),valueMath(v.reducedDen===1?String(v.reducedNum):v.reducedNum+'/'+v.reducedDen),el('span','','.'));}
  else if(v.m>v.n)simplify.textContent='This is an improper fractional index. The same two-step method applies.';
 }
 let previousOrder=Number(order.value);fill(previousOrder,4);render();
 order.addEventListener('change',()=>{const previous=possibilities(previousOrder).find(p=>p.base===Number(base.value));previousOrder=Number(order.value);fill(previousOrder,previous?.r??4);render();});
 for(const e of [numerator,base,route,hide])e.addEventListener('change',render);
 by('reset-model').addEventListener('click',()=>{order.value='3';previousOrder=3;numerator.value='2';route.value='root';hide.checked=false;fill(3,4);render();});
 const mode=by('mode'),round=by('round'),question=by('question'),prompt=by('prompt'),answer=by('answer'),form=by('form'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.replaceChildren(...pieces(message));feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){answer.disabled=check.disabled=reveal.disabled=on;}
 function load(){q=pool[i];prompt.textContent='Calculate the exact value.';question.replaceChildren(power(q.base,q.m,q.n));answer.value='';attempted=false;finished=false;next.disabled=true;freeze(false);say('');update();}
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
