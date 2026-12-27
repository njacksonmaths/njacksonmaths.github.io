---
layout: skill
title: Bounds for Addition and Subtraction
skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-addition-and-subtraction
objective: Combine the bounds of two independently measured quantities to find the exact lower and upper bounds of their sum or difference.
hero:
  left: 12.5 + 7.5
  right: '20'
  caption: For a sum, add the two lower bounds.
video_id: ''
video_title: Bounds for addition and subtraction
video_plan:
- Recap how to find the original lower and upper bounds from stated accuracy.
- Use a 2 × 2 endpoint table to compare all four combinations when adding two independent quantities.
- Explain how subtracting a larger number decreases the result; reverse the bound selected for the subtracted quantity.
- Find both bounds from mixed rounding accuracies and give answers in the original units.
- Explain why the upper sum bound is excluded and why both difference bounds are excluded when the original intervals are lower-inclusive and upper-exclusive.
- Investigate a practical context and decide whether a limit is guaranteed to be satisfied.
examples:
- heading: Add two rounded lengths
  prompt: A rod is 13 cm and another rod is 8 cm, both to the nearest centimetre. Find the lower and upper bounds of the combined length.
  steps:
  - 'Write the original intervals: 12.5 ≤ A < 13.5 and 7.5 ≤ B < 8.5.'
  - For the lower bound, add the two lower bounds. For the upper bound, add the two upper bounds.
  - Lower bound = 12.5 + 7.5 = 20 cm.
  - Upper bound = 13.5 + 8.5 = 22 cm.
  answer: Lower bound = 20 cm; upper bound = 22 cm
  note: Small + small makes the smallest sum; large + large gives its upper limit.
- heading: Add measurements with different accuracies
  prompt: Two parcels have masses 4.80 kg to 2 decimal places and 3.6 kg to 1 decimal place. Find both bounds for their total mass.
  steps:
  - 'Write the original intervals: 4.795 ≤ A < 4.805 and 3.55 ≤ B < 3.65.'
  - For the lower bound, add the two lower bounds. For the upper bound, add the two upper bounds.
  - Lower bound = 4.795 + 3.55 = 8.345 kg.
  - Upper bound = 4.805 + 3.65 = 8.455 kg.
  answer: Lower bound = 8.345 kg; upper bound = 8.455 kg
  note: Calculate the original bounds separately. Do not assume the same rounding step.
- heading: Subtract two rounded measurements
  prompt: A is 19 cm and B is 8 cm, both to the nearest centimetre. Find both bounds of A − B.
  steps:
  - 'Write the original intervals: 18.5 ≤ A < 19.5 and 7.5 ≤ B < 8.5.'
  - For the lower bound, subtract the upper bound of B from the lower bound of A. For the upper bound, subtract the lower bound of B from the upper bound of A.
  - Lower bound = 18.5 − 8.5 = 10 cm.
  - Upper bound = 19.5 − 7.5 = 12 cm.
  answer: Lower bound = 10 cm; upper bound = 12 cm
  note: A smaller first quantity and a larger subtracted quantity make a smaller difference.
- heading: Subtract measurements with mixed precision
  prompt: A length is 7.4 m to 1 decimal place. A piece measuring 5.60 m to 2 decimal places is removed. Find both bounds for the remaining length.
  steps:
  - 'Write the original intervals: 7.35 ≤ A < 7.45 and 5.595 ≤ B < 5.605.'
  - For the lower bound, subtract the upper bound of B from the lower bound of A. For the upper bound, subtract the lower bound of B from the upper bound of A.
  - Lower bound = 7.35 − 5.605 = 1.745 m.
  - Upper bound = 7.45 − 5.595 = 1.855 m.
  answer: Lower bound = 1.745 m; upper bound = 1.855 m
  note: The limits are not rounded to the precision of either original measurement. Keep the exact calculated values.
diagnostic:
- prompt: 10 ≤ A < 12 and 3 ≤ B < 4. What is the upper bound of A + B?
  options:
  - text: '13'
    correct: false
    feedback: This adds both lower bounds.
  - text: '16'
    correct: true
    feedback: 'Correct. Add the two upper bounds: 12 + 4 = 16.'
  - text: '15'
    correct: false
    feedback: This adds the upper bound of A and lower bound of B.
  - text: '14'
    correct: false
    feedback: This adds the lower bound of A and the upper bound of B.
- prompt: 10 ≤ A < 12 and 3 ≤ B < 4. Which calculation gives the lower bound of A − B?
  options:
  - text: 10 − 3
    correct: false
    feedback: This uses both lower bounds. Subtracting a larger number makes the result smaller.
  - text: 12 − 4
    correct: false
    feedback: This uses both upper bounds, rather than selecting extremes in opposite directions.
  - text: 10 − 4
    correct: true
    feedback: Correct. Use the smallest A and the largest B as limits.
  - text: 12 − 3
    correct: false
    feedback: This gives the upper bound of the difference.
- prompt: 6 ≤ A < 7 and 2 ≤ B < 3. Which error interval is correct for A − B?
  options:
  - text: 3 < A − B < 5
    correct: true
    feedback: Correct. The lower limit needs B = 3 (excluded); the upper needs A = 7 (excluded).
  - text: 3 ≤ A − B < 5
    correct: false
    feedback: The lower limit needs B = 3, so it is not attained.
  - text: 4 ≤ A − B < 4.5
    correct: false
    feedback: Both original quantities can vary independently.
  - text: 3 ≤ A − B ≤ 5
    correct: false
    feedback: Neither endpoint is attained.
