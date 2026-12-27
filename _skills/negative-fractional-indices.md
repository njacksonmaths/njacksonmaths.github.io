---
layout: skill
title: Negative Fractional Indices
skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-fractional-indices
objective: Evaluate negative fractional powers by combining the reciprocal rule with the root and power rules for fractional indices.
hero:
  left: 64^(-2/3)
  right: 1/16
  caption: Cube root, square, then take the reciprocal.
video_id: ''
video_title: Negative fractional indices
video_plan:
- Recall how a negative integer index indicates a reciprocal.
- Recall how the denominator and numerator of a fractional index determine the root and power.
- Combine the three operations and use the positive fractional power first, then take the reciprocal.
- Compare taking the reciprocal first with taking it last.
- Evaluate negative unit, proper, improper and reducible fractional indices.
- Apply the rule to fractional and decimal bases; distinguish a negative index from a negative result.
examples:
- heading: Negative unit fractional index
  prompt: Calculate 49^(-1/2).
  steps:
  - The corresponding positive index is 1/2. root(2,49) = 7.
  - The negative sign means take the reciprocal of 7.
  - The reciprocal is already in simplest form.
  answer: 1/7
  note: The negative index does not make the result negative.
- heading: Negative non-unit fractional index
  prompt: Calculate 64^(-2/3).
  steps:
  - 'The denominator 3 means cube root: root(3,64) = 4.'
  - 'The numerator has magnitude 2: square 4 to get 16.'
  - The negative sign means take the reciprocal of 16.
  answer: 1/16
  note: Root first, then power, then reciprocal keeps the numbers small.
- heading: Improper negative fractional index
  prompt: Calculate 16^(-5/4).
  steps:
  - The fourth root of 16 is 2.
  - Raise 2 to power 5 to get 32.
  - Take the reciprocal of 32.
  answer: 1/32
  note: The same rule applies to an improper negative fractional index.
- heading: Fractional base
  prompt: Calculate (8/27)^(-2/3).
  steps:
  - 'Take the cube root of the whole base: 2/3.'
  - 'Square the result: 4/9.'
  - Take the reciprocal by swapping the numerator and denominator.
  answer: 9/4
  note: For a positive base below 1, a negative index gives a value greater than 1.
diagnostic:
- prompt: Calculate 81^(-1/4).
  options:
  - text: −3
    correct: false
    feedback: The negative sign in the index means a reciprocal, not a negative value.
  - text: 1/3
    correct: true
    feedback: Correct. The fourth root of 81 is 3, then take its reciprocal.
  - text: '3'
    correct: false
    feedback: You have found the positive fractional power, but not taken the reciprocal.
  - text: 1/81
    correct: false
    feedback: You need the fourth root before taking the reciprocal.
- prompt: Calculate 64^(-2/3).
  options:
  - text: 1/4
    correct: false
    feedback: You have taken the reciprocal of the cube root, but not squared it.
  - text: '16'
    correct: false
    feedback: This is the value with a positive two-thirds index.
  - text: 1/16
    correct: true
    feedback: Correct. Cube root 64 to get 4, square to get 16, then find the reciprocal.
  - text: −16
    correct: false
    feedback: The negative sign belongs to the index and indicates a reciprocal.
- prompt: Which expression equals (4/9)^(-3/2)?
  options:
  - text: 27/8
    correct: true
    feedback: Correct. Square root of four ninths is two thirds. Cube it, then invert.
  - text: 8/27
    correct: false
    feedback: This is the positive three-halves power of the base.
  - text: 3/2
    correct: false
    feedback: You have taken the reciprocal of the square root but have not cubed it.
  - text: −8/27
    correct: false
    feedback: A positive base to a negative power stays positive.
practice:
- heading: Evaluate negative unit fractional indices
  items:
  - prompt: Calculate 25^(-1/2). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/5
    required_form: simplest_form
    solution: 'root(2,25) = 5, then take its reciprocal: 1/5.'
  - prompt: Calculate 125^(-1/3). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/5
    required_form: simplest_form
    solution: 'root(3,125) = 5, then take its reciprocal: 1/5.'
  - prompt: Calculate 81^(-1/4). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/3
    required_form: simplest_form
    solution: 'root(4,81) = 3, then take its reciprocal: 1/3.'
  - prompt: Calculate 32^(-1/5). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/2
    required_form: simplest_form
    solution: 'root(5,32) = 2, then take its reciprocal: 1/2.'
