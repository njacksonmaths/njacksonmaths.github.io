---
layout: skill
title: Multiplying and Dividing in Standard Form
skill_id: skill-number--powers-roots-and-standard-form--standard-form--multiplying-and-dividing-in-standard-form
objective: Multiply or divide numbers in standard form by combining the coefficients and powers of ten separately, then adjust the result into correct standard form.
hero:
  left: (6 × 10⁷) × (4 × 10⁻⁵)
  right: 2.4 × 10³
  caption: Multiply the coefficients, add the exponents, then adjust the coefficient and power.
video_id: ''
video_title: Multiplying and dividing in standard form
video_plan:
- Recall the form a × 10ⁿ with 1 ≤ a < 10 and n an integer.
- Use the index laws for multiplying and dividing powers of ten with the same base.
- Multiply the coefficients and add the exponents. Check whether the product needs adjusting.
- Divide the coefficients and subtract the second exponent. Include subtracting negative exponents.
- When the coefficient is too large or too small, change the exponent to compensate.
- Work through exact numerical problems and a short context question.
examples:
- heading: Multiply without adjusting
  prompt: Calculate (2.5 × 10⁴) × (3 × 10⁻²). Give your answer in standard form.
  steps:
  - 'Calculate the coefficients: 2.5 × 3 = 7.5.'
  - 'Add the exponents: 4 + (−2) = 2. This gives 7.5 × 10².'
  - The coefficient is already at least 1 and less than 10, so the answer is 7.5 × 10².
  answer: 7.5 × 10²
  note: Add the exponents even when one exponent is negative.
- heading: Multiply and adjust
  prompt: Calculate (6 × 10⁷) × (4 × 10⁻⁵). Give your answer in standard form.
  steps:
  - 'Calculate the coefficients: 6 × 4 = 24.'
  - 'Add the exponents: 7 + (−5) = 2. This gives 24 × 10².'
  - Divide the coefficient by 10 and increase the exponent by 1, giving 2.4 × 10³.
  answer: 2.4 × 10³
  note: 24 × 10² has the correct value, but 24 is not a valid standard-form coefficient.
- heading: Divide and subtract a negative exponent
  prompt: Calculate (8 × 10⁻²) ÷ (2 × 10⁻⁵). Give your answer in standard form.
  steps:
  - 'Calculate the coefficients: 8 ÷ 2 = 4.'
  - 'Subtract the exponents: −2 − (−5) = 3. This gives 4 × 10³.'
  - The coefficient is already at least 1 and less than 10, so the answer is 4 × 10³.
  answer: 4 × 10³
  note: Subtracting −5 is equivalent to adding 5.
- heading: Divide and adjust
  prompt: Calculate (3 × 10⁻⁴) ÷ (6 × 10⁻⁷). Give your answer in standard form.
  steps:
  - 'Calculate the coefficients: 3 ÷ 6 = 0.5.'
  - 'Subtract the exponents: −4 − (−7) = 3. This gives 0.5 × 10³.'
  - Multiply the coefficient by 10 and decrease the exponent by 1, giving 5 × 10².
  answer: 5 × 10²
  note: 0.5 × 10³ has the right value; multiplying the coefficient by 10 means reducing the exponent by 1.
diagnostic:
- prompt: Calculate (3 × 10⁴) × (2 × 10⁻⁶).
  options:
  - text: 6 × 10⁻²
    correct: true
    feedback: 'Correct. Multiply the coefficients and add the exponents: 4 + (−6) = −2.'
  - text: 6 × 10¹⁰
    correct: false
    feedback: That subtracts the exponents. For multiplication, add the exponents.
  - text: 6 × 10⁻²⁴
    correct: false
    feedback: Do not multiply exponents when multiplying powers of the same base.
  - text: 5 × 10⁻²
    correct: false
    feedback: Multiply the coefficients; do not add them.
- prompt: Calculate (8 × 10⁻³) ÷ (2 × 10⁻⁵).
  options:
  - text: 4 × 10⁻⁸
    correct: false
    feedback: Subtract the second exponent rather than adding it.
  - text: 4 × 10⁻²
    correct: false
    feedback: −3 − (−5) = −3 + 5 = 2, not −2.
  - text: 4 × 10²
    correct: true
    feedback: Correct. 8 ÷ 2 = 4 and −3 − (−5) = 2.
  - text: 4 × 10¹⁵
    correct: false
    feedback: Do not multiply the exponents.
