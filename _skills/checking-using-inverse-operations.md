---
layout: skill
title: Checking Using Inverse Operations
skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-using-inverse-operations
objective: Use inverse operations to verify an arithmetic calculation, compare the recovered value with the original value, and identify or correct errors.
hero:
  left: 633 − 286
  right: '347'
  caption: Checks 347 + 286 = 633.
video_id: ''
video_title: Checking arithmetic using inverse operations
video_plan:
- Use part-whole models to connect addition with subtraction. Show that an addition can be checked by subtracting either addend from the total.
- Connect multiplication with division using equal groups. Start with the claimed product or quotient and undo the original operation.
- Check both a correct and an incorrect calculation. Compare the recovered value with the original and recalculate the original answer if needed.
- Check calculations with decimals and negative numbers, keeping the signs and decimal place values correct.
- For integer division with remainders, verify dividend = quotient × divisor + remainder, and ensure the remainder is non-negative and less than the divisor.
- Reverse the order of operations when undoing a calculation with more than one step.
examples:
- heading: Check an addition
  prompt: 'Use an inverse operation to check the claim: 347 + 286 = 633.'
  steps:
  - 'Start with the claimed answer and reverse the original operation: 633 − 286.'
  - 633 − 286 = 347.
  - Compare the recovered value 347 with the original value 347.
  answer: 'Correct: 347 + 286 = 633'
  note: You could also calculate 633 − 347 = 286. Either subtraction recovers the other addend.
- heading: Find a subtraction error
  prompt: 'Use an inverse operation to check the claim: 805 − 278 = 537.'
  steps:
  - 'Start with the claimed answer and reverse the original operation: 537 + 278.'
  - 537 + 278 = 815.
  - Compare the recovered value 815 with the original value 805.
  answer: 'Incorrect. Correct calculation: 805 − 278 = 527'
  note: Add the original subtrahend to the claimed difference. The result should be the original minuend, not just any nearby number.
- heading: Check a multiplication
  prompt: 'Use an inverse operation to check the claim: 24 × 7 = 168.'
  steps:
  - 'Start with the claimed answer and reverse the original operation: 168 ÷ 7.'
  - 168 ÷ 7 = 24.
  - Compare the recovered value 24 with the original value 24.
  answer: 'Correct: 24 × 7 = 168'
  note: Divide the product by one non-zero factor to recover the other.
- heading: Check a division with a remainder
  prompt: 'Use an inverse operation to check the claim: 98 ÷ 9 = 10 remainder 8.'
  steps:
  - 'Start with the claimed answer and reverse the original operation: 10 × 9 + 8.'
  - 10 × 9 = 90.
  - 90 + 8 = 98.
  - 'Check the remainder: 8 is less than 9.'
  - Compare the recovered value 98 with the original value 98.
  answer: 'Correct: 98 ÷ 9 = 10 remainder 8'
  note: Both the reconstruction and the remainder rule are necessary.
diagnostic:
- prompt: A pupil claims 568 + 247 = 815. Which inverse would check this claim?
  options:
  - text: 815 + 247
    correct: false
    feedback: This adds again rather than reversing the addition.
  - text: 815 − 247
    correct: true
    feedback: Correct. The result should be 568.
  - text: 568 − 247
    correct: false
    feedback: This uses the original numbers instead of the claimed total.
  - text: 815 ÷ 247
    correct: false
    feedback: Division is not the inverse of addition.
- prompt: A pupil claims 624 ÷ 8 = 79. What should you calculate to check the claim?
  options:
  - text: 79 ÷ 8
    correct: false
    feedback: Reverse division by multiplying.
  - text: 624 × 8
    correct: false
    feedback: You need to start with the claimed quotient.
  - text: 79 + 8
    correct: false
    feedback: Addition does not undo division.
  - text: 79 × 8
    correct: true
    feedback: Correct. 79 × 8 = 632, not 624, so the claim is incorrect.
- prompt: A pupil claims 53 ÷ 6 = 7 remainder 11. Their check gives 7 × 6 + 11 = 53. What is true?
  options:
  - text: The answer is correct because the dividend is recovered.
    correct: false
    feedback: Recovering the dividend is not enough; check the remainder.
  - text: The answer is wrong because 7 × 6 + 11 does not equal 53.
    correct: false
    feedback: The calculation does give 53.
  - text: The answer is wrong because 11 is not less than 6.
    correct: true
    feedback: Correct. The valid quotient and remainder are 8 remainder 5.
  - text: A remainder must always equal the divisor.
    correct: false
    feedback: A remainder is always less than the positive divisor.
