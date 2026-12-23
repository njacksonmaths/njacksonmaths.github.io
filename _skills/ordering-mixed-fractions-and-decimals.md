---
layout: skill
title: Ordering Mixed Fractions and Decimals
skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-mixed-fractions-and-decimals
objective: Compare and order ordinary fractions, mixed numbers, improper fractions and decimals by converting them to a common representation.
hero:
  left: 1 1/4
  right: '1.25'
  caption: Equivalent forms have exactly the same value.
video_id: ''
video_title: Ordering fractions, mixed numbers and decimals
video_plan:
- Recall comparing decimals and fractions. Explain that a fraction, mixed number and decimal may represent exactly the same value.
- Convert simple fractions to terminating decimal forms by division or by generating fractions with denominators 10, 100 or 1000. For example, 3/4 = 75/100 = 0.75.
- Convert mixed numbers by adding the whole-number and fractional parts. Convert improper fractions by division, for example 11/8 = 1.375.
- Place several forms on a common decimal scale. Compare whole numbers first, then tenths, hundredths and thousandths. Read from left to right for ascending order.
- For recurring decimal values, avoid rounding near a boundary; convert the decimal to an exact fraction and use common denominators when useful.
examples:
- heading: Compare a fraction and a decimal
  prompt: Compare 3/4 and 0.7.
  steps:
  - 'Convert the fraction: 3/4 = 75/100 = 0.75.'
  - Write 0.7 as 0.70 to compare the hundredths.
  - 75 hundredths are greater than 70 hundredths.
  answer: 3/4 > 0.7
  note: Trailing zeros after the decimal point do not change the value.
- heading: Compare mixed numbers and decimals
  prompt: Order 1 1/4, 1.2, 7/5 and 1.35 from smallest to greatest.
  steps:
  - 'Convert the mixed number: 1 1/4 = 1.25.'
  - 'Convert the improper fraction: 7/5 = 1.4.'
  - Compare the values 1.25, 1.20, 1.40 and 1.35.
  - Return to the original forms.
  answer: 1.2 < 1 1/4 < 1.35 < 7/5
  note: Compare the values, but write the final order using the original representations.
- heading: Compare decimals with different numbers of digits
  prompt: Order 11/8, 1.39, 1 2/5 and 1.42 from greatest to smallest.
  steps:
  - 11/8 = 1.375; 1 2/5 = 1.4.
  - 'Write the decimals to three places without changing them: 1.375, 1.390, 1.400, 1.420.'
  - Compare digit by digit from the left. Read the values in descending order.
  answer: 1.42 > 1 2/5 > 1.39 > 11/8
  note: More decimal digits do not necessarily mean a greater value.
- heading: Use exact fractions when a decimal would recur
  prompt: Compare 2/3 and 0.67 exactly.
  steps:
  - The fraction 2/3 has a recurring decimal expansion, so do not just round it to 0.67.
  - Convert 0.67 = 67/100.
  - 'Use denominator 300: 2/3 = 200/300 and 67/100 = 201/300.'
  - 200 < 201.
  answer: 2/3 < 0.67
  note: A rounded decimal can conceal a small difference. Comparing exact fractions avoids that problem.
diagnostic:
- prompt: 'Which value is greater: 1 1/4 or 1.05?'
  options:
  - text: 1 1/4
    correct: true
    feedback: Correct. 1 1/4 = 1.25, which is greater than 1.05.
  - text: '1.05'
    correct: false
    feedback: Five hundredths are less than twenty-five hundredths.
  - text: They are equal.
    correct: false
    feedback: A quarter is 0.25, not 0.05.
  - text: They cannot be compared.
    correct: false
    feedback: Convert both to a common representation.
- prompt: Which of these has the same value as 0.5?
  options:
  - text: 1/5
    correct: false
    feedback: One fifth is 0.2.
  - text: 5/100
    correct: false
    feedback: Five hundredths are 0.05.
  - text: 1/2
    correct: true
    feedback: Correct. One half is five tenths.
  - text: 5/1
    correct: false
    feedback: Five divided by one is 5.