practice:
- heading: Choose or calculate the correct endpoint combination
  items:
  - prompt: 4 ≤ A < 5 and 8 ≤ B < 9. Find the lower bound of A + B.
    answer_type: number
    answer: '12'
    solution: 'Write the original intervals: 4 ≤ A < 5 and 8 ≤ B < 9. For the lower bound, add the two lower bounds. For the upper bound, add the two upper bounds. Lower bound = 4 + 8 = 12. Upper bound = 5 + 9 = 14. The resulting error interval is 12 ≤ A + B < 14.'
  - prompt: 14 ≤ A < 16 and 6 ≤ B < 7. Find the upper bound of A + B.
    answer_type: number
    answer: '23'
    solution: 'Write the original intervals: 14 ≤ A < 16 and 6 ≤ B < 7. For the lower bound, add the two lower bounds. For the upper bound, add the two upper bounds. Lower bound = 14 + 6 = 20. Upper bound = 16 + 7 = 23. The resulting error interval is 20 ≤ A + B < 23.'
  - prompt: 22 ≤ A < 24 and 7 ≤ B < 8. Find the lower bound of A − B.
    answer_type: number
    answer: '14'
    solution: 'Write the original intervals: 22 ≤ A < 24 and 7 ≤ B < 8. For the lower bound, subtract the upper bound of B from the lower bound of A. For the upper bound, subtract the lower bound of B from the upper bound of A. Lower bound = 22 − 8 = 14. Upper bound = 24 − 7 = 17. The resulting error interval is 14 < A − B < 17.'
  - prompt: 13 ≤ A < 14 and 5 ≤ B < 6. Which calculation gives the upper bound of A − B?
    answer_type: choice
    choices:
    - 13 − 5
    - 14 − 6
    - 14 − 5
    - 13 − 6
    answer: 14 − 5
    solution: 'Write the original intervals: 13 ≤ A < 14 and 5 ≤ B < 6. For the lower bound, subtract the upper bound of B from the lower bound of A. For the upper bound, subtract the lower bound of B from the upper bound of A. Lower bound = 13 − 6 = 7. Upper bound = 14 − 5 = 9. The resulting error interval is 7 < A − B < 9.'
- heading: Find both bounds
  items:
  - prompt: Two lengths are 39 cm and 17 cm, both to the nearest cm. Find both bounds for their total.
    answer_type: multi_part
    parts:
    - label: Lower bound (cm)
      answer_type: number
      answer: '55'
    - label: Upper bound (cm)
      answer_type: number
      answer: '57'
    solution: 'Write the original intervals: 38.5 ≤ A < 39.5 and 16.5 ≤ B < 17.5. For the lower bound, add the two lower bounds. For the upper bound, add the two upper bounds. Lower bound = 38.5 + 16.5 = 55 cm. Upper bound = 39.5 + 17.5 = 57 cm. The resulting error interval is 55 ≤ A + B < 57.'
  - prompt: Two masses are 6.5 kg to one decimal place and 2.74 kg to two decimal places. Find both bounds for their sum.
    answer_type: multi_part
    parts:
    - label: Lower bound (kg)
      answer_type: number
      answer: '9.185'
    - label: Upper bound (kg)
      answer_type: number
      answer: '9.295'
    solution: 'Write the original intervals: 6.45 ≤ A < 6.55 and 2.735 ≤ B < 2.745. For the lower bound, add the two lower bounds. For the upper bound, add the two upper bounds. Lower bound = 6.45 + 2.735 = 9.185 kg. Upper bound = 6.55 + 2.745 = 9.295 kg. The resulting error interval is 9.185 ≤ A + B < 9.295.'
  - prompt: A distance of 460 m and a distance of 220 m are each rounded to the nearest 10 m. Find both bounds of the first minus the second.
    answer_type: multi_part
    parts:
    - label: Lower bound (m)
      answer_type: number
      answer: '230'
    - label: Upper bound (m)
      answer_type: number
      answer: '250'
    solution: 'Write the original intervals: 455 ≤ A < 465 and 215 ≤ B < 225. For the lower bound, subtract the upper bound of B from the lower bound of A. For the upper bound, subtract the lower bound of B from the upper bound of A. Lower bound = 455 − 225 = 230 m. Upper bound = 465 − 215 = 250 m. The resulting error interval is 230 < A − B < 250.'
  - prompt: A is 8.15 m to 2 decimal places and B is 3.3 m to 1 decimal place. Find both bounds of A − B.
    answer_type: multi_part
    parts:
    - label: Lower bound (m)
      answer_type: number
      answer: '4.795'
    - label: Upper bound (m)
      answer_type: number
      answer: '4.905'
    solution: 'Write the original intervals: 8.145 ≤ A < 8.155 and 3.25 ≤ B < 3.35. For the lower bound, subtract the upper bound of B from the lower bound of A. For the upper bound, subtract the lower bound of B from the upper bound of A. Lower bound = 8.145 − 3.35 = 4.795 m. Upper bound = 8.155 − 3.25 = 4.905 m. The resulting error interval is 4.795 < A − B < 4.905.'
