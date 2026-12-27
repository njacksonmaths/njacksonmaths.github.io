---
layout: skill
title: Writing Error Intervals for Decimal Values
skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-decimal-values
objective: Write error intervals for positive measurements rounded to decimal places or significant figures, using the halfway points between neighbouring rounded values.
hero:
  left: 0.01 ÷ 2
  right: '0.005'
  caption: Half the step for rounding to 2 decimal places.
video_id: ''
video_title: Writing error intervals for decimals and significant figures
video_plan:
- Recap error intervals and their inclusive lower and exclusive upper endpoints.
- 'Model rounding to one, two and three decimal places: identify the place value and halve the fixed rounding step.'
- 'Explain why trailing zeros matter: 4.80 to 2 decimal places has a step of 0.01, rather than 0.1.'
- Find the neighbouring rounded values for a positive decimal written to a stated number of significant figures.
- Investigate powers of ten. For 1.0 to 2 significant figures, the neighbours are 0.99 and 1.1. Use each gap separately to find the asymmetric bounds 0.995 and 1.05.
- Compare 10.00 to 2 decimal places with 10.0 to 3 significant figures, checking both endpoints using the original rounding rule.
examples:
- heading: One decimal place
  prompt: A positive measurement x rounds to 7.4 to 1 decimal place. Write the error interval for x.
  steps:
  - The neighbouring rounded values are 7.3 and 7.5. The rounding step on both sides is 0.1.
  - 'Halve the gaps: 0.1 ÷ 2 = 0.05 and 0.1 ÷ 2 = 0.05.'
  - 'Lower bound: 7.4 − 0.05 = 7.35.'
  - 'Upper bound: 7.4 + 0.05 = 7.45.'
  - 'Include the lower bound and exclude the upper bound: 7.35 ≤ x < 7.45.'
  answer: 7.35 ≤ x < 7.45
  note: Tenths are 0.1 apart, so half the rounding step is 0.05.
- heading: Two decimal places with a trailing zero
  prompt: A positive measurement x rounds to 4.80 to 2 decimal places. Write the error interval for x.
  steps:
  - The neighbouring rounded values are 4.79 and 4.81. The rounding step on both sides is 0.01.
  - 'Halve the gaps: 0.01 ÷ 2 = 0.005 and 0.01 ÷ 2 = 0.005.'
  - 'Lower bound: 4.80 − 0.005 = 4.795.'
  - 'Upper bound: 4.80 + 0.005 = 4.805.'
  - 'Include the lower bound and exclude the upper bound: 4.795 ≤ x < 4.805.'
  answer: 4.795 ≤ x < 4.805
  note: 4.80 has two decimal places. The step is 0.01, not 0.1.
- heading: Small decimal to three significant figures
  prompt: A positive measurement x rounds to 0.00672 to 3 significant figures. Write the error interval for x.
  steps:
  - The neighbouring rounded values are 0.00671 and 0.00673. The rounding step on both sides is 0.00001.
  - 'Halve the gaps: 0.00001 ÷ 2 = 0.000005 and 0.00001 ÷ 2 = 0.000005.'
  - 'Lower bound: 0.00672 − 0.000005 = 0.006715.'
  - 'Upper bound: 0.00672 + 0.000005 = 0.006725.'
  - 'Include the lower bound and exclude the upper bound: 0.006715 ≤ x < 0.006725.'
  answer: 0.006715 ≤ x < 0.006725
  note: Start at the first non-zero digit. The final significant digit is in the hundred-thousandths place.
- heading: Significant figures at a power of ten
  prompt: A positive measurement x rounds to 1.0 to 2 significant figures. Write the error interval for x.
  steps:
  - The neighbouring rounded values are 0.99 and 1.1. The lower gap is 0.01; the upper gap is 0.1.
  - 'Halve the gaps: 0.01 ÷ 2 = 0.005 and 0.1 ÷ 2 = 0.05.'
  - 'Lower bound: 1.0 − 0.005 = 0.995.'
  - 'Upper bound: 1.0 + 0.05 = 1.05.'
  - 'Include the lower bound and exclude the upper bound: 0.995 ≤ x < 1.05.'
  answer: 0.995 ≤ x < 1.05
  note: Below 1.0 the 2-significant-figure neighbours are spaced by 0.01, while above 1.0 they are spaced by 0.1. Use the two halfway points separately.
diagnostic:
- prompt: A positive number x rounds to 5.6 to one decimal place. Which is the error interval?
  options:
  - text: 5.5 ≤ x < 5.7
    correct: false
    feedback: These are the neighbouring tenths, not the halfway points.
  - text: 5.55 < x ≤ 5.65
    correct: false
    feedback: The lower endpoint is included and the upper endpoint is excluded.
  - text: 5.55 ≤ x < 5.65
    correct: true
    feedback: Correct. Half of 0.1 is 0.05.
  - text: 5.595 ≤ x < 5.605
    correct: false
    feedback: This incorrectly uses a step of 0.01.
- prompt: A positive number x rounds to 0.047 to 2 significant figures. What is the upper bound?
  options:
  - text: '0.0475'
    correct: true
    feedback: Correct. The neighbouring greater rounded value is 0.048.
  - text: '0.048'
    correct: false
    feedback: This is the next rounded value, not the halfway point.
  - text: '0.052'
    correct: false
    feedback: This uses a half-step of 0.005 instead of 0.0005.
  - text: '0.0465'
    correct: false
    feedback: This is the lower bound.
- prompt: A positive number x rounds to 1.0 to 2 significant figures. Which is its lower bound?
  options:
  - text: '0.95'
    correct: false
    feedback: This is halfway between 0.9 and 1.0, but 0.99 is the previous value to 2 significant figures.
  - text: '0.99'
    correct: false
    feedback: This is the previous rounded value.
  - text: '1.05'
    correct: false
    feedback: This is the upper bound.
  - text: '0.995'
    correct: true
    feedback: Correct. 0.995 is halfway between 0.99 and 1.0.
