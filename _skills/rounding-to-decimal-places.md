---
layout: skill
title: Rounding to Decimal Places
skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
objective: Round non-negative decimal numbers to a specified number of decimal places, including halfway cases, carrying and showing the requested precision with trailing zeros.
hero:
  left: '0.7'
  right: '0.70'
  caption: Equal numerical value, different numbers of decimal places.
video_id: ''
video_title: Rounding numbers to decimal places
video_plan:
- Recall tenths, hundredths, thousandths and ten-thousandths. Count decimal places from the decimal point, including zeros.
- Use a number line to round 6.374 to 1 decimal place and 8.376 to 2 decimal places. Compare the adjacent values and their halfway point.
- 'Explain the digit rule: retain the required number of decimal places and inspect the next digit. Digits 0–4 mean round down; digits 5–9 mean round up. For a non-negative number exactly halfway, use the larger value.'
- Include a carry into the whole-number part, such as 9.999 rounded to 2 decimal places = 10.00.
- Include trailing zeros, such as 4.004 rounded to 2 decimal places = 4.00, and 4.5 written to 3 decimal places = 4.500. Explain why the number of decimal places matters.
- 'Avoid double rounding: round directly to the required number of decimal places, not in successive stages.'
examples:
- heading: Round to one decimal place
  prompt: Round 6.374 to 1 decimal place.
  steps:
  - The two adjacent values with 1 decimal place are 6.3 and 6.4 (the lower value can equal the original).
  - The halfway point is 6.35.
  - 6.374 is 0.074 from 6.3 and 0.026 from 6.4.
  - Choose the nearer value, 6.4.
  - 'Write exactly 1 decimal place, including any required trailing zeros: 6.4.'
  answer: '6.4'
  note: The tenths digit is 3; the hundredths digit is 7, so round up to 6.4.
- heading: An exact halfway case
  prompt: Round 3.205 to 2 decimal places.
  steps:
  - The two adjacent values with 2 decimal places are 3.20 and 3.21 (the lower value can equal the original).
  - The halfway point is 3.205.
  - 3.205 is 0.005 from 3.20 and 0.005 from 3.21.
  - The number is exactly halfway, so round up.
  - 'Write exactly 2 decimal places, including any required trailing zeros: 3.21.'
  answer: '3.21'
  note: The third decimal digit is 5, so round up to 3.21. The zero in the hundredths place is counted as a digit.
- heading: Carry into the whole-number part
  prompt: Round 9.999 to 2 decimal places.
  steps:
  - The two adjacent values with 2 decimal places are 9.99 and 10.00 (the lower value can equal the original).
  - The halfway point is 9.995.
  - 9.999 is 0.009 from 9.99 and 0.001 from 10.00.
  - Choose the nearer value, 10.00.
  - 'Write exactly 2 decimal places, including any required trailing zeros: 10.00.'
  answer: '10.00'
  note: Both retained decimal digits are 9. The carry moves into the whole-number part, so the answer is 10.00, not 10.
- heading: Include trailing zeros
  prompt: Round 4.5 to 3 decimal places.
  steps:
  - The two adjacent values with 3 decimal places are 4.500 and 4.501 (the lower value can equal the original).
  - The halfway point is 4.5005.
  - 4.5 is 0 from 4.500 and 0.001 from 4.501.
  - The number is already at the lower value, so its numerical value is unchanged.
  - 'Write exactly 3 decimal places, including any required trailing zeros: 4.500.'
  answer: '4.500'
  note: The numerical value does not change. Write 4.500 to show three decimal places.
diagnostic:
- prompt: What is 7.368 rounded to 2 decimal places?
  options:
  - text: '7.36'
    correct: false
    feedback: The third decimal digit is 8, so round up.
  - text: '7.37'
    correct: true
    feedback: Correct. Keep two decimal places and round up because the third digit is 8.
  - text: '7.4'
    correct: false
    feedback: This is rounded to one decimal place, not two.
  - text: '7.368'
    correct: false
    feedback: This has three decimal places.
- prompt: Which is 4.004 rounded to exactly 2 decimal places?
  options:
  - text: '4'
    correct: false
    feedback: The numerical value is correct, but this does not show two decimal places.
  - text: '4.0'
    correct: false
    feedback: This shows one decimal place, not two.
  - text: '4.00'
    correct: true
    feedback: Correct. The third digit is 4, and two decimal places must be shown.
  - text: '4.01'
    correct: false
    feedback: The third decimal digit is 4, so do not round up.
- prompt: What is 2.7845 rounded to 2 decimal places?
  options:
  - text: '2.79'
    correct: false
    feedback: Look at the third decimal digit, 4. Do not round because of the later 5.
  - text: '2.8'
    correct: false
    feedback: This is rounded to one decimal place.
  - text: '2.785'
    correct: false
    feedback: This is rounded to three decimal places.
  - text: '2.78'
    correct: true
    feedback: Correct. The third decimal digit is 4, so keep the hundredths digit.
