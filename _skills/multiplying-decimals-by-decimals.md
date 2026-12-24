---
layout: skill
title: Multiplying Decimals by Decimals
skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-decimals-by-decimals
objective: Multiply two decimals by scaling both factors to integers, multiplying, then dividing the product by the combined scale factor.
hero:
  left: 2.34 × 1.5
  right: '3.51'
  caption: Add the numbers of decimal places to find the combined scale.
video_id: ''
video_title: Multiplying decimals by decimals
video_plan:
- Use a hundredths grid to show 0.6 × 0.4 as the overlap of six tenths and four tenths; count 24 hundredths.
- 'Explain why scaling both factors changes the product by the product of their scale factors. Example: 2.34 × 1.5 becomes 234 × 15, so divide by 1000.'
- Model long multiplication with integer factors before restoring the decimal scale. Explicitly show place-value zeros in partial products.
- Include leading zeros, trailing zeros, multiplying by a decimal less than one, and zero as a factor.
- Estimate using sensible rounded values and compare the product with the original factors. Multiplication does not always make quantities larger.
examples:
- heading: Multiply tenths by tenths
  prompt: Calculate 0.6 × 0.4.
  steps:
  - 6 tenths multiplied by 4 tenths gives 24 hundredths.
  - Alternatively, calculate 6 × 4 = 24.
  - The factors have one decimal place each. Divide by 100.
  answer: '0.24'
  note: Two positive factors less than one have a product smaller than both.
- heading: Different numbers of decimal places
  prompt: Calculate 2.34 × 1.5.
  steps:
  - 'Scale by 100 and 10: 234 × 15.'
  - 234 × 5 = 1170 and 234 × 10 = 2340.
  - 'Add: 1170 + 2340 = 3510.'
  - The combined scale factor is 1000. Divide 3510 by 1000.
  answer: '3.51'
  note: 3.510 and 3.51 represent the same value.
- heading: Use leading zeros
  prompt: Calculate 0.08 × 0.03.
  steps:
  - 'Scale each factor by 100: 8 × 3 = 24.'
  - The combined scale factor is 100 × 100 = 10000.
  - Divide 24 by 10000.
  answer: '0.0024'
  note: Write enough zeros to make four decimal places.
- heading: Simplify trailing zeros
  prompt: Calculate 1.2 × 0.35.
  steps:
  - Scale 1.2 to 12 and 0.35 to 35.
  - 12 × 35 = 420.
  - 'Divide by 1000: 0.420. Remove the unnecessary trailing zero.'
  answer: '0.42'
  note: Do not remove zeros between other digits or change the place value.
diagnostic:
- prompt: How many decimal places in the scaled-back product of 2.35 × 0.6, before removing any trailing zeros?
  options:
  - text: '1'
    correct: false
    feedback: The second factor has one decimal place, but include both factors.
  - text: '2'
    correct: false
    feedback: The first factor has two decimal places, but include both.
  - text: '3'
    correct: true
    feedback: Correct. Two plus one gives three decimal places.
  - text: '6'
    correct: false
    feedback: Add the numbers of decimal places; do not multiply them.
- prompt: What is 0.07 × 0.4?
  options:
  - text: '0.28'
    correct: false
    feedback: The combined scale factor is 1000, not 100.
  - text: '0.028'
    correct: true
    feedback: Correct. 7 × 4 = 28, then divide by 1000.
  - text: '2.8'
    correct: false
    feedback: The decimal point is misplaced.
  - text: '0.0028'
    correct: false
    feedback: This divides the product by 10000 instead of 1000.
- prompt: Which statement about 4.6 × 0.8 is true?
  options:
  - text: The product is greater than 4.6.
    correct: false
    feedback: Multiplying a positive number by a factor below one reduces it.
  - text: The product must be less than 0.8.
    correct: false
    feedback: Because 4.6 is greater than one, the product is greater than 0.8.
  - text: The product equals 4.6.
    correct: false
    feedback: Only multiplication by one leaves a positive number unchanged.
  - text: The product is less than 4.6 but greater than 0.8.
    correct: true
    feedback: Correct. Multiplying 4.6 by 0.8 makes it smaller, and multiplying 0.8 by 4.6 makes it larger.
practice:
- heading: Multiply decimals
  items:
  - prompt: Calculate 0.4 × 0.7.
    answer_type: decimal
    answer: '0.28'
    solution: 'Scale 0.4 to 4 and 0.7 to 7. Calculate 4 × 7 = 28. The factors have 1 and 1 decimal places, so divide the product by 100: 28 ÷ 100 = 0.28.'
  - prompt: Calculate 2.3 × 0.8.
    answer_type: decimal
    answer: '1.84'
    solution: 'Scale 2.3 to 23 and 0.8 to 8. Calculate 23 × 8 = 184. The factors have 1 and 1 decimal places, so divide the product by 100: 184 ÷ 100 = 1.84.'
  - prompt: Calculate 1.6 × 2.4.
    answer_type: decimal
    answer: '3.84'
    solution: 'Scale 1.6 to 16 and 2.4 to 24. Calculate 16 × 24 = 384. The factors have 1 and 1 decimal places, so divide the product by 100: 384 ÷ 100 = 3.84.'
  - prompt: Calculate 0.09 × 0.6.
    answer_type: decimal
    answer: '0.054'
    solution: 'Scale 0.09 to 9 and 0.6 to 6. Calculate 9 × 6 = 54. The factors have 2 and 1 decimal places, so divide the product by 1000: 54 ÷ 1000 = 0.054.'