practice:
- heading: Choose the correct error interval
  items:
  - prompt: A positive number x rounds to 2.7 to 1 decimal place. Choose its error interval.
    answer_type: choice
    choices:
    - 2.65 ≤ x < 2.75
    - 2.6 ≤ x < 2.8
    - 2.65 < x ≤ 2.75
    - 2.695 ≤ x < 2.705
    answer: 2.65 ≤ x < 2.75
    solution: The neighbouring rounded values are 2.6 and 2.8. The rounding step on both sides is 0.1. Half of the lower gap is 0.05; half of the upper gap is 0.05. Lower bound = 2.7 − 0.05 = 2.65. Upper bound = 2.7 + 0.05 = 2.75. The lower bound rounds to 2.7, but the upper bound rounds to 2.8. Therefore 2.65 ≤ x < 2.75.
  - prompt: A positive number x rounds to 8.43 to 2 decimal places. Choose its error interval.
    answer_type: choice
    choices:
    - 8.42 ≤ x < 8.44
    - 8.425 < x ≤ 8.435
    - 8.425 ≤ x < 8.435
    - 8.38 ≤ x < 8.48
    answer: 8.425 ≤ x < 8.435
    solution: The neighbouring rounded values are 8.42 and 8.44. The rounding step on both sides is 0.01. Half of the lower gap is 0.005; half of the upper gap is 0.005. Lower bound = 8.43 − 0.005 = 8.425. Upper bound = 8.43 + 0.005 = 8.435. The lower bound rounds to 8.43, but the upper bound rounds to 8.44. Therefore 8.425 ≤ x < 8.435.
  - prompt: A positive number x rounds to 0.062 to 2 significant figures. Choose its error interval.
    answer_type: choice
    choices:
    - 0.057 ≤ x < 0.067
    - 0.0615 ≤ x < 0.0625
    - 0.061 ≤ x < 0.063
    - 0.0615 ≤ x ≤ 0.0625
    answer: 0.0615 ≤ x < 0.0625
    solution: The neighbouring rounded values are 0.061 and 0.063. The rounding step on both sides is 0.001. Half of the lower gap is 0.0005; half of the upper gap is 0.0005. Lower bound = 0.062 − 0.0005 = 0.0615. Upper bound = 0.062 + 0.0005 = 0.0625. The lower bound rounds to 0.062, but the upper bound rounds to 0.063. Therefore 0.0615 ≤ x < 0.0625.
  - prompt: A positive number x rounds to 10.0 to 3 significant figures. Choose its error interval.
    answer_type: choice
    choices:
    - 9.95 ≤ x < 10.05
    - 9.995 < x ≤ 10.05
    - 9.995 ≤ x < 10.005
    - 9.995 ≤ x < 10.05
    answer: 9.995 ≤ x < 10.05
    solution: The neighbouring rounded values are 9.99 and 10.1. The lower gap is 0.01; the upper gap is 0.1. Half of the lower gap is 0.005; half of the upper gap is 0.05. Lower bound = 10.0 − 0.005 = 9.995. Upper bound = 10.0 + 0.05 = 10.05. The lower bound rounds to 10.0, but the upper bound rounds to 10.1. Therefore 9.995 ≤ x < 10.05.
- heading: Write error intervals for decimal places
  items:
  - prompt: A positive measurement x rounds to 19.6 to 1 decimal place. Write the error interval for x.
    answer_type: inequality
    answer: 19.55 ≤ x < 19.65
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 19.5 and 19.7. The rounding step on both sides is 0.1. Half of the lower gap is 0.05; half of the upper gap is 0.05. Lower bound = 19.6 − 0.05 = 19.55. Upper bound = 19.6 + 0.05 = 19.65. The lower bound rounds to 19.6, but the upper bound rounds to 19.7. Therefore 19.55 ≤ x < 19.65.
  - prompt: A positive measurement x rounds to 3.58 to 2 decimal places. Write the error interval for x.
    answer_type: inequality
    answer: 3.575 ≤ x < 3.585
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 3.57 and 3.59. The rounding step on both sides is 0.01. Half of the lower gap is 0.005; half of the upper gap is 0.005. Lower bound = 3.58 − 0.005 = 3.575. Upper bound = 3.58 + 0.005 = 3.585. The lower bound rounds to 3.58, but the upper bound rounds to 3.59. Therefore 3.575 ≤ x < 3.585.
  - prompt: A positive measurement x rounds to 0.127 to 3 decimal places. Write the error interval for x.
    answer_type: inequality
    answer: 0.1265 ≤ x < 0.1275
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 0.126 and 0.128. The rounding step on both sides is 0.001. Half of the lower gap is 0.0005; half of the upper gap is 0.0005. Lower bound = 0.127 − 0.0005 = 0.1265. Upper bound = 0.127 + 0.0005 = 0.1275. The lower bound rounds to 0.127, but the upper bound rounds to 0.128. Therefore 0.1265 ≤ x < 0.1275.
  - prompt: A positive measurement x rounds to 8.00 to 2 decimal places. Write the error interval for x.
    answer_type: inequality
    answer: 7.995 ≤ x < 8.005
    variable: x
    input_hint: Write a double inequality using x, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 7.99 and 8.01. The rounding step on both sides is 0.01. Half of the lower gap is 0.005; half of the upper gap is 0.005. Lower bound = 8.00 − 0.005 = 7.995. Upper bound = 8.00 + 0.005 = 8.005. The lower bound rounds to 8.00, but the upper bound rounds to 8.01. Therefore 7.995 ≤ x < 8.005.
- heading: Write error intervals for significant figures
  items:
  - prompt: The mass m of a parcel is 5.4 kg to 2 significant figures. Write the error interval for m.
    answer_type: inequality
    answer: 5.35 ≤ m < 5.45
    variable: m
    input_hint: Write a double inequality using m, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 5.3 and 5.5. The rounding step on both sides is 0.1. Half of the lower gap is 0.05; half of the upper gap is 0.05. Lower bound = 5.4 − 0.05 = 5.35. Upper bound = 5.4 + 0.05 = 5.45. The lower bound rounds to 5.4, but the upper bound rounds to 5.5. Therefore 5.35 ≤ m < 5.45.
  - prompt: A length l in metres is recorded as 0.00836 m to 3 significant figures. Write the error interval for l.
    answer_type: inequality
    answer: 0.008355 ≤ l < 0.008365
    variable: l
    input_hint: Write a double inequality using l, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 0.00835 and 0.00837. The rounding step on both sides is 0.00001. Half of the lower gap is 0.000005; half of the upper gap is 0.000005. Lower bound = 0.00836 − 0.000005 = 0.008355. Upper bound = 0.00836 + 0.000005 = 0.008365. The lower bound rounds to 0.00836, but the upper bound rounds to 0.00837. Therefore 0.008355 ≤ l < 0.008365.
  - prompt: A distance d in metres is 0.100 m to 3 significant figures. Write the error interval for d.
    answer_type: inequality
    answer: 0.09995 ≤ d < 0.1005
    variable: d
    input_hint: Write a double inequality using d, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 0.0999 and 0.101. The lower gap is 0.0001; the upper gap is 0.001. Half of the lower gap is 0.00005; half of the upper gap is 0.0005. Lower bound = 0.100 − 0.00005 = 0.09995. Upper bound = 0.100 + 0.0005 = 0.1005. The lower bound rounds to 0.100, but the upper bound rounds to 0.101. Therefore 0.09995 ≤ d < 0.1005.
  - prompt: A time t in seconds is recorded as 1.00 s to 3 significant figures. Write the error interval for t.
    answer_type: inequality
    answer: 0.9995 ≤ t < 1.005
    variable: t
    input_hint: Write a double inequality using t, ≤ and <. You can type <= for ≤.
    solution: The neighbouring rounded values are 0.999 and 1.01. The lower gap is 0.001; the upper gap is 0.01. Half of the lower gap is 0.0005; half of the upper gap is 0.005. Lower bound = 1.00 − 0.0005 = 0.9995. Upper bound = 1.00 + 0.005 = 1.005. The lower bound rounds to 1.00, but the upper bound rounds to 1.01. Therefore 0.9995 ≤ t < 1.005.
