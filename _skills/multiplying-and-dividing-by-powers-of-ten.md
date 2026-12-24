---
layout: skill
title: Multiplying and Dividing by Powers of Ten
skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
objective: Multiply and divide integers and decimals by 10, 100 and 1000 by moving digits between place-value columns, using zeros as placeholders when necessary.
hero:
  left: 3.47 × 100
  right: '347'
  caption: Each digit moves two places to the left.
video_id: ''
video_title: Multiplying and dividing by powers of ten
video_plan:
- 'Recap adjacent place-value columns: each column to the left is worth ten times as much as the column to its right.'
- Model 3.47 × 100 with a fixed decimal point and show the digits moving two columns left, one factor of ten at a time.
- Model 4.8 ÷ 100 and 205 ÷ 1000. Distinguish necessary placeholder zeros from digits such as the internal zero in 205.
- Show why simply adding or removing zeros does not work for decimals. Compare 0.06 × 1000 and 0.405 ÷ 10.
- Connect the operations as inverses. Check the size of an answer and apply to simple unit conversions using supplied conversion factors.
examples:
- heading: Multiply a decimal by 100
  prompt: Calculate 3.47 × 100.
  steps:
  - 100 = 10 × 10, so each digit moves two columns to the left.
  - The 3 ones become 3 hundreds. The 4 tenths become 4 tens. The 7 hundredths become 7 ones.
  - 'Read the new number: 347.'
  answer: '347'
  note: The decimal point stays in its fixed position between ones and tenths.
- heading: Divide a decimal by 100
  prompt: Calculate 4.8 ÷ 100.
  steps:
  - 100 = 10 × 10, so each digit moves two columns to the right.
  - The 4 ones become 4 hundredths, and the 8 tenths become 8 thousandths.
  - Fill the ones and tenths places with placeholder zeros.
  answer: '0.048'
  note: The answer is less than 0.1. Do not miss the zero in the tenths place.
- heading: Multiply a small decimal by 1000
  prompt: Calculate 0.06 × 1000.
  steps:
  - 1000 = 10 × 10 × 10. Move the 6 three places to the left.
  - The 6 hundredths become 6 tens.
  - Use a zero in the ones column to write 60.
  answer: '60'
  note: Do not append three zeros to 0.06. Use the place-value positions.
- heading: Divide an integer by 1000
  prompt: Calculate 205 ÷ 1000.
  steps:
  - Move every digit three columns to the right.
  - The 2 hundreds become 2 tenths. The 0 tens become 0 hundredths. The 5 ones become 5 thousandths.
  - Write a placeholder zero in the ones column.
  answer: '0.205'
  note: 'Keep the internal zero in the hundredths place. Check: 0.205 × 1000 = 205.'
diagnostic:
- prompt: What is 0.36 × 100?
  options:
  - text: '0.3600'
    correct: false
    feedback: Appending zeros after a decimal does not change its value.
  - text: '36'
    correct: true
    feedback: Correct. Both digits move two place-value columns to the left.
  - text: '3.6'
    correct: false
    feedback: This is multiplication by 10, not 100.
  - text: '0.0036'
    correct: false
    feedback: This is division by 100.
- prompt: Which direction do digits move when dividing by 1000?
  options:
  - text: Three places left
    correct: false
    feedback: Multiplication moves digits into greater place values.
  - text: One place right
    correct: false
    feedback: One column is a factor of ten, not a factor of 1000.
  - text: Three places right
    correct: true
    feedback: Correct. Each digit moves to a place worth one thousandth of its original value.
  - text: The decimal point moves right
    correct: false
    feedback: The place-value chart keeps the decimal point fixed between ones and tenths.
- prompt: What is 50 ÷ 1000?
  options:
  - text: '0.5'
    correct: false
    feedback: 50 ÷ 100 = 0.5, not 50 ÷ 1000.
  - text: '0.005'
    correct: false
    feedback: This is division by 10,000.
  - text: '5'
    correct: false
    feedback: This is division by 10.
  - text: '0.05'
    correct: true
    feedback: Correct. The 5 tens become 5 hundredths.
