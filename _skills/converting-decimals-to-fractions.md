---
layout: skill
title: Converting Decimals to Fractions
skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-decimals-to-fractions
objective: Write a terminating decimal as an equivalent fraction with a power-of-ten denominator, then simplify the numerator and denominator to lowest terms.
hero:
  left: '0.36'
  right: 9/25
  caption: Write thirty-six hundredths, then simplify.
video_id: ''
video_title: Converting decimals to fractions
video_plan:
- 'Recap place values: tenths, hundredths, thousandths. A terminating decimal describes a whole number of those parts.'
- Use a hundred square to show 0.36 = 36/100. Simplify by dividing top and bottom by the same common factor, giving 9/25.
- 'Model the zero in 0.045: the last written digit is in the thousandths column, so the original fraction is 45/1000.'
- Show equivalent decimals with trailing zeros, such as 0.5, 0.50 and 0.500. Different original fractions simplify to the same fraction.
- 'Extend to decimals greater than one: 1.25 = 125/100 = 5/4. Check that the simplified fraction has the same value and no common factor greater than 1.'
examples:
- heading: Write tenths and simplify
  prompt: Write 0.6 as a fraction in lowest terms.
  steps:
  - The 6 is in the tenths column, so write 6/10.
  - The highest common factor of 6 and 10 is 2.
  - 'Divide both numerator and denominator by 2: 6/10 = 3/5.'
  answer: 3/5
  note: The denominator is 10, not 100.
- heading: Write hundredths and simplify
  prompt: Write 0.36 as a fraction in lowest terms.
  steps:
  - 0.36 is thirty-six hundredths, so write 36/100.
  - The highest common factor of 36 and 100 is 4.
  - 'Divide both by 4: 36/100 = 9/25.'
  answer: 9/25
  note: 9 and 25 have no common factor greater than 1.
- heading: Include zero digits and thousandths
  prompt: Write 0.045 as a fraction in lowest terms.
  steps:
  - The last digit is in the thousandths column. The decimal is forty-five thousandths.
  - Write 45/1000.
  - 'Divide the numerator and denominator by 5: 45/1000 = 9/200.'
  answer: 9/200
  note: 0.045 is not 45/100. The zero in the tenths column matters.
- heading: Convert a decimal greater than one
  prompt: Write 1.25 as an improper fraction in lowest terms.
  steps:
  - 1.25 is 125 hundredths, including the whole unit.
  - Write 125/100.
  - 'Divide both by 25: 125/100 = 5/4.'
  answer: 5/4
  note: The numerator is greater than the denominator because the original decimal is greater than one.
diagnostic:
- prompt: What fraction represents 0.037 before simplifying?
  options:
  - text: 37/100
    correct: false
    feedback: The last written digit is in the thousandths column, not the hundredths.
  - text: 37/1000
    correct: true
    feedback: Correct. 0.037 represents thirty-seven thousandths.
  - text: 3/7
    correct: false
    feedback: The digits of the decimal are not the numerator and denominator.
  - text: 37/10
    correct: false
    feedback: 37/10 is 3.7, not 0.037.
- prompt: Which fraction in lowest terms is equivalent to 0.45?
  options:
  - text: 45/100
    correct: false
    feedback: This is equivalent, but it is not in lowest terms.
  - text: 4/5
    correct: false
    feedback: 4/5 equals 0.8.
  - text: 9/20
    correct: true
    feedback: Correct. Divide 45 and 100 by their highest common factor, 5.
  - text: 45/10
    correct: false
    feedback: 45/10 equals 4.5.
- prompt: Which fraction is equivalent to 1.2 and is in lowest terms?
  options:
  - text: 1/2
    correct: false
    feedback: 1/2 is 0.5.
  - text: 2/10
    correct: false
    feedback: This leaves out the whole unit and is not simplified.
  - text: 12/100
    correct: false
    feedback: This is 0.12, ten times too small.
  - text: 6/5
    correct: true
    feedback: Correct. 1.2 = 12/10 = 6/5.
