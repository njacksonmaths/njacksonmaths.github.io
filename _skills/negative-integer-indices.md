---
layout: skill
title: Negative Integer Indices
skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-integer-indices
objective: Interpret a negative whole-number index as a reciprocal, and rewrite and evaluate powers using positive indices.
hero:
  left: 2⁻³
  right: 1 ÷ 8
  caption: A negative index tells us to take a reciprocal.
video_id: ''
video_title: Negative integer indices
video_plan:
- Recall the division law and the meaning of a zero index.
- 'Extend a descending powers table beyond zero: each step divides by the base.'
- Use the identity x⁻ⁿ = 1 divided by xⁿ for non-zero x and positive whole-number n.
- Evaluate negative powers of positive numbers, negative numbers and fractions.
- Rewrite expressions with negative indices using positive indices only; remember that the whole base matters.
- 'Address common errors: making the value negative, multiplying by a negative index, and overlooking brackets.'
examples:
- heading: Evaluate a negative integer index
  prompt: Calculate 3⁻².
  steps:
  - A negative index means take the reciprocal of the corresponding positive power.
  - 3⁻² = 1 ÷ 3².
  - Evaluate 3² = 9.
  answer: 1 ÷ 9
  note: A negative index alone does not make the answer negative.
- heading: Use a negative base
  prompt: Calculate (−2)⁻³.
  steps:
  - 'First take the reciprocal: 1 ÷ (−2)³.'
  - The whole base is −2. An odd power gives −8.
  - Write the negative sign outside the fraction.
  answer: −(1 ÷ 8)
  note: The sign comes from the base and the odd power, not from the negative index.
- heading: Raise a fraction to a negative power
  prompt: Calculate (2 ÷ 3)⁻².
  steps:
  - 'Take the reciprocal of the base: 3 ÷ 2.'
  - 'Square both parts: (3 ÷ 2)² = 9 ÷ 4.'
  - The fraction is in simplest form.
  answer: 9 ÷ 4
  note: Invert the entire base, then raise it to the corresponding positive power.
- heading: Rewrite an algebraic expression
  prompt: Write 5x⁻³ using positive indices only, where x ≠ 0.
  steps:
  - The negative index belongs to x, not to the coefficient 5.
  - x⁻³ = 1 ÷ x³.
  - Multiply the reciprocal by 5.
  answer: 5 ÷ x³
  note: Do not put the 5 in the denominator unless it is part of the base raised to the negative index.
diagnostic:
- prompt: Calculate 4⁻².
  options:
  - text: −16
    correct: false
    feedback: A negative index does not make a positive base negative.
  - text: 1 ÷ 8
    correct: false
    feedback: Square 4, rather than multiply it by 2.
  - text: 1 ÷ 16
    correct: true
    feedback: Correct. Take the reciprocal of 4² = 16.
  - text: '16'
    correct: false
    feedback: This is the value of 4², not 4⁻².
- prompt: Which expression equals (2 ÷ 5)⁻²?
  options:
  - text: 4 ÷ 25
    correct: false
    feedback: This is the positive second power of the original fraction.
  - text: 25 ÷ 4
    correct: true
    feedback: Correct. Invert the fraction, then square both parts.
  - text: 5 ÷ 2
    correct: false
    feedback: You have inverted the fraction, but not squared it.
  - text: −4 ÷ 25
    correct: false
    feedback: A negative index means a reciprocal, not a negative value.
- prompt: Which expression equals 3x⁻², where x ≠ 0?
  options:
  - text: 3 ÷ x²
    correct: true
    feedback: Correct. Only x has the negative index.
  - text: 1 ÷ (9x²)
    correct: false
    feedback: This would be (3x)⁻².
  - text: −3x²
    correct: false
    feedback: A negative index does not introduce a minus sign.
  - text: 1 ÷ (3x²)
    correct: false
    feedback: The coefficient 3 is not raised to a negative index.
practice:
- heading: Evaluate negative powers of whole numbers
  items:
  - prompt: Calculate 2⁻⁴. Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/16
    required_form: simplest_form
    solution: 2⁴ = 16, so 2⁻⁴ = 1 ÷ 16.
  - prompt: Calculate 5⁻³. Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/125
    required_form: simplest_form
    solution: 5³ = 125, so 5⁻³ = 1 ÷ 125.
  - prompt: Calculate 10⁻². Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/100
    required_form: simplest_form
    solution: 10² = 100, so 10⁻² = 1 ÷ 100.
  - prompt: Calculate (−3)⁻³. Give a fraction in simplest form.
    answer_type: fraction
    answer: -1/27
    required_form: simplest_form
    solution: (−3)³ = −27, so the result is −(1 ÷ 27).
