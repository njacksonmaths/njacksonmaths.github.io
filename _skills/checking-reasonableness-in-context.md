---
layout: skill
title: Checking Reasonableness in Context
skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-reasonableness-in-context
objective: Assess whether a numerical result is plausible in its context by checking its size, units, direction, limitations and relationship to the original information.
hero:
  left: 50 × 20
  right: '1000'
  caption: Estimate first; check whether an answer is sensible.
video_id: ''
video_title: Checking whether answers are reasonable in context
video_plan:
- Explain that an answer can be reasonable in size without being exactly correct. Use a ticket cost close to a rough estimate but not equal to the exact calculation.
- Check the scale of an answer using rounded values. Spot a factor-of-ten error in the calculated area of a rectangle.
- Check whether the stated unit matches the calculation, including metres and centimetres and hours and minutes.
- 'Use contextual restrictions: whole-number counts, maximum scores, minimum capacity and maximum affordable quantities.'
- Check whether a sign or direction makes sense; a price reduction should reduce the price, whereas a temperature can be negative.
- Use an inverse check or exact calculation when certainty is needed. Explain that a reasonableness check alone cannot prove accuracy.
examples:
- heading: A reasonable answer can still be incorrect
  prompt: 48 tickets cost £19.60 each. A pupil claims the total is £950. Is this reasonable?
  steps:
  - Round 48 to 50 and £19.60 to £20.
  - 50 × £20 = £1000, so the claimed £950 is of a sensible size.
  - The exact calculation is 48 × £19.60 = £940.80.
  answer: Reasonable in size, but not exactly correct.
  note: Estimation is a useful check, not proof of exact accuracy.
- heading: Check units as well as numbers
  prompt: A 12.4 m corridor is recorded as 124 cm. Is this reasonable?
  steps:
  - One metre is 100 centimetres.
  - 12.4 × 100 = 1240 cm.
  - The claimed 124 cm is only 1.24 m, a factor of ten too small.
  answer: 'Not reasonable: the correct conversion is 1240 cm.'
  note: Compare quantities using the same unit.
- heading: Check a minimum capacity
  prompt: 54 players need minibuses with five seats for players in each. A pupil chooses 10 minibuses. Is this reasonable?
  steps:
  - 10 × 5 = 50 seats.
  - Four players would not have a seat.
  - 11 × 5 = 55 seats, so 11 minibuses are sufficient.
  answer: 'Not reasonable: at least 11 minibuses are required.'
  note: A quotient can be rounded up when another whole vehicle is required.
- heading: Check possible values
  prompt: Four scores are 7, 12, 15 and 18. A pupil claims the mean is 21. Is this reasonable?
  steps:
  - The smallest value is 7 and the largest is 18.
  - The arithmetic mean must be between the smallest and largest values, inclusive.
  - 21 is greater than 18. The actual mean is 52 ÷ 4 = 13.
  answer: 'Not reasonable: 21 is outside the possible range.'
  note: You can often spot an impossible answer without doing the full calculation.
diagnostic:
- prompt: 39 tickets cost £18.90 each. A pupil calculates a total of £740. What can you conclude from the estimate 40 × £20 = £800?
  options:
  - text: £740 must be exactly correct.
    correct: false
    feedback: An estimate cannot establish exact correctness.
  - text: £740 is of a reasonable size, but needs an exact check.
    correct: true
    feedback: Correct. The claimed total is close to the rough estimate.
  - text: £740 is impossible because it is below the estimate.
    correct: false
    feedback: An estimate may be above or below the exact result.
  - text: The exact total must be £800.
    correct: false
    feedback: £800 uses rounded operands, not the exact values.
- prompt: 35 pupils need seats in coaches with capacity 16 pupils each. A pupil proposes two coaches. Which check shows the problem?
  options:
  - text: 35 − 2 = 33
    correct: false
    feedback: This does not check the capacity.
  - text: 2 + 16 = 18
    correct: false
    feedback: This does not find the number of seats.
  - text: 2 × 16 = 32, which is fewer than 35
    correct: true
    feedback: Correct. There are not enough seats.
  - text: 35 ÷ 16 is a positive number
    correct: false
    feedback: This does not establish enough whole coaches.
- prompt: A pupil calculates a mean of 26 from scores 12, 15 and 20. Why is this unreasonable?
  options:
  - text: 26 is greater than the largest score.
    correct: true
    feedback: Correct. A mean cannot be greater than the greatest value.
  - text: A mean must always equal one of the scores.
    correct: false
    feedback: A mean need not be one of the data values.
  - text: 26 is a whole number.
    correct: false
    feedback: A mean may be whole or decimal.
  - text: A mean must always be smaller than every score.
    correct: false
    feedback: A mean lies between the smallest and largest scores.
