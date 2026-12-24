---
layout: skill
title: Dividing Decimals by Integers
skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-decimals-by-integers
objective: Divide decimal quantities by positive whole numbers using place value and written division, exchanging remainders and adding placeholder zeros where necessary.
hero:
  left: 7.5 ÷ 4
  right: '1.875'
  caption: Exchange remainders into the next place value.
video_id: ''
video_title: Dividing decimals by integers
video_plan:
- Connect division to sharing a decimal quantity into equal groups. Model 5.2 ÷ 4 by sharing the whole units and exchanging the remaining one into tenths.
- Demonstrate short division with 6.84 ÷ 3, showing how remainders in the tenths column become hundredths. Align the quotient decimal point with the dividend decimal point.
- Show how to extend a dividend using trailing zeros, for example 7.5 = 7.500, continuing until the remainder is zero.
- Include answers smaller than one and zeros in the quotient, for example 0.36 ÷ 8 = 0.045. Extend to a two-digit integer divisor.
- Check answers with multiplication and estimates. Some quotients recur rather than terminate; do not stop an exact calculation while a remainder remains.
examples:
- heading: Divide using place value
  prompt: Calculate 6.84 ÷ 3.
  steps:
  - 6 ones ÷ 3 = 2 ones.
  - 8 tenths ÷ 3 = 2 tenths with 2 tenths remaining.
  - Exchange the 2 tenths into 20 hundredths. Add 4 hundredths to get 24 hundredths.
  - 24 hundredths ÷ 3 = 8 hundredths.
  answer: '2.28'
  note: Keep the decimal points of the dividend and quotient aligned.
- heading: Add placeholder zeros
  prompt: Calculate 7.5 ÷ 4.
  steps:
  - 7 ÷ 4 = 1 remainder 3. Exchange 3 ones into 30 tenths.
  - 35 tenths ÷ 4 = 8 tenths remainder 3 tenths.
  - 'Append a zero: 30 hundredths ÷ 4 = 7 hundredths remainder 2 hundredths.'
  - 'Append another zero: 20 thousandths ÷ 4 = 5 thousandths.'
  answer: '1.875'
  note: 7.5, 7.50 and 7.500 have the same value.
- heading: Include zero digits in a small quotient
  prompt: Calculate 0.36 ÷ 8.
  steps:
  - 0 ones ÷ 8 = 0 ones.
  - 3 tenths ÷ 8 = 0 tenths, remainder 3 tenths.
  - 36 hundredths ÷ 8 = 4 hundredths, remainder 4 hundredths.
  - 'Append a zero: 40 thousandths ÷ 8 = 5 thousandths.'
  answer: '0.045'
  note: Write the zero in the tenths place. The answer is not 0.45.
- heading: Divide by a two-digit integer
  prompt: Calculate 8.125 ÷ 25.
  steps:
  - 25 does not fit into 8 ones, so write 0 ones.
  - 81 tenths ÷ 25 = 3 tenths, remainder 6 tenths.
  - 62 hundredths ÷ 25 = 2 hundredths, remainder 12 hundredths.
  - 125 thousandths ÷ 25 = 5 thousandths.
  answer: '0.325'
  note: 'Check: 0.325 × 25 = 8.125.'
diagnostic:
- prompt: What does a remainder of 2 tenths become when moving into the hundredths column?
  options:
  - text: 2 hundredths
    correct: false
    feedback: The numerical amount would become ten times smaller.
  - text: 20 hundredths
    correct: true
    feedback: Correct. One tenth equals ten hundredths.
  - text: 200 hundredths
    correct: false
    feedback: This is ten times too large.
  - text: 2 ones
    correct: false
    feedback: We exchange into a smaller place value, not a larger one.
- prompt: What is 5.4 ÷ 4?
  options:
  - text: 1.1 remainder 1
    correct: false
    feedback: Continue after the decimal point by adding a zero if a remainder remains.
  - text: '13.5'
    correct: false
    feedback: The decimal point is one place too far right.
  - text: '1.35'
    correct: true
    feedback: Correct. 5.40 ÷ 4 = 1.35.
  - text: '1.3'
    correct: false
    feedback: Do not stop while there is a remainder.
- prompt: What is a sensible estimate for 19.8 ÷ 5?
  options:
  - text: '1'
    correct: false
    feedback: 19.8 is close to 20, not 5.
  - text: '40'
    correct: false
    feedback: Division by 5 makes a positive amount smaller.
  - text: '0.4'
    correct: false
    feedback: This is ten times too small.
  - text: '4'
    correct: true
    feedback: Correct. 20 ÷ 5 = 4.