- prompt: Ben says 2/3 = 0.67 because he rounded the decimal to two places. Which statement is correct?
  options:
  - text: 'Ben is correct: they are exactly equal.'
    correct: false
    feedback: Rounding produces an approximation, not exact equality.
  - text: 2/3 < 0.67
    correct: true
    feedback: Correct. 2/3 = 200/300 and 0.67 = 201/300.
  - text: 2/3 > 0.67
    correct: false
    feedback: Two thirds are slightly less than 0.67.
  - text: They cannot be compared.
    correct: false
    feedback: Convert 0.67 to 67/100 and use a common denominator.
practice:
- heading: Compare fractions and decimals
  items:
  - prompt: 'Choose the correct symbol: 3/5 ? 0.65.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: 3/5 = 0.6 = 0.60; 0.60 < 0.65.
  - prompt: 'Choose the correct symbol: 7/8 ? 0.875.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '='
    solution: 7 ÷ 8 = 0.875, so the values are equal.
  - prompt: 'Choose the correct symbol: 1 3/10 ? 1.23.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: 1 3/10 = 1.3 = 1.30; 1.30 > 1.23.
  - prompt: 'Choose the correct symbol: 9/4 ? 2.3.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: 9/4 = 2.25; 2.25 < 2.30.
- heading: Order four values
  items:
  - prompt: A = 0.4, B = 3/5, C = 0.35, D = 1/2. Which order lists the values from smallest to greatest?
    answer_type: choice
    choices:
    - A, C, D, B
    - C, A, D, B
    - B, D, A, C
    - C, D, A, B
    answer: C, A, D, B
    solution: 'A = 0.40, B = 0.60, C = 0.35, D = 0.50. Ascending: C, A, D, B.'
  - prompt: A = 1 1/5, B = 1.25, C = 7/6, D = 1.1. Which order lists the values from smallest to greatest?
    answer_type: choice
    choices:
    - D, C, A, B
    - D, A, C, B
    - B, A, C, D
    - C, D, B, A
    answer: D, C, A, B
    solution: 'Use sixtieths: A = 72/60, B = 75/60, C = 70/60, D = 66/60. Ascending: D, C, A, B.'
  - prompt: A = 11/8, B = 1.4, C = 1 1/4, D = 1.38. Which order lists the values from greatest to smallest?
    answer_type: choice
    choices:
    - C, A, D, B
    - B, D, A, C
    - D, B, A, C
    - B, A, D, C
    answer: B, D, A, C
    solution: 'A = 1.375, B = 1.400, C = 1.250, D = 1.380. Descending: B, D, A, C.'
  - prompt: A = 0.625, B = 3/4, C = 0.6, D = 7/10. Which order lists the values from smallest to greatest?
    answer_type: choice
    choices:
    - A, C, D, B
    - C, A, D, B
    - C, B, D, A
    - B, D, A, C
    answer: C, A, D, B
    solution: 'A = 0.625, B = 0.750, C = 0.600, D = 0.700. Ascending: C, A, D, B.'
- heading: Apply and reason
  items:
  - prompt: Leo runs 1 3/8 km and Noor runs 1.4 km. Who runs further?
    answer_type: choice
    choices:
    - Leo
    - Noor
    - They run the same distance.
    answer: Noor
    solution: 1 3/8 = 1.375. Since 1.375 < 1.400, Noor runs further.
  - prompt: 'Choose the correct symbol: 2/3 ? 0.66.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: 'Use a common denominator of 300: 2/3 = 200/300 and 0.66 = 198/300. Hence 2/3 > 0.66.'
  - prompt: 'Choose the correct symbol: 1 1/3 ? 1.34.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: 1 1/3 = 4/3 = 400/300; 1.34 = 134/100 = 402/300. Therefore 1 1/3 < 1.34.
  - prompt: A = 1.18, B = 1 1/5, C = 9/8 and D = 1.21. Which value is the second greatest?
    answer_type: choice
    choices:
    - A
    - B
    - C
    - D
    answer: B
    solution: 'A = 1.18, B = 1.20, C = 1.125 and D = 1.21. Descending: D, B, A, C. The second greatest is B.'
