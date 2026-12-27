---
layout: skill
title: Mixed Index Laws
skill_id: skill-number--powers-roots-and-standard-form--index-laws--mixed-index-laws
objective: Select and combine several index laws to simplify an expression, explaining each step.
hero:
  left: ((x²)³ × x⁴) ÷ x³
  right: x⁷
  caption: Raise, multiply, then divide (x ≠ 0).
video_id: ''
video_title: Mixed index laws
video_plan:
- Recall the laws for multiplying and dividing powers, powers of powers, powers of products and quotients, and zero indices.
- Identify the operation and simplify one part of an expression at a time.
- Combine a power of a power with multiplication and division of powers.
- Work separately with numerical coefficients and each matching variable.
- Apply powers of products and quotients and simplify any zero indices. State non-zero base restrictions.
- 'Check common errors: adding rather than multiplying outer indices, dividing coefficients incorrectly, and cancelling unequal bases.'
examples:
- heading: Combine three laws
  prompt: Simplify ((x²)³ × x⁴) ÷ x³, where x ≠ 0.
  steps:
  - 'Raise the power to a power: (x²)³ = x⁶.'
  - 'Multiply powers: x⁶ × x⁴ = x¹⁰.'
  - 'Divide powers: x¹⁰ ÷ x³ = x⁷.'
  answer: x⁷
  note: The operations determine whether to multiply, add or subtract indices.
- heading: Include coefficients
  prompt: Simplify ((2a)³ × a²) ÷ (4a³), where a ≠ 0.
  steps:
  - 'Cube the whole bracket: (2a)³ = 8a³.'
  - 'Multiply the numerator: 8a³ × a² = 8a⁵.'
  - Divide the coefficients, 8 ÷ 4 = 2, and subtract the indices, 5 − 3 = 2.
  answer: 2a²
  note: Treat numerical coefficients and letter powers separately.
- heading: Power of a quotient
  prompt: Simplify (2x ÷ (3y))² × 9y², where y ≠ 0.
  steps:
  - 'Square both parts of the fraction: (4x²) ÷ (9y²).'
  - Multiply by 9y². The factor 9y² cancels the denominator.
  - Only the numerator remains.
  answer: 4x²
  note: Both the numerical coefficient and the letter in the denominator were squared.
- heading: Use a zero index
  prompt: Simplify ((p⁵ × p²) ÷ p⁷) × (3p)², where p ≠ 0.
  steps:
  - 'Combine the numerator: p⁵ × p² = p⁷.'
  - 'Divide the equal powers: p⁷ ÷ p⁷ = p⁰ = 1.'
  - Square every factor in (3p)². Then multiply by 1.
  answer: 9p²
  note: A non-zero base to power zero equals 1, not 0.
diagnostic:
- prompt: Which simplification is correct for x ≠ 0?
  options:
  - text: ((x³)² × x⁴) ÷ x² = x⁷
    correct: false
    feedback: 'Multiply the indices in the first bracket: 3 × 2 = 6.'
  - text: ((x³)² × x⁴) ÷ x² = x⁸
    correct: true
    feedback: Correct. 3 × 2 + 4 − 2 = 8.
  - text: ((x³)² × x⁴) ÷ x² = x¹²
    correct: false
    feedback: Division requires subtraction of indices.
  - text: ((x³)² × x⁴) ÷ x² = x⁵
    correct: false
    feedback: Apply the outer index before multiplying and dividing.
- prompt: Simplify (3a)² × 2a³.
  options:
  - text: 6a⁵
    correct: false
    feedback: Square 3 first, then multiply by 2.
  - text: 18a⁶
    correct: false
    feedback: Add indices when multiplying powers of the same base.
  - text: 18a⁵
    correct: true
    feedback: Correct. 3² × 2 = 18 and 2 + 3 = 5.
  - text: 12a⁵
    correct: false
    feedback: Squaring 3 gives 9, not 6.
- prompt: Simplify ((p⁴ × p³) ÷ p⁷) × 5p², where p ≠ 0.
  options:
  - text: 5p²
    correct: true
    feedback: Correct. The quotient is p⁰ = 1.
  - text: '0'
    correct: false
    feedback: A zero index gives 1 for a non-zero base.
  - text: 5p⁷
    correct: false
    feedback: Combine the powers in the quotient before multiplying.
  - text: 5p⁹
    correct: false
    feedback: Remember to subtract the denominator index.
