---
layout: skill
title: Error Intervals for Truncated Values
skill_id: skill-number--accuracy-and-estimation--error-intervals--error-intervals-for-truncated-values
objective: Identify the interval of original values that truncate to a stated integer, decimal or significant-figure value.
hero:
  left: 7.4 + 0.1
  right: '7.5'
  caption: Add a full step to a positive truncated value.
video_id: ''
video_title: Error intervals for truncated values
video_plan:
- Explain that truncating discards digits without rounding up; compare 7.498 truncated and rounded to one decimal place.
- Find error intervals for positive values truncated to integers and decimal places. The displayed value is the included lower bound; add the full step for the excluded upper bound.
- Model a value truncated to significant figures, including trailing zeros and very small decimals.
- 'Recognise the effect of truncation towards zero for negative numbers: the displayed value is the included upper bound.'
- Explore a zero result for signed numbers and for non-negative measurements.
- Compare rounding and truncation intervals on the same scale, then find the overlap of two conditions.
examples:
- heading: Truncated to an integer
  prompt: A real number x is truncated to 0 decimal places (an integer) and displayed as 27. Write the error interval for x.
  steps:
  - The place value of the last retained digit is 1. Use the full step, not half.
  - 'The displayed value is positive: lower bound = 27; upper bound = 27 + 1 = 28.'
  - The lower bound is included and the upper bound is excluded.
  - Write 27 ≤ x < 28.
  answer: 27 ≤ x < 28
  note: 27.999 truncates to 27, but 28 does not.
- heading: Two decimal places with a trailing zero
  prompt: A real number x is truncated to 2 decimal places and displayed as 4.80. Write the error interval for x.
  steps:
  - The place value of the last retained digit is 0.01. Use the full step, not half.
  - 'The displayed value is positive: lower bound = 4.80; upper bound = 4.80 + 0.01 = 4.81.'
  - The lower bound is included and the upper bound is excluded.
  - Write 4.8 ≤ x < 4.81.
  answer: 4.8 ≤ x < 4.81
  note: 4.80 is displayed to two decimal places, so the step is 0.01, not 0.1.
- heading: Three significant figures
  prompt: A real number x is truncated to 3 significant figures and displayed as 0.00672. Write the error interval for x.
  steps:
  - The place value of the last retained digit is 0.00001. Use the full step, not half.
  - 'The displayed value is positive: lower bound = 0.00672; upper bound = 0.00672 + 0.00001 = 0.00673.'
  - The lower bound is included and the upper bound is excluded.
  - Write 0.00672 ≤ x < 0.00673.
  answer: 0.00672 ≤ x < 0.00673
  note: The third significant digit is in the hundred-thousandths place, so the full step is 0.00001.
- heading: 'Extension: negative truncated values'
  prompt: A real number x is truncated to 1 decimal place and displayed as −5.2. Write the error interval for x.
  steps:
  - The place value of the last retained digit is 0.1. Use the full step, not half.
  - 'The displayed value is negative: lower bound = −5.2 − 0.1 = −5.3; upper bound = −5.2.'
  - The lower bound is excluded and the upper bound is included.
  - Write −5.3 < x ≤ −5.2.
  answer: −5.3 < x ≤ −5.2
  note: −5.29 truncates to −5.2. −5.3 is excluded and −5.2 is included.
diagnostic:
- prompt: A number is truncated to 1 decimal place and displayed as 6.2. Which error interval is correct?
  options:
  - text: 6.15 ≤ x < 6.25
    correct: false
    feedback: This is the rounding interval, not the truncation interval.
  - text: 6.2 ≤ x < 6.3
    correct: true
    feedback: Correct. The full tenth is added to the displayed value.
  - text: 6.1 ≤ x < 6.2
    correct: false
    feedback: The displayed value itself must be included.
  - text: 6.2 ≤ x ≤ 6.3
    correct: false
    feedback: 6.3 truncates to 6.3, so it is excluded.
- prompt: Which number truncates to 8.70 to two decimal places?
  options:
  - text: '8.699'
    correct: false
    feedback: This truncates to 8.69.
  - text: '8.71'
    correct: false
    feedback: This truncates to 8.71.
  - text: '8.7099'
    correct: true
    feedback: Correct. Discard the digits after the hundredths place.
  - text: '8.799'
    correct: false
    feedback: This truncates to 8.79.
- prompt: A number truncates to −4.6 to one decimal place. Which interval is correct?
  options:
  - text: −4.7 < x ≤ −4.6
    correct: true
    feedback: Correct. Truncation discards digits towards zero.
  - text: −4.6 ≤ x < −4.5
    correct: false
    feedback: Values above −4.6 truncate to −4.5.
  - text: −4.7 ≤ x < −4.6
    correct: false
    feedback: −4.7 is excluded and −4.6 is included.
  - text: −4.65 ≤ x < −4.55
    correct: false
    feedback: This is not the interval for truncating towards zero.
practice:
- heading: Choose the correct interval
  items:
  - prompt: A number x is truncated to an integer and displayed as 18.
    answer_type: choice
    choices:
    - 17.5 ≤ x < 18.5
    - 18 ≤ x < 19
    - 17 ≤ x < 18
    - 18 ≤ x ≤ 19
    answer: 18 ≤ x < 19
    solution: 'The place value of the last retained digit is 1. Use the full step, not half. The displayed value is positive: lower bound = 18; upper bound = 18 + 1 = 19. The lower bound is included and the upper bound is excluded. Write 18 ≤ x < 19.'
  - prompt: A number x is truncated to 1 decimal place and displayed as 3.9.
    answer_type: choice
    choices:
    - 3.85 ≤ x < 3.95
    - 3.8 ≤ x < 3.9
    - 3.9 < x ≤ 4
    - 3.9 ≤ x < 4
    answer: 3.9 ≤ x < 4
    solution: 'The place value of the last retained digit is 0.1. Use the full step, not half. The displayed value is positive: lower bound = 3.9; upper bound = 3.9 + 0.1 = 4. The lower bound is included and the upper bound is excluded. Write 3.9 ≤ x < 4.'
  - prompt: A number x is truncated to 2 decimal places and displayed as 6.20.
    answer_type: choice
    choices:
    - 6.20 ≤ x < 6.21
    - 6.15 ≤ x < 6.25
    - 6.20 ≤ x < 6.30
    - 6.20 ≤ x ≤ 6.21
    answer: 6.20 ≤ x < 6.21
    solution: 'The place value of the last retained digit is 0.01. Use the full step, not half. The displayed value is positive: lower bound = 6.20; upper bound = 6.20 + 0.01 = 6.21. The lower bound is included and the upper bound is excluded. Write 6.2 ≤ x < 6.21.'
  - prompt: A number x is truncated to 2 significant figures and displayed as 0.071.
    answer_type: choice
    choices:
    - 0.0705 ≤ x < 0.0715
    - 0.07 ≤ x < 0.071
    - 0.071 ≤ x < 0.072
    - 0.071 ≤ x < 0.081
    answer: 0.071 ≤ x < 0.072
    solution: 'The place value of the last retained digit is 0.001. Use the full step, not half. The displayed value is positive: lower bound = 0.071; upper bound = 0.071 + 0.001 = 0.072. The lower bound is included and the upper bound is excluded. Write 0.071 ≤ x < 0.072.'
