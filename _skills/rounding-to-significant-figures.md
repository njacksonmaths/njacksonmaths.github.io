---
layout: skill
title: Rounding to Significant Figures
skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-significant-figures
objective: Round positive whole numbers and decimals to a specified number of significant figures by counting from the first non-zero digit and using the next digit to decide whether to round up.
hero:
  left: '0.0067'
  right: '0.00670'
  caption: Same value; two and three significant figures.
video_id: ''
video_title: Rounding to significant figures
video_plan:
- Compare significant figures with decimal places. Identify the first non-zero digit in 4,682, 0.04783 and 0.005064.
- Model rounding 4,682 to one significant figure using a number line. Keep its place value when replacing following digits with zeros.
- Round 0.04783 to two significant figures. Ignore leading zeros, but count any zeros after the first non-zero digit.
- Show that 3.047 rounded to three significant figures is 3.05. The zero between significant digits must be counted.
- Model carrying across a power of ten, such as 9.995 to three significant figures = 10.0, and 0.09996 to three significant figures = 0.100. Check the number of significant digits after carrying.
- Explain trailing zeros in decimal answers and the convention that an integer such as 7,400 is an acceptable ordinary-number answer when rounded to two significant figures.
examples:
- heading: Round a whole number
  prompt: Round 4682 to 1 significant figure.
  steps:
  - Identify the first non-zero digit (4).
  - Count 1 significant figure beginning with that digit. The last digit to retain is 4.
  - The deciding digit immediately to its right is 6. Round up, carrying if needed.
  - The adjacent values at the rounding place are 4000 and 5000. The halfway point is 4500.
  - 'Write the answer to 1 significant figure: 5000.'
  answer: '5000'
  note: 'Keep the original place value: 4,682 rounds to 5,000, not 5.'
- heading: Ignore leading zeros
  prompt: Round 0.04783 to 2 significant figures.
  steps:
  - Identify the first non-zero digit (4).
  - Count 2 significant figures beginning with that digit. The last digit to retain is 7.
  - The deciding digit immediately to its right is 8. Round up, carrying if needed.
  - The adjacent values at the rounding place are 0.047 and 0.048. The halfway point is 0.0475.
  - 'Write the answer to 2 significant figures: 0.048.'
  answer: '0.048'
  note: The first significant digit is 4, the second is 7 and the deciding digit is 8.
- heading: Count zeros inside significant digits
  prompt: Round 3.047 to 3 significant figures.
  steps:
  - Identify the first non-zero digit (3).
  - Count 3 significant figures beginning with that digit. The last digit to retain is 4.
  - The deciding digit immediately to its right is 7. Round up, carrying if needed.
  - The adjacent values at the rounding place are 3.04 and 3.05. The halfway point is 3.045.
  - 'Write the answer to 3 significant figures: 3.05.'
  answer: '3.05'
  note: The 0 between 3 and 4 counts, so the third significant digit is 4.
- heading: Carry and retain the correct precision
  prompt: Round 9.995 to 3 significant figures.
  steps:
  - Identify the first non-zero digit (9).
  - Count 3 significant figures beginning with that digit. The last digit to retain is 9.
  - The deciding digit immediately to its right is 5. Round up, carrying if needed.
  - The adjacent values at the rounding place are 9.99 and 10.00. The halfway point is 9.995.
  - 'Write the answer to 3 significant figures: 10.0.'
  answer: '10.0'
  note: 'The answer is 10.0: the digits 1, 0 and 0 show three significant figures. 10.00 would show four.'
diagnostic:
- prompt: Which digit is the first significant digit in 0.00308?
  options:
  - text: '0'
    correct: false
    feedback: Leading zeros only locate the decimal point.
  - text: '3'
    correct: true
    feedback: Correct. Start at the first non-zero digit.
  - text: '8'
    correct: false
    feedback: The 3 appears before the 8.
  - text: The decimal point
    correct: false
    feedback: A decimal point is not a digit.
- prompt: What is 7496 rounded to 2 significant figures?
  options:
  - text: '7400'
    correct: false
    feedback: The third significant digit is 9, so round up.
  - text: '750'
    correct: false
    feedback: This changes the place value by a factor of ten.
  - text: '7500'
    correct: true
    feedback: Correct. Keep the hundreds place and round up.
  - text: '7490'
    correct: false
    feedback: This retains three significant figures.
- prompt: Which answer correctly shows 0.09996 rounded to 3 significant figures?
  options:
  - text: '0.1'
    correct: false
    feedback: The value is right, but this only shows one significant figure.
  - text: '0.10'
    correct: false
    feedback: This only shows two significant figures.
  - text: '0.1000'
    correct: false
    feedback: This shows four significant figures.
  - text: '0.100'
    correct: true
    feedback: Correct. After carrying, the digits 1, 0 and 0 show three significant figures.
