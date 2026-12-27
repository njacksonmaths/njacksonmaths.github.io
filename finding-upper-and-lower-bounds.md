---
layout: skill
title: Finding Upper and Lower Bounds
skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--finding-upper-and-lower-bounds
objective: Find the lower and upper bounds of rounded values, explain their meaning, and apply them to real-life measurements and whole-number counts.
hero:
  left: 10 ÷ 2
  right: '5'
  caption: Half the step when rounding to the nearest 10.
video_id: ''
video_title: Finding upper and lower bounds
video_plan:
- Define the lower and upper bounds of a rounded measurement using a number line. Explain why the upper bound is a limit rather than a largest possible continuous measurement.
- Find the bounds when rounding to the nearest whole number, multiple of 10 or another fixed step; halve the gap on each side.
- Apply the method to decimal places and significant figures, recording both answers with appropriate units.
- For a power of ten rounded to significant figures, use the two different gaps separately.
- 'Distinguish continuous quantities from whole-number counts: an excluded integer upper bound is not itself a possible count.'
- Use the bounds to decide whether a condition must hold, cannot hold, or depends on the actual measurement.
examples:
- heading: A whole-number measurement
  prompt: A rod measures 28 cm to the nearest centimetre. Find its lower and upper bounds.
  steps:
  - The neighbouring rounded values are 27 and 29; the rounding step is 1.
  - 'Halfway below: 28 − 0.5 = 27.5 cm.'
  - 'Halfway above: 28 + 0.5 = 28.5 cm.'
  - The lower bound is 27.5 cm (included); the upper bound is 28.5 cm (excluded).
  answer: Lower bound = 27.5 cm; upper bound = 28.5 cm
  note: 28.5 cm is the upper bound even though 28.5 cm would round to 29 cm.
- heading: Rounding to a multiple of five
  prompt: A distance is 65 m to the nearest 5 m. Find its lower and upper bounds.
  steps:
  - The neighbouring rounded values are 60 and 70; the rounding step is 5.
  - 'Halfway below: 65 − 2.5 = 62.5 m.'
  - 'Halfway above: 65 + 2.5 = 67.5 m.'
  - The lower bound is 62.5 m (included); the upper bound is 67.5 m (excluded).
  answer: Lower bound = 62.5 m; upper bound = 67.5 m
  note: The step is 5 m; the half-step is 2.5 m.
- heading: Two decimal places
  prompt: A mass is 4.80 kg to 2 decimal places. Find its lower and upper bounds.
  steps:
  - The neighbouring rounded values are 4.79 and 4.81; the rounding step is 0.01.
  - 'Halfway below: 4.80 − 0.005 = 4.795 kg.'
  - 'Halfway above: 4.80 + 0.005 = 4.805 kg.'
  - The lower bound is 4.795 kg (included); the upper bound is 4.805 kg (excluded).
  answer: Lower bound = 4.795 kg; upper bound = 4.805 kg
  note: 'Retain the trailing zero in the rounded measurement: it tells you the step is 0.01 kg.'
- heading: Two significant figures across a power of ten
  prompt: A length is 1.0 m to 2 significant figures. Find its lower and upper bounds.
  steps:
  - The neighbouring rounded values are 0.99 and 1.1; the gaps are 0.01 below and 0.1 above.
  - 'Halfway below: 1.0 − 0.005 = 0.995 m.'
  - 'Halfway above: 1.0 + 0.05 = 1.05 m.'
  - The lower bound is 0.995 m (included); the upper bound is 1.05 m (excluded).
  answer: Lower bound = 0.995 m; upper bound = 1.05 m
  note: The distances to the neighbouring rounded values differ, so the interval is not symmetrical.
diagnostic:
- prompt: A mass is 72 kg to the nearest kilogram. What is its upper bound?
  options:
  - text: 72.49 kg
    correct: false
    feedback: 72.49 is possible, but the upper bound is the exact limit, not an example just below it.
  - text: 72.5 kg
    correct: true
    feedback: Correct. Add half of 1 kg; the upper bound is excluded.
  - text: 73 kg
    correct: false
    feedback: This adds the whole rounding step.
  - text: 71.5 kg
    correct: false
    feedback: This is the lower bound.
- prompt: A gate is 2.4 m wide to one decimal place. A vehicle is exactly 2.35 m wide. Can you guarantee it is no wider than the gate?
  options:
  - text: No, the gate must be narrower.
    correct: false
    feedback: The gate is at least 2.35 m wide.
  - text: No, the lower bound is 2.3 m.
    correct: false
    feedback: This subtracts the whole step rather than half.
  - text: Yes, because the gate is at least 2.35 m wide.
    correct: true
    feedback: Correct. The lower bound is included and equals the vehicle width.
  - text: Yes, because the gate is exactly 2.4 m wide.
    correct: false
    feedback: The actual width may differ from the rounded value.
- prompt: A school has 350 pupils to the nearest 10. What is the greatest possible actual number of pupils?
  options:
  - text: '354'
    correct: true
    feedback: Correct. 355 is the excluded upper bound; 354 is the greatest integer below it.
  - text: '355'
    correct: false
    feedback: 355 would round to 360.
  - text: '350'
    correct: false
    feedback: This is the rounded count, not the largest possible integer.
  - text: '359'
    correct: false
    feedback: 359 rounds to 360.
practice:
- heading: Find a single bound
  items:
  - prompt: A length is 46 cm to the nearest centimetre. Find the lower bound in cm.
    answer_type: number
    answer: '45.5'
    solution: 'The neighbouring rounded values are 45 and 47; the rounding step is 1. Halfway below: 46 − 0.5 = 45.5 cm. Halfway above: 46 + 0.5 = 46.5 cm. The lower bound is 45.5 cm (included); the upper bound is 46.5 cm (excluded).'
  - prompt: A distance is 280 m to the nearest 10 m. Find the upper bound in m.
    answer_type: number
    answer: '285'
    solution: 'The neighbouring rounded values are 270 and 290; the rounding step is 10. Halfway below: 280 − 5 = 275 m. Halfway above: 280 + 5 = 285 m. The lower bound is 275 m (included); the upper bound is 285 m (excluded).'
  - prompt: A mass is 8.6 kg to one decimal place. Find the upper bound in kg.
    answer_type: number
    answer: '8.65'
    solution: 'The neighbouring rounded values are 8.5 and 8.7; the rounding step is 0.1. Halfway below: 8.6 − 0.05 = 8.55 kg. Halfway above: 8.6 + 0.05 = 8.65 kg. The lower bound is 8.55 kg (included); the upper bound is 8.65 kg (excluded).'
  - prompt: A length is 0.037 m to 2 significant figures. Find the lower bound in m.
    answer_type: number
    answer: '0.0365'
    solution: 'The neighbouring rounded values are 0.036 and 0.038; the rounding step is 0.001. Halfway below: 0.037 − 0.0005 = 0.0365 m. Halfway above: 0.037 + 0.0005 = 0.0375 m. The lower bound is 0.0365 m (included); the upper bound is 0.0375 m (excluded).'
