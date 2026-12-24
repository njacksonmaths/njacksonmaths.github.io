---
layout: skill
title: Rounding to Powers of Ten
skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-powers-of-ten
objective: Round non-negative whole numbers to the nearest 10, 100, 1,000 or other power of ten using place value and number lines.
hero:
  left: 1,000
  right: 10³
  caption: Round to the nearest multiple of a power of ten.
video_id: ''
video_title: Rounding whole numbers to powers of ten
video_plan:
- 'Identify powers of ten and recall place value: tens, hundreds, thousands, ten thousands and beyond.'
- Use a number line to round 347 to the nearest 10. Identify the two consecutive multiples and the halfway point, then compare distances.
- Model exactly halfway cases, such as 2,450 to the nearest 100. Explain the convention of rounding halfway up for non-negative whole numbers.
- 'Introduce the efficient digit rule: identify the rounding place and look at the next digit to the right. Digits 0–4 round down (or stay unchanged if already exact); digits 5–9 round up.'
- Include carrying, such as 9,962 to the nearest 1,000, and rounding to zero, such as 42 to the nearest 100. Use a few context questions to reinforce units.
examples:
- heading: Round to the nearest 10
  prompt: Round 347 to the nearest 10.
  steps:
  - The consecutive multiples of 10 that bracket 347 are 340 and 350 (the lower multiple can equal the number).
  - The halfway point is 345.
  - 347 is 7 from 340 and 3 from 350.
  - Choose the closer multiple, 350.
  answer: '350'
  note: Look at the units digit, 7. The tens digit increases by 1 and the units digit becomes 0.
- heading: A halfway case
  prompt: Round 2,450 to the nearest 100.
  steps:
  - The consecutive multiples of 100 that bracket 2,450 are 2,400 and 2,500 (the lower multiple can equal the number).
  - The halfway point is 2,450.
  - 2,450 is 50 from 2,400 and 50 from 2,500.
  - The distances are equal, so round to the greater multiple.
  answer: 2,500
  note: The tens digit is 5, so round up to 2,500.
- heading: Round across a place-value boundary
  prompt: Round 9,962 to the nearest 1,000.
  steps:
  - The consecutive multiples of 1,000 that bracket 9,962 are 9,000 and 10,000 (the lower multiple can equal the number).
  - The halfway point is 9,500.
  - 9,962 is 962 from 9,000 and 38 from 10,000.
  - Choose the closer multiple, 10,000.
  answer: 10,000
  note: 'Rounding up from the 9 thousands can carry into the ten-thousands place: 10,000.'
- heading: Round to zero
  prompt: Round 42 to the nearest 100.
  steps:
  - The consecutive multiples of 100 that bracket 42 are 0 and 100 (the lower multiple can equal the number).
  - The halfway point is 50.
  - 42 is 42 from 0 and 58 from 100.
  - Choose the closer multiple, 0.
  answer: '0'
  note: 42 is closer to 0 than to 100, so the rounded value is 0.
diagnostic:
- prompt: What is 73 rounded to the nearest 10?
  options:
  - text: '70'
    correct: true
    feedback: Correct. 73 is closer to 70 than to 80.
  - text: '80'
    correct: false
    feedback: 73 is below the halfway point of 75.
  - text: '73'
    correct: false
    feedback: 73 is not a multiple of 10.
  - text: '100'
    correct: false
    feedback: This is not the closest multiple of 10.
- prompt: What is 8,650 rounded to the nearest 100?
  options:
  - text: 8,000
    correct: false
    feedback: This is not the nearest hundred.
  - text: 8,600
    correct: false
    feedback: 8,650 is exactly halfway, so round to the greater hundred.
  - text: 8,700
    correct: true
    feedback: Correct. The tens digit is 5, so round up.
  - text: 9,000
    correct: false
    feedback: This would round to the nearest thousand, not hundred.