practice:
- heading: Round to one or two decimal places
  items:
  - prompt: Round 7.36 to 1 decimal place.
    answer_type: rounded
    answer: '7.4'
    decimal_places: 1
    input_hint: Write the answer with exactly 1 decimal place.
    solution: 7.36 lies between 7.3 and 7.4. The halfway point is 7.35. The distances are 0.06 and 0.04 respectively, so the nearest value is 7.4.
  - prompt: Round 12.342 to 1 decimal place.
    answer_type: rounded
    answer: '12.3'
    decimal_places: 1
    input_hint: Write the answer with exactly 1 decimal place.
    solution: 12.342 lies between 12.3 and 12.4. The halfway point is 12.35. The distances are 0.042 and 0.058 respectively, so the nearest value is 12.3.
  - prompt: Round 3.45 to 1 decimal place.
    answer_type: rounded
    answer: '3.5'
    decimal_places: 1
    input_hint: Write the answer with exactly 1 decimal place.
    solution: 3.45 lies exactly halfway between 3.4 and 3.5. Round up to 3.5.
  - prompt: Round 14.965 to 2 decimal places.
    answer_type: rounded
    answer: '14.97'
    decimal_places: 2
    input_hint: Write the answer with exactly 2 decimal places.
    solution: 14.965 lies exactly halfway between 14.96 and 14.97. Round up to 14.97.
- heading: Zeros, carrying and smaller decimal numbers
  items:
  - prompt: Round 2.7845 to 2 decimal places.
    answer_type: rounded
    answer: '2.78'
    decimal_places: 2
    input_hint: Write the answer with exactly 2 decimal places.
    solution: 2.7845 lies between 2.78 and 2.79. The halfway point is 2.785. The distances are 0.0045 and 0.0055 respectively, so the nearest value is 2.78.
  - prompt: Round 5.009 to 2 decimal places.
    answer_type: rounded
    answer: '5.01'
    decimal_places: 2
    input_hint: Write the answer with exactly 2 decimal places.
    solution: 5.009 lies between 5.00 and 5.01. The halfway point is 5.005. The distances are 0.009 and 0.001 respectively, so the nearest value is 5.01.
  - prompt: Round 0.00037 to 3 decimal places.
    answer_type: rounded
    answer: '0.000'
    decimal_places: 3
    input_hint: Write the answer with exactly 3 decimal places.
    solution: 0.00037 lies between 0.000 and 0.001. The halfway point is 0.0005. The distances are 0.00037 and 0.00063 respectively, so the nearest value is 0.000.
  - prompt: Round 3.9996 to 3 decimal places.
    answer_type: rounded
    answer: '4.000'
    decimal_places: 3
    input_hint: Write the answer with exactly 3 decimal places.
    solution: 3.9996 lies between 3.999 and 4.000. The halfway point is 3.9995. The distances are 0.0006 and 0.0004 respectively, so the nearest value is 4.000.
- heading: Precision and measurements
  items:
  - prompt: Round 4.3 to 3 decimal places.
    answer_type: rounded
    answer: '4.300'
    decimal_places: 3
    input_hint: Write the answer with exactly 3 decimal places.
    solution: '4.3 already has the required numerical value. Write it with exactly 3 decimal places: 4.300.'
  - prompt: Round 0.99995 to 4 decimal places.
    answer_type: rounded
    answer: '1.0000'
    decimal_places: 4
    input_hint: Write the answer with exactly 4 decimal places.
    solution: 0.99995 lies exactly halfway between 0.9999 and 1.0000. Round up to 1.0000.
  - prompt: A length is 0.3765 m. Round it to 3 decimal places.
    answer_type: rounded
    answer: '0.377'
    decimal_places: 3
    input_hint: Write the answer with exactly 3 decimal places.
    solution: 0.3765 lies exactly halfway between 0.376 and 0.377. Round up to 0.377.
    unit: m
  - prompt: A mass is 18.995 kg. Round it to 2 decimal places.
    answer_type: rounded
    answer: '19.00'
    decimal_places: 2
    input_hint: Write the answer with exactly 2 decimal places.
    solution: 18.995 lies exactly halfway between 18.99 and 19.00. Round up to 19.00.
    unit: kg
