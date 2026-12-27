---
layout: skill
title: Dividing Powers with the Same Base
skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
objective: Divide powers with a common non-zero base by subtracting the denominator index from the numerator index, using cancellation to justify the rule.
hero:
  left: x⁷ ÷ x³
  right: x⁴
  caption: Keep the non-zero base; subtract the indices.
video_id: ''
video_title: Dividing powers with the same base
video_plan:
- Recap repeated factors and multiplying powers with a common base.
- Expand a quotient as a stacked fraction and cancel matching non-zero factors, one pair at a time.
- 'Generalise the result: numerator index minus denominator index.'
- Use numerical and algebraic powers, including an implied index of 1.
- Divide coefficients separately from the powers of the common base.
- Find a missing numerator or denominator index. Briefly preview what happens when all factors cancel or factors remain in the denominator.
examples:
- heading: Divide numerical powers
  prompt: Write 3⁶ ÷ 3² as a single power of 3.
  steps:
  - Both powers have the same non-zero base, 3.
  - There are six factors of 3 in the numerator and two in the denominator.
  - 'Cancel two matching pairs: the numerator has 6 − 2 = 4 factors left.'
  answer: 3⁴
  note: Keep the base and subtract the denominator index from the numerator index.
- heading: Divide algebraic powers
  prompt: Simplify x⁸ ÷ x³.
  steps:
  - The same base x occurs in both powers. Assume x ≠ 0.
  - 'Subtract the indices: 8 − 3 = 5.'
  - Write the result as a single power of x.
  answer: x⁵
  note: Division subtracts indices; multiplication adds them.
- heading: Recognise the implied index
  prompt: Simplify a⁷ ÷ a.
  steps:
  - Assume a ≠ 0. The denominator a is a¹.
  - Cancel one factor of a from the numerator.
  - Subtract 7 − 1 = 6.
  answer: a⁶
  note: A letter on its own has an implied index of 1, not 0.
- heading: Divide coefficients separately
  prompt: Simplify 12p⁷ ÷ (3p²).
  steps:
  - 'Assume p ≠ 0. Divide the coefficients: 12 ÷ 3 = 4.'
  - 'Divide the powers: p⁷ ÷ p² = p⁵.'
  - Combine the coefficient and the remaining power.
  answer: 4p⁵
  note: Divide coefficients and subtract indices of the common base.
diagnostic:
- prompt: Simplify x⁷ ÷ x³, where x ≠ 0.
  options:
  - text: x¹⁰
    correct: false
    feedback: This adds the indices. Use subtraction for division.
  - text: x⁴
    correct: true
    feedback: Correct. 7 − 3 = 4.
  - text: x²¹
    correct: false
    feedback: This multiplies the indices rather than subtracting them.
  - text: x
    correct: false
    feedback: Four factors remain, not one.
- prompt: Simplify a⁵ ÷ a, where a ≠ 0.
  options:
  - text: a⁵
    correct: false
    feedback: The denominator a has index 1, not 0.
  - text: a⁶
    correct: false
    feedback: This adds the indices instead of subtracting them.
  - text: a⁴
    correct: true
    feedback: Correct. a⁵ ÷ a¹ = a⁴.
  - text: '1'
    correct: false
    feedback: Only one matching pair cancels; four numerator factors remain.
- prompt: Which quotient can be simplified directly using the same-base division law?
  options:
  - text: 7⁵ ÷ 7²
    correct: true
    feedback: Correct. The bases are both 7 and the operation is division.
  - text: 3⁵ ÷ 2²
    correct: false
    feedback: The bases are different.
  - text: x⁵ − x²
    correct: false
    feedback: This is subtraction of powers, not division.
  - text: a⁵ ÷ b²
    correct: false
    feedback: The bases are different.
