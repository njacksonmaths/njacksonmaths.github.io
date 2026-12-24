---
layout: skill
title: Estimating by Rounding
skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-by-rounding
objective: Replace numbers in a calculation with suitable rounded values, usually to one significant figure, and use mental arithmetic to find an estimate of the result.
hero:
  left: 50 × 30
  right: '1500'
  caption: Estimate 48 × 31 by rounding first.
video_id: ''
video_title: Estimating calculations by rounding
video_plan:
- Distinguish an estimate from an exact calculation. Explain the approximation symbol and why convenient rounded operands make mental arithmetic easier.
- Model rounding each number to one significant figure before calculating, using addition, subtraction and multiplication.
- Estimate a division by rounding both numbers; use 396 ÷ 19 ≈ 400 ÷ 20 = 20.
- Include decimals and small quantities such as 0.047 × 0.62 ≈ 0.05 × 0.6. Preserve place value when multiplying and dividing.
- Compare estimates with the original calculations to distinguish overestimates and underestimates. Explain that an estimate is not automatically an upper or lower bound.
- Discuss compatible values for a rough estimate when one significant figure is not specified, while following the stated method in an assessment.
examples:
- heading: Estimate a product
  prompt: Estimate 48 × 31 by rounding each number to 1 significant figure.
  steps:
  - Round 48 to 50.
  - Round 31 to 30.
  - Calculate 50 × 30 = 1500.
  answer: 48 × 31 ≈ 1500
  note: 50 × 30 = 1500, which can be calculated mentally using 5 × 3 = 15 and two place-value factors of ten.
- heading: Estimate a difference
  prompt: Estimate 583 − 217 by rounding each number to 1 significant figure.
  steps:
  - Round 583 to 600.
  - Round 217 to 200.
  - Calculate 600 − 200 = 400.
  answer: 583 − 217 ≈ 400
  note: The rounded operands are 600 and 200. Do not subtract the original numbers before rounding.
- heading: Estimate a quotient
  prompt: Estimate 396 ÷ 19 by rounding each number to 1 significant figure.
  steps:
  - Round 396 to 400.
  - Round 19 to 20.
  - Calculate 400 ÷ 20 = 20.
  answer: 396 ÷ 19 ≈ 20
  note: 400 ÷ 20 = 40 ÷ 2 = 20. Keep track of the place value in both numbers.
- heading: Estimate with small decimals
  prompt: Estimate 0.047 × 0.62 by rounding each number to 1 significant figure.
  steps:
  - Round 0.047 to 0.05.
  - Round 0.62 to 0.6.
  - Calculate 0.05 × 0.6 = 0.03.
  answer: 0.047 × 0.62 ≈ 0.03
  note: 0.05 × 0.6 = 0.03. Rounding to the nearest whole number would lose the scale of these small numbers.
diagnostic:
- prompt: Which expression should be used to estimate 67 × 43 by rounding both numbers to one significant figure?
  options:
  - text: 60 × 40
    correct: false
    feedback: 67 rounds up to 70, not down to 60.
  - text: 70 × 40
    correct: true
    feedback: Correct. 67 rounds to 70 and 43 rounds to 40.
  - text: 67 × 40
    correct: false
    feedback: Round both operands, not just one.
  - text: 70 × 43
    correct: false
    feedback: 43 also needs to be rounded.
- prompt: Estimate 5.84 × 19.6 by rounding each number to one significant figure.
  options:
  - text: '12'
    correct: false
    feedback: 6 × 20 is 120, not 12.
  - text: '100'
    correct: false
    feedback: 5.84 rounds to 6, not 5.
  - text: '120'
    correct: true
    feedback: Correct. 6 × 20 = 120.
  - text: '114.464'
    correct: false
    feedback: This is the exact product, not the estimate from rounded values.
- prompt: Which statement is true about estimating 396 ÷ 19?
  options:
  - text: 400 ÷ 20 = 20, so the estimate is 20.
    correct: true
    feedback: Correct. Round both operands to one significant figure and divide.
  - text: 400 ÷ 20 = 200.
    correct: false
    feedback: 400 divided by 20 is 20; check place value.
  - text: The estimate must be higher than the exact value.
    correct: false
    feedback: The divisor also increases, so rounding does not guarantee an overestimate.
  - text: Round the exact answer to the nearest whole number instead.
    correct: false
    feedback: The method requires rounding the operands before dividing.
