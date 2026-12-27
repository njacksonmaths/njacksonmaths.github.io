---
layout: skill
title: Bounds for Multiplication and Division
skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-multiplication-and-division
objective: Combine the bounds of two independent positive quantities to find the exact lower and upper bounds of their product or quotient.
hero:
  left: 6.5 × 3.5
  right: '22.75'
  caption: For a product of positive values, multiply the two lower bounds.
video_id: ''
video_title: Bounds for multiplication and division
video_plan:
- Recap finding the individual lower and upper bounds of positive rounded measurements.
- Use a 2 × 2 table to compare all four endpoint combinations of a product. Explain why increasing a positive factor increases the product.
- 'Investigate division: increasing the positive denominator decreases the quotient. Choose opposite bounds, as with subtraction.'
- Work with mixed decimal and significant-figure precisions and appropriate units, such as area and speed.
- Keep quotient bounds exact as fractions when they do not terminate. For example, 1/3 = 0.3̇, not 0.33.
- Explain which endpoints are attainable and why these simple rules assume independence and positive quantities, with the denominator bounded away from zero.
examples:
- heading: Area of a rectangle
  prompt: A rectangle has sides 7 cm and 4 cm, both to the nearest centimetre. Find the lower and upper bounds for its area.
  steps:
  - 'Write the original intervals: 6.5 ≤ A < 7.5 and 3.5 ≤ B < 4.5.'
  - For the lower bound, multiply the two lower bounds. For the upper bound, multiply the two upper bounds.
  - Lower bound = 6.5 × 3.5 = 22.75 cm².
  - Upper bound = 7.5 × 4.5 = 33.75 cm².
  answer: Lower bound = 22.75 cm²; upper bound = 33.75 cm²
  note: Both dimensions are positive, so increasing either dimension increases the area.
- heading: Product with different accuracies
  prompt: A rectangle is 4.2 m long to one decimal place and 2.30 m wide to two decimal places. Find both bounds of its area.
  steps:
  - 'Write the original intervals: 4.15 ≤ A < 4.25 and 2.295 ≤ B < 2.305.'
  - For the lower bound, multiply the two lower bounds. For the upper bound, multiply the two upper bounds.
  - Lower bound = 4.15 × 2.295 = 9.52425 m².
  - Upper bound = 4.25 × 2.305 = 9.79625 m².
  answer: Lower bound = 9.52425 m²; upper bound = 9.79625 m²
  note: Retain the exact product rather than rounding it to the precision of the dimensions.
- heading: Quotient with a recurring lower limit
  prompt: 1 ≤ A < 2 and 2 ≤ B < 3. Find both bounds of A ÷ B.
  steps:
  - 'Write the original intervals: 1 ≤ A < 2 and 2 ≤ B < 3.'
  - For the lower bound, divide the lower bound of A by the upper bound of B. For the upper bound, divide the upper bound of A by the lower bound of B.
  - Lower bound = 1 ÷ 3 = 1/3.
  - Upper bound = 2 ÷ 2 = 1.
  answer: Lower bound = 1/3; upper bound = 1
  note: The lower bound 1/3 = 0.3̇ is exact. Do not replace it with the rounded decimal 0.33.
- heading: Divide rounded measurements
  prompt: A is 24 and B is 4, both to the nearest whole number. Find both bounds of A ÷ B.
  steps:
  - 'Write the original intervals: 23.5 ≤ A < 24.5 and 3.5 ≤ B < 4.5.'
  - For the lower bound, divide the lower bound of A by the upper bound of B. For the upper bound, divide the upper bound of A by the lower bound of B.
  - Lower bound = 23.5 ÷ 4.5 = 47/9.
  - Upper bound = 24.5 ÷ 3.5 = 7.
  answer: Lower bound = 47/9; upper bound = 7
  note: The lower bound is 47/9 = 5.2̇; the upper bound is 7. Both are excluded.
diagnostic:
- prompt: 4 ≤ A < 5 and 2 ≤ B < 3. What is the upper bound of A × B?
  options:
  - text: '8'
    correct: false
    feedback: 'This is the lower bound: 4 × 2.'
  - text: '15'
    correct: true
    feedback: 'Correct. Multiply the two upper bounds: 5 × 3 = 15.'
  - text: '12'
    correct: false
    feedback: This uses the lower bound of A.
  - text: '10'
    correct: false
    feedback: This uses the lower bound of B.
- prompt: 10 ≤ A < 12 and 3 ≤ B < 4. Which calculation gives the upper bound of A ÷ B?
  options:
  - text: 10 ÷ 3
    correct: false
    feedback: Use the largest numerator to maximise the quotient.
  - text: 12 ÷ 4
    correct: false
    feedback: Using the largest denominator makes the quotient smaller.
  - text: 12 ÷ 3
    correct: true
    feedback: Correct. Largest numerator divided by smallest denominator.
  - text: 10 ÷ 4
    correct: false
    feedback: This gives the lower bound.
- prompt: 1 ≤ A < 2 and 2 ≤ B < 3. What is the exact lower bound of A ÷ B?
  options:
  - text: 1/3
    correct: true
    feedback: Correct. Use the lower numerator and upper denominator. The fraction is exact.
  - text: '0.33'
    correct: false
    feedback: This is rounded and is not exactly equal to one third.
  - text: '0.5'
    correct: false
    feedback: This divides the two lower bounds.
  - text: '1'
    correct: false
    feedback: This is the upper bound.
practice:
- heading: Choose and calculate the correct endpoint combination
  items:
  - prompt: 3 ≤ A < 4 and 5 ≤ B < 6. Find the lower bound of A × B.
    answer_type: number
    answer: '15'
    solution: 'Write the original intervals: 3 ≤ A < 4 and 5 ≤ B < 6. For the lower bound, multiply the two lower bounds. For the upper bound, multiply the two upper bounds. Lower bound = 3 × 5 = 15. Upper bound = 4 × 6 = 24. The resulting error interval is 15 ≤ A × B < 24.'
  - prompt: 8 ≤ A < 9 and 2 ≤ B < 3. Find the upper bound of A × B.
    answer_type: number
    answer: '27'
    solution: 'Write the original intervals: 8 ≤ A < 9 and 2 ≤ B < 3. For the lower bound, multiply the two lower bounds. For the upper bound, multiply the two upper bounds. Lower bound = 8 × 2 = 16. Upper bound = 9 × 3 = 27. The resulting error interval is 16 ≤ A × B < 27.'
  - prompt: 12 ≤ A < 16 and 4 ≤ B < 5. Find the lower bound of A ÷ B.
    answer_type: fraction
    answer: '2.4'
    solution: 'Write the original intervals: 12 ≤ A < 16 and 4 ≤ B < 5. For the lower bound, divide the lower bound of A by the upper bound of B. For the upper bound, divide the upper bound of A by the lower bound of B. Lower bound = 12 ÷ 5 = 2.4. Upper bound = 16 ÷ 4 = 4. The resulting error interval is 2.4 < A ÷ B < 4.'
    input_hint: Enter an exact fraction using / or an exact terminating decimal.
  - prompt: 15 ≤ A < 18 and 2 ≤ B < 3. Which calculation gives the upper bound of A ÷ B?
    answer_type: choice
    choices:
    - 15 ÷ 2
    - 18 ÷ 3
    - 18 ÷ 2
    - 15 ÷ 3
    answer: 18 ÷ 2
    solution: 'Write the original intervals: 15 ≤ A < 18 and 2 ≤ B < 3. For the lower bound, divide the lower bound of A by the upper bound of B. For the upper bound, divide the upper bound of A by the lower bound of B. Lower bound = 15 ÷ 3 = 5. Upper bound = 18 ÷ 2 = 9. The resulting error interval is 5 < A ÷ B < 9.'
