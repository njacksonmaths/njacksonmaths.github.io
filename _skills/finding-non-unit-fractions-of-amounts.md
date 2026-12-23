---
layout: skill
title: Finding Non-Unit Fractions of Amounts
skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-non-unit-fractions-of-amounts
objective: Find a non-unit fraction of an amount by dividing the amount by the denominator, then multiplying the unit fraction value by the numerator.
hero:
  left: 3/5 of 40
  right: '24'
  caption: Divide by 5, then multiply by 3.
video_id: ''
video_title: Finding non-unit fractions of amounts
video_plan:
- 'Retrieve unit fractions of amounts: 1/5 of 40 = 8. Introduce 3/5 of 40 as three of those five equal shares.'
- Use counters and an equal-share bar model to demonstrate why the denominator determines the division and the numerator determines how many equal shares to select.
- 'Model the two-stage calculation: divide by the denominator, then multiply that result by the numerator. For example, 40 ÷ 5 = 8 and 8 × 3 = 24.'
- Apply the method to larger integer amounts and contextual questions, retaining measurement units. Extend to an improper fraction where the selected amount exceeds the whole.
- Address stopping after finding the unit share, swapping the numerator and denominator, adding the numerator rather than multiplying, and treating a proper fraction of a positive amount as greater than the whole.
examples:
- heading: Find two thirds of an amount
  prompt: Find 2/3 of 24.
  steps:
  - 'Divide 24 into three equal shares: 24 ÷ 3 = 8.'
  - One third of 24 is 8.
  - 'Two thirds are two of these shares: 8 × 2 = 16.'
  answer: 2/3 of 24 = 16
  note: The denominator tells you how many equal shares; the numerator tells you how many to select.
- heading: Find five eighths of an amount
  prompt: Find 5/8 of 72.
  steps:
  - 'Divide by the denominator: 72 ÷ 8 = 9.'
  - 'Multiply by the numerator: 9 × 5 = 45.'
  - 45 is less than the whole 72, as expected for a proper fraction.
  answer: 5/8 of 72 = 45
  note: Do not stop at the unit fraction value of 9.
- heading: Use a larger amount
  prompt: Find 7/9 of 252.
  steps:
  - 252 ÷ 9 = 28.
  - 'Multiply by 7: 28 × 7 = 196.'
  - Check that the result is less than 252.
  answer: 7/9 of 252 = 196
  note: You can use short division and written multiplication when the calculation is too large to do mentally.
- heading: Find a fraction of a measurement
  prompt: A roll of ribbon is 145 cm long. Find 3/5 of its length.
  steps:
  - 145 ÷ 5 = 29 cm for one fifth.
  - 29 × 3 = 87 cm for three fifths.
  - Include the measurement unit.
  answer: 87 cm
  note: A fraction of a length is still a length.
diagnostic:
- prompt: Which calculation finds 3/4 of 32?
  options:
  - text: 32 ÷ 3 × 4
    correct: false
    feedback: This swaps the jobs of the numerator and denominator.
  - text: 32 ÷ 4 × 3
    correct: true
    feedback: Correct. Find one quarter, then multiply by three.
  - text: 32 ÷ 4 + 3
    correct: false
    feedback: The numerator counts equal shares. Multiply, rather than add the numerator.
  - text: 32 × 4 ÷ 3
    correct: false
    feedback: Divide into four equal shares, not three.
- prompt: What is 5/6 of 42?
  options:
  - text: '7'
    correct: false
    feedback: Seven is one sixth. You still need five shares.
  - text: '30'
    correct: false
    feedback: The unit share is seven, not six.
  - text: '35'
    correct: true
    feedback: Correct. 42 ÷ 6 = 7, and 7 × 5 = 35.
  - text: '252'
    correct: false
    feedback: Multiplying by the denominator does not find the unit share.
- prompt: A pupil calculates 2/5 of 35 as 35 ÷ 5 = 7. What should they do next?
  options:
  - text: Multiply 7 by 2.
    correct: true
    feedback: Correct. The numerator tells us to select two equal shares.
  - text: Divide 7 by 2.
    correct: false
    feedback: We want two shares of seven, not half a share.
  - text: Add 2 to 7.
    correct: false
    feedback: Two shares of seven are 7 + 7, not 7 + 2.
  - text: Stop. The answer is 7.
    correct: false
    feedback: Seven is only one fifth, not two fifths.
