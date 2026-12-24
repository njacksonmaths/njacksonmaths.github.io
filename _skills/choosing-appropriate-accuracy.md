---
layout: skill
title: Choosing Appropriate Accuracy
skill_id: skill-number--accuracy-and-estimation--rounding--choosing-appropriate-accuracy
objective: Choose an appropriate rounding method and level of accuracy for a measurement or real-life problem, and recognise when to round up, round down or keep an exact value.
hero:
  left: '4.5'
  right: '4.50'
  caption: Same value; £4.50 records pounds and pence.
video_id: ''
video_title: Choosing an appropriate level of accuracy
video_plan:
- Contrast a calculator display, the precision requested and the accuracy of the measurements. Explain that extra displayed digits do not necessarily make the result more accurate.
- Choose an appropriate level of precision for a money calculation, a length measured to the nearest millimetre and a population summary. Include units and decimal trailing zeros where needed.
- Use significant figures for values of different sizes; compare rounding a very small mass to two decimal places with two significant figures.
- Model the need to round up for whole vehicles or containers and down for the number of complete items possible. Check capacity or cost rather than applying nearest-whole rounding blindly.
- Explain when exact counts are essential and why it is better to use unrounded intermediate values before rounding the final answer.
examples:
- heading: 'Money: nearest penny'
  prompt: A bill after a discount is calculated as £12.587. Record the amount to pay in pounds and pence.
  steps:
  - One penny is £0.01, so round to two decimal places.
  - The hundredths digit is 8 and the next digit is 7, so round up.
  - Record the result with exactly two decimal places.
  answer: £12.59
  note: Follow any stated rounding convention. A value of £12.5 would be recorded as £12.50.
- heading: 'Measurement: suitable precision'
  prompt: A calculated length is 18.264 cm. A plan records lengths to the nearest millimetre.
  steps:
  - One millimetre is 0.1 cm, so one decimal place in centimetres is appropriate.
  - The tenths digit is 2 and the hundredths digit is 6. Round the tenths up.
  - Include the unit.
  answer: 18.3 cm
  note: More digits would imply a finer recording precision than the plan uses.
- heading: Round up to meet a requirement
  prompt: A school needs to transport 43 pupils. Each minibus can hold 12 pupils. How many minibuses are needed?
  steps:
  - 43 ÷ 12 = 3 remainder 7.
  - Three minibuses hold 36 pupils, which is not enough.
  - Four minibuses hold 48 pupils, which is sufficient.
  answer: 4 minibuses
  note: Always round up if another whole vehicle is needed, even when the decimal part is less than 0.5.
- heading: Round down to stay within a limit
  prompt: A 19 m roll is cut into pieces of length 4 m. How many complete pieces can be made?
  steps:
  - 19 ÷ 4 = 4.75.
  - Four pieces use 16 m and leave 3 m.
  - Five pieces would require 20 m, more material than is available.
  answer: 4 complete pieces
  note: Rounding 4.75 to the nearest whole number would give 5, which is impossible in this context.
diagnostic:
- prompt: A calculated price is £8.396. Which is the appropriate amount in pounds and pence?
  options:
  - text: £8
    correct: false
    feedback: This loses the pence.
  - text: £8.4
    correct: false
    feedback: This has the correct value, but money in pounds and pence is normally recorded to two decimal places.
  - text: £8.40
    correct: true
    feedback: Correct. Round to the nearest penny and retain the zero.
  - text: £8.396
    correct: false
    feedback: This shows a fraction of a penny.
- prompt: A hall has 76 people. Each table seats 10 people. What is the minimum number of tables required?
  options:
  - text: '7'
    correct: false
    feedback: Seven tables seat only 70 people.
  - text: '7.6'
    correct: false
    feedback: Tables are whole objects.
  - text: '10'
    correct: false
    feedback: Ten tables would be more than the minimum needed.
  - text: '8'
    correct: true
    feedback: Correct. Eight tables seat 80 people.
- prompt: A length is read from a scale marked in whole centimetres, and must be reported to the nearest centimetre. Which is an appropriate record?
  options:
  - text: 24 cm
    correct: true
    feedback: Correct. Whole centimetres match the stated precision.
  - text: 24.381 cm
    correct: false
    feedback: Extra decimal places imply finer precision than is requested.
  - text: 24.38 cm
    correct: false
    feedback: Hundredths of a centimetre are finer than requested.
  - text: 20 cm
    correct: false
    feedback: Nearest ten centimetres is too coarse.