practice:
- heading: Tenths and hundredths
  items:
  - prompt: Write 0.7 as a fraction in lowest terms.
    answer_type: fraction
    answer: 7/10
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 0.7 = 7/10. The numerator and denominator have no common factor greater than 1, so the fraction is already in lowest terms.
  - prompt: Write 0.4 as a fraction in lowest terms.
    answer_type: fraction
    answer: 2/5
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.4 = 4/10. Divide numerator and denominator by 2: 4/10 = 2/5.'
  - prompt: Write 0.35 as a fraction in lowest terms.
    answer_type: fraction
    answer: 7/20
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.35 = 35/100. Divide numerator and denominator by 5: 35/100 = 7/20.'
  - prompt: Write 0.48 as a fraction in lowest terms.
    answer_type: fraction
    answer: 12/25
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.48 = 48/100. Divide numerator and denominator by 4: 48/100 = 12/25.'
- heading: Thousandths and trailing zeros
  items:
  - prompt: Write 0.125 as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.125 = 125/1000. Divide numerator and denominator by 125: 125/1000 = 1/8.'
  - prompt: Write 0.045 as a fraction in lowest terms.
    answer_type: fraction
    answer: 9/200
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.045 = 45/1000. Divide numerator and denominator by 5: 45/1000 = 9/200.'
  - prompt: Write 0.062 as a fraction in lowest terms.
    answer_type: fraction
    answer: 31/500
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.062 = 62/1000. Divide numerator and denominator by 2: 62/1000 = 31/500.'
  - prompt: Write 0.250 as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/4
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.250 = 250/1000. Divide numerator and denominator by 250: 250/1000 = 1/4.'
- heading: Smaller decimals and improper fractions
  items:
  - prompt: Write 0.015 as a fraction in lowest terms.
    answer_type: fraction
    answer: 3/200
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.015 = 15/1000. Divide numerator and denominator by 5: 15/1000 = 3/200.'
  - prompt: Write 1.2 as an improper fraction in lowest terms.
    answer_type: fraction
    answer: 6/5
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '1.2 = 12/10. Divide numerator and denominator by 2: 12/10 = 6/5.'
  - prompt: A length of ribbon measures 2.75 m. Write the length in metres as an improper fraction in lowest terms.
    answer_type: fraction
    answer: 11/4
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '2.75 = 275/100. Divide numerator and denominator by 25: 275/100 = 11/4.'
  - prompt: Write 0.004 as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/250
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: '0.004 = 4/1000. Divide numerator and denominator by 4: 4/1000 = 1/250.'
challenge:
  prompt: Aisha writes 0.72 as 72/100. Ben writes 0.720 as 720/1000. Find the highest common factor of the numerator and denominator in each fraction. Then find the single fraction in lowest terms that represents both decimals.
  answer_type: multi_part
  parts:
  - label: HCF for 72 and 100
    answer_type: integer
    answer: '4'
  - label: HCF for 720 and 1000
    answer_type: integer
    answer: '40'
  - label: Fraction in lowest terms
    answer_type: fraction
    answer: 18/25
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  solution: |-
    0.72 and 0.720 are the same number.
    HCF(72, 100) = 4, so 72/100 = 18/25.
    HCF(720, 1000) = 40, so 720/1000 = 18/25.
    Both decimals simplify to 18/25.
related:
- kind: Prerequisite
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Identify tenths, hundredths and thousandths.
- kind: Prerequisite
  title: Simplifying to Lowest Terms
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--simplifying-to-lowest-terms
  description: Divide the numerator and denominator by common factors.
- kind: Related skill
  title: Converting Fractions to Decimals
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-to-decimals
  description: Check a fraction by converting it back to a decimal.
- kind: Next skill
  title: Converting Decimals and Percentages
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-decimals-and-percentages
  description: Translate between a decimal and a percentage by scaling by 100.
- kind: Related skill
  title: Converting Pure Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-pure-recurring-decimals-to-fractions
  description: Use a different algebraic method for recurring decimals.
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


