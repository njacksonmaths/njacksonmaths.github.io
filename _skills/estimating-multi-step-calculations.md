---
layout: skill
title: Estimating Multi-Step Calculations
skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-multi-step-calculations
objective: Round the original values in a multi-step calculation, apply the correct order of operations to the rounded values, and combine intermediate results to give a sensible estimate.
hero:
  left: 50 + 20 × 30
  right: '650'
  caption: Estimate 48 + 19 × 31 by rounding first.
video_id: ''
video_title: Estimating calculations with several operations
video_plan:
- Recap estimation by rounding the original values to one significant figure. Emphasise keeping the operations and brackets unchanged.
- Contrast 48 + 19 × 31 with (48 + 19) × 31. Round to the same numbers but apply the different order of operations.
- Model a fraction with an expression in its numerator or denominator. Treat each as a grouped calculation.
- Work through two products and a product minus a quotient; evaluate independent operations before combining their results.
- Use brackets, a square and a convenient square root with decimal values. Do not round operation symbols, powers or intermediate results unless instructed.
- Compare the estimate with the original calculation and discuss why several rounding changes may reinforce or cancel each other.
examples:
- heading: Multiplication before addition
  prompt: Estimate 48 + 19 × 31 by rounding each original number to one significant figure.
  steps:
  - 'Round the original numbers: 50 + 20 × 30.'
  - 20 × 30 = 600. The remaining expression is 50 + 600.
  - 50 + 600 = 650. The remaining expression is 650.
  answer: 48 + 19 × 31 ≈ 650
  note: Without brackets, multiply 20 × 30 before adding 50.
- heading: Brackets change the order
  prompt: Estimate (48 + 19) × 31 by rounding each original number to one significant figure.
  steps:
  - 'Round the original numbers: (50 + 20) × 30.'
  - 50 + 20 = 70. The remaining expression is 70 × 30.
  - 70 × 30 = 2100. The remaining expression is 2100.
  answer: (48 + 19) × 31 ≈ 2100
  note: Using the same rounded operands gives a very different estimate because the brackets change what is calculated first.
- heading: Combine two intermediate products
  prompt: Estimate 48 × 19 + 31 × 5.8 by rounding each original number to one significant figure.
  steps:
  - 'Round the original numbers: 50 × 20 + 30 × 6.'
  - 50 × 20 = 1000. The remaining expression is 1000 + 30 × 6.
  - 30 × 6 = 180. The remaining expression is 1000 + 180.
  - 1000 + 180 = 1180. The remaining expression is 1180.
  answer: 48 × 19 + 31 × 5.8 ≈ 1180
  note: The two products can be calculated in either order, but both must be found before adding.
- heading: A sum in the numerator
  prompt: Estimate (92.4 + 28.7) ÷ 3.92 by rounding each original number to one significant figure.
  steps:
  - 'Round the original numbers: (90 + 30) ÷ 4.'
  - 90 + 30 = 120. The remaining expression is 120 ÷ 4.
  - 120 ÷ 4 = 30. The remaining expression is 30.
  answer: (92.4 + 28.7) ÷ 3.92 ≈ 30
  note: As a fraction, the numerator is 92.4 + 28.7 and the denominator is 3.92. Add the rounded numerator before dividing.
diagnostic:
- prompt: Which is the correct rounded expression for 57 + 19 × 42, using one significant figure for each original number?
  options:
  - text: 60 + 20 × 40
    correct: true
    feedback: Correct. Keep the original operation signs and order.
  - text: (60 + 20) × 40
    correct: false
    feedback: Adding brackets changes the original expression.
  - text: 50 + 20 × 40
    correct: false
    feedback: 57 rounds to 60.
  - text: 60 + 19 × 40
    correct: false
    feedback: 19 must also be rounded.
- prompt: After rounding (73 − 28) × 19, which operation should be calculated first?
  options:
  - text: 30 × 20
    correct: false
    feedback: This ignores the brackets.
  - text: 70 × 20
    correct: false
    feedback: The brackets must be evaluated first.
  - text: 70 − 30
    correct: true
    feedback: Correct. Calculate the expression in the brackets first.
  - text: 70 + 30
    correct: false
    feedback: The subtraction must stay a subtraction.
- prompt: What is the estimate for 48 × 19 + 31 × 5.8, using one significant figure for each number?
  options:
  - text: '30000'
    correct: false
    feedback: This combines the operations in an incorrect order.
  - text: '1180'
    correct: true
    feedback: Correct. 50 × 20 = 1000 and 30 × 6 = 180, then add.
  - text: '1200'
    correct: false
    feedback: This rounds the final estimate again without being asked.
  - text: '1000'
    correct: false
    feedback: This only calculates the first product.