practice:
- heading: Round both numbers, then estimate
  items:
  - prompt: Estimate 68 + 29 by rounding each number to 1 significant figure.
    solution: Round 68 to 70 and 29 to 30 (1 significant figure each). Then 70 + 30 = 100, so 68 + 29 ≈ 100.
    answer_type: multi_part
    parts:
    - label: 68 to 1 significant figure
      answer_type: number
      answer: '70'
      significant_figures: 1
    - label: 29 to 1 significant figure
      answer_type: number
      answer: '30'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '100'
  - prompt: Estimate 843 − 378 by rounding each number to 1 significant figure.
    solution: Round 843 to 800 and 378 to 400 (1 significant figure each). Then 800 − 400 = 400, so 843 − 378 ≈ 400.
    answer_type: multi_part
    parts:
    - label: 843 to 1 significant figure
      answer_type: number
      answer: '800'
      significant_figures: 1
    - label: 378 to 1 significant figure
      answer_type: number
      answer: '400'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '400'
  - prompt: Estimate 72 × 39 by rounding each number to 1 significant figure.
    solution: Round 72 to 70 and 39 to 40 (1 significant figure each). Then 70 × 40 = 2800, so 72 × 39 ≈ 2800.
    answer_type: multi_part
    parts:
    - label: 72 to 1 significant figure
      answer_type: number
      answer: '70'
      significant_figures: 1
    - label: 39 to 1 significant figure
      answer_type: number
      answer: '40'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '2800'
  - prompt: Estimate 582 ÷ 29 by rounding each number to 1 significant figure.
    solution: Round 582 to 600 and 29 to 30 (1 significant figure each). Then 600 ÷ 30 = 20, so 582 ÷ 29 ≈ 20.
    answer_type: multi_part
    parts:
    - label: 582 to 1 significant figure
      answer_type: number
      answer: '600'
      significant_figures: 1
    - label: 29 to 1 significant figure
      answer_type: number
      answer: '30'
      significant_figures: 1
    - label: Estimate
      answer_type: number
      answer: '20'
- heading: Estimate decimal calculations
  items:
  - prompt: Estimate 0.0478 × 0.28 by rounding each number to 1 significant figure.
    solution: Round 0.0478 to 0.05 and 0.28 to 0.3 (1 significant figure each). Then 0.05 × 0.3 = 0.015, so 0.0478 × 0.28 ≈ 0.015.
    answer_type: number
    answer: '0.015'
    input_hint: Use the rounded numbers, not the original calculation.
  - prompt: Estimate 0.61 ÷ 0.29 by rounding each number to 1 significant figure.
    solution: Round 0.61 to 0.6 and 0.29 to 0.3 (1 significant figure each). Then 0.6 ÷ 0.3 = 2, so 0.61 ÷ 0.29 ≈ 2.
    answer_type: number
    answer: '2'
    input_hint: Use the rounded numbers, not the original calculation.
  - prompt: Estimate 4.89 × 19.7 by rounding each number to 1 significant figure.
    solution: Round 4.89 to 5 and 19.7 to 20 (1 significant figure each). Then 5 × 20 = 100, so 4.89 × 19.7 ≈ 100.
    answer_type: number
    answer: '100'
    input_hint: Use the rounded numbers, not the original calculation.
  - prompt: Estimate 0.0981 ÷ 0.49 by rounding each number to 1 significant figure.
    solution: Round 0.0981 to 0.1 and 0.49 to 0.5 (1 significant figure each). Then 0.1 ÷ 0.5 = 0.2, so 0.0981 ÷ 0.49 ≈ 0.2.
    answer_type: number
    answer: '0.2'
    input_hint: Use the rounded numbers, not the original calculation.