practice:
- heading: Choose a suitable method
  items:
  - prompt: A price must be recorded in pounds and pence. Which precision should usually be used?
    answer_type: choice
    choices:
    - Nearest whole pound
    - 1 decimal place
    - 2 decimal places
    - 3 decimal places
    answer: 2 decimal places
    solution: The nearest penny is £0.01, so record two decimal places in pounds.
  - prompt: A road map labels journey distances to the nearest kilometre. Which is the most appropriate precision for a distance in kilometres?
    answer_type: choice
    choices:
    - Nearest whole number
    - 2 decimal places
    - Nearest 100
    - 4 significant figures
    answer: Nearest whole number
    solution: One whole kilometre matches the map labels.
  - prompt: A scientist wants to compare very small quantities using three meaningful digits from the first non-zero digit. Which method should be used?
    answer_type: choice
    choices:
    - 3 decimal places
    - Nearest 1000
    - 3 significant figures
    - Nearest whole number
    answer: 3 significant figures
    solution: Significant figures count meaningful digits beginning at the first non-zero digit, regardless of the decimal point.
  - prompt: A class register records exactly 29 pupils present. Which method should be used?
    answer_type: choice
    choices:
    - Nearest 10
    - Nearest 100
    - Keep the exact value
    - 1 significant figure
    answer: Keep the exact value
    solution: A register needs the exact count, 29, rather than an approximation.
- heading: Report answers appropriately
  items:
  - prompt: A discounted total is £24.995. Record the amount payable to the nearest penny.
    answer_type: rounded
    answer: '25.00'
    solution: One penny is £0.01. The third decimal digit is 5, so round up to £25.00.
    unit: £
    decimal_places: 2
  - prompt: A calculated width is 7.846 cm. It must be recorded to the nearest millimetre. Give your answer in centimetres.
    answer_type: rounded
    answer: '7.8'
    solution: 'One millimetre is 0.1 cm. Round 7.846 to one decimal place: 7.8 cm.'
    unit: cm
    decimal_places: 1
  - prompt: A population of 186742 is to be reported to the nearest thousand. Give the reported population.
    answer_type: rounded
    answer: '187000'
    solution: The hundreds digit is 7, so round up to 187000 people.
    unit: people
  - prompt: A measurement is 0.008763 kg. Record it using two significant figures.
    answer_type: rounded
    answer: '0.0088'
    solution: Count the 8 and 7 from the first non-zero digit. The next digit is 6, so round up to 0.0088 kg.
    unit: kg
    significant_figures: 2
- heading: Decide whether to round up or down
  items:
  - prompt: A group of 73 people must travel by coach. A coach holds 24 people. Find the minimum number of coaches required.
    answer_type: integer
    answer: '4'
    solution: 73 ÷ 24 = 3 remainder 1. Three coaches seat 72, so a fourth coach is needed.
    unit: coaches
  - prompt: A 31 m roll of fabric is cut into pieces of length 6 m. Find the greatest number of complete pieces.
    answer_type: integer
    answer: '5'
    solution: Five pieces use 30 m and leave 1 m. A sixth would need 36 m.
    unit: pieces
  - prompt: A family has £47 to spend on tickets that cost £6.50 each. Find the greatest number of tickets they can buy.
    answer_type: integer
    answer: '7'
    solution: Seven tickets cost £45.50. Eight cost £52.00, which exceeds the budget.
    unit: tickets
  - prompt: A factory needs to pack 101 items into boxes that each hold 20 items. Find the minimum number of boxes needed.
    answer_type: integer
    answer: '6'
    solution: Five boxes hold 100 items. A sixth is needed for the remaining item even though 101 ÷ 20 = 5.05.
    unit: boxes
challenge:
  prompt: A school needs to cover 37.8 m of display board with edging. Edging comes in rolls of 9.6 m and costs £14.65 per roll. The school can join pieces together. Find the minimum number of rolls needed, the length left over (in metres to 1 decimal place), and the total cost in pounds and pence.
  answer_type: multi_part
  parts:
  - label: Minimum number of rolls
    answer_type: integer
    answer: '4'
    unit: rolls
  - label: Length left over
    answer_type: rounded
    answer: '0.6'
    unit: m
    decimal_places: 1
  - label: Total cost
    answer_type: rounded
    answer: '58.60'
    unit: £
    decimal_places: 2
  solution: 37.8 ÷ 9.6 = 3.9375, so at least 4 rolls are needed. Four rolls provide 4 × 9.6 = 38.4 m. The length left over is 38.4 − 37.8 = 0.6 m. The total cost is 4 × £14.65 = £58.60. Rounding down would give too little edging; report the money to two decimal places.