- heading: Apply bounds in context
  items:
  - prompt: A length is 1.0 m and another is 0.63 m, both to 2 significant figures. Find the bounds of their combined length.
    answer_type: multi_part
    parts:
    - label: Lower bound (m)
      answer_type: number
      answer: '1.62'
    - label: Upper bound (m)
      answer_type: number
      answer: '1.685'
    solution: 'Write the original intervals: 0.995 ≤ A < 1.05 and 0.625 ≤ B < 0.635. For the lower bound, add the two lower bounds. For the upper bound, add the two upper bounds. Lower bound = 0.995 + 0.625 = 1.62 m. Upper bound = 1.05 + 0.635 = 1.685 m. The resulting error interval is 1.62 ≤ A + B < 1.685.'
  - prompt: A is 4.2 m truncated to one decimal place and B is 1.85 m truncated to two decimal places. Find both bounds of A − B.
    answer_type: multi_part
    parts:
    - label: Lower bound (m)
      answer_type: number
      answer: '2.34'
    - label: Upper bound (m)
      answer_type: number
      answer: '2.45'
    solution: 'Write the original intervals: 4.2 ≤ A < 4.3 and 1.85 ≤ B < 1.86. For the lower bound, subtract the upper bound of B from the lower bound of A. For the upper bound, subtract the lower bound of B from the upper bound of A. Lower bound = 4.2 − 1.86 = 2.34 m. Upper bound = 4.3 − 1.85 = 2.45 m. The resulting error interval is 2.34 < A − B < 2.45.'
  - prompt: Two parcels weigh 2.4 kg and 3.5 kg to one decimal place. Is their combined mass guaranteed to be strictly less than 6 kg?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'Yes'
    solution: The upper bound of the total is 2.45 + 3.55 = 6.00 kg. Both upper bounds are excluded, so every possible total is strictly below 6 kg.
  - prompt: A is 18 cm and B is 12 cm, each rounded to the nearest cm. Which interval describes A − B?
    answer_type: choice
    choices:
    - 5 ≤ A − B < 7
    - 5 < A − B < 7
    - 6 ≤ A − B < 7
    - 5 < A − B ≤ 7
    answer: 5 < A − B < 7
    solution: 17.5 ≤ A < 18.5 and 11.5 ≤ B < 12.5. The lower limit is 17.5 − 12.5 = 5 and the upper limit is 18.5 − 11.5 = 7. Each requires an excluded upper endpoint, so both are strict.
challenge:
  prompt: A shelf is 1.20 m wide to 2 decimal places. A box is 0.8 m wide to 1 decimal place. Find both bounds for the spare width (shelf minus box). Is there guaranteed to be at least 0.35 m of spare width?
  answer_type: multi_part
  parts:
  - label: Lower bound (m)
    answer_type: number
    answer: '0.345'
  - label: Upper bound (m)
    answer_type: number
    answer: '0.455'
  - label: Guaranteed at least 0.35 m?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'No'
  solution: 'Shelf: 1.195 ≤ S < 1.205. Box: 0.75 ≤ B < 0.85. Lower bound = 1.195 − 0.85 = 0.345 m. Upper bound = 1.205 − 0.75 = 0.455 m. Neither bound is attained. For example S = 1.195 and B = 0.849 give spare width 0.346 m, less than 0.35 m, so the guarantee cannot be made.'
related:
- kind: Prerequisite
  title: Finding Upper and Lower Bounds
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--finding-upper-and-lower-bounds
  description: Find the exact lower and upper bounds of each input.
- kind: Prerequisite
  title: Adding and Subtracting Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--adding-and-subtracting-decimals
  description: Calculate with exact decimal bounds.
- kind: Related skill
  title: Error Intervals for Truncated Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--error-intervals-for-truncated-values
  description: Identify original values that truncate to a displayed value.
- kind: Next skill
  title: Bounds for Multiplication and Division
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-multiplication-and-division
  description: Choose endpoint combinations for products and quotients.
- kind: Related skill
  title: Bounds in Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-in-multi-step-calculations
  description: Combine bounds across several operations.