practice:
- heading: Choose the appropriate inverse
  items:
  - prompt: Which inverse calculation checks the claim 527 + 196 = 723?
    answer_type: choice
    choices:
    - 723 + 196
    - 527 − 196
    - 723 − 196
    - 196 − 723
    answer: 723 − 196
    solution: 723 − 196 = 527. This recovers 527, so the claim is correct.
  - prompt: Which inverse calculation checks the claim 705 − 268 = 437?
    answer_type: choice
    choices:
    - 437 + 268
    - 437 − 268
    - 705 + 268
    - 268 − 437
    answer: 437 + 268
    solution: 437 + 268 = 705. This recovers 705, so the claim is correct.
  - prompt: Which inverse calculation checks the claim 26 × 8 = 208?
    answer_type: choice
    choices:
    - 208 × 8
    - 26 ÷ 8
    - 8 ÷ 208
    - 208 ÷ 8
    answer: 208 ÷ 8
    solution: 208 ÷ 8 = 26. This recovers 26, so the claim is correct.
  - prompt: Which inverse calculation checks the claim 936 ÷ 12 = 78?
    answer_type: choice
    choices:
    - 78 ÷ 12
    - 78 × 12
    - 936 × 12
    - 12 ÷ 78
    answer: 78 × 12
    solution: 78 × 12 = 936. This recovers 936, so the claim is correct.
- heading: Carry out the check and decide
  items:
  - prompt: Check the claim 695 + 87 = 772 by calculating 772 − 87.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '685'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Incorrect
    - label: Correct answer to the original calculation
      answer_type: number
      answer: '782'
    solution: 772 − 87 = 685. This does not recover 695, so the claim is incorrect. The correct calculation is 695 + 87 = 782.
  - prompt: Check the claim 1003 − 468 = 535 by calculating 535 + 468.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '1003'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Correct
    solution: 535 + 468 = 1003. This recovers 1003, so the claim is correct.
  - prompt: Check the claim 47 × 6 = 276 by calculating 276 ÷ 6.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '46'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Incorrect
    - label: Correct answer to the original calculation
      answer_type: number
      answer: '282'
    solution: 276 ÷ 6 = 46. This does not recover 47, so the claim is incorrect. The correct calculation is 47 × 6 = 282.
  - prompt: Check the claim 765 ÷ 15 = 51 by calculating 51 × 15.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '765'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Correct
    solution: 51 × 15 = 765. This recovers 765, so the claim is correct.
- heading: Decimals, negative values and multi-step checks
  items:
  - prompt: Check the claim 14.7 − 6.85 = 7.95 by calculating 7.95 + 6.85.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '14.8'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Incorrect
    - label: Correct answer to the original calculation
      answer_type: number
      answer: '7.85'
    solution: 7.95 + 6.85 = 14.8. This does not recover 14.7, so the claim is incorrect. The correct calculation is 14.7 − 6.85 = 7.85.
  - prompt: Check the claim −14 + 9 = −5 by calculating −5 − 9.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '-14'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Correct
    solution: −5 − 9 = −14. This recovers −14, so the claim is correct.
  - prompt: Check the claim 83 ÷ 7 = 10 remainder 13 by calculating 10 × 7 + 13.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '83'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Incorrect
    solution: 10 × 7 + 13 = 83. Even though 83 is recovered, the remainder 13 is not less than the divisor 7. This is not a valid quotient and remainder. The correct calculation is 83 ÷ 7 = 11 remainder 6.
  - prompt: Check the claim 15 × 4 − 9 = 55 by calculating (55 + 9) ÷ 4.
    answer_type: multi_part
    parts:
    - label: Result of inverse check
      answer_type: number
      answer: '16'
    - label: Is the claim correct?
      answer_type: choice
      choices:
      - Correct
      - Incorrect
      answer: Incorrect
    - label: Correct answer to the original calculation
      answer_type: number
      answer: '51'
    solution: 'Undo the subtraction first: 55 + 9 = 64. Then undo the multiplication: 64 ÷ 4 = 16. This does not recover 15, so the claim is incorrect. The correct calculation is 15 × 4 − 9 = 51.'
challenge:
  prompt: Two pupils divide 157 by 12. Amira obtains 12 remainder 13. Rowan obtains 13 remainder 1. Both can use a multiplication and an addition to reconstruct 157. Which answer is valid? Give the correct quotient and remainder, and choose the reason why the other answer is invalid.
  answer_type: multi_part
  parts:
  - label: Correct quotient
    answer_type: number
    answer: '13'
  - label: Correct remainder
    answer_type: number
    answer: '1'
  - label: Why is the other answer invalid?
    answer_type: choice
    choices:
    - Its inverse check does not recover 157.
    - The remainder is not less than 12.
    - The quotient must be less than the remainder.
    answer: The remainder is not less than 12.
  solution: 'Amira: 12 × 12 + 13 = 157, but 13 is greater than the divisor 12. Rowan: 13 × 12 + 1 = 157, and 0 ≤ 1 < 12. Therefore Rowan’s quotient and remainder are valid. The inverse multiplication and addition must reconstruct the dividend, and the remainder must be non-negative and less than the divisor.'
related:
- kind: Prerequisite
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Connect addition and subtraction to find a missing value.
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Connect products with their related quotients.
- kind: Next skill
  title: Checking Reasonableness in Context
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-reasonableness-in-context
  description: Assess whether a result is plausible.
