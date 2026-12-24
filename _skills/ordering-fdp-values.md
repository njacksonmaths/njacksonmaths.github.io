---
layout: skill
title: Ordering FDP Values
skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--ordering-fdp-values
objective: Compare and order fractions, decimals and percentages by converting them to a common representation, recognising equivalent values and avoiding rounding errors.
hero:
  left: 3/5 = 0.6
  right: 60%
  caption: Three representations of the same value.
video_id: ''
video_title: Ordering fractions, decimals and percentages
video_plan:
- Recall common fraction, decimal and percentage equivalences and show that they occupy the same position on a number line.
- Convert fractions to decimals by division, and percentages to decimals by dividing by 100. Compare aligned place values.
- Order a collection of FDP values from smallest to greatest and from greatest to smallest. Record the original forms in the final answer.
- Include decimal percentages, percentages greater than 100%, and equivalent values. Use equality for ties.
- Compare recurring values exactly using a common denominator rather than rounding, for example 2/3 and 67%.
examples:
- heading: Compare equivalent representations
  prompt: Compare 3/5, 0.6 and 60%.
  steps:
  - 3 ÷ 5 = 0.6.
  - 60 ÷ 100 = 0.6.
  - All three are exactly the same value.
  answer: 3/5 = 0.6 = 60%
  note: Different representations do not necessarily represent different values.
- heading: Order from smallest to greatest
  prompt: Order 45%, 3/5, 0.25 and 0.8 from smallest to greatest.
  steps:
  - 45% = 0.45 and 3/5 = 0.6.
  - 'Write all values as decimals: 0.45, 0.60, 0.25 and 0.80.'
  - Compare the tenths, then the hundredths. Return to the original forms.
  answer: 0.25 < 45% < 3/5 < 0.8
  note: Read a number line from left to right for ascending order.
- heading: Order from greatest to smallest
  prompt: Order 145%, 1.405, 7/5 and 1 3/8 from greatest to smallest.
  steps:
  - 145% = 1.450, 7/5 = 1.400 and 1 3/8 = 1.375.
  - Compare 1.450, 1.405, 1.400 and 1.375.
  - Record the original representations in descending order.
  answer: 145% > 1.405 > 7/5 > 1 3/8
  note: Remember 100% represents one whole.
- heading: Use exact fractions instead of rounding
  prompt: Compare 2/3 and 67%.
  steps:
  - 2/3 has a recurring decimal expansion, so rounding it to 0.67 would hide the difference.
  - 67% = 67/100. Use a common denominator of 300.
  - 2/3 = 200/300 and 67/100 = 201/300.
  - 'Compare the numerators: 200 is less than 201.'
  answer: 2/3 < 67%
  note: A rounded decimal is not necessarily equal to the original value.
diagnostic:
- prompt: Which of these values is greatest?
  options:
  - text: 3/5
    correct: true
    feedback: Correct. Three fifths is 0.60.
  - text: 58%
    correct: false
    feedback: 58% is 0.58.
  - text: '0.59'
    correct: false
    feedback: 0.59 is slightly smaller than 0.6.
  - text: '0.06'
    correct: false
    feedback: 0.06 is six hundredths, not six tenths.
- prompt: Which percentage is equivalent to 0.075?
  options:
  - text: 75%
    correct: false
    feedback: 75% is 0.75.
  - text: 0.75%
    correct: false
    feedback: 0.75% is 0.0075.
  - text: 7.5%
    correct: true
    feedback: Correct. Multiply 0.075 by 100.
  - text: 0.075%
    correct: false
    feedback: This is 100 times smaller than 0.075.
- prompt: Which statement is exactly correct?
  options:
  - text: 2/3 = 67%
    correct: false
    feedback: Rounding 2/3 to 0.67 does not make the two values equal.
  - text: 2/3 < 67%
    correct: true
    feedback: Correct. Compare 200/300 and 201/300.
  - text: 2/3 > 67%
    correct: false
    feedback: Two thirds is slightly less than 67%.
  - text: They cannot be compared.
    correct: false
    feedback: Use equivalent fractions with a common denominator.