practice:
- heading: Multiply by powers of ten
  items:
  - prompt: Calculate 26 × 10.
    answer_type: decimal
    answer: '260'
    solution: Move the digits 1 place to the left, leaving the decimal point fixed. Add placeholder zeros where needed. 26 × 10 = 260.
  - prompt: Calculate 3.8 × 100.
    answer_type: decimal
    answer: '380'
    solution: Move the digits 2 places to the left, leaving the decimal point fixed. Add placeholder zeros where needed. 3.8 × 100 = 380.
  - prompt: Calculate 0.72 × 1000.
    answer_type: decimal
    answer: '720'
    solution: Move the digits 3 places to the left, leaving the decimal point fixed. Add placeholder zeros where needed. 0.72 × 1000 = 720.
  - prompt: Calculate 0.005 × 1000.
    answer_type: decimal
    answer: '5'
    solution: Move the digits 3 places to the left, leaving the decimal point fixed. Add placeholder zeros where needed. 0.005 × 1000 = 5.
- heading: Divide by powers of ten
  items:
  - prompt: Calculate 460 ÷ 10.
    answer_type: decimal
    answer: '46'
    solution: Move the digits 1 place to the right, leaving the decimal point fixed. Add placeholder zeros where needed. 460 ÷ 10 = 46.
  - prompt: Calculate 7.2 ÷ 100.
    answer_type: decimal
    answer: '0.072'
    solution: Move the digits 2 places to the right, leaving the decimal point fixed. Add placeholder zeros where needed. 7.2 ÷ 100 = 0.072.
  - prompt: Calculate 315 ÷ 1000.
    answer_type: decimal
    answer: '0.315'
    solution: Move the digits 3 places to the right, leaving the decimal point fixed. Add placeholder zeros where needed. 315 ÷ 1000 = 0.315.
  - prompt: Calculate 0.84 ÷ 1000.
    answer_type: decimal
    answer: '0.00084'
    solution: Move the digits 3 places to the right, leaving the decimal point fixed. Add placeholder zeros where needed. 0.84 ÷ 1000 = 0.00084.
- heading: Apply in context and find missing numbers
  items:
  - prompt: A rope measures 2.35 m. There are 100 cm in 1 m. Find its length in centimetres.
    answer_type: decimal
    answer: '235'
    solution: 'Multiply by 100: 2.35 × 100 = 235 cm.'
  - prompt: A tank contains 640 mL of water. There are 1000 mL in 1 L. Find the volume in litres.
    answer_type: decimal
    answer: '0.64'
    solution: 'Divide by 1000: 640 ÷ 1000 = 0.64 L.'
  - prompt: Complete ? × 100 = 4.5. Find the missing number.
    answer_type: decimal
    answer: '0.045'
    solution: 'Use the inverse: 4.5 ÷ 100 = 0.045.'
  - prompt: Complete 58.2 ÷ ? = 0.0582. Find the missing divisor.
    answer_type: decimal
    answer: '1000'
    solution: The digits have moved three places to the right. The missing divisor is 1000.
challenge:
  prompt: Maya starts with 0.036. She multiplies by 1000, then divides by 10. Find her final number. Leo starts with 0.036 and performs just one operation to reach Maya’s final number. Find the multiplier Leo uses. Finally, find the number Maya would have reached if she had divided by 1000 and then multiplied by 10 instead.
  answer_type: multi_part
  parts:
  - label: Maya’s final number
    answer_type: decimal
    answer: '3.6'
  - label: Leo’s multiplier
    answer_type: decimal
    answer: '100'
  - label: Maya’s alternative result
    answer_type: decimal
    answer: '0.00036'
  solution: |-
    0.036 × 1000 = 36, then 36 ÷ 10 = 3.6.
    Moving three places left and one place right is the same as two places left, so Leo multiplies by 100.
    For the alternative operations, 0.036 ÷ 1000 = 0.000036, then 0.000036 × 10 = 0.00036.