practice:
- heading: Round the original values and estimate
  items:
  - prompt: Estimate 68 + 29 × 11 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: 70 + 30 × 10. 30 × 10 = 300. 70 + 300 = 370. Therefore 68 + 29 × 11 ≈ 370.'
    answer_type: multi_part
    parts:
    - label: Round 68
      answer_type: number
      answer: '70'
      significant_figures: 1
    - label: Round 29
      answer_type: number
      answer: '30'
      significant_figures: 1
    - label: Round 11
      answer_type: number
      answer: '10'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '370'
  - prompt: Estimate (83 − 29) × 19 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: (80 − 30) × 20. 80 − 30 = 50. 50 × 20 = 1000. Therefore (83 − 29) × 19 ≈ 1000.'
    answer_type: multi_part
    parts:
    - label: Round 83
      answer_type: number
      answer: '80'
      significant_figures: 1
    - label: Round 29
      answer_type: number
      answer: '30'
      significant_figures: 1
    - label: Round 19
      answer_type: number
      answer: '20'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '1000'
  - prompt: Estimate 596 − 398 ÷ 19 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: 600 − 400 ÷ 20. 400 ÷ 20 = 20. 600 − 20 = 580. Therefore 596 − 398 ÷ 19 ≈ 580.'
    answer_type: multi_part
    parts:
    - label: Round 596
      answer_type: number
      answer: '600'
      significant_figures: 1
    - label: Round 398
      answer_type: number
      answer: '400'
      significant_figures: 1
    - label: Round 19
      answer_type: number
      answer: '20'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '580'
  - prompt: Estimate (78.3 + 41.2) ÷ 5.92 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: (80 + 40) ÷ 6. 80 + 40 = 120. 120 ÷ 6 = 20. Therefore (78.3 + 41.2) ÷ 5.92 ≈ 20.'
    answer_type: multi_part
    parts:
    - label: Round 78.3
      answer_type: number
      answer: '80'
      significant_figures: 1
    - label: Round 41.2
      answer_type: number
      answer: '40'
      significant_figures: 1
    - label: Round 5.92
      answer_type: number
      answer: '6'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '20'
- heading: Combine intermediate results
  items:
  - prompt: Estimate 28 × 41 + 59 × 3.8 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: 30 × 40 + 60 × 4. 30 × 40 = 1200. 60 × 4 = 240. 1200 + 240 = 1440. Therefore 28 × 41 + 59 × 3.8 ≈ 1440.'
    answer_type: number
    answer: '1440'
    input_hint: Round the original numbers, then use the order of operations.
  - prompt: Estimate 7.84 × 6.12 − 39.2 ÷ 19.8 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: 8 × 6 − 40 ÷ 20. 8 × 6 = 48. 40 ÷ 20 = 2. 48 − 2 = 46. Therefore 7.84 × 6.12 − 39.2 ÷ 19.8 ≈ 46.'
    answer_type: number
    answer: '46'
    input_hint: Round the original numbers, then use the order of operations.
  - prompt: Estimate (0.034 + 0.068) × 19.6 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: (0.03 + 0.07) × 20. 0.03 + 0.07 = 0.1. 0.1 × 20 = 2. Therefore (0.034 + 0.068) × 19.6 ≈ 2.'
    answer_type: number
    answer: '2'
    input_hint: Round the original numbers, then use the order of operations.
  - prompt: Estimate 29.8² ÷ (9.6 + 19.4) by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: 30² ÷ (10 + 20). 30² = 900. 10 + 20 = 30. 900 ÷ 30 = 30. Therefore 29.8² ÷ (9.6 + 19.4) ≈ 30.'
    answer_type: number
    answer: '30'
    input_hint: Round the original numbers, then use the order of operations.
- heading: Estimate in context and with grouped operations
  items:
  - prompt: 48 tickets cost £19.60 each, plus a single booking fee of £32.80. Estimate the total cost by rounding the original numbers to one significant figure.
    solution: 'Round each original number to one significant figure: 50 × 20 + 30. 50 × 20 = 1000. 1000 + 30 = 1030. Therefore 48 × 19.60 + 32.80 ≈ 1030. Give the estimate in £.'
    answer_type: number
    answer: '1030'
    input_hint: Round the original numbers, then use the order of operations.
    unit: £
  - prompt: A journey has two sections of 398.6 km and 207.8 km, at an average speed of 19.7 km/h. Estimate the total journey time by rounding the original numbers to one significant figure.
    solution: 'Round each original number to one significant figure: (400 + 200) ÷ 20. 400 + 200 = 600. 600 ÷ 20 = 30. Therefore (398.6 + 207.8) ÷ 19.7 ≈ 30. Give the estimate in hours.'
    answer_type: number
    answer: '30'
    input_hint: Round the original numbers, then use the order of operations.
    unit: hours
  - prompt: Estimate 0.49 × 0.62 ÷ (0.19 + 0.21) by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: 0.5 × 0.6 ÷ (0.2 + 0.2). 0.5 × 0.6 = 0.3. 0.2 + 0.2 = 0.4. 0.3 ÷ 0.4 = 0.75. Therefore 0.49 × 0.62 ÷ (0.19 + 0.21) ≈ 0.75.'
    answer_type: number
    answer: '0.75'
    input_hint: Round the original numbers, then use the order of operations.
  - prompt: Estimate √(98.4) × 4.82 + 19.4 by rounding each original number to one significant figure.
    solution: 'Round each original number to one significant figure: √(100) × 5 + 20. √(100) = 10. 10 × 5 = 50. 50 + 20 = 70. Therefore √(98.4) × 4.82 + 19.4 ≈ 70.'
    answer_type: number
    answer: '70'
    input_hint: Round the original numbers, then use the order of operations.
challenge:
  prompt: A pupil estimates (58.6 − 54.1) × 19.8 by rounding every original number to one significant figure. Find their estimate. A second pupil rounds both numbers in the brackets to the nearest whole number and 19.8 to one significant figure. Find the second estimate. Which estimate is closer to the original calculation?
  answer_type: multi_part
  parts:
  - label: First estimate
    answer_type: number
    answer: '200'
  - label: Second estimate
    answer_type: number
    answer: '100'
  - label: Closer estimate
    answer_type: choice
    choices:
    - First estimate
    - Second estimate
    - Both equally close
    answer: Second estimate
  solution: The first approach gives (60 − 50) × 20 = 200. The second gives (59 − 54) × 20 = 100. The difference 58.6 − 54.1 is 4.5, and 19.8 is close to 20, so the original value is just below 90 (in fact 89.1). Thus 100 is closer. When subtracting two similar values, coarse rounding can distort the difference. Use the method specified in a question; for an unconstrained estimate, choose rounding that retains the important detail.