- prompt: What is 9,995 rounded to the nearest 10?
  options:
  - text: 9,990
    correct: false
    feedback: The units digit is 5, so round up.
  - text: 9,900
    correct: false
    feedback: This is not the closest multiple of 10.
  - text: 9,910
    correct: false
    feedback: A carry can move into higher place values.
  - text: 10,000
    correct: true
    feedback: Correct. The next multiple of ten above 9,995 is 10,000.
practice:
- heading: Round to the nearest 10 or 100
  items:
  - prompt: Round 46 to the nearest 10.
    answer_type: integer
    answer: '50'
    solution: 46 lies between 40 and 50. The halfway point is 45. It is 6 from 40 and 4 from 50, so the nearest multiple is 50.
  - prompt: Round 185 to the nearest 10.
    answer_type: integer
    answer: '190'
    solution: 185 is exactly halfway between 180 and 190. Round halfway cases up to 190.
  - prompt: Round 734 to the nearest 100.
    answer_type: integer
    answer: '700'
    solution: 734 lies between 700 and 800. The halfway point is 750. It is 34 from 700 and 66 from 800, so the nearest multiple is 700.
  - prompt: Round 2,950 to the nearest 100.
    answer_type: integer
    answer: '3000'
    solution: 2,950 is exactly halfway between 2,900 and 3,000. Round halfway cases up to 3,000.
- heading: Round to larger powers of ten
  items:
  - prompt: Round 4,238 to the nearest 1,000.
    answer_type: integer
    answer: '4000'
    solution: 4,238 lies between 4,000 and 5,000. The halfway point is 4,500. It is 238 from 4,000 and 762 from 5,000, so the nearest multiple is 4,000.
  - prompt: Round 9,995 to the nearest 100.
    answer_type: integer
    answer: '10000'
    solution: 9,995 lies between 9,900 and 10,000. The halfway point is 9,950. It is 95 from 9,900 and 5 from 10,000, so the nearest multiple is 10,000.
  - prompt: Round 64,782 to the nearest 10,000.
    answer_type: integer
    answer: '60000'
    solution: 64,782 lies between 60,000 and 70,000. The halfway point is 65,000. It is 4,782 from 60,000 and 5,218 from 70,000, so the nearest multiple is 60,000.
  - prompt: Round 950,000 to the nearest 100,000.
    answer_type: integer
    answer: '1000000'
    solution: 950,000 is exactly halfway between 900,000 and 1,000,000. Round halfway cases up to 1,000,000.
- heading: Apply rounding in context
  items:
  - prompt: Round 489 to the nearest 1,000.
    answer_type: integer
    answer: '0'
    solution: 489 lies between 0 and 1,000. The halfway point is 500. It is 489 from 0 and 511 from 1,000, so the nearest multiple is 0.
  - prompt: Round 5,600 to the nearest 100.
    answer_type: integer
    answer: '5600'
    solution: 5,600 is already an exact multiple of 100, so it stays the same.
  - prompt: A town has 38,642 residents. Round its population to the nearest 1,000.
    answer_type: integer
    answer: '39000'
    solution: 38,642 lies between 38,000 and 39,000. The halfway point is 38,500. It is 642 from 38,000 and 358 from 39,000, so the nearest multiple is 39,000.
    unit: residents
  - prompt: A museum recorded 1,452,370 visits. Round this number to the nearest 100,000.
    answer_type: integer
    answer: '1500000'
    solution: 1,452,370 lies between 1,400,000 and 1,500,000. The halfway point is 1,450,000. It is 52,370 from 1,400,000 and 47,630 from 1,500,000, so the nearest multiple is 1,500,000.
    unit: visits
