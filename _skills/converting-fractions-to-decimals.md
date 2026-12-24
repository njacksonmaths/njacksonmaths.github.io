---
layout: skill
title: Converting Fractions to Decimals
skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-to-decimals
objective: Convert fractions to terminating decimals by dividing the numerator by the denominator, or by using equivalent fractions with a power-of-ten denominator.
hero:
  left: 3/8
  right: '0.375'
  caption: Divide the numerator by the denominator.
video_id: ''
video_title: Converting fractions to decimals
video_plan:
- 'Connect the fraction bar to division: 3/8 means 3 ÷ 8, not 8 ÷ 3.'
- When the denominator can be scaled to 10, 100 or 1000, use a matching equivalent fraction. Model 7/20 = 35/100 = 0.35.
- Use written division to convert 3/8, exchanging remainders and appending zeros to the dividend. Model a placeholder zero in 3/40.
- Convert an improper fraction such as 13/8 and a fraction such as 6/15 that can be simplified first.
- Distinguish exact terminating decimals from recurring decimals; a remaining or repeating remainder cannot be ignored. Check the size of the answer and multiply it by the denominator.
examples:
- heading: Use an equivalent fraction
  prompt: Convert 7/20 to a decimal.
  steps:
  - 20 × 5 = 100.
  - 'Multiply the numerator and denominator by 5: 7/20 = 35/100.'
  - Thirty-five hundredths is 0.35.
  answer: '0.35'
  note: An equivalent fraction with a denominator of 100 can be read using decimal place value.
- heading: Divide the numerator by the denominator
  prompt: Convert 3/8 to a decimal.
  steps:
  - 3/8 = 3 ÷ 8. Start with 0 ones, remainder 3.
  - 'Append a zero: 30 tenths ÷ 8 = 3 tenths, remainder 6 tenths.'
  - 60 hundredths ÷ 8 = 7 hundredths, remainder 4 hundredths.
  - 40 thousandths ÷ 8 = 5 thousandths with no remainder.
  answer: '0.375'
  note: 'Check: 0.375 × 8 = 3.'
- heading: Include a placeholder zero
  prompt: Convert 3/40 to a decimal.
  steps:
  - 3 ÷ 40 = 0 ones, remainder 3.
  - 30 tenths ÷ 40 = 0 tenths, remainder 30 tenths.
  - 300 hundredths ÷ 40 = 7 hundredths, remainder 20 hundredths.
  - 200 thousandths ÷ 40 = 5 thousandths.
  answer: '0.075'
  note: The zero in the tenths column is essential. 0.75 would be ten times too large.
- heading: Convert an improper fraction
  prompt: Convert 13/8 to a decimal.
  steps:
  - 13 ÷ 8 = 1 whole with remainder 5.
  - 50 tenths ÷ 8 = 6 tenths with remainder 2 tenths.
  - 20 hundredths ÷ 8 = 2 hundredths with remainder 4 hundredths.
  - 40 thousandths ÷ 8 = 5 thousandths.
  answer: '1.625'
  note: An improper fraction with numerator greater than denominator represents a number greater than one.
diagnostic:
- prompt: Which calculation converts 7/8 to a decimal?
  options:
  - text: 8 ÷ 7
    correct: false
    feedback: This reverses the numerator and denominator.
  - text: 7 ÷ 8
    correct: true
    feedback: Correct. Divide the numerator by the denominator.
  - text: 7 × 8
    correct: false
    feedback: Multiplication does not find the quotient.
  - text: 7 − 8
    correct: false
    feedback: The fraction bar represents division.
- prompt: Which equivalent fraction helps convert 9/20 to a decimal?
  options:
  - text: 9/100
    correct: false
    feedback: The denominator was scaled without scaling the numerator.
  - text: 18/100
    correct: false
    feedback: The numerator and denominator were scaled by different factors.
  - text: 45/100
    correct: true
    feedback: Correct. Multiply both numerator and denominator by 5.
  - text: 90/100
    correct: false
    feedback: The numerator was multiplied by 10 but the denominator by 5.