practice:
- heading: Combine multiplication, division and powers of powers
  items:
  - prompt: Simplify (x⁵ × x³) ÷ x², where x ≠ 0.
    answer_type: algebra
    answer: x^6
    variables: &id001
    - x
    domain_nonzero: *id001
    required_form: simplified
    solution: 'Add 5 + 3 = 8, then subtract 2: x⁸ ÷ x² = x⁶.'
  - prompt: Simplify (a³)² × a.
    answer_type: algebra
    answer: a^7
    variables:
    - a
    domain_nonzero: []
    required_form: simplified
    solution: 'Multiply 3 × 2 = 6, then add 1: a⁶ × a = a⁷.'
  - prompt: Simplify (p²)⁴ ÷ p³, where p ≠ 0.
    answer_type: algebra
    answer: p^5
    variables: &id002
    - p
    domain_nonzero: *id002
    required_form: simplified
    solution: 'Multiply 2 × 4 = 8, then subtract 3: p⁸ ÷ p³ = p⁵.'
  - prompt: Write ((5²)³ × 5⁴) ÷ 5² as a power of 5. Give the index, where x ≠ 0.
    answer_type: number
    answer: '8'
    solution: 2 × 3 + 4 − 2 = 8, so the expression is 5⁸.
- heading: Combine coefficients and powers
  items:
  - prompt: Simplify (2x²)³ ÷ (4x³), where x ≠ 0.
    answer_type: algebra
    answer: 2x^3
    variables: &id003
    - x
    domain_nonzero: *id003
    required_form: simplified
    solution: '(2x²)³ = 8x⁶. Divide 8 by 4 and subtract 3 from 6: 2x³.'
  - prompt: Simplify (3a)² × 2a³.
    answer_type: algebra
    answer: 18a^5
    variables:
    - a
    domain_nonzero: []
    required_form: simplified
    solution: (3a)² = 9a². Then 9 × 2 = 18 and 2 + 3 = 5.
  - prompt: Simplify (4p²)² ÷ (8p³), where p ≠ 0.
    answer_type: algebra
    answer: 2p
    variables: &id004
    - p
    domain_nonzero: *id004
    required_form: simplified
    solution: (4p²)² = 16p⁴. Divide coefficients and subtract indices to get 2p.
  - prompt: Simplify (2a ÷ (3b))² × 9b², where b ≠ 0.
    answer_type: algebra
    answer: 4a^2
    variables:
    - a
    - b
    domain_nonzero:
    - b
    required_form: simplified
    solution: 'Square the fraction: (4a²) ÷ (9b²). Multiplying by 9b² cancels the denominator.'
- heading: Zero indices and several variables
  items:
  - prompt: Simplify (x³ × x²) ÷ x⁵, where x ≠ 0.
    answer_type: number
    answer: '1'
    solution: x³ × x² = x⁵. Dividing x⁵ by x⁵ gives x⁰ = 1.
  - prompt: Simplify (2x)⁰ × x⁴, where x ≠ 0.
    answer_type: algebra
    answer: x^4
    variables: &id005
    - x
    domain_nonzero: *id005
    required_form: simplified
    solution: Since x ≠ 0, (2x)⁰ = 1. Multiply by x⁴.
  - prompt: Simplify (2a²b)³ ÷ (4a³b²), where a ≠ 0, b ≠ 0.
    answer_type: algebra
    answer: 2a^3b
    variables: &id006
    - a
    - b
    domain_nonzero: *id006
    required_form: simplified
    solution: 'Cube the numerator to get 8a⁶b³. Divide coefficients and subtract like-base indices: 2a³b.'
  - prompt: Simplify (3x²y)² ÷ (9xy²), where x ≠ 0, y ≠ 0.
    answer_type: algebra
    answer: x^3
    variables: &id007
    - x
    - y
    domain_nonzero: *id007
    required_form: simplified
    solution: 'Square the numerator: 9x⁴y². The coefficients and y² cancel, leaving x³.'
challenge:
  prompt: For all non-zero x, suppose ((xᵐ)³ × x⁴) ÷ xⁿ = x¹⁷ and xᵐ × xⁿ = x¹¹. Find the positive whole-number values of m and n. Then give the index of x when (xⁿ)² ÷ xᵐ is simplified.
  answer_type: multi_part
  parts:
  - label: m
    answer_type: number
    answer: '6'
  - label: n
    answer_type: number
    answer: '5'
  - label: Final index
    answer_type: number
    answer: '4'
  solution: 'The first identity gives 3m + 4 − n = 17, so 3m − n = 13. The second gives m + n = 11. Add the equations: 4m = 24, so m = 6. Then n = 5. The final index is 2n − m = 10 − 6 = 4.'
related:
- kind: Prerequisite
  title: Dividing Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
  description: Subtract matching indices in a quotient.
- kind: Prerequisite
  title: Powers of Powers
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-powers
  description: Multiply an inner index by the outer index.
- kind: Prerequisite
  title: Zero Indices
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--zero-indices
  description: A non-zero base raised to zero equals 1.
- kind: Prerequisite
  title: Powers of Products and Quotients
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-products-and-quotients
  description: Apply an outer index to every factor.
- kind: Related skill
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Add indices of powers with a common base.
- kind: Related skill
  title: Multiplying and Dividing in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--multiplying-and-dividing-in-standard-form
  description: Use index laws with powers of ten.