- heading: Work with negative and fractional bases
  items:
  - prompt: Calculate (−4)⁻². Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/16
    required_form: simplest_form
    solution: (−4)² = 16. Taking the reciprocal gives 1 ÷ 16.
  - prompt: Calculate (1 ÷ 5)⁻².
    answer_type: number
    answer: '25'
    solution: 'Invert the base to get 5, then square: 5² = 25.'
  - prompt: Calculate (2 ÷ 3)⁻³. Give a fraction in simplest form.
    answer_type: fraction
    answer: 27/8
    required_form: simplest_form
    solution: 'Invert the base and cube: (3 ÷ 2)³ = 27 ÷ 8.'
  - prompt: Calculate (3 ÷ 7)⁻². Give a fraction in simplest form.
    answer_type: fraction
    answer: 49/9
    required_form: simplest_form
    solution: 'Invert the base and square: (7 ÷ 3)² = 49 ÷ 9.'
- heading: Rewrite algebraic expressions without negative indices
  items:
  - prompt: Rewrite y⁻⁵, where y ≠ 0. Give the simplified numerator and denominator, using only positive indices.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: number
      answer: '1'
    - label: Denominator
      answer_type: algebra
      answer: y^5
      variables:
      - y
      required_form: simplified
    solution: y⁻⁵ = 1 ÷ y⁵.
  - prompt: Rewrite 4a⁻³, where a ≠ 0. Give the simplified numerator and denominator, using only positive indices.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: number
      answer: '4'
    - label: Denominator
      answer_type: algebra
      answer: a^3
      variables:
      - a
      required_form: simplified
    solution: 'Only a has a negative index: 4a⁻³ = 4 ÷ a³.'
  - prompt: Rewrite (2x)⁻³, where x ≠ 0. Give the simplified numerator and denominator, using only positive indices.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: number
      answer: '1'
    - label: Denominator
      answer_type: algebra
      answer: 8x^3
      variables:
      - x
      required_form: simplified
    solution: Take the reciprocal of the whole cubed bracket. (2x)³ = 8x³, so (2x)⁻³ = 1 ÷ (8x³).
  - prompt: Rewrite 3p⁻²q⁴, where p ≠ 0. Give the simplified numerator and denominator, using only positive indices.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: algebra
      answer: 3q^4
      variables:
      - q
      required_form: simplified
    - label: Denominator
      answer_type: algebra
      answer: p^2
      variables:
      - p
      required_form: simplified
    solution: 'Only p has a negative index. The other factors stay in the numerator: (3q⁴) ÷ p².'
challenge:
  prompt: Two students write 2⁻ᵐ = 1 ÷ 64 and (1 ÷ 4)⁻ⁿ = 64, where m and n are positive whole numbers. Find m and n. Then evaluate 2⁻ᵐ × (1 ÷ 4)⁻ⁿ. Finally give the positive integer k for which (2 ÷ 3)⁻ᵏ = 81 ÷ 16.
  answer_type: multi_part
  parts:
  - label: m
    answer_type: number
    answer: '6'
  - label: n
    answer_type: number
    answer: '3'
  - label: Product
    answer_type: number
    answer: '1'
  - label: k
    answer_type: number
    answer: '4'
  solution: Since 2⁶ = 64, m = 6. Inverting the base of the second power gives 4ⁿ = 64, so n = 3. The product is (1 ÷ 64) × 64 = 1. Finally, (2 ÷ 3)⁻ᵏ = (3 ÷ 2)ᵏ. Since 3⁴ = 81 and 2⁴ = 16, k = 4.
related:
- kind: Prerequisite
  title: Dividing Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
  description: Subtract the index in the denominator from the index in the numerator.
- kind: Prerequisite
  title: Zero Indices
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--zero-indices
  description: Extend the sequence of powers through zero.
- kind: Related skill
  title: Negative Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-fractional-indices
  description: Combine reciprocals and roots.
- kind: Related skill
  title: Converting Small Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-small-numbers-to-standard-form
  description: Express small positive quantities with negative powers of ten.
- kind: Related skill
  title: Plotting Exponential Decay Graphs
  skill_id: skill-algebra--non-linear-graphs--exponential-graphs--plotting-exponential-decay-graphs
  description: Explore powers of bases between zero and one.
- kind: Next skill
  title: Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--unit-fractional-indices
  description: Use roots to interpret unit fractional indices.