practice:
- heading: Identify the best reasonableness check
  items:
  - prompt: A pupil calculates the cost of 61 books priced at £9.80 as £5980. Which quick check is most useful?
    answer_type: choice
    choices:
    - 60 × £10
    - 61 − 9.80
    - Check whether the price is positive
    - Convert pounds to hours
    answer: 60 × £10
    solution: 60 × £10 = £600, so £5980 is roughly ten times too large.
  - prompt: A pupil reports a 3.8 m length as 38 cm. Which check is most useful?
    answer_type: choice
    choices:
    - Divide 3.8 by 100
    - Multiply 3.8 by 100
    - Compare 3.8 and 38 without units
    - Round 3.8 to 4
    answer: Multiply 3.8 by 100
    solution: 3.8 m = 380 cm. 38 cm is too small by a factor of ten.
  - prompt: There are 23 people and each table seats 6 people. A pupil suggests 3 tables. Which check is most useful?
    answer_type: choice
    choices:
    - 23 − 3
    - 23 × 6
    - 3 × 6
    - 3 + 6
    answer: 3 × 6
    solution: Three tables seat 18 people, fewer than 23. Four tables are needed.
  - prompt: A price is reduced by £12. Which property should the new price have?
    answer_type: choice
    choices:
    - It should be greater than the original price.
    - It should equal the amount of the reduction.
    - It should be a decimal.
    - It should be less than the original price.
    answer: It should be less than the original price.
    solution: A positive reduction decreases the original price.
- heading: Use a numerical check and justify your decision
  items:
  - prompt: A rectangle is 29.2 cm by 19.8 cm. A pupil claims its area is 5800 cm². Estimate the area using 30 × 20 and assess the claim.
    answer_type: multi_part
    parts:
    - label: Estimated area in cm²
      answer_type: number
      answer: '600'
    - label: Reasonableness
      answer_type: choice
      answer: Not reasonable
      choices:
      - Reasonable
      - Not reasonable
    - label: Best reason
      answer_type: choice
      answer: The claim is roughly ten times the estimate.
      choices:
      - The claim is roughly ten times the estimate.
      - An estimate is always the exact answer.
      - The area must be smaller than the side length.
    solution: 30 × 20 = 600. The exact area is 578.16 cm², so 5800 cm² is not reasonable.
  - prompt: A student buys four items with a mass of 625 g each and claims their total mass is 2.5 kg. Calculate the total mass in grams to assess the claim.
    answer_type: multi_part
    parts:
    - label: Total mass in grams
      answer_type: number
      answer: '2500'
    - label: Reasonableness
      answer_type: choice
      answer: Reasonable
      choices:
      - Reasonable
      - Not reasonable
    - label: Best reason
      answer_type: choice
      answer: 2500 g equals 2.5 kg.
      choices:
      - Grams and kilograms are identical units.
      - 2500 g equals 2.5 kg.
      - The answer needs to be 2500 kg.
    solution: 4 × 625 = 2500 g; dividing by 1000 gives 2.5 kg.
  - prompt: 65 pupils need seats on buses holding 32 pupils each. A pupil suggests 2 buses. Calculate the available seats and assess the claim.
    answer_type: multi_part
    parts:
    - label: Available seats
      answer_type: number
      answer: '64'
    - label: Reasonableness
      answer_type: choice
      answer: Not reasonable
      choices:
      - Reasonable
      - Not reasonable
    - label: Best reason
      answer_type: choice
      answer: 64 seats are fewer than 65 pupils.
      choices:
      - 64 seats are fewer than 65 pupils.
      - 64 is close to 65 so everyone has a seat.
      - The number of buses does not need to be whole.
    solution: 2 × 32 = 64; one pupil would not have a seat. Three buses are required.
  - prompt: A pupil reports a mean of 14 for the values 4, 6, 8 and 10. Find the greatest value and assess the claim.
    answer_type: multi_part
    parts:
    - label: Greatest value
      answer_type: number
      answer: '10'
    - label: Reasonableness
      answer_type: choice
      answer: Not reasonable
      choices:
      - Reasonable
      - Not reasonable
    - label: Best reason
      answer_type: choice
      answer: A mean cannot exceed the greatest value.
      choices:
      - A mean must be negative.
      - A mean cannot exceed the greatest value.
      - A mean must be a decimal.
    solution: The greatest value is 10. The claimed 14 is outside the possible range; the actual mean is 7.
- heading: Interpret the result in context
  items:
  - prompt: A calculation gives 7.5 pupils per team when 30 pupils are split into 4 equally sized teams. What is the best conclusion?
    answer_type: choice
    choices:
    - Four exactly equal teams containing every pupil are impossible.
    - A team can have 7.5 pupils.
    - The quotient must be wrong.
    - Every team can have 7 pupils and none will be left over.
    answer: Four exactly equal teams containing every pupil are impossible.
    solution: 30 ÷ 4 = 7.5, but individual teams must contain a whole number of pupils.
  - prompt: The temperature falls by 9°C from 4°C. A pupil obtains −5°C. What is the best conclusion?
    answer_type: choice
    choices:
    - Unreasonable, because temperatures must be positive.
    - Reasonable, because a fall can result in a negative Celsius temperature.
    - Unreasonable, because subtracting must yield a larger value.
    - Reasonable, because all negative calculations are correct.
    answer: Reasonable, because a fall can result in a negative Celsius temperature.
    solution: 4 − 9 = −5°C; negative Celsius temperatures make sense.
  - prompt: A vehicle travels 180 km at an average speed of 60 km/h. A pupil writes the journey time as 3 minutes. What is the best conclusion?
    answer_type: choice
    choices:
    - Reasonable, since 180 ÷ 60 = 3.
    - Unreasonable, because the value 3 represents hours, not minutes.
    - Unreasonable, because every journey takes less than 1 hour.
    - Reasonable, since a minute is larger than an hour.
    answer: Unreasonable, because the value 3 represents hours, not minutes.
    solution: 180 ÷ 60 = 3 hours = 180 minutes.
  - prompt: 37 boxes contain 19 items each. A pupil claims a total of 700 items. An estimate of 40 × 20 = 800 suggests the claim is of a sensible size. What can you conclude?
    answer_type: choice
    choices:
    - The claim must be exactly correct.
    - The estimate proves there are exactly 800 items.
    - The claim is reasonable in size, but an exact calculation is needed.
    - The claim is impossible because it is less than the estimate.
    answer: The claim is reasonable in size, but an exact calculation is needed.
    solution: The actual total is 37 × 19 = 703. A plausible answer can still be incorrect.
