---
layout: skill
title: Bounds in Multi-Step Calculations
skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-in-multi-step-calculations
objective: Propagate exact lower and upper bounds through multiple calculations, choosing the correct endpoints at each stage and interpreting the final interval.
hero:
  left: (4.5 + 2.5) × 1.5
  right: '10.5'
  caption: Work out the intermediate bound, then continue.
video_id: ''
video_title: Bounds in multi-step calculations
video_plan:
- Recap the endpoint rules for addition, subtraction, multiplication and division of independent positive measurements.
- Separate a multi-step expression into an intermediate quantity T and final result R; follow the order of operations.
- Find and retain both exact bounds of every intermediate result.
- For subtraction and division, reverse the choice for the second quantity; pay attention when an entire bracket is the denominator.
- Work through combined distance and time, area and volume calculations. Use exact fractions for recurring bounds.
- 'Discuss open and closed endpoints: a limit is included only if the endpoint choices needed to attain it are both included.'
- Show why treating repeated occurrences of the same measured quantity as independent can produce an interval that is too wide.
examples:
- heading: Add before multiplying
  prompt: A = 5 cm, B = 3 cm and C = 2 cm, all to the nearest centimetre. Find both bounds of the area (A + B) × C.
  steps:
  - 'Original intervals: 4.5 ≤ A < 5.5; 2.5 ≤ B < 3.5; 1.5 ≤ C < 2.5.'
  - First calculate T = A + B. Lower T = 4.5 + 2.5 = 7; upper T = 5.5 + 3.5 = 9. Thus 7 ≤ T < 9.
  - Next calculate R = T × C. Lower R = 7 × 1.5 = 10.5 cm²; upper R = 9 × 2.5 = 22.5 cm².
  - The final interval is 10.5 ≤ R < 22.5.
  answer: Lower bound = 10.5 cm²; upper bound = 22.5 cm²
  note: The first step gives a single interval for the combined width. Carry both bounds forward.
- heading: Subtract a product
  prompt: A = 20 cm² to the nearest cm²; B = 3 cm and C = 4 cm to the nearest centimetre. Find both bounds of A − B × C.
  steps:
  - 'Original intervals: 19.5 ≤ A < 20.5; 2.5 ≤ B < 3.5; 3.5 ≤ C < 4.5.'
  - First calculate T = B × C. Lower T = 2.5 × 3.5 = 8.75; upper T = 3.5 × 4.5 = 15.75. Thus 8.75 ≤ T < 15.75.
  - Next calculate R = A − T. Lower R = 19.5 − 15.75 = 3.75 cm²; upper R = 20.5 − 8.75 = 11.75 cm².
  - The final interval is 3.75 < R < 11.75.
  answer: Lower bound = 3.75 cm²; upper bound = 11.75 cm²
  note: Multiplication comes first. To minimise the remaining area, subtract the upper bound of the removed area.
- heading: Combine distances, then divide
  prompt: Two journey distances are 15 km and 10 km, each to the nearest km. The total time is 1.5 h to one decimal place. Find both exact bounds of average speed.
  steps:
  - 'Original intervals: 14.5 ≤ A < 15.5; 9.5 ≤ B < 10.5; 1.45 ≤ C < 1.55.'
  - First calculate T = A + B. Lower T = 14.5 + 9.5 = 24; upper T = 15.5 + 10.5 = 26. Thus 24 ≤ T < 26.
  - Next calculate R = T ÷ C. Lower R = 24 ÷ 1.55 = 480/31 km/h; upper R = 26 ÷ 1.45 = 520/29 km/h.
  - The final interval is 480/31 < R < 520/29.
  answer: Lower bound = 480/31 km/h; upper bound = 520/29 km/h
  note: The quotient bounds are exact fractions. Do not round the intermediate distance or final speed to make an exact interval.
- heading: Divide by a combined time
  prompt: A cyclist travels 50 km to the nearest km. Two time intervals are 1.0 h and 1.5 h, both to one decimal place. Find the lower and upper bounds of the average speed.
  steps:
  - 'Original intervals: 49.5 ≤ A < 50.5; 0.95 ≤ B < 1.05; 1.45 ≤ C < 1.55.'
  - First calculate T = B + C. Lower T = 0.95 + 1.45 = 2.4; upper T = 1.05 + 1.55 = 2.6. Thus 2.4 ≤ T < 2.6.
  - Next calculate R = A ÷ T. Lower R = 49.5 ÷ 2.6 = 495/26 km/h; upper R = 50.5 ÷ 2.4 = 505/24 km/h.
  - The final interval is 495/26 < R < 505/24.
  answer: Lower bound = 495/26 km/h; upper bound = 505/24 km/h
  note: Find the bounds of the entire denominator before selecting endpoints.
diagnostic:
- prompt: 4 ≤ A < 5, 2 ≤ B < 3 and 1 ≤ C < 2. What should you calculate first for (A + B) × C?
  options:
  - text: B × C
    correct: false
    feedback: The brackets require addition first.
  - text: A + B
    correct: true
    feedback: Correct. Find both bounds of the bracket before multiplying.
  - text: A × C
    correct: false
    feedback: This does not follow the order of operations.
  - text: A + C
    correct: false
    feedback: The bracket is A + B.
- prompt: 10 ≤ A < 12, 2 ≤ B < 3 and 3 ≤ C < 4. What is the lower bound of A − B × C?
  options:
  - text: 10 − 2 × 3
    correct: false
    feedback: This subtracts the smallest possible product, not the largest.
  - text: 12 − 3 × 4
    correct: false
    feedback: Use the lower bound of A to minimise the result.
  - text: 10 − 3 × 4
    correct: true
    feedback: Correct. Minimise A and maximise B × C.
  - text: 12 − 2 × 3
    correct: false
    feedback: This is the upper bound.
- prompt: A is the same measurement in both places. If 4 ≤ A < 5, what is the exact value of A − A?
  options:
  - text: '0'
    correct: true
    feedback: Correct. Both occurrences represent the same actual value, so they cancel.
  - text: −1
    correct: false
    feedback: This treats the two occurrences as independent.
  - text: '1'
    correct: false
    feedback: This treats the two occurrences as independent.
  - text: It could be any value between −1 and 1.
    correct: false
    feedback: A cannot take two different values in the same calculation.
practice:
- heading: Work out the first step or endpoint choice
  items:
  - prompt: 3 ≤ A < 4, 5 ≤ B < 6 and 2 ≤ C < 3. First find the bounds of T = A + B for (A + B) × C.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: number
      answer: '8'
    - label: Upper bound
      answer_type: number
      answer: '10'
    solution: 'Original intervals: 3 ≤ A < 4; 5 ≤ B < 6; 2 ≤ C < 3. First calculate T = A + B. Lower T = 3 + 5 = 8; upper T = 4 + 6 = 10. Thus 8 ≤ T < 10.'
  - prompt: 15 ≤ A < 16, 2 ≤ B < 3 and 4 ≤ C < 5. First find the bounds of T = B × C for A − B × C.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: number
      answer: '8'
    - label: Upper bound
      answer_type: number
      answer: '15'
    solution: 'Original intervals: 15 ≤ A < 16; 2 ≤ B < 3; 4 ≤ C < 5. First calculate T = B × C. Lower T = 2 × 4 = 8; upper T = 3 × 5 = 15. Thus 8 ≤ T < 15.'
  - prompt: 8 ≤ A < 10, 2 ≤ B < 3 and 2 ≤ C < 4. Find the lower bound of (A − B) × C.
    answer_type: number
    answer: '10'
    solution: 'Original intervals: 8 ≤ A < 10; 2 ≤ B < 3; 2 ≤ C < 4. First calculate T = A − B. Lower T = 8 − 3 = 5; upper T = 10 − 2 = 8. Thus 5 < T < 8. Next calculate R = T × C. Lower R = 5 × 2 = 10; upper R = 8 × 4 = 32. The final interval is 10 < R < 32.'
  - prompt: If all inputs are positive and independent, which endpoint combination gives the upper bound of A ÷ (B + C)?
    answer_type: choice
    choices:
    - Upper A ÷ (Upper B + Upper C)
    - Upper A ÷ (Lower B + Lower C)
    - Lower A ÷ (Upper B + Upper C)
    - Lower A ÷ (Lower B + Lower C)
    answer: Upper A ÷ (Lower B + Lower C)
    solution: The numerator should be as large as possible and the denominator as small as possible. Adding the lower bounds of B and C gives the lower bound of the denominator.