- heading: Find both bounds
  items:
  - prompt: A rectangle has sides 9 cm and 6 cm, each to the nearest centimetre. Find both bounds of its area.
    answer_type: multi_part
    parts:
    - label: Lower bound (cm²)
      answer_type: number
      answer: '46.75'
    - label: Upper bound (cm²)
      answer_type: number
      answer: '61.75'
    solution: 'Write the original intervals: 8.5 ≤ A < 9.5 and 5.5 ≤ B < 6.5. For the lower bound, multiply the two lower bounds. For the upper bound, multiply the two upper bounds. Lower bound = 8.5 × 5.5 = 46.75 cm². Upper bound = 9.5 × 6.5 = 61.75 cm². The resulting error interval is 46.75 ≤ A × B < 61.75.'
  - prompt: A rectangle has dimensions 5.2 m to 1 decimal place and 2.35 m to 2 decimal places. Find both bounds of its area.
    answer_type: multi_part
    parts:
    - label: Lower bound (m²)
      answer_type: number
      answer: '12.07675'
    - label: Upper bound (m²)
      answer_type: number
      answer: '12.36375'
    solution: 'Write the original intervals: 5.15 ≤ A < 5.25 and 2.345 ≤ B < 2.355. For the lower bound, multiply the two lower bounds. For the upper bound, multiply the two upper bounds. Lower bound = 5.15 × 2.345 = 12.07675 m². Upper bound = 5.25 × 2.355 = 12.36375 m². The resulting error interval is 12.07675 ≤ A × B < 12.36375.'
  - prompt: A is 30 and B is 6, each rounded to the nearest whole number. Find both exact bounds of A ÷ B.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: fraction
      answer: 59/13
      input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
    - label: Upper bound
      answer_type: fraction
      answer: 61/11
      input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
    solution: 'Write the original intervals: 29.5 ≤ A < 30.5 and 5.5 ≤ B < 6.5. For the lower bound, divide the lower bound of A by the upper bound of B. For the upper bound, divide the upper bound of A by the lower bound of B. Lower bound = 29.5 ÷ 6.5 = 59/13. Upper bound = 30.5 ÷ 5.5 = 61/11. The resulting error interval is 59/13 < A ÷ B < 61/11.'
  - prompt: A is 7.5 and B is 1.5, both to one decimal place. Find both exact bounds of A ÷ B.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: fraction
      answer: 149/31
      input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
    - label: Upper bound
      answer_type: fraction
      answer: 151/29
      input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
    solution: 'Write the original intervals: 7.45 ≤ A < 7.55 and 1.45 ≤ B < 1.55. For the lower bound, divide the lower bound of A by the upper bound of B. For the upper bound, divide the upper bound of A by the lower bound of B. Lower bound = 7.45 ÷ 1.55 = 149/31. Upper bound = 7.55 ÷ 1.45 = 151/29. The resulting error interval is 149/31 < A ÷ B < 151/29.'
- heading: Apply bounds in context
  items:
  - prompt: A rectangle has sides 1.0 m and 0.83 m, both to 2 significant figures. Find the bounds of its area.
    answer_type: multi_part
    parts:
    - label: Lower bound (m²)
      answer_type: number
      answer: '0.820875'
    - label: Upper bound (m²)
      answer_type: number
      answer: '0.87675'
    solution: 'Write the original intervals: 0.995 ≤ A < 1.05 and 0.825 ≤ B < 0.835. For the lower bound, multiply the two lower bounds. For the upper bound, multiply the two upper bounds. Lower bound = 0.995 × 0.825 = 0.820875 m². Upper bound = 1.05 × 0.835 = 0.87675 m². The resulting error interval is 0.820875 ≤ A × B < 0.87675.'
  - prompt: Distance is 35 km truncated to an integer. Time is 1.2 h truncated to one decimal place. Find exact bounds of the average speed.
    answer_type: multi_part
    parts:
    - label: Lower bound (km/h)
      answer_type: fraction
      answer: 350/13
      input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
    - label: Upper bound (km/h)
      answer_type: fraction
      answer: '30'
      input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
    solution: 'Write the original intervals: 35 ≤ A < 36 and 1.2 ≤ B < 1.3. For the lower bound, divide the lower bound of A by the upper bound of B. For the upper bound, divide the upper bound of A by the lower bound of B. Lower bound = 35 ÷ 1.3 = 350/13 km/h. Upper bound = 36 ÷ 1.2 = 30 km/h. The resulting error interval is 350/13 < A ÷ B < 30.'
  - prompt: A rectangle has sides 2.5 m and 3.5 m, each to one decimal place. Is its area guaranteed to be less than 9.1 m²?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'Yes'
    solution: The upper bound is 2.55 × 3.55 = 9.0525 m², below 9.1 m².
  - prompt: A is 20 and B is 4, both to the nearest whole number. Is A ÷ B guaranteed to be at least 5?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'No'
    solution: For example, A = 19.5 and B = 4.4 are both possible; 19.5 ÷ 4.4 is less than 5. The lower bound is 19.5 ÷ 4.5 = 13/3, which is less than 5.
challenge:
  prompt: A cyclist travels 28 km to the nearest kilometre in 1.5 hours to one decimal place. Find the exact lower and upper bounds of the average speed in km/h. Is the average speed guaranteed to be greater than 18 km/h?
  answer_type: multi_part
  parts:
  - label: Lower bound (km/h)
    answer_type: fraction
    answer: 550/31
    input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
  - label: Upper bound (km/h)
    answer_type: fraction
    answer: 570/29
    input_hint: Enter an exact fraction using / or an exact decimal if it terminates.
  - label: Guaranteed greater than 18 km/h?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'No'
  solution: 27.5 ≤ d < 28.5 and 1.45 ≤ t < 1.55. Lower bound = 27.5 ÷ 1.55 = 550/31. Upper bound = 28.5 ÷ 1.45 = 570/29. Both limits are excluded. For example d = 27.5 and t = 1.54 give speed below 18 km/h, so the guarantee cannot be made.