- prompt: What is 3/40 as a decimal?
  options:
  - text: '0.75'
    correct: false
    feedback: This is 3/4, not 3/40.
  - text: '0.0075'
    correct: false
    feedback: This is ten times too small.
  - text: '0.34'
    correct: false
    feedback: Do not read the numerator and denominator as decimal digits.
  - text: '0.075'
    correct: true
    feedback: Correct. 0.075 × 40 = 3.
practice:
- heading: Use equivalent fractions or division
  items:
  - prompt: Convert 3/5 to a decimal.
    answer_type: decimal
    answer: '0.6'
    solution: 3/5 means 3 ÷ 5. Use written division (or an equivalent fraction with a power-of-ten denominator). 3 ÷ 5 = 0.6.
  - prompt: Convert 7/20 to a decimal.
    answer_type: decimal
    answer: '0.35'
    solution: 7/20 means 7 ÷ 20. Use written division (or an equivalent fraction with a power-of-ten denominator). 7 ÷ 20 = 0.35.
  - prompt: Convert 11/25 to a decimal.
    answer_type: decimal
    answer: '0.44'
    solution: 11/25 means 11 ÷ 25. Use written division (or an equivalent fraction with a power-of-ten denominator). 11 ÷ 25 = 0.44.
  - prompt: Convert 9/50 to a decimal.
    answer_type: decimal
    answer: '0.18'
    solution: 9/50 means 9 ÷ 50. Use written division (or an equivalent fraction with a power-of-ten denominator). 9 ÷ 50 = 0.18.
- heading: Use written division
  items:
  - prompt: Convert 7/8 to a decimal.
    answer_type: decimal
    answer: '0.875'
    solution: 7/8 means 7 ÷ 8. Use written division (or an equivalent fraction with a power-of-ten denominator). 7 ÷ 8 = 0.875.
  - prompt: Convert 3/40 to a decimal.
    answer_type: decimal
    answer: '0.075'
    solution: 3/40 means 3 ÷ 40. Use written division (or an equivalent fraction with a power-of-ten denominator). 3 ÷ 40 = 0.075.
  - prompt: Convert 11/16 to a decimal.
    answer_type: decimal
    answer: '0.6875'
    solution: 11/16 means 11 ÷ 16. Use written division (or an equivalent fraction with a power-of-ten denominator). 11 ÷ 16 = 0.6875.
  - prompt: Convert 7/32 to a decimal.
    answer_type: decimal
    answer: '0.21875'
    solution: 7/32 means 7 ÷ 32. Use written division (or an equivalent fraction with a power-of-ten denominator). 7 ÷ 32 = 0.21875.
- heading: Improper fractions, simplification and context
  items:
  - prompt: Convert 13/8 to a decimal.
    answer_type: decimal
    answer: '1.625'
    solution: 13/8 means 13 ÷ 8. Use written division (or an equivalent fraction with a power-of-ten denominator). 13 ÷ 8 = 1.625.
  - prompt: A ribbon is 9/4 metres long. Write its length as a decimal number of metres.
    answer_type: decimal
    answer: '2.25'
    solution: 9/4 means 9 ÷ 4. Use written division (or an equivalent fraction with a power-of-ten denominator). 9 ÷ 4 = 2.25.
  - prompt: Convert 6/15 to a decimal.
    answer_type: decimal
    answer: '0.4'
    solution: 6/15 means 6 ÷ 15. Use written division (or an equivalent fraction with a power-of-ten denominator). 6 ÷ 15 = 0.4.
  - prompt: In a group, 9/24 of the pupils travel by bus. Write this fraction as a decimal.
    answer_type: decimal
    answer: '0.375'
    solution: 9/24 means 9 ÷ 24. Use written division (or an equivalent fraction with a power-of-ten denominator). 9 ÷ 24 = 0.375.