- heading: Find both final bounds
  items:
  - prompt: 6 ≤ A < 7, 2 ≤ B < 3 and 4 ≤ C < 5. Find both bounds of (A + B) × C.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: number
      answer: '32'
    - label: Upper bound
      answer_type: number
      answer: '50'
    solution: 'Original intervals: 6 ≤ A < 7; 2 ≤ B < 3; 4 ≤ C < 5. First calculate T = A + B. Lower T = 6 + 2 = 8; upper T = 7 + 3 = 10. Thus 8 ≤ T < 10. Next calculate R = T × C. Lower R = 8 × 4 = 32; upper R = 10 × 5 = 50. The final interval is 32 ≤ R < 50.'
  - prompt: 5 ≤ A < 6, 3 ≤ B < 4 and 2 ≤ C < 3. Find both bounds of A × B + C.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: number
      answer: '17'
    - label: Upper bound
      answer_type: number
      answer: '27'
    solution: 'Original intervals: 5 ≤ A < 6; 3 ≤ B < 4; 2 ≤ C < 3. First calculate T = A × B. Lower T = 5 × 3 = 15; upper T = 6 × 4 = 24. Thus 15 ≤ T < 24. Next calculate R = T + C. Lower R = 15 + 2 = 17; upper R = 24 + 3 = 27. The final interval is 17 ≤ R < 27.'
  - prompt: 20 ≤ A < 22, 4 ≤ B < 5 and 2 ≤ C < 3. Find both bounds of A − B × C.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: number
      answer: '5'
    - label: Upper bound
      answer_type: number
      answer: '14'
    solution: 'Original intervals: 20 ≤ A < 22; 4 ≤ B < 5; 2 ≤ C < 3. First calculate T = B × C. Lower T = 4 × 2 = 8; upper T = 5 × 3 = 15. Thus 8 ≤ T < 15. Next calculate R = A − T. Lower R = 20 − 15 = 5; upper R = 22 − 8 = 14. The final interval is 5 < R < 14.'
  - prompt: 12 ≤ A < 14, 6 ≤ B < 8 and 4 ≤ C < 5. Find both exact bounds of (A + B) ÷ C.
    answer_type: multi_part
    parts:
    - label: Lower bound
      answer_type: number
      answer: '3.6'
    - label: Upper bound
      answer_type: number
      answer: '5.5'
    solution: 'Original intervals: 12 ≤ A < 14; 6 ≤ B < 8; 4 ≤ C < 5. First calculate T = A + B. Lower T = 12 + 6 = 18; upper T = 14 + 8 = 22. Thus 18 ≤ T < 22. Next calculate R = T ÷ C. Lower R = 18 ÷ 5 = 3.6; upper R = 22 ÷ 4 = 5.5. The final interval is 3.6 < R < 5.5.'
- heading: Apply bounds in context
  items:
  - prompt: A cuboid has length 6 cm and width 4 cm to the nearest cm, and height 2.0 cm to 1 decimal place. Find both bounds of its volume.
    answer_type: multi_part
    parts:
    - label: Lower bound (cm³)
      answer_type: number
      answer: '37.5375'
    - label: Upper bound (cm³)
      answer_type: number
      answer: '59.9625'
    solution: 'Original intervals: 5.5 ≤ A < 6.5; 3.5 ≤ B < 4.5; 1.95 ≤ C < 2.05. First calculate T = A × B. Lower T = 5.5 × 3.5 = 19.25; upper T = 6.5 × 4.5 = 29.25. Thus 19.25 ≤ T < 29.25. Next calculate R = T × C. Lower R = 19.25 × 1.95 = 37.5375 cm³; upper R = 29.25 × 2.05 = 59.9625 cm³. The final interval is 37.5375 ≤ R < 59.9625.'
  - prompt: A rectangular strip has length 6.3 m. A section 2.2 m long is cut off. Its width is 4.5 m. All three measurements are given to 1 decimal place. Find the bounds of the remaining area.
    answer_type: multi_part
    parts:
    - label: Lower bound (m²)
      answer_type: number
      answer: '17.8'
    - label: Upper bound (m²)
      answer_type: number
      answer: '19.11'
    solution: 'Original intervals: 6.25 ≤ A < 6.35; 2.15 ≤ B < 2.25; 4.45 ≤ C < 4.55. First calculate T = A − B. Lower T = 6.25 − 2.25 = 4; upper T = 6.35 − 2.15 = 4.2. Thus 4 < T < 4.2. Next calculate R = T × C. Lower R = 4 × 4.45 = 17.8 m²; upper R = 4.2 × 4.55 = 19.11 m². The final interval is 17.8 < R < 19.11.'
  - prompt: A journey covers 25 km to the nearest km. Travel times are 1.0 h and 0.5 h to one decimal place. Find exact bounds of the average speed.
    answer_type: multi_part
    parts:
    - label: Lower bound (km/h)
      answer_type: number
      answer: '15.3125'
    - label: Upper bound (km/h)
      answer_type: fraction
      answer: 255/14
      input_hint: Enter an exact fraction using /.
    solution: 'Original intervals: 24.5 ≤ A < 25.5; 0.95 ≤ B < 1.05; 0.45 ≤ C < 0.55. First calculate T = B + C. Lower T = 0.95 + 0.45 = 1.4; upper T = 1.05 + 0.55 = 1.6. Thus 1.4 ≤ T < 1.6. Next calculate R = A ÷ T. Lower R = 24.5 ÷ 1.6 = 15.3125 km/h; upper R = 25.5 ÷ 1.4 = 255/14 km/h. The final interval is 15.3125 < R < 255/14.'
  - prompt: A rectangular section has dimensions 2.0 m and 3.0 m to 1 decimal place. An independent additional area is 1.0 m² to 1 decimal place. Is the total area guaranteed to be less than 7.4 m²?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'Yes'
    solution: Upper bound = 2.05 × 3.05 + 1.05 = 7.3025 m², so every possible total is less than 7.4 m².
challenge:
  prompt: A cyclist travels 18 km in 0.5 h, then 12 km in 0.75 h. Each distance is given to the nearest km; the first time is given to 1 decimal place and the second to 2 decimal places. Find the exact bounds of the total distance, total time and average speed for the whole journey. Is the speed guaranteed to exceed 24 km/h?
  answer_type: multi_part
  parts:
  - label: Total distance lower bound (km)
    answer_type: number
    answer: '29'
  - label: Total distance upper bound (km)
    answer_type: number
    answer: '31'
  - label: Total time lower bound (h)
    answer_type: number
    answer: '1.195'
  - label: Total time upper bound (h)
    answer_type: number
    answer: '1.305'
  - label: Average speed lower bound (km/h)
    answer_type: fraction
    answer: 5800/261
    input_hint: Enter an exact fraction using /.
  - label: Average speed upper bound (km/h)
    answer_type: fraction
    answer: 6200/239
    input_hint: Enter an exact fraction using /.
  - label: Guaranteed to exceed 24 km/h?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'No'
  solution: 'Distance intervals: 17.5 ≤ d₁ < 18.5 and 11.5 ≤ d₂ < 12.5, so 29 ≤ D < 31. Time intervals: 0.45 ≤ t₁ < 0.55 and 0.745 ≤ t₂ < 0.755, so 1.195 ≤ T < 1.305. Lower speed = 29 ÷ 1.305 = 5800/261 km/h. Upper speed = 31 ÷ 1.195 = 6200/239 km/h. Both quotient endpoints are excluded. A total distance of 29 km and total time of 1.30 h are possible, giving a speed less than 24 km/h; hence there is no guarantee.'
