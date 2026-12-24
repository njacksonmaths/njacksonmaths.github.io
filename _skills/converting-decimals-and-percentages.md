---
layout: skill
title: Converting Decimals and Percentages
skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-decimals-and-percentages
objective: Convert between decimals and percentages by multiplying or dividing the numerical value by 100, recognising that the proportion represented remains unchanged.
hero:
  left: '0.36'
  right: 36%
  caption: Multiply the decimal by 100 and attach the percentage sign.
video_id: ''
video_title: Converting decimals and percentages
video_plan:
- Recap that percent means out of one hundred. Use a hundred square to show 0.36 = 36/100 = 36%.
- Connect decimal-to-percentage conversion to multiplication by 100. Move digits two place-value columns to the left and add the percentage sign.
- Reverse the conversion by dividing the percentage number by 100. Show how placeholder zeros arise, including 8% = 0.08.
- Include 0.075 = 7.5% and 0.004 = 0.4%, showing partial squares. Explain why a percentage may itself have a decimal part.
- Model percentages greater than 100%, such as 1.25 = 125%, using one whole and part of a second whole. Check by reversing the operation.
examples:
- heading: Convert a decimal to a percentage
  prompt: Write 0.36 as a percentage.
  steps:
  - Multiply the decimal by 100.
  - 0.36 × 100 = 36.
  - 'Attach the percentage sign: 36%.'
  answer: 36%
  note: Thirty-six hundredths means thirty-six out of one hundred.
- heading: Convert a percentage to a decimal
  prompt: Write 8% as a decimal.
  steps:
  - Remove the percentage sign and divide 8 by 100.
  - 8 ÷ 100 = 0.08.
  - Write the decimal without a percentage sign.
  answer: '0.08'
  note: 8% is eight hundredths, not eight tenths.
- heading: A percentage can include a decimal
  prompt: Write 0.075 as a percentage.
  steps:
  - Multiply 0.075 by 100.
  - The 7 moves from hundredths to ones and the 5 moves from thousandths to tenths.
  - 0.075 × 100 = 7.5, so the percentage is 7.5%.
  answer: 7.5%
  note: Do not round 7.5% to a whole-number percentage unless asked.
- heading: Convert a percentage greater than 100%
  prompt: Write 125% as a decimal.
  steps:
  - 100% represents one whole, so expect a decimal greater than 1.
  - 125 ÷ 100 = 1.25.
  - Check by multiplying 1.25 by 100 to get 125.
  answer: '1.25'
  note: 125% represents one whole and a quarter of another whole.
diagnostic:
- prompt: Which percentage is equivalent to 0.08?
  options:
  - text: 0.08%
    correct: false
    feedback: This is one hundredth of the required percentage number.
  - text: 8%
    correct: true
    feedback: Correct. Multiply 0.08 by 100.
  - text: 80%
    correct: false
    feedback: 80% is equivalent to 0.8.
  - text: 0.8%
    correct: false
    feedback: This is equivalent to 0.008.
- prompt: Which operation converts a percentage number to a decimal?
  options:
  - text: Multiply by 10
    correct: false
    feedback: This is the wrong factor and direction.
  - text: Multiply by 100
    correct: false
    feedback: This converts a decimal number to a percentage number.
  - text: Divide by 100
    correct: true
    feedback: Correct. Percent means out of 100.
  - text: Divide by 10
    correct: false
    feedback: The conversion needs two place-value moves, not one.
- prompt: Which decimal is equivalent to 0.4%?
  options:
  - text: '0.4'
    correct: false
    feedback: 0.4 is equivalent to 40%.
  - text: '0.04'
    correct: false
    feedback: 0.04 equals 4%.
  - text: '4'
    correct: false
    feedback: 4 is equivalent to 400%.
  - text: '0.004'
    correct: true
    feedback: Correct. 0.4 ÷ 100 = 0.004.