practice:
- heading: Round whole numbers
  items:
  - prompt: Round 6378 to 1 significant figure.
    answer_type: rounded
    answer: '6000'
    significant_figures: 1
    input_hint: Write the answer to 1 significant figure.
    solution: The deciding digit is 3. 6378 lies between 6000 and 7000, and is closer to 6000. Write 6000 to 1 significant figure.
  - prompt: Round 5841 to 2 significant figures.
    answer_type: rounded
    answer: '5800'
    significant_figures: 2
    input_hint: Write the answer to 2 significant figures.
    solution: The deciding digit is 4. 5841 lies between 5800 and 5900, and is closer to 5800. Write 5800 to 2 significant figures.
  - prompt: Round 48950 to 3 significant figures.
    answer_type: rounded
    answer: '49000'
    significant_figures: 3
    input_hint: Write the answer to 3 significant figures.
    solution: The deciding digit is 5. 48950 is exactly halfway between 48900 and 49000, so round up to 49000.
  - prompt: Round 1560 to 1 significant figure.
    answer_type: rounded
    answer: '2000'
    significant_figures: 1
    input_hint: Write the answer to 1 significant figure.
    solution: The deciding digit is 5. 1560 lies between 1000 and 2000, and is closer to 2000. Write 2000 to 1 significant figure.
- heading: Round small decimal numbers
  items:
  - prompt: Round 0.006734 to 2 significant figures.
    answer_type: rounded
    answer: '0.0067'
    significant_figures: 2
    input_hint: Write the answer to 2 significant figures.
    solution: The deciding digit is 3. 0.006734 lies between 0.0067 and 0.0068, and is closer to 0.0067. Write 0.0067 to 2 significant figures.
  - prompt: Round 0.00985 to 2 significant figures.
    answer_type: rounded
    answer: '0.0099'
    significant_figures: 2
    input_hint: Write the answer to 2 significant figures.
    solution: The deciding digit is 5. 0.00985 is exactly halfway between 0.0098 and 0.0099, so round up to 0.0099.
  - prompt: Round 0.04008 to 3 significant figures.
    answer_type: rounded
    answer: '0.0401'
    significant_figures: 3
    input_hint: Write the answer to 3 significant figures.
    solution: The deciding digit is 8. 0.04008 lies between 0.0400 and 0.0401, and is closer to 0.0401. Write 0.0401 to 3 significant figures.
  - prompt: Round 0.0073568 to 4 significant figures.
    answer_type: rounded
    answer: '0.007357'
    significant_figures: 4
    input_hint: Write the answer to 4 significant figures.
    solution: The deciding digit is 8. 0.0073568 lies between 0.007356 and 0.007357, and is closer to 0.007357. Write 0.007357 to 4 significant figures.
- heading: Carrying, precision and context
  items:
  - prompt: Round 2.996 to 3 significant figures.
    answer_type: rounded
    answer: '3.00'
    significant_figures: 3
    input_hint: Write the answer to 3 significant figures.
    solution: The deciding digit is 6. 2.996 lies between 2.99 and 3.00, and is closer to 3.00. Write 3.00 to 3 significant figures.
  - prompt: Round 0.09996 to 3 significant figures.
    answer_type: rounded
    answer: '0.100'
    significant_figures: 3
    input_hint: Write the answer to 3 significant figures.
    solution: The deciding digit is 6. 0.09996 lies between 0.0999 and 0.1000, and is closer to 0.100. Write 0.100 to 3 significant figures.
  - prompt: Round 1.5 to 3 significant figures.
    answer_type: rounded
    answer: '1.50'
    significant_figures: 3
    input_hint: Write the answer to 3 significant figures.
    solution: 1.5 already has the required numerical value. Count from the first non-zero digit and write 1.50 to show 3 significant figures.
  - prompt: A city has 1467825 residents. Round this population to 3 significant figures.
    answer_type: rounded
    answer: '1470000'
    significant_figures: 3
    input_hint: Write the answer to 3 significant figures.
    solution: The deciding digit is 7. 1467825 lies between 1460000 and 1470000, and is closer to 1470000. Write 1470000 to 3 significant figures.
    unit: residents
challenge:
  prompt: A positive number written to exactly six decimal places rounds to 0.0100 to 3 significant figures. Find the smallest and greatest possible numbers (write both to six decimal places), and the number of possible values.
  answer_type: multi_part
  parts:
  - label: Smallest possible number
    answer_type: rounded
    answer: '0.009995'
    decimal_places: 6
  - label: Greatest possible number
    answer_type: rounded
    answer: '0.010049'
    decimal_places: 6
  - label: Number of possible values
    answer_type: integer
    answer: '55'
  solution: Just below 0.0100, the first significant digit is in the thousandths place (for example 0.009995). The third is in the hundred-thousandths place, so 0.009995 is exactly halfway between 0.00999 and 0.01000 and rounds up to 0.0100. The previous six-decimal-place number, 0.009994, rounds to 0.00999. From 0.0100 upwards, the first significant digit is in the hundredths place, and the third is in the ten-thousandths place. The last six-decimal-place number rounding to 0.0100 is 0.010049; 0.010050 is exactly halfway to 0.0101 and rounds up. The integers counting millionths run from 9995 to 10049, so there are 10049 − 9995 + 1 = 55 possible values.
related:
- kind: Prerequisite
  title: Rounding to Powers of Ten
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-powers-of-ten
  description: Round whole numbers to a named place value.
- kind: Prerequisite
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Round to a specified number of digits after the point.
- kind: Next skill
  title: Choosing Appropriate Accuracy
  skill_id: skill-number--accuracy-and-estimation--rounding--choosing-appropriate-accuracy
  description: Choose suitable precision for a problem or measurement.