practice:
- heading: Divide decimals exactly
  items:
  - prompt: Calculate 3.6 ÷ 3.
    answer_type: decimal
    answer: '1.2'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 3.6 ÷ 3 = 1.2. Check: 1.2 × 3 = 3.6.'
  - prompt: Calculate 8.4 ÷ 4.
    answer_type: decimal
    answer: '2.1'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 8.4 ÷ 4 = 2.1. Check: 2.1 × 4 = 8.4.'
  - prompt: Calculate 12.48 ÷ 6.
    answer_type: decimal
    answer: '2.08'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 12.48 ÷ 6 = 2.08. Check: 2.08 × 6 = 12.48.'
  - prompt: Calculate 0.96 ÷ 8.
    answer_type: decimal
    answer: '0.12'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 0.96 ÷ 8 = 0.12. Check: 0.12 × 8 = 0.96.'
- heading: Continue into smaller decimal places
  items:
  - prompt: Calculate 7.5 ÷ 4.
    answer_type: decimal
    answer: '1.875'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 7.5 ÷ 4 = 1.875. Check: 1.875 × 4 = 7.5.'
  - prompt: Calculate 6.3 ÷ 8.
    answer_type: decimal
    answer: '0.7875'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 6.3 ÷ 8 = 0.7875. Check: 0.7875 × 8 = 6.3.'
  - prompt: Calculate 4.2 ÷ 5.
    answer_type: decimal
    answer: '0.84'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 4.2 ÷ 5 = 0.84. Check: 0.84 × 5 = 4.2.'
  - prompt: Calculate 8.125 ÷ 25.
    answer_type: decimal
    answer: '0.325'
    solution: 'Use short division: work from left to right, exchanging any remainder into the next place value. Keep the decimal point aligned and append zeros if necessary. 8.125 ÷ 25 = 0.325. Check: 0.325 × 25 = 8.125.'
- heading: Apply in context
  items:
  - prompt: Five identical items cost £15.75 altogether. Find the price of one item in pounds, to two decimal places.
    answer_type: decimal
    answer: '3.15'
    solution: 15.75 ÷ 5 = 3.15. Each item costs £3.15.
    decimal_places: 2
  - prompt: A length of 7.2 m is shared equally into 12 pieces. Find the length of one piece in metres.
    answer_type: decimal
    answer: '0.6'
    solution: '7.2 ÷ 12 = 0.6 m. Check: 0.6 × 12 = 7.2.'
  - prompt: A jug contains 2.52 litres, shared equally between seven containers. How much liquid is in each container in litres?
    answer_type: decimal
    answer: '0.36'
    solution: '2.52 ÷ 7 = 0.36 litres. Check: 0.36 × 7 = 2.52.'
  - prompt: Complete ? ÷ 8 = 0.625. Find the missing number.
    answer_type: decimal
    answer: '5'
    solution: 'Use the inverse: 0.625 × 8 = 5.000 = 5.'
challenge:
  prompt: Four running distances have a mean of 2.825 km. Three distances are 2.45 km, 3.8 km and 1.775 km. Find the missing distance. A fifth run of 4.05 km is added to the set. Find the new mean distance.
  answer_type: multi_part
  parts:
  - label: Missing distance (km)
    answer_type: decimal
    answer: '3.275'
  - label: New mean (km)
    answer_type: decimal
    answer: '3.07'
  solution: |-
    The total of the four runs is 2.825 × 4 = 11.300 km.
    The three known runs total 2.450 + 3.800 + 1.775 = 8.025 km.
    The missing distance is 11.300 − 8.025 = 3.275 km.
    After adding the fifth run, the total is 11.30 + 4.05 = 15.35 km.
    Divide by five: 15.35 ÷ 5 = 3.07 km.
related:
- kind: Prerequisite
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Identify and exchange units, tenths and hundredths.
- kind: Prerequisite
  title: Short and Long Division
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-division
  description: Use written division with integer remainders.
- kind: Next skill
  title: Dividing by Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-by-decimals
  description: Scale a decimal divisor to an integer without changing the quotient.
- kind: Related skill
  title: Identifying Scale Intervals
  skill_id: skill-geometry-and-measures--measures-and-units--reading-scales--identifying-scale-intervals
  description: Divide the difference between marked values by the number of intervals.
- kind: Related skill
  title: Finding Midpoints
  skill_id: skill-algebra--coordinates-and-straight-line-graphs--coordinates-and-midpoints--finding-midpoints
  description: Find the mean of two coordinates.
