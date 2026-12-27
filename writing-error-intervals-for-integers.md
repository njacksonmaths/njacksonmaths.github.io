---
layout: skill
title: Writing Error Intervals for Integers
skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-integers
objective: Find lower and upper bounds for positive measurements rounded to whole units or named integer multiples, and express the possible original values using a double inequality.
hero:
  left: 100 ÷ 2
  right: '50'
  caption: '600 to nearest 100: 550 ≤ x < 650.'
video_id: ''
video_title: Writing error intervals for integer-rounded measurements
video_plan:
- 'Recap the rounding interval for 38 to the nearest whole number: halfway points 37.5 and 38.5.'
- Introduce double inequality notation, using a filled circle for the included lower bound and an open circle for the excluded upper bound.
- 'Model the method: find the rounding step, halve it, subtract from and add to the rounded value, then write the interval with the lower bound first.'
- Work through rounding to the nearest ten, hundred and thousand. Include a value such as 1000 rounded to the nearest thousand so pupils do not infer precision from the digits alone.
- Extend to other stated integer multiples such as nearest 5 and nearest 20. Distinguish a continuous measurement from a quantity restricted to integers.
- Check a proposed interval by testing the endpoints and a value just below the upper endpoint.
examples:
- heading: Nearest whole number
  prompt: A positive measurement x rounds to 38 to the nearest whole number. Write the error interval for x.
  steps:
  - 'Find half the rounding step: 1 ÷ 2 = 0.5.'
  - 'Lower bound: 38 − 0.5 = 37.5.'
  - 'Upper bound: 38 + 0.5 = 38.5.'
  - The lower bound is included; the upper bound is excluded. Write 37.5 ≤ x < 38.5.
  answer: 37.5 ≤ x < 38.5
  note: When rounding a continuous measurement to the nearest integer, its original value need not itself be an integer.
- heading: Nearest ten
  prompt: A positive measurement x rounds to 240 to the nearest 10. Write the error interval for x.
  steps:
  - 'Find half the rounding step: 10 ÷ 2 = 5.'
  - 'Lower bound: 240 − 5 = 235.'
  - 'Upper bound: 240 + 5 = 245.'
  - The lower bound is included; the upper bound is excluded. Write 235 ≤ x < 245.
  answer: 235 ≤ x < 245
  note: 235 rounds up to 240. 245 rounds up to 250, so it is not included.
- heading: Nearest hundred
  prompt: A positive measurement x rounds to 600 to the nearest 100. Write the error interval for x.
  steps:
  - 'Find half the rounding step: 100 ÷ 2 = 50.'
  - 'Lower bound: 600 − 50 = 550.'
  - 'Upper bound: 600 + 50 = 650.'
  - The lower bound is included; the upper bound is excluded. Write 550 ≤ x < 650.
  answer: 550 ≤ x < 650
  note: Use the stated precision, not the number of zeros in the rounded value.
- heading: Nearest thousand
  prompt: A positive measurement x rounds to 8000 to the nearest 1000. Write the error interval for x.
  steps:
  - 'Find half the rounding step: 1000 ÷ 2 = 500.'
  - 'Lower bound: 8000 − 500 = 7500.'
  - 'Upper bound: 8000 + 500 = 8500.'
  - The lower bound is included; the upper bound is excluded. Write 7500 ≤ x < 8500.
  answer: 7500 ≤ x < 8500
  note: The upper bound is 8500, but it cannot be the original measurement if it rounds to 8000.
diagnostic:
- prompt: A positive measurement x rounds to 52 to the nearest whole number. Which is the error interval?
  options:
  - text: 51 ≤ x < 53
    correct: false
    feedback: The bounds are half a unit from 52, not one full unit.
  - text: 51.5 ≤ x < 52.5
    correct: true
    feedback: Correct. Use half a unit and exclude the upper endpoint.
  - text: 51.5 < x ≤ 52.5
    correct: false
    feedback: The endpoint inclusions are reversed.
  - text: 51.5 ≤ x ≤ 52.5
    correct: false
    feedback: 52.5 rounds to 53, so it is excluded.
- prompt: A positive distance d rounds to 700 to the nearest 100. What is the upper bound?
  options:
  - text: '600'
    correct: false
    feedback: This is the neighbouring lower rounded number.
  - text: '700'
    correct: false
    feedback: This is the recorded value, not a bound.
  - text: '800'
    correct: false
    feedback: This is the next rounded number, not the halfway point.
  - text: '750'
    correct: true
    feedback: Correct. Half of 100 is 50; 700 + 50 = 750.
- prompt: A value rounds to 240 to the nearest 20. Which is the lower bound?
  options:
  - text: '230'
    correct: true
    feedback: Correct. Half of 20 is 10; 240 − 10 = 230.
  - text: '220'
    correct: false
    feedback: This is one full rounding step below 240.
  - text: '235'
    correct: false
    feedback: This would use half of 10.
  - text: '250'
    correct: false
    feedback: This is the upper bound.