practice:
- heading: Divide numerical and algebraic powers
  items:
  - prompt: Write 2⁷ ÷ 2³ as 2ⁿ. Find n.
    answer_type: number
    answer: '4'
    solution: 7 − 3 = 4, so 2⁷ ÷ 2³ = 2⁴.
  - prompt: Write 10⁹ ÷ 10⁴ as 10ⁿ. Find n.
    answer_type: number
    answer: '5'
    solution: 9 − 4 = 5, so 10⁹ ÷ 10⁴ = 10⁵.
  - prompt: Simplify x⁹ ÷ x⁶.
    answer_type: algebra
    answer: x^3
    variables: &id001
    - x
    domain_nonzero: *id001
    required_form: simplified
    solution: 'Subtract the indices: 9 − 6 = 3. The result is x³.'
  - prompt: Simplify b⁸ ÷ b³.
    answer_type: algebra
    answer: b^5
    variables: &id002
    - b
    domain_nonzero: *id002
    required_form: simplified
    solution: 8 − 3 = 5, so the quotient is b⁵.
- heading: Use implied and missing indices
  items:
  - prompt: Simplify y⁶ ÷ y.
    answer_type: algebra
    answer: y^5
    variables: &id003
    - y
    domain_nonzero: *id003
    required_form: simplified
    solution: y is y¹, so 6 − 1 = 5. The result is y⁵.
  - prompt: Simplify a⁵ ÷ a⁴.
    answer_type: algebra
    answer: a
    variables: &id004
    - a
    domain_nonzero: *id004
    required_form: simplified
    solution: 5 − 4 = 1, so a¹ = a.
  - prompt: 'Find n: 5⁸ ÷ 5ⁿ = 5³.'
    answer_type: number
    answer: '5'
    solution: 8 − n = 3, so n = 8 − 3 = 5.
  - prompt: 'Find n: pⁿ ÷ p⁴ = p⁶.'
    answer_type: number
    answer: '10'
    solution: n − 4 = 6, so n = 6 + 4 = 10.
- heading: Divide coefficients and recognise the rule
  items:
  - prompt: Simplify 20x⁷ ÷ (4x³).
    answer_type: algebra
    answer: 5x^4
    variables: &id005
    - x
    domain_nonzero: *id005
    required_form: simplified
    solution: 20 ÷ 4 = 5 and 7 − 3 = 4, so the quotient is 5x⁴.
  - prompt: Simplify 18a⁶ ÷ (3a).
    answer_type: algebra
    answer: 6a^5
    variables: &id006
    - a
    domain_nonzero: *id006
    required_form: simplified
    solution: 18 ÷ 3 = 6 and 6 − 1 = 5, so the quotient is 6a⁵.
  - prompt: Simplify 24p⁹ ÷ (8p⁸).
    answer_type: algebra
    answer: 3p
    variables: &id007
    - p
    domain_nonzero: *id007
    required_form: simplified
    solution: 24 ÷ 8 = 3 and 9 − 8 = 1, so 3p¹ = 3p.
  - prompt: Which statement is true for every non-zero real number x?
    answer_type: choice
    choices:
    - x⁷ ÷ x³ = x¹⁰
    - x⁷ ÷ x³ = x⁴
    - x⁷ − x³ = x⁴
    - x⁷ ÷ x³ = x²¹
    answer: x⁷ ÷ x³ = x⁴
    solution: The common base is non-zero; for division subtract 7 − 3 = 4. The rule is not a rule for subtraction of powers.
challenge:
  prompt: Two powers of x have positive whole-number indices, and x ≠ 0. Multiplying them gives x²⁴. Dividing the power with the larger index by the power with the smaller index gives x⁸. Find both indices. If the larger index is then increased by 3, what is the index of the new quotient?
  answer_type: multi_part
  parts:
  - label: Larger index
    answer_type: number
    answer: '16'
  - label: Smaller index
    answer_type: number
    answer: '8'
  - label: New quotient index
    answer_type: number
    answer: '11'
  solution: Let m be the larger index and n the smaller. Multiplication gives m + n = 24. Division gives m − n = 8. Adding these equations gives 2m = 32, so m = 16. Then n = 24 − 16 = 8. Increasing the larger index by 3 gives 19 − 8 = 11, so the new quotient is x¹¹.
related:
- kind: Prerequisite
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Recall how repeated factors combine and indices add.
- kind: Next skill
  title: Powers of Powers
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-powers
  description: Learn how indices change when a power is raised to a power.
- kind: Related skill
  title: Zero Indices
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--zero-indices
  description: Explain what happens when equal powers of a non-zero base divide.
- kind: Related skill
  title: Mixed Index Laws
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--mixed-index-laws
  description: Select the correct law in more complex expressions.