practice:
- heading: Convert decimals to percentages
  items:
  - prompt: Write 0.34 as a percentage.
    answer_type: percentage
    answer: '34'
    solution: 'Multiply the decimal by 100: 0.34 × 100 = 34. Therefore 0.34 = 34%.'
    unit: '%'
  - prompt: Write 0.6 as a percentage.
    answer_type: percentage
    answer: '60'
    solution: 'Multiply the decimal by 100: 0.6 × 100 = 60. Therefore 0.6 = 60%.'
    unit: '%'
  - prompt: Write 0.075 as a percentage.
    answer_type: percentage
    answer: '7.5'
    solution: 'Multiply the decimal by 100: 0.075 × 100 = 7.5. Therefore 0.075 = 7.5%.'
    unit: '%'
  - prompt: Write 1.25 as a percentage.
    answer_type: percentage
    answer: '125'
    solution: 'Multiply the decimal by 100: 1.25 × 100 = 125. Therefore 1.25 = 125%.'
    unit: '%'
- heading: Convert percentages to decimals
  items:
  - prompt: Write 56% as a decimal.
    answer_type: decimal
    answer: '0.56'
    solution: 'Divide the percentage number by 100: 56 ÷ 100 = 0.56. Therefore 56% = 0.56.'
  - prompt: Write 8% as a decimal.
    answer_type: decimal
    answer: '0.08'
    solution: 'Divide the percentage number by 100: 8 ÷ 100 = 0.08. Therefore 8% = 0.08.'
  - prompt: Write 4.5% as a decimal.
    answer_type: decimal
    answer: '0.045'
    solution: 'Divide the percentage number by 100: 4.5 ÷ 100 = 0.045. Therefore 4.5% = 0.045.'
  - prompt: Write 120% as a decimal.
    answer_type: decimal
    answer: '1.2'
    solution: 'Divide the percentage number by 100: 120 ÷ 100 = 1.2. Therefore 120% = 1.2.'
- heading: Apply in context and handle small or large values
  items:
  - prompt: A proportion is 0.004. Write it as a percentage.
    answer_type: percentage
    answer: '0.4'
    solution: 'Multiply the decimal by 100: 0.004 × 100 = 0.4. Therefore 0.004 = 0.4%.'
    unit: '%'
  - prompt: A machine successfully completes 0.985 of its tasks. Express this proportion as a percentage.
    answer_type: percentage
    answer: '98.5'
    solution: 'Multiply the decimal by 100: 0.985 × 100 = 98.5. Therefore 0.985 = 98.5%.'
    unit: '%'
  - prompt: A survey result is 0.8%. Express this value as a decimal.
    answer_type: decimal
    answer: '0.008'
    solution: 'Divide the percentage number by 100: 0.8 ÷ 100 = 0.008. Therefore 0.8% = 0.008.'
  - prompt: A quantity is 235% of a reference quantity. Write this proportion as a decimal.
    answer_type: decimal
    answer: '2.35'
    solution: 'Divide the percentage number by 100: 235 ÷ 100 = 2.35. Therefore 235% = 2.35.'
challenge:
  prompt: Two lengths are expressed as proportions of the same reference length. Length A is 0.96 of the reference length, and length B is 107.5% of the reference length. Write length A as a percentage and length B as a decimal. Then find the difference between their percentages, in percentage points (subtract the percentage numbers).
  answer_type: multi_part
  parts:
  - label: Length A as a percentage
    answer_type: percentage
    answer: '96'
    unit: '%'
  - label: Length B as a decimal
    answer_type: decimal
    answer: '1.075'
  - label: Difference in percentage points
    answer_type: decimal
    answer: '11.5'
  solution: |-
    0.96 × 100 = 96, so length A is 96% of the reference length.
    107.5 ÷ 100 = 1.075, so length B is 1.075 of the reference length.
    The difference is 107.5 − 96 = 11.5 percentage points.
related:
- kind: Prerequisite
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Identify tenths, hundredths and smaller decimal place values.
- kind: Prerequisite
  title: Multiplying and Dividing by Powers of Ten
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
  description: Multiply and divide by 100 using place value.
- kind: Next skill
  title: Converting Fractions and Percentages
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-and-percentages
  description: Convert between fractions and percentages using decimal equivalents.
- kind: Related skill
  title: Ordering FDP Values
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--ordering-fdp-values
  description: Compare decimals, fractions and percentages using a common representation.
