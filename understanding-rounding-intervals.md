---
layout: skill
title: Understanding Rounding Intervals
skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
objective: Understand that a rounded value represents a range of possible original values, locate the halfway endpoints, and explain which endpoint is included.
hero:
  left: 10 ÷ 2
  right: '5'
  caption: 'Half the step: 70 is the rounded value for 65 inclusive to 75 exclusive.'
video_id: ''
video_title: Understanding the values that round to a stated result
video_plan:
- Start with examples of values that round to 70 to the nearest ten. Compare 64.9, 65, 69.8, 74.9 and 75.
- Locate the previous and next rounded values on a number line and mark the two halfway points.
- 'Use the usual school rounding rule for non-negative values: when exactly halfway, round to the larger rounded value. Explain why the lower endpoint is included and the upper endpoint is not.'
- Find intervals for values rounded to a whole number, ten, hundred and thousand by halving the rounding step.
- Apply the same idea to tenths and hundredths; show why 4.80 rounded to the nearest hundredth has endpoints 4.795 and 4.805.
- Distinguish continuous quantities, where no greatest possible value exists below the upper endpoint, from values restricted to a discrete grid such as integers.
examples:
- heading: Rounding to the nearest ten
  prompt: A positive number rounds to 70 to the nearest 10. Describe all possible original values.
  steps:
  - The adjacent rounded values are 60 and 80.
  - Half of the rounding step 10 is 5.
  - 'Subtract and add 5 to find the endpoints: 65 and 75.'
  - At the lower endpoint, round up to 70. At the upper endpoint, round up to 80.
  answer: From 65 (included) up to 75 (excluded)
  note: 65 rounds to 70. 75 rounds to 80, so it is not part of the interval.
- heading: Rounding to the nearest whole number
  prompt: A positive number rounds to 27 to the nearest whole number. Describe all possible original values.
  steps:
  - The adjacent rounded values are 26 and 28.
  - Half of the rounding step 1 is 0.5.
  - 'Subtract and add 0.5 to find the endpoints: 26.5 and 27.5.'
  - At the lower endpoint, round up to 27. At the upper endpoint, round up to 28.
  answer: From 26.5 (included) up to 27.5 (excluded)
  note: 26.5 rounds to 27; 27.5 rounds to 28. All intervening values round to 27.
- heading: Rounding to one decimal place
  prompt: A positive number rounds to 13.4 to the nearest tenth (1 decimal place). Describe all possible original values.
  steps:
  - The adjacent rounded values are 13.3 and 13.5.
  - Half of the rounding step 0.1 is 0.05.
  - 'Subtract and add 0.05 to find the endpoints: 13.35 and 13.45.'
  - At the lower endpoint, round up to 13.4. At the upper endpoint, round up to 13.5.
  answer: From 13.35 (included) up to 13.45 (excluded)
  note: The rounding step is 0.1, and half of 0.1 is 0.05.
- heading: Rounding to two decimal places
  prompt: A positive number rounds to 4.80 to the nearest hundredth (2 decimal places). Describe all possible original values.
  steps:
  - The adjacent rounded values are 4.79 and 4.81.
  - Half of the rounding step 0.01 is 0.005.
  - 'Subtract and add 0.005 to find the endpoints: 4.795 and 4.805.'
  - At the lower endpoint, round up to 4.80. At the upper endpoint, round up to 4.81.
  answer: From 4.795 (included) up to 4.805 (excluded)
  note: The rounding step is 0.01, even though the final digit in 4.80 is zero.
diagnostic:
- prompt: Which value rounds to 70 to the nearest 10?
  options:
  - text: '64.9'
    correct: false
    feedback: 64.9 is below the lower halfway point, 65.
  - text: '75'
    correct: false
    feedback: 75 is halfway between 70 and 80, so it rounds to 80.
  - text: '65'
    correct: true
    feedback: Correct. 65 is halfway between 60 and 70 and rounds up to 70.
  - text: '79.9'
    correct: false
    feedback: 79.9 is closer to 80.
- prompt: A length rounds to 9 cm to the nearest whole centimetre. What is the interval?
  options:
  - text: From 8.5 cm, included, up to 9.5 cm, excluded.
    correct: true
    feedback: Correct. The lower endpoint rounds to 9, and the upper endpoint rounds to 10.
  - text: From 8 cm up to 10 cm.
    correct: false
    feedback: The endpoints are the halfway points, not the neighbouring integers.
  - text: From 8.5 cm to 9.5 cm, both included.
    correct: false
    feedback: 9.5 rounds to 10, not 9.
  - text: From 8.5 cm to 9.5 cm, both excluded.
    correct: false
    feedback: 8.5 rounds up to 9, so it is included.
- prompt: A mass rounds to 4.2 kg to 1 decimal place. Which pair gives its halfway endpoints?
  options:
  - text: 4.1 and 4.3
    correct: false
    feedback: These are the neighbouring rounded values; halve the gap to find the endpoints.
  - text: 4.195 and 4.205
    correct: false
    feedback: These are endpoints for rounding to two decimal places, not one.
  - text: 4.2 and 4.3
    correct: false
    feedback: The interval extends below as well as above 4.2.
  - text: 4.15 and 4.25
    correct: true
    feedback: Correct. Half of 0.1 is 0.05.