---
<style>
.ni-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.ni-card h4,.ni-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ni-small{font-size:.88rem;color:#526877}
.ni-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.ni-eq sup,.ni-law sup{font-size:.68em;vertical-align:super}
.ni-law{font-size:clamp(1.3rem,4vw,1.9rem);font-weight:800;color:#075d55;text-align:center;padding:12px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;margin:12px 0;line-height:1.6}
.ni-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.ni-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ni-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ni-field select,.ni-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ni-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ni-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ni-btn:disabled{opacity:.5;cursor:not-allowed}
.ni-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ni-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.ni-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.ni-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.ni-slider{width:100%;accent-color:#08786f;min-height:32px}
.ni-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:700;color:#23445e}
.ni-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.ni-combine{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}
.ni-group{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;flex:1 1 150px;padding:10px;min-width:0}
.ni-group.second{background:#fff8e9;border-color:#e6c58a}
.ni-group h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.ni-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.3;min-height:40px}
.ni-factor{display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:35px;border:1px solid #137e74;border-radius:5px;background:#b6e2d8;color:#123e3a;font-weight:800;padding:3px 8px;font-size:1.15rem;box-sizing:border-box}
.ni-factor.second{background:#ffdb9a;color:#734a13;border-color:#a85f12}
.ni-times{font-weight:800;color:#526877;font-size:1.1rem}
.ni-operator{font-weight:900;font-size:1.5rem;color:#23445e}
.ni-merged{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:12px;margin:9px 0}
.ni-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.ni-swatch{display:inline-block;width:14px;height:14px;background:#b6e2d8;border:1px solid #137e74;border-radius:3px;margin-right:5px;vertical-align:middle}
.ni-swatch.second{background:#ffdb9a;border-color:#a85f12}
.ni-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.ni-metric{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center;min-width:0}
.ni-metric span{display:block;font-size:.8rem;font-weight:700;color:#526877}
.ni-metric strong{display:block;color:#075d55;font-size:1.3rem;overflow-wrap:anywhere}
.ni-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.ni-caution{background:#f9f4e9;border:1px solid #e4c48a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.ni-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.ni-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.55;overflow-wrap:anywhere}
.ni-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ni-feedback[data-state=correct]{color:#075d55}.ni-feedback[data-state=retry]{color:#a63b25}
.ni-merged[hidden],.ni-good[hidden],.ni-small[hidden]{display:none!important}
@media(max-width:680px){.ni-layout{grid-template-columns:1fr}.ni-combine{gap:6px}.ni-operator{flex:0 0 auto}.ni-group{flex-basis:120px}}
@media(max-width:480px){.ni-builder,.ni-card{padding:10px}.ni-btn{font-size:.87rem}.ni-factor{min-width:28px;padding:3px 6px}.ni-metrics{gap:4px}.ni-metric{padding:8px 4px}}
@media print{.ni-controls,.ni-slider,.ni-inline-check,.ni-feedback{display:none!important}}
</style>
<style>
.ni-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:9px;margin:10px 0}
.ni-repeat-group{border:1px solid #a8d7ce;border-radius:9px;background:#f3faf8;padding:10px;min-width:0}
.ni-repeat-group.second{background:#fff8e9;border-color:#e6c58a}
.ni-repeat-group h4{font-size:.83rem;margin:0 0 6px;color:#23445e;display:flex;justify-content:space-between;gap:5px;align-items:baseline}
.ni-repeat-group h4 strong{font-size:1rem;color:#075d55}
.ni-repeat-group.second h4 strong{color:#734a13}
.ni-repeat-group .ni-factor-row{min-height:36px}
.ni-repeat-group .ni-factor{min-width:28px;min-height:31px;padding:3px 6px}
.ni-expansion{word-break:normal;overflow-wrap:anywhere;font-size:clamp(1rem,3vw,1.35rem);font-weight:750;color:#23445e;margin:8px 0}
.ni-result-box{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:10px;margin:10px 0}
.ni-result-box[hidden]{display:none!important}
.ni-native{font-size:1.1em;vertical-align:middle}
.ni-numeric-value{overflow-wrap:anywhere}
</style>
<style>
.ni-frac{display:inline-grid;grid-template-rows:auto auto;align-items:center;justify-items:stretch;vertical-align:middle;text-align:center;line-height:1.28;min-width:1.5em;padding:0 .12em;unicode-bidi:isolate}
.ni-frac>.ni-num{padding:0 .18em .12em;border-bottom:2px solid currentColor}
.ni-frac>.ni-den{padding:.12em .18em 0}
.ni-power{display:inline-flex;align-items:flex-start;justify-content:center;gap:0;white-space:nowrap;vertical-align:middle}
.ni-power sup{font-size:.67em;line-height:1;vertical-align:super;padding-left:1px;margin-top:-.06em}
.ni-power .ni-paren{align-self:center;font-weight:500;font-size:1.15em}
.ni-power .ni-frac{font-size:.94em}
.ni-copy-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:8px;margin:10px 0;}
.ni-copy{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:10px;min-width:0;text-align:center}
.ni-copy-label{color:#526877;font-size:.8rem;font-weight:750;margin-bottom:6px}
.ni-product-copy{display:flex;justify-content:center;align-items:center;gap:5px;min-height:50px;flex-wrap:wrap}
.ni-quotient-copy{display:inline-grid;justify-items:stretch;text-align:center;gap:0;min-width:65px}
.ni-quotient-copy>.ni-num{border-bottom:2px solid #23445e;padding:5px}
.ni-quotient-copy>.ni-den{padding:5px}
.ni-regroup{background:#f7fafb;border:1px solid #d5e0e8;border-radius:9px;padding:10px;margin-top:10px}
.ni-regroup-frac{display:grid;grid-template-rows:auto auto;align-items:center}
.ni-regroup-frac .ni-factor-row{justify-content:center;padding:7px 4px}
.ni-regroup-frac .ni-factor-row:first-child{border-bottom:2px solid #23445e}
.ni-equation{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.06rem,3vw,1.5rem);font-weight:800;color:#075d55;line-height:1.55}
.ni-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.ni-hidden[hidden],.ni-regroup[hidden],.ni-key[hidden],.ni-numeric-value[hidden]{display:none!important}
.ni-field input{min-width:0}
.ni-type-fraction{display:grid;grid-template-rows:auto auto;gap:5px;max-width:300px;flex:1 1 180px}
.ni-type-fraction .ni-field:first-child{padding-bottom:8px;border-bottom:2px solid #23445e}
@media(max-width:440px){.ni-copy-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ni-copy{padding:6px}.ni-factor{min-width:26px}.ni-equation{padding:8px}}
</style>
<style>
.ni-law-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px;margin:12px 0}
.ni-law-grid .ni-card{padding:12px}
.ni-law-grid .ni-eq{margin:8px 0}
.ni-step-display{display:flex;flex-direction:column;align-items:center;gap:8px;background:white;border:1px solid #cadce2;border-radius:10px;padding:14px;text-align:center;margin:10px 0}
.ni-focus{padding:10px 16px;background:#fff4d9;border:1px solid #d6a954;border-radius:8px;max-width:100%;text-align:center}
.ni-focus .ni-eq{color:#734a13;margin:4px 0}
.ni-history{list-style:none;padding:0;margin:10px 0;display:grid;gap:7px}
.ni-history li{padding:10px;border-left:3px solid #08786f;background:#f7fafb;border-radius:0 7px 7px 0;display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between}
.ni-history .ni-eq{margin:0}
.ni-history small{color:#526877;flex:1 1 120px}
.ni-complete{color:#075d55;font-weight:800}
.ni-step-display [hidden],.ni-builder [hidden]{display:none!important}
.ni-math-row{display:inline-flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:.2em;vertical-align:middle}
.ni-question{text-align:center;margin:12px 0}
.ni-steps{display:grid;gap:8px;margin:12px 0}
.ni-steps .ni-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:12px}
.ni-steps .ni-eq{margin:0;text-align:center}
@media(max-width:540px){.ni-steps .ni-card{grid-template-columns:1fr;gap:5px}.ni-step-display{padding:9px}}
</style><style>
.ni-sequence{width:100%;border:1px solid #c6dce0;border-radius:10px;background:white;overflow:hidden;border-collapse:separate;border-spacing:0;margin:12px 0}
.ni-sequence th,.ni-sequence td{padding:8px 10px;border-bottom:1px solid #e0e8ec;text-align:center;vertical-align:middle}
.ni-sequence th{font-weight:750;color:#23445e;background:#e9f1f4;font-size:.88rem}
.ni-sequence tbody tr:last-child td{border-bottom:0}
.ni-sequence td:first-child{font-weight:750;color:#526877;width:17%}
.ni-sequence td:nth-child(2),.ni-sequence td:nth-child(3){font-weight:750;color:#23445e;font-size:1.12rem}
.ni-sequence tr.ni-selected td{background:#d5f0e8;color:#075d55;border-top:2px solid #08786f;border-bottom:2px solid #08786f}
.ni-sequence tr.ni-selected td:first-child{border-left:2px solid #08786f}
.ni-sequence tr.ni-selected td:last-child{border-right:2px solid #08786f}
.ni-sequence tr.ni-zero:not(.ni-selected) td{background:#fff8e9}
.ni-answer-fraction{display:grid;grid-template-rows:auto auto;gap:5px;max-width:245px;flex:1 1 180px}
.ni-answer-fraction label:first-child{padding-bottom:8px;border-bottom:2px solid #23445e}
.ni-equation span{max-width:100%}
.ni-reciprocal-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.ni-rulebox{text-align:center;border:1px solid #b9dbd2;border-radius:10px;background:#e4f4ef;padding:14px;margin:12px 0}
.ni-rulebox h4{margin-bottom:6px}
.ni-rulebox .ni-eq{margin:6px 0}
.ni-reciprocal-layout .ni-card p{margin:8px 0}
.ni-steps .ni-card .ni-eq{min-width:0}
.ni-power sup{margin-top:-.03em}
@media(max-width:540px){.ni-sequence th,.ni-sequence td{padding:6px}.ni-reciprocal-layout{grid-template-columns:1fr}.ni-sequence td:nth-child(2),.ni-sequence td:nth-child(3){font-size:1rem}}
</style>
<div class="knowledge-text">
<h3>Continue the pattern of powers</h3>
<p>When the index decreases by one, divide by the base. Start with familiar powers of 2, pass through 2⁰ = 1, then keep dividing by 2.</p>
<div class="ni-builder">
<h4>Interactive reciprocal explorer</h4>
<p>Choose a non-zero base and move the index slider. Follow the powers down the table and compare each negative power with its positive counterpart.</p>
<div class="ni-controls"><label for="ni-base" class="ni-field">Base<select id="ni-base"><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="10">10</option><option value="-2">−2</option><option value="-3">−3</option><option value="1/2">½</option><option value="2/3">⅔</option></select></label></div>
<label class="ni-slider-label" for="ni-index">Selected index <strong id="ni-index-value">−3</strong></label><input class="ni-slider" type="range" min="-4" max="3" step="1" value="-3" id="ni-index"><div class="ni-slider-end"><span>−4</span><span>3</span></div>
<p class="ni-small" id="ni-pattern">Each step down: divide by 2.</p>
<table class="ni-sequence"><thead><tr><th scope="col">Index</th><th scope="col">Power</th><th scope="col">Exact value</th></tr></thead><tbody id="ni-table">
<tr><td>3</td><td>2³</td><td>8</td></tr><tr><td>2</td><td>2²</td><td>4</td></tr><tr><td>1</td><td>2¹</td><td>2</td></tr><tr class="ni-zero"><td>0</td><td>2⁰</td><td>1</td></tr><tr><td>−1</td><td>2⁻¹</td><td><span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">2</span></span></td></tr><tr><td>−2</td><td>2⁻²</td><td><span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">4</span></span></td></tr><tr class="ni-selected"><td>−3</td><td>2⁻³</td><td><span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">8</span></span></td></tr><tr><td>−4</td><td>2⁻⁴</td><td><span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">16</span></span></td></tr></tbody></table>
<div class="ni-equation" id="ni-equation" aria-live="polite">2⁻³ = <span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">2³</span></span> = <span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">8</span></span></div><p class="ni-good" id="ni-explanation">2⁻³ is the reciprocal of 2³. Since 2³ = 8, the value is one eighth.</p>
<button type="button" id="ni-reset-model" class="ni-btn secondary">Reset explorer</button>
</div>
<h3>The negative-index law</h3>
<div class="ni-rulebox"><p class="ni-eq">a<sup>−n</sup> = <span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">a<sup>n</sup></span></span></p><p>For a ≠ 0 and any positive whole number n.</p></div>
<p>A reciprocal is the number which multiplies with the original number to give 1. A negative index tells you to take a reciprocal; it does not tell you to make the value negative.</p>
<p class="ni-eq">3<sup>−2</sup> × 3<sup>2</sup> = 3<sup>0</sup> = 1</p>
<p>Zero cannot be raised to a negative index because the corresponding reciprocal would have a zero denominator.</p>
<h3>Identify the whole base</h3>
<div class="ni-reciprocal-layout">
<div class="ni-card"><h4>Negative index, positive base</h4><p class="ni-eq">4⁻² = <span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">4²</span></span> = <span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">16</span></span></p><p>The result is positive.</p></div>
<div class="ni-card"><h4>Negative index, negative base</h4><p class="ni-eq">(−2)⁻³ = −<span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">8</span></span></p><p>The negative sign comes from raising the negative base to an odd power.</p></div>
<div class="ni-card"><h4>Fraction as the base</h4><p class="ni-eq"><span class="ni-power"><span class="ni-paren">(</span><span class="ni-frac" role="math"><span class="ni-num">2</span><span class="ni-den">3</span></span><span class="ni-paren">)</span><sup>−2</sup></span> = <span class="ni-power"><span class="ni-paren">(</span><span class="ni-frac" role="math"><span class="ni-num">3</span><span class="ni-den">2</span></span><span class="ni-paren">)</span><sup>2</sup></span> = <span class="ni-frac" role="math"><span class="ni-num">9</span><span class="ni-den">4</span></span></p><p>Invert the whole fraction, then apply the positive power.</p></div>
<div class="ni-card"><h4>Coefficient outside the power</h4><p class="ni-eq">3x⁻² = <span class="ni-frac" role="math"><span class="ni-num">3</span><span class="ni-den">x²</span></span></p><p>Only the letter x has the negative index. Assume x ≠ 0.</p></div>
<div class="ni-card"><h4>Coefficient inside the base</h4><p class="ni-eq">(3x)⁻² = <span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">9x²</span></span></p><p>The whole bracket has the negative index. Assume x ≠ 0.</p></div>
<div class="ni-card"><h4>Several factors</h4><p class="ni-eq">2a⁻³b² = <span class="ni-frac" role="math"><span class="ni-num">2b²</span><span class="ni-den">a³</span></span></p><p>Rewrite just the negative power as its reciprocal. Assume a ≠ 0.</p></div>
</div>
<h3>Distinguish a negative base from a minus sign outside the power</h3>
<div class="ni-layout"><div class="ni-card"><p class="ni-eq">(−2)⁻² = <span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">4</span></span></p><p>The brackets make −2 the base. An even power gives a positive value.</p></div><div class="ni-card"><p class="ni-eq">−2⁻² = −<span class="ni-frac" role="math"><span class="ni-num">1</span><span class="ni-den">4</span></span></p><p>Without brackets, evaluate 2⁻² first, then apply the minus sign.</p></div></div>
<h3>Practise negative integer indices</h3>
<div class="ni-builder"><div class="ni-controls"><label for="ni-mode" class="ni-field">Question type<select id="ni-mode"><option value="whole">Positive whole-number bases</option><option value="negative">Negative bases</option><option value="fraction">Fractional bases</option><option value="algebra">Algebraic reciprocals</option><option value="mixed">Mixed practice</option></select></label><button id="ni-reset" class="ni-btn secondary" type="button">Reset practice</button></div><div class="ni-recall"><p id="ni-round" class="ni-small">Question 1</p><p id="ni-prompt"></p><div class="ni-question" id="ni-question" aria-live="polite"></div><p class="ni-small" id="ni-condition"></p>
<form id="ni-form" novalidate><div class="ni-controls"><div class="ni-answer-fraction" id="ni-fraction-fields"><label class="ni-field" for="ni-numerator">Numerator<input id="ni-numerator" type="text" maxlength="40" autocomplete="off"></label><label class="ni-field" for="ni-denominator">Denominator<input id="ni-denominator" type="text" maxlength="40" autocomplete="off"></label></div><label class="ni-field" for="ni-integer" id="ni-integer-field" hidden>Answer<input id="ni-integer" type="text" maxlength="30" autocomplete="off"></label><button type="submit" class="ni-btn" id="ni-check">Check answer</button></div></form>
<p class="ni-small">Use ^ for positive indices, for example x^3. Write any minus sign in the numerator.</p><p class="ni-feedback" id="ni-feedback" role="status"></p><div class="ni-controls"><button class="ni-btn secondary" id="ni-reveal" type="button">Reveal answer</button><button class="ni-btn" id="ni-next" type="button" disabled>Next question</button></div><p id="ni-score" class="ni-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="ni-small">Questions are shuffled without repeats within each round. Revealing answers counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the reciprocal explorer and trainer. The worked examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> treating a negative index as a negative value, forgetting to invert the entire base, applying the negative index to a coefficient outside brackets, or using zero as a base.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the division law for matching bases and why a non-zero number raised to power zero equals 1.</p></div>
</div>
<script>
(function(){
'use strict';
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',S=n=>String(n).split('').map(c=>c==='-'?'⁻':digits[Number(c)]).join(''),sign=n=>String(n).replace('-','−');
const F=(top,bottom)=>({kind:'fraction',top,bottom}),R=(...items)=>({kind:'row',items}),P=(base,n,bracket=true)=>({kind:'power',base,n,bracket});
const bases=['2','3','4','5','10','-2','-3','1/2','2/3'];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a;}
function rational(n,d){if(d===0n)throw Error('Zero denominator.');const g=gcd(n,d);return {n:(d<0n?-n:n)/g,d:(d<0n?-d:d)/g};}
function pow(n,d,k){if(n===0n||d===0n||!Number.isInteger(k))throw Error('Use a non-zero rational base and integer index.');const e=BigInt(Math.abs(k));return k<0?rational(d**e,n**e):rational(n**e,d**e);}
function baseVal(s){const [n,d='1']=String(s).split('/');return rational(BigInt(n),BigInt(d));}
function fractionMath(n,d){const neg=n<0n;const nn=neg?-n:n;return d===1n?sign(n):neg?R('−',F(String(nn),String(d))):F(String(nn),String(d));}
function baseMath(n,d){return d===1n?sign(n):fractionMath(n,d);}
function powerMath(n,d,k){if(d===1n&&n>0n)return String(n)+S(k);return P(baseMath(n,d),k,true);}
function model(base,k){
 if(!bases.includes(base)||!Number.isInteger(k)||k<-4||k>3)throw Error('Choose a supported non-zero base and index.');
 const {n,d}=baseVal(base),value=pow(n,d,k),rows=Array.from({length:8},(_,i)=>{const index=3-i;return {index,expr:powerMath(n,d,index),value:pow(n,d,index)};});
 return {base,n,d,k,value,rows,expr:powerMath(n,d,k),positive:k<0?pow(n,d,-k):null,reciprocal:k<0?F('1',powerMath(n,d,-k)):null};
}
function raw(node){if(typeof node==='string')return node;if(node.kind==='fraction')return '(('+raw(node.top)+')/('+raw(node.bottom)+'))';if(node.kind==='power')return '('+raw(node.base)+')^('+node.n+')';return node.items.map(raw).join(' ');}
function mono(c,vs){let s=c===1&&Object.keys(vs).length?'':String(c);for(const v of Object.keys(vs).sort())s+=v+(vs[v]===1?'':'^'+vs[v]);return s||'1';}
const display=s=>sign(s).replace(/\^(\d+)/g,(_,n)=>S(n));
function parseTerm(input){
 const s=String(input).trim().replace(/−/g,'-').replace(/\s+/g,'').replace(/[×·∙]/g,'*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+Array.from(m,c=>digits.indexOf(c)).join(''));
 const m=s.match(/^([+-]?)(\d+)?(.*)$/);if(!m||(!m[2]&&!m[3]))return null;
 const c=Number((m[1]==='-'?'-':'')+(m[2]||'1'));if(!Number.isSafeInteger(c)||c===0)return null;
 let rest=m[3],vs={};if(rest.startsWith('*')){if(!m[2])return null;rest=rest.slice(1);if(!rest)return null;}
 while(rest){const v=rest.match(/^([a-z])(?:\^(?:\((\d+)\)|(\d+)))?/);if(!v)return null;const n=Number(v[2]||v[3]||1);if(Object.hasOwn(vs,v[1])||!Number.isSafeInteger(n)||n<1)return null;vs[v[1]]=n;rest=rest.slice(v[0].length);if(rest.startsWith('*')){rest=rest.slice(1);if(!rest)return null;}}
 return mono(c,vs);
}
const answerValue=v=>v.d===1n?{kind:'integer',answer:String(v.n)}:{kind:'fraction',answer:[String(v.n),String(v.d)]};
function questions(mode){
 const all=[];
 function push(group,expr,answer,reason,domain=''){all.push({id:group+all.length,group,expr,...answer,reason,domain});}
 function numeric(group,n,d,k){
  const v=pow(n,d,-k),pos=pow(n,d,k),expr=powerMath(n,d,-k),positive=pos.d===1n?sign(pos.n):sign(pos.n)+' divided by '+pos.d;
  let reason=group==='fraction'?'Invert the base, then raise the reciprocal to power '+k+'.':'Raise the base to the positive index '+k+' to get '+positive+', then take its reciprocal.';
  push(group,expr,answerValue(v),reason);
 }
 for(const b of [2,3,4,5])for(const k of [1,2,3])numeric('whole',BigInt(b),1n,k);
 for(const b of [-2,-3,-4,-5])for(const k of [1,2,3])numeric('negative',BigInt(b),1n,k);
 for(const [a,b] of [[1,2],[1,3],[2,3],[3,5]])for(const k of [1,2,3])numeric('fraction',BigInt(a),BigInt(b),k);
 for(let i=0;i<12;i++){
  const v=['x','a','p','y'][i%4],w=['y','b','q','z'][i%4],k=2+Math.floor(i/4),c=2+i%3;
  if(i%4===0)push('algebra',v+S(-k),{kind:'fraction',answer:['1',mono(1,{[v]:k})]},'Take the reciprocal of '+v+' to the positive power '+k+'.',v+' ≠ 0');
  else if(i%4===1)push('algebra',c+v+S(-k),{kind:'fraction',answer:[String(c),mono(1,{[v]:k})]},'Only '+v+' has the negative index. The coefficient '+c+' stays in the numerator.',v+' ≠ 0');
  else if(i%4===2)push('algebra',P(c+v,-k),{kind:'fraction',answer:['1',mono(c**k,{[v]:k})]},'The whole bracket is raised to the negative index. Raise '+c+' and '+v+' to '+k+' in the denominator.',v+' ≠ 0');
  else push('algebra',c+v+S(-k)+w+S(2),{kind:'fraction',answer:[mono(c,{[w]:2}),mono(1,{[v]:k})]},'Move only the negative power of '+v+' into the denominator.',v+' ≠ 0');
 }
 return mode==='mixed'?all:all.filter(x=>x.group===mode);
}
function grade(q,answer){
 const a=q.kind==='integer'?[answer]:answer,expected=q.kind==='integer'?[q.answer]:q.answer;
 if(!Array.isArray(a)||a.length!==expected.length||a.some(v=>!String(v).trim()))return {state:'empty',message:q.kind==='integer'?'Enter your answer first.':'Enter both the numerator and denominator.'};
 if(a.every((v,i)=>parseTerm(v)===expected[i]))return {state:'correct',message:'Correct. '+q.reason};
 if(q.kind==='fraction' && q.group!=='algebra' && a.every(v=>/^[+−-]?\d+$/.test(String(v).trim()))){
  const n=BigInt(String(a[0]).trim().replace('−','-')),d=BigInt(String(a[1]).trim().replace('−','-'));if(d!==0n&&n*BigInt(expected[1])===d*BigInt(expected[0]))return {state:'retry',message:'Your fraction has the correct value. Give it in lowest terms, with a positive denominator.'};
 }
 return {state:'retry',message:q.group==='algebra'?'Not quite. Identify the whole base, then write its reciprocal using positive indices.':'Not quite. Invert the base and use the corresponding positive power.'};
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,pow,rational,raw,questions,grade,parseTerm,bases,display,shuffle};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function math(node){
 if(typeof node==='string')return el('span','',node);
 if(node.kind==='fraction'){const f=el('span','ni-frac'),top=el('span','ni-num'),den=el('span','ni-den');top.append(math(node.top));den.append(math(node.bottom));f.append(top,den);f.setAttribute('role','math');f.setAttribute('aria-label',raw(node));return f;}
 if(node.kind==='power'){const p=el('span','ni-power');if(node.bracket)p.append(el('span','ni-paren','('));p.append(math(node.base));if(node.bracket)p.append(el('span','ni-paren',')'));p.append(el('sup','',sign(node.n)));return p;}
 const r=el('span','ni-math-row');node.items.forEach(x=>r.append(math(x)));return r;
}
function setup(){
 const by=id=>document.getElementById('ni-'+id),base=by('base');if(!base)return;
 const idx=by('index'),iv=by('index-value'),pattern=by('pattern'),table=by('table'),eq=by('equation'),ex=by('explanation');
 function render(){
  const m=model(base.value,Number(idx.value));iv.textContent=sign(m.k);idx.setAttribute('aria-valuetext',sign(m.k));
  pattern.replaceChildren(el('span','','Each step down: divide by '),math(baseMath(m.n,m.d)),el('span','','.'));
  table.replaceChildren();m.rows.forEach(row=>{const tr=el('tr',row.index===m.k?'ni-selected':row.index===0?'ni-zero':'');if(row.index===m.k)tr.setAttribute('aria-current','true');const power=el('td'),v=el('td');power.append(math(row.expr));v.append(math(fractionMath(row.value.n,row.value.d)));tr.append(el('td','',sign(row.index)),power,v);table.append(tr);});
  eq.replaceChildren(math(m.expr),el('span','','='));
  if(m.k<0){
   eq.append(math(m.reciprocal),el('span','','='),math(fractionMath(m.value.n,m.value.d)));
   ex.textContent='A negative index gives the reciprocal of the corresponding positive power. '+(m.n<0n?'The sign depends on whether the power is odd or even.':m.d!==1n?'You can also invert the fractional base first, then apply the positive power.':'A positive base still gives a positive value.');
  }else{
   eq.append(math(fractionMath(m.value.n,m.value.d)));
   ex.textContent=m.k===0?'Any non-zero base raised to the power zero equals 1.':'Positive indices tell us how many copies of the base are multiplied together.';
  }
 }
 base.addEventListener('change',render);idx.addEventListener('input',render);by('reset-model').addEventListener('click',()=>{base.value='2';idx.value='-3';render();});render();
 const mode=by('mode'),round=by('round'),prompt=by('prompt'),question=by('question'),condition=by('condition'),form=by('form'),fracFields=by('fraction-fields'),intField=by('integer-field'),num=by('numerator'),den=by('denominator'),integer=by('integer'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(msg,state=''){feedback.textContent=msg;feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){num.disabled=den.disabled=integer.disabled=check.disabled=reveal.disabled=on;}
 function load(){q=pool[i];prompt.textContent=q.group==='algebra'?'Rewrite using positive indices only. Give both parts of the simplified fraction.':q.kind==='integer'?'Calculate the exact whole-number value.':'Calculate the exact value as a fraction in simplest form.';question.replaceChildren(math(q.expr));condition.textContent=q.domain?'Assume '+q.domain+'.':'';fracFields.hidden=q.kind!=='fraction';intField.hidden=q.kind!=='integer';num.value=den.value=integer.value='';attempted=false;finished=false;next.disabled=true;freeze(false);say('');update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};load();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,q.kind==='integer'?integer.value:[num.value,den.value]);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 for(const f of [num,den,integer])f.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;if(q.kind==='integer')integer.value=q.answer;else [num.value,den.value]=q.answer;freeze(true);say('Answer revealed. '+q.reason);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;load();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