practice:
- heading: Choose the correct double inequality
  items:
  - prompt: A positive number x rounds to 16 to the nearest whole number. Choose its error interval.
    answer_type: choice
    choices:
    - 15.5 ≤ x < 16.5
    - 15 ≤ x < 17
    - 15.5 < x ≤ 16.5
    - 15.5 ≤ x ≤ 16.5
    answer: 15.5 ≤ x < 16.5
    solution: The rounding step is 1. Half the step is 0.5. Lower bound = 16 − 0.5 = 15.5. Upper bound = 16 + 0.5 = 16.5. The lower bound rounds to 16, but the upper bound rounds to 17. Therefore 15.5 ≤ x < 16.5.
  - prompt: A positive number x rounds to 90 to the nearest 10. Choose its error interval.
    answer_type: choice
    choices:
    - 80 ≤ x < 100
    - 85 < x ≤ 95
    - 85 ≤ x < 95
    - 85 ≤ x ≤ 95
    answer: 85 ≤ x < 95
    solution: The rounding step is 10. Half the step is 5. Lower bound = 90 − 5 = 85. Upper bound = 90 + 5 = 95. The lower bound rounds to 90, but the upper bound rounds to 100. Therefore 85 ≤ x < 95.
  - prompt: A positive number x rounds to 400 to the nearest 100. Choose its error interval.
    answer_type: choice
    choices:
    - 399.5 ≤ x < 400.5
    - 350 ≤ x < 450
    - 300 ≤ x < 500
    - 350 < x ≤ 450
    answer: 350 ≤ x < 450
    solution: The rounding step is 100. Half the step is 50. Lower bound = 400 − 50 = 350. Upper bound = 400 + 50 = 450. The lower bound rounds to 400, but the upper bound rounds to 500. Therefore 350 ≤ x < 450.
  - prompt: A positive number x rounds to 9000 to the nearest 1000. Choose its error interval.
    answer_type: choice
    choices:
    - 8900 ≤ x < 9100
    - 8500 < x ≤ 9500
    - 8000 ≤ x < 10000
    - 8500 ≤ x < 9500
    answer: 8500 ≤ x < 9500
    solution: The rounding step is 1000. Half the step is 500. Lower bound = 9000 − 500 = 8500. Upper bound = 9000 + 500 = 9500. The lower bound rounds to 9000, but the upper bound rounds to 10000. Therefore 8500 ≤ x < 9500.
- heading: Write the error interval
  items:
  - prompt: A positive measurement x rounds to 73 to the nearest whole number. Write the error interval for x.
    answer_type: inequality
    answer: 72.5 ≤ x < 73.5
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 1. Half the step is 0.5. Lower bound = 73 − 0.5 = 72.5. Upper bound = 73 + 0.5 = 73.5. The lower bound rounds to 73, but the upper bound rounds to 74. Therefore 72.5 ≤ x < 73.5.
  - prompt: A positive measurement x rounds to 360 to the nearest 10. Write the error interval for x.
    answer_type: inequality
    answer: 355 ≤ x < 365
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 10. Half the step is 5. Lower bound = 360 − 5 = 355. Upper bound = 360 + 5 = 365. The lower bound rounds to 360, but the upper bound rounds to 370. Therefore 355 ≤ x < 365.
  - prompt: A positive measurement x rounds to 2500 to the nearest 100. Write the error interval for x.
    answer_type: inequality
    answer: 2450 ≤ x < 2550
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 100. Half the step is 50. Lower bound = 2500 − 50 = 2450. Upper bound = 2500 + 50 = 2550. The lower bound rounds to 2500, but the upper bound rounds to 2600. Therefore 2450 ≤ x < 2550.
  - prompt: A positive measurement x rounds to 15000 to the nearest 1000. Write the error interval for x.
    answer_type: inequality
    answer: 14500 ≤ x < 15500
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 1000. Half the step is 500. Lower bound = 15000 − 500 = 14500. Upper bound = 15000 + 500 = 15500. The lower bound rounds to 15000, but the upper bound rounds to 16000. Therefore 14500 ≤ x < 15500.
- heading: Error intervals in context and other rounding steps
  items:
  - prompt: The mass m of a parcel in kilograms is 24 kg to the nearest kilogram. Write the error interval for m.
    answer_type: inequality
    answer: 23.5 ≤ m < 24.5
    variable: m
    input_hint: Write a double inequality using m, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 1. Half the step is 0.5. Lower bound = 24 − 0.5 = 23.5. Upper bound = 24 + 0.5 = 24.5. The lower bound rounds to 24, but the upper bound rounds to 25. Therefore 23.5 ≤ m < 24.5.
  - prompt: A distance d in metres is 180 m to the nearest 10 m. Write the error interval for d.
    answer_type: inequality
    answer: 175 ≤ d < 185
    variable: d
    input_hint: Write a double inequality using d, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 10. Half the step is 5. Lower bound = 180 − 5 = 175. Upper bound = 180 + 5 = 185. The lower bound rounds to 180, but the upper bound rounds to 190. Therefore 175 ≤ d < 185.
  - prompt: A length l in centimetres is 65 cm to the nearest 5 cm. Write the error interval for l.
    answer_type: inequality
    answer: 62.5 ≤ l < 67.5
    variable: l
    input_hint: Write a double inequality using l, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 5. Half the step is 2.5. Lower bound = 65 − 2.5 = 62.5. Upper bound = 65 + 2.5 = 67.5. The lower bound rounds to 65, but the upper bound rounds to 70. Therefore 62.5 ≤ l < 67.5.
  - prompt: A positive price p in pounds is reported as £500 to the nearest £100. Write the error interval for p.
    answer_type: inequality
    answer: 450 ≤ p < 550
    variable: p
    input_hint: Write a double inequality using p, ≤ and <. You can type <= for ≤.
    solution: The rounding step is 100. Half the step is 50. Lower bound = 500 − 50 = 450. Upper bound = 500 + 50 = 550. The lower bound rounds to 500, but the upper bound rounds to 600. Therefore 450 ≤ p < 550.