practice:
- heading: Which values round to the stated number?
  items:
  - prompt: Which value rounds to 50 to the nearest 10?
    answer_type: choice
    choices:
    - '44.9'
    - '45'
    - '55'
    - '59'
    answer: '45'
    solution: The interval starts at 45, included, and ends at 55, excluded.
  - prompt: Which value does not round to 300 to the nearest 100?
    answer_type: choice
    choices:
    - '250'
    - '299.9'
    - '349.99'
    - '350'
    answer: '350'
    solution: 350 is the upper halfway point, and rounds up to 400.
  - prompt: Which value rounds to 12 to the nearest whole number?
    answer_type: choice
    choices:
    - '11.49'
    - '11.5'
    - '12.5'
    - '12.6'
    answer: '11.5'
    solution: 11.5 is the included lower halfway point.
  - prompt: Which value does not round to 3.6 to one decimal place?
    answer_type: choice
    choices:
    - '3.55'
    - '3.601'
    - '3.649'
    - '3.65'
    answer: '3.65'
    solution: 3.65 is the excluded upper halfway point; it rounds to 3.7.
- heading: Find the two halfway endpoints
  items:
  - prompt: A positive number rounds to 90 to the nearest 10. Find the two endpoints of the rounding interval and state which one is included.
    answer_type: multi_part
    parts:
    - label: Lower endpoint
      answer_type: number
      answer: '85'
    - label: Upper endpoint
      answer_type: number
      answer: '95'
    - label: Which endpoint is included?
      answer_type: choice
      answer: Lower endpoint only
      choices:
      - Lower endpoint only
      - Upper endpoint only
      - Both endpoints
      - Neither endpoint
    solution: Adjacent rounded values are 80, 90 and 100. The halfway points are 85 and 95. The lower halfway point rounds to 90; the upper halfway point rounds to 100. The interval starts at 85 inclusive and ends at 95 exclusive.
  - prompt: A positive number rounds to 600 to the nearest 100. Find the two endpoints of the rounding interval and state which one is included.
    answer_type: multi_part
    parts:
    - label: Lower endpoint
      answer_type: number
      answer: '550'
    - label: Upper endpoint
      answer_type: number
      answer: '650'
    - label: Which endpoint is included?
      answer_type: choice
      answer: Lower endpoint only
      choices:
      - Lower endpoint only
      - Upper endpoint only
      - Both endpoints
      - Neither endpoint
    solution: Adjacent rounded values are 500, 600 and 700. The halfway points are 550 and 650. The lower halfway point rounds to 600; the upper halfway point rounds to 700. The interval starts at 550 inclusive and ends at 650 exclusive.
  - prompt: A positive number rounds to 42 to the nearest whole number. Find the two endpoints of the rounding interval and state which one is included.
    answer_type: multi_part
    parts:
    - label: Lower endpoint
      answer_type: number
      answer: '41.5'
    - label: Upper endpoint
      answer_type: number
      answer: '42.5'
    - label: Which endpoint is included?
      answer_type: choice
      answer: Lower endpoint only
      choices:
      - Lower endpoint only
      - Upper endpoint only
      - Both endpoints
      - Neither endpoint
    solution: Adjacent rounded values are 41, 42 and 43. The halfway points are 41.5 and 42.5. The lower halfway point rounds to 42; the upper halfway point rounds to 43. The interval starts at 41.5 inclusive and ends at 42.5 exclusive.
  - prompt: A positive number rounds to 7.30 to the nearest hundredth (2 decimal places). Find the two endpoints of the rounding interval and state which one is included.
    answer_type: multi_part
    parts:
    - label: Lower endpoint
      answer_type: number
      answer: '7.295'
    - label: Upper endpoint
      answer_type: number
      answer: '7.305'
    - label: Which endpoint is included?
      answer_type: choice
      answer: Lower endpoint only
      choices:
      - Lower endpoint only
      - Upper endpoint only
      - Both endpoints
      - Neither endpoint
    solution: Adjacent rounded values are 7.29, 7.30 and 7.31. The halfway points are 7.295 and 7.305. The lower halfway point rounds to 7.30; the upper halfway point rounds to 7.31. The interval starts at 7.295 inclusive and ends at 7.305 exclusive.