related:
- kind: Prerequisite
  title: Rounding to Powers of Ten
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-powers-of-ten
  description: Round whole numbers to a named place value.
- kind: Prerequisite
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Round to a specified number of digits after the decimal point.
- kind: Prerequisite
  title: Rounding to Significant Figures
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-significant-figures
  description: Round from the first non-zero digit.
- kind: Next skill
  title: Estimating by Rounding
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-by-rounding
  description: Replace operands by convenient rounded values to estimate a calculation.
- kind: Related skill
  title: Assessing Accuracy of Graphical Solutions
  skill_id: skill-algebra--non-linear-graphs--solving-equations-graphically--assessing-accuracy-of-graphical-solutions
  description: Choose precision appropriate to a graph scale.
- kind: Related skill
  title: Checking and Rounding Solutions
  skill_id: skill-algebra--quadratic-algebra--the-quadratic-formula--checking-and-rounding-solutions
  description: Keep precise intermediate values and round final solutions.
- kind: Related skill
  title: Handling Rounding of Stratified Allocations
  skill_id: skill-statistics--data-collection-and-sampling--stratified-sampling--handling-rounding-of-stratified-allocations
  description: Round sample allocations while preserving the total.
---
<style>
.caa-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:12px;margin:12px 0}
.caa-card,.caa-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.caa-card h4,.caa-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.caa-small{font-size:.88rem;color:#526877}
.caa-eq{font-size:clamp(1.15rem,3vw,1.45rem);font-weight:750;color:#075d55;line-height:1.5;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.caa-table-wrap{overflow-x:auto}
.caa-table{width:100%;border-collapse:collapse;font-size:.91rem;margin:12px 0}
.caa-table th,.caa-table td{border:1px solid #d5e0e8;padding:10px;text-align:left;vertical-align:top}
.caa-table th{background:#e9f1f6;color:#233f59}
.caa-table tr:nth-child(even) td{background:#f7fafb}
.caa-taxis{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(92px,100%),1fr));gap:9px;margin:12px 0}
.caa-taxi{padding:7px;border:1px solid #a6b8c8;background:#f3f7fa;border-radius:8px;min-width:0}
.caa-seat-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:5px 0}
.caa-seat{height:19px;border:1px solid #b1bfca;background:#fff;border-radius:4px}
.caa-seat.occupied{border-color:#0b776c;background:#138779}
.caa-taxi-title{font-weight:700;color:#233f59;font-size:.78rem}.caa-taxi-remaining{font-size:.73rem;color:#526877}
.caa-ribbon-scroll{overflow-x:auto;padding:8px 2px}
.caa-ribbon{display:flex;min-width:320px;height:46px;border-radius:6px;overflow:hidden;border:1px solid #a6b8c8}
.caa-ribbon span{display:flex;align-items:center;justify-content:center;flex-basis:0;min-width:0;color:#075d55;font-size:.9rem;font-weight:750;background:#d7eee8;border-right:1px solid #70a49d}
.caa-ribbon span:last-child{background:#fff1d5;color:#875417;border:0}
.caa-explorer{margin:12px 0;padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px}
.caa-panel{margin-top:10px}.caa-panel[hidden],.caa-compare[hidden]{display:none!important}
.caa-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.caa-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 150px;font-size:.88rem;font-weight:700;color:#23445e}
.caa-field select,.caa-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.caa-field input[aria-invalid=true]{border:2px solid #a63b25}
.caa-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.caa-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.caa-btn:focus-visible,.caa-method:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.caa-methods{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:8px;margin:10px 0}
.caa-method{background:#f7fafb;color:#23445e;border:1px solid #a6bdc6;border-radius:8px;font:inherit;font-weight:650;text-align:left;padding:12px;cursor:pointer;min-height:48px}
.caa-method[aria-pressed=true]{background:#d5efe9;color:#075d55;border:2px solid #08786f;padding:11px}
.caa-method[data-state=retry]{background:#fff3f1;color:#9a3028;border-color:#d37a72}
.caa-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.caa-feedback[data-state=correct]{color:#075d55}.caa-feedback[data-state=retry]{color:#a63b25}.caa-feedback[data-state=form]{color:#875417}
.caa-compare{margin-top:12px}
.caa-compare-row{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(60px,.75fr) minmax(0,2fr);gap:8px;padding:10px;border-bottom:1px solid #d5e0e8;font-size:.88rem;align-items:start}
.caa-compare-row strong{color:#23445e;overflow-wrap:anywhere}.caa-compare-row.selected{background:#e4f4ef;border-radius:7px}
.caa-value{font-variant-numeric:tabular-nums;font-weight:750;overflow-wrap:anywhere}
@media(max-width:480px){.caa-explorer,.caa-panel{padding:10px}.caa-btn{font-size:.87rem}.caa-compare-row{grid-template-columns:1fr 1fr}.caa-compare-row span:last-child{grid-column:1/-1}}
@media print{.caa-controls,.caa-methods,.caa-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>Match the accuracy to the task</h3>
<p>Rounding makes a value easier to communicate or use, but usually changes its numerical value. Choose a precision that meets the requirement and is supported by the information available. More digits do not necessarily mean a more accurate measurement.</p>
<div class="caa-table-wrap"><table class="caa-table"><thead><tr><th scope="col">Context</th><th scope="col">Appropriate accuracy</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>Money in pounds and pence</td><td>Nearest penny (2 decimal places)</td><td>£4.536 → £4.54</td></tr>
<tr><td>Length recorded to the nearest millimetre, in cm</td><td>1 decimal place</td><td>6.248 cm → 6.2 cm</td></tr>
<tr><td>Population summary to the nearest thousand</td><td>Nearest 1000</td><td>73428 → 73000</td></tr>
<tr><td>Two meaningful digits, regardless of size</td><td>2 significant figures</td><td>0.004728 kg → 0.0047 kg</td></tr>
<tr><td>Exact attendance register</td><td>No rounding</td><td>126 pupils stays 126</td></tr>
</tbody></table></div>
<p>When the question specifies a precision, use it. If none is specified, consider what the result represents and what information is needed. An exact count is different from an approximate measurement.</p>
<h3>Round up or down when the context requires it</h3>
<div class="caa-grid">
<div class="caa-card"><h4>Round up to meet a minimum requirement</h4><p>53 people need taxis. Each taxi holds 8 passengers.</p><p class="caa-eq">53 ÷ 8 = 6.625</p><div class="caa-taxis" role="img" aria-label="Seven taxis, each with eight seats. The first six hold eight people each, and the seventh holds five people with three spare seats."><div class="caa-taxi"><div class="caa-taxi-title">Taxi 1</div><div class="caa-seat-grid"><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span></div><div class="caa-taxi-remaining">8 passengers</div></div><div class="caa-taxi"><div class="caa-taxi-title">Taxi 2</div><div class="caa-seat-grid"><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span></div><div class="caa-taxi-remaining">8 passengers</div></div><div class="caa-taxi"><div class="caa-taxi-title">Taxi 3</div><div class="caa-seat-grid"><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span></div><div class="caa-taxi-remaining">8 passengers</div></div><div class="caa-taxi"><div class="caa-taxi-title">Taxi 4</div><div class="caa-seat-grid"><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span></div><div class="caa-taxi-remaining">8 passengers</div></div><div class="caa-taxi"><div class="caa-taxi-title">Taxi 5</div><div class="caa-seat-grid"><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span></div><div class="caa-taxi-remaining">8 passengers</div></div><div class="caa-taxi"><div class="caa-taxi-title">Taxi 6</div><div class="caa-seat-grid"><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span></div><div class="caa-taxi-remaining">8 passengers</div></div><div class="caa-taxi"><div class="caa-taxi-title">Taxi 7</div><div class="caa-seat-grid"><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat occupied"></span><span class="caa-seat"></span><span class="caa-seat"></span><span class="caa-seat"></span></div><div class="caa-taxi-remaining">5 passengers</div></div></div><p>Six taxis hold 48 people. Seven taxis hold 56 people, including 3 spare seats.</p><p class="caa-eq">Answer: 7 taxis</p></div>
<div class="caa-card"><h4>Round down to stay within a limit</h4><p>26 m of ribbon is cut into pieces of length 4 m.</p><p class="caa-eq">26 ÷ 4 = 6.5</p><div class="caa-ribbon-scroll"><div class="caa-ribbon" role="img" aria-label="26 metres of ribbon shown as six complete four-metre pieces and a two-metre remainder."><span style="flex-grow:4">4 m</span><span style="flex-grow:4">4 m</span><span style="flex-grow:4">4 m</span><span style="flex-grow:4">4 m</span><span style="flex-grow:4">4 m</span><span style="flex-grow:4">4 m</span><span style="flex-grow:2">2 m</span></div></div><p>Six pieces use 24 m and leave 2 m. A seventh would require 28 m.</p><p class="caa-eq">Answer: 6 complete pieces</p></div>
</div>
<div class="tip"><strong>Check your decision:</strong> multiply your rounded whole-number answer by the capacity, length or cost per item. Does it satisfy the requirement? Is it the minimum needed or maximum possible? If division gives an exact whole number, no further rounding is needed.</div>
<h3>Avoid rounding too early</h3>
<div class="caa-grid"><div class="caa-card"><h4>Round an intermediate result too soon</h4><p>4.87523 → 4.88</p><p>4.88 × 80 = 390.4</p><p class="caa-eq">390.4 (to 1 d.p.)</p></div><div class="caa-card"><h4>Keep the original value until the end</h4><p>4.87523 × 80 = 390.0184</p><p>Round the final answer to 1 decimal place.</p><p class="caa-eq">390.0 (to 1 d.p.)</p></div></div>
<p>Keep full calculator precision during a multi-step calculation unless the question or a real-world rule requires an intermediate step to be rounded.</p>
<h3>Choose the appropriate accuracy</h3>
<p>For each scenario, choose the rounding method that meets the requirement. Then give the final answer and compare the effects of the alternative methods.</p>
<div class="caa-explorer" id="caa-explorer">
<div class="caa-controls"><label class="caa-field" for="caa-round">Scenario<select id="caa-round"><option value="0">1. Money</option><option value="1">2. Population summary</option><option value="2">3. Length measurement</option><option value="3">4. Mass measurement</option><option value="4">5. Taxi capacity</option><option value="5">6. Complete ribbon pieces</option><option value="6">7. Scientific comparison</option><option value="7">8. Timetable</option><option value="8">9. Race result</option><option value="9">10. Staying within a budget</option><option value="10">11. Exact attendance</option><option value="11">12. Intermediate calculation</option></select></label><button id="caa-next" class="caa-btn secondary" type="button">Next scenario</button><button id="caa-reset" class="caa-btn secondary" type="button">Reset</button></div>
<div class="caa-panel"><h4>1. Choose a method</h4><p id="caa-context" aria-live="polite"></p><div id="caa-methods" class="caa-methods"></div><button id="caa-method-reveal" class="caa-btn secondary" type="button">Reveal method</button><p id="caa-method-feedback" class="caa-feedback" role="status"></p></div>
<div class="caa-panel" id="caa-answer-panel" hidden><h4>2. Record the answer</h4><p id="caa-chosen"></p><form id="caa-answer-form" novalidate><div class="caa-controls"><label class="caa-field" for="caa-answer">Final numerical answer <span id="caa-unit"></span><input id="caa-answer" autocomplete="off" type="text" inputmode="decimal" maxlength="24"></label><button type="submit" class="caa-btn">Check answer</button><button type="button" id="caa-answer-reveal" class="caa-btn secondary">Reveal answer</button></div></form><p id="caa-answer-feedback" class="caa-feedback" role="status"></p>
<div id="caa-compare" class="caa-compare" hidden><h4>Compare the results</h4><div id="caa-comparison"></div></div></div>
<noscript><p>JavaScript is required for the interactive scenarios. Use the worked examples above instead.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> rounding every answer to the same number of decimal places, automatically rounding to the nearest integer when a capacity or budget imposes a limit, and rounding intermediate results before the final step.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall rounding to powers of ten, decimal places and significant figures.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[{"title":"Money","context":"A till calculates £7.836 after a discount. The amount to pay must be recorded in pounds and pence.","value":"7.836","unit":"£","rule":"dp2","answer":"7.84","options":[{"rule":"whole","label":"Nearest whole number","answer":"8","reason":"This loses the pence."},{"rule":"dp1","label":"1 decimal place","answer":"7.8","reason":"This only records multiples of 10p."},{"rule":"dp2","label":"2 decimal places","answer":"7.84","reason":"The nearest penny is the hundredths place in pounds."},{"rule":"exact","label":"Keep the unrounded value","answer":"7.836","reason":"A fraction of a penny is not a payable amount here."}]},{"title":"Population summary","context":"A town has 73428 residents. A summary table reports populations to the nearest thousand residents.","value":"73428","unit":"residents","rule":"thousand","answer":"73000","options":[{"rule":"hundred","label":"Nearest 100","answer":"73400","reason":"This is more precise than the table requires."},{"rule":"thousand","label":"Nearest 1000","answer":"73000","reason":"Thousands match the scale used in the summary table."},{"rule":"ten","label":"Nearest 10","answer":"73430","reason":"This is more precise than the table requires."},{"rule":"exact","label":"Keep the unrounded value","answer":"73428","reason":"The exact count is useful elsewhere, but not the requested summary."}]},{"title":"Length measurement","context":"A calculated length is 12.673 cm. The workshop records lengths to the nearest millimetre (0.1 cm).","value":"12.673","unit":"cm","rule":"dp1","answer":"12.7","options":[{"rule":"whole","label":"Nearest whole number","answer":"13","reason":"A whole centimetre is ten millimetres."},{"rule":"dp2","label":"2 decimal places","answer":"12.67","reason":"Hundredths of a centimetre imply precision finer than a millimetre."},{"rule":"dp1","label":"1 decimal place","answer":"12.7","reason":"One decimal place in centimetres is the nearest millimetre."},{"rule":"exact","label":"Keep the unrounded value","answer":"12.673","reason":"The extra digits do not match the recording precision."}]},{"title":"Mass measurement","context":"A balance produces a calculated mass of 8.356 g. The laboratory records mass to the nearest 0.01 g.","value":"8.356","unit":"g","rule":"dp2","answer":"8.36","options":[{"rule":"dp2","label":"2 decimal places","answer":"8.36","reason":"Hundredths of a gram match the recording scale."},{"rule":"whole","label":"Nearest whole number","answer":"8","reason":"A whole gram is too coarse."},{"rule":"dp1","label":"1 decimal place","answer":"8.4","reason":"Tenths of a gram are too coarse."},{"rule":"dp3","label":"3 decimal places","answer":"8.356","reason":"Thousandths of a gram are finer than the recording scale."}]},{"title":"Taxi capacity","context":"53 people need taxis. Each taxi holds 8 people. 53 ÷ 8 = 6.625. Everyone must have a seat.","value":"6.625","unit":"taxis","rule":"up","answer":"7","options":[{"rule":"dp1","label":"1 decimal place","answer":"6.6","reason":"Part of a taxi cannot be booked."},{"rule":"down","label":"Round down to a whole number","answer":"6","reason":"Six taxis have only 48 seats."},{"rule":"up","label":"Round up to a whole number","answer":"7","reason":"Seven taxis have 56 seats, so everyone can travel."},{"rule":"exact","label":"Keep the unrounded value","answer":"6.625","reason":"A fraction of a taxi cannot be booked."}]},{"title":"Complete ribbon pieces","context":"There are 26 m of ribbon. Each complete piece must be 4 m long. 26 ÷ 4 = 6.5. How many complete pieces can be cut?","value":"6.5","unit":"pieces","rule":"down","answer":"6","options":[{"rule":"whole","label":"Nearest whole number","answer":"7","reason":"Nearest-whole rounding gives 7, requiring 28 m."},{"rule":"down","label":"Round down to a whole number","answer":"6","reason":"Six complete pieces use 24 m and leave 2 m."},{"rule":"dp1","label":"1 decimal place","answer":"6.5","reason":"Half a piece is not a complete piece."},{"rule":"up","label":"Round up to a whole number","answer":"7","reason":"Seven pieces would need more ribbon than is available."}]},{"title":"Scientific comparison","context":"A report compares tiny masses of very different sizes using two meaningful digits in each result. One mass is 0.004728 kg.","value":"0.004728","unit":"kg","rule":"sf2","answer":"0.0047","options":[{"rule":"dp2","label":"2 decimal places","answer":"0.00","reason":"Two decimal places round this small mass to zero."},{"rule":"sf1","label":"1 significant figure","answer":"0.005","reason":"Only one meaningful digit is retained."},{"rule":"sf3","label":"3 significant figures","answer":"0.00473","reason":"Three meaningful digits are more than the report requires."},{"rule":"sf2","label":"2 significant figures","answer":"0.0047","reason":"Count two significant digits from the first non-zero digit."}]},{"title":"Timetable","context":"A journey is estimated to take 19.64 minutes. A timetable lists journey times to the nearest minute.","value":"19.64","unit":"min","rule":"whole","answer":"20","options":[{"rule":"dp2","label":"2 decimal places","answer":"19.64","reason":"Hundredths of a minute are finer than the timetable requires."},{"rule":"whole","label":"Nearest whole number","answer":"20","reason":"A whole number of minutes matches the timetable."},{"rule":"ten","label":"Nearest 10","answer":"20","reason":"Nearest ten minutes is too coarse."},{"rule":"dp1","label":"1 decimal place","answer":"19.6","reason":"Tenths of a minute are finer than the timetable requires."}]},{"title":"Race result","context":"A timing device measures 3.456 s. Race results are published to the nearest hundredth of a second.","value":"3.456","unit":"s","rule":"dp2","answer":"3.46","options":[{"rule":"dp1","label":"1 decimal place","answer":"3.5","reason":"Tenths cannot distinguish times to hundredths."},{"rule":"dp3","label":"3 decimal places","answer":"3.456","reason":"Thousandths are finer than the publication format."},{"rule":"dp2","label":"2 decimal places","answer":"3.46","reason":"Two decimal places show hundredths of a second."},{"rule":"whole","label":"Nearest whole number","answer":"3","reason":"Whole seconds lose too much information."}]},{"title":"Staying within a budget","context":"You have £39 and tickets cost £2 each. 39 ÷ 2 = 19.5. What is the greatest whole number of tickets you can afford?","value":"19.5","unit":"tickets","rule":"down","answer":"19","options":[{"rule":"down","label":"Round down to a whole number","answer":"19","reason":"19 tickets cost £38; 20 tickets cost £40, over budget."},{"rule":"whole","label":"Nearest whole number","answer":"20","reason":"Nearest-whole rounding gives 20, which exceeds the budget."},{"rule":"up","label":"Round up to a whole number","answer":"20","reason":"20 tickets cost more than £39."},{"rule":"exact","label":"Keep the unrounded value","answer":"19.5","reason":"You cannot purchase half a ticket."}]},{"title":"Exact attendance","context":"A teacher counts exactly 126 pupils present. The register needs the exact number.","value":"126","unit":"pupils","rule":"exact","answer":"126","options":[{"rule":"ten","label":"Nearest 10","answer":"130","reason":"130 would give an inaccurate register."},{"rule":"hundred","label":"Nearest 100","answer":"100","reason":"100 would give an inaccurate register."},{"rule":"exact","label":"Keep the unrounded value","answer":"126","reason":"An exact count is needed, not an approximation."},{"rule":"sf2","label":"2 significant figures","answer":"130","reason":"130 loses the exact count."}]},{"title":"Intermediate calculation","context":"A calculator gives 4.87523 as an exact intermediate result. You will multiply this by 80 next. No rounding has been requested until the final answer.","value":"4.87523","unit":"","rule":"exact","answer":"4.87523","options":[{"rule":"dp1","label":"1 decimal place","answer":"4.9","reason":"This introduces avoidable rounding error."},{"rule":"dp2","label":"2 decimal places","answer":"4.88","reason":"This introduces avoidable rounding error."},{"rule":"exact","label":"Keep the unrounded value","answer":"4.87523","reason":"Keep the value for the next operation; round only the final answer."},{"rule":"sf3","label":"3 significant figures","answer":"4.88","reason":"This introduces avoidable rounding error."}]}];
function parse(value){
 let s=String(value).trim();
 if(/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 if(!/^(?:\d{1,16}(?:\.\d{1,16})?|\.\d{1,16})$/.test(s))return null;
 let [w,f='']=s.split('.');w=w||'0';
 const digits=(w+f).replace(/^0+/,'');
 return {n:BigInt(w+f),p:f.length,sf:!digits?0:!f.length&&digits.endsWith('0')?null:digits.length};
}
const pow=n=>10n**BigInt(n);
function gradeMethod(s,rule){
 const opt=s.options.find(o=>o.rule===rule);
 if(!opt)return {status:'retry',message:'Choose one of the methods.'};
 return {status:s.rule===rule?'correct':'retry',message:opt.reason};
}
function gradeAnswer(s,value){
 const a=parse(value),b=parse(s.answer);
 if(!a)return {status:'retry',message:'Enter a numerical answer. The unit is shown separately.'};
 if(a.n*pow(b.p)!==b.n*pow(a.p))return {status:'retry',message:'Check the calculation and the method selected.'};
 if(s.rule.startsWith('dp')&&a.p!==Number(s.rule.slice(2)))return {status:'form',message:'Correct value. Give '+s.rule.slice(2)+' decimal place'+(s.rule==='dp1'?'':'s')+'.'};
 if(s.rule.startsWith('sf')&&a.sf!==null&&a.sf!==Number(s.rule.slice(2)))return {status:'form',message:'Correct value. Give '+s.rule.slice(2)+' significant figures.'};
 return {status:'correct',message:gradeMethod(s,s.rule).message};
}
function display(s,a){return s.unit==='£'?'£'+a:a+(s.unit?' '+s.unit:'');}
if(typeof module==='object'&&module.exports)module.exports={scenarios,parse,gradeMethod,gradeAnswer,display};
if(typeof document==='undefined')return;
function el(tag,cls,content){
 const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;
}
function setup(){
 const by=id=>document.getElementById('caa-'+id),round=by('round');
 if(!round)return;
 const next=by('next'),reset=by('reset'),context=by('context'),methods=by('methods'),methodReveal=by('method-reveal'),methodFeedback=by('method-feedback'),answerPanel=by('answer-panel'),chosen=by('chosen'),unit=by('unit'),answer=by('answer'),answerForm=by('answer-form'),answerReveal=by('answer-reveal'),answerFeedback=by('answer-feedback'),compare=by('compare'),comparison=by('comparison');
 let current,selected=null;
 const say=(el,message,state='')=>{el.textContent=message;el.dataset.state=state;};
 function hideResult(){compare.hidden=true;comparison.replaceChildren();say(answerFeedback,'');answer.removeAttribute('aria-invalid');}
 function clearAnswer(){hideResult();answer.value='';answerPanel.hidden=true;chosen.textContent='';}
 function showComparison(){
  comparison.replaceChildren();
  for(const o of current.options){
   const row=el('div','caa-compare-row'+(o.rule===current.rule?' selected':''));
   row.append(el('strong','',o.label+(o.rule===current.rule?' ✓':'')),el('span','caa-value',display(current,o.answer)),el('span','',o.reason));
   comparison.append(row);
  }
  compare.hidden=false;
 }
 function updateButtons(){
  for(const b of methods.children){
   const active=selected===b.dataset.rule;b.setAttribute('aria-pressed',String(active));
   b.dataset.state=active&&current.rule!==selected?'retry':'';
  }
 }
 function selectMethod(rule,revealed=false){
  selected=rule;const g=gradeMethod(current,rule);updateButtons();
  say(methodFeedback,(revealed?'Method revealed. ':g.status==='correct'?'Correct. ':'Not quite. ')+g.message,revealed?'':g.status);
  clearAnswer();
  if(g.status==='correct'){
   const opt=current.options.find(o=>o.rule===rule);
   chosen.textContent='Method: '+opt.label+'.';unit.textContent=current.unit?'('+current.unit+')':'';
   answerPanel.hidden=false;answer.focus();
  }
 }
 function load(){
  current=scenarios[Number(round.value)]||scenarios[0];selected=null;
  context.textContent=current.context;methods.replaceChildren();say(methodFeedback,'');clearAnswer();
  for(const opt of current.options){
   const button=el('button','caa-method',opt.label);button.type='button';button.dataset.rule=opt.rule;
   button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>selectMethod(opt.rule));methods.append(button);
  }
 }
 function submit(revealed=false){
  if(selected!==current.rule)return;
  hideResult();const g=gradeAnswer(current,answer.value);
  say(answerFeedback,revealed?'Answer revealed: '+display(current,current.answer)+'.':g.status==='correct'?'Correct: '+display(current,current.answer)+'. '+g.message:g.message,revealed?'':g.status);
  if(g.status==='retry')answer.setAttribute('aria-invalid','true');
  if(g.status==='correct')showComparison();
 }
 methodReveal.addEventListener('click',()=>selectMethod(current.rule,true));
 answerForm.addEventListener('submit',e=>{e.preventDefault();submit();});
 answerReveal.addEventListener('click',()=>{answer.value=current.answer;submit(true);});
 answer.addEventListener('input',hideResult);
 round.addEventListener('change',load);
 next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%scenarios.length);load();});
 reset.addEventListener('click',load);
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