- heading: Estimate in context
  items:
  - prompt: 48 tickets cost £19.40 each. Estimate the total cost by rounding both numbers to one significant figure.
    solution: Round 48 to 50 and 19.40 to 20 (1 significant figure each). Then 50 × 20 = 1000, so 48 × 19.40 ≈ 1000. Give your estimate in £.
    answer_type: number
    answer: '1000'
    input_hint: Use the rounded numbers, not the original calculation.
    unit: £
  - prompt: There are 612 files, with 29 files in each full folder. Estimate the quotient 612 ÷ 29 by rounding both numbers to one significant figure. This is not a request for an exact minimum number of folders.
    solution: Round 612 to 600 and 29 to 30 (1 significant figure each). Then 600 ÷ 30 = 20, so 612 ÷ 29 ≈ 20. Give your estimate in folders.
    answer_type: number
    answer: '20'
    input_hint: Use the rounded numbers, not the original calculation.
    unit: folders
  - prompt: Two sections of a route are 398.4 m and 207.6 m long. Estimate their combined length by rounding both values to one significant figure.
    solution: Round 398.4 to 400 and 207.6 to 200 (1 significant figure each). Then 400 + 200 = 600, so 398.4 + 207.6 ≈ 600. Give your estimate in m.
    answer_type: number
    answer: '600'
    input_hint: Use the rounded numbers, not the original calculation.
    unit: m
  - prompt: A warehouse has 783 boxes and ships 248 boxes. Estimate the number remaining by rounding both counts to one significant figure.
    solution: Round 783 to 800 and 248 to 200 (1 significant figure each). Then 800 − 200 = 600, so 783 − 248 ≈ 600. Give your estimate in boxes.
    answer_type: number
    answer: '600'
    input_hint: Use the rounded numbers, not the original calculation.
    unit: boxes
challenge:
  prompt: Two pupils estimate 687 ÷ 23. Aisha rounds both numbers to one significant figure. Ben chooses the compatible calculation 690 ÷ 23. Find both estimates and decide whose estimate is closer to the original quotient, without calculating that quotient exactly.
  answer_type: multi_part
  parts:
  - label: Aisha’s estimate
    answer_type: number
    answer: '35'
  - label: Ben’s estimate
    answer_type: number
    answer: '30'
  - label: Closer estimate
    answer_type: choice
    choices:
    - Aisha
    - Ben
    - Same distance
    answer: Ben
  solution: Aisha rounds to 700 ÷ 20 = 35. Ben uses 690 ÷ 23 = 30. Since 23 × 30 = 690 and 687 is just 3 below 690, the original quotient is less than 30 but very close to it. In fact, 23 × 29 = 667, so the quotient is between 29 and 30. Therefore 30 is closer than 35. Use one significant figure when that method is specified; otherwise compatible numbers can sometimes give a better mental estimate.
related:
- kind: Prerequisite
  title: Rounding to Powers of Ten
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-powers-of-ten
  description: Round whole numbers to convenient place values.
- kind: Prerequisite
  title: Rounding to Significant Figures
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-significant-figures
  description: Round a number from its first non-zero digit.
- kind: Prerequisite
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Use the correct order when evaluating calculations.
- kind: Next skill
  title: Estimating Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-multi-step-calculations
  description: Estimate calculations involving more than one operation.
- kind: Related skill
  title: Checking Using Inverse Operations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-using-inverse-operations
  description: Check an answer using the inverse operation.
- kind: Related skill
  title: Checking Reasonableness in Context
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-reasonableness-in-context
  description: Decide whether a calculated result is plausible.