- heading: Find both bounds
  items:
  - prompt: A journey is 120 km to the nearest 10 km. Find both bounds.
    answer_type: multi_part
    parts:
    - label: Lower bound (km)
      answer_type: number
      answer: '115'
    - label: Upper bound (km)
      answer_type: number
      answer: '125'
    solution: 'The neighbouring rounded values are 110 and 130; the rounding step is 10. Halfway below: 120 − 5 = 115 km. Halfway above: 120 + 5 = 125 km. The lower bound is 115 km (included); the upper bound is 125 km (excluded).'
  - prompt: A distance is 85 m to the nearest 5 m. Find both bounds.
    answer_type: multi_part
    parts:
    - label: Lower bound (m)
      answer_type: number
      answer: '82.5'
    - label: Upper bound (m)
      answer_type: number
      answer: '87.5'
    solution: 'The neighbouring rounded values are 80 and 90; the rounding step is 5. Halfway below: 85 − 2.5 = 82.5 m. Halfway above: 85 + 2.5 = 87.5 m. The lower bound is 82.5 m (included); the upper bound is 87.5 m (excluded).'
  - prompt: A mass is 12.36 kg to 2 decimal places. Find both bounds.
    answer_type: multi_part
    parts:
    - label: Lower bound (kg)
      answer_type: number
      answer: '12.355'
    - label: Upper bound (kg)
      answer_type: number
      answer: '12.365'
    solution: 'The neighbouring rounded values are 12.35 and 12.37; the rounding step is 0.01. Halfway below: 12.36 − 0.005 = 12.355 kg. Halfway above: 12.36 + 0.005 = 12.365 kg. The lower bound is 12.355 kg (included); the upper bound is 12.365 kg (excluded).'
  - prompt: A distance is 7400 m to 2 significant figures. Find both bounds.
    answer_type: multi_part
    parts:
    - label: Lower bound (m)
      answer_type: number
      answer: '7350'
    - label: Upper bound (m)
      answer_type: number
      answer: '7450'
    solution: 'The neighbouring rounded values are 7300 and 7500; the rounding step is 100. Halfway below: 7400 − 50 = 7350 m. Halfway above: 7400 + 50 = 7450 m. The lower bound is 7350 m (included); the upper bound is 7450 m (excluded).'
- heading: Apply bounds in context
  items:
  - prompt: A length is 0.100 m to 3 significant figures. Find both bounds.
    answer_type: multi_part
    parts:
    - label: Lower bound (m)
      answer_type: number
      answer: '0.09995'
    - label: Upper bound (m)
      answer_type: number
      answer: '0.1005'
    solution: 'The neighbouring rounded values are 0.0999 and 0.101; the gaps are 0.0001 below and 0.001 above. Halfway below: 0.100 − 0.00005 = 0.09995 m. Halfway above: 0.100 + 0.0005 = 0.1005 m. The lower bound is 0.09995 m (included); the upper bound is 0.1005 m (excluded).'
  - prompt: A stadium attendance is 4200 to the nearest 100. What is the greatest possible actual attendance?
    answer_type: number
    answer: '4249'
    solution: The error interval for the count n is 4150 ≤ n < 4250. Attendance is a whole number, so the greatest possible count is 4249.
  - prompt: A parcel is 2.5 kg to one decimal place. Is it guaranteed to have mass strictly less than 2.55 kg?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'Yes'
    solution: The interval is 2.45 ≤ m < 2.55. The exact upper bound 2.55 kg is excluded; every possible mass is strictly less than 2.55 kg.
  - prompt: A cabinet is 1.8 m tall to one decimal place. An opening is exactly 1.82 m tall. Is the cabinet guaranteed to fit without exceeding the opening height?
    answer_type: choice
    choices:
    - Guaranteed to fit
    - Guaranteed not to fit
    - Cannot be certain
    answer: Cannot be certain
    solution: The cabinet height h satisfies 1.75 ≤ h < 1.85. For example, 1.80 m fits but 1.84 m does not. The rounded information is insufficient.
challenge:
  prompt: A package weighs 3.60 kg to 2 decimal places. A delivery service accepts any package weighing at most 3.60 kg. Find the bounds of the actual mass and decide whether the package is definitely accepted.
  answer_type: multi_part
  parts:
  - label: Lower bound (kg)
    answer_type: number
    answer: '3.595'
  - label: Upper bound (kg)
    answer_type: number
    answer: '3.605'
  - label: Will it definitely be accepted?
    answer_type: choice
    choices:
    - Yes, definitely accepted
    - No, definitely rejected
    - Cannot be certain
    answer: Cannot be certain
  solution: Half the rounding step is 0.005 kg, so 3.595 ≤ m < 3.605. Some masses below or equal to 3.60 kg are accepted, but others (e.g. 3.604 kg) are not. The package is not guaranteed to be accepted or rejected.
related:
- kind: Prerequisite
  title: Writing Error Intervals for Integers
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-integers
  description: Find the interval for values rounded to integer multiples.
- kind: Prerequisite
  title: Writing Error Intervals for Decimal Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-decimal-values
  description: Use rounding precision to find exact limits.
- kind: Related skill
  title: Understanding Rounding Intervals
  skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
  description: Understand why the lower endpoint is included and upper excluded.
- kind: Related skill
  title: Error Intervals for Truncated Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--error-intervals-for-truncated-values
  description: Find limits when digits are discarded rather than rounded.