- heading: Evaluate negative non-unit fractional indices
  items:
  - prompt: Calculate 27^(-2/3). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/9
    required_form: simplest_form
    solution: 'root(3,27) = 3; 3² = 9. Take its reciprocal: 1/9.'
  - prompt: Calculate 81^(-3/4). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/27
    required_form: simplest_form
    solution: 'root(4,81) = 3; 3³ = 27. Take its reciprocal: 1/27.'
  - prompt: Calculate 9^(-3/2). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/27
    required_form: simplest_form
    solution: 'root(2,9) = 3; 3³ = 27. Take its reciprocal: 1/27.'
  - prompt: Calculate 64^(-4/6). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/16
    required_form: simplest_form
    solution: 'Simplify the index to negative two thirds. root(3,64) = 4; 4² = 16. Take its reciprocal: 1/16.'
- heading: Evaluate fractional and decimal bases
  items:
  - prompt: Calculate (4/9)^(-3/2). Give a fraction in simplest form.
    answer_type: fraction
    answer: 27/8
    required_form: simplest_form
    solution: Square root of 4/9 is 2/3. Cubing gives 8/27; its reciprocal is 27/8.
  - prompt: Calculate (27/64)^(-2/3). Give a fraction in simplest form.
    answer_type: fraction
    answer: 16/9
    required_form: simplest_form
    solution: Cube root is 3/4. Squaring gives 9/16; its reciprocal is 16/9.
  - prompt: Calculate 0.008^(-2/3).
    answer_type: number
    answer: '25'
    solution: root(3,0.008) = 0.2. Squaring gives 0.04. The reciprocal of 0.04 is 25.
  - prompt: Calculate (1/16)^(-3/4).
    answer_type: number
    answer: '8'
    solution: Fourth root of 1/16 is 1/2. Cubing gives 1/8. Its reciprocal is 8.
challenge:
  prompt: Find the positive integers m and n such that 64^(-m/3) = 1/16 and (1/81)^(-3/n) = 27. Then calculate (1/64)^(-m/n). Explain your reasoning using the negative fractional index law.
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
  solution: The cube root of 64 is 4. Raising 4 to power m must give 16 before taking the reciprocal, so m = 2. Taking the reciprocal of the base in the second expression gives 81^(3/n). The fourth root of 81 is 3 and 3³ = 27, so n = 4. The final index is negative two quarters, or negative one half. Inverting the base gives 64^(1/2) = 8.
related:
- kind: Prerequisite
  title: Negative Integer Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-integer-indices
  description: Interpret negative powers as reciprocals of positive powers.
- kind: Prerequisite
  title: Non-Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--non-unit-fractional-indices
  description: Combine roots and powers for positive fractional indices.
- kind: Related skill
  title: Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--unit-fractional-indices
  description: Recognise the denominator of a unit fractional index as the order of the root.
- kind: Related skill
  title: Inverse Proportion with Powers and Roots
  skill_id: skill-ratio-proportion-and-rates-of-change--direct-and-inverse-proportion--algebraic-proportion--inverse-proportion-with-powers-and-roots
  description: Use reciprocal powers in algebraic variation models.
- kind: Next skill
  title: Changing Bases and Mixed Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--changing-bases-and-mixed-indices
  description: Rewrite compatible bases and combine index laws.