challenge:
  prompt: A whole number rounds to 3,500 when rounded to the nearest 100, and to 4,000 when rounded to the nearest 1,000. Find the smallest and greatest possible whole numbers, and how many whole numbers satisfy both conditions.
  answer_type: multi_part
  parts:
  - label: Smallest possible number
    answer_type: integer
    answer: '3500'
  - label: Greatest possible number
    answer_type: integer
    answer: '3549'
  - label: Number of possibilities
    answer_type: integer
    answer: '50'
  solution: The whole numbers which round to 3,500 to the nearest 100 are 3,450 to 3,549 inclusive. The whole numbers which round to 4,000 to the nearest 1,000 are 3,500 to 4,499 inclusive. The overlap is 3,500 to 3,549 inclusive. There are 3,549 − 3,500 + 1 = 50 whole numbers. The smallest is 3,500 and the greatest is 3,549.
related:
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Identify the value of each digit in a whole number.
- kind: Prerequisite
  title: Comparing and Ordering Integers
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-integers
  description: Compare numbers to decide which multiples lie below and above a value.
- kind: Next skill
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Apply rounding to digits after the decimal point.
- kind: Related skill
  title: Rounding to Significant Figures
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-significant-figures
  description: Round to a given number of significant digits.
- kind: Related skill
  title: Choosing Appropriate Accuracy
  skill_id: skill-number--accuracy-and-estimation--rounding--choosing-appropriate-accuracy
  description: Select suitable precision for a context.
- kind: Related skill
  title: Estimating by Rounding
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-by-rounding
  description: Use rounded numbers to estimate calculation results.