- kind: Next skill
  title: Bounds for Addition and Subtraction
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-addition-and-subtraction
  description: Combine bounds to minimise and maximise sums and differences.
- kind: Related skill
  title: Bounds for Multiplication and Division
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-multiplication-and-division
  description: Select bounds to minimise and maximise products and quotients.
---
<style>
.wub-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.wub-card,.wub-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.wub-card h4,.wub-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.wub-small{font-size:.88rem;color:#526877}
.wub-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.wub-line{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;margin:12px 0;padding:8px 0;overflow-x:auto}
.wub-axis{position:relative;min-width:280px;height:122px;margin-inline:30px;font-variant-numeric:tabular-nums}
.wub-axis-line{position:absolute;top:63px;left:0;right:0;height:3px;border-radius:2px;background:#23445e}
.wub-interval{position:absolute;left:25%;width:50%;top:61px;height:7px;background:#138779;z-index:1;border-radius:4px}
.wub-tick{position:absolute;top:56px;width:2px;height:17px;background:#23445e;transform:translateX(-50%)}
.wub-tick-label{position:absolute;top:79px;transform:translateX(-50%);font-size:.79rem;white-space:nowrap;color:#23445e;font-weight:650}
.wub-tick-label.centre{font-weight:800;color:#075d55}
.wub-bound{position:absolute;top:56px;width:17px;height:17px;border:2px solid #08786f;border-radius:50%;background:#08786f;box-sizing:border-box;transform:translateX(-50%);z-index:2}
.wub-bound.open{background:#fff}.wub-bound.end{left:75%}.wub-bound.start{left:25%}
.wub-candidate{position:absolute;top:35px;transform:translateX(-50%);height:16px;width:16px;display:flex;align-items:center;justify-content:center;color:#23445e;font-size:1.05rem;z-index:3}
.wub-candidate.good{color:#08786f}.wub-candidate.bad{color:#a63b25}
.wub-candidate-label{position:absolute;top:2px;transform:translateX(-50%);background:#e0ebf2;border:1px solid #94b1c6;border-radius:6px;color:#23445e;font-size:.8rem;font-weight:800;padding:3px 7px;white-space:nowrap;z-index:3}
.wub-key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.82rem;color:#526877;margin:8px 0}
.wub-key-dot{display:inline-block;width:12px;height:12px;border:2px solid #08786f;border-radius:50%;background:#08786f;margin-right:5px;vertical-align:middle;box-sizing:border-box}
.wub-key-dot.open{background:#fff}
.wub-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.wub-panel{margin-top:10px}.wub-panel[hidden],.wub-phase[hidden]{display:none!important}
.wub-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.wub-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.wub-field select,.wub-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.wub-field input[aria-invalid=true]{border:2px solid #a63b25}
.wub-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.wub-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.wub-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.wub-btn:focus-visible,.wub-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.wub-options{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.wub-option{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere;text-align:center}
.wub-option[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.wub-option[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.wub-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.wub-feedback[data-state=correct]{color:#075d55}.wub-feedback[data-state=retry]{color:#a63b25}
.wub-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
.wub-interval-summary{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
@media(max-width:480px){.wub-explorer,.wub-panel{padding:10px}.wub-btn{font-size:.87rem}.wub-axis{min-width:268px;margin-inline:30px}}
@media print{.wub-controls,.wub-options,.wub-feedback{display:none!important}}

.wub-symbol-builder{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:15px 0;padding:12px;border:1px solid #c5d7e0;border-radius:9px;background:#f7fafb;font-size:clamp(1.15rem,4vw,1.6rem);font-weight:800;color:#23445e;font-variant-numeric:tabular-nums}
.wub-symbol-builder select{font:inherit;color:#23445e;background:#fff;border:1px solid #a6bdc6;border-radius:7px;padding:7px;min-width:72px;text-align:center}
.wub-symbol-builder select[aria-invalid=true]{border:2px solid #a63b25}
.wub-equation-explain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.wub-equation-explain>div{background:#e4f4ef;border:1px solid #aacfc6;border-radius:8px;color:#075d55;padding:10px;min-width:0}
.wub-symbol{display:block;font-size:1.3rem;font-weight:800}
.wub-field[hidden]{display:none!important}
.wub-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.wub-custom summary{cursor:pointer;color:#23445e;font-weight:750}
@media(max-width:480px){.wub-symbol-builder{gap:5px;padding:8px}.wub-symbol-builder select{min-width:63px;padding:6px}}

.wub-dual{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:8px;margin:12px 0}
.wub-segment{min-width:0}.wub-segment h5{margin:0 0 4px;font-size:.84rem;color:#23445e}
.wub-segment .wub-line{margin:0}.wub-segment .wub-axis{min-width:175px;margin-inline:42px;height:109px}
.wub-segment .wub-interval{left:50%;width:50%}.wub-segment.upper .wub-interval{left:0;width:50%}
.wub-axis .wub-bound{top:56px}.wub-axis .wub-candidate-label{max-width:none}
.wub-scale-note{font-size:.83rem;color:#526877;margin:5px 0 8px}
.wub-gap-list{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}
.wub-gap-list span{background:#edf4f7;border-radius:7px;color:#23445e;font-weight:650;padding:6px 9px;font-size:.84rem}

.wub-bounds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:10px 0}
.wub-limit{background:#e4f4ef;border:1px solid #aacfc6;border-radius:8px;padding:10px;color:#075d55;min-width:0}
.wub-limit strong{display:block;font-size:clamp(1.15rem,3vw,1.5rem);overflow-wrap:anywhere}
.wub-limit span{font-size:.84rem}
.wub-compare{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.wub-limit-note{font-size:.85rem;color:#23445e;margin:4px 0}
</style>

<div class="knowledge-text">
<h3>Bounds are the exact limits of a rounded measurement</h3>
<p>A measurement rounded to a given accuracy is not necessarily exact. The <strong>lower bound</strong> is the least possible value for the positive rounded measurements considered here. The <strong>upper bound</strong> is the least value that is at or above every possible original value; although it can be approached as closely as needed, it is not itself included.</p>
<p>For example, a length given as 28 cm to the nearest centimetre may be 27.5 cm or 28.499 cm. It cannot be 28.5 cm, since that rounds to 29 cm.</p>
<div class="wub-card"><h4>A length rounded to the nearest centimetre</h4><p><strong>28 to the nearest 1</strong></p><div class="wub-line" role="img" aria-label="27.5 ≤ x &lt; 28.5. Filled lower endpoint and open upper endpoint."><div class="wub-axis"><div class="wub-axis-line"></div><div class="wub-interval"></div><span class="wub-tick" style="left:0%"></span><span class="wub-tick-label" style="left:0%">27</span><span class="wub-tick" style="left:25%"></span><span class="wub-tick-label" style="left:25%">27.5</span><span class="wub-tick" style="left:50%"></span><span class="wub-tick-label centre" style="left:50%">28</span><span class="wub-tick" style="left:75%"></span><span class="wub-tick-label" style="left:75%">28.5</span><span class="wub-tick" style="left:100%"></span><span class="wub-tick-label" style="left:100%">29</span><span class="wub-bound start"></span><span class="wub-bound open end"></span></div></div><p>The neighbouring rounded values are 27 and 29; the rounding step is 1.</p><p>28 − 0.5 = 27.5</p><p>28 + 0.5 = 28.5</p><div class="wub-bounds"><div class="wub-limit"><span>Lower bound · included</span><strong>27.5</strong></div><div class="wub-limit"><span>Upper bound · excluded</span><strong>28.5</strong></div></div></div>
<div class="wub-key"><span><span class="wub-key-dot"></span>Included lower endpoint</span><span><span class="wub-key-dot open"></span>Excluded upper endpoint</span></div>
<p>We can write the possible values as <strong>27.5 ≤ x &lt; 28.5</strong>. The lower and upper bounds are the two numbers at the ends of this interval.</p>
<h3>Find the halfway points</h3>
<ol><li>Identify the previous and next possible rounded values at the given precision.</li><li>Calculate the halfway point between the recorded value and the lower neighbour. This gives the lower bound.</li><li>Calculate the halfway point between the recorded value and the upper neighbour. This gives the upper bound.</li><li>Give both exact bounds, keeping the same units as the original measurement.</li></ol>
<div class="wub-grid"><div class="wub-card"><h4>Nearest ten</h4><p><strong>340 to the nearest 10</strong></p><div class="wub-line" role="img" aria-label="335 ≤ x &lt; 345. Filled lower endpoint and open upper endpoint."><div class="wub-axis"><div class="wub-axis-line"></div><div class="wub-interval"></div><span class="wub-tick" style="left:0%"></span><span class="wub-tick-label" style="left:0%">330</span><span class="wub-tick" style="left:25%"></span><span class="wub-tick-label" style="left:25%">335</span><span class="wub-tick" style="left:50%"></span><span class="wub-tick-label centre" style="left:50%">340</span><span class="wub-tick" style="left:75%"></span><span class="wub-tick-label" style="left:75%">345</span><span class="wub-tick" style="left:100%"></span><span class="wub-tick-label" style="left:100%">350</span><span class="wub-bound start"></span><span class="wub-bound open end"></span></div></div><p>The neighbouring rounded values are 330 and 350; the rounding step is 10.</p><p>340 − 5 = 335</p><p>340 + 5 = 345</p><div class="wub-bounds"><div class="wub-limit"><span>Lower bound · included</span><strong>335</strong></div><div class="wub-limit"><span>Upper bound · excluded</span><strong>345</strong></div></div></div><div class="wub-card"><h4>Nearest five</h4><p><strong>65 to the nearest 5</strong></p><div class="wub-line" role="img" aria-label="62.5 ≤ x &lt; 67.5. Filled lower endpoint and open upper endpoint."><div class="wub-axis"><div class="wub-axis-line"></div><div class="wub-interval"></div><span class="wub-tick" style="left:0%"></span><span class="wub-tick-label" style="left:0%">60</span><span class="wub-tick" style="left:25%"></span><span class="wub-tick-label" style="left:25%">62.5</span><span class="wub-tick" style="left:50%"></span><span class="wub-tick-label centre" style="left:50%">65</span><span class="wub-tick" style="left:75%"></span><span class="wub-tick-label" style="left:75%">67.5</span><span class="wub-tick" style="left:100%"></span><span class="wub-tick-label" style="left:100%">70</span><span class="wub-bound start"></span><span class="wub-bound open end"></span></div></div><p>The neighbouring rounded values are 60 and 70; the rounding step is 5.</p><p>65 − 2.5 = 62.5</p><p>65 + 2.5 = 67.5</p><div class="wub-bounds"><div class="wub-limit"><span>Lower bound · included</span><strong>62.5</strong></div><div class="wub-limit"><span>Upper bound · excluded</span><strong>67.5</strong></div></div></div></div>
<h3>Decimal places and significant figures</h3>
<p>Use the place value of the last retained digit to determine the rounding step. If there is a trailing zero, use the stated accuracy, not the number of non-zero digits.</p>
<div class="wub-grid"><div class="wub-card"><h4>Two decimal places</h4><p><strong>4.80 to 2 decimal places</strong></p><div class="wub-line" role="img" aria-label="4.795 ≤ x &lt; 4.805. Filled lower endpoint and open upper endpoint."><div class="wub-axis"><div class="wub-axis-line"></div><div class="wub-interval"></div><span class="wub-tick" style="left:0%"></span><span class="wub-tick-label" style="left:0%">4.79</span><span class="wub-tick" style="left:25%"></span><span class="wub-tick-label" style="left:25%">4.795</span><span class="wub-tick" style="left:50%"></span><span class="wub-tick-label centre" style="left:50%">4.80</span><span class="wub-tick" style="left:75%"></span><span class="wub-tick-label" style="left:75%">4.805</span><span class="wub-tick" style="left:100%"></span><span class="wub-tick-label" style="left:100%">4.81</span><span class="wub-bound start"></span><span class="wub-bound open end"></span></div></div><p>The neighbouring rounded values are 4.79 and 4.81; the rounding step is 0.01.</p><p>4.80 − 0.005 = 4.795</p><p>4.80 + 0.005 = 4.805</p><div class="wub-bounds"><div class="wub-limit"><span>Lower bound · included</span><strong>4.795</strong></div><div class="wub-limit"><span>Upper bound · excluded</span><strong>4.805</strong></div></div></div><div class="wub-card"><h4>Two significant figures</h4><p><strong>0.047 to 2 significant figures</strong></p><div class="wub-line" role="img" aria-label="0.0465 ≤ x &lt; 0.0475. Filled lower endpoint and open upper endpoint."><div class="wub-axis"><div class="wub-axis-line"></div><div class="wub-interval"></div><span class="wub-tick" style="left:0%"></span><span class="wub-tick-label" style="left:0%">0.046</span><span class="wub-tick" style="left:25%"></span><span class="wub-tick-label" style="left:25%">0.0465</span><span class="wub-tick" style="left:50%"></span><span class="wub-tick-label centre" style="left:50%">0.047</span><span class="wub-tick" style="left:75%"></span><span class="wub-tick-label" style="left:75%">0.0475</span><span class="wub-tick" style="left:100%"></span><span class="wub-tick-label" style="left:100%">0.048</span><span class="wub-bound start"></span><span class="wub-bound open end"></span></div></div><p>The neighbouring rounded values are 0.046 and 0.048; the rounding step is 0.001.</p><p>0.047 − 0.0005 = 0.0465</p><p>0.047 + 0.0005 = 0.0475</p><div class="wub-bounds"><div class="wub-limit"><span>Lower bound · included</span><strong>0.0465</strong></div><div class="wub-limit"><span>Upper bound · excluded</span><strong>0.0475</strong></div></div></div></div>
<h4>Special case: crossing a power of ten</h4>
<p>For 1.0 to two significant figures, the previous value is 0.99 and the next value is 1.1. The gaps are different, so the bounds must be calculated separately.</p>
<div class="wub-card"><h4>1.0 to 2 significant figures</h4><p><strong>1.0 to 2 significant figures</strong></p><div class="wub-dual"><div class="wub-segment lower"><h5>Lower gap = 0.01</h5><div class="wub-line" role="img" aria-label="0.99, halfway 0.995 included, 1.0."><div class="wub-axis"><div class="wub-axis-line"></div><div class="wub-interval"></div><span class="wub-tick" style="left:0%"></span><span class="wub-tick-label" style="left:0%">0.99</span><span class="wub-tick" style="left:50%"></span><span class="wub-tick-label" style="left:50%">0.995</span><span class="wub-tick" style="left:100%"></span><span class="wub-tick-label centre" style="left:100%">1.0</span><span class="wub-bound" style="left:50%"></span></div></div></div><div class="wub-segment upper"><h5>Upper gap = 0.1</h5><div class="wub-line" role="img" aria-label="1.0, halfway 1.05 excluded, 1.1."><div class="wub-axis"><div class="wub-axis-line"></div><div class="wub-interval"></div><span class="wub-tick" style="left:0%"></span><span class="wub-tick-label centre" style="left:0%">1.0</span><span class="wub-tick" style="left:50%"></span><span class="wub-tick-label" style="left:50%">1.05</span><span class="wub-tick" style="left:100%"></span><span class="wub-tick-label" style="left:100%">1.1</span><span class="wub-bound open" style="left:50%"></span></div></div></div></div><p class="wub-scale-note">Separate number-line scales: each panel zooms in on its own gap.</p><p>The neighbouring rounded values are 0.99 and 1.1; the gaps are 0.01 below and 0.1 above.</p><p>1.0 − 0.005 = 0.995</p><p>1.0 + 0.05 = 1.05</p><div class="wub-bounds"><div class="wub-limit"><span>Lower bound · included</span><strong>0.995</strong></div><div class="wub-limit"><span>Upper bound · excluded</span><strong>1.05</strong></div></div></div>
<h3>Bounds and greatest possible whole-number counts</h3>
<p>If a count of pupils is 350 to the nearest ten, then <strong>345 ≤ n &lt; 355</strong>. The mathematical bounds of the rounding interval are 345 and 355. Since the count must be an integer, the greatest possible actual count is 354, not 355. The smallest is 345.</p>
<div class="wub-compare"><h4>Possible whole-number counts</h4><div style="display:flex;flex-wrap:wrap;gap:6px;margin:9px 0"><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">345</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">346</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">347</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">348</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">349</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">350</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">351</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">352</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">353</span><span style="background:#e4f4ef;color:#075d55;border:1px solid #aacfc6;border-radius:6px;padding:7px;font-weight:700">354</span><span style="background:#fff1ed;color:#a63b25;border:1px solid #e2b2a4;border-radius:6px;padding:7px;text-decoration:line-through;font-weight:700">355</span></div><p class="wub-limit-note">345 is the smallest possible count; 354 is the greatest. 355 is excluded.</p></div>
<h3>Use bounds to make decisions</h3>
<p>A package has mass 2.5 kg to one decimal place. Its lower bound is 2.45 kg and its upper bound is 2.55 kg.</p>
<div class="wub-grid"><div class="wub-card"><h4>Must be less than 2.55 kg</h4><p>Every possible mass is strictly below 2.55 kg (the upper bound), so the answer is yes.</p></div><div class="wub-card"><h4>Must be less than 2.50 kg?</h4><p>No guarantee can be made: 2.48 kg is less than 2.50 kg, but 2.53 kg is not. Both are possible.</p></div></div>
<h3>Explore the bounds</h3>
<div class="wub-explorer" id="wub-explorer">
<div class="wub-controls"><label class="wub-field" for="wub-round">Rounded measurement<select id="wub-round"><option value="0">1. Nearest whole number: 28</option><option value="1">2. Nearest ten: 340</option><option value="2">3. Nearest five: 65</option><option value="3">4. Nearest fifty: 450</option><option value="4">5. One decimal place: 7.4</option><option value="5">6. Two decimal places: 4.80</option><option value="6">7. Three decimal places: 0.246</option><option value="7">8. Two significant figures: 5600</option><option value="8">9. Small significant-figure value: 0.047</option><option value="9">10. Three significant figures: 0.00672</option><option value="10">11. Significant figures at 1.0: 1.0</option><option value="11">12. Significant figures at 10.0: 10.0</option><option value="custom">Custom measurement</option></select></label><button id="wub-next" class="wub-btn secondary" type="button">Next example</button><button id="wub-reset" class="wub-btn secondary" type="button">Reset</button></div>
<details class="wub-custom"><summary>Create your own example</summary><form id="wub-custom-form" novalidate><div class="wub-controls"><label class="wub-field" for="wub-custom-value">Positive rounded value<input id="wub-custom-value" type="text" inputmode="decimal" maxlength="24" autocomplete="off"></label><label class="wub-field" for="wub-custom-accuracy">Accuracy<select id="wub-custom-accuracy"><option value="step|1">Nearest 1</option><option value="step|5">Nearest 5</option><option value="step|10">Nearest 10</option><option value="step|20">Nearest 20</option><option value="step|50">Nearest 50</option><option value="step|100">Nearest 100</option><option value="step|500">Nearest 500</option><option value="step|1000">Nearest 1000</option><option value="dp|1">1 decimal place</option><option value="dp|2">2 decimal places</option><option value="dp|3">3 decimal places</option><option value="dp|4">4 decimal places</option><option value="sf|1">1 significant figure</option><option value="sf|2">2 significant figures</option><option value="sf|3">3 significant figures</option><option value="sf|4">4 significant figures</option></select></label><button class="wub-btn" type="submit">Use example</button></div></form><p class="wub-small">Choose a positive value that is already rounded to the selected accuracy. Any necessary trailing zeros are added.</p><p id="wub-custom-feedback" class="wub-feedback" role="status"></p></details>
<div class="wub-panel"><h4>1. Find the lower and upper bounds</h4><p id="wub-question" class="wub-eq" aria-live="polite"></p><p id="wub-step-hint"></p><form id="wub-endpoint-form" novalidate><div class="wub-fields"><label class="wub-field" for="wub-lower">Lower bound<input id="wub-lower" type="text" inputmode="decimal" autocomplete="off" maxlength="30"></label><label class="wub-field" for="wub-upper">Upper bound<input id="wub-upper" type="text" inputmode="decimal" autocomplete="off" maxlength="30"></label></div><div class="wub-controls"><button class="wub-btn" type="submit">Check bounds</button><button id="wub-endpoint-reveal" class="wub-btn secondary" type="button">Reveal bounds</button></div></form><p id="wub-endpoint-feedback" class="wub-feedback" role="status"></p></div>
<div id="wub-candidate-panel" class="wub-panel" hidden><h4>2. Test possible original values</h4><div class="wub-bounds"><div class="wub-limit"><span>Lower bound · included</span><strong id="wub-lb"></strong></div><div class="wub-limit"><span>Upper bound · excluded</span><strong id="wub-ub"></strong></div></div><p id="wub-interval-summary" class="wub-interval-summary"></p><div id="wub-line-container"></div><div class="wub-key"><span><span class="wub-key-dot"></span>Included lower bound</span><span><span class="wub-key-dot open"></span>Excluded upper bound</span></div><p>Choose a candidate value.</p><div id="wub-candidates" class="wub-options"></div><p id="wub-candidate-question" class="wub-eq" aria-live="polite"></p><div class="wub-options"><button id="wub-in" class="wub-option" type="button">Yes, possible</button><button id="wub-out" class="wub-option" type="button">No, impossible</button><button id="wub-predict-reveal" class="wub-btn secondary" type="button">Reveal rounding</button></div><p id="wub-predict-feedback" class="wub-feedback" role="status"></p><p id="wub-rounded-result" class="wub-eq" aria-live="polite"></p></div>
<noscript><p>JavaScript is required for the interactive builder. Use the worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> using a whole step rather than half a step, confusing the upper bound with an example just below it (such as 28.49), ignoring the stated precision, treating the upper bound as a possible count, or assuming equal gaps at a power of ten when rounding to significant figures.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall rounding to decimal places and significant figures, and writing error intervals.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Nearest whole number","value":"28","mode":"step","p":1,"precision":"the nearest 1","var":"x","down":"1","up":"1","halfDown":"0.5","halfUp":"0.5","prev":"27","next":"29","lower":"27.5","upper":"28.5","interval":"27.5 ≤ x < 28.5","asymmetric":false,"candidates":["27.49","27.5","27.51","28","28.49","28.5","28.51"]},{"title":"Nearest ten","value":"340","mode":"step","p":10,"precision":"the nearest 10","var":"x","down":"10","up":"10","halfDown":"5","halfUp":"5","prev":"330","next":"350","lower":"335","upper":"345","interval":"335 ≤ x < 345","asymmetric":false,"candidates":["334.9","335","335.1","340","344.9","345","345.1"]},{"title":"Nearest five","value":"65","mode":"step","p":5,"precision":"the nearest 5","var":"x","down":"5","up":"5","halfDown":"2.5","halfUp":"2.5","prev":"60","next":"70","lower":"62.5","upper":"67.5","interval":"62.5 ≤ x < 67.5","asymmetric":false,"candidates":["62.45","62.5","62.55","65","67.45","67.5","67.55"]},{"title":"Nearest fifty","value":"450","mode":"step","p":50,"precision":"the nearest 50","var":"x","down":"50","up":"50","halfDown":"25","halfUp":"25","prev":"400","next":"500","lower":"425","upper":"475","interval":"425 ≤ x < 475","asymmetric":false,"candidates":["424.5","425","425.5","450","474.5","475","475.5"]},{"title":"One decimal place","value":"7.4","mode":"dp","p":1,"precision":"1 decimal place","var":"x","down":"0.1","up":"0.1","halfDown":"0.05","halfUp":"0.05","prev":"7.3","next":"7.5","lower":"7.35","upper":"7.45","interval":"7.35 ≤ x < 7.45","asymmetric":false,"candidates":["7.349","7.35","7.351","7.4","7.449","7.45","7.451"]},{"title":"Two decimal places","value":"4.80","mode":"dp","p":2,"precision":"2 decimal places","var":"x","down":"0.01","up":"0.01","halfDown":"0.005","halfUp":"0.005","prev":"4.79","next":"4.81","lower":"4.795","upper":"4.805","interval":"4.795 ≤ x < 4.805","asymmetric":false,"candidates":["4.7949","4.795","4.7951","4.8","4.8049","4.805","4.8051"]},{"title":"Three decimal places","value":"0.246","mode":"dp","p":3,"precision":"3 decimal places","var":"x","down":"0.001","up":"0.001","halfDown":"0.0005","halfUp":"0.0005","prev":"0.245","next":"0.247","lower":"0.2455","upper":"0.2465","interval":"0.2455 ≤ x < 0.2465","asymmetric":false,"candidates":["0.24549","0.2455","0.24551","0.246","0.24649","0.2465","0.24651"]},{"title":"Two significant figures","value":"5600","mode":"sf","p":2,"precision":"2 significant figures","var":"x","down":"100","up":"100","halfDown":"50","halfUp":"50","prev":"5500","next":"5700","lower":"5550","upper":"5650","interval":"5550 ≤ x < 5650","asymmetric":false,"candidates":["5549","5550","5551","5600","5649","5650","5651"]},{"title":"Small significant-figure value","value":"0.047","mode":"sf","p":2,"precision":"2 significant figures","var":"x","down":"0.001","up":"0.001","halfDown":"0.0005","halfUp":"0.0005","prev":"0.046","next":"0.048","lower":"0.0465","upper":"0.0475","interval":"0.0465 ≤ x < 0.0475","asymmetric":false,"candidates":["0.04649","0.0465","0.04651","0.047","0.04749","0.0475","0.04751"]},{"title":"Three significant figures","value":"0.00672","mode":"sf","p":3,"precision":"3 significant figures","var":"x","down":"0.00001","up":"0.00001","halfDown":"0.000005","halfUp":"0.000005","prev":"0.00671","next":"0.00673","lower":"0.006715","upper":"0.006725","interval":"0.006715 ≤ x < 0.006725","asymmetric":false,"candidates":["0.0067149","0.006715","0.0067151","0.00672","0.0067249","0.006725","0.0067251"]},{"title":"Significant figures at 1.0","value":"1.0","mode":"sf","p":2,"precision":"2 significant figures","var":"x","down":"0.01","up":"0.1","halfDown":"0.005","halfUp":"0.05","prev":"0.99","next":"1.1","lower":"0.995","upper":"1.05","interval":"0.995 ≤ x < 1.05","asymmetric":true,"candidates":["0.9949","0.995","0.9951","1","1.049","1.05","1.051"]},{"title":"Significant figures at 10.0","value":"10.0","mode":"sf","p":3,"precision":"3 significant figures","var":"x","down":"0.01","up":"0.1","halfDown":"0.005","halfUp":"0.05","prev":"9.99","next":"10.1","lower":"9.995","upper":"10.05","interval":"9.995 ≤ x < 10.05","asymmetric":true,"candidates":["9.9949","9.995","9.9951","10","10.049","10.05","10.051"]}];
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
 const place=mode==='dp'?-p:mode==='step'?0:magnitude(q)-p+1,scale=Math.max(q.p,0,-place),n=scaled(q,scale),u=mode==='step'?BigInt(p)*pow(scale):pow(scale+place);
 const rounded=(n/u+(2n*(n%u)>=u?1n:0n))*u;
 const resultMag=String(rounded).length-scale-1,dp=mode==='dp'?p:mode==='step'?0:Math.max(0,p-1-resultMag);
 return format(rounded/pow(scale-dp),dp,false);
}
function makeModel(value,mode,p){
 const q=parse(value);
 if(!q||q.n===0n||q.p>12||compare(value,'0.00000001')<0||compare(value,'99999999')>0||!['dp','sf','step'].includes(mode)||!Number.isInteger(p)||(mode==='step'?![1,5,10,20,50,100,500,1000].includes(p):p<1||p>4))
  throw Error('Enter a positive value between 0.00000001 and 99999999 and choose a rounding accuracy.');
 const place=mode==='dp'?-p:mode==='step'?0:magnitude(q)-p+1;
 const asymmetric=mode==='sf'&&/^10*$/.test(String(q.n));
 const downPlace=place-(asymmetric?1:0);
 const scale=Math.max(q.p,0,2-downPlace,2-place),n=scaled(q,scale),u=(mode==='step'?BigInt(p):1n)*pow(scale+place),down=(mode==='step'?BigInt(p):1n)*pow(scale+downPlace);
 if(n%u!==0n)throw Error('That value is not a possible rounded result at this precision. Enter a value that is already rounded.');
 const l=n-down/2n,h=n+u/2n,lo=format(l,scale),hi=format(h,scale),prev=format(n-down,scale),next=format(n+u,scale);
 const precision=mode==='step'?'the nearest '+p:p+' '+(mode==='dp'?'decimal place':'significant figure')+(p===1?'':'s');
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
function gradeEndpoints(m,lower,upper){
 if(compare(lower,m.lower)!==0)return {status:'retry',field:'lower',message:'Find the halfway point between '+m.prev+' and '+m.value+'.'};
 if(compare(upper,m.upper)!==0)return {status:'retry',field:'upper',message:'Find the halfway point between '+m.value+' and '+m.next+'.'};
 return {status:'correct',message:'Correct. The lower bound is '+m.lower+' and the upper bound is '+m.upper+'.'};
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
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,compare,format,makeModel,rounded,belongs,position,positionBetween,gradeEndpoints,gradePrediction,explain};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;}
function axisLine(labels,positions,candidate,p,state,side=''){
 const box=el('div','wub-line'),axis=el('div','wub-axis');
 const maxLength=Math.max(...[...labels,candidate||''].map(s=>s.length));
 if(maxLength>7){axis.style.minWidth=Math.max(side?175:280,maxLength*(side?22:34))+'px';axis.style.marginInline=Math.max(side?42:30,maxLength*4)+'px';}
 axis.append(el('div','wub-axis-line'),el('div','wub-interval'));
 for(const [i,v] of labels.entries()){
  const centre=side==='lower'?i===2:side==='upper'?i===0:i===2;
  const tick=el('span','wub-tick'),txt=el('span','wub-tick-label'+(centre?' centre':''),v);tick.style.left=positions[i]+'%';txt.style.left=positions[i]+'%';axis.append(tick,txt);
 }
 if(side){const bound=el('span','wub-bound'+(side==='upper'?' open':''));bound.style.left='50%';axis.append(bound);}
 else axis.append(el('span','wub-bound start'),el('span','wub-bound open end'));
 if(candidate!==null&&p!==null){
  const dot=el('span','wub-candidate'+(state?' '+state:''),'▼'),txt=el('span','wub-candidate-label',candidate);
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
 const box=el('div','wub-asymmetric'),dual=el('div','wub-dual');box.setAttribute('role','img');box.setAttribute('aria-label',label+' Separate scales, lower gap '+m.down+', upper gap '+m.up+'.');
 for(const side of ['lower','upper']){
  const lower=side==='lower',labels=lower?[m.prev,m.lower,m.value]:[m.value,m.upper,m.next];
  const show=value!==null&&(lower?compare(value,m.value)<0:compare(value,m.value)>=0);
  const panel=el('div','wub-segment '+side),line=axisLine(labels,[0,50,100],show?value:null,show?positionBetween(labels[0],labels[2],value):null,state,side);
  panel.append(el('h5','', (lower?'Lower':'Upper')+' gap = '+(lower?m.down:m.up)),line);dual.append(panel);
 }
 box.append(dual,el('p','wub-scale-note','Separate number-line scales: each panel zooms in on its own gap.'));return box;
}
function setup(){
 const by=id=>document.getElementById('wub-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),customForm=by('custom-form'),customValue=by('custom-value'),customAccuracy=by('custom-accuracy'),customFeedback=by('custom-feedback'),question=by('question'),stepHint=by('step-hint'),endpointForm=by('endpoint-form'),lower=by('lower'),upper=by('upper'),endpointReveal=by('endpoint-reveal'),endpointFeedback=by('endpoint-feedback'),candidatePanel=by('candidate-panel'),summary=by('interval-summary'),lb=by('lb'),ub=by('ub'),line=by('line-container'),candidates=by('candidates'),candidateQuestion=by('candidate-question'),inButton=by('in'),outButton=by('out'),predictReveal=by('predict-reveal'),predictFeedback=by('predict-feedback'),roundedResult=by('rounded-result');
 let m,current=null,lastCustom=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearPrediction(){say(predictFeedback,'');roundedResult.textContent='';for(const b of [inButton,outButton]){b.setAttribute('aria-pressed','false');b.dataset.state='';}}
 function clearCandidates(){candidatePanel.hidden=true;current=null;line.replaceChildren();candidates.replaceChildren();candidateQuestion.textContent='';clearPrediction();}
 function clearEndpoints(){for(const x of [lower,upper])x.removeAttribute('aria-invalid');say(endpointFeedback,'');clearCandidates();}
 function load(model){
  m=model;question.textContent='A positive measurement x rounds to '+m.value+' to '+m.precision+'.';
  stepHint.textContent='Neighbouring rounded values: '+m.prev+' and '+m.next+'. Find the halfway point on each side.';
  lower.value='';upper.value='';clearEndpoints();
  customValue.value=m.value;customAccuracy.value=m.mode+'|'+m.p;customValue.removeAttribute('aria-invalid');say(customFeedback,'');
 }
 function loadSelected(){if(round.value==='custom'){if(!lastCustom)lastCustom=makeModel(m.value,m.mode,m.p);load(lastCustom);}else load(scenarios[Number(round.value)]||scenarios[0]);}
 function draw(state=''){line.replaceChildren(makeLine(m,current,state));}
 function selectCandidate(value){current=value;clearPrediction();for(const b of candidates.children)b.setAttribute('aria-pressed',String(b.dataset.value===current));candidateQuestion.textContent='Could '+current+' be the original measurement?';draw();}
 function showCandidates(){
  candidatePanel.hidden=false;summary.textContent=m.interval;lb.textContent=m.lower;ub.textContent=m.upper;
  for(const value of m.candidates){const b=el('button','wub-option',value);b.type='button';b.dataset.value=value;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectCandidate(value));candidates.append(b);}
  selectCandidate(m.candidates[3]);
 }
 function checkEndpoints(revealed=false){
  clearEndpoints();const g=gradeEndpoints(m,lower.value,upper.value);
  say(endpointFeedback,revealed?'Bounds revealed: '+m.lower+' and '+m.upper+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){({lower,upper})[g.field].setAttribute('aria-invalid','true');return;}showCandidates();
 }
 function predict(value,revealed=false){
  if(current===null)return;const g=gradePrediction(m,current,value);clearPrediction();
  inButton.setAttribute('aria-pressed',String(value===true));outButton.setAttribute('aria-pressed',String(value===false));
  if(g.status!=='correct'){(value?inButton:outButton).dataset.state='retry';say(predictFeedback,g.message,g.status);draw();return;}
  say(predictFeedback,revealed?'Rounding revealed. '+explain(m,current):g.message,revealed?'':g.status);
  roundedResult.textContent=current+' rounds to '+g.rounded+' to '+m.precision+'.';draw(belongs(m,current)?'good':'bad');
 }
 for(const x of [lower,upper])x.addEventListener('input',clearEndpoints);
 endpointForm.addEventListener('submit',e=>{e.preventDefault();checkEndpoints();});
 endpointReveal.addEventListener('click',()=>{lower.value=m.lower;upper.value=m.upper;checkEndpoints(true);});
 customForm.addEventListener('submit',e=>{e.preventDefault();try{const [mode,p]=customAccuracy.value.split('|');lastCustom=makeModel(customValue.value,mode,Number(p));round.value='custom';load(lastCustom);say(customFeedback,'Custom example loaded.','correct');}catch(err){customValue.setAttribute('aria-invalid','true');say(customFeedback,err.message,'retry');}});
 for(const x of [customValue,customAccuracy])x.addEventListener(x===customAccuracy?'change':'input',()=>{customValue.removeAttribute('aria-invalid');say(customFeedback,'');});
 inButton.addEventListener('click',()=>predict(true));outButton.addEventListener('click',()=>predict(false));predictReveal.addEventListener('click',()=>{if(current!==null)predict(belongs(m,current),true);});
 round.addEventListener('change',loadSelected);next.addEventListener('click',()=>{round.value=round.value==='custom'?'0':String((Number(round.value)+1)%scenarios.length);loadSelected();});reset.addEventListener('click',()=>load(m));load(scenarios[0]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