practice:
- heading: Compare two FDP values
  items:
  - prompt: 'Choose the correct symbol: 3/5 ? 65%.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: 3/5 = 0.6 and 65% = 0.65, so 0.60 < 0.65.
  - prompt: 'Choose the correct symbol: 0.375 ? 37.5%.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '='
    solution: 37.5 ÷ 100 = 0.375. The values are equal.
  - prompt: 'Choose the correct symbol: 0.08 ? 0.8%.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: 0.8% = 0.008. Compare 0.080 > 0.008.
  - prompt: 'Choose the correct symbol: 5/4 ? 120%.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: 5/4 = 1.25 and 120% = 1.2. Hence 1.25 > 1.20.
- heading: Order four FDP values
  items:
  - prompt: A = 45%, B = 3/5, C = 0.25, D = 0.8. Which order lists the values from smallest to greatest?
    answer_type: choice
    choices:
    - A, C, B, D
    - C, A, B, D
    - D, B, A, C
    - C, B, A, D
    answer: C, A, B, D
    solution: 'A = 0.45, B = 0.60, C = 0.25, D = 0.80. Ascending: C, A, B, D.'
  - prompt: A = 0.72, B = 7/10, C = 75%, D = 0.705. Which order lists the values from smallest to greatest?
    answer_type: choice
    choices:
    - D, B, A, C
    - B, A, D, C
    - B, D, A, C
    - C, A, D, B
    answer: B, D, A, C
    solution: 'A = 0.720, B = 0.700, C = 0.750, D = 0.705. Ascending: B, D, A, C.'
  - prompt: A = 125%, B = 1.2, C = 11/8, D = 1.38. Which order lists the values from greatest to smallest?
    answer_type: choice
    choices:
    - C, D, A, B
    - D, C, A, B
    - B, A, C, D
    - D, A, C, B
    answer: D, C, A, B
    solution: 'A = 1.250, B = 1.200, C = 1.375, D = 1.380. Descending: D, C, A, B.'
  - prompt: A = 0.005, B = 0.8%, C = 1/100, D = 0.006. Which order lists the values from smallest to greatest?
    answer_type: choice
    choices:
    - A, B, D, C
    - A, D, B, C
    - B, A, D, C
    - C, B, D, A
    answer: A, D, B, C
    solution: 'A = 0.005, B = 0.008, C = 0.010, D = 0.006. Ascending: A, D, B, C.'
- heading: Apply and compare exactly
  items:
  - prompt: 'Choose the correct symbol: 2/3 ? 66%.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: 'Use denominator 300: 2/3 = 200/300 and 66% = 198/300. Hence 2/3 > 66%.'
  - prompt: 'Choose the correct symbol: 1/6 ? 16.7%.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: 'Use denominator 3000: 1/6 = 500/3000 and 16.7% = 167/1000 = 501/3000. Hence 1/6 < 16.7%.'
  - prompt: Four events have probabilities A = 0.42, B = 2/5, C = 45% and D = 0.405. Which event is most likely?
    answer_type: choice
    choices:
    - A
    - B
    - C
    - D
    answer: C
    solution: The decimals are 0.42, 0.40, 0.45 and 0.405. The greatest is 0.45, which is 45%.
  - prompt: A = 140%, B = 11/8, C = 1.405 and D = 1.35. Which value is the second greatest?
    answer_type: choice
    choices:
    - A
    - B
    - C
    - D
    answer: A
    solution: 'A = 1.400, B = 1.375, C = 1.405, D = 1.350. Descending: C, A, B, D. The second greatest is A.'
