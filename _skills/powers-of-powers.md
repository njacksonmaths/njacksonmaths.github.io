---
layout: skill
title: Powers of Powers
skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-powers
objective: Simplify a power raised to another power by multiplying the inner and outer indices, using repeated groups of factors to explain the rule.
hero:
  left: (x³)²
  right: x⁶
  caption: Keep the base; multiply the indices.
video_id: ''
video_title: Powers of powers
video_plan:
- Recall the meaning of indices and the rule for multiplying powers with a common base.
- 'Interpret the brackets in a power of a power: the outer index gives the number of copies of the inner power.'
- Expand a numerical example and an algebraic example into repeated groups of factors.
- 'Generalise the law: multiply the inner and outer indices, keeping the base unchanged.'
- Compare a power raised to another power with multiplying two powers, and with a power in the exponent.
- Find missing indices and simplify more deeply nested powers.
examples:
- heading: Raise a numerical power to another power
  prompt: Write (2³)⁴ as a single power of 2.
  steps:
  - The outer index 4 means multiply four copies of 2³.
  - 2³ × 2³ × 2³ × 2³ = 2¹².
  - 'There are 4 groups of 3 factors: 3 × 4 = 12.'
  answer: 2¹²
  note: The base remains 2. Multiply the inner and outer indices.
- heading: Simplify an algebraic power
  prompt: Simplify (x⁵)³.
  steps:
  - The outer index gives three copies of x⁵.
  - Each copy contains five factors of x.
  - 5 × 3 = 15 factors of x altogether.
  answer: x¹⁵
  note: Do not add 5 + 3. The brackets mean a power raised to a power.
- heading: Find a missing index
  prompt: 'Find n: (a⁴)ⁿ = a²⁰.'
  steps:
  - 'Multiply the inner and outer indices: 4n = 20.'
  - Divide both sides by 4.
  - n = 20 ÷ 4 = 5.
  answer: '5'
  note: Here we are matching the indices so that the expressions are identical for all values of a.
- heading: Simplify nested powers
  prompt: Simplify ((p²)³)⁴.
  steps:
  - 'First simplify the inner brackets: (p²)³ = p⁶.'
  - Now raise p⁶ to the fourth power.
  - Multiply 6 × 4 = 24.
  answer: p²⁴
  note: 'Equivalently, multiply all three nested indices: 2 × 3 × 4 = 24.'
diagnostic:
- prompt: Simplify (x³)⁴.
  options:
  - text: x⁷
    correct: false
    feedback: This adds the indices. The brackets show that x³ is repeated four times.
  - text: x¹²
    correct: true
    feedback: Correct. 3 × 4 = 12.
  - text: x⁸¹
    correct: false
    feedback: This raises 3 to the fourth power. Multiply 3 by 4 instead.
  - text: 4x³
    correct: false
    feedback: This multiplies x³ by 4, rather than multiplying four copies of x³.
- prompt: Which expression is equivalent to (a²)³?
  options:
  - text: a² × a³
    correct: false
    feedback: Its index is 2 + 3 = 5.
  - text: a² + a² + a²
    correct: false
    feedback: This is addition, giving 3a² rather than a⁶.
  - text: a² × a² × a²
    correct: true
    feedback: Correct. There are three copies of a², giving six factors of a.
  - text: a × a × a
    correct: false
    feedback: This is only a³.
- prompt: Find n so that (p⁵)ⁿ = p²⁰ for all values of p.
  options:
  - text: '4'
    correct: true
    feedback: Correct. 5 × 4 = 20.
  - text: '15'
    correct: false
    feedback: This subtracts 5 from 20. We need to divide 20 by 5.
  - text: '25'
    correct: false
    feedback: This adds 5 to 20.
  - text: '100'
    correct: false
    feedback: This multiplies 20 by 5 instead of using the inverse operation.
practice:
- heading: Simplify powers of powers
  items:
  - prompt: Write (3²)⁵ as 3ⁿ. Find n.
    answer_type: number
    answer: '10'
    solution: 'Multiply the indices: 2 × 5 = 10. The result is 3¹⁰.'
  - prompt: Write (10⁴)³ as 10ⁿ. Find n.
    answer_type: number
    answer: '12'
    solution: 4 × 3 = 12, so (10⁴)³ = 10¹².
  - prompt: Simplify (x⁴)².
    answer_type: algebra
    answer: x^8
    variables:
    - x
    required_form: simplified
    solution: The outside index means there are two copies of x⁴. Multiply 4 × 2 = 8.
  - prompt: Simplify (b³)⁶.
    answer_type: algebra
    answer: b^18
    variables:
    - b
    required_form: simplified
    solution: 3 × 6 = 18, so the answer is b¹⁸.