- heading: Write error intervals
  items:
  - prompt: A real number x is truncated to 0 decimal places (an integer) and displayed as 63. Write the error interval for x.
    answer_type: inequality
    answer: 63 ≤ x < 64
    variable: x
    input_hint: Write a double inequality using x and inequality signs. Type <= for ≤.
    solution: 'The place value of the last retained digit is 1. Use the full step, not half. The displayed value is positive: lower bound = 63; upper bound = 63 + 1 = 64. The lower bound is included and the upper bound is excluded. Write 63 ≤ x < 64.'
  - prompt: A real number x is truncated to 2 decimal places and displayed as 5.46. Write the error interval for x.
    answer_type: inequality
    answer: 5.46 ≤ x < 5.47
    variable: x
    input_hint: Write a double inequality using x and inequality signs. Type <= for ≤.
    solution: 'The place value of the last retained digit is 0.01. Use the full step, not half. The displayed value is positive: lower bound = 5.46; upper bound = 5.46 + 0.01 = 5.47. The lower bound is included and the upper bound is excluded. Write 5.46 ≤ x < 5.47.'
  - prompt: A real number x is truncated to 3 decimal places and displayed as 0.083. Write the error interval for x.
    answer_type: inequality
    answer: 0.083 ≤ x < 0.084
    variable: x
    input_hint: Write a double inequality using x and inequality signs. Type <= for ≤.
    solution: 'The place value of the last retained digit is 0.001. Use the full step, not half. The displayed value is positive: lower bound = 0.083; upper bound = 0.083 + 0.001 = 0.084. The lower bound is included and the upper bound is excluded. Write 0.083 ≤ x < 0.084.'
  - prompt: A real number x is truncated to 3 significant figures and displayed as 1.00. Write the error interval for x.
    answer_type: inequality
    answer: 1 ≤ x < 1.01
    variable: x
    input_hint: Write a double inequality using x and inequality signs. Type <= for ≤.
    solution: 'The place value of the last retained digit is 0.01. Use the full step, not half. The displayed value is positive: lower bound = 1.00; upper bound = 1.00 + 0.01 = 1.01. The lower bound is included and the upper bound is excluded. Write 1 ≤ x < 1.01.'
- heading: Apply the method in different contexts
  items:
  - prompt: A non-negative mass m in kg is truncated to two decimal places and displayed as 7.30 kg. Write the error interval for m.
    answer_type: inequality
    answer: 7.3 ≤ m < 7.31
    variable: m
    input_hint: Write a double inequality using m and inequality signs. Type <= for ≤.
    solution: 'The place value of the last retained digit is 0.01. Use the full step, not half. The displayed value is positive: lower bound = 7.30; upper bound = 7.30 + 0.01 = 7.31. The lower bound is included and the upper bound is excluded. Write 7.3 ≤ m < 7.31.'
  - prompt: A non-negative length l in metres is truncated to three significant figures and displayed as 0.00544 m. Write the error interval for l.
    answer_type: inequality
    answer: 0.00544 ≤ l < 0.00545
    variable: l
    input_hint: Write a double inequality using l and inequality signs. Type <= for ≤.
    solution: 'The place value of the last retained digit is 0.00001. Use the full step, not half. The displayed value is positive: lower bound = 0.00544; upper bound = 0.00544 + 0.00001 = 0.00545. The lower bound is included and the upper bound is excluded. Write 0.00544 ≤ l < 0.00545.'
  - prompt: A temperature t in °C is truncated towards zero to two decimal places and displayed as −2.75. Write the error interval for t.
    answer_type: inequality
    answer: −2.76 < t ≤ −2.75
    variable: t
    input_hint: Write a double inequality using t and inequality signs. Type <= for ≤.
    solution: 'The place value of the last retained digit is 0.01. Use the full step, not half. The displayed value is negative: lower bound = −2.75 − 0.01 = −2.76; upper bound = −2.75. The lower bound is excluded and the upper bound is included. Write −2.76 < t ≤ −2.75.'
  - prompt: A real number x (which may be positive or negative) is truncated towards zero to one decimal place and displayed as 0.0. Write the error interval for x.
    answer_type: inequality
    answer: −0.1 < x < 0.1
    variable: x
    input_hint: Write a double inequality using x and inequality signs. Type <= for ≤.
    solution: The place value of the last retained digit is 0.1. Use the full step, not half. Truncation towards zero means that values with magnitude less than 0.1 give zero. The bounds are −0.1 and 0.1. The lower bound is excluded and the upper bound is excluded. Write −0.1 < x < 0.1.
challenge:
  prompt: A positive number x is displayed as 7.4 when truncated to one decimal place. It is also displayed as 7.4 when rounded to one decimal place. Find each interval and the interval satisfying both conditions.
  answer_type: multi_part
  parts:
  - label: Truncation interval
    answer_type: inequality
    answer: 7.4 ≤ x < 7.5
    variable: x
    input_hint: Use x and inequality signs.
  - label: Rounding interval
    answer_type: inequality
    answer: 7.35 ≤ x < 7.45
    variable: x
    input_hint: Use x and inequality signs.
  - label: Combined interval
    answer_type: inequality
    answer: 7.4 ≤ x < 7.45
    variable: x
    input_hint: Use x and inequality signs.
  solution: 'Truncation retains 7.4 and all values below 7.5: 7.4 ≤ x < 7.5. Rounding to one decimal place uses half a tenth: 7.35 ≤ x < 7.45. The common values start at 7.4 (included) and end at 7.45 (excluded). Therefore 7.4 ≤ x < 7.45.'