challenge:
  prompt: A whole-number percentage p% lies strictly between 3/8 and 0.425. Find the smallest and greatest possible whole-number values of p, the number of possible values, and the value of p that gives a proportion closest to 5/12.
  answer_type: multi_part
  parts:
  - label: Smallest possible p
    answer_type: integer
    answer: '38'
  - label: Greatest possible p
    answer_type: integer
    answer: '42'
  - label: Number of possible values
    answer_type: integer
    answer: '5'
  - label: p closest to 5/12
    answer_type: integer
    answer: '42'
  solution: |-
    3/8 = 37.5% and 0.425 = 42.5%. The possible whole-number percentages are 38%, 39%, 40%, 41% and 42%.
    There are five, with p from 38 to 42.
    5/12 = 125/300. Compare 41% = 123/300 and 42% = 126/300. The difference of 1/300 for 42% is smaller than the difference of 2/300 for 41%, so p = 42.
related:
- kind: Prerequisite
  title: Comparing Fractions with Different Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-different-denominators
  description: Compare exact values using a common denominator.
- kind: Prerequisite
  title: Converting Decimals and Percentages
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-decimals-and-percentages
  description: Convert between decimals and percentages by scaling by 100.
- kind: Prerequisite
  title: Converting Fractions and Percentages
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-and-percentages
  description: Rewrite fractions in percentage form.
- kind: Related skill
  title: Ordering Mixed Fractions and Decimals
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-mixed-fractions-and-decimals
  description: Compare improper fractions, mixed numbers and decimals.
- kind: Related skill
  title: Comparing Event Likelihoods
  skill_id: skill-probability--probability-foundations--probability-language-and-scales--comparing-event-likelihoods
  description: Order probabilities expressed in different representations.
- kind: Related skill
  title: Common FDP Equivalences
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--common-fdp-equivalences
  description: Recall equivalent fractions, decimals and percentages.
- kind: Next skill
  title: Recognising Terminating and Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--recognising-terminating-and-recurring-decimals
  description: Distinguish exact finite decimals from repeating decimals.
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