- kind: Next skill
  title: Negative Integer Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-integer-indices
  description: Extend index laws to negative whole-number powers.
---
<style>
.mi-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.mi-card h4,.mi-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.mi-small{font-size:.88rem;color:#526877}
.mi-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.mi-eq sup,.mi-law sup{font-size:.68em;vertical-align:super}
.mi-law{font-size:clamp(1.3rem,4vw,1.9rem);font-weight:800;color:#075d55;text-align:center;padding:12px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;margin:12px 0;line-height:1.6}
.mi-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.mi-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.mi-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.mi-field select,.mi-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.mi-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.mi-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.mi-btn:disabled{opacity:.5;cursor:not-allowed}
.mi-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.mi-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.mi-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.mi-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.mi-slider{width:100%;accent-color:#08786f;min-height:32px}
.mi-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:700;color:#23445e}
.mi-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.mi-combine{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}
.mi-group{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;flex:1 1 150px;padding:10px;min-width:0}
.mi-group.second{background:#fff8e9;border-color:#e6c58a}
.mi-group h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.mi-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.3;min-height:40px}
.mi-factor{display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:35px;border:1px solid #137e74;border-radius:5px;background:#b6e2d8;color:#123e3a;font-weight:800;padding:3px 8px;font-size:1.15rem;box-sizing:border-box}
.mi-factor.second{background:#ffdb9a;color:#734a13;border-color:#a85f12}
.mi-times{font-weight:800;color:#526877;font-size:1.1rem}
.mi-operator{font-weight:900;font-size:1.5rem;color:#23445e}
.mi-merged{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:12px;margin:9px 0}
.mi-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.mi-swatch{display:inline-block;width:14px;height:14px;background:#b6e2d8;border:1px solid #137e74;border-radius:3px;margin-right:5px;vertical-align:middle}
.mi-swatch.second{background:#ffdb9a;border-color:#a85f12}
.mi-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.mi-metric{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center;min-width:0}
.mi-metric span{display:block;font-size:.8rem;font-weight:700;color:#526877}
.mi-metric strong{display:block;color:#075d55;font-size:1.3rem;overflow-wrap:anywhere}
.mi-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.mi-caution{background:#f9f4e9;border:1px solid #e4c48a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.mi-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.mi-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.55;overflow-wrap:anywhere}
.mi-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.mi-feedback[data-state=correct]{color:#075d55}.mi-feedback[data-state=retry]{color:#a63b25}
.mi-merged[hidden],.mi-good[hidden],.mi-small[hidden]{display:none!important}
@media(max-width:680px){.mi-layout{grid-template-columns:1fr}.mi-combine{gap:6px}.mi-operator{flex:0 0 auto}.mi-group{flex-basis:120px}}
@media(max-width:480px){.mi-builder,.mi-card{padding:10px}.mi-btn{font-size:.87rem}.mi-factor{min-width:28px;padding:3px 6px}.mi-metrics{gap:4px}.mi-metric{padding:8px 4px}}
@media print{.mi-controls,.mi-slider,.mi-inline-check,.mi-feedback{display:none!important}}
</style>
<style>
.mi-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:9px;margin:10px 0}
.mi-repeat-group{border:1px solid #a8d7ce;border-radius:9px;background:#f3faf8;padding:10px;min-width:0}
.mi-repeat-group.second{background:#fff8e9;border-color:#e6c58a}
.mi-repeat-group h4{font-size:.83rem;margin:0 0 6px;color:#23445e;display:flex;justify-content:space-between;gap:5px;align-items:baseline}
.mi-repeat-group h4 strong{font-size:1rem;color:#075d55}
.mi-repeat-group.second h4 strong{color:#734a13}
.mi-repeat-group .mi-factor-row{min-height:36px}
.mi-repeat-group .mi-factor{min-width:28px;min-height:31px;padding:3px 6px}
.mi-expansion{word-break:normal;overflow-wrap:anywhere;font-size:clamp(1rem,3vw,1.35rem);font-weight:750;color:#23445e;margin:8px 0}
.mi-result-box{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:10px;margin:10px 0}
.mi-result-box[hidden]{display:none!important}
.mi-native{font-size:1.1em;vertical-align:middle}
.mi-numeric-value{overflow-wrap:anywhere}
</style>
<style>
.mi-frac{display:inline-grid;grid-template-rows:auto auto;align-items:center;justify-items:stretch;vertical-align:middle;text-align:center;line-height:1.28;min-width:1.5em;padding:0 .12em;unicode-bidi:isolate}
.mi-frac>.mi-num{padding:0 .18em .12em;border-bottom:2px solid currentColor}
.mi-frac>.mi-den{padding:.12em .18em 0}
.mi-power{display:inline-flex;align-items:flex-start;justify-content:center;gap:0;white-space:nowrap;vertical-align:middle}
.mi-power sup{font-size:.67em;line-height:1;vertical-align:super;padding-left:1px;margin-top:-.06em}
.mi-power .mi-paren{align-self:center;font-weight:500;font-size:1.15em}
.mi-power .mi-frac{font-size:.94em}
.mi-copy-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:8px;margin:10px 0;}
.mi-copy{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:10px;min-width:0;text-align:center}
.mi-copy-label{color:#526877;font-size:.8rem;font-weight:750;margin-bottom:6px}
.mi-product-copy{display:flex;justify-content:center;align-items:center;gap:5px;min-height:50px;flex-wrap:wrap}
.mi-quotient-copy{display:inline-grid;justify-items:stretch;text-align:center;gap:0;min-width:65px}
.mi-quotient-copy>.mi-num{border-bottom:2px solid #23445e;padding:5px}
.mi-quotient-copy>.mi-den{padding:5px}
.mi-regroup{background:#f7fafb;border:1px solid #d5e0e8;border-radius:9px;padding:10px;margin-top:10px}
.mi-regroup-frac{display:grid;grid-template-rows:auto auto;align-items:center}
.mi-regroup-frac .mi-factor-row{justify-content:center;padding:7px 4px}
.mi-regroup-frac .mi-factor-row:first-child{border-bottom:2px solid #23445e}
.mi-equation{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.06rem,3vw,1.5rem);font-weight:800;color:#075d55;line-height:1.55}
.mi-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.mi-hidden[hidden],.mi-regroup[hidden],.mi-key[hidden],.mi-numeric-value[hidden]{display:none!important}
.mi-field input{min-width:0}
.mi-type-fraction{display:grid;grid-template-rows:auto auto;gap:5px;max-width:300px;flex:1 1 180px}
.mi-type-fraction .mi-field:first-child{padding-bottom:8px;border-bottom:2px solid #23445e}
@media(max-width:440px){.mi-copy-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.mi-copy{padding:6px}.mi-factor{min-width:26px}.mi-equation{padding:8px}}
</style>
<style>
.mi-law-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px;margin:12px 0}
.mi-law-grid .mi-card{padding:12px}
.mi-law-grid .mi-eq{margin:8px 0}
.mi-step-display{display:flex;flex-direction:column;align-items:center;gap:8px;background:white;border:1px solid #cadce2;border-radius:10px;padding:14px;text-align:center;margin:10px 0}
.mi-focus{padding:10px 16px;background:#fff4d9;border:1px solid #d6a954;border-radius:8px;max-width:100%;text-align:center}
.mi-focus .mi-eq{color:#734a13;margin:4px 0}
.mi-history{list-style:none;padding:0;margin:10px 0;display:grid;gap:7px}
.mi-history li{padding:10px;border-left:3px solid #08786f;background:#f7fafb;border-radius:0 7px 7px 0;display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between}
.mi-history .mi-eq{margin:0}
.mi-history small{color:#526877;flex:1 1 120px}
.mi-complete{color:#075d55;font-weight:800}
.mi-step-display [hidden],.mi-builder [hidden]{display:none!important}
.mi-math-row{display:inline-flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:.2em;vertical-align:middle}
.mi-question{text-align:center;margin:12px 0}
.mi-steps{display:grid;gap:8px;margin:12px 0}
.mi-steps .mi-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:12px}
.mi-steps .mi-eq{margin:0;text-align:center}
@media(max-width:540px){.mi-steps .mi-card{grid-template-columns:1fr;gap:5px}.mi-step-display{padding:9px}}
</style>
<div class="knowledge-text">
<h3>Choose the law that matches the operation</h3>
<p>A mixed index law question has more than one operation. Simplify one part at a time, using the law that matches the structure of that part. Here the indices are whole numbers and the expressions are chosen so that no negative indices are needed.</p>
<div class="mi-law-grid"><div class="mi-card"><h4>Multiply same-base powers</h4><p class="mi-eq">x<sup>m</sup> × x<sup>n</sup> = x<sup>m + n</sup></p><p>Add indices.</p></div><div class="mi-card"><h4>Divide same-base powers</h4><p class="mi-eq"><span class="mi-frac" role="math"><span class="mi-num">x<sup>m</sup></span><span class="mi-den">x<sup>n</sup></span></span> = x<sup>m − n</sup></p><p>Subtract indices. The base must be non-zero.</p></div><div class="mi-card"><h4>Power of a power</h4><p class="mi-eq">(x<sup>m</sup>)<sup>n</sup> = x<sup>mn</sup></p><p>Multiply indices.</p></div><div class="mi-card"><h4>Power of a product</h4><p class="mi-eq">(ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup></p><p>Raise each factor to the power.</p></div><div class="mi-card"><h4>Power of a quotient</h4><p class="mi-eq"><span class="mi-power"><span class="mi-paren">(</span><span class="mi-frac" role="math"><span class="mi-num">a</span><span class="mi-den">b</span></span><span class="mi-paren">)</span><sup>n</sup></span> = <span class="mi-frac" role="math"><span class="mi-num">a<sup>n</sup></span><span class="mi-den">b<sup>n</sup></span></span></p><p>Raise both parts. The denominator must be non-zero.</p></div><div class="mi-card"><h4>Zero index</h4><p class="mi-eq">x<sup>0</sup> = 1</p><p>The base must be non-zero.</p></div></div>
<h3>Build a chain of equivalent expressions</h3>
<p>Start with the powers and brackets. Combine products of matching bases, then simplify quotients. Other valid orders can work too. Keep the numerator and denominator grouped, and simplify the numerical coefficients separately.</p>
<div class="mi-steps"><div class="mi-card"><p class="mi-eq"><span class="mi-frac" role="math" aria-label="(x²)³ × x⁴ divided by x³"><span class="mi-num">(x²)³ × x⁴</span><span class="mi-den">x³</span></span></p><p>Original expression: x ≠ 0.</p></div><div class="mi-card"><p class="mi-eq"><span class="mi-frac" role="math" aria-label="x⁶ × x⁴ divided by x³"><span class="mi-num">x⁶ × x⁴</span><span class="mi-den">x³</span></span></p><p>Power of a power: 2 × 3 = 6.</p></div><div class="mi-card"><p class="mi-eq"><span class="mi-frac" role="math" aria-label="x¹⁰ divided by x³"><span class="mi-num">x¹⁰</span><span class="mi-den">x³</span></span></p><p>Multiply: 6 + 4 = 10.</p></div><div class="mi-card"><p class="mi-eq">x⁷</p><p>Divide: 10 − 3 = 7.</p></div></div>
<div class="mi-builder">
<h4>Interactive simplification explorer</h4>
<p>Choose the law for the part highlighted below. Each correct choice reveals the next equivalent expression. Other routes may also be valid.</p>
<div class="mi-controls"><label class="mi-field" for="mi-example">Expression<select id="mi-example"><option value="0">Three laws with one base</option><option value="1">Coefficients and powers</option><option value="2">Power of a quotient</option><option value="3">Zero index</option><option value="4">Quotient of two products</option><option value="5">Divide within brackets</option></select></label><button class="mi-btn secondary" id="mi-restart" type="button">Restart example</button></div>
<p class="mi-small" id="mi-domain"></p><p class="mi-small" id="mi-step-counter"></p>
<div class="mi-step-display"><div class="mi-eq" id="mi-current" aria-live="polite"><span class="mi-frac" role="math" aria-label="(x²)³ × x⁴ divided by x³"><span class="mi-num">(x²)³ × x⁴</span><span class="mi-den">x³</span></span></div><div class="mi-focus" id="mi-focus"><span class="mi-small">Focus on this part</span><div id="mi-focused" class="mi-eq">(x²)³</div></div><p id="mi-complete" class="mi-complete" hidden>Fully simplified!</p></div>
<div class="mi-controls" id="mi-law-controls"><label class="mi-field" for="mi-law">Which law applies?<select id="mi-law"><option value="">Choose a law…</option><option value="multiply">Multiply same-base powers</option><option value="divide">Divide same-base powers / cancel</option><option value="power">Power of a power</option><option value="product">Power of a product</option><option value="quotient">Power of a quotient</option><option value="zero">Zero index</option></select></label><button class="mi-btn" id="mi-apply" type="button">Apply law</button><button class="mi-btn secondary" id="mi-show-step" type="button">Show next step</button></div>
<p id="mi-step-feedback" class="mi-feedback" role="status"></p><ol class="mi-history" id="mi-history" aria-label="Completed simplification steps"></ol><button class="mi-btn secondary" id="mi-back" type="button" disabled>Previous step</button>
</div>
<h3>Keep coefficients and matching bases separate</h3>
<div class="mi-layout">
<div class="mi-card"><h4>Coefficient and one variable</h4><p class="mi-eq"><span class="mi-frac" role="math" aria-label="(2x²)³ divided by 4x³"><span class="mi-num">(2x²)³</span><span class="mi-den">4x³</span></span> = <span class="mi-frac" role="math" aria-label="8x⁶ divided by 4x³"><span class="mi-num">8x⁶</span><span class="mi-den">4x³</span></span> = 2x³</p><p>Cube 2 and x² first. Divide 8 by 4, then subtract the indices of x. Assume x ≠ 0.</p></div>
<div class="mi-card"><h4>More than one variable</h4><p class="mi-eq"><span class="mi-frac" role="math" aria-label="(2a²b)³ divided by 4a³b²"><span class="mi-num">(2a²b)³</span><span class="mi-den">4a³b²</span></span> = 2a³b</p><p>Cube each factor, then simplify coefficients, a powers and b powers separately. Assume a and b are non-zero.</p></div>
</div>
<h3>When powers cancel completely</h3>
<p class="mi-eq"><span class="mi-frac" role="math" aria-label="p⁴ × p³ divided by p⁷"><span class="mi-num">p⁴ × p³</span><span class="mi-den">p⁷</span></span> = <span class="mi-frac" role="math" aria-label="p⁷ divided by p⁷"><span class="mi-num">p⁷</span><span class="mi-den">p⁷</span></span> = p⁰ = 1</p>
<p>The quotient is 1, provided p ≠ 0. Do not write zero just because the index is zero.</p>
<h3>Practise choosing and combining laws</h3>
<div class="mi-builder"><div class="mi-controls"><label for="mi-mode" class="mi-field">Question type<select id="mi-mode"><option value="indices">Numerical indices</option><option value="algebra">Algebraic powers</option><option value="coefficients">Coefficients and several variables</option><option value="zero">Zero indices</option><option value="mixed">Mixed practice</option></select></label><button id="mi-reset" class="mi-btn secondary" type="button">Reset practice</button></div><div class="mi-recall"><p id="mi-round" class="mi-small">Question 1</p><p id="mi-prompt"></p><div class="mi-question" id="mi-question" aria-live="polite"></div><p class="mi-small" id="mi-condition"></p><form id="mi-form" novalidate><div class="mi-controls"><label class="mi-field" for="mi-answer">Answer<input id="mi-answer" type="text" maxlength="40" autocomplete="off"></label><button class="mi-btn" id="mi-check" type="submit">Check answer</button></div></form><p class="mi-small">Type indices using ^, for example 7x^3 or 2a^3b.</p><p class="mi-feedback" id="mi-feedback" role="status"></p><div class="mi-controls"><button class="mi-btn secondary" id="mi-reveal" type="button">Reveal answer</button><button class="mi-btn" id="mi-next" type="button" disabled>Next question</button></div><p id="mi-score" class="mi-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="mi-small">Questions are shuffled without repeats within each round. Revealing the answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and practice trainer.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> adding the indices in a power of a power, multiplying indices when multiplying same-base powers, subtracting the wrong way round, ignoring coefficients, or treating x⁰ as zero.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Review dividing powers, powers of powers, zero indices, and powers of products and quotients.</p></div>
</div>
<script>
(function(){
'use strict';
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',S=n=>String(n).split('').map(c=>digits[Number(c)]).join(''),P=(b,n)=>b+S(n);
const F=(top,bottom)=>({kind:'fraction',top,bottom}),R=(...items)=>({kind:'row',items}),Q=(body,n)=>({kind:'power',body,n});
const laws={multiply:'Multiply same-base powers',divide:'Divide same-base powers / cancel',power:'Power of a power',product:'Power of a product',quotient:'Power of a quotient',zero:'Zero index'};
const step=(focus,law,result,reason)=>({focus,law,result,reason});
const examples=[
 {initial:F('(x²)³ × x⁴','x³'),domain:'x ≠ 0',steps:[
  step('(x²)³','power',F('x⁶ × x⁴','x³'),'Multiply the indices: 2 × 3 = 6.'),
  step('x⁶ × x⁴','multiply',F('x¹⁰','x³'),'Add the indices: 6 + 4 = 10.'),
  step(F('x¹⁰','x³'),'divide','x⁷','Subtract the indices: 10 − 3 = 7.')]},
 {initial:F('(2a)³ × a²','4a³'),domain:'a ≠ 0',steps:[
  step('(2a)³','product',F('8a³ × a²','4a³'),'Cube both factors: 2³ = 8, and a³.'),
  step('a³ × a²','multiply',F('8a⁵','4a³'),'Add the indices of a: 3 + 2 = 5.'),
  step(F('8a⁵','4a³'),'divide','2a²','Divide coefficients: 8 ÷ 4 = 2. Subtract indices: 5 − 3 = 2.')]},
 {initial:R(Q(F('2x','3y'),2),'× 9y²'),domain:'y ≠ 0',steps:[
  step(Q(F('2x','3y'),2),'quotient',R(F('4x²','9y²'),'× 9y²'),'Square the numerator and denominator, including each coefficient.'),
  step(R(F('4x²','9y²'),'× 9y²'),'divide','4x²','The denominator and multiplying factor are equal and non-zero, so they cancel.')]},
 {initial:R(F('a⁴','a⁴'),'× (2a)²'),domain:'a ≠ 0',steps:[
  step(F('a⁴','a⁴'),'divide','a⁰ × (2a)²','Subtract the indices: 4 − 4 = 0.'),
  step('a⁰','zero','1 × (2a)²','Any non-zero base raised to power zero is 1.'),
  step('(2a)²','product','4a²','Square both factors, then multiply by 1.')]},
 {initial:F('x⁵ × x²','x³ × x⁴'),domain:'x ≠ 0',steps:[
  step('x⁵ × x²','multiply',F('x⁷','x³ × x⁴'),'Simplify the numerator: 5 + 2 = 7.'),
  step('x³ × x⁴','multiply',F('x⁷','x⁷'),'Simplify the denominator: 3 + 4 = 7.'),
  step(F('x⁷','x⁷'),'divide','x⁰','Subtract the indices: 7 − 7 = 0.'),
  step('x⁰','zero','1','A non-zero base raised to power zero equals 1.')]},
 {initial:R(Q(F('p⁵','p²'),2),'× p³'),domain:'p ≠ 0',steps:[
  step(F('p⁵','p²'),'divide','(p³)² × p³','Simplify inside the brackets: 5 − 2 = 3.'),
  step('(p³)²','power','p⁶ × p³','Multiply the indices: 3 × 2 = 6.'),
  step('p⁶ × p³','multiply','p⁹','Add the indices: 6 + 3 = 9.')]}
];
function raw(node){if(typeof node==='string')return node;if(node.kind==='fraction')return '(('+raw(node.top)+')/('+raw(node.bottom)+'))';if(node.kind==='power')return '('+raw(node.body)+')^'+node.n;return node.items.map(raw).join(' ');}
function mono(c,vs){
 let s=c===1&&Object.keys(vs).some(k=>vs[k]>0)?'':String(c);
 for(const v of Object.keys(vs).sort())if(vs[v]>0)s+=v+(vs[v]===1?'':'^'+vs[v]);
 return s||'1';
}
const show=s=>String(s).replace(/\^(\d+)/g,(_,n)=>S(n));
function parse(s){
 s=String(s).trim().replace(/−/g,'-').replace(/\s+/g,'').replace(/[×·∙]/g,'*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+Array.from(m,c=>digits.indexOf(c)).join(''));
 const m=s.match(/^([+-]?)(\d+)?(.*)$/);if(!m||(!m[2]&&!m[3]))return null;
 const c=Number((m[1]==='-'?'-':'')+(m[2]||'1'));if(!Number.isSafeInteger(c)||c<=0)return null;
 let rest=m[3],vs={};if(rest.startsWith('*')){if(!m[2])return null;rest=rest.slice(1);if(!rest)return null;}
 while(rest){const v=rest.match(/^([a-z])(?:\^(?:\((\d+)\)|(\d+)))?/);if(!v)return null;const n=Number(v[2]||v[3]||1);if(Object.hasOwn(vs,v[1])||!Number.isSafeInteger(n)||n<1)return null;vs[v[1]]=n;rest=rest.slice(v[0].length);if(rest.startsWith('*')){rest=rest.slice(1);if(!rest)return null;}}
 return mono(c,vs);
}
function questions(mode){
 const all=[];
 const push=(group,expr,answer,reason,domain='',extra={})=>all.push({id:group+all.length,group,expr,answer:String(answer),reason,domain,...extra});
 for(let i=0;i<12;i++){
  const b=[2,3,5,7][i%4],m=2+i%3,n=2+Math.floor(i/4),r=2+i%5,k=1+i%4,ans=m*n+r-k;
  push('indices',F('('+P(b,m)+')'+S(n)+' × '+P(b,r),P(b,k)),ans,m+' × '+n+' + '+r+' − '+k+' = '+ans+'.','',{base:b});
 }
 for(let i=0;i<12;i++){
  const v=['x','a','p','y'][i%4],m=2+i%3,n=2+Math.floor(i/4),r=2+i%5,k=1+i%4,ans=m*n+r-k;
  const e=F('('+P(v,m)+')'+S(n)+' × '+P(v,r),P(v,k));
  push('algebra',e,mono(1,{[v]:ans}),'The resulting index is '+m+' × '+n+' + '+r+' − '+k+' = '+ans+'.',v+' ≠ 0');
 }
 for(let i=0;i<12;i++){
  const v=['x','p','a','m'][i%4],w=['y','q','b','n'][i%4],c=2+i%3,n=2+i%2,m=2+i%2,r=1+i%3,k=m*n-1-(i%2),h=n-1;
  const top='('+c+P(v,m)+(r===1?w:P(w,r))+')'+S(n),bottom=c+P(v,k)+(h===1?w:P(w,h)),a=mono(c**(n-1),{[v]:m*n-k,[w]:r*n-h});
  push('coefficients',F(top,bottom),a,'Raise the numerator to power '+n+'. Divide coefficients to get '+c**(n-1)+', then subtract indices for each matching letter.',v+' ≠ 0, '+w+' ≠ 0');
 }
 for(let i=0;i<12;i++){
  const v=['x','a','p','y'][i%4],m=2+i%4,n=1+Math.floor(i/4),k=2+i%5,c=2+i%3;
  if(i%2===0)push('zero',R(F(P(v,m)+' × '+P(v,n),P(v,m+n)),'× '+P(v,k)),mono(1,{[v]:k}),'The fraction equals 1 because the numerator and denominator have the same index.',v+' ≠ 0');
  else push('zero','('+c+P(v,m)+')⁰ × '+P(v,k),mono(1,{[v]:k}),'The non-zero bracket raised to power zero equals 1.',v+' ≠ 0');
 }
 if(mode==='mixed')return all;
 return all.filter(q=>q.group===mode);
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function grade(q,input){if(!String(input).trim())return {state:'empty',message:'Enter an answer first.'};if(parse(input)===q.answer)return {state:'correct',message:'Correct. '+q.reason};return {state:'retry',message:q.group==='indices'?'Not quite. Multiply the inner and outer indices, then add or subtract as needed.':'Not quite. Simplify one operation at a time. Check the coefficient and each index.'};}
if(typeof module==='object'&&module.exports)module.exports={examples,raw,questions,parse,grade,shuffle,show,laws};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function math(node){
 if(typeof node==='string')return el('span','',node);
 if(node.kind==='fraction'){const f=el('span','mi-frac'),top=el('span','mi-num'),den=el('span','mi-den');top.append(math(node.top));den.append(math(node.bottom));f.append(top,den);f.setAttribute('role','math');f.setAttribute('aria-label',raw(node));return f;}
 if(node.kind==='power'){const p=el('span','mi-power');p.append(el('span','mi-paren','('),math(node.body),el('span','mi-paren',')'),el('sup','',node.n));return p;}
 const r=el('span','mi-math-row');node.items.forEach(x=>r.append(math(x)));return r;
}
function setup(){
 const by=id=>document.getElementById('mi-'+id),example=by('example');if(!example)return;
 const current=by('current'),focused=by('focused'),focus=by('focus'),law=by('law'),history=by('history'),domain=by('domain'),counter=by('step-counter'),controls=by('law-controls'),complete=by('complete'),back=by('back'),stepFeedback=by('step-feedback');
 let stage=0;
 function say(e,msg,state=''){e.textContent=msg;e.dataset.state=state;}
 function render(){const ex=examples[Number(example.value)],finished=stage===ex.steps.length;
  current.replaceChildren(math(stage===0?ex.initial:ex.steps[stage-1].result));
  domain.textContent='Assume '+ex.domain+'.';counter.textContent=finished?'All '+ex.steps.length+' steps completed.':'Step '+(stage+1)+' of '+ex.steps.length;
  focus.hidden=finished;controls.hidden=finished;complete.hidden=!finished;
  focused.replaceChildren();if(!finished)focused.append(math(ex.steps[stage].focus));
  law.value='';back.disabled=stage===0;history.replaceChildren();
  ex.steps.slice(0,stage).forEach((s,i)=>{const li=el('li'),e=el('span','mi-eq');e.append(math(s.result));li.append(e,el('small','',(i+1)+'. '+laws[s.law]+': '+s.reason));history.append(li);});
 }
 function apply(reveal=false){const ex=examples[Number(example.value)];if(stage>=ex.steps.length)return;const s=ex.steps[stage];
  if(!reveal&&!law.value){say(stepFeedback,'Choose a law first.','retry');return;}
  if(!reveal&&law.value!==s.law){say(stepFeedback,'Not quite. Look at the operation in the highlighted part and choose the matching law.','retry');return;}
  stage++;render();say(stepFeedback,(reveal?'Step revealed. ':'Correct. ')+s.reason,'correct');
 }
 function restart(){stage=0;render();say(stepFeedback,'');}
 example.addEventListener('change',restart);by('restart').addEventListener('click',restart);by('apply').addEventListener('click',()=>apply());by('show-step').addEventListener('click',()=>apply(true));back.addEventListener('click',()=>{if(stage>0){stage--;render();say(stepFeedback,'');}});restart();
 const mode=by('mode'),question=by('question'),prompt=by('prompt'),condition=by('condition'),answer=by('answer'),form=by('form'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score'),round=by('round');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){answer.disabled=check.disabled=reveal.disabled=on;}
 function load(){q=pool[i];prompt.textContent=q.group==='indices'?'Write as a single power of '+q.base+'. Give the index only.':'Simplify fully.';question.replaceChildren(math(q.expr));condition.textContent=q.domain?'Assume '+q.domain+'.':'';answer.value='';attempted=false;finished=false;next.disabled=true;freeze(false);say(feedback,'');update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};load();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,answer.value);say(feedback,g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 answer.addEventListener('input',()=>{if(!finished)say(feedback,'');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;answer.value=q.answer;freeze(true);say(feedback,'Answer revealed: '+show(q.answer)+'. '+q.reason);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;load();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