- kind: Related skill
  title: Multiplying and Dividing in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--multiplying-and-dividing-in-standard-form
  description: Apply the division law to powers of ten.
---
<style>
.dp-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.dp-card h4,.dp-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.dp-small{font-size:.88rem;color:#526877}
.dp-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.dp-eq sup,.dp-law sup{font-size:.68em;vertical-align:super}
.dp-law{font-size:clamp(1.3rem,4vw,1.9rem);font-weight:800;color:#075d55;text-align:center;padding:12px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;margin:12px 0;line-height:1.6}
.dp-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.dp-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.dp-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.dp-field select,.dp-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.dp-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.dp-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.dp-btn:disabled{opacity:.5;cursor:not-allowed}
.dp-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.dp-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.dp-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.dp-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.dp-slider{width:100%;accent-color:#08786f;min-height:32px}
.dp-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:700;color:#23445e}
.dp-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.dp-combine{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}
.dp-group{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;flex:1 1 150px;padding:10px;min-width:0}
.dp-group.second{background:#fff8e9;border-color:#e6c58a}
.dp-group h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.dp-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.3;min-height:40px}
.dp-factor{display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:35px;border:1px solid #137e74;border-radius:5px;background:#b6e2d8;color:#123e3a;font-weight:800;padding:3px 8px;font-size:1.15rem;box-sizing:border-box}
.dp-factor.second{background:#ffdb9a;color:#734a13;border-color:#a85f12}
.dp-times{font-weight:800;color:#526877;font-size:1.1rem}
.dp-operator{font-weight:900;font-size:1.5rem;color:#23445e}
.dp-merged{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:12px;margin:9px 0}
.dp-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.dp-swatch{display:inline-block;width:14px;height:14px;background:#b6e2d8;border:1px solid #137e74;border-radius:3px;margin-right:5px;vertical-align:middle}
.dp-swatch.second{background:#ffdb9a;border-color:#a85f12}
.dp-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.dp-metric{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center;min-width:0}
.dp-metric span{display:block;font-size:.8rem;font-weight:700;color:#526877}
.dp-metric strong{display:block;color:#075d55;font-size:1.3rem;overflow-wrap:anywhere}
.dp-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.dp-caution{background:#f9f4e9;border:1px solid #e4c48a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.dp-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.dp-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.55;overflow-wrap:anywhere}
.dp-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.dp-feedback[data-state=correct]{color:#075d55}.dp-feedback[data-state=retry]{color:#a63b25}
.dp-merged[hidden],.dp-good[hidden],.dp-small[hidden]{display:none!important}
@media(max-width:680px){.dp-layout{grid-template-columns:1fr}.dp-combine{gap:6px}.dp-operator{flex:0 0 auto}.dp-group{flex-basis:120px}}
@media(max-width:480px){.dp-builder,.dp-card{padding:10px}.dp-btn{font-size:.87rem}.dp-factor{min-width:28px;padding:3px 6px}.dp-metrics{gap:4px}.dp-metric{padding:8px 4px}}
@media print{.dp-controls,.dp-slider,.dp-inline-check,.dp-feedback{display:none!important}}
</style>
<style>
.dp-frac{display:inline-grid;grid-template-rows:auto auto;align-items:center;justify-items:stretch;vertical-align:middle;text-align:center;line-height:1.28;min-width:1.65em;padding:0 .16em;unicode-bidi:isolate}
.dp-frac>.dp-num{padding:0 .18em .12em;border-bottom:2px solid currentColor}
.dp-frac>.dp-den{padding:.12em .18em 0}
.dp-factor-frac{display:grid;grid-template-rows:auto auto;align-items:center;padding:8px 10px;margin:8px 0;background:white;border:1px solid #d5e0e8;border-radius:9px}
.dp-factor-frac .dp-factor-row{justify-content:center;min-height:50px;padding:7px 3px}
.dp-factor-frac .dp-factor-row:first-child{border-bottom:2px solid #23445e}
.dp-factor.cancelled{background:#eceff0;color:#526877;border-color:#a6b7bc;text-decoration:line-through;text-decoration-thickness:2px;opacity:.82}
.dp-factor.cancelled.second{background:#eceff0;color:#526877;border-color:#a6b7bc}
.dp-factor-row .dp-times.paired{color:#8b9ba0}
.dp-model-heading{color:#23445e;font-size:.91rem;font-weight:700;margin:5px 0;text-align:center}
.dp-model-result{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;min-height:68px;padding:10px;border:1px solid #b9dbd2;border-radius:8px;background:#e4f4ef;color:#075d55;font-weight:800;font-size:clamp(1.15rem,3vw,1.55rem);line-height:1.5}
.dp-model-result .dp-frac{font-size:1.15em}
.dp-swatch.cancelled{background:#eceff0;border-color:#a6b7bc;position:relative}
.dp-swatch.cancelled:after{content:"";position:absolute;left:1px;right:1px;top:6px;border-top:2px solid #526877;transform:rotate(-35deg)}
.dp-hidden[hidden]{display:none!important}
.dp-math{font-size:1.12em;vertical-align:middle}
</style>

<div class="knowledge-text">
<h3>Recall what a power means</h3>
<p>In x<sup>4</sup>, x is the base and 4 is the index. This means x × x × x × x. When a power is divided by another power of the same non-zero base, matching factors in the numerator and denominator cancel.</p>
<p>Throughout this page, assume all letter bases are non-zero. Dividing by zero is undefined.</p>
<h3>Why do we subtract the indices?</h3>
<p>Consider <span class="dp-frac" role="math" aria-label="x to the power 5 divided by x squared"><span class="dp-num">x<sup>5</sup></span><span class="dp-den">x<sup>2</sup></span></span>. Expand both powers into repeated factors.</p>
<div class="dp-layout"><div class="dp-card"><h4>Expand the powers</h4><div class="dp-factor-frac"><div class="dp-factor-row"><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span></div><div class="dp-factor-row"><span class="dp-factor second" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor second" aria-label="x">x</span></div></div><p class="dp-small">5 numerator factors and 2 denominator factors.</p></div><div class="dp-card"><h4>Cancel matching pairs</h4><div class="dp-factor-frac"><div class="dp-factor-row"><span class="dp-factor cancelled" aria-label="x, cancelled">x</span><span class="dp-times">×</span><span class="dp-factor cancelled" aria-label="x, cancelled">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span></div><div class="dp-factor-row"><span class="dp-factor second cancelled" aria-label="x, cancelled">x</span><span class="dp-times">×</span><span class="dp-factor second cancelled" aria-label="x, cancelled">x</span></div></div><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">x<sup>5</sup></span><span class="dp-den">x<sup>2</sup></span></span> = x<sup>3</sup></p><p class="dp-small">Each pair equals 1, leaving three factors of x.</p></div></div>
<div class="dp-key"><span><span class="dp-swatch"></span>Numerator factors</span><span><span class="dp-swatch second"></span>Denominator factors</span><span><span class="dp-swatch cancelled"></span>Cancelled pairs</span></div>
<p>Subtract the number of denominator factors from the number of numerator factors: 5 − 2 = 3.</p>
<div class="dp-law"><span class="dp-frac" role="math" aria-label="a to the power m divided by a to the power n"><span class="dp-num">a<sup>m</sup></span><span class="dp-den">a<sup>n</sup></span></span> = a<sup>m − n</sup> &nbsp; <span class="dp-small">(a ≠ 0)</span></div>
<p>For division with the same non-zero base, <strong>keep the base and subtract the denominator index from the numerator index</strong>. The main examples and practice here focus on positive resulting indices.</p>
<div class="dp-builder"><h4>Interactive cancellation explorer</h4>
<div class="dp-controls"><label class="dp-field" for="dp-base">Common non-zero base<select id="dp-base"><option value="x" selected>x</option><option value="a">a</option><option value="y">y</option><option value="2">2</option><option value="3">3</option><option value="5">5</option><option value="10">10</option></select></label></div>
<div class="dp-layout"><div><label class="dp-slider-label" for="dp-first-index">Numerator index <strong id="dp-first-value">5</strong></label><input type="range" id="dp-first-index" class="dp-slider" min="1" max="8" step="1" value="5"><div class="dp-slider-end"><span>1</span><span>8</span></div></div><div><label class="dp-slider-label" for="dp-second-index">Denominator index <strong id="dp-second-value">2</strong></label><input type="range" id="dp-second-index" class="dp-slider" min="1" max="8" step="1" value="2"><div class="dp-slider-end"><span>1</span><span>8</span></div></div></div>
<p class="dp-model-heading">Expanded quotient</p><div class="dp-factor-frac"><div class="dp-factor-row" id="dp-first-factors"><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor" aria-label="x">x</span></div><div class="dp-factor-row" id="dp-second-factors"><span class="dp-factor second" aria-label="x">x</span><span class="dp-times">×</span><span class="dp-factor second" aria-label="x">x</span></div></div>
<div class="dp-metrics"><div class="dp-metric"><span>Numerator factors</span><strong id="dp-metric-first">5</strong></div><div class="dp-metric"><span>Denominator factors</span><strong id="dp-metric-second">2</strong></div><div class="dp-metric"><span>Pairs cancelled</span><strong id="dp-metric-pairs">0 / 2</strong></div></div>
<div class="dp-controls"><button class="dp-btn" id="dp-cancel-one" type="button">Cancel one pair</button><button class="dp-btn" id="dp-cancel-all" type="button">Cancel all pairs</button><button class="dp-btn secondary" id="dp-undo" type="button" disabled>Undo one</button><button class="dp-btn secondary" id="dp-reset-model" type="button" disabled>Reset cancellation</button></div>
<p class="dp-model-heading">Equivalent quotient after cancellation</p><div class="dp-model-result" id="dp-equation" aria-live="polite"><span class="dp-frac" role="math"><span class="dp-num">x⁵</span><span class="dp-den">x²</span></span> = <span class="dp-frac" role="math"><span class="dp-num">x⁵</span><span class="dp-den">x²</span></span></div>
<p class="dp-small" id="dp-remaining">Uncancelled factors: 5 in the numerator, 2 in the denominator.</p><p class="dp-good" id="dp-explain">Cancel a matching numerator and denominator factor: a non-zero factor divided by itself equals 1.</p><p class="dp-small" id="dp-numeric" hidden>Numerical value: <strong id="dp-numeric-value"></strong></p></div>
<h3>Use the same rule with numbers and letters</h3>
<div class="dp-layout"><div class="dp-card"><h4>Numerical powers</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">2⁷</span><span class="dp-den">2³</span></span> = 2⁴</p><p>7 − 3 = 4. You do not need to calculate 2⁴ if the question asks for one power.</p></div><div class="dp-card"><h4>Algebraic powers</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">a⁶</span><span class="dp-den">a²</span></span> = a⁴</p><p>6 − 2 = 4. The non-zero base stays a.</p></div></div>
<h3>Recognise an implied index of 1</h3>
<div class="dp-layout"><div class="dp-card"><h4>One factor in the denominator</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">y⁵</span><span class="dp-den">y</span></span> = y⁴</p><p>y = y¹. Subtract 5 − 1 = 4.</p></div><div class="dp-card"><h4>One factor remaining</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">x⁶</span><span class="dp-den">x⁵</span></span> = x</p><p>6 − 5 = 1, and x¹ is usually written x.</p></div></div>
<h3>Divide the numerical coefficients separately</h3>
<div class="dp-card"><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">12x⁵</span><span class="dp-den">3x²</span></span> = 4x³</p><div class="dp-layout"><div class="dp-group"><h4>Coefficients</h4><p class="dp-eq">12 ÷ 3 = 4</p></div><div class="dp-group second"><h4>Powers of x</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">x⁵</span><span class="dp-den">x²</span></span> = x³</p></div></div><p>Divide the coefficients and subtract the indices of the common base.</p></div>
<h3>Find missing indices</h3>
<div class="dp-layout"><div class="dp-card"><h4>Missing denominator index</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">x⁸</span><span class="dp-den">xⁿ</span></span> = x³</p><p>8 − n = 3, so n = 8 − 3 = 5.</p></div><div class="dp-card"><h4>Missing numerator index</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">xⁿ</span><span class="dp-den">x²</span></span> = x⁵</p><p>n − 2 = 5, so n = 5 + 2 = 7.</p></div></div>
<h3>What happens when fewer factors remain?</h3>
<p>Try these cases in the interactive explorer. They lead to the zero-index and negative-index laws, which will be studied in later skills.</p>
<div class="dp-layout"><div class="dp-card"><h4>Equal indices</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">x³</span><span class="dp-den">x³</span></span> = 1</p><p>All factors cancel, leaving 1. The difference between the indices is zero.</p></div><div class="dp-card"><h4>Larger denominator index</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">x²</span><span class="dp-den">x⁵</span></span> = <span class="dp-frac" role="math"><span class="dp-num">1</span><span class="dp-den">x³</span></span></p><p>Two matching pairs cancel; three factors of x remain in the denominator. The difference between the indices is negative.</p></div></div>
<h3>When does the division law apply?</h3>
<div class="dp-layout"><div class="dp-card"><h4>Same non-zero base</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">x⁷</span><span class="dp-den">x³</span></span> = x⁴</p><p class="dp-good">The law applies.</p></div><div class="dp-card"><h4>Different bases</h4><p class="dp-eq"><span class="dp-frac" role="math"><span class="dp-num">a⁵</span><span class="dp-den">b²</span></span></p><p class="dp-caution">The bases are different; do not combine them by subtracting indices.</p></div><div class="dp-card"><h4>Subtraction instead of division</h4><p class="dp-eq">x⁷ − x³</p><p class="dp-caution">Subtracting powers is not the same as dividing powers.</p></div><div class="dp-card"><h4>Multiplication instead of division</h4><p class="dp-eq">x⁷ × x³ = x¹⁰</p><p class="dp-caution">For multiplication, add the indices.</p></div></div>
<h3>Practise dividing powers</h3>
<div class="dp-builder"><div class="dp-controls"><label for="dp-mode" class="dp-field">Question type<select id="dp-mode"><option value="indices">Find the resulting index</option><option value="algebra">Simplify algebraic quotients</option><option value="missing">Find missing indices</option><option value="coefficients">Include numerical coefficients</option><option value="mixed">Mixed practice</option></select></label><button class="dp-btn secondary" id="dp-reset" type="button">Reset practice</button></div>
<div class="dp-recall"><p id="dp-round" class="dp-small">Question 1</p><p id="dp-question" class="dp-question" aria-live="polite"></p>
<form id="dp-form" novalidate><div class="dp-controls"><label class="dp-field" for="dp-answer"><span id="dp-answer-label">Index</span><input type="text" id="dp-answer" maxlength="32" autocomplete="off"></label><button class="dp-btn" id="dp-check" type="submit">Check answer</button></div><p class="dp-small" id="dp-hint">Enter the value of n.</p></form>
<p class="dp-feedback" id="dp-feedback" role="status"></p><div class="dp-controls"><button class="dp-btn secondary" id="dp-reveal" type="button">Reveal answer</button><button class="dp-btn" id="dp-next" type="button" disabled>Next question</button></div><p id="dp-score" class="dp-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="dp-small">Assume all letter bases are non-zero. Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can retry before moving on.</p></div>
<noscript><p>JavaScript is required for the cancellation explorer and practice trainer. The explanations and worked models above remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> adding or dividing the indices, reversing the order of subtraction, forgetting an implied index of 1, subtracting the numerical coefficients, or using the law when the bases are different.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall repeated factors and the index law for multiplying powers with a common base.</p></div>
</div>
<script>
(function(){
'use strict';
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',superNum=n=>String(n).split('').map(c=>c==='-'?'⁻':digits[Number(c)]).join('');
const term=(base,n,showOne=false)=>n===0?'1':String(base)+(n===1&&!showOne?'':superNum(n));
function factorModel(base,m,n,k){
 base=String(base);
 if(!['2','3','5','10','a','x','y'].includes(base)||![m,n].every(v=>Number.isInteger(v)&&v>=1&&v<=8)||!Number.isInteger(k)||k<0||k>Math.min(m,n))throw Error('Choose valid positive indices and cancellation count.');
 const exponent=m-n,max=Math.min(m,n),remainingTop=m-k,remainingBottom=n-k,complete=k===max,numeric=/^\d+$/.test(base);
 return {base,m,n,k,max,exponent,remainingTop,remainingBottom,complete,numeric,first:Array.from({length:m},(_,i)=>({value:base,group:1,cancelled:i<k})),second:Array.from({length:n},(_,i)=>({value:base,group:2,cancelled:i<k})),top:term(base,remainingTop),bottom:term(base,remainingBottom),left:term(base,m,true),right:term(base,n,true),numericTop:numeric?String(BigInt(base)**BigInt(Math.max(0,exponent))):null,numericBottom:numeric?String(BigInt(base)**BigInt(Math.max(0,-exponent))):null};
}
function questions(mode){
 if(!['indices','algebra','missing','coefficients','mixed'].includes(mode))throw Error('Choose a practice mode.');
 const qs=[],pairs=[[3,1],[5,2],[7,3],[6,5],[10,4],[9,2],[8,7],[12,5],[7,5],[11,3]],numbers=['2','3','5','7','10'],letters=['x','a','y','b','p'];
 for(let i=0;i<pairs.length;i++){
  const [m,n]=pairs[i],k=m-n,b=numbers[i%numbers.length],v=letters[i%letters.length];
  if(mode==='indices'||mode==='mixed')qs.push({id:'i'+i,type:'index',prompt:'Write '+term(b,m,true)+' ÷ '+term(b,n,true)+' as '+b+'ⁿ. Find n.',answer:String(k),explain:'Keep the base '+b+' and subtract '+m+' − '+n+' = '+k+'. The quotient is '+term(b,k,true)+'.'});
  if(mode==='algebra'||mode==='mixed')qs.push({id:'a'+i,type:'power',base:v,coefficient:1,exponent:k,prompt:'Simplify '+term(v,m)+' ÷ '+term(v,n)+'.',answer:k===1?v:v+'^'+k,display:term(v,k),explain:'Both powers have base '+v+'. Subtract '+m+' − '+n+' = '+k+', so the result is '+term(v,k)+'.'});
  if(mode==='missing'||mode==='mixed'){
   if(i%2===0)qs.push({id:'m'+i,type:'index',prompt:'Find n: '+term(v,m)+' ÷ '+v+'ⁿ = '+term(v,k)+'.',answer:String(n),explain:m+' − n = '+k+', so n = '+m+' − '+k+' = '+n+'.'});
   else qs.push({id:'m'+i,type:'index',prompt:'Find n: '+v+'ⁿ ÷ '+term(v,n)+' = '+term(v,k)+'.',answer:String(m),explain:'n − '+n+' = '+k+', so n = '+k+' + '+n+' = '+m+'.'});
  }
  if(mode==='coefficients'||mode==='mixed'){
   const d=2+i%4,coef=2+i%5,c=d*coef;
   qs.push({id:'c'+i,type:'power',base:v,coefficient:coef,exponent:k,prompt:'Simplify '+c+term(v,m)+' ÷ ('+d+term(v,n)+').',answer:coef+v+(k===1?'':'^'+k),display:coef+term(v,k),explain:c+' ÷ '+d+' = '+coef+' and '+m+' − '+n+' = '+k+'. Hence '+coef+term(v,k)+'.'});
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
  return n===Number(q.answer)?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Subtract the denominator index from the numerator index; rearrange this subtraction for a missing index.'};
 }
 const m=parseMonomial(raw);
 if(!m)return {status:'retry',message:'Write a single simplified term, such as x^5 or 6x^5. Use ^ for an index.'};
 if(m.base!==q.base)return {status:'retry',message:'Keep the original letter as the base.'};
 if(m.coefficient!==q.coefficient)return {status:'retry',message:'Check the numerical coefficient. Divide the coefficients separately.'};
 if(m.exponent!==q.exponent)return {status:'retry',message:'Count the uncancelled factors: subtract the denominator index from the numerator index.'};
 return {status:'correct',message:'Correct. '+q.explain};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={factorModel,questions,shuffle,parseIndex,parseMonomial,grade,scoreAttempt,superNum};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function setup(){
 const by=id=>document.getElementById('dp-'+id),base=by('base');if(!base)return;
 const firstIndex=by('first-index'),secondIndex=by('second-index'),firstValue=by('first-value'),secondValue=by('second-value'),firstFactors=by('first-factors'),secondFactors=by('second-factors'),equation=by('equation'),firstMetric=by('metric-first'),secondMetric=by('metric-second'),pairMetric=by('metric-pairs'),explain=by('explain'),numeric=by('numeric'),numericValue=by('numeric-value'),cancelOne=by('cancel-one'),cancelAll=by('cancel-all'),undo=by('undo'),resetModel=by('reset-model'),remaining=by('remaining');
 let k=0;
 function drawFactors(container,factors){container.replaceChildren();for(let i=0;i<factors.length;i++){if(i)container.append(el('span','dp-times'+(factors[i].cancelled?' paired':''),'×'));const f=el('span','dp-factor'+(factors[i].group===2?' second':'')+(factors[i].cancelled?' cancelled':''),factors[i].value);f.setAttribute('aria-label',factors[i].value+(factors[i].cancelled?', cancelled':''));container.append(f);}}
 function fraction(top,bottom){if(bottom==='1')return el('span','',top);const f=el('span','dp-frac');f.append(el('span','dp-num',top),el('span','dp-den',bottom));f.setAttribute('role','math');f.setAttribute('aria-label',top+' divided by '+bottom);return f;}
 function model(){return factorModel(base.value,Number(firstIndex.value),Number(secondIndex.value),k);}
 function render(){
  const m=model();firstValue.textContent=m.m;secondValue.textContent=m.n;firstIndex.setAttribute('aria-valuetext',m.m+' numerator factors');secondIndex.setAttribute('aria-valuetext',m.n+' denominator factors');
  drawFactors(firstFactors,m.first);drawFactors(secondFactors,m.second);firstMetric.textContent=m.m;secondMetric.textContent=m.n;pairMetric.textContent=m.k+' / '+m.max;
  equation.replaceChildren(fraction(m.left,m.right),el('span','', ' = '),fraction(m.top,m.bottom));
  remaining.textContent='Uncancelled factors: '+m.remainingTop+' in the numerator, '+m.remainingBottom+' in the denominator.';
  cancelOne.disabled=cancelAll.disabled=m.complete;undo.disabled=resetModel.disabled=k===0;
  if(m.complete){
   if(m.exponent>0)explain.textContent=m.m+' − '+m.n+' = '+m.exponent+'. There are '+m.exponent+' factors of '+m.base+' left in the numerator, so the quotient is '+term(m.base,m.exponent)+'.';
   else if(m.exponent===0)explain.textContent=m.m+' − '+m.n+' = 0. All factors cancel, leaving 1. This leads to the zero-index law for non-zero bases.';
   else explain.textContent=m.m+' − '+m.n+' = −'+Math.abs(m.exponent)+'. '+Math.abs(m.exponent)+' factors remain in the denominator. This leads to the negative-index law.';
  }else explain.textContent=m.k===0?'Cancel a matching numerator and denominator factor: a non-zero factor divided by itself equals 1.':'Each cancelled pair equals 1. Cancel another matching pair until one side has no factors remaining.';
  numeric.hidden=!m.complete||!m.numeric;numericValue.replaceChildren();if(m.numeric)numericValue.append(fraction(m.numericTop,m.numericBottom));
 }
 function change(){k=0;render();}
 base.addEventListener('change',change);firstIndex.addEventListener('input',change);secondIndex.addEventListener('input',change);
 cancelOne.addEventListener('click',()=>{k=Math.min(model().max,k+1);render();});
 cancelAll.addEventListener('click',()=>{k=model().max;render();});
 undo.addEventListener('click',()=>{k=Math.max(0,k-1);render();});
 resetModel.addEventListener('click',change);
 const mode=by('mode'),question=by('question'),form=by('form'),answer=by('answer'),answerLabel=by('answer-label'),hint=by('hint'),check=by('check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),score=by('score'),progress=by('round'),feedback=by('feedback');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 let pool=[],q=null,index=0,attempted=false,finished=false,stats={attempted:0,correct:0};
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [answer,check,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;attempted=false;finished=false;answer.value='';answerLabel.textContent=q.type==='index'?'Index':'Simplified expression';hint.textContent=q.type==='index'?'Enter the value of n.':'Use ^ to type indices, for example x^5 or 6x^5.';say(feedback,'');next.disabled=true;updateScore();}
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