- heading: Interpret the interval in context
  items:
  - prompt: A mass is recorded as 2.4 kg rounded to one decimal place. Find the two endpoints in kilograms and state which is included.
    answer_type: multi_part
    parts:
    - label: Lower endpoint
      answer_type: number
      answer: '2.35'
    - label: Upper endpoint
      answer_type: number
      answer: '2.45'
    - label: Which endpoint is included?
      answer_type: choice
      answer: Lower endpoint only
      choices:
      - Lower endpoint only
      - Upper endpoint only
      - Both endpoints
      - Neither endpoint
    solution: Adjacent rounded values are 2.3, 2.4 and 2.5. The halfway points are 2.35 and 2.45. The lower halfway point rounds to 2.4; the upper halfway point rounds to 2.5. The interval starts at 2.35 inclusive and ends at 2.45 exclusive.
  - prompt: A distance is recorded as 1200 m to the nearest 100 m. Find the two endpoints in metres and state which is included.
    answer_type: multi_part
    parts:
    - label: Lower endpoint
      answer_type: number
      answer: '1150'
    - label: Upper endpoint
      answer_type: number
      answer: '1250'
    - label: Which endpoint is included?
      answer_type: choice
      answer: Lower endpoint only
      choices:
      - Lower endpoint only
      - Upper endpoint only
      - Both endpoints
      - Neither endpoint
    solution: Adjacent rounded values are 1100, 1200 and 1300. The halfway points are 1150 and 1250. The lower halfway point rounds to 1200; the upper halfway point rounds to 1300. The interval starts at 1150 inclusive and ends at 1250 exclusive.
  - prompt: A whole-number count is rounded to 80 to the nearest 10. What is the smallest possible integer count and what is the greatest possible integer count?
    answer_type: multi_part
    parts:
    - label: Smallest integer
      answer_type: number
      answer: '75'
    - label: Greatest integer
      answer_type: number
      answer: '84'
    solution: The interval starts at 75 and ends just before 85. For integers, the possible values are 75, 76, …, 84. The smallest is 75 and the greatest is 84.
  - prompt: A length rounds to 5 cm to the nearest whole centimetre. The actual length may have any number of decimal places. Which statement is true?
    answer_type: choice
    choices:
    - The greatest possible length is 5.5 cm.
    - The greatest possible length is 5.49 cm.
    - There is no greatest possible length, because it can get arbitrarily close to 5.5 cm from below.
    - The greatest possible length is 5 cm.
    answer: There is no greatest possible length, because it can get arbitrarily close to 5.5 cm from below.
    solution: The interval includes 4.5 and all values below 5.5 down to 4.5, but excludes 5.5. Any value below 5.5 can be increased slightly while still remaining in the interval.
challenge:
  prompt: A positive number is written to exactly two decimal places. It rounds to 80 to the nearest 10 and to 75 to the nearest whole number. Find the smallest and greatest possible values (give both to two decimal places), and the number of possible values.
  answer_type: multi_part
  parts:
  - label: Smallest possible value
    answer_type: rounded
    answer: '75.00'
    decimal_places: 2
  - label: Greatest possible value
    answer_type: rounded
    answer: '75.49'
    decimal_places: 2
  - label: Number of possible values
    answer_type: number
    answer: '50'
  solution: Rounding to 80 to the nearest ten requires values from 75 (included) up to 85 (excluded). Rounding to 75 to the nearest whole number requires values from 74.5 (included) up to 75.5 (excluded). Their overlap is from 75 inclusive up to 75.5 exclusive. On the hundredths grid, the possible values are 75.00, 75.01, …, 75.49. There are 50 values.
related:
- kind: Prerequisite
  title: Rounding to Powers of Ten
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-powers-of-ten
  description: Round whole numbers to the nearest named place.
- kind: Prerequisite
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Round numbers to decimal places.
- kind: Next skill
  title: Writing Error Intervals for Integers
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-integers
  description: Express interval limits using inclusive and exclusive inequality signs.
- kind: Related skill
  title: Writing Error Intervals for Decimal Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--writing-error-intervals-for-decimal-values
  description: Find limits for values rounded to decimal places or significant figures.
- kind: Related skill
  title: Error Intervals for Truncated Values
  skill_id: skill-number--accuracy-and-estimation--error-intervals--error-intervals-for-truncated-values
  description: Find values giving the same truncated result.