related:
- kind: Prerequisite
  title: Bounds for Addition and Subtraction
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-addition-and-subtraction
  description: Choose correct endpoint combinations for sums and differences.
- kind: Prerequisite
  title: Bounds for Multiplication and Division
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-multiplication-and-division
  description: Find product and quotient bounds of positive quantities.
- kind: Related skill
  title: Finding Upper and Lower Bounds
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--finding-upper-and-lower-bounds
  description: Calculate the individual bounds before combining them.
- kind: Related skill
  title: Estimating Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-multi-step-calculations
  description: Compare estimates with exact limits.
- kind: Related skill
  title: Solving Multi-Stage Journey Problems
  skill_id: skill-ratio-proportion-and-rates-of-change--compound-measures--speed-distance-and-time--solving-multi-stage-journey-problems
  description: Calculate the average speed of a whole journey.
- kind: Next skill
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Begin the next number topic with square numbers.
---
<style>
.bms-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),1fr));gap:12px;margin:12px 0}
.bms-card,.bms-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.bms-card h4,.bms-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.bms-small{font-size:.88rem;color:#526877}
.bms-eq{font-size:clamp(1.1rem,3vw,1.4rem);font-weight:750;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.bms-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.bms-table{border-collapse:separate;border-spacing:4px;width:100%;font-variant-numeric:tabular-nums;table-layout:fixed;min-width:294px}
.bms-table th{padding:8px;background:#e9f0f5;color:#23445e;font-size:.82rem;text-align:center;border-radius:6px;overflow-wrap:anywhere}
.bms-table td{padding:8px;background:#f6f9fb;border:1px solid #d5e0e8;border-radius:6px;text-align:center;color:#23445e;vertical-align:middle;font-weight:600;overflow-wrap:anywhere}
.bms-table .bms-min{background:#e4f4ef;border-color:#aacfc6;color:#075d55}
.bms-table .bms-max{background:#e7f0fa;border-color:#99b8dc;color:#175185}
.bms-table .bms-matrix-cell{padding:0;overflow:hidden}
.bms-corner{display:block;width:100%;min-height:75px;padding:9px 5px;font:inherit;font-size:.86rem;color:#23445e;background:transparent;border:0;cursor:pointer;overflow-wrap:anywhere}
.bms-corner[data-lower=true]{background:#e4f4ef;color:#075d55;box-shadow:inset 0 0 0 2px #08786f}
.bms-corner[data-upper=true]{background:#e7f0fa;color:#175185;box-shadow:inset 0 0 0 2px #296ca7}
.bms-corner[data-lower=true][data-upper=true]{background:#fff3dd;color:#7a5010;box-shadow:inset 0 0 0 2px #b57e27}
.bms-corner .bms-choice-mark{display:block;font-weight:800;font-size:.77rem;min-height:1.2em;margin-top:4px}
.bms-result{display:block;font-size:1.11rem;font-weight:800;margin-top:3px}
.bms-targets{display:flex;flex-wrap:wrap;gap:8px;margin:9px 0}
.bms-target{font:inherit;font-weight:700;color:#23445e;background:#fff;border:1px solid #9bb2c0;border-radius:8px;padding:8px 12px;cursor:pointer}
.bms-target[aria-pressed=true]{border:2px solid #08786f;background:#e4f4ef;color:#075d55;padding:7px 11px}
.bms-target:focus-visible,.bms-corner:focus-visible,.bms-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:-3px}
.bms-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.bms-panel{margin-top:10px}.bms-panel[hidden]{display:none!important}
.bms-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.bms-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.bms-field select,.bms-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.bms-field input[aria-invalid=true]{border:2px solid #a63b25}
.bms-fields,.bms-bounds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:9px 0}
.bms-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.bms-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.bms-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.bms-feedback[data-state=correct]{color:#075d55}.bms-feedback[data-state=retry]{color:#a63b25}
.bms-limit{border:1px solid #aacfc6;background:#e4f4ef;color:#075d55;border-radius:8px;padding:10px;min-width:0}
.bms-limit.upper{border-color:#99b8dc;background:#e7f0fa;color:#175185}
.bms-limit strong{display:block;font-size:clamp(1.15rem,3vw,1.5rem);overflow-wrap:anywhere}
.bms-limit span{font-size:.84rem}
.bms-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.bms-custom summary{cursor:pointer;color:#23445e;font-weight:750}
.bms-interval{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
.bms-slider-label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;color:#23445e;font-variant-numeric:tabular-nums}
.bms-slider{width:100%;accent-color:#08786f;min-height:32px}
.bms-slider-end{display:flex;justify-content:space-between;gap:8px;font-size:.8rem;color:#526877;overflow-wrap:anywhere}
.bms-axis{position:relative;margin:22px 12px 13px;height:52px}
.bms-track{position:absolute;left:0;right:0;top:24px;height:6px;background:#138779;border-radius:4px}
.bms-dot{position:absolute;width:15px;height:15px;top:20px;transform:translateX(-50%);border-radius:50%;border:2px solid #08786f;background:#08786f;z-index:1}
.bms-dot.open{background:#fff}.bms-dot.left{left:0}.bms-dot.right{right:0;transform:translateX(50%)}
.bms-marker{position:absolute;left:50%;top:0;transform:translateX(-50%);color:#23445e;font-size:1.1rem;z-index:2}
@media(max-width:480px){.bms-explorer,.bms-panel{padding:10px}.bms-btn{font-size:.87rem}.bms-table td,.bms-table th{padding:6px}.bms-table .bms-matrix-cell{padding:0}}
@media print{.bms-controls,.bms-targets,.bms-slider,.bms-feedback{display:none!important}}
/* Fractions remain typeset, and explicit CSS dots align over the digits. */
.mx-fraction{display:inline-grid!important;grid-template-rows:auto auto;align-items:center;vertical-align:middle;text-align:center;line-height:1.05!important;font-variant-numeric:tabular-nums;min-width:1.12em;margin:0 .09em;font-weight:inherit;max-width:100%}
.mx-fraction>.mx-top{display:block;border-bottom:1.5px solid currentColor;padding:0 .15em .11em;line-height:1.1!important;overflow-wrap:anywhere}
.mx-fraction>.mx-bottom{display:block;padding:.11em .15em 0;line-height:1.1!important;overflow-wrap:anywhere}
.nj-recurring{display:inline-block!important;white-space:nowrap;vertical-align:baseline;font-variant-numeric:tabular-nums;letter-spacing:normal;line-height:inherit!important}
.nj-recurring-digit{display:inline-block!important;position:relative!important;vertical-align:baseline;line-height:1.05!important;padding-top:.24em;text-align:center;white-space:nowrap}
.nj-recurring-digit::before{content:"";position:absolute;left:50%;top:.035em;width:.135em;height:.135em;transform:translateX(-50%);background:currentColor;border-radius:50%;pointer-events:none}
.bms-limit strong{line-height:1.4}.bms-equation-number{display:inline-block;max-width:100%}
.bms-flow{display:grid;grid-template-columns:1fr;gap:10px;margin:12px 0}
.bms-flow-step{border:1px solid #c6dce0;background:#f7fafb;border-radius:10px;padding:14px;min-width:0}
.bms-flow-step h4{margin:0 0 7px;color:#233f59}
.bms-flow-arrow{color:#08786f;font-weight:800;font-size:1.4rem;text-align:center;line-height:1}
.bms-inputs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:7px;margin:10px 0}
.bms-input{background:#e9f0f5;border:1px solid #d5e0e8;padding:10px;border-radius:7px;color:#23445e;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.bms-input strong{display:block;font-weight:800;font-size:.82rem;margin-bottom:4px}
.bms-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:end;gap:8px}
.bms-formula{background:#eef4f7;border:1px solid #d5e0e8;border-radius:7px;padding:8px 10px;color:#23445e;font-weight:700;overflow-wrap:anywhere}
.bms-actual{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;padding:10px 12px;margin:12px 0}
.bms-actual p{margin:5px 0}
.bms-frac-line{display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap;max-width:100%;vertical-align:middle}
.bms-slider-group{margin:12px 0}
.bms-interval{line-height:1.55}
@media(min-width:850px){.bms-flow{grid-template-columns:1fr 30px 1fr;align-items:stretch}.bms-flow-arrow{display:flex;align-items:center;justify-content:center;transform:rotate(-90deg)}}
</style>

<div class="knowledge-text">
<h3>Carry both bounds forward at each step</h3>
<p>For a multi-step calculation, find the interval of each original measurement, then follow the order of operations. Find the lower and upper bounds of each intermediate quantity and use those bounds in the next calculation. Keep each value exact. The examples assume the original quantities are independent; for multiplication and division both operand intervals must have strictly positive lower bounds.</p>
<div class="bms-table-wrap"><table class="bms-table"><thead><tr><th scope="col">Operation</th><th scope="col">Lower bound</th><th scope="col">Upper bound</th></tr></thead><tbody><tr><th scope="row">X + Y</th><td>Lower X + Lower Y</td><td>Upper X + Upper Y</td></tr><tr><th scope="row">X − Y</th><td>Lower X − Upper Y</td><td>Upper X − Lower Y</td></tr><tr><th scope="row">X × Y<br>(positive)</th><td>Lower X × Lower Y</td><td>Upper X × Upper Y</td></tr><tr><th scope="row">X ÷ Y<br>(positive)</th><td>Lower X ÷ Upper Y</td><td>Upper X ÷ Lower Y</td></tr></tbody></table></div>
<h3>Example: add before multiplying</h3>
<p>A rectangular area has total width A + B and length C. The measurements are 5 cm, 3 cm and 2 cm to the nearest centimetre. Find the bounds of its area.</p>
<div class="bms-inputs"><div class="bms-input"><strong>Input A</strong>4.5 ≤ A &lt; 5.5</div><div class="bms-input"><strong>Input B</strong>2.5 ≤ B &lt; 3.5</div><div class="bms-input"><strong>Input C</strong>1.5 ≤ C &lt; 2.5</div></div><div class="bms-flow"><div class="bms-flow-step"><h4>Step 1: T = A + B</h4><p>Lower: 4.5 + 2.5 = 7</p><p>Upper: 5.5 + 3.5 = 9</p><div class="bms-bounds"><div class="bms-limit"><span>Lower bound · included</span><strong>7</strong></div><div class="bms-limit upper"><span>Upper bound · excluded</span><strong>9</strong></div></div><p class="bms-interval">7 ≤ T &lt; 9</p></div><div class="bms-flow-arrow" aria-hidden="true">↓</div><div class="bms-flow-step"><h4>Step 2: R = T × C</h4><p>Lower: 7 × 1.5 = 10.5</p><p>Upper: 9 × 2.5 = 22.5</p><div class="bms-bounds"><div class="bms-limit"><span>Lower bound · included</span><strong>10.5</strong></div><div class="bms-limit upper"><span>Upper bound · excluded</span><strong>22.5</strong></div></div><p class="bms-interval">10.5 ≤ R &lt; 22.5</p></div></div>
<p>The lower area bound is included because all three original lower bounds are included. The upper limit is excluded.</p>
<h3>Example: subtract an entire product</h3>
<p>For a total area A = 20 cm², subtract a rectangular section with sides B = 3 cm and C = 4 cm. All measurements are given to the nearest whole unit. Multiply B × C first; the largest possible removed area gives the smallest remaining area.</p>
<div class="bms-inputs"><div class="bms-input"><strong>Input A</strong>19.5 ≤ A &lt; 20.5</div><div class="bms-input"><strong>Input B</strong>2.5 ≤ B &lt; 3.5</div><div class="bms-input"><strong>Input C</strong>3.5 ≤ C &lt; 4.5</div></div><div class="bms-flow"><div class="bms-flow-step"><h4>Step 1: T = B × C</h4><p>Lower: 2.5 × 3.5 = 8.75</p><p>Upper: 3.5 × 4.5 = 15.75</p><div class="bms-bounds"><div class="bms-limit"><span>Lower bound · included</span><strong>8.75</strong></div><div class="bms-limit upper"><span>Upper bound · excluded</span><strong>15.75</strong></div></div><p class="bms-interval">8.75 ≤ T &lt; 15.75</p></div><div class="bms-flow-arrow" aria-hidden="true">↓</div><div class="bms-flow-step"><h4>Step 2: R = A − T</h4><p>Lower: 19.5 − 15.75 = 3.75</p><p>Upper: 20.5 − 8.75 = 11.75</p><div class="bms-bounds"><div class="bms-limit"><span>Lower bound · excluded</span><strong>3.75</strong></div><div class="bms-limit upper"><span>Upper bound · excluded</span><strong>11.75</strong></div></div><p class="bms-interval">3.75 &lt; R &lt; 11.75</p></div></div>
<p>Both final endpoints are excluded. For the lower limit, the upper bound of the removed area is needed; for the upper limit, the upper bound of the original area is needed.</p>
<h3>Example: divide by a bracket</h3>
<p>Average speed is total distance ÷ total time, not the mean of the separate speeds. A distance is 50 km to the nearest kilometre; two parts of the time are 1.0 h and 1.5 h to one decimal place. Find the bounds of the average speed.</p>
<div class="bms-inputs"><div class="bms-input"><strong>Input A</strong>49.5 ≤ A &lt; 50.5</div><div class="bms-input"><strong>Input B</strong>0.95 ≤ B &lt; 1.05</div><div class="bms-input"><strong>Input C</strong>1.45 ≤ C &lt; 1.55</div></div><div class="bms-flow"><div class="bms-flow-step"><h4>Step 1: T = B + C</h4><p>Lower: 0.95 + 1.45 = 2.4</p><p>Upper: 1.05 + 1.55 = 2.6</p><div class="bms-bounds"><div class="bms-limit"><span>Lower bound · included</span><strong>2.4</strong></div><div class="bms-limit upper"><span>Upper bound · excluded</span><strong>2.6</strong></div></div><p class="bms-interval">2.4 ≤ T &lt; 2.6</p></div><div class="bms-flow-arrow" aria-hidden="true">↓</div><div class="bms-flow-step"><h4>Step 2: R = A ÷ T</h4><p>Lower: 49.5 ÷ 2.6 = <span class="mx-fraction" aria-label="495 over 26"><span class="mx-top" aria-hidden="true">495</span><span class="mx-bottom" aria-hidden="true">26</span></span></p><p>Upper: 50.5 ÷ 2.4 = <span class="mx-fraction" aria-label="505 over 24"><span class="mx-top" aria-hidden="true">505</span><span class="mx-bottom" aria-hidden="true">24</span></span></p><div class="bms-bounds"><div class="bms-limit"><span>Lower bound · excluded</span><strong><span class="mx-fraction" aria-label="495 over 26"><span class="mx-top" aria-hidden="true">495</span><span class="mx-bottom" aria-hidden="true">26</span></span></strong></div><div class="bms-limit upper"><span>Upper bound · excluded</span><strong><span class="mx-fraction" aria-label="505 over 24"><span class="mx-top" aria-hidden="true">505</span><span class="mx-bottom" aria-hidden="true">24</span></span></strong></div></div><p class="bms-interval"><span class="mx-fraction" aria-label="495 over 26"><span class="mx-top" aria-hidden="true">495</span><span class="mx-bottom" aria-hidden="true">26</span></span> &lt; R &lt; <span class="mx-fraction" aria-label="505 over 24"><span class="mx-top" aria-hidden="true">505</span><span class="mx-bottom" aria-hidden="true">24</span></span></p></div></div>
<p>The denominator is the total time. Its upper limit gives the lower speed bound and its lower limit gives the upper speed bound. Keep the quotient as an exact fraction when it does not terminate.</p>
<div class="bms-card"><h4>Exact bounds and recurring decimals</h4><p>For example, if a later calculation needs the value 1 ÷ 3, keep <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="nj-recurring" aria-label="0.3̇">0.<span class="nj-recurring-digit">3</span></span> throughout. Replacing it with 0.33 would change the next bound.</p></div>
<h3>When can the bound be attained?</h3>
<p>A bound is included only if all endpoint values needed to attain it are included. If at least one required endpoint is excluded, the calculated limit is still a bound, but it is not attainable. Carry the endpoint inclusion as well as the numerical value to the next stage.</p>
<h3>Be careful when the same quantity appears twice</h3>
<p>The simple interval-combination rules give tight limits when the quantities vary independently. If 4 ≤ A &lt; 5, then A + B − A = B, even though combining separate bounds for A + B and then subtracting an independently chosen A would suggest a wider interval. Simplify expressions with repeated variables where possible, and keep the same actual value for each repeated occurrence.</p>
<h3>Explore a multi-step calculation</h3>
<div class="bms-explorer" id="bms-explorer">
<div class="bms-controls"><label class="bms-field" for="bms-preset">Scenario<select id="bms-preset"><option value="0">1. Add then multiply</option><option value="1">2. Multiply then add</option><option value="2">3. Area minus a smaller area</option><option value="3">4. Subtract a product</option><option value="4">5. Total distance divided by time</option><option value="5">6. Subtract then divide</option><option value="6">7. Distance divided by combined time</option><option value="7">8. Divide then add</option><option value="8">9. Volume of a cuboid</option><option value="9">10. Difference multiplied by width</option><option value="10">11. Divide by a difference</option><option value="11">12. Add and subtract truncated values</option><option value="custom">Custom intervals</option></select></label><button id="bms-next" class="bms-btn secondary" type="button">Next example</button><button id="bms-reset" class="bms-btn secondary" type="button">Reset</button></div>
<details class="bms-custom"><summary>Create your own example</summary><form id="bms-custom-form" novalidate><div class="bms-fields"><label class="bms-field" for="bms-custom-al">A lower bound<input id="bms-custom-al" type="text" maxlength="24" autocomplete="off"></label><label class="bms-field" for="bms-custom-au">A upper bound<input id="bms-custom-au" type="text" maxlength="24" autocomplete="off"></label><label class="bms-field" for="bms-custom-bl">B lower bound<input id="bms-custom-bl" type="text" maxlength="24" autocomplete="off"></label><label class="bms-field" for="bms-custom-bu">B upper bound<input id="bms-custom-bu" type="text" maxlength="24" autocomplete="off"></label><label class="bms-field" for="bms-custom-cl">C lower bound<input id="bms-custom-cl" type="text" maxlength="24" autocomplete="off"></label><label class="bms-field" for="bms-custom-cu">C upper bound<input id="bms-custom-cu" type="text" maxlength="24" autocomplete="off"></label></div><div class="bms-controls"><label class="bms-field" for="bms-custom-formula">Expression<select id="bms-custom-formula"><option value="sum-times">(A + B) × C</option><option value="prod-plus">A × B + C</option><option value="prod-minus">A × B − C</option><option value="minus-prod">A − B × C</option><option value="sum-div">(A + B) ÷ C</option><option value="diff-div">(A − B) ÷ C</option><option value="div-sum">A ÷ (B + C)</option><option value="div-plus">A ÷ B + C</option><option value="volume">A × B × C</option><option value="diff-times">(A − B) × C</option><option value="div-diff">A ÷ (B − C)</option><option value="sum-minus">A + B − C</option></select></label><button class="bms-btn" type="submit">Use example</button></div></form><p class="bms-small">Use independent positive inputs, with lower endpoints included and upper endpoints excluded. Enter decimal endpoints up to 999999 with at most six decimal places. Any intermediate interval used as a factor or divisor must have a strictly positive lower bound.</p><p id="bms-custom-feedback" class="bms-feedback" role="status"></p></details>
<div class="bms-panel"><p id="bms-question"></p><p id="bms-formula" class="bms-eq" aria-live="polite"></p><div class="bms-inputs"><div class="bms-input" id="bms-a-range"></div><div class="bms-input" id="bms-b-range"></div><div class="bms-input" id="bms-c-range"></div></div><h4>1. <span id="bms-t-name"></span></h4><p>Follow the endpoint combinations shown; calculate each bound exactly. Use / for fractions.</p><form id="bms-t-form" novalidate><div class="bms-fields"><label class="bms-field" for="bms-t-lower">Lower bound of T<span class="bms-formula" id="bms-t-low-combo"></span><input id="bms-t-lower" type="text" maxlength="120" autocomplete="off"></label><label class="bms-field" for="bms-t-upper">Upper bound of T<span class="bms-formula" id="bms-t-high-combo"></span><input id="bms-t-upper" type="text" maxlength="120" autocomplete="off"></label></div><div class="bms-controls"><button class="bms-btn" type="submit">Check intermediate bounds</button><button id="bms-t-reveal" class="bms-btn secondary" type="button">Reveal intermediate bounds</button></div></form><p id="bms-t-feedback" class="bms-feedback" role="status"></p></div>
<div id="bms-stage2-panel" class="bms-panel" hidden><h4>2. <span id="bms-r-name"></span></h4><p>Carry the exact interval for T into the second calculation.</p><p id="bms-t-summary" class="bms-interval"></p><p class="bms-small">Intermediate: T = <span id="bms-t-formula"></span>; final: R = <span id="bms-r-formula"></span></p><form id="bms-r-form" novalidate><div class="bms-fields"><label class="bms-field" for="bms-r-lower">Lower bound of R<span class="bms-formula" id="bms-r-low-combo"></span><input id="bms-r-lower" type="text" maxlength="120" autocomplete="off"></label><label class="bms-field" for="bms-r-upper">Upper bound of R<span class="bms-formula" id="bms-r-high-combo"></span><input id="bms-r-upper" type="text" maxlength="120" autocomplete="off"></label></div><div class="bms-controls"><button class="bms-btn" type="submit">Check final bounds</button><button id="bms-r-reveal" class="bms-btn secondary" type="button">Reveal final bounds</button></div></form><p id="bms-r-feedback" class="bms-feedback" role="status"></p></div>
<div id="bms-explore-panel" class="bms-panel" hidden><h4>3. Test actual values</h4><p id="bms-r-summary" class="bms-interval"></p><div class="bms-bounds"><div class="bms-limit"><span>Final lower bound</span><strong id="bms-r-lb"></strong></div><div class="bms-limit upper"><span>Final upper bound</span><strong id="bms-r-ub"></strong></div></div><p id="bms-range-note"></p><div class="bms-slider-group"><label class="bms-slider-label" for="bms-slider-a"><span>Actual A</span><strong id="bms-a-value"></strong></label><input type="range" class="bms-slider" id="bms-slider-a" min="0" max="999" step="1" value="500"><div class="bms-slider-end"><span id="bms-a-lo"></span><span id="bms-a-hi"></span></div></div><div class="bms-slider-group"><label class="bms-slider-label" for="bms-slider-b"><span>Actual B</span><strong id="bms-b-value"></strong></label><input type="range" class="bms-slider" id="bms-slider-b" min="0" max="999" step="1" value="500"><div class="bms-slider-end"><span id="bms-b-lo"></span><span id="bms-b-hi"></span></div></div><div class="bms-slider-group"><label class="bms-slider-label" for="bms-slider-c"><span>Actual C</span><strong id="bms-c-value"></strong></label><input type="range" class="bms-slider" id="bms-slider-c" min="0" max="999" step="1" value="500"><div class="bms-slider-end"><span id="bms-c-lo"></span><span id="bms-c-hi"></span></div></div><p class="bms-small">Each slider samples 1,000 values between its lower endpoint and just below its upper endpoint.</p><div class="bms-actual"><p>Intermediate value T = <strong id="bms-actual-t"></strong></p><p class="bms-eq">Final value R = <strong id="bms-actual-r"></strong></p></div><div class="bms-axis" aria-hidden="true"><div class="bms-track"></div><span class="bms-dot left" id="bms-axis-lower"></span><span class="bms-dot right open" id="bms-axis-upper"></span><span class="bms-marker" id="bms-marker">▼</span></div><div class="bms-slider-end"><span>Lower bound</span><span>Upper bound</span></div><div class="bms-controls"><button id="bms-near-l" class="bms-btn secondary" type="button">Approach lower limit</button><button id="bms-near-u" class="bms-btn secondary" type="button">Approach upper limit</button></div></div>
<noscript><p>JavaScript is required for the interactive explorer. Use the worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> ignoring brackets or order of operations, using only one intermediate bound, selecting the wrong endpoint of a subtracted quantity or divisor, rounding intermediate values, or treating repeated occurrences of the same measurement as independent.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the rules for addition, subtraction, multiplication and division of bounds, and how to keep a quotient as an exact fraction.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Add then multiply","description":"A, B and C are independent lengths in cm: 5, 3 and 2 to the nearest centimetre. R = (A + B) × C is the area of a rectangle made by placing two widths together.","form":"sum-times","inputs":{"A":{"lo":"4.5","hi":"5.5","lc":true,"uc":false},"B":{"lo":"2.5","hi":"3.5","lc":true,"uc":false},"C":{"lo":"1.5","hi":"2.5","lc":true,"uc":false}},"t":{"lo":"7","hi":"9","lc":true,"uc":false,"lowerParts":["4.5","+","2.5"],"upperParts":["5.5","+","3.5"]},"r":{"lo":"10.5","hi":"22.5","lc":true,"uc":false,"lowerParts":["7","×","1.5"],"upperParts":["9","×","2.5"]}},{"title":"Multiply then add","description":"A rectangular section has sides A = 7 m and B = 4 m to the nearest metre, and an additional non-overlapping area C = 1.0 m² to 1 decimal place.","form":"prod-plus","inputs":{"A":{"lo":"6.5","hi":"7.5","lc":true,"uc":false},"B":{"lo":"3.5","hi":"4.5","lc":true,"uc":false},"C":{"lo":"0.95","hi":"1.05","lc":true,"uc":false}},"t":{"lo":"22.75","hi":"33.75","lc":true,"uc":false,"lowerParts":["6.5","×","3.5"],"upperParts":["7.5","×","4.5"]},"r":{"lo":"23.7","hi":"34.8","lc":true,"uc":false,"lowerParts":["22.75","+","0.95"],"upperParts":["33.75","+","1.05"]}},{"title":"Area minus a smaller area","description":"A = 4.2 m to 1 decimal place, B = 2.30 m to 2 decimal places, and C = 1.2 m² to 1 decimal place. The remaining area is A × B − C.","form":"prod-minus","inputs":{"A":{"lo":"4.15","hi":"4.25","lc":true,"uc":false},"B":{"lo":"2.295","hi":"2.305","lc":true,"uc":false},"C":{"lo":"1.15","hi":"1.25","lc":true,"uc":false}},"t":{"lo":"9.52425","hi":"9.79625","lc":true,"uc":false,"lowerParts":["4.15","×","2.295"],"upperParts":["4.25","×","2.305"]},"r":{"lo":"8.27425","hi":"8.64625","lc":false,"uc":false,"lowerParts":["9.52425","−","1.25"],"upperParts":["9.79625","−","1.15"]}},{"title":"Subtract a product","description":"A is a total area of 20 cm² to the nearest cm². A rectangular region has sides B = 3 cm and C = 4 cm, each to the nearest cm.","form":"minus-prod","inputs":{"A":{"lo":"19.5","hi":"20.5","lc":true,"uc":false},"B":{"lo":"2.5","hi":"3.5","lc":true,"uc":false},"C":{"lo":"3.5","hi":"4.5","lc":true,"uc":false}},"t":{"lo":"8.75","hi":"15.75","lc":true,"uc":false,"lowerParts":["2.5","×","3.5"],"upperParts":["3.5","×","4.5"]},"r":{"lo":"3.75","hi":"11.75","lc":false,"uc":false,"lowerParts":["19.5","−","15.75"],"upperParts":["20.5","−","8.75"]}},{"title":"Total distance divided by time","description":"A = 15 km and B = 10 km to the nearest km; total time C = 1.5 h to 1 decimal place.","form":"sum-div","inputs":{"A":{"lo":"14.5","hi":"15.5","lc":true,"uc":false},"B":{"lo":"9.5","hi":"10.5","lc":true,"uc":false},"C":{"lo":"1.45","hi":"1.55","lc":true,"uc":false}},"t":{"lo":"24","hi":"26","lc":true,"uc":false,"lowerParts":["14.5","+","9.5"],"upperParts":["15.5","+","10.5"]},"r":{"lo":"480/31","hi":"520/29","lc":false,"uc":false,"lowerParts":["24","÷","1.55"],"upperParts":["26","÷","1.45"]}},{"title":"Subtract then divide","description":"A = 20, B = 5 to the nearest whole number, and C = 2.5 to 1 decimal place.","form":"diff-div","inputs":{"A":{"lo":"19.5","hi":"20.5","lc":true,"uc":false},"B":{"lo":"4.5","hi":"5.5","lc":true,"uc":false},"C":{"lo":"2.45","hi":"2.55","lc":true,"uc":false}},"t":{"lo":"14","hi":"16","lc":false,"uc":false,"lowerParts":["19.5","−","5.5"],"upperParts":["20.5","−","4.5"]},"r":{"lo":"280/51","hi":"320/49","lc":false,"uc":false,"lowerParts":["14","÷","2.55"],"upperParts":["16","÷","2.45"]}},{"title":"Distance divided by combined time","description":"Distance A = 50 km to the nearest km; times B = 1.0 h and C = 1.5 h to 1 decimal place.","form":"div-sum","inputs":{"A":{"lo":"49.5","hi":"50.5","lc":true,"uc":false},"B":{"lo":"0.95","hi":"1.05","lc":true,"uc":false},"C":{"lo":"1.45","hi":"1.55","lc":true,"uc":false}},"t":{"lo":"2.4","hi":"2.6","lc":true,"uc":false,"lowerParts":["0.95","+","1.45"],"upperParts":["1.05","+","1.55"]},"r":{"lo":"495/26","hi":"505/24","lc":false,"uc":false,"lowerParts":["49.5","÷","2.6"],"upperParts":["50.5","÷","2.4"]}},{"title":"Divide then add","description":"Three positive quantities have the given intervals.","form":"div-plus","inputs":{"A":{"lo":"10","hi":"12","lc":true,"uc":false},"B":{"lo":"3","hi":"4","lc":true,"uc":false},"C":{"lo":"1","hi":"2","lc":true,"uc":false}},"t":{"lo":"2.5","hi":"4","lc":false,"uc":false,"lowerParts":["10","÷","4"],"upperParts":["12","÷","3"]},"r":{"lo":"3.5","hi":"6","lc":false,"uc":false,"lowerParts":["2.5","+","1"],"upperParts":["4","+","2"]}},{"title":"Volume of a cuboid","description":"A = 6 cm and B = 4 cm to the nearest cm; C = 2.0 cm to 1 decimal place.","form":"volume","inputs":{"A":{"lo":"5.5","hi":"6.5","lc":true,"uc":false},"B":{"lo":"3.5","hi":"4.5","lc":true,"uc":false},"C":{"lo":"1.95","hi":"2.05","lc":true,"uc":false}},"t":{"lo":"19.25","hi":"29.25","lc":true,"uc":false,"lowerParts":["5.5","×","3.5"],"upperParts":["6.5","×","4.5"]},"r":{"lo":"37.5375","hi":"59.9625","lc":true,"uc":false,"lowerParts":["19.25","×","1.95"],"upperParts":["29.25","×","2.05"]}},{"title":"Difference multiplied by width","description":"A = 6.3 m, B = 2.2 m and C = 4.5 m, all to one decimal place.","form":"diff-times","inputs":{"A":{"lo":"6.25","hi":"6.35","lc":true,"uc":false},"B":{"lo":"2.15","hi":"2.25","lc":true,"uc":false},"C":{"lo":"4.45","hi":"4.55","lc":true,"uc":false}},"t":{"lo":"4","hi":"4.2","lc":false,"uc":false,"lowerParts":["6.25","−","2.25"],"upperParts":["6.35","−","2.15"]},"r":{"lo":"17.8","hi":"19.11","lc":false,"uc":false,"lowerParts":["4","×","4.45"],"upperParts":["4.2","×","4.55"]}},{"title":"Divide by a difference","description":"Three positive quantities have the given intervals; B − C remains positive.","form":"div-diff","inputs":{"A":{"lo":"18","hi":"20","lc":true,"uc":false},"B":{"lo":"5","hi":"6","lc":true,"uc":false},"C":{"lo":"2","hi":"3","lc":true,"uc":false}},"t":{"lo":"2","hi":"4","lc":false,"uc":false,"lowerParts":["5","−","3"],"upperParts":["6","−","2"]},"r":{"lo":"4.5","hi":"10","lc":false,"uc":false,"lowerParts":["18","÷","4"],"upperParts":["20","÷","2"]}},{"title":"Add and subtract truncated values","description":"A = 5.4, B = 3.2 and C = 2.1, all truncated to 1 decimal place.","form":"sum-minus","inputs":{"A":{"lo":"5.4","hi":"5.5","lc":true,"uc":false},"B":{"lo":"3.2","hi":"3.3","lc":true,"uc":false},"C":{"lo":"2.1","hi":"2.2","lc":true,"uc":false}},"t":{"lo":"8.6","hi":"8.8","lc":true,"uc":false,"lowerParts":["5.4","+","3.2"],"upperParts":["5.5","+","3.3"]},"r":{"lo":"6.4","hi":"6.7","lc":false,"uc":false,"lowerParts":["8.6","−","2.2"],"upperParts":["8.8","−","2.1"]}}];
const forms=[{"id":"sum-times","expression":"(A + B) × C","first":["A","+","B"],"second":["T","×","C"]},{"id":"prod-plus","expression":"A × B + C","first":["A","×","B"],"second":["T","+","C"]},{"id":"prod-minus","expression":"A × B − C","first":["A","×","B"],"second":["T","−","C"]},{"id":"minus-prod","expression":"A − B × C","first":["B","×","C"],"second":["A","−","T"]},{"id":"sum-div","expression":"(A + B) ÷ C","first":["A","+","B"],"second":["T","÷","C"]},{"id":"diff-div","expression":"(A − B) ÷ C","first":["A","−","B"],"second":["T","÷","C"]},{"id":"div-sum","expression":"A ÷ (B + C)","first":["B","+","C"],"second":["A","÷","T"]},{"id":"div-plus","expression":"A ÷ B + C","first":["A","÷","B"],"second":["T","+","C"]},{"id":"volume","expression":"A × B × C","first":["A","×","B"],"second":["T","×","C"]},{"id":"diff-times","expression":"(A − B) × C","first":["A","−","B"],"second":["T","×","C"]},{"id":"div-diff","expression":"A ÷ (B − C)","first":["B","−","C"],"second":["A","÷","T"]},{"id":"sum-minus","expression":"A + B − C","first":["A","+","B"],"second":["T","−","C"]}];
const pow=n=>10n**BigInt(n),abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b];}return a||1n;}
function rational(n,d=1n){if(!d)return null;if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
function decimal(v){
 let s=String(v).trim().replace(/−/g,'-');
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^([+-]?)(?:([0-9]{1,120})(?:\.([0-9]{1,120}))?|\.([0-9]{1,120}))$/);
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
function calc(a,b,op){
 const x=parse(a),y=parse(b);if(!x||!y||!['+','−','×','÷'].includes(op)||op==='÷'&&!y.n)return null;
 if(op==='+'||op==='−')return exact(rational(x.n*y.d+(op==='+'?1n:-1n)*y.n*x.d,x.d*y.d));
 return exact(rational(x.n*(op==='×'?y.n:y.d),x.d*(op==='×'?y.d:y.n)));
}
function recurring(q,max=12){
 if(!q||q.n<0n)return null;let r=q.n%q.d;const whole=String(q.n/q.d),seen=new Map(),digits=[];
 while(r!==0n&&digits.length<=max){
  if(seen.has(r)){const start=seen.get(r);return {whole,prefix:digits.slice(0,start).join(''),cycle:digits.slice(start).join('')};}
  seen.set(r,digits.length);r*=10n;digits.push(String(r/q.d));r%=q.d;
 }
 return null;
}
function interval(lo,hi,lc=true,uc=false){return {lo,hi,lc,uc};}
function intervalOp(x,y,op){
 if(['×','÷'].includes(op)&&(cmp(x.lo,'0')<=0||cmp(y.lo,'0')<=0))throw Error('For multiplication or division, both operand intervals must have strictly positive lower bounds. Change the supplied intervals or expression.');
 const reversed=op==='−'||op==='÷',lowerY=reversed?y.hi:y.lo,upperY=reversed?y.lo:y.hi;
 return {...interval(calc(x.lo,lowerY,op),calc(x.hi,upperY,op),x.lc&&(reversed?y.uc:y.lc),x.uc&&(reversed?y.lc:y.uc)),lowerParts:[x.lo,op,lowerY],upperParts:[x.hi,op,upperY]};
}
function evalStages(f,inputs){
 const parts={...inputs};const [a,op,b]=f.first,t=intervalOp(parts[a],parts[b],op);parts.T=t;const [c,op2,d]=f.second,r=intervalOp(parts[c],parts[d],op2);
 return {t,r};
}
function makeModel(raw,formId){
 const f=forms.find(x=>x.id===formId);if(!f)throw Error('Choose a supported expression.');
 const all=raw.flat(),q=all.map(decimal);
 if(q.some(x=>!x||x.p>6||x.n<=0n||x.n>999999n*pow(x.p)))throw Error('Enter positive decimal endpoints up to 999999, with at most 6 decimal places.');
 const formatted=q.map(x=>format(x.n,x.p)),inputs={};
 for(const [i,k] of ['A','B','C'].entries()){const lo=formatted[i*2],hi=formatted[i*2+1];if(cmp(lo,hi)>=0)throw Error('Each lower bound must be smaller than its upper bound.');inputs[k]=interval(lo,hi);}
 const {t,r}=evalStages(f,inputs);
 return {title:'Custom example',description:'The three independent positive inputs have the intervals shown.',form:formId,inputs,t,r};
}
function gradeStage(stage,l,u){
 if(cmp(l,stage.lo)!==0)return {status:'retry',field:'lower',message:'Recheck the endpoint combination for the lower bound. Keep the result exact.'};
 if(cmp(u,stage.hi)!==0)return {status:'retry',field:'upper',message:'Recheck the endpoint combination for the upper bound. Keep the result exact.'};
 return {status:'correct',message:'Correct. Both bounds are exact.'};
}
function interpolate(a,b,k){const x=decimal(a),y=decimal(b),p=Math.max(x.p,y.p),l=x.n*pow(p-x.p),h=y.n*pow(p-y.p);return format(l*1000n+(h-l)*BigInt(k),p+3);}
function evalValues(m,values){const f=forms.find(x=>x.id===m.form),[a,op,b]=f.first,t=calc(values[a],values[b],op),v={...values,T:t},[c,op2,d]=f.second;return {t,r:calc(v[c],v[d],op2)};}
function sample(m,indices){
 const values=Object.fromEntries(['A','B','C'].map((k,i)=>[k,interpolate(m.inputs[k].lo,m.inputs[k].hi,indices[i])]));
 const {t,r}=evalValues(m,values),l=parse(m.r.lo),h=parse(m.r.hi),v=parse(r);
 const vn=v.n*l.d-l.n*v.d,vd=v.d*l.d,hn=h.n*l.d-l.n*h.d,hd=h.d*l.d;
 const position=Number(vn*hd*100000000n/(vd*hn))/1000000;
 return {values,t,r,position};
}
function extremeIndices(m,upper){
 let best=null,flags=null;
 for(let i=0;i<8;i++){
  const bits=[(i>>2)&1,(i>>1)&1,i&1],values=Object.fromEntries(['A','B','C'].map((k,j)=>[k,bits[j]?m.inputs[k].hi:m.inputs[k].lo]));
  const r=evalValues(m,values).r;if(best===null||cmp(r,best)===(upper?1:-1)){best=r;flags=bits;}
 }
 return flags.map(x=>x?999:0);
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,forms,parse,format,cmp,calc,intervalOp,makeModel,gradeStage,sample,extremeIndices,evalValues,recurring};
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
function numberNode(value,alsoRecurring=false){
 const e=el('span','bms-equation-number');
 if(value.includes('/')){e.append(fractionNode(value));if(alsoRecurring){const r=recurring(parse(value),10);if(r)e.append(el('span','',' = '),recurringNode(r));}}
 else e.textContent=value;
 return e;
}
function showExact(e,value,alsoRecurring=false){e.replaceChildren(numberNode(value,alsoRecurring));}
function showInterval(e,s,label){e.replaceChildren(numberNode(s.lo),el('span','',' '+(s.lc?'≤':'<')+' '+label+' '+(s.uc?'≤':'<')+' '),numberNode(s.hi));}
function showFormula(e,parts){e.replaceChildren(numberNode(parts[0]),el('span','',' '+parts[1]+' '),numberNode(parts[2]));}
function setup(){
 const by=id=>document.getElementById('bms-'+id),preset=by('preset');if(!preset)return;
 const next=by('next'),reset=by('reset'),custom=by('custom-form'),cf=by('custom-formula'),customFeedback=by('custom-feedback'),question=by('question'),formula=by('formula'),stage2=by('stage2-panel'),explore=by('explore-panel'),tName=by('t-name'),rName=by('r-name'),tFormula=by('t-formula'),rFormula=by('r-formula'),tSummary=by('t-summary'),rSummary=by('r-summary'),tLow=by('t-low-combo'),tHigh=by('t-high-combo'),rLow=by('r-low-combo'),rHigh=by('r-high-combo'),tForm=by('t-form'),rForm=by('r-form'),tl=by('t-lower'),tu=by('t-upper'),rl=by('r-lower'),ru=by('r-upper'),tf=by('t-feedback'),rf=by('r-feedback'),tReveal=by('t-reveal'),rReveal=by('r-reveal'),rLB=by('r-lb'),rUB=by('r-ub'),axisLower=by('axis-lower'),axisUpper=by('axis-upper'),marker=by('marker'),nearL=by('near-l'),nearU=by('near-u'),actualT=by('actual-t'),actualR=by('actual-r'),note=by('range-note');
 const keys=['A','B','C'],ranges=keys.map(k=>by(k.toLowerCase()+'-range')),customFields=keys.map(k=>[by('custom-'+k.toLowerCase()+'l'),by('custom-'+k.toLowerCase()+'u')]),sliders=keys.map(k=>by('slider-'+k.toLowerCase())),values=keys.map(k=>by(k.toLowerCase()+'-value')),limLo=keys.map(k=>by(k.toLowerCase()+'-lo')),limHi=keys.map(k=>by(k.toLowerCase()+'-hi'));
 let m,lastCustom=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearFinal(){rl.removeAttribute('aria-invalid');ru.removeAttribute('aria-invalid');say(rf,'');explore.hidden=true;}
 function clearFirst(){tl.removeAttribute('aria-invalid');tu.removeAttribute('aria-invalid');say(tf,'');stage2.hidden=true;rl.value='';ru.value='';clearFinal();}
 function load(model){
  m=model;const f=forms.find(x=>x.id===m.form);question.textContent=m.description;formula.textContent='R = '+f.expression;
  for(const [i,k] of keys.entries()){showInterval(ranges[i],m.inputs[k],k);customFields[i][0].value=m.inputs[k].lo;customFields[i][1].value=m.inputs[k].hi;}
  cf.value=m.form;say(customFeedback,'');tName.textContent='Find the bounds of T = '+f.first.join(' ');rName.textContent='Find the bounds of R = '+f.second.join(' ');tFormula.textContent=f.first.join(' ');rFormula.textContent=f.second.join(' ');
  showFormula(tLow,m.t.lowerParts);showFormula(tHigh,m.t.upperParts);showFormula(rLow,m.r.lowerParts);showFormula(rHigh,m.r.upperParts);
  tl.value='';tu.value='';clearFirst();
 }
 function showStage2(){stage2.hidden=false;showInterval(tSummary,m.t,'T');rl.focus();}
 function checkFirst(revealed=false){clearFirst();const g=gradeStage(m.t,tl.value,tu.value);say(tf,revealed?'Intermediate bounds revealed.':g.message,revealed?'':g.status);if(g.status!=='correct'){(g.field==='lower'?tl:tu).setAttribute('aria-invalid','true');return;}showStage2();}
 function updateSample(){const s=sample(m,sliders.map(e=>Number(e.value)));for(const [i,k] of keys.entries()){values[i].textContent=s.values[k];sliders[i].setAttribute('aria-valuetext',s.values[k]);}showExact(actualT,s.t,true);showExact(actualR,s.r,true);marker.style.left=s.position+'%';}
 function showExplore(){
  showInterval(rSummary,m.r,'R');showExact(rLB,m.r.lo,true);showExact(rUB,m.r.hi,true);
  axisLower.className='bms-dot left'+(m.r.lc?'':' open');axisUpper.className='bms-dot right'+(m.r.uc?'':' open');
  note.textContent='The lower bound is '+(m.r.lc?'included':'excluded')+' and the upper bound is '+(m.r.uc?'included':'excluded')+'. The sliders sample values strictly below each original upper endpoint.';
  for(const [i,k] of keys.entries()){limLo[i].textContent=m.inputs[k].lo+' (included)';limHi[i].textContent=m.inputs[k].hi+' (excluded)';sliders[i].value='500';}
  explore.hidden=false;updateSample();
 }
 function checkFinal(revealed=false){clearFinal();const g=gradeStage(m.r,rl.value,ru.value);say(rf,revealed?'Final bounds revealed below.':g.message,revealed?'':g.status);if(g.status!=='correct'){(g.field==='lower'?rl:ru).setAttribute('aria-invalid','true');return;}showExplore();}
 function loadSelected(){if(preset.value==='custom'){if(!lastCustom)lastCustom={...m,title:'Custom example'};load(lastCustom);}else load(scenarios[Number(preset.value)]||scenarios[0]);}
 for(const e of [tl,tu])e.addEventListener('input',clearFirst);for(const e of [rl,ru])e.addEventListener('input',clearFinal);
 tForm.addEventListener('submit',e=>{e.preventDefault();checkFirst();});rForm.addEventListener('submit',e=>{e.preventDefault();checkFinal();});
 tReveal.addEventListener('click',()=>{tl.value=m.t.lo;tu.value=m.t.hi;checkFirst(true);});rReveal.addEventListener('click',()=>{rl.value=m.r.lo;ru.value=m.r.hi;checkFinal(true);});
 for(const e of sliders)e.addEventListener('input',updateSample);
 function moveTo(upper){extremeIndices(m,upper).forEach((v,i)=>sliders[i].value=String(v));updateSample();}
 nearL.addEventListener('click',()=>moveTo(false));nearU.addEventListener('click',()=>moveTo(true));
 custom.addEventListener('submit',e=>{e.preventDefault();try{lastCustom=makeModel(customFields.map(row=>row.map(f=>f.value)),cf.value);preset.value='custom';load(lastCustom);say(customFeedback,'Custom example loaded.','correct');}catch(err){say(customFeedback,err.message,'retry');}});
 for(const e of [...customFields.flat(),cf])e.addEventListener(e===cf?'change':'input',()=>say(customFeedback,''));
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