challenge:
  prompt: A fraction with denominator 16 has decimal value 0.4375. Find its numerator. A second fraction is 3/16 greater than the first. Find the second fraction as a decimal, and the difference between the two fractions as a decimal.
  answer_type: multi_part
  parts:
  - label: First numerator
    answer_type: integer
    answer: '7'
  - label: Second fraction as a decimal
    answer_type: decimal
    answer: '0.625'
  - label: Difference as a decimal
    answer_type: decimal
    answer: '0.1875'
  solution: |-
    0.4375 × 16 = 7, so the first fraction is 7/16.
    7/16 + 3/16 = 10/16. Divide: 10 ÷ 16 = 0.625.
    The difference is 3/16, so 3 ÷ 16 = 0.1875. Check: 0.625 − 0.4375 = 0.1875.
related:
- kind: Prerequisite
  title: Short and Long Division
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-division
  description: Use written methods to divide whole numbers.
- kind: Prerequisite
  title: Generating Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--generating-equivalent-fractions
  description: Generate a fraction with a suitable power-of-ten denominator.
- kind: Next skill
  title: Converting Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-decimals-to-fractions
  description: Reverse the conversion and simplify a terminating decimal as a fraction.
- kind: Related skill
  title: Expressing One Quantity as a Percentage of Another
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--percentage-change--expressing-one-quantity-as-a-percentage-of-another
  description: Express a ratio of two quantities as a percentage.
- kind: Related skill
  title: Converting Fractions and Percentages
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-and-percentages
  description: Use decimal equivalents to convert fractions to percentages.