challenge:
  prompt: A measurement is 2.449 m. A pupil first rounds it to 2 decimal places and then rounds that new value to 1 decimal place. Find the first rounded value, the pupil’s second rounded value, and the value obtained by rounding 2.449 directly to 1 decimal place.
  answer_type: multi_part
  parts:
  - label: First rounded value (2 decimal places)
    answer_type: rounded
    answer: '2.45'
    decimal_places: 2
  - label: Pupil’s second rounded value (1 decimal place)
    answer_type: rounded
    answer: '2.5'
    decimal_places: 1
  - label: Direct rounding (1 decimal place)
    answer_type: rounded
    answer: '2.4'
    decimal_places: 1
  solution: Rounding 2.449 to 2 decimal places gives 2.45 (the third digit is 9). Rounding 2.45 to 1 decimal place gives 2.5, because the second decimal digit is now 5. However, rounding the original 2.449 directly to 1 decimal place gives 2.4, because its second decimal digit is 4. The two-stage result differs from the direct result. Always round the original number directly to the requested precision.
related:
- kind: Prerequisite
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Identify tenths, hundredths, thousandths and smaller place values.
- kind: Prerequisite
  title: Comparing and Ordering Decimals
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-decimals
  description: Compare decimal numbers using place-value columns.
- kind: Next skill
  title: Rounding to Significant Figures
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-significant-figures
  description: Round from the first non-zero digit to the stated precision.
- kind: Related skill
  title: Choosing Appropriate Accuracy
  skill_id: skill-number--accuracy-and-estimation--rounding--choosing-appropriate-accuracy
  description: Select suitable precision for a measurement or problem.
- kind: Related skill
  title: Understanding Rounding Intervals
  skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
  description: Understand which values give the same rounded result.