.od-line .nl-axis{min-width:560px;margin:0 27px}
.od-line .nl-point-label{font-size:1rem}
.od-equivalent .mx-fraction{font-size:1.15em;color:#075d55}
.od-exact-entry{display:inline-grid;grid-template-rows:auto 2px auto;gap:5px;text-align:center;align-items:center;max-width:100px;width:100%}
.od-exact-rule{height:2px;background:#23445e;width:100%}
.od-exact-den{font-size:.93rem;font-weight:750;color:#23445e}
.od-conversion-note{font-size:.87rem;color:#526877;margin:7px 0}
.od-tile{min-width:100px}.od-tile .od-equivalent{display:flex;align-items:center;gap:3px;min-height:24px}
.od-result .od-value{flex-shrink:0}
@media(max-width:420px){.od-tile{min-width:76px}.od-field select{max-width:100%}.od-exact-entry{width:85px}}
</style>
<div class="knowledge-text">
<h3>Fractions, decimals and percentages share a scale</h3>
<p>Different representations can have exactly the same value. For example, one whole is 1 as a decimal, 100% as a percentage and <span class="mx-fraction" aria-label="1 over 1"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">1</span></span> as a fraction.</p>
<div class="mx-model"><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> = 0.6 = 60%</p><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 8"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 0.125 = 12.5%</p><p>To compare different forms, convert them to a common representation. Use exact decimals where possible.</p></div>
<h3>Convert to decimals and order on a number line</h3>
<div class="mx-model"><p><strong>Order 45%, <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span>, 0.25 and 0.8 from smallest to greatest.</strong></p><p>Divide the percentage number by 100 and divide the numerator of the fraction by its denominator. Add trailing zeros if useful for comparing place values.</p><table class="od-example-table"><thead><tr><th scope="col">Original value</th><th scope="col">Equivalent decimal</th></tr></thead><tbody><tr><td>45%</td><td>0.45</td></tr><tr><td><span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span></td><td>0.60</td></tr><tr><td>0.25</td><td>0.25</td></tr><tr><td>0.8</td><td>0.80</td></tr></tbody></table><div class="nl-wrap od-line" role="img" aria-label="Number line from zero to one in tenths. Points at 0.25, 45 percent, 3 fifths and 0.8."><div class="nl-axis"><div class="nl-axis-line"></div><span class="nl-tick major" style="left:0%"></span><span class="nl-whole" style="left:0%">0.0</span><span class="nl-tick major" style="left:10%"></span><span class="nl-whole" style="left:10%">0.1</span><span class="nl-tick major" style="left:20%"></span><span class="nl-whole" style="left:20%">0.2</span><span class="nl-tick major" style="left:30%"></span><span class="nl-whole" style="left:30%">0.3</span><span class="nl-tick major" style="left:40%"></span><span class="nl-whole" style="left:40%">0.4</span><span class="nl-tick major" style="left:50%"></span><span class="nl-whole" style="left:50%">0.5</span><span class="nl-tick major" style="left:60%"></span><span class="nl-whole" style="left:60%">0.6</span><span class="nl-tick major" style="left:70%"></span><span class="nl-whole" style="left:70%">0.7</span><span class="nl-tick major" style="left:80%"></span><span class="nl-whole" style="left:80%">0.8</span><span class="nl-tick major" style="left:90%"></span><span class="nl-whole" style="left:90%">0.9</span><span class="nl-tick major" style="left:100%"></span><span class="nl-whole" style="left:100%">1.0</span><span class="nl-pointer" style="left:25%"></span><span class="nl-marker" style="left:25%"></span><span class="nl-point-label" style="left:25%">0.25</span><span class="nl-pointer" style="left:45%"></span><span class="nl-marker blue" style="left:45%"></span><span class="nl-point-label blue" style="left:45%">45%</span><span class="nl-pointer" style="left:60%"></span><span class="nl-marker" style="left:60%"></span><span class="nl-point-label" style="left:60%"><span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span></span><span class="nl-pointer" style="left:80%"></span><span class="nl-marker blue" style="left:80%"></span><span class="nl-point-label blue" style="left:80%">0.8</span></div></div><p class="mx-equation">0.25 &lt; 45% &lt; <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> &lt; 0.8</p><p class="mx-note">Read from left to right for ascending order, or right to left for descending order. Give the final answer using the original representations.</p></div>
<h3>Compare close values and values beyond one whole</h3>
<div class="mx-model"><p><strong>Order 145%, 1.405, <span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span> and <span class="mx-mixed" aria-label="1 and 3 over 8"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></span> from greatest to smallest.</strong></p><table class="od-example-table"><thead><tr><th scope="col">Original value</th><th scope="col">Equivalent decimal</th></tr></thead><tbody><tr><td>145%</td><td>1.450</td></tr><tr><td>1.405</td><td>1.405</td></tr><tr><td><span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span></td><td>1.400</td></tr><tr><td><span class="mx-mixed" aria-label="1 and 3 over 8"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></span></td><td>1.375</td></tr></tbody></table><p>Compare one place value at a time, starting with the whole-number part. Trailing zeros help align the digits.</p><p class="mx-equation">145% &gt; 1.405 &gt; <span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span> &gt; <span class="mx-mixed" aria-label="1 and 3 over 8"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></span></p></div>
<h3>Recognise equal values</h3>
<p>If two or more values share the same equivalent decimal or fraction, they are equal. Do not invent an order between equal values.</p>
<div class="mx-model"><p class="mx-equation">0.58 &lt; 0.6 = 60% = <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span></p><p>When listing values in order, the equal values can appear in any order next to one another.</p></div>
<h3>Use a common denominator for recurring decimals</h3>
<p>Rounding to the same decimal value does not mean two values are exactly equal. If a fraction gives a recurring decimal, use a common denominator instead.</p>
<div class="mx-model"><p><strong>Compare <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> and 67% exactly.</strong> Rewrite 67% as <span class="mx-fraction" aria-label="67 over 100"><span class="mx-top" aria-hidden="true">67</span><span class="mx-bottom" aria-hidden="true">100</span></span>, then use denominator 300.</p><table class="od-example-table"><thead><tr><th scope="col">Original value</th><th scope="col">Equivalent fraction</th></tr></thead><tbody><tr><td><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></td><td><span class="mx-fraction" aria-label="200 over 300"><span class="mx-top" aria-hidden="true">200</span><span class="mx-bottom" aria-hidden="true">300</span></span></td></tr><tr><td>67%</td><td><span class="mx-fraction" aria-label="201 over 300"><span class="mx-top" aria-hidden="true">201</span><span class="mx-bottom" aria-hidden="true">300</span></span></td></tr></tbody></table><p class="mx-equation"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> &lt; 67%</p><p class="mx-note">Two thirds is slightly less than 67%, even though its value rounds to 0.67 to two decimal places.</p></div>
<h3>Explore ordering FDP values</h3>
<p>Choose a set of four values and select the direction of ordering. For terminating values, enter the exact decimal equivalents. For sets containing recurring values, enter numerators with the given common denominator. Then select the original values in order. Equivalent values may appear in either order.</p>
<div class="od-explorer" id="of-explorer">
<div class="od-controls"><label class="od-field" for="of-round">Choose a set<select id="of-round"><option value="0">Set 1 – Benchmark values</option><option value="1">Set 2 – Tenths and hundredths</option><option value="2">Set 3 – Two pairs of equivalent values</option><option value="3">Set 4 – Greater than one</option><option value="4">Set 5 – Three equivalent values</option><option value="5">Set 6 – Decimal percentages</option><option value="6">Set 7 – Close values greater than one</option><option value="7">Set 8 – Percentages around one percent</option><option value="8">Set 9 – Recurring comparison</option><option value="9">Set 10 – Recurring mixed numbers and percentages</option><option value="10">Set 11 – Close exact values</option></select></label><label class="od-field" for="of-direction">Order<select id="of-direction"><option value="asc">Smallest to greatest</option><option value="desc">Greatest to smallest</option></select></label><button class="od-btn secondary" type="button" id="of-next">Next set</button><button class="od-btn secondary" type="button" id="of-reset">Reset set</button></div>
<div class="od-panel"><h4 id="of-conversion-heading">1. Convert to decimals</h4><p class="od-conversion-note" id="of-conversion-note"></p><form id="of-form" novalidate><table class="od-table"><thead><tr><th scope="col">ID</th><th scope="col">Original value</th><th scope="col" id="of-equiv-header">Decimal equivalent</th></tr></thead><tbody id="of-rows"></tbody></table><button class="od-btn" type="submit">Check conversions</button></form><p class="od-feedback" id="of-feedback" role="status" aria-live="polite"></p></div>
<div class="od-panel" id="of-step2" hidden><h4>2. Order the original values</h4><p class="od-caption" id="of-order-note"></p><div class="od-tile-list" id="of-tiles"></div><div class="od-order" id="of-order" aria-label="Your chosen order" aria-live="polite"></div><div class="od-controls"><button class="od-btn secondary" id="of-undo" type="button">Undo last</button><button class="od-btn secondary" id="of-clear" type="button">Clear order</button><button class="od-btn" id="of-check" type="button">Check order</button></div><p class="od-feedback" id="of-order-feedback" role="status" aria-live="polite"></p><div class="od-result" id="of-result" aria-live="polite"></div></div>
<noscript><p>The activity requires JavaScript. Use the static number line and worked examples above.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> ordering by the digits printed rather than the value they represent, for example comparing 45% with 0.6 as if 45 and 0.6 were the numbers on the same scale. Convert to a common form first: 45% = 0.45, so 45% is smaller than 0.6.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall common equivalences, converting decimals and percentages, and comparing fractions with common denominators.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {name:'Benchmark values',v:['45%','3/5','0.25','0.8']},
 {name:'Tenths and hundredths',v:['0.7','3/4','65%','4/5']},
 {name:'Two pairs of equivalent values',v:['37.5%','0.4','2/5','3/8']},
 {name:'Greater than one',v:['120%','1 1/4','7/5','1.35']},
 {name:'Three equivalent values',v:['0.6','60%','3/5','0.58']},
 {name:'Decimal percentages',v:['0.075','7%','1/16','8.5%']},
 {name:'Close values greater than one',v:['145%','1.405','7/5','1 3/8']},
 {name:'Percentages around one percent',v:['0.009','0.8%','1/100','1.1%']},
 {name:'Recurring comparison',v:['2/3','0.66','67%','0.665']},
 {name:'Recurring mixed numbers and percentages',v:['1 1/3','1.34','133%','4/3']},
 {name:'Close exact values',v:['1/6','16.5%','0.167','1/5']}
];
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function reduce(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0||n<0)throw Error('Enter a valid non-negative value.');const g=gcd(n,d);return {n:n/g,d:d/g};}
function rational(raw){
 let s=String(raw).trim(),m;
 if((m=s.match(/^(\d{1,3})\s+(\d{1,3})\/(\d{1,3})$/))){const w=Number(m[1]),n=Number(m[2]),d=Number(m[3]);if(!d||n>=d)throw Error('Invalid mixed number.');return reduce(w*d+n,d);}
 if((m=s.match(/^(\d{1,4})\/(\d{1,4})$/)))return reduce(Number(m[1]),Number(m[2]));
 const pct=s.endsWith('%');if(pct)s=s.slice(0,-1).trim();
 if((m=s.match(/^(\d{0,5})(?:\.(\d{1,6}))?$/))&&(m[1]||m[2])){const k=(m[2]||'').length,d=10**k,n=Number(m[1]||0)*d+Number(m[2]||0);return reduce(n,d*(pct?100:1));}
 throw Error('Enter a valid fraction, decimal or percentage.');
}
function cmp(a,b){const x=BigInt(a.n)*BigInt(b.d),y=BigInt(b.n)*BigInt(a.d);return x<y?-1:x>y?1:0;}
function dec(r){
 let d=r.d,two=0,five=0;while(d%2===0){d/=2;two++;}while(d%5===0){d/=5;five++;}
 if(d!==1)return null;const p=Math.max(two,five),v=BigInt(r.n)*10n**BigInt(p)/BigInt(r.d),s=String(v).padStart(p+1,'0');return p?s.slice(0,-p)+'.'+s.slice(-p):s;
}
function makeRound(v){const vals=v.map(rational),method=vals.every(x=>dec(x)!==null)?'decimal':'fraction';const den=method==='fraction'?vals.reduce((a,x)=>a/gcd(a,x.d)*x.d,1):null;return {v,vals,method,den};}
function gradeDecimal(raw,entered){
 if(!/^\s*(?:\d{1,5}(?:\.\d{1,6})?|\.\d{1,6})\s*$/.test(String(entered)))return {status:'retry',message:'Enter a decimal number.'};
 try{return cmp(rational(raw),rational(entered))===0?{status:'correct',message:'Correct.'}:{status:'retry',message:raw.includes('%')?'Divide the percentage number by 100.':'Divide the numerator by the denominator, including any complete wholes.'};}
 catch{return {status:'retry',message:'Enter a valid decimal number.'};}
}
function gradeNumerator(raw,den,entered){
 if(!/^\s*\d{1,7}\s*$/.test(String(entered)))return {status:'retry',message:'Enter a whole-number numerator.'};
 const q=rational(raw);return BigInt(Number(entered))*BigInt(q.d)===BigInt(den)*BigInt(q.n)?{status:'correct',message:'Correct.'}:{status:'retry',message:'Find an equivalent fraction with denominator '+den+'.'};
}
function sortIndices(values,direction='asc'){const sign=direction==='desc'?-1:1;return values.map((s,i)=>({v:rational(s),i})).sort((a,b)=>sign*cmp(a.v,b.v)).map(x=>x.i);}
function gradeOrder(values,indices,direction='asc'){
 if(indices.length!==values.length||new Set(indices).size!==values.length||indices.some(i=>!Number.isInteger(i)||i<0||i>=values.length))return {status:'retry',message:'Select every value exactly once.'};
 const sign=direction==='desc'?-1:1;
 for(let i=1;i<indices.length;i++)if(sign*cmp(rational(values[indices[i-1]]),rational(values[indices[i]]))>0)return {status:'retry',message:'The values are not yet in '+(direction==='desc'?'descending':'ascending')+' order. Compare the exact equivalents.'};
 return {status:'correct',message:'Correct. Equal values may appear in either order.'};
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
if(typeof module==='object'&&module.exports)module.exports={rounds,rational,cmp,dec,makeRound,gradeDecimal,gradeNumerator,sortIndices,gradeOrder,tokens};
if(typeof document==='undefined')return;
function value(s){const box=el('span','od-value');for(const t of tokens(s))box.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));return box;}
function setup(){
 formatDisplays();if(typeof MutationObserver==='function')new MutationObserver(formatDisplays).observe(document.body,{subtree:true,childList:true,characterData:true});
 const root=document.getElementById('of-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#of-'+id),round=get('round'),direction=get('direction'),next=get('next'),reset=get('reset'),rows=get('rows'),form=get('form'),feedback=get('feedback'),step2=get('step2'),tiles=get('tiles'),order=get('order'),undo=get('undo'),clear=get('clear'),check=get('check'),orderFeedback=get('order-feedback'),result=get('result'),conversionHeading=get('conversion-heading'),conversionNote=get('conversion-note'),orderNote=get('order-note'),equivHeader=get('equiv-header');
 const letters=['A','B','C','D'];let m=makeRound(rounds[0].v),fields=[],chosen=[],converted=false,finished=false;
 function say(node,msg,status=''){node.textContent=msg;node.dataset.outcome=status;}
 function directionText(){return direction.value==='desc'?'greatest to smallest':'smallest to greatest';}
 function equivalent(i){const r=m.vals[i];return m.method==='decimal'?document.createTextNode(dec(r)):frac(r.n*m.den/r.d,m.den);}
 function drawOrder(){
  tiles.replaceChildren();order.replaceChildren();result.replaceChildren();
  for(const [i,s] of m.v.entries()){
   const b=el('button','od-tile');b.type='button';b.setAttribute('aria-label','Select '+letters[i]+', value '+s);b.disabled=finished||chosen.includes(i);
   const eq=el('span','od-equivalent');eq.append(equivalent(i));b.append(el('span','od-letter',letters[i]),value(s),eq);b.addEventListener('click',()=>{if(finished||chosen.includes(i))return;chosen.push(i);drawOrder();say(orderFeedback,'Select every value from '+directionText()+', then check the order.');});tiles.append(b);
  }
  if(chosen.length===0)order.append(el('span','od-caption','Your chosen order will appear here.'));
  else for(const [j,i] of chosen.entries()){
   if(j)order.append(el('span','od-caption','→'));const chip=el('span','od-order-chip');chip.append(el('span','od-letter',letters[i]),value(m.v[i]));order.append(chip);
  }
  undo.disabled=clear.disabled=finished||chosen.length===0;check.disabled=finished||chosen.length!==m.v.length;
 }
 function clearOrder(){converted=false;finished=false;chosen=[];step2.hidden=true;tiles.replaceChildren();order.replaceChildren();result.replaceChildren();say(orderFeedback,'');}
 function load(){
  m=makeRound((rounds[Number(round.value)]||rounds[0]).v);rows.replaceChildren();fields=[];clearOrder();
  if(m.method==='decimal'){
   conversionHeading.textContent='1. Convert to decimals';equivHeader.textContent='Decimal equivalent';conversionNote.textContent='Convert the percentages and fractions to exact decimals. Divide percentage numbers by 100.';say(feedback,'Enter the missing decimal equivalents.');
  }else{
   conversionHeading.textContent='1. Convert to fractions with a common denominator';equivHeader.textContent='Equivalent fraction';conversionNote.textContent='At least one fraction has a recurring decimal. To compare exactly, use common denominator '+m.den+'. Enter each equivalent numerator.';say(feedback,'Enter the missing numerators rather than rounding.');
  }
  for(const [i,s] of m.v.entries()){
   const tr=el('tr'),l=el('td',null,letters[i]),given=el('td'),answer=el('td');given.append(value(s));
   if(m.method==='fraction'||s.includes('/')||s.includes('%')){
    const input=el('input','od-decimal');input.type='text';input.inputMode=m.method==='decimal'?'decimal':'numeric';input.autocomplete='off';input.maxLength=12;input.setAttribute('aria-label',m.method==='decimal'?'Decimal equivalent of '+letters[i]:'Numerator of equivalent fraction for '+letters[i]);input.placeholder=m.method==='decimal'?'Decimal':'Numerator';input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');clearOrder();say(feedback,'Check the equivalent values.');});
    if(m.method==='fraction'){const box=el('div','od-exact-entry');box.append(input,el('div','od-exact-rule'),el('span','od-exact-den',m.den));answer.append(box);}else answer.append(input);fields.push({input,s});
   }else answer.append(el('span','od-equivalent',s));
   tr.append(l,given,answer);rows.append(tr);
  }
 }
 function startOrder(){
  finished=false;chosen=[];step2.hidden=false;orderNote.textContent='Select the original values from '+directionText()+'. Compare their equivalents. Equal values can go in either order.';drawOrder();say(orderFeedback,'Select the '+(direction.value==='desc'?'greatest':'smallest')+' value first.');
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();clearOrder();let ok=true;
  for(const {input,s} of fields){const g=m.method==='decimal'?gradeDecimal(s,input.value):gradeNumerator(s,m.den,input.value);if(g.status==='correct')input.removeAttribute('aria-invalid');else{input.setAttribute('aria-invalid','true');ok=false;}}
  if(!ok){say(feedback,m.method==='decimal'?'Check the highlighted values. Divide percentage numbers by 100 and fractions by their denominators.':'Check the highlighted numerators. Each fraction must have the same value as the original.','retry');return;}
  converted=true;say(feedback,'Correct. All values are now in a common representation.','correct');startOrder();
 });
 direction.addEventListener('change',()=>{if(converted)startOrder();});
 undo.addEventListener('click',()=>{if(!converted||finished)return;chosen.pop();drawOrder();say(orderFeedback,'Continue selecting values.');});
 clear.addEventListener('click',()=>{if(!converted||finished)return;chosen=[];drawOrder();say(orderFeedback,'Select the '+(direction.value==='desc'?'greatest':'smallest')+' value first.');});
 check.addEventListener('click',()=>{if(!converted||finished)return;const g=gradeOrder(m.v,chosen,direction.value);say(orderFeedback,g.message,g.status);if(g.status==='correct'){finished=true;drawOrder();for(const [j,i] of chosen.entries()){if(j){const comparison=cmp(m.vals[chosen[j-1]],m.vals[i]);result.append(document.createTextNode(comparison===0?' = ':direction.value==='desc'?' > ':' < '));}result.append(value(m.v[i]));}}});
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%rounds.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