practice:
- heading: Find non-unit fractions using multiplication facts
  items:
  - prompt: Find 2/3 of 30.
    answer_type: integer
    answer: '20'
    solution: 'First divide by the denominator: 30 ÷ 3 = 10. Then multiply by the numerator: 10 × 2 = 20.'
    misconceptions:
    - answer: '10'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
  - prompt: Find 3/4 of 48.
    answer_type: integer
    answer: '36'
    solution: 'First divide by the denominator: 48 ÷ 4 = 12. Then multiply by the numerator: 12 × 3 = 36.'
    misconceptions:
    - answer: '12'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
  - prompt: Find 2/5 of 65.
    answer_type: integer
    answer: '26'
    solution: 'First divide by the denominator: 65 ÷ 5 = 13. Then multiply by the numerator: 13 × 2 = 26.'
    misconceptions:
    - answer: '13'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
  - prompt: Find 5/6 of 42.
    answer_type: integer
    answer: '35'
    solution: 'First divide by the denominator: 42 ÷ 6 = 7. Then multiply by the numerator: 7 × 5 = 35.'
    misconceptions:
    - answer: '7'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
- heading: Work with larger whole-number amounts
  items:
  - prompt: Find 3/7 of 126.
    answer_type: integer
    answer: '54'
    solution: 'First divide by the denominator: 126 ÷ 7 = 18. Then multiply by the numerator: 18 × 3 = 54.'
    misconceptions:
    - answer: '18'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
  - prompt: Find 5/8 of 248.
    answer_type: integer
    answer: '155'
    solution: 'First divide by the denominator: 248 ÷ 8 = 31. Then multiply by the numerator: 31 × 5 = 155.'
    misconceptions:
    - answer: '31'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
  - prompt: Find 7/9 of 315.
    answer_type: integer
    answer: '245'
    solution: 'First divide by the denominator: 315 ÷ 9 = 35. Then multiply by the numerator: 35 × 7 = 245.'
    misconceptions:
    - answer: '35'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
  - prompt: Find 7/12 of 336.
    answer_type: integer
    answer: '196'
    solution: 'First divide by the denominator: 336 ÷ 12 = 28. Then multiply by the numerator: 28 × 7 = 196.'
    misconceptions:
    - answer: '28'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
- heading: Apply the method in context and beyond one whole
  items:
  - prompt: Find 3/5 of a 165 cm length.
    answer_type: integer
    answer: '99'
    solution: 165 ÷ 5 = 33 cm. Then 33 × 3 = 99 cm.
    unit: cm
    misconceptions:
    - answer: '33'
      feedback: That is one fifth. Multiply it by the numerator 3.
  - prompt: A class has 84 counters. Three sevenths of the counters are green. How many counters are green?
    answer_type: integer
    answer: '36'
    solution: 84 ÷ 7 = 12 counters in one share. Then 12 × 3 = 36 counters.
  - prompt: A journey is 240 km long. A traveller has completed seven eighths of the journey. How far have they travelled?
    answer_type: integer
    answer: '210'
    solution: 240 ÷ 8 = 30 km per eighth. 30 × 7 = 210 km.
    unit: km
  - prompt: Find 5/4 of 64.
    answer_type: integer
    answer: '80'
    solution: 'First divide by the denominator: 64 ÷ 4 = 16. Then multiply by the numerator: 16 × 5 = 80.'
    misconceptions:
    - answer: '16'
      feedback: You have found one unit share. Multiply by the numerator to find the selected number of shares.