challenge:
  prompt: A shop has 48 boxes of 23 counters. Jay claims there are 1081 counters and Sam claims there are 1104. Estimate the total using one significant figure for both values. Decide whether both claims are of a reasonable size. Then use inverse checks to decide which claim is exactly correct.
  answer_type: multi_part
  parts:
  - label: Estimate
    answer_type: number
    answer: '1000'
  - label: Which claims are reasonable in size?
    answer_type: choice
    answer: Both claims
    choices:
    - Jay only
    - Sam only
    - Both claims
    - Neither claim
  - label: 'Jay’s inverse check: 1081 ÷ 23'
    answer_type: number
    answer: '47'
  - label: 'Sam’s inverse check: 1104 ÷ 23'
    answer_type: number
    answer: '48'
  - label: Exactly correct claim
    answer_type: choice
    answer: Sam
    choices:
    - Jay
    - Sam
    - Both
    - Neither
  solution: 48 rounds to 50 and 23 rounds to 20, so the estimate is 50 × 20 = 1000. Both 1081 and 1104 are reasonably close in size to 1000. However, 1081 ÷ 23 = 47, which does not recover the given 48 boxes. 1104 ÷ 23 = 48, so Sam’s claim is correct. Estimation identifies plausible size, but an exact or inverse check verifies the calculation.
related:
- kind: Prerequisite
  title: Estimating by Rounding
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-by-rounding
  description: Make a quick estimate using rounded operands.
- kind: Prerequisite
  title: Checking Using Inverse Operations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-using-inverse-operations
  description: Verify arithmetic by undoing the operation.
- kind: Related skill
  title: Estimating Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-multi-step-calculations
  description: Estimate the result of a calculation with several steps.
- kind: Next skill
  title: Understanding Rounding Intervals
  skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
  description: Understand the range of values producing the same rounded result.
- kind: Related skill
  title: Writing Error Intervals for Integers
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-integers
  description: Express the limits on values rounded to a whole number or named integer place.