related:
- kind: Prerequisite
  title: Finding Upper and Lower Bounds
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--finding-upper-and-lower-bounds
  description: Find exact bounds for each input measurement.
- kind: Prerequisite
  title: Multiplying Decimals by Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-decimals-by-decimals
  description: Multiply decimal endpoints accurately.
- kind: Prerequisite
  title: Dividing by Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-by-decimals
  description: Divide decimal endpoints accurately.
- kind: Related skill
  title: Bounds for Addition and Subtraction
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-addition-and-subtraction
  description: Combine endpoints of sums and differences.
- kind: Related skill
  title: Error Intervals for Truncated Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--error-intervals-for-truncated-values
  description: Find input intervals for truncated measurements.
- kind: Next skill
  title: Bounds in Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-in-multi-step-calculations
  description: Propagate limits through more than one operation.
---
<style>
.bmd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),1fr));gap:12px;margin:12px 0}
.bmd-card,.bmd-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.bmd-card h4,.bmd-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.bmd-small{font-size:.88rem;color:#526877}
.bmd-eq{font-size:clamp(1.1rem,3vw,1.4rem);font-weight:750;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.bmd-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.bmd-table{border-collapse:separate;border-spacing:4px;width:100%;font-variant-numeric:tabular-nums;table-layout:fixed;min-width:294px}
.bmd-table th{padding:8px;background:#e9f0f5;color:#23445e;font-size:.82rem;text-align:center;border-radius:6px;overflow-wrap:anywhere}
.bmd-table td{padding:8px;background:#f6f9fb;border:1px solid #d5e0e8;border-radius:6px;text-align:center;color:#23445e;vertical-align:middle;font-weight:600;overflow-wrap:anywhere}
.bmd-table .bmd-min{background:#e4f4ef;border-color:#aacfc6;color:#075d55}
.bmd-table .bmd-max{background:#e7f0fa;border-color:#99b8dc;color:#175185}
.bmd-table .bmd-matrix-cell{padding:0;overflow:hidden}
.bmd-corner{display:block;width:100%;min-height:75px;padding:9px 5px;font:inherit;font-size:.86rem;color:#23445e;background:transparent;border:0;cursor:pointer;overflow-wrap:anywhere}
.bmd-corner[data-lower=true]{background:#e4f4ef;color:#075d55;box-shadow:inset 0 0 0 2px #08786f}
.bmd-corner[data-upper=true]{background:#e7f0fa;color:#175185;box-shadow:inset 0 0 0 2px #296ca7}
.bmd-corner[data-lower=true][data-upper=true]{background:#fff3dd;color:#7a5010;box-shadow:inset 0 0 0 2px #b57e27}
.bmd-corner .bmd-choice-mark{display:block;font-weight:800;font-size:.77rem;min-height:1.2em;margin-top:4px}
.bmd-result{display:block;font-size:1.11rem;font-weight:800;margin-top:3px}
.bmd-targets{display:flex;flex-wrap:wrap;gap:8px;margin:9px 0}
.bmd-target{font:inherit;font-weight:700;color:#23445e;background:#fff;border:1px solid #9bb2c0;border-radius:8px;padding:8px 12px;cursor:pointer}
.bmd-target[aria-pressed=true]{border:2px solid #08786f;background:#e4f4ef;color:#075d55;padding:7px 11px}
.bmd-target:focus-visible,.bmd-corner:focus-visible,.bmd-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:-3px}
.bmd-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.bmd-panel{margin-top:10px}.bmd-panel[hidden]{display:none!important}
.bmd-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.bmd-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.bmd-field select,.bmd-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.bmd-field input[aria-invalid=true]{border:2px solid #a63b25}
.bmd-fields,.bmd-bounds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:9px 0}
.bmd-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.bmd-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.bmd-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.bmd-feedback[data-state=correct]{color:#075d55}.bmd-feedback[data-state=retry]{color:#a63b25}
.bmd-limit{border:1px solid #aacfc6;background:#e4f4ef;color:#075d55;border-radius:8px;padding:10px;min-width:0}
.bmd-limit.upper{border-color:#99b8dc;background:#e7f0fa;color:#175185}
.bmd-limit strong{display:block;font-size:clamp(1.15rem,3vw,1.5rem);overflow-wrap:anywhere}
.bmd-limit span{font-size:.84rem}
.bmd-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.bmd-custom summary{cursor:pointer;color:#23445e;font-weight:750}
.bmd-interval{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
.bmd-slider-label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;color:#23445e;font-variant-numeric:tabular-nums}
.bmd-slider{width:100%;accent-color:#08786f;min-height:32px}
.bmd-slider-end{display:flex;justify-content:space-between;gap:8px;font-size:.8rem;color:#526877;overflow-wrap:anywhere}
.bmd-axis{position:relative;margin:22px 12px 13px;height:52px}
.bmd-track{position:absolute;left:0;right:0;top:24px;height:6px;background:#138779;border-radius:4px}
.bmd-dot{position:absolute;width:15px;height:15px;top:20px;transform:translateX(-50%);border-radius:50%;border:2px solid #08786f;background:#08786f;z-index:1}
.bmd-dot.open{background:#fff}.bmd-dot.left{left:0}.bmd-dot.right{right:0;transform:translateX(50%)}
.bmd-marker{position:absolute;left:50%;top:0;transform:translateX(-50%);color:#23445e;font-size:1.1rem;z-index:2}
@media(max-width:480px){.bmd-explorer,.bmd-panel{padding:10px}.bmd-btn{font-size:.87rem}.bmd-table td,.bmd-table th{padding:6px}.bmd-table .bmd-matrix-cell{padding:0}}
@media print{.bmd-controls,.bmd-targets,.bmd-slider,.bmd-feedback{display:none!important}}
/* Fractions remain typeset, and explicit CSS dots align over the digits. */
.mx-fraction{display:inline-grid!important;grid-template-rows:auto auto;align-items:center;vertical-align:middle;text-align:center;line-height:1.05!important;font-variant-numeric:tabular-nums;min-width:1.12em;margin:0 .09em;font-weight:inherit;max-width:100%}
.mx-fraction>.mx-top{display:block;border-bottom:1.5px solid currentColor;padding:0 .15em .11em;line-height:1.1!important;overflow-wrap:anywhere}
.mx-fraction>.mx-bottom{display:block;padding:.11em .15em 0;line-height:1.1!important;overflow-wrap:anywhere}
.nj-recurring{display:inline-block!important;white-space:nowrap;vertical-align:baseline;font-variant-numeric:tabular-nums;letter-spacing:normal;line-height:inherit!important}
.nj-recurring-digit{display:inline-block!important;position:relative!important;vertical-align:baseline;line-height:1.05!important;padding-top:.24em;text-align:center;white-space:nowrap}
.nj-recurring-digit::before{content:"";position:absolute;left:50%;top:.035em;width:.135em;height:.135em;transform:translateX(-50%);background:currentColor;border-radius:50%;pointer-events:none}
.bmd-limit strong{line-height:1.4}.bmd-equation-number{display:inline-block;max-width:100%}
</style>

<div class="knowledge-text">
<h3>Start with the individual bounds</h3>
<p>First find the exact lower and upper bounds of the original measurements. In this skill, assume both quantities are <strong>positive and independent</strong>, and can vary within their own intervals. The lower endpoints are included and the upper endpoints excluded. For division, the divisor must have a strictly positive lower bound.</p>
<h3>Multiplication: lower × lower, upper × upper</h3>
<p>Suppose 4 ≤ A &lt; 5 and 2 ≤ B &lt; 3. For positive quantities, increasing either quantity increases the product. Compare the four endpoint combinations below.</p>
<div class="bmd-table-wrap"><table class="bmd-table"><thead><tr><th scope="col">A × B</th><th scope="col">B lower: 2</th><th scope="col">B upper: 3</th></tr></thead><tbody><tr><th scope="row">A lower: 4</th><td class="bmd-min">4 × 2<span class="bmd-result">= 8</span>Lower bound</td><td class="">4 × 3<span class="bmd-result">= 12</span></td></tr><tr><th scope="row">A upper: 5</th><td class="">5 × 2<span class="bmd-result">= 10</span></td><td class="bmd-max">5 × 3<span class="bmd-result">= 15</span>Upper bound</td></tr></tbody></table></div>
<div class="bmd-grid"><div class="bmd-card"><h4>Lower bound of a product</h4><p class="bmd-eq">Lower A × Lower B</p><p>4 × 2 = 8</p></div><div class="bmd-card"><h4>Upper bound of a product</h4><p class="bmd-eq">Upper A × Upper B</p><p>5 × 3 = 15</p></div></div>
<p class="bmd-interval">8 ≤ A × B &lt; 15</p><p>The lower bound is attained when A = 4 and B = 2. The upper bound is an exact limit, not an attainable product.</p>
<h3>Division: reverse the choice for the denominator</h3>
<p>Suppose 10 ≤ A &lt; 12 and 3 ≤ B &lt; 4. Increasing a positive numerator increases the quotient; increasing the positive denominator decreases it.</p>
<div class="bmd-table-wrap"><table class="bmd-table"><thead><tr><th scope="col">A ÷ B</th><th scope="col">B lower: 3</th><th scope="col">B upper: 4</th></tr></thead><tbody><tr><th scope="row">A lower: 10</th><td class="">10 ÷ 3<span class="bmd-result">= <span class="mx-fraction" aria-label="10 over 3"><span class="mx-top" aria-hidden="true">10</span><span class="mx-bottom" aria-hidden="true">3</span></span></span></td><td class="bmd-min">10 ÷ 4<span class="bmd-result">= 2.5</span>Lower bound</td></tr><tr><th scope="row">A upper: 12</th><td class="bmd-max">12 ÷ 3<span class="bmd-result">= 4</span>Upper bound</td><td class="">12 ÷ 4<span class="bmd-result">= 3</span></td></tr></tbody></table></div>
<div class="bmd-grid"><div class="bmd-card"><h4>Lower bound of a quotient</h4><p class="bmd-eq">Lower A ÷ Upper B</p><p>10 ÷ 4 = 2.5</p></div><div class="bmd-card"><h4>Upper bound of a quotient</h4><p class="bmd-eq">Upper A ÷ Lower B</p><p>12 ÷ 3 = 4</p></div></div>
<p class="bmd-interval">2.5 &lt; A ÷ B &lt; 4</p><p>Neither limit is attainable: the lower limit needs B = 4, which is excluded, and the upper requires A = 12, which is also excluded. The numbers 2.5 and 4 are still the exact bounds.</p>
<h3>Calculate the original bounds before combining them</h3>
<div class="bmd-grid"><div class="bmd-card"><h4>Area of a rectangle</h4><p>7 cm by 4 cm, both to the nearest centimetre.</p><p>6.5 ≤ A &lt; 7.5<br>3.5 ≤ B &lt; 4.5</p><p>Lower: 6.5 × 3.5 = 22.75 cm²</p><p>Upper: 7.5 × 4.5 = 33.75 cm²</p><div class="bmd-bounds"><div class="bmd-limit"><span>Lower bound</span><strong>22.75</strong></div><div class="bmd-limit upper"><span>Upper bound</span><strong>33.75</strong></div></div></div>
<div class="bmd-card"><h4>Average speed</h4><p>Distance 120 km to the nearest kilometre; time 2.0 h to one decimal place.</p><p>119.5 ≤ d &lt; 120.5<br>1.95 ≤ t &lt; 2.05</p><p>Lower: 119.5 ÷ 2.05 = <span class="mx-fraction" aria-label="2390 over 41"><span class="mx-top" aria-hidden="true">2390</span><span class="mx-bottom" aria-hidden="true">41</span></span> km/h</p><p>Upper: 120.5 ÷ 1.95 = <span class="mx-fraction" aria-label="2410 over 39"><span class="mx-top" aria-hidden="true">2410</span><span class="mx-bottom" aria-hidden="true">39</span></span> km/h</p><div class="bmd-bounds"><div class="bmd-limit"><span>Lower bound</span><strong><span class="mx-fraction" aria-label="2390 over 41"><span class="mx-top" aria-hidden="true">2390</span><span class="mx-bottom" aria-hidden="true">41</span></span></strong></div><div class="bmd-limit upper"><span>Upper bound</span><strong><span class="mx-fraction" aria-label="2410 over 39"><span class="mx-top" aria-hidden="true">2410</span><span class="mx-bottom" aria-hidden="true">39</span></span></strong></div></div></div></div>
<h3>Keep non-terminating answers exact</h3>
<div class="bmd-card"><h4>Example: 1 ≤ A &lt; 2 and 2 ≤ B &lt; 3</h4>
<p>The lower bound is 1 ÷ 3 = <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="nj-recurring" aria-label="0.3̇">0.<span class="nj-recurring-digit">3</span></span>. The upper bound is 2 ÷ 2 = 1.</p><p class="bmd-interval"><span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> &lt; A ÷ B &lt; 1</p><p>Use the exact fraction, rather than 0.33 or another rounded value. If a question explicitly requests an approximate answer, retain the exact value during calculation and round only as instructed.</p></div>
<h3>Explore endpoint combinations</h3>

<div class="bmd-explorer" id="bmd-explorer">
<div class="bmd-controls"><label class="bmd-field" for="bmd-preset">Scenario<select id="bmd-preset"><option value="0">1. Product of given intervals</option><option value="1">2. Area from rounded whole numbers</option><option value="2">3. Area from mixed precision</option><option value="3">4. Product at a significant-figure boundary</option><option value="4">5. Product of truncated lengths</option><option value="5">6. Small decimal measurements</option><option value="6">7. Quotient of given intervals</option><option value="7">8. Quotient with a recurring bound</option><option value="8">9. Speed from rounded measurements</option><option value="9">10. Quotient of rounded integers</option><option value="10">11. Quotient at a significant-figure boundary</option><option value="11">12. Quotient of truncated measurements</option><option value="custom">Custom intervals</option></select></label><button id="bmd-next" class="bmd-btn secondary" type="button">Next example</button><button id="bmd-reset" class="bmd-btn secondary" type="button">Reset</button></div>
<details class="bmd-custom"><summary>Create your own example</summary><form id="bmd-custom-form" novalidate><div class="bmd-fields"><label class="bmd-field" for="bmd-custom-al">A lower bound<input id="bmd-custom-al" type="text" maxlength="28" autocomplete="off"></label><label class="bmd-field" for="bmd-custom-au">A upper bound<input id="bmd-custom-au" type="text" maxlength="28" autocomplete="off"></label><label class="bmd-field" for="bmd-custom-bl">B lower bound<input id="bmd-custom-bl" type="text" maxlength="28" autocomplete="off"></label><label class="bmd-field" for="bmd-custom-bu">B upper bound<input id="bmd-custom-bu" type="text" maxlength="28" autocomplete="off"></label></div><div class="bmd-controls"><label class="bmd-field" for="bmd-custom-op">Operation<select id="bmd-custom-op"><option value="×">A × B</option><option value="÷">A ÷ B</option></select></label><button class="bmd-btn" type="submit">Use example</button></div></form><p class="bmd-small">Enter strictly positive endpoints (up to 999999 and at most 6 decimal places). Both intervals include their lower bound, exclude their upper bound and can vary independently.</p><p class="bmd-feedback" id="bmd-custom-feedback" role="status"></p></details>
<div class="bmd-panel"><h4>1. Choose the two endpoint combinations</h4><p id="bmd-question"></p><p class="bmd-eq" id="bmd-a-range"></p><p class="bmd-eq" id="bmd-b-range"></p><p>Choose which bound you are finding, then select a cell. After choosing the lower bound, select the upper bound.</p><div class="bmd-targets"><button id="bmd-target-l" class="bmd-target" type="button" aria-pressed="true">Choose lower bound</button><button id="bmd-target-u" class="bmd-target" type="button" aria-pressed="false">Choose upper bound</button></div><div class="bmd-table-wrap"><table class="bmd-table" id="bmd-matrix" aria-label="Endpoint combinations"></table></div><div class="bmd-controls"><button id="bmd-pair-check" class="bmd-btn" type="button">Check combinations</button><button id="bmd-pair-reveal" class="bmd-btn secondary" type="button">Reveal combinations</button></div><p id="bmd-pair-feedback" class="bmd-feedback" role="status"></p></div>
<div id="bmd-bounds-panel" class="bmd-panel" hidden><h4>2. Calculate the exact bounds</h4><p>For a quotient that does not terminate, enter an exact fraction using / (for example, 1/3).</p><form id="bmd-bounds-form" novalidate><div class="bmd-fields"><label class="bmd-field" for="bmd-lower">Lower bound<span id="bmd-lower-combo" class="bmd-eq"></span><input id="bmd-lower" type="text" maxlength="80" autocomplete="off"></label><label class="bmd-field" for="bmd-upper">Upper bound<span id="bmd-upper-combo" class="bmd-eq"></span><input id="bmd-upper" type="text" maxlength="80" autocomplete="off"></label></div><div class="bmd-controls"><button class="bmd-btn" type="submit">Check bounds</button><button id="bmd-bounds-reveal" class="bmd-btn secondary" type="button">Reveal bounds</button></div></form><p id="bmd-bounds-feedback" class="bmd-feedback" role="status"></p></div>
<div id="bmd-explore-panel" class="bmd-panel" hidden><h4>3. Test actual values within the intervals</h4><p id="bmd-summary" class="bmd-interval"></p><div class="bmd-bounds"><div class="bmd-limit"><span>Lower bound</span><strong id="bmd-lb"></strong></div><div class="bmd-limit upper"><span>Upper bound</span><strong id="bmd-ub"></strong></div></div><p id="bmd-range-note"></p><label class="bmd-slider-label" for="bmd-slider-a"><span>Actual A</span><strong id="bmd-a-value"></strong></label><input type="range" class="bmd-slider" id="bmd-slider-a" min="0" max="999" step="1" value="500"><div class="bmd-slider-end"><span id="bmd-a-lo"></span><span id="bmd-a-hi"></span></div><label class="bmd-slider-label" for="bmd-slider-b" style="margin-top:12px"><span>Actual B</span><strong id="bmd-b-value"></strong></label><input type="range" class="bmd-slider" id="bmd-slider-b" min="0" max="999" step="1" value="500"><div class="bmd-slider-end"><span id="bmd-b-lo"></span><span id="bmd-b-hi"></span></div><p class="bmd-small">The sliders sample 1,000 possible values in each interval. They stop just below the excluded upper endpoints.</p><p class="bmd-eq" id="bmd-sample-result" aria-live="polite"></p><div class="bmd-axis" aria-hidden="true"><div class="bmd-track"></div><span class="bmd-dot left" id="bmd-axis-lower"></span><span class="bmd-dot right open" id="bmd-axis-upper"></span><span class="bmd-marker" id="bmd-marker">▼</span></div><div class="bmd-slider-end"><span>Lower bound</span><span>Upper bound</span></div><div class="bmd-controls"><button id="bmd-near-l" class="bmd-btn secondary" type="button">Approach lower limit</button><button id="bmd-near-u" class="bmd-btn secondary" type="button">Approach upper limit</button></div></div>
<noscript><p>JavaScript is required for the interactive explorer. Use the tables and worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> dividing lower by lower or upper by upper, assuming that an excluded limit is an actual measurement, rounding an exact recurring bound, or applying these positive-quantity rules to zero or negative values. A divisor that can approach zero may lead to no finite upper quotient bound. This explorer uses strictly positive input intervals.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to find upper and lower bounds and multiply or divide decimals accurately.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Product of given intervals","description":"Two positive quantities A and B have the intervals shown.","a":["4","5"],"b":["2","3"],"op":"×","corners":["8","12","10","15"],"lowerIndex":0,"upperIndex":3,"lower":"8","upper":"15","left":"≤","interval":"8 ≤ A × B < 15"},{"title":"Area from rounded whole numbers","description":"A rectangle has dimensions 7 cm and 4 cm, both to the nearest centimetre.","a":["6.5","7.5"],"b":["3.5","4.5"],"op":"×","corners":["22.75","29.25","26.25","33.75"],"lowerIndex":0,"upperIndex":3,"lower":"22.75","upper":"33.75","left":"≤","interval":"22.75 ≤ A × B < 33.75"},{"title":"Area from mixed precision","description":"A rectangle has dimensions 4.2 m to 1 decimal place and 2.30 m to 2 decimal places.","a":["4.15","4.25"],"b":["2.295","2.305"],"op":"×","corners":["9.52425","9.56575","9.75375","9.79625"],"lowerIndex":0,"upperIndex":3,"lower":"9.52425","upper":"9.79625","left":"≤","interval":"9.52425 ≤ A × B < 9.79625"},{"title":"Product at a significant-figure boundary","description":"A and B are 1.0 and 0.63, both to 2 significant figures.","a":["0.995","1.05"],"b":["0.625","0.635"],"op":"×","corners":["0.621875","0.631825","0.65625","0.66675"],"lowerIndex":0,"upperIndex":3,"lower":"0.621875","upper":"0.66675","left":"≤","interval":"0.621875 ≤ A × B < 0.66675"},{"title":"Product of truncated lengths","description":"A is 1.2 m truncated to 1 decimal place; B is 3.40 m truncated to 2 decimal places.","a":["1.2","1.3"],"b":["3.4","3.41"],"op":"×","corners":["4.08","4.092","4.42","4.433"],"lowerIndex":0,"upperIndex":3,"lower":"4.08","upper":"4.433","left":"≤","interval":"4.08 ≤ A × B < 4.433"},{"title":"Small decimal measurements","description":"A is 0.036 m to 3 decimal places and B is 0.05 m to 2 decimal places.","a":["0.0355","0.0365"],"b":["0.045","0.055"],"op":"×","corners":["0.0015975","0.0019525","0.0016425","0.0020075"],"lowerIndex":0,"upperIndex":3,"lower":"0.0015975","upper":"0.0020075","left":"≤","interval":"0.0015975 ≤ A × B < 0.0020075"},{"title":"Quotient of given intervals","description":"Two positive quantities A and B have the intervals shown.","a":["10","12"],"b":["3","4"],"op":"÷","corners":["10/3","2.5","4","3"],"lowerIndex":1,"upperIndex":2,"lower":"2.5","upper":"4","left":"<","interval":"2.5 < A ÷ B < 4"},{"title":"Quotient with a recurring bound","description":"Two positive quantities A and B have the intervals shown.","a":["1","2"],"b":["2","3"],"op":"÷","corners":["0.5","1/3","1","2/3"],"lowerIndex":1,"upperIndex":2,"lower":"1/3","upper":"1","left":"<","interval":"1/3 < A ÷ B < 1"},{"title":"Speed from rounded measurements","description":"A distance is 120 km to the nearest kilometre; a time is 2.0 h to 1 decimal place.","a":["119.5","120.5"],"b":["1.95","2.05"],"op":"÷","corners":["2390/39","2390/41","2410/39","2410/41"],"lowerIndex":1,"upperIndex":2,"lower":"2390/41","upper":"2410/39","left":"<","interval":"2390/41 < A ÷ B < 2410/39"},{"title":"Quotient of rounded integers","description":"A is 24 and B is 4, both rounded to the nearest whole number.","a":["23.5","24.5"],"b":["3.5","4.5"],"op":"÷","corners":["47/7","47/9","7","49/9"],"lowerIndex":1,"upperIndex":2,"lower":"47/9","upper":"7","left":"<","interval":"47/9 < A ÷ B < 7"},{"title":"Quotient at a significant-figure boundary","description":"A is 1.0 and B is 0.80, both to 2 significant figures.","a":["0.995","1.05"],"b":["0.795","0.805"],"op":"÷","corners":["199/159","199/161","70/53","30/23"],"lowerIndex":1,"upperIndex":2,"lower":"199/161","upper":"70/53","left":"<","interval":"199/161 < A ÷ B < 70/53"},{"title":"Quotient of truncated measurements","description":"A is 35 truncated to an integer and B is 12.2 truncated to 1 decimal place.","a":["35","36"],"b":["12.2","12.3"],"op":"÷","corners":["175/61","350/123","180/61","120/41"],"lowerIndex":1,"upperIndex":2,"lower":"350/123","upper":"180/61","left":"<","interval":"350/123 < A ÷ B < 180/61"}];
const pow=n=>10n**BigInt(n),abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b];}return a||1n;}
function rational(n,d=1n){if(!d)return null;if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
function decimal(v){
 let s=String(v).trim().replace(/−/g,'-');
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^([+-]?)(?:([0-9]{1,40})(?:\.([0-9]{1,40}))?|\.([0-9]{1,40}))$/);
 if(!m)return null;const f=m[3]||m[4]||'';
 return {n:BigInt((m[2]||'0')+f)*(m[1]==='-'?-1n:1n),p:f.length};
}
function parse(v){
 const parts=String(v).trim().replace(/[÷⁄]/g,'/').split('/');
 if(parts.length>2)return null;
 const a=decimal(parts[0]);if(!a)return null;
 if(parts.length===1)return rational(a.n,pow(a.p));
 const b=decimal(parts[1]);if(!b||!b.n)return null;return rational(a.n*pow(b.p),b.n*pow(a.p));
}
function format(n,p){const sign=n<0n?'−':'',s=String(abs(n)).padStart(p+1,'0');if(!p)return sign+s;const f=s.slice(-p).replace(/0+$/,'');return sign+s.slice(0,-p)+(f?'.'+f:'');}
function exact(q){
 const {n,d}=q;let r=d,a=0,b=0;while(r%2n===0n){r/=2n;a++;}while(r%5n===0n){r/=5n;b++;}
 if(r!==1n)return String(n).replace('-','−')+'/'+d;
 const p=Math.max(a,b);return format(n*pow(p)/d,p);
}
function cmp(a,b){const x=typeof a==='object'?a:parse(a),y=typeof b==='object'?b:parse(b);if(!x||!y)return null;const v=x.n*y.d-y.n*x.d;return v===0n?0:v>0n?1:-1;}
function calc(a,b,op){const x=parse(a),y=parse(b);if(!x||!y||!['×','÷'].includes(op)||op==='÷'&&!y.n)return null;return exact(rational(x.n*(op==='×'?y.n:y.d),x.d*(op==='×'?y.d:y.n)));}
function recurring(q,max=12){
 if(!q||q.n<0n)return null;let r=q.n%q.d;const whole=String(q.n/q.d),seen=new Map(),digits=[];
 while(r!==0n&&digits.length<=max){
  if(seen.has(r)){const start=seen.get(r);return {whole,prefix:digits.slice(0,start).join(''),cycle:digits.slice(start).join('')};}
  seen.set(r,digits.length);r*=10n;digits.push(String(r/q.d));r%=q.d;
 }
 return null;
}
function makeModel(a0,a1,b0,b1,op){
 const raw=[a0,a1,b0,b1],q=raw.map(decimal);
 if(q.some(x=>!x||x.p>6||x.n<=0n||x.n>999999n*pow(x.p))||!['×','÷'].includes(op))throw Error('Enter finite positive decimal endpoints up to 999999, with at most 6 decimal places. Zero is not permitted.');
 if(cmp(a0,a1)>=0||cmp(b0,b1)>=0)throw Error('For each interval, its lower bound must be smaller than its upper bound.');
 const [al,au,bl,bu]=q.map(x=>format(x.n,x.p));
 const corners=[calc(al,bl,op),calc(al,bu,op),calc(au,bl,op),calc(au,bu,op)],lowerIndex=op==='×'?0:1,upperIndex=op==='×'?3:2;
 const lower=corners[lowerIndex],upper=corners[upperIndex],left=op==='×'?'≤':'<';
 return {title:'Custom example',description:'The possible positive values of A and B are given below.',a:[al,au],b:[bl,bu],op,corners,lowerIndex,upperIndex,lower,upper,left,interval:lower+' '+left+' A '+op+' B < '+upper};
}
function gradePairs(m,lower,upper){
 if(lower!==m.lowerIndex)return {status:'retry',message:m.op==='×'?'For the smallest product, select the lower bound of each quantity.':'For the smallest quotient, choose the smallest numerator and the largest denominator.'};
 if(upper!==m.upperIndex)return {status:'retry',message:m.op==='×'?'For the largest product, select the upper bound of each quantity.':'For the largest quotient, choose the largest numerator and the smallest denominator.'};
 return {status:'correct',message:'Correct. These are the endpoint combinations that give the two bounds.'};
}
function gradeBounds(m,l,u){
 if(cmp(l,m.lower)!==0)return {status:'retry',field:'lower',message:'Calculate the lower-bound combination exactly.'};
 if(cmp(u,m.upper)!==0)return {status:'retry',field:'upper',message:'Calculate the upper-bound combination exactly.'};
 return {status:'correct',message:'Correct. Both bounds are exact.'};
}
function interpolate(a,b,k){
 const x=decimal(a),y=decimal(b),p=Math.max(x.p,y.p),l=x.n*pow(p-x.p),h=y.n*pow(p-y.p);
 return format(l*1000n+(h-l)*BigInt(k),p+3);
}
function sample(m,i,j){
 const a=interpolate(...m.a,i),b=interpolate(...m.b,j),result=calc(a,b,m.op);
 const l=parse(m.lower),h=parse(m.upper),v=parse(result);
 const vn=v.n*l.d-l.n*v.d,vd=v.d*l.d,hn=h.n*l.d-l.n*h.d,hd=h.d*l.d;
 const position=Number(vn*hd*100000000n/(vd*hn))/1000000;
 return {a,b,result,position};
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,format,cmp,calc,makeModel,gradePairs,gradeBounds,interpolate,sample,exact,recurring};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function fractionNode(value){
 const [n,d]=value.split('/'),s=el('span','mx-fraction');s.setAttribute('aria-label',n+' over '+d);
 const top=el('span','mx-top',n),bottom=el('span','mx-bottom',d);top.setAttribute('aria-hidden','true');bottom.setAttribute('aria-hidden','true');s.append(top,bottom);return s;
}
function recurringNode(r){
 const s=el('span','nj-recurring');s.setAttribute('aria-label',r.whole+' point '+r.prefix+' '+r.cycle+' recurring');s.append(el('span','',r.whole+'.'+r.prefix));
 for(const [i,c] of [...r.cycle].entries())s.append(el('span',i===0||i===r.cycle.length-1?'nj-recurring-digit':'',c));return s;
}
function showExact(e,value,alsoRecurring=false){
 e.replaceChildren();
 if(value.includes('/')){e.append(fractionNode(value));if(alsoRecurring){const r=recurring(parse(value),10);if(r)e.append(el('span','',' = '),recurringNode(r));}}
 else e.textContent=value;
}
function showInterval(e,m){
 e.replaceChildren(el('span','bmd-equation-number'));showExact(e.children[0],m.lower);
 e.append(el('span','',' '+m.left+' A '+m.op+' B < '),el('span','bmd-equation-number'));showExact(e.children[2],m.upper);
}
function setup(){
 const by=id=>document.getElementById('bmd-'+id),preset=by('preset');if(!preset)return;
 const next=by('next'),reset=by('reset'),custom=by('custom-form'),customAl=by('custom-al'),customAu=by('custom-au'),customBl=by('custom-bl'),customBu=by('custom-bu'),customOp=by('custom-op'),customFeedback=by('custom-feedback'),question=by('question'),aRange=by('a-range'),bRange=by('b-range'),table=by('matrix'),targetL=by('target-l'),targetU=by('target-u'),pairCheck=by('pair-check'),pairReveal=by('pair-reveal'),pairFeedback=by('pair-feedback'),boundsPanel=by('bounds-panel'),lc=by('lower-combo'),uc=by('upper-combo'),boundForm=by('bounds-form'),lower=by('lower'),upper=by('upper'),boundsReveal=by('bounds-reveal'),boundsFeedback=by('bounds-feedback'),explorePanel=by('explore-panel'),summary=by('summary'),lb=by('lb'),ub=by('ub'),rangeNote=by('range-note'),sa=by('slider-a'),sb=by('slider-b'),va=by('a-value'),vb=by('b-value'),alo=by('a-lo'),bl=by('b-lo'),ahi=by('a-hi'),bhi=by('b-hi'),out=by('sample-result'),marker=by('marker'),axisLower=by('axis-lower'),axisUpper=by('axis-upper'),nearL=by('near-l'),nearU=by('near-u');
 let m,lastCustom=null,target='lower',chosen={lower:null,upper:null},cells=[];
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 const formula=k=>m.a[Math.floor(k/2)]+' '+m.op+' '+m.b[k%2];
 function clearBounds(){lower.removeAttribute('aria-invalid');upper.removeAttribute('aria-invalid');say(boundsFeedback,'');explorePanel.hidden=true;}
 function clearPairs(){boundsPanel.hidden=true;lower.value='';upper.value='';clearBounds();say(pairFeedback,'');}
 function targetMode(t){target=t;targetL.setAttribute('aria-pressed',String(t==='lower'));targetU.setAttribute('aria-pressed',String(t==='upper'));}
 function paint(){
  for(const [i,b] of cells.entries()){
   const l=chosen.lower===i,u=chosen.upper===i;b.dataset.lower=String(l);b.dataset.upper=String(u);b.setAttribute('aria-pressed',String(target==='lower'?l:u));
   b.children[1].textContent=l&&u?'Both bounds':l?'Lower bound':u?'Upper bound':'';
  }
 }
 function makeTable(){
  table.replaceChildren();cells=[];
  const head=el('thead'),h=el('tr');h.append(el('th','','A '+m.op+' B'),el('th','','B lower: '+m.b[0]),el('th','','B upper: '+m.b[1]));head.append(h);table.append(head);
  const body=el('tbody');
  for(let i=0;i<2;i++){
   const row=el('tr');row.append(el('th','','A '+(i?'upper':'lower')+': '+m.a[i]));
   for(let j=0;j<2;j++){const k=2*i+j,td=el('td','bmd-matrix-cell'),b=el('button','bmd-corner');b.type='button';b.append(el('span','',formula(k)),el('span','bmd-choice-mark',''));b.addEventListener('click',()=>{chosen[target]=k;clearPairs();if(target==='lower')targetMode('upper');paint();});td.append(b);row.append(td);cells.push(b);}
   body.append(row);
  }
  table.append(body);paint();
 }
 function load(model){
  m=model;question.textContent=m.description+' Find the bounds of A '+m.op+' B.';aRange.textContent=m.a[0]+' ≤ A < '+m.a[1];bRange.textContent=m.b[0]+' ≤ B < '+m.b[1];
  customAl.value=m.a[0];customAu.value=m.a[1];customBl.value=m.b[0];customBu.value=m.b[1];customOp.value=m.op;say(customFeedback,'');
  chosen={lower:null,upper:null};targetMode('lower');clearPairs();makeTable();
 }
 function checkPairs(revealed=false){
  clearPairs();const g=gradePairs(m,chosen.lower,chosen.upper);say(pairFeedback,revealed?'Endpoint combinations revealed.':g.message,revealed?'':g.status);
  if(g.status!=='correct')return;
  lc.textContent=formula(m.lowerIndex);uc.textContent=formula(m.upperIndex);boundsPanel.hidden=false;lower.focus();
 }
 function updateSample(){
  const v=sample(m,Number(sa.value),Number(sb.value));va.textContent=v.a;vb.textContent=v.b;sa.setAttribute('aria-valuetext',v.a);sb.setAttribute('aria-valuetext',v.b);out.replaceChildren(el('span','',v.a+' '+m.op+' '+v.b+' = '),el('span','bmd-equation-number'));showExact(out.children[1],v.result,true);marker.style.left=v.position+'%';
 }
 function showExplorer(){
  showExact(lb,m.lower,true);showExact(ub,m.upper,true);showInterval(summary,m);
  rangeNote.textContent=m.op==='×'?'The lower product bound is possible when both quantities equal their lower bounds. The upper bound can only be approached.':'Both limiting quotient combinations require an excluded upper endpoint, so neither bound is actually attained.';
  axisLower.className='bmd-dot left'+(m.left==='<'?' open':'');axisUpper.className='bmd-dot right open';
  alo.textContent=m.a[0]+' (included)';ahi.textContent=m.a[1]+' (excluded)';bl.textContent=m.b[0]+' (included)';bhi.textContent=m.b[1]+' (excluded)';
  sa.value='500';sb.value='500';explorePanel.hidden=false;updateSample();
 }
 function checkBounds(revealed=false){
  clearBounds();const g=gradeBounds(m,lower.value,upper.value);say(boundsFeedback,revealed?'Exact bounds revealed below.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){(g.field==='lower'?lower:upper).setAttribute('aria-invalid','true');return;}showExplorer();
 }
 function loadSelected(){if(preset.value==='custom'){if(!lastCustom)lastCustom={...m,title:'Custom example'};load(lastCustom);}else load(scenarios[Number(preset.value)]||scenarios[0]);}
 targetL.addEventListener('click',()=>{targetMode('lower');paint();});targetU.addEventListener('click',()=>{targetMode('upper');paint();});
 pairCheck.addEventListener('click',()=>checkPairs());pairReveal.addEventListener('click',()=>{chosen={lower:m.lowerIndex,upper:m.upperIndex};paint();checkPairs(true);});
 for(const e of [lower,upper])e.addEventListener('input',clearBounds);
 boundForm.addEventListener('submit',e=>{e.preventDefault();checkBounds();});boundsReveal.addEventListener('click',()=>{lower.value=m.lower;upper.value=m.upper;checkBounds(true);});
 for(const e of [sa,sb])e.addEventListener('input',updateSample);
 nearL.addEventListener('click',()=>{sa.value='0';sb.value=m.op==='×'?'0':'999';updateSample();});
 nearU.addEventListener('click',()=>{sa.value='999';sb.value=m.op==='×'?'999':'0';updateSample();});
 custom.addEventListener('submit',e=>{e.preventDefault();try{lastCustom=makeModel(customAl.value,customAu.value,customBl.value,customBu.value,customOp.value);preset.value='custom';load(lastCustom);say(customFeedback,'Custom example loaded.','correct');}catch(err){say(customFeedback,err.message,'retry');}});
 for(const e of [customAl,customAu,customBl,customBu,customOp])e.addEventListener(e===customOp?'change':'input',()=>say(customFeedback,''));
 preset.addEventListener('change',loadSelected);next.addEventListener('click',()=>{preset.value=preset.value==='custom'?'0':String((Number(preset.value)+1)%scenarios.length);loadSelected();});reset.addEventListener('click',()=>load(m));load(scenarios[0]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
<script>
/* Format text from the Jekyll layout without changing stored answers or form controls. */
(function(){
'use strict';
function convert(node){
 if(node.nodeType===3){
  const text=node.nodeValue,pattern=/(?<![\w./])(\d+)\/(\d+)(?![\w./])|\d+\.(?:\d\u0307?)+/g;
  const matches=[...text.matchAll(pattern)].filter(m=>m[1]||m[0].includes('\u0307'));if(!matches.length)return;
  const f=document.createDocumentFragment();let p=0;
  for(const m of matches){
   f.append(document.createTextNode(text.slice(p,m.index)));let s=document.createElement('span');
   if(m[1]){
    s.className='mx-fraction';s.setAttribute('aria-label',m[1]+' over '+m[2]);
    for(const [name,value] of [['mx-top',m[1]],['mx-bottom',m[2]]]){const v=document.createElement('span');v.className=name;v.textContent=value;v.setAttribute('aria-hidden','true');s.append(v);}
   }else{
    s.className='nj-recurring';const chars=Array.from(m[0]);for(let i=0;i<chars.length;i++){if(chars[i+1]==='\u0307'){const d=document.createElement('span');d.className='nj-recurring-digit';d.textContent=chars[i];s.append(d);i++;}else s.append(document.createTextNode(chars[i]));}
   }
   f.append(s);p=m.index+m[0].length;
  }
  f.append(document.createTextNode(text.slice(p)));node.replaceWith(f);return;
 }
 if(node.nodeType!==1||node.matches('input,textarea,select,option,script,style,.mx-fraction,.nj-recurring,.answer-hint'))return;
 for(const c of [...node.childNodes])convert(c);
}
function start(){
 const selectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback';
 function run(){for(const e of document.querySelectorAll(selectors))convert(e);}
 run();if(typeof MutationObserver!=='undefined'){let scheduled=false;new MutationObserver(()=>{if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;run();});}).observe(document.body,{childList:true,subtree:true,characterData:true});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

</script>