challenge:
  prompt: Two non-unit proper fractions of 120 give two amounts. The first fraction has denominator 6 and the second has denominator 8. The first amount is exactly 20 greater than the second. Both numerators are whole numbers greater than 1 and smaller than their denominators. Find both numerators and both resulting amounts.
  answer_type: multi_part
  parts:
  - label: Numerator of the first fraction
    answer_type: integer
    answer: '4'
  - label: Numerator of the second fraction
    answer_type: integer
    answer: '4'
  - label: First resulting amount
    answer_type: integer
    answer: '80'
  - label: Second resulting amount
    answer_type: integer
    answer: '60'
  solution: |-
    One sixth of 120 is 20. The possible first amounts are 40, 60, 80 and 100 (numerators 2, 3, 4 and 5).
    One eighth of 120 is 15. The possible second amounts are 30, 45, 60, 75, 90 and 105 (numerators 2 to 7).
    Look for 20 more in the first list than in the second. The only pair is 80 and 60.
    80 ÷ 20 = 4 and 60 ÷ 15 = 4. So the fractions are 4/6 and 4/8, and their amounts are 80 and 60.
related:
- kind: Prerequisite
  title: Finding Unit Fractions of Amounts
  skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-unit-fractions-of-amounts
  description: Divide an amount to find one equal share.
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Use division and multiplication facts fluently.
- kind: Related skill
  title: Finding Missing Quantities Using Fraction Relationships
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--finding-missing-quantities--finding-missing-quantities-using-fraction-relationships
  description: Interpret ratio parts as fractions of a whole.
- kind: Related skill
  title: Finding Any Percentage of an Amount
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--percentages-of-amounts--finding-any-percentage-of-an-amount
  description: Find a percentage as a fraction of a whole quantity.
- kind: Next skill
  title: Finding Fractions of Non-Integer Amounts
  skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-fractions-of-non-integer-amounts
  description: Extend fractional operations to decimal and fractional amounts.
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
 


