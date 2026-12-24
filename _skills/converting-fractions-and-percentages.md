---
layout: skill
title: Converting Fractions and Percentages
skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-and-percentages
objective: Convert fractions to percentages and percentages to fractions, using equivalent fractions, multiplication by 100, and simplification to lowest terms.
hero:
  left: 7/20
  right: 35%
  caption: Percent means out of one hundred.
video_id: ''
video_title: Converting fractions and percentages
video_plan:
- Use a fraction bar and hundred square to show that 7/20 = 35/100 = 35%. Explain percent as out of one hundred.
- Model converting a fraction to a percentage by finding an equivalent denominator of 100 when possible.
- Use numerator × 100 ÷ denominator for fractions such as 3/8. Connect this to dividing by the denominator and then multiplying by 100.
- Convert percentages to fractions over 100, clearing decimal numerators by multiplying top and bottom by the same power of ten, then simplifying.
- Include percentages greater than 100%, percentages below 1% and fractions with recurring percentage values. Distinguish an exact fractional percentage from an explicitly rounded decimal percentage.
examples:
- heading: Use a denominator of 100
  prompt: Write 7/20 as a percentage.
  steps:
  - 20 × 5 = 100.
  - 'Multiply the numerator and denominator by 5: 7/20 = 35/100.'
  - 35 out of 100 means 35%.
  answer: 35%
  note: An equivalent fraction with denominator 100 gives the percentage immediately.
- heading: Multiply the fraction by 100
  prompt: Write 3/8 as a percentage.
  steps:
  - Find the percentage number by multiplying the fraction by 100.
  - 3 × 100 ÷ 8 = 300 ÷ 8 = 37.5.
  - 'Write the percentage sign: 37.5%.'
  answer: 37.5%
  note: The alternative route is 3 ÷ 8 = 0.375, then 0.375 × 100 = 37.5.
- heading: Write a percentage over 100
  prompt: Write 45% as a fraction in lowest terms.
  steps:
  - 45% means 45/100.
  - The highest common factor of 45 and 100 is 5.
  - 'Divide both by 5: 45/100 = 9/20.'
  answer: 9/20
  note: A fraction in lowest terms has no common factor greater than 1.
- heading: Convert a decimal percentage
  prompt: Write 12.5% as a fraction in lowest terms.
  steps:
  - 12.5% means 12.5/100.
  - 'Multiply numerator and denominator by 10: 125/1000.'
  - 'Divide both by 125: 125/1000 = 1/8.'
  answer: 1/8
  note: The numerator and denominator of the final fraction must be integers.
diagnostic:
- prompt: Which percentage is equivalent to 3/5?
  options:
  - text: 3%
    correct: false
    feedback: This uses only the numerator.
  - text: 60%
    correct: true
    feedback: Correct. 3/5 = 60/100 = 60%.
  - text: 35%
    correct: false
    feedback: Do not join the numerator and denominator to form a percentage.
  - text: 0.6%
    correct: false
    feedback: 0.6 is the decimal equivalent, not the percentage number.
- prompt: Which fraction in lowest terms is equivalent to 18%?
  options:
  - text: 18/100
    correct: false
    feedback: This is equivalent, but it is not simplified.
  - text: 9/5
    correct: false
    feedback: 18/100 is less than one, whereas 9/5 is greater than one.
  - text: 9/50
    correct: true
    feedback: Correct. Divide both numerator and denominator by 2.
  - text: 18/10
    correct: false
    feedback: 18/10 equals 180%.
- prompt: What is 12.5% as a fraction in lowest terms?
  options:
  - text: 1/2
    correct: false
    feedback: One half is 50%.
  - text: 12/5
    correct: false
    feedback: 12/5 is greater than one.
  - text: 5/8
    correct: false
    feedback: Five eighths is 62.5%.
  - text: 1/8
    correct: true
    feedback: Correct. 12.5/100 = 125/1000 = 1/8.
practice:
- heading: Convert fractions to percentages
  items:
  - prompt: Write 7/25 as a percentage.
    answer_type: percentage
    answer: '28'
    unit: '%'
    solution: 'Multiply the fraction by 100 to find the percentage number: 7 × 100 ÷ 25 = 700 ÷ 25 = 28. Therefore 7/25 = 28%.'
  - prompt: Write 9/20 as a percentage.
    answer_type: percentage
    answer: '45'
    unit: '%'
    solution: 'Multiply the fraction by 100 to find the percentage number: 9 × 100 ÷ 20 = 900 ÷ 20 = 45. Therefore 9/20 = 45%.'
  - prompt: Write 5/8 as a percentage.
    answer_type: percentage
    answer: '62.5'
    unit: '%'
    solution: 'Multiply the fraction by 100 to find the percentage number: 5 × 100 ÷ 8 = 500 ÷ 8 = 62.5. Therefore 5/8 = 62.5%.'
  - prompt: Write 1/16 as a percentage.
    answer_type: percentage
    answer: '6.25'
    unit: '%'
    solution: 'Multiply the fraction by 100 to find the percentage number: 1 × 100 ÷ 16 = 100 ÷ 16 = 6.25. Therefore 1/16 = 6.25%.'