related:
- kind: Prerequisite
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Identify the place value of the last digit.
- kind: Prerequisite
  title: Understanding Rounding Intervals
  skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
  description: Interpret a range of possible original values.
- kind: Related skill
  title: Writing Error Intervals for Integers
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-integers
  description: Find the half-step bounds for rounding.
- kind: Related skill
  title: Writing Error Intervals for Decimal Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-decimal-values
  description: Compare rounded and truncated values.
- kind: Related skill
  title: Choosing Appropriate Accuracy
  skill_id: skill-number--accuracy-and-estimation--rounding--choosing-appropriate-accuracy
  description: Choose an appropriate level of precision.
- kind: Next skill
  title: Finding Upper and Lower Bounds
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--finding-upper-and-lower-bounds
  description: Identify the limits of possible measurements.
---
<style>
.wet-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.wet-card,.wet-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.wet-card h4,.wet-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.wet-small{font-size:.88rem;color:#526877}
.wet-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.wet-line{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;margin:12px 0;padding:8px 0;overflow-x:auto}
.wet-axis{position:relative;min-width:280px;height:122px;margin-inline:30px;font-variant-numeric:tabular-nums}
.wet-axis-line{position:absolute;top:63px;left:0;right:0;height:3px;border-radius:2px;background:#23445e}
.wet-interval{position:absolute;left:25%;width:50%;top:61px;height:7px;background:#138779;z-index:1;border-radius:4px}
.wet-tick{position:absolute;top:56px;width:2px;height:17px;background:#23445e;transform:translateX(-50%)}
.wet-tick-label{position:absolute;top:79px;transform:translateX(-50%);font-size:.79rem;white-space:nowrap;color:#23445e;font-weight:650}
.wet-tick-label.centre{font-weight:800;color:#075d55}
.wet-bound{position:absolute;top:56px;width:17px;height:17px;border:2px solid #08786f;border-radius:50%;background:#08786f;box-sizing:border-box;transform:translateX(-50%);z-index:2}
.wet-bound.open{background:#fff}.wet-bound.end{left:75%}.wet-bound.start{left:25%}
.wet-candidate{position:absolute;top:35px;transform:translateX(-50%);height:16px;width:16px;display:flex;align-items:center;justify-content:center;color:#23445e;font-size:1.05rem;z-index:3}
.wet-candidate.good{color:#08786f}.wet-candidate.bad{color:#a63b25}
.wet-candidate-label{position:absolute;top:2px;transform:translateX(-50%);background:#e0ebf2;border:1px solid #94b1c6;border-radius:6px;color:#23445e;font-size:.8rem;font-weight:800;padding:3px 7px;white-space:nowrap;z-index:3}
.wet-key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.82rem;color:#526877;margin:8px 0}
.wet-key-dot{display:inline-block;width:12px;height:12px;border:2px solid #08786f;border-radius:50%;background:#08786f;margin-right:5px;vertical-align:middle;box-sizing:border-box}
.wet-key-dot.open{background:#fff}
.wet-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.wet-panel{margin-top:10px}.wet-panel[hidden],.wet-phase[hidden]{display:none!important}
.wet-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.wet-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.wet-field select,.wet-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.wet-field input[aria-invalid=true]{border:2px solid #a63b25}
.wet-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.wet-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.wet-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.wet-btn:focus-visible,.wet-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.wet-options{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.wet-option{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere;text-align:center}
.wet-option[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.wet-option[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.wet-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.wet-feedback[data-state=correct]{color:#075d55}.wet-feedback[data-state=retry]{color:#a63b25}
.wet-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
.wet-interval-summary{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
@media(max-width:480px){.wet-explorer,.wet-panel{padding:10px}.wet-btn{font-size:.87rem}.wet-axis{min-width:268px;margin-inline:30px}}
@media print{.wet-controls,.wet-options,.wet-feedback{display:none!important}}

.wet-symbol-builder{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:15px 0;padding:12px;border:1px solid #c5d7e0;border-radius:9px;background:#f7fafb;font-size:clamp(1.15rem,4vw,1.6rem);font-weight:800;color:#23445e;font-variant-numeric:tabular-nums}
.wet-symbol-builder select{font:inherit;color:#23445e;background:#fff;border:1px solid #a6bdc6;border-radius:7px;padding:7px;min-width:72px;text-align:center}
.wet-symbol-builder select[aria-invalid=true]{border:2px solid #a63b25}
.wet-equation-explain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.wet-equation-explain>div{background:#e4f4ef;border:1px solid #aacfc6;border-radius:8px;color:#075d55;padding:10px;min-width:0}
.wet-symbol{display:block;font-size:1.3rem;font-weight:800}
.wet-field[hidden]{display:none!important}
.wet-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.wet-custom summary{cursor:pointer;color:#23445e;font-weight:750}
@media(max-width:480px){.wet-symbol-builder{gap:5px;padding:8px}.wet-symbol-builder select{min-width:63px;padding:6px}}

.wet-axis{min-width:270px;margin-inline:36px}
.wet-comparison{display:grid;gap:8px;margin:12px 0}
.wet-comparison h4{margin:0;color:#23445e}
.wet-comparison .wet-line{margin-top:5px}
.wet-digit-example{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:10px 0}
.wet-digit-example .number{font-size:1.6rem;font-weight:800;color:#075d55;white-space:nowrap}
.wet-digit-example .discard{color:#a63b25;text-decoration:line-through;font-weight:500}
.wet-digit-example .arrow{font-size:1.5rem;color:#526877}
.wet-step-caption{font-size:.88rem;color:#526877;margin-top:4px}
</style>

<div class="knowledge-text">
<h3>Truncation means discarding digits</h3>
<p>When a number is truncated, keep the digits up to the specified place and discard all following digits. Do not round up. Truncation moves a number towards zero, or leaves it unchanged.</p>
<div class="wet-card"><h4>Truncate 7.498 to one decimal place</h4><div class="wet-digit-example"><span class="number">7.4<span class="discard">98</span></span><span class="arrow" aria-hidden="true">→</span><span class="number">7.4</span></div><p>Truncating 7.498 gives 7.4. Rounding 7.498 gives 7.5.</p></div>
<h3>Find the bounds for a positive truncated value</h3>
<p>The displayed value is the smallest possible original value. Add one full step at the last retained place to find the upper bound. The upper bound would truncate to a different value, so it is excluded.</p>
<div class="wet-grid"><div class="wet-card"><h4>Integer</h4><p><strong>27 truncated to 0 decimal places (an integer)</strong></p><div class="wet-line" role="img" aria-label="27 ≤ x &lt; 28"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:25%;width:50%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">26.5</span><span class="wet-tick" style="left:25.0%"></span><span class="wet-tick-label centre" style="left:25.0%">27</span><span class="wet-tick" style="left:50.0%"></span><span class="wet-tick-label" style="left:50.0%">27.5</span><span class="wet-tick" style="left:75.0%"></span><span class="wet-tick-label" style="left:75.0%">28</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">28.5</span><span class="wet-bound" style="left:25%"></span><span class="wet-bound open" style="left:75%"></span></div></div><p>The displayed value is positive: lower bound = 27; upper bound = 27 + 1 = 28.</p><p class="wet-interval-summary">27 ≤ x &lt; 28</p></div><div class="wet-card"><h4>Two decimal places</h4><p><strong>12.36 truncated to 2 decimal places</strong></p><div class="wet-line" role="img" aria-label="12.36 ≤ x &lt; 12.37"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:25%;width:50%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">12.355</span><span class="wet-tick" style="left:25.0%"></span><span class="wet-tick-label centre" style="left:25.0%">12.36</span><span class="wet-tick" style="left:50.0%"></span><span class="wet-tick-label" style="left:50.0%">12.365</span><span class="wet-tick" style="left:75.0%"></span><span class="wet-tick-label" style="left:75.0%">12.37</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">12.375</span><span class="wet-bound" style="left:25%"></span><span class="wet-bound open" style="left:75%"></span></div></div><p>The displayed value is positive: lower bound = 12.36; upper bound = 12.36 + 0.01 = 12.37.</p><p class="wet-interval-summary">12.36 ≤ x &lt; 12.37</p></div></div>
<div class="wet-key"><span><span class="wet-key-dot"></span>Included endpoint</span><span><span class="wet-key-dot open"></span>Excluded endpoint</span></div>
<h3>Compare rounding and truncation</h3>
<p>Both examples below display 7.4 to one decimal place. The rounding interval uses half a tenth either side; the truncation interval uses one full tenth above 7.4.</p>
<div class="wet-comparison"><div><h4>Rounded: 7.35 ≤ x &lt; 7.45</h4><div class="wet-line" role="img" aria-label="7.35 ≤ x &lt; 7.45"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:20%;width:40%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">7.30</span><span class="wet-tick" style="left:20.0%"></span><span class="wet-tick-label" style="left:20.0%">7.35</span><span class="wet-tick" style="left:40.0%"></span><span class="wet-tick-label centre" style="left:40.0%">7.40</span><span class="wet-tick" style="left:60.0%"></span><span class="wet-tick-label" style="left:60.0%">7.45</span><span class="wet-tick" style="left:80.0%"></span><span class="wet-tick-label" style="left:80.0%">7.50</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">7.55</span><span class="wet-bound" style="left:20%"></span><span class="wet-bound open" style="left:60%"></span></div></div></div><div><h4>Truncated: 7.4 ≤ x &lt; 7.5</h4><div class="wet-line" role="img" aria-label="7.4 ≤ x &lt; 7.5"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:40%;width:40%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">7.30</span><span class="wet-tick" style="left:20.0%"></span><span class="wet-tick-label" style="left:20.0%">7.35</span><span class="wet-tick" style="left:40.0%"></span><span class="wet-tick-label centre" style="left:40.0%">7.40</span><span class="wet-tick" style="left:60.0%"></span><span class="wet-tick-label" style="left:60.0%">7.45</span><span class="wet-tick" style="left:80.0%"></span><span class="wet-tick-label" style="left:80.0%">7.50</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">7.55</span><span class="wet-bound" style="left:40%"></span><span class="wet-bound open" style="left:80%"></span></div></div></div></div>
<h3>Truncating to significant figures</h3>
<p>Count from the first non-zero digit to find the final retained place. Use its place value as the full step.</p>
<div class="wet-grid"><div class="wet-card"><h4>Two significant figures</h4><p><strong>0.047 truncated to 2 significant figures</strong></p><div class="wet-line" role="img" aria-label="0.047 ≤ x &lt; 0.048"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:25%;width:50%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">0.0465</span><span class="wet-tick" style="left:25.0%"></span><span class="wet-tick-label centre" style="left:25.0%">0.047</span><span class="wet-tick" style="left:50.0%"></span><span class="wet-tick-label" style="left:50.0%">0.0475</span><span class="wet-tick" style="left:75.0%"></span><span class="wet-tick-label" style="left:75.0%">0.048</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">0.0485</span><span class="wet-bound" style="left:25%"></span><span class="wet-bound open" style="left:75%"></span></div></div><p>The displayed value is positive: lower bound = 0.047; upper bound = 0.047 + 0.001 = 0.048.</p><p class="wet-interval-summary">0.047 ≤ x &lt; 0.048</p></div><div class="wet-card"><h4>Three significant figures at a power of ten</h4><p><strong>10.0 truncated to 3 significant figures</strong></p><div class="wet-line" role="img" aria-label="10 ≤ x &lt; 10.1"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:25%;width:50%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">9.95</span><span class="wet-tick" style="left:25.0%"></span><span class="wet-tick-label centre" style="left:25.0%">10</span><span class="wet-tick" style="left:50.0%"></span><span class="wet-tick-label" style="left:50.0%">10.05</span><span class="wet-tick" style="left:75.0%"></span><span class="wet-tick-label" style="left:75.0%">10.1</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">10.15</span><span class="wet-bound" style="left:25%"></span><span class="wet-bound open" style="left:75%"></span></div></div><p>The displayed value is positive: lower bound = 10.0; upper bound = 10.0 + 0.1 = 10.1.</p><p class="wet-interval-summary">10 ≤ x &lt; 10.1</p></div></div>
<h3>Extension: negatives and zero</h3>
<p>For a negative number, truncation still moves towards zero. The displayed value is therefore the included <strong>upper</strong> bound. Subtract the full step to find the excluded lower bound.</p>
<div class="wet-grid"><div class="wet-card"><h4>Negative display</h4><p><strong>−5.2 truncated to 1 decimal place</strong></p><div class="wet-line" role="img" aria-label="−5.3 &lt; x ≤ −5.2"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:25%;width:50%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">−5.35</span><span class="wet-tick" style="left:25.0%"></span><span class="wet-tick-label" style="left:25.0%">−5.3</span><span class="wet-tick" style="left:50.0%"></span><span class="wet-tick-label" style="left:50.0%">−5.25</span><span class="wet-tick" style="left:75.0%"></span><span class="wet-tick-label centre" style="left:75.0%">−5.2</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">−5.15</span><span class="wet-bound open" style="left:25%"></span><span class="wet-bound" style="left:75%"></span></div></div><p>The displayed value is negative: lower bound = −5.2 − 0.1 = −5.3; upper bound = −5.2.</p><p class="wet-interval-summary">−5.3 &lt; x ≤ −5.2</p></div><div class="wet-card"><h4>Zero display for real numbers</h4><p><strong>0.00 truncated to 2 decimal places</strong></p><div class="wet-line" role="img" aria-label="−0.01 &lt; x &lt; 0.01"><div class="wet-axis"><div class="wet-axis-line"></div><div class="wet-interval" style="left:25%;width:50%"></div><span class="wet-tick" style="left:0.0%"></span><span class="wet-tick-label" style="left:0.0%">−0.02</span><span class="wet-tick" style="left:25.0%"></span><span class="wet-tick-label" style="left:25.0%">−0.01</span><span class="wet-tick" style="left:50.0%"></span><span class="wet-tick-label centre" style="left:50.0%">0</span><span class="wet-tick" style="left:75.0%"></span><span class="wet-tick-label" style="left:75.0%">0.01</span><span class="wet-tick" style="left:100.0%"></span><span class="wet-tick-label" style="left:100.0%">0.02</span><span class="wet-bound open" style="left:25%"></span><span class="wet-bound open" style="left:75%"></span></div></div><p>Truncation towards zero means that values with magnitude less than 0.01 give zero. The bounds are −0.01 and 0.01.</p><p class="wet-interval-summary">−0.01 &lt; x &lt; 0.01</p></div></div>
<p>If a measurement cannot be negative, restrict the interval accordingly. For example, a non-negative measurement truncated to 0.00 to 2 decimal places satisfies <strong>0 ≤ x &lt; 0.01</strong>. If negative values are possible, the interval is <strong>−0.01 &lt; x &lt; 0.01</strong>.</p>
<h3>Build and test an error interval</h3>
<ol><li>Identify the full step from the given precision.</li><li>For a positive displayed value, add the step to find the upper bound. For a negative display, subtract the step to find the lower bound.</li><li>Include the displayed value and exclude the next value away from zero. For a zero display, exclude both endpoints (unless a context restricts the possible original values).</li></ol>
<div class="wet-explorer" id="wet-explorer">
<div class="wet-controls"><label class="wet-field" for="wet-round">Truncated display<select id="wet-round"><option value="0">1. Integer: 27</option><option value="1">2. One decimal place: 7.4</option><option value="2">3. Two decimal places: 12.36</option><option value="3">4. Three decimal places: 0.246</option><option value="4">5. Trailing zero: 4.80</option><option value="5">6. Significant figures at a power of ten: 10.0</option><option value="6">7. Two significant figures: 0.047</option><option value="7">8. Three significant figures: 0.00672</option><option value="8">9. Negative value: −5.2</option><option value="9">10. Negative significant figures: −0.047</option><option value="10">11. Zero to two decimal places: 0.00</option><option value="11">12. Zero to an integer: 0</option><option value="custom">Custom display</option></select></label><button id="wet-next" class="wet-btn secondary" type="button">Next example</button><button id="wet-reset" class="wet-btn secondary" type="button">Reset</button></div>
<details class="wet-custom"><summary>Create your own example</summary><form id="wet-custom-form" novalidate><div class="wet-controls"><label class="wet-field" for="wet-custom-value">Truncated value<input id="wet-custom-value" type="text" inputmode="text" maxlength="28" autocomplete="off"></label><label class="wet-field" for="wet-custom-accuracy">Accuracy<select id="wet-custom-accuracy"><option value="dp0">0 decimal places (integer)</option><option value="dp1">1 decimal place</option><option value="dp2">2 decimal places</option><option value="dp3">3 decimal places</option><option value="dp4">4 decimal places</option><option value="sf1">1 significant figure</option><option value="sf2">2 significant figures</option><option value="sf3">3 significant figures</option><option value="sf4">4 significant figures</option></select></label><button class="wet-btn" type="submit">Use example</button></div></form><p class="wet-small">Enter a value that is already truncated to the selected accuracy. Zero is supported for decimal places; the explorer assumes the original value is a real number (which may be negative).</p><p id="wet-custom-feedback" class="wet-feedback" role="status"></p></details>
<div class="wet-panel"><h4>1. Calculate the step and bounds</h4><p id="wet-question" class="wet-eq" aria-live="polite"></p><p id="wet-step-hint"></p><form id="wet-endpoint-form" novalidate><label class="wet-field" for="wet-step">Full step<input id="wet-step" type="text" inputmode="decimal" maxlength="30" autocomplete="off"></label><div class="wet-fields" style="margin-top:10px"><label class="wet-field" for="wet-lower">Lower bound<input id="wet-lower" type="text" inputmode="text" autocomplete="off" maxlength="30"></label><label class="wet-field" for="wet-upper">Upper bound<input id="wet-upper" type="text" inputmode="text" autocomplete="off" maxlength="30"></label></div><div class="wet-controls"><button class="wet-btn" type="submit">Check values</button><button id="wet-endpoint-reveal" class="wet-btn secondary" type="button">Reveal values</button></div></form><p id="wet-endpoint-feedback" class="wet-feedback" role="status"></p></div>
<div id="wet-symbol-panel" class="wet-panel" hidden><h4>2. Choose the inequality symbols</h4><form id="wet-symbol-form" novalidate><div class="wet-symbol-builder"><span id="wet-left-bound"></span><select id="wet-left-symbol" aria-label="Inequality between lower bound and x"><option value="">Choose</option><option value="&lt;">&lt;</option><option value="≤">≤</option><option value="&gt;">&gt;</option><option value="≥">≥</option></select><span>x</span><select id="wet-right-symbol" aria-label="Inequality between x and upper bound"><option value="">Choose</option><option value="&lt;">&lt;</option><option value="≤">≤</option><option value="&gt;">&gt;</option><option value="≥">≥</option></select><span id="wet-right-bound"></span></div><div class="wet-controls"><button class="wet-btn" type="submit">Check inequality</button><button id="wet-symbol-reveal" class="wet-btn secondary" type="button">Reveal inequality</button></div></form><p id="wet-symbol-feedback" class="wet-feedback" role="status"></p></div>
<div id="wet-candidate-panel" class="wet-panel" hidden><h4>3. Test possible original values</h4><p id="wet-interval-summary" class="wet-interval-summary"></p><div id="wet-line-container"></div><div class="wet-key"><span><span class="wet-key-dot"></span>Included endpoint</span><span><span class="wet-key-dot open"></span>Excluded endpoint</span></div><p>Choose a candidate value.</p><div id="wet-candidates" class="wet-options"></div><p id="wet-candidate-question" class="wet-eq" aria-live="polite"></p><div class="wet-options"><button id="wet-in" class="wet-option" type="button">In the error interval</button><button id="wet-out" class="wet-option" type="button">Outside the error interval</button><button id="wet-predict-reveal" class="wet-btn secondary" type="button">Reveal truncation</button></div><p id="wet-predict-feedback" class="wet-feedback" role="status"></p><p id="wet-rounded-result" class="wet-eq" aria-live="polite"></p></div>
<noscript><p>JavaScript is required for the interactive builder. Use the worked examples above instead.</p></noscript></div>
<div class="warning"><strong>Common mistakes:</strong> using half a step rather than the full step, including the next value away from zero, ignoring trailing zeros, or treating truncation of a negative number as rounding down towards negative infinity.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall place value, rounding to decimal places and significant figures, and included and excluded endpoints.</p></div></div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Integer","value":"27","mode":"dp","p":0,"precision":"0 decimal places (an integer)","var":"x","step":"1","lower":"27","upper":"28","left":"≤","right":"<","interval":"27 ≤ x < 28","ticks":["26.5","27","27.5","28","28.5"],"candidates":["26.99","27","27.01","27.5","27.99","28","28.01"]},{"title":"One decimal place","value":"7.4","mode":"dp","p":1,"precision":"1 decimal place","var":"x","step":"0.1","lower":"7.4","upper":"7.5","left":"≤","right":"<","interval":"7.4 ≤ x < 7.5","ticks":["7.35","7.4","7.45","7.5","7.55"],"candidates":["7.399","7.4","7.401","7.45","7.499","7.5","7.501"]},{"title":"Two decimal places","value":"12.36","mode":"dp","p":2,"precision":"2 decimal places","var":"x","step":"0.01","lower":"12.36","upper":"12.37","left":"≤","right":"<","interval":"12.36 ≤ x < 12.37","ticks":["12.355","12.36","12.365","12.37","12.375"],"candidates":["12.3599","12.36","12.3601","12.365","12.3699","12.37","12.3701"]},{"title":"Three decimal places","value":"0.246","mode":"dp","p":3,"precision":"3 decimal places","var":"x","step":"0.001","lower":"0.246","upper":"0.247","left":"≤","right":"<","interval":"0.246 ≤ x < 0.247","ticks":["0.2455","0.246","0.2465","0.247","0.2475"],"candidates":["0.24599","0.246","0.24601","0.2465","0.24699","0.247","0.24701"]},{"title":"Trailing zero","value":"4.80","mode":"dp","p":2,"precision":"2 decimal places","var":"x","step":"0.01","lower":"4.8","upper":"4.81","left":"≤","right":"<","interval":"4.8 ≤ x < 4.81","ticks":["4.795","4.8","4.805","4.81","4.815"],"candidates":["4.7999","4.8","4.8001","4.805","4.8099","4.81","4.8101"]},{"title":"Significant figures at a power of ten","value":"10.0","mode":"sf","p":3,"precision":"3 significant figures","var":"x","step":"0.1","lower":"10","upper":"10.1","left":"≤","right":"<","interval":"10 ≤ x < 10.1","ticks":["9.95","10","10.05","10.1","10.15"],"candidates":["9.999","10","10.001","10.05","10.099","10.1","10.101"]},{"title":"Two significant figures","value":"0.047","mode":"sf","p":2,"precision":"2 significant figures","var":"x","step":"0.001","lower":"0.047","upper":"0.048","left":"≤","right":"<","interval":"0.047 ≤ x < 0.048","ticks":["0.0465","0.047","0.0475","0.048","0.0485"],"candidates":["0.04699","0.047","0.04701","0.0475","0.04799","0.048","0.04801"]},{"title":"Three significant figures","value":"0.00672","mode":"sf","p":3,"precision":"3 significant figures","var":"x","step":"0.00001","lower":"0.00672","upper":"0.00673","left":"≤","right":"<","interval":"0.00672 ≤ x < 0.00673","ticks":["0.006715","0.00672","0.006725","0.00673","0.006735"],"candidates":["0.0067199","0.00672","0.0067201","0.006725","0.0067299","0.00673","0.0067301"]},{"title":"Negative value","value":"−5.2","mode":"dp","p":1,"precision":"1 decimal place","var":"x","step":"0.1","lower":"−5.3","upper":"−5.2","left":"<","right":"≤","interval":"−5.3 < x ≤ −5.2","ticks":["−5.35","−5.3","−5.25","−5.2","−5.15"],"candidates":["−5.301","−5.3","−5.299","−5.25","−5.201","−5.2","−5.199"]},{"title":"Negative significant figures","value":"−0.047","mode":"sf","p":2,"precision":"2 significant figures","var":"x","step":"0.001","lower":"−0.048","upper":"−0.047","left":"<","right":"≤","interval":"−0.048 < x ≤ −0.047","ticks":["−0.0485","−0.048","−0.0475","−0.047","−0.0465"],"candidates":["−0.04801","−0.048","−0.04799","−0.0475","−0.04701","−0.047","−0.04699"]},{"title":"Zero to two decimal places","value":"0.00","mode":"dp","p":2,"precision":"2 decimal places","var":"x","step":"0.01","lower":"−0.01","upper":"0.01","left":"<","right":"<","interval":"−0.01 < x < 0.01","ticks":["−0.02","−0.01","0","0.01","0.02"],"candidates":["−0.0101","−0.01","−0.0099","0","0.0099","0.01","0.0101"]},{"title":"Zero to an integer","value":"0","mode":"dp","p":0,"precision":"0 decimal places (an integer)","var":"x","step":"1","lower":"−1","upper":"1","left":"<","right":"<","interval":"−1 < x < 1","ticks":["−2","−1","0","1","2"],"candidates":["−1.01","−1","−0.99","0","0.99","1","1.01"]}];
const pow=n=>10n**BigInt(n);
const abs=n=>n<0n?-n:n;
function parse(value){
 let s=String(value).trim().replace(/−/g,'-');
 if(/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^([+-]?)(?:([0-9]{1,12})(?:\.([0-9]{1,24}))?|\.([0-9]{1,24}))$/);
 if(!m)return null;
 const w=m[2]||'0',f=m[3]||m[4]||'';
 return {n:BigInt(w+f)*(m[1]==='-'?-1n:1n),p:f.length};
}
function scaled(a,p){return a.n*pow(p-a.p);}
function compare(a,b){const x=parse(a),y=parse(b);if(!x||!y)return null;const p=Math.max(x.p,y.p),d=scaled(x,p)-scaled(y,p);return d===0n?0:d>0n?1:-1;}
function format(n,p,trim=true){
 const sign=n<0n?'−':'',s=String(abs(n)).padStart(p+1,'0');
 if(!p)return sign+s;
 const w=s.slice(0,-p),f=s.slice(-p),places=trim?f.replace(/0+$/,''):f;return sign+w+(places?'.'+places:'');
}
const magnitude=q=>String(abs(q.n)).length-q.p-1;
function truncatedValue(value,mode,p){
 const q=parse(value);if(!q)return null;
 if(q.n===0n)return mode==='dp'?format(0n,p,false):'0';
 const place=mode==='dp'?-p:magnitude(q)-p+1,scale=Math.max(q.p,0,-place),n=scaled(q,scale),u=pow(scale+place);
 const t=(n/u)*u;
 const dp=mode==='dp'?p:Math.max(0,p-1-(String(abs(t)).length-scale-1));
 return format(t/pow(scale-dp),dp,false);
}
function makeModel(value,mode,p){
 const q=parse(value);
 if(!q||q.p>12||compare(value,'−99999999')<0||compare(value,'99999999')>0||(q.n!==0n&&abs(q.n)*pow(12-q.p)<10000n)||!['dp','sf'].includes(mode)||!Number.isInteger(p)||p<(mode==='dp'?0:1)||p>4)
  throw Error('Enter a value between −99999999 and 99999999, with absolute value at least 0.00000001 (or zero), and choose an accuracy.');
 if(q.n===0n&&mode==='sf')throw Error('Zero cannot be specified to a positive number of significant figures. Choose decimal places instead.');
 const place=mode==='dp'?-p:magnitude(q)-p+1,scale=Math.max(q.p,0,2-place),n=scaled(q,scale),u=pow(scale+place);
 if(n%u!==0n)throw Error('That value is not a possible truncated result at this precision. Enter a value that is already truncated.');
 const l=n>0n?n:n-u,h=n<0n?n:n+u,lo=format(l,scale),hi=format(h,scale),valueText=truncatedValue(value,mode,p);
 const left=n>0n?'≤':'<',right=n<0n?'≤':'<';
 const precision=mode==='dp'&&p===0?'0 decimal places (an integer)':p+' '+(mode==='dp'?'decimal place':'significant figure')+(p===1?'':'s');
 const interval=lo+' '+left+' x '+right+' '+hi;
 const span=h-l,mid=l+span/2n;
 return {title:'Custom example',value:valueText,mode,p,precision,var:'x',step:format(u,scale),lower:lo,upper:hi,left,right,interval,ticks:[l-span/2n,l,mid,h,h+span/2n].map(z=>format(z,scale)),candidates:[l-u/100n,l,l+u/100n,mid,h-u/100n,h,h+u/100n].map(z=>format(z,scale))};
}
function truncated(m,value){return truncatedValue(value,m.mode,m.p);}
function belongs(m,value){if(!parse(value))return null;const l=compare(value,m.lower),h=compare(value,m.upper);return (l>0||(l===0&&m.left==='≤'))&&(h<0||(h===0&&m.right==='≤'));}
function position(m,value){const lo=parse(m.ticks[0]),hi=parse(m.ticks[4]),v=parse(value);if(!v)return null;const p=Math.max(lo.p,hi.p,v.p),l=scaled(lo,p),h=scaled(hi,p),x=scaled(v,p);if(x<l||x>h)return null;return Number((x-l)*100000000n/(h-l))/1000000;}
function gradeEndpoints(m,step,lower,upper){
 if(compare(step,m.step)!==0)return {status:'retry',field:'step',message:'Find the place value of the last retained digit. Use the full step, not half.'};
 if(compare(lower,m.lower)!==0)return {status:'retry',field:'lower',message:compare(m.value,'0')>0?'For a positive display, the displayed value is the lower bound.':'Subtract the full step from the displayed value to find the lower bound.'};
 if(compare(upper,m.upper)!==0)return {status:'retry',field:'upper',message:compare(m.value,'0')<0?'For a negative display, the displayed value is the upper bound.':'Add the full step to the displayed value to find the upper bound.'};
 return {status:'correct',message:'Correct. The bounds are '+m.lower+' and '+m.upper+'.'};
}
function gradeSymbols(m,left,right){
 if(left!==m.left)return {status:'retry',field:'left',message:'The lower bound is '+(m.left==='≤'?'included':'excluded')+'. Write '+m.lower+' '+m.left+' x.'};
 if(right!==m.right)return {status:'retry',field:'right',message:'The upper bound is '+(m.right==='≤'?'included':'excluded')+'. Write x '+m.right+' '+m.upper+'.'};
 return {status:'correct',message:'Correct. '+m.interval+'.'};
}
function explain(m,value){
 const t=truncated(m,value),inside=belongs(m,value);
 if(compare(value,m.lower)===0||compare(value,m.upper)===0)return value+' is '+(inside?'an included':'an excluded')+' endpoint and truncates to '+t+'.';
 return value+' lies '+(inside?'inside':'outside')+' the interval and truncates to '+t+(inside?'.':', not '+m.value+'.');
}
function gradePrediction(m,value,prediction){const valid=belongs(m,value);if(valid===null)return {status:'retry',message:'Choose a valid candidate value.'};if(valid===prediction)return {status:'correct',message:'Correct. '+explain(m,value),truncated:truncated(m,value)};return {status:'retry',message:'Compare the candidate with both endpoints. A ≤ sign includes an endpoint; a < sign excludes it.'};}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,compare,format,makeModel,truncated,belongs,position,gradeEndpoints,gradeSymbols,gradePrediction,explain};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function makeLine(m,value=null,state=''){
 const box=el('div','wet-line'),axis=el('div','wet-axis');box.setAttribute('role','img');box.setAttribute('aria-label',m.interval+'. '+(m.left==='≤'?'Filled':'Open')+' lower endpoint, '+(m.right==='≤'?'filled':'open')+' upper endpoint.'+(value===null?'':' Candidate '+value+'.'));
 const maxLength=Math.max(...[...m.ticks,value||''].map(s=>s.length));
 if(maxLength>7){axis.style.minWidth=Math.max(280,maxLength*38)+'px';axis.style.marginInline=Math.max(36,maxLength*4)+'px';}
 axis.append(el('div','wet-axis-line'),el('div','wet-interval'));
 for(const [i,v] of m.ticks.entries()){
  const tick=el('span','wet-tick'),txt=el('span','wet-tick-label'+(compare(v,m.value)===0?' centre':''),v);tick.style.left=25*i+'%';txt.style.left=25*i+'%';axis.append(tick,txt);
 }
 axis.append(el('span','wet-bound start'+(m.left==='<'?' open':'')),el('span','wet-bound end'+(m.right==='<'?' open':'')));
 const p=value===null?null:position(m,value);
 if(p!==null){const dot=el('span','wet-candidate'+(state?' '+state:''),'▼'),txt=el('span','wet-candidate-label',value);dot.style.left=p+'%';txt.style.left=p+'%';axis.append(dot,txt);}
 box.append(axis);return box;
}
function setup(){
 const by=id=>document.getElementById('wet-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),customForm=by('custom-form'),customValue=by('custom-value'),customAccuracy=by('custom-accuracy'),customFeedback=by('custom-feedback'),question=by('question'),stepHint=by('step-hint'),endpointForm=by('endpoint-form'),step=by('step'),lower=by('lower'),upper=by('upper'),endpointReveal=by('endpoint-reveal'),endpointFeedback=by('endpoint-feedback'),symbolPanel=by('symbol-panel'),leftBound=by('left-bound'),rightBound=by('right-bound'),left=by('left-symbol'),right=by('right-symbol'),symbolForm=by('symbol-form'),symbolReveal=by('symbol-reveal'),symbolFeedback=by('symbol-feedback'),candidatePanel=by('candidate-panel'),summary=by('interval-summary'),line=by('line-container'),candidates=by('candidates'),candidateQuestion=by('candidate-question'),inButton=by('in'),outButton=by('out'),predictReveal=by('predict-reveal'),predictFeedback=by('predict-feedback'),roundedResult=by('rounded-result');
 let m,current=null,lastCustom=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearPrediction(){say(predictFeedback,'');roundedResult.textContent='';for(const b of [inButton,outButton]){b.setAttribute('aria-pressed','false');b.dataset.state='';}}
 function clearCandidates(){candidatePanel.hidden=true;current=null;line.replaceChildren();candidates.replaceChildren();candidateQuestion.textContent='';clearPrediction();}
 function clearSymbols(){left.removeAttribute('aria-invalid');right.removeAttribute('aria-invalid');say(symbolFeedback,'');clearCandidates();}
 function clearEndpoints(){
  for(const x of [step,lower,upper])x.removeAttribute('aria-invalid');say(endpointFeedback,'');
  symbolPanel.hidden=true;left.value='';right.value='';clearSymbols();
 }
 function load(model){
  m=model;question.textContent='A real number x is truncated to '+m.precision+' and displayed as '+m.value+'.';stepHint.textContent='Truncation discards digits towards zero. Find the full step at the last retained place.';
  step.value='';lower.value='';upper.value='';clearEndpoints();
  customValue.value=m.value;customAccuracy.value=m.mode+m.p;customValue.removeAttribute('aria-invalid');say(customFeedback,'');
 }
 function loadSelected(){
  if(round.value==='custom'){if(!lastCustom)lastCustom=makeModel(m.value,m.mode,m.p);load(lastCustom);}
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
   const b=el('button','wet-option',value);b.type='button';b.dataset.value=value;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectCandidate(value));candidates.append(b);
  }
  selectCandidate(m.candidates[3]);
 }
 function checkEndpoints(revealed=false){
  clearEndpoints();const g=gradeEndpoints(m,step.value,lower.value,upper.value);
  say(endpointFeedback,revealed?'Values revealed: full step '+m.step+', bounds '+m.lower+' and '+m.upper+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){({step,lower,upper})[g.field].setAttribute('aria-invalid','true');return;}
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
  say(predictFeedback,revealed?'Truncation revealed. '+explain(m,current):g.message,revealed?'':g.status);
  roundedResult.textContent=current+' truncates to '+g.truncated+' at the stated accuracy.';draw(belongs(m,current)?'good':'bad');
 }
 for(const x of [step,lower,upper])x.addEventListener('input',clearEndpoints);
 endpointForm.addEventListener('submit',e=>{e.preventDefault();checkEndpoints();});
 endpointReveal.addEventListener('click',()=>{step.value=m.step;lower.value=m.lower;upper.value=m.upper;checkEndpoints(true);});
 for(const x of [left,right])x.addEventListener('change',clearSymbols);
 symbolForm.addEventListener('submit',e=>{e.preventDefault();checkSymbols();});
 symbolReveal.addEventListener('click',()=>{left.value=m.left;right.value=m.right;checkSymbols(true);});
 customForm.addEventListener('submit',e=>{e.preventDefault();try{lastCustom=makeModel(customValue.value,customAccuracy.value.slice(0,2),Number(customAccuracy.value.slice(2)));round.value='custom';load(lastCustom);say(customFeedback,'Custom example loaded.','correct');}catch(err){customValue.setAttribute('aria-invalid','true');say(customFeedback,err.message,'retry');}});
 for(const x of [customValue,customAccuracy])x.addEventListener(x===customAccuracy?'change':'input',()=>{customValue.removeAttribute('aria-invalid');say(customFeedback,'');});
 inButton.addEventListener('click',()=>predict(true));outButton.addEventListener('click',()=>predict(false));predictReveal.addEventListener('click',()=>{if(current!==null)predict(belongs(m,current),true);});
 round.addEventListener('change',loadSelected);next.addEventListener('click',()=>{round.value=round.value==='custom'?'0':String((Number(round.value)+1)%scenarios.length);loadSelected();});reset.addEventListener('click',()=>load(m));
 load(scenarios[0]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