---
<style>
.ng-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.17em;vertical-align:middle;line-height:1.25}
.ng-math[display="block"]{display:block;margin:8px auto}
.ng-card{background:#fff;border:1px solid #d5e0e8;border-radius:10px;padding:14px;min-width:0}
.ng-card h4,.ng-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ng-small{font-size:.88rem;color:#526877}
.ng-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere}
.ng-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.ng-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ng-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ng-field select,.ng-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ng-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ng-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ng-btn:disabled{opacity:.5;cursor:not-allowed}
.ng-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ng-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.ng-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.ng-rule .ng-eq{margin:8px 0;font-size:clamp(1.4rem,4vw,2.1rem)}
.ng-inverse{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:center;background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:12px 0}
.ng-value{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;color:#075d55;text-align:center;font-size:clamp(1.2rem,3vw,1.65rem);font-weight:800;padding:10px 5px;overflow-wrap:anywhere}
.ng-arrow{display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center;color:#23445e;font-weight:700;font-size:.83rem}
.ng-arrow strong{font-size:1.8rem;line-height:1.15;color:#08786f}
.ng-product{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;padding:12px;background:white;border:1px solid #d5e0e8;border-radius:9px}
.ng-factor{background:#b6e2d8;color:#123e3a;border:1px solid #137e74;border-radius:6px;padding:5px 10px;font-weight:800;font-size:1.25rem;min-width:34px;text-align:center}
.ng-times{color:#526877;font-weight:800}
.ng-equation{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:9px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.1rem,3vw,1.65rem);font-weight:750;color:#075d55;line-height:1.5}
.ng-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.ng-note{background:#fff8e9;border:1px solid #e6c58a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.ng-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.ng-question{text-align:center;font-size:clamp(1.3rem,4vw,1.85rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0}
.ng-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ng-feedback[data-state=correct]{color:#075d55}.ng-feedback[data-state=retry]{color:#a63b25}
.ng-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.ng-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.ng-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin:12px 0}
.ng-fact{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center}
.ng-fact strong{display:block;color:#075d55;font-size:1.25rem;margin-top:6px}
.ng-builder [hidden]{display:none!important}
@media(max-width:680px){.ng-layout{grid-template-columns:1fr}.ng-inverse{gap:6px;padding:9px}.ng-arrow{font-size:.75rem}.ng-arrow strong{font-size:1.45rem}}
@media(max-width:440px){.ng-builder,.ng-card{padding:10px}.ng-btn{font-size:.86rem}.ng-factor{min-width:26px;padding:4px 6px}.ng-equation{padding:8px}.ng-fact{padding:8px}}
@media print{.ng-controls,.ng-inline-check,.ng-feedback{display:none!important}}
</style>
<style>
.ng-role-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:10px 0}.ng-role{border:1px solid #d5e0e8;background:#fff;border-radius:10px;padding:12px;text-align:center}.ng-role.root{border-color:#a8d7ce;background:#f3faf8}.ng-role.power{border-color:#e6c58a;background:#fff8e9}.ng-role strong{display:block;color:#23445e}.ng-role .ng-eq{margin:4px 0}
.ng-flow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.85fr) minmax(0,1fr) minmax(0,.85fr) minmax(0,1fr);gap:7px;align-items:center;background:white;border:1px solid #d5e0e8;border-radius:10px;padding:12px;margin:10px 0}
.ng-flow .ng-value{height:auto;min-height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.ng-value small{font-size:.69rem;color:#526877;font-weight:650;display:block;line-height:1.35}
.ng-value strong{overflow-wrap:anywhere;max-width:100%}
.ng-flow .ng-arrow{font-size:.8rem;color:#23445e}
.ng-flow .ng-arrow.root{color:#08786f}.ng-flow .ng-arrow.power{color:#895812}.ng-flow .ng-arrow.power strong{color:#895812}
.ng-flow .ng-value.middle{background:#fff8e9;border-color:#e6c58a;color:#895812}
.ng-flow .ng-value.final{background:#e4f4ef;border-color:#a8d7ce}
.ng-route-label{font-weight:700;color:#23445e}
.ng-flow .ng-value[aria-live]{font-weight:800}
.ng-factor-result{font-weight:750;color:#075d55;overflow-wrap:anywhere}
@media(max-width:580px){.ng-flow{grid-template-columns:1fr;padding:10px;gap:4px}.ng-flow .ng-value{min-height:44px}.ng-flow .ng-arrow strong{transform:rotate(90deg);line-height:1.1}.ng-flow .ng-arrow{gap:2px}.ng-role-grid{gap:6px}.ng-role{padding:9px}.ng-value small{font-size:.74rem}}
</style>
<style>
.ng-three-roles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}
.ng-role.reciprocal{background:#edf0fb;border-color:#b8c3e3;color:#3e5188}
.ng-flow{grid-template-columns:minmax(0,1fr) minmax(0,.75fr) minmax(0,1fr) minmax(0,.75fr) minmax(0,1fr) minmax(0,.75fr) minmax(0,1fr);gap:5px}
.ng-flow .ng-value{font-size:clamp(.9rem,2.3vw,1.4rem);min-height:85px}
.ng-flow .ng-value .ng-math{font-size:1.05em}
.ng-flow .ng-arrow.reciprocal,.ng-flow .ng-arrow.reciprocal strong{color:#4c61a1}
.ng-flow .ng-value.second{background:#eef1fb;border-color:#b8c3e3;color:#3e5188}
.ng-role .ng-math{font-size:1.3em}
@media(max-width:700px){.ng-flow{grid-template-columns:1fr;gap:3px}.ng-flow .ng-value{min-height:48px;font-size:1.25rem}.ng-flow .ng-arrow strong{transform:rotate(90deg);line-height:1.1}.ng-flow .ng-arrow{gap:2px}.ng-three-roles{grid-template-columns:1fr}.ng-three-roles .ng-role{display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left}.ng-three-roles .ng-role p{margin:4px 0}}
</style>

<div class="knowledge-text">
<h3>Combine three index rules</h3>
<p>A negative fractional index tells us to combine a root, a power and a reciprocal. The denominator gives the root, the numerator gives the power, and the negative sign means take a reciprocal.</p>
<div class="ng-rule"><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="a to the negative power m over n equals one over a to the power m over n, equals one over the nth root of a raised to power m"><msup><mi>a</mi><mrow><mo>−</mo><mfrac><mi>m</mi><mi>n</mi></mfrac></mrow></msup><mo>=</mo><mfrac><mn>1</mn><msup><mi>a</mi><mfrac><mi>m</mi><mi>n</mi></mfrac></msup></mfrac><mo>=</mo><mfrac><mn>1</mn><msup><mrow><mo>(</mo><mroot><mi>a</mi><mi>n</mi></mroot><mo>)</mo></mrow><mi>m</mi></msup></mfrac></math></p><p>For a &gt; 0, with positive whole numbers m and n and n ≥ 2.</p></div>
<div class="ng-three-roles">
<div class="ng-role root"><strong>Denominator → root</strong><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="negative two thirds; denominator three"><mrow><mo>−</mo><mfrac><mn>2</mn><mn mathcolor="#08786f">3</mn></mfrac></mrow></math></p><p>Take the cube root.</p></div>
<div class="ng-role power"><strong>Numerator → power</strong><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="negative two thirds; numerator two"><mrow><mo>−</mo><mfrac><mn mathcolor="#895812">2</mn><mn>3</mn></mfrac></mrow></math></p><p>Square the result.</p></div>
<div class="ng-role reciprocal"><strong>Minus sign → reciprocal</strong><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="negative two thirds; negative sign"><mrow><mo mathcolor="#4c61a1">−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></math></p><p>Invert the result.</p></div></div>
<h3>Two valid routes</h3>
<p>For a positive base, taking the reciprocal before or after applying the positive fractional power gives the same value.</p>
<p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power -2 over 3"><msup><mn>64</mn><mrow><mo>−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 16"><mfrac><mn>1</mn><mn>16</mn></mfrac></math></p>
<p class="ng-route-label">Root first, reciprocal last</p><div class="ng-flow" aria-label="64 to 4 to 16 to one sixteenth"><div class="ng-value"><small>Base</small><strong>64</strong></div><div class="ng-arrow root"><span>Cube root</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value middle"><small>First result</small><strong>4</strong></div><div class="ng-arrow power"><span>Square</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value second"><small>Second result</small><strong>16</strong></div><div class="ng-arrow reciprocal"><span>Reciprocal</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value final"><small>Final result</small><strong><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 16"><mfrac><mn>1</mn><mn>16</mn></mfrac></math></strong></div></div>
<p class="ng-route-label">Reciprocal first</p><div class="ng-flow" aria-label="64 to one sixty-fourth to one quarter to one sixteenth"><div class="ng-value"><small>Base</small><strong>64</strong></div><div class="ng-arrow reciprocal"><span>Reciprocal</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value middle"><small>First result</small><strong><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 64"><mfrac><mn>1</mn><mn>64</mn></mfrac></math></strong></div><div class="ng-arrow root"><span>Cube root</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value second"><small>Second result</small><strong><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 4"><mfrac><mn>1</mn><mn>4</mn></mfrac></math></strong></div><div class="ng-arrow power"><span>Square</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value final"><small>Final result</small><strong><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 16"><mfrac><mn>1</mn><mn>16</mn></mfrac></math></strong></div></div>
<p>For a whole-number base greater than 1, root first and reciprocal last often keeps the calculations simpler.</p>
<div class="ng-builder"><h4>Interactive negative fractional index explorer</h4><p>Choose the negative index and a base. Compare the two routes, including bases less than 1.</p>
<div class="ng-controls"><label class="ng-field" for="ng-order">Denominator (root)<select id="ng-order"><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></label><label class="ng-field" for="ng-numerator">Numerator magnitude (power)<select id="ng-numerator"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select></label><label class="ng-field" for="ng-base">Base<select id="ng-base"><option value="64">64</option></select></label></div>
<div class="ng-controls"><label class="ng-field" for="ng-route">Order of operations<select id="ng-route"><option value="root">Root → power → reciprocal</option><option value="reciprocal">Reciprocal → root → power</option></select></label><button class="ng-btn secondary" id="ng-reset-model" type="button">Reset explorer</button></div>
<label class="ng-inline-check"><input id="ng-hide" type="checkbox"> Hide intermediate and final values</label>
<div class="ng-equation" id="ng-equation" aria-live="polite"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power -2 over 3"><msup><mn>64</mn><mrow><mo>−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 16"><mfrac><mn>1</mn><mn>16</mn></mfrac></math></div>
<div class="ng-flow" id="ng-flow"><div class="ng-value"><small>Base</small><strong id="ng-base-value">64</strong></div><div id="ng-arrow-one" class="ng-arrow root"><span id="ng-step-one">Cube root</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value middle"><small>First result</small><strong id="ng-first">4</strong></div><div id="ng-arrow-two" class="ng-arrow power"><span id="ng-step-two">Square</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value second"><small>Second result</small><strong id="ng-second">16</strong></div><div id="ng-arrow-three" class="ng-arrow reciprocal"><span id="ng-step-three">Reciprocal</span><strong aria-hidden="true">⟶</strong></div><div class="ng-value final"><small>Final result</small><strong id="ng-result"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 16"><mfrac><mn>1</mn><mn>16</mn></mfrac></math></strong></div></div>
<p class="ng-good" id="ng-note">Cube root of 64 is 4. Squaring gives 16, then the reciprocal is one sixteenth.</p><p class="ng-small" id="ng-simplify"></p></div>
<h3>Recognise the type of fractional index</h3>
<div class="ng-layout"><div class="ng-card"><h4>Negative unit index</h4><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="36 to the power -1 over 2"><msup><mn>36</mn><mrow><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 6"><mfrac><mn>1</mn><mn>6</mn></mfrac></math></p><p>Take the square root, then its reciprocal.</p></div><div class="ng-card"><h4>Negative non-unit index</h4><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="125 to the power -2 over 3"><msup><mn>125</mn><mrow><mo>−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 25"><mfrac><mn>1</mn><mn>25</mn></mfrac></math></p><p>Cube root gives 5, then square, then invert.</p></div><div class="ng-card"><h4>Negative improper index</h4><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 to the power -3 over 2"><msup><mn>9</mn><mrow><mo>−</mo><mfrac><mn>3</mn><mn>2</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 27"><mfrac><mn>1</mn><mn>27</mn></mfrac></math></p><p>Square root gives 3; cube and invert.</p></div><div class="ng-card"><h4>Reducible negative fractional index</h4><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power -4 over 6"><msup><mn>64</mn><mrow><mo>−</mo><mfrac><mn>4</mn><mn>6</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="64 to the power -2 over 3"><msup><mn>64</mn><mrow><mo>−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 16"><mfrac><mn>1</mn><mn>16</mn></mfrac></math></p><p>Simplify the index to negative two thirds, then apply the three operations.</p></div></div>
<h3>Fractional and decimal bases</h3>
<div class="ng-layout"><div class="ng-card"><h4>Fractional base</h4><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(8/27) to the power -2 over 3"><msup><mrow><mo>(</mo><mfrac><mn>8</mn><mn>27</mn></mfrac><mo>)</mo></mrow><mrow><mo>−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msup></math> = <math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 over 4"><mfrac><mn>9</mn><mn>4</mn></mfrac></math></p><p>Cube root of the base gives two thirds; square and invert.</p></div><div class="ng-card"><h4>Decimal base</h4><p class="ng-eq"><math class="ng-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="0.008 to the power -2 over 3"><msup><mn>0.008</mn><mrow><mo>−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msup></math> = 25</p><p>Cube root of 0.008 is 0.2. Squaring gives 0.04; its reciprocal is 25.</p></div></div>
<p class="ng-note">The base must be positive in this lesson. Zero raised to a negative power is undefined because its reciprocal would involve division by zero. A negative index does not make a positive base negative.</p>
<h3>Practise negative fractional indices</h3>
<div class="ng-builder"><div class="ng-controls"><label for="ng-mode" class="ng-field">Question type<select id="ng-mode"><option value="unit">Negative unit fractional indices</option><option value="proper">Negative non-unit proper indices</option><option value="mixedindices">Improper and reducible indices</option><option value="fraction">Fractional and decimal bases</option><option value="mixed">Mixed practice</option></select></label><button id="ng-reset" type="button" class="ng-btn secondary">Reset practice</button></div>
<div class="ng-recall"><p id="ng-round" class="ng-small">Question 1</p><p id="ng-prompt">Calculate the exact value.</p><div id="ng-question" class="ng-question" aria-live="polite"></div>
<form id="ng-form" novalidate><div class="ng-controls"><label for="ng-answer" class="ng-field">Answer<input id="ng-answer" type="text" maxlength="40" autocomplete="off"></label><button type="submit" id="ng-check" class="ng-btn">Check answer</button></div></form><p class="ng-small">Enter an exact value; use / to type a fraction.</p>
<p id="ng-feedback" class="ng-feedback" role="status"></p><div class="ng-controls"><button id="ng-reveal" class="ng-btn secondary" type="button">Reveal answer</button><button id="ng-next" class="ng-btn" type="button" disabled>Next question</button></div><p id="ng-score" class="ng-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="ng-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> forgetting the reciprocal, treating a negative index as a negative value, swapping numerator and denominator of the index, or taking only the root when the numerator is greater than one.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall negative integer indices, unit fractional indices and non-unit fractional indices.</p></div>
</div>
<script>
(function(){
'use strict';
const ROOTS={2:'Square root',3:'Cube root',4:'Fourth root',5:'Fifth root',6:'Sixth root'};
const POWERS={1:'Power of 1',2:'Square',3:'Cube',4:'Fourth power',5:'Fifth power'};
const ROOT_OPTIONS=['1','2','3','4','5','1/2','2/3','3/4'];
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
function reciprocal(q){if(q.n===0n)throw Error('Zero does not have a reciprocal.');return rational(q.d,q.n);}
function possibilities(n){
 if(!Number.isInteger(n)||n<2||n>6)throw Error('Choose a denominator between 2 and 6.');
 return ROOT_OPTIONS.map(root=>({root,base:fmtR(powQ(parseExact(root),n))}));
}
function model(n,m,b,route='root'){
 if(!Number.isInteger(m)||m<1||m>5||!['root','reciprocal'].includes(route))throw Error('Choose a supported numerator and route.');
 const p=possibilities(n).find(x=>x.base===String(b));if(!p)throw Error('Choose a positive perfect power in the list.');
 const x=parseExact(p.base),r=parseExact(p.root),positive=powQ(r,m),answer=reciprocal(positive);
 const first=route==='root'?r:reciprocal(x),second=route==='root'?positive:reciprocal(r),divisor=Number(gcd(BigInt(m),BigInt(n)));
 return {n,m,b:p.base,root:p.root,route,first:fmtR(first),second:fmtR(second),value:fmtR(answer),positive:fmtR(positive),rootLabel:ROOTS[n],powerLabel:POWERS[m],reducedNum:m/divisor,reducedDen:n/divisor,divisor};
}
function questions(mode){
 const qs=[];
 function push(group,base,m,n,root){
  const r=parseExact(root),positive=powQ(r,m),answer=reciprocal(positive);
  qs.push({id:group+qs.length,group,base:String(base),m,n,root:String(root),positive:fmtR(positive),answer:fmtR(answer),explain:'Take the '+ROOTS[n].toLowerCase()+' to get '+root+'. '+(m===1?'The positive first power stays the same.':'Raise this to power '+m+' to get '+fmtR(positive)+'.')+' Take its reciprocal to get '+fmtR(answer)+'.'});
 }
 for(const n of [2,3,4,5])for(const r of [2,3,4])push('unit',r**n,1,n,r);
 for(const [m,n] of [[2,3],[3,4],[2,5],[4,5]])for(const r of [2,3,4])push('proper',r**n,m,n,r);
 for(const [m,n] of [[3,2],[5,2],[4,3],[4,6]])for(const r of [2,3,4])push('mixedindices',r**n,m,n,r);
 for(const [b,m,n,r] of [
  ['(1/4)',1,2,'1/2'],['(8/27)',2,3,'2/3'],['(16/81)',3,4,'2/3'],['(1/16)',3,4,'1/2'],['(27/64)',2,3,'3/4'],['(9/25)',3,2,'3/5'],
  ['0.25',3,2,'0.5'],['0.008',2,3,'0.2'],['0.49',3,2,'0.7'],['0.0001',3,4,'0.1'],['1.44',3,2,'1.2'],['0.064',2,3,'0.4']
 ])push('fraction',b,m,n,r);
 return mode==='mixed'?qs:qs.filter(q=>q.group===mode);
}
function grade(q,input){
 if(!String(input).trim())return {state:'empty',message:'Enter an answer first.'};
 const v=parseExact(input),a=parseExact(q.answer);if(same(v,a))return {state:'correct',message:'Correct. '+q.explain};
 if(same(v,parseExact(q.positive)))return {state:'retry',message:'You have calculated the positive fractional power. The negative sign means you must take its reciprocal.'};
 if(v&&v.n<0n)return {state:'retry',message:'The base is positive, so the answer must be positive. A negative index means a reciprocal.'};
 if(q.m>1&&same(v,reciprocal(parseExact(q.root))))return {state:'retry',message:'You have used the root and reciprocal. Remember to apply the numerator as a power.'};
 return {state:'retry',message:'Not quite. Find the '+ROOTS[q.n].toLowerCase()+', raise to power '+q.m+', then take its reciprocal.'};
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,possibilities,questions,parseExact,rational,same,powQ,reciprocal,grade,shuffle,fmtR};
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
function wrap(content,label){const m=me('math',content);m.setAttribute('class','ng-math');m.setAttribute('aria-label',label);return m;}
function power(b,m,n){const sm=String(m),neg=sm.startsWith('-')||sm.startsWith('−'),mag=neg?sm.slice(1):sm,f=me('mfrac',atom(mag),atom(n));return wrap(me('msup',atom(b),neg?me('mrow',me('mo','−'),f):f),String(b)+' to the power '+sm+' over '+n);}
function radical(b,n){return wrap(String(n)==='2'?me('msqrt',atom(b)):me('mroot',atom(b),atom(n)),(ROOTS[n]||n+'th root')+' of '+b);}
function valueMath(s){return String(s).includes('/')?wrap(atom(s),String(s).replace('/',' over ')):el('span','',s);}
const notation=/(\((?:\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-z]{1,3})\)|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\^\(([−-]?(?:[1-9]\d*|m))\/([2-9]\d*|n)\)|root\(([2-9n]),\s*(\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\)|(?<!\w)(\d+\/\d+)(?!\w)/g;
function pieces(s){const a=[];let last=0;notation.lastIndex=0;for(const m of s.matchAll(notation)){if(m.index>last)a.push(document.createTextNode(s.slice(last,m.index)));a.push(m[1]?power(m[1],m[2],m[3]):m[4]?radical(m[5],m[4]):valueMath(m[6]));last=m.index+m[0].length;}if(last<s.length)a.push(document.createTextNode(s.slice(last)));return a;}
function enhance(){
 if(!document.createTreeWalker)return;
 const root=document.querySelector('main')||document.body;if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  const p=node.parentElement;if(!p||p.closest('math,script,style,textarea,input,select,option,pre,code,noscript'))continue;
  notation.lastIndex=0;if(notation.test(node.nodeValue))nodes.push(node);
 }
 for(const node of nodes)node.replaceWith(...pieces(node.nodeValue));
}
function setup(){
 enhance();
 const by=id=>document.getElementById('ng-'+id),order=by('order');if(!order)return;
 const numerator=by('numerator'),base=by('base'),route=by('route'),hide=by('hide'),baseValue=by('base-value'),first=by('first'),second=by('second'),result=by('result'),steps=[by('step-one'),by('step-two'),by('step-three')],arrows=[by('arrow-one'),by('arrow-two'),by('arrow-three')],equation=by('equation'),note=by('note'),simplify=by('simplify');
 function fill(n,desired='4'){const options=possibilities(n);base.replaceChildren();for(const p of options){const o=el('option','',p.base.replace('/',' over '));o.value=p.base;base.append(o);}const p=options.find(x=>x.root===desired)||options[3];base.value=p.base;}
 function render(){
  const v=model(Number(order.value),Number(numerator.value),base.value,route.value),hidden=hide.checked,rootFirst=v.route==='root';
  baseValue.replaceChildren(valueMath(v.b));first.replaceChildren(valueMath(hidden?'?':v.first));second.replaceChildren(valueMath(hidden?'?':v.second));result.replaceChildren(valueMath(hidden?'?':v.value));
  const labels=rootFirst?[v.rootLabel,v.powerLabel,'Reciprocal']:['Reciprocal',v.rootLabel,v.powerLabel],kinds=rootFirst?['root','power','reciprocal']:['reciprocal','root','power'];
  steps.forEach((s,i)=>{s.textContent=labels[i];arrows[i].className='ng-arrow '+kinds[i];});
  equation.replaceChildren(power(v.b.includes('/')?'('+v.b+')':v.b,-v.m,v.n),el('span','','='),valueMath(hidden?'?':v.value));
  if(hidden)note.textContent='Find each intermediate value and the final result. Uncheck the box to reveal them.';
  else if(rootFirst)note.replaceChildren(...pieces('The '+v.rootLabel.toLowerCase()+' of '+v.b+' is '+v.first+'. Raising to power '+v.m+' gives '+v.second+'. Take its reciprocal to get '+v.value+'.'));
  else note.replaceChildren(...pieces('The reciprocal of '+v.b+' is '+v.first+'. Its '+v.rootLabel.toLowerCase()+' is '+v.second+'. Raising to power '+v.m+' gives '+v.value+'.'));
  simplify.replaceChildren();if(v.divisor>1){const firstIndex=wrap(me('mrow',me('mo','−'),me('mfrac',atom(v.m),atom(v.n))),'negative '+v.m+' over '+v.n),reducedIndex=v.reducedDen===1?el('span','','−'+v.reducedNum):wrap(me('mrow',me('mo','−'),me('mfrac',atom(v.reducedNum),atom(v.reducedDen))),'negative '+v.reducedNum+' over '+v.reducedDen);simplify.append(el('span','','The index simplifies: '),firstIndex,el('span','',' = '),reducedIndex,el('span','','.'));}
  else if(v.m===1)simplify.textContent='The positive first power leaves the root unchanged.';
 }
 let previousOrder=Number(order.value);fill(previousOrder,'4');render();
 order.addEventListener('change',()=>{const previous=possibilities(previousOrder).find(p=>p.base===base.value);previousOrder=Number(order.value);fill(previousOrder,previous?.root??'4');render();});
 for(const e of [numerator,base,route,hide])e.addEventListener('change',render);
 by('reset-model').addEventListener('click',()=>{order.value='3';previousOrder=3;numerator.value='2';route.value='root';hide.checked=false;fill(3,'4');render();});
 const mode=by('mode'),round=by('round'),question=by('question'),prompt=by('prompt'),answer=by('answer'),form=by('form'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.replaceChildren(...pieces(message));feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){answer.disabled=check.disabled=reveal.disabled=on;}
 function load(){q=pool[i];prompt.textContent='Calculate the exact value.';question.replaceChildren(power(q.base,-q.m,q.n));answer.value='';attempted=false;finished=false;next.disabled=true;freeze(false);say('');update();}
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