- heading: Use implied and missing indices
  items:
  - prompt: Simplify (y⁵)¹.
    answer_type: algebra
    answer: y^5
    variables:
    - y
    required_form: simplified
    solution: A power raised to the first power stays unchanged. 5 × 1 = 5.
  - prompt: Simplify (a)⁷.
    answer_type: algebra
    answer: a^7
    variables:
    - a
    required_form: simplified
    solution: a is a¹. Multiply 1 × 7 = 7. The brackets are no longer needed around a single letter.
  - prompt: 'Find n: (5³)ⁿ = 5²¹.'
    answer_type: number
    answer: '7'
    solution: 3n = 21, so n = 21 ÷ 3 = 7.
  - prompt: Find n so that (pⁿ)⁴ = p²⁴ for all values of p.
    answer_type: number
    answer: '6'
    solution: 4n = 24, so n = 24 ÷ 4 = 6.
- heading: Distinguish and combine nested powers
  items:
  - prompt: Simplify ((x²)³)².
    answer_type: algebra
    answer: x^12
    variables:
    - x
    required_form: simplified
    solution: First (x²)³ = x⁶. Then (x⁶)² = x¹².
  - prompt: Simplify ((a³)²)⁴.
    answer_type: algebra
    answer: a^24
    variables:
    - a
    required_form: simplified
    solution: 'Multiply all three indices: 3 × 2 × 4 = 24.'
  - prompt: Which expression is equivalent to (p⁴)³ for every real p?
    answer_type: choice
    choices:
    - p⁴ × p³
    - p⁴ × p⁴ × p⁴
    - p⁴ + p⁴ + p⁴
    - p⁶⁴
    answer: p⁴ × p⁴ × p⁴
    solution: The outer index 3 makes three copies of p⁴. The resulting index is 4 + 4 + 4 = 12.
  - prompt: Which statement is true for every real x?
    answer_type: choice
    choices:
    - (x²)⁵ = x⁷
    - x² × x⁵ = x¹⁰
    - (x²)⁵ = x¹⁰
    - (x²)⁵ = 5x²
    answer: (x²)⁵ = x¹⁰
    solution: 'Powers of powers multiply indices: 2 × 5 = 10. Multiplying separate powers would add indices.'
challenge:
  prompt: Two different positive whole-number indices m and n satisfy both (xᵐ)ⁿ = x⁴⁸ and xᵐ × xⁿ = x¹⁴ for all real x. Find the smaller and larger indices. How many ordered pairs (m, n) satisfy both conditions?
  answer_type: multi_part
  parts:
  - label: Smaller index
    answer_type: number
    answer: '6'
  - label: Larger index
    answer_type: number
    answer: '8'
  - label: Number of ordered pairs
    answer_type: number
    answer: '2'
  solution: For a power of a power, mn = 48. For multiplying separate powers, m + n = 14. The positive factor pairs of 48 are (1,48), (2,24), (3,16), (4,12) and (6,8). Only 6 + 8 = 14. The smaller index is 6 and the larger index is 8. Either order works, so the two ordered pairs are (6,8) and (8,6).
related:
- kind: Prerequisite
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Recall the earlier multiplication rule and explain repeated groups.
- kind: Related skill
  title: Dividing Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
  description: Compare subtraction of indices for division.
- kind: Next skill
  title: Zero Indices
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--zero-indices
  description: Explain why every non-zero base raised to the power zero equals one.
- kind: Related skill
  title: Powers of Products and Quotients
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-products-and-quotients
  description: Extend index laws to products and quotients inside brackets.
- kind: Related skill
  title: Mixed Index Laws
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--mixed-index-laws
  description: Select the appropriate law in more complex expressions.
- kind: Related skill
  title: Non-Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--non-unit-fractional-indices
  description: Later connect powers of powers with roots.
