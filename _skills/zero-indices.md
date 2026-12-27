---
layout: skill
title: Zero Indices
skill_id: skill-number--powers-roots-and-standard-form--index-laws--zero-indices
objective: Explain why a non-zero base raised to the power zero equals one, using a descending power pattern and the division law, and apply the rule to numerical and algebraic expressions.
hero:
  left: a⁰
  right: '1'
  caption: For every non-zero base a.
video_id: ''
video_title: Understanding zero indices
video_plan:
- Recap the division law for powers with a common non-zero base.
- Follow descending powers of 2 or 3, dividing by the base every time the index decreases by one.
- Reach index zero and observe that the value is one, not zero.
- 'Prove the result by dividing equal non-zero powers: the quotient is one and the indices subtract to zero.'
- Apply the rule to negative, decimal, fractional and algebraic non-zero bases. Distinguish a zero base from a zero exponent.
- Explain why 0⁰ is not covered by the rule, and simplify expressions that contain zero powers.
examples:
- heading: Find the value of a zero power
  prompt: Calculate 12⁰.
  steps:
  - The base is 12, which is non-zero.
  - Every non-zero base raised to the power zero equals 1.
  answer: '1'
  note: The zero is the index, not the base.
- heading: Use the division law
  prompt: Simplify x⁶ ÷ x⁶, where x ≠ 0.
  steps:
  - The numerator and denominator are equal non-zero quantities. Their quotient is 1.
  - The division law also gives x⁶ ÷ x⁶ = x⁶⁻⁶ = x⁰.
  - Therefore x⁰ = 1.
  answer: '1'
  note: The non-zero condition matters because division by zero is undefined.
- heading: Use brackets with a negative base
  prompt: Calculate (−8)⁰.
  steps:
  - The base is −8, including the minus sign because it is inside brackets.
  - −8 is non-zero.
  - Therefore (−8)⁰ = 1.
  answer: '1'
  note: Compare −8⁰ = −(8⁰) = −1, where the minus sign is outside the power.
- heading: Simplify an algebraic expression
  prompt: Simplify 7a⁰, where a ≠ 0.
  steps:
  - Only the letter a is raised to the power zero.
  - a⁰ = 1.
  - 7 × 1 = 7.
  answer: '7'
  note: In (7a)⁰ the whole bracket is the base, so (7a)⁰ = 1 when a ≠ 0.
diagnostic:
- prompt: What is 25⁰?
  options:
  - text: '0'
    correct: false
    feedback: The index is zero, not the base. A non-zero base to the power zero is 1.
  - text: '1'
    correct: true
    feedback: Correct. 25 is a non-zero base, so 25⁰ = 1.
  - text: '25'
    correct: false
    feedback: This would be 25¹.
  - text: Undefined
    correct: false
    feedback: 25 is non-zero, so the zero-index law applies.
- prompt: Why does a⁰ = 1 when a ≠ 0?
  options:
  - text: Because multiplying by 0 gives 0
    correct: false
    feedback: That describes multiplication by zero, not a zero index.
  - text: Because a ÷ 0 = 1
    correct: false
    feedback: Division by zero is undefined.
  - text: Because a³ ÷ a³ equals both a⁰ and 1
    correct: true
    feedback: Correct. The same non-zero quantity divided by itself is 1 and the index difference is zero.
  - text: Because all powers equal 1
    correct: false
    feedback: Positive powers generally do not equal 1.
- prompt: What is the value of (−6)⁰?
  options:
  - text: '1'
    correct: true
    feedback: Correct. The entire non-zero base −6 has exponent zero.
  - text: −1
    correct: false
    feedback: This is the value of −6⁰, with the minus sign outside the power.
  - text: '0'
    correct: false
    feedback: A zero index on a non-zero base gives 1, not 0.
  - text: −6
    correct: false
    feedback: This would be (−6)¹.
practice:
- heading: Evaluate zero powers
  items:
  - prompt: Calculate 7⁰.
    answer_type: number
    answer: '1'
    solution: 7 is non-zero, so 7⁰ = 1.
  - prompt: Calculate 1000⁰.
    answer_type: number
    answer: '1'
    solution: 1000 is non-zero, so 1000⁰ = 1.
  - prompt: Calculate (−12)⁰.
    answer_type: number
    answer: '1'
    solution: The entire negative base is non-zero, so its zero power is 1.
  - prompt: Calculate 0.35⁰.
    answer_type: number
    answer: '1'
    solution: 0.35 is non-zero, so its zero power is 1.