- heading: Convert percentages to fractions
  items:
  - prompt: Write 42% as a fraction in lowest terms.
    answer_type: fraction
    answer: 21/50
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 42% = 42/100 = 21/50. Simplify by dividing both numerator and denominator by their highest common factor.
  - prompt: Write 75% as a fraction in lowest terms.
    answer_type: fraction
    answer: 3/4
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 75% = 75/100 = 3/4. Simplify by dividing both numerator and denominator by their highest common factor.
  - prompt: Write 17.5% as a fraction in lowest terms.
    answer_type: fraction
    answer: 7/40
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 17.5% = 17.5/100 = 175/1000 = 7/40. Simplify by dividing both numerator and denominator by their highest common factor.
  - prompt: Write 0.4% as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/250
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 0.4% = 0.4/100 = 4/1000 = 1/250. Simplify by dividing both numerator and denominator by their highest common factor.
- heading: Apply in context and use rounding
  items:
  - prompt: 13/40 of a group walk to school. Write this proportion as a percentage.
    answer_type: percentage
    answer: '32.5'
    unit: '%'
    solution: 'Multiply the fraction by 100 to find the percentage number: 13 × 100 ÷ 40 = 1300 ÷ 40 = 32.5. Therefore 13/40 = 32.5%.'
  - prompt: A quantity is 135% of a reference amount. Write this as an improper fraction in lowest terms.
    answer_type: fraction
    answer: 27/20
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 135% = 135/100 = 27/20. Simplify by dividing both numerator and denominator by their highest common factor.
  - prompt: A survey result is 0.75%. Write this as a fraction in lowest terms.
    answer_type: fraction
    answer: 3/400
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 0.75% = 0.75/100 = 75/10000 = 3/400. Simplify by dividing both numerator and denominator by their highest common factor.
  - prompt: Write 7/6 as a percentage, rounded to one decimal place.
    answer_type: percentage
    answer: '116.7'
    unit: '%'
    solution: 7 × 100 ÷ 6 = 116.666… . Rounded to one decimal place, this is 116.7%. The exact percentage is 116 2/3%.
challenge:
  prompt: A rectangle is divided into three non-overlapping regions. Region A covers 3/8 of the whole and region B covers 22.5% of the whole. Region C covers the remainder. Write region A as a percentage, find the total percentage covered by A and B, and write region C as a fraction in lowest terms.
  answer_type: multi_part
  parts:
  - label: Region A percentage
    answer_type: percentage
    answer: '37.5'
    unit: '%'
  - label: Total percentage of A and B
    answer_type: percentage
    answer: '60'
    unit: '%'
  - label: Region C fraction
    answer_type: fraction
    answer: 2/5
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  solution: |-
    3/8 = 37.5%.
    37.5% + 22.5% = 60%.
    Region C covers 100% − 60% = 40%.
    40% = 40/100 = 2/5.
related:
- kind: Prerequisite
  title: Converting Fractions to Decimals
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-to-decimals
  description: Divide a numerator by its denominator to find a decimal equivalent.
- kind: Prerequisite
  title: Converting Decimals and Percentages
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-decimals-and-percentages
  description: Scale a decimal or percentage number by 100.
- kind: Next skill
  title: Ordering FDP Values
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--ordering-fdp-values
  description: Compare fractions, decimals and percentages using a common representation.
- kind: Related skill
  title: Expressing One Quantity as a Percentage of Another
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--percentage-change--expressing-one-quantity-as-a-percentage-of-another
  description: Express a fraction of a quantity as a percentage.
- kind: Related skill
  title: Finding Any Percentage of an Amount
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--percentages-of-amounts--finding-any-percentage-of-an-amount
  description: Use an equivalent fraction or decimal to calculate a percentage of an amount.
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