- kind: Related skill
  title: Estimating Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-multi-step-calculations
  description: Use rounded values to estimate a multi-step result.
- kind: Related skill
  title: Checking Inverse Functions by Composition
  skill_id: skill-algebra--functions--inverse-functions--checking-inverse-functions-by-composition
  description: Verify inverse functions by applying both in succession.
---
<style>
.cio-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.cio-card,.cio-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.cio-card h4,.cio-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.cio-small{font-size:.88rem;color:#526877}
.cio-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.cio-pair{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:7px;align-items:center;margin:10px 0}
.cio-node{border:1px solid #adc5d7;background:#eff5f8;border-radius:8px;text-align:center;padding:10px 6px;color:#23445e;font-weight:750;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.cio-node.recovered{background:#e4f4ef;border-color:#aacfc6;color:#075d55}
.cio-arrow{display:flex;flex-direction:column;align-items:center;font-size:.83rem;color:#23445e;font-weight:750}
.cio-arrow span{font-size:1.2rem;line-height:1}
.cio-bar-model{margin:12px 0;font-variant-numeric:tabular-nums}
.cio-total{display:flex;align-items:center;justify-content:center;background:#e0ebf2;border:1px solid #94b1c6;color:#23445e;font-weight:800;border-radius:6px;padding:9px;margin-bottom:6px}
.cio-bar{display:flex;align-items:stretch;min-width:0;border:1px solid #94b1c6;border-radius:6px;overflow:hidden}
.cio-bar span{display:flex;justify-content:center;align-items:center;flex-basis:0;min-width:0;padding:8px 1px;border-right:1px solid #94b1c6;background:#e4f4ef;color:#075d55;font-weight:750;font-size:.85rem;overflow-wrap:anywhere;text-align:center}
.cio-bar span:last-child{border:0;background:#e0ebf2;color:#23445e}
.cio-bar.equal span:last-child{background:#e4f4ef;color:#075d55}
.cio-bar-scroll{overflow-x:auto;padding-bottom:4px}
.cio-bar.remainder{min-width:340px}
.cio-bar.remainder span:last-child{background:#fff0d4;color:#805a10}
.cio-table-wrap{overflow-x:auto}
.cio-table{width:100%;border-collapse:collapse;font-size:.91rem;margin:12px 0}
.cio-table th,.cio-table td{border:1px solid #d5e0e8;padding:9px;text-align:left;vertical-align:top}
.cio-table th{background:#e9f1f6;color:#23445e}
.cio-table tr:nth-child(even) td{background:#f7fafb}
.cio-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.cio-panel{margin-top:10px}.cio-panel[hidden],.cio-phase[hidden],.cio-field[hidden]{display:none!important}
.cio-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.cio-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.cio-field select,.cio-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.cio-field input[aria-invalid=true]{border:2px solid #a63b25}
.cio-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.cio-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.cio-btn:focus-visible,.cio-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.cio-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr));gap:8px;margin:10px 0}
.cio-option{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere}
.cio-option[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.cio-option[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.cio-option:disabled{cursor:default;opacity:1}
.cio-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.cio-feedback[data-state=correct]{color:#075d55}.cio-feedback[data-state=retry]{color:#a63b25}
.cio-history{padding-left:23px;color:#23445e;font-variant-numeric:tabular-nums}
.cio-history li{margin:4px 0;overflow-wrap:anywhere}
.cio-comparison{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.cio-comparison>div{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;padding:10px;min-width:0}
.cio-comparison strong{display:block;font-size:1.25rem;color:#23445e;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.cio-comparison .match{background:#e4f4ef;border-color:#aacfc6}.cio-comparison .mismatch{background:#fff3f1;border-color:#e5b5b0}
.cio-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
@media(max-width:480px){.cio-explorer,.cio-panel{padding:10px}.cio-btn{font-size:.87rem}.cio-bar span{font-size:.75rem}}
@media print{.cio-controls,.cio-options,.cio-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>Inverse operations undo one another</h3>
<p>An inverse operation reverses the effect of another operation. To check a calculation, start with the <strong>claimed answer</strong>, undo the original operation, and compare the value you obtain with the original number. If they do not match, the calculation is incorrect. If they match, the check supports the claim, provided the inverse calculation is correct.</p>
<div class="cio-table-wrap"><table class="cio-table"><thead><tr><th scope="col">Original calculation</th><th scope="col">Inverse check</th><th scope="col">Expected result</th></tr></thead><tbody>
<tr><td>347 + 286 = 633</td><td>633 − 286</td><td>347</td></tr>
<tr><td>902 − 467 = 435</td><td>435 + 467</td><td>902</td></tr>
<tr><td>24 × 7 = 168</td><td>168 ÷ 7</td><td>24</td></tr>
<tr><td>864 ÷ 12 = 72</td><td>72 × 12</td><td>864</td></tr></tbody></table></div>
<div class="cio-grid"><div class="cio-card"><h4>Addition and subtraction</h4><div class="cio-bar-model" role="img" aria-label="633 = 347 + 286"><div class="cio-total">633</div><div class="cio-bar-scroll"><div class="cio-bar "><span style="flex-grow:347">347</span><span style="flex-grow:286">286</span></div></div></div><p class="cio-eq">347 + 286 = 633</p><p>Subtract one part from the total to recover the other part.</p><p class="cio-eq">633 − 286 = 347</p></div><div class="cio-card"><h4>Multiplication and division</h4><div class="cio-bar-model" role="img" aria-label="168 = 24 + 24 + 24 + 24 + 24 + 24 + 24"><div class="cio-total">168</div><div class="cio-bar-scroll"><div class="cio-bar equal"><span style="flex-grow:24">24</span><span style="flex-grow:24">24</span><span style="flex-grow:24">24</span><span style="flex-grow:24">24</span><span style="flex-grow:24">24</span><span style="flex-grow:24">24</span><span style="flex-grow:24">24</span></div></div></div><p class="cio-eq">24 × 7 = 168</p><p>Divide the total into seven equal groups to recover the original group size.</p><p class="cio-eq">168 ÷ 7 = 24</p></div></div>
<p>For an addition or multiplication, there are often two useful inverse checks: for example, 633 − 347 = 286, or 168 ÷ 24 = 7. A factor used as a divisor must be non-zero.</p>
<h3>Compare the recovered value with the original</h3>
<div class="cio-grid"><div class="cio-card"><h4>Claim: 902 − 467 = 435</h4><div class="cio-pair"><div class="cio-node">435</div><div class="cio-arrow">+ 467<span>→</span></div><div class="cio-node recovered">902</div></div><p>The check recovers 902, so the claim is correct.</p></div><div class="cio-card"><h4>Claim: 805 − 278 = 537</h4><div class="cio-pair"><div class="cio-node">537</div><div class="cio-arrow">+ 278<span>→</span></div><div class="cio-node">815</div></div><p class="cio-eq">815 ≠ 805</p><p>The claim is incorrect. Recalculate: 805 − 278 = 527.</p></div></div>
<h3>Division with a remainder needs two checks</h3>
<p>For division of non-negative whole numbers by a positive whole-number divisor, multiply the quotient by the divisor and add the remainder. This must reconstruct the dividend. The remainder must also be non-negative and smaller than the divisor.</p>
<div class="cio-card"><h4>98 ÷ 9 = 10 remainder 8</h4><div class="cio-bar-model" role="img" aria-label="98 = 9 + 9 + 9 + 9 + 9 + 9 + 9 + 9 + 9 + 9 + 8"><div class="cio-total">98</div><div class="cio-bar-scroll"><div class="cio-bar remainder"><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:9">9</span><span style="flex-grow:8">8</span></div></div></div><p class="cio-eq">10 × 9 + 8 = 98</p><p>8 is non-negative and less than 9, so the quotient and remainder are valid.</p><p><strong>Counterexample:</strong> 98 ÷ 9 = 9 remainder 17 is not valid, even though 9 × 9 + 17 = 98. The remainder is too large: another full group of 9 can be made.</p></div>
<h3>Reverse the order in a multi-step calculation</h3>
<div class="cio-card"><p>Claim: 12 × 3 − 7 = 32</p><p>Undo the last operation first. Add 7, then divide by 3.</p><div class="cio-pair"><div class="cio-node">32</div><div class="cio-arrow">+ 7<span>→</span></div><div class="cio-node">39</div></div><div class="cio-pair"><div class="cio-node">39</div><div class="cio-arrow">÷ 3<span>→</span></div><div class="cio-node">13</div></div><p class="cio-eq">13 ≠ 12</p><p>The claim is incorrect. The correct calculation is 12 × 3 − 7 = 29.</p></div>
<h3>Interactive inverse checks</h3>
<p>Choose the inverse check, calculate each step, then decide whether the original claim is correct. Where a remainder is given, check its size as well.</p>
<div class="cio-explorer" id="cio-explorer">
<div class="cio-controls"><label class="cio-field" for="cio-round">Calculation<select id="cio-round"><option value="0">1. Addition check</option><option value="1">2. Addition error</option><option value="2">3. Subtraction check</option><option value="3">4. Subtraction error</option><option value="4">5. Multiplication check</option><option value="5">6. Multiplication error</option><option value="6">7. Division check</option><option value="7">8. Division error</option><option value="8">9. Negative decimal check</option><option value="9">10. Division with a remainder</option><option value="10">11. A remainder error</option><option value="11">12. Reverse two operations</option></select></label><button id="cio-next" class="cio-btn secondary" type="button">Next example</button><button id="cio-reset" class="cio-btn secondary" type="button">Reset</button></div>
<div class="cio-panel"><h4>1. Choose the inverse check</h4><p class="cio-eq" id="cio-claim" aria-live="polite"></p><p id="cio-target"></p><div id="cio-options" class="cio-options"></div><button id="cio-method-reveal" class="cio-btn secondary" type="button">Reveal check</button><p id="cio-method-feedback" class="cio-feedback" role="status"></p></div>
<div class="cio-panel" id="cio-calc-panel" hidden><h4>2. Calculate the inverse check</h4><p class="cio-eq" id="cio-method"></p><ol id="cio-history" class="cio-history"></ol><div id="cio-step-phase" class="cio-phase"><p id="cio-step" class="cio-eq"></p><form id="cio-step-form" novalidate><div class="cio-controls"><label class="cio-field" for="cio-answer">Result of this operation<input id="cio-answer" type="text" inputmode="decimal" maxlength="24" autocomplete="off"></label><button class="cio-btn" type="submit">Check result</button><button id="cio-step-reveal" class="cio-btn secondary" type="button">Reveal result</button></div></form><p id="cio-step-feedback" class="cio-feedback" role="status"></p></div></div>
<div class="cio-panel" id="cio-verdict-panel" hidden><h4>3. Decide whether the claim is correct</h4><div class="cio-comparison"><div><span class="cio-small">Original value</span><strong id="cio-original"></strong></div><div id="cio-recovered-box"><span class="cio-small">Recovered value</span><strong id="cio-recovered"></strong></div></div><p id="cio-remainder"></p><div class="cio-options"><button class="cio-option" id="cio-correct" type="button">Correct</button><button class="cio-option" id="cio-incorrect" type="button">Incorrect</button></div><p id="cio-verdict-feedback" class="cio-feedback" role="status"></p><div id="cio-correction-phase" class="cio-phase" hidden><p>Now calculate the correct answer to the original calculation.</p><form id="cio-correction-form" novalidate><div class="cio-controls"><label class="cio-field" for="cio-correction"><span id="cio-correction-label">Correct answer</span><input id="cio-correction" type="text" inputmode="decimal" maxlength="24" autocomplete="off"></label><label id="cio-remainder-field" class="cio-field" for="cio-correction-rem" hidden>Remainder<input id="cio-correction-rem" type="text" inputmode="numeric" maxlength="24" autocomplete="off"></label><button class="cio-btn" type="submit">Check answer</button><button id="cio-correction-reveal" class="cio-btn secondary" type="button">Reveal answer</button></div></form><p id="cio-correction-feedback" class="cio-feedback" role="status"></p></div><div id="cio-final" class="cio-phase" hidden><p id="cio-final-expression" class="cio-eq"></p><p id="cio-explanation"></p></div></div>
<noscript><p>JavaScript is required for the interactive checks. Use the worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> repeating the same operation, starting with an original number instead of the claimed answer, forgetting a remainder, or undoing multi-step calculations in the wrong order. Always compare the recovered value with the value you expected.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall addition and subtraction as inverse operations, and related multiplication and division facts.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Addition check","kind":"normal","claim":"347 + 286 = 633","original":"347","options":["633 + 286","633 − 286","347 − 286","286 − 633"],"check":"633 − 286","steps":[{"expression":"633 − 286","answer":"347"}],"recovered":"347","valid":true,"corrected":"633","correction":"347 + 286 = 633","explanation":"633 − 286 = 347. This recovers 347, so the claim is correct.","op":"+","a":"347","b":"286","c":"633"},{"title":"Addition error","kind":"normal","claim":"458 + 267 = 715","original":"458","options":["715 + 267","458 − 267","267 − 715","715 − 267"],"check":"715 − 267","steps":[{"expression":"715 − 267","answer":"448"}],"recovered":"448","valid":false,"corrected":"725","correction":"458 + 267 = 725","explanation":"715 − 267 = 448. This does not recover 458, so the claim is incorrect. The correct calculation is 458 + 267 = 725.","op":"+","a":"458","b":"267","c":"715"},{"title":"Subtraction check","kind":"normal","claim":"902 − 467 = 435","original":"902","options":["435 + 467","435 − 467","902 + 467","467 − 435"],"check":"435 + 467","steps":[{"expression":"435 + 467","answer":"902"}],"recovered":"902","valid":true,"corrected":"435","correction":"902 − 467 = 435","explanation":"435 + 467 = 902. This recovers 902, so the claim is correct.","op":"−","a":"902","b":"467","c":"435"},{"title":"Subtraction error","kind":"normal","claim":"805 − 278 = 537","original":"805","options":["537 − 278","805 + 278","537 + 278","278 − 537"],"check":"537 + 278","steps":[{"expression":"537 + 278","answer":"815"}],"recovered":"815","valid":false,"corrected":"527","correction":"805 − 278 = 527","explanation":"537 + 278 = 815. This does not recover 805, so the claim is incorrect. The correct calculation is 805 − 278 = 527.","op":"−","a":"805","b":"278","c":"537"},{"title":"Multiplication check","kind":"normal","claim":"24 × 7 = 168","original":"24","options":["168 × 7","24 ÷ 7","168 ÷ 7","7 ÷ 168"],"check":"168 ÷ 7","steps":[{"expression":"168 ÷ 7","answer":"24"}],"recovered":"24","valid":true,"corrected":"168","correction":"24 × 7 = 168","explanation":"168 ÷ 7 = 24. This recovers 24, so the claim is correct.","op":"×","a":"24","b":"7","c":"168"},{"title":"Multiplication error","kind":"normal","claim":"38 × 6 = 222","original":"38","options":["222 ÷ 6","222 × 6","38 ÷ 6","6 ÷ 222"],"check":"222 ÷ 6","steps":[{"expression":"222 ÷ 6","answer":"37"}],"recovered":"37","valid":false,"corrected":"228","correction":"38 × 6 = 228","explanation":"222 ÷ 6 = 37. This does not recover 38, so the claim is incorrect. The correct calculation is 38 × 6 = 228.","op":"×","a":"38","b":"6","c":"222"},{"title":"Division check","kind":"normal","claim":"864 ÷ 12 = 72","original":"864","options":["72 ÷ 12","864 × 12","12 ÷ 72","72 × 12"],"check":"72 × 12","steps":[{"expression":"72 × 12","answer":"864"}],"recovered":"864","valid":true,"corrected":"72","correction":"864 ÷ 12 = 72","explanation":"72 × 12 = 864. This recovers 864, so the claim is correct.","op":"÷","a":"864","b":"12","c":"72"},{"title":"Division error","kind":"normal","claim":"735 ÷ 15 = 48","original":"735","options":["48 ÷ 15","48 × 15","735 × 15","15 ÷ 48"],"check":"48 × 15","steps":[{"expression":"48 × 15","answer":"720"}],"recovered":"720","valid":false,"corrected":"49","correction":"735 ÷ 15 = 49","explanation":"48 × 15 = 720. This does not recover 735, so the claim is incorrect. The correct calculation is 735 ÷ 15 = 49.","op":"÷","a":"735","b":"15","c":"48"},{"title":"Negative decimal check","kind":"normal","claim":"−3.8 + 1.25 = −2.65","original":"-3.8","options":["−2.65 + 1.25","−3.8 − 1.25","−2.65 − 1.25","1.25 − (−2.65)"],"check":"−2.65 − 1.25","steps":[{"expression":"−2.65 − 1.25","answer":"-3.9"}],"recovered":"-3.9","valid":false,"corrected":"-2.55","correction":"−3.8 + 1.25 = −2.55","explanation":"−2.65 − 1.25 = −3.9. This does not recover −3.8, so the claim is incorrect. The correct calculation is −3.8 + 1.25 = −2.55.","op":"+","a":"-3.8","b":"1.25","c":"-2.65"},{"title":"Division with a remainder","kind":"remainder","claim":"98 ÷ 9 = 10 remainder 8","original":"98","options":["10 × 9 + 8","10 × 9 − 8","(10 + 8) × 9","10 + 9 + 8"],"check":"10 × 9 + 8","steps":[{"expression":"10 × 9","answer":"90"},{"expression":"90 + 8","answer":"98"}],"recovered":"98","remainder":8,"divisor":9,"valid":true,"corrected":"10 remainder 8","correctQuotient":"10","correctRemainder":"8","correction":"98 ÷ 9 = 10 remainder 8","explanation":"10 × 9 + 8 = 98. The starting number 98 is recovered and the remainder 8 is less than the divisor 9, so the claim is correct.","a":"98","b":"9","q":10,"r":8},{"title":"A remainder error","kind":"remainder","claim":"98 ÷ 9 = 9 remainder 17","original":"98","options":["9 × 9 − 17","(9 + 17) × 9","9 + 9 + 17","9 × 9 + 17"],"check":"9 × 9 + 17","steps":[{"expression":"9 × 9","answer":"81"},{"expression":"81 + 17","answer":"98"}],"recovered":"98","remainder":17,"divisor":9,"valid":false,"corrected":"10 remainder 8","correctQuotient":"10","correctRemainder":"8","correction":"98 ÷ 9 = 10 remainder 8","explanation":"9 × 9 + 17 = 98. Even though 98 is recovered, the remainder 17 is not less than the divisor 9. This is not a valid quotient and remainder. The correct calculation is 98 ÷ 9 = 10 remainder 8.","a":"98","b":"9","q":9,"r":17},{"title":"Reverse two operations","kind":"multi","claim":"12 × 3 − 7 = 32","original":"12","options":["32 ÷ 3 + 7","(32 + 7) ÷ 3","(32 − 7) ÷ 3","32 + 7 × 3"],"check":"(32 + 7) ÷ 3","steps":[{"expression":"32 + 7","answer":"39"},{"expression":"39 ÷ 3","answer":"13"}],"recovered":"13","valid":false,"corrected":"29","correction":"12 × 3 − 7 = 29","explanation":"Undo the subtraction first: 32 + 7 = 39. Then undo the multiplication: 39 ÷ 3 = 13. This does not recover 12, so the claim is incorrect. The correct calculation is 12 × 3 − 7 = 29.","a":"12","b":"3","d":"7","c":"32"}];
const pow=n=>10n**BigInt(n);
function parse(value){
 let s=String(value).trim().replace(/[−–—]/g,'-');
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^([+-]?)(?:([0-9]{1,16})(?:\.([0-9]{1,16}))?|\.([0-9]{1,16}))$/);
 if(!m)return null;
 const w=m[2]||'0',f=m[3]||m[4]||'';
 return {n:(m[1]==='-'?-1n:1n)*BigInt(w+f),p:f.length};
}
function equivalent(a,b){let x=parse(a),y=parse(b);return !!x&&!!y&&x.n*pow(y.p)===y.n*pow(x.p);}
const num=s=>String(s).replace('-','−');
function gradeMethod(m,value){
 if(value===m.check)return {status:'correct',message:'Correct. This check reverses the original calculation.'};
 const hint=m.kind==='remainder'?'Multiply the claimed quotient by the divisor, then add the remainder.':m.kind==='multi'?'Undo the final operation first, then undo the earlier operation.':'Start with the claimed answer and reverse the original operation using the other original number.';
 return {status:'retry',message:hint};
}
function gradeStep(m,i,value){
 const s=m.steps[i];
 return equivalent(value,s.answer)?{status:'correct',message:'Correct. '+s.expression+' = '+num(s.answer)+'.'}:{status:'retry',message:'Recheck '+s.expression+'. Keep place value and signs correctly.'};
}
function validClaim(m){
 return equivalent(m.recovered,m.original)&&(m.kind!=='remainder'||Number(m.remainder)>=0&&Number(m.remainder)<Number(m.divisor)&&Number(m.q)>=0);
}
function gradeVerdict(m,value){
 const verdict=validClaim(m);
 if(value===verdict)return {status:'correct',message:verdict?'Correct. The check supports the original calculation.':'Correct. The original claim is incorrect.'};
 return {status:'retry',message:m.kind==='remainder'?'Check both the recovered value and whether the remainder is non-negative and less than the divisor.':'Compare the recovered value with the original value.'};
}
function gradeCorrection(m,a,r){
 if(m.kind==='remainder'){
  if(!equivalent(a,m.correctQuotient))return {status:'retry',field:'a',message:'Check the number of complete groups of '+m.divisor+'.'};
  if(!equivalent(r,m.correctRemainder))return {status:'retry',field:'r',message:'Subtract the total of those complete groups from the dividend.'};
 }else if(!equivalent(a,m.corrected))return {status:'retry',field:'a',message:'Recalculate the original expression, not the claimed answer.'};
 return {status:'correct',message:'Correct. '+m.correction+'.'};
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,equivalent,gradeMethod,gradeStep,validClaim,gradeVerdict,gradeCorrection};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function setup(){
 const by=id=>document.getElementById('cio-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),claim=by('claim'),target=by('target'),options=by('options'),methodReveal=by('method-reveal'),methodFeedback=by('method-feedback'),calcPanel=by('calc-panel'),method=by('method'),history=by('history'),stepPhase=by('step-phase'),stepLabel=by('step'),stepForm=by('step-form'),answer=by('answer'),stepReveal=by('step-reveal'),stepFeedback=by('step-feedback'),verdictPanel=by('verdict-panel'),original=by('original'),recovered=by('recovered'),recoveredBox=by('recovered-box'),remainder=by('remainder'),correct=by('correct'),incorrect=by('incorrect'),verdictFeedback=by('verdict-feedback'),correctionPhase=by('correction-phase'),correctionForm=by('correction-form'),correctionLabel=by('correction-label'),correction=by('correction'),remainderField=by('remainder-field'),correctionRem=by('correction-rem'),correctionReveal=by('correction-reveal'),correctionFeedback=by('correction-feedback'),final=by('final'),finalExpression=by('final-expression'),explanation=by('explanation');
 let m,selected=null,index=0,verdict=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearCorrection(){
  correctionPhase.hidden=true;correction.value='';correctionRem.value='';correction.removeAttribute('aria-invalid');correctionRem.removeAttribute('aria-invalid');say(correctionFeedback,'');final.hidden=true;finalExpression.textContent='';explanation.textContent='';
 }
 function clearVerdict(){
  verdictPanel.hidden=true;verdict=null;original.textContent='';recovered.textContent='';recoveredBox.className='';remainder.textContent='';say(verdictFeedback,'');correct.setAttribute('aria-pressed','false');incorrect.setAttribute('aria-pressed','false');correct.dataset.state='';incorrect.dataset.state='';clearCorrection();
 }
 function clearCalc(){
  index=0;calcPanel.hidden=true;method.textContent='';history.replaceChildren();stepPhase.hidden=false;stepLabel.textContent='';answer.value='';answer.removeAttribute('aria-invalid');say(stepFeedback,'');clearVerdict();
 }
 function load(){
  m=scenarios[Number(round.value)]||scenarios[0];selected=null;claim.textContent='Claim: '+m.claim;
  target.textContent=m.kind==='remainder'?'Check the quotient and remainder against the original dividend.':m.kind==='multi'?'Undo the operations to recover the starting value.':'Choose a check that recovers '+num(m.original)+'.';
  options.replaceChildren();
  for(const o of m.options){
   const b=el('button','cio-option',o);b.type='button';b.dataset.choice=o;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectMethod(o));options.append(b);
  }
  say(methodFeedback,'');clearCalc();
 }
 function showStep(){
  stepLabel.textContent=m.steps[index].expression+' = ?';answer.value='';answer.removeAttribute('aria-invalid');say(stepFeedback,'');stepPhase.hidden=false;answer.focus();
 }
 function selectMethod(value,revealed=false){
  selected=value;clearCalc();
  const g=gradeMethod(m,value);
  for(const b of options.children){
   const chosen=b.dataset.choice===selected;b.setAttribute('aria-pressed',String(chosen));b.dataset.state=chosen&&g.status!=='correct'?'retry':'';
  }
  say(methodFeedback,revealed?'Check revealed: '+m.check+'.':g.message,revealed?'':g.status);
  if(g.status==='correct'){calcPanel.hidden=false;method.textContent=m.check;showStep();}
 }
 function showVerdict(){
  stepPhase.hidden=true;verdictPanel.hidden=false;original.textContent=num(m.original);recovered.textContent=num(m.recovered);
  recoveredBox.className=equivalent(m.original,m.recovered)?'match':'mismatch';
  remainder.textContent=m.kind==='remainder'?'Claimed remainder: '+m.remainder+'. Divisor: '+m.divisor+'. Is the remainder non-negative and less than the divisor?':'Does the recovered value equal the original value?';
  correct.focus();
 }
 function checkStep(revealed=false){
  if(selected!==m.check||index>=m.steps.length)return;
  answer.removeAttribute('aria-invalid');const g=gradeStep(m,index,answer.value);
  if(g.status!=='correct'){say(stepFeedback,g.message,g.status);answer.setAttribute('aria-invalid','true');return;}
  const s=m.steps[index];history.append(el('li','',s.expression+' = '+num(s.answer)+(revealed?' (revealed)':'')));
  index++;if(index<m.steps.length)showStep();else showVerdict();
 }
 function showFinal(){
  final.hidden=false;finalExpression.textContent=m.correction;explanation.textContent=m.explanation;
 }
 function chooseVerdict(value){
  if(index!==m.steps.length)return;
  verdict=value;clearCorrection();const g=gradeVerdict(m,value);
  correct.setAttribute('aria-pressed',String(value===true));incorrect.setAttribute('aria-pressed',String(value===false));
  correct.dataset.state=value===true&&g.status!=='correct'?'retry':'';incorrect.dataset.state=value===false&&g.status!=='correct'?'retry':'';
  say(verdictFeedback,g.message,g.status);
  if(g.status!=='correct')return;
  if(m.valid){showFinal();return;}
  correctionPhase.hidden=false;correctionLabel.textContent=m.kind==='remainder'?'Correct quotient':'Correct answer';
  remainderField.hidden=m.kind!=='remainder';correction.focus();
 }
 function checkCorrection(revealed=false){
  if(verdict!==false||m.valid||correctionPhase.hidden)return;
  final.hidden=true;correction.removeAttribute('aria-invalid');correctionRem.removeAttribute('aria-invalid');
  const g=gradeCorrection(m,correction.value,correctionRem.value);
  say(correctionFeedback,revealed?'Answer revealed: '+m.corrected+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){(g.field==='r'?correctionRem:correction).setAttribute('aria-invalid','true');return;}
  showFinal();
 }
 methodReveal.addEventListener('click',()=>selectMethod(m.check,true));
 stepForm.addEventListener('submit',e=>{e.preventDefault();checkStep();});
 stepReveal.addEventListener('click',()=>{if(index<m.steps.length){answer.value=m.steps[index].answer;checkStep(true);}});
 answer.addEventListener('input',()=>{answer.removeAttribute('aria-invalid');say(stepFeedback,'');});
 correct.addEventListener('click',()=>chooseVerdict(true));incorrect.addEventListener('click',()=>chooseVerdict(false));
 correctionForm.addEventListener('submit',e=>{e.preventDefault();checkCorrection();});
 correctionReveal.addEventListener('click',()=>{correction.value=m.kind==='remainder'?m.correctQuotient:m.corrected;if(m.kind==='remainder')correctionRem.value=m.correctRemainder;checkCorrection(true);});
 for(const e of [correction,correctionRem])e.addEventListener('input',()=>{e.removeAttribute('aria-invalid');say(correctionFeedback,'');final.hidden=true;});
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%scenarios.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