---
<style>
.uri-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:12px;margin:12px 0}
.uri-card,.uri-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.uri-card h4,.uri-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.uri-small{font-size:.88rem;color:#526877}
.uri-eq{font-size:clamp(1.12rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.uri-line{border:1px solid #d5e0e8;background:#f7fafb;border-radius:8px;margin:12px 0;padding:8px 0;overflow-x:auto}
.uri-axis{position:relative;min-width:280px;height:122px;margin-inline:30px;font-variant-numeric:tabular-nums}
.uri-axis-line{position:absolute;top:63px;left:0;right:0;height:3px;border-radius:2px;background:#23445e}
.uri-interval{position:absolute;left:25%;width:50%;top:61px;height:7px;background:#138779;z-index:1;border-radius:4px}
.uri-tick{position:absolute;top:56px;width:2px;height:17px;background:#23445e;transform:translateX(-50%)}
.uri-tick-label{position:absolute;top:79px;transform:translateX(-50%);font-size:.79rem;white-space:nowrap;color:#23445e;font-weight:650}
.uri-tick-label.centre{font-weight:800;color:#075d55}
.uri-bound{position:absolute;top:56px;width:17px;height:17px;border:2px solid #08786f;border-radius:50%;background:#08786f;box-sizing:border-box;transform:translateX(-50%);z-index:2}
.uri-bound.open{background:#fff}.uri-bound.end{left:75%}.uri-bound.start{left:25%}
.uri-candidate{position:absolute;top:35px;transform:translateX(-50%);height:16px;width:16px;display:flex;align-items:center;justify-content:center;color:#23445e;font-size:1.05rem;z-index:3}
.uri-candidate.good{color:#08786f}.uri-candidate.bad{color:#a63b25}
.uri-candidate-label{position:absolute;top:2px;transform:translateX(-50%);background:#e0ebf2;border:1px solid #94b1c6;border-radius:6px;color:#23445e;font-size:.8rem;font-weight:800;padding:3px 7px;white-space:nowrap;z-index:3}
.uri-key{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.82rem;color:#526877;margin:8px 0}
.uri-key-dot{display:inline-block;width:12px;height:12px;border:2px solid #08786f;border-radius:50%;background:#08786f;margin-right:5px;vertical-align:middle;box-sizing:border-box}
.uri-key-dot.open{background:#fff}
.uri-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.uri-panel{margin-top:10px}.uri-panel[hidden],.uri-phase[hidden]{display:none!important}
.uri-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.uri-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.uri-field select,.uri-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.uri-field input[aria-invalid=true]{border:2px solid #a63b25}
.uri-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.uri-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.uri-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.uri-btn:focus-visible,.uri-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.uri-options{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.uri-option{font:inherit;color:#23445e;background:#f6f9fb;border:1px solid #a6bdc6;border-radius:8px;padding:10px;cursor:pointer;font-weight:650;min-height:42px;overflow-wrap:anywhere;text-align:center}
.uri-option[aria-pressed=true]{background:#d5efe9;border:2px solid #08786f;padding:9px;color:#075d55}
.uri-option[data-state=retry]{background:#fff3f1;border-color:#d37a72;color:#9a3028}
.uri-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.uri-feedback[data-state=correct]{color:#075d55}.uri-feedback[data-state=retry]{color:#a63b25}
.uri-callout{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:12px 0}
.uri-interval-summary{background:#e4f4ef;border:1px solid #aacfc6;color:#075d55;border-radius:8px;padding:10px 12px;font-weight:750;overflow-wrap:anywhere}
@media(max-width:480px){.uri-explorer,.uri-panel{padding:10px}.uri-btn{font-size:.87rem}.uri-axis{min-width:268px;margin-inline:30px}}
@media print{.uri-controls,.uri-options,.uri-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>One rounded value represents many possible original values</h3>
<p>When a positive quantity is rounded, information is lost. For example, 65, 68.2, 70 and 74.99 all round to 70 to the nearest 10. The set of values that produce the same rounded result is its <strong>rounding interval</strong>.</p>
<div class="uri-card"><h4>All values rounding to 70 to the nearest 10</h4><div class="uri-line" role="img" aria-label="Number line: 60, 65 included, 70, 75 excluded, 80."><div class="uri-axis"><div class="uri-axis-line"></div><div class="uri-interval"></div><span class="uri-tick" style="left:0%"></span><span class="uri-tick-label" style="left:0%">60</span><span class="uri-tick" style="left:25%"></span><span class="uri-tick-label" style="left:25%">65</span><span class="uri-tick" style="left:50%"></span><span class="uri-tick-label centre" style="left:50%">70</span><span class="uri-tick" style="left:75%"></span><span class="uri-tick-label" style="left:75%">75</span><span class="uri-tick" style="left:100%"></span><span class="uri-tick-label" style="left:100%">80</span><span class="uri-bound start"></span><span class="uri-bound open end"></span></div></div><div class="uri-key"><span><span class="uri-key-dot"></span>Included endpoint</span><span><span class="uri-key-dot open"></span>Excluded endpoint</span></div><p>65 is exactly halfway between 60 and 70. Under the usual school rounding rule for positive quantities, a halfway value rounds up to the larger rounded number. Therefore 65 rounds to 70.</p><p>75 is exactly halfway between 70 and 80, so it rounds to 80 rather than 70.</p><p class="uri-interval-summary">All values from 65 (included) up to 75 (not included).</p></div>
<h3>Find the halfway endpoints</h3>
<ol><li>Identify the rounding step: the difference between neighbouring rounded values.</li><li>Find half of that step.</li><li>Subtract half the step from the reported number to find the lower endpoint.</li><li>Add half the step to find the upper endpoint. The lower endpoint is included; the upper endpoint is excluded for the positive values in this lesson.</li></ol>
<div class="uri-grid"><div class="uri-card"><h4>Nearest hundred</h4><p class="uri-eq">400 to the nearest 100</p><div class="uri-line" role="img" aria-label="Number line: 300, 350 included, 400, 450 excluded, 500."><div class="uri-axis"><div class="uri-axis-line"></div><div class="uri-interval"></div><span class="uri-tick" style="left:0%"></span><span class="uri-tick-label" style="left:0%">300</span><span class="uri-tick" style="left:25%"></span><span class="uri-tick-label" style="left:25%">350</span><span class="uri-tick" style="left:50%"></span><span class="uri-tick-label centre" style="left:50%">400</span><span class="uri-tick" style="left:75%"></span><span class="uri-tick-label" style="left:75%">450</span><span class="uri-tick" style="left:100%"></span><span class="uri-tick-label" style="left:100%">500</span><span class="uri-bound start"></span><span class="uri-bound open end"></span></div></div><p>Half the step: 100 ÷ 2 = 50.</p><p class="uri-interval-summary">350 included; 450 excluded.</p></div><div class="uri-card"><h4>Nearest whole number</h4><p class="uri-eq">27 to the nearest whole number</p><div class="uri-line" role="img" aria-label="Number line: 26, 26.5 included, 27, 27.5 excluded, 28."><div class="uri-axis"><div class="uri-axis-line"></div><div class="uri-interval"></div><span class="uri-tick" style="left:0%"></span><span class="uri-tick-label" style="left:0%">26</span><span class="uri-tick" style="left:25%"></span><span class="uri-tick-label" style="left:25%">26.5</span><span class="uri-tick" style="left:50%"></span><span class="uri-tick-label centre" style="left:50%">27</span><span class="uri-tick" style="left:75%"></span><span class="uri-tick-label" style="left:75%">27.5</span><span class="uri-tick" style="left:100%"></span><span class="uri-tick-label" style="left:100%">28</span><span class="uri-bound start"></span><span class="uri-bound open end"></span></div></div><p>Half the step: 1 ÷ 2 = 0.5.</p><p class="uri-interval-summary">26.5 included; 27.5 excluded.</p></div><div class="uri-card"><h4>Nearest tenth</h4><p class="uri-eq">13.4 to the nearest tenth (1 decimal place)</p><div class="uri-line" role="img" aria-label="Number line: 13.3, 13.35 included, 13.4, 13.45 excluded, 13.5."><div class="uri-axis"><div class="uri-axis-line"></div><div class="uri-interval"></div><span class="uri-tick" style="left:0%"></span><span class="uri-tick-label" style="left:0%">13.3</span><span class="uri-tick" style="left:25%"></span><span class="uri-tick-label" style="left:25%">13.35</span><span class="uri-tick" style="left:50%"></span><span class="uri-tick-label centre" style="left:50%">13.4</span><span class="uri-tick" style="left:75%"></span><span class="uri-tick-label" style="left:75%">13.45</span><span class="uri-tick" style="left:100%"></span><span class="uri-tick-label" style="left:100%">13.5</span><span class="uri-bound start"></span><span class="uri-bound open end"></span></div></div><p>Half the step: 0.1 ÷ 2 = 0.05.</p><p class="uri-interval-summary">13.35 included; 13.45 excluded.</p></div><div class="uri-card"><h4>Nearest hundredth</h4><p class="uri-eq">4.80 to the nearest hundredth (2 decimal places)</p><div class="uri-line" role="img" aria-label="Number line: 4.79, 4.795 included, 4.80, 4.805 excluded, 4.81."><div class="uri-axis"><div class="uri-axis-line"></div><div class="uri-interval"></div><span class="uri-tick" style="left:0%"></span><span class="uri-tick-label" style="left:0%">4.79</span><span class="uri-tick" style="left:25%"></span><span class="uri-tick-label" style="left:25%">4.795</span><span class="uri-tick" style="left:50%"></span><span class="uri-tick-label centre" style="left:50%">4.80</span><span class="uri-tick" style="left:75%"></span><span class="uri-tick-label" style="left:75%">4.805</span><span class="uri-tick" style="left:100%"></span><span class="uri-tick-label" style="left:100%">4.81</span><span class="uri-bound start"></span><span class="uri-bound open end"></span></div></div><p>Half the step: 0.01 ÷ 2 = 0.005.</p><p class="uri-interval-summary">4.795 included; 4.805 excluded.</p></div></div>
<h3>Continuous values and whole-number counts</h3>
<div class="uri-grid"><div class="uri-card"><h4>Continuous measurement</h4><p>A length rounds to 27 cm to the nearest centimetre.</p><div class="uri-line" role="img" aria-label="Number line: 26, 26.5 included, 27, 27.5 excluded, 28."><div class="uri-axis"><div class="uri-axis-line"></div><div class="uri-interval"></div><span class="uri-tick" style="left:0%"></span><span class="uri-tick-label" style="left:0%">26</span><span class="uri-tick" style="left:25%"></span><span class="uri-tick-label" style="left:25%">26.5</span><span class="uri-tick" style="left:50%"></span><span class="uri-tick-label centre" style="left:50%">27</span><span class="uri-tick" style="left:75%"></span><span class="uri-tick-label" style="left:75%">27.5</span><span class="uri-tick" style="left:100%"></span><span class="uri-tick-label" style="left:100%">28</span><span class="uri-bound start"></span><span class="uri-bound open end"></span></div></div><p>The length could be 27.49 cm, 27.499 cm or 27.4999 cm. There is no greatest possible original length below 27.5 cm, because a value can get arbitrarily close to 27.5 cm without reaching it.</p></div><div class="uri-card"><h4>Whole-number count</h4><p>A whole-number count rounds to 70 to the nearest 10.</p><p class="uri-eq">65, 66, 67, …, 73, 74</p><p>The smallest possible integer is 65 and the greatest is 74. The continuous interval still ends just before 75, but only whole numbers are allowed for this count.</p></div></div>
<h3>Explore rounding intervals</h3>
<p>Find the halfway endpoints, then position different candidate values on the number line and predict whether they produce the stated rounded result.</p>
<div class="uri-explorer" id="uri-explorer">
<div class="uri-controls"><label class="uri-field" for="uri-round">Interval<select id="uri-round"><option value="0">1. Nearest ten: 70</option><option value="1">2. Nearest hundred: 400</option><option value="2">3. Nearest thousand: 3000</option><option value="3">4. Nearest whole number: 27</option><option value="4">5. Another whole-number interval: 8</option><option value="5">6. One decimal place: 13.4</option><option value="6">7. Another tenth interval: 6.8</option><option value="7">8. Hundredths and trailing zeros: 4.80</option><option value="8">9. Small decimals: 0.36</option><option value="9">10. Three decimal places: 12.405</option><option value="10">11. Near zero: 0.1</option><option value="11">12. Crossing a power of ten: 100</option></select></label><button id="uri-next" class="uri-btn secondary" type="button">Next example</button><button id="uri-reset" class="uri-btn secondary" type="button">Reset</button></div>
<div class="uri-panel"><h4>1. Find the interval endpoints</h4><p id="uri-question" class="uri-eq" aria-live="polite"></p><p id="uri-step-hint"></p><form id="uri-endpoint-form" novalidate><div class="uri-fields"><label class="uri-field" for="uri-lower">Lower halfway point<input id="uri-lower" type="text" inputmode="decimal" autocomplete="off" maxlength="24"></label><label class="uri-field" for="uri-upper">Upper halfway point<input id="uri-upper" type="text" inputmode="decimal" autocomplete="off" maxlength="24"></label></div><div class="uri-controls"><button class="uri-btn" type="submit">Check endpoints</button><button id="uri-endpoint-reveal" class="uri-btn secondary" type="button">Reveal endpoints</button></div></form><p id="uri-endpoint-feedback" class="uri-feedback" role="status"></p></div>
<div id="uri-candidate-panel" class="uri-panel" hidden><h4>2. Explore values on the number line</h4><p id="uri-interval-summary" class="uri-interval-summary"></p><div id="uri-line-container"></div><div class="uri-key"><span><span class="uri-key-dot"></span>Included lower endpoint</span><span><span class="uri-key-dot open"></span>Excluded upper endpoint</span></div>
<p>Choose a candidate or enter a non-negative number.</p><div id="uri-candidates" class="uri-options"></div><form id="uri-custom-form" novalidate><div class="uri-controls"><label class="uri-field" for="uri-custom">Custom value<input id="uri-custom" type="text" inputmode="decimal" autocomplete="off" maxlength="24"></label><button class="uri-btn secondary" type="submit">Use value</button></div></form><p id="uri-custom-feedback" class="uri-feedback" role="status"></p><p id="uri-candidate-question" class="uri-eq" aria-live="polite"></p><div id="uri-judgement" class="uri-options"><button id="uri-in" class="uri-option" type="button">Rounds to the stated value</button><button id="uri-out" class="uri-option" type="button">Does not round to the stated value</button><button id="uri-predict-reveal" class="uri-btn secondary" type="button">Reveal rounding</button></div><p id="uri-predict-feedback" class="uri-feedback" role="status"></p><p id="uri-rounded-result" class="uri-eq" aria-live="polite"></p></div>
<noscript><p>JavaScript is required for the interactive number line. Use the worked number lines above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> using neighbouring rounded values as endpoints, adding and subtracting a whole rounding step instead of half, including the upper halfway point, or treating the upper endpoint as the greatest possible value of a continuous quantity.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall rounding to powers of ten and rounding to decimal places.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Nearest ten","value":"70","step":"10","precision":"nearest 10","dp":0,"half":"5","prev":"60","next":"80","lower":"65","upper":"75","candidates":["64.9","65","65.1","70","74.9","75","75.1"]},{"title":"Nearest hundred","value":"400","step":"100","precision":"nearest 100","dp":0,"half":"50","prev":"300","next":"500","lower":"350","upper":"450","candidates":["349","350","351","400","449","450","451"]},{"title":"Nearest thousand","value":"3000","step":"1000","precision":"nearest 1000","dp":0,"half":"500","prev":"2000","next":"4000","lower":"2500","upper":"3500","candidates":["2490","2500","2510","3000","3490","3500","3510"]},{"title":"Nearest whole number","value":"27","step":"1","precision":"nearest whole number","dp":0,"half":"0.5","prev":"26","next":"28","lower":"26.5","upper":"27.5","candidates":["26.49","26.5","26.51","27","27.49","27.5","27.51"]},{"title":"Another whole-number interval","value":"8","step":"1","precision":"nearest whole number","dp":0,"half":"0.5","prev":"7","next":"9","lower":"7.5","upper":"8.5","candidates":["7.49","7.5","7.51","8","8.49","8.5","8.51"]},{"title":"One decimal place","value":"13.4","step":"0.1","precision":"nearest tenth (1 decimal place)","dp":1,"half":"0.05","prev":"13.3","next":"13.5","lower":"13.35","upper":"13.45","candidates":["13.349","13.35","13.351","13.4","13.449","13.45","13.451"]},{"title":"Another tenth interval","value":"6.8","step":"0.1","precision":"nearest tenth (1 decimal place)","dp":1,"half":"0.05","prev":"6.7","next":"6.9","lower":"6.75","upper":"6.85","candidates":["6.749","6.75","6.751","6.8","6.849","6.85","6.851"]},{"title":"Hundredths and trailing zeros","value":"4.80","step":"0.01","precision":"nearest hundredth (2 decimal places)","dp":2,"half":"0.005","prev":"4.79","next":"4.81","lower":"4.795","upper":"4.805","candidates":["4.7949","4.795","4.7951","4.8","4.8049","4.805","4.8051"]},{"title":"Small decimals","value":"0.36","step":"0.01","precision":"nearest hundredth (2 decimal places)","dp":2,"half":"0.005","prev":"0.35","next":"0.37","lower":"0.355","upper":"0.365","candidates":["0.3549","0.355","0.3551","0.36","0.3649","0.365","0.3651"]},{"title":"Three decimal places","value":"12.405","step":"0.001","precision":"nearest thousandth (3 decimal places)","dp":3,"half":"0.0005","prev":"12.404","next":"12.406","lower":"12.4045","upper":"12.4055","candidates":["12.40449","12.4045","12.40451","12.405","12.40549","12.4055","12.40551"]},{"title":"Near zero","value":"0.1","step":"0.1","precision":"nearest tenth (1 decimal place)","dp":1,"half":"0.05","prev":"0.0","next":"0.2","lower":"0.05","upper":"0.15","candidates":["0.049","0.05","0.051","0.1","0.149","0.15","0.151"]},{"title":"Crossing a power of ten","value":"100","step":"10","precision":"nearest 10","dp":0,"half":"5","prev":"90","next":"110","lower":"95","upper":"105","candidates":["94.9","95","95.1","100","104.9","105","105.1"]}];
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
function format(n,p,trim=false){
 if(p===0)return String(n);
 const s=String(n).padStart(p+1,'0'),w=s.slice(0,-p),f=s.slice(-p);
 const places=trim?f.replace(/0+$/,''):f;return w+(places?'.'+places:'');
}
function clean(value){const q=parse(value);return q?format(q.n,q.p,true):null;}
function rounded(m,value){
 const x=parse(value),u=parse(m.step);if(!x||!u)return null;
 const p=Math.max(x.p,u.p),a=scaled(x,p),unit=scaled(u,p),div=a/unit,rem=a%unit;
 const result=(div+(rem*2n>=unit?1n:0n))*unit;
 return format(result/pow(p-m.dp),m.dp);
}
function belongs(m,value){
 if(!parse(value))return null;
 return compare(value,m.lower)>=0&&compare(value,m.upper)<0;
}
function position(m,value){
 const a=parse(m.prev),b=parse(m.next),v=parse(value);
 if(!v)return null;
 const p=Math.max(a.p,b.p,v.p),lo=scaled(a,p),hi=scaled(b,p),x=scaled(v,p);
 if(x<lo||x>hi)return null;
 return Number((x-lo)*100000000n/(hi-lo))/1000000;
}
function gradeEndpoints(m,lower,upper){
 if(compare(lower,m.lower)!==0)return {status:'retry',field:'lower',message:'Recheck the lower halfway point. Subtract half the rounding step ('+m.half+') from '+m.value+'.'};
 if(compare(upper,m.upper)!==0)return {status:'retry',field:'upper',message:'Recheck the upper halfway point. Add half the rounding step ('+m.half+') to '+m.value+'.'};
 return {status:'correct',message:'Correct. The lower halfway point is included, and the upper halfway point is excluded.'};
}
function explain(m,value){
 const r=rounded(m,value);
 if(compare(value,m.lower)===0)return value+' is the included lower halfway point and rounds up to '+r+'.';
 if(compare(value,m.upper)===0)return value+' is the excluded upper halfway point and rounds up to '+r+'.';
 if(belongs(m,value))return value+' lies inside the interval and rounds to '+r+'.';
 return value+' lies '+(compare(value,m.lower)<0?'below the lower endpoint':'above the upper endpoint')+' and rounds to '+r+', not '+m.value+'.';
}
function gradePrediction(m,value,prediction){
 const valid=belongs(m,value);
 if(valid===null)return {status:'retry',message:'Choose a valid non-negative number first.'};
 if(valid===prediction)return {status:'correct',message:'Correct. '+explain(m,value),rounded:rounded(m,value)};
 return {status:'retry',message:'Look at the candidate’s position compared with the endpoints. Remember that the filled lower endpoint is included and the open upper endpoint is excluded.'};
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,compare,format,clean,rounded,belongs,position,gradeEndpoints,gradePrediction,explain};
if(typeof document==='undefined')return;
function el(tag,cls,content){
 const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;
}
function makeLine(m,value=null,state=''){
 const box=el('div','uri-line'),axis=el('div','uri-axis'),p=value===null?null:position(m,value);
 const label='Number line: '+m.prev+', '+m.lower+' included, '+m.value+', '+m.upper+' excluded, '+m.next+'.'+(value===null?'':' Candidate '+value+(p===null?' is beyond the displayed number line.':'.'));
 box.setAttribute('role','img');box.setAttribute('aria-label',label);
 const maxLength=Math.max(...[m.prev,m.lower,m.value,m.upper,m.next,value||''].map(s=>s.length));
 if(maxLength>7){axis.style.minWidth=Math.max(280,maxLength*34)+'px';axis.style.marginInline=Math.max(30,maxLength*4)+'px';}
 axis.append(el('div','uri-axis-line'),el('div','uri-interval'));
 for(const [i,v] of [m.prev,m.lower,m.value,m.upper,m.next].entries()){
  const tick=el('span','uri-tick'),txt=el('span','uri-tick-label'+(i===2?' centre':''),v);tick.style.left=i*25+'%';txt.style.left=i*25+'%';axis.append(tick,txt);
 }
 axis.append(el('span','uri-bound start'),el('span','uri-bound open end'));
 if(value!==null&&p!==null){
  const dot=el('span','uri-candidate'+(state?' '+state:''),'▼'),txt=el('span','uri-candidate-label',value);
  dot.style.left=p+'%';txt.style.left=p+'%';axis.append(dot,txt);
 }
 box.append(axis);
 if(value!==null&&p===null){const beyond=el('p','uri-small','Candidate '+value+' is outside the number line shown.');beyond.style.padding='0 12px';box.append(beyond);}
 return box;
}
function setup(){
 const by=id=>document.getElementById('uri-'+id),round=by('round');if(!round)return;
 const next=by('next'),reset=by('reset'),question=by('question'),stepHint=by('step-hint'),endpointForm=by('endpoint-form'),lower=by('lower'),upper=by('upper'),endpointReveal=by('endpoint-reveal'),endpointFeedback=by('endpoint-feedback'),candidatePanel=by('candidate-panel'),summary=by('interval-summary'),line=by('line-container'),candidates=by('candidates'),customForm=by('custom-form'),custom=by('custom'),customFeedback=by('custom-feedback'),candidateQuestion=by('candidate-question'),inButton=by('in'),outButton=by('out'),predictReveal=by('predict-reveal'),predictFeedback=by('predict-feedback'),roundedResult=by('rounded-result');
 let m,current=null;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearPrediction(){
  say(predictFeedback,'');roundedResult.textContent='';
  for(const b of [inButton,outButton]){b.setAttribute('aria-pressed','false');b.dataset.state='';}
 }
 function clearCandidates(){
  candidatePanel.hidden=true;current=null;line.replaceChildren();candidates.replaceChildren();custom.value='';custom.removeAttribute('aria-invalid');say(customFeedback,'');candidateQuestion.textContent='';clearPrediction();
 }
 function clearEndpoints(){
  lower.removeAttribute('aria-invalid');upper.removeAttribute('aria-invalid');say(endpointFeedback,'');clearCandidates();
 }
 function load(){
  m=scenarios[Number(round.value)]||scenarios[0];
  question.textContent='A number rounds to '+m.value+' to the '+m.precision+'.';
  stepHint.textContent='Rounding step: '+m.step+'. Find half of that step.';
  lower.value='';upper.value='';clearEndpoints();
 }
 function draw(state=''){
  line.replaceChildren(makeLine(m,current,state));
 }
 function selectCandidate(value){
  current=clean(value);
  if(current===null)return;
  custom.value=current;custom.removeAttribute('aria-invalid');say(customFeedback,'');clearPrediction();
  for(const b of candidates.children)b.setAttribute('aria-pressed',String(compare(b.dataset.value,current)===0));
  candidateQuestion.textContent='Does '+current+' round to '+m.value+'?';draw();
 }
 function showCandidates(){
  candidatePanel.hidden=false;summary.textContent=m.lower+' is included. '+m.upper+' is excluded.';
  for(const value of m.candidates){
   const b=el('button','uri-option',value);b.type='button';b.dataset.value=value;
   b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectCandidate(value));candidates.append(b);
  }
  selectCandidate(m.candidates[3]);
 }
 function checkEndpoints(revealed=false){
  clearEndpoints();const g=gradeEndpoints(m,lower.value,upper.value);
  say(endpointFeedback,revealed?'Endpoints revealed: '+m.lower+' and '+m.upper+'.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){(g.field==='lower'?lower:upper).setAttribute('aria-invalid','true');return;}
  showCandidates();
 }
 function predict(value,revealed=false){
  if(current===null)return;
  const g=gradePrediction(m,current,value);clearPrediction();
  inButton.setAttribute('aria-pressed',String(value===true));outButton.setAttribute('aria-pressed',String(value===false));
  if(g.status!=='correct'){(value?inButton:outButton).dataset.state='retry';say(predictFeedback,g.message,g.status);draw();return;}
  say(predictFeedback,revealed?'Rounding revealed. '+explain(m,current):g.message,revealed?'':g.status);
  roundedResult.textContent=current+' rounds to '+g.rounded+' to the '+m.precision+'.';
  draw(belongs(m,current)?'good':'bad');
 }
 lower.addEventListener('input',clearEndpoints);upper.addEventListener('input',clearEndpoints);
 endpointForm.addEventListener('submit',e=>{e.preventDefault();checkEndpoints();});
 endpointReveal.addEventListener('click',()=>{lower.value=m.lower;upper.value=m.upper;checkEndpoints(true);});
 customForm.addEventListener('submit',e=>{e.preventDefault();if(!parse(custom.value)){say(customFeedback,'Enter a non-negative number with up to 12 digits before and after the decimal point.','retry');custom.setAttribute('aria-invalid','true');return;}selectCandidate(custom.value);});
 custom.addEventListener('input',()=>{custom.removeAttribute('aria-invalid');say(customFeedback,'');});
 inButton.addEventListener('click',()=>predict(true));outButton.addEventListener('click',()=>predict(false));
 predictReveal.addEventListener('click',()=>{if(current!==null)predict(belongs(m,current),true);});
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%scenarios.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