- heading: Distinguish a zero base from a zero index
  items:
  - prompt: Calculate 0⁶.
    answer_type: number
    answer: '0'
    solution: The base is zero and the index is positive. Six factors of 0 multiply to 0.
  - prompt: Calculate −9⁰.
    answer_type: number
    answer: '-1'
    solution: Without brackets, the minus sign is outside the power. −(9⁰) = −1.
  - prompt: What can we conclude about 0⁰ using the zero-index law?
    answer_type: choice
    choices:
    - It equals 1 by the law
    - It equals 0 by the law
    - The law does not apply to a zero base
    - It equals 10
    answer: The law does not apply to a zero base
    solution: The zero-index law assumes the base is non-zero. The argument dividing equal powers cannot be used because it would involve division by zero. No value is assigned to 0⁰ in this lesson.
  - prompt: Calculate 5⁰ + 2⁰.
    answer_type: number
    answer: '2'
    solution: 5⁰ = 1 and 2⁰ = 1, so 1 + 1 = 2.
- heading: Apply the zero-index law
  items:
  - prompt: Simplify 6x⁰, where x ≠ 0.
    answer_type: number
    answer: '6'
    solution: Only x is raised to the power zero. 6x⁰ = 6 × 1 = 6.
  - prompt: Simplify (6x)⁰, where x ≠ 0.
    answer_type: number
    answer: '1'
    solution: The whole bracket is a non-zero base, so its zero power is 1.
  - prompt: Simplify a⁵ × a⁰, where a ≠ 0.
    answer_type: algebra
    answer: a^5
    variables:
    - a
    domain_nonzero:
    - a
    required_form: simplified
    solution: a⁰ = 1, so a⁵ × 1 = a⁵. The multiplication law also gives a⁵⁺⁰ = a⁵.
  - prompt: 'Find the whole-number index n: 3⁷ ÷ 3ⁿ = 1.'
    answer_type: number
    answer: '7'
    solution: The quotient must be 3⁰. By the division law, 7 − n = 0, so n = 7.
challenge:
  prompt: Let a be any non-zero real number. Compare (2a)⁰, 2a⁰ and a⁴ ÷ a⁴. Find the value of each expression, then calculate their sum.
  answer_type: multi_part
  parts:
  - label: (2a)⁰
    answer_type: number
    answer: '1'
  - label: 2a⁰
    answer_type: number
    answer: '2'
  - label: a⁴ ÷ a⁴
    answer_type: number
    answer: '1'
  - label: Sum of the three values
    answer_type: number
    answer: '4'
  solution: The whole non-zero bracket (2a) is raised to the power zero, so (2a)⁰ = 1. In 2a⁰ only a has index zero, so 2 × 1 = 2. Dividing a⁴ by itself gives 1, since a ≠ 0. Their sum is 1 + 2 + 1 = 4.
related:
- kind: Prerequisite
  title: Dividing Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
  description: Use subtraction of indices and cancellation of matching factors.
- kind: Related skill
  title: Powers of Powers
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-powers
  description: Compare zero indices with other index laws.
- kind: Next skill
  title: Powers of Products and Quotients
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-products-and-quotients
  description: Explore indices applied to products and quotients inside brackets.
- kind: Related skill
  title: Negative Integer Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-integer-indices
  description: Continue the descending power pattern below index zero.
- kind: Related skill
  title: Mixed Index Laws
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--mixed-index-laws
  description: Choose the appropriate law when simplifying expressions.