---
<style>
.rdp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr));gap:12px;margin:12px 0}
.rdp-example,.rdp-panel{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.rdp-example h4,.rdp-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rdp-small{font-size:.88rem;color:#526877}
.rdp-equation{font-weight:750;font-size:clamp(1.15rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.7;overflow-wrap:anywhere}
.rdp-line{padding:6px 0 0;overflow-x:auto;margin:12px 0;border-radius:8px;background:#f7fafb;border:1px solid #d9e4e8}
.rdp-axis{position:relative;height:106px;margin:0 43px;min-width:180px}
.rdp-track{height:3px;background:#23445e;position:absolute;top:57px;left:0;right:0;border-radius:2px}
.rdp-tick{position:absolute;top:49px;width:2px;height:19px;background:#23445e;transform:translateX(-50%)}
.rdp-tick.middle{background:#9e730f}
.rdp-tick-label{position:absolute;top:72px;color:#23445e;font-weight:700;font-variant-numeric:tabular-nums;font-size:.77rem;white-space:nowrap;transform:translateX(-50%)}
.rdp-tick-label.middle{color:#805a0c}
.rdp-point{position:absolute;top:50px;width:16px;height:16px;border:2px solid #fff;box-shadow:0 0 0 2px #097a6f;border-radius:50%;background:#097a6f;transform:translateX(-50%);z-index:2}
.rdp-marker-label{position:absolute;top:12px;transform:translateX(-50%);padding:3px 7px;border-radius:7px;background:#d5efe9;color:#075d55;font-size:.88rem;font-variant-numeric:tabular-nums;font-weight:750;white-space:nowrap}
.rdp-marker-label::after{content:"";position:absolute;left:50%;top:100%;height:14px;border-left:1.5px dashed #097a6f}
.rdp-distance-list{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}
.rdp-distance{background:#eef4f6;border-radius:7px;color:#23445e;font-weight:650;padding:6px 10px;font-variant-numeric:tabular-nums;font-size:.85rem}
.rdp-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.rdp-panel{margin-top:10px}.rdp-panel[hidden]{display:none!important}
.rdp-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.rdp-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 145px;color:#23445e}
.rdp-field select,.rdp-field input{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%;box-sizing:border-box}
.rdp-field input[aria-invalid=true]{border:2px solid #a63b25}
.rdp-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rdp-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rdp-choice{min-width:100px;font-size:1.05rem;font-variant-numeric:tabular-nums}
.rdp-choice[aria-pressed=true]{background:#d5efe9;color:#075d55;border:2px solid #08786f;padding:7px 12px}
.rdp-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.rdp-feedback[data-state=correct]{color:#075d55}.rdp-feedback[data-state=retry]{color:#a63b25}
.rdp-rule{padding:14px;background:#f7fafb;border:1px solid #d9e4e8;border-radius:10px;margin:12px 0}
.rdp-digits{display:flex;align-items:flex-end;gap:5px;flex-wrap:wrap;margin:10px 0;font-variant-numeric:tabular-nums}
.rdp-digit{border:1px solid #c6d7e1;background:#fff;border-radius:7px;font-size:1.15rem;min-width:2.1em;padding:6px;text-align:center;font-weight:750;color:#233f59}
.rdp-digit.target{background:#e1edf5;border-color:#6e9cb8}.rdp-digit.check{background:#fff1d5;border-color:#c79b4d}
.rdp-digit-key{display:flex;flex-wrap:wrap;gap:12px;color:#526877;font-size:.84rem}.rdp-key{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:middle}
.rdp-key.target{background:#e1edf5;border:1px solid #6e9cb8}.rdp-key.check{background:#fff1d5;border:1px solid #c79b4d}
@media(max-width:480px){.rdp-explorer,.rdp-panel{padding:10px}.rdp-btn{font-size:.87rem}.rdp-axis{margin:0 40px;min-width:180px}.rdp-tick-label{font-size:.72rem}}
.rdp-decimal-point{font-weight:800;color:#23445e;font-size:1.25rem;align-self:center}
.rdp-feedback[data-state=form]{color:#875417}
</style>

<div class="knowledge-text">
<h3>What are decimal places?</h3>
<p>Decimal places count digits after the decimal point. The first decimal place is tenths, the second is hundredths and the third is thousandths. When rounding to a fixed number of decimal places, choose the nearest value with the requested number of digits after the point.</p>
<div class="rdp-grid"><div class="rdp-example"><h4>Round to the nearest tenth</h4><p>Round 6.374 to 1 decimal place.</p><div class="rdp-line" role="img" aria-label="Number line from 6.3 to 6.4; halfway 6.35; marked number 6.374."><div class="rdp-axis"><div class="rdp-track"></div><span class="rdp-tick start" style="left:0%"></span><span class="rdp-tick-label start" style="left:0%">6.3</span><span class="rdp-tick middle" style="left:50%"></span><span class="rdp-tick-label middle" style="left:50%">6.35</span><span class="rdp-tick end" style="left:100%"></span><span class="rdp-tick-label end" style="left:100%">6.4</span><span class="rdp-point" style="left:74.00000%"></span><span class="rdp-marker-label" style="left:74.00000%">6.374</span></div></div><div class="rdp-distance-list"><span class="rdp-distance">0.074 from 6.3</span><span class="rdp-distance">0.026 from 6.4</span></div><p class="rdp-equation">6.374 ≈ 6.4</p><p>6.374 lies between 6.3 and 6.4. The halfway point is 6.35. The distances are 0.074 and 0.026 respectively, so the nearest value is 6.4.</p></div><div class="rdp-example"><h4>Round to the nearest hundredth</h4><p>Round 8.376 to 2 decimal places.</p><div class="rdp-line" role="img" aria-label="Number line from 8.37 to 8.38; halfway 8.375; marked number 8.376."><div class="rdp-axis"><div class="rdp-track"></div><span class="rdp-tick start" style="left:0%"></span><span class="rdp-tick-label start" style="left:0%">8.37</span><span class="rdp-tick middle" style="left:50%"></span><span class="rdp-tick-label middle" style="left:50%">8.375</span><span class="rdp-tick end" style="left:100%"></span><span class="rdp-tick-label end" style="left:100%">8.38</span><span class="rdp-point" style="left:60.00000%"></span><span class="rdp-marker-label" style="left:60.00000%">8.376</span></div></div><div class="rdp-distance-list"><span class="rdp-distance">0.006 from 8.37</span><span class="rdp-distance">0.004 from 8.38</span></div><p class="rdp-equation">8.376 ≈ 8.38</p><p>8.376 lies between 8.37 and 8.38. The halfway point is 8.375. The distances are 0.006 and 0.004 respectively, so the nearest value is 8.38.</p></div></div>
<h3>Use the place-value rule</h3>
<div class="rdp-rule"><p><strong>Round 5.2864 to 2 decimal places.</strong></p><div class="rdp-digits" aria-label="Digits 5 point 2 8 6 4; the hundredths digit 8 is highlighted in blue, the thousandths digit 6 is highlighted in amber"><span class="rdp-digit">5</span><span class="rdp-decimal-point">.</span><span class="rdp-digit">2</span><span class="rdp-digit target">8</span><span class="rdp-digit check">6</span><span class="rdp-digit">4</span></div><div class="rdp-digit-key"><span><span class="rdp-key target"></span>Rounding digit</span><span><span class="rdp-key check"></span>Digit immediately to its right</span></div><ol><li>Count two digits after the decimal point: the second digit is 8.</li><li>Look at the next digit (6).</li><li>If this digit is 0, 1, 2, 3 or 4, keep the rounding digit. If it is 5, 6, 7, 8 or 9, round up, carrying if necessary.</li><li>Remove all digits beyond the requested place. The answer has exactly two decimal places.</li></ol><p class="rdp-equation">5.2864 ≈ 5.29</p></div>
<h3>Halfway cases, carrying and trailing zeros</h3>
<div class="rdp-grid"><div class="rdp-example"><h4>Round up at halfway</h4><p>Round 3.205 to 2 decimal places.</p><div class="rdp-line" role="img" aria-label="Number line from 3.20 to 3.21; halfway 3.205; marked number 3.205."><div class="rdp-axis"><div class="rdp-track"></div><span class="rdp-tick start" style="left:0%"></span><span class="rdp-tick-label start" style="left:0%">3.20</span><span class="rdp-tick middle" style="left:50%"></span><span class="rdp-tick-label middle" style="left:50%">3.205</span><span class="rdp-tick end" style="left:100%"></span><span class="rdp-tick-label end" style="left:100%">3.21</span><span class="rdp-point" style="left:50.00000%"></span><span class="rdp-marker-label" style="left:50.00000%">3.205</span></div></div><div class="rdp-distance-list"><span class="rdp-distance">0.005 from 3.20</span><span class="rdp-distance">0.005 from 3.21</span></div><p class="rdp-equation">3.205 ≈ 3.21</p><p>3.205 lies exactly halfway between 3.20 and 3.21. Round up to 3.21.</p></div><div class="rdp-example"><h4>Carry into the whole-number part</h4><p>Round 9.999 to 2 decimal places.</p><div class="rdp-line" role="img" aria-label="Number line from 9.99 to 10.00; halfway 9.995; marked number 9.999."><div class="rdp-axis"><div class="rdp-track"></div><span class="rdp-tick start" style="left:0%"></span><span class="rdp-tick-label start" style="left:0%">9.99</span><span class="rdp-tick middle" style="left:50%"></span><span class="rdp-tick-label middle" style="left:50%">9.995</span><span class="rdp-tick end" style="left:100%"></span><span class="rdp-tick-label end" style="left:100%">10.00</span><span class="rdp-point" style="left:90.00000%"></span><span class="rdp-marker-label" style="left:90.00000%">9.999</span></div></div><div class="rdp-distance-list"><span class="rdp-distance">0.009 from 9.99</span><span class="rdp-distance">0.001 from 10.00</span></div><p class="rdp-equation">9.999 ≈ 10.00</p><p>9.999 lies between 9.99 and 10.00. The halfway point is 9.995. The distances are 0.009 and 0.001 respectively, so the nearest value is 10.00.</p></div><div class="rdp-example"><h4>Round to zero</h4><p>Round 0.00037 to 3 decimal places.</p><div class="rdp-line" role="img" aria-label="Number line from 0.000 to 0.001; halfway 0.0005; marked number 0.00037."><div class="rdp-axis"><div class="rdp-track"></div><span class="rdp-tick start" style="left:0%"></span><span class="rdp-tick-label start" style="left:0%">0.000</span><span class="rdp-tick middle" style="left:50%"></span><span class="rdp-tick-label middle" style="left:50%">0.0005</span><span class="rdp-tick end" style="left:100%"></span><span class="rdp-tick-label end" style="left:100%">0.001</span><span class="rdp-point" style="left:37.00000%"></span><span class="rdp-marker-label" style="left:37.00000%">0.00037</span></div></div><div class="rdp-distance-list"><span class="rdp-distance">0.00037 from 0.000</span><span class="rdp-distance">0.00063 from 0.001</span></div><p class="rdp-equation">0.00037 ≈ 0.000</p><p>0.00037 lies between 0.000 and 0.001. The halfway point is 0.0005. The distances are 0.00037 and 0.00063 respectively, so the nearest value is 0.000.</p></div><div class="rdp-example"><h4>Write the requested precision</h4><p>Round 4.5 to 3 decimal places.</p><div class="rdp-line" role="img" aria-label="Number line from 4.500 to 4.501; halfway 4.5005; marked number 4.5."><div class="rdp-axis"><div class="rdp-track"></div><span class="rdp-tick start" style="left:0%"></span><span class="rdp-tick-label start" style="left:0%">4.500</span><span class="rdp-tick middle" style="left:50%"></span><span class="rdp-tick-label middle" style="left:50%">4.5005</span><span class="rdp-tick end" style="left:100%"></span><span class="rdp-tick-label end" style="left:100%">4.501</span><span class="rdp-point" style="left:0.00000%"></span><span class="rdp-marker-label" style="left:0.00000%">4.5</span></div></div><div class="rdp-distance-list"><span class="rdp-distance">0 from 4.500</span><span class="rdp-distance">0.001 from 4.501</span></div><p class="rdp-equation">4.5 = 4.500</p><p>4.5 already has the required numerical value. Write it with exactly 3 decimal places: 4.500.</p></div></div>
<p>For non-negative numbers, an exact halfway case rounds to the greater value. When the numerical value is already correct, write any trailing zeros needed to show the specified number of decimal places. For example, 4.004 to 2 decimal places is 4.00, not 4 or 4.0.</p>
<h3>Explore rounding on a number line</h3>
<p>Choose one of the twelve examples or enter your own number. Find the adjacent values and their halfway point, then enter your rounded answer with exactly the required number of decimal places.</p>
<div class="rdp-explorer" id="rdp-explorer">
 <div class="rdp-controls"><label class="rdp-field" for="rdp-round">Choose an example<select id="rdp-round"><option value="0">Example 1</option><option value="1">Example 2</option><option value="2">Example 3</option><option value="3">Example 4</option><option value="4">Example 5</option><option value="5">Example 6</option><option value="6">Example 7</option><option value="7">Example 8</option><option value="8">Example 9</option><option value="9">Example 10</option><option value="10">Example 11</option><option value="11">Example 12</option><option value="custom">Custom example</option></select></label><button class="rdp-btn secondary" id="rdp-next" type="button">Next example</button><button class="rdp-btn secondary" id="rdp-reset" type="button">Reset</button></div>
 <details class="rdp-panel"><summary><strong>Use your own decimal</strong></summary><form id="rdp-custom-form" novalidate><div class="rdp-controls"><label class="rdp-field" for="rdp-custom-n">Non-negative number<input id="rdp-custom-n" type="text" inputmode="decimal" autocomplete="off" maxlength="17"></label><label class="rdp-field" for="rdp-custom-p">Round to<select id="rdp-custom-p"><option value="1">1 decimal place</option><option value="2">2 decimal places</option><option value="3">3 decimal places</option><option value="4">4 decimal places</option></select></label><button type="submit" class="rdp-btn">Use number</button></div></form><p class="rdp-feedback" id="rdp-custom-feedback" role="status"></p></details>
 <div class="rdp-panel"><h4>1. Identify the adjacent values and halfway point</h4><p class="rdp-equation" id="rdp-problem" aria-live="polite"></p><p class="rdp-small">Find the greatest number with the specified decimal places no larger than the original, the next value, and the halfway point.</p><form id="rdp-bounds-form" novalidate><div class="rdp-controls"><label class="rdp-field" for="rdp-lower">Lower value<input type="text" id="rdp-lower" inputmode="decimal" autocomplete="off" maxlength="17"></label><label class="rdp-field" for="rdp-upper">Next value<input type="text" id="rdp-upper" inputmode="decimal" autocomplete="off" maxlength="17"></label><label class="rdp-field" for="rdp-mid">Halfway point<input type="text" id="rdp-mid" inputmode="decimal" autocomplete="off" maxlength="17"></label></div><div class="rdp-controls"><button type="submit" class="rdp-btn">Check values</button><button class="rdp-btn secondary" id="rdp-bounds-reveal" type="button">Reveal values</button></div></form><p class="rdp-feedback" id="rdp-bounds-feedback" role="status"></p></div>
 <div class="rdp-panel" id="rdp-answer-panel" hidden><h4>2. Write the rounded number</h4><div id="rdp-line"></div><div class="rdp-distance-list" id="rdp-distances"></div><p>Enter the nearer value (round up if halfway) with the exact number of decimal places specified.</p><form id="rdp-answer-form" novalidate><div class="rdp-controls"><label class="rdp-field" for="rdp-answer">Rounded answer<input id="rdp-answer" type="text" inputmode="decimal" autocomplete="off" maxlength="17"></label><button class="rdp-btn" type="submit">Check answer</button><button class="rdp-btn secondary" id="rdp-answer-reveal" type="button">Reveal answer</button></div></form><p class="rdp-feedback" id="rdp-answer-feedback" role="status"></p><div id="rdp-digits"></div><div id="rdp-result" aria-live="polite"></div></div>
 <noscript><p>The interactive activity requires JavaScript. Follow the worked number-line examples above.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> forgetting trailing zeros, looking at the wrong digit, or rounding in stages. To round 2.7845 to 2 decimal places, inspect the third digit (4), not the fourth digit (5). The answer is 2.78. Round directly to the requested precision.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall decimal place value and comparing and ordering decimal numbers.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {s:'6.374',dp:1},{s:'2.842',dp:1},{s:'7.65',dp:1},{s:'8.376',dp:2},
 {s:'3.205',dp:2},{s:'4.004',dp:2},{s:'9.999',dp:2},{s:'0.00049',dp:3},
 {s:'0.07895',dp:3},{s:'4.5',dp:3},{s:'2.1200',dp:2},{s:'0.99995',dp:4}
];
function pow(n){return 10n**BigInt(n);}
function parse(s){
 const text=String(s).trim();if(!/^(?:\d{1,9}(?:\.\d{1,8})?|\.\d{1,8})$/.test(text))return null;
 let [w,f='']=text.split('.');w=(w||'0').replace(/^0+(?=\d)/,'');
 return {i:BigInt(w+f),places:f.length,display:w+(f.length?'.'+f:'')};
}
function format(i,dp,trim=false){
 if(dp===0)return String(i);
 const digits=String(i).padStart(dp+1,'0'),w=digits.slice(0,-dp),f=digits.slice(-dp);
 const dec=trim?f.replace(/0+$/,''):f;return w+(dec?'.'+dec:'');
}
function model(s,dp){
 const q=parse(s);
 if(!q||q.i/pow(q.places)>=100000000n||!Number.isInteger(dp)||dp<1||dp>4)throw new Error('Enter a non-negative number with up to 8 whole-number digits and 8 decimal places, then choose 1–4 decimal places.');
 const scale=Math.max(q.places,dp+1),n=q.i*pow(scale-q.places),step=pow(scale-dp);
 const lo=n/step,lower=lo*step,upper=lower+step,mid=lower+step/2n,down=n-lower,up=upper-n;
 const result=(down<up?lower:upper)/step,checkDigit=Number(n/pow(scale-dp-1)%10n),targetDigit=Number(n/step%10n);
 return {source:q.display,sourcePlaces:q.places,dp,scale,n,step,lower,upper,mid,down,up,result,checkDigit,targetDigit,
  exact:down===0n,tie:down===up,position:Number(down)*100/Number(step),
  lowerText:format(lo,dp),upperText:format(lo+1n,dp),midText:format(mid,scale,true),answer:format(result,dp),downText:format(down,scale,true),upText:format(up,scale,true)};
}
function equalValue(s,i,scale){
 const p=parse(s);return p!==null&&p.i*pow(scale)===i*pow(p.places);
}
function gradeBounds(m,a,b,c){
 if(!equalValue(a,m.lower,m.scale))return {status:'retry',field:'lower',message:'Find the greatest value with '+m.dp+' decimal place'+(m.dp===1?'':'s')+' no larger than '+m.source+'.'};
 if(!equalValue(b,m.upper,m.scale))return {status:'retry',field:'upper',message:'Add '+format(m.step,m.scale,true)+' to the lower value to get the next value.'};
 if(!equalValue(c,m.mid,m.scale))return {status:'retry',field:'mid',message:'The halfway point is '+format(m.step/2n,m.scale,true)+' above the lower value.'};
 return {status:'correct',message:'Correct. These are the adjacent values and their halfway point.'};
}
function explain(m){
 if(m.exact)return m.source+' already has the required numerical value. Write exactly '+m.dp+' decimal place'+(m.dp===1?'':'s')+': '+m.answer+'.';
 if(m.tie)return m.source+' is exactly halfway. Round up to '+m.answer+'.';
 return m.source+' is '+m.downText+' from '+m.lowerText+' and '+m.upText+' from '+m.upperText+', so the nearest value is '+m.answer+'.';
}
function gradeAnswer(m,value){
 const p=parse(value);
 if(!p)return {status:'retry',message:'Enter a decimal number.'};
 if(!equalValue(value,m.result,m.dp))return {status:'retry',message:m.tie?'The number is exactly halfway. Round to the greater value.':m.exact?'The numerical value should stay the same.':'Compare the distances, or check the digit immediately after the requested decimal place.'};
 if(p.places!==m.dp)return {status:'form',message:'Correct value, but write exactly '+m.dp+' decimal place'+(m.dp===1?'':'s')+'. Include trailing zeros if needed.'};
 return {status:'correct',message:explain(m)};
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function makeLine(m){
 const box=el('div','rdp-line');box.setAttribute('role','img');box.setAttribute('aria-label','Number line from '+m.lowerText+' to '+m.upperText+', midpoint '+m.midText+', marked number '+m.source+'.');
 const axis=el('div','rdp-axis'),track=el('div','rdp-track');axis.append(track);
 const labelLength=Math.max(...[m.source,m.lowerText,m.upperText,m.midText].map(s=>s.length));
 if(labelLength>8){axis.style.minWidth=Math.max(200,labelLength*16)+'px';axis.style.marginInline=Math.max(50,labelLength*4.7)+'px';}
 for(const [pos,label,cls] of [[0,m.lowerText,'start'],[50,m.midText,'middle'],[100,m.upperText,'end']]){
  const tick=el('span','rdp-tick '+cls);tick.style.left=pos+'%';axis.append(tick);
  const text=el('span','rdp-tick-label '+cls,label);text.style.left=pos+'%';axis.append(text);
 }
 const point=el('span','rdp-point');point.style.left=m.position+'%';axis.append(point);
 const marker=el('span','rdp-marker-label',m.source);marker.style.left=m.position+'%';axis.append(marker);box.append(axis);
 return box;
}
function makeDigits(m){
 const [w,f='']=m.source.split('.'),digits=f.padEnd(m.dp+1,'0'),box=el('div','rdp-digits');
 box.setAttribute('aria-label','The rounding digit is '+m.targetDigit+'; the following digit is '+m.checkDigit+'.');
 for(const digit of w)box.append(el('span','rdp-digit',digit));
 box.append(el('span','rdp-decimal-point','.'));
 for(const [i,digit] of [...digits].entries())box.append(el('span','rdp-digit'+(i===m.dp-1?' target':i===m.dp?' check':''),digit));
 return box;
}
if(typeof module==='object'&&module.exports)module.exports={rounds,parse,format,model,equalValue,gradeBounds,gradeAnswer,explain,makeLine,makeDigits};
if(typeof document==='undefined')return;
function setup(){
 const by=id=>document.getElementById('rdp-'+id);
 const round=by('round'),next=by('next'),reset=by('reset'),problem=by('problem'),customN=by('custom-n'),customP=by('custom-p'),customForm=by('custom-form'),customFeedback=by('custom-feedback'),lower=by('lower'),upper=by('upper'),mid=by('mid'),boundsForm=by('bounds-form'),boundsReveal=by('bounds-reveal'),boundsFeedback=by('bounds-feedback'),answerPanel=by('answer-panel'),line=by('line'),distances=by('distances'),answer=by('answer'),answerForm=by('answer-form'),answerReveal=by('answer-reveal'),answerFeedback=by('answer-feedback'),result=by('result'),digitChart=by('digits');
 if(!round)return;
 let m;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearAnswer(){
  answerPanel.hidden=true;line.replaceChildren();distances.replaceChildren();result.replaceChildren();digitChart.replaceChildren();answer.value='';answer.removeAttribute('aria-invalid');say(answerFeedback,'');
 }
 function load(s,dp){
  m=model(s,dp);problem.textContent='Round '+m.source+' to '+dp+' decimal place'+(dp===1?'':'s')+'.';
  lower.value=upper.value=mid.value='';for(const f of [lower,upper,mid])f.removeAttribute('aria-invalid');say(boundsFeedback,'');clearAnswer();
 }
 function showLine(){
  line.append(makeLine(m));
  distances.append(el('span','rdp-distance',m.downText+' away from '+m.lowerText),el('span','rdp-distance',m.upText+' away from '+m.upperText));
  answerPanel.hidden=false;
 }
 function submitBounds(revealed=false){
  clearAnswer();const g=gradeBounds(m,lower.value,upper.value,mid.value);
  for(const f of [lower,upper,mid])f.removeAttribute('aria-invalid');
  say(boundsFeedback,revealed?'The adjacent values and halfway point are revealed.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){({lower,upper,mid})[g.field].setAttribute('aria-invalid','true');return;}showLine();
 }
 function showResult(revealed=false){
  const g=gradeAnswer(m,answer.value);say(answerFeedback,revealed?'Answer revealed: '+m.answer+'.':g.message,revealed?'':g.status);
  result.replaceChildren();digitChart.replaceChildren();answer.removeAttribute('aria-invalid');
  if(g.status==='retry'){answer.setAttribute('aria-invalid','true');return;}
  if(g.status!=='correct')return;
  digitChart.append(makeDigits(m));
  result.append(el('p','rdp-equation',m.source+(m.exact?' = ':' ≈ ')+m.answer),
   el('p','rdp-small',m.sourcePlaces<m.dp?'The numerical value does not change; add zeros to show the requested decimal places.':m.exact?'The numerical value is unchanged. Keep exactly the requested decimal places.':'The digit immediately after decimal place '+m.dp+' is '+m.checkDigit+'. '+(m.checkDigit>=5?'Round up, carrying if needed.':'Keep the rounding digit.')+' Write exactly '+m.dp+' decimal place'+(m.dp===1?'':'s')+'.'));
 }
 function preset(){const r=rounds[Number(round.value)]||rounds[0];customN.value=r.s;customP.value=String(r.dp);say(customFeedback,'');load(r.s,r.dp);}
 customForm.addEventListener('submit',event=>{event.preventDefault();try{load(customN.value,Number(customP.value));round.value='custom';say(customFeedback,'Custom example loaded.');}catch(e){say(customFeedback,e.message,'retry');}});
 for(const f of [lower,upper,mid])f.addEventListener('input',()=>{f.removeAttribute('aria-invalid');clearAnswer();say(boundsFeedback,'');});
 boundsForm.addEventListener('submit',event=>{event.preventDefault();submitBounds();});
 boundsReveal.addEventListener('click',()=>{lower.value=m.lowerText;upper.value=m.upperText;mid.value=m.midText;submitBounds(true);});
 answer.addEventListener('input',()=>{say(answerFeedback,'');answer.removeAttribute('aria-invalid');result.replaceChildren();digitChart.replaceChildren();});
 answerForm.addEventListener('submit',event=>{event.preventDefault();showResult();});
 answerReveal.addEventListener('click',()=>{answer.value=m.answer;showResult(true);});
 round.addEventListener('change',()=>{if(round.value==='custom'){say(customFeedback,'Enter your number and choose a precision below.');return;}preset();});
 next.addEventListener('click',()=>{round.value=round.value==='custom'?'0':String((Number(round.value)+1)%rounds.length);preset();});
 reset.addEventListener('click',()=>{load(m.source,m.dp);say(customFeedback,'');});preset();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