related:
- kind: Prerequisite
  title: Estimating by Rounding
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-by-rounding
  description: Estimate a single operation using rounded operands.
- kind: Prerequisite
  title: Mixed Multi-Step Calculations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--mixed-multi-step-calculations
  description: Apply the order of operations in expressions.
- kind: Next skill
  title: Checking Using Inverse Operations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-using-inverse-operations
  description: Verify a calculation using its inverse operation.
- kind: Related skill
  title: Checking Reasonableness in Context
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-reasonableness-in-context
  description: Decide whether a numerical answer is plausible.
- kind: Related skill
  title: Bounds in Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-in-multi-step-calculations
  description: Combine bounds through more than one operation.
---
<style>
.ems-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.ems-card,.ems-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.ems-card h4,.ems-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ems-small{font-size:.88rem;color:#526877}
.ems-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.7;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.ems-original{font-weight:700;font-size:1.05rem;color:#233f59;overflow-wrap:anywhere}
.ems-rounded{font-weight:800;font-size:1.18rem;color:#08786f;overflow-wrap:anywhere}
.ems-flow{display:grid;gap:7px;margin:12px 0}
.ems-flow-step{display:grid;grid-template-columns:minmax(0,1fr);gap:2px;background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px 12px}
.ems-flow-step strong{color:#23445e;font-size:.8rem}
.ems-flow-step span{font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.ems-flow-step.result{background:#e4f4ef;border-color:#aacfc6}
.ems-tree{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:10px 0;text-align:center}
.ems-tree-node{padding:9px 4px;border:1px solid #adc5d7;background:#eff5f8;border-radius:8px;color:#23445e;font-weight:700;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.ems-tree-arrow{grid-column:1/-1;color:#536b7d;font-size:1.1rem;line-height:1}
.ems-tree-answer{grid-column:1/-1;background:#e4f4ef;border:1px solid #aacfc6;border-radius:8px;padding:10px;color:#075d55;font-weight:800}
.ems-fraction{display:inline-flex;vertical-align:middle;flex-direction:column;align-items:stretch;text-align:center;font-variant-numeric:tabular-nums;line-height:1.25;margin:2px 5px}
.ems-fraction .ems-num{display:block;border-bottom:1.8px solid currentColor;padding:3px 6px}
.ems-fraction .ems-den{display:block;padding:3px 6px}
.ems-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.ems-panel{margin-top:10px}.ems-panel[hidden],.ems-phase[hidden],.ems-compare[hidden]{display:none!important}
.ems-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ems-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ems-field select,.ems-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ems-field input[aria-invalid=true]{border:2px solid #a63b25}
.ems-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:9px}
.ems-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ems-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ems-btn:focus-visible,.ems-action:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ems-actions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr));gap:8px;margin:10px 0}
.ems-action{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere}
.ems-action[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.ems-action[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.ems-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ems-feedback[data-state=correct]{color:#075d55}.ems-feedback[data-state=retry]{color:#a63b25}.ems-feedback[data-state=form]{color:#875417}
.ems-history{padding-left:23px;color:#23445e;font-variant-numeric:tabular-nums}
.ems-history li{margin:5px 0;overflow-wrap:anywhere}
.ems-compare{border:1px solid #d5e0e8;border-radius:8px;background:#f7fafb;padding:12px;margin:12px 0}
.ems-compare p{margin:6px 0}
.ems-label{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;color:#23445e;font-size:.88rem;font-weight:650}
.ems-track{height:18px;background:#e6eef2;border-radius:5px;margin:5px 0 12px;overflow:hidden}
.ems-bar{height:100%;background:#168578;border:1px solid #08786f;border-radius:5px;box-sizing:border-box}
.ems-bar.estimate{background:#719bb9;border-color:#4f7d9e}
.ems-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
@media(max-width:480px){.ems-explorer,.ems-panel{padding:10px}.ems-btn{font-size:.87rem}}
@media print{.ems-controls,.ems-actions,.ems-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>Round the original numbers, then apply the order of operations</h3>
<p>In a multi-step estimate, round each original number to one significant figure (or another precision if stated). Keep the operation signs, brackets and powers unchanged. Then use the usual order of operations: brackets; powers and roots; multiplication and division; addition and subtraction. Operations of equal priority are processed from left to right when they are part of the same chain.</p>
<div class="ems-grid"><div class="ems-card"><h4>Multiplication before addition</h4><div class="ems-flow"><div class="ems-flow-step"><strong>Original calculation</strong><span class="ems-original">48 + 19 × 31</span></div><div class="ems-flow-step"><strong>Round the original numbers</strong><span class="ems-original">50 + 20 × 30</span></div><div class="ems-flow-step"><strong>20 × 30 = 600</strong><span class="ems-original">50 + 600</span></div><div class="ems-flow-step result"><strong>Estimate</strong><span class="ems-rounded">650</span></div></div><p class="ems-eq">48 + 19 × 31 ≈ 650</p></div><div class="ems-card"><h4>Brackets before multiplication</h4><div class="ems-flow"><div class="ems-flow-step"><strong>Original calculation</strong><span class="ems-original">(48 + 19) × 31</span></div><div class="ems-flow-step"><strong>Round the original numbers</strong><span class="ems-original">(50 + 20) × 30</span></div><div class="ems-flow-step"><strong>50 + 20 = 70</strong><span class="ems-original">70 × 30</span></div><div class="ems-flow-step result"><strong>Estimate</strong><span class="ems-rounded">2100</span></div></div><p class="ems-eq">(48 + 19) × 31 ≈ 2100</p></div></div>
<p>The original numbers round to the same values in both examples. The brackets change the calculation, so the estimates are different.</p>
<h3>Combine intermediate results</h3>
<div class="ems-grid"><div class="ems-card"><h4>Two products are calculated before adding</h4><p class="ems-original">48 × 19 + 31 × 5.8</p><p class="ems-eq">≈ 50 × 20 + 30 × 6</p><div class="ems-tree" role="img" aria-label="First product 50 times 20 equals 1000. Second product 30 times 6 equals 180. Add them to obtain 1180."><div class="ems-tree-node">50 × 20<br>= 1000</div><div class="ems-tree-node">30 × 6<br>= 180</div><div class="ems-tree-arrow">↓ &nbsp; Add &nbsp; ↓</div><div class="ems-tree-answer">1000 + 180 = 1180</div></div></div>
<div class="ems-card"><h4>A fraction is grouped into numerator and denominator</h4><p class="ems-eq"><span class="ems-fraction" role="math" aria-label="92.4 plus 28.7 divided by 3.92"><span class="ems-num">92.4 + 28.7</span><span class="ems-den">3.92</span></span> ≈ <span class="ems-fraction" role="math" aria-label="90 plus 30 divided by 4"><span class="ems-num">90 + 30</span><span class="ems-den">4</span></span></p><p class="ems-eq"><span class="ems-fraction" role="math" aria-label="120 divided by 4"><span class="ems-num">120</span><span class="ems-den">4</span></span> = 30</p><p>Calculate the entire rounded numerator before dividing by the rounded denominator. If the denominator contains a calculation, calculate that too before dividing.</p></div></div>
<div class="ems-grid"><div class="ems-card"><h4>A square and addition</h4><div class="ems-flow"><div class="ems-flow-step"><strong>Original calculation</strong><span class="ems-original">19.6² + 48.7</span></div><div class="ems-flow-step"><strong>Round the original numbers</strong><span class="ems-original">20² + 50</span></div><div class="ems-flow-step"><strong>20² = 400</strong><span class="ems-original">400 + 50</span></div><div class="ems-flow-step result"><strong>Estimate</strong><span class="ems-rounded">450</span></div></div><p class="ems-eq">19.6² + 48.7 ≈ 450</p></div><div class="ems-card"><h4>A product minus a quotient</h4><div class="ems-flow"><div class="ems-flow-step"><strong>Original calculation</strong><span class="ems-original">6.19 × 3.84 − 18.7 ÷ 9.7</span></div><div class="ems-flow-step"><strong>Round the original numbers</strong><span class="ems-original">6 × 4 − 20 ÷ 10</span></div><div class="ems-flow-step"><strong>6 × 4 = 24</strong><span class="ems-original">24 − 20 ÷ 10</span></div><div class="ems-flow-step"><strong>20 ÷ 10 = 2</strong><span class="ems-original">24 − 2</span></div><div class="ems-flow-step result"><strong>Estimate</strong><span class="ems-rounded">22</span></div></div><p class="ems-eq">6.19 × 3.84 − 18.7 ÷ 9.7 ≈ 22</p></div></div>
<div class="ems-callout"><strong>Do not round again at every step.</strong> In the two-product example, the intermediate totals are 1000 and 180. Add them to obtain 1180. Unless a final precision is specified, 1180 is the estimate obtained from the stated method; rounding it again to 1200 introduces a further approximation.</div>
<h3>Interactive estimation activity</h3>
<p>Round each original number. Then choose and evaluate an operation whose operands are ready. Two independent calculations may be evaluated in either order, provided the grouping and order of operations are preserved.</p>
<div class="ems-explorer" id="ems-explorer">
<div class="ems-controls"><label class="ems-field" for="ems-round">Calculation<select id="ems-round"><option value="0">1. Multiplication before addition</option><option value="1">2. Brackets before multiplication</option><option value="2">3. Multiplication before subtraction</option><option value="3">4. A sum divided by a number</option><option value="4">5. Division before addition</option><option value="5">6. Two products</option><option value="6">7. Small numbers in brackets</option><option value="7">8. A product minus a quotient</option><option value="8">9. A square and addition</option><option value="9">10. Square root, multiplication and addition</option><option value="10">11. Brackets, multiplication and division</option><option value="11">12. A product divided by a sum</option></select></label><button id="ems-next" class="ems-btn secondary" type="button">Next example</button><button id="ems-reset" class="ems-btn secondary" type="button">Reset</button></div>
<div class="ems-panel"><h4>1. Round the original numbers to 1 significant figure</h4><p class="ems-eq" id="ems-original" aria-live="polite"></p><form id="ems-round-form" novalidate><div id="ems-fields" class="ems-fields"></div><div class="ems-controls"><button class="ems-btn" type="submit">Check rounded values</button><button id="ems-round-reveal" type="button" class="ems-btn secondary">Reveal rounded values</button></div></form><p id="ems-round-feedback" class="ems-feedback" role="status"></p></div>
<div id="ems-evaluate-panel" class="ems-panel" hidden><h4>2. Evaluate the rounded expression</h4><p id="ems-current" class="ems-eq" aria-live="polite"></p><ol id="ems-history" class="ems-history" aria-label="Completed steps"></ol><div id="ems-op-phase" class="ems-phase"><p>Choose a calculation that can be completed next.</p><div id="ems-actions" class="ems-actions"></div><button id="ems-op-reveal" type="button" class="ems-btn secondary">Reveal a valid operation</button><p id="ems-op-feedback" class="ems-feedback" role="status"></p></div>
<div id="ems-result-phase" class="ems-phase" hidden><p id="ems-operation" class="ems-original"></p><form id="ems-result-form" novalidate><div class="ems-controls"><label class="ems-field" for="ems-answer">Result of this operation<input id="ems-answer" type="text" inputmode="decimal" maxlength="24" autocomplete="off"></label><button type="submit" class="ems-btn">Check result</button><button id="ems-result-reveal" type="button" class="ems-btn secondary">Reveal result</button></div></form><p id="ems-result-feedback" class="ems-feedback" role="status"></p></div><div id="ems-compare" class="ems-compare" hidden><h4>Final estimate</h4><p id="ems-final" class="ems-eq"></p><div id="ems-comparison"></div></div></div>
<noscript><p>JavaScript is required for the interactive calculations. Use the worked examples above instead.</p></noscript>
</div>
<h3>Recognise when an estimate may be less reliable</h3>
<p>Rounding changes each value before it is used. If two similar numbers are subtracted, small changes to those numbers can cause a much larger change in the difference. For instance, 58.6 − 54.1 is 4.5, but rounding to one significant figure gives 60 − 50 = 10.</p>
<div class="tip"><strong>Check the scale of your answer:</strong> estimates need not be exactly right. If the rounding method is not specified, select convenient values that retain the important detail of the original calculation.</div>
<div class="warning"><strong>Common mistakes:</strong> rounding only the final answer, ignoring brackets, calculating every expression strictly from left to right, changing a power when rounding, or rounding the intermediate results again unnecessarily.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall estimating by rounding and applying the order of operations in mixed multi-step calculations.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Multiplication before addition","tree":{"id":"o1","op":"+","args":[{"id":"n1","value":"48"},{"id":"o2","op":"×","args":[{"id":"n2","value":"19"},{"id":"n3","value":"31"}]}]},"leaves":[{"id":"n1","value":"48","rounded":"50"},{"id":"n2","value":"19","rounded":"20"},{"id":"n3","value":"31","rounded":"30"}],"original":"48 + 19 × 31","rounded":"50 + 20 × 30","steps":[{"operation":"20 × 30","result":"600","expression":"50 + 600"},{"operation":"50 + 600","result":"650","expression":"650"}],"estimate":"650","actual":"637","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":98.0},{"title":"Brackets before multiplication","tree":{"id":"o1","op":"×","args":[{"id":"o2","op":"+","args":[{"id":"n1","value":"48"},{"id":"n2","value":"19"}]},{"id":"n3","value":"31"}]},"leaves":[{"id":"n1","value":"48","rounded":"50"},{"id":"n2","value":"19","rounded":"20"},{"id":"n3","value":"31","rounded":"30"}],"original":"(48 + 19) × 31","rounded":"(50 + 20) × 30","steps":[{"operation":"50 + 20","result":"70","expression":"70 × 30"},{"operation":"70 × 30","result":"2100","expression":"2100"}],"estimate":"2100","actual":"2077","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":98.9047619047619},{"title":"Multiplication before subtraction","tree":{"id":"o1","op":"−","args":[{"id":"n1","value":"783"},{"id":"o2","op":"×","args":[{"id":"n2","value":"48"},{"id":"n3","value":"9.7"}]}]},"leaves":[{"id":"n1","value":"783","rounded":"800"},{"id":"n2","value":"48","rounded":"50"},{"id":"n3","value":"9.7","rounded":"10"}],"original":"783 − 48 × 9.7","rounded":"800 − 50 × 10","steps":[{"operation":"50 × 10","result":"500","expression":"800 − 500"},{"operation":"800 − 500","result":"300","expression":"300"}],"estimate":"300","actual":"317.4","actualExact":true,"relation":"underestimate","estimateWidth":94.5179584120983,"actualWidth":100.0},{"title":"A sum divided by a number","tree":{"id":"o1","op":"÷","args":[{"id":"o2","op":"+","args":[{"id":"n1","value":"92.4"},{"id":"n2","value":"28.7"}]},{"id":"n3","value":"3.92"}]},"leaves":[{"id":"n1","value":"92.4","rounded":"90"},{"id":"n2","value":"28.7","rounded":"30"},{"id":"n3","value":"3.92","rounded":"4"}],"original":"(92.4 + 28.7) ÷ 3.92","rounded":"(90 + 30) ÷ 4","steps":[{"operation":"90 + 30","result":"120","expression":"120 ÷ 4"},{"operation":"120 ÷ 4","result":"30","expression":"30"}],"estimate":"30","actual":"30.8929","actualExact":false,"relation":"underestimate","estimateWidth":97.10982658959537,"actualWidth":100.0},{"title":"Division before addition","tree":{"id":"o1","op":"+","args":[{"id":"o2","op":"÷","args":[{"id":"n1","value":"396"},{"id":"n2","value":"19"}]},{"id":"n3","value":"7.9"}]},"leaves":[{"id":"n1","value":"396","rounded":"400"},{"id":"n2","value":"19","rounded":"20"},{"id":"n3","value":"7.9","rounded":"8"}],"original":"396 ÷ 19 + 7.9","rounded":"400 ÷ 20 + 8","steps":[{"operation":"400 ÷ 20","result":"20","expression":"20 + 8"},{"operation":"20 + 8","result":"28","expression":"28"}],"estimate":"28","actual":"28.7421","actualExact":false,"relation":"underestimate","estimateWidth":97.41805530122689,"actualWidth":100.0},{"title":"Two products","tree":{"id":"o1","op":"+","args":[{"id":"o2","op":"×","args":[{"id":"n1","value":"48"},{"id":"n2","value":"19"}]},{"id":"o3","op":"×","args":[{"id":"n3","value":"31"},{"id":"n4","value":"5.8"}]}]},"leaves":[{"id":"n1","value":"48","rounded":"50"},{"id":"n2","value":"19","rounded":"20"},{"id":"n3","value":"31","rounded":"30"},{"id":"n4","value":"5.8","rounded":"6"}],"original":"48 × 19 + 31 × 5.8","rounded":"50 × 20 + 30 × 6","steps":[{"operation":"50 × 20","result":"1000","expression":"1000 + 30 × 6"},{"operation":"30 × 6","result":"180","expression":"1000 + 180"},{"operation":"1000 + 180","result":"1180","expression":"1180"}],"estimate":"1180","actual":"1091.8","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":92.52542372881356},{"title":"Small numbers in brackets","tree":{"id":"o1","op":"×","args":[{"id":"o2","op":"+","args":[{"id":"n1","value":"0.047"},{"id":"n2","value":"0.062"}]},{"id":"n3","value":"19.6"}]},"leaves":[{"id":"n1","value":"0.047","rounded":"0.05"},{"id":"n2","value":"0.062","rounded":"0.06"},{"id":"n3","value":"19.6","rounded":"20"}],"original":"(0.047 + 0.062) × 19.6","rounded":"(0.05 + 0.06) × 20","steps":[{"operation":"0.05 + 0.06","result":"0.11","expression":"0.11 × 20"},{"operation":"0.11 × 20","result":"2.2","expression":"2.2"}],"estimate":"2.2","actual":"2.1364","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":97.10909090909091},{"title":"A product minus a quotient","tree":{"id":"o1","op":"−","args":[{"id":"o2","op":"×","args":[{"id":"n1","value":"6.19"},{"id":"n2","value":"3.84"}]},{"id":"o3","op":"÷","args":[{"id":"n3","value":"18.7"},{"id":"n4","value":"9.7"}]}]},"leaves":[{"id":"n1","value":"6.19","rounded":"6"},{"id":"n2","value":"3.84","rounded":"4"},{"id":"n3","value":"18.7","rounded":"20"},{"id":"n4","value":"9.7","rounded":"10"}],"original":"6.19 × 3.84 − 18.7 ÷ 9.7","rounded":"6 × 4 − 20 ÷ 10","steps":[{"operation":"6 × 4","result":"24","expression":"24 − 20 ÷ 10"},{"operation":"20 ÷ 10","result":"2","expression":"24 − 2"},{"operation":"24 − 2","result":"22","expression":"22"}],"estimate":"22","actual":"21.8418","actualExact":false,"relation":"overestimate","estimateWidth":100.0,"actualWidth":99.28074976569822},{"title":"A square and addition","tree":{"id":"o1","op":"+","args":[{"id":"o2","op":"²","args":[{"id":"n1","value":"19.6"}]},{"id":"n2","value":"48.7"}]},"leaves":[{"id":"n1","value":"19.6","rounded":"20"},{"id":"n2","value":"48.7","rounded":"50"}],"original":"19.6² + 48.7","rounded":"20² + 50","steps":[{"operation":"20²","result":"400","expression":"400 + 50"},{"operation":"400 + 50","result":"450","expression":"450"}],"estimate":"450","actual":"432.86","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":96.19111111111111},{"title":"Square root, multiplication and addition","tree":{"id":"o1","op":"+","args":[{"id":"o2","op":"×","args":[{"id":"o3","op":"√","args":[{"id":"n1","value":"96.2"}]},{"id":"n2","value":"3.84"}]},{"id":"n3","value":"11.5"}]},"leaves":[{"id":"n1","value":"96.2","rounded":"100"},{"id":"n2","value":"3.84","rounded":"4"},{"id":"n3","value":"11.5","rounded":"10"}],"original":"√(96.2) × 3.84 + 11.5","rounded":"√(100) × 4 + 10","steps":[{"operation":"√(100)","result":"10","expression":"10 × 4 + 10"},{"operation":"10 × 4","result":"40","expression":"40 + 10"},{"operation":"40 + 10","result":"50","expression":"50"}],"estimate":"50","actual":"49.1633","actualExact":false,"relation":"overestimate","estimateWidth":100.0,"actualWidth":98.32666778770982},{"title":"Brackets, multiplication and division","tree":{"id":"o1","op":"÷","args":[{"id":"o2","op":"×","args":[{"id":"n1","value":"4.92"},{"id":"o3","op":"−","args":[{"id":"n2","value":"58.6"},{"id":"n3","value":"19.1"}]}]},{"id":"n4","value":"9.86"}]},"leaves":[{"id":"n1","value":"4.92","rounded":"5"},{"id":"n2","value":"58.6","rounded":"60"},{"id":"n3","value":"19.1","rounded":"20"},{"id":"n4","value":"9.86","rounded":"10"}],"original":"4.92 × (58.6 − 19.1) ÷ 9.86","rounded":"5 × (60 − 20) ÷ 10","steps":[{"operation":"60 − 20","result":"40","expression":"5 × 40 ÷ 10"},{"operation":"5 × 40","result":"200","expression":"200 ÷ 10"},{"operation":"200 ÷ 10","result":"20","expression":"20"}],"estimate":"20","actual":"19.7099","actualExact":false,"relation":"overestimate","estimateWidth":100.0,"actualWidth":98.54969574036511},{"title":"A product divided by a sum","tree":{"id":"o1","op":"÷","args":[{"id":"o2","op":"×","args":[{"id":"n1","value":"0.592"},{"id":"n2","value":"0.392"}]},{"id":"o3","op":"+","args":[{"id":"n3","value":"0.198"},{"id":"n4","value":"0.206"}]}]},"leaves":[{"id":"n1","value":"0.592","rounded":"0.6"},{"id":"n2","value":"0.392","rounded":"0.4"},{"id":"n3","value":"0.198","rounded":"0.2"},{"id":"n4","value":"0.206","rounded":"0.2"}],"original":"0.592 × 0.392 ÷ (0.198 + 0.206)","rounded":"0.6 × 0.4 ÷ (0.2 + 0.2)","steps":[{"operation":"0.6 × 0.4","result":"0.24","expression":"0.24 ÷ (0.2 + 0.2)"},{"operation":"0.2 + 0.2","result":"0.4","expression":"0.24 ÷ 0.4"},{"operation":"0.24 ÷ 0.4","result":"0.6","expression":"0.6"}],"estimate":"0.6","actual":"0.5744","actualExact":false,"relation":"overestimate","estimateWidth":100.0,"actualWidth":95.73597359735973}];
const pow=n=>10n**BigInt(n),abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a||1n;}
function Q(n,d){if(!d)throw Error('Division by zero');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return {n:n/g,d:d/g};}
function parse(value){
 let s=String(value).trim();
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^([+-]?)(?:([0-9]{1,16})(?:\.([0-9]{1,16}))?|\.([0-9]{1,16}))$/);
 if(!m)return null;
 const w=m[2]||'0',f=m[3]||m[4]||'',digits=(w+f).replace(/^0+/,'');
 return {...Q((m[1]==='-'?-1n:1n)*BigInt(w+f),pow(f.length)),sf:!digits?0:!f.length&&digits.endsWith('0')?null:digits.length};
}
function equivalent(a,b){let x=parse(a),y=parse(b);return !!x&&!!y&&x.n===y.n&&x.d===y.d;}
function isqrt(n){if(n<0n)throw Error('Negative radicand');if(n<2n)return n;let x=n,y=(x+1n)/2n;while(y<x){x=y;y=(x+n/x)/2n;}return x;}
function compute(op,a){
 const x=a[0],y=a[1];
 if(op==='+')return Q(x.n*y.d+y.n*x.d,x.d*y.d);
 if(op==='−')return Q(x.n*y.d-y.n*x.d,x.d*y.d);
 if(op==='×')return Q(x.n*y.n,x.d*y.d);
 if(op==='÷')return Q(x.n*y.d,x.d*y.n);
 if(op==='²')return Q(x.n*x.n,x.d*x.d);
 if(op==='√'){const n=isqrt(x.n),d=isqrt(x.d);if(n*n!==x.n||d*d!==x.d)throw Error('Not a rational square root');return Q(n,d);}
 throw Error('Unknown operation');
}
function format(q){
 const n=abs(q.n),d=q.d,whole=n/d;let rem=n%d,s=(q.n<0n?'-':'')+String(whole),f='';
 while(rem&&f.length<24){rem*=10n;f+=String(rem/d);rem%=d;}
 if(rem)throw Error('Non-terminating rounded calculation');
 return s+(f?'.'+f:'');
}
const priority={'+':1,'−':1,'×':2,'÷':2,'²':3,'√':3};
function render(t,parent=0,right=false){
 if('value'in t)return t.value;
 const p=priority[t.op],a=t.args;
 let s=t.op==='²'?render(a[0],p,true)+'²':t.op==='√'?'√('+render(a[0])+')':render(a[0],p)+' '+t.op+' '+render(a[1],p,true);
 return p<parent||right&&p===parent?'('+s+')':s;
}
function roundedTree(m){
 const vals=Object.fromEntries(m.leaves.map(l=>[l.id,l.rounded]));
 function walk(t){return 'value'in t?{id:t.id,value:vals[t.id]}:{id:t.id,op:t.op,args:t.args.map(walk)};}
 return walk(m.tree);
}
function ops(t){return 'value'in t?[]:[...t.args.flatMap(ops),t];}
function ready(t){return !!t&&!!t.op&&t.args.every(a=>'value'in a);}
function gradeRound(m,values){
 for(const l of m.leaves){
  if(!equivalent(values[l.id],l.rounded))return {status:'retry',field:l.id,message:'Recheck '+l.value+'. Count from the first non-zero digit and inspect the next digit.'};
  const q=parse(values[l.id]);
  if(q.sf!==null&&q.sf!==1)return {status:'form',field:l.id,message:'The value for '+l.value+' is correct. Write it to one significant figure.'};
 }
 return {status:'correct',message:'Correct. Every original number is rounded to one significant figure.'};
}
function checkOp(tree,id){
 const t=ops(tree).find(x=>x.id===id);
 if(!t)return {status:'retry',message:'Choose an operation in the current expression.'};
 if(!ready(t))return {status:'retry',message:'Complete the calculations within this operation first.'};
 return {status:'correct',node:t,message:'This operation is ready to evaluate.'};
}
function calcOp(t){if(!ready(t))throw Error('Operands are not ready');return format(compute(t.op,t.args.map(a=>parse(a.value))));}
function gradeResult(t,input){
 const answer=calcOp(t);
 return equivalent(input,answer)?{status:'correct',answer,message:'Correct. '+render(t)+' = '+answer+'.'}:{status:'retry',answer,message:'Check the calculation '+render(t)+'. Do not round the result again.'};
}
function reduceTree(tree,id,value){
 if(tree.id===id)return {id,value};
 if('value'in tree)return tree;
 return {...tree,args:tree.args.map(a=>reduceTree(a,id,value))};
}
function describe(m){return m.relation==='exact match'?'The estimate happens to equal the actual value.':'The estimate is an '+m.relation+'.';}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,equivalent,compute,format,render,roundedTree,ops,ready,gradeRound,checkOp,calcOp,gradeResult,reduceTree,describe};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function makeComparison(m){
 const box=el('div','ems-comparison');box.setAttribute('role','img');box.setAttribute('aria-label','Estimate '+m.estimate+'. Original calculation '+(m.actualExact?'':'approximately ')+m.actual+'. '+describe(m));
 for(const [label,value,width,cls] of [['Estimate',m.estimate,m.estimateWidth,'estimate'],['Original calculation',(m.actualExact?'':'≈ ')+m.actual,m.actualWidth,'actual']]){
  const lab=el('div','ems-label'),track=el('div','ems-track'),bar=el('div','ems-bar '+cls);
  lab.append(el('span','',label),el('strong','',value));bar.style.width=width+'%';track.append(bar);box.append(lab,track);
 }
 box.append(el('p','ems-small',describe(m)));return box;
}
function setup(){
 const by=id=>document.getElementById('ems-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),orig=by('original'),fields=by('fields'),roundForm=by('round-form'),roundReveal=by('round-reveal'),roundFeedback=by('round-feedback'),evalPanel=by('evaluate-panel'),current=by('current'),history=by('history'),opPhase=by('op-phase'),actions=by('actions'),opReveal=by('op-reveal'),opFeedback=by('op-feedback'),resultPhase=by('result-phase'),operation=by('operation'),answer=by('answer'),resultForm=by('result-form'),resultReveal=by('result-reveal'),resultFeedback=by('result-feedback'),compare=by('compare'),final=by('final'),comparison=by('comparison');
 let m,tree=null,selected=null,inputs={};
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearResult(){selected=null;answer.value='';answer.removeAttribute('aria-invalid');say(resultFeedback,'');resultPhase.hidden=true;operation.textContent='';}
 function clearSteps(){
  tree=null;current.textContent='';history.replaceChildren();actions.replaceChildren();say(opFeedback,'');clearResult();compare.hidden=true;comparison.replaceChildren();final.textContent='';evalPanel.hidden=true;opPhase.hidden=false;
 }
 function clearRound(){for(const e of Object.values(inputs))e.removeAttribute('aria-invalid');say(roundFeedback,'');clearSteps();}
 function load(){
  m=scenarios[Number(round.value)]||scenarios[0];orig.textContent=m.original;fields.replaceChildren();inputs={};
  for(const l of m.leaves){
   const label=el('label','ems-field'),input=el('input');input.type='text';input.inputMode='decimal';input.autocomplete='off';input.maxLength=24;
   input.id='ems-'+l.id;label.setAttribute('for',input.id);label.append(el('span','','Round '+l.value),input);input.addEventListener('input',clearRound);inputs[l.id]=input;fields.append(label);
  }
  clearRound();
 }
 function updateButtons(){
  for(const b of actions.children){const pressed=selected&&selected.id===b.dataset.op;b.setAttribute('aria-pressed',String(!!pressed));if(pressed)b.dataset.state='';}
 }
 function selectOp(id,revealed=false){
  if(!tree)return;clearResult();for(const b of actions.children)b.dataset.state='';
  const g=checkOp(tree,id);if(g.status!=='correct'){const b=Array.from(actions.children).find(x=>x.dataset.op===id);if(b)b.dataset.state='retry';updateButtons();say(opFeedback,g.message,'retry');return;}
  selected=g.node;updateButtons();say(opFeedback,revealed?'A valid operation is '+render(selected)+'.':g.message,revealed?'':'correct');
  operation.textContent=render(selected)+' = ?';resultPhase.hidden=false;answer.focus();
 }
 function update(){
  clearResult();current.textContent=render(tree);actions.replaceChildren();say(opFeedback,'');
  if('value'in tree){
   opPhase.hidden=true;compare.hidden=false;final.textContent=m.original+' ≈ '+m.rounded+' = '+tree.value;comparison.replaceChildren(makeComparison(m));return;
  }
  opPhase.hidden=false;compare.hidden=true;
  for(const t of ops(tree)){
   const b=el('button','ems-action',render(t));b.type='button';b.dataset.op=t.id;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectOp(t.id));actions.append(b);
  }
 }
 function checkRound(revealed=false){
  clearRound();const values=Object.fromEntries(Object.entries(inputs).map(([id,input])=>[id,input.value]));
  const g=gradeRound(m,values);say(roundFeedback,revealed?'Rounded values revealed.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){inputs[g.field].setAttribute('aria-invalid','true');return;}
  tree=roundedTree(m);evalPanel.hidden=false;update();
  if(actions.children.length)actions.children[0].focus();
 }
 function checkResult(revealed=false){
  if(!selected)return;answer.removeAttribute('aria-invalid');const g=gradeResult(selected,answer.value);
  if(g.status!=='correct'){say(resultFeedback,g.message,g.status);answer.setAttribute('aria-invalid','true');return;}
  const s=render(selected)+' = '+g.answer;
  tree=reduceTree(tree,selected.id,g.answer);history.append(el('li','',s+(revealed?' (revealed)':'')));update();
  if(actions.children.length)actions.children[0].focus();
 }
 roundForm.addEventListener('submit',e=>{e.preventDefault();checkRound();});
 roundReveal.addEventListener('click',()=>{for(const l of m.leaves)inputs[l.id].value=l.rounded;checkRound(true);});
 opReveal.addEventListener('click',()=>{if(tree){let t=ops(tree).find(ready);if(t)selectOp(t.id,true);}});
 answer.addEventListener('input',()=>{answer.removeAttribute('aria-invalid');say(resultFeedback,'');});
 resultForm.addEventListener('submit',e=>{e.preventDefault();checkResult();});
 resultReveal.addEventListener('click',()=>{if(selected){answer.value=calcOp(selected);checkResult(true);}});
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%scenarios.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