challenge:
  prompt: A positive measurement x rounds to 10.00 to 2 decimal places and also to 10.0 to 3 significant figures. Write the error interval for each statement and then give the interval for values satisfying both.
  answer_type: multi_part
  parts:
  - label: Interval from 2 decimal places
    answer_type: inequality
    answer: 9.995 ≤ x < 10.005
    variable: x
    input_hint: Use x and inequality signs.
  - label: Interval from 3 significant figures
    answer_type: inequality
    answer: 9.995 ≤ x < 10.05
    variable: x
    input_hint: Use x and inequality signs.
  - label: Combined interval
    answer_type: inequality
    answer: 9.995 ≤ x < 10.005
    variable: x
    input_hint: Use x and inequality signs.
  solution: For 2 decimal places, the neighbours are 9.99 and 10.01. The endpoints are 9.995 and 10.005. For 3 significant figures, the neighbours are 9.99 and 10.1. Their halfway points with 10.0 are 9.995 and 10.05. Both conditions are satisfied on the narrower interval, 9.995 ≤ x < 10.005.
related:
- kind: Prerequisite
  title: Understanding Rounding Intervals
  skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
  description: Identify the range of values giving a rounded result.
- kind: Prerequisite
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Identify the place value used for rounding.
- kind: Prerequisite
  title: Rounding to Significant Figures
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-significant-figures
  description: Round from the first non-zero digit, including carries across powers of ten.
- kind: Related skill
  title: Writing Error Intervals for Integers
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-integers
  description: Write error intervals for integer-rounded measurements.
- kind: Next skill
  title: Error Intervals for Truncated Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--error-intervals-for-truncated-values
  description: Find all possible values producing a truncated result.
- kind: Related skill
  title: Finding Upper and Lower Bounds
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--finding-upper-and-lower-bounds
  description: Identify the limits on possible measurements.
- kind: Related skill
  title: Reading Scales with Decimal and Negative Values
  skill_id: skill-geometry-and-measures--measures-and-units--reading-scales--reading-scales-with-decimal-and-negative-values
  description: Interpret scales with decimal intervals.