related:
- kind: Prerequisite
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Recognise tenths, hundredths and smaller place values.
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Understand the value of digits in whole-number columns.
- kind: Related skill
  title: Converting Length Units
  skill_id: skill-geometry-and-measures--measures-and-units--converting-length-mass-and-capacity--converting-length-units
  description: Scale quantities to convert between metric units.
- kind: Related skill
  title: Dividing by Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-by-decimals
  description: Scale both operands by the same power of ten to form an integer divisor.
- kind: Related skill
  title: Multiplying Decimals by Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-decimals-by-decimals
  description: Use powers of ten to establish the correct place value in a product.
- kind: Next skill
  title: Common FDP Equivalences
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--common-fdp-equivalences
  description: Recall familiar equivalent fractions, decimals and percentages.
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


.pt-chart{border-collapse:collapse;table-layout:fixed;width:100%;max-width:880px;margin:0 auto;background:white;color:#23445e;font-variant-numeric:tabular-nums}
.pt-chart th,.pt-chart td{text-align:center;border:1px solid #cbdde3;padding:8px 3px;line-height:1.2}
.pt-chart thead th{background:#eaf3f2;font-size:.74rem;font-weight:750;color:#365a6b;vertical-align:bottom}
.pt-chart .pt-label{width:94px;background:#edf5f5;font-size:.76rem;text-align:left;padding-left:7px}
.pt-chart .pt-dot{width:17px;background:#daeae8;color:#075d55;font-size:1.15rem;font-weight:800}
.pt-chart td{height:44px;font-size:1.15rem;font-weight:750}
.pt-chart td.pt-digit{background:#e3edf8;color:#244b76}
.pt-chart td.pt-zero{background:#e6f3ee;color:#146f63}
.pt-chart .pt-final th{color:#075d55}
.pt-chart .pt-final td,.pt-chart .pt-final th{border-top:3px solid #137f78}
.pt-value{display:block;font-size:.72rem;font-weight:700;margin-top:4px;color:#526877;white-space:nowrap}
.pt-legend{display:flex;gap:12px;flex-wrap:wrap;margin:9px 0;font-size:.85rem;color:#526877}
.pt-legend i{display:inline-block;width:13px;height:13px;border:1px solid #90a8b2;border-radius:3px;margin-right:5px;vertical-align:middle}
.pt-legend .digit{background:#e3edf8}.pt-legend .zero{background:#e6f3ee}.pt-legend .point{background:#daeae8}
.pt-phase{border-top:1px solid #cadce0;padding-top:12px;margin-top:12px}
.pt-phase[hidden],.dc-toolbar[hidden]{display:none!important}
.pt-phase h4{margin:0 0 7px;font-size:1.05rem;color:#23445e}
.pt-rule-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}
.pt-rule{border:1px solid #cbdde3;border-radius:8px;background:white;padding:9px 6px;text-align:center;color:#23445e;font-size:.9rem;line-height:1.5}
.pt-rule strong{display:block;color:#075d55}
.pt-result{font-size:1.15rem;font-weight:750;color:#075d55;text-align:center}
.pt-note{font-size:.9rem;color:#526877;margin:8px 0}
@media(max-width:420px){.pt-chart .pt-label{width:75px}.pt-chart td{font-size:1.01rem;padding:5px 2px}.pt-rule{font-size:.82rem;padding:7px 3px}}
</style>

<div class="knowledge-text">
<h3>Each place value is ten times the one to its right</h3>
<p>In a place-value chart, moving a digit one column left makes its value ten times as large. Moving it one column right makes its value one tenth as large. Multiplying or dividing the whole number by a power of ten moves every digit by the same number of columns. The decimal point stays fixed between the ones and tenths columns.</p>
<div class="pt-rule-grid"><div class="pt-rule"><strong>10</strong>1 place<br>× left · ÷ right</div><div class="pt-rule"><strong>100</strong>2 places<br>× left · ÷ right</div><div class="pt-rule"><strong>1000</strong>3 places<br>× left · ÷ right</div></div>
<h3>Multiplying by powers of ten</h3>
<div class="dc-model"><p><strong>Calculate 3.47 × 100.</strong> Each digit moves two columns to the left.</p><div class="dc-scroll"><table class="pt-chart" aria-label="Place value chart for 3.47" style="min-width:603px"><thead><tr><th class="pt-label" scope="col">Place value</th><th scope="col">Hundreds<span class="pt-value">100</span></th><th scope="col">Tens<span class="pt-value">10</span></th><th scope="col">Ones<span class="pt-value">1</span></th><th class="pt-dot" scope="col">.</th><th scope="col">Tenths<span class="pt-value">0.1</span></th><th scope="col">Hundredths<span class="pt-value">0.01</span></th><th scope="col">Thousandths<span class="pt-value">0.001</span></th></tr></thead><tbody><tr class=""><th class="pt-label" scope="row">Start</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-digit">3</td><td class="pt-dot">.</td><td class="pt-digit">4</td><td class="pt-digit">7</td><td class="pt-blank"></td></tr><tr class=""><th class="pt-label" scope="row">After 1 place</th><td class="pt-blank"></td><td class="pt-digit">3</td><td class="pt-digit">4</td><td class="pt-dot">.</td><td class="pt-digit">7</td><td class="pt-blank"></td><td class="pt-blank"></td></tr><tr class="pt-final"><th class="pt-label" scope="row">Final</th><td class="pt-digit">3</td><td class="pt-digit">4</td><td class="pt-digit">7</td><td class="pt-dot">.</td><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-blank"></td></tr></tbody></table></div><div class="pt-legend"><span><i class="digit"></i>Digits moving to new places</span><span><i class="zero"></i>Placeholder zeros</span><span><i class="point"></i>Fixed decimal point</span></div><p class="dc-equation">3.47 × 100 = 347</p><p class="dc-note">The 3 moves from ones to hundreds, the 4 from tenths to tens and the 7 from hundredths to ones.</p></div>
<div class="dc-model"><p><strong>Calculate 0.06 × 1000.</strong> Move three places left.</p><div class="dc-scroll"><table class="pt-chart" aria-label="Place value chart for 0.06" style="min-width:603px"><thead><tr><th class="pt-label" scope="col">Place value</th><th scope="col">Hundreds<span class="pt-value">100</span></th><th scope="col">Tens<span class="pt-value">10</span></th><th scope="col">Ones<span class="pt-value">1</span></th><th class="pt-dot" scope="col">.</th><th scope="col">Tenths<span class="pt-value">0.1</span></th><th scope="col">Hundredths<span class="pt-value">0.01</span></th><th scope="col">Thousandths<span class="pt-value">0.001</span></th></tr></thead><tbody><tr class=""><th class="pt-label" scope="row">Start</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-zero">0</td><td class="pt-dot">.</td><td class="pt-zero">0</td><td class="pt-digit">6</td><td class="pt-blank"></td></tr><tr class=""><th class="pt-label" scope="row">After 1 place</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-zero">0</td><td class="pt-dot">.</td><td class="pt-digit">6</td><td class="pt-blank"></td><td class="pt-blank"></td></tr><tr class=""><th class="pt-label" scope="row">After 2 places</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-digit">6</td><td class="pt-dot">.</td><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-blank"></td></tr><tr class="pt-final"><th class="pt-label" scope="row">Final</th><td class="pt-blank"></td><td class="pt-digit">6</td><td class="pt-zero">0</td><td class="pt-dot">.</td><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-blank"></td></tr></tbody></table></div><p class="dc-equation">0.06 × 1000 = 60</p><p class="dc-note">The 6 moves from hundredths to tens. A placeholder zero is needed in the ones column.</p></div>
<h3>Dividing by powers of ten</h3>
<div class="dc-model"><p><strong>Calculate 4.8 ÷ 100.</strong> Each digit moves two columns to the right.</p><div class="dc-scroll"><table class="pt-chart" aria-label="Place value chart for 4.8" style="min-width:603px"><thead><tr><th class="pt-label" scope="col">Place value</th><th scope="col">Hundreds<span class="pt-value">100</span></th><th scope="col">Tens<span class="pt-value">10</span></th><th scope="col">Ones<span class="pt-value">1</span></th><th class="pt-dot" scope="col">.</th><th scope="col">Tenths<span class="pt-value">0.1</span></th><th scope="col">Hundredths<span class="pt-value">0.01</span></th><th scope="col">Thousandths<span class="pt-value">0.001</span></th></tr></thead><tbody><tr class=""><th class="pt-label" scope="row">Start</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-digit">4</td><td class="pt-dot">.</td><td class="pt-digit">8</td><td class="pt-blank"></td><td class="pt-blank"></td></tr><tr class=""><th class="pt-label" scope="row">After 1 place</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-zero">0</td><td class="pt-dot">.</td><td class="pt-digit">4</td><td class="pt-digit">8</td><td class="pt-blank"></td></tr><tr class="pt-final"><th class="pt-label" scope="row">Final</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-zero">0</td><td class="pt-dot">.</td><td class="pt-zero">0</td><td class="pt-digit">4</td><td class="pt-digit">8</td></tr></tbody></table></div><p class="dc-equation">4.8 ÷ 100 = 0.048</p><p class="dc-note">Notice the zeros in the ones and tenths columns. They are needed to give the 4 and 8 their correct values.</p></div>
<div class="dc-model"><p><strong>Calculate 205 ÷ 1000.</strong> Move three places right.</p><div class="dc-scroll"><table class="pt-chart" aria-label="Place value chart for 205" style="min-width:603px"><thead><tr><th class="pt-label" scope="col">Place value</th><th scope="col">Hundreds<span class="pt-value">100</span></th><th scope="col">Tens<span class="pt-value">10</span></th><th scope="col">Ones<span class="pt-value">1</span></th><th class="pt-dot" scope="col">.</th><th scope="col">Tenths<span class="pt-value">0.1</span></th><th scope="col">Hundredths<span class="pt-value">0.01</span></th><th scope="col">Thousandths<span class="pt-value">0.001</span></th></tr></thead><tbody><tr class=""><th class="pt-label" scope="row">Start</th><td class="pt-digit">2</td><td class="pt-digit">0</td><td class="pt-digit">5</td><td class="pt-dot">.</td><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-blank"></td></tr><tr class=""><th class="pt-label" scope="row">After 1 place</th><td class="pt-blank"></td><td class="pt-digit">2</td><td class="pt-digit">0</td><td class="pt-dot">.</td><td class="pt-digit">5</td><td class="pt-blank"></td><td class="pt-blank"></td></tr><tr class=""><th class="pt-label" scope="row">After 2 places</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-digit">2</td><td class="pt-dot">.</td><td class="pt-digit">0</td><td class="pt-digit">5</td><td class="pt-blank"></td></tr><tr class="pt-final"><th class="pt-label" scope="row">Final</th><td class="pt-blank"></td><td class="pt-blank"></td><td class="pt-zero">0</td><td class="pt-dot">.</td><td class="pt-digit">2</td><td class="pt-digit">0</td><td class="pt-digit">5</td></tr></tbody></table></div><p class="dc-equation">205 ÷ 1000 = 0.205</p><p class="dc-note">The internal zero stays between the 2 and the 5. It becomes the hundredths digit.</p></div>
<h3>Check using the inverse</h3>
<p>Multiplication and division by the same non-zero factor are inverse operations. For instance, 3.47 × 100 = 347, so 347 ÷ 100 = 3.47. When the starting number is positive, multiplying by 10, 100 or 1000 makes it larger and dividing makes it smaller.</p>
<h3>Explore the place-value chart</h3>
<p>Choose a non-negative number up to 999.999, an operation and a power of ten. Predict how the digits will move, reveal one movement at a time, then enter the final value.</p>
<div class="dc-explorer" id="pt-explorer">
<form class="dc-toolbar" id="pt-start" novalidate><label class="dc-field" for="pt-number">Starting number<input id="pt-number" type="text" inputmode="decimal" maxlength="7" value="3.47" autocomplete="off"></label><label class="dc-field" for="pt-operation">Operation<select id="pt-operation"><option value="multiply">Multiply (×)</option><option value="divide">Divide (÷)</option></select></label><label class="dc-field" for="pt-factor">Power of ten<select id="pt-factor"><option value="10">10</option><option value="100" selected>100</option><option value="1000">1000</option></select></label><button class="dc-btn" type="submit">Set up calculation</button><button class="dc-btn secondary" type="button" id="pt-example">Try another example</button></form>
<p id="pt-setup-feedback" class="dc-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="pt-panel" hidden><p class="dc-equation" id="pt-problem"></p><div id="pt-chart"></div><div class="pt-legend"><span><i class="digit"></i>Digits moving to new places</span><span><i class="zero"></i>Placeholder zeros</span><span><i class="point"></i>Fixed decimal point</span></div>
<div class="pt-phase"><h4>Predict the movement</h4>
<form class="dc-toolbar" id="pt-move-form" novalidate><label class="dc-field" for="pt-direction">Direction<select id="pt-direction"><option value="">Choose</option><option value="left">Left</option><option value="right">Right</option></select></label><label class="dc-field" for="pt-steps">Number of places<select id="pt-steps"><option value="">Choose</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></label><button class="dc-btn" type="submit">Check prediction</button></form><p id="pt-move-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div class="pt-phase" id="pt-shift-phase" hidden><h4>Move the digits</h4><p id="pt-shift-prompt" class="dc-column-prompt" aria-live="polite"></p><button class="dc-btn secondary" id="pt-shift" type="button">Move one place</button></div>
<div class="pt-phase" id="pt-answer-phase" hidden><h4>Write the new number</h4>
<form class="dc-toolbar" id="pt-answer-form" novalidate><label class="dc-field" for="pt-answer">Answer<input id="pt-answer" inputmode="decimal" maxlength="13" autocomplete="off"></label><button class="dc-btn" type="submit">Check answer</button></form><p id="pt-answer-feedback" class="dc-feedback" role="status" aria-live="polite"></p><p id="pt-result" class="pt-result"></p><p id="pt-inverse" class="pt-note"></p></div>
</div><button class="dc-btn secondary" id="pt-reset" type="button">Reset calculation</button><noscript><p>The interactive activity requires JavaScript. Use the worked charts above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> adding zeros to the end of a number to multiply by powers of ten. Although 24 × 100 = 2400, 2.4 × 100 = 240, not 2.400. Always think about the digits moving into the correct place-value columns.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the place-value columns for integers and decimals. Each column is ten times the value of the column immediately to its right.</p></div>
</div>
<script>
(function(){
'use strict';
function parse(raw,maxInt=3,maxFrac=3){
 const s=String(raw).trim(),re=new RegExp('^(?:\\d{1,'+maxInt+'}(?:\\.\\d{1,'+maxFrac+'})?|\\.\\d{1,'+maxFrac+'})$');
 if(!re.test(s))return null;
 const [i,f='']=s.split('.'),integer=String(Number(i||'0'));
 return {integer,fraction:f,value:BigInt(integer+f),precision:f.length,display:integer+(f?'.'+f:'')};
}
const pow10=n=>10n**BigInt(n);
function format(v,p){
 while(p>0&&v%10n===0n){v/=10n;p--;}
 const s=String(v).padStart(p+1,'0');return p?s.slice(0,-p)+'.'+s.slice(-p):s;
}
function scaled(A,shift){const p=A.precision-shift;return p<0?format(A.value*pow10(-p),0):format(A.value,p);}
function tokens(A){
 let s=(A.integer+A.fraction).replace(/^0+/,'');if(!s)return [];
 const high=s.length-A.precision-1;s=s.replace(/0+$/,'');
 return [...s].map((digit,i)=>({digit,place:high-i}));
}
function create(raw,op,rawFactor){
 const A=parse(raw),factor=String(rawFactor),steps=['10','100','1000'].includes(factor)?factor.length-1:0;
 if(!A)throw Error('Enter a non-negative number up to 999.999 with at most three decimal places.');
 if(!['multiply','divide'].includes(op)||!steps)throw Error('Choose multiplication or division and a factor of 10, 100 or 1000.');
 const sign=op==='multiply'?1:-1,t=tokens(A),high=t.length?t[0].place:0,low=t.length?t[t.length-1].place:0;
 const hi=Math.max(2,high,high+sign*steps),lo=Math.min(-3,low,low+sign*steps);
 return {A,op,factor,steps,sign,t,hi,lo,answer:scaled(A,sign*steps)};
}
function row(s,step){
 const shift=s.sign*step,map=new Map(s.t.map(t=>[t.place+shift,t.digit])),high=Math.max(0,...map.keys()),low=Math.min(0,...map.keys()),cells=[];
 for(let p=s.hi;p>=s.lo;p--){
  if(map.has(p))cells.push({place:p,digit:map.get(p),kind:'digit'});
  else if(p<=high&&p>=low)cells.push({place:p,digit:'0',kind:'zero'});
  else cells.push({place:p,digit:'',kind:'blank'});
 }
 return cells;
}
function gradeMove(s,direction,steps){
 if(direction!==(s.sign===1?'left':'right'))return {status:'retry',message:s.sign===1?'Multiplying makes each digit worth more. Which direction leads to greater place values?':'Dividing makes each digit worth less. Which direction leads to smaller place values?'};
 if(String(steps)!==String(s.steps))return {status:'retry',message:'Each factor of 10 moves digits by one column. How many factors of 10 are in '+s.factor+'?'};
 return {status:'correct',message:'Correct. Shift the digits '+s.steps+' '+(s.steps===1?'place':'places')+' '+direction+'.'};
}
function gradeAnswer(s,raw){
 const a=parse(raw,6,6),b=parse(s.answer,6,6);
 if(!a)return {status:'retry',message:'Enter a valid non-negative whole number or decimal.'};
 const p=Math.max(a.precision,b.precision);
 if(a.value*pow10(p-a.precision)!==b.value*pow10(p-b.precision))return {status:'retry',message:'Read the final row from left to right. Include any necessary placeholder zeros and keep the decimal point fixed.'};
 return {status:'correct',message:'Correct. The digits have shifted to the new place values.'};
}
const placeNames={5:'Hundred thousands',4:'Ten thousands',3:'Thousands',2:'Hundreds',1:'Tens',0:'Ones','-1':'Tenths','-2':'Hundredths','-3':'Thousandths','-4':'Ten-thousandths','-5':'Hundred-thousandths','-6':'Millionths'};
function placeValue(p){return p>=0?String(10**p):'0.'+'0'.repeat(-p-1)+'1';}
if(typeof module==='object'&&module.exports)module.exports={parse,scaled,tokens,create,row,gradeMove,gradeAnswer,placeValue};
if(typeof document==='undefined')return;
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setup(){
 const root=document.getElementById('pt-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#pt-'+id),number=get('number'),op=get('operation'),factor=get('factor'),start=get('start'),example=get('example'),feedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),chart=get('chart'),direction=get('direction'),steps=get('steps'),moveForm=get('move-form'),moveFeedback=get('move-feedback'),shiftPhase=get('shift-phase'),shiftPrompt=get('shift-prompt'),shiftBtn=get('shift'),answerPhase=get('answer-phase'),answer=get('answer'),answerForm=get('answer-form'),answerFeedback=get('answer-feedback'),result=get('result'),inverse=get('inverse'),reset=get('reset');
 const examples=[['3.47','multiply','100'],['4.8','divide','100'],['0.06','multiply','1000'],['205','divide','1000'],['120','multiply','10'],['0.405','divide','10'],['999.999','multiply','1000'],['0.001','divide','1000'],['0','multiply','100']];
 let s=null,stage=0,i=0,confirmed=false;
 function say(el,t,status=''){el.textContent=t;el.dataset.outcome=status;}
 function draw(){
  chart.replaceChildren();const scroll=make('div','dc-scroll'),table=make('table','pt-chart');table.style.minWidth=(94+(s.hi-s.lo+1)*82+17)+'px';table.setAttribute('aria-label','Place-value chart with fixed decimal point');
  const head=make('thead'),hr=make('tr');let th=make('th','pt-label','Place value');th.scope='col';hr.append(th);
  for(let p=s.hi;p>=s.lo;p--){
   if(p===-1){let dot=make('th','pt-dot','.');dot.scope='col';hr.append(dot);}
   th=make('th','',placeNames[p]);th.scope='col';th.append(make('span','pt-value',placeValue(p)));hr.append(th);
  }
  head.append(hr);table.append(head);const body=make('tbody');
  for(let k=0;k<=stage;k++){
   const tr=make('tr',k>0&&k===s.steps?'pt-final':'');let label=make('th','pt-label',k===0?'Start':(k===s.steps?'Final':'After '+k+(k===1?' place':' places')));label.scope='row';tr.append(label);
   for(const cell of row(s,k)){
    if(cell.place===-1)tr.append(make('td','pt-dot','.'));
    tr.append(make('td','pt-'+cell.kind,cell.digit));
   }
   body.append(tr);
  }
  table.append(body);scroll.append(table);chart.append(scroll);
 }
 function clearAnswer(){answerPhase.hidden=true;answer.value='';say(answerFeedback,'');result.textContent='';inverse.textContent='';}
 function clearMove(){stage=0;confirmed=false;shiftPhase.hidden=true;shiftBtn.disabled=false;clearAnswer();if(s)draw();}
 function clear(){s=null;panel.hidden=true;chart.replaceChildren();direction.value='';steps.value='';say(moveFeedback,'');clearMove();}
 function load(){
  clear();number.removeAttribute('aria-invalid');
  try{s=create(number.value,op.value,factor.value);}catch(e){say(feedback,e.message,'retry');if(!parse(number.value))number.setAttribute('aria-invalid','true');return;}
  say(feedback,'Predict the direction and number of places before moving the digits.');problem.textContent=s.A.display+' '+(s.sign===1?'×':'÷')+' '+s.factor;panel.hidden=false;draw();
 }
 function showStage(){
  draw();let d=s.sign===1?'left':'right',remaining=s.steps-stage;
  shiftPrompt.textContent=stage===0?'Ready to shift the digits '+d+'.':stage===s.steps?'All '+s.steps+' '+(s.steps===1?'place':'places')+' complete. Read the final row.':'Shifted '+stage+' '+(stage===1?'place':'places')+' '+d+'; '+remaining+' remaining.';
  shiftBtn.disabled=stage===s.steps;shiftBtn.textContent=stage===s.steps?'Movement complete':'Move one place '+d;
  if(stage===s.steps){answerPhase.hidden=false;}
 }
 start.addEventListener('submit',ev=>{ev.preventDefault();load();});
 example.addEventListener('click',()=>{i=(i+1)%examples.length;[number.value,op.value,factor.value]=examples[i];load();});
 reset.addEventListener('click',load);
 number.addEventListener('input',()=>{clear();say(feedback,'Set up the new calculation.');});
 [op,factor].forEach(el=>el.addEventListener('change',()=>{clear();say(feedback,'Set up the new calculation.');}));
 [direction,steps].forEach(el=>el.addEventListener('change',()=>{if(s){clearMove();say(moveFeedback,'');}}));
 moveForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s)return;clearMove();const g=gradeMove(s,direction.value,steps.value);say(moveFeedback,g.message,g.status);
  if(g.status==='correct'){confirmed=true;shiftPhase.hidden=false;showStage();}
 });
 shiftBtn.addEventListener('click',()=>{if(!s||!confirmed||stage>=s.steps)return;stage++;showStage();});
 answer.addEventListener('input',()=>{say(answerFeedback,'');result.textContent='';inverse.textContent='';});
 answerForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||stage!==s.steps||!confirmed)return;const g=gradeAnswer(s,answer.value);say(answerFeedback,g.message,g.status);
  result.textContent=g.status==='correct'?s.A.display+' '+(s.sign===1?'×':'÷')+' '+s.factor+' = '+s.answer:'';
  inverse.textContent=g.status==='correct'?'Check: '+s.answer+' '+(s.sign===1?'÷':'×')+' '+s.factor+' = '+s.A.display+'.':'';
 });
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