- prompt: Which answer is in standard form and equals 32 × 10⁻⁴?
  options:
  - text: 3.2 × 10⁻⁵
    correct: false
    feedback: Dividing the coefficient by 10 means increasing the exponent by 1.
  - text: 3.2 × 10⁻³
    correct: true
    feedback: Correct. Divide 32 by 10 and increase the exponent from −4 to −3.
  - text: 0.32 × 10⁻²
    correct: false
    feedback: The value is equal, but the coefficient is below 1.
  - text: 32 × 10⁻⁴
    correct: false
    feedback: The value is equal, but the coefficient must be less than 10.
practice:
- heading: Multiply and divide, keeping the coefficient in range
  items:
  - prompt: Calculate (2 × 10⁵) × (4 × 10³). Give your answer in standard form.
    answer_type: standard_form
    answer: 8*10^8
    solution: 'Calculate the coefficients: 2 × 4 = 8. Add the exponents: 5 + 3 = 8. This gives 8 × 10⁸. The coefficient is already at least 1 and less than 10, so the answer is 8 × 10⁸.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: Calculate (1.5 × 10⁻³) × (4 × 10²). Give your answer in standard form.
    answer_type: standard_form
    answer: 6*10^-1
    solution: 'Calculate the coefficients: 1.5 × 4 = 6. Add the exponents: −3 + 2 = −1. This gives 6 × 10⁻¹. The coefficient is already at least 1 and less than 10, so the answer is 6 × 10⁻¹.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: Calculate (8.4 × 10⁷) ÷ (2.1 × 10³). Give your answer in standard form.
    answer_type: standard_form
    answer: 4*10^4
    solution: 'Calculate the coefficients: 8.4 ÷ 2.1 = 4. Subtract the exponents: 7 − 3 = 4. This gives 4 × 10⁴. The coefficient is already at least 1 and less than 10, so the answer is 4 × 10⁴.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: Calculate (6 × 10⁻⁴) ÷ (3 × 10⁻⁷). Give your answer in standard form.
    answer_type: standard_form
    answer: 2*10^3
    solution: 'Calculate the coefficients: 6 ÷ 3 = 2. Subtract the exponents: −4 − (−7) = 3. This gives 2 × 10³. The coefficient is already at least 1 and less than 10, so the answer is 2 × 10³.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
- heading: Adjust the coefficient and power
  items:
  - prompt: Calculate (5 × 10⁴) × (6 × 10²). Give your answer in standard form.
    answer_type: standard_form
    answer: 3*10^7
    solution: 'Calculate the coefficients: 5 × 6 = 30. Add the exponents: 4 + 2 = 6. This gives 30 × 10⁶. Divide the coefficient by 10 and increase the exponent by 1, giving 3 × 10⁷.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: Calculate (3.2 × 10⁻⁴) × (5 × 10⁻³). Give your answer in standard form.
    answer_type: standard_form
    answer: 1.6*10^-6
    solution: 'Calculate the coefficients: 3.2 × 5 = 16. Add the exponents: −4 + (−3) = −7. This gives 16 × 10⁻⁷. Divide the coefficient by 10 and increase the exponent by 1, giving 1.6 × 10⁻⁶.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: Calculate (3 × 10⁶) ÷ (6 × 10²). Give your answer in standard form.
    answer_type: standard_form
    answer: 5*10^3
    solution: 'Calculate the coefficients: 3 ÷ 6 = 0.5. Subtract the exponents: 6 − 2 = 4. This gives 0.5 × 10⁴. Multiply the coefficient by 10 and decrease the exponent by 1, giving 5 × 10³.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: Calculate (1.5 × 10⁻²) ÷ (6 × 10⁻⁵). Give your answer in standard form.
    answer_type: standard_form
    answer: 2.5*10^2
    solution: 'Calculate the coefficients: 1.5 ÷ 6 = 0.25. Subtract the exponents: −2 − (−5) = 3. This gives 0.25 × 10³. Multiply the coefficient by 10 and decrease the exponent by 1, giving 2.5 × 10².'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
- heading: Mixed calculations and applications
  items:
  - prompt: Calculate (2.5 × 10⁻⁴) × (4 × 10³). Give your answer in standard form.
    answer_type: standard_form
    answer: 1*10^0
    solution: 'Calculate the coefficients: 2.5 × 4 = 10. Add the exponents: −4 + 3 = −1. This gives 10 × 10⁻¹. Divide the coefficient by 10 and increase the exponent by 1, giving 1 × 10⁰.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: Calculate (8 × 10⁻⁶) ÷ (8 × 10⁻⁶). Give your answer in standard form.
    answer_type: standard_form
    answer: 1*10^0
    solution: 'Calculate the coefficients: 8 ÷ 8 = 1. Subtract the exponents: −6 − (−6) = 0. This gives 1 × 10⁰. The coefficient is already at least 1 and less than 10, so the answer is 1 × 10⁰.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: There are 2.4 × 10⁶ particles in a sample. Each particle has mass 5 × 10⁻⁹ g. Find the total mass in grams, in standard form.
    answer_type: standard_form
    answer: 1.2*10^-2
    solution: 'Calculate the coefficients: 2.4 × 5 = 12. Add the exponents: 6 + (−9) = −3. This gives 12 × 10⁻³. Divide the coefficient by 10 and increase the exponent by 1, giving 1.2 × 10⁻².'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
  - prompt: A distance of 3.6 × 10⁸ m is travelled in 4.5 × 10³ s. Calculate the average speed in m/s, in standard form.
    answer_type: standard_form
    answer: 8*10^4
    solution: 'Calculate the coefficients: 3.6 ÷ 4.5 = 0.8. Subtract the exponents: 8 − 3 = 5. This gives 0.8 × 10⁵. Multiply the coefficient by 10 and decrease the exponent by 1, giving 8 × 10⁴.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. Give your answer in standard form.