- heading: Scale and multiply more challenging decimals
  items:
  - prompt: Calculate 3.24 × 1.5.
    answer_type: decimal
    answer: '4.860'
    solution: 'Scale 3.24 to 324 and 1.5 to 15. Calculate 324 × 15 = 4860. The factors have 2 and 1 decimal places, so divide the product by 1000: 4860 ÷ 1000 = 4.860.'
  - prompt: Calculate 0.36 × 0.25.
    answer_type: decimal
    answer: '0.0900'
    solution: 'Scale 0.36 to 36 and 0.25 to 25. Calculate 36 × 25 = 900. The factors have 2 and 2 decimal places, so divide the product by 10000: 900 ÷ 10000 = 0.0900.'
  - prompt: Calculate 4.08 × 2.75.
    answer_type: decimal
    answer: '11.2200'
    solution: 'Scale 4.08 to 408 and 2.75 to 275. Calculate 408 × 275 = 112200. The factors have 2 and 2 decimal places, so divide the product by 10000: 112200 ÷ 10000 = 11.2200.'
  - prompt: Calculate 0.072 × 0.08.
    answer_type: decimal
    answer: '0.00576'
    solution: 'Scale 0.072 to 72 and 0.08 to 8. Calculate 72 × 8 = 576. The factors have 3 and 2 decimal places, so divide the product by 100000: 576 ÷ 100000 = 0.00576.'
- heading: Apply in context
  items:
  - prompt: A rectangle is 3.5 m long and 1.8 m wide. Find its area in square metres.
    answer_type: decimal
    answer: '6.3'
    solution: '35 × 18 = 630. Divide by 100: 6.30 = 6.3 square metres.'
  - prompt: Apples cost £3.75 per kilogram. Find the cost of 2.4 kg in pounds, to two decimal places.
    answer_type: decimal
    answer: '9.00'
    solution: '375 × 24 = 9000. Divide by 1000: £9.00.'
    decimal_places: 2
  - prompt: A ribbon is 7.25 m long. A new ribbon is 0.6 times its length. Find the length of the new ribbon in metres.
    answer_type: decimal
    answer: '4.35'
    solution: '725 × 6 = 4350. Divide by 1000: 4.350 = 4.35 m.'
  - prompt: Given that 48 × 125 = 6000, calculate 0.48 × 0.125.
    answer_type: decimal
    answer: '0.06'
    solution: 'There are two decimal places in 0.48 and three in 0.125. Divide 6000 by 100000: 0.06000 = 0.06.'
challenge:
  prompt: A decimal has the form 0.?6, where ? represents one missing digit. Its product with 1.25 is 0.70. Find the missing digit and the original decimal. Then multiply both original factors by 10 and find their new product.
  answer_type: multi_part
  parts:
  - label: Missing digit
    answer_type: integer
    answer: '5'
  - label: Original decimal
    answer_type: decimal
    answer: '0.56'
  - label: New product
    answer_type: decimal
    answer: '70'
  solution: |-
    Scaling both original factors by 100 gives integer factors of the form ?6 and 125. Their product must equal 0.70 × 10000 = 7000.
    7000 ÷ 125 = 56, so the missing digit is 5 and the original decimal is 0.56.
    If both original factors are multiplied by 10, the product is multiplied by 10 × 10 = 100.
    5.6 × 12.5 = 0.70 × 100 = 70.
related:
- kind: Prerequisite
  title: Multiplying Decimals by Integers
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-decimals-by-integers
  description: Use written integer multiplication and restore a decimal scale.
- kind: Prerequisite
  title: Multiplying and Dividing by Powers of Ten
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
  description: Scale numbers using powers of ten.
- kind: Related skill
  title: Bounds for Multiplication and Division
  skill_id: skill-number--accuracy-and-estimation--upper-and-lower-bounds--bounds-for-multiplication-and-division
  description: Apply decimal multiplication to upper and lower bounds.
- kind: Related skill
  title: Dividing by Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-by-decimals
  description: Scale the dividend and divisor to keep the quotient unchanged.
- kind: Next skill
  title: Dividing Decimals by Integers
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--dividing-decimals-by-integers
  description: Apply decimal place value to written division.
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