.fp-models{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr));gap:10px;align-items:start;margin:10px 0}
.fp-model{background:white;border:1px solid #cbdde3;border-radius:8px;padding:10px;min-width:0}
.fp-label{font-size:.91rem;color:#23445e;font-weight:750;text-align:center;margin:4px 0 8px}
.fp-bar{height:44px;display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));border:2px solid #34586b;border-radius:4px;overflow:hidden;background:#eef2f5;margin:10px 0}
.fp-seg{border-right:1px solid #9eb6c0;background:#eef2f5}.fp-seg:last-child{border-right:0}.fp-seg.shaded{background:#137f78}
.fp-grid{width:min(100%,190px);aspect-ratio:1;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));border:1.5px solid #34586b;margin:8px auto;box-sizing:border-box}
.fp-cell{background:#eef2f5;border-right:1px solid #8daab8;border-bottom:1px solid #8daab8}.fp-cell:nth-child(10n){border-right:0}.fp-cell:nth-last-child(-n+10){border-bottom:0}.fp-cell.full{background:#137f78}.fp-cell.partial{background:linear-gradient(to right,#137f78 0%,#137f78 var(--fill),#eef2f5 var(--fill),#eef2f5 100%)}
.fp-caption{font-size:.84rem;color:#526877;text-align:center;margin:7px 0;line-height:1.45}
.fp-stage{border-top:1px solid #cadce0;margin-top:12px;padding-top:12px}
.fp-stage[hidden],.fp-visual[hidden],.fp-entry-flex[hidden],.fp-control[hidden]{display:none!important}
.fp-stage h4{color:#23445e;font-size:1.05rem;margin:0 0 8px}
.fp-equation{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;color:#075d55;font-size:1.25rem;font-weight:750;margin:12px 0;min-height:1.3em}
.fp-equation .mx-fraction{font-size:1.12em}
.fp-input-row{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;margin:10px 0}
.fp-entry-flex{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0;color:#23445e;font-size:1.12rem;font-weight:750}
.fp-entry-flex .ni-fraction-entry,.fp-input-row .ni-fraction-entry{width:111px}
.fp-factor{display:inline-block;background:#e6f3ee;color:#075d55;border:1px solid #acd5c9;border-radius:6px;padding:7px;font-weight:750;font-size:.9rem}
.fp-pct-wrap{display:flex;align-items:center;gap:5px;font-weight:750;color:#23445e}
.fp-visual{border-top:1px solid #cbdde3;padding-top:9px;margin:10px 0}
.fp-model-note{font-size:.88rem;color:#526877;margin:8px 0}
@media(max-width:420px){.fp-equation{font-size:1.08rem}.fp-entry-flex .ni-fraction-entry{width:86px}}
</style>

<div class="knowledge-text">
<h3>Percent means out of one hundred</h3>
<p>One whole is 100%. Each square in a hundred square represents <span class="mx-fraction" aria-label="1 over 100"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">100</span></span> of the whole, or 1%. Fractions and percentages are different ways to represent the same proportion.</p>
<div class="mx-model"><p><strong>Convert <span class="mx-fraction" aria-label="7 over 20"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">20</span></span> to a percentage.</strong></p><div class="fp-models"><div class="fp-model"><p class="fp-label">Fraction of a whole</p><div class="fp-bar" style="--parts:20" role="img" aria-label="7 of 20 equal parts shaded"><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div></div><p class="fp-caption"><span class="mx-fraction" aria-label="7 over 20"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">20</span></span> of the whole shaded.</p></div><div class="fp-model"><p class="fp-label">Hundred square</p><div class="fp-grid" role="img" aria-label="35 of 100 squares shaded"><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div></div><p class="fp-caption">35 full squares shaded. Each square represents 1%.</p></div></div><div class="fp-equation"><span class="mx-fraction" aria-label="7 over 20"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">20</span></span><span class="fp-factor">× 5 on top and bottom →</span><span class="mx-fraction" aria-label="35 over 100"><span class="mx-top" aria-hidden="true">35</span><span class="mx-bottom" aria-hidden="true">100</span></span> = 35%</div></div>
<h3>Convert any fraction to a percentage</h3>
<p>If the denominator is easy to scale to 100, use an equivalent fraction. Otherwise, multiply the fraction by 100 to find the percentage number: multiply its numerator by 100 and divide by its denominator. This gives the same result as converting to a decimal first and then multiplying by 100.</p>
<div class="mx-model"><p><strong>Convert <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> to a percentage.</strong></p><div class="fp-models"><div class="fp-model"><p class="fp-label">Fraction of a whole</p><div class="fp-bar" style="--parts:8" role="img" aria-label="3 of 8 equal parts shaded"><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg shaded"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div><div class="fp-seg blank"></div></div><p class="fp-caption"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> of the whole shaded.</p></div><div class="fp-model"><p class="fp-label">Hundred square</p><div class="fp-grid" role="img" aria-label="37.5 of 100 squares shaded"><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell partial" style="--fill:50%"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div></div><p class="fp-caption">37 full squares and 0.5 of the next square shaded. Each square represents 1%.</p></div></div><p class="mx-equation">3 × 100 ÷ 8 = 300 ÷ 8 = 37.5</p><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 37.5%</p><p class="mx-note">The equivalent decimal is 0.375. The percentage is 37.5%, including half of a small square.</p></div>
<h3>Convert a percentage to a fraction</h3>
<p>Write the percentage number over 100. Then simplify the fraction to lowest terms by dividing the numerator and denominator by the same common factor.</p>
<div class="mx-model"><p><strong>Convert 45% to a fraction.</strong></p><div class="fp-models"><div class="fp-model"><p class="fp-label">Hundred square</p><div class="fp-grid" role="img" aria-label="45 of 100 squares shaded"><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell full"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div><div class="fp-cell blank"></div></div><p class="fp-caption">45 full squares shaded. Each square represents 1%.</p></div></div><div class="fp-equation">45% = <span class="mx-fraction" aria-label="45 over 100"><span class="mx-top" aria-hidden="true">45</span><span class="mx-bottom" aria-hidden="true">100</span></span><span class="fp-factor">÷ 5 on top and bottom →</span><span class="mx-fraction" aria-label="9 over 20"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">20</span></span></div></div>
<h3>Percentages can have decimal parts</h3>
<div class="mx-model"><p><strong>Convert 12.5% to a fraction in lowest terms.</strong></p><div class="fp-equation">12.5% = <span class="mx-fraction" aria-label="12.5 over 100"><span class="mx-top" aria-hidden="true">12.5</span><span class="mx-bottom" aria-hidden="true">100</span></span><span class="fp-factor">× 10 on top and bottom →</span><span class="mx-fraction" aria-label="125 over 1000"><span class="mx-top" aria-hidden="true">125</span><span class="mx-bottom" aria-hidden="true">1000</span></span></div><div class="fp-equation"><span class="mx-fraction" aria-label="125 over 1000"><span class="mx-top" aria-hidden="true">125</span><span class="mx-bottom" aria-hidden="true">1000</span></span><span class="fp-factor">÷ 125 on top and bottom →</span><span class="mx-fraction" aria-label="1 over 8"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">8</span></span></div><p>Multiply numerator and denominator by the same power of ten to clear any decimal places before simplifying.</p></div>
<p>Percentages above 100% give improper fractions: 125% = <span class="mx-fraction" aria-label="125 over 100"><span class="mx-top" aria-hidden="true">125</span><span class="mx-bottom" aria-hidden="true">100</span></span> = <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span>. Percentages below 1% give small fractions: 0.4% = <span class="mx-fraction" aria-label="0.4 over 100"><span class="mx-top" aria-hidden="true">0.4</span><span class="mx-bottom" aria-hidden="true">100</span></span> = <span class="mx-fraction" aria-label="4 over 1000"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">1000</span></span> = <span class="mx-fraction" aria-label="1 over 250"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">250</span></span>.</p>
<h3>Exact and rounded percentages</h3>
<p>Some fractions produce recurring decimal percentage numbers. For example, <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-mixed" aria-label="66 and 2 over 3"><span class="mx-whole" aria-hidden="true">66</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></span>% exactly. If asked for a percentage to one decimal place, write <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> ≈ 66.7%. The approximation sign is important: the rounded value is not exactly equal to the fraction.</p>
<h3>Explore conversions in both directions</h3>
<p>Choose a fraction with numerator 0–999 and denominator 1–99, or a percentage from 0 to 999.999%. Follow the stages to convert it. For a recurring percentage result, give a rounded answer to one decimal place; the exact fractional percentage will also be shown. A hundred-square hint is available for proportions up to three wholes.</p>
<div class="dc-explorer" id="fp-explorer">
<form class="fp-input-row" id="fp-start-form" novalidate><label class="dc-field" for="fp-mode">Convert<select id="fp-mode"><option value="to-percent">Fraction to percentage</option><option value="to-fraction">Percentage to fraction</option></select></label>
<div class="fp-control" id="fp-frac-control"><div class="ni-fraction-entry"><div class="ni-entry-num"><label class="ni-entry-label" for="fp-a">Numerator</label><input class="ni-entry-field" id="fp-a" inputmode="numeric" maxlength="3" value="7" autocomplete="off"></div><div class="ni-entry-rule"></div><div class="ni-entry-den"><input class="ni-entry-field" id="fp-b" inputmode="numeric" maxlength="2" value="20" autocomplete="off"><label class="ni-entry-label" for="fp-b">Denominator</label></div></div></div>
<div class="fp-control" id="fp-pct-control" hidden><label class="dc-field" for="fp-p">Percentage<span class="fp-pct-wrap"><input id="fp-p" inputmode="decimal" maxlength="8" value="12.5" autocomplete="off">%</span></label></div><button class="dc-btn" type="submit">Set up conversion</button><button class="dc-btn secondary" type="button" id="fp-example">Try another example</button></form>
<p id="fp-setup-feedback" class="dc-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="fp-panel" hidden><div class="fp-equation" id="fp-problem"></div>
<div class="fp-stage" id="fp-frac-phase" hidden><h4>Find the percentage calculation</h4><p>Multiply the numerator by 100 and keep the original denominator as the divisor.</p><form class="dc-toolbar" id="fp-calc-form" novalidate><label class="dc-field" for="fp-calc-n">Numerator × 100<input id="fp-calc-n" inputmode="numeric" maxlength="7" autocomplete="off"></label><span class="dc-equation" aria-hidden="true">÷</span><label class="dc-field dc-short" for="fp-calc-d">Divisor<input id="fp-calc-d" inputmode="numeric" maxlength="3" autocomplete="off"></label><button class="dc-btn" type="submit">Check calculation</button></form><p id="fp-calc-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div class="fp-stage" id="fp-pct-phase" hidden><h4>Find the percentage</h4><p class="dc-column-prompt" id="fp-pct-prompt"></p><form class="dc-toolbar" id="fp-pct-form" novalidate><label class="dc-field" for="fp-answer-pct">Percentage<span class="fp-pct-wrap"><input id="fp-answer-pct" inputmode="decimal" maxlength="15" autocomplete="off">%</span></label><button class="dc-btn" type="submit">Check percentage</button></form><p id="fp-pct-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div class="fp-stage" id="fp-raw-phase" hidden><h4>Form a fraction with integer parts</h4><p class="fp-equation" id="fp-raw-prompt"></p><form class="fp-entry-flex" id="fp-raw-form" novalidate><div class="ni-fraction-entry"><div class="ni-entry-num"><label class="ni-entry-label" for="fp-raw-n">Numerator</label><input class="ni-entry-field" id="fp-raw-n" inputmode="numeric" maxlength="7" autocomplete="off"></div><div class="ni-entry-rule"></div><div class="ni-entry-den"><input class="ni-entry-field" id="fp-raw-d" inputmode="numeric" maxlength="7" autocomplete="off"><label class="ni-entry-label" for="fp-raw-d">Denominator</label></div></div><button class="dc-btn" type="submit">Check fraction</button></form><p class="dc-feedback" id="fp-raw-feedback" role="status" aria-live="polite"></p></div>
<div class="fp-stage" id="fp-simple-phase" hidden><h4>Simplify to lowest terms</h4><p class="fp-equation" id="fp-simple-prompt"></p><form class="fp-entry-flex" id="fp-simple-form" novalidate><div class="ni-fraction-entry"><div class="ni-entry-num"><label class="ni-entry-label" for="fp-simple-n">Numerator</label><input class="ni-entry-field" id="fp-simple-n" inputmode="numeric" maxlength="7" autocomplete="off"></div><div class="ni-entry-rule"></div><div class="ni-entry-den"><input class="ni-entry-field" id="fp-simple-d" inputmode="numeric" maxlength="7" autocomplete="off"><label class="ni-entry-label" for="fp-simple-d">Denominator</label></div></div><button class="dc-btn" type="submit">Check lowest terms</button></form><p class="dc-feedback" id="fp-simple-feedback" role="status" aria-live="polite"></p></div>
<div class="fp-equation" id="fp-result" aria-live="polite"></div><button class="dc-btn secondary" id="fp-hint" type="button">Show proportion model</button><div class="fp-visual" id="fp-visual" hidden></div>
</div><button class="dc-btn secondary" id="fp-reset" type="button">Reset conversion</button><noscript><p>The interactive activity requires JavaScript. Use the worked models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> forgetting to multiply the decimal equivalent by 100, or writing a percentage directly as the numerator of a fraction without a denominator. <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 0.375 = 37.5%, and 37.5% = <span class="mx-fraction" aria-label="375 over 1000"><span class="mx-top" aria-hidden="true">375</span><span class="mx-bottom" aria-hidden="true">1000</span></span> = <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span>.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall equivalent fractions, division of the numerator by the denominator, and multiplication and division by 100.</p></div>
</div>
<script>
(function(){
'use strict';
function readInt(raw,max=7){const s=String(raw).trim();return new RegExp('^\\d{1,'+max+'}$').test(s)?Number(s):null;}
function readDecimal(raw,maxInt=3,maxFrac=3,percent=false){
 let s=String(raw).trim();if(percent&&s.endsWith('%'))s=s.slice(0,-1).trim();
 if(!new RegExp('^(?:\\d{1,'+maxInt+'}(?:\\.\\d{1,'+maxFrac+'})?|\\.\\d{1,'+maxFrac+'})$').test(s))return null;
 const [i,f='']=s.split('.'),integer=String(Number(i||'0')),places=f.length,value=Number(integer+f);
 return {integer,fraction:f,places,value,display:integer+(places?'.'+f:'')};
}
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function reduced(n,d){const g=gcd(n,d);return {n:n/g,d:d/g,g};}
function format(n,p,trim=true){if(trim)while(p&&n%10===0){n/=10;p--;}const s=String(n).padStart(p+1,'0');return p?s.slice(0,-p)+'.'+s.slice(-p):s;}
function terminating(n,d){const r=reduced(n,d);let x=r.d,two=0,five=0;while(x%2===0){x/=2;two++;}while(x%5===0){x/=5;five++;}if(x!==1)return null;let p=Math.max(two,five);return format(r.n*10**p/r.d,p);}
function createFrac(a,b){
 const n=readInt(a,3),d=readInt(b,2);
 if(n===null||d===null||d===0)throw Error('Enter a numerator from 0 to 999 and a denominator from 1 to 99.');
 const exact=reduced(n*100,d),decimal=terminating(exact.n,exact.d),rounded10=Math.floor((20*exact.n+exact.d)/(2*exact.d));
 return {mode:'to-percent',n,d,scaledN:n*100,pctN:exact.n,pctD:exact.d,terminates:decimal!==null,answer:decimal!==null?decimal:format(rounded10,1,false),rounded10};
}
function createPct(raw){
 const A=readDecimal(raw,3,3,true);if(!A)throw Error('Enter a non-negative percentage up to 999.999%, with at most three decimal places.');
 const n=A.value,d=100*10**A.places,s=reduced(n,d),pct=reduced(A.value,10**A.places);
 return {mode:'to-fraction',A,n,d,g:s.g,sn:s.n,sd:s.d,pctN:pct.n,pctD:pct.d};
}
function gradeCalc(m,a,b){
 const n=readInt(a),d=readInt(b);if(n===m.scaledN&&d===m.d)return {status:'correct',message:'Correct. Multiply the numerator by 100 and divide by the original denominator.'};
 if(n!==m.scaledN)return {status:'retry',message:'First multiply the original numerator '+m.n+' by 100.'};
 return {status:'retry',message:'Keep the original denominator '+m.d+' as the divisor.'};
}
function gradePercent(m,raw){
 const v=readDecimal(raw,5,8,true);if(!v)return {status:'retry',message:'Enter the percentage number; the percentage sign is supplied.'};
 if(m.terminates){return BigInt(v.value)*BigInt(m.pctD)===BigInt(m.pctN)*10n**BigInt(v.places)?{status:'correct',message:'Correct. This is the exact percentage.'}:{status:'retry',message:'Divide '+m.scaledN+' by '+m.d+' to find the percentage number.'};}
 const good=BigInt(v.value)*10n===BigInt(m.rounded10)*10n**BigInt(v.places);
 if(good&&v.places===1)return {status:'correct',message:'Correct. This is the percentage rounded to one decimal place.'};
 if(good)return {status:'form',message:'Correct rounded value; write it to exactly one decimal place.'};
 return {status:'retry',message:'Calculate '+m.scaledN+' ÷ '+m.d+' and round to one decimal place.'};
}
function gradeRaw(m,a,b){
 const n=readInt(a),d=readInt(b);if(n===null||d===null||d===0)return {status:'retry',message:'Enter two whole numbers with a positive denominator.'};
 if(n===m.n&&d===m.d)return {status:'correct',message:'Correct. The percentage is now expressed as a fraction with integer numerator and denominator.'};
 if(n*m.d===d*m.n)return {status:'form',message:'Equivalent value. Use the original percentage as written, over 100, and clear its decimal places first.'};
 return {status:'retry',message:m.A.places?'Multiply both the percentage number and 100 by '+10**m.A.places+' to clear the decimal places.':'Percent means out of 100. Write the percentage number over 100.'};
}
function gradeSimple(m,a,b){
 const n=readInt(a),d=readInt(b);if(n===null||d===null||d===0)return {status:'retry',message:'Enter the numerator and a positive denominator.'};
 if(n===m.sn&&d===m.sd)return {status:'correct',message:'Correct. The fraction is in its lowest terms.'};
 if(n*m.d===d*m.n)return {status:'form',message:'The value is correct, but simplify to lowest terms.'};
 return {status:'retry',message:'Divide the original numerator and denominator by the same common factor.'};
}
// Each cell is measured as a rational fraction of one percentage point.
function gridCells(m){
 if(m.pctN>300*m.pctD)return null;
 const count=Math.max(1,Math.ceil(m.pctN/(100*m.pctD)));
 return Array.from({length:count},(_,w)=>Array.from({length:100},(_,i)=>Math.min(m.pctD,Math.max(0,m.pctN-(w*100+i)*m.pctD))));
}
function bridgeValue(n,d){return /^\d{1,7}$/.test(String(n).trim())&&/^\d{1,7}$/.test(String(d).trim())?String(n).trim()+'/'+String(d).trim():'';}
function tokens(text){
 const re=/(?<![\w/])(?:(\d+)[ \u00a0]+)?(\d+(?:\.\d+)?|\?)\s*\/\s*(\d+|\?)(?![\w/])/g;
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
if(typeof module==='object'&&module.exports)module.exports={readInt,readDecimal,gcd,reduced,format,terminating,createFrac,createPct,gradeCalc,gradePercent,gradeRaw,gradeSimple,gridCells,tokens};
if(typeof document==='undefined')return;
const enhanced=[];
function fractionEntry(label){
 const box=el('div','ni-fraction-entry'),top=el('div','ni-entry-num'),bottom=el('div','ni-entry-den'),n=el('input','ni-entry-field'),d=el('input','ni-entry-field');
 for(const [node,caption] of [[n,'Numerator'],[d,'Denominator']]){node.type='text';node.inputMode='numeric';node.autocomplete='off';node.maxLength=5;node.setAttribute('aria-label',label+' '+caption);}
 top.append(el('span','ni-entry-label','Numerator'),n);bottom.append(d,el('span','ni-entry-label','Denominator'));box.append(top,el('div','ni-entry-rule'),bottom);
 return {box,fields:[n,d],read:()=>bridgeValue(n.value,d.value)};
}
function enhance(control){
 if(!control||control.dataset.niReady==='true')return;const source=control.querySelector('.input-wrap input');if(!source)return;
 control.dataset.niReady='true';control.classList.add('ni-enhanced');source.setAttribute('tabindex','-1');source.setAttribute('aria-hidden','true');
 const entry=fractionEntry(source.getAttribute('aria-label')||'Answer'),hint=control.querySelector('.answer-hint');
 if(hint){hint.textContent='Enter the numerator and denominator in lowest terms.';hint.before(entry.box);}else control.append(entry.box);
 function sync(){for(const f of entry.fields)f.removeAttribute('aria-invalid');source.value=entry.read();source.dispatchEvent(new Event('input',{bubbles:true}));}
 for(const f of entry.fields)f.addEventListener('input',sync);enhanced.push({control,source,...entry});
}
function enhanceAll(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}const fields=card.querySelector('.answer-fields');if(!fields)continue;
  if(spec.answer_type==='fraction')enhance(fields.querySelector('.answer-control'));
  else if(spec.answer_type==='multi_part'){const rows=fields.querySelectorAll('.multi-row');(spec.parts||[]).forEach((p,i)=>{if(p.answer_type==='fraction')enhance(rows[i]?.querySelector('.answer-control'));});}
 }
}
function setupShared(){
 enhanceAll();formatDisplays();
 if(typeof MutationObserver==='function')new MutationObserver(()=>{enhanceAll();formatDisplays();for(const x of enhanced){const inv=x.source.getAttribute('aria-invalid')==='true';for(const f of x.fields){if(inv&&f.getAttribute('aria-invalid')!=='true')f.setAttribute('aria-invalid','true');if(!inv&&f.getAttribute('aria-invalid')!==null)f.removeAttribute('aria-invalid');}}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid']});
 document.getElementById('reset')?.addEventListener('click',()=>{for(const x of enhanced)if(x.control.closest('#practice'))for(const f of x.fields){f.value='';f.removeAttribute('aria-invalid');}});
}
function setup(){
 setupShared();
 const root=document.getElementById('fp-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#fp-'+id),mode=get('mode'),fracControl=get('frac-control'),pctControl=get('pct-control'),a=get('a'),b=get('b'),p=get('p'),start=get('start-form'),example=get('example'),feedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),fracPhase=get('frac-phase'),calcN=get('calc-n'),calcD=get('calc-d'),calcForm=get('calc-form'),calcFeedback=get('calc-feedback'),pctPhase=get('pct-phase'),pctPrompt=get('pct-prompt'),answerPct=get('answer-pct'),pctForm=get('pct-form'),pctFeedback=get('pct-feedback'),rawPhase=get('raw-phase'),rawPrompt=get('raw-prompt'),rawN=get('raw-n'),rawD=get('raw-d'),rawForm=get('raw-form'),rawFeedback=get('raw-feedback'),simplePhase=get('simple-phase'),simplePrompt=get('simple-prompt'),simpleN=get('simple-n'),simpleD=get('simple-d'),simpleForm=get('simple-form'),simpleFeedback=get('simple-feedback'),hint=get('hint'),visual=get('visual'),result=get('result'),reset=get('reset');
 const examples=[['to-percent','7','20'],['to-fraction','12.5'],['to-percent','3','8'],['to-fraction','135'],['to-percent','2','3'],['to-fraction','0.4'],['to-percent','9','4'],['to-percent','1','16'],['to-fraction','0'],['to-percent','0','7']];
 let m=null,i=0,calcOK=false,rawOK=false;
 function say(e,s,status=''){e.textContent=s;e.dataset.outcome=status;}
 function controls(){fracControl.hidden=mode.value!=='to-percent';pctControl.hidden=mode.value!=='to-fraction';}
 function clearPct(){calcOK=false;pctPhase.hidden=true;answerPct.value='';say(pctFeedback,'');result.replaceChildren();}
 function clearSimple(){rawOK=false;simplePhase.hidden=true;simpleN.value='';simpleD.value='';simplePrompt.replaceChildren();say(simpleFeedback,'');result.replaceChildren();}
 function hideVisual(){visual.hidden=true;visual.replaceChildren();hint.textContent='Show proportion model';}
 function clear(){
  m=null;panel.hidden=true;fracPhase.hidden=true;rawPhase.hidden=true;calcN.value='';calcD.value='';rawN.value='';rawD.value='';say(calcFeedback,'');say(rawFeedback,'');clearPct();clearSimple();hideVisual();
 }
 function load(){
  clear();controls();try{m=mode.value==='to-percent'?createFrac(a.value,b.value):createPct(p.value);}catch(err){say(feedback,err.message,'retry');return;}
  problem.replaceChildren();panel.hidden=false;
  if(m.mode==='to-percent'){problem.append(frac(m.n,m.d),document.createTextNode(' = ?%'));fracPhase.hidden=false;say(feedback,'Multiply the numerator by 100 and use the original denominator as the divisor.');}
  else{problem.append(document.createTextNode(m.A.display+'% = ?'));rawPhase.hidden=false;rawPrompt.replaceChildren();rawPrompt.append(document.createTextNode(m.A.display+'% means '),frac(m.A.display,100),document.createTextNode('. '+(m.A.places?'Clear any decimal places by multiplying top and bottom by '+10**m.A.places+'.':'Write the number over 100.')));say(feedback,'Write the percentage as a fraction, then simplify.');}
 }
 function exactPct(m){
  if(m.pctD===1)return document.createTextNode(String(m.pctN)+'%');
  const whole=Math.floor(m.pctN/m.pctD),rest=m.pctN%m.pctD,wrap=el('span','mx-mixed');
  if(whole)wrap.append(el('span','mx-whole',whole));wrap.append(frac(rest,m.pctD),document.createTextNode('%'));return wrap;
 }
 function showHint(){
  if(!visual.hidden){hideVisual();return;}
  visual.hidden=false;hint.textContent='Hide proportion model';visual.replaceChildren();
  const gs=gridCells(m);
  if(!gs){visual.append(el('p','fp-model-note','This proportion is greater than three wholes. The conversion method still applies.'));return;}
  const models=el('div','fp-models');
  for(const [w,values] of gs.entries()){
   const card=el('div','fp-model'),grid=el('div','fp-grid'),full=values.filter(v=>v===m.pctD).length,partial=values.find(v=>v>0&&v<m.pctD)||0;
   grid.setAttribute('role','img');grid.setAttribute('aria-label',full+' full squares and '+partial+' over '+m.pctD+' of the next square shaded');
   for(const v of values){const cell=el('div','fp-cell '+(v===m.pctD?'full':v?'partial':'blank'));if(v&&v<m.pctD)cell.style.setProperty('--fill',String(100*v/m.pctD)+'%');grid.append(cell);}
   const caption=el('p','fp-caption',full+' full squares');if(partial)caption.append(document.createTextNode(' and '),frac(partial,m.pctD),document.createTextNode(' of the next square'));caption.append(document.createTextNode(' shaded; each square represents 1%.'));
   card.append(el('p','fp-label','Whole '+(w+1)),grid,caption);models.append(card);
  }
  visual.append(models);
 }
 start.addEventListener('submit',ev=>{ev.preventDefault();load();});
 mode.addEventListener('change',()=>{clear();controls();say(feedback,'Set up the new conversion.');});
 for(const x of [a,b,p])x.addEventListener('input',()=>{clear();say(feedback,'Set up the new conversion.');});
 example.addEventListener('click',()=>{i=(i+1)%examples.length;const e=examples[i];mode.value=e[0];if(e[0]==='to-percent'){a.value=e[1];b.value=e[2];}else p.value=e[1];load();});
 reset.addEventListener('click',load);
 hint.addEventListener('click',()=>{if(m)showHint();});
 for(const x of [calcN,calcD])x.addEventListener('input',()=>{clearPct();say(calcFeedback,'Check the percentage calculation.');});
 calcForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||m.mode!=='to-percent')return;clearPct();const g=gradeCalc(m,calcN.value,calcD.value);say(calcFeedback,g.message,g.status);if(g.status!=='correct')return;calcOK=true;pctPhase.hidden=false;pctPrompt.textContent=m.terminates?'Calculate '+m.scaledN+' ÷ '+m.d+' exactly.':'Calculate '+m.scaledN+' ÷ '+m.d+'. The percentage number recurs, so round to one decimal place.';});
 answerPct.addEventListener('input',()=>{say(pctFeedback,'');result.replaceChildren();});
 pctForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!calcOK)return;const g=gradePercent(m,answerPct.value);say(pctFeedback,g.message,g.status);result.replaceChildren();if(g.status!=='correct')return;result.append(frac(m.n,m.d),document.createTextNode(m.terminates?' = '+m.answer+'%':' ≈ '+m.answer+'%'));if(!m.terminates){result.append(document.createTextNode(' (exactly '),exactPct(m),document.createTextNode(')'));}});
 function finalFrac(){result.replaceChildren();result.append(document.createTextNode(m.A.display+'% = '),frac(m.n,m.d));if(m.g!==1)result.append(document.createTextNode(' = '),frac(m.sn,m.sd));if(m.sd===1)result.append(document.createTextNode(' = '+m.sn));}
 for(const x of [rawN,rawD])x.addEventListener('input',()=>{clearSimple();say(rawFeedback,'Check the original fraction.');});
 rawForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||m.mode!=='to-fraction')return;clearSimple();const g=gradeRaw(m,rawN.value,rawD.value);say(rawFeedback,g.message,g.status);if(g.status!=='correct')return;rawOK=true;if(m.g===1){say(rawFeedback,g.message+' It is already in lowest terms.','correct');finalFrac();return;}simplePhase.hidden=false;simplePrompt.append(frac(m.n,m.d),document.createTextNode(' = ?'));});
 for(const x of [simpleN,simpleD])x.addEventListener('input',()=>{result.replaceChildren();say(simpleFeedback,'Check the simplest fraction.');});
 simpleForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!rawOK)return;const g=gradeSimple(m,simpleN.value,simpleD.value);say(simpleFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct')finalFrac();});
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