.df-models{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(205px,100%),1fr));gap:12px;margin:10px 0}
.df-model{border:1px solid #d3e0e4;border-radius:8px;background:#fff;min-width:0;padding:10px}
.df-model-label{font-size:.9rem;font-weight:750;color:#23445e;text-align:center;margin:3px 0 8px}
.df-grid{width:min(100%,205px);aspect-ratio:1;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));border:1.5px solid #34586b;margin:8px auto;box-sizing:border-box}
.df-cell{background:#eef2f5;border-right:1px solid #8daab8;border-bottom:1px solid #8daab8}
.df-cell:nth-child(10n){border-right:0}.df-cell:nth-last-child(-n+10){border-bottom:0}.df-cell.shaded{background:#137f78}
.df-bar{display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));height:44px;border:2px solid #34586b;border-radius:4px;overflow:hidden;background:#eef2f5;margin:10px 0}
.df-segment{background:#eef2f5;border-right:1px solid #9eb6c0}.df-segment:last-child{border-right:0}.df-segment.shaded{background:#137f78}
.df-caption{font-size:.85rem;color:#526877;text-align:center;margin:8px 0}
.df-chart{border-collapse:collapse;table-layout:fixed;width:100%;min-width:401px;max-width:640px;margin:10px auto;background:white;color:#23445e;font-variant-numeric:tabular-nums}
.df-chart th,.df-chart td{text-align:center;border:1px solid #cbdde3;padding:10px 3px}
.df-chart th{background:#eaf3f2;font-size:.77rem;color:#365a6b;font-weight:750}
.df-chart td{font-size:1.35rem;font-weight:750;height:47px}
.df-chart .df-point{width:18px;color:#075d55;background:#daeae8;font-weight:800;font-size:1.15rem}
.df-chart .df-last{outline:2px solid #c0954b;outline-offset:-2px;background:#fff1cb;color:#855617}
.df-chart .df-pv{display:block;color:#526877;font-size:.74rem;margin-top:4px;font-weight:700}
.df-legend{font-size:.85rem;color:#526877;margin:7px 0}
.df-legend i{display:inline-block;width:13px;height:13px;border:1px solid #c0954b;background:#fff1cb;border-radius:3px;vertical-align:middle;margin-right:5px}
.df-phase{border-top:1px solid #cadce0;padding-top:12px;margin-top:12px}
.df-phase[hidden],.df-models[hidden]{display:none!important}
.df-phase h4{margin:0 0 7px;color:#23445e;font-size:1.05rem}
.df-equation{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;color:#075d55;font-size:1.3rem;font-weight:750;margin:12px 0;min-height:1.3em}
.df-equation .mx-fraction{font-size:1.15em}
.df-entry-flex{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:10px 0;color:#23445e;font-size:1.13rem;font-weight:750}
.df-entry-flex .ni-fraction-entry{width:107px}
.df-factor{display:inline-block;background:#e6f3ee;color:#075d55;border:1px solid #acd5c9;border-radius:6px;font-weight:750;padding:6px 9px;font-size:.9rem}
.df-stage-caption{color:#526877;font-size:.87rem;margin:7px 0}
@media(max-width:420px){.df-chart td{font-size:1.05rem;padding:7px 2px}.df-chart th{font-size:.7rem}.df-equation{font-size:1.1rem}}
</style>

<div class="knowledge-text">
<h3>Use the last written place value</h3>
<p>A terminating decimal describes a whole number of equal parts. The final written decimal place tells you the power-of-ten denominator. Count the total number of those parts to find the numerator.</p>
<div class="mx-model"><p><strong>Convert 0.36 to a fraction.</strong></p><div class="dc-scroll"><table class="df-chart" aria-label="Place value of 0.36"><thead><tr><th class="" scope="col">Tens<span class="df-pv">10</span></th><th class="" scope="col">Ones<span class="df-pv">1</span></th><th class="df-point" scope="col">.</th><th class="" scope="col">Tenths<span class="df-pv">0.1</span></th><th class="df-last" scope="col">Hundredths<span class="df-pv">0.01</span></th><th class="" scope="col">Thousandths<span class="df-pv">0.001</span></th></tr></thead><tbody><tr><td class=""></td><td class="">0</td><td class="df-point">.</td><td class="">3</td><td class="df-last">6</td><td class=""></td></tr></tbody></table></div><p class="df-legend"><i></i>Last written place value: hundredths</p><p>There are 36 hundredths in 0.36, so write <span class="mx-fraction" aria-label="36 over 100"><span class="mx-top" aria-hidden="true">36</span><span class="mx-bottom" aria-hidden="true">100</span></span>.</p><div class="df-models"><div class="df-model"><p class="df-model-label">Hundred square</p><div class="df-grid" role="img" aria-label="36 of 100 equal parts shaded"><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell shaded"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div><div class="df-cell blank"></div></div><p class="df-caption">36 of 100 equal squares shaded.</p></div><div class="df-model"><p class="df-model-label">Simplified fraction bar</p><div class="df-bar" style="--parts:25" role="img" aria-label="9 of 25 equal parts shaded"><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment shaded"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div><div class="df-segment blank"></div></div><p class="df-caption">9 of 25 equal parts shaded.</p></div></div><p>The two models show the same proportion. Divide the numerator and denominator by their highest common factor, 4.</p><div class="df-equation">0.36 = <span class="mx-fraction" aria-label="36 over 100"><span class="mx-top" aria-hidden="true">36</span><span class="mx-bottom" aria-hidden="true">100</span></span><span class="df-factor">÷ 4 on top and bottom →</span><span class="mx-fraction" aria-label="9 over 25"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">25</span></span></div></div>
<h3>Do not miss zero digits</h3>
<div class="mx-model"><p><strong>Convert 0.045 to a fraction.</strong></p><div class="dc-scroll"><table class="df-chart" aria-label="Place value of 0.045"><thead><tr><th class="" scope="col">Tens<span class="df-pv">10</span></th><th class="" scope="col">Ones<span class="df-pv">1</span></th><th class="df-point" scope="col">.</th><th class="" scope="col">Tenths<span class="df-pv">0.1</span></th><th class="" scope="col">Hundredths<span class="df-pv">0.01</span></th><th class="df-last" scope="col">Thousandths<span class="df-pv">0.001</span></th></tr></thead><tbody><tr><td class=""></td><td class="">0</td><td class="df-point">.</td><td class="">0</td><td class="">4</td><td class="df-last">5</td></tr></tbody></table></div><p>The last written place is thousandths. There are 45 thousandths, not 45 hundredths.</p><div class="df-equation">0.045 = <span class="mx-fraction" aria-label="45 over 1000"><span class="mx-top" aria-hidden="true">45</span><span class="mx-bottom" aria-hidden="true">1000</span></span><span class="df-factor">÷ 5 on top and bottom →</span><span class="mx-fraction" aria-label="9 over 200"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">200</span></span></div></div>
<h3>Trailing zeros do not change the value</h3>
<p>0.5, 0.50 and 0.500 are all equal. They can be written using different power-of-ten denominators, but each simplifies to the same fraction.</p>
<div class="mx-model"><p class="mx-equation">0.5 = <span class="mx-fraction" aria-label="5 over 10"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">10</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></p><p class="mx-equation">0.50 = <span class="mx-fraction" aria-label="50 over 100"><span class="mx-top" aria-hidden="true">50</span><span class="mx-bottom" aria-hidden="true">100</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></p><p class="mx-equation">0.500 = <span class="mx-fraction" aria-label="500 over 1000"><span class="mx-top" aria-hidden="true">500</span><span class="mx-bottom" aria-hidden="true">1000</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></p></div>
<h3>Decimals greater than one</h3>
<div class="mx-model"><p><strong>Convert 1.25 to an improper fraction.</strong></p><div class="dc-scroll"><table class="df-chart" aria-label="Place value of 1.25"><thead><tr><th class="" scope="col">Tens<span class="df-pv">10</span></th><th class="" scope="col">Ones<span class="df-pv">1</span></th><th class="df-point" scope="col">.</th><th class="" scope="col">Tenths<span class="df-pv">0.1</span></th><th class="df-last" scope="col">Hundredths<span class="df-pv">0.01</span></th><th class="" scope="col">Thousandths<span class="df-pv">0.001</span></th></tr></thead><tbody><tr><td class=""></td><td class="">1</td><td class="df-point">.</td><td class="">2</td><td class="df-last">5</td><td class=""></td></tr></tbody></table></div><p>One whole is 100 hundredths. Include this whole as well as the 25 hundredths: 125 hundredths altogether.</p><div class="df-equation">1.25 = <span class="mx-fraction" aria-label="125 over 100"><span class="mx-top" aria-hidden="true">125</span><span class="mx-bottom" aria-hidden="true">100</span></span><span class="df-factor">÷ 25 on top and bottom →</span><span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span></div><p>Since the decimal is greater than 1, an equivalent improper fraction must have a numerator greater than its denominator. As a mixed number, <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span>.</p></div>
<h3>Check the answer</h3>
<p>A simplified fraction must have the same value as the decimal and have no common factor greater than 1 between its numerator and denominator. You can check by dividing the numerator by the denominator. This method is for terminating decimals; recurring decimals require a different method.</p>
<h3>Explore decimal-to-fraction conversion</h3>
<p>Enter a non-negative number up to 99.999, with at most three decimal places. Use the place value as written (including any trailing zeros), form the fraction, and simplify it.</p>
<div class="dc-explorer" id="df-explorer">
<form class="dc-toolbar" id="df-start-form" novalidate><label class="dc-field" for="df-number">Decimal<input id="df-number" type="text" inputmode="decimal" maxlength="6" value="0.36" autocomplete="off"></label><button class="dc-btn" type="submit">Set up decimal</button><button class="dc-btn secondary" type="button" id="df-example">Try another example</button></form><p class="dc-feedback" id="df-setup-feedback" role="status" aria-live="polite"></p>
<div class="dc-panel" id="df-panel" hidden><p id="df-problem" class="dc-equation"></p><div id="df-chart"></div><div id="df-visual" class="df-models" hidden></div>
<div class="df-phase"><h4>Write the original fraction</h4><p>Use the denominator represented by the last written place. For an integer, use denominator 1.</p><form id="df-raw-form" class="df-entry-flex" novalidate><div class="ni-fraction-entry"><div class="ni-entry-num"><label class="ni-entry-label" for="df-raw-n">Numerator</label><input class="ni-entry-field" id="df-raw-n" type="text" inputmode="numeric" maxlength="7" autocomplete="off"></div><div class="ni-entry-rule"></div><div class="ni-entry-den"><input class="ni-entry-field" id="df-raw-d" type="text" inputmode="numeric" maxlength="7" autocomplete="off"><label class="ni-entry-label" for="df-raw-d">Denominator</label></div></div><button type="submit" class="dc-btn">Check fraction</button></form><p id="df-raw-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div class="df-phase" id="df-factor-phase" hidden><h4>Find the highest common factor</h4><p class="df-equation" id="df-raw-display"></p><p>Find the largest whole number that divides both the numerator and denominator exactly.</p><form class="dc-toolbar" id="df-factor-form" novalidate><label class="dc-field" for="df-factor">Highest common factor<input id="df-factor" type="text" inputmode="numeric" maxlength="7" autocomplete="off"></label><button class="dc-btn" type="submit">Check factor</button></form><p class="dc-feedback" id="df-factor-feedback" role="status" aria-live="polite"></p></div>
<div class="df-phase" id="df-simple-phase" hidden><h4>Simplify the fraction</h4><form class="df-entry-flex" id="df-simple-form" novalidate><span class="df-equation" id="df-simple-display"></span><div class="ni-fraction-entry"><div class="ni-entry-num"><label class="ni-entry-label" for="df-simple-n">Numerator</label><input class="ni-entry-field" id="df-simple-n" type="text" inputmode="numeric" maxlength="7" autocomplete="off"></div><div class="ni-entry-rule"></div><div class="ni-entry-den"><input class="ni-entry-field" id="df-simple-d" type="text" inputmode="numeric" maxlength="7" autocomplete="off"><label class="ni-entry-label" for="df-simple-d">Denominator</label></div></div><button class="dc-btn" type="submit">Check lowest terms</button></form><p id="df-simple-feedback" class="dc-feedback" role="status" aria-live="polite"></p></div>
<div class="df-equation" id="df-result" aria-live="polite"></div></div><button type="button" class="dc-btn secondary" id="df-reset">Reset calculation</button><noscript><p>The interactive activity requires JavaScript. Use the worked models above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> using the digits as the numerator and denominator. For example, 0.36 is not <span class="mx-fraction" aria-label="3 over 6"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">6</span></span>. Read 0.36 as thirty-six hundredths: <span class="mx-fraction" aria-label="36 over 100"><span class="mx-top" aria-hidden="true">36</span><span class="mx-bottom" aria-hidden="true">100</span></span> = <span class="mx-fraction" aria-label="9 over 25"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">25</span></span>.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall decimal place value and how to simplify fractions using common factors.</p></div>
</div>
<script>
(function(){
'use strict';
function readInt(x,max=7){const s=String(x).trim();return new RegExp('^\\d{1,'+max+'}$').test(s)?Number(s):null;}
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function create(raw){
 const s=String(raw).trim();
 if(!/^(?:\d{1,2}(?:\.\d{1,3})?|\.\d{1,3})$/.test(s))throw Error('Enter a non-negative number up to 99.999, with at most three decimal places.');
 const [i,f='']=s.split('.'),integer=String(Number(i||'0')),places=f.length,n=Number(integer+f),d=10**places,g=gcd(n,d);
 return {integer,fraction:f,display:integer+(f?'.'+f:''),places,n,d,g,sn:n/g,sd:d/g};
}
function gradeRaw(m,a,b){
 const n=readInt(a),d=readInt(b);
 if(n===null||d===null||d===0)return {status:'retry',message:'Enter a non-negative numerator and positive denominator.'};
 if(n===m.n&&d===m.d)return {status:'correct',message:'Correct. The fraction uses the last written place value as its denominator.'};
 if(n*m.d===d*m.n)return {status:'form',message:'The value is equivalent, but first write the fraction with denominator '+m.d+' using the decimal as written.'};
 if(d!==m.d)return {status:'retry',message:'Use the last written place value to choose the denominator: '+['ones','tenths','hundredths','thousandths'][m.places]+'.'};
 return {status:'retry',message:'Count all the '+['ones','tenths','hundredths','thousandths'][m.places]+' in the decimal, including any whole units.'};
}
function gradeFactor(m,a){
 const g=readInt(a);
 if(g===null||g===0)return {status:'retry',message:'Enter a positive whole-number factor.'};
 if(g===m.g)return {status:'correct',message:'Correct. Divide both the numerator and denominator by '+g+'.'};
 if(m.n%g===0&&m.d%g===0)return {status:'retry',message:'That is a common factor, but find the highest common factor to simplify in one step.'};
 return {status:'retry',message:'Choose a number that divides both the numerator and denominator exactly.'};
}
function gradeSimple(m,a,b){
 const n=readInt(a),d=readInt(b);
 if(n===null||d===null||d===0)return {status:'retry',message:'Enter both parts of the fraction, with a positive denominator.'};
 if(n===m.sn&&d===m.sd)return {status:'correct',message:'Correct. The numerator and denominator have no common factor greater than 1.'};
 if(n*m.d===d*m.n)return {status:'form',message:'The value is equivalent, but simplify to lowest terms.'};
 return {status:'retry',message:'Divide both the original numerator and denominator by '+m.g+'.'};
}
function chartCells(m){
 const z=m.integer.padStart(2,' ');return [
 {label:'Tens',pv:'10',digit:z[0].trim(),last:false},
 {label:'Ones',pv:'1',digit:z[1],last:m.places===0},
 {label:'Tenths',pv:'0.1',digit:m.fraction[0]||'',last:m.places===1},
 {label:'Hundredths',pv:'0.01',digit:m.fraction[1]||'',last:m.places===2},
 {label:'Thousandths',pv:'0.001',digit:m.fraction[2]||'',last:m.places===3}];
}
function gridCells(m){
 if(m.n>m.d||m.n*100%m.d!==0)return null;
 const shaded=m.n*100/m.d;return Array.from({length:100},(_,i)=>i<shaded?'shaded':'blank');
}
function bridgeValue(n,d){return /^\d{1,7}$/.test(String(n).trim())&&/^\d{1,7}$/.test(String(d).trim())?String(n).trim()+'/'+String(d).trim():'';}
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
if(typeof module==='object'&&module.exports)module.exports={readInt,gcd,create,gradeRaw,gradeFactor,gradeSimple,chartCells,gridCells,tokens};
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
 const root=document.getElementById('df-explorer');if(!root||root.dataset.ready==='true')return;root.dataset.ready='true';
 const get=id=>root.querySelector('#df-'+id),number=get('number'),start=get('start-form'),example=get('example'),setupFeedback=get('setup-feedback'),panel=get('panel'),problem=get('problem'),chart=get('chart'),visual=get('visual'),rawForm=get('raw-form'),rawN=get('raw-n'),rawD=get('raw-d'),rawFeedback=get('raw-feedback'),factorPhase=get('factor-phase'),rawDisplay=get('raw-display'),factor=get('factor'),factorForm=get('factor-form'),factorFeedback=get('factor-feedback'),simplePhase=get('simple-phase'),simpleDisplay=get('simple-display'),simpleN=get('simple-n'),simpleD=get('simple-d'),simpleForm=get('simple-form'),simpleFeedback=get('simple-feedback'),result=get('result'),reset=get('reset');
 const examples=['0.36','0.6','0.375','0.045','1.25','0.500','2.4','0.007','0','2.000','99.999'];
 let m=null,i=0,rawOK=false,factorOK=false;
 function say(e,s,st=''){e.textContent=s;e.dataset.outcome=st;}
 function clearSimple(){factorOK=false;simplePhase.hidden=true;simpleN.value='';simpleD.value='';simpleDisplay.replaceChildren();say(simpleFeedback,'');result.replaceChildren();}
 function clearFactor(){rawOK=false;factorPhase.hidden=true;factor.value='';rawDisplay.replaceChildren();say(factorFeedback,'');clearSimple();}
 function clear(){m=null;panel.hidden=true;rawN.value='';rawD.value='';say(rawFeedback,'');chart.replaceChildren();visual.replaceChildren();clearFactor();}
 function draw(){
  chart.replaceChildren();const scroll=el('div','dc-scroll'),table=el('table','df-chart');table.setAttribute('aria-label','Place value of the decimal as written');
  const head=el('thead'),hr=el('tr'),body=el('tbody'),tr=el('tr');
  for(const [index,c] of chartCells(m).entries()){
   if(index===2){const d=el('th','df-point','.');d.scope='col';hr.append(d);tr.append(el('td','df-point','.'));}
   const h=el('th',c.last?'df-last':'',c.label);h.scope='col';h.append(el('span','df-pv',c.pv));hr.append(h);tr.append(el('td',c.last?'df-last':'',c.digit));
  }
  head.append(hr);body.append(tr);table.append(head,body);scroll.append(table);chart.append(scroll,el('p','df-legend','The highlighted column is the last written place value.'));
  const cells=gridCells(m);visual.replaceChildren();visual.hidden=!cells;
  if(cells){const model=el('div','df-model'),grid=el('div','df-grid');const count=cells.filter(c=>c==='shaded').length;grid.setAttribute('role','img');grid.setAttribute('aria-label',count+' of one hundred equally sized squares shaded');for(const c of cells)grid.append(el('div','df-cell '+c));model.append(el('p','df-model-label','Hundred-square representation'),grid,el('p','df-caption',count+' out of 100 equal parts shaded. Use the place-value chart for the fraction as written.'));visual.append(model);}
 }
 function load(){clear();number.removeAttribute('aria-invalid');try{m=create(number.value);}catch(err){say(setupFeedback,err.message,'retry');number.setAttribute('aria-invalid','true');return;}say(setupFeedback,'Use the last written place value to form the original fraction.');problem.textContent=m.display;panel.hidden=false;draw();}
 function final(){result.replaceChildren();result.append(document.createTextNode(m.display+' = '),frac(m.n,m.d));if(m.g>1)result.append(document.createTextNode(' = '),frac(m.sn,m.sd));if(m.sd===1)result.append(document.createTextNode(' = '+m.sn));}
 start.addEventListener('submit',ev=>{ev.preventDefault();load();});
 number.addEventListener('input',()=>{clear();say(setupFeedback,'Set up the new decimal.');});
 example.addEventListener('click',()=>{i=(i+1)%examples.length;number.value=examples[i];load();});
 reset.addEventListener('click',load);
 for(const x of [rawN,rawD])x.addEventListener('input',()=>{clearFactor();say(rawFeedback,'Check the original fraction.');});
 rawForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m)return;clearFactor();const g=gradeRaw(m,rawN.value,rawD.value);say(rawFeedback,g.message,g.status);if(g.status!=='correct')return;rawOK=true;
  if(m.g===1){say(rawFeedback,g.message+' It is already in lowest terms.','correct');final();return;}
  factorPhase.hidden=false;rawDisplay.append(frac(m.n,m.d));
 });
 factor.addEventListener('input',()=>{clearSimple();say(factorFeedback,'Check the highest common factor.');});
 factorForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!rawOK)return;clearSimple();const g=gradeFactor(m,factor.value);say(factorFeedback,g.message,g.status);if(g.status!=='correct')return;factorOK=true;simplePhase.hidden=false;simpleDisplay.append(frac(m.n,m.d),el('span','df-factor','÷ '+m.g+' on top and bottom →'));
 });
 for(const x of [simpleN,simpleD])x.addEventListener('input',()=>{result.replaceChildren();say(simpleFeedback,'Check lowest terms.');});
 simpleForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!rawOK||!factorOK)return;const g=gradeSimple(m,simpleN.value,simpleD.value);say(simpleFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct')final();});
 load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