.dm-table{table-layout:fixed;border-collapse:collapse;width:100%;max-width:660px;margin:0 auto;background:white;color:#23445e;font-variant-numeric:tabular-nums}
.dm-table th,.dm-table td{border:1px solid #cbdde3;text-align:center;padding:7px 4px;line-height:1.3}
.dm-table thead th{background:#eaf3f2;color:#365a6b;font-size:.76rem}
.dm-table .dm-label{width:92px;background:#edf5f5;font-size:.76rem;text-align:left;padding-left:8px}
.dm-table td{height:36px;font-size:1.16rem;font-weight:700}
.dm-table .dm-active{background:#fff1cb!important;outline:2px solid #c0954b;outline-offset:-2px}
.dm-table .dm-carry{font-size:.8rem;height:25px;color:#1a766c}
.dm-table .dm-shift{background:#e6f3ee;color:#1d6a65}
.dm-table .dm-result td,.dm-table .dm-result th{border-top:3px solid #244b62;background:#eff6f4;color:#075d55;font-weight:800}
.dm-place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0;max-width:620px}
.dm-place-card{background:white;border:1px solid #cbdde3;border-radius:8px;padding:8px;color:#23445e;text-align:center;font-size:.88rem;font-weight:750}
.dm-tokens{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:4px;min-height:58px;margin:7px 0}
.dm-token{display:flex;align-items:center;justify-content:center;border:1px solid #426ba4;border-radius:4px;background:#e3edf8;font-size:.75rem;color:#23445e;height:28px;min-width:28px;padding:2px;box-sizing:border-box}
.dm-token.tenth{background:#d9eee8;border-color:#137f78}
.dm-token.hundredth{background:#fff0d9;border-color:#c0954b}
.dm-phase{border-top:1px solid #cadce0;padding-top:12px;margin-top:12px}
.dm-phase[hidden],.dc-toolbar[hidden]{display:none!important}
.dm-phase h4{margin:0 0 7px;color:#23445e;font-size:1rem}
.dm-scale{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;color:#23445e;font-weight:750;font-size:1.17rem;margin:10px 0}
.dm-scale-step{background:#e6f3ee;color:#075d55;padding:6px 10px;border-radius:7px}
.dm-partials{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}
.dm-partial{background:#f7fafb;border:1px solid #cbdde3;border-radius:8px;padding:9px;color:#23445e;font-weight:750}
@media(max-width:420px){.dm-table th.dm-label{width:76px}.dm-table td{font-size:1.03rem;padding:5px 2px}.dm-place-card{padding:5px}.dm-token{height:24px;min-width:24px;font-size:.67rem}}

.dx-area-wrap{max-width:370px;margin:12px auto}
.dx-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));width:100%;aspect-ratio:1;border:2px solid #244b62;background:#f7fafb;overflow:hidden;border-radius:5px;box-sizing:border-box}
.dx-cell{border-right:1px solid #91a7b2;border-bottom:1px solid #91a7b2;min-width:0;min-height:0}
.dx-first{background:#a8d6cf}.dx-second{background:repeating-linear-gradient(135deg,#e3eaf9 0,#e3eaf9 5px,#a7bce0 5px,#a7bce0 8px)}.dx-overlap{background:repeating-linear-gradient(135deg,#087c73 0,#087c73 5px,#225365 5px,#225365 8px)}.dx-blank{background:#f7fafb}
.dx-axis{text-align:center;font-weight:750;color:#23445e;margin:6px 0}
.dx-range{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:10px;margin:10px 0}
.dx-range .dc-field{min-width:0;background:white;border:1px solid #cbdde3;border-radius:8px;padding:10px}
.dx-range input[type=range]{width:100%;accent-color:#087c73;padding:4px 0;border:0}
.dx-scales{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr));gap:10px;margin:10px 0}
.dx-factor-card{background:#f7fafb;border:1px solid #cbdde3;border-radius:8px;padding:10px;min-width:0}
.dx-factor-card h5{font-size:1rem;color:#23445e;margin:0 0 6px;font-weight:750}
.dx-factor-card .dc-field{min-width:0;margin:7px 0}
.dx-factor-card input{width:100%}
@media(max-width:420px){.dx-area-wrap{max-width:300px}}
</style>
<div class="knowledge-text">
<h3>Multiply tenths using an area model</h3>
<p>Multiplying two decimals can mean finding a decimal fraction of another decimal quantity. Divide a unit square into ten columns and ten rows. Each small square is one hundredth of the whole.</p>
<div class="dc-model"><p><strong>Calculate 0.6 × 0.4.</strong> Select 6 columns out of 10 and 4 rows out of 10. The overlapping squares represent the product.</p><div class="dx-area-wrap"><p class="dx-axis">Columns: 0.6</p><div class="dx-grid" role="img" aria-label="6 selected columns, 4 selected rows, 24 overlapping cells of 100"><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-overlap"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-second"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-first"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div><div class="dx-cell dx-blank"></div></div><p class="dx-axis">Rows: 0.4</p></div><div class="dc-legend"><span><i class="dx-first"></i>First factor only</span><span><i class="dx-second"></i>Second factor only</span><span><i class="dx-overlap"></i>Overlap (product)</span><span><i class="dx-blank"></i>Neither</span></div><p>There are 24 overlapping squares out of 100. The product is 24 hundredths.</p><p class="dc-equation">0.6 × 0.4 = 0.24</p></div>
<div class="dc-explorer" id="dx-area">
<p><strong>Explore tenths × tenths.</strong> Move the sliders to change the selected columns and rows. Notice how the overlapping area changes.</p>
<div class="dx-range"><label class="dc-field" for="dx-a">Columns: <output id="dx-aout">0.6</output><input type="range" id="dx-a" min="0" max="10" step="1" value="6"></label><label class="dc-field" for="dx-b">Rows: <output id="dx-bout">0.4</output><input type="range" id="dx-b" min="0" max="10" step="1" value="4"></label></div>
<div class="dx-area-wrap" id="dx-grid"></div><div class="dc-legend"><span><i class="dx-first"></i>First factor only</span><span><i class="dx-second"></i>Second factor only</span><span><i class="dx-overlap"></i>Overlap (product)</span><span><i class="dx-blank"></i>Neither</span></div><p id="dx-caption" class="dc-note" aria-live="polite"></p><p id="dx-equation" class="dc-equation" aria-live="polite"></p><noscript><p>Use the static area model above when JavaScript is unavailable.</p></noscript></div>
<h3>Scale both factors to integers</h3>
<p>Multiplying the first factor by 100 and the second factor by 10 makes the product 100 × 10 = 1000 times as large. After multiplying the integers, divide the result by 1000 to restore the scale.</p>
<div class="dc-model"><p><strong>Calculate 2.34 × 1.5.</strong></p><div class="dm-scale"><span>2.34 × 1.5</span><span class="dm-scale-step">Scale both →</span><span>234 × 15</span></div><div class="dc-scroll"><table class="dm-table" style="min-width:268px"><thead><tr><th class="dm-label" scope="col">Place value</th><th scope="col">1000</th><th scope="col">100</th><th scope="col">10</th><th scope="col">1</th></tr></thead><tbody><tr class=""><th class="dm-label" scope="row">Integer</th><td class=""></td><td class="">2</td><td class="">3</td><td class="">4</td></tr><tr class=""><th class="dm-label" scope="row">× 15</th><td class=""></td><td class=""></td><td class="">1</td><td class="">5</td></tr><tr class=""><th class="dm-label" scope="row">× 5</th><td class="">1</td><td class="">1</td><td class="">7</td><td class="">0</td></tr><tr class=""><th class="dm-label" scope="row">× 10</th><td class="">2</td><td class="">3</td><td class="">4</td><td class="dm-shift">0</td></tr><tr class="dm-result"><th class="dm-label" scope="row">Sum</th><td class="">3</td><td class="">5</td><td class="">1</td><td class="">0</td></tr></tbody></table></div><div class="dm-scale"><span>3510</span><span class="dm-scale-step">÷ 1000 →</span><span>3.510 = 3.51</span></div><p>There are two decimal places in 2.34 and one in 1.5. The integer product must therefore be divided by 1000, which makes three decimal places before removing any trailing zeros.</p></div>
<h3>Leading zeros and trailing zeros</h3>
<div class="dc-model"><p><strong>Calculate 0.08 × 0.03.</strong> Both numbers have two decimal places.</p><p class="dc-equation">8 × 3 = 24</p><p class="dc-equation">24 ÷ 10000 = 0.0024</p><p>Use leading zeros to make the required four decimal places.</p><p><strong>Calculate 1.2 × 0.35.</strong></p><p class="dc-equation">12 × 35 = 420</p><p class="dc-equation">420 ÷ 1000 = 0.420 = 0.42</p><p>Trailing zeros after the last decimal digit can be removed without changing the value.</p></div>
<h3>Check the size of your result</h3>
<p>Estimate the product using rounded factors. Multiplying a positive number by a decimal between zero and one makes it smaller. For example, 4.6 × 0.8 is less than 4.6, but greater than 0.8. Multiplying by zero gives zero.</p>
<h3>Explore written decimal multiplication</h3>
<p>Enter two non-negative numbers up to 99.999, with at most three decimal places each. Work through the scaling, the integer multiplication and the final decimal product. If a scaled factor has several digits, complete each partial product before adding them.</p>
<div class="dc-explorer" id="dm-explorer">
<form class="dc-toolbar" id="dm-start-form" novalidate>
<label class="dc-field" for="dm-a">First decimal<input id="dm-a" type="text" inputmode="decimal" maxlength="6" value="2.34" autocomplete="off"></label>
<label class="dc-field" for="dm-b">Second decimal<input id="dm-b" type="text" inputmode="decimal" maxlength="6" value="1.5" autocomplete="off"></label>
<button class="dc-btn" type="submit">Set up calculation</button><button class="dc-btn secondary" type="button" id="dm-example">Try another example</button>
</form><p class="dc-feedback" id="dm-setup-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="dm-panel" hidden>
<p id="dm-problem" class="dc-equation"></p>
<div class="dm-phase" id="dm-scale-step"><h4>1. Scale both factors to integers</h4><p id="dm-scale-prompt"></p><form id="dm-scale-form" novalidate><div class="dx-scales">
<div class="dx-factor-card"><h5 id="dm-label-a">First factor</h5><label class="dc-field" for="dm-places-a">Decimal places<input id="dm-places-a" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label><label class="dc-field" for="dm-integer-a">Scaled integer<input id="dm-integer-a" type="text" inputmode="numeric" maxlength="5" autocomplete="off"></label></div>
<div class="dx-factor-card"><h5 id="dm-label-b">Second factor</h5><label class="dc-field" for="dm-places-b">Decimal places<input id="dm-places-b" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label><label class="dc-field" for="dm-integer-b">Scaled integer<input id="dm-integer-b" type="text" inputmode="numeric" maxlength="5" autocomplete="off"></label></div></div>
<button class="dc-btn" type="submit">Check scaling</button></form><p class="dc-feedback" id="dm-scale-feedback" role="status" aria-live="polite"></p></div>
<div class="dm-phase" id="dm-multiply-step" hidden><h4>2. Complete the integer multiplication</h4><div id="dm-table"></div><p class="dc-column-prompt" id="dm-column-prompt"></p><form class="dc-toolbar" id="dm-column-form" novalidate><label class="dc-field dc-short" for="dm-digit">Answer digit<input id="dm-digit" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label><label class="dc-field dc-short" for="dm-carry">Carry to left<input id="dm-carry" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label><button class="dc-btn" type="submit">Check column</button></form><p class="dc-feedback" id="dm-column-feedback" role="status" aria-live="polite"></p></div>
<div class="dm-phase" id="dm-sum-step" hidden><h4>3. Find the integer product</h4><p id="dm-partial-label" class="dc-column-prompt"></p><form class="dc-toolbar" id="dm-sum-form" novalidate><label class="dc-field" for="dm-sum">Integer product<input id="dm-sum" type="text" inputmode="numeric" maxlength="10" autocomplete="off"></label><button class="dc-btn" type="submit">Check integer product</button></form><p class="dc-feedback" id="dm-sum-feedback" role="status" aria-live="polite"></p></div>
<div class="dm-phase" id="dm-final-step" hidden><h4 id="dm-final-heading">Restore the decimal scale</h4><p id="dm-final-prompt" class="dc-column-prompt"></p><form class="dc-toolbar" id="dm-final-form" novalidate><label class="dc-field" for="dm-total-places">Total decimal places before removing trailing zeros<input id="dm-total-places" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label><label class="dc-field" for="dm-answer">Decimal product<input id="dm-answer" type="text" inputmode="decimal" maxlength="14" autocomplete="off"></label><button class="dc-btn" type="submit">Check answer</button></form><p class="dc-feedback" id="dm-final-feedback" role="status" aria-live="polite"></p></div>
<p id="dm-result" class="dc-equation" aria-live="polite"></p></div>
<button class="dc-btn secondary" type="button" id="dm-reset">Reset calculation</button><noscript><p>The interactive activity requires JavaScript. Use the worked models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> counting the decimal places in only one factor. 0.4 × 0.7 = 0.28, not 2.8. Both factors are scaled by 10, so divide the integer product by 100.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplying decimals by integers, and multiplying and dividing by powers of ten.</p></div>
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
function readInt(raw,max=9){const s=String(raw).trim();return new RegExp('^\\d{1,'+max+'}$').test(s)?Number(s):null;}
function formatScaled(n,p){const s=String(n).padStart(p+1,'0');return p?s.slice(0,-p)+'.'+s.slice(-p):s;}
function digits(n){return [...String(n)].reverse().map(Number);}
function create(a,b){
 const A=parseDecimal(a,2,3),B=parseDecimal(b,2,3);
 if(!A||!B)throw Error('Enter two non-negative numbers up to 99.999, with at most three decimal places each.');
 const multiplicand=digits(A.value),multiplier=digits(B.value),width=multiplicand.length+multiplier.length,p=A.precision+B.precision;
 const rows=multiplier.map((digit,shift)=>({digit,shift,index:0,carry:Array(multiplicand.length+1).fill(0),out:Array.from({length:width},(_,i)=>i<shift?0:null),done:false}));
 return {A,B,p,scale:10**p,multiplicand,multiplier,width,rows,rowIndex:0,done:false,product:A.value*B.value};
}
function gradeScale(s,pa,ia,pb,ib){
 const x=readInt(pa,1),y=readInt(pb,1),a=readInt(ia,5),b=readInt(ib,5);
 if(x!==s.A.precision||y!==s.B.precision)return {status:'retry',message:'Count the digits to the right of each decimal point, including zeros.'};
 if(a!==s.A.value||b!==s.B.value)return {status:'retry',message:'Scale each factor by its own power of ten. Keep all digits in order.'};
 return {status:'correct',message:'Correct. Use the integer calculation '+s.A.value+' × '+s.B.value+'.'};
}
function areaCells(a,b){
 if(![a,b].every(x=>Number.isInteger(x)&&x>=0&&x<=10))throw Error('Choose between zero and ten rows or columns.');
 return Array.from({length:10},(_,r)=>Array.from({length:10},(_,c)=>c<a&&r<b?'overlap':c<a?'first':r<b?'second':'blank'));
}
function expected(s){
 if(s.done)return null;const r=s.rows[s.rowIndex],i=r.index,d=s.multiplicand[i],carry=r.carry[i],t=d*r.digit+carry;
 return {digit:t%10,carry:Math.floor(t/10),t,d,m:r.digit,oldCarry:carry,i,shift:r.shift};
}
function gradeColumn(s,d,c){
 if(s.done)return {status:'retry',message:'The written multiplication is complete.'};
 const e=expected(s);
 if(!/^\d$/.test(String(d).trim())||!/^\d$/.test(String(c).trim()))return {status:'retry',message:'Enter one digit for the answer and one digit for the carry (use zero if there is no carry).'};
 if(Number(d)!==e.digit)return {status:'retry',message:'Multiply the highlighted digit and add any carry. Write the ones digit of that total.'};
 if(Number(c)!==e.carry)return {status:'retry',message:'The answer digit is correct. Write the tens digit of this column total as the carry.'};
 return {status:'correct',message:'Correct.'};
}
function rowValue(r){return r.out.reduce((n,d,i)=>n+(d===null?0:d)*10**i,0);}
function advance(s,d,c){
 const g=gradeColumn(s,d,c);if(g.status!=='correct')return g;
 const r=s.rows[s.rowIndex],e=expected(s);r.out[e.i+e.shift]=e.digit;r.carry[e.i+1]=e.carry;r.index++;
 if(r.index===s.multiplicand.length){
  if(e.carry>0)r.out[e.i+e.shift+1]=e.carry;
  r.done=true;s.rowIndex++;
  if(s.rowIndex===s.rows.length)s.done=true;
 }
 return g;
}
function gradeSum(s,raw){
 if(!s.done)return {status:'retry',message:'Complete the partial products first.'};
 if(readInt(raw,10)!==s.product)return {status:'retry',message:'Add the completed partial products, keeping their place-value positions.'};
 return {status:'correct',message:'Correct. Now restore the decimal scale.'};
}
function gradeFinal(s,places,raw){
 if(!s.done)return {status:'retry',message:'Complete the integer multiplication first.'};
 if(readInt(places,1)!==s.p)return {status:'retry',message:'Add the numbers of decimal places in the two original factors.'};
 const v=parseDecimal(raw,5,8);if(!v)return {status:'retry',message:'Enter a non-negative decimal or whole-number answer.'};
 const p=Math.max(v.precision,s.p);
 if(v.value*10**(p-v.precision)!==s.product*10**(p-s.p))return {status:'retry',message:'Divide the integer product by '+s.scale+'. Check the decimal point and use leading zeros if needed.'};
 return {status:'correct',message:'Correct. The original decimal scale has been restored.'};
}
if(typeof module==='object'&&module.exports)module.exports={parseDecimal,readInt,formatScaled,digits,create,gradeScale,areaCells,expected,gradeColumn,rowValue,advance,gradeSum,gradeFinal};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setupArea(){
 const root=document.getElementById('dx-area');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#dx-'+id),a=get('a'),b=get('b'),ao=get('aout'),bo=get('bout'),grid=get('grid'),caption=get('caption'),equation=get('equation');
 function draw(){
  const A=Number(a.value),B=Number(b.value);ao.textContent=formatScaled(A,1);bo.textContent=formatScaled(B,1);
  grid.replaceChildren();const board=el('div','dx-grid');board.setAttribute('role','img');board.setAttribute('aria-label',A+' columns and '+B+' rows selected; '+(A*B)+' overlapping cells of 100.');
  for(const c of areaCells(A,B).flat())board.append(el('div','dx-cell dx-'+c));grid.append(board);
  caption.textContent=A*B+' overlapping cells out of 100 equal cells.';
  equation.textContent=formatScaled(A,1)+' × '+formatScaled(B,1)+' = '+formatScaled(A*B,2);
 }
 a.addEventListener('input',draw);b.addEventListener('input',draw);draw();
}
function setup(){
 setupArea();
 const root=document.getElementById('dm-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#dm-'+id),a=get('a'),b=get('b'),startForm=get('start-form'),example=get('example'),setupFeedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),scaleStep=get('scale-step'),scalePrompt=get('scale-prompt'),pa=get('places-a'),ia=get('integer-a'),pb=get('places-b'),ib=get('integer-b'),la=get('label-a'),lb=get('label-b'),scaleForm=get('scale-form'),scaleFeedback=get('scale-feedback'),multiplyStep=get('multiply-step'),tableWrap=get('table'),columnPrompt=get('column-prompt'),columnForm=get('column-form'),digit=get('digit'),carry=get('carry'),columnFeedback=get('column-feedback'),sumStep=get('sum-step'),partialLabel=get('partial-label'),sum=get('sum'),sumForm=get('sum-form'),sumFeedback=get('sum-feedback'),finalStep=get('final-step'),finalHeading=get('final-heading'),finalPrompt=get('final-prompt'),totalPlaces=get('total-places'),answer=get('answer'),finalForm=get('final-form'),finalFeedback=get('final-feedback'),result=get('result'),reset=get('reset');
 const examples=[['2.34','1.5'],['0.08','0.03'],['1.2','0.35'],['4.08','2.75'],['0.072','0.08'],['2.50','1.20'],['0.6','0.4'],['4.2','0.0'],['12.03','4.25']];
 let s=null,exampleIndex=0,scaleOK=false,sumOK=false;
 function say(node,message,status=''){node.textContent=message;node.dataset.outcome=status;}
 function clearFinal(){sumOK=false;finalStep.hidden=true;totalPlaces.value='';totalPlaces.removeAttribute('aria-invalid');answer.value='';answer.removeAttribute('aria-invalid');result.textContent='';say(finalFeedback,'');}
 function clearSum(){sumStep.hidden=true;sum.value='';sum.removeAttribute('aria-invalid');say(sumFeedback,'');clearFinal();}
 function clearMultiply(){scaleOK=false;multiplyStep.hidden=true;columnForm.hidden=false;digit.value='';carry.value='';tableWrap.replaceChildren();say(columnFeedback,'');clearSum();}
 function clear(){s=null;panel.hidden=true;clearMultiply();for(const f of [pa,ia,pb,ib]){f.value='';f.removeAttribute('aria-invalid');}say(scaleFeedback,'');}
 function load(){
  clear();a.removeAttribute('aria-invalid');b.removeAttribute('aria-invalid');
  try{s=create(a.value,b.value);}catch(err){say(setupFeedback,err.message,'retry');if(!parseDecimal(a.value,2,3))a.setAttribute('aria-invalid','true');if(!parseDecimal(b.value,2,3))b.setAttribute('aria-invalid','true');return;}
  say(setupFeedback,'Calculation ready.','correct');problem.textContent=s.A.display+' × '+s.B.display;la.textContent='First factor: '+s.A.display;lb.textContent='Second factor: '+s.B.display;scalePrompt.textContent='For each factor, count the decimal places and enter the integer made by scaling it by the matching power of ten.';panel.hidden=false;say(scaleFeedback,'Keep each digit in the same order.');
 }
 function makeTable(){
  tableWrap.replaceChildren();const scroll=el('div','dc-scroll'),table=el('table','dm-table');table.style.minWidth=(92+s.width*44)+'px';table.setAttribute('aria-label','Written multiplication using integer place values');
  const head=el('thead'),hr=el('tr'),ht=el('th','dm-label','Place value');ht.scope='col';hr.append(ht);
  for(let i=s.width-1;i>=0;i--){const th=el('th','',i<4?String(10**i):'10'+['⁰','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'][i]);th.scope='col';th.setAttribute('aria-label',String(10**i));hr.append(th);}head.append(hr);table.append(head);
  const body=el('tbody'),active=s.done?null:s.rows[s.rowIndex];
  function row(label,fn,cls=''){const tr=el('tr',cls),th=el('th','dm-label',label);th.scope='row';tr.append(th);
   for(let i=s.width-1;i>=0;i--){const [v,c]=fn(i);tr.append(el('td',c||'',v===null||v===undefined?'':v));}body.append(tr);}
  if(active)row('Carry',i=>[active.carry[i]||'','dm-carry'+(i===active.index?' dm-active':'')]);
  row('Integer',i=>[s.multiplicand[i],active&&i===active.index?'dm-active':'']);
  row('× Multiplier',i=>[s.multiplier[i],active&&i===active.shift?'dm-active':'']);
  for(const [j,r] of s.rows.entries()){
   const at=r===active?r.index+r.shift:-1;let significant=false;
   row('× '+(r.digit*10**r.shift),i=>{
    let n=r.out[i];if(r.done&&!significant&&i>r.shift&&n===0)n=null;if(n!==null&&n!==0)significant=true;
    return [n,(i<r.shift?'dm-shift':'')+(i===at?' dm-active':'')];
   },r.done&&s.rows.length===1?'dm-result':'');
  }
  if(sumOK&&s.rows.length>1){const d=digits(s.product);row('Sum',i=>[d[i],''],'dm-result');}
  table.append(body);scroll.append(table);tableWrap.append(scroll);
 }
 function showFinal(){
  sumOK=true;makeTable();finalStep.hidden=false;finalHeading.textContent=(s.rows.length>1?'4. ':'3. ')+'Restore the decimal scale';
  finalPrompt.textContent='The integer product is '+s.product+'. Add the decimal places from both original factors to find the combined scale. Then write the decimal product.';
  totalPlaces.value='';totalPlaces.removeAttribute('aria-invalid');answer.value='';answer.removeAttribute('aria-invalid');say(finalFeedback,'Check the position of the decimal point.');
 }
 function current(){
  makeTable();digit.value='';carry.value='';digit.removeAttribute('aria-invalid');carry.removeAttribute('aria-invalid');
  if(s.done){
   columnForm.hidden=true;columnPrompt.textContent='The written multiplication is complete.';
   if(s.rows.length>1){sumStep.hidden=false;partialLabel.textContent=s.rows.map(rowValue).join(' + ')+' = ?';say(sumFeedback,'Add all the partial products.');}
   else showFinal();
   return;
  }
  columnForm.hidden=false;const e=expected(s),r=s.rows[s.rowIndex];
  columnPrompt.textContent=(s.rows.length>1?(r.shift===0?'Ones partial product. ':['Ones','Tens','Hundreds','Thousands','Ten-thousands'][r.shift]+' partial product (shift '+r.shift+' place'+(r.shift===1?'':'s')+' left). '):'')+e.d+' × '+e.m+(e.oldCarry?' + '+e.oldCarry+' carried':'')+'. Enter the answer digit and carry (0 if none).';
 }
 startForm.addEventListener('submit',ev=>{ev.preventDefault();load();});
 for(const x of [a,b])x.addEventListener('input',()=>{clear();say(setupFeedback,'Choose Set up calculation to use the new numbers.');});
 example.addEventListener('click',()=>{exampleIndex=(exampleIndex+1)%examples.length;[a.value,b.value]=examples[exampleIndex];load();});
 reset.addEventListener('click',load);
 for(const x of [pa,ia,pb,ib])x.addEventListener('input',()=>{if(!s)return;clearMultiply();x.removeAttribute('aria-invalid');say(scaleFeedback,'Check the decimal places and scaled integer.');});
 scaleForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s)return;clearMultiply();s=create(a.value,b.value);const g=gradeScale(s,pa.value,ia.value,pb.value,ib.value);say(scaleFeedback,g.message,g.status);
  if(g.status!=='correct'){for(const f of [pa,ia,pb,ib])f.setAttribute('aria-invalid','true');return;}
  for(const f of [pa,ia,pb,ib])f.removeAttribute('aria-invalid');scaleOK=true;multiplyStep.hidden=false;say(columnFeedback,'Start with the rightmost digit.');current();
 });
 for(const x of [digit,carry])x.addEventListener('input',()=>{digit.removeAttribute('aria-invalid');carry.removeAttribute('aria-invalid');say(columnFeedback,'Check this column.');});
 columnForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||!scaleOK||s.done)return;
  const before=s.rowIndex,g=advance(s,digit.value,carry.value);say(columnFeedback,g.message,g.status);
  if(g.status!=='correct'){digit.setAttribute('aria-invalid','true');carry.setAttribute('aria-invalid','true');return;}
  current();say(columnFeedback,s.done?'Correct. All partial products are complete.':s.rowIndex!==before?'Correct. Move to the next digit of the multiplier, shifting the partial product one more place left.':'Correct. Move one column left.','correct');
 });
 sum.addEventListener('input',()=>{clearFinal();makeTable();sum.removeAttribute('aria-invalid');say(sumFeedback,'Check the sum of the partial products.');});
 sumForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||!scaleOK||!s.done||s.rows.length<2)return;clearFinal();const g=gradeSum(s,sum.value);say(sumFeedback,g.message,g.status);
  if(g.status!=='correct'){sum.setAttribute('aria-invalid','true');makeTable();return;}sum.removeAttribute('aria-invalid');showFinal();
 });
 for(const f of [totalPlaces,answer])f.addEventListener('input',()=>{result.textContent='';f.removeAttribute('aria-invalid');say(finalFeedback,'Check the final decimal product.');});
 finalForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||!scaleOK||!sumOK)return;const g=gradeFinal(s,totalPlaces.value,answer.value);say(finalFeedback,g.message,g.status);result.textContent='';
  if(g.status==='correct'){totalPlaces.removeAttribute('aria-invalid');answer.removeAttribute('aria-invalid');result.textContent=s.A.display+' × '+s.B.display+' = '+formatScaled(s.product,s.p);}
  else if(readInt(totalPlaces.value,1)!==s.p)totalPlaces.setAttribute('aria-invalid','true');else answer.setAttribute('aria-invalid','true');
 });
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