---
<style>
.pp-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.pp-card h4,.pp-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.pp-small{font-size:.88rem;color:#526877}
.pp-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.pp-eq sup,.pp-law sup{font-size:.68em;vertical-align:super}
.pp-law{font-size:clamp(1.3rem,4vw,1.9rem);font-weight:800;color:#075d55;text-align:center;padding:12px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;margin:12px 0;line-height:1.6}
.pp-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.pp-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.pp-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.pp-field select,.pp-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.pp-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.pp-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.pp-btn:disabled{opacity:.5;cursor:not-allowed}
.pp-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.pp-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.pp-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.pp-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.pp-slider{width:100%;accent-color:#08786f;min-height:32px}
.pp-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:700;color:#23445e}
.pp-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.pp-combine{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}
.pp-group{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;flex:1 1 150px;padding:10px;min-width:0}
.pp-group.second{background:#fff8e9;border-color:#e6c58a}
.pp-group h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.pp-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.3;min-height:40px}
.pp-factor{display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:35px;border:1px solid #137e74;border-radius:5px;background:#b6e2d8;color:#123e3a;font-weight:800;padding:3px 8px;font-size:1.15rem;box-sizing:border-box}
.pp-factor.second{background:#ffdb9a;color:#734a13;border-color:#a85f12}
.pp-times{font-weight:800;color:#526877;font-size:1.1rem}
.pp-operator{font-weight:900;font-size:1.5rem;color:#23445e}
.pp-merged{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:12px;margin:9px 0}
.pp-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.pp-swatch{display:inline-block;width:14px;height:14px;background:#b6e2d8;border:1px solid #137e74;border-radius:3px;margin-right:5px;vertical-align:middle}
.pp-swatch.second{background:#ffdb9a;border-color:#a85f12}
.pp-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.pp-metric{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center;min-width:0}
.pp-metric span{display:block;font-size:.8rem;font-weight:700;color:#526877}
.pp-metric strong{display:block;color:#075d55;font-size:1.3rem;overflow-wrap:anywhere}
.pp-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.pp-caution{background:#f9f4e9;border:1px solid #e4c48a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.pp-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.pp-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.55;overflow-wrap:anywhere}
.pp-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.pp-feedback[data-state=correct]{color:#075d55}.pp-feedback[data-state=retry]{color:#a63b25}
.pp-merged[hidden],.pp-good[hidden],.pp-small[hidden]{display:none!important}
@media(max-width:680px){.pp-layout{grid-template-columns:1fr}.pp-combine{gap:6px}.pp-operator{flex:0 0 auto}.pp-group{flex-basis:120px}}
@media(max-width:480px){.pp-builder,.pp-card{padding:10px}.pp-btn{font-size:.87rem}.pp-factor{min-width:28px;padding:3px 6px}.pp-metrics{gap:4px}.pp-metric{padding:8px 4px}}
@media print{.pp-controls,.pp-slider,.pp-inline-check,.pp-feedback{display:none!important}}
</style>
<style>
.pp-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:9px;margin:10px 0}
.pp-repeat-group{border:1px solid #a8d7ce;border-radius:9px;background:#f3faf8;padding:10px;min-width:0}
.pp-repeat-group.second{background:#fff8e9;border-color:#e6c58a}
.pp-repeat-group h4{font-size:.83rem;margin:0 0 6px;color:#23445e;display:flex;justify-content:space-between;gap:5px;align-items:baseline}
.pp-repeat-group h4 strong{font-size:1rem;color:#075d55}
.pp-repeat-group.second h4 strong{color:#734a13}
.pp-repeat-group .pp-factor-row{min-height:36px}
.pp-repeat-group .pp-factor{min-width:28px;min-height:31px;padding:3px 6px}
.pp-expansion{word-break:normal;overflow-wrap:anywhere;font-size:clamp(1rem,3vw,1.35rem);font-weight:750;color:#23445e;margin:8px 0}
.pp-result-box{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:10px;margin:10px 0}
.pp-result-box[hidden]{display:none!important}
.pp-native{font-size:1.1em;vertical-align:middle}
.pp-numeric-value{overflow-wrap:anywhere}
</style>

<div class="knowledge-text">
<h3>What does a power of a power mean?</h3>
<p>In (x<sup>2</sup>)<sup>3</sup>, the inner index is 2 and the outer index is 3. The brackets show that the entire power x² is raised to the power 3.</p>
<div class="pp-law">(x<sup>2</sup>)<sup>3</sup> = x<sup>2</sup> × x<sup>2</sup> × x<sup>2</sup></div>
<p>The outer index tells us how many copies of the inner power are multiplied together. Each copy of x² contains two factors of x.</p>
<div class="pp-groups"><div class="pp-repeat-group"><h4><span>Group 1</span><strong>x<sup>2</sup></strong></h4><div class="pp-factor-row"><span class="pp-factor">x</span><span class="pp-times">×</span><span class="pp-factor">x</span></div></div><div class="pp-repeat-group second"><h4><span>Group 2</span><strong>x<sup>2</sup></strong></h4><div class="pp-factor-row"><span class="pp-factor second">x</span><span class="pp-times">×</span><span class="pp-factor second">x</span></div></div><div class="pp-repeat-group"><h4><span>Group 3</span><strong>x<sup>2</sup></strong></h4><div class="pp-factor-row"><span class="pp-factor">x</span><span class="pp-times">×</span><span class="pp-factor">x</span></div></div></div>
<p class="pp-eq">3 groups of 2 factors = 3 × 2 = 6 factors &nbsp; ⇒ &nbsp; x⁶</p>
<p>These are six factors of x altogether. We can also use the rule from the previous skill: x² × x² × x² = x<sup>2 + 2 + 2</sup> = x⁶.</p>
<div class="pp-law">(a<sup>m</sup>)<sup>n</sup> = a<sup>m × n</sup> = a<sup>mn</sup></div>
<p>When raising a power to another power, <strong>keep the base and multiply the inner and outer indices</strong>. For this lesson the indices are positive whole numbers.</p>
<div class="pp-builder"><h4>Interactive power-of-a-power explorer</h4><div class="pp-controls"><label class="pp-field" for="pp-base">Base<select id="pp-base"><option value="x" selected>x</option><option value="a">a</option><option value="y">y</option><option value="2">2</option><option value="3">3</option><option value="5">5</option><option value="10">10</option></select></label><button class="pp-btn secondary" id="pp-swap" type="button">Swap indices</button></div>
<div class="pp-layout"><div><label class="pp-slider-label" for="pp-inner">Inner index <strong id="pp-inner-value">2</strong></label><input type="range" class="pp-slider" id="pp-inner" min="1" max="6" step="1" value="2"><div class="pp-slider-end"><span>1</span><span>6</span></div></div><div><label class="pp-slider-label" for="pp-outer">Outer index <strong id="pp-outer-value">3</strong></label><input type="range" class="pp-slider" id="pp-outer" min="1" max="6" step="1" value="3"><div class="pp-slider-end"><span>1</span><span>6</span></div></div></div>
<p class="pp-expansion" id="pp-expanded">(x²)³ = x² × x² × x²</p><div class="pp-groups" id="pp-groups"><div class="pp-repeat-group"><h4><span>Group 1</span><strong>x<sup>2</sup></strong></h4><div class="pp-factor-row"><span class="pp-factor">x</span><span class="pp-times">×</span><span class="pp-factor">x</span></div></div><div class="pp-repeat-group second"><h4><span>Group 2</span><strong>x<sup>2</sup></strong></h4><div class="pp-factor-row"><span class="pp-factor second">x</span><span class="pp-times">×</span><span class="pp-factor second">x</span></div></div><div class="pp-repeat-group"><h4><span>Group 3</span><strong>x<sup>2</sup></strong></h4><div class="pp-factor-row"><span class="pp-factor">x</span><span class="pp-times">×</span><span class="pp-factor">x</span></div></div></div>
<div class="pp-metrics"><div class="pp-metric"><span>Factors in each group</span><strong id="pp-metric-inner">2</strong></div><div class="pp-metric"><span>Number of groups</span><strong id="pp-metric-outer">3</strong></div><div class="pp-metric"><span>Total factors</span><strong id="pp-metric-total">6</strong></div></div>
<label class="pp-inline-check"><input type="checkbox" id="pp-show" checked> Show the resulting index and explanation</label>
<p class="pp-eq" id="pp-equation" aria-live="polite">(x²)³ = x⁶</p>
<div class="pp-result-box" id="pp-result-box"><p id="pp-explain">3 groups of 2 factors give 3 × 2 = 6 copies of x. The base stays the same.</p><p class="pp-small pp-numeric-value" id="pp-numeric" hidden>Numerical value: <strong id="pp-numeric-value"></strong></p></div>
</div>
<h3>Compare the two multiplication-related index laws</h3>
<p>Both laws involve multiplication, but they describe different structures.</p>
<div class="pp-layout"><div class="pp-card"><h4>Multiplying two separate powers</h4><p class="pp-eq">x³ × x² = x⁵</p><p>There are three factors of x, then two more. Add the indices: 3 + 2 = 5.</p></div><div class="pp-card"><h4>Raising a power to a power</h4><p class="pp-eq">(x³)² = x⁶</p><p>There are two groups of three factors. Multiply the indices: 3 × 2 = 6.</p></div></div>
<h3>Read the brackets carefully</h3>
<div class="pp-layout"><div class="pp-card"><h4>Power of a power</h4><p class="pp-eq">(2³)² = 2⁶ = 64</p><p>Square the entire power 2³: 8 × 8 = 64.</p></div><div class="pp-card"><h4>Power in the exponent</h4><p class="pp-eq">2<sup>3<sup>2</sup></sup> = 2⁹ = 512</p><p>The exponent is 3² = 9. This is a different expression from (2³)².</p></div></div>
<h3>Use an implied index of 1</h3>
<div class="pp-layout"><div class="pp-card"><h4>Inner index 1</h4><p class="pp-eq">(a¹)⁴ = a⁴</p><p>One factor in each of four groups: 1 × 4 = 4.</p></div><div class="pp-card"><h4>Outer index 1</h4><p class="pp-eq">(a⁵)¹ = a⁵</p><p>One group of five factors: 5 × 1 = 5.</p></div></div>
<h3>Find missing indices and simplify nested powers</h3>
<div class="pp-layout"><div class="pp-card"><h4>Missing outer index</h4><p class="pp-eq">(x³)ⁿ = x¹⁸</p><p>Match the indices: 3n = 18, so n = 6.</p></div><div class="pp-card"><h4>Missing inner index</h4><p class="pp-eq">(xⁿ)⁴ = x²⁰</p><p>Match the indices: 4n = 20, so n = 5.</p></div></div>
<div class="pp-card"><h4>More than two nested indices</h4><p class="pp-eq">((x²)³)⁴ = (x⁶)⁴ = x²⁴</p><p>Simplify one bracket at a time, or multiply all three indices: 2 × 3 × 4 = 24.</p></div>
<h3>Practise simplifying powers of powers</h3>
<div class="pp-builder"><div class="pp-controls"><label for="pp-mode" class="pp-field">Question type<select id="pp-mode"><option value="indices">Find the resulting index</option><option value="algebra">Simplify algebraic powers</option><option value="missing">Find missing indices</option><option value="nested">Simplify nested powers</option><option value="mixed">Mixed practice</option></select></label><button class="pp-btn secondary" id="pp-reset" type="button">Reset practice</button></div>
<div class="pp-recall"><p id="pp-round" class="pp-small">Question 1</p><p id="pp-question" class="pp-question" aria-live="polite"></p>
<form id="pp-form" novalidate><div class="pp-controls"><label class="pp-field" for="pp-answer"><span id="pp-answer-label">Index</span><input type="text" id="pp-answer" maxlength="32" autocomplete="off"></label><button class="pp-btn" id="pp-check" type="submit">Check answer</button></div><p class="pp-small" id="pp-hint">Enter the value of n.</p></form>
<p class="pp-feedback" id="pp-feedback" role="status"></p><div class="pp-controls"><button class="pp-btn secondary" id="pp-reveal" type="button">Reveal answer</button><button class="pp-btn" id="pp-next" type="button" disabled>Next question</button></div><p id="pp-score" class="pp-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="pp-small">For missing-index questions with letters, match the indices so the equality is an identity, true for all real values of the base. Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can retry before moving on.</p></div>
<noscript><p>JavaScript is required for the interactive factor explorer and practice trainer. The grouped-factor explanations above remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> adding the indices instead of multiplying them, multiplying the entire expression by the outer index, raising the inner index to the outer index, ignoring the brackets, or changing the base.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Understand repeated multiplication and the rule for multiplying powers with the same base.</p></div>
</div>
<script>
(function(){
'use strict';
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',superNum=n=>String(n).split('').map(c=>digits[Number(c)]).join('');
const term=(base,n,showOne=false)=>String(base)+(n===1&&!showOne?'':superNum(n));
const nested=(base,m,n)=>'('+term(base,m,true)+')'+superNum(n);
function powerModel(base,m,n){
 base=String(base);
 if(!['2','3','5','10','a','x','y'].includes(base)||![m,n].every(k=>Number.isInteger(k)&&k>=1&&k<=6))throw Error('Choose a listed base and indices from 1 to 6.');
 const exponent=m*n,numeric=/^\d+$/.test(base);
 return {base,m,n,exponent,groups:Array.from({length:n},(_,i)=>({index:i+1,second:i%2===1,factors:Array(m).fill(base)})),expression:nested(base,m,n),expanded:Array(n).fill(term(base,m,true)).join(' × '),result:term(base,exponent,true),numeric,value:numeric?String(BigInt(base)**BigInt(exponent)):null};
}
function questions(mode){
 if(!['indices','algebra','missing','nested','mixed'].includes(mode))throw Error('Choose a practice mode.');
 const qs=[],pairs=[[2,3],[3,4],[4,2],[5,3],[2,6],[6,3],[3,5],[4,4],[1,7],[7,1]],numbers=['2','3','5','7','10'],letters=['x','a','y','b','p'];
 for(let i=0;i<pairs.length;i++){
  const [m,n]=pairs[i],k=m*n,b=numbers[i%numbers.length],v=letters[i%letters.length];
  if(mode==='indices'||mode==='mixed')qs.push({id:'i'+i,type:'index',prompt:'Write '+nested(b,m,n)+' as '+b+'ⁿ. Find n.',answer:String(k),explain:'Keep the base '+b+' and multiply '+m+' × '+n+' = '+k+'. The result is '+term(b,k,true)+'.'});
  if(mode==='algebra'||mode==='mixed')qs.push({id:'a'+i,type:'power',base:v,coefficient:1,exponent:k,prompt:'Simplify '+nested(v,m,n)+'.',answer:v+'^'+k,display:term(v,k),explain:'Multiply the inner and outer indices: '+m+' × '+n+' = '+k+'. Hence '+term(v,k)+'.'});
  if(mode==='missing'||mode==='mixed'){
   if(i%2===0)qs.push({id:'m'+i,type:'index',prompt:'Find n: ('+term(v,m,true)+')ⁿ = '+term(v,k,true)+'.',answer:String(n),explain:m+' × n = '+k+', so n = '+k+' ÷ '+m+' = '+n+'.'});
   else qs.push({id:'m'+i,type:'index',prompt:'Find n: ('+v+'ⁿ)'+superNum(n)+' = '+term(v,k,true)+'.',answer:String(m),explain:'n × '+n+' = '+k+', so n = '+k+' ÷ '+n+' = '+m+'.'});
  }
 }
 for(const [i,v,m,n,k] of [[0,'x',2,3,2],[1,'a',3,2,3],[2,'y',2,2,4],[3,'p',4,3,2],[4,'b',2,5,2],[5,'t',3,3,2],[6,'q',2,2,3],[7,'r',5,2,1]]){
  if(mode==='nested'||mode==='mixed'){
   const exponent=m*n*k;
   qs.push({id:'t'+i,type:'power',base:v,coefficient:1,exponent,prompt:'Simplify ('+nested(v,m,n)+')'+superNum(k)+'.',answer:v+'^'+exponent,display:term(v,exponent),explain:'Multiply every nested index: '+m+' × '+n+' × '+k+' = '+exponent+'. The result is '+term(v,exponent)+'.'});
  }
 }
 return qs;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function parseIndex(s){s=String(s).trim();return /^\+?\d+(?:\.0+)?$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):null;}
function parseMonomial(s){
 s=String(s).trim().replace(/\s+/g,'').replace(/[×·∙]/g,'*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,x=>'^'+Array.from(x,c=>digits.indexOf(c)).join(''));
 const m=s.match(/^\+?(?:(\d+)(?:\*)?)?([a-zA-Z])(?:\^(?:\((\d+)\)|(\d+)))?$/);
 if(!m)return null;
 const coefficient=Number(m[1]||1),exponent=Number(m[3]||m[4]||1);
 if(!Number.isSafeInteger(coefficient)||!Number.isSafeInteger(exponent))return null;
 return {coefficient,base:m[2],exponent};
}
function grade(q,raw){
 if(!String(raw).trim())return {status:'empty',message:'Enter an answer first.'};
 if(q.type==='index'){
  const n=parseIndex(raw);if(n===null)return {status:'empty',message:'Enter one whole-number index.'};
  return n===Number(q.answer)?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. For a power of a power, multiply the inner and outer indices. For a missing index, use division.'};
 }
 const m=parseMonomial(raw);
 if(!m)return {status:'retry',message:'Write one simplified power, such as x^6. Use ^ for an index.'};
 if(m.base!==q.base)return {status:'retry',message:'Keep the original letter as the base.'};
 if(m.coefficient!==q.coefficient)return {status:'retry',message:'Check the numerical coefficient. No extra numerical coefficient is needed.'};
 if(m.exponent!==q.exponent)return {status:'retry',message:'Count the groups and the factors in each group: multiply the indices.'};
 return {status:'correct',message:'Correct. '+q.explain};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={powerModel,questions,shuffle,parseIndex,parseMonomial,grade,scoreAttempt,superNum};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function setup(){
 const by=id=>document.getElementById('pp-'+id),base=by('base');if(!base)return;
 const inner=by('inner'),outer=by('outer'),innerValue=by('inner-value'),outerValue=by('outer-value'),groups=by('groups'),expanded=by('expanded'),show=by('show'),equation=by('equation'),innerMetric=by('metric-inner'),outerMetric=by('metric-outer'),totalMetric=by('metric-total'),explain=by('explain'),numeric=by('numeric'),numericValue=by('numeric-value'),swap=by('swap'),resultBox=by('result-box');
 function render(){
  const m=powerModel(base.value,Number(inner.value),Number(outer.value)),visible=show.checked;
  innerValue.textContent=m.m;outerValue.textContent=m.n;inner.setAttribute('aria-valuetext',m.m+' factors per group');outer.setAttribute('aria-valuetext',m.n+' groups');
  groups.replaceChildren();
  for(const g of m.groups){
   const box=el('div','pp-repeat-group'+(g.second?' second':'')),title=el('h4',''),label=el('span','','Group '+g.index),p=el('strong','',term(m.base,m.m,true)),row=el('div','pp-factor-row');
   title.append(label,p);box.append(title,row);
   for(let i=0;i<g.factors.length;i++){if(i)row.append(el('span','pp-times','×'));row.append(el('span','pp-factor'+(g.second?' second':''),g.factors[i]));}
   groups.append(box);
  }
  expanded.textContent=m.expression+' = '+m.expanded;
  innerMetric.textContent=m.m;outerMetric.textContent=m.n;totalMetric.textContent=visible?m.exponent:'?';
  equation.textContent=visible?m.expression+' = '+m.base+superNum(m.exponent):m.expression+' = '+m.base+'ⁿ';
  resultBox.hidden=!visible;explain.textContent=m.n+' groups of '+m.m+' factors give '+m.n+' × '+m.m+' = '+m.exponent+' copies of '+m.base+'. The base stays the same.';
  numeric.hidden=!visible||!m.numeric;numericValue.textContent=m.numeric?m.result+' = '+m.value:'';
 }
 base.addEventListener('change',render);inner.addEventListener('input',render);outer.addEventListener('input',render);show.addEventListener('change',render);
 swap.addEventListener('click',()=>{const old=inner.value;inner.value=outer.value;outer.value=old;render();});
 const mode=by('mode'),question=by('question'),form=by('form'),answer=by('answer'),answerLabel=by('answer-label'),hint=by('hint'),check=by('check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),score=by('score'),progress=by('round'),feedback=by('feedback');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 let pool=[],q=null,index=0,attempted=false,finished=false,stats={attempted:0,correct:0};
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [answer,check,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;attempted=false;finished=false;answer.value='';answerLabel.textContent=q.type==='index'?'Index':'Simplified expression';hint.textContent=q.type==='index'?'Enter the value of n.':'Use ^ to type indices, for example x^6.';say(feedback,'');next.disabled=true;updateScore();}
 function start(){pool=shuffle(questions(mode.value));index=0;stats={attempted:0,correct:0};loadQuestion();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,answer.value);say(feedback,g.message,g.status==='empty'?'retry':g.status);if(g.status==='empty')return;stats=scoreAttempt(stats,attempted,g.status==='correct');attempted=true;next.disabled=false;updateScore();if(g.status==='correct'){finished=true;freeze(true);}});
 answer.addEventListener('input',()=>{if(!finished)say(feedback,'');});
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);answer.value=q.answer;say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',start);reset.addEventListener('click',start);render();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