- kind: Related skill
  title: Converting Fractions to Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-fractions-to-recurring-decimals
  description: Find a repeating decimal expansion when division does not terminate.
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
.ni-answer-entry{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:9px 0}
.ni-fraction-entry{display:inline-grid;grid-template-rows:auto 2px auto;gap:4px;align-items:center;width:91px;max-width:100%;text-align:center}
.ni-entry-rule{background:#23445e;height:2px;width:100%}
.ni-entry-num,.ni-entry-den{display:flex;flex-direction:column;gap:4px;align-items:center}
.ni-entry-label{color:#526877;font-weight:700;font-size:.74rem;text-align:center}
.ni-entry-field,.ni-decimal{font:inherit;background:white;color:#23445e;border:1px solid #a6bdc6;border-radius:7px;padding:8px;text-align:center;width:100%;box-sizing:border-box;font-weight:750}
.ni-decimal{width:110px;font-size:1.1rem}.ni-entry-field[aria-invalid=true],.ni-decimal[aria-invalid=true]{border-color:#ac761c;background:#fff4e0}
.ni-entry-field:focus-visible,.ni-decimal:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.ni-enhanced>.input-wrap,.ni-enhanced>.math-keys,.ni-enhanced>.math-editor-panel{display:none!important}
.ni-enhanced>.ni-fraction-entry{margin:6px 0}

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

.fc-fraction-set{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;margin:9px 0}
.fc-fraction-set .ni-fraction-entry{width:112px}
.fc-fraction-set .ni-entry-field{font-size:1.05rem}
.fc-stage{border-top:1px solid #cadce0;padding-top:12px;margin-top:12px}
.fc-stage[hidden]{display:none!important}
.fc-stage h4{font-size:1.03rem;color:#23445e;margin:0 0 8px}
.fc-question{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap;font-size:1.35rem;font-weight:750;color:#075d55;margin:12px 0}
.fc-question .mx-fraction{font-size:1.15em}
.fc-set-models{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr));gap:9px;margin:12px 0}
.fc-model{padding:10px;background:white;border:1px solid #cbdde3;border-radius:8px;min-width:0}
.fc-model-label{font-size:.88rem;font-weight:750;color:#23445e;margin:4px 0 8px}
.fc-bar{height:45px;display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));border:2px solid #23445e;border-radius:4px;overflow:hidden;background:#e9f1f4}
.fc-bar span{border-right:1px solid #9eb6c0;background:#e9f1f4}.fc-bar span:last-child{border:0}.fc-bar span.shaded{background:#137f78}
.fc-grid{width:min(100%,186px);aspect-ratio:1;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));border:1.5px solid #34586b;margin:8px auto;box-sizing:border-box}
.fc-cell{background:#eef2f5;border-right:1px solid #8daab8;border-bottom:1px solid #8daab8}
.fc-cell:nth-child(10n){border-right:0}.fc-cell:nth-last-child(-n+10){border-bottom:0}.fc-cell.shaded{background:#137f78}
.fc-arrow{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:1.2rem;color:#075d55;font-weight:750;margin:12px 0}
.fc-arrow .fc-factor{font-size:.8rem;color:#23445e;font-weight:750;background:#e6f3ee;padding:6px;border-radius:6px}
</style>
<div class="knowledge-text">
<h3>A fraction is a division</h3>
<p>The numerator is the amount being divided; the denominator tells you the number of equal parts. The fraction <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> is the same as 3 ÷ 8. Divide the numerator by the denominator, not the other way around.</p>
<div class="mx-model"><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 3 ÷ 8 = 0.375</p><p>Because the numerator is smaller than the denominator, this fraction represents a number between 0 and 1.</p></div>
<h3>Method 1: use a denominator of 10, 100 or 1000</h3>
<p>If you can form an equivalent fraction with a power-of-ten denominator, read the result using decimal place value. Multiply the numerator and denominator by the same non-zero factor.</p>
<div class="mx-model"><p><strong>Convert <span class="mx-fraction" aria-label="7 over 20"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">20</span></span> to a decimal.</strong></p><div class="fc-set-models"><div class="fc-model"><p class="fc-model-label"><span class="mx-fraction" aria-label="7 over 20"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">20</span></span> of a whole</p><div class="fc-bar" style="--parts:20" role="img" aria-label="Seven of twenty equal parts shaded"><span class="shaded"></span><span class="shaded"></span><span class="shaded"></span><span class="shaded"></span><span class="shaded"></span><span class="shaded"></span><span class="shaded"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span><span class="blank"></span></div><p class="mx-note">7 of 20 equal parts shaded.</p></div><div class="fc-model"><p class="fc-model-label"><span class="mx-fraction" aria-label="35 over 100"><span class="mx-top" aria-hidden="true">35</span><span class="mx-bottom" aria-hidden="true">100</span></span> of a whole</p><div class="fc-grid" role="img" aria-label="Thirty-five of one hundred equal squares shaded"><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell shaded"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div><div class="fc-cell blank"></div></div><p class="mx-note">35 hundredths of the same whole.</p></div></div><div class="fc-arrow"><span class="mx-fraction" aria-label="7 over 20"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">20</span></span><span class="fc-factor">× 5 on top and bottom →</span><span class="mx-fraction" aria-label="35 over 100"><span class="mx-top" aria-hidden="true">35</span><span class="mx-bottom" aria-hidden="true">100</span></span></div><p class="mx-equation"><span class="mx-fraction" aria-label="7 over 20"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">20</span></span> = <span class="mx-fraction" aria-label="35 over 100"><span class="mx-top" aria-hidden="true">35</span><span class="mx-bottom" aria-hidden="true">100</span></span> = 0.35</p></div>
<p>You can also simplify first. For example, <span class="mx-fraction" aria-label="6 over 15"><span class="mx-top" aria-hidden="true">6</span><span class="mx-bottom" aria-hidden="true">15</span></span> = <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> = <span class="mx-fraction" aria-label="4 over 10"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">10</span></span> = 0.4.</p>
<h3>Method 2: use written division</h3>
<p>When the denominator is not easy to scale to 10 or 100, write the numerator as the dividend. Divide from left to right, placing the quotient digits in the correct columns. When a remainder remains, append a zero to continue into the next decimal place. Adding zeros after the decimal point does not change the value of the dividend.</p>
<div class="dc-model"><p><strong>Convert <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> to a decimal.</strong> Use 3.000 ÷ 8.</p><div class="dc-scroll"><table class="dd-table" style="min-width:299px" aria-label="Short division by 8"><thead><tr><th class="dd-label" scope="col">Place value</th><th scope="col">1</th><th class="dd-dot" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th><th scope="col">0.001</th></tr></thead><tbody><tr class="dd-quotient"><th class="dd-label" scope="row">Quotient</th><td class="">0</td><td class="dd-dot">.</td><td class="">3</td><td class="">7</td><td class="">5</td></tr><tr class=""><th class="dd-label" scope="row">Remainder in</th><td class="dd-carry"></td><td class="dd-dot"></td><td class="dd-carry">3</td><td class="dd-carry">6</td><td class="dd-carry">4</td></tr><tr class=""><th class="dd-label dd-divisor" scope="row">÷ 8</th><td class="">3</td><td class="dd-dot">.</td><td class="dd-pad">0</td><td class="dd-pad">0</td><td class="dd-pad">0</td></tr><tr class=""><th class="dd-label" scope="row">Remainder out</th><td class="dd-carry">3</td><td class="dd-dot"></td><td class="dd-carry">6</td><td class="dd-carry">4</td><td class="dd-carry">0</td></tr></tbody></table></div><div class="dc-legend"><span><i class="pad"></i>Added placeholder zeros</span></div><p class="dc-equation"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 3 ÷ 8 = 0.375</p></div>
<h3>Remember the zeros in the answer</h3>
<div class="dc-model"><p><strong>Convert <span class="mx-fraction" aria-label="3 over 40"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">40</span></span> to a decimal.</strong></p><div class="dc-scroll"><table class="dd-table" style="min-width:299px" aria-label="Short division by 40"><thead><tr><th class="dd-label" scope="col">Place value</th><th scope="col">1</th><th class="dd-dot" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th><th scope="col">0.001</th></tr></thead><tbody><tr class="dd-quotient"><th class="dd-label" scope="row">Quotient</th><td class="">0</td><td class="dd-dot">.</td><td class="">0</td><td class="">7</td><td class="">5</td></tr><tr class=""><th class="dd-label" scope="row">Remainder in</th><td class="dd-carry"></td><td class="dd-dot"></td><td class="dd-carry">3</td><td class="dd-carry">30</td><td class="dd-carry">20</td></tr><tr class=""><th class="dd-label dd-divisor" scope="row">÷ 40</th><td class="">3</td><td class="dd-dot">.</td><td class="dd-pad">0</td><td class="dd-pad">0</td><td class="dd-pad">0</td></tr><tr class=""><th class="dd-label" scope="row">Remainder out</th><td class="dd-carry">3</td><td class="dd-dot"></td><td class="dd-carry">30</td><td class="dd-carry">20</td><td class="dd-carry">0</td></tr></tbody></table></div><p class="dc-note">40 does not fit into 3 ones or 30 tenths, so record zeros in both quotient places. Exchange into hundredths to continue.</p><p class="dc-equation"><span class="mx-fraction" aria-label="3 over 40"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">40</span></span> = 0.075</p></div>
<h3>Improper fractions can be greater than one</h3>
<div class="dc-model"><p><strong>Convert <span class="mx-fraction" aria-label="13 over 8"><span class="mx-top" aria-hidden="true">13</span><span class="mx-bottom" aria-hidden="true">8</span></span> to a decimal.</strong></p><div class="dc-scroll"><table class="dd-table" style="min-width:347px" aria-label="Short division by 8"><thead><tr><th class="dd-label" scope="col">Place value</th><th scope="col">10</th><th scope="col">1</th><th class="dd-dot" scope="col">.</th><th scope="col">0.1</th><th scope="col">0.01</th><th scope="col">0.001</th></tr></thead><tbody><tr class="dd-quotient"><th class="dd-label" scope="row">Quotient</th><td class=""></td><td class="">1</td><td class="dd-dot">.</td><td class="">6</td><td class="">2</td><td class="">5</td></tr><tr class=""><th class="dd-label" scope="row">Remainder in</th><td class="dd-carry"></td><td class="dd-carry">1</td><td class="dd-dot"></td><td class="dd-carry">5</td><td class="dd-carry">2</td><td class="dd-carry">4</td></tr><tr class=""><th class="dd-label dd-divisor" scope="row">÷ 8</th><td class="">1</td><td class="">3</td><td class="dd-dot">.</td><td class="dd-pad">0</td><td class="dd-pad">0</td><td class="dd-pad">0</td></tr><tr class=""><th class="dd-label" scope="row">Remainder out</th><td class="dd-carry">1</td><td class="dd-carry">5</td><td class="dd-dot"></td><td class="dd-carry">2</td><td class="dd-carry">4</td><td class="dd-carry">0</td></tr></tbody></table></div><p class="dc-equation"><span class="mx-fraction" aria-label="13 over 8"><span class="mx-top" aria-hidden="true">13</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 13 ÷ 8 = 1.625</p><p>Check by multiplying the answer by the denominator: 1.625 × 8 = 13.</p></div>
<h3>Terminating and recurring answers</h3>
<p>Some divisions never reach a zero remainder. For example, <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> = 0.333… and the threes repeat forever. Do not round a recurring decimal and claim the rounded value is exactly equal to the fraction. The interactive activity below focuses on terminating decimal answers; recurring decimals are covered in a later skill.</p>
<h3>Explore fraction-to-decimal conversion</h3>
<p>Enter a numerator from 0 to 999 and a denominator from 1 to 99. First identify the correct division, then complete each quotient digit and remainder. Add a zero when needed to continue an exact terminating calculation.</p>
<div class="dc-explorer" id="fc-explorer">
<form class="fc-fraction-set" id="fc-start-form" novalidate>
<div class="ni-fraction-entry"><div class="ni-entry-num"><label class="ni-entry-label" for="fc-a">Numerator</label><input class="ni-entry-field" id="fc-a" type="text" inputmode="numeric" maxlength="3" value="3" autocomplete="off"></div><div class="ni-entry-rule"></div><div class="ni-entry-den"><input class="ni-entry-field" id="fc-b" type="text" inputmode="numeric" maxlength="2" value="8" autocomplete="off"><label class="ni-entry-label" for="fc-b">Denominator</label></div></div>
<button class="dc-btn" type="submit">Set up fraction</button><button class="dc-btn secondary" type="button" id="fc-example">Try another example</button></form>
<p id="fc-setup-feedback" class="dc-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="fc-panel" hidden>
<p class="fc-question" id="fc-problem"></p>
<div class="fc-stage"><h4>Write the division</h4><form class="dc-toolbar" id="fc-convert-form" novalidate><label class="dc-field dc-short" for="fc-dividend">Dividend<input id="fc-dividend" inputmode="numeric" maxlength="3" autocomplete="off"></label><span class="dc-equation" aria-hidden="true">÷</span><label class="dc-field dc-short" for="fc-divisor">Divisor<input id="fc-divisor" inputmode="numeric" maxlength="2" autocomplete="off"></label><button class="dc-btn" type="submit">Check division</button></form><p id="fc-convert-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div class="fc-stage" id="fc-division-phase" hidden><div id="fc-table"></div>
<div class="dc-legend"><span><i class="pad"></i>Extra placeholder zero</span><span><i class="active"></i>Current column</span></div>
<div id="fc-column-step" class="dd-phase"><h4>Work through the place values</h4><p id="fc-column-prompt" class="dc-column-prompt"></p><p id="fc-combined" class="dd-value"></p>
<div id="fc-zero-prompt" class="dd-zero" hidden><p id="fc-zero-text"></p><button class="dc-btn secondary" type="button" id="fc-zero">Append a zero</button></div>
<form class="dc-toolbar" id="fc-column-form" novalidate><label class="dc-field dc-short" for="fc-digit">Quotient digit<input id="fc-digit" type="text" inputmode="numeric" maxlength="1" autocomplete="off"></label><label class="dc-field dc-short" for="fc-remainder">Remainder<input id="fc-remainder" type="text" inputmode="numeric" maxlength="2" autocomplete="off"></label><button class="dc-btn" type="submit">Check column</button></form><p id="fc-column-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div id="fc-final-step" class="dd-phase" hidden><h4>Write the complete decimal</h4><p class="dc-column-prompt">Read the quotient row, including the decimal point and any necessary zeros.</p><form class="dc-toolbar" id="fc-final-form" novalidate><label class="dc-field" for="fc-answer">Decimal<input id="fc-answer" type="text" inputmode="decimal" maxlength="14" autocomplete="off"></label><button class="dc-btn" type="submit">Check answer</button></form><p id="fc-final-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div><p id="fc-result" class="fc-question" aria-live="polite"></p><p id="fc-inverse" class="dc-note"></p></div></div>
<button type="button" class="dc-btn secondary" id="fc-reset">Reset calculation</button><noscript><p>The interactive activity requires JavaScript. Use the worked models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> reversing the division or joining numerator and denominator as decimal digits. For example, <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> is neither 8 ÷ 3 nor 0.38. Divide 3 by 8 to obtain 0.375.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall equivalent fractions, decimal place value and short or long division.</p></div>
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
function pair(a,b){
 const n=readInt(a,3),d=readInt(b,2);
 if(n===null||d===null||d<1||d>99)throw Error('Enter a whole-number numerator from 0 to 999 and a denominator from 1 to 99. A denominator cannot be zero.');
 return {n,d};
}
function gradeConversion(p,a,b){
 const n=readInt(a,3),d=readInt(b,2);
 if(n===p.n&&d===p.d)return {status:'correct',message:'Correct. A fraction means numerator divided by denominator.'};
 if(n===p.d&&d===p.n)return {status:'retry',message:'The order is reversed. The numerator goes first, then divide by the denominator.'};
 return {status:'retry',message:'Use the numerator as the dividend and the denominator as the divisor.'};
}
function create(a,b){
 const p=pair(a,b),A=parseDecimal(String(p.n)),B=p.d;
 const t=termination(A,B);
 if(!t.terminates)throw Error('This fraction has a recurring decimal expansion, so it does not have an exact terminating decimal. Recurring decimals are covered in a later skill.');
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
if(typeof module==='object'&&module.exports)module.exports={parseDecimal,readInt,formatScaled,gcd,termination,pair,gradeConversion,create,place,placeValue,expected,gradeColumn,advance,appendZero,gradeFinal,tokens};
if(typeof document==='undefined')return;
function setup(){
 formatDisplays();
 if(typeof MutationObserver==='function')new MutationObserver(formatDisplays).observe(document.body,{subtree:true,childList:true,characterData:true});
 const root=document.getElementById('fc-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#fc-'+id),a=get('a'),b=get('b'),startForm=get('start-form'),example=get('example'),setupFeedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),tableWrap=get('table'),columnStep=get('column-step'),prompt=get('column-prompt'),combined=get('combined'),zeroPrompt=get('zero-prompt'),zeroText=get('zero-text'),zeroBtn=get('zero'),columnForm=get('column-form'),digit=get('digit'),remainder=get('remainder'),columnFeedback=get('column-feedback'),finalStep=get('final-step'),answer=get('answer'),finalForm=get('final-form'),finalFeedback=get('final-feedback'),result=get('result'),inverse=get('inverse'),reset=get('reset'),convertForm=get('convert-form'),dividend=get('dividend'),divisor=get('divisor'),convertFeedback=get('convert-feedback'),divisionPhase=get('division-phase');
 const examples=[['3','8'],['7','20'],['3','40'],['13','8'],['6','15'],['7','32'],['19','25'],['4','2'],['0','7'],['1','3']];
 let s=null,p=null,exampleIndex=0;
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
 function clearDivision(){s=null;divisionPhase.hidden=true;tableWrap.replaceChildren();columnStep.hidden=false;finalStep.hidden=true;zeroPrompt.hidden=true;columnForm.hidden=false;result.replaceChildren();inverse.textContent='';say(columnFeedback,'');say(finalFeedback,'');}
 function clear(){p=null;panel.hidden=true;clearDivision();dividend.value='';divisor.value='';say(convertFeedback,'');}
 function showProblem(confirmed=false){problem.replaceChildren();problem.append(frac(p.n,p.d));if(confirmed)problem.append(document.createTextNode(' = '+p.n+' ÷ '+p.d));}
 function load(){
  clear();a.removeAttribute('aria-invalid');b.removeAttribute('aria-invalid');
  try{p=pair(a.value,b.value);}catch(err){say(setupFeedback,err.message,'retry');if(readInt(a.value,3)===null)a.setAttribute('aria-invalid','true');if(!readInt(b.value,2))b.setAttribute('aria-invalid','true');return;}
  say(setupFeedback,'Write the division represented by the fraction.');showProblem();panel.hidden=false;
 }
 function beginDivision(){
  clearDivision();showProblem(true);
  try{s=create(p.n,p.d);}catch(err){say(convertFeedback,'Correct division. '+err.message,'correct');return;}
  divisionPhase.hidden=false;say(columnFeedback,'Work from left to right.');current();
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
 for(const x of [dividend,divisor])x.addEventListener('input',()=>{clearDivision();if(p)showProblem();say(convertFeedback,'Check the dividend and divisor.');});
 convertForm.addEventListener('submit',ev=>{ev.preventDefault();if(!p)return;clearDivision();const g=gradeConversion(p,dividend.value,divisor.value);say(convertFeedback,g.message,g.status);if(g.status==='correct')beginDivision();else showProblem();});
 for(const x of [a,b])x.addEventListener('input',()=>{clear();say(setupFeedback,'Choose Set up calculation to use the new numbers.');});
 example.addEventListener('click',()=>{exampleIndex=(exampleIndex+1)%examples.length;[a.value,b.value]=examples[exampleIndex];load();});
 reset.addEventListener('click',load);
 zeroBtn.addEventListener('click',()=>{if(!s||!s.waiting)return;appendZero(s);current();say(columnFeedback,'Correct. Adding a zero to the right of the decimal has not changed the dividend.','correct');});
 for(const x of [digit,remainder])x.addEventListener('input',()=>{digit.removeAttribute('aria-invalid');remainder.removeAttribute('aria-invalid');say(columnFeedback,'Check the quotient digit and remainder.');});
 columnForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||s.done||s.waiting)return;const e=expected(s),g=advance(s,digit.value,remainder.value);say(columnFeedback,g.message,g.status);
  if(g.status!=='correct'){digit.setAttribute('aria-invalid','true');remainder.setAttribute('aria-invalid','true');return;}
  current();say(columnFeedback,s.done?'Correct. The remainder is zero.':s.waiting?'Correct. Append a zero to continue.':'Correct. Move to the next smaller place value.','correct');
 });
 answer.addEventListener('input',()=>{result.replaceChildren();inverse.textContent='';answer.removeAttribute('aria-invalid');say(finalFeedback,'Check the complete quotient.');});
 finalForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||!s.done)return;const g=gradeFinal(s,answer.value);say(finalFeedback,g.message,g.status);result.replaceChildren();inverse.textContent='';
  if(g.status==='correct'){answer.removeAttribute('aria-invalid');const q=formatScaled(s.answer,s.precision);result.append(frac(p.n,p.d),document.createTextNode(' = '+s.A.display+' ÷ '+s.B+' = '+q));inverse.textContent='Check: '+q+' × '+s.B+' = '+s.A.display+'.';}
  else answer.setAttribute('aria-invalid','true');
 });
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