.uf-bar-box{overflow-x:auto;padding:8px 1px;margin:8px 0}
.uf-bar-total{text-align:center;font-weight:750;color:#23445e;margin:4px 0 8px}
.uf-bracket{border:1.5px solid #526877;border-bottom:0;height:8px;margin:0 1px}
.uf-bar{display:grid;grid-template-columns:repeat(var(--d),minmax(0,1fr));min-width:calc(var(--d)*32px);min-height:52px;border:2px solid #244b62;border-radius:5px;overflow:hidden;box-sizing:border-box;background:#e9f1f4}
.uf-segment{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-width:0;border-right:1px solid #7893a4;padding:4px 1px;font-weight:750;color:#23445e;font-size:.95rem;line-height:1.15}
.uf-segment:last-child{border-right:0}
.uf-segment.chosen{background:#137f78;color:#fff}.uf-segment small{font-size:.7rem;font-weight:650}
.uf-under{text-align:center;color:#526877;margin:6px 0;font-size:.85rem}
.uf-counter-grid{display:grid;grid-template-columns:repeat(var(--d),minmax(0,1fr));gap:8px;margin:12px 0}
.uf-counter-group{padding:8px;border:1px solid #cbdde3;border-radius:7px;background:#fff;min-width:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(12px,1fr));align-content:center;gap:5px}
.uf-counter-group.chosen{background:#e3f1ed;border-color:#137f78;border-width:2px}
.uf-counter{width:12px;height:12px;border-radius:50%;background:#8ba5b4;justify-self:center}.uf-counter-group.chosen .uf-counter{background:#137f78}
.uf-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.uf-controls{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin:9px 0}
.uf-field{display:flex;flex-direction:column;gap:5px;color:#23445e;font-size:.88rem;font-weight:750;min-width:110px}
.uf-field input,.uf-field select{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;box-sizing:border-box;width:130px;max-width:100%}
.uf-field input:disabled{background:#eef2f3}.uf-field input[aria-invalid=true]{border-color:#ac761c;background:#fff4e0}
.uf-btn{background:#087c73;border:1px solid #087c73;color:white;border-radius:8px;min-height:43px;padding:9px 13px;font-weight:750;cursor:pointer}
.uf-btn.secondary{background:white;color:#23445e;border-color:#9ab7bf}.uf-btn:disabled{opacity:.5;cursor:not-allowed}
.uf-btn:focus-visible,.uf-field input:focus-visible,.uf-field select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.uf-panel{margin:14px 0;padding:12px;background:#fff;border:1px solid #cbdbde;border-radius:10px}.uf-panel[hidden]{display:none!important}
.uf-heading{font-weight:750;color:#23445e;font-size:1.12rem}
.uf-calc{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:750;font-size:1.2rem;color:#23445e;margin:8px 0}
.uf-calc .uf-field input{width:90px;font-size:1.1rem;text-align:center}
.uf-feedback{min-height:1.45em;font-weight:700;color:#526877;margin:.65rem 0}
.uf-feedback[data-outcome=correct]{color:#075d55}.uf-feedback[data-outcome=retry]{color:#855617}
.uf-result{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;min-height:1.5rem;color:#075d55;font-size:1.2rem;font-weight:750}
.uf-caption{font-size:.88rem;color:#526877}
@media(max-width:420px){.uf-explorer,.uf-panel{padding:9px}.uf-counter-group{padding:4px;gap:3px}.uf-counter{width:10px;height:10px}}

.uf-step{padding:12px 0;border-top:1px solid #ccdce1;margin:10px 0}.uf-step[hidden]{display:none!important}
.uf-step h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.uf-stage-legend{display:flex;flex-wrap:wrap;gap:10px;color:#526877;font-size:.86rem;margin:7px 0}.uf-legend-dot{display:inline-block;width:13px;height:13px;background:#137f78;margin-right:4px;border-radius:3px;vertical-align:middle}.uf-legend-dot.unshaded{background:#e9f1f4;border:1px solid #7893a4}
.uf-worked{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:8px 0;font-weight:750;color:#23445e;font-size:1.09rem}
.uf-worked span{padding:6px 9px;background:#e5f2ee;border-radius:7px;color:#075d55}
.uf-dual-model{display:grid;grid-template-columns:1fr;gap:8px;max-width:700px;margin:0 auto}
</style>
<div class="knowledge-text">
<h3>Find one share, then select more than one</h3>
<p>A non-unit fraction has a numerator greater than 1. The denominator tells us how many equal shares make the whole, and the numerator tells us how many of those shares to select.</p>
<div class="mx-model"><p>Find <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 24. First share 24 counters into four equal groups. Each group has six counters. Select three groups.</p><div class="uf-counter-grid" style="--d:4" role="img" aria-label="24 counters shared into 4 equal groups of 6, 3 groups highlighted"><div class="uf-counter-group chosen"><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span></div><div class="uf-counter-group chosen"><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span></div><div class="uf-counter-group chosen"><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span></div><div class="uf-counter-group"><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span><span class="uf-counter" aria-hidden="true"></span></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 24 = 6</p><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 24 = 3 × 6 = 18</p><p>There are three highlighted groups of six counters, so three quarters of 24 is 18.</p></div>
<h3>Divide by the denominator, multiply by the numerator</h3>
<div class="mx-model"><p>Find <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> of 40. The bar model shows all five equal shares, with three highlighted.</p><div class="uf-bar-box"><p class="uf-bar-total">Whole amount = 40</p><div class="uf-bracket"></div><div class="uf-bar" style="--d:5" role="img" aria-label="40 split into 5 equal shares of 8, 3 highlighted"><div class="uf-segment chosen">8</div><div class="uf-segment chosen">8</div><div class="uf-segment chosen">8</div><div class="uf-segment">8</div><div class="uf-segment">8</div></div><p class="uf-under"><span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> of 40 = 3 × 8 = 24</p></div><div class="uf-worked"><span>40 ÷ 5 = 8</span><span>8 × 3 = 24</span></div><p>Divide by 5 to find one fifth, then multiply that value by 3 to find three fifths.</p><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> of 40 = 24</p></div>
<ol><li>Identify the denominator and divide the original amount by it.</li><li>Identify the numerator and multiply the unit fraction value by it.</li><li>Check the answer: for a positive whole amount, a proper fraction gives an amount smaller than the original whole.</li></ol>
<h3>Extension: fractions greater than one</h3>
<p>The same calculation works for improper fractions. If the numerator is greater than the denominator, we need more than one whole amount. For example, <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 36 is five quarter-shares.</p>
<div class="mx-model"><div class="uf-dual-model"><div class="uf-bar-box"><p class="uf-bar-total">Whole amount = 36</p><div class="uf-bracket"></div><div class="uf-bar" style="--d:4" role="img" aria-label="36 split into 4 equal shares of 9, 4 highlighted"><div class="uf-segment chosen">9</div><div class="uf-segment chosen">9</div><div class="uf-segment chosen">9</div><div class="uf-segment chosen">9</div></div><p class="uf-under">Four quarter-shares = 36</p></div><div class="uf-bar-box"><p class="uf-bar-total">Whole amount = 36</p><div class="uf-bracket"></div><div class="uf-bar" style="--d:4" role="img" aria-label="36 split into 4 equal shares of 9, 1 highlighted"><div class="uf-segment chosen">9</div><div class="uf-segment">9</div><div class="uf-segment">9</div><div class="uf-segment">9</div></div><p class="uf-under">One more quarter-share = 9</p></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 36 = 9</p><p class="mx-equation"><span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 36 = 5 × 9 = 45</p><p>The amount exceeds one whole amount of 36 because five quarters are greater than one whole.</p></div>
<h3>Explore non-unit fractions of amounts</h3>
<p>Choose a positive whole amount up to 1200, a denominator from 3 to 12, and a numerator greater than 1 but smaller than the denominator. The amount must be divisible by the denominator for this activity. Find one share first, then calculate the value of all highlighted shares.</p>
<div id="nu-explorer" class="uf-explorer">
<form id="nu-load-form" class="uf-controls" novalidate>
<label class="uf-field" for="nu-amount">Whole amount<input id="nu-amount" type="text" inputmode="numeric" maxlength="4" value="40" autocomplete="off"></label>
<label class="uf-field" for="nu-den">Denominator<select id="nu-den"><option value="3">3</option><option value="4">4</option><option value="5" selected>5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></label>
<label class="uf-field" for="nu-num">Numerator <output id="nu-numout" for="nu-num">3</output><input id="nu-num" type="range" min="2" max="4" step="1" value="3" style="accent-color:#087c73"></label>
<button type="submit" class="uf-btn">Load bar model</button></form><p id="nu-load-feedback" class="uf-feedback" role="status" aria-live="polite"></p>
<div class="uf-panel" id="nu-screen" hidden><p class="uf-heading" id="nu-question" aria-live="polite"></p>
<div class="uf-stage-legend"><span><span class="uf-legend-dot"></span>Selected shares</span><span><span class="uf-legend-dot unshaded"></span>Remaining shares</span></div>
<div class="uf-bar-box"><p class="uf-bar-total" id="nu-total"></p><div class="uf-bracket"></div><div class="uf-bar" id="nu-bar" role="img"></div><p class="uf-under" id="nu-caption"></p></div>
<div class="uf-step"><h4>1. Divide to find one share</h4><p id="nu-unit-label" class="uf-heading"></p><form id="nu-share-form" novalidate><label class="uf-field" for="nu-share">Value of one equal share</label><div class="uf-controls"><div class="uf-calc"><span id="nu-share-calc"></span><div class="uf-field" style="min-width:80px"><input id="nu-share" type="text" inputmode="numeric" maxlength="4" autocomplete="off"></div></div><button class="uf-btn" type="submit">Check unit share</button></div></form><p class="uf-feedback" id="nu-share-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="nu-step2" hidden><h4>2. Multiply to find the selected shares</h4><p id="nu-target-label" class="uf-heading"></p><form id="nu-total-form" novalidate><label class="uf-field" for="nu-total-input">Total of selected shares</label><div class="uf-controls"><div class="uf-calc"><span id="nu-total-calc"></span><div class="uf-field" style="min-width:80px"><input id="nu-total-input" type="text" inputmode="numeric" maxlength="4" autocomplete="off"></div></div><button class="uf-btn" type="submit">Check final amount</button></div></form><p class="uf-feedback" id="nu-total-feedback" role="status" aria-live="polite"></p><div class="uf-result" id="nu-result" aria-live="polite"></div><p class="uf-under" id="nu-summary" aria-live="polite"></p></div></div>
<div class="uf-controls"><button class="uf-btn secondary" id="nu-next" type="button">Next example</button><button class="uf-btn secondary" id="nu-reset" type="button">Reset</button></div>
<noscript><p>The interactive activity requires JavaScript. Use the static bar models and worked examples instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> stopping after finding the unit fraction. For <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> of 40, dividing by 5 gives 8, but that is just one fifth. Multiply by 3 to find the required amount, 24.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to find a unit fraction of an amount by dividing by the denominator, and use multiplication facts to combine equal shares.</p></div>
</div>
<script>
(function(){
'use strict';
const examples=[[40,3,5],[36,2,3],[72,5,8],[84,3,7],[144,7,12],[96,5,6],[135,4,9],[360,7,10]];
function parse(v){const s=String(v).trim();return /^\d{1,4}$/.test(s)?Number(s):null;}
function model(total,n,d){
 if(![total,n,d].every(Number.isSafeInteger)||total<1||total>1200||d<3||d>12||n<2||n>=d||total%d!==0)throw Error('Choose a positive whole amount divisible by its denominator, and a proper non-unit fraction.');
 return {total,n,d,share:total/d,answer:total/d*n};
}
function gradeShare(m,v){
 const a=parse(v);if(a===null||a<=0)return {status:'retry',message:'Enter the positive whole-number value of one equal share.'};
 if(a===m.share)return {status:'correct',message:'Correct. Each of the '+m.d+' equal shares has value '+m.share+'.'};
 if(a===m.answer)return {status:'retry',message:'That is the value of all '+m.n+' selected shares. First find one share by dividing by '+m.d+'.'};
 if(a===m.total)return {status:'retry',message:'That is the original whole amount. Divide it by the denominator.'};
 return {status:'retry',message:'Find one equal share by dividing '+m.total+' by '+m.d+', not by the numerator.'};
}
function gradeTotal(m,v){
 const a=parse(v);if(a===null||a<=0)return {status:'retry',message:'Enter the total value of the selected shares.'};
 if(a===m.answer)return {status:'correct',message:'Correct. '+m.n+' equal shares of '+m.share+' give '+m.answer+'.'};
 if(a===m.share)return {status:'retry',message:'You have found one share. Multiply it by the numerator to find '+m.n+' shares.'};
 if(a===m.total)return {status:'retry',message:'That is the whole amount. Only '+m.n+' of the '+m.d+' equal shares are selected.'};
 if(a===m.share+m.n)return {status:'retry',message:'Add the value of one share '+m.n+' times, or multiply '+m.share+' by '+m.n+'. Do not add the numerator itself.'};
 return {status:'retry',message:'Multiply the unit fraction value '+m.share+' by the numerator '+m.n+'.'};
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
if(typeof module==='object'&&module.exports)module.exports={examples,model,gradeShare,gradeTotal,tokens};
if(typeof document==='undefined')return;
function setup(){
 formatDisplays();if(typeof MutationObserver==='function')new MutationObserver(formatDisplays).observe(document.body,{subtree:true,childList:true,characterData:true});
 const panel=document.getElementById('nu-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#nu-'+id),amount=get('amount'),den=get('den'),num=get('num'),numout=get('numout'),loadForm=get('load-form'),loadFeedback=get('load-feedback'),screen=get('screen'),question=get('question'),total=get('total'),bar=get('bar'),caption=get('caption'),unitLabel=get('unit-label'),shareCalc=get('share-calc'),shareForm=get('share-form'),shareInput=get('share'),shareFeedback=get('share-feedback'),step2=get('step2'),targetLabel=get('target-label'),totalCalc=get('total-calc'),totalInput=get('total-input'),totalForm=get('total-form'),totalFeedback=get('total-feedback'),result=get('result'),summary=get('summary'),next=get('next'),reset=get('reset');
 let m=null,index=0,shareOK=false;
 function say(node,msg,status=''){node.textContent=msg;node.dataset.outcome=status;}
 function fractionText(node,n,d,textBefore='',textAfter=''){node.replaceChildren();if(textBefore)node.append(document.createTextNode(textBefore));node.append(frac(n,d));if(textAfter)node.append(document.createTextNode(textAfter));}
 function draw(stage){
  bar.replaceChildren();bar.style.setProperty('--d',String(m.d));bar.setAttribute('aria-label',m.total+' divided into '+m.d+' equal shares, '+m.n+' highlighted'+(stage>0?', each share has value '+m.share:'')+(stage===2?', highlighted amount is '+m.answer:''));
  for(let i=0;i<m.d;i++)bar.append(el('div','uf-segment'+(i<m.n?' chosen':''),stage>0?String(m.share):'?'));
  caption.textContent=stage===2?m.n+' selected shares of '+m.share+' give '+m.answer+'.':stage===1?m.n+' selected shares, each with value '+m.share+'. Find their total.':m.n+' of the '+m.d+' equal shares are highlighted.';
 }
 function clearResult(){totalInput.value='';totalInput.removeAttribute('aria-invalid');result.replaceChildren();summary.textContent='';say(totalFeedback,'');}
 function clearStage2(){shareOK=false;step2.hidden=true;clearResult();}
 function clear(){m=null;screen.hidden=true;shareInput.value='';shareInput.removeAttribute('aria-invalid');say(shareFeedback,'');clearStage2();}
 function syncNum(){const max=Number(den.value)-1;num.max=String(max);num.value=String(Math.max(2,Math.min(Number(num.value),max)));numout.textContent=num.value;}
 function load(){
  clear();syncNum();try{m=model(parse(amount.value),Number(num.value),Number(den.value));}catch(e){say(loadFeedback,e.message+' The unit share must be a whole number in this activity.','retry');return;}
  screen.hidden=false;say(loadFeedback,'');fractionText(question,m.n,m.d,'Find ',' of '+m.total+'.');fractionText(unitLabel,1,m.d,'First find ',' of '+m.total+'.');total.textContent='Whole amount = '+m.total;shareCalc.textContent=m.total+' ÷ '+m.d+' =';draw(0);say(shareFeedback,'Calculate the value of one share.');
 }
 function stale(){syncNum();clear();say(loadFeedback,'Load the new amount and fraction.');}
 loadForm.addEventListener('submit',ev=>{ev.preventDefault();load();});amount.addEventListener('input',stale);den.addEventListener('change',stale);num.addEventListener('input',stale);
 shareInput.addEventListener('input',()=>{if(!m)return;shareInput.removeAttribute('aria-invalid');clearStage2();draw(0);say(shareFeedback,'Check your unit fraction.');});
 shareForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m)return;clearStage2();const g=gradeShare(m,shareInput.value);say(shareFeedback,g.message,g.status);draw(g.status==='correct'?1:0);
  if(g.status==='correct'){shareOK=true;shareInput.removeAttribute('aria-invalid');step2.hidden=false;fractionText(targetLabel,m.n,m.d,'Now find ',' of '+m.total+'.');totalCalc.textContent=m.share+' × '+m.n+' =';say(totalFeedback,'Multiply the unit share by the numerator.');}
  else shareInput.setAttribute('aria-invalid','true');
 });
 totalInput.addEventListener('input',()=>{if(!m||!shareOK)return;totalInput.removeAttribute('aria-invalid');result.replaceChildren();summary.textContent='';draw(1);say(totalFeedback,'Check the total of the highlighted shares.');});
 totalForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!shareOK)return;const g=gradeTotal(m,totalInput.value);say(totalFeedback,g.message,g.status);result.replaceChildren();summary.textContent='';draw(g.status==='correct'?2:1);
  if(g.status==='correct'){totalInput.removeAttribute('aria-invalid');fractionText(result,m.n,m.d,'',' of '+m.total+' = '+m.answer);summary.textContent=m.total+' ÷ '+m.d+' = '+m.share+'; '+m.share+' × '+m.n+' = '+m.answer+'.';}
  else totalInput.setAttribute('aria-invalid','true');
 });
 function choose(i){index=i;const [t,n,d]=examples[i];amount.value=String(t);den.value=String(d);num.max=String(d-1);num.value=String(n);load();}
 next.addEventListener('click',()=>choose((index+1)%examples.length));reset.addEventListener('click',()=>choose(0));load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