---
<style>
.bas-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),1fr));gap:12px;margin:12px 0}
.bas-card,.bas-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.bas-card h4,.bas-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.bas-small{font-size:.88rem;color:#526877}
.bas-eq{font-size:clamp(1.1rem,3vw,1.4rem);font-weight:750;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.bas-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.bas-table{border-collapse:separate;border-spacing:4px;width:100%;font-variant-numeric:tabular-nums;table-layout:fixed;min-width:294px}
.bas-table th{padding:8px;background:#e9f0f5;color:#23445e;font-size:.82rem;text-align:center;border-radius:6px;overflow-wrap:anywhere}
.bas-table td{padding:8px;background:#f6f9fb;border:1px solid #d5e0e8;border-radius:6px;text-align:center;color:#23445e;vertical-align:middle;font-weight:600;overflow-wrap:anywhere}
.bas-table .bas-min{background:#e4f4ef;border-color:#aacfc6;color:#075d55}
.bas-table .bas-max{background:#e7f0fa;border-color:#99b8dc;color:#175185}
.bas-table .bas-matrix-cell{padding:0;overflow:hidden}
.bas-corner{display:block;width:100%;min-height:75px;padding:9px 5px;font:inherit;font-size:.86rem;color:#23445e;background:transparent;border:0;cursor:pointer;overflow-wrap:anywhere}
.bas-corner[data-lower=true]{background:#e4f4ef;color:#075d55;box-shadow:inset 0 0 0 2px #08786f}
.bas-corner[data-upper=true]{background:#e7f0fa;color:#175185;box-shadow:inset 0 0 0 2px #296ca7}
.bas-corner[data-lower=true][data-upper=true]{background:#fff3dd;color:#7a5010;box-shadow:inset 0 0 0 2px #b57e27}
.bas-corner .bas-choice-mark{display:block;font-weight:800;font-size:.77rem;min-height:1.2em;margin-top:4px}
.bas-result{display:block;font-size:1.11rem;font-weight:800;margin-top:3px}
.bas-targets{display:flex;flex-wrap:wrap;gap:8px;margin:9px 0}
.bas-target{font:inherit;font-weight:700;color:#23445e;background:#fff;border:1px solid #9bb2c0;border-radius:8px;padding:8px 12px;cursor:pointer}
.bas-target[aria-pressed=true]{border:2px solid #08786f;background:#e4f4ef;color:#075d55;padding:7px 11px}
.bas-target:focus-visible,.bas-corner:focus-visible,.bas-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:-3px}
.bas-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.bas-panel{margin-top:10px}.bas-panel[hidden]{display:none!important}
.bas-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.bas-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.bas-field select,.bas-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.bas-field input[aria-invalid=true]{border:2px solid #a63b25}
.bas-fields,.bas-bounds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:9px 0}
.bas-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.bas-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.bas-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.bas-feedback[data-state=correct]{color:#075d55}.bas-feedback[data-state=retry]{color:#a63b25}
.bas-limit{border:1px solid #aacfc6;background:#e4f4ef;color:#075d55;border-radius:8px;padding:10px;min-width:0}
.bas-limit.upper{border-color:#99b8dc;background:#e7f0fa;color:#175185}
.bas-limit strong{display:block;font-size:clamp(1.15rem,3vw,1.5rem);overflow-wrap:anywhere}
.bas-limit span{font-size:.84rem}
.bas-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.bas-custom summary{cursor:pointer;color:#23445e;font-weight:750}
.bas-interval{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
.bas-slider-label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;color:#23445e;font-variant-numeric:tabular-nums}
.bas-slider{width:100%;accent-color:#08786f;min-height:32px}
.bas-slider-end{display:flex;justify-content:space-between;gap:8px;font-size:.8rem;color:#526877;overflow-wrap:anywhere}
.bas-axis{position:relative;margin:22px 12px 13px;height:52px}
.bas-track{position:absolute;left:0;right:0;top:24px;height:6px;background:#138779;border-radius:4px}
.bas-dot{position:absolute;width:15px;height:15px;top:20px;transform:translateX(-50%);border-radius:50%;border:2px solid #08786f;background:#08786f;z-index:1}
.bas-dot.open{background:#fff}.bas-dot.left{left:0}.bas-dot.right{right:0;transform:translateX(50%)}
.bas-marker{position:absolute;left:50%;top:0;transform:translateX(-50%);color:#23445e;font-size:1.1rem;z-index:2}
@media(max-width:480px){.bas-explorer,.bas-panel{padding:10px}.bas-btn{font-size:.87rem}.bas-table td,.bas-table th{padding:6px}.bas-table .bas-matrix-cell{padding:0}}
@media print{.bas-controls,.bas-targets,.bas-slider,.bas-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>Start with the individual bounds</h3>
<p>If two quantities have been rounded, find the exact limits on each before calculating with them. Throughout this page, assume the quantities can vary <strong>independently</strong> within their intervals. In the examples, the lower bounds are included and the upper bounds are excluded.</p>
<p>Suppose 10 ≤ A &lt; 12 and 3 ≤ B &lt; 4. We can combine the lower and upper bounds in four ways. Treat excluded endpoints as limiting values, not possible exact measurements.</p>
<h3>Addition: small + small, large + large</h3>
<div class="bas-table-wrap"><table class="bas-table"><thead><tr><th scope="col">A + B</th><th scope="col">B lower: 3</th><th scope="col">B upper: 4</th></tr></thead><tbody><tr><th scope="row">A lower: 10</th><td class="bas-min">10 + 3<span class="bas-result">= 13</span>Lower bound</td><td class="">10 + 4<span class="bas-result">= 14</span></td></tr><tr><th scope="row">A upper: 12</th><td class="">12 + 3<span class="bas-result">= 15</span></td><td class="bas-max">12 + 4<span class="bas-result">= 16</span>Upper bound</td></tr></tbody></table></div>
<p>Increasing either number increases their sum. Use the two lower bounds together to find the lower bound, and the two upper bounds together to find the upper limit.</p>
<div class="bas-grid"><div class="bas-card"><h4>Lower bound of a sum</h4><p class="bas-eq">Lower A + Lower B</p><p>10 + 3 = 13</p></div><div class="bas-card"><h4>Upper bound of a sum</h4><p class="bas-eq">Upper A + Upper B</p><p>12 + 4 = 16</p></div></div>
<p class="bas-interval">13 ≤ A + B &lt; 16</p>
<p>The lower bound is attained by A = 10 and B = 3. The upper bound cannot be attained because the original upper bounds are excluded.</p>
<h3>Subtraction: reverse the choice for the second quantity</h3>
<div class="bas-table-wrap"><table class="bas-table"><thead><tr><th scope="col">A − B</th><th scope="col">B lower: 3</th><th scope="col">B upper: 4</th></tr></thead><tbody><tr><th scope="row">A lower: 10</th><td class="">10 − 3<span class="bas-result">= 7</span></td><td class="bas-min">10 − 4<span class="bas-result">= 6</span>Lower bound</td></tr><tr><th scope="row">A upper: 12</th><td class="bas-max">12 − 3<span class="bas-result">= 9</span>Upper bound</td><td class="">12 − 4<span class="bas-result">= 8</span></td></tr></tbody></table></div>
<p>Increasing A increases A − B, but increasing B decreases A − B. To make a difference as small as possible, use the lower bound of A and the upper bound of B. To make it as large as possible, use the upper bound of A and the lower bound of B.</p>
<div class="bas-grid"><div class="bas-card"><h4>Lower bound of a difference</h4><p class="bas-eq">Lower A − Upper B</p><p>10 − 4 = 6</p></div><div class="bas-card"><h4>Upper bound of a difference</h4><p class="bas-eq">Upper A − Lower B</p><p>12 − 3 = 9</p></div></div>
<p class="bas-interval">6 &lt; A − B &lt; 9</p>
<p>Here neither limit is attainable: the lower limit needs B = 4, which is excluded, and the upper limit needs A = 12, which is also excluded. The numbers 6 and 9 are still the exact bounds.</p>
<h3>Rounded measurements: calculate the original bounds first</h3>
<div class="bas-grid">
<div class="bas-card"><h4>Adding lengths</h4><p>13 cm and 8 cm, both to the nearest centimetre.</p><p>12.5 ≤ A &lt; 13.5<br>7.5 ≤ B &lt; 8.5</p><p>Lower: 12.5 + 7.5 = 20 cm</p><p>Upper: 13.5 + 8.5 = 22 cm</p><div class="bas-bounds"><div class="bas-limit"><span>Lower bound</span><strong>20</strong></div><div class="bas-limit upper"><span>Upper bound</span><strong>22</strong></div></div></div>
<div class="bas-card"><h4>Subtracting lengths</h4><p>19 cm and 8 cm, both to the nearest centimetre.</p><p>18.5 ≤ A &lt; 19.5<br>7.5 ≤ B &lt; 8.5</p><p>Lower: 18.5 − 8.5 = 10 cm</p><p>Upper: 19.5 − 7.5 = 12 cm</p><div class="bas-bounds"><div class="bas-limit"><span>Lower bound</span><strong>10</strong></div><div class="bas-limit upper"><span>Upper bound</span><strong>12</strong></div></div></div>
</div>
<h3>Explore endpoint combinations</h3>
<div class="bas-explorer" id="bas-explorer">
<div class="bas-controls"><label class="bas-field" for="bas-preset">Scenario<select id="bas-preset"><option value="0">1. Add lengths rounded to integers</option><option value="1">2. Add masses with mixed precision</option><option value="2">3. Add distances rounded to different multiples</option><option value="3">4. Add small decimal measurements</option><option value="4">5. Add truncated positive values</option><option value="5">6. Addition with a negative interval</option><option value="6">7. Subtract lengths rounded to integers</option><option value="7">8. Subtract decimals with mixed precision</option><option value="8">9. Subtract distances rounded to tens</option><option value="9">10. Subtract at a significant-figure boundary</option><option value="10">11. Difference with a negative result</option><option value="11">12. Subtract truncated values</option><option value="custom">Custom intervals</option></select></label><button id="bas-next" class="bas-btn secondary" type="button">Next example</button><button id="bas-reset" class="bas-btn secondary" type="button">Reset</button></div>
<details class="bas-custom"><summary>Create your own example</summary><form id="bas-custom-form" novalidate><div class="bas-fields"><label class="bas-field" for="bas-custom-al">A lower bound<input id="bas-custom-al" type="text" maxlength="28" autocomplete="off"></label><label class="bas-field" for="bas-custom-au">A upper bound<input id="bas-custom-au" type="text" maxlength="28" autocomplete="off"></label><label class="bas-field" for="bas-custom-bl">B lower bound<input id="bas-custom-bl" type="text" maxlength="28" autocomplete="off"></label><label class="bas-field" for="bas-custom-bu">B upper bound<input id="bas-custom-bu" type="text" maxlength="28" autocomplete="off"></label></div><div class="bas-controls"><label class="bas-field" for="bas-custom-op">Operation<select id="bas-custom-op"><option value="+">A + B</option><option value="−">A − B</option></select></label><button class="bas-btn" type="submit">Use example</button></div></form><p class="bas-small">Both intervals include their lower bound, exclude their upper bound, and can vary independently.</p><p class="bas-feedback" id="bas-custom-feedback" role="status"></p></details>
<div class="bas-panel"><h4>1. Choose the two endpoint combinations</h4><p id="bas-question"></p><p class="bas-eq" id="bas-a-range"></p><p class="bas-eq" id="bas-b-range"></p><p>Choose which bound you are finding, then select a cell. After choosing the lower bound, select the upper bound.</p><div class="bas-targets"><button id="bas-target-l" class="bas-target" type="button" aria-pressed="true">Choose lower bound</button><button id="bas-target-u" class="bas-target" type="button" aria-pressed="false">Choose upper bound</button></div><div class="bas-table-wrap"><table class="bas-table" id="bas-matrix" aria-label="Endpoint combinations"></table></div><div class="bas-controls"><button id="bas-pair-check" class="bas-btn" type="button">Check combinations</button><button id="bas-pair-reveal" class="bas-btn secondary" type="button">Reveal combinations</button></div><p id="bas-pair-feedback" class="bas-feedback" role="status"></p></div>
<div id="bas-bounds-panel" class="bas-panel" hidden><h4>2. Calculate the exact bounds</h4><form id="bas-bounds-form" novalidate><div class="bas-fields"><label class="bas-field" for="bas-lower">Lower bound<span id="bas-lower-combo" class="bas-eq"></span><input id="bas-lower" type="text" maxlength="30" autocomplete="off"></label><label class="bas-field" for="bas-upper">Upper bound<span id="bas-upper-combo" class="bas-eq"></span><input id="bas-upper" type="text" maxlength="30" autocomplete="off"></label></div><div class="bas-controls"><button class="bas-btn" type="submit">Check bounds</button><button id="bas-bounds-reveal" class="bas-btn secondary" type="button">Reveal bounds</button></div></form><p id="bas-bounds-feedback" class="bas-feedback" role="status"></p></div>
<div id="bas-explore-panel" class="bas-panel" hidden><h4>3. Test actual values within the intervals</h4><p id="bas-summary" class="bas-interval"></p><div class="bas-bounds"><div class="bas-limit"><span>Lower bound</span><strong id="bas-lb"></strong></div><div class="bas-limit upper"><span>Upper bound</span><strong id="bas-ub"></strong></div></div><p id="bas-range-note"></p><label class="bas-slider-label" for="bas-slider-a"><span>Actual A</span><strong id="bas-a-value"></strong></label><input type="range" class="bas-slider" id="bas-slider-a" min="0" max="999" step="1" value="500"><div class="bas-slider-end"><span id="bas-a-lo"></span><span id="bas-a-hi"></span></div><label class="bas-slider-label" for="bas-slider-b" style="margin-top:12px"><span>Actual B</span><strong id="bas-b-value"></strong></label><input type="range" class="bas-slider" id="bas-slider-b" min="0" max="999" step="1" value="500"><div class="bas-slider-end"><span id="bas-b-lo"></span><span id="bas-b-hi"></span></div><p class="bas-small">The sliders sample 1,000 possible values in each interval. They stop just below the excluded upper endpoints.</p><p class="bas-eq" id="bas-sample-result" aria-live="polite"></p><div class="bas-axis" aria-hidden="true"><div class="bas-track"></div><span class="bas-dot left" id="bas-axis-lower"></span><span class="bas-dot right open" id="bas-axis-upper"></span><span class="bas-marker" id="bas-marker">▼</span></div><div class="bas-slider-end"><span>Lower bound</span><span>Upper bound</span></div><div class="bas-controls"><button id="bas-near-l" class="bas-btn secondary" type="button">Approach lower limit</button><button id="bas-near-u" class="bas-btn secondary" type="button">Approach upper limit</button></div></div>
<noscript><p>JavaScript is required for the interactive explorer. Use the tables and worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> subtracting lower from lower or upper from upper, treating an excluded bound as an attainable measurement, rounding the exact calculated bounds, or combining bounds as though linked quantities could vary independently. These rules apply directly when the two input quantities are independent.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to find the lower and upper bounds of rounded measurements, and add or subtract decimals accurately.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Add lengths rounded to integers","description":"A and B are lengths in cm, recorded as 13 cm and 8 cm to the nearest centimetre.","a":["12.5","13.5"],"b":["7.5","8.5"],"op":"+","corners":["20","21","21","22"],"lowerIndex":0,"upperIndex":3,"lower":"20","upper":"22","left":"≤","interval":"20 ≤ A + B < 22"},{"title":"Add masses with mixed precision","description":"A and B are masses in kg, recorded as 4.80 kg to 2 decimal places and 3.6 kg to 1 decimal place.","a":["4.795","4.805"],"b":["3.55","3.65"],"op":"+","corners":["8.345","8.445","8.355","8.455"],"lowerIndex":0,"upperIndex":3,"lower":"8.345","upper":"8.455","left":"≤","interval":"8.345 ≤ A + B < 8.455"},{"title":"Add distances rounded to different multiples","description":"A is 120 m to the nearest 10 m and B is 65 m to the nearest 5 m.","a":["115","125"],"b":["62.5","67.5"],"op":"+","corners":["177.5","182.5","187.5","192.5"],"lowerIndex":0,"upperIndex":3,"lower":"177.5","upper":"192.5","left":"≤","interval":"177.5 ≤ A + B < 192.5"},{"title":"Add small decimal measurements","description":"A is 0.037 m and B is 0.090 m, both to 3 decimal places.","a":["0.0365","0.0375"],"b":["0.0895","0.0905"],"op":"+","corners":["0.126","0.127","0.127","0.128"],"lowerIndex":0,"upperIndex":3,"lower":"0.126","upper":"0.128","left":"≤","interval":"0.126 ≤ A + B < 0.128"},{"title":"Add truncated positive values","description":"A is 2.30 kg truncated to 2 decimal places and B is 1.7 kg truncated to 1 decimal place.","a":["2.3","2.31"],"b":["1.7","1.8"],"op":"+","corners":["4","4.1","4.01","4.11"],"lowerIndex":0,"upperIndex":3,"lower":"4","upper":"4.11","left":"≤","interval":"4 ≤ A + B < 4.11"},{"title":"Addition with a negative interval","description":"Two quantities A and B have the intervals shown.","a":["−3.5","−2.5"],"b":["4.5","5.5"],"op":"+","corners":["1","2","2","3"],"lowerIndex":0,"upperIndex":3,"lower":"1","upper":"3","left":"≤","interval":"1 ≤ A + B < 3"},{"title":"Subtract lengths rounded to integers","description":"A and B are lengths in cm, recorded as 19 cm and 8 cm to the nearest centimetre.","a":["18.5","19.5"],"b":["7.5","8.5"],"op":"−","corners":["11","10","12","11"],"lowerIndex":1,"upperIndex":2,"lower":"10","upper":"12","left":"<","interval":"10 < A − B < 12"},{"title":"Subtract decimals with mixed precision","description":"A is 7.4 m to 1 decimal place and B is 5.60 m to 2 decimal places.","a":["7.35","7.45"],"b":["5.595","5.605"],"op":"−","corners":["1.755","1.745","1.855","1.845"],"lowerIndex":1,"upperIndex":2,"lower":"1.745","upper":"1.855","left":"<","interval":"1.745 < A − B < 1.855"},{"title":"Subtract distances rounded to tens","description":"A and B are distances in m, recorded as 240 m and 180 m to the nearest 10 m.","a":["235","245"],"b":["175","185"],"op":"−","corners":["60","50","70","60"],"lowerIndex":1,"upperIndex":2,"lower":"50","upper":"70","left":"<","interval":"50 < A − B < 70"},{"title":"Subtract at a significant-figure boundary","description":"A is 1.0 m and B is 0.80 m, both to 2 significant figures.","a":["0.995","1.05"],"b":["0.795","0.805"],"op":"−","corners":["0.2","0.19","0.255","0.245"],"lowerIndex":1,"upperIndex":2,"lower":"0.19","upper":"0.255","left":"<","interval":"0.19 < A − B < 0.255"},{"title":"Difference with a negative result","description":"A and B have the intervals shown. Notice that A − B can be negative.","a":["4.95","5.05"],"b":["5.95","6.05"],"op":"−","corners":["−1","−1.1","−0.9","−1"],"lowerIndex":1,"upperIndex":2,"lower":"−1.1","upper":"−0.9","left":"<","interval":"−1.1 < A − B < −0.9"},{"title":"Subtract truncated values","description":"A is 35 m truncated to an integer and B is 12.2 m truncated to 1 decimal place.","a":["35","36"],"b":["12.2","12.3"],"op":"−","corners":["22.8","22.7","23.8","23.7"],"lowerIndex":1,"upperIndex":2,"lower":"22.7","upper":"23.8","left":"<","interval":"22.7 < A − B < 23.8"}];
const pow=n=>10n**BigInt(n),abs=n=>n<0n?-n:n;
function parse(v){
 let s=String(v).trim().replace(/−/g,'-');
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^([+-]?)(?:([0-9]{1,12})(?:\.([0-9]{1,24}))?|\.([0-9]{1,24}))$/);
 if(!m)return null;
 const f=m[3]||m[4]||'';return {n:BigInt((m[2]||'0')+f)*(m[1]==='-'?-1n:1n),p:f.length};
}
function scale(q,p){return q.n*pow(p-q.p);}
function format(n,p){
 const sign=n<0n?'−':'',s=String(abs(n)).padStart(p+1,'0');if(!p)return sign+s;
 const f=s.slice(-p).replace(/0+$/,'');return sign+s.slice(0,-p)+(f?'.'+f:'');
}
function cmp(a,b){const x=parse(a),y=parse(b);if(!x||!y)return null;const p=Math.max(x.p,y.p),d=scale(x,p)-scale(y,p);return d===0n?0:d>0n?1:-1;}
function calc(a,b,op){const x=parse(a),y=parse(b);if(!x||!y||!['+','−'].includes(op))return null;const p=Math.max(x.p,y.p);return format(scale(x,p)+(op==='+'?1n:-1n)*scale(y,p),p);}
function makeModel(a0,a1,b0,b1,op){
 const raw=[a0,a1,b0,b1],q=raw.map(parse);
 if(q.some(x=>!x||x.p>12||abs(x.n)>99999999n*pow(x.p))||!['+','−'].includes(op))throw Error('Enter four finite decimal endpoints between −99999999 and 99999999, with at most 12 decimal places.');
 if(cmp(a0,a1)>=0||cmp(b0,b1)>=0)throw Error('For each interval, its lower bound must be smaller than its upper bound.');
 const [al,au,bl,bu]=q.map(x=>format(x.n,x.p));
 const corners=[calc(al,bl,op),calc(al,bu,op),calc(au,bl,op),calc(au,bu,op)],lowerIndex=op==='+'?0:1,upperIndex=op==='+'?3:2;
 const lower=corners[lowerIndex],upper=corners[upperIndex],left=op==='+'?'≤':'<';
 return {title:'Custom example',description:'The possible values of A and B are given below.',a:[al,au],b:[bl,bu],op,corners,lowerIndex,upperIndex,lower,upper,left,interval:lower+' '+left+' A '+op+' B < '+upper};
}
function gradePairs(m,lower,upper){
 if(lower!==m.lowerIndex)return {status:'retry',message:m.op==='+'?'For the smallest sum, select the lower bound of each quantity.':'For the smallest difference, choose the smallest first quantity and the largest second quantity.'};
 if(upper!==m.upperIndex)return {status:'retry',message:m.op==='+'?'For the largest sum, select the upper bound of each quantity.':'For the largest difference, choose the largest first quantity and the smallest second quantity.'};
 return {status:'correct',message:'Correct. These are the endpoint combinations that give the two bounds.'};
}
function gradeBounds(m,l,u){
 if(cmp(l,m.lower)!==0)return {status:'retry',field:'lower',message:'Calculate the lower-bound combination exactly.'};
 if(cmp(u,m.upper)!==0)return {status:'retry',field:'upper',message:'Calculate the upper-bound combination exactly.'};
 return {status:'correct',message:'Correct. Lower bound = '+m.lower+'; upper bound = '+m.upper+'.'};
}
function interpolate(a,b,k){const x=parse(a),y=parse(b),p=Math.max(x.p,y.p),l=scale(x,p),h=scale(y,p);return format(l*1000n+(h-l)*BigInt(k),p+3);}
function sample(m,i,j){
 const a=interpolate(...m.a,i),b=interpolate(...m.b,j),result=calc(a,b,m.op);
 const lo=parse(m.lower),hi=parse(m.upper),v=parse(result),p=Math.max(lo.p,hi.p,v.p);
 const position=Number((scale(v,p)-scale(lo,p))*100000000n/(scale(hi,p)-scale(lo,p)))/1000000;
 return {a,b,result,position};
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,format,cmp,calc,makeModel,gradePairs,gradeBounds,interpolate,sample};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function setup(){
 const by=id=>document.getElementById('bas-'+id),preset=by('preset');if(!preset)return;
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
   for(let j=0;j<2;j++){const k=2*i+j,td=el('td','bas-matrix-cell'),b=el('button','bas-corner');b.type='button';b.append(el('span','',formula(k)),el('span','bas-choice-mark',''));b.addEventListener('click',()=>{chosen[target]=k;clearPairs();if(target==='lower')targetMode('upper');paint();});td.append(b);row.append(td);cells.push(b);}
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
  const v=sample(m,Number(sa.value),Number(sb.value));va.textContent=v.a;vb.textContent=v.b;out.textContent=v.a+' '+m.op+' '+v.b+' = '+v.result;marker.style.left=v.position+'%';
 }
 function showExplorer(){
  lb.textContent=m.lower;ub.textContent=m.upper;summary.textContent=m.interval;
  rangeNote.textContent=m.op==='+'?'The lower bound is possible when both quantities equal their lower bounds. The upper bound can only be approached.':'Both limiting combinations require an excluded upper endpoint, so neither bound is actually attained.';
  axisLower.className='bas-dot left'+(m.left==='<'?' open':'');axisUpper.className='bas-dot right open';
  alo.textContent=m.a[0]+' (included)';ahi.textContent=m.a[1]+' (excluded)';bl.textContent=m.b[0]+' (included)';bhi.textContent=m.b[1]+' (excluded)';
  sa.value='500';sb.value='500';explorePanel.hidden=false;updateSample();
 }
 function checkBounds(revealed=false){
  clearBounds();const g=gradeBounds(m,lower.value,upper.value);say(boundsFeedback,revealed?'Bounds revealed: '+m.lower+' and '+m.upper+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){(g.field==='lower'?lower:upper).setAttribute('aria-invalid','true');return;}showExplorer();
 }
 function loadSelected(){if(preset.value==='custom'){if(!lastCustom)lastCustom={...m,title:'Custom example'};load(lastCustom);}else load(scenarios[Number(preset.value)]||scenarios[0]);}
 targetL.addEventListener('click',()=>{targetMode('lower');paint();});targetU.addEventListener('click',()=>{targetMode('upper');paint();});
 pairCheck.addEventListener('click',()=>checkPairs());pairReveal.addEventListener('click',()=>{chosen={lower:m.lowerIndex,upper:m.upperIndex};paint();checkPairs(true);});
 for(const e of [lower,upper])e.addEventListener('input',clearBounds);
 boundForm.addEventListener('submit',e=>{e.preventDefault();checkBounds();});boundsReveal.addEventListener('click',()=>{lower.value=m.lower;upper.value=m.upper;checkBounds(true);});
 for(const e of [sa,sb])e.addEventListener('input',updateSample);
 nearL.addEventListener('click',()=>{sa.value='0';sb.value=m.op==='+'?'0':'999';updateSample();});
 nearU.addEventListener('click',()=>{sa.value='999';sb.value=m.op==='+'?'999':'0';updateSample();});
 custom.addEventListener('submit',e=>{e.preventDefault();try{lastCustom=makeModel(customAl.value,customAu.value,customBl.value,customBu.value,customOp.value);preset.value='custom';load(lastCustom);say(customFeedback,'Custom example loaded.','correct');}catch(err){say(customFeedback,err.message,'retry');}});
 for(const e of [customAl,customAu,customBl,customBu,customOp])e.addEventListener(e===customOp?'change':'input',()=>say(customFeedback,''));
 preset.addEventListener('change',loadSelected);next.addEventListener('click',()=>{preset.value=preset.value==='custom'?'0':String((Number(preset.value)+1)%scenarios.length);loadSelected();});reset.addEventListener('click',()=>load(m));load(scenarios[0]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