---
<style>
.dc-model{margin:12px 0;padding:12px;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.dc-scroll{overflow-x:auto;margin:10px 0;padding:3px}
.dc-table{border-collapse:collapse;table-layout:fixed;width:100%;max-width:660px;margin:0 auto;background:white;font-variant-numeric:tabular-nums;color:#23445e;border-radius:6px}
.dc-table th,.dc-table td{border:1px solid #cbdde3;text-align:center;padding:7px 3px;line-height:1.3}
.dc-table thead th{background:#eaf3f2;font-size:.77rem;font-weight:750;color:#365a6b}
.dc-table th.dc-rowlabel{width:84px;text-align:left;font-size:.76rem;background:#edf5f5;padding-left:7px}
.dc-table td{font-size:1.18rem;font-weight:700;height:38px}
.dc-table .dc-point{width:16px;font-size:1.25rem;background:#f5f8fa;color:#075d55;font-weight:800}
.dc-table .dc-active{background:#fff1cb!important;outline:2px solid #c0954b;outline-offset:-2px}
.dc-table .dc-pad{color:#1d6a65;background:#e6f3ee;font-weight:600}
.dc-table .dc-blank{color:#8da7b2}
.dc-table .dc-carry{font-size:.8rem;font-weight:750;color:#1a766c;height:26px}
.dc-table .dc-exchanged{color:#9a5212;background:#fff0d9;font-weight:800}
.dc-table .dc-result-row td,.dc-table .dc-result-row th{border-top:3px solid #244b62;color:#075d55;background:#eff6f4;font-weight:800}
.dc-note{font-size:.88rem;color:#526877;margin:8px 0}
.dc-equation{font-size:1.25rem;color:#075d55;font-weight:750;text-align:center;line-height:1.5;margin:10px 0}
.dc-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.dc-toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:9px 0}
.dc-field{display:flex;flex-direction:column;gap:5px;color:#23445e;font-size:.88rem;font-weight:750;min-width:100px}
.dc-field input,.dc-field select{font:inherit;padding:9px;border:1px solid #a6bdc6;background:white;color:#23445e;border-radius:7px;box-sizing:border-box;min-width:0;width:140px;max-width:100%}
.dc-field input[aria-invalid=true]{border-color:#ac761c;background:#fff4e0}
.dc-btn{background:#087c73;border:1px solid #087c73;color:white;border-radius:8px;min-height:43px;padding:9px 13px;font-weight:750;cursor:pointer}
.dc-btn.secondary{background:white;color:#23445e;border-color:#9ab7bf}
.dc-btn:disabled{opacity:.55;cursor:not-allowed}
.dc-btn:focus-visible,.dc-field input:focus-visible,.dc-field select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.dc-panel{margin:12px 0;padding:12px;background:white;border:1px solid #cbdbde;border-radius:10px}
.dc-panel[hidden],.dc-step[hidden],.dc-field[hidden],.dc-btn[hidden]{display:none!important}
.dc-feedback{min-height:1.4em;font-weight:700;color:#526877;margin:8px 0}
.dc-feedback[data-outcome=correct]{color:#075d55}.dc-feedback[data-outcome=retry]{color:#855617}
.dc-step{border-top:1px solid #cadce0;padding-top:10px;margin-top:12px}
.dc-column-prompt{font-weight:750;color:#23445e;font-size:1.06rem;line-height:1.5}
.dc-short input{width:82px;text-align:center;font-size:1.12rem}
.dc-legend{display:flex;flex-wrap:wrap;gap:9px;color:#526877;font-size:.85rem;margin:7px 0}
.dc-legend i{width:13px;height:13px;display:inline-block;border:1px solid #90a8b2;border-radius:3px;margin-right:5px;vertical-align:middle}
.dc-legend .pad{background:#e6f3ee}.dc-legend .exchange{background:#fff0d9}.dc-legend .active{background:#fff1cb;border-color:#c0954b}
@media(max-width:420px){.dc-panel,.dc-explorer{padding:9px}.dc-table th.dc-rowlabel{width:69px}.dc-table td{font-size:1.03rem;padding:5px 2px}}


.dd-table{border-collapse:collapse;table-layout:fixed;width:100%;max-width:820px;margin:0 auto;background:white;color:#23445e;font-variant-numeric:tabular-nums}
.dd-table th,.dd-table td{border:1px solid #cbdde3;text-align:center;padding:7px 4px;line-height:1.3}
.dd-table thead th{background:#eaf3f2;color:#365a6b;font-size:.76rem}
.dd-table .dd-label{width:91px;background:#edf5f5;font-size:.76rem;text-align:left;padding-left:7px}
.dd-table td{height:37px;font-size:1.13rem;font-weight:700}
.dd-table .dd-dot{width:16px;background:#f5f8fa;color:#075d55}
.dd-table .dd-active{background:#fff1cb!important;outline:2px solid #c0954b;outline-offset:-2px}
.dd-table .dd-pad{background:#e6f3ee;color:#1d6a65}
.dd-table .dd-carry{font-size:.85rem;color:#1a766c;height:27px}
.dd-table .dd-quotient td,.dd-table .dd-quotient th{background:#eff6f4;color:#075d55;border-bottom:3px solid #244b62;font-weight:800}
.dd-table .dd-divisor{font-size:1rem;border-right:3px solid #244b62;text-align:right;padding-right:9px}
.dd-share-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:10px 0;max-width:620px}
.dd-share-card{background:white;border:1px solid #cbdde3;border-radius:8px;padding:8px;text-align:center;color:#23445e;font-weight:750;font-size:.87rem}
.dd-one{display:flex;align-items:center;justify-content:center;background:#e3edf8;border:1px solid #426ba4;border-radius:4px;margin:6px auto;width:42px;height:31px}
.dd-tenths{display:flex;justify-content:center;gap:3px;flex-wrap:wrap;margin:6px 0}
.dd-tenth{display:flex;align-items:center;justify-content:center;background:#d9eee8;border:1px solid #137f78;border-radius:3px;min-width:25px;height:25px;font-size:.73rem}
.dd-phase{border-top:1px solid #cadce0;padding-top:12px;margin-top:12px}
.dd-phase[hidden],.dc-toolbar[hidden]{display:none!important}
.dd-phase h4{margin:0 0 7px;color:#23445e;font-size:1rem}
.dd-value{font-size:1.02rem;color:#23445e;font-weight:700;line-height:1.5;margin:8px 0}
.dd-zero{background:#e6f3ee;color:#075d55;border:1px solid #acd5c9;border-radius:8px;padding:9px;margin:9px 0;font-weight:700}
.dd-zero[hidden]{display:none!important}
@media(max-width:420px){.dd-table th.dd-label{width:73px}.dd-table td{font-size:1rem;padding:5px 2px}.dd-share-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>
<div class="knowledge-text">
<h3>Divide a decimal using equal groups</h3>
<p>Imagine sharing 5.2 litres between four identical containers. There are five whole litres and two tenths of a litre. Share one litre with each container, then exchange the leftover litre into ten tenths. There are now twelve tenths to share between four containers.</p>
<div class="dc-model"><div class="dd-share-grid"><div class="dd-share-card">Group 1<div class="dd-one">1</div><div class="dd-tenths"><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span></div>1.3</div><div class="dd-share-card">Group 2<div class="dd-one">1</div><div class="dd-tenths"><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span></div>1.3</div><div class="dd-share-card">Group 3<div class="dd-one">1</div><div class="dd-tenths"><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span></div>1.3</div><div class="dd-share-card">Group 4<div class="dd-one">1</div><div class="dd-tenths"><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span><span class="dd-tenth">0.1</span></div>1.3</div></div><p>Each group receives one whole litre and three tenths of a litre.</p><p class="dc-equation">5.2 ÷ 4 = 1.3</p></div>
<h3>Keep the decimal points aligned in short division</h3>
<p>Work from left to right. Divide each place value, then exchange the remainder into ten times as many units of the next smaller place. Write each quotient digit directly above its place-value column.</p>
<div class="dc-model"><p><strong>Calculate 6.84 ÷ 3.</strong></p><div class="dc-scroll"><table class="dd-table" style="min-width:251px"><thead><tr><th class="dd-label" scope="col">Place value</th><th scope="col">1</th><th class="dd-dot" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th></tr></thead><tbody><tr class="dd-quotient"><th class="dd-label" scope="row">Quotient</th><td class="">2</td><td class="dd-dot">.</td><td class="">2</td><td class="">8</td></tr><tr class=""><th class="dd-label" scope="row">Remainder in</th><td class="dd-carry"></td><td class="dd-dot"></td><td class="dd-carry"></td><td class="dd-carry">2</td></tr><tr class=""><th class="dd-label dd-divisor" scope="row">÷ 3</th><td class="">6</td><td class="dd-dot">.</td><td class="">8</td><td class="">4</td></tr></tbody></table></div><p class="dc-note">In the hundredths column, the remainder of 2 tenths has been exchanged into 20 hundredths; 20 + 4 = 24 hundredths.</p><p class="dc-equation">6.84 ÷ 3 = 2.28</p></div>
<h3>Continue using placeholder zeros when necessary</h3>
<p>If you reach the end of the dividend and still have a remainder, you may add a zero to the right of the decimal. This does not change the dividend's value. Repeat until the remainder is zero for an exact terminating decimal.</p>
<div class="dc-model"><p><strong>Calculate 7.5 ÷ 4.</strong> We can write 7.5 as 7.500.</p><div class="dc-scroll"><table class="dd-table" style="min-width:299px"><thead><tr><th class="dd-label" scope="col">Place value</th><th scope="col">1</th><th class="dd-dot" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th><th scope="col">0.001</th></tr></thead><tbody><tr class="dd-quotient"><th class="dd-label" scope="row">Quotient</th><td class="">1</td><td class="dd-dot">.</td><td class="">8</td><td class="">7</td><td class="">5</td></tr><tr class=""><th class="dd-label" scope="row">Remainder in</th><td class="dd-carry"></td><td class="dd-dot"></td><td class="dd-carry">3</td><td class="dd-carry">3</td><td class="dd-carry">2</td></tr><tr class=""><th class="dd-label dd-divisor" scope="row">÷ 4</th><td class="">7</td><td class="dd-dot">.</td><td class="">5</td><td class="dd-pad">0</td><td class="dd-pad">0</td></tr></tbody></table></div><div class="dc-legend"><span><i class="pad"></i>Extra placeholder zero</span></div><p class="dc-equation">7.500 ÷ 4 = 1.875</p><p>Some divisions have recurring decimal answers rather than terminating answers. For example, 1 ÷ 3 produces repeating threes. Do not claim an exact terminating answer if the remainder never becomes zero.</p></div>
<h3>Use zero digits in the quotient</h3>
<div class="dc-model"><p><strong>Calculate 0.36 ÷ 8.</strong></p><div class="dc-scroll"><table class="dd-table" style="min-width:299px"><thead><tr><th class="dd-label" scope="col">Place value</th><th scope="col">1</th><th class="dd-dot" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th><th scope="col">0.001</th></tr></thead><tbody><tr class="dd-quotient"><th class="dd-label" scope="row">Quotient</th><td class="">0</td><td class="dd-dot">.</td><td class="">0</td><td class="">4</td><td class="">5</td></tr><tr class=""><th class="dd-label" scope="row">Remainder in</th><td class="dd-carry"></td><td class="dd-dot"></td><td class="dd-carry"></td><td class="dd-carry">3</td><td class="dd-carry">4</td></tr><tr class=""><th class="dd-label dd-divisor" scope="row">÷ 8</th><td class="">0</td><td class="dd-dot">.</td><td class="">3</td><td class="">6</td><td class="dd-pad">0</td></tr></tbody></table></div><p class="dc-equation">0.360 ÷ 8 = 0.045</p><p>There are zero ones and zero tenths in the answer. Both zeros are important for the correct place value.</p></div>
<h3>Check your answer</h3>
<p>Use multiplication to check a division: 1.875 × 4 = 7.5. You can also estimate first to check the size of the answer. Dividing a positive number by an integer greater than one makes the result smaller.</p>
<h3>Explore written decimal division</h3>
<p>Enter a non-negative dividend up to 999.999 and a positive integer divisor from 1 to 99. Choose a division that has a terminating decimal answer; the activity will guide you through short division, including extra zeros when there is a remainder.</p>
<div class="dc-explorer" id="dd-explorer">
<form class="dc-toolbar" id="dd-start-form" novalidate><label class="dc-field" for="dd-a">Dividend<input id="dd-a" type="text" inputmode="decimal" maxlength="7" value="7.5" autocomplete="off"></label><label class="dc-field" for="dd-b">Integer divisor<input id="dd-b" type="text" inputmode="numeric" maxlength="2" value="4" autocomplete="off"></label><button class="dc-btn" type="submit">Set up calculation</button><button class="dc-btn secondary" type="button" id="dd-example">Try another example</button></form>
<p id="dd-setup-feedback" class="dc-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="dd-panel" hidden>
<p class="dc-equation" id="dd-problem"></p><div id="dd-table"></div>
<div class="dc-legend"><span><i class="pad"></i>Extra placeholder zero</span><span><i class="active"></i>Current column</span></div>
<div id="dd-column-step" class="dd-phase"><h4>Work through the place values</h4><p id="dd-column-prompt" class="dc-column-prompt"></p><p id="dd-combined" class="dd-value"></p>
<div id="dd-zero-prompt" class="dd-zero" hidden><p id="dd-zero-text"></p><button class="dc-btn secondary" type="button" id="dd-zero">Append a zero</button></div>
<form class="dc-toolbar" id="dd-column-form" novalidate><label class="dc-field dc-short" for="dd-digit">Quotient digit<input id="dd-digit" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label><label class="dc-field dc-short" for="dd-remainder">Remainder<input id="dd-remainder" type="text" inputmode="numeric" maxlength="2" autocomplete="off"></label><button class="dc-btn" type="submit">Check column</button></form><p id="dd-column-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div id="dd-final-step" class="dd-phase" hidden><h4>Write the complete quotient</h4><p class="dc-column-prompt">Read the quotient row, including the decimal point and any necessary zeros.</p><form class="dc-toolbar" id="dd-final-form" novalidate><label class="dc-field" for="dd-answer">Quotient<input id="dd-answer" type="text" inputmode="decimal" maxlength="14" autocomplete="off"></label><button class="dc-btn" type="submit">Check answer</button></form><p id="dd-final-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div><p id="dd-result" class="dc-equation" aria-live="polite"></p><p id="dd-inverse" class="dc-note"></p></div>
<button type="button" class="dc-btn secondary" id="dd-reset">Reset calculation</button><noscript><p>The interactive activity requires JavaScript. Use the worked models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> missing a zero in the quotient or stopping when the original digits run out. For example, 0.36 ÷ 8 = 0.045, not 0.45. Keep the decimal points aligned and exchange remaining amounts into smaller place values.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall decimal place value, multiplication facts, and short or long division of integers.</p></div>
</div>
<script>
(function(){
'use strict';
function parseDecimal(raw,maxInt=3,maxFrac=3){
 const s=String(raw).trim(),r=new RegExp('^(?:\\d{1,'+maxInt+'}(?:\\.\\d{1,'+maxFrac+'})?|\\.\\d{1,'+maxFrac+'})$');
 if(!r.test(s))return null;
 const [i,f='']=s.split('.'),integer=String(Number(i||'0')),precision=f.length;
 return {integer,fraction:f,precision,value:Number(integer+f),display:integer+(precision?'.'+f:'')};
}
function readInt(raw,max=3){const s=String(raw).trim();return new RegExp('^\\d{1,'+max+'}$').test(s)?Number(s):null;}
function formatScaled(n,p){const s=String(n).padStart(p+1,'0');return p?s.slice(0,-p)+'.'+s.slice(-p):s;}
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function termination(A,B){
 const den=B*10**A.precision/gcd(A.value,B*10**A.precision);let d=den,two=0,five=0;
 while(d%2===0){two++;d/=2;}while(d%5===0){five++;d/=5;}
 return {terminates:d===1,precision:Math.max(two,five),reducedDen:den};
}
function create(a,b){
 const A=parseDecimal(a),B=readInt(b,2);
 if(!A||B===null||B<1||B>99)throw Error('Enter a non-negative dividend up to 999.999 and a positive integer divisor from 1 to 99. Division by zero is undefined.');
 const t=termination(A,B);
 if(!t.terminates)throw Error('This quotient has a recurring decimal expansion. Choose a division with an exact terminating decimal for this activity.');
 const intWidth=A.integer.length,digits=[...A.integer+A.fraction].map(Number),out=Array(digits.length).fill(null),carry=Array(digits.length).fill(0),remainders=Array(digits.length).fill(null);
 const precision=Math.max(A.precision,t.precision),answer=A.value*10**(precision-A.precision)/B;
 if(!Number.isSafeInteger(answer))throw Error('The exact quotient is outside this activity’s range.');
 return {A,B,intWidth,digits,out,carry,remainders,originalLength:digits.length,precision,answer,index:0,waiting:false,done:false};
}
function place(s,i){
 const k=s.intWidth-i-1;
 return ({2:'hundreds',1:'tens',0:'ones','-1':'tenths','-2':'hundredths','-3':'thousandths','-4':'ten-thousandths','-5':'hundred-thousandths','-6':'millionths','-7':'ten-millionths','-8':'hundred-millionths','-9':'billionths'})[k]||'smaller place';
}
function placeValue(s,i){const k=s.intWidth-i-1;return k>=0?String(10**k):'0.'+'0'.repeat(-k-1)+'1';}
function expected(s){
 if(s.done||s.waiting)return null;
 const i=s.index,combined=s.carry[i]*10+s.digits[i];
 return {combined,digit:Math.floor(combined/s.B),remainder:combined%s.B,carry:s.carry[i],source:s.digits[i],i};
}
function gradeColumn(s,d,r){
 if(s.done)return {status:'retry',message:'The written division is complete.'};
 if(s.waiting)return {status:'retry',message:'Append a zero to continue into the next decimal place.'};
 const e=expected(s),x=readInt(d,1),y=readInt(r,2);
 if(x===null||y===null)return {status:'retry',message:'Enter a quotient digit and a non-negative whole-number remainder.'};
 if(y>=s.B)return {status:'retry',message:'The remainder must be smaller than the divisor.'};
 if(x!==e.digit)return {status:'retry',message:'How many complete groups of '+s.B+' fit into '+e.combined+'? Enter one quotient digit.'};
 if(y!==e.remainder)return {status:'retry',message:'The quotient digit is correct. Subtract '+e.digit+' × '+s.B+' from '+e.combined+' to find the remainder.'};
 return {status:'correct',message:'Correct.'};
}
function advance(s,d,r){
 const g=gradeColumn(s,d,r);if(g.status!=='correct')return g;
 const e=expected(s),i=s.index;s.out[i]=e.digit;s.remainders[i]=e.remainder;s.index++;
 if(s.index<s.digits.length)s.carry[s.index]=e.remainder;
 else if(e.remainder===0)s.done=true;
 else s.waiting=true;
 return g;
}
function appendZero(s){
 if(!s.waiting||s.done)throw Error('No added zero is needed.');
 const rem=s.remainders[s.index-1];
 s.digits.push(0);s.carry.push(rem);s.out.push(null);s.remainders.push(null);s.waiting=false;
 return rem;
}
function gradeFinal(s,raw){
 if(!s.done)return {status:'retry',message:'Complete the written division first.'};
 const v=parseDecimal(raw,3,10);if(!v)return {status:'retry',message:'Enter a valid non-negative decimal or whole number.'};
 const p=Math.max(v.precision,s.precision);
 if(v.value*10**(p-v.precision)!==s.answer*10**(p-s.precision))return {status:'retry',message:'Read the quotient row. Make sure the decimal point and all necessary zero digits are in the correct places.'};
 return {status:'correct',message:'Correct. The remainder is zero and the quotient is exact.'};
}
if(typeof module==='object'&&module.exports)module.exports={parseDecimal,readInt,formatScaled,gcd,termination,create,place,placeValue,expected,gradeColumn,advance,appendZero,gradeFinal};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setup(){
 const root=document.getElementById('dd-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#dd-'+id),a=get('a'),b=get('b'),startForm=get('start-form'),example=get('example'),setupFeedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),tableWrap=get('table'),columnStep=get('column-step'),prompt=get('column-prompt'),combined=get('combined'),zeroPrompt=get('zero-prompt'),zeroText=get('zero-text'),zeroBtn=get('zero'),columnForm=get('column-form'),digit=get('digit'),remainder=get('remainder'),columnFeedback=get('column-feedback'),finalStep=get('final-step'),answer=get('answer'),finalForm=get('final-form'),finalFeedback=get('final-feedback'),result=get('result'),inverse=get('inverse'),reset=get('reset');
 const examples=[['7.5','4'],['6.84','3'],['0.36','8'],['8.125','25'],['5.2','4'],['7','8'],['12.48','6'],['0.006','4'],['4.8','12'],['0','7']];
 let s=null,exampleIndex=0;
 function say(node,message,status=''){node.textContent=message;node.dataset.outcome=status;}
 function makeTable(){
  tableWrap.replaceChildren();const scroll=el('div','dc-scroll'),table=el('table','dd-table'),p=s.digits.length-s.intWidth;table.style.minWidth=(91+s.digits.length*48+(p?16:0))+'px';table.setAttribute('aria-label','Short division place-value table');
  const head=el('thead'),hr=el('tr'),ht=el('th','dd-label','Place value');ht.scope='col';hr.append(ht);
  const isActive=i=>!s.done&&!s.waiting&&i===s.index;
  function point(row,tag,text){const x=el(tag,'dd-dot',text);if(tag==='th')x.scope='col';row.append(x);}
  for(let i=0;i<s.digits.length;i++){
   if(p&&i===s.intWidth)point(hr,'th','.');
   const k=s.intWidth-i-1,label=k>=-3?placeValue(s,i):'10⁻'+['⁰','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'][-k],th=el('th',isActive(i)?'dd-active':'',label);th.scope='col';th.setAttribute('aria-label',place(s,i));hr.append(th);
  }head.append(hr);table.append(head);const body=el('tbody');
  function row(label,fn,rc='',dot=true,divisor=false){
   const tr=el('tr',rc),th=el('th','dd-label'+(divisor?' dd-divisor':''),label);th.scope='row';tr.append(th);
   for(let i=0;i<s.digits.length;i++){if(p&&i===s.intWidth)point(tr,'td',dot?'.':'');const [v,c]=fn(i);tr.append(el('td',((c||'')+(isActive(i)?' dd-active':'')).trim(),v===null||v===undefined?'':v));}
   body.append(tr);
  }
  let leading=true;
  row('Quotient',i=>{const n=s.out[i];if(s.done&&leading&&i<s.intWidth-1&&n===0)return ['', ''];if(n!==null&&n!==0||i>=s.intWidth-1)leading=false;return[n,''];},'dd-quotient');
  row('Remainder in',i=>[s.carry[i]||'','dd-carry'],'',false);
  row('÷ '+s.B,i=>[s.digits[i],i>=s.originalLength?'dd-pad':''],'',true,true);
  row('Remainder out',i=>[s.remainders[i],'dd-carry'],'',false);
  table.append(body);scroll.append(table);tableWrap.append(scroll);
 }
 function clear(){s=null;panel.hidden=true;tableWrap.replaceChildren();columnStep.hidden=false;finalStep.hidden=true;zeroPrompt.hidden=true;columnForm.hidden=false;result.textContent='';inverse.textContent='';say(columnFeedback,'');say(finalFeedback,'');}
 function load(){
  clear();a.removeAttribute('aria-invalid');b.removeAttribute('aria-invalid');
  try{s=create(a.value,b.value);}catch(err){say(setupFeedback,err.message,'retry');if(!parseDecimal(a.value))a.setAttribute('aria-invalid','true');if(!readInt(b.value,2))b.setAttribute('aria-invalid','true');return;}
  say(setupFeedback,'The decimal quotient terminates. Start with the largest place value.','correct');problem.textContent=s.A.display+' ÷ '+s.B;panel.hidden=false;say(columnFeedback,'Work from left to right.');current();
 }
 function current(){
  makeTable();digit.value='';remainder.value='';digit.removeAttribute('aria-invalid');remainder.removeAttribute('aria-invalid');
  if(s.done){columnStep.hidden=true;finalStep.hidden=false;answer.value='';answer.removeAttribute('aria-invalid');say(finalFeedback,'The remainder is zero. Read the complete quotient.');return;}
  columnStep.hidden=false;finalStep.hidden=true;
  if(s.waiting){
   zeroPrompt.hidden=false;columnForm.hidden=true;prompt.textContent='The original digits are complete, but a remainder remains.';combined.textContent='';
   const old=s.remainders[s.index-1];zeroText.textContent='Exchange '+old+' '+place(s,s.index-1)+' into '+(old*10)+' '+place(s,s.index)+'. Add a zero to continue without changing the value of the dividend.';return;
  }
  zeroPrompt.hidden=true;columnForm.hidden=false;const e=expected(s),pv=place(s,e.i);
  prompt.textContent='Current column: '+pv+'. '+e.combined+' ÷ '+s.B+'. Enter the quotient digit and remainder.';
  combined.textContent=e.carry?'Exchange the previous remainder into '+(e.carry*10)+' '+pv+', then add '+e.source+' to make '+e.combined+' '+pv+'.':'There are '+e.source+' '+pv+' to divide.';
 }
 startForm.addEventListener('submit',ev=>{ev.preventDefault();load();});
 for(const x of [a,b])x.addEventListener('input',()=>{clear();say(setupFeedback,'Choose Set up calculation to use the new numbers.');});
 example.addEventListener('click',()=>{exampleIndex=(exampleIndex+1)%examples.length;[a.value,b.value]=examples[exampleIndex];load();});
 reset.addEventListener('click',load);
 zeroBtn.addEventListener('click',()=>{if(!s||!s.waiting)return;appendZero(s);current();say(columnFeedback,'Correct. Adding a zero to the right of the decimal has not changed the dividend.','correct');});
 for(const x of [digit,remainder])x.addEventListener('input',()=>{digit.removeAttribute('aria-invalid');remainder.removeAttribute('aria-invalid');say(columnFeedback,'Check the quotient digit and remainder.');});
 columnForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||s.done||s.waiting)return;const e=expected(s),g=advance(s,digit.value,remainder.value);say(columnFeedback,g.message,g.status);
  if(g.status!=='correct'){digit.setAttribute('aria-invalid','true');remainder.setAttribute('aria-invalid','true');return;}
  current();say(columnFeedback,s.done?'Correct. The remainder is zero.':s.waiting?'Correct. Append a zero to continue.':'Correct. Move to the next smaller place value.','correct');
 });
 answer.addEventListener('input',()=>{result.textContent='';inverse.textContent='';answer.removeAttribute('aria-invalid');say(finalFeedback,'Check the complete quotient.');});
 finalForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||!s.done)return;const g=gradeFinal(s,answer.value);say(finalFeedback,g.message,g.status);result.textContent='';inverse.textContent='';
  if(g.status==='correct'){answer.removeAttribute('aria-invalid');const q=formatScaled(s.answer,s.precision);result.textContent=s.A.display+' ÷ '+s.B+' = '+q;inverse.textContent='Check: '+q+' × '+s.B+' = '+s.A.display+'.';}
  else answer.setAttribute('aria-invalid','true');
 });
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