challenge:
  prompt: A mixed number has whole-number part 1 and a proper fractional part with denominator 8 and positive whole-number numerator. It lies strictly between 1.35 and 1.8. Find the number of possible mixed numbers, the smallest and largest possible fractional numerators, and the numerator that gives the value closest to 1.6.
  answer_type: multi_part
  parts:
  - label: Number of possible mixed numbers
    answer_type: integer
    answer: '4'
  - label: Smallest possible numerator
    answer_type: integer
    answer: '3'
  - label: Largest possible numerator
    answer_type: integer
    answer: '6'
  - label: Numerator of the value closest to 1.6
    answer_type: integer
    answer: '5'
  solution: |-
    Consider the eighths: 1/8 = 0.125, 2/8 = 0.25, 3/8 = 0.375, 4/8 = 0.5, 5/8 = 0.625, 6/8 = 0.75 and 7/8 = 0.875.
    Adding one whole gives the eligible values 1.375, 1.5, 1.625 and 1.75. There are four, with smallest numerator 3 and greatest numerator 6.
    Their distances from 1.6 are 0.225, 0.1, 0.025 and 0.15. The closest is 1.625 = 1 5/8, so the numerator is 5.
related:
- kind: Prerequisite
  title: Converting Improper Fractions to Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-improper-fractions-to-mixed-numbers
  description: Interpret fractions involving more than one whole.
- kind: Prerequisite
  title: Comparing Fractions with Different Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-different-denominators
  description: Use common denominators to compare exactly.
- kind: Prerequisite
  title: Converting Fractions to Decimals
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-to-decimals
  description: Rewrite fractions as decimal values.
- kind: Related skill
  title: Ordering Fractions on a Number Line
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-fractions-on-a-number-line
  description: Compare positions on a shared scale.
- kind: Related skill
  title: Comparing Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-common-denominators
  description: Compare numerators when denominators match.
- kind: Related skill
  title: Ordering FDP Values
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--ordering-fdp-values
  description: Extend the approach to percentages.
- kind: Next skill
  title: Finding Unit Fractions of Amounts
  skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-unit-fractions-of-amounts
  description: Find one equal part of a quantity.