---
<style>
.rt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px;margin:12px 0}
.rt-example,.rt-panel{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.rt-example h4,.rt-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rt-small{font-size:.88rem;color:#526877}
.rt-equation{font-weight:750;font-size:clamp(1.15rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.7;overflow-wrap:anywhere}
.rt-line{padding:6px 0 0;overflow-x:auto;margin:12px 0;border-radius:8px;background:#f7fafb;border:1px solid #d9e4e8}
.rt-axis{position:relative;height:106px;margin:0 52px;min-width:180px}
.rt-track{height:3px;background:#23445e;position:absolute;top:57px;left:0;right:0;border-radius:2px}
.rt-tick{position:absolute;top:49px;width:2px;height:19px;background:#23445e;transform:translateX(-50%)}
.rt-tick.middle{background:#9e730f}
.rt-tick-label{position:absolute;top:72px;color:#23445e;font-weight:700;font-variant-numeric:tabular-nums;font-size:.77rem;white-space:nowrap;transform:translateX(-50%)}
.rt-tick-label.middle{color:#805a0c}
.rt-point{position:absolute;top:50px;width:16px;height:16px;border:2px solid #fff;box-shadow:0 0 0 2px #097a6f;border-radius:50%;background:#097a6f;transform:translateX(-50%);z-index:2}
.rt-marker-label{position:absolute;top:12px;transform:translateX(-50%);padding:3px 7px;border-radius:7px;background:#d5efe9;color:#075d55;font-size:.88rem;font-variant-numeric:tabular-nums;font-weight:750;white-space:nowrap}
.rt-marker-label::after{content:"";position:absolute;left:50%;top:100%;height:14px;border-left:1.5px dashed #097a6f}
.rt-distance-list{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}
.rt-distance{background:#eef4f6;border-radius:7px;color:#23445e;font-weight:650;padding:6px 10px;font-variant-numeric:tabular-nums;font-size:.85rem}
.rt-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.rt-panel{margin-top:10px}.rt-panel[hidden]{display:none!important}
.rt-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.rt-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 145px;color:#23445e}
.rt-field select,.rt-field input{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%;box-sizing:border-box}
.rt-field input[aria-invalid=true]{border:2px solid #a63b25}
.rt-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rt-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rt-choice{min-width:100px;font-size:1.05rem;font-variant-numeric:tabular-nums}
.rt-choice[aria-pressed=true]{background:#d5efe9;color:#075d55;border:2px solid #08786f;padding:7px 12px}
.rt-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.rt-feedback[data-state=correct]{color:#075d55}.rt-feedback[data-state=retry]{color:#a63b25}
.rt-rule{padding:14px;background:#f7fafb;border:1px solid #d9e4e8;border-radius:10px;margin:12px 0}
.rt-digits{display:flex;align-items:flex-end;gap:5px;flex-wrap:wrap;margin:10px 0;font-variant-numeric:tabular-nums}
.rt-digit{border:1px solid #c6d7e1;background:#fff;border-radius:7px;font-size:1.15rem;min-width:2.1em;padding:6px;text-align:center;font-weight:750;color:#233f59}
.rt-digit.target{background:#e1edf5;border-color:#6e9cb8}.rt-digit.check{background:#fff1d5;border-color:#c79b4d}
.rt-digit-key{display:flex;flex-wrap:wrap;gap:12px;color:#526877;font-size:.84rem}.rt-key{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:middle}
.rt-key.target{background:#e1edf5;border:1px solid #6e9cb8}.rt-key.check{background:#fff1d5;border:1px solid #c79b4d}
@media(max-width:480px){.rt-explorer,.rt-panel{padding:10px}.rt-btn{font-size:.87rem}.rt-axis{margin:0 48px;min-width:180px}.rt-tick-label{font-size:.72rem}}
</style>

<div class="knowledge-text">
<h3>What does rounding mean?</h3>
<p>Rounding replaces a number with the closest multiple of a specified place value. For example, rounding to the nearest 100 gives a multiple of 100. The result is an approximation unless the original number is already an exact multiple.</p>
<div class="rt-grid"><div class="rt-example"><h4>Choose the closest ten</h4><p>Round 347 to the nearest 10.</p><div class="rt-line" role="img" aria-label="Number line from 340 to 350; halfway 345; marked number 347."><div class="rt-axis"><div class="rt-track"></div><span class="rt-tick start" style="left:0%"></span><span class="rt-tick-label start" style="left:0%">340</span><span class="rt-tick middle" style="left:50%"></span><span class="rt-tick-label middle" style="left:50%">345</span><span class="rt-tick end" style="left:100%"></span><span class="rt-tick-label end" style="left:100%">350</span><span class="rt-point" style="left:70.00000%"></span><span class="rt-marker-label" style="left:70.00000%">347</span></div></div><div class="rt-distance-list"><span class="rt-distance">7 from 340</span><span class="rt-distance">3 from 350</span></div><p class="rt-equation">347 ≈ 350</p><p>347 lies between 340 and 350. The halfway point is 345. It is 7 from 340 and 3 from 350, so the nearest multiple is 350.</p></div><div class="rt-example"><h4>Exactly halfway</h4><p>Round 2,450 to the nearest 100.</p><div class="rt-line" role="img" aria-label="Number line from 2,400 to 2,500; halfway 2,450; marked number 2,450."><div class="rt-axis"><div class="rt-track"></div><span class="rt-tick start" style="left:0%"></span><span class="rt-tick-label start" style="left:0%">2,400</span><span class="rt-tick middle" style="left:50%"></span><span class="rt-tick-label middle" style="left:50%">2,450</span><span class="rt-tick end" style="left:100%"></span><span class="rt-tick-label end" style="left:100%">2,500</span><span class="rt-point" style="left:50.00000%"></span><span class="rt-marker-label" style="left:50.00000%">2,450</span></div></div><div class="rt-distance-list"><span class="rt-distance">50 from 2,400</span><span class="rt-distance">50 from 2,500</span></div><p class="rt-equation">2,450 ≈ 2,500</p><p>2,450 is exactly halfway between 2,400 and 2,500. Round halfway cases up to 2,500.</p></div></div>
<p>Find the halfway point between the two consecutive multiples. If the number is below halfway, use the lower multiple. If it is above halfway, use the greater multiple. For non-negative whole numbers, a number exactly halfway rounds up to the greater multiple.</p>
<h3>Use the place-value rule</h3>
<div class="rt-rule"><p><strong>Round 6,724 to the nearest 100.</strong></p><div class="rt-digits" aria-label="Digits 6, 7, 2, 4; the hundreds digit 7 is highlighted in blue, the tens digit 2 is highlighted in amber"><span class="rt-digit">6</span><span class="rt-digit target">7</span><span class="rt-digit check">2</span><span class="rt-digit">4</span></div><div class="rt-digit-key"><span><span class="rt-key target"></span>Rounding digit</span><span><span class="rt-key check"></span>Digit immediately to its right</span></div><ol><li>Identify the place you are rounding to (hundreds: 7).</li><li>Look at the digit immediately to its right (tens: 2).</li><li>If it is 0, 1, 2, 3 or 4, keep the rounding digit. If it is 5, 6, 7, 8 or 9, round up, carrying if necessary.</li><li>Replace every digit to the right of the rounding place with zero.</li></ol><p class="rt-equation">6,724 ≈ 6,700</p></div>
<h3>Be careful when the rounded value has a different number of digits</h3>
<div class="rt-grid"><div class="rt-example"><h4>Carry into a new place</h4><p>Round 9,962 to the nearest 1,000.</p><div class="rt-line" role="img" aria-label="Number line from 9,000 to 10,000; halfway 9,500; marked number 9,962."><div class="rt-axis"><div class="rt-track"></div><span class="rt-tick start" style="left:0%"></span><span class="rt-tick-label start" style="left:0%">9,000</span><span class="rt-tick middle" style="left:50%"></span><span class="rt-tick-label middle" style="left:50%">9,500</span><span class="rt-tick end" style="left:100%"></span><span class="rt-tick-label end" style="left:100%">10,000</span><span class="rt-point" style="left:96.20000%"></span><span class="rt-marker-label" style="left:96.20000%">9,962</span></div></div><div class="rt-distance-list"><span class="rt-distance">962 from 9,000</span><span class="rt-distance">38 from 10,000</span></div><p class="rt-equation">9,962 ≈ 10,000</p><p>9,962 lies between 9,000 and 10,000. The halfway point is 9,500. It is 962 from 9,000 and 38 from 10,000, so the nearest multiple is 10,000.</p></div><div class="rt-example"><h4>Round to zero</h4><p>Round 42 to the nearest 100.</p><div class="rt-line" role="img" aria-label="Number line from 0 to 100; halfway 50; marked number 42."><div class="rt-axis"><div class="rt-track"></div><span class="rt-tick start" style="left:0%"></span><span class="rt-tick-label start" style="left:0%">0</span><span class="rt-tick middle" style="left:50%"></span><span class="rt-tick-label middle" style="left:50%">50</span><span class="rt-tick end" style="left:100%"></span><span class="rt-tick-label end" style="left:100%">100</span><span class="rt-point" style="left:42.00000%"></span><span class="rt-marker-label" style="left:42.00000%">42</span></div></div><div class="rt-distance-list"><span class="rt-distance">42 from 0</span><span class="rt-distance">58 from 100</span></div><p class="rt-equation">42 ≈ 0</p><p>42 lies between 0 and 100. The halfway point is 50. It is 42 from 0 and 58 from 100, so the nearest multiple is 0.</p></div></div>
<p>When a number is already a multiple of the requested power of ten, it stays unchanged. For example, 5,600 rounded to the nearest 100 is 5,600.</p>
<h3>Explore rounding on a number line</h3>
<p>Choose one of the twelve examples, or enter your own non-negative whole number. Identify the neighbouring multiples and their midpoint, then choose which multiple is nearest.</p>
<div class="rt-explorer" id="rt-explorer">
 <div class="rt-controls"><label class="rt-field" for="rt-round">Choose an example<select id="rt-round"><option value="0">Example 1</option><option value="1">Example 2</option><option value="2">Example 3</option><option value="3">Example 4</option><option value="4">Example 5</option><option value="5">Example 6</option><option value="6">Example 7</option><option value="7">Example 8</option><option value="8">Example 9</option><option value="9">Example 10</option><option value="10">Example 11</option><option value="11">Example 12</option><option value="custom">Custom example</option></select></label><button class="rt-btn secondary" id="rt-next" type="button">Next example</button><button class="rt-btn secondary" id="rt-reset" type="button">Reset</button></div>
 <details class="rt-panel"><summary><strong>Use your own number</strong></summary><form id="rt-custom-form" novalidate><div class="rt-controls"><label class="rt-field" for="rt-custom-n">Whole number<input id="rt-custom-n" type="text" inputmode="numeric" autocomplete="off" maxlength="13"></label><label class="rt-field" for="rt-custom-p">Round to nearest<select id="rt-custom-p"><option value="10">10</option><option value="100">100</option><option value="1000">1,000</option><option value="10000">10,000</option><option value="100000">100,000</option><option value="1000000">1,000,000</option></select></label><button type="submit" class="rt-btn">Use number</button></div></form><p class="rt-feedback" id="rt-custom-feedback" role="status"></p></details>
 <div class="rt-panel"><h4>1. Identify the multiples and halfway point</h4><p class="rt-equation" id="rt-problem" aria-live="polite"></p><p class="rt-small">Find the greatest multiple no larger than the original number, the next multiple, and the value halfway between them.</p><form id="rt-bounds-form" novalidate><div class="rt-controls"><label class="rt-field" for="rt-lower">Lower multiple<input type="text" id="rt-lower" inputmode="numeric" autocomplete="off" maxlength="13"></label><label class="rt-field" for="rt-upper">Next multiple<input type="text" id="rt-upper" inputmode="numeric" autocomplete="off" maxlength="13"></label><label class="rt-field" for="rt-mid">Halfway point<input type="text" id="rt-mid" inputmode="numeric" autocomplete="off" maxlength="13"></label></div><div class="rt-controls"><button type="submit" class="rt-btn">Check multiples</button><button class="rt-btn secondary" id="rt-bounds-reveal" type="button">Reveal multiples</button></div></form><p class="rt-feedback" id="rt-bounds-feedback" role="status"></p></div>
 <div class="rt-panel" id="rt-answer-panel" hidden><h4>2. Choose the nearest multiple</h4><div id="rt-line"></div><div class="rt-distance-list" id="rt-distances"></div><p>Which multiple should the number round to?</p><div class="rt-controls"><button class="rt-btn secondary rt-choice" id="rt-choose-lower" type="button" aria-pressed="false"></button><button class="rt-btn secondary rt-choice" id="rt-choose-upper" type="button" aria-pressed="false"></button></div><p class="rt-feedback" id="rt-answer-feedback" role="status"></p><div id="rt-result" aria-live="polite"></div></div>
 <noscript><p>The interactive activity requires JavaScript. Follow the static number-line examples above.</p></noscript>
</div>
<div class="warning"><strong>Common mistake:</strong> looking at the wrong digit. When rounding 6,724 to the nearest 100, look at the tens digit (2), not the units digit (4). Replace the tens and units with zero. The answer is 6,700.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall integer place value and comparing and ordering whole numbers.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {n:347,p:10},{n:752,p:10},{n:685,p:10},{n:1200,p:100},
 {n:2450,p:100},{n:6724,p:100},{n:9962,p:1000},{n:7421,p:1000},
 {n:499,p:1000},{n:35678,p:10000},{n:950000,p:100000},{n:3499999,p:1000000}
];
const powers=[10,100,1000,10000,100000,1000000];
const fmt=n=>Number(n).toLocaleString('en-GB');
function model(n,p){
 if(!Number.isSafeInteger(n)||n<0||n>999999999||!powers.includes(p))throw new Error('Choose a non-negative whole number up to 999,999,999 and a listed power of ten.');
 const lower=Math.floor(n/p)*p,upper=lower+p,mid=lower+p/2,offset=n-lower;
 const down=offset,up=upper-n,tie=down===up,result=down<up?lower:upper;
 const k=Math.round(Math.log10(p)),target=Math.floor(n/p)%10,checkDigit=Math.floor(n/(p/10))%10;
 return {n,p,lower,upper,mid,down,up,tie,result,position:offset/p*100,k,target,checkDigit,exact:offset===0};
}
function readInteger(v){const s=String(v).trim();if(!/^(?:\d{1,10}|\d{1,3}(?:,\d{3}){1,3})$/.test(s))return null;const result=Number(s.replace(/,/g,''));return Number.isSafeInteger(result)?result:null;}
function gradeBounds(m,a,b,c){
 const lower=readInteger(a),upper=readInteger(b),mid=readInteger(c);
 if(lower!==m.lower)return {status:'retry',field:'lower',message:'Find the greatest multiple of '+fmt(m.p)+' that is no larger than '+fmt(m.n)+'.'};
 if(upper!==m.upper)return {status:'retry',field:'upper',message:'The next multiple is the lower multiple plus '+fmt(m.p)+'.'};
 if(mid!==m.mid)return {status:'retry',field:'mid',message:'The halfway point lies '+fmt(m.p/2)+' above the lower multiple.'};
 return {status:'correct',message:'Correct. The number lies between these consecutive multiples.'};
}
function explain(m){
 if(m.exact)return fmt(m.n)+' is already a multiple of '+fmt(m.p)+', so it stays unchanged.';
 if(m.tie)return fmt(m.n)+' is exactly halfway between '+fmt(m.lower)+' and '+fmt(m.upper)+'. For non-negative whole numbers, round halfway cases upwards to '+fmt(m.upper)+'.';
 return fmt(m.n)+' is '+fmt(m.down)+' from '+fmt(m.lower)+' and '+fmt(m.up)+' from '+fmt(m.upper)+', so it rounds to '+fmt(m.result)+'.';
}
function gradeRound(m,value){
 const v=readInteger(value);
 return v===m.result?{status:'correct',message:explain(m)}:{status:'retry',message:m.tie?'The number is exactly halfway. Use the greater multiple.':m.exact?'The number is already a multiple of the requested power of ten.': 'Compare the two distances, or use the halfway point to decide which multiple is closer.'};
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function makeLine(m){
 const box=el('div','rt-line');box.setAttribute('role','img');box.setAttribute('aria-label','Number line from '+fmt(m.lower)+' to '+fmt(m.upper)+', midpoint '+fmt(m.mid)+', marked number '+fmt(m.n)+'.');
 const axis=el('div','rt-axis'),track=el('div','rt-track');
 axis.append(track);
 for(const [pos,label,cls] of [[0,m.lower,'start'],[50,m.mid,'middle'],[100,m.upper,'end']]){
  const tick=el('span','rt-tick '+cls);tick.style.left=pos+'%';axis.append(tick);
  const text=el('span','rt-tick-label '+cls,fmt(label));text.style.left=pos+'%';axis.append(text);
 }
 const point=el('span','rt-point');point.style.left=m.position+'%';axis.append(point);
 const marker=el('span','rt-marker-label',fmt(m.n));marker.style.left=m.position+'%';axis.append(marker);
 box.append(axis);
 return box;
}
if(typeof module==='object'&&module.exports)module.exports={rounds,model,readInteger,gradeBounds,gradeRound,explain,makeLine};
if(typeof document==='undefined')return;
function setup(){
 const by=id=>document.getElementById('rt-'+id);
 const round=by('round'),next=by('next'),reset=by('reset'),problem=by('problem'),customN=by('custom-n'),customP=by('custom-p'),customForm=by('custom-form'),customFeedback=by('custom-feedback'),lower=by('lower'),upper=by('upper'),mid=by('mid'),boundsForm=by('bounds-form'),boundsReveal=by('bounds-reveal'),boundsFeedback=by('bounds-feedback'),answerPanel=by('answer-panel'),line=by('line'),distances=by('distances'),lowButton=by('choose-lower'),highButton=by('choose-upper'),answerFeedback=by('answer-feedback'),result=by('result');
 if(!round)return;
 let m;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearAnswer(){
  answerPanel.hidden=true;line.replaceChildren();distances.replaceChildren();result.replaceChildren();say(answerFeedback,'');
  lowButton.setAttribute('aria-pressed','false');highButton.setAttribute('aria-pressed','false');
 }
 function load(n,p){
  m=model(n,p);problem.textContent='Round '+fmt(n)+' to the nearest '+fmt(p)+'.';
  lower.value=upper.value=mid.value='';for(const f of [lower,upper,mid])f.removeAttribute('aria-invalid');say(boundsFeedback,'');clearAnswer();
 }
 function showLine(){
  line.append(makeLine(m));
  distances.append(el('span','rt-distance',fmt(m.down)+' away from '+fmt(m.lower)),el('span','rt-distance',fmt(m.up)+' away from '+fmt(m.upper)));
  lowButton.textContent=fmt(m.lower);highButton.textContent=fmt(m.upper);
  answerPanel.hidden=false;
 }
 function submitBounds(revealed=false){
  clearAnswer();const g=gradeBounds(m,lower.value,upper.value,mid.value);
  for(const f of [lower,upper,mid])f.removeAttribute('aria-invalid');
  say(boundsFeedback,revealed?'Multiples and halfway point revealed.':g.message,revealed?'':g.status);
  if(g.status!=='correct'){({lower,upper,mid})[g.field].setAttribute('aria-invalid','true');return;}
  showLine();
 }
 function choose(value,button){
  lowButton.setAttribute('aria-pressed',String(lowButton===button));highButton.setAttribute('aria-pressed',String(highButton===button));
  const g=gradeRound(m,value);say(answerFeedback,g.message,g.status);result.replaceChildren();
  if(g.status==='correct'){
   result.append(el('p','rt-equation',fmt(m.n)+' ≈ '+fmt(m.result)),el('p','rt-small',m.exact?'The number was already an exact multiple.':'The rounding digit is '+m.target+'; the digit immediately to its right is '+m.checkDigit+'. '+(m.checkDigit>=5?'Round up to the greater multiple.':'Keep the rounding digit and replace all lower-place digits by zero.')));
  }
 }
 function preset(){const r=rounds[Number(round.value)]||rounds[0];customN.value=String(r.n);customP.value=String(r.p);say(customFeedback,'');load(r.n,r.p);}
 customForm.addEventListener('submit',event=>{event.preventDefault();const n=readInteger(customN.value),p=Number(customP.value);try{if(n===null)throw new Error('Enter a whole number up to 999,999,999.');load(n,p);round.value='custom';say(customFeedback,'Custom example loaded.');}catch(e){say(customFeedback,e.message,'retry');}});
 for(const f of [lower,upper,mid])f.addEventListener('input',()=>{f.removeAttribute('aria-invalid');clearAnswer();say(boundsFeedback,'');});
 boundsForm.addEventListener('submit',event=>{event.preventDefault();submitBounds();});
 boundsReveal.addEventListener('click',()=>{lower.value=String(m.lower);upper.value=String(m.upper);mid.value=String(m.mid);submitBounds(true);});
 lowButton.addEventListener('click',()=>choose(m.lower,lowButton));highButton.addEventListener('click',()=>choose(m.upper,highButton));
 round.addEventListener('change',()=>{if(round.value==='custom'){say(customFeedback,'Enter a whole number and choose a place value below.');return;}preset();});
 next.addEventListener('click',()=>{round.value=round.value==='custom'?'0':String((Number(round.value)+1)%rounds.length);preset();});
 reset.addEventListener('click',()=>{load(m.n,m.p);say(customFeedback,'');});preset();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