challenge:
  prompt: A = 6 × 10⁻⁵ and B = 2.4 × 10³. Find AB and A ÷ B in standard form. Then find the integer k such that AB = 144 × 10ᵏ.
  answer_type: multi_part
  parts:
  - label: AB in standard form
    answer_type: standard_form
    answer: 1.44*10^-1
  - label: A ÷ B in standard form
    answer_type: standard_form
    answer: 2.5*10^-8
  - label: k
    answer_type: integer
    answer: '-3'
    decimal_places: 0
  solution: 'AB = (6 × 2.4) × 10⁻² = 14.4 × 10⁻² = 1.44 × 10⁻¹. A ÷ B = (6 ÷ 2.4) × 10⁻⁸ = 2.5 × 10⁻⁸. For AB = 144 × 10ᵏ, the coefficient is 100 times 1.44, so decrease −1 by 2: k = −3.'
related:
- kind: Prerequisite
  title: Converting Large Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-large-numbers-to-standard-form
  description: Express large positive numbers in standard form.
- kind: Prerequisite
  title: Converting Small Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-small-numbers-to-standard-form
  description: Use negative powers of ten for numbers below 1.
- kind: Prerequisite
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Add exponents when multiplying powers of the same base.
- kind: Prerequisite
  title: Dividing Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
  description: Subtract exponents when dividing powers of the same base.
- kind: Related skill
  title: Mixed Index Laws
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--mixed-index-laws
  description: Select and apply index laws in multi-step expressions.
- kind: Related skill
  title: Ordering and Interpreting Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--ordering-and-interpreting-standard-form
  description: Compare standard-form magnitudes.
- kind: Next skill
  title: Adding and Subtracting in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--adding-and-subtracting-in-standard-form
  description: Align the powers before combining coefficients.