challenge:
  prompt: A positive length x in cm rounds to 240 cm to the nearest 20 cm and to 250 cm to the nearest 10 cm. Write both error intervals, then write the single double inequality representing the values of x that satisfy both statements.
  answer_type: multi_part
  parts:
  - label: Interval from rounding to nearest 20
    answer_type: inequality
    answer: 230 ≤ x < 250
    variable: x
    input_hint: Use x and inequality signs.
  - label: Interval from rounding to nearest 10
    answer_type: inequality
    answer: 245 ≤ x < 255
    variable: x
    input_hint: Use x and inequality signs.
  - label: Combined interval
    answer_type: inequality
    answer: 245 ≤ x < 250
    variable: x
    input_hint: Use x and inequality signs.
  solution: 'For nearest 20, the half-step is 10: 230 ≤ x < 250. For nearest 10, the half-step is 5: 245 ≤ x < 255. Both statements are true only for their overlap, which starts at 245 (included) and ends at 250 (excluded). Therefore 245 ≤ x < 250.'
related:
- kind: Prerequisite
  title: Understanding Rounding Intervals
  skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
  description: Identify the values that produce the same rounded result.
- kind: Next skill
  title: Writing Error Intervals for Decimal Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-decimal-values
  description: Write intervals for numbers rounded to decimal places or significant figures.
- kind: Related skill
  title: Representing Double Inequalities on Number Lines
  skill_id: skill-algebra--inequalities--writing-and-representing-inequalities--representing-double-inequalities-on-number-lines
  description: Show bounded intervals with open and filled circles.
- kind: Related skill
  title: Finding Upper and Lower Bounds
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--finding-upper-and-lower-bounds
  description: Identify the extreme possible values from stated accuracy.