---
<style>
.zi-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.zi-card h4,.zi-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.zi-small{font-size:.88rem;color:#526877}
.zi-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.zi-eq sup,.zi-law sup{font-size:.68em;vertical-align:super}
.zi-law{font-size:clamp(1.3rem,4vw,1.9rem);font-weight:800;color:#075d55;text-align:center;padding:12px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;margin:12px 0;line-height:1.6}
.zi-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.zi-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.zi-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.zi-field select,.zi-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.zi-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.zi-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.zi-btn:disabled{opacity:.5;cursor:not-allowed}
.zi-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.zi-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.zi-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.zi-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.zi-slider{width:100%;accent-color:#08786f;min-height:32px}
.zi-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:700;color:#23445e}
.zi-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.zi-combine{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}
.zi-group{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;flex:1 1 150px;padding:10px;min-width:0}
.zi-group.second{background:#fff8e9;border-color:#e6c58a}
.zi-group h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.zi-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.3;min-height:40px}
.zi-factor{display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:35px;border:1px solid #137e74;border-radius:5px;background:#b6e2d8;color:#123e3a;font-weight:800;padding:3px 8px;font-size:1.15rem;box-sizing:border-box}
.zi-factor.second{background:#ffdb9a;color:#734a13;border-color:#a85f12}
.zi-times{font-weight:800;color:#526877;font-size:1.1rem}
.zi-operator{font-weight:900;font-size:1.5rem;color:#23445e}
.zi-merged{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:12px;margin:9px 0}
.zi-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.zi-swatch{display:inline-block;width:14px;height:14px;background:#b6e2d8;border:1px solid #137e74;border-radius:3px;margin-right:5px;vertical-align:middle}
.zi-swatch.second{background:#ffdb9a;border-color:#a85f12}
.zi-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.zi-metric{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center;min-width:0}
.zi-metric span{display:block;font-size:.8rem;font-weight:700;color:#526877}
.zi-metric strong{display:block;color:#075d55;font-size:1.3rem;overflow-wrap:anywhere}
.zi-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.zi-caution{background:#f9f4e9;border:1px solid #e4c48a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.zi-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.zi-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.55;overflow-wrap:anywhere}
.zi-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.zi-feedback[data-state=correct]{color:#075d55}.zi-feedback[data-state=retry]{color:#a63b25}
.zi-merged[hidden],.zi-good[hidden],.zi-small[hidden]{display:none!important}
@media(max-width:680px){.zi-layout{grid-template-columns:1fr}.zi-combine{gap:6px}.zi-operator{flex:0 0 auto}.zi-group{flex-basis:120px}}
@media(max-width:480px){.zi-builder,.zi-card{padding:10px}.zi-btn{font-size:.87rem}.zi-factor{min-width:28px;padding:3px 6px}.zi-metrics{gap:4px}.zi-metric{padding:8px 4px}}
@media print{.zi-controls,.zi-slider,.zi-inline-check,.zi-feedback{display:none!important}}
</style>
<style>
.zi-frac{display:inline-grid;grid-template-rows:auto auto;align-items:center;justify-items:stretch;vertical-align:middle;text-align:center;line-height:1.28;min-width:1.65em;padding:0 .16em;unicode-bidi:isolate}
.zi-frac>.zi-num{padding:0 .18em .12em;border-bottom:2px solid currentColor}
.zi-frac>.zi-den{padding:.12em .18em 0}
.zi-factor-frac{display:grid;grid-template-rows:auto auto;align-items:center;padding:8px 10px;margin:8px 0;background:white;border:1px solid #d5e0e8;border-radius:9px}
.zi-factor-frac .zi-factor-row{justify-content:center;min-height:50px;padding:7px 3px}
.zi-factor-frac .zi-factor-row:first-child{border-bottom:2px solid #23445e}
.zi-factor.cancelled{background:#eceff0;color:#526877;border-color:#a6b7bc;text-decoration:line-through;text-decoration-thickness:2px;opacity:.82}
.zi-factor.cancelled.second{background:#eceff0;color:#526877;border-color:#a6b7bc}
.zi-factor-row .zi-times.paired{color:#8b9ba0}
.zi-model-heading{color:#23445e;font-size:.91rem;font-weight:700;margin:5px 0;text-align:center}
.zi-model-result{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;min-height:68px;padding:10px;border:1px solid #b9dbd2;border-radius:8px;background:#e4f4ef;color:#075d55;font-weight:800;font-size:clamp(1.15rem,3vw,1.55rem);line-height:1.5}
.zi-model-result .zi-frac{font-size:1.15em}
.zi-swatch.cancelled{background:#eceff0;border-color:#a6b7bc;position:relative}
.zi-swatch.cancelled:after{content:"";position:absolute;left:1px;right:1px;top:6px;border-top:2px solid #526877;transform:rotate(-35deg)}
.zi-hidden[hidden]{display:none!important}
.zi-math{font-size:1.12em;vertical-align:middle}
</style>
<style>
.zi-ladder{display:flex;flex-direction:column;align-items:stretch;gap:3px;max-width:520px;margin:10px auto}
.zi-rung{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;text-align:center;padding:10px 12px;border:1px solid #d5e0e8;border-radius:9px;background:white;color:#23445e;font-size:clamp(1rem,3vw,1.3rem);font-weight:800;min-height:48px}
.zi-rung.active{border:2px solid #08786f;background:#e4f4ef;padding:9px 11px;color:#075d55}
.zi-rung.zero{border-color:#d4a449;background:#fff8e9}
.zi-rung.zero.active{border-color:#a85f12;color:#734a13}
.zi-rung.unrevealed{background:#f7fafb;color:#526877;border-style:dashed}
.zi-rung .zi-rung-power,.zi-rung .zi-rung-value{display:flex;align-items:center;justify-content:center;min-width:0;overflow-wrap:anywhere;gap:1px;font-variant-numeric:tabular-nums;line-height:1.5}
.zi-down{display:flex;justify-content:center;align-items:center;gap:8px;color:#526877;font-size:.84rem;font-weight:750;min-height:22px}
.zi-down.revealed{color:#075d55}
.zi-down.blocked{color:#a63b25}
.zi-proof{background:white;border:1px solid #d5e0e8;padding:12px;border-radius:9px;margin:10px 0}
.zi-proof-expression{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;font-size:clamp(1.1rem,4vw,1.7rem);font-weight:800;color:#075d55;line-height:1.5;min-height:52px}
.zi-power-inline{display:inline-flex;align-items:flex-start;justify-content:center;gap:0;white-space:nowrap}
.zi-power-inline sup{font-size:.65em;line-height:1;vertical-align:super;padding-left:1px;margin-top:-.06em}
.zi-power-inline .zi-frac{font-size:.84em}
.zi-parenthesis{font-weight:500;align-self:center;font-size:1.1em}
.zi-hidden[hidden]{display:none!important}
.zi-summary-label{font-weight:750;color:#23445e;font-size:.85rem}
.zi-rung.zi-rung-long{font-size:clamp(.88rem,2vw,1.05rem)}
.zi-stacked-step{display:inline-flex;gap:3px;align-items:center}
@media(max-width:440px){.zi-rung{padding:8px 5px;gap:5px;grid-template-columns:1fr auto 1fr}.zi-rung.active{padding:7px 4px}}
</style>

<div class="knowledge-text">
<h3>What happens when the index reaches zero?</h3>
<p>Recall that an index tells us how many copies of the base are multiplied together for positive whole-number indices. To work out what index zero means, look at the pattern when we decrease an index by 1.</p>
<div class="zi-layout"><div class="zi-card"><h4>Descending powers of 2</h4><div class="zi-ladder"><div class="zi-rung"><div class="zi-rung-power">2<sup>4</sup></div><span>=</span><div class="zi-rung-value">16</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 2</div><div class="zi-rung"><div class="zi-rung-power">2<sup>3</sup></div><span>=</span><div class="zi-rung-value">8</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 2</div><div class="zi-rung"><div class="zi-rung-power">2<sup>2</sup></div><span>=</span><div class="zi-rung-value">4</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 2</div><div class="zi-rung"><div class="zi-rung-power">2<sup>1</sup></div><span>=</span><div class="zi-rung-value">2</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 2</div><div class="zi-rung zero active"><div class="zi-rung-power">2<sup>0</sup></div><span>=</span><div class="zi-rung-value">1</div></div></div></div><div class="zi-card"><h4>Descending powers of 3</h4><div class="zi-ladder"><div class="zi-rung"><div class="zi-rung-power">3<sup>4</sup></div><span>=</span><div class="zi-rung-value">81</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 3</div><div class="zi-rung"><div class="zi-rung-power">3<sup>3</sup></div><span>=</span><div class="zi-rung-value">27</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 3</div><div class="zi-rung"><div class="zi-rung-power">3<sup>2</sup></div><span>=</span><div class="zi-rung-value">9</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 3</div><div class="zi-rung"><div class="zi-rung-power">3<sup>1</sup></div><span>=</span><div class="zi-rung-value">3</div></div><div class="zi-down revealed">↓ &nbsp; ÷ 3</div><div class="zi-rung zero active"><div class="zi-rung-power">3<sup>0</sup></div><span>=</span><div class="zi-rung-value">1</div></div></div></div></div>
<p>Every time the index decreases by 1, divide by the base. From 2¹ = 2, divide by 2 once more to get 2⁰ = 1. The same pattern works for any non-zero base.</p>
<div class="zi-law">a<sup>0</sup> = 1 &nbsp; <span class="zi-small">(a ≠ 0)</span></div>
<h3>Explain the result using the division law</h3>
<div class="zi-layout"><div class="zi-card"><h4>Use the index law</h4><p class="zi-eq"><span class="zi-frac" role="math" aria-label="x to the power four divided by x to the power four"><span class="zi-num">x⁴</span><span class="zi-den">x⁴</span></span> = x<sup>4 − 4</sup> = x⁰</p><p>Subtract the denominator index from the numerator index.</p></div><div class="zi-card"><h4>Divide a non-zero number by itself</h4><p class="zi-eq"><span class="zi-frac" role="math"><span class="zi-num">x⁴</span><span class="zi-den">x⁴</span></span> = 1</p><p>All matching factors cancel because x ≠ 0.</p></div></div>
<p>These two expressions have the same value, so x⁰ = 1. More generally, for any non-zero a and positive integer m, <span class="zi-frac" role="math"><span class="zi-num">a<sup>m</sup></span><span class="zi-den">a<sup>m</sup></span></span> = a<sup>m − m</sup> = a⁰ = 1.</p>
<div class="zi-builder"><h4>Interactive descending-power explorer</h4><div class="zi-controls"><label class="zi-field" for="zi-base">Choose a base<select id="zi-base"><option value="2">2</option><option value="3" selected>3</option><option value="5">5</option><option value="10">10</option><option value="-2">−2</option><option value="-3">−3</option><option value="1">1</option><option value="-1">−1</option><option value="half">One half</option><option value="threehalves">Three halves</option><option value="0">0 (special case)</option></select></label><label class="zi-field" for="zi-start">Starting index<select id="zi-start"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4" selected>4</option><option value="5">5</option></select></label></div>
<div class="zi-layout"><div><div class="zi-ladder" id="zi-ladder"><div class="zi-rung active"><div class="zi-rung-power">3<sup>4</sup></div><span>=</span><div class="zi-rung-value">81</div></div><div class="zi-down">↓ &nbsp; ÷ 3</div><div class="zi-rung unrevealed"><div class="zi-rung-power">3<sup>3</sup></div><span>=</span><div class="zi-rung-value">?</div></div><div class="zi-down">↓ &nbsp; ÷ 3</div><div class="zi-rung unrevealed"><div class="zi-rung-power">3<sup>2</sup></div><span>=</span><div class="zi-rung-value">?</div></div><div class="zi-down">↓ &nbsp; ÷ 3</div><div class="zi-rung unrevealed"><div class="zi-rung-power">3<sup>1</sup></div><span>=</span><div class="zi-rung-value">?</div></div><div class="zi-down">↓ &nbsp; ÷ 3</div><div class="zi-rung zero unrevealed"><div class="zi-rung-power">3<sup>0</sup></div><span>=</span><div class="zi-rung-value">?</div></div></div><div class="zi-controls"><button class="zi-btn" id="zi-step" type="button">Divide by the base</button><button class="zi-btn secondary" id="zi-all" type="button">Continue to zero</button><button class="zi-btn secondary" id="zi-undo" type="button" disabled>Undo step</button><button class="zi-btn secondary" id="zi-reset-ladder" type="button" disabled>Reset</button></div><p class="zi-good" id="zi-status" role="status">The current index is 4. Divide the current value by the base to move down to index 3.</p></div>
<div class="zi-proof"><h4>Check using equal powers</h4><div class="zi-proof-expression" id="zi-proof" aria-live="polite"><span class="zi-frac" role="math"><span class="zi-num">3⁴</span><span class="zi-den">3⁴</span></span> = 3⁰ = 1</div><p id="zi-proof-note">The same non-zero value divided by itself is 1. The index law also gives 4 − 4 = 0.</p><p class="zi-small">Try a negative base, a fractional base and then a zero base. What changes? What stays the same?</p></div></div></div>
<h3>Non-zero bases can be positive, negative or fractional</h3>
<div class="zi-layout"><div class="zi-card"><h4>Positive and decimal bases</h4><p class="zi-eq">100⁰ = 1</p><p class="zi-eq">0.4⁰ = 1</p><p>Both bases are non-zero.</p></div><div class="zi-card"><h4>Negative and fractional bases</h4><p class="zi-eq">(−6)⁰ = 1</p><p class="zi-eq"><span class="zi-power-inline"><span class="zi-parenthesis">(</span><span class="zi-frac" role="math"><span class="zi-num">1</span><span class="zi-den">2</span></span><span class="zi-parenthesis">)</span><sup>0</sup></span> = 1</p><p>The entire bracket is the non-zero base.</p></div></div>
<h3>A zero base is different from a zero index</h3>
<div class="zi-layout"><div class="zi-card"><h4>Zero index, non-zero base</h4><p class="zi-eq">5⁰ = 1</p><p>Use the zero-index law.</p></div><div class="zi-card"><h4>Zero base, positive index</h4><p class="zi-eq">0⁵ = 0</p><p>Five copies of zero multiply to zero.</p></div></div>
<div class="zi-caution"><strong>What about 0⁰?</strong> The rule a⁰ = 1 requires a ≠ 0. We cannot divide 0³ by itself because this would involve division by zero. The zero-index law therefore does not determine 0⁰, and no value is assigned to it in this lesson.</div>
<h3>Pay attention to brackets and signs</h3>
<div class="zi-layout"><div class="zi-card"><h4>Minus sign inside brackets</h4><p class="zi-eq">(−4)⁰ = 1</p><p>The entire non-zero base −4 is raised to the power zero.</p></div><div class="zi-card"><h4>Minus sign outside the power</h4><p class="zi-eq">−4⁰ = −(4⁰) = −1</p><p>Calculate 4⁰ first, then apply the minus sign.</p></div><div class="zi-card"><h4>Coefficient outside the power</h4><p class="zi-eq">3x⁰ = 3 × 1 = 3</p><p>Only x has index zero, where x ≠ 0.</p></div><div class="zi-card"><h4>Whole bracket raised to zero</h4><p class="zi-eq">(3x)⁰ = 1</p><p>The whole bracket is the base. Assume x ≠ 0 so 3x ≠ 0.</p></div></div>
<h3>Use zero indices alongside other index laws</h3>
<p class="zi-eq">a⁴ × a⁰ = a<sup>4 + 0</sup> = a⁴</p><p>When a ≠ 0, a⁰ = 1, so this agrees with a⁴ × 1 = a⁴.</p>
<p class="zi-eq"><span class="zi-frac" role="math"><span class="zi-num">p⁷</span><span class="zi-den">pⁿ</span></span> = 1</p><p>If this identity holds for all non-zero values of p, match the indices: p<sup>7 − n</sup> = p⁰, so 7 − n = 0 and n = 7.</p>
<h3>Practise zero indices</h3>
<div class="zi-builder"><div class="zi-controls"><label for="zi-mode" class="zi-field">Question type<select id="zi-mode"><option value="evaluate">Evaluate numerical powers</option><option value="simplify">Simplify algebraic expressions</option><option value="missing">Find missing indices</option><option value="mixed">Mixed practice</option></select></label><button class="zi-btn secondary" id="zi-reset" type="button">Reset practice</button></div>
<div class="zi-recall"><p id="zi-round" class="zi-small">Question 1</p><p id="zi-question" class="zi-question" aria-live="polite"></p>
<form id="zi-form" novalidate><div class="zi-controls"><label class="zi-field" for="zi-answer"><span id="zi-answer-label">Answer</span><input type="text" id="zi-answer" maxlength="32" autocomplete="off"></label><button class="zi-btn" id="zi-check" type="submit">Check answer</button></div><p class="zi-small" id="zi-hint">Enter a whole number.</p></form>
<p class="zi-feedback" id="zi-feedback" role="status"></p><div class="zi-controls"><button class="zi-btn secondary" id="zi-reveal" type="button">Reveal answer</button><button class="zi-btn" id="zi-next" type="button" disabled>Next question</button></div><p id="zi-score" class="zi-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="zi-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can retry before moving on.</p></div>
<noscript><p>JavaScript is required for the interactive descending-power explorer and practice trainer. The static diagrams and explanations above remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> assuming a zero power is zero, confusing a zero base with a zero index, ignoring brackets or applying the zero-index law to 0⁰.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the division law for powers with the same non-zero base.</p></div>
</div>
<script>
(function(){
'use strict';
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',superNum=n=>String(n).split('').map(c=>digits[Number(c)]).join('');
const signed=n=>String(n).replace('-','−');
const bases={
 '2':{n:2n,d:1n},'3':{n:3n,d:1n},'5':{n:5n,d:1n},'10':{n:10n,d:1n},
 '-2':{n:-2n,d:1n},'-3':{n:-3n,d:1n},'1':{n:1n,d:1n},'-1':{n:-1n,d:1n},
 'half':{n:1n,d:2n},'threehalves':{n:3n,d:2n},'0':{n:0n,d:1n}
};
function rationalPower(b,e){if(b.n===0n&&e===0)return null;return {n:String(b.n**BigInt(e)),d:String(b.d**BigInt(e))};}
function ladderModel(key,start,steps){
 if(!Object.hasOwn(bases,key)||!Number.isInteger(start)||start<1||start>5||!Number.isInteger(steps)||steps<0||steps>start)throw Error('Choose a base and a starting index from 1 to 5.');
 const b=bases[key],blocked=b.n===0n;if(blocked&&steps!==0)throw Error('Division by zero is undefined.');
 const rows=Array.from({length:start+1},(_,i)=>{const exponent=start-i;return {exponent,value:rationalPower(b,exponent),revealed:i<=steps||(blocked&&exponent>0),active:i===steps,zero:exponent===0};});
 return {key,base:{n:String(b.n),d:String(b.d)},start,steps,blocked,current:start-steps,complete:!blocked&&steps===start,rows};
}
function questions(mode){
 if(!['evaluate','simplify','missing','mixed'].includes(mode))throw Error('Choose a practice mode.');
 const qs=[];
 if(mode==='evaluate'||mode==='mixed'){
  const cases=[['2⁰',1,'2 is non-zero, so 2⁰ = 1.'],['15⁰',1,'15 is non-zero, so 15⁰ = 1.'],['100⁰',1,'100 is non-zero, so 100⁰ = 1.'],['(−7)⁰',1,'The entire non-zero negative base is in brackets. Its zero power is 1.'],['(−1)⁰',1,'−1 is non-zero, so (−1)⁰ = 1.'],['0.5⁰',1,'0.5 is non-zero. Its zero power is 1.'],['(−0.4)⁰',1,'−0.4 is non-zero, so (−0.4)⁰ = 1.'],['0⁵',0,'There are five factors of zero, so the result is zero. The index is not zero.'],['0³',0,'The base is zero and the index is positive. The product is zero.'],['−3⁰',-1,'Without brackets, the minus sign is outside the power: −(3⁰) = −1.'],['(−3)⁰',1,'The brackets include the minus sign in the base, so the value is 1.'],['9⁰ + 4',5,'9⁰ = 1, then 1 + 4 = 5.'],['8 × 10⁰',8,'10⁰ = 1, so 8 × 1 = 8.'],['7⁰ + 3⁰',2,'Both non-zero bases have zero powers equal to 1. 1 + 1 = 2.'],['6⁰ − 2⁰',0,'1 − 1 = 0.']];
  for(let i=0;i<cases.length;i++){const [p,a,x]=cases[i];qs.push({id:'e'+i,type:'number',prompt:'Calculate '+p+'.',answer:String(a),explain:x});}
 }
 if(mode==='simplify'||mode==='mixed'){
  const variables=['x','a','p','y','b'];
  for(let i=0;i<variables.length;i++){
   const v=variables[i],c=i+3,k=i+2;
   qs.push({id:'s'+i,type:'number',prompt:'Simplify '+c+v+'⁰, where '+v+' ≠ 0.',answer:String(c),explain:v+'⁰ = 1, so '+c+' × 1 = '+c+'.'});
   qs.push({id:'p'+i,type:'power',base:v,coefficient:1,exponent:k,prompt:'Simplify '+v+'⁰ × '+v+superNum(k)+', where '+v+' ≠ 0.',answer:v+'^'+k,display:v+superNum(k),explain:v+'⁰ = 1, so 1 × '+v+superNum(k)+' = '+v+superNum(k)+'.'});
   qs.push({id:'b'+i,type:'number',prompt:'Simplify ('+c+v+')⁰, where '+v+' ≠ 0.',answer:'1',explain:'The entire bracket is a non-zero base, so its zero power is 1.'});
  }
 }
 if(mode==='missing'||mode==='mixed'){
  for(const [i,b,k] of [[0,'2',4],[1,'3',5],[2,'5',6],[3,'10',3],[4,'7',2],[5,'a',7],[6,'x',8],[7,'p',9]]){
   const cond=/^[a-z]$/.test(b)?', where '+b+' ≠ 0 and the equality holds for all such values':'';
   qs.push({id:'m'+i,type:'number',prompt:'Find n: '+b+superNum(k)+' ÷ '+b+'ⁿ = 1'+cond+'.',answer:String(k),explain:'The numerator and denominator powers must have equal indices for this identity. '+k+' − n = 0, so n = '+k+'.'});
  }
  for(const [i,b] of [[0,'2'],[1,'3'],[2,'5'],[3,'10']])qs.push({id:'z'+i,type:'number',prompt:'Find the whole-number index n: '+b+'ⁿ = 1.',answer:'0',explain:b+'⁰ = 1 because the base is non-zero.'});
 }
 return qs;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function parseNumber(s){s=String(s).trim().replace(/−/g,'-');return /^[+-]?\d+(?:\.0+)?$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):null;}
function parseMonomial(s){
 s=String(s).trim().replace(/\s+/g,'').replace(/[×·∙]/g,'*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,x=>'^'+Array.from(x,c=>digits.indexOf(c)).join(''));
 const m=s.match(/^\+?(?:(\d+)(?:\*)?)?([a-zA-Z])(?:\^(?:\((\d+)\)|(\d+)))?$/);
 if(!m)return null;const coefficient=Number(m[1]||1),exponent=Number(m[3]||m[4]||1);if(!Number.isSafeInteger(coefficient)||!Number.isSafeInteger(exponent))return null;
 return {base:m[2],coefficient,exponent};
}
function grade(q,raw){
 if(!String(raw).trim())return {status:'empty',message:'Enter an answer first.'};
 if(q.type==='number'){
  const n=parseNumber(raw);if(n===null)return {status:'empty',message:'Enter a whole-number answer.'};
  return n===Number(q.answer)?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Check which quantity has index zero. A non-zero base to the power zero is 1.'};
 }
 const m=parseMonomial(raw);if(!m)return {status:'retry',message:'Write the simplified power using ^ for an index, for example x^4.'};
 if(m.base===q.base&&m.coefficient===q.coefficient&&m.exponent===q.exponent)return {status:'correct',message:'Correct. '+q.explain};
 return {status:'retry',message:'Not quite. Replace the zero power with 1 and simplify what remains.'};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={ladderModel,questions,shuffle,parseNumber,parseMonomial,grade,scoreAttempt,superNum};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function fraction(top,bottom){
 const f=el('span','zi-frac'),n=el('span','zi-num'),d=el('span','zi-den');n.append(top);d.append(bottom);f.append(n,d);f.setAttribute('role','math');return f;
}
function rational(q){return q.d==='1'?el('span','',signed(q.n)):fraction(el('span','',signed(q.n)),el('span','',q.d));}
function baseNode(q){const wrap=el('span','zi-power-inline');if(q.n.startsWith('-')||q.d!=='1')wrap.append(el('span','zi-parenthesis','('),rational(q),el('span','zi-parenthesis',')'));else wrap.append(rational(q));return wrap;}
function power(q,e){const b=baseNode(q);b.append(el('sup','',e));return b;}
function setup(){
 const by=id=>document.getElementById('zi-'+id),base=by('base');if(!base)return;
 const start=by('start'),ladder=by('ladder'),step=by('step'),undo=by('undo'),all=by('all'),resetLadder=by('reset-ladder'),status=by('status'),proof=by('proof'),proofNote=by('proof-note');
 let steps=0;
 function model(){return ladderModel(base.value,Number(start.value),steps);}
 function render(){
  const m=model();ladder.replaceChildren();
  m.rows.forEach((r,i)=>{
   if(i){
    const arrow=el('div','zi-down'+(m.blocked?' blocked':r.revealed?' revealed':''));arrow.append(el('span','','↓'));
    if(m.blocked)arrow.append(el('span','','Cannot divide by 0'));else arrow.append(el('span','','÷'),baseNode(m.base));ladder.append(arrow);
   }
   const row=el('div','zi-rung'+(r.zero?' zero':'')+(r.active?' active':'')+(!r.revealed?' unrevealed':'')+(m.blocked&&r.zero?' zi-rung-long':''));
   const lhs=el('div','zi-rung-power');lhs.append(power(m.base,r.exponent));const eq=el('span','',m.blocked&&r.zero?'—':'='),rhs=el('div','zi-rung-value');
   if(m.blocked&&r.zero)rhs.textContent='Not defined by this rule';else if(r.revealed)rhs.append(rational(r.value));else rhs.textContent='?';
   row.append(lhs,eq,rhs);ladder.append(row);
  });
  step.disabled=all.disabled=m.blocked||m.complete;undo.disabled=resetLadder.disabled=steps===0;
  status.textContent=m.blocked?'Positive powers of 0 are 0. The pattern cannot use division by 0, so it cannot establish a value for 0⁰.':m.complete?'The index is now zero. The value is 1, even for a negative or fractional non-zero base.':'The current index is '+m.current+'. Divide the current value by the base to move down to index '+(m.current-1)+'.';
  proof.replaceChildren();
  const quotient=fraction(power(m.base,m.start),power(m.base,m.start));proof.append(quotient,el('span','','='));
  if(m.blocked){proof.append(el('span','','undefined'));proofNote.textContent='The numerator and denominator are both 0. A zero denominator is not allowed, so the zero-index proof does not apply.';}
  else{proof.append(power(m.base,0),el('span','','='),el('span','','1'));proofNote.textContent='The same non-zero value divided by itself is 1. The index law also gives '+m.start+' − '+m.start+' = 0.';}
 }
 function change(){steps=0;render();}
 base.addEventListener('change',change);start.addEventListener('change',change);
 step.addEventListener('click',()=>{const m=model();if(!m.blocked&&steps<m.start){steps++;render();}});
 all.addEventListener('click',()=>{const m=model();if(!m.blocked){steps=m.start;render();}});
 undo.addEventListener('click',()=>{if(steps>0){steps--;render();}});resetLadder.addEventListener('click',change);
 const mode=by('mode'),question=by('question'),form=by('form'),answer=by('answer'),answerLabel=by('answer-label'),hint=by('hint'),check=by('check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),score=by('score'),progress=by('round'),feedback=by('feedback');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 let pool=[],q=null,index=0,attempted=false,finished=false,stats={attempted:0,correct:0};
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [answer,check,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;attempted=false;finished=false;answer.value='';answerLabel.textContent=q.type==='number'?'Answer':'Simplified expression';hint.textContent=q.type==='number'?'Enter a whole number.':'Use ^ to type indices, for example x^4.';say(feedback,'');next.disabled=true;updateScore();}
 function startPractice(){pool=shuffle(questions(mode.value));index=0;stats={attempted:0,correct:0};loadQuestion();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,answer.value);say(feedback,g.message,g.status==='empty'?'retry':g.status);if(g.status==='empty')return;stats=scoreAttempt(stats,attempted,g.status==='correct');attempted=true;next.disabled=false;updateScore();if(g.status==='correct'){finished=true;freeze(true);}});
 answer.addEventListener('input',()=>{if(!finished)say(feedback,'');});
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);answer.value=q.answer.replace('-','−');say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',startPractice);reset.addEventListener('click',startPractice);render();startPractice();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