---
<style>
.ebr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.ebr-card,.ebr-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.ebr-card h4,.ebr-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ebr-small{font-size:.88rem;color:#526877}
.ebr-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.ebr-operands{display:grid;grid-template-columns:minmax(0,1fr) 34px minmax(0,1fr);align-items:center;gap:6px;margin:12px 0}
.ebr-operand{padding:9px 4px;border:1px solid #c4d5e2;background:#f6f9fb;border-radius:8px;text-align:center;min-width:0;font-variant-numeric:tabular-nums}
.ebr-original{font-weight:700;font-size:1.05rem;color:#233f59;overflow-wrap:anywhere}
.ebr-arrow{display:block;color:#536b7d;font-size:1.05rem;line-height:1.15}
.ebr-rounded{font-weight:800;font-size:1.18rem;color:#08786f;overflow-wrap:anywhere}
.ebr-operator{font-weight:750;color:#23445e;text-align:center;font-size:1.35rem}
.ebr-comparison{padding:12px;border:1px solid #d5e0e8;border-radius:8px;background:#f7fafb;margin:12px 0}
.ebr-compare-row{margin:8px 0 12px}
.ebr-compare-label{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;color:#23445e;font-size:.88rem;font-weight:650;align-items:center}
.ebr-compare-value{font-variant-numeric:tabular-nums;font-weight:800}
.ebr-track{height:20px;background:#e6eef2;border-radius:5px;margin-top:5px;overflow:hidden}
.ebr-bar{height:100%;background:#168578;border:1px solid #08786f;border-radius:5px;box-sizing:border-box}
.ebr-bar.estimate{background:#719bb9;border-color:#4f7d9e}
.ebr-comparison p{margin:8px 0 0}
.ebr-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.ebr-panel{margin-top:10px}.ebr-panel[hidden],.ebr-compare[hidden]{display:none!important}
.ebr-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ebr-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ebr-field select,.ebr-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ebr-field input[aria-invalid=true]{border:2px solid #a63b25}
.ebr-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.ebr-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ebr-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ebr-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ebr-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ebr-feedback[data-state=correct]{color:#075d55}.ebr-feedback[data-state=retry]{color:#a63b25}.ebr-feedback[data-state=form]{color:#875417}
.ebr-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
@media(max-width:480px){.ebr-explorer,.ebr-panel{padding:10px}.ebr-btn{font-size:.87rem}.ebr-operands{grid-template-columns:1fr 24px 1fr}}
@media print{.ebr-controls,.ebr-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>What is an estimate?</h3>
<p>An estimate is an approximate value, close enough for a particular purpose. Rounding the numbers in a calculation before calculating can make it much easier to work out mentally.</p>
<p>The symbol <strong>≈</strong> means “approximately equal to”. Use = for an exact calculation with the rounded numbers.</p>
<div class="ebr-grid"><div class="ebr-card"><h4>Multiplication</h4><div class="ebr-operands" role="img" aria-label="48 rounds to 50 and 31 rounds to 30."><div class="ebr-operand"><span class="ebr-original">48</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">50</span></div><span class="ebr-operator">×</span><div class="ebr-operand"><span class="ebr-original">31</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">30</span></div></div><p class="ebr-eq">48 × 31 ≈ 50 × 30 = 1500</p><div class="ebr-comparison" role="img" aria-label="Estimate 1500, value of original calculation 1488. The estimate is an overestimate."><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Estimate</span><span class="ebr-compare-value">1500</span></div><div class="ebr-track"><div class="ebr-bar estimate" style="width:100.000000%"></div></div></div><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Original calculation</span><span class="ebr-compare-value">1488</span></div><div class="ebr-track"><div class="ebr-bar actual" style="width:99.200000%"></div></div></div><p class="ebr-small">The estimate is an overestimate.</p></div></div><div class="ebr-card"><h4>Division</h4><div class="ebr-operands" role="img" aria-label="396 rounds to 400 and 19 rounds to 20."><div class="ebr-operand"><span class="ebr-original">396</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">400</span></div><span class="ebr-operator">÷</span><div class="ebr-operand"><span class="ebr-original">19</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">20</span></div></div><p class="ebr-eq">396 ÷ 19 ≈ 400 ÷ 20 = 20</p><div class="ebr-comparison" role="img" aria-label="Estimate 20, value of original calculation ≈ 20.8421. The estimate is an underestimate."><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Estimate</span><span class="ebr-compare-value">20</span></div><div class="ebr-track"><div class="ebr-bar estimate" style="width:95.959596%"></div></div></div><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Original calculation</span><span class="ebr-compare-value">≈ 20.8421</span></div><div class="ebr-track"><div class="ebr-bar actual" style="width:100.000000%"></div></div></div><p class="ebr-small">The estimate is an underestimate.</p></div></div></div>
<h3>Round each number before calculating</h3>
<ol><li>Round each number to one significant figure, unless the question specifies a different method.</li><li>Keep the original operation and calculate using the rounded values.</li><li>Write the estimate and include any relevant unit.</li></ol>
<div class="ebr-grid"><div class="ebr-card"><h4>Addition</h4><div class="ebr-operands" role="img" aria-label="47 rounds to 50 and 82 rounds to 80."><div class="ebr-operand"><span class="ebr-original">47</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">50</span></div><span class="ebr-operator">+</span><div class="ebr-operand"><span class="ebr-original">82</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">80</span></div></div><p class="ebr-eq">47 + 82 ≈ 50 + 80 = 130</p></div><div class="ebr-card"><h4>Subtraction</h4><div class="ebr-operands" role="img" aria-label="583 rounds to 600 and 217 rounds to 200."><div class="ebr-operand"><span class="ebr-original">583</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">600</span></div><span class="ebr-operator">−</span><div class="ebr-operand"><span class="ebr-original">217</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">200</span></div></div><p class="ebr-eq">583 − 217 ≈ 600 − 200 = 400</p></div><div class="ebr-card"><h4>Small decimal multiplication</h4><div class="ebr-operands" role="img" aria-label="0.047 rounds to 0.05 and 0.62 rounds to 0.6."><div class="ebr-operand"><span class="ebr-original">0.047</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">0.05</span></div><span class="ebr-operator">×</span><div class="ebr-operand"><span class="ebr-original">0.62</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">0.6</span></div></div><p class="ebr-eq">0.047 × 0.62 ≈ 0.05 × 0.6 = 0.03</p></div><div class="ebr-card"><h4>Decimal division</h4><div class="ebr-operands" role="img" aria-label="0.82 rounds to 0.8 and 0.19 rounds to 0.2."><div class="ebr-operand"><span class="ebr-original">0.82</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">0.8</span></div><span class="ebr-operator">÷</span><div class="ebr-operand"><span class="ebr-original">0.19</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">0.2</span></div></div><p class="ebr-eq">0.82 ÷ 0.19 ≈ 0.8 ÷ 0.2 = 4</p></div></div>
<div class="ebr-callout"><strong>Small values:</strong> one significant figure begins at the first non-zero digit. 0.047 rounds to 0.05, not 0 or 0.5. Keep the place value when multiplying or dividing decimals.</div>
<h3>Is the estimate too high or too low?</h3>
<p>An overestimate is greater than the actual result; an underestimate is less than it. In a positive multiplication, rounding both numbers up gives an overestimate, and rounding both down gives an underestimate. But if one number rounds up and the other rounds down, the result can be either.</p>
<div class="ebr-grid"><div class="ebr-card"><h4>An overestimate</h4><div class="ebr-operands" role="img" aria-label="31 rounds to 30 and 46 rounds to 50."><div class="ebr-operand"><span class="ebr-original">31</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">30</span></div><span class="ebr-operator">×</span><div class="ebr-operand"><span class="ebr-original">46</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">50</span></div></div><p class="ebr-eq">31 × 46 ≈ 30 × 50 = 1500</p><div class="ebr-comparison" role="img" aria-label="Estimate 1500, value of original calculation 1426. The estimate is an overestimate."><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Estimate</span><span class="ebr-compare-value">1500</span></div><div class="ebr-track"><div class="ebr-bar estimate" style="width:100.000000%"></div></div></div><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Original calculation</span><span class="ebr-compare-value">1426</span></div><div class="ebr-track"><div class="ebr-bar actual" style="width:95.066667%"></div></div></div><p class="ebr-small">The estimate is an overestimate.</p></div></div><div class="ebr-card"><h4>An underestimate</h4><div class="ebr-operands" role="img" aria-label="34 rounds to 30 and 46 rounds to 50."><div class="ebr-operand"><span class="ebr-original">34</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">30</span></div><span class="ebr-operator">×</span><div class="ebr-operand"><span class="ebr-original">46</span><span class="ebr-arrow">↓</span><span class="ebr-rounded">50</span></div></div><p class="ebr-eq">34 × 46 ≈ 30 × 50 = 1500</p><div class="ebr-comparison" role="img" aria-label="Estimate 1500, value of original calculation 1564. The estimate is an underestimate."><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Estimate</span><span class="ebr-compare-value">1500</span></div><div class="ebr-track"><div class="ebr-bar estimate" style="width:95.907928%"></div></div></div><div class="ebr-compare-row"><div class="ebr-compare-label"><span>Original calculation</span><span class="ebr-compare-value">1564</span></div><div class="ebr-track"><div class="ebr-bar actual" style="width:100.000000%"></div></div></div><p class="ebr-small">The estimate is an underestimate.</p></div></div></div>
<p>For subtraction and division, rounding one number up can have a different effect from rounding the other up. Always consider the operation. An ordinary estimate is not necessarily an upper or lower bound.</p>
<h3>Practise estimating</h3>
<p>Choose a calculation, round both numbers to one significant figure, and then calculate the estimate. Compare it with the result using the original numbers.</p>
<div class="ebr-explorer" id="ebr-explorer">
<div class="ebr-controls"><label class="ebr-field" for="ebr-round">Calculation<select id="ebr-round"><option value="0">1. Addition</option><option value="1">2. Subtraction</option><option value="2">3. Multiplication</option><option value="3">4. Division</option><option value="4">5. Decimal multiplication</option><option value="5">6. Small decimal multiplication</option><option value="6">7. Decimal division</option><option value="7">8. Mixed-size addition</option><option value="8">9. Three-digit subtraction</option><option value="9">10. Dividing by a small decimal</option><option value="10">11. Multiplying by a small decimal</option><option value="11">12. An exact match</option></select></label><button id="ebr-next" class="ebr-btn secondary" type="button">Next example</button><button id="ebr-reset" class="ebr-btn secondary" type="button">Reset</button></div>
<div class="ebr-panel"><h4>1. Round each number to 1 significant figure</h4><p class="ebr-eq" id="ebr-original" aria-live="polite"></p><form id="ebr-round-form" novalidate>
<div class="ebr-fields"><label class="ebr-field" for="ebr-a"><span id="ebr-label-a"></span><input id="ebr-a" type="text" inputmode="decimal" autocomplete="off" maxlength="22"></label><label class="ebr-field" for="ebr-b"><span id="ebr-label-b"></span><input id="ebr-b" type="text" inputmode="decimal" autocomplete="off" maxlength="22"></label></div><div class="ebr-controls"><button type="submit" class="ebr-btn">Check rounded values</button><button type="button" id="ebr-round-reveal" class="ebr-btn secondary">Reveal rounded values</button></div></form><p class="ebr-feedback" id="ebr-round-feedback" role="status"></p></div>
<div class="ebr-panel" id="ebr-estimate-panel" hidden><h4>2. Calculate the estimate</h4><p class="ebr-eq" id="ebr-rounded"></p><form id="ebr-estimate-form" novalidate><div class="ebr-controls"><label class="ebr-field" for="ebr-answer">Estimate<input id="ebr-answer" type="text" inputmode="decimal" autocomplete="off" maxlength="22"></label><button type="submit" class="ebr-btn">Check estimate</button><button type="button" id="ebr-reveal" class="ebr-btn secondary">Reveal estimate</button></div></form><p class="ebr-feedback" id="ebr-estimate-feedback" role="status"></p><div id="ebr-compare" class="ebr-compare" hidden><p id="ebr-equation" class="ebr-eq"></p><div id="ebr-comparison"></div></div></div>
<noscript><p>JavaScript is required for the interactive examples. Use the worked examples above instead.</p></noscript>
</div>
<div class="tip"><strong>Choosing compatible numbers:</strong> when the question does not specify one significant figure, convenient nearby values may give a better estimate. For example, 242 ÷ 8 is close to 240 ÷ 8 = 30. In an assessment, always follow the rounding method requested.</div>
<div class="warning"><strong>Common mistakes:</strong> rounding the final result instead of the operands, rounding only one operand, losing place value with decimals, or assuming all estimates are overestimates.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall rounding to powers of ten, rounding to significant figures and the priority of operations.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Addition","a":"47","op":"+","b":"82","ar":"50","br":"80","estimate":"130","actual":"129","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":99.23076923076923},{"title":"Subtraction","a":"583","op":"−","b":"217","ar":"600","br":"200","estimate":"400","actual":"366","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":91.5},{"title":"Multiplication","a":"48","op":"×","b":"31","ar":"50","br":"30","estimate":"1500","actual":"1488","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":99.2},{"title":"Division","a":"396","op":"÷","b":"19","ar":"400","br":"20","estimate":"20","actual":"20.8421","actualExact":false,"relation":"underestimate","estimateWidth":95.95959595959596,"actualWidth":100.0},{"title":"Decimal multiplication","a":"6.19","op":"×","b":"3.84","ar":"6","br":"4","estimate":"24","actual":"23.7696","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":99.04},{"title":"Small decimal multiplication","a":"0.047","op":"×","b":"0.62","ar":"0.05","br":"0.6","estimate":"0.03","actual":"0.02914","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":97.13333333333334},{"title":"Decimal division","a":"0.82","op":"÷","b":"0.19","ar":"0.8","br":"0.2","estimate":"4","actual":"4.3158","actualExact":false,"relation":"underestimate","estimateWidth":92.6829268292683,"actualWidth":100.0},{"title":"Mixed-size addition","a":"19.8","op":"+","b":"0.994","ar":"20","br":"1","estimate":"21","actual":"20.794","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":99.01904761904763},{"title":"Three-digit subtraction","a":"725","op":"−","b":"398","ar":"700","br":"400","estimate":"300","actual":"327","actualExact":true,"relation":"underestimate","estimateWidth":91.74311926605505,"actualWidth":100.0},{"title":"Dividing by a small decimal","a":"3.92","op":"÷","b":"0.082","ar":"4","br":"0.08","estimate":"50","actual":"47.8049","actualExact":false,"relation":"overestimate","estimateWidth":100.0,"actualWidth":95.60975609756098},{"title":"Multiplying by a small decimal","a":"298","op":"×","b":"0.039","ar":"300","br":"0.04","estimate":"12","actual":"11.622","actualExact":true,"relation":"overestimate","estimateWidth":100.0,"actualWidth":96.85},{"title":"An exact match","a":"48","op":"+","b":"32","ar":"50","br":"30","estimate":"80","actual":"80","actualExact":true,"relation":"exact match","estimateWidth":100.0,"actualWidth":100.0}];
function parse(value){
 let s=String(value).trim();
 if(/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 if(!/^(?:\d{1,16}(?:\.\d{1,16})?|\.\d{1,16})$/.test(s))return null;
 let [w,f='']=s.split('.');w=w||'0';
 const digits=(w+f).replace(/^0+/,'');
 return {n:BigInt(w+f),p:f.length,sf:!digits?0:!f.length&&digits.endsWith('0')?null:digits.length};
}
const pow=n=>10n**BigInt(n);
function equivalent(a,b){
 const x=parse(a),y=parse(b);return !!x&&!!y&&x.n*pow(y.p)===y.n*pow(x.p);
}
function gradeRound(m,a,b){
 for(const [field,value,target,name] of [['a',a,m.ar,m.a],['b',b,m.br,m.b]]){
  if(!equivalent(value,target))return {status:'retry',field,message:'Recheck '+name+'. Start at the first non-zero digit, then use the next digit to decide whether to round up.'};
  const q=parse(value);
  if(q.sf!==null&&q.sf!==1)return {status:'form',field,message:'The value for '+name+' is correct, but write it to one significant figure.'};
 }
 return {status:'correct',message:'Correct. Both numbers are rounded to one significant figure.'};
}
function gradeEstimate(m,value){
 if(!parse(value))return {status:'retry',message:'Enter a numerical answer.'};
 if(!equivalent(value,m.estimate))return {status:'retry',message:equivalent(value,m.actual)&&m.actualExact?'You have calculated the original expression. Calculate using the rounded numbers instead.':'Check '+m.ar+' '+m.op+' '+m.br+' and keep the correct place value.'};
 return {status:'correct',message:'Correct. '+m.ar+' '+m.op+' '+m.br+' = '+m.estimate+'.'};
}
const original=m=>m.a+' '+m.op+' '+m.b;
const rounded=m=>m.ar+' '+m.op+' '+m.br;
function describe(m){return m.relation==='exact match'?'The estimate happens to equal the actual value.':m.relation==='overestimate'?'The estimate is an overestimate.':'The estimate is an underestimate.';}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,equivalent,gradeRound,gradeEstimate,describe};
if(typeof document==='undefined')return;
function el(tag,cls,content){
 const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;
}
function comparison(m){
 const box=el('div','ebr-comparison');
 box.setAttribute('role','img');box.setAttribute('aria-label','Estimate '+m.estimate+'. Original calculation '+(m.actualExact?'':'approximately ')+m.actual+'. '+describe(m));
 for(const [label,value,width,cls] of [['Estimate',m.estimate,m.estimateWidth,'estimate'],['Original calculation',(m.actualExact?'':'≈ ')+m.actual,m.actualWidth,'actual']]){
  const row=el('div','ebr-compare-row'),lab=el('div','ebr-compare-label'),track=el('div','ebr-track'),bar=el('div','ebr-bar '+cls);
  lab.append(el('span','',label),el('span','ebr-compare-value',value));
  bar.style.width=width+'%';track.append(bar);row.append(lab,track);box.append(row);
 }
 box.append(el('p','ebr-small',describe(m)));return box;
}
function setup(){
 const by=id=>document.getElementById('ebr-'+id),round=by('round');
 if(!round)return;
 const next=by('next'),reset=by('reset'),orig=by('original'),labelA=by('label-a'),labelB=by('label-b'),a=by('a'),b=by('b'),roundForm=by('round-form'),roundReveal=by('round-reveal'),roundFeedback=by('round-feedback'),estimatePanel=by('estimate-panel'),roundedExpr=by('rounded'),answer=by('answer'),estimateForm=by('estimate-form'),reveal=by('reveal'),estimateFeedback=by('estimate-feedback'),compare=by('compare'),equation=by('equation'),comparisonBox=by('comparison');
 let current;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearEstimate(){
  estimatePanel.hidden=true;answer.value='';answer.removeAttribute('aria-invalid');say(estimateFeedback,'');compare.hidden=true;equation.textContent='';comparisonBox.replaceChildren();
 }
 function clearRound(){
  a.removeAttribute('aria-invalid');b.removeAttribute('aria-invalid');say(roundFeedback,'');clearEstimate();
 }
 function load(){
  current=scenarios[Number(round.value)]||scenarios[0];
  orig.textContent=original(current);labelA.textContent='Round '+current.a;labelB.textContent='Round '+current.b;
  a.value='';b.value='';clearRound();
 }
 function checkRound(revealed=false){
  clearRound();
  const g=gradeRound(current,a.value,b.value);
  say(roundFeedback,revealed?'Rounded values revealed: '+current.ar+' and '+current.br+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){(g.field==='a'?a:b).setAttribute('aria-invalid','true');return;}
  estimatePanel.hidden=false;roundedExpr.textContent=rounded(current);answer.focus();
 }
 function clearResult(){
  answer.removeAttribute('aria-invalid');say(estimateFeedback,'');compare.hidden=true;equation.textContent='';comparisonBox.replaceChildren();
 }
 function checkEstimate(revealed=false){
  if(estimatePanel.hidden)return;clearResult();
  const g=gradeEstimate(current,answer.value);
  say(estimateFeedback,revealed?'Estimate revealed: '+current.estimate+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){answer.setAttribute('aria-invalid','true');return;}
  equation.textContent=original(current)+' ≈ '+rounded(current)+' = '+current.estimate;
  comparisonBox.append(comparison(current));compare.hidden=false;
 }
 a.addEventListener('input',clearRound);b.addEventListener('input',clearRound);
 roundForm.addEventListener('submit',e=>{e.preventDefault();checkRound();});
 roundReveal.addEventListener('click',()=>{a.value=current.ar;b.value=current.br;checkRound(true);});
 answer.addEventListener('input',clearResult);
 estimateForm.addEventListener('submit',e=>{e.preventDefault();checkEstimate();});
 reveal.addEventListener('click',()=>{answer.value=current.estimate;checkEstimate(true);});
 round.addEventListener('change',load);
 next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%scenarios.length);load();});
 reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