- kind: Related skill
  title: Finding Any Percentage of an Amount
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--percentages-of-amounts--finding-any-percentage-of-an-amount
  description: Use decimals as multiplicative operators to find percentages of amounts.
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

.dp-models{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:11px;align-items:start;margin:10px 0}
.dp-model{border:1px solid #cbdde3;background:#fff;border-radius:8px;padding:10px;min-width:0}
.dp-grid{width:min(100%,190px);aspect-ratio:1;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));border:1.5px solid #34586b;box-sizing:border-box;margin:10px auto}
.dp-cell{background:#eef2f5;border-right:1px solid #8daab8;border-bottom:1px solid #8daab8}.dp-cell:nth-child(10n){border-right:0}.dp-cell:nth-last-child(-n+10){border-bottom:0}
.dp-cell.full{background:#137f78}.dp-cell.partial{background:linear-gradient(to right,#137f78 0%,#137f78 var(--fill),#eef2f5 var(--fill),#eef2f5 100%)}
.dp-label{font-size:.9rem;color:#23445e;font-weight:750;text-align:center;margin:4px 0}
.dp-caption{font-size:.85rem;color:#526877;text-align:center;margin:8px 0;line-height:1.4}
.dp-rule{display:grid;grid-template-columns:minmax(0,1fr) minmax(80px,.65fr) minmax(0,1fr);gap:7px;align-items:center;margin:12px auto;max-width:570px}
.dp-amount{background:white;border:1px solid #cbdde3;border-radius:8px;text-align:center;color:#23445e;font-weight:750;font-size:1.23rem;padding:12px 6px}
.dp-amount span{display:block;font-size:.8rem;color:#526877;font-weight:700;margin-bottom:4px}
.dp-direction{background:#e6f3ee;border:1px solid #acd5c9;color:#075d55;border-radius:6px;font-weight:750;font-size:.9rem;padding:9px 4px;text-align:center}
.dp-equation{font-size:1.25rem;font-weight:750;color:#075d55;text-align:center;line-height:1.5;margin:12px 0}
.dp-phase{margin:12px 0;padding-top:12px;border-top:1px solid #cbdde3}
.dp-phase[hidden],.dp-visual[hidden]{display:none!important}
.dp-phase h4{color:#23445e;font-size:1.05rem;margin:0 0 8px}
.dp-suffix{display:flex;gap:5px;align-items:center;font-weight:750;color:#23445e}
.dp-suffix[hidden]{display:none!important}
.dp-suffix input{width:125px}
.dp-visual{border-top:1px solid #cbdde3;padding-top:9px;margin:12px 0}
.dp-legend{display:flex;flex-wrap:wrap;gap:12px;margin:10px 0;color:#526877;font-size:.84rem}
.dp-legend i{display:inline-block;width:13px;height:13px;margin-right:5px;border:1px solid #90a8b2;border-radius:3px;vertical-align:middle}.dp-legend .digit{background:#e3edf8}.dp-legend .zero{background:#e6f3ee}.dp-legend .point{background:#daeae8}
@media(max-width:420px){.dp-rule{grid-template-columns:minmax(0,1fr) 75px minmax(0,1fr)}.dp-amount{font-size:1.04rem;padding:9px 3px}.dp-direction{font-size:.83rem}}
</style>

<div class="knowledge-text">
<h3>Percent means out of one hundred</h3>
<p>One whole is 1 as a decimal and 100% as a percentage. Each small square in a hundred square represents one hundredth of the whole: <span class="mx-fraction" aria-label="1 over 100"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">100</span></span> = 0.01 = 1%. A decimal and its percentage equivalent describe the same proportion.</p>
<div class="mx-model"><div class="dp-models"><div class="dp-model"><p class="dp-label">One whole</p><div class="dp-grid" role="img" aria-label="36 of 100 squares shaded"><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div></div><p class="dp-caption">36 full squares shaded. Each square represents 1%.</p></div></div><p class="mx-equation">0.36 = <span class="mx-fraction" aria-label="36 over 100"><span class="mx-top" aria-hidden="true">36</span><span class="mx-bottom" aria-hidden="true">100</span></span> = 36%</p></div>
<h3>Convert decimals to percentages</h3>
<p>Multiply the decimal number by 100, then write the percentage sign. Multiplying by 100 moves the digits two place-value columns to the left, while the decimal point stays fixed between ones and tenths.</p>
<div class="dc-model"><div class="dp-rule"><div class="dp-amount"><span>Decimal</span>0.36</div><div class="dp-direction">× 100 →</div><div class="dp-amount"><span>Percentage</span>36%</div></div><p class="dc-equation">0.36 × 100 = 36, so 0.36 = 36%</p></div>
<h3>Convert percentages to decimals</h3>
<p>Divide the percentage number by 100 and remove the percentage sign. Dividing by 100 moves the digits two place-value columns to the right.</p>
<div class="dc-model"><div class="dp-rule"><div class="dp-amount"><span>Percentage</span>8%</div><div class="dp-direction">÷ 100 →</div><div class="dp-amount"><span>Decimal</span>0.08</div></div><p class="dc-equation">8 ÷ 100 = 0.08, so 8% = 0.08</p><p class="dc-note">Keep the zero in the tenths place. 0.8 would equal 80%, not 8%.</p></div>
<h3>Percentages with decimal parts</h3>
<div class="mx-model"><p><strong>Convert 0.075 to a percentage.</strong></p><div class="dp-models"><div class="dp-model"><p class="dp-label">One whole</p><div class="dp-grid" role="img" aria-label="7.5 of 100 squares shaded"><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell partial" style="--fill:50%"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div></div><p class="dp-caption">7 full squares and 0.5 of the next square shaded. Each square represents 1%.</p></div></div><div class="dp-rule"><div class="dp-amount"><span>Decimal</span>0.075</div><div class="dp-direction">× 100 →</div><div class="dp-amount"><span>Percentage</span>7.5%</div></div><p class="dc-equation">0.075 = 7.5%</p><p>There are seven complete hundredths and half of another hundredth. The percentage has a decimal part because a percentage need not be a whole number.</p></div>
<p>Percentages smaller than 1% are possible: 0.4% = 0.4 ÷ 100 = 0.004. This is less than one small square on a hundred square.</p>
<h3>Percentages greater than 100%</h3>
<div class="mx-model"><p><strong>Convert 125% to a decimal.</strong></p><div class="dp-models"><div class="dp-model"><p class="dp-label">Whole 1</p><div class="dp-grid" role="img" aria-label="100 of 100 squares shaded"><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div></div><p class="dp-caption">100 full squares shaded. Each square represents 1%.</p></div><div class="dp-model"><p class="dp-label">Whole 2</p><div class="dp-grid" role="img" aria-label="25 of 100 squares shaded"><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell full"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div><div class="dp-cell blank"></div></div><p class="dp-caption">25 full squares shaded. Each square represents 1%.</p></div></div><div class="dp-rule"><div class="dp-amount"><span>Percentage</span>125%</div><div class="dp-direction">÷ 100 →</div><div class="dp-amount"><span>Decimal</span>1.25</div></div><p class="dc-equation">125% = 1.25</p><p>The amount is greater than one whole. It is one whole plus a quarter of another equal whole.</p></div>
<h3>Explore conversions using place value</h3>
<p>Choose the direction of conversion and enter a non-negative number up to 999.999, with at most three decimal places. Predict the operation, move the digits two places and enter the result. A proportion model is available for values up to three wholes.</p>
<div class="dc-explorer" id="dp-explorer">
<form class="dc-toolbar" id="dp-start" novalidate><label class="dc-field" for="dp-mode">Convert<select id="dp-mode"><option value="to-percent">Decimal to percentage</option><option value="to-decimal">Percentage to decimal</option></select></label><label class="dc-field" for="dp-number">Starting number (without %)<input id="dp-number" type="text" inputmode="decimal" maxlength="7" value="0.36" autocomplete="off"></label><button class="dc-btn" type="submit">Set up conversion</button><button class="dc-btn secondary" type="button" id="dp-example">Try another example</button></form>
<p id="dp-setup-feedback" class="dc-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="dp-panel" hidden><p id="dp-problem" class="dp-equation"></p><div id="dp-chart"></div><div class="dp-legend"><span><i class="digit"></i>Digits moving to new places</span><span><i class="zero"></i>Placeholder zeros</span><span><i class="point"></i>Fixed decimal point</span></div>
<div class="dp-phase"><h4>Choose the operation</h4><form class="dc-toolbar" id="dp-op-form" novalidate><label class="dc-field" for="dp-operation">Scale the number<select id="dp-operation"><option value="">Choose</option><option value="multiply">Multiply by 100</option><option value="divide">Divide by 100</option></select></label><button class="dc-btn" type="submit">Check operation</button></form><p class="dc-feedback" id="dp-op-feedback" role="status" aria-live="polite"></p></div>
<div class="dp-phase" id="dp-shift-phase" hidden><h4>Move the digits</h4><p class="dc-column-prompt" id="dp-shift-prompt" aria-live="polite"></p><button type="button" class="dc-btn secondary" id="dp-shift">Move one place</button></div>
<div class="dp-phase" id="dp-answer-phase" hidden><h4>Write the equivalent value</h4><form class="dc-toolbar" id="dp-answer-form" novalidate><label class="dc-field" for="dp-answer"><span id="dp-answer-label">Percentage</span><span class="dp-suffix"><input id="dp-answer" inputmode="decimal" maxlength="15" autocomplete="off"><span id="dp-answer-suffix">%</span></span></label><button class="dc-btn" type="submit">Check answer</button><button class="dc-btn secondary" type="button" id="dp-hint">Show proportion model</button></form><p id="dp-answer-feedback" class="dc-feedback" role="status" aria-live="polite"></p><p id="dp-result" class="dp-equation" aria-live="polite"></p><div id="dp-visual" class="dp-visual" hidden></div></div>
</div><button class="dc-btn secondary" id="dp-reset" type="button">Reset conversion</button><noscript><p>The interactive activity requires JavaScript. Use the worked models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> moving digits by one place rather than two, or forgetting which way to convert. Remember 1 = 100%, 0.1 = 10%, and 0.01 = 1%. Use these benchmarks to check the size of your answer.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall decimal place value and multiplication and division by 100.</p></div>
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
function create(raw,mode){
 const A=parse(raw);if(!A)throw Error('Enter a non-negative number up to 999.999 with at most three decimal places.');
 if(!['to-percent','to-decimal'].includes(mode))throw Error('Choose a conversion direction.');
 const sign=mode==='to-percent'?1:-1,t=tokens(A),high=t.length?t[0].place:0,low=t.length?t[t.length-1].place:0;
 const hi=Math.max(2,high,high+sign*2),lo=Math.min(-3,low,low+sign*2);
 const answer=scaled(A,sign*2);
 const percentMilli=Number(A.value)*10**(3-A.precision)*(mode==='to-percent'?100:1);
 return {A,mode,sign,t,hi,lo,answer,percentMilli,steps:2};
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
function gradeOperation(s,op){
 const goal=s.sign===1?'multiply':'divide';
 if(op===goal)return {status:'correct',message:s.sign===1?'Correct. Multiply the decimal by 100, then write the percentage sign.':'Correct. Divide the percentage number by 100 and write the decimal without a percentage sign.'};
 return {status:'retry',message:s.sign===1?'Percentages count out of a hundred. Multiply by 100, rather than dividing.':'100% represents 1 whole. Divide the percentage number by 100.'};
}
function gradeAnswer(s,raw){
 let text=String(raw).trim();if(s.mode==='to-percent'&&text.endsWith('%'))text=text.slice(0,-1).trim();
 const a=parse(text,5,8),b=parse(s.answer,5,8);
 if(!a)return {status:'retry',message:s.mode==='to-percent'?'Enter the percentage number; the % sign is supplied.':'Enter a decimal without a percentage sign.'};
 const p=Math.max(a.precision,b.precision);
 if(a.value*pow10(p-a.precision)!==b.value*pow10(p-b.precision))return {status:'retry',message:'Read the final place-value row. '+(s.sign===1?'Multiply the original number by 100.':'Divide the original percentage number by 100.')};
 return {status:'correct',message:'Correct. These two representations describe the same proportion.'};
}
function gridCells(s){
 if(s.percentMilli>300000)return null;
 const count=Math.max(1,Math.ceil(s.percentMilli/100000));
 return Array.from({length:count},(_,w)=>Array.from({length:100},(_,i)=>Math.min(1000,Math.max(0,s.percentMilli-w*100000-i*1000))));
}
const placeNames={5:'Hundred thousands',4:'Ten thousands',3:'Thousands',2:'Hundreds',1:'Tens',0:'Ones','-1':'Tenths','-2':'Hundredths','-3':'Thousandths','-4':'Ten-thousandths','-5':'Hundred-thousandths','-6':'Millionths'};
function placeValue(p){return p>=0?String(10**p):'0.'+'0'.repeat(-p-1)+'1';}
function displayTokens(text){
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
 if(node.nodeType===3){const ts=displayTokens(node.nodeValue);if(!ts.some(t=>t.n!==undefined))return;const fragment=document.createDocumentFragment();
  for(const t of ts)fragment.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));node.replaceWith(fragment);return;
 }
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry,.mx-fraction-entry'))return;
 for(const child of [...node.childNodes])formatNode(child);
}
const displaySelectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback,.answer-hint';
function formatDisplays(){for(const e of document.querySelectorAll(displaySelectors))formatNode(e);}
if(typeof module==='object'&&module.exports)module.exports={parse,scaled,tokens,create,row,gradeOperation,gradeAnswer,gridCells,placeValue};
if(typeof document==='undefined')return;
function setup(){
 formatDisplays();if(typeof MutationObserver==='function')new MutationObserver(formatDisplays).observe(document.body,{subtree:true,childList:true,characterData:true});
 const root=document.getElementById('dp-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#dp-'+id),number=get('number'),mode=get('mode'),start=get('start'),example=get('example'),feedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),chart=get('chart'),op=get('operation'),opForm=get('op-form'),opFeedback=get('op-feedback'),shiftPhase=get('shift-phase'),shiftPrompt=get('shift-prompt'),shiftBtn=get('shift'),answerPhase=get('answer-phase'),answer=get('answer'),answerLabel=get('answer-label'),suffix=get('answer-suffix'),answerForm=get('answer-form'),answerFeedback=get('answer-feedback'),result=get('result'),hint=get('hint'),visual=get('visual'),reset=get('reset');
 const examples=[['0.36','to-percent'],['7.5','to-decimal'],['0.075','to-percent'],['125','to-decimal'],['1.4','to-percent'],['0.4','to-decimal'],['0.005','to-percent'],['250','to-decimal'],['0','to-percent'],['0.125','to-decimal']];
 let s=null,stage=0,i=0,confirmed=false;
 function say(el,msg,st=''){el.textContent=msg;el.dataset.outcome=st;}
 function draw(){
  chart.replaceChildren();const scroll=el('div','dc-scroll'),table=el('table','pt-chart');table.style.minWidth=(94+(s.hi-s.lo+1)*82+17)+'px';table.setAttribute('aria-label','Place-value chart with fixed decimal point');
  const head=el('thead'),hr=el('tr');let th=el('th','pt-label','Place value');th.scope='col';hr.append(th);
  for(let p=s.hi;p>=s.lo;p--){if(p===-1){let d=el('th','pt-dot','.');d.scope='col';hr.append(d);}th=el('th','',placeNames[p]);th.scope='col';th.append(el('span','pt-value',placeValue(p)));hr.append(th);}
  head.append(hr);table.append(head);const body=el('tbody');
  for(let k=0;k<=stage;k++){
   const tr=el('tr',k===2?'pt-final':'');const label=el('th','pt-label',k===0?'Start':k===2?'Final':'After 1 place');label.scope='row';tr.append(label);
   for(const c of row(s,k)){if(c.place===-1)tr.append(el('td','pt-dot','.'));tr.append(el('td','pt-'+c.kind,c.digit));}
   body.append(tr);
  }
  table.append(body);scroll.append(table);chart.append(scroll);
 }
 function hideVisual(){visual.hidden=true;visual.replaceChildren();hint.textContent='Show proportion model';}
 function clearAnswer(){answerPhase.hidden=true;answer.value='';answer.removeAttribute('aria-invalid');say(answerFeedback,'');result.textContent='';hideVisual();}
 function clearOp(){stage=0;confirmed=false;shiftPhase.hidden=true;shiftBtn.disabled=false;clearAnswer();if(s)draw();}
 function clear(){s=null;panel.hidden=true;chart.replaceChildren();op.value='';say(opFeedback,'');clearOp();}
 function load(){
  clear();number.removeAttribute('aria-invalid');try{s=create(number.value,mode.value);}catch(err){say(feedback,err.message,'retry');if(!parse(number.value))number.setAttribute('aria-invalid','true');return;}
  problem.textContent=s.mode==='to-percent'?s.A.display+' = ?%':s.A.display+'% = ?';say(feedback,'Choose how to scale the numerical value by 100.');answerLabel.textContent=s.mode==='to-percent'?'Percentage':'Decimal';suffix.hidden=s.mode!=='to-percent';panel.hidden=false;draw();
 }
 function showStage(){draw();const d=s.sign===1?'left':'right';shiftPrompt.textContent=stage===0?'Move each digit two places '+d+', one column at a time.':stage===1?'One place complete. Move one more place '+d+'.':'Two places complete. Read the final numerical value.';shiftBtn.disabled=stage===2;shiftBtn.textContent=stage===2?'Movement complete':'Move one place '+d;if(stage===2)answerPhase.hidden=false;}
 function showHint(){
  if(!visual.hidden){hideVisual();return;}
  visual.hidden=false;hint.textContent='Hide proportion model';visual.replaceChildren();
  const models=gridCells(s);
  if(!models){visual.append(el('p','dp-caption','This proportion is greater than three wholes. The place-value chart still works for any value in the activity range.'));return;}
  const wrap=el('div','dp-models');
  for(const [w,values] of models.entries()){
   const model=el('div','dp-model'),grid=el('div','dp-grid'),full=values.filter(x=>x===1000).length,partial=values.find(x=>x>0&&x<1000)||0;
   const total=values.reduce((a,b)=>a+b,0);
   grid.setAttribute('role','img');grid.setAttribute('aria-label',String(total/1000)+' of 100 equal squares shaded in whole '+(w+1));
   for(const v of values){const cell=el('div','dp-cell '+(v===1000?'full':v>0?'partial':'blank'));if(v>0&&v<1000)cell.style.setProperty('--fill',String(v/10)+'%');grid.append(cell);}
   model.append(el('p','dp-label','Whole '+(w+1)),grid,el('p','dp-caption',full+' full squares'+(partial?' and '+String(partial/1000)+' of the next square':'')+' shaded. Each square represents 1%.'));wrap.append(model);
  }
  visual.append(wrap);
 }
 start.addEventListener('submit',ev=>{ev.preventDefault();load();});
 example.addEventListener('click',()=>{i=(i+1)%examples.length;[number.value,mode.value]=examples[i];load();});
 reset.addEventListener('click',load);
 number.addEventListener('input',()=>{clear();say(feedback,'Set up the new conversion.');});
 mode.addEventListener('change',()=>{clear();say(feedback,'Set up the new conversion.');});
 op.addEventListener('change',()=>{if(s){clearOp();say(opFeedback,'');}});
 opForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s)return;clearOp();const g=gradeOperation(s,op.value);say(opFeedback,g.message,g.status);if(g.status==='correct'){confirmed=true;shiftPhase.hidden=false;showStage();}});
 shiftBtn.addEventListener('click',()=>{if(s&&confirmed&&stage<2){stage++;showStage();}});
 hint.addEventListener('click',()=>{if(s&&confirmed&&stage===2)showHint();});
 answer.addEventListener('input',()=>{answer.removeAttribute('aria-invalid');say(answerFeedback,'');result.textContent='';});
 answerForm.addEventListener('submit',ev=>{ev.preventDefault();if(!s||!confirmed||stage!==2)return;const g=gradeAnswer(s,answer.value);say(answerFeedback,g.message,g.status);result.textContent='';if(g.status==='correct'){answer.removeAttribute('aria-invalid');result.textContent=s.mode==='to-percent'?s.A.display+' = '+s.answer+'%':s.A.display+'% = '+s.answer;}else answer.setAttribute('aria-invalid','true');});
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