---
<style>
.wed-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.wed-card,.wed-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.wed-card h4,.wed-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.wed-small{font-size:.88rem;color:#526877}
.wed-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.wed-line{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;margin:12px 0;padding:8px 0;overflow-x:auto}
.wed-axis{position:relative;min-width:280px;height:122px;margin-inline:30px;font-variant-numeric:tabular-nums}
.wed-axis-line{position:absolute;top:63px;left:0;right:0;height:3px;border-radius:2px;background:#23445e}
.wed-interval{position:absolute;left:25%;width:50%;top:61px;height:7px;background:#138779;z-index:1;border-radius:4px}
.wed-tick{position:absolute;top:56px;width:2px;height:17px;background:#23445e;transform:translateX(-50%)}
.wed-tick-label{position:absolute;top:79px;transform:translateX(-50%);font-size:.79rem;white-space:nowrap;color:#23445e;font-weight:650}
.wed-tick-label.centre{font-weight:800;color:#075d55}
.wed-bound{position:absolute;top:56px;width:17px;height:17px;border:2px solid #08786f;border-radius:50%;background:#08786f;box-sizing:border-box;transform:translateX(-50%);z-index:2}
.wed-bound.open{background:#fff}.wed-bound.end{left:75%}.wed-bound.start{left:25%}
.wed-candidate{position:absolute;top:35px;transform:translateX(-50%);height:16px;width:16px;display:flex;align-items:center;justify-content:center;color:#23445e;font-size:1.05rem;z-index:3}
.wed-candidate.good{color:#08786f}.wed-candidate.bad{color:#a63b25}
.wed-candidate-label{position:absolute;top:2px;transform:translateX(-50%);background:#e0ebf2;border:1px solid #94b1c6;border-radius:6px;color:#23445e;font-size:.8rem;font-weight:800;padding:3px 7px;white-space:nowrap;z-index:3}
.wed-key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.82rem;color:#526877;margin:8px 0}
.wed-key-dot{display:inline-block;width:12px;height:12px;border:2px solid #08786f;border-radius:50%;background:#08786f;margin-right:5px;vertical-align:middle;box-sizing:border-box}
.wed-key-dot.open{background:#fff}
.wed-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.wed-panel{margin-top:10px}.wed-panel[hidden],.wed-phase[hidden]{display:none!important}
.wed-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.wed-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.wed-field select,.wed-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.wed-field input[aria-invalid=true]{border:2px solid #a63b25}
.wed-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.wed-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.wed-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.wed-btn:focus-visible,.wed-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.wed-options{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.wed-option{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere;text-align:center}
.wed-option[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.wed-option[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.wed-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.wed-feedback[data-state=correct]{color:#075d55}.wed-feedback[data-state=retry]{color:#a63b25}
.wed-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
.wed-interval-summary{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
@media(max-width:480px){.wed-explorer,.wed-panel{padding:10px}.wed-btn{font-size:.87rem}.wed-axis{min-width:268px;margin-inline:30px}}
@media print{.wed-controls,.wed-options,.wed-feedback{display:none!important}}

.wed-symbol-builder{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:15px 0;padding:12px;border:1px solid #c5d7e0;border-radius:9px;background:#f7fafb;font-size:clamp(1.15rem,4vw,1.6rem);font-weight:800;color:#23445e;font-variant-numeric:tabular-nums}
.wed-symbol-builder select{font:inherit;color:#23445e;background:#fff;border:1px solid #a6bdc6;border-radius:7px;padding:7px;min-width:72px;text-align:center}
.wed-symbol-builder select[aria-invalid=true]{border:2px solid #a63b25}
.wed-equation-explain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.wed-equation-explain>div{background:#e4f4ef;border:1px solid #aacfc6;border-radius:8px;color:#075d55;padding:10px;min-width:0}
.wed-symbol{display:block;font-size:1.3rem;font-weight:800}
.wed-field[hidden]{display:none!important}
.wed-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.wed-custom summary{cursor:pointer;color:#23445e;font-weight:750}
@media(max-width:480px){.wed-symbol-builder{gap:5px;padding:8px}.wed-symbol-builder select{min-width:63px;padding:6px}}

.wed-dual{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:8px;margin:12px 0}
.wed-segment{min-width:0}.wed-segment h5{margin:0 0 4px;font-size:.84rem;color:#23445e}
.wed-segment .wed-line{margin:0}.wed-segment .wed-axis{min-width:175px;margin-inline:42px;height:109px}
.wed-segment .wed-interval{left:50%;width:50%}.wed-segment.upper .wed-interval{left:0;width:50%}
.wed-axis .wed-bound{top:56px}.wed-axis .wed-candidate-label{max-width:none}
.wed-scale-note{font-size:.83rem;color:#526877;margin:5px 0 8px}
.wed-gap-list{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}
.wed-gap-list span{background:#edf4f7;border-radius:7px;color:#23445e;font-weight:650;padding:6px 9px;font-size:.84rem}
</style>

<div class="knowledge-text">
<h3>Use halfway points to find the bounds</h3>
<p>An error interval describes the possible original values of a rounded measurement. For positive numbers rounded using the usual school convention, the lower halfway point is included and the upper halfway point is excluded.</p>
<p>For a value rounded to decimal places, the gaps between neighbouring rounded values are equal. To find the endpoints, halve the step, subtract from and add to the recorded value.</p>
<div class="wed-grid"><div class="wed-card"><h4>One decimal place</h4><p><strong>7.4 to 1 decimal place</strong></p><div class="wed-line" role="img" aria-label="7.35 ≤ x &lt; 7.45. Filled lower endpoint and open upper endpoint."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label" style="left:0%">7.3</span><span class="wed-tick" style="left:25%"></span><span class="wed-tick-label" style="left:25%">7.35</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label centre" style="left:50%">7.4</span><span class="wed-tick" style="left:75%"></span><span class="wed-tick-label" style="left:75%">7.45</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label" style="left:100%">7.5</span><span class="wed-bound start"></span><span class="wed-bound open end"></span></div></div><p>The neighbouring rounded values are 7.3 and 7.5. The rounding step on both sides is 0.1.</p><p>7.4 − 0.05 = 7.35</p><p>7.4 + 0.05 = 7.45</p><p class="wed-interval-summary">7.35 ≤ x &lt; 7.45</p></div><div class="wed-card"><h4>Two decimal places</h4><p><strong>4.80 to 2 decimal places</strong></p><div class="wed-line" role="img" aria-label="4.795 ≤ x &lt; 4.805. Filled lower endpoint and open upper endpoint."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label" style="left:0%">4.79</span><span class="wed-tick" style="left:25%"></span><span class="wed-tick-label" style="left:25%">4.795</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label centre" style="left:50%">4.80</span><span class="wed-tick" style="left:75%"></span><span class="wed-tick-label" style="left:75%">4.805</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label" style="left:100%">4.81</span><span class="wed-bound start"></span><span class="wed-bound open end"></span></div></div><p>The neighbouring rounded values are 4.79 and 4.81. The rounding step on both sides is 0.01.</p><p>4.80 − 0.005 = 4.795</p><p>4.80 + 0.005 = 4.805</p><p class="wed-interval-summary">4.795 ≤ x &lt; 4.805</p></div></div>
<div class="wed-key"><span><span class="wed-key-dot"></span>Included lower endpoint</span><span><span class="wed-key-dot open"></span>Excluded upper endpoint</span></div>
<h3>Rounding to significant figures</h3>
<p>Find the previous and next possible rounded values at the stated number of significant figures. Usually they are the same distance from the recorded value, but this is not always the case.</p>
<div class="wed-grid"><div class="wed-card"><h4>Two significant figures</h4><p><strong>0.047 to 2 significant figures</strong></p><div class="wed-line" role="img" aria-label="0.0465 ≤ x &lt; 0.0475. Filled lower endpoint and open upper endpoint."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label" style="left:0%">0.046</span><span class="wed-tick" style="left:25%"></span><span class="wed-tick-label" style="left:25%">0.0465</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label centre" style="left:50%">0.047</span><span class="wed-tick" style="left:75%"></span><span class="wed-tick-label" style="left:75%">0.0475</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label" style="left:100%">0.048</span><span class="wed-bound start"></span><span class="wed-bound open end"></span></div></div><p>The neighbouring rounded values are 0.046 and 0.048. The rounding step on both sides is 0.001.</p><p>0.047 − 0.0005 = 0.0465</p><p>0.047 + 0.0005 = 0.0475</p><p class="wed-interval-summary">0.0465 ≤ x &lt; 0.0475</p></div><div class="wed-card"><h4>Three significant figures</h4><p><strong>0.00672 to 3 significant figures</strong></p><div class="wed-line" role="img" aria-label="0.006715 ≤ x &lt; 0.006725. Filled lower endpoint and open upper endpoint."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label" style="left:0%">0.00671</span><span class="wed-tick" style="left:25%"></span><span class="wed-tick-label" style="left:25%">0.006715</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label centre" style="left:50%">0.00672</span><span class="wed-tick" style="left:75%"></span><span class="wed-tick-label" style="left:75%">0.006725</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label" style="left:100%">0.00673</span><span class="wed-bound start"></span><span class="wed-bound open end"></span></div></div><p>The neighbouring rounded values are 0.00671 and 0.00673. The rounding step on both sides is 0.00001.</p><p>0.00672 − 0.000005 = 0.006715</p><p>0.00672 + 0.000005 = 0.006725</p><p class="wed-interval-summary">0.006715 ≤ x &lt; 0.006725</p></div></div>
<h3>At a power of ten, the gaps may be different</h3>
<div class="wed-card"><h4>1.0 to 2 significant figures</h4><div class="wed-dual"><div class="wed-segment lower"><h5>Lower gap = 0.01</h5><div class="wed-line" role="img" aria-label="0.99, halfway 0.995 included, 1.0."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label" style="left:0%">0.99</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label" style="left:50%">0.995</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label centre" style="left:100%">1.0</span><span class="wed-bound" style="left:50%"></span></div></div></div><div class="wed-segment upper"><h5>Upper gap = 0.1</h5><div class="wed-line" role="img" aria-label="1.0, halfway 1.05 excluded, 1.1."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label centre" style="left:0%">1.0</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label" style="left:50%">1.05</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label" style="left:100%">1.1</span><span class="wed-bound open" style="left:50%"></span></div></div></div></div><p class="wed-scale-note">Separate number-line scales: each panel zooms in on its own gap.</p>
<div class="wed-gap-list"><span>Lower gap: 1.0 − 0.99 = 0.01</span><span>Upper gap: 1.1 − 1.0 = 0.1</span></div>
<p>Just below 1, two significant figures reach the hundredths place. Just above 1, two significant figures reach the tenths place. The lower halfway point is 0.995 and the upper halfway point is 1.05.</p><p class="wed-eq">0.995 ≤ x &lt; 1.05</p><p>0.995 rounds to 1.0 to 2 significant figures; 1.05 rounds to 1.1. This interval is not symmetrical about 1.0.</p></div>
<div class="wed-grid"><div class="wed-card"><h4>10.00 to 2 decimal places</h4><p><strong>10.00 to 2 decimal places</strong></p><div class="wed-line" role="img" aria-label="9.995 ≤ x &lt; 10.005. Filled lower endpoint and open upper endpoint."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label" style="left:0%">9.99</span><span class="wed-tick" style="left:25%"></span><span class="wed-tick-label" style="left:25%">9.995</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label centre" style="left:50%">10.00</span><span class="wed-tick" style="left:75%"></span><span class="wed-tick-label" style="left:75%">10.005</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label" style="left:100%">10.01</span><span class="wed-bound start"></span><span class="wed-bound open end"></span></div></div><p>The neighbouring rounded values are 9.99 and 10.01. The rounding step on both sides is 0.01.</p><p>10.00 − 0.005 = 9.995</p><p>10.00 + 0.005 = 10.005</p><p class="wed-interval-summary">9.995 ≤ x &lt; 10.005</p></div><div class="wed-card"><h4>10.0 to 3 significant figures</h4><p><strong>10.0 to 3 significant figures</strong></p><div class="wed-dual"><div class="wed-segment lower"><h5>Lower gap = 0.01</h5><div class="wed-line" role="img" aria-label="9.99, halfway 9.995 included, 10.0."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label" style="left:0%">9.99</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label" style="left:50%">9.995</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label centre" style="left:100%">10.0</span><span class="wed-bound" style="left:50%"></span></div></div></div><div class="wed-segment upper"><h5>Upper gap = 0.1</h5><div class="wed-line" role="img" aria-label="10.0, halfway 10.05 excluded, 10.1."><div class="wed-axis"><div class="wed-axis-line"></div><div class="wed-interval"></div><span class="wed-tick" style="left:0%"></span><span class="wed-tick-label centre" style="left:0%">10.0</span><span class="wed-tick" style="left:50%"></span><span class="wed-tick-label" style="left:50%">10.05</span><span class="wed-tick" style="left:100%"></span><span class="wed-tick-label" style="left:100%">10.1</span><span class="wed-bound open" style="left:50%"></span></div></div></div></div><p class="wed-scale-note">Separate number-line scales: each panel zooms in on its own gap.</p><p>The neighbouring rounded values are 9.99 and 10.1. The lower gap is 0.01; the upper gap is 0.1.</p><p>10.0 − 0.005 = 9.995</p><p>10.0 + 0.05 = 10.05</p><p class="wed-interval-summary">9.995 ≤ x &lt; 10.05</p></div></div>
<p>Despite representing the same numerical value, the two recorded values above have different stated accuracies. Decimal places have fixed steps; significant-figure steps can change when crossing a power of ten.</p>
<h3>Construct an error interval</h3>
<ol><li>Identify the previous and next possible values at the stated precision.</li><li>Find the separate halfway distances on each side.</li><li>Subtract the lower half-gap and add the upper half-gap to get the bounds.</li><li>Write the double inequality with the lower bound included and the upper bound excluded: <strong>lower bound ≤ x &lt; upper bound</strong>.</li></ol>
<div class="wed-explorer" id="wed-explorer">
<div class="wed-controls"><label class="wed-field" for="wed-round">Rounded measurement<select id="wed-round"><option value="0">1. One decimal place: 7.4</option><option value="1">2. Two decimal places: 12.36</option><option value="2">3. Three decimal places: 0.246</option><option value="3">4. Trailing zero: 4.80</option><option value="4">5. Decimal places at a power of ten: 10.00</option><option value="5">6. Small decimal: 0.001</option><option value="6">7. Two significant figures: 6.3</option><option value="7">8. Small significant-figure value: 0.047</option><option value="8">9. Three significant figures: 0.00672</option><option value="9">10. Power of ten: 1.0: 1.0</option><option value="10">11. Power of ten: 10.0: 10.0</option><option value="11">12. Power of ten: 0.100: 0.100</option><option value="custom">Custom measurement</option></select></label><button id="wed-next" class="wed-btn secondary" type="button">Next example</button><button id="wed-reset" class="wed-btn secondary" type="button">Reset</button></div>
<details class="wed-custom"><summary>Create your own example</summary><form id="wed-custom-form" novalidate><div class="wed-controls"><label class="wed-field" for="wed-custom-value">Positive rounded value<input id="wed-custom-value" type="text" inputmode="decimal" maxlength="24" autocomplete="off"></label><label class="wed-field" for="wed-custom-accuracy">Accuracy<select id="wed-custom-accuracy"><option value="dp1">1 decimal place</option><option value="dp2">2 decimal places</option><option value="dp3">3 decimal places</option><option value="dp4">4 decimal places</option><option value="sf1">1 significant figure</option><option value="sf2">2 significant figures</option><option value="sf3">3 significant figures</option><option value="sf4">4 significant figures</option></select></label><button class="wed-btn" type="submit">Use example</button></div></form><p class="wed-small">Enter a value that can be written to the chosen precision; any necessary trailing zeros are added.</p><p id="wed-custom-feedback" class="wed-feedback" role="status"></p></details>
<div class="wed-panel"><h4>1. Calculate the half-gaps and bounds</h4><p id="wed-question" class="wed-eq" aria-live="polite"></p><p id="wed-step-hint"></p><form id="wed-endpoint-form" novalidate><div class="wed-fields"><label class="wed-field" for="wed-half-down">Half of the lower gap<input id="wed-half-down" type="text" inputmode="decimal" autocomplete="off" maxlength="30"></label><label class="wed-field" for="wed-half-up">Half of the upper gap<input id="wed-half-up" type="text" inputmode="decimal" autocomplete="off" maxlength="30"></label></div><div class="wed-fields" style="margin-top:10px"><label class="wed-field" for="wed-lower">Lower bound<input id="wed-lower" type="text" inputmode="decimal" autocomplete="off" maxlength="30"></label><label class="wed-field" for="wed-upper">Upper bound<input id="wed-upper" type="text" inputmode="decimal" autocomplete="off" maxlength="30"></label></div><div class="wed-controls"><button class="wed-btn" type="submit">Check values</button><button id="wed-endpoint-reveal" class="wed-btn secondary" type="button">Reveal values</button></div></form><p id="wed-endpoint-feedback" class="wed-feedback" role="status"></p></div>
<div id="wed-symbol-panel" class="wed-panel" hidden><h4>2. Choose the inequality symbols</h4><form id="wed-symbol-form" novalidate><div class="wed-symbol-builder"><span id="wed-left-bound"></span><select id="wed-left-symbol" aria-label="Inequality between lower bound and x"><option value="">Choose</option><option value="&lt;">&lt;</option><option value="≤">≤</option><option value="&gt;">&gt;</option><option value="≥">≥</option></select><span>x</span><select id="wed-right-symbol" aria-label="Inequality between x and upper bound"><option value="">Choose</option><option value="&lt;">&lt;</option><option value="≤">≤</option><option value="&gt;">&gt;</option><option value="≥">≥</option></select><span id="wed-right-bound"></span></div><div class="wed-controls"><button class="wed-btn" type="submit">Check inequality</button><button id="wed-symbol-reveal" class="wed-btn secondary" type="button">Reveal inequality</button></div></form><p id="wed-symbol-feedback" class="wed-feedback" role="status"></p></div>
<div id="wed-candidate-panel" class="wed-panel" hidden><h4>3. Test possible original values</h4><p id="wed-interval-summary" class="wed-interval-summary"></p><div id="wed-line-container"></div><div class="wed-key"><span><span class="wed-key-dot"></span>Included lower bound</span><span><span class="wed-key-dot open"></span>Excluded upper bound</span></div><p>Choose a candidate value.</p><div id="wed-candidates" class="wed-options"></div><p id="wed-candidate-question" class="wed-eq" aria-live="polite"></p><div class="wed-options"><button id="wed-in" class="wed-option" type="button">In the error interval</button><button id="wed-out" class="wed-option" type="button">Outside the error interval</button><button id="wed-predict-reveal" class="wed-btn secondary" type="button">Reveal rounding</button></div><p id="wed-predict-feedback" class="wed-feedback" role="status"></p><p id="wed-rounded-result" class="wed-eq" aria-live="polite"></p></div>
<noscript><p>JavaScript is required for the interactive builder. Use the worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> confusing decimal places with significant figures, ignoring trailing zeros, using a whole step instead of a half-step, including the upper bound, or assuming equal gaps around a power of ten when using significant figures.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall rounding to decimal places and significant figures, and writing error intervals for integers.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"One decimal place","value":"7.4","mode":"dp","p":1,"precision":"1 decimal place","var":"x","down":"0.1","up":"0.1","halfDown":"0.05","halfUp":"0.05","prev":"7.3","next":"7.5","lower":"7.35","upper":"7.45","interval":"7.35 ≤ x < 7.45","asymmetric":false,"candidates":["7.349","7.35","7.351","7.4","7.449","7.45","7.451"]},{"title":"Two decimal places","value":"12.36","mode":"dp","p":2,"precision":"2 decimal places","var":"x","down":"0.01","up":"0.01","halfDown":"0.005","halfUp":"0.005","prev":"12.35","next":"12.37","lower":"12.355","upper":"12.365","interval":"12.355 ≤ x < 12.365","asymmetric":false,"candidates":["12.3549","12.355","12.3551","12.36","12.3649","12.365","12.3651"]},{"title":"Three decimal places","value":"0.246","mode":"dp","p":3,"precision":"3 decimal places","var":"x","down":"0.001","up":"0.001","halfDown":"0.0005","halfUp":"0.0005","prev":"0.245","next":"0.247","lower":"0.2455","upper":"0.2465","interval":"0.2455 ≤ x < 0.2465","asymmetric":false,"candidates":["0.24549","0.2455","0.24551","0.246","0.24649","0.2465","0.24651"]},{"title":"Trailing zero","value":"4.80","mode":"dp","p":2,"precision":"2 decimal places","var":"x","down":"0.01","up":"0.01","halfDown":"0.005","halfUp":"0.005","prev":"4.79","next":"4.81","lower":"4.795","upper":"4.805","interval":"4.795 ≤ x < 4.805","asymmetric":false,"candidates":["4.7949","4.795","4.7951","4.8","4.8049","4.805","4.8051"]},{"title":"Decimal places at a power of ten","value":"10.00","mode":"dp","p":2,"precision":"2 decimal places","var":"x","down":"0.01","up":"0.01","halfDown":"0.005","halfUp":"0.005","prev":"9.99","next":"10.01","lower":"9.995","upper":"10.005","interval":"9.995 ≤ x < 10.005","asymmetric":false,"candidates":["9.9949","9.995","9.9951","10","10.0049","10.005","10.0051"]},{"title":"Small decimal","value":"0.001","mode":"dp","p":3,"precision":"3 decimal places","var":"x","down":"0.001","up":"0.001","halfDown":"0.0005","halfUp":"0.0005","prev":"0.000","next":"0.002","lower":"0.0005","upper":"0.0015","interval":"0.0005 ≤ x < 0.0015","asymmetric":false,"candidates":["0.00049","0.0005","0.00051","0.001","0.00149","0.0015","0.00151"]},{"title":"Two significant figures","value":"6.3","mode":"sf","p":2,"precision":"2 significant figures","var":"x","down":"0.1","up":"0.1","halfDown":"0.05","halfUp":"0.05","prev":"6.2","next":"6.4","lower":"6.25","upper":"6.35","interval":"6.25 ≤ x < 6.35","asymmetric":false,"candidates":["6.249","6.25","6.251","6.3","6.349","6.35","6.351"]},{"title":"Small significant-figure value","value":"0.047","mode":"sf","p":2,"precision":"2 significant figures","var":"x","down":"0.001","up":"0.001","halfDown":"0.0005","halfUp":"0.0005","prev":"0.046","next":"0.048","lower":"0.0465","upper":"0.0475","interval":"0.0465 ≤ x < 0.0475","asymmetric":false,"candidates":["0.04649","0.0465","0.04651","0.047","0.04749","0.0475","0.04751"]},{"title":"Three significant figures","value":"0.00672","mode":"sf","p":3,"precision":"3 significant figures","var":"x","down":"0.00001","up":"0.00001","halfDown":"0.000005","halfUp":"0.000005","prev":"0.00671","next":"0.00673","lower":"0.006715","upper":"0.006725","interval":"0.006715 ≤ x < 0.006725","asymmetric":false,"candidates":["0.0067149","0.006715","0.0067151","0.00672","0.0067249","0.006725","0.0067251"]},{"title":"Power of ten: 1.0","value":"1.0","mode":"sf","p":2,"precision":"2 significant figures","var":"x","down":"0.01","up":"0.1","halfDown":"0.005","halfUp":"0.05","prev":"0.99","next":"1.1","lower":"0.995","upper":"1.05","interval":"0.995 ≤ x < 1.05","asymmetric":true,"candidates":["0.9949","0.995","0.9951","1","1.049","1.05","1.051"]},{"title":"Power of ten: 10.0","value":"10.0","mode":"sf","p":3,"precision":"3 significant figures","var":"x","down":"0.01","up":"0.1","halfDown":"0.005","halfUp":"0.05","prev":"9.99","next":"10.1","lower":"9.995","upper":"10.05","interval":"9.995 ≤ x < 10.05","asymmetric":true,"candidates":["9.9949","9.995","9.9951","10","10.049","10.05","10.051"]},{"title":"Power of ten: 0.100","value":"0.100","mode":"sf","p":3,"precision":"3 significant figures","var":"x","down":"0.0001","up":"0.001","halfDown":"0.00005","halfUp":"0.0005","prev":"0.0999","next":"0.101","lower":"0.09995","upper":"0.1005","interval":"0.09995 ≤ x < 0.1005","asymmetric":true,"candidates":["0.099949","0.09995","0.099951","0.1","0.10049","0.1005","0.10051"]}];
const pow=n=>10n**BigInt(n);
function parse(value){
 let s=String(value).trim();
 if(/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 const m=s.match(/^(?:([0-9]{1,12})(?:\.([0-9]{1,24}))?|\.([0-9]{1,24}))$/);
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
const magnitude=q=>String(q.n).length-q.p-1;
function roundValue(value,mode,p){
 const q=parse(value);if(!q)return null;
 if(q.n===0n)return mode==='dp'?format(0n,p,false):'0';
 const place=mode==='dp'?-p:magnitude(q)-p+1,scale=Math.max(q.p,0,-place),n=scaled(q,scale),u=pow(scale+place);
 const rounded=(n/u+(2n*(n%u)>=u?1n:0n))*u;
 const resultMag=String(rounded).length-scale-1,dp=mode==='dp'?p:Math.max(0,p-1-resultMag);
 return format(rounded/pow(scale-dp),dp,false);
}
function makeModel(value,mode,p){
 const q=parse(value);
 if(!q||q.n===0n||q.p>12||compare(value,'0.00000001')<0||compare(value,'99999999')>0||!['dp','sf'].includes(mode)||!Number.isInteger(p)||p<1||p>4)
  throw Error('Enter a positive value between 0.00000001 and 99999999 and choose 1–4 decimal places or significant figures.');
 const place=mode==='dp'?-p:magnitude(q)-p+1;
 const asymmetric=mode==='sf'&&/^10*$/.test(String(q.n));
 const downPlace=place-(asymmetric?1:0);
 const scale=Math.max(q.p,0,2-downPlace,2-place),n=scaled(q,scale),u=pow(scale+place),down=pow(scale+downPlace);
 if(n%u!==0n)throw Error('That value is not a possible rounded result at this precision. Enter a value that is already rounded.');
 const l=n-down/2n,h=n+u/2n,lo=format(l,scale),hi=format(h,scale),prev=format(n-down,scale),next=format(n+u,scale);
 const precision=p+' '+(mode==='dp'?'decimal place':'significant figure')+(p===1?'':'s');
 return {title:'Custom example',value:roundValue(value,mode,p),mode,p,precision,var:'x',down:format(down,scale),up:format(u,scale),halfDown:format(down/2n,scale),halfUp:format(u/2n,scale),prev:roundValue(prev,mode,p),next:roundValue(next,mode,p),lower:lo,upper:hi,interval:lo+' ≤ x < '+hi,asymmetric,candidates:[l-down/100n,l,l+down/100n,n,h-u/100n,h,h+u/100n].map(x=>format(x,scale))};
}
function rounded(m,value){return roundValue(value,m.mode,m.p);}
function belongs(m,value){return parse(value)?compare(value,m.lower)>=0&&compare(value,m.upper)<0:null;}
function positionBetween(a,b,value){
 const lo=parse(a),hi=parse(b),v=parse(value);if(!v)return null;
 const p=Math.max(lo.p,hi.p,v.p),l=scaled(lo,p),h=scaled(hi,p),x=scaled(v,p);
 if(x<l||x>h)return null;return Number((x-l)*100000000n/(h-l))/1000000;
}
function position(m,value){return positionBetween(m.prev,m.next,value);}
function gradeEndpoints(m,halfDown,halfUp,lower,upper){
 if(compare(halfDown,m.halfDown)!==0)return {status:'retry',field:'halfDown',message:'Find half the gap between '+m.prev+' and '+m.value+'.'};
 if(compare(halfUp,m.halfUp)!==0)return {status:'retry',field:'halfUp',message:'Find half the gap between '+m.value+' and '+m.next+'.'};
 if(compare(lower,m.lower)!==0)return {status:'retry',field:'lower',message:'Subtract the lower half-gap '+m.halfDown+' from '+m.value+'.'};
 if(compare(upper,m.upper)!==0)return {status:'retry',field:'upper',message:'Add the upper half-gap '+m.halfUp+' to '+m.value+'.'};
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
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,compare,format,makeModel,rounded,belongs,position,positionBetween,gradeEndpoints,gradeSymbols,gradePrediction,explain};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function axisLine(labels,positions,candidate,p,state,side=''){
 const box=el('div','wed-line'),axis=el('div','wed-axis');
 const maxLength=Math.max(...[...labels,candidate||''].map(s=>s.length));
 if(maxLength>7){axis.style.minWidth=Math.max(side?175:280,maxLength*(side?22:34))+'px';axis.style.marginInline=Math.max(side?42:30,maxLength*4)+'px';}
 axis.append(el('div','wed-axis-line'),el('div','wed-interval'));
 for(const [i,v] of labels.entries()){
  const centre=side==='lower'?i===2:side==='upper'?i===0:i===2;
  const tick=el('span','wed-tick'),txt=el('span','wed-tick-label'+(centre?' centre':''),v);tick.style.left=positions[i]+'%';txt.style.left=positions[i]+'%';axis.append(tick,txt);
 }
 if(side){const bound=el('span','wed-bound'+(side==='upper'?' open':''));bound.style.left='50%';axis.append(bound);}
 else axis.append(el('span','wed-bound start'),el('span','wed-bound open end'));
 if(candidate!==null&&p!==null){
  const dot=el('span','wed-candidate'+(state?' '+state:''),'▼'),txt=el('span','wed-candidate-label',candidate);
  dot.style.left=p+'%';txt.style.left=p+'%';axis.append(dot,txt);
 }
 box.append(axis);return box;
}
function makeLine(m,value=null,state=''){
 const label=m.interval+'. Lower endpoint filled, upper endpoint open.'+(value===null?'':' Candidate '+value+'.');
 if(!m.asymmetric){
  const box=axisLine([m.prev,m.lower,m.value,m.upper,m.next],[0,25,50,75,100],value,value===null?null:position(m,value),state);
  box.setAttribute('role','img');box.setAttribute('aria-label',label);return box;
 }
 const box=el('div','wed-asymmetric'),dual=el('div','wed-dual');box.setAttribute('role','img');box.setAttribute('aria-label',label+' Separate scales, lower gap '+m.down+', upper gap '+m.up+'.');
 for(const side of ['lower','upper']){
  const lower=side==='lower',labels=lower?[m.prev,m.lower,m.value]:[m.value,m.upper,m.next];
  const show=value!==null&&(lower?compare(value,m.value)<0:compare(value,m.value)>=0);
  const panel=el('div','wed-segment '+side),line=axisLine(labels,[0,50,100],show?value:null,show?positionBetween(labels[0],labels[2],value):null,state,side);
  panel.append(el('h5','', (lower?'Lower':'Upper')+' gap = '+(lower?m.down:m.up)),line);dual.append(panel);
 }
 box.append(dual,el('p','wed-scale-note','Separate number-line scales: each panel zooms in on its own gap.'));return box;
}
function setup(){
 const by=id=>document.getElementById('wed-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),customForm=by('custom-form'),customValue=by('custom-value'),customAccuracy=by('custom-accuracy'),customFeedback=by('custom-feedback'),question=by('question'),stepHint=by('step-hint'),endpointForm=by('endpoint-form'),halfDown=by('half-down'),halfUp=by('half-up'),lower=by('lower'),upper=by('upper'),endpointReveal=by('endpoint-reveal'),endpointFeedback=by('endpoint-feedback'),symbolPanel=by('symbol-panel'),leftBound=by('left-bound'),rightBound=by('right-bound'),left=by('left-symbol'),right=by('right-symbol'),symbolForm=by('symbol-form'),symbolReveal=by('symbol-reveal'),symbolFeedback=by('symbol-feedback'),candidatePanel=by('candidate-panel'),summary=by('interval-summary'),line=by('line-container'),candidates=by('candidates'),candidateQuestion=by('candidate-question'),inButton=by('in'),outButton=by('out'),predictReveal=by('predict-reveal'),predictFeedback=by('predict-feedback'),roundedResult=by('rounded-result');
 let m,current=null,lastCustom=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearPrediction(){say(predictFeedback,'');roundedResult.textContent='';for(const b of [inButton,outButton]){b.setAttribute('aria-pressed','false');b.dataset.state='';}}
 function clearCandidates(){candidatePanel.hidden=true;current=null;line.replaceChildren();candidates.replaceChildren();candidateQuestion.textContent='';clearPrediction();}
 function clearSymbols(){left.removeAttribute('aria-invalid');right.removeAttribute('aria-invalid');say(symbolFeedback,'');clearCandidates();}
 function clearEndpoints(){
  for(const x of [halfDown,halfUp,lower,upper])x.removeAttribute('aria-invalid');say(endpointFeedback,'');
  symbolPanel.hidden=true;left.value='';right.value='';clearSymbols();
 }
 function load(model){
  m=model;question.textContent='A positive measurement x rounds to '+m.value+' to '+m.precision+'.';stepHint.textContent='Previous rounded value: '+m.prev+'; next rounded value: '+m.next+'. Find each halfway distance.';
  halfDown.value='';halfUp.value='';lower.value='';upper.value='';clearEndpoints();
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
   const b=el('button','wed-option',value);b.type='button';b.dataset.value=value;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectCandidate(value));candidates.append(b);
  }
  selectCandidate(m.candidates[3]);
 }
 function checkEndpoints(revealed=false){
  clearEndpoints();const g=gradeEndpoints(m,halfDown.value,halfUp.value,lower.value,upper.value);
  say(endpointFeedback,revealed?'Values revealed: lower half-gap '+m.halfDown+', upper half-gap '+m.halfUp+', bounds '+m.lower+' and '+m.upper+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){({halfDown,halfUp,lower,upper})[g.field].setAttribute('aria-invalid','true');return;}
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
  roundedResult.textContent=current+' rounds to '+g.rounded+' to '+m.precision+'.';draw(belongs(m,current)?'good':'bad');
 }
 for(const x of [halfDown,halfUp,lower,upper])x.addEventListener('input',clearEndpoints);
 endpointForm.addEventListener('submit',e=>{e.preventDefault();checkEndpoints();});
 endpointReveal.addEventListener('click',()=>{halfDown.value=m.halfDown;halfUp.value=m.halfUp;lower.value=m.lower;upper.value=m.upper;checkEndpoints(true);});
 for(const x of [left,right])x.addEventListener('change',clearSymbols);
 symbolForm.addEventListener('submit',e=>{e.preventDefault();checkSymbols();});
 symbolReveal.addEventListener('click',()=>{left.value='≤';right.value='<';checkSymbols(true);});
 customForm.addEventListener('submit',e=>{e.preventDefault();try{lastCustom=makeModel(customValue.value,customAccuracy.value.slice(0,2),Number(customAccuracy.value.slice(2)));round.value='custom';load(lastCustom);say(customFeedback,'Custom example loaded.','correct');}catch(err){customValue.setAttribute('aria-invalid','true');say(customFeedback,err.message,'retry');}});
 for(const x of [customValue,customAccuracy])x.addEventListener(x===customAccuracy?'change':'input',()=>{customValue.removeAttribute('aria-invalid');say(customFeedback,'');});
 inButton.addEventListener('click',()=>predict(true));outButton.addEventListener('click',()=>predict(false));predictReveal.addEventListener('click',()=>{if(current!==null)predict(belongs(m,current),true);});
 round.addEventListener('change',loadSelected);next.addEventListener('click',()=>{round.value=round.value==='custom'?'0':String((Number(round.value)+1)%scenarios.length);loadSelected();});reset.addEventListener('click',()=>load(m));
 load(scenarios[0]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