- kind: Related skill
  title: Estimating by Rounding
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-by-rounding
  description: Round operands to estimate a calculation.
- kind: Related skill
  title: Understanding Rounding Intervals
  skill_id: skill-number--accuracy-and-estimation--error-intervals--understanding-rounding-intervals
  description: Find values which give the same rounded number.
---
<style>
.rsf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr));gap:12px;margin:12px 0}
.rsf-example,.rsf-panel{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.rsf-example h4,.rsf-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rsf-small{font-size:.88rem;color:#526877}
.rsf-equation{font-weight:750;font-size:clamp(1.15rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.7;overflow-wrap:anywhere}
.rsf-line{padding:6px 0 0;overflow-x:auto;margin:12px 0;border-radius:8px;background:#f7fafb;border:1px solid #d9e4e8}
.rsf-axis{position:relative;height:106px;margin:0 43px;min-width:180px}
.rsf-track{height:3px;background:#23445e;position:absolute;top:57px;left:0;right:0;border-radius:2px}
.rsf-tick{position:absolute;top:49px;width:2px;height:19px;background:#23445e;transform:translateX(-50%)}
.rsf-tick.middle{background:#9e730f}
.rsf-tick-label{position:absolute;top:72px;color:#23445e;font-weight:700;font-variant-numeric:tabular-nums;font-size:.77rem;white-space:nowrap;transform:translateX(-50%)}
.rsf-tick-label.middle{color:#805a0c}
.rsf-point{position:absolute;top:50px;width:16px;height:16px;border:2px solid #fff;box-shadow:0 0 0 2px #097a6f;border-radius:50%;background:#097a6f;transform:translateX(-50%);z-index:2}
.rsf-marker-label{position:absolute;top:12px;transform:translateX(-50%);padding:3px 7px;border-radius:7px;background:#d5efe9;color:#075d55;font-size:.88rem;font-variant-numeric:tabular-nums;font-weight:750;white-space:nowrap}
.rsf-marker-label::after{content:"";position:absolute;left:50%;top:100%;height:14px;border-left:1.5px dashed #097a6f}
.rsf-distance-list{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}
.rsf-distance{background:#eef4f6;border-radius:7px;color:#23445e;font-weight:650;padding:6px 10px;font-variant-numeric:tabular-nums;font-size:.85rem}
.rsf-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.rsf-panel{margin-top:10px}.rsf-panel[hidden]{display:none!important}
.rsf-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.rsf-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 145px;color:#23445e}
.rsf-field select,.rsf-field input{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%;box-sizing:border-box}
.rsf-field input[aria-invalid=true]{border:2px solid #a63b25}
.rsf-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rsf-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rsf-choice{min-width:100px;font-size:1.05rem;font-variant-numeric:tabular-nums}
.rsf-choice[aria-pressed=true]{background:#d5efe9;color:#075d55;border:2px solid #08786f;padding:7px 12px}
.rsf-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.rsf-feedback[data-state=correct]{color:#075d55}.rsf-feedback[data-state=retry]{color:#a63b25}
.rsf-rule{padding:14px;background:#f7fafb;border:1px solid #d9e4e8;border-radius:10px;margin:12px 0}
.rsf-digits{display:flex;align-items:flex-end;gap:5px;flex-wrap:wrap;margin:10px 0;font-variant-numeric:tabular-nums}
.rsf-digit{border:1px solid #c6d7e1;background:#fff;border-radius:7px;font-size:1.15rem;min-width:2.1em;padding:6px;text-align:center;font-weight:750;color:#233f59}
.rsf-digit.target{background:#e1edf5;border-color:#6e9cb8}.rsf-digit.check{background:#fff1d5;border-color:#c79b4d}
.rsf-digit-key{display:flex;flex-wrap:wrap;gap:12px;color:#526877;font-size:.84rem}.rsf-key{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:middle}
.rsf-key.target{background:#e1edf5;border:1px solid #6e9cb8}.rsf-key.check{background:#fff1d5;border:1px solid #c79b4d}
@media(max-width:480px){.rsf-explorer,.rsf-panel{padding:10px}.rsf-btn{font-size:.87rem}.rsf-axis{margin:0 40px;min-width:180px}.rsf-tick-label{font-size:.72rem}}
.rsf-decimal-point{font-weight:800;color:#23445e;font-size:1.25rem;align-self:center}
.rsf-feedback[data-state=form]{color:#875417}

.rsf-click-digit{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:3em;min-height:52px;padding:5px;cursor:pointer;font:inherit;flex-shrink:0}
.rsf-click-digit:disabled{cursor:default;opacity:1}
.rsf-click-digit.first{box-shadow:inset 0 -3px #08786f;border-color:#168578}
.rsf-click-digit.padded{border-style:dashed}
.rsf-digit-value{font-size:1.2rem;font-weight:750}
.rsf-digit-caption{font-size:.6rem;font-weight:750;color:#23445e;min-height:1em;line-height:1;white-space:nowrap}
.rsf-key.first{background:white;border:1px solid #168578;box-shadow:inset 0 -3px #08786f}
.rsf-note{background:#f7fafb;border:1px solid #d9e4e8;border-radius:8px;padding:12px;margin:12px 0}
</style>

<div class="knowledge-text">
<h3>Significant figures begin at the first non-zero digit</h3>
<p>Unlike decimal places, significant figures are counted from the first non-zero digit, whether it is before or after the decimal point. Leading zeros are never significant. Zeros between significant digits count, and trailing zeros after a decimal point can show the intended precision.</p>
<div class="rsf-grid"><div class="rsf-example"><h4>Round a whole number</h4><p>Round 4682 to 1 significant figure.</p><div class="rsf-digits" role="img" aria-label="First significant digit 4, rounding digit 4, deciding digit 6."><span class="rsf-digit rsf-click-digit first target"><span class="rsf-digit-value">4</span><span class="rsf-digit-caption">First · Round</span></span><span class="rsf-digit rsf-click-digit check"><span class="rsf-digit-value">6</span><span class="rsf-digit-caption">Decide</span></span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">8</span><span class="rsf-digit-caption"></span></span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">2</span><span class="rsf-digit-caption"></span></span></div><div class="rsf-line" role="img" aria-label="Number line from 4000 to 5000; halfway 4500; marked number 4682."><div class="rsf-axis"><div class="rsf-track"></div><span class="rsf-tick start" style="left:0%"></span><span class="rsf-tick-label start" style="left:0%">4000</span><span class="rsf-tick middle" style="left:50%"></span><span class="rsf-tick-label middle" style="left:50%">4500</span><span class="rsf-tick end" style="left:100%"></span><span class="rsf-tick-label end" style="left:100%">5000</span><span class="rsf-point" style="left:68.20000%"></span><span class="rsf-marker-label" style="left:68.20000%">4682</span></div></div><p class="rsf-equation">4682 ≈ 5000</p><p>The deciding digit is 6. 4682 lies between 4000 and 5000, and is closer to 5000. Write 5000 to 1 significant figure.</p></div><div class="rsf-example"><h4>Round a small decimal</h4><p>Round 0.04783 to 2 significant figures.</p><div class="rsf-digits" role="img" aria-label="First significant digit 4, rounding digit 7, deciding digit 8."><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">0</span><span class="rsf-digit-caption"></span></span><span class="rsf-decimal-point">.</span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">0</span><span class="rsf-digit-caption"></span></span><span class="rsf-digit rsf-click-digit first"><span class="rsf-digit-value">4</span><span class="rsf-digit-caption">First</span></span><span class="rsf-digit rsf-click-digit target"><span class="rsf-digit-value">7</span><span class="rsf-digit-caption">Round</span></span><span class="rsf-digit rsf-click-digit check"><span class="rsf-digit-value">8</span><span class="rsf-digit-caption">Decide</span></span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">3</span><span class="rsf-digit-caption"></span></span></div><div class="rsf-line" role="img" aria-label="Number line from 0.047 to 0.048; halfway 0.0475; marked number 0.04783."><div class="rsf-axis"><div class="rsf-track"></div><span class="rsf-tick start" style="left:0%"></span><span class="rsf-tick-label start" style="left:0%">0.047</span><span class="rsf-tick middle" style="left:50%"></span><span class="rsf-tick-label middle" style="left:50%">0.0475</span><span class="rsf-tick end" style="left:100%"></span><span class="rsf-tick-label end" style="left:100%">0.048</span><span class="rsf-point" style="left:83.00000%"></span><span class="rsf-marker-label" style="left:83.00000%">0.04783</span></div></div><p class="rsf-equation">0.04783 ≈ 0.048</p><p>The deciding digit is 8. 0.04783 lies between 0.047 and 0.048, and is closer to 0.048. Write 0.048 to 2 significant figures.</p></div></div>
<h3>Find the rounding digit, then the deciding digit</h3>
<div class="rsf-rule"><p><strong>Round 3.047 to 3 significant figures.</strong></p><div class="rsf-digits" role="img" aria-label="First significant digit 3, rounding digit 4, deciding digit 7."><span class="rsf-digit rsf-click-digit first"><span class="rsf-digit-value">3</span><span class="rsf-digit-caption">First</span></span><span class="rsf-decimal-point">.</span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">0</span><span class="rsf-digit-caption"></span></span><span class="rsf-digit rsf-click-digit target"><span class="rsf-digit-value">4</span><span class="rsf-digit-caption">Round</span></span><span class="rsf-digit rsf-click-digit check"><span class="rsf-digit-value">7</span><span class="rsf-digit-caption">Decide</span></span></div><div class="rsf-digit-key"><span><span class="rsf-key first"></span>First significant digit</span><span><span class="rsf-key target"></span>Last digit to retain</span><span><span class="rsf-key check"></span>Deciding digit</span></div><ol><li>Start at the first non-zero digit (3).</li><li>Count three significant digits, including the zero: 3, 0, 4.</li><li>Inspect the next digit (7). If it is 0, 1, 2, 3 or 4, keep the rounding digit; if it is 5, 6, 7, 8 or 9, round up, carrying if needed.</li><li>Preserve the place value of the retained digits. Remove unnecessary decimal digits or replace discarded whole-number digits with zeros as required.</li></ol><p class="rsf-equation">3.047 ≈ 3.05</p></div>
<h3>Zeros and carrying</h3>
<div class="rsf-grid"><div class="rsf-example"><h4>Carry into the whole-number part</h4><p>Round 9.995 to 3 significant figures.</p><div class="rsf-digits" role="img" aria-label="First significant digit 9, rounding digit 9, deciding digit 5."><span class="rsf-digit rsf-click-digit first"><span class="rsf-digit-value">9</span><span class="rsf-digit-caption">First</span></span><span class="rsf-decimal-point">.</span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">9</span><span class="rsf-digit-caption"></span></span><span class="rsf-digit rsf-click-digit target"><span class="rsf-digit-value">9</span><span class="rsf-digit-caption">Round</span></span><span class="rsf-digit rsf-click-digit check"><span class="rsf-digit-value">5</span><span class="rsf-digit-caption">Decide</span></span></div><div class="rsf-line" role="img" aria-label="Number line from 9.99 to 10.00; halfway 9.995; marked number 9.995."><div class="rsf-axis"><div class="rsf-track"></div><span class="rsf-tick start" style="left:0%"></span><span class="rsf-tick-label start" style="left:0%">9.99</span><span class="rsf-tick middle" style="left:50%"></span><span class="rsf-tick-label middle" style="left:50%">9.995</span><span class="rsf-tick end" style="left:100%"></span><span class="rsf-tick-label end" style="left:100%">10.00</span><span class="rsf-point" style="left:50.00000%"></span><span class="rsf-marker-label" style="left:50.00000%">9.995</span></div></div><p class="rsf-equation">9.995 ≈ 10.0</p><p>The deciding digit is 5. 9.995 is exactly halfway between 9.99 and 10.00, so round up to 10.0.</p></div><div class="rsf-example"><h4>Carry changes the first significant position</h4><p>Round 0.09996 to 3 significant figures.</p><div class="rsf-digits" role="img" aria-label="First significant digit 9, rounding digit 9, deciding digit 6."><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">0</span><span class="rsf-digit-caption"></span></span><span class="rsf-decimal-point">.</span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">0</span><span class="rsf-digit-caption"></span></span><span class="rsf-digit rsf-click-digit first"><span class="rsf-digit-value">9</span><span class="rsf-digit-caption">First</span></span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">9</span><span class="rsf-digit-caption"></span></span><span class="rsf-digit rsf-click-digit target"><span class="rsf-digit-value">9</span><span class="rsf-digit-caption">Round</span></span><span class="rsf-digit rsf-click-digit check"><span class="rsf-digit-value">6</span><span class="rsf-digit-caption">Decide</span></span></div><div class="rsf-line" role="img" aria-label="Number line from 0.0999 to 0.1000; halfway 0.09995; marked number 0.09996."><div class="rsf-axis"><div class="rsf-track"></div><span class="rsf-tick start" style="left:0%"></span><span class="rsf-tick-label start" style="left:0%">0.0999</span><span class="rsf-tick middle" style="left:50%"></span><span class="rsf-tick-label middle" style="left:50%">0.09995</span><span class="rsf-tick end" style="left:100%"></span><span class="rsf-tick-label end" style="left:100%">0.1000</span><span class="rsf-point" style="left:60.00000%"></span><span class="rsf-marker-label" style="left:60.00000%">0.09996</span></div></div><p class="rsf-equation">0.09996 ≈ 0.100</p><p>The deciding digit is 6. 0.09996 lies between 0.0999 and 0.1000, and is closer to 0.100. Write 0.100 to 3 significant figures.</p></div><div class="rsf-example"><h4>Add zeros to show the precision</h4><p>Round 4.2 to 3 significant figures.</p><div class="rsf-digits" role="img" aria-label="First significant digit 4, rounding digit 0, deciding digit 0."><span class="rsf-digit rsf-click-digit first"><span class="rsf-digit-value">4</span><span class="rsf-digit-caption">First</span></span><span class="rsf-decimal-point">.</span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">2</span><span class="rsf-digit-caption"></span></span><span class="rsf-digit rsf-click-digit target padded"><span class="rsf-digit-value">0</span><span class="rsf-digit-caption">Round</span></span><span class="rsf-digit rsf-click-digit check padded"><span class="rsf-digit-value">0</span><span class="rsf-digit-caption">Decide</span></span></div><p class="rsf-equation">4.2 = 4.20</p><p>4.2 already has the required numerical value. Count from the first non-zero digit and write 4.20 to show 3 significant figures.</p></div><div class="rsf-example"><h4>Keep place value in whole numbers</h4><p>Round 7426 to 2 significant figures.</p><div class="rsf-digits" role="img" aria-label="First significant digit 7, rounding digit 4, deciding digit 2."><span class="rsf-digit rsf-click-digit first"><span class="rsf-digit-value">7</span><span class="rsf-digit-caption">First</span></span><span class="rsf-digit rsf-click-digit target"><span class="rsf-digit-value">4</span><span class="rsf-digit-caption">Round</span></span><span class="rsf-digit rsf-click-digit check"><span class="rsf-digit-value">2</span><span class="rsf-digit-caption">Decide</span></span><span class="rsf-digit rsf-click-digit"><span class="rsf-digit-value">6</span><span class="rsf-digit-caption"></span></span></div><p class="rsf-equation">7426 ≈ 7400</p><p>The deciding digit is 2. 7426 lies between 7400 and 7500, and is closer to 7400. Write 7400 to 2 significant figures.</p></div></div>
<div class="rsf-note"><p><strong>Whole-number answers:</strong> 7426 rounded to 2 significant figures is 7400. In ordinary notation, ending zeros in whole numbers may be ambiguous; they are needed here to preserve place value. Decimal answers must show the requested significant figures: 0.100 has three significant figures, whereas 0.1 has only one.</p></div>
<h3>Explore significant figures</h3>
<p>Choose an example, or enter your own positive number, then select the first significant digit, the last digit to retain and the deciding digit. Use the number line to write a final rounded answer.</p>
<div class="rsf-explorer" id="rsf-explorer">
 <div class="rsf-controls"><label class="rsf-field" for="rsf-round">Choose an example<select id="rsf-round"><option value="0">Example 1</option><option value="1">Example 2</option><option value="2">Example 3</option><option value="3">Example 4</option><option value="4">Example 5</option><option value="5">Example 6</option><option value="6">Example 7</option><option value="7">Example 8</option><option value="8">Example 9</option><option value="9">Example 10</option><option value="10">Example 11</option><option value="11">Example 12</option><option value="custom">Custom example</option></select></label><button class="rsf-btn secondary" id="rsf-next" type="button">Next example</button><button class="rsf-btn secondary" id="rsf-reset" type="button">Reset</button></div>
 <details class="rsf-panel"><summary><strong>Use your own number</strong></summary><form id="rsf-custom-form" novalidate><div class="rsf-controls"><label class="rsf-field" for="rsf-custom-n">Positive number<input id="rsf-custom-n" type="text" inputmode="decimal" autocomplete="off" maxlength="21"></label><label class="rsf-field" for="rsf-custom-p">Round to<select id="rsf-custom-p"><option value="1">1 significant figure</option><option value="2">2 significant figures</option><option value="3">3 significant figures</option><option value="4">4 significant figures</option></select></label><button type="submit" class="rsf-btn">Use number</button></div></form><p class="rsf-feedback" id="rsf-custom-feedback" role="status"></p></details>
 <div class="rsf-panel"><h4>1. Identify the three positions</h4><p class="rsf-equation" id="rsf-problem" aria-live="polite"></p><p id="rsf-task" aria-live="polite"></p><div id="rsf-tiles" class="rsf-digits"></div><p id="rsf-pad-note" class="rsf-small"></p><div class="rsf-digit-key"><span><span class="rsf-key first"></span>First significant digit</span><span><span class="rsf-key target"></span>Last digit to retain</span><span><span class="rsf-key check"></span>Deciding digit</span></div><div class="rsf-controls"><button class="rsf-btn secondary" id="rsf-positions-reveal" type="button">Reveal positions</button></div><p class="rsf-feedback" id="rsf-positions-feedback" role="status"></p></div>
 <div class="rsf-panel" id="rsf-answer-panel" hidden><h4>2. Write the rounded number</h4><div id="rsf-line"></div><div class="rsf-distance-list" id="rsf-distances"></div><p>Choose the nearer value (round up if halfway) and write it to the requested number of significant figures.</p><form id="rsf-answer-form" novalidate><div class="rsf-controls"><label class="rsf-field" for="rsf-answer">Rounded answer<input id="rsf-answer" type="text" inputmode="decimal" autocomplete="off" maxlength="22"></label><button class="rsf-btn" type="submit">Check answer</button><button class="rsf-btn secondary" id="rsf-answer-reveal" type="button">Reveal answer</button></div></form><p class="rsf-feedback" id="rsf-answer-feedback" role="status"></p><div id="rsf-result" aria-live="polite"></div></div>
 <noscript><p>The interactive activity requires JavaScript. Follow the colour-coded examples above.</p></noscript>
</div>
<div class="warning"><strong>Common mistakes:</strong> starting at the decimal point, skipping zeros after the first non-zero digit, or removing zeros that preserve whole-number place value. For example, 0.04008 to 3 significant figures is 0.0401, not 0.040. Count the 4, 0 and 0, then round up because the next digit is 8.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall rounding to powers of ten and rounding to decimal places.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {s:'4682',sf:1},{s:'7426',sf:2},{s:'1500',sf:1},{s:'76345',sf:3},
 {s:'0.04783',sf:2},{s:'0.005064',sf:3},{s:'3.047',sf:3},{s:'0.05750',sf:2},
 {s:'9.995',sf:3},{s:'0.09996',sf:3},{s:'4.2',sf:3},{s:'99950',sf:3}
];
const pow=n=>10n**BigInt(n);
function parse(s){
 const text=String(s).trim(),clean=/^\d{1,3}(?:,\d{3})+(?:\.\d{1,12})?$/.test(text)?text.replace(/,/g,''):text;
 if(!/^(?:\d{1,9}(?:\.\d{1,12})?|\.\d{1,12})$/.test(clean))return null;
 let [w,f='']=clean.split('.');w=(w||'0').replace(/^0+(?=\d)/,'');
 return {i:BigInt(w+f),places:f.length,display:w+(f.length?'.'+f:'')};
}
function format(i,dp,trim=false){
 if(dp===0)return String(i);
 const digits=String(i).padStart(dp+1,'0'),w=digits.slice(0,-dp),f=digits.slice(-dp);
 const dec=trim?f.replace(/0+$/,''):f;return w+(dec?'.'+dec:'');
}
function significantCount(q){
 const [w,f='']=q.display.split('.'),digits=(w+f).replace(/^0+/,'');
 if(!digits.length)return 0;
 // Whole-number ending zeros are ambiguous in ordinary notation, so allow
 // the conventional integer form when the value is right.
 if(!q.places&&digits.endsWith('0'))return null;
 return digits.length;
}
function chartFor(q,sf){
 let [w,f='']=q.display.split('.'),digits=w+f,first=digits.search(/[1-9]/),target=first+sf-1,check=target+1;
 const pad=Math.max(0,check+1-digits.length);digits=digits+'0'.repeat(pad);
 return {digits,wLength:w.length,first,target,check,padded:pad,sourceLength:w.length+f.length};
}
function model(s,sf){
 const q=parse(s);
 if(!q||q.i===0n||q.i/pow(q.places)>=100000000n||q.places>8||!Number.isInteger(sf)||sf<1||sf>4)throw new Error('Enter a positive number with up to 8 whole-number digits and 8 decimal places, and choose 1–4 significant figures.');
 const mag=String(q.i).length-q.places-1,place=mag-sf+1,scale=Math.max(q.places,1,1-place);
 const n=q.i*pow(scale-q.places),step=pow(scale+place),lo=n/step,lower=lo*step,upper=lower+step,mid=lower+step/2n,down=n-lower,up=upper-n,rounded=down<up?lower:upper;
 const resultMag=String(rounded).length-scale-1,outputPlaces=Math.max(0,sf-1-resultMag),result=rounded/pow(scale-outputPlaces);
 const chart=chartFor(q,sf);
 const labelPlaces=Math.max(0,-place);
 return {source:q.display,sf,scale,mag,place,n,step,lower,upper,mid,down,up,rounded,result,outputPlaces,
  exact:down===0n,tie:down===up,position:Number(down)*100/Number(step),
  lowerText:format(lower/pow(scale-labelPlaces),labelPlaces),
  upperText:format(upper/pow(scale-labelPlaces),labelPlaces),
  midText:format(mid,scale,true),answer:format(result,outputPlaces),
  downText:format(down,scale,true),upText:format(up,scale,true),chart,checkDigit:Number(chart.digits[chart.check]),targetDigit:Number(chart.digits[chart.target])};
}
function equalValue(s,i,scale){
 const q=parse(s);return q!==null&&q.i*pow(scale)===i*pow(q.places);
}
function gradePosition(m,phase,index){
 const expected=[m.chart.first,m.chart.target,m.chart.check][phase];
 if(index===expected)return {status:'correct',message:['Correct. This is the first non-zero digit.','Correct. Count '+m.sf+' significant figure'+(m.sf===1?'':'s')+' from the first non-zero digit.','Correct. This digit determines whether to round up.'][phase]};
 return {status:'retry',message:['Start at the first non-zero digit, not the first digit after the decimal point.','Count '+m.sf+' digit'+(m.sf===1?'':'s')+' starting with the first non-zero digit, including any zeros after it.','Choose the digit immediately after the last significant figure being kept.'][phase]};
}
function explain(m){
 if(m.exact)return m.source+' already has the required numerical value. Write it with the requested precision: '+m.answer+'.';
 if(m.tie)return m.source+' is exactly halfway, so round up to '+m.answer+'.';
 return m.source+' is '+m.downText+' from '+m.lowerText+' and '+m.upText+' from '+m.upperText+', so the nearest value is '+m.answer+'.';
}
function gradeAnswer(m,value){
 const q=parse(value);
 if(!q)return {status:'retry',message:'Enter a positive decimal or whole number.'};
 if(!equalValue(value,m.result,m.outputPlaces))return {status:'retry',message:m.tie?'The number is exactly halfway. Round to the greater value.':'Inspect the deciding digit and retain the correct place value when rounding.'};
 const count=significantCount(q);
 if(count!==null&&count!==m.sf)return {status:'form',message:'Correct numerical value, but show exactly '+m.sf+' significant figure'+(m.sf===1?'':'s')+'. Keep any needed zeros after the decimal point.'};
 return {status:'correct',message:explain(m)};
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function makeLine(m){
 const box=el('div','rsf-line');box.setAttribute('role','img');box.setAttribute('aria-label','Number line from '+m.lowerText+' to '+m.upperText+', midpoint '+m.midText+', marked number '+m.source+'.');
 const axis=el('div','rsf-axis'),track=el('div','rsf-track');axis.append(track);
 const length=Math.max(...[m.source,m.lowerText,m.upperText,m.midText].map(s=>s.length));
 if(length>8){axis.style.minWidth=Math.max(200,length*16)+'px';axis.style.marginInline=Math.max(50,length*4.7)+'px';}
 for(const [pos,label,cls] of [[0,m.lowerText,'start'],[50,m.midText,'middle'],[100,m.upperText,'end']]){
  const tick=el('span','rsf-tick '+cls);tick.style.left=pos+'%';axis.append(tick);
  const text=el('span','rsf-tick-label '+cls,label);text.style.left=pos+'%';axis.append(text);
 }
 const point=el('span','rsf-point');point.style.left=m.position+'%';axis.append(point);
 const marker=el('span','rsf-marker-label',m.source);marker.style.left=m.position+'%';axis.append(marker);box.append(axis);return box;
}
if(typeof module==='object'&&module.exports)module.exports={rounds,parse,format,model,significantCount,chartFor,gradePosition,gradeAnswer,explain,makeLine};
if(typeof document==='undefined')return;
function setup(){
 const by=id=>document.getElementById('rsf-'+id);
 const round=by('round'),next=by('next'),reset=by('reset'),problem=by('problem'),customN=by('custom-n'),customP=by('custom-p'),customForm=by('custom-form'),customFeedback=by('custom-feedback'),tiles=by('tiles'),task=by('task'),positionsReveal=by('positions-reveal'),positionsFeedback=by('positions-feedback'),padNote=by('pad-note'),answerPanel=by('answer-panel'),line=by('line'),distances=by('distances'),answer=by('answer'),answerForm=by('answer-form'),answerReveal=by('answer-reveal'),answerFeedback=by('answer-feedback'),result=by('result');
 if(!round)return;
 let m,phase=0;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function clearAnswer(){
  answerPanel.hidden=true;line.replaceChildren();distances.replaceChildren();result.replaceChildren();answer.value='';answer.removeAttribute('aria-invalid');say(answerFeedback,'');
 }
 function showLine(){
  clearAnswer();line.append(makeLine(m));
  distances.append(el('span','rsf-distance',m.downText+' away from '+m.lowerText),el('span','rsf-distance',m.upText+' away from '+m.upperText));
  answerPanel.hidden=false;
 }
 function renderTiles(){
  const {digits,wLength,first,target,check,sourceLength}=m.chart;
  tiles.replaceChildren();
  task.textContent=['Select the first significant digit.','Select the last significant digit to retain.','Select the deciding digit immediately to its right.','The three positions are identified.'][phase];
  for(const [i,v] of [...digits].entries()){
   if(i===wLength)tiles.append(el('span','rsf-decimal-point','.'));
   const b=el('button','rsf-digit rsf-click-digit');b.type='button';b.disabled=phase===3;
   const roles=[];
   if(phase>=1&&i===first){b.classList.add('first');roles.push('First');}
   if(phase>=2&&i===target){b.classList.add('target');roles.push('Round');}
   if(phase>=3&&i===check){b.classList.add('check');roles.push('Decide');}
   if(i>=sourceLength)b.classList.add('padded');
   b.setAttribute('aria-label','Digit '+v+' at position '+(i+1)+(roles.length?', '+roles.join(' and '):'')+(i>=sourceLength?', appended zero':''));
   b.append(el('span','rsf-digit-value',v),el('span','rsf-digit-caption',roles.join(' · ')));
   b.addEventListener('click',()=>{if(phase===3)return;const g=gradePosition(m,phase,i);say(positionsFeedback,g.message,g.status);if(g.status==='correct'){phase++;renderTiles();if(phase===3)showLine();}});
   tiles.append(b);
  }
 }
 function load(s,sf){
  m=model(s,sf);phase=0;problem.textContent='Round '+m.source+' to '+sf+' significant figure'+(sf===1?'':'s')+'.';
  padNote.textContent=m.chart.padded?'Zeros with a dashed outline have been appended without changing the number, so all relevant positions are visible.':'';
  say(positionsFeedback,'');clearAnswer();renderTiles();
 }
 function showResult(revealed=false){
  const g=gradeAnswer(m,answer.value);say(answerFeedback,revealed?'Answer revealed: '+m.answer+'.':g.message,revealed?'':g.status);
  result.replaceChildren();answer.removeAttribute('aria-invalid');
  if(g.status==='retry'){answer.setAttribute('aria-invalid','true');return;}if(g.status!=='correct')return;
  result.append(el('p','rsf-equation',m.source+(m.exact?' = ':' ≈ ')+m.answer),
   el('p','rsf-small','The deciding digit is '+m.checkDigit+'. '+(m.exact?'The numerical value is unchanged.':m.checkDigit>=5?'Round up at the selected place value, carrying if needed.':'Keep the selected digit and round the number down to that place value.')+' Write the resulting number to '+m.sf+' significant figure'+(m.sf===1?'':'s')+'.'));
 }
 function preset(){const r=rounds[Number(round.value)]||rounds[0];customN.value=r.s;customP.value=String(r.sf);say(customFeedback,'');load(r.s,r.sf);}
 customForm.addEventListener('submit',event=>{event.preventDefault();try{load(customN.value,Number(customP.value));round.value='custom';say(customFeedback,'Custom example loaded.');}catch(e){say(customFeedback,e.message,'retry');}});
 positionsReveal.addEventListener('click',()=>{phase=3;renderTiles();say(positionsFeedback,'The first significant digit, rounding digit and deciding digit are revealed.');showLine();});
 answer.addEventListener('input',()=>{say(answerFeedback,'');answer.removeAttribute('aria-invalid');result.replaceChildren();});
 answerForm.addEventListener('submit',event=>{event.preventDefault();showResult();});
 answerReveal.addEventListener('click',()=>{answer.value=m.answer;showResult(true);});
 round.addEventListener('change',()=>{if(round.value==='custom'){say(customFeedback,'Enter your number and choose a precision below.');return;}preset();});
 next.addEventListener('click',()=>{round.value=round.value==='custom'?'0':String((Number(round.value)+1)%rounds.length);preset();});
 reset.addEventListener('click',()=>{load(m.source,m.sf);say(customFeedback,'');});preset();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