---
<style>
.mx-fraction{display:inline-grid!important;grid-template-rows:auto auto;align-items:center;vertical-align:middle;text-align:center;line-height:1.05!important;font-variant-numeric:tabular-nums;min-width:1.12em;margin:0 .09em;white-space:nowrap;font-weight:inherit}
.mx-fraction>.mx-top{display:block;border-bottom:1.5px solid currentColor;padding:0 .15em .11em;line-height:1.1!important}
.mx-fraction>.mx-bottom{display:block;padding:.11em .15em 0;line-height:1.1!important}
.mx-mixed{display:inline-flex!important;align-items:center;vertical-align:middle;gap:.12em;white-space:nowrap;font-variant-numeric:tabular-nums}
.mx-mixed>.mx-whole{display:inline!important;font-size:1.12em;line-height:1.05!important}
.mx-mixed .mx-fraction{font-size:.88em;margin:0}
.hero-equivalence .mx-mixed{justify-content:center}.hero-equivalence .mx-fraction{margin:0 .1em}
.mx-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.mx-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.mx-equation{font-weight:750;font-size:1.25rem;color:#075d55;margin:.8rem 0;text-align:center;line-height:1.6}
.mx-visual{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:10px;margin:10px 0}
.mx-whole-model{border:1px solid #d9e4e8;border-radius:8px;background:white;padding:8px;min-width:0}
.mx-whole-title{font-size:.82rem;font-weight:750;color:#23445e;margin:0 0 6px}
.mx-bar{height:40px;display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));border:2px solid #244b62;border-radius:5px;overflow:hidden;background:#f5f8fa;box-sizing:border-box}
.mx-segment{background:#f5f8fa;border-right:1px solid #708e9f}.mx-segment:last-child{border-right:0}.mx-segment.mx-shaded{background:#137f78}
.mx-bar-caption{font-size:.78rem;color:#526877;margin:5px 0 0}
 

.nl-wrap{margin:12px 0;padding:10px 6px 4px;border:1px solid #d7e2e7;background:#fff;border-radius:10px;overflow-x:auto}
.nl-axis{height:110px;margin:0 21px;position:relative;min-width:290px}
.nl-axis-line{position:absolute;top:64px;left:0;right:0;height:2px;background:#23445e}
.nl-tick{position:absolute;top:57px;width:1px;height:16px;background:#668497;transform:translateX(-50%)}
.nl-tick.major{width:2px;height:22px;top:54px;background:#23445e}
.nl-whole{position:absolute;top:78px;transform:translateX(-50%);font-weight:750;font-size:.88rem;color:#23445e}
.nl-marker{position:absolute;top:58px;transform:translateX(-50%);width:14px;height:14px;border:2px solid white;background:#087c73;border-radius:50%;box-shadow:0 0 0 1px #075d55;z-index:2}
.nl-marker.blue{background:#426ba4;box-shadow:0 0 0 1px #315a91}
.nl-pointer{position:absolute;top:34px;height:23px;width:1px;background:#087c73;transform:translateX(-50%)}
.nl-point-label{position:absolute;top:4px;transform:translateX(-50%);font-size:1.1rem;font-weight:750;white-space:nowrap;color:#075d55;display:flex;align-items:center;justify-content:center;min-height:30px}
.nl-point-label.blue{color:#315a91}
.nl-instruction{color:#526877;font-size:.88rem;margin:7px 0}

.od-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.od-controls{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin:9px 0}
.od-field{display:flex;flex-direction:column;gap:5px;color:#23445e;font-size:.88rem;font-weight:750}
.od-field select,.od-decimal{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;box-sizing:border-box}
.od-decimal{width:100%;max-width:145px;font-size:1.1rem;text-align:center}
.od-decimal[aria-invalid=true]{border-color:#ac761c;background:#fff4e0}
.od-btn{background:#087c73;border:1px solid #087c73;color:white;border-radius:8px;min-height:43px;padding:9px 13px;font-weight:750;cursor:pointer}
.od-btn.secondary{background:white;color:#23445e;border-color:#9ab7bf}.od-btn:disabled{opacity:.5;cursor:not-allowed}
.od-btn:focus-visible,.od-field select:focus-visible,.od-decimal:focus-visible,.od-tile:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.od-panel{margin:14px 0;padding:12px;background:#fff;border:1px solid #cbdbde;border-radius:10px}.od-panel[hidden]{display:none!important}
.od-panel h4{color:#23445e;margin:0 0 10px}
.od-table{width:100%;border-collapse:collapse;table-layout:fixed;text-align:center;margin:.8rem 0;color:#23445e}
.od-table th{font-size:.82rem;text-align:center;color:#526877;background:#f4f7f8}
.od-table th,.od-table td{border-bottom:1px solid #d9e4e8;padding:8px 4px}
.od-table td{font-size:1.12rem;font-weight:700}.od-table th:first-child{width:36px}
.od-table td:last-child{width:40%}
.od-value{display:inline-flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums}
.od-tile-list{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:9px 0}
.od-tile{min-width:78px;min-height:82px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:7px;border:1px solid #9ab7bf;background:white;border-radius:9px;color:#23445e;font-size:1.1rem;font-weight:750;cursor:pointer}
.od-tile:disabled{opacity:.45;cursor:not-allowed}.od-tile:not(:disabled):hover{background:#e4f2ee}
.od-letter,.od-equivalent{font-size:.78rem;color:#526877;font-weight:700}
.od-order{display:flex;align-items:center;flex-wrap:wrap;gap:5px;min-height:55px;padding:9px;border:1px dashed #9ab7bf;border-radius:8px;background:#f6f9fa;margin:9px 0}
.od-order-chip{display:inline-flex;gap:4px;align-items:center;padding:6px 8px;background:#e4f2ee;border:1px solid #bfd9d2;border-radius:6px;color:#075d55;font-weight:750}
.od-feedback{min-height:1.45em;font-weight:700;color:#526877;margin:.65rem 0}
.od-feedback[data-outcome=correct]{color:#075d55}.od-feedback[data-outcome=retry]{color:#855617}
.od-result{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;min-height:1.5rem;color:#075d55;font-size:1.17rem;font-weight:750}
.od-caption{font-size:.88rem;color:#526877}
.od-line .nl-axis{min-width:300px}.od-line .nl-whole{font-size:.79rem}
.od-example-table{width:100%;border-collapse:collapse;text-align:center;margin:10px 0;font-variant-numeric:tabular-nums}
.od-example-table th,.od-example-table td{padding:8px;border-bottom:1px solid #cfdde2}
.od-example-table th{color:#23445e;background:#e9f1f3}
@media(max-width:420px){.od-explorer,.od-panel{padding:9px}.od-tile{min-width:64px}.od-table td{font-size:1rem}.od-table th:first-child{width:25px}}
</style>
<div class="knowledge-text">
<h3>Different forms, same scale</h3>
<p>Fractions, mixed numbers and decimals can describe the same value. To compare them, choose a common representation. For fractions with terminating decimals, converting to decimals is often convenient.</p>
<div class="mx-model"><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="75 over 100"><span class="mx-top" aria-hidden="true">75</span><span class="mx-bottom" aria-hidden="true">100</span></span> = 0.75</p><p class="mx-equation"><span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> = 1.25</p><p class="mx-equation"><span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span> = 1.4</p><p>A mixed number represents its whole-number part plus its fractional part. An improper fraction can be converted by dividing the numerator by the denominator.</p></div>
<h3>Compare the decimals digit by digit</h3>
<div class="mx-model"><p>Order 1.1, <span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span>, <span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span> and 1.5 from smallest to greatest. Convert all values to decimals and line up the place values. Trailing zeros are helpful, but they do not change the value.</p><table class="od-example-table"><thead><tr><th scope="col">Original value</th><th scope="col">Equivalent decimal</th></tr></thead><tbody><tr><td>1.1</td><td>1.10</td></tr><tr><td><span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span></td><td>1.25</td></tr><tr><td><span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span></td><td>1.40</td></tr><tr><td>1.5</td><td>1.50</td></tr></tbody></table><div class="nl-wrap od-line" role="img" aria-label="Number line from 1.0 to 1.6 in tenths. Four points are placed at 1.1, 1.25, 1.4 and 1.5."><div class="nl-axis"><div class="nl-axis-line"></div><span class="nl-tick major" style="left:0.0000000%"></span><span class="nl-whole" style="left:0.0000000%">1.0</span><span class="nl-tick major" style="left:16.6666667%"></span><span class="nl-whole" style="left:16.6666667%">1.1</span><span class="nl-tick major" style="left:33.3333333%"></span><span class="nl-whole" style="left:33.3333333%">1.2</span><span class="nl-tick major" style="left:50.0000000%"></span><span class="nl-whole" style="left:50.0000000%">1.3</span><span class="nl-tick major" style="left:66.6666667%"></span><span class="nl-whole" style="left:66.6666667%">1.4</span><span class="nl-tick major" style="left:83.3333333%"></span><span class="nl-whole" style="left:83.3333333%">1.5</span><span class="nl-tick major" style="left:100.0000000%"></span><span class="nl-whole" style="left:100.0000000%">1.6</span><span class="nl-pointer" style="left:16.6666667%"></span><span class="nl-marker" style="left:16.6666667%"></span><span class="nl-point-label" style="left:16.6666667%">1.1</span><span class="nl-pointer" style="left:41.6666667%"></span><span class="nl-marker blue" style="left:41.6666667%"></span><span class="nl-point-label blue" style="left:41.6666667%"><span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span></span><span class="nl-pointer" style="left:66.6666667%"></span><span class="nl-marker" style="left:66.6666667%"></span><span class="nl-point-label" style="left:66.6666667%"><span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span></span><span class="nl-pointer" style="left:83.3333333%"></span><span class="nl-marker blue" style="left:83.3333333%"></span><span class="nl-point-label blue" style="left:83.3333333%">1.5</span></div></div><p class="mx-equation">1.1 &lt; <span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> &lt; <span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span> &lt; 1.5</p><p>Read from left to right for ascending order, and from right to left for descending order.</p></div>
<h3>When fractions do not terminate as decimals</h3>
<p>If a fraction has a recurring decimal, rounding may hide a small difference. Instead, convert the decimal to a fraction and find a common denominator.</p>
<div class="mx-model"><p>Compare <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> and 0.67. Rewrite the decimal as <span class="mx-fraction" aria-label="67 over 100"><span class="mx-top" aria-hidden="true">67</span><span class="mx-bottom" aria-hidden="true">100</span></span> and use denominator 300.</p><p class="mx-equation"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="200 over 300"><span class="mx-top" aria-hidden="true">200</span><span class="mx-bottom" aria-hidden="true">300</span></span> &nbsp; &nbsp; 0.67 = <span class="mx-fraction" aria-label="201 over 300"><span class="mx-top" aria-hidden="true">201</span><span class="mx-bottom" aria-hidden="true">300</span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> &lt; 0.67</p><p>Although two thirds round to 0.67 to two decimal places, they are not exactly equal.</p></div>
<h3>Explore converting and ordering values</h3>
<p>Each set contains four values. Enter exact decimal equivalents for the fractions or mixed numbers. Once all conversions are correct, select the original values in ascending order. If two values are equal, either can come first.</p>
<div class="od-explorer" id="od-explorer"><div class="od-controls"><label class="od-field" for="od-round">Choose a set<select id="od-round"><option value="0">Set 1 – Proper fractions</option><option value="1">Set 2 – Values greater than one</option><option value="2">Set 3 – Decimals and fractions</option><option value="3">Set 4 – Close values</option><option value="4">Set 5 – Equivalent values</option><option value="5">Set 6 – Mixed numbers beyond two</option><option value="6">Set 7 – Thousandths and hundredths</option><option value="7">Set 8 – Comparing tenths and hundredths</option></select></label><button class="od-btn secondary" type="button" id="od-next">Next set</button><button class="od-btn secondary" type="button" id="od-reset">Reset set</button></div>
<div class="od-panel"><h4>1. Convert to decimals</h4><form id="od-form" novalidate><table class="od-table"><thead><tr><th scope="col">ID</th><th scope="col">Original value</th><th scope="col">Decimal equivalent</th></tr></thead><tbody id="od-rows"></tbody></table><button class="od-btn" type="submit">Check conversions</button></form><p class="od-feedback" id="od-feedback" role="status" aria-live="polite"></p></div>
<div class="od-panel" id="od-step2" hidden><h4>2. Order the original values</h4><p class="od-caption">Select each value from smallest to greatest. The decimal equivalent is shown beneath the original value.</p><div class="od-tile-list" id="od-tiles"></div><div class="od-order" id="od-order" aria-label="Your chosen order" aria-live="polite"></div><div class="od-controls"><button class="od-btn secondary" type="button" id="od-undo">Undo last</button><button class="od-btn secondary" type="button" id="od-clear">Clear order</button><button class="od-btn" type="button" id="od-check">Check order</button></div><p class="od-feedback" id="od-order-feedback" role="status" aria-live="polite"></p><div class="od-result" id="od-result" aria-live="polite"></div></div>
<noscript><p>The activity requires JavaScript. Complete the worked examples and use the static diagrams above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> comparing the number of decimal digits rather than their place values. For example, 1.4 = 1.400, so 1.4 is greater than 1.375. Do not round values when an exact comparison is required.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall converting fractions to decimals, interpreting mixed numbers and comparing fractions using common denominators.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 ['0.7','3/4','0.65','4/5'],
 ['1 1/4','1.2','7/5','1.35'],
 ['0.5','3/8','7/10','0.45'],
 ['1.39','11/8','1.42','1 2/5'],
 ['1.25','5/4','1.2','1 1/2'],
 ['2 3/8','2.4','9/4','2.35'],
 ['0.125','1/5','0.18','3/20'],
 ['1.05','1 1/8','6/5','1.1']
];
function rational(s){
 s=String(s).trim();let m;
 if((m=s.match(/^(\d+)\s+(\d+)\/(\d+)$/))){const w=Number(m[1]),n=Number(m[2]),d=Number(m[3]);if(!d||n>=d)throw Error('Invalid mixed number.');return {n:w*d+n,d};}
 if((m=s.match(/^(\d+)\/(\d+)$/))){const n=Number(m[1]),d=Number(m[2]);if(!d)throw Error('Invalid fraction.');return {n,d};}
 if((m=s.match(/^(\d*)(?:\.(\d+))?$/))&&(m[1]||m[2])){const k=(m[2]||'').length;if(k>6||m[1].length>5)throw Error('Too many digits.');const d=10**k,n=Number(m[1]||0)*d+Number(m[2]||0);return {n,d};}
 throw Error('Enter a number in decimal notation.');
}
function cmp(a,b){return Math.sign(a.n*b.d-b.n*a.d);}
function dec(r){
 let pow=1,k=0;while((r.n*pow)%r.d!==0&&k<6){pow*=10;k++;}
 if((r.n*pow)%r.d!==0)throw Error('Non-terminating decimal.');
 const i=r.n*pow/r.d;if(k===0)return String(i);const str=String(i).padStart(k+1,'0');return str.slice(0,-k)+'.'+str.slice(-k);
}
function gradeDecimal(value,entered){
 if(!/^\s*(?:\d+(?:\.\d+)?|\.\d+)\s*$/.test(String(entered)))return {status:'retry',message:'Enter a decimal number.'};
 try{return cmp(rational(value),rational(entered))===0?{status:'correct',message:'Correct.'}:{status:'retry',message:'Divide the numerator by the denominator, and include any complete wholes.'};}
 catch{return {status:'retry',message:'Enter a decimal number with up to six decimal places.'};}
}
function sortIndices(values){return values.map((s,i)=>({v:rational(s),i})).sort((a,b)=>cmp(a.v,b.v)).map(x=>x.i);}
function gradeOrder(values,indices){
 if(indices.length!==values.length||new Set(indices).size!==values.length||indices.some(i=>!Number.isInteger(i)||i<0||i>=values.length))return {status:'retry',message:'Select every value exactly once.'};
 for(let i=1;i<indices.length;i++)if(cmp(rational(values[indices[i-1]]),rational(values[indices[i]]))>0)return {status:'retry',message:'The values are not yet in ascending order. Compare the whole-number parts first, then tenths, hundredths and thousandths.'};
 return {status:'correct',message:'Correct. The values are ordered from smallest to greatest. Equal values may appear in either order.'};
}
function tokens(text){
 const re=/(?<![\w/])(?:(\d+)[ \u00a0]+)?(\d+|\?)\s*\/\s*(\d+|\?)(?![\w/])/g;
 const out=[];let i=0;
 for(const m of String(text).matchAll(re)){if(m.index>i)out.push({text:text.slice(i,m.index)});out.push({whole:m[1]??null,n:m[2],d:m[3]});i=m.index+m[0].length;}
 if(i<text.length)out.push({text:text.slice(i)});return out;
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function frac(n,d){
 const f=el('span','mx-fraction');f.setAttribute('aria-label',n+' over '+d);const top=el('span','mx-top',n),bottom=el('span','mx-bottom',d);
 top.setAttribute('aria-hidden','true');bottom.setAttribute('aria-hidden','true');f.append(top,bottom);return f;
}
function mixed(w,n,d){
 const m=el('span','mx-mixed');m.setAttribute('aria-label',w+' and '+n+' over '+d);
 const whole=el('span','mx-whole',w),f=frac(n,d);whole.setAttribute('aria-hidden','true');f.setAttribute('aria-hidden','true');m.append(whole,f);return m;
}
function formatNode(node){
 if(node.nodeType===3){const ts=tokens(node.nodeValue);if(!ts.some(t=>t.n!==undefined))return;const fragment=document.createDocumentFragment();
  for(const t of ts)fragment.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));node.replaceWith(fragment);return;
 }
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry,.mx-fraction-entry'))return;
 for(const child of [...node.childNodes])formatNode(child);
}
const displaySelectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback,.answer-hint';
function formatDisplays(){for(const e of document.querySelectorAll(displaySelectors))formatNode(e);}
if(typeof module==='object'&&module.exports)module.exports={rounds,rational,cmp,dec,gradeDecimal,sortIndices,gradeOrder,tokens};
if(typeof document==='undefined')return;
function value(s){const box=el('span','od-value');for(const t of tokens(s))box.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));return box;}
function setup(){
 formatDisplays();if(typeof MutationObserver==='function')new MutationObserver(formatDisplays).observe(document.body,{subtree:true,childList:true,characterData:true});
 const panel=document.getElementById('od-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#od-'+id),round=get('round'),next=get('next'),reset=get('reset'),rows=get('rows'),form=get('form'),feedback=get('feedback'),step2=get('step2'),tiles=get('tiles'),order=get('order'),undo=get('undo'),clear=get('clear'),check=get('check'),orderFeedback=get('order-feedback'),result=get('result');
 const letters=['A','B','C','D'];let values=rounds[0],fields=[],chosen=[],converted=false,finished=false;
 function say(node,msg,status=''){node.textContent=msg;node.dataset.outcome=status;}
 function drawOrder(){
  tiles.replaceChildren();order.replaceChildren();result.replaceChildren();
  for(const [i,s] of values.entries()){
   const b=el('button','od-tile');b.type='button';b.setAttribute('aria-label','Select '+letters[i]+', value '+s);b.disabled=finished||chosen.includes(i);
   b.append(el('span','od-letter',letters[i]),value(s),el('span','od-equivalent',dec(rational(s))));b.addEventListener('click',()=>{if(finished||chosen.includes(i))return;chosen.push(i);drawOrder();say(orderFeedback,'Select all four values, then check the order.');});tiles.append(b);
  }
  if(chosen.length===0)order.append(el('span','od-caption','Your ascending order will appear here.'));
  else for(const [j,i] of chosen.entries()){
   if(j)order.append(el('span','od-caption','→'));
   const chip=el('span','od-order-chip');chip.append(el('span','od-letter',letters[i]),value(values[i]));order.append(chip);
  }
  undo.disabled=clear.disabled=finished||chosen.length===0;check.disabled=finished||chosen.length!==values.length;
 }
 function clearOrder(){converted=false;finished=false;chosen=[];step2.hidden=true;tiles.replaceChildren();order.replaceChildren();result.replaceChildren();say(orderFeedback,'');}
 function load(){
  values=rounds[Number(round.value)]||rounds[0];rows.replaceChildren();fields=[];clearOrder();say(feedback,'Enter the exact decimal equivalents of the fractions.');
  for(const [i,s] of values.entries()){
   const tr=el('tr'),l=el('td',null,letters[i]),given=el('td'),answer=el('td');given.append(value(s));
   if(s.includes('/')){const input=el('input','od-decimal');input.type='text';input.inputMode='decimal';input.autocomplete='off';input.maxLength=12;input.setAttribute('aria-label','Decimal equivalent of '+letters[i]);input.placeholder='Decimal';input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');clearOrder();say(feedback,'Check the decimal equivalents.');});answer.append(input);fields.push({input,s});}
   else answer.append(el('span','od-equivalent',s));
   tr.append(l,given,answer);rows.append(tr);
  }
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();clearOrder();let ok=true;
  for(const {input,s} of fields){const g=gradeDecimal(s,input.value);if(g.status==='correct')input.removeAttribute('aria-invalid');else{input.setAttribute('aria-invalid','true');ok=false;}}
  if(!ok){say(feedback,'Check the highlighted values. Divide the numerator by its denominator and add any complete wholes.','retry');return;}
  converted=true;step2.hidden=false;drawOrder();say(feedback,'Correct. All values are now in decimal form.','correct');say(orderFeedback,'Select the values in ascending order. Equal values can go in either order.');
 });
 undo.addEventListener('click',()=>{if(!converted||finished)return;chosen.pop();drawOrder();say(orderFeedback,'Continue selecting values.');});
 clear.addEventListener('click',()=>{if(!converted||finished)return;chosen=[];drawOrder();say(orderFeedback,'Select the smallest value first.');});
 check.addEventListener('click',()=>{if(!converted||finished)return;const g=gradeOrder(values,chosen);say(orderFeedback,g.message,g.status);if(g.status==='correct'){finished=true;drawOrder();for(const [j,i] of chosen.entries()){if(j)result.append(document.createTextNode(cmp(rational(values[chosen[j-1]]),rational(values[i]))===0?' = ':' < '));result.append(value(values[i]));}}});
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%rounds.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