---
<style>
.wei-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.wei-card,.wei-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.wei-card h4,.wei-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.wei-small{font-size:.88rem;color:#526877}
.wei-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.wei-line{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;margin:12px 0;padding:8px 0;overflow-x:auto}
.wei-axis{position:relative;min-width:280px;height:122px;margin-inline:30px;font-variant-numeric:tabular-nums}
.wei-axis-line{position:absolute;top:63px;left:0;right:0;height:3px;border-radius:2px;background:#23445e}
.wei-interval{position:absolute;left:25%;width:50%;top:61px;height:7px;background:#138779;z-index:1;border-radius:4px}
.wei-tick{position:absolute;top:56px;width:2px;height:17px;background:#23445e;transform:translateX(-50%)}
.wei-tick-label{position:absolute;top:79px;transform:translateX(-50%);font-size:.79rem;white-space:nowrap;color:#23445e;font-weight:650}
.wei-tick-label.centre{font-weight:800;color:#075d55}
.wei-bound{position:absolute;top:56px;width:17px;height:17px;border:2px solid #08786f;border-radius:50%;background:#08786f;box-sizing:border-box;transform:translateX(-50%);z-index:2}
.wei-bound.open{background:#fff}.wei-bound.end{left:75%}.wei-bound.start{left:25%}
.wei-candidate{position:absolute;top:35px;transform:translateX(-50%);height:16px;width:16px;display:flex;align-items:center;justify-content:center;color:#23445e;font-size:1.05rem;z-index:3}
.wei-candidate.good{color:#08786f}.wei-candidate.bad{color:#a63b25}
.wei-candidate-label{position:absolute;top:2px;transform:translateX(-50%);background:#e0ebf2;border:1px solid #94b1c6;border-radius:6px;color:#23445e;font-size:.8rem;font-weight:800;padding:3px 7px;white-space:nowrap;z-index:3}
.wei-key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.82rem;color:#526877;margin:8px 0}
.wei-key-dot{display:inline-block;width:12px;height:12px;border:2px solid #08786f;border-radius:50%;background:#08786f;margin-right:5px;vertical-align:middle;box-sizing:border-box}
.wei-key-dot.open{background:#fff}
.wei-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.wei-panel{margin-top:10px}.wei-panel[hidden],.wei-phase[hidden]{display:none!important}
.wei-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.wei-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.wei-field select,.wei-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.wei-field input[aria-invalid=true]{border:2px solid #a63b25}
.wei-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.wei-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.wei-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.wei-btn:focus-visible,.wei-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.wei-options{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.wei-option{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere;text-align:center}
.wei-option[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.wei-option[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.wei-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.wei-feedback[data-state=correct]{color:#075d55}.wei-feedback[data-state=retry]{color:#a63b25}
.wei-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
.wei-interval-summary{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
@media(max-width:480px){.wei-explorer,.wei-panel{padding:10px}.wei-btn{font-size:.87rem}.wei-axis{min-width:268px;margin-inline:30px}}
@media print{.wei-controls,.wei-options,.wei-feedback{display:none!important}}

.wei-symbol-builder{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:15px 0;padding:12px;border:1px solid #c5d7e0;border-radius:9px;background:#f7fafb;font-size:clamp(1.15rem,4vw,1.6rem);font-weight:800;color:#23445e;font-variant-numeric:tabular-nums}
.wei-symbol-builder select{font:inherit;color:#23445e;background:#fff;border:1px solid #a6bdc6;border-radius:7px;padding:7px;min-width:72px;text-align:center}
.wei-symbol-builder select[aria-invalid=true]{border:2px solid #a63b25}
.wei-equation-explain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.wei-equation-explain>div{background:#e4f4ef;border:1px solid #aacfc6;border-radius:8px;color:#075d55;padding:10px;min-width:0}
.wei-symbol{display:block;font-size:1.3rem;font-weight:800}
.wei-field[hidden]{display:none!important}
.wei-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.wei-custom summary{cursor:pointer;color:#23445e;font-weight:750}
@media(max-width:480px){.wei-symbol-builder{gap:5px;padding:8px}.wei-symbol-builder select{min-width:63px;padding:6px}}
</style>

<div class="knowledge-text">
<h3>What is an error interval?</h3>
<p>An error interval describes all possible original values of a rounded measurement. The rounding has lost some information, so we cannot generally recover one exact value. Instead, we find the lower and upper bounds and use inequality symbols.</p>
<p>This lesson considers <strong>positive measurements</strong> rounded to whole units or specified integer multiples, using the usual school rule that positive halfway values round up.</p>
<div class="wei-card"><h4>A measurement x rounds to 240 to the nearest 10</h4><div class="wei-line" role="img" aria-label="235 ≤ x &lt; 245. The lower endpoint is filled and the upper endpoint is open."><div class="wei-axis"><div class="wei-axis-line"></div><div class="wei-interval"></div><span class="wei-tick" style="left:0%"></span><span class="wei-tick-label" style="left:0%">230</span><span class="wei-tick" style="left:25%"></span><span class="wei-tick-label" style="left:25%">235</span><span class="wei-tick" style="left:50%"></span><span class="wei-tick-label centre" style="left:50%">240</span><span class="wei-tick" style="left:75%"></span><span class="wei-tick-label" style="left:75%">245</span><span class="wei-tick" style="left:100%"></span><span class="wei-tick-label" style="left:100%">250</span><span class="wei-bound start"></span><span class="wei-bound open end"></span></div></div>
<div class="wei-key"><span><span class="wei-key-dot"></span>Included lower endpoint</span><span><span class="wei-key-dot open"></span>Excluded upper endpoint</span></div>
<p class="wei-eq">235 ≤ x &lt; 245</p>
<div class="wei-equation-explain"><div><span class="wei-symbol">235 ≤ x</span>235 is allowed: x is greater than or equal to 235.</div><div><span class="wei-symbol">x &lt; 245</span>245 is not allowed: x is strictly less than 245.</div></div>
<p>235 rounds up to 240, and 245 rounds up to 250. The filled and open circles show which endpoints are included.</p>
</div>
<h3>Find the bounds and write the inequality</h3>
<ol><li>Identify the rounding step from the stated accuracy.</li><li>Divide the step by 2.</li><li>Subtract this amount from the reported value to find the lower bound.</li><li>Add it to the reported value to find the upper bound.</li><li>Write the smallest bound first, with the variable in the middle: <strong>lower bound ≤ x &lt; upper bound</strong>.</li></ol>
<div class="wei-grid"><div class="wei-card"><h4>Nearest whole number</h4><p><strong>38 to the nearest whole number</strong></p><div class="wei-line" role="img" aria-label="37.5 ≤ x &lt; 38.5. The lower endpoint is filled and the upper endpoint is open."><div class="wei-axis"><div class="wei-axis-line"></div><div class="wei-interval"></div><span class="wei-tick" style="left:0%"></span><span class="wei-tick-label" style="left:0%">37</span><span class="wei-tick" style="left:25%"></span><span class="wei-tick-label" style="left:25%">37.5</span><span class="wei-tick" style="left:50%"></span><span class="wei-tick-label centre" style="left:50%">38</span><span class="wei-tick" style="left:75%"></span><span class="wei-tick-label" style="left:75%">38.5</span><span class="wei-tick" style="left:100%"></span><span class="wei-tick-label" style="left:100%">39</span><span class="wei-bound start"></span><span class="wei-bound open end"></span></div></div><p>Half of 1 = 0.5.</p><p>38 − 0.5 = 37.5</p><p>38 + 0.5 = 38.5</p><p class="wei-interval-summary">37.5 ≤ x &lt; 38.5</p></div><div class="wei-card"><h4>Nearest hundred</h4><p><strong>600 to the nearest 100</strong></p><div class="wei-line" role="img" aria-label="550 ≤ x &lt; 650. The lower endpoint is filled and the upper endpoint is open."><div class="wei-axis"><div class="wei-axis-line"></div><div class="wei-interval"></div><span class="wei-tick" style="left:0%"></span><span class="wei-tick-label" style="left:0%">500</span><span class="wei-tick" style="left:25%"></span><span class="wei-tick-label" style="left:25%">550</span><span class="wei-tick" style="left:50%"></span><span class="wei-tick-label centre" style="left:50%">600</span><span class="wei-tick" style="left:75%"></span><span class="wei-tick-label" style="left:75%">650</span><span class="wei-tick" style="left:100%"></span><span class="wei-tick-label" style="left:100%">700</span><span class="wei-bound start"></span><span class="wei-bound open end"></span></div></div><p>Half of 100 = 50.</p><p>600 − 50 = 550</p><p>600 + 50 = 650</p><p class="wei-interval-summary">550 ≤ x &lt; 650</p></div><div class="wei-card"><h4>Nearest thousand</h4><p><strong>8000 to the nearest 1000</strong></p><div class="wei-line" role="img" aria-label="7500 ≤ x &lt; 8500. The lower endpoint is filled and the upper endpoint is open."><div class="wei-axis"><div class="wei-axis-line"></div><div class="wei-interval"></div><span class="wei-tick" style="left:0%"></span><span class="wei-tick-label" style="left:0%">7000</span><span class="wei-tick" style="left:25%"></span><span class="wei-tick-label" style="left:25%">7500</span><span class="wei-tick" style="left:50%"></span><span class="wei-tick-label centre" style="left:50%">8000</span><span class="wei-tick" style="left:75%"></span><span class="wei-tick-label" style="left:75%">8500</span><span class="wei-tick" style="left:100%"></span><span class="wei-tick-label" style="left:100%">9000</span><span class="wei-bound start"></span><span class="wei-bound open end"></span></div></div><p>Half of 1000 = 500.</p><p>8000 − 500 = 7500</p><p>8000 + 500 = 8500</p><p class="wei-interval-summary">7500 ≤ x &lt; 8500</p></div><div class="wei-card"><h4>Nearest five</h4><p><strong>35 to the nearest 5</strong></p><div class="wei-line" role="img" aria-label="32.5 ≤ x &lt; 37.5. The lower endpoint is filled and the upper endpoint is open."><div class="wei-axis"><div class="wei-axis-line"></div><div class="wei-interval"></div><span class="wei-tick" style="left:0%"></span><span class="wei-tick-label" style="left:0%">30</span><span class="wei-tick" style="left:25%"></span><span class="wei-tick-label" style="left:25%">32.5</span><span class="wei-tick" style="left:50%"></span><span class="wei-tick-label centre" style="left:50%">35</span><span class="wei-tick" style="left:75%"></span><span class="wei-tick-label" style="left:75%">37.5</span><span class="wei-tick" style="left:100%"></span><span class="wei-tick-label" style="left:100%">40</span><span class="wei-bound start"></span><span class="wei-bound open end"></span></div></div><p>Half of 5 = 2.5.</p><p>35 − 2.5 = 32.5</p><p>35 + 2.5 = 37.5</p><p class="wei-interval-summary">32.5 ≤ x &lt; 37.5</p></div></div>
<div class="wei-callout"><strong>The rounded value alone does not tell you the accuracy.</strong> 1000 rounded to the nearest 1000 gives 500 ≤ x &lt; 1500. 1000 rounded to the nearest 100 gives 950 ≤ x &lt; 1050. Always use the stated rounding step.</div>
<h3>Build an error interval</h3>
<p>Choose a rounded measurement, calculate the half-step and bounds, construct the double inequality, then test candidate values on the number line.</p>
<div class="wei-explorer" id="wei-explorer">
<div class="wei-controls"><label class="wei-field" for="wei-round">Rounded measurement<select id="wei-round"><option value="0">1. Nearest whole number: 38</option><option value="1">2. Nearest ten: 240</option><option value="2">3. Nearest hundred: 600</option><option value="3">4. Nearest thousand: 8000</option><option value="4">5. Another whole-number interval: 7</option><option value="5">6. Another ten interval: 70</option><option value="6">7. Another hundred interval: 1200</option><option value="7">8. Nearest five: 35</option><option value="8">9. Nearest twenty: 240</option><option value="9">10. Nearest fifty: 350</option><option value="10">11. Nearest thousand near a boundary: 1000</option><option value="11">12. Nearest ten thousand: 560000</option><option value="custom">Custom measurement</option></select></label><button id="wei-next" class="wei-btn secondary" type="button">Next example</button><button id="wei-reset" class="wei-btn secondary" type="button">Reset</button></div>
<details class="wei-custom"><summary>Create your own example</summary><form id="wei-custom-form" novalidate><div class="wei-controls"><label class="wei-field" for="wei-custom-value">Positive rounded whole number<input id="wei-custom-value" type="text" inputmode="numeric" maxlength="15" autocomplete="off"></label><label class="wei-field" for="wei-custom-step">Accuracy<select id="wei-custom-step"><option value="1">Nearest whole number</option><option value="5">Nearest 5</option><option value="10">Nearest 10</option><option value="20">Nearest 20</option><option value="50">Nearest 50</option><option value="100">Nearest 100</option><option value="1000">Nearest 1000</option><option value="10000">Nearest 10000</option></select></label><button class="wei-btn" type="submit">Use example</button></div></form><p id="wei-custom-feedback" class="wei-feedback" role="status"></p></details>
<div class="wei-panel"><h4>1. Calculate the half-step and bounds</h4><p id="wei-question" class="wei-eq" aria-live="polite"></p><p id="wei-step-hint"></p><form id="wei-endpoint-form" novalidate><div class="wei-controls"><label class="wei-field" for="wei-half">Half the rounding step<input id="wei-half" type="text" inputmode="decimal" autocomplete="off" maxlength="24"></label></div><div class="wei-fields"><label class="wei-field" for="wei-lower">Lower bound<input id="wei-lower" type="text" inputmode="decimal" autocomplete="off" maxlength="24"></label><label class="wei-field" for="wei-upper">Upper bound<input id="wei-upper" type="text" inputmode="decimal" autocomplete="off" maxlength="24"></label></div><div class="wei-controls"><button class="wei-btn" type="submit">Check values</button><button id="wei-endpoint-reveal" class="wei-btn secondary" type="button">Reveal values</button></div></form><p id="wei-endpoint-feedback" class="wei-feedback" role="status"></p></div>
<div id="wei-symbol-panel" class="wei-panel" hidden><h4>2. Choose the inequality symbols</h4><p>Write the lower bound first. Choose whether each endpoint is included.</p><form id="wei-symbol-form" novalidate><div class="wei-symbol-builder"><span id="wei-left-bound"></span><select id="wei-left-symbol" aria-label="Inequality between lower bound and x"><option value="">Choose</option><option value="&lt;">&lt;</option><option value="≤">≤</option><option value="&gt;">&gt;</option><option value="≥">≥</option></select><span>x</span><select id="wei-right-symbol" aria-label="Inequality between x and upper bound"><option value="">Choose</option><option value="&lt;">&lt;</option><option value="≤">≤</option><option value="&gt;">&gt;</option><option value="≥">≥</option></select><span id="wei-right-bound"></span></div><div class="wei-controls"><button class="wei-btn" type="submit">Check inequality</button><button id="wei-symbol-reveal" class="wei-btn secondary" type="button">Reveal inequality</button></div></form><p id="wei-symbol-feedback" class="wei-feedback" role="status"></p></div>
<div id="wei-candidate-panel" class="wei-panel" hidden><h4>3. Test possible original values</h4><p id="wei-interval-summary" class="wei-interval-summary"></p><div id="wei-line-container"></div><div class="wei-key"><span><span class="wei-key-dot"></span>Included lower bound</span><span><span class="wei-key-dot open"></span>Excluded upper bound</span></div>
<p>Choose a candidate value.</p><div id="wei-candidates" class="wei-options"></div><p id="wei-candidate-question" class="wei-eq" aria-live="polite"></p><div class="wei-options"><button id="wei-in" class="wei-option" type="button">In the error interval</button><button id="wei-out" class="wei-option" type="button">Outside the error interval</button><button id="wei-predict-reveal" class="wei-btn secondary" type="button">Reveal rounding</button></div><p id="wei-predict-feedback" class="wei-feedback" role="status"></p><p id="wei-rounded-result" class="wei-eq" aria-live="polite"></p></div>
<noscript><p>JavaScript is required for the interactive builder. Use the worked number lines above instead.</p></noscript>
</div>
<h3>Do not confuse a rounded integer with an integer-only original value</h3>
<p>If a continuous length rounds to 90 cm to the nearest 10 cm, write 85 ≤ x &lt; 95. The true length could be 94.99 cm or even 94.999 cm, so there is no greatest possible continuous value. If the original quantity is a whole-number count, only the integers 85 to 94 are possible. The stated context determines which values are allowed.</p>
<div class="warning"><strong>Common mistakes:</strong> using a full rounding step instead of half, writing both inequality signs as inclusive, reversing the signs, or treating the upper bound as an achievable maximum.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the included and excluded halfway endpoints of a rounding interval.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Nearest whole number","value":"38","step":"1","precision":"nearest whole number","var":"x","half":"0.5","prev":"37","next":"39","lower":"37.5","upper":"38.5","interval":"37.5 ≤ x < 38.5","candidates":["37.49","37.5","37.51","38","38.49","38.5","38.51"]},{"title":"Nearest ten","value":"240","step":"10","precision":"nearest 10","var":"x","half":"5","prev":"230","next":"250","lower":"235","upper":"245","interval":"235 ≤ x < 245","candidates":["234.9","235","235.1","240","244.9","245","245.1"]},{"title":"Nearest hundred","value":"600","step":"100","precision":"nearest 100","var":"x","half":"50","prev":"500","next":"700","lower":"550","upper":"650","interval":"550 ≤ x < 650","candidates":["549","550","551","600","649","650","651"]},{"title":"Nearest thousand","value":"8000","step":"1000","precision":"nearest 1000","var":"x","half":"500","prev":"7000","next":"9000","lower":"7500","upper":"8500","interval":"7500 ≤ x < 8500","candidates":["7490","7500","7510","8000","8490","8500","8510"]},{"title":"Another whole-number interval","value":"7","step":"1","precision":"nearest whole number","var":"x","half":"0.5","prev":"6","next":"8","lower":"6.5","upper":"7.5","interval":"6.5 ≤ x < 7.5","candidates":["6.49","6.5","6.51","7","7.49","7.5","7.51"]},{"title":"Another ten interval","value":"70","step":"10","precision":"nearest 10","var":"x","half":"5","prev":"60","next":"80","lower":"65","upper":"75","interval":"65 ≤ x < 75","candidates":["64.9","65","65.1","70","74.9","75","75.1"]},{"title":"Another hundred interval","value":"1200","step":"100","precision":"nearest 100","var":"x","half":"50","prev":"1100","next":"1300","lower":"1150","upper":"1250","interval":"1150 ≤ x < 1250","candidates":["1149","1150","1151","1200","1249","1250","1251"]},{"title":"Nearest five","value":"35","step":"5","precision":"nearest 5","var":"x","half":"2.5","prev":"30","next":"40","lower":"32.5","upper":"37.5","interval":"32.5 ≤ x < 37.5","candidates":["32.45","32.5","32.55","35","37.45","37.5","37.55"]},{"title":"Nearest twenty","value":"240","step":"20","precision":"nearest 20","var":"x","half":"10","prev":"220","next":"260","lower":"230","upper":"250","interval":"230 ≤ x < 250","candidates":["229.8","230","230.2","240","249.8","250","250.2"]},{"title":"Nearest fifty","value":"350","step":"50","precision":"nearest 50","var":"x","half":"25","prev":"300","next":"400","lower":"325","upper":"375","interval":"325 ≤ x < 375","candidates":["324.5","325","325.5","350","374.5","375","375.5"]},{"title":"Nearest thousand near a boundary","value":"1000","step":"1000","precision":"nearest 1000","var":"x","half":"500","prev":"0","next":"2000","lower":"500","upper":"1500","interval":"500 ≤ x < 1500","candidates":["490","500","510","1000","1490","1500","1510"]},{"title":"Nearest ten thousand","value":"560000","step":"10000","precision":"nearest 10000","var":"x","half":"5000","prev":"550000","next":"570000","lower":"555000","upper":"565000","interval":"555000 ≤ x < 565000","candidates":["554900","555000","555100","560000","564900","565000","565100"]}],steps=['1','5','10','20','50','100','1000','10000'];
const pow=n=>10n**BigInt(n);
function parse(value){
 let s=String(value).trim();
 if(/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^(?:([0-9]{1,12})(?:\.([0-9]{1,12}))?|\.([0-9]{1,12}))$/);
 if(!m)return null;
 const w=m[1]||'0',f=m[2]||m[3]||'';
 return {n:BigInt(w+f),p:f.length};
}
function scaled(a,p){return a.n*pow(p-a.p);}
function compare(a,b){
 const x=parse(a),y=parse(b);if(!x||!y)return null;
 const p=Math.max(x.p,y.p),d=scaled(x,p)-scaled(y,p);
 return d===0n?0:d>0n?1:-1;
}
function format(n,p,trim=true){
 if(p===0)return String(n);
 const s=String(n).padStart(p+1,'0'),w=s.slice(0,-p),f=s.slice(-p);
 const places=trim?f.replace(/0+$/,''):f;return w+(places?'.'+places:'');
}
function makeModel(value,step){
 const v=parse(value),u=parse(step);
 if(!v||v.p!==0||v.n>999999999n||!u||u.p!==0||!steps.includes(String(u.n))||v.n<u.n||v.n%u.n!==0n)throw Error('Enter a positive whole number up to 999999999 that is a multiple of the chosen rounding step.');
 const n=v.n,s=u.n,half=format(s*5n,1),lo=format(n*10n-s*5n,1),hi=format(n*10n+s*5n,1),low=n*100n-s*50n,high=n*100n+s*50n;
 return {title:'Custom example',value:String(n),step:String(s),precision:s===1n?'nearest whole number':'nearest '+s,var:'x',half,prev:String(n-s),next:String(n+s),lower:lo,upper:hi,interval:lo+' ≤ x < '+hi,candidates:[low-s,low,low+s,n*100n,high-s,high,high+s].map(x=>format(x,2))};
}
function rounded(m,value){
 const x=parse(value),u=parse(m.step);if(!x||!u)return null;
 const p=Math.max(x.p,u.p),a=scaled(x,p),unit=scaled(u,p),div=a/unit,rem=a%unit;
 const result=(div+(rem*2n>=unit?1n:0n))*unit;
 return format(result/pow(p),0);
}
function belongs(m,value){return parse(value)?compare(value,m.lower)>=0&&compare(value,m.upper)<0:null;}
function position(m,value){
 const a=parse(m.prev),b=parse(m.next),v=parse(value);if(!v)return null;
 const p=Math.max(a.p,b.p,v.p),lo=scaled(a,p),hi=scaled(b,p),x=scaled(v,p);
 if(x<lo||x>hi)return null;return Number((x-lo)*100000000n/(hi-lo))/1000000;
}
function gradeEndpoints(m,half,lower,upper){
 if(compare(half,m.half)!==0)return {status:'retry',field:'half',message:'Divide the stated rounding step ('+m.step+') by 2.'};
 if(compare(lower,m.lower)!==0)return {status:'retry',field:'lower',message:'Subtract the half-step '+m.half+' from '+m.value+'.'};
 if(compare(upper,m.upper)!==0)return {status:'retry',field:'upper',message:'Add the half-step '+m.half+' to '+m.value+'.'};
 return {status:'correct',message:'Correct. The bounds are '+m.lower+' and '+m.upper+'.'};
}
function gradeSymbols(m,left,right){
 if(left!=='≤')return {status:'retry',field:'left',message:'The lower bound is included. Write '+m.lower+' ≤ x.'};
 if(right!=='<')return {status:'retry',field:'right',message:'The upper bound is excluded. Write x < '+m.upper+'.'};
 return {status:'correct',message:'Correct. '+m.interval+'.'};
}
function explain(m,value){
 const r=rounded(m,value);
 if(compare(value,m.lower)===0)return value+' is the included lower endpoint and rounds up to '+r+'.';
 if(compare(value,m.upper)===0)return value+' is the excluded upper endpoint and rounds up to '+r+'.';
 if(belongs(m,value))return value+' satisfies '+m.interval+' and rounds to '+r+'.';
 return value+' lies outside '+m.interval+' and rounds to '+r+', not '+m.value+'.';
}
function gradePrediction(m,value,prediction){
 const valid=belongs(m,value);
 if(valid===null)return {status:'retry',message:'Choose a valid candidate value.'};
 if(valid===prediction)return {status:'correct',message:'Correct. '+explain(m,value),rounded:rounded(m,value)};
 return {status:'retry',message:'Compare the value with both limits. The ≤ sign includes the lower bound; the < sign excludes the upper bound.'};
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,steps,parse,compare,format,makeModel,rounded,belongs,position,gradeEndpoints,gradeSymbols,gradePrediction,explain};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function makeLine(m,value=null,state=''){
 const box=el('div','wei-line'),axis=el('div','wei-axis'),p=value===null?null:position(m,value);
 box.setAttribute('role','img');box.setAttribute('aria-label',m.interval+'. Lower endpoint filled, upper endpoint open.'+(value===null?'':' Candidate '+value+'.'));
 const maxLength=Math.max(...[m.prev,m.lower,m.value,m.upper,m.next,value||''].map(s=>s.length));
 if(maxLength>7){axis.style.minWidth=Math.max(280,maxLength*34)+'px';axis.style.marginInline=Math.max(30,maxLength*4)+'px';}
 axis.append(el('div','wei-axis-line'),el('div','wei-interval'));
 for(const [i,v] of [m.prev,m.lower,m.value,m.upper,m.next].entries()){
  const tick=el('span','wei-tick'),txt=el('span','wei-tick-label'+(i===2?' centre':''),v);tick.style.left=i*25+'%';txt.style.left=i*25+'%';axis.append(tick,txt);
 }
 axis.append(el('span','wei-bound start'),el('span','wei-bound open end'));
 if(value!==null&&p!==null){
  const dot=el('span','wei-candidate'+(state?' '+state:''),'▼'),txt=el('span','wei-candidate-label',value);
  dot.style.left=p+'%';txt.style.left=p+'%';axis.append(dot,txt);
 }
 box.append(axis);return box;
}
function setup(){
 const by=id=>document.getElementById('wei-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),customForm=by('custom-form'),customValue=by('custom-value'),customStep=by('custom-step'),customFeedback=by('custom-feedback'),question=by('question'),stepHint=by('step-hint'),endpointForm=by('endpoint-form'),half=by('half'),lower=by('lower'),upper=by('upper'),endpointReveal=by('endpoint-reveal'),endpointFeedback=by('endpoint-feedback'),symbolPanel=by('symbol-panel'),leftBound=by('left-bound'),rightBound=by('right-bound'),left=by('left-symbol'),right=by('right-symbol'),symbolForm=by('symbol-form'),symbolReveal=by('symbol-reveal'),symbolFeedback=by('symbol-feedback'),candidatePanel=by('candidate-panel'),summary=by('interval-summary'),line=by('line-container'),candidates=by('candidates'),candidateQuestion=by('candidate-question'),inButton=by('in'),outButton=by('out'),predictReveal=by('predict-reveal'),predictFeedback=by('predict-feedback'),roundedResult=by('rounded-result');
 let m,current=null,lastCustom=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearPrediction(){say(predictFeedback,'');roundedResult.textContent='';for(const b of [inButton,outButton]){b.setAttribute('aria-pressed','false');b.dataset.state='';}}
 function clearCandidates(){candidatePanel.hidden=true;current=null;line.replaceChildren();candidates.replaceChildren();candidateQuestion.textContent='';clearPrediction();}
 function clearSymbols(){left.removeAttribute('aria-invalid');right.removeAttribute('aria-invalid');say(symbolFeedback,'');clearCandidates();}
 function clearEndpoints(){
  for(const x of [half,lower,upper])x.removeAttribute('aria-invalid');say(endpointFeedback,'');
  symbolPanel.hidden=true;left.value='';right.value='';clearSymbols();
 }
 function load(model){
  m=model;question.textContent='A positive measurement x rounds to '+m.value+' to the '+m.precision+'.';stepHint.textContent='Rounding step: '+m.step+'.';
  half.value='';lower.value='';upper.value='';clearEndpoints();
  customValue.value=m.value;customStep.value=m.step;customValue.removeAttribute('aria-invalid');say(customFeedback,'');
 }
 function loadSelected(){
  if(round.value==='custom'){if(!lastCustom)lastCustom=makeModel(m.value,m.step);load(lastCustom);}
  else load(scenarios[Number(round.value)]||scenarios[0]);
 }
 function draw(state=''){line.replaceChildren(makeLine(m,current,state));}
 function selectCandidate(value){
  current=value;clearPrediction();
  for(const b of candidates.children)b.setAttribute('aria-pressed',String(b.dataset.value===current));
  candidateQuestion.textContent='Is x = '+current+' in the error interval?';draw();
 }
 function showCandidates(){
  candidatePanel.hidden=false;summary.textContent=m.interval;
  for(const value of m.candidates){
   const b=el('button','wei-option',value);b.type='button';b.dataset.value=value;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectCandidate(value));candidates.append(b);
  }
  selectCandidate(m.candidates[3]);
 }
 function checkEndpoints(revealed=false){
  clearEndpoints();const g=gradeEndpoints(m,half.value,lower.value,upper.value);
  say(endpointFeedback,revealed?'Values revealed: half-step '+m.half+', lower '+m.lower+', upper '+m.upper+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){({half,lower,upper})[g.field].setAttribute('aria-invalid','true');return;}
  symbolPanel.hidden=false;leftBound.textContent=m.lower;rightBound.textContent=m.upper;left.focus();
 }
 function checkSymbols(revealed=false){
  clearSymbols();const g=gradeSymbols(m,left.value,right.value);say(symbolFeedback,revealed?'Inequality revealed: '+m.interval+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){(g.field==='left'?left:right).setAttribute('aria-invalid','true');return;}
  showCandidates();
 }
 function predict(value,revealed=false){
  if(current===null)return;const g=gradePrediction(m,current,value);clearPrediction();
  inButton.setAttribute('aria-pressed',String(value===true));outButton.setAttribute('aria-pressed',String(value===false));
  if(g.status!=='correct'){(value?inButton:outButton).dataset.state='retry';say(predictFeedback,g.message,g.status);draw();return;}
  say(predictFeedback,revealed?'Rounding revealed. '+explain(m,current):g.message,revealed?'':g.status);
  roundedResult.textContent=current+' rounds to '+g.rounded+' to the '+m.precision+'.';draw(belongs(m,current)?'good':'bad');
 }
 for(const x of [half,lower,upper])x.addEventListener('input',clearEndpoints);
 endpointForm.addEventListener('submit',e=>{e.preventDefault();checkEndpoints();});
 endpointReveal.addEventListener('click',()=>{half.value=m.half;lower.value=m.lower;upper.value=m.upper;checkEndpoints(true);});
 for(const x of [left,right])x.addEventListener('change',clearSymbols);
 symbolForm.addEventListener('submit',e=>{e.preventDefault();checkSymbols();});
 symbolReveal.addEventListener('click',()=>{left.value='≤';right.value='<';checkSymbols(true);});
 customForm.addEventListener('submit',e=>{e.preventDefault();try{lastCustom=makeModel(customValue.value,customStep.value);round.value='custom';load(lastCustom);say(customFeedback,'Custom example loaded.','correct');}catch(err){customValue.setAttribute('aria-invalid','true');say(customFeedback,err.message,'retry');}});
 for(const x of [customValue,customStep])x.addEventListener(x===customStep?'change':'input',()=>{customValue.removeAttribute('aria-invalid');say(customFeedback,'');});
 inButton.addEventListener('click',()=>predict(true));outButton.addEventListener('click',()=>predict(false));predictReveal.addEventListener('click',()=>{if(current!==null)predict(belongs(m,current),true);});
 round.addEventListener('change',loadSelected);next.addEventListener('click',()=>{round.value=round.value==='custom'?'0':String((Number(round.value)+1)%scenarios.length);loadSelected();});reset.addEventListener('click',()=>load(m));
 load(scenarios[0]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