---
<style>
.crc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.crc-card,.crc-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.crc-card h4,.crc-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.crc-small{font-size:.88rem;color:#526877}
.crc-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.crc-comparison{border:1px solid #d5e0e8;border-radius:8px;background:#f7fafb;padding:12px;margin:12px 0}
.crc-label{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;color:#23445e;font-size:.88rem;font-weight:650;align-items:center}
.crc-label strong{font-variant-numeric:tabular-nums}
.crc-track{height:20px;background:#e6eef2;border-radius:5px;margin:5px 0 12px;overflow:hidden}
.crc-bar{height:100%;background:#168578;border:1px solid #08786f;border-radius:5px;box-sizing:border-box}
.crc-bar.claimed{background:#719bb9;border-color:#4f7d9e}
.crc-range{border:1px solid #d5e0e8;border-radius:8px;padding:10px;background:#f7fafb;margin:12px 0;overflow-x:auto}
.crc-axis{position:relative;margin:0 22px;min-width:185px;height:88px}
.crc-axis-line{position:absolute;top:43px;height:3px;background:#23445e;left:0;right:0;border-radius:2px}
.crc-interval{position:absolute;top:37px;height:15px;background:#cdece2;border:1px solid #168578;border-radius:3px}
.crc-tick{position:absolute;top:36px;height:17px;width:2px;background:#23445e;transform:translateX(-50%)}
.crc-tick-label{position:absolute;top:58px;transform:translateX(-50%);font-weight:750;font-size:.8rem;color:#23445e;white-space:nowrap}
.crc-range-dot{position:absolute;top:35px;transform:translateX(-50%);width:17px;height:17px;background:#a63b25;border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #a63b25;z-index:2}
.crc-range-marker{position:absolute;top:7px;transform:translateX(-50%);font-weight:750;font-size:.8rem;color:#9a3028;white-space:nowrap}
.crc-table-wrap{overflow-x:auto}
.crc-table{width:100%;border-collapse:collapse;font-size:.91rem;margin:12px 0}
.crc-table th,.crc-table td{border:1px solid #d5e0e8;padding:9px;text-align:left;vertical-align:top}
.crc-table th{background:#e9f1f6;color:#23445e}.crc-table tr:nth-child(even) td{background:#f7fafb}
.crc-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.crc-panel{margin-top:10px}.crc-panel[hidden],.crc-phase[hidden]{display:none!important}
.crc-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.crc-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.crc-field select,.crc-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.crc-field input[aria-invalid=true]{border:2px solid #a63b25}
.crc-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.crc-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.crc-btn:focus-visible,.crc-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.crc-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:8px;margin:10px 0}
.crc-option{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere;text-align:left}
.crc-option[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.crc-option[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.crc-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.crc-feedback[data-state=correct]{color:#075d55}.crc-feedback[data-state=retry]{color:#a63b25}
.crc-result-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.crc-result-pair>div{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;padding:10px;min-width:0}
.crc-result-pair strong{display:block;font-size:1.2rem;color:#23445e;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.crc-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
.crc-final{background:#e8f5f2;border:1px solid #aacfc6;border-radius:8px;padding:12px;margin-top:8px}
@media(max-width:480px){.crc-explorer,.crc-panel{padding:10px}.crc-btn{font-size:.87rem}}
@media print{.crc-controls,.crc-options,.crc-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>A sensible answer is not necessarily an exact answer</h3>
<p>Checking reasonableness means deciding whether a result makes sense given the information in the question. An obvious mistake may be a factor-of-ten error, the wrong unit, a sign error or an impossible number of people or objects. An estimate can help identify a result of the wrong size, but it does not prove an answer is exact.</p>
<div class="crc-grid"><div class="crc-card"><h4>Reasonable size, but not exactly correct</h4><p>48 tickets cost £19.60 each. Claim: £950.</p><p class="crc-eq">50 × £20 = £1000</p><div class="crc-comparison" role="img" aria-label="Estimate 1000 £; Claim 950 £."><div class="crc-label"><span>Estimate</span><strong>£1000</strong></div><div class="crc-track"><div class="crc-bar estimate" style="width:100.000000%"></div></div><div class="crc-label"><span>Claim</span><strong>£950</strong></div><div class="crc-track"><div class="crc-bar claimed" style="width:95.000000%"></div></div></div><p>£950 is close to the estimate. The exact total is £940.80.</p></div><div class="crc-card"><h4>Not reasonable: a factor-of-ten error</h4><p>A rectangle measures 19.6 cm by 31.2 cm. Claim: 6100 cm².</p><p class="crc-eq">20 × 30 = 600 cm²</p><div class="crc-comparison" role="img" aria-label="Estimate 600 cm²; Claim 6100 cm²."><div class="crc-label"><span>Estimate</span><strong>600 cm²</strong></div><div class="crc-track"><div class="crc-bar estimate" style="width:9.836066%"></div></div><div class="crc-label"><span>Claim</span><strong>6100 cm²</strong></div><div class="crc-track"><div class="crc-bar claimed" style="width:100.000000%"></div></div></div><p>6100 cm² is about ten times the estimate. The exact area is 611.52 cm².</p></div></div>
<h3>Choose a check that fits the context</h3>
<div class="crc-table-wrap"><table class="crc-table"><thead><tr><th scope="col">Check</th><th scope="col">Ask yourself</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>Size</td><td>Is the answer close to a useful estimate?</td><td>48 tickets at about £20 cost about £1000.</td></tr>
<tr><td>Units</td><td>Does the calculation give the stated unit?</td><td>12.4 m = 1240 cm, not 124 cm.</td></tr>
<tr><td>Direction and sign</td><td>Should the answer increase or decrease? Can it be negative?</td><td>A price falls after a positive reduction; a temperature can fall below 0°C.</td></tr>
<tr><td>Whole-number constraints</td><td>Can a fraction of the object exist in this situation?</td><td>6.75 pupils cannot be the size of one team.</td></tr>
<tr><td>Capacity or limits</td><td>Does the answer meet a minimum or maximum requirement?</td><td>Ten minibuses with five seats each cannot carry 54 players.</td></tr>
<tr><td>Inverse check</td><td>Does reversing the operation recover the starting value?</td><td>12 km per litre × 20 litres = 240 km.</td></tr>
</tbody></table></div>
<h3>Context can rule out an answer before an exact calculation</h3>
<div class="crc-grid"><div class="crc-card"><h4>Capacity must be sufficient</h4><p>54 players need minibuses. Each minibus holds five players. Claim: ten minibuses are enough.</p><div class="crc-comparison" role="img" aria-label="Players needing seats 54 ; Seats in 10 minibuses 50 ."><div class="crc-label"><span>Players needing seats</span><strong>54</strong></div><div class="crc-track"><div class="crc-bar estimate" style="width:100.000000%"></div></div><div class="crc-label"><span>Seats in 10 minibuses</span><strong>50</strong></div><div class="crc-track"><div class="crc-bar claimed" style="width:92.592593%"></div></div></div><p>Ten minibuses hold only 50 players. At least 11 are needed.</p></div><div class="crc-card"><h4>The mean must lie within the data range</h4><p>Scores: 7, 12, 15, 18. Claimed mean: 21.</p><div class="crc-range" role="img" aria-label="On a number line from 6 to 22, the range from 7 to 18 is highlighted. The claimed mean of 21 lies beyond the upper end."><div class="crc-axis"><div class="crc-axis-line"></div><div class="crc-interval" style="left:6.25%;width:68.75%"></div><span class="crc-tick" style="left:6.25%"></span><span class="crc-tick-label" style="left:6.25%">7</span><span class="crc-tick" style="left:75%"></span><span class="crc-tick-label" style="left:75%">18</span><span class="crc-range-dot" style="left:93.75%"></span><span class="crc-range-marker" style="left:93.75%">21</span></div></div><p>The shaded range shows possible limits for the mean. 21 lies outside the range from 7 to 18, so it cannot be correct.</p></div></div>
<div class="crc-callout"><strong>Check the unit:</strong> if a journey of 120 km is travelled at an average speed of 60 km/h, dividing 120 by 60 gives 2 <em>hours</em>, not 2 minutes. The number 2 is right but the unit matters.</div>
<h3>Check the reasonableness of a claim</h3>
<p>Choose a useful check, calculate the check value, then decide whether the pupil's answer is reasonable and select the best explanation.</p>
<div class="crc-explorer" id="crc-explorer">
<div class="crc-controls"><label class="crc-field" for="crc-round">Scenario<select id="crc-round"><option value="0">1. Ticket cost: plausible but not exact</option><option value="1">2. Rectangle area: place-value error</option><option value="2">3. Length conversion</option><option value="3">4. Mass conversion</option><option value="4">5. Vehicle capacity</option><option value="5">6. Whole-number counts</option><option value="6">7. Mean of a data set</option><option value="7">8. Temperature change</option><option value="8">9. Journey time</option><option value="9">10. Price reduction</option><option value="10">11. Fuel consumption rate</option><option value="11">12. Bottle count: close is not exact</option></select></label><button id="crc-next" class="crc-btn secondary" type="button">Next scenario</button><button id="crc-reset" class="crc-btn secondary" type="button">Reset</button></div>
<div class="crc-panel"><h4>1. Choose a useful check</h4><p id="crc-context" aria-live="polite"></p><p id="crc-claim" class="crc-eq"></p><div id="crc-methods" class="crc-options"></div><button id="crc-method-reveal" class="crc-btn secondary" type="button">Reveal check</button><p id="crc-method-feedback" class="crc-feedback" role="status"></p></div>
<div id="crc-check-panel" class="crc-panel" hidden><h4>2. Calculate the check value</h4><p id="crc-check-prompt"></p><form id="crc-check-form" novalidate><div class="crc-controls"><label class="crc-field" for="crc-answer">Check value (number only)<input id="crc-answer" type="text" inputmode="decimal" maxlength="24" autocomplete="off"></label><button class="crc-btn" type="submit">Check value</button><button id="crc-check-reveal" class="crc-btn secondary" type="button">Reveal value</button></div></form><p id="crc-check-feedback" class="crc-feedback" role="status"></p></div>
<div id="crc-verdict-panel" class="crc-panel" hidden><h4>3. Is the claim reasonable in this context?</h4><div class="crc-result-pair"><div><span class="crc-small">Pupil’s claim</span><strong id="crc-claim-value"></strong></div><div><span class="crc-small">Check value</span><strong id="crc-check-value"></strong></div></div><p>Judge whether it makes sense; do not assume this proves exact correctness.</p><div class="crc-options"><button class="crc-option" id="crc-reasonable" type="button">Reasonable</button><button class="crc-option" id="crc-unreasonable" type="button">Not reasonable</button></div><p id="crc-verdict-feedback" class="crc-feedback" role="status"></p><div id="crc-reason-phase" class="crc-phase" hidden><h4>4. Choose the best explanation</h4><div id="crc-reasons" class="crc-options"></div><button id="crc-reason-reveal" class="crc-btn secondary" type="button">Reveal explanation</button><p id="crc-reason-feedback" class="crc-feedback" role="status"></p></div><div id="crc-final" class="crc-phase crc-final" hidden><h4>Check the conclusion</h4><p id="crc-resolution"></p></div></div>
<noscript><p>JavaScript is required for the interactive scenarios. Use the worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> accepting a plausible estimate as an exact answer, comparing different units without converting, rejecting every negative answer, and ignoring the requirement for enough seats or whole objects.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall estimating by rounding and checking calculations using inverse operations.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Ticket cost: plausible but not exact","context":"48 tickets cost £19.60 each. A pupil calculates a total of £950.","claim":"£950","methods":["Check whether 950 is a whole number.","Estimate the total using 50 × 20.","Subtract the ticket price from 48."],"method":"Estimate the total using 50 × 20.","checkPrompt":"Calculate 50 × 20 to estimate the total in pounds.","answer":"1000","checkDisplay":"£1000","valid":true,"reasons":["The claim is close to the estimate, but an exact calculation is still needed.","The claim must be exact because it is close to an estimate.","An estimate must always be larger than the correct answer."],"reason":"The claim is close to the estimate, but an exact calculation is still needed.","resolution":"The claim is reasonable in size, but the exact total is 48 × £19.60 = £940.80. An estimate helps spot large errors; it does not prove an answer is correct.","checkKind":"estimate"},{"title":"Rectangle area: place-value error","context":"A rectangle measures 19.6 cm by 31.2 cm. A pupil claims its area is 6100 cm².","claim":"6100 cm²","methods":["Add the side lengths.","Check whether the perimeter is a whole number.","Estimate the area using 20 × 30."],"method":"Estimate the area using 20 × 30.","checkPrompt":"Calculate 20 × 30 to estimate the area.","answer":"600","checkDisplay":"600 cm²","valid":false,"reasons":["The claim is about ten times the estimate.","The area must always be smaller than both side lengths.","The estimate proves the exact area is 600 cm²."],"reason":"The claim is about ten times the estimate.","resolution":"19.6 × 31.2 = 611.52 cm². 6100 cm² is far too large for these dimensions; check the decimal point.","checkKind":"estimate"},{"title":"Length conversion","context":"A corridor is 12.4 m long. A pupil records its length as 124 cm.","claim":"124 cm","methods":["Convert metres to centimetres using 100 cm = 1 m.","Convert metres to centimetres by dividing by 100.","Ignore the unit and compare 12.4 with 124."],"method":"Convert metres to centimetres using 100 cm = 1 m.","checkPrompt":"Calculate 12.4 × 100 to find the length in centimetres.","answer":"1240","checkDisplay":"1240 cm","valid":false,"reasons":["124 cm is the same as 12.4 m.","The conversion should multiply by 100, not 10.","Centimetres are larger than metres."],"reason":"The conversion should multiply by 100, not 10.","resolution":"The correct conversion is 12.4 m = 1240 cm. 124 cm would be only 1.24 m.","checkKind":"unit"},{"title":"Mass conversion","context":"Six identical packs each have a mass of 450 g. A pupil calculates the total mass as 2.7 kg.","claim":"2.7 kg","methods":["Add 450 and 6.","Calculate 6 × 450 and convert grams to kilograms.","Compare the numbers 450 and 2.7 without converting."],"method":"Calculate 6 × 450 and convert grams to kilograms.","checkPrompt":"Find the combined mass in kilograms: calculate (6 × 450) ÷ 1000.","answer":"2.7","checkDisplay":"2.7 kg","valid":true,"reasons":["Kilograms and grams cannot describe the same mass.","The total mass must be numerically greater than 450 in any unit.","2700 g is 2.7 kg, so the unit conversion is consistent."],"reason":"2700 g is 2.7 kg, so the unit conversion is consistent.","resolution":"6 × 450 = 2700 g = 2.7 kg. The answer is reasonable and is correct.","checkKind":"unit"},{"title":"Vehicle capacity","context":"54 players need transport. Every minibus holds at most 5 players. A pupil claims 10 minibuses are enough.","claim":"10 minibuses","methods":["Find how many players ten minibuses can carry.","Calculate 54 − 10.","Round 54 to 50 and ignore the spare players."],"method":"Find how many players ten minibuses can carry.","checkPrompt":"Calculate the number of seats in 10 minibuses: 10 × 5.","answer":"50","checkDisplay":"50 seats","valid":false,"reasons":["Ten minibuses only carry 50 players; four would be left without seats.","Ten is always the minimum if the estimate is 10.","It is possible to book part of a minibus."],"reason":"Ten minibuses only carry 50 players; four would be left without seats.","resolution":"54 ÷ 5 = 10.8. Everyone needs a place, so 11 minibuses are required.","checkKind":"capacity"},{"title":"Whole-number counts","context":"27 pupils must all be split into four teams with exactly the same number of pupils in each team. A pupil claims each team can have 6.75 pupils.","claim":"6.75 pupils per team","methods":["Round down and ignore the pupils left over.","Check whether dividing by four gives a whole-number count.","Check whether a decimal between 6 and 7 is positive."],"method":"Check whether dividing by four gives a whole-number count.","checkPrompt":"Calculate 27 ÷ 4.","answer":"6.75","checkDisplay":"6.75","valid":false,"reasons":["The number of pupils in one team must be a whole number.","The division is wrong because division cannot give a decimal.","6.75 pupils is acceptable because it is positive."],"reason":"The number of pupils in one team must be a whole number.","resolution":"The numerical quotient is 6.75, but individual pupils cannot be split. Four exactly equal teams containing all 27 pupils are impossible.","checkKind":"whole"},{"title":"Mean of a data set","context":"The four scores are 7, 12, 15 and 18. A pupil reports that their mean is 21.","claim":"21","methods":["Compare the claimed mean with the greatest score.","Add the smallest and largest score only.","Check whether the claimed mean is an integer."],"method":"Compare the claimed mean with the greatest score.","checkPrompt":"Find the greatest of the four scores.","answer":"18","checkDisplay":"18 (maximum)","valid":false,"reasons":["Means are always equal to the largest value.","The claimed mean is higher than every score.","The mean must be a whole number."],"reason":"The claimed mean is higher than every score.","resolution":"A mean of these scores cannot exceed 18 or be below 7. The exact mean is (7 + 12 + 15 + 18) ÷ 4 = 13.","checkKind":"limit"},{"title":"Temperature change","context":"The temperature is 3°C and falls by 8°C. A pupil claims the new temperature is −5°C.","claim":"−5°C","methods":["Reject the answer because all measurements must be positive.","Add 8 to the original temperature.","Subtract 8 from 3 and consider the context."],"method":"Subtract 8 from 3 and consider the context.","checkPrompt":"Calculate 3 − 8.","answer":"-5","checkDisplay":"−5°C","valid":true,"reasons":["A fall of 8°C from 3°C can take the temperature below zero.","A negative temperature is impossible.","A falling temperature must increase the numerical value."],"reason":"A fall of 8°C from 3°C can take the temperature below zero.","resolution":"3 − 8 = −5. Negative temperatures are meaningful in degrees Celsius, so the answer is reasonable and correct.","checkKind":"sign"},{"title":"Journey time","context":"A vehicle covers 120 km at an average speed of 60 km/h (assume the stated values are exact for this calculation). A pupil claims the journey took 2 minutes.","claim":"2 minutes","methods":["Calculate 120 ÷ 60 in hours, then convert to minutes.","Check whether 120 ÷ 60 is 2 and ignore the unit.","Calculate 120 × 60."],"method":"Calculate 120 ÷ 60 in hours, then convert to minutes.","checkPrompt":"Calculate (120 ÷ 60) × 60 to find the time in minutes.","answer":"120","checkDisplay":"120 minutes","valid":false,"reasons":["The result 2 from the division represents hours, not minutes.","All journey times must be given in minutes without converting.","A journey of 120 km takes 2 minutes at 60 km/h."],"reason":"The result 2 from the division represents hours, not minutes.","resolution":"120 km ÷ 60 km/h = 2 hours = 120 minutes. A numerical calculation can be correct while its unit is wrong.","checkKind":"unit"},{"title":"Price reduction","context":"An item costs £36 and its price is reduced by £7. A pupil claims the new price is £43.","claim":"£43","methods":["Add the £7 to the original price.","Check that the reduced price is less than the original by subtracting £7.","Check that £43 is a positive price."],"method":"Check that the reduced price is less than the original by subtracting £7.","checkPrompt":"Calculate 36 − 7 to find the reduced price.","answer":"29","checkDisplay":"£29","valid":false,"reasons":["A reduction should make the price larger.","The answer is reasonable because £43 is positive.","The claimed reduced price is greater than the original price."],"reason":"The claimed reduced price is greater than the original price.","resolution":"£36 − £7 = £29. A price reduction cannot increase the price.","checkKind":"direction"},{"title":"Fuel consumption rate","context":"A car travels 240 km using 20 litres of fuel. A pupil calculates that the car travelled 12 km per litre.","claim":"12 km per litre","methods":["Check the answer by multiplying 12 by 20.","Add 12 and 20.","Multiply 240 by 20."],"method":"Check the answer by multiplying 12 by 20.","checkPrompt":"Calculate 12 × 20 to recover the distance.","answer":"240","checkDisplay":"240 km","valid":true,"reasons":["The inverse calculation recovers 240 km.","12 is correct simply because it is smaller than 240.","Multiplication cannot be used to check a division."],"reason":"The inverse calculation recovers 240 km.","resolution":"240 ÷ 20 = 12 km per litre and 12 × 20 = 240 km. The check supports the original calculation.","checkKind":"inverse"},{"title":"Bottle count: close is not exact","context":"There are 24 crates with exactly 12 bottles in each. A pupil claims there are 290 bottles altogether.","claim":"290 bottles","methods":["Subtract 12 from 24.","Use the compatible estimate 25 × 12.","Reject any claim that ends in zero."],"method":"Use the compatible estimate 25 × 12.","checkPrompt":"Calculate 25 × 12 as a convenient estimate.","answer":"300","checkDisplay":"300 bottles","valid":true,"reasons":["The claim is close to a suitable estimate, so it is plausible but not necessarily correct.","The exact count is 300 because 25 × 12 = 300.","290 is impossible because the count must be a multiple of 100."],"reason":"The claim is close to a suitable estimate, so it is plausible but not necessarily correct.","resolution":"The exact count is 24 × 12 = 288 bottles. 290 is a reasonable-sized answer, but it is wrong as an exact count.","checkKind":"estimate"}];
const pow=n=>10n**BigInt(n);
function parse(value){
 let s=String(value).trim().replace(/[−–—]/g,'-');
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^([+-]?)(?:([0-9]{1,16})(?:\.([0-9]{1,16}))?|\.([0-9]{1,16}))$/);
 if(!m)return null;
 const w=m[2]||'0',f=m[3]||m[4]||'';
 return {n:(m[1]==='-'?-1n:1n)*BigInt(w+f),p:f.length};
}
function equivalent(a,b){const x=parse(a),y=parse(b);return !!x&&!!y&&x.n*pow(y.p)===y.n*pow(x.p);}
const hints={
 estimate:'Use rounded or compatible values to check the size of the answer.',
 unit:'Compare using the correct unit; convert quantities when necessary.',
 capacity:'Check the total available capacity against the requirement.',
 whole:'Consider whether the answer represents a whole object or person.',
 limit:'Compare the claim with the limits imposed by the original information.',
 sign:'Think about the direction of the change and whether negative values make sense.',
 direction:'Think about whether the original quantity should increase or decrease.',
 inverse:'Undo the calculation and compare with the original value.'
};
function gradeMethod(m,value){
 return value===m.method?{status:'correct',message:'Correct. This check is useful for the information given.'}:{status:'retry',message:hints[m.checkKind]||'Choose a check suited to the context.'};
}
function gradeCheck(m,value){
 return equivalent(value,m.answer)?{status:'correct',message:'Correct. The check gives '+m.checkDisplay+'.'}:{status:'retry',message:'Recheck the indicated calculation, including the place value and unit conversion.'};
}
function gradeVerdict(m,value){
 return value===m.valid?{status:'correct',message:m.valid?'Correct. The claim is reasonable in this context. This alone may not prove it is exactly correct.':'Correct. The claim does not make sense in this context.'}:{status:'retry',message:'Compare the claim with the check value. '+(hints[m.checkKind]||'Consider the context.')};
}
function gradeReason(m,value){
 return value===m.reason?{status:'correct',message:'Correct. This explains the conclusion.'}:{status:'retry',message:'Consider what the check establishes and what it does not. Choose the explanation supported by the information.'};
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,equivalent,gradeMethod,gradeCheck,gradeVerdict,gradeReason};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function setup(){
 const by=id=>document.getElementById('crc-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),context=by('context'),claim=by('claim'),methods=by('methods'),methodReveal=by('method-reveal'),methodFeedback=by('method-feedback'),checkPanel=by('check-panel'),checkPrompt=by('check-prompt'),checkForm=by('check-form'),answer=by('answer'),checkReveal=by('check-reveal'),checkFeedback=by('check-feedback'),verdictPanel=by('verdict-panel'),claimValue=by('claim-value'),checkValue=by('check-value'),reasonable=by('reasonable'),unreasonable=by('unreasonable'),verdictFeedback=by('verdict-feedback'),reasonPhase=by('reason-phase'),reasons=by('reasons'),reasonReveal=by('reason-reveal'),reasonFeedback=by('reason-feedback'),final=by('final'),resolution=by('resolution');
 let m,selected=null,checked=false,verdict=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearReason(){reasonPhase.hidden=true;reasons.replaceChildren();say(reasonFeedback,'');final.hidden=true;resolution.textContent='';}
 function clearVerdict(){
  checked=false;verdict=null;verdictPanel.hidden=true;claimValue.textContent='';checkValue.textContent='';say(verdictFeedback,'');
  for(const b of [reasonable,unreasonable]){b.setAttribute('aria-pressed','false');b.dataset.state='';}
  clearReason();
 }
 function clearCheck(){
  checkPanel.hidden=true;checkPrompt.textContent='';answer.value='';answer.removeAttribute('aria-invalid');say(checkFeedback,'');clearVerdict();
 }
 function load(){
  m=scenarios[Number(round.value)]||scenarios[0];selected=null;context.textContent=m.context;claim.textContent='Claim: '+m.claim;methods.replaceChildren();
  for(const o of m.methods){
   const b=el('button','crc-option',o);b.type='button';b.dataset.choice=o;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectMethod(o));methods.append(b);
  }
  say(methodFeedback,'');clearCheck();
 }
 function selectMethod(value,revealed=false){
  selected=value;clearCheck();const g=gradeMethod(m,value);
  for(const b of methods.children){const chosen=b.dataset.choice===value;b.setAttribute('aria-pressed',String(chosen));b.dataset.state=chosen&&g.status==='retry'?'retry':'';}
  say(methodFeedback,revealed?'Check revealed: '+m.method:g.message,revealed?'':g.status);
  if(g.status==='correct'){checkPanel.hidden=false;checkPrompt.textContent=m.checkPrompt;answer.focus();}
 }
 function submitCheck(revealed=false){
  if(selected!==m.method)return;clearVerdict();answer.removeAttribute('aria-invalid');const g=gradeCheck(m,answer.value);
  say(checkFeedback,revealed?'Check value revealed: '+m.checkDisplay+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){answer.setAttribute('aria-invalid','true');return;}
  checked=true;verdictPanel.hidden=false;claimValue.textContent=m.claim;checkValue.textContent=m.checkDisplay;reasonable.focus();
 }
 function chooseVerdict(value){
  if(!checked)return;verdict=value;clearReason();const g=gradeVerdict(m,value);
  reasonable.setAttribute('aria-pressed',String(value===true));unreasonable.setAttribute('aria-pressed',String(value===false));
  reasonable.dataset.state=value===true&&g.status==='retry'?'retry':'';unreasonable.dataset.state=value===false&&g.status==='retry'?'retry':'';
  say(verdictFeedback,g.message,g.status);
  if(g.status!=='correct')return;reasonPhase.hidden=false;
  for(const o of m.reasons){
   const b=el('button','crc-option',o);b.type='button';b.dataset.choice=o;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectReason(o));reasons.append(b);
  }
  if(reasons.children.length)reasons.children[0].focus();
 }
 function selectReason(value,revealed=false){
  if(!checked||verdict!==m.valid)return;
  const g=gradeReason(m,value);final.hidden=true;resolution.textContent='';
  for(const b of reasons.children){const chosen=b.dataset.choice===value;b.setAttribute('aria-pressed',String(chosen));b.dataset.state=chosen&&g.status==='retry'?'retry':'';}
  say(reasonFeedback,revealed?'Explanation revealed: '+m.reason:g.message,revealed?'':g.status);
  if(g.status==='correct'){resolution.textContent=m.resolution;final.hidden=false;}
 }
 methodReveal.addEventListener('click',()=>selectMethod(m.method,true));
 checkForm.addEventListener('submit',e=>{e.preventDefault();submitCheck();});
 checkReveal.addEventListener('click',()=>{answer.value=m.answer;submitCheck(true);});
 answer.addEventListener('input',()=>{answer.removeAttribute('aria-invalid');say(checkFeedback,'');clearVerdict();});
 reasonable.addEventListener('click',()=>chooseVerdict(true));unreasonable.addEventListener('click',()=>chooseVerdict(false));
 reasonReveal.addEventListener('click',()=>selectReason(m.reason,true));
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%scenarios.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