---
<style>
.sf-card{background:#fff;border:1px solid #d5e0e8;border-radius:10px;padding:14px;min-width:0}
.sf-card h4,.sf-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.sf-small{font-size:.88rem;color:#526877}
.sf-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.sf-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.sf-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.sf-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.sf-field select,.sf-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.sf-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.sf-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.sf-btn:disabled{opacity:.5;cursor:not-allowed}
.sf-btn:focus-visible,.sf-field input:focus-visible,.sf-field select:focus-visible,.sf-slider:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.sf-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.sf-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.sf-rule .sf-eq{margin:8px 0;font-size:clamp(1.4rem,4vw,2.1rem)}
.sf-rule strong{color:#075d55}
.sf-components{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:10px 0}
.sf-component{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;text-align:center;padding:12px;min-width:0;color:#075d55}
.sf-component.power{background:#fff8e9;border-color:#e6c58a;color:#895812}
.sf-component strong{display:block;font-size:1.55rem;line-height:1.4}
.sf-component span{display:block;font-size:.85rem;font-weight:700;color:#23445e;margin-top:4px}
.sf-table{width:100%;border-collapse:separate;border-spacing:0;overflow:hidden;border:1px solid #c6dce0;background:white;border-radius:10px;margin:12px 0}
.sf-table th,.sf-table td{padding:8px 10px;border-bottom:1px solid #e0e8ec;text-align:center;vertical-align:middle}
.sf-table th{font-weight:750;color:#23445e;background:#e9f1f4;font-size:.88rem}
.sf-table tbody tr:last-child td{border-bottom:0}
.sf-table td{font-weight:700;color:#23445e;line-height:1.4}
.sf-table td.sf-valid{background:#e4f4ef;color:#075d55}
.sf-table td.sf-invalid{background:#fff4df;color:#895812}
.sf-scroll{overflow-x:auto;padding:5px 2px;margin:10px 0;background:white;border:1px solid #d5e0e8;border-radius:10px}
.sf-strip{display:grid;gap:6px;width:max-content;min-width:100%;padding:8px}
.sf-strip-label{font-size:.83rem;font-weight:750;color:#526877}
.sf-digitrow{display:flex;align-items:center;gap:1px;white-space:nowrap;min-height:46px;justify-content:flex-start}
.sf-digit{display:inline-flex;justify-content:center;align-items:center;width:clamp(20px,4vw,35px);min-width:20px;height:39px;box-sizing:border-box;border:1px solid #cbdde3;background:#f2f6f8;color:#23445e;border-radius:4px;font-size:clamp(1rem,2.5vw,1.35rem);font-weight:750;font-variant-numeric:tabular-nums}
.sf-digit.sf-pad{visibility:hidden}
.sf-digit.leading{background:#e4f4ef;border-color:#a8d7ce;color:#075d55}
.sf-point{display:inline-flex;align-items:center;justify-content:center;width:15px;height:39px;color:#895812;font-size:1.9rem;font-weight:900;background:#fff8e9;border-radius:4px}
.sf-gap{display:inline-block;width:15px;height:39px;flex:none}
.sf-slider{accent-color:#08786f;width:100%;min-height:30px}
.sf-slider-label{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;color:#23445e}
.sf-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.sf-equation{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:9px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.1rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.5;overflow-wrap:anywhere}
.sf-power{white-space:nowrap;display:inline-block}.sf-power sup{font-size:.7em;vertical-align:super;line-height:1}
.sf-status{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:8px;padding:10px;margin:10px 0;color:#075d55;font-weight:700}
.sf-status[data-state=retry]{background:#fff8e9;border-color:#e6c58a;color:#795617}
.sf-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.sf-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.sf-question{text-align:center;font-size:clamp(1.3rem,4vw,1.85rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0;overflow-wrap:anywhere}
.sf-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.sf-feedback[data-state=correct]{color:#075d55}.sf-feedback[data-state=retry]{color:#a63b25}
.sf-form-answer{display:flex;align-items:end;gap:8px;flex:1 1 240px;min-width:0}
.sf-form-answer .sf-field{flex:1 1 100px}
.sf-form-answer .sf-field.exponent{flex:0 1 90px}
.sf-form-answer .sf-multiplier{font-size:1.15rem;color:#23445e;font-weight:800;padding-bottom:8px;white-space:nowrap}
.sf-builder [hidden]{display:none!important}
@media(max-width:680px){.sf-layout{grid-template-columns:1fr}.sf-table th,.sf-table td{padding:6px}}
@media(max-width:440px){.sf-builder,.sf-card{padding:10px}.sf-btn{font-size:.86rem}.sf-equation{padding:8px}.sf-components{gap:5px}.sf-component{padding:8px}.sf-component strong{font-size:1.25rem}}
@media print{.sf-controls,.sf-slider,.sf-feedback{display:none!important}}
</style>
<style>
.sf-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.18em;vertical-align:middle;line-height:1.2}
.sf-digit.zero-before{background:#f7fafb;color:#8797a1;border-color:#d9e4e8;font-weight:650}
.sf-digit.added-zero{background:#fff8e9;color:#895812;border-color:#e6c58a}
</style>
<style>
.sf-operands{display:grid;grid-template-columns:minmax(0,1fr) 78px minmax(0,1fr);align-items:end;gap:8px;margin:8px 0}
.sf-operand{background:white;border:1px solid #c6dce0;border-radius:8px;padding:10px}
.sf-operand .sf-form-answer{display:flex;flex-wrap:wrap}
.sf-operand .sf-field{flex:1 1 80px}
.sf-operand .sf-field.exponent{flex:1 1 60px}
.sf-component strong,.sf-question{overflow-wrap:anywhere}
.sf-component.power strong{color:#895812}
.sf-step{text-align:center;color:#23445e;font-weight:700}
.sf-math{font-size:clamp(1rem,3vw,1.3rem)}
.sf-fraction-display{overflow-x:auto;text-align:center;padding:14px 0}
@media(max-width:670px){.sf-operands{grid-template-columns:1fr}.sf-operand .sf-form-answer{flex-wrap:nowrap}.sf-operator{max-width:120px;justify-self:center}}
</style>
<div class="knowledge-text">
<h3>Combine coefficients and powers of ten separately</h3>
<p>Every positive number in standard form has a coefficient a satisfying <strong>1 ≤ a &lt; 10</strong> and an integer exponent n. When multiplying or dividing, use the ordinary arithmetic operation on the coefficients and the appropriate index law on the powers of ten.</p>
<div class="sf-layout">
<div class="sf-rule"><h4>Multiplication</h4><p class="sf-eq">(a × 10<sup>m</sup>)(b × 10<sup>n</sup>)</p><p class="sf-eq">= (a × b) × 10<sup>m + n</sup></p><p>Multiply the coefficients.<br>Add the exponents.</p></div>
<div class="sf-rule"><h4>Division</h4><div class="sf-fraction-display"><math class="sf-math" xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="a times ten to the m divided by b times ten to the n equals a divided by b times ten to the m minus n"><mfrac><mrow><mi>a</mi><mo>×</mo><msup><mn>10</mn><mi>m</mi></msup></mrow><mrow><mi>b</mi><mo>×</mo><msup><mn>10</mn><mi>n</mi></msup></mrow></mfrac><mo>=</mo><mfrac><mi>a</mi><mi>b</mi></mfrac><mo>×</mo><msup><mn>10</mn><mrow><mi>m</mi><mo>−</mo><mi>n</mi></mrow></msup></math></div><p>Divide the coefficients.<br>Subtract the second exponent from the first.</p></div></div>
<h3>Check the coefficient after the calculation</h3>
<p>The first calculation may give a coefficient outside the interval. To retain exactly the same value, change the coefficient and the power in opposite directions.</p>
<table class="sf-table"><thead><tr><th scope="col">Coefficient</th><th scope="col">Action</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td class="sf-valid">1 ≤ a &lt; 10</td><td>No adjustment</td><td>6 × 10⁵</td></tr>
<tr><td class="sf-invalid">a ≥ 10</td><td>Divide by 10; add 1 to the exponent</td><td>24 × 10² = 2.4 × 10³</td></tr>
<tr><td class="sf-invalid">0 &lt; a &lt; 1</td><td>Multiply by 10; subtract 1 from the exponent</td><td>0.5 × 10³ = 5 × 10²</td></tr>
</tbody></table>
<p>With two valid positive standard-form coefficients, a product is at least 1 and less than 100. A quotient is greater than 0.1 and less than 10. At most one adjustment by a factor of 10 is therefore needed.</p>
<div class="sf-builder"><h4>Interactive calculation and adjustment explorer</h4><p>Choose an example or build your own. Calculate the coefficient and the exponent separately, then use the adjustment buttons until the expression is in standard form.</p>
<div class="sf-controls"><label class="sf-field" for="sf-preset">Example<select id="sf-preset">
<option value="0">Multiply: already in standard form</option><option value="1" selected>Multiply: coefficient greater than 10</option><option value="2">Multiply: two negative exponents</option><option value="3">Divide: already in standard form</option><option value="4">Divide: subtract a negative exponent and adjust</option><option value="5">Divide: coefficient below 1</option><option value="6">Multiply: coefficient exactly 10</option><option value="7">Divide: exponent becomes zero</option><option value="custom">Custom calculation</option></select></label></div>
<form id="sf-custom-form" novalidate>
<div class="sf-operands"><div class="sf-operand"><div class="sf-form-answer"><label class="sf-field" for="sf-a">First coefficient<input id="sf-a" type="text" inputmode="decimal" maxlength="9" value="6"></label><span class="sf-multiplier">× 10<sup>?</sup></span><label class="sf-field exponent" for="sf-m">Exponent<input id="sf-m" type="text" value="7" maxlength="4"></label></div></div>
<label class="sf-field sf-operator" for="sf-op">Operation<select id="sf-op"><option value="×">×</option><option value="÷">÷</option></select></label>
<div class="sf-operand"><div class="sf-form-answer"><label class="sf-field" for="sf-b">Second coefficient<input id="sf-b" type="text" value="4" maxlength="9" inputmode="decimal"></label><span class="sf-multiplier">× 10<sup>?</sup></span><label class="sf-field exponent" for="sf-n">Exponent<input id="sf-n" type="text" value="-5" maxlength="4"></label></div></div></div>
<button type="submit" class="sf-btn">Calculate</button><p class="sf-small">Use coefficients from 1 up to (but not including) 10 and whole-number exponents from −15 to 15. For division, choose coefficients with an exact terminating quotient.</p><p id="sf-error" class="sf-error" role="status"></p></form>
<div class="sf-question" id="sf-expression">(6 × 10⁷) × (4 × 10⁻⁵)</div>
<div class="sf-components"><div class="sf-component"><strong id="sf-left">6 × 4 = 24</strong><span>Coefficient calculation</span></div><div class="sf-component power"><strong id="sf-right">7 + (−5) = 2</strong><span>Exponent calculation</span></div></div>
<div class="sf-components"><div class="sf-component"><strong id="sf-raw">24</strong><span>Resulting coefficient</span></div><div class="sf-component power"><strong id="sf-raw-power">10²</strong><span>Resulting power of ten</span></div></div>
<div class="sf-equation" id="sf-computation">24 × 10²</div>
<div class="sf-controls"><button type="button" class="sf-btn secondary" id="sf-smaller">Coefficient ÷ 10 · exponent + 1</button><button type="button" class="sf-btn secondary" id="sf-larger">Coefficient × 10 · exponent − 1</button><button type="button" class="sf-btn" id="sf-normalise">Show standard form</button></div>
<p class="sf-step" id="sf-step">No adjustment made</p><div class="sf-equation" id="sf-equation" aria-live="polite">24 × 10² = 24 × 10²</div><p class="sf-status" id="sf-status" data-state="retry" role="status">The coefficient is too large. Divide it by 10 and add 1 to the exponent.</p>
</div>
<h3>Subtracting negative exponents</h3>
<p>Be particularly careful when dividing. Subtracting a negative exponent is the same as adding its positive opposite.</p>
<div class="sf-fraction-display"><math class="sf-math" display="block" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 times ten to the negative four divided by 6 times ten to the negative seven equals 0.5 times ten cubed equals 5 times ten squared"><mfrac><mrow><mn>3</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup></mrow><mrow><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>7</mn></mrow></msup></mrow></mfrac><mo>=</mo><mn>0.5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn><mo>−</mo><mo>(</mo><mo>−</mo><mn>7</mn><mo>)</mo></mrow></msup><mo>=</mo><mn>0.5</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup><mo>=</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mn>2</mn></msup></math></div>
<p>If the quotient does not terminate, retain exact working and use the degree of accuracy requested in the question. All practice questions on this page have exact terminating answers.</p>
<h3>Practise calculations</h3>
<div class="sf-builder"><div class="sf-controls"><label class="sf-field" for="sf-mode">Question type<select id="sf-mode"><option value="mult">Multiplication: no adjustment</option><option value="mult-adjust">Multiplication: adjust coefficient</option><option value="div">Division: no adjustment</option><option value="div-adjust">Division: adjust coefficient</option><option value="mixed" selected>Mixed practice</option></select></label><button type="button" id="sf-reset" class="sf-btn secondary">Reset practice</button></div>
<div class="sf-recall"><p id="sf-round" class="sf-small">Question 1</p><p id="sf-prompt">Calculate. Give your answer in standard form.</p><div id="sf-question" class="sf-question" aria-live="polite"></div>
<form id="sf-answer-form" novalidate><div class="sf-controls"><div class="sf-form-answer"><label class="sf-field" for="sf-answer-coefficient">Coefficient<input id="sf-answer-coefficient" type="text" maxlength="32" inputmode="decimal" autocomplete="off"></label><span class="sf-multiplier">× 10<sup>?</sup></span><label class="sf-field exponent" for="sf-answer-power">Exponent<input id="sf-answer-power" type="text" maxlength="5" autocomplete="off"></label></div><button type="submit" id="sf-check" class="sf-btn">Check answer</button></div></form>
<p id="sf-feedback" class="sf-feedback" role="status"></p><div class="sf-controls"><button type="button" id="sf-reveal" class="sf-btn secondary">Reveal answer</button><button id="sf-next" class="sf-btn" type="button" disabled>Next question</button></div><p id="sf-score" class="sf-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="sf-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> multiplying exponents instead of adding them; adding exponents during division; subtracting a negative incorrectly; leaving a coefficient outside the standard-form interval; changing the coefficient without compensating in the power.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to convert large and small numbers into standard form, and how to multiply and divide powers with the same base.</p></div>
</div>
<script>
(function(){
'use strict';
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(c=>c==='-'?'⁻':SUP[Number(c)]).join('');
const minus=n=>String(n).replace('-','−'),sf=(a,n)=>a+' × 10'+sup(n),paren=n=>n<0?'('+minus(n)+')':String(n);
function canonical(input){
 let s=String(input??'').trim().replace(/^\+/,'');
 if(s.length>32||!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return null;
 const [w,f='']=s.split('.'),whole=(w||'0').replace(/^0+(?=\d)/,'')||'0',frac=f.replace(/0+$/,'');
 return whole+(frac?'.'+frac:'');
}
function fraction(s){const [w,f='']=s.split('.');return [BigInt(w+f),10n**BigInt(f.length)];}
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
function decimal(n,d){
 const g=gcd(n,d);n/=g;d/=g;
 let t=d;while(t%2n===0n)t/=2n;while(t%5n===0n)t/=5n;if(t!==1n)throw Error('Choose coefficients with an exact terminating quotient.');
 let s=String(n/d),r=n%d;if(!r)return s;s+='.';
 while(r){r*=10n;s+=String(r/d);r%=d;}return s;
}
function shift(s,k){
 const [w,f='']=s.split('.'),digits=w+f,p=w.length+k;
 const raw=p<=0?'0.'+'0'.repeat(-p)+digits:p>=digits.length?digits+'0'.repeat(p-digits.length):digits.slice(0,p)+'.'+digits.slice(p);
 const [a,b='']=raw.split('.'),whole=a.replace(/^0+(?=\d)/,'')||'0',frac=b.replace(/0+$/,'');return whole+(frac?'.'+frac:'');
}
function normal(s){
 const [w,f='']=s.split('.');if(w==='0'&&!f)throw Error('Use a positive coefficient.');
 const k=w==='0'?-(f.search(/[1-9]/)+1):w.length-1;return {coefficient:shift(s,-k),adjustment:k};
}
function model(a,m,op,b,n){
 a=canonical(a);b=canonical(b);
 if(a===null||b===null||!(Number(a)>=1&&Number(a)<10&&Number(b)>=1&&Number(b)<10)||a.length>9||b.length>9)throw Error('Use coefficients from 1 up to (but not including) 10, with at most 7 decimal places.');
 if(!Number.isInteger(m)||!Number.isInteger(n)||Math.abs(m)>15||Math.abs(n)>15)throw Error('Use whole-number exponents from −15 to 15.');
 if(op!=='×'&&op!=='÷')throw Error('Choose multiplication or division.');
 const [an,ad]=fraction(a),[bn,bd]=fraction(b),raw=op==='×'?decimal(an*bn,ad*bd):decimal(an*bd,ad*bn),power=op==='×'?m+n:m-n,r=normal(raw);
 return {a,m,op,b,n,raw,power,coefficient:r.coefficient,adjustment:r.adjustment,exponent:power+r.adjustment};
}
const presets=[
 ['2',3,'×','4',5],['6',7,'×','4',-5],['3.2',-4,'×','5',-3],
 ['8',9,'÷','2',3],['3',-4,'÷','6',-7],['1.5',2,'÷','6',-3],['2.5',-4,'×','4',4],['4.8',-6,'÷','1.2',-6]
];
function expression(q){return '('+sf(q.a,q.m)+') '+q.op+' ('+sf(q.b,q.n)+')';}
function explanation(q){
 const e=minus(q.m)+(q.op==='×'?' + ':' − ')+paren(q.n)+' = '+minus(q.power);
 let tail=q.adjustment>0?' Divide the coefficient by 10 and increase the exponent by 1.':q.adjustment<0?' Multiply the coefficient by 10 and decrease the exponent by 1.':' The coefficient is already at least 1 and less than 10.';
 return q.a+' '+q.op+' '+q.b+' = '+q.raw+'; '+e+'.'+tail+' Answer: '+sf(q.coefficient,q.exponent)+'.';
}
function questions(mode){
 const all=[];
 const banks=[
 ['mult',['2,3,4,5','3,-4,2,7','1.5,6,4,-2','2.1,-3,3,-2','1.2,7,5,0','1.25,-6,4,6','1.8,4,5,-8','2.4,0,3,-3','1.01,-4,8,1','3.3,5,3,-8','1.6,-5,6,2','1.25,3,7,-6'],'×'],
 ['mult-adjust',['5,3,6,2','4,-2,7,5','3.2,-4,5,-3','6.5,7,2,-4','2.5,-3,4,2','8.2,0,9,0','9.5,3,8,-3','4.2,-5,2.5,3','3.6,-2,3,-2','9.9,2,9,-5','8.4,5,5,-3','6.25,-8,8,4'],'×'],
 ['div',['8,9,2,3','6,-4,3,-7','7.5,5,1.5,-3','9.6,-5,2.4,2','8.4,4,2.1,-4','5.5,0,2,2','9,-2,3,3','8,-8,8,-8','4.8,2,1.2,2','6.25,6,2.5,-6','8.25,-3,1.5,4','3.2,5,2,-2'],'÷'],
 ['div-adjust',['3,-4,6,-7','2,8,8,4','1.5,2,6,-3','4,0,8,2','1.2,-7,4,-5','2.4,6,6,3','1.25,5,5,-2','3.2,-4,8,-4','4.5,-5,9,2','2.7,4,6,-3','1.2,-3,8,1','5.6,8,8,-2'],'÷']
 ];
 for(const [group,rows,op] of banks)for(const row of rows){const [a,m,b,n]=row.split(',');all.push({...model(a,+m,op,b,+n),group,id:'q'+all.length});}
 return mode==='mixed'?all:all.filter(q=>q.group===mode);
}
function grade(q,answer){
 const at=String(answer[0]??'').trim(),nt=String(answer[1]??'').trim().replace('−','-');
 if(!at||!nt)return {state:'empty',message:'Enter both the coefficient and exponent.'};
 const a=canonical(at);if(a===null||a==='0'||!/^[-+]?\d+$/.test(nt)||Math.abs(Number(nt))>100)return {state:'retry',message:'Enter a positive decimal coefficient and a whole-number exponent.'};
 const n=Number(nt),r=normal(a);
 if(r.coefficient===q.coefficient&&n+r.adjustment===q.exponent){
  if(r.adjustment===0)return {state:'correct',message:'Correct! '+explanation(q)};
  return {state:'retry',message:'The value is correct, but the coefficient must be at least 1 and less than 10. Adjust the coefficient and compensate with the exponent.'};
 }
 if(a===q.coefficient)return {state:'retry',message:'Your coefficient is correct. Check the index law and any adjustment to the exponent.'};
 const rawPower=q.op==='×'?q.m+q.n:q.m-q.n;
 if(n===rawPower&&q.adjustment!==0)return {state:'retry',message:'Check the coefficient calculation and whether you need to adjust the exponent to put the answer in standard form.'};
 return {state:'retry',message:'Work out '+q.a+' '+q.op+' '+q.b+' and '+minus(q.m)+(q.op==='×'?' + ':' − ')+paren(q.n)+' separately, then adjust into standard form.'};
}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,normal,shift,grade,questions,presets,expression,explanation};
if(typeof document==='undefined')return;
function setup(){
 const by=id=>document.getElementById('sf-'+id),preset=by('preset');if(!preset)return;
 const form=by('custom-form'),a=by('a'),m=by('m'),b=by('b'),n=by('n'),op=by('op'),error=by('error'),status=by('status'),left=by('left'),right=by('right'),final=by('equation'),step=by('step'),smaller=by('smaller'),larger=by('larger'),norm=by('normalise'),raw=by('raw'),rawPower=by('raw-power'),computation=by('computation');
 let q,adjust=0;
 function render(){
  by('expression').textContent=expression(q);
  left.textContent=q.a+' '+q.op+' '+q.b+' = '+q.raw;
  right.textContent=minus(q.m)+(q.op==='×'?' + ':' − ')+paren(q.n)+' = '+minus(q.power);
  raw.textContent=q.raw;rawPower.textContent='10'+sup(q.power);
  computation.textContent=sf(q.raw,q.power);
  const c=shift(q.raw,-adjust),p=q.power+adjust,ok=adjust===q.adjustment;
  step.textContent=adjust===0?'No adjustment made':adjust>0?'Coefficient ÷ '+10**adjust+'; exponent + '+adjust:'Coefficient × '+10**(-adjust)+'; exponent − '+(-adjust);
  final.textContent=sf(q.raw,q.power)+' = '+sf(c,p);
  status.dataset.state=ok?'correct':'retry';
  status.textContent=ok?'This is standard form: the coefficient is at least 1 and less than 10.':Number(c)>=10?'The coefficient is too large. Divide it by 10 and add 1 to the exponent.':'The coefficient is too small. Multiply it by 10 and subtract 1 from the exponent.';
  smaller.disabled=adjust>=2;larger.disabled=adjust<=-2;
 }
 function load(v){q=model(...v);[a.value,m.value,op.value,b.value,n.value]=v.map(String);adjust=0;error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const x of [a,m,b,n,op])x.addEventListener('input',()=>{preset.value='custom';});
 form.addEventListener('submit',e=>{e.preventDefault();try{
  const mt=m.value.trim().replace('−','-'),nt=n.value.trim().replace('−','-');
  if(!/^[-+]?\d+$/.test(mt)||!/^[-+]?\d+$/.test(nt))throw Error('Enter both exponents as whole numbers.');
  load([a.value,+mt,op.value,b.value,+nt]);preset.value='custom';
 }catch(e){error.textContent=e.message;}});
 smaller.addEventListener('click',()=>{if(adjust<2){adjust++;render();}});larger.addEventListener('click',()=>{if(adjust>-2){adjust--;render();}});
 norm.addEventListener('click',()=>{adjust=q.adjustment;render();});
 load(presets[1]);
 const mode=by('mode'),question=by('question'),prompt=by('prompt'),round=by('round'),fa=by('answer-coefficient'),fn=by('answer-power'),feedback=by('feedback'),check=by('check'),reveal=by('reveal'),next=by('next'),score=by('score');
 let pool=[],i=0,item,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.textContent=message;feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){fa.disabled=fn.disabled=check.disabled=reveal.disabled=on;}
 function nextItem(){item=pool[i];prompt.textContent='Calculate. Give your answer in standard form.';question.textContent=expression(item);fa.value=fn.value='';attempted=finished=false;next.disabled=true;freeze(false);say('');update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(item,[fa.value,fn.value]);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 for(const x of [fa,fn])x.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;fa.value=item.coefficient;fn.value=String(item.exponent);say(explanation(item));freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
