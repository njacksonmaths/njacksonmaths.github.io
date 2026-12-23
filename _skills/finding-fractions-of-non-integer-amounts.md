---
layout: skill
title: Finding Fractions of Non-Integer Amounts
skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-fractions-of-non-integer-amounts
objective: Find fractions of decimal, fractional and mixed-number amounts by dividing into equal shares and multiplying by the numerator, keeping values exact.
hero:
  left: 3/4 of 2.4
  right: '1.8'
  caption: The same divide-then-multiply method works with non-integer amounts.
video_id: ''
video_title: Finding fractions of non-integer amounts
video_plan:
- Recall finding unit and non-unit fractions of whole-number amounts. Explain that the same two-stage method works for decimal amounts.
- 'Use a bar model to find 3/4 of 2.4: divide 2.4 by 4 to find 0.6, then multiply by 3 to give 1.8. Use place value or equivalent units for accurate division.'
- Apply the method to decimal measurements, including cases where the final amount is a whole number. Include an improper fraction operator as an extension.
- 'Show how to divide a fractional amount into equal shares: 2/3 of 3/4 has unit share 1/4. When necessary, generate an equivalent fraction to divide exactly.'
- Convert a mixed-number amount to an improper fraction before partitioning. Keep fractions exact when a decimal calculation would recur; only round when explicitly requested.
examples:
- heading: Find a non-unit fraction of a decimal
  prompt: Find 3/4 of 2.4.
  steps:
  - 'Find one quarter: 2.4 ÷ 4 = 0.6.'
  - 'Multiply by the numerator: 0.6 × 3 = 1.8.'
  - Check that 1.8 is less than the original amount 2.4.
  answer: 3/4 of 2.4 = 1.8
  note: The same division and multiplication method works with decimals.
- heading: Find a fraction of a decimal measurement
  prompt: Find 5/8 of 6.4 kg.
  steps:
  - 6.4 kg ÷ 8 = 0.8 kg for one eighth.
  - 0.8 × 5 = 4.
  - Include the measurement unit.
  answer: 4 kg
  note: A non-integer starting amount can have a whole-number fractional amount.
- heading: Find a fraction of another fraction
  prompt: Find 2/3 of 3/4. Give the answer in simplest fraction form.
  steps:
  - Divide 3/4 into three equal shares. Each share is 1/4.
  - 'Select two shares: 1/4 × 2 = 2/4.'
  - 'Simplify the result: 2/4 = 1/2.'
  answer: 1/2
  note: Keep the working as fractions when that is the most exact or convenient representation.
- heading: Find a fraction of a mixed number
  prompt: Find 3/4 of 1 1/2. Give the answer as a fraction in lowest terms.
  steps:
  - 'Convert to an improper fraction: 1 1/2 = 3/2.'
  - 'Rewrite 3/2 as 12/8. Divide the numerator 12 by 4 to find one share: 3/8.'
  - 'Multiply by the numerator 3: 3/8 × 3 = 9/8.'
  answer: 9/8
  note: The result can still be greater than one, even when the fraction of the amount is proper.
diagnostic:
- prompt: What is 3/5 of 2.5?
  options:
  - text: '0.5'
    correct: false
    feedback: That is one fifth. You need three equal shares.
  - text: '1.5'
    correct: true
    feedback: Correct. 2.5 ÷ 5 = 0.5, and 0.5 × 3 = 1.5.
  - text: '7.5'
    correct: false
    feedback: You multiplied by the numerator without dividing.
  - text: '0.3'
    correct: false
    feedback: Find the unit share by dividing 2.5 by 5.
- prompt: Which fraction is 2/3 of 3/5?
  options:
  - text: 1/5
    correct: false
    feedback: That is one third of three fifths. Select two shares.
  - text: 3/5
    correct: false
    feedback: That is the original amount.
  - text: 2/5
    correct: true
    feedback: Correct. Three fifths divided into three shares gives one fifth per share, then take two.
  - text: 6/5
    correct: false
    feedback: The result is greater than the original amount, but two thirds is a proper fraction.
- prompt: To find 1/4 of 3/5 exactly, which equivalent fraction is useful?
  options:
  - text: 12/20
    correct: true
    feedback: Correct. Divide its numerator by 4 to obtain 3/20.
  - text: 3/20
    correct: false
    feedback: This is the final result, not an equivalent fraction to 3/5.
  - text: 3/20 = 3/5
    correct: false
    feedback: These fractions are not equivalent.
  - text: 12/5
    correct: false
    feedback: The numerator was multiplied but the denominator was not.
practice:
- heading: Find fractions of decimal amounts
  items:
  - prompt: Find 1/3 of 4.5.
    answer_type: decimal
    answer: '1.5'
    solution: 4.5 ÷ 3 = 1.5.
  - prompt: Find 3/4 of 3.6.
    answer_type: decimal
    answer: '2.7'
    solution: 3.6 ÷ 4 = 0.9; 0.9 × 3 = 2.7.
    misconceptions:
    - answer: '0.9'
      feedback: That is one quarter. Multiply by the numerator.
  - prompt: Find 5/8 of 7.2.
    answer_type: decimal
    answer: '4.5'
    solution: 7.2 ÷ 8 = 0.9; 0.9 × 5 = 4.5.
  - prompt: Find 7/10 of 2.5.
    answer_type: decimal
    answer: '1.75'
    solution: 2.5 ÷ 10 = 0.25; 0.25 × 7 = 1.75.
- heading: Find fractions of fractional and mixed-number amounts
  items:
  - prompt: Find 2/3 of 3/5. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 2/5
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: Divide 3/5 by 3 to get 1/5. Two shares of 1/5 give 2/5.
  - prompt: Find 3/5 of 5/7. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 3/7
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Divide 5/7 into five equal shares. Each share is 1/7. Select three shares: 3/7.'
  - prompt: Find 2/5 of 3/4. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 3/10
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: Rewrite 3/4 = 15/20. One fifth of 15/20 is 3/20. Two fifths are 6/20 = 3/10.
  - prompt: Find 3/4 of 2 1/2. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 15/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 2 1/2 = 5/2 = 20/8. Divide by 4 to get 5/8, then multiply by 3 to obtain 15/8.
- heading: Apply the method in context and keep values exact
  items:
  - prompt: A container holds 4.2 litres. Find 2/3 of its contents.
    answer_type: decimal
    answer: '2.8'
    solution: 4.2 ÷ 3 = 1.4 litres. 1.4 × 2 = 2.8 litres.
    unit: litres
  - prompt: Find 5/6 of a 7.2 kg mass.
    answer_type: decimal
    answer: '6'
    solution: 7.2 ÷ 6 = 1.2 kg. 1.2 × 5 = 6 kg.
    unit: kg
  - prompt: Find 5/4 of 2.8.
    answer_type: decimal
    answer: '3.5'
    solution: '2.8 ÷ 4 = 0.7. Multiply by 5: 0.7 × 5 = 3.5. This is greater than 2.8 because five quarters exceed one whole.'
  - prompt: Find 2/3 of 0.5. Give your exact answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Rewrite 0.5 = 1/2 = 3/6. Divide into three shares: 1/6 each. Two shares give 2/6 = 1/3. Do not round the recurring decimal.'
challenge:
  prompt: Ribbon A is 2.4 m long. Three eighths of ribbon A are used. Ribbon B is 1 1/2 m long, and a fraction with denominator 5 of ribbon B is used. Exactly the same length is used from each ribbon. Find the length used from A, the length of one fifth of B, and the numerator of the fraction used from B.
  answer_type: multi_part
  parts:
  - label: Length used from A (m)
    answer_type: decimal
    answer: '0.9'
  - label: Length of one fifth of B (m)
    answer_type: decimal
    answer: '0.3'
  - label: Numerator of the fraction of B used
    answer_type: integer
    answer: '3'
  solution: |-
    A: 2.4 ÷ 8 = 0.3 m, so three eighths is 0.3 × 3 = 0.9 m.
    B: 1 1/2 = 1.5 m; 1.5 ÷ 5 = 0.3 m for one fifth.
    0.9 ÷ 0.3 = 3. Therefore 3/5 of ribbon B is used. Both lengths are 0.9 m.
related:
- kind: Prerequisite
  title: Finding Non-Unit Fractions of Amounts
  skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-non-unit-fractions-of-amounts
  description: Divide by the denominator then multiply by the numerator.
- kind: Prerequisite
  title: Multiplying Decimals by Integers
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-decimals-by-integers
  description: Multiply decimal unit shares by the numerator.
- kind: Related skill
  title: Finding Unit Fractions of Amounts
  skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-unit-fractions-of-amounts
  description: Find the value of one equal share.
- kind: Related skill
  title: Finding Percentages Greater Than 100 Percent
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--percentages-of-amounts--finding-percentages-greater-than-100-percent
  description: Find a proportional amount above the original whole.
- kind: Next skill
  title: Finding the Original Amount
  skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-the-original-amount
  description: Reverse the process to reconstruct the whole amount.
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
.ni-calc{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-weight:750;color:#23445e;font-size:1.16rem}
.ni-share-bar.uf-bar{min-width:calc(var(--d)*45px)}
</style>
<div class="knowledge-text">
<h3>The same method works with decimals</h3>
<p>To find a fraction of a non-integer amount, divide the amount by the denominator to find the value of one equal share. Then multiply by the numerator to find the required number of shares.</p>
<div class="mx-model"><p>Find <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 2.4. Divide 2.4 into four equal parts, then select three parts.</p><div class="uf-bar-box"><p class="uf-bar-total">Whole amount = 2.4</p><div class="uf-bracket"></div><div class="uf-bar ni-share-bar" style="--d:4" role="img" aria-label="2.4 split into 4 equal shares of 0.6, 3 highlighted"><div class="uf-segment chosen">0.6</div><div class="uf-segment chosen">0.6</div><div class="uf-segment chosen">0.6</div><div class="uf-segment">0.6</div></div><p class="uf-under"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> of 2.4 = 1.8</p></div><div class="uf-worked"><span>2.4 ÷ 4 = 0.6</span><span>0.6 × 3 = 1.8</span></div><p>Use place value to divide: 2.4 is 24 tenths, and 24 tenths divided into four shares gives six tenths per share.</p></div>
<h3>Finding a fraction of another fraction</h3>
<p>A fractional starting amount can also be divided into equal shares. Keep the result exact by working with equivalent fractions.</p>
<div class="mx-model"><p>Find <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> of <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span>. Three quarters partitioned into three equal shares gives one quarter per share.</p><div class="uf-bar-box"><p class="uf-bar-total">Whole amount = <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></p><div class="uf-bracket"></div><div class="uf-bar ni-share-bar" style="--d:3" role="img" aria-label="3/4 split into 3 equal shares of 1/4, 2 highlighted"><div class="uf-segment chosen"><span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></div><div class="uf-segment chosen"><span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></div><div class="uf-segment"><span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></div></div><p class="uf-under"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> of <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></p></div><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> ÷ 3 = <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> &nbsp; then &nbsp; <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> × 2 = <span class="mx-fraction" aria-label="2 over 4"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></p></div>
<p>If the numerator of the starting amount does not divide exactly by the denominator of the operator fraction, create an equivalent fraction whose numerator does. For example, to find <span class="mx-fraction" aria-label="1 over 5"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">5</span></span> of <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span>, use <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="15 over 20"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">20</span></span>. Five equal shares have value <span class="mx-fraction" aria-label="3 over 20"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">20</span></span> each.</p>
<h3>Finding a fraction of a mixed number</h3>
<div class="mx-model"><p>Find <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> of <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span>. First convert the mixed number to an improper fraction, then rewrite it as an equivalent fraction that can be divided into four shares.</p><p class="mx-equation"><span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> = <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="12 over 8"><span class="mx-top" aria-hidden="true">12</span><span class="mx-bottom" aria-hidden="true">8</span></span></p><div class="uf-bar-box"><p class="uf-bar-total">Whole amount = <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span></p><div class="uf-bracket"></div><div class="uf-bar ni-share-bar" style="--d:4" role="img" aria-label="1 1/2 split into 4 equal shares of 3/8, 3 highlighted"><div class="uf-segment chosen"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></div><div class="uf-segment chosen"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></div><div class="uf-segment chosen"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></div><div class="uf-segment"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></div></div><p class="uf-under"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> of <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> = <span class="mx-fraction" aria-label="9 over 8"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">8</span></span></p></div><p class="mx-equation"><span class="mx-fraction" aria-label="12 over 8"><span class="mx-top" aria-hidden="true">12</span><span class="mx-bottom" aria-hidden="true">8</span></span> ÷ 4 = <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> &nbsp; then &nbsp; <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> × 3 = <span class="mx-fraction" aria-label="9 over 8"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">8</span></span></p></div>
<h3>Keep your calculations exact</h3>
<p>Some decimal divisions produce recurring decimals. If you round a unit share too early, the final amount may be inaccurate. Instead, use an exact fraction where appropriate. For instance, <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> of 0.5 = <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> of <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span>.</p>
<h3>Explore fractions of non-integer amounts</h3>
<p>Choose a set. The bar model shows the original amount divided into equal shares. Calculate a unit share, then multiply by the numerator. In decimal sets, enter an exact decimal; in fractional sets, enter a fraction in lowest terms.</p>
<div class="uf-explorer" id="ni-explorer">
<div class="uf-controls"><label class="uf-field" for="ni-round">Choose a set<select id="ni-round"><option value="0">Set 1 – Decimal quarters</option><option value="1">Set 2 – Decimal fifths</option><option value="2">Set 3 – Decimal eighths</option><option value="3">Set 4 – Decimal sixths</option><option value="4">Set 5 – Fractional thirds</option><option value="5">Set 6 – Fractional fifths</option><option value="6">Set 7 – Mixed-number quarters</option><option value="7">Set 8 – Mixed-number thirds</option></select></label><button type="button" class="uf-btn secondary" id="ni-next">Next set</button><button type="button" class="uf-btn secondary" id="ni-reset">Reset set</button></div>
<div class="uf-panel"><p class="uf-heading" id="ni-question" aria-live="polite"></p><div class="uf-stage-legend"><span><span class="uf-legend-dot"></span>Selected shares</span><span><span class="uf-legend-dot unshaded"></span>Remaining shares</span></div><div class="uf-bar-box"><p class="uf-bar-total" id="ni-total"></p><div class="uf-bracket"></div><div class="uf-bar ni-share-bar" id="ni-bar" role="img"></div><p class="uf-under" id="ni-caption"></p></div>
<div class="uf-step"><h4>1. Divide to find one equal share</h4><p id="ni-unit-label" class="uf-heading"></p><form id="ni-share-form" novalidate><div class="ni-answer-entry"><span class="ni-calc" id="ni-share-calc"></span><div id="ni-share-entry"></div><button type="submit" class="uf-btn">Check unit share</button></div></form><p id="ni-share-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="ni-step2" hidden><h4>2. Multiply to find the selected amount</h4><p class="uf-heading" id="ni-target"></p><form id="ni-total-form" novalidate><div class="ni-answer-entry"><span id="ni-total-calc" class="ni-calc"></span><div id="ni-total-entry"></div><button class="uf-btn" type="submit">Check final amount</button></div></form><p id="ni-total-feedback" class="uf-feedback" role="status" aria-live="polite"></p><div class="uf-result" id="ni-result" aria-live="polite"></div></div></div>
<noscript><p>The interactive activity requires JavaScript. Use the static worked diagrams instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> applying the method to only the whole-number part of a mixed number, or rounding a unit share too early. Apply the fraction to the entire original amount, and keep the working exact.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall finding non-unit fractions of whole amounts, multiplying decimals by integers and generating equivalent fractions.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {amount:'2.4',n:3,d:4,mode:'decimal'},
 {amount:'7.5',n:2,d:5,mode:'decimal'},
 {amount:'1.6',n:7,d:8,mode:'decimal'},
 {amount:'4.2',n:5,d:6,mode:'decimal'},
 {amount:'3/4',n:2,d:3,mode:'fraction'},
 {amount:'5/8',n:3,d:5,mode:'fraction'},
 {amount:'1 1/2',n:3,d:4,mode:'fraction'},
 {amount:'1 1/4',n:2,d:3,mode:'fraction'}
];
function gcd(a,b){while(b){let t=a%b;a=b;b=t;}return Math.abs(a);}
function reduce(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error('Invalid rational.');let k=gcd(n,d);return {n:n/k,d:d/k};}
function read(s){
 s=String(s).trim();let m;
 if((m=s.match(/^(\d{1,5})\s+(\d{1,5})\/(\d{1,5})$/))){const w=Number(m[1]),n=Number(m[2]),d=Number(m[3]);if(!d||n>=d)throw Error('Invalid mixed number.');return reduce(w*d+n,d);}
 if((m=s.match(/^(\d{1,6})\/(\d{1,6})$/)))return reduce(Number(m[1]),Number(m[2]));
 if((m=s.match(/^(\d{0,5})(?:\.(\d{1,6}))?$/))&&(m[1]||m[2])){let d=10**(m[2]||'').length;return reduce(Number(m[1]||0)*d+Number(m[2]||0),d);}
 throw Error('Invalid number.');
}
function eq(a,b){return a.n===b.n&&a.d===b.d;}
function decimal(r){let p=1,k=0;while(r.n*p%r.d!==0&&k<6){p*=10;k++;}if(r.n*p%r.d!==0)throw Error('Decimal does not terminate in six places.');let s=String(r.n*p/r.d).padStart(k+1,'0');return k?s.slice(0,-k)+'.'+s.slice(-k):s;}
function model(r){
 const a=read(r.amount);if(!a.n||!Number.isSafeInteger(r.n)||!Number.isSafeInteger(r.d)||r.n<1||r.n>=r.d||r.d<2||r.d>12||!['decimal','fraction'].includes(r.mode))throw Error('Invalid model.');
 const share=reduce(a.n,a.d*r.d),answer=reduce(share.n*r.n,share.d);if(r.mode==='decimal'){decimal(share);decimal(answer);}
 return {...r,a,share,answer};
}
function bridgeValue(n,d){return /^\d{1,5}$/.test(String(n).trim())&&/^\d{1,5}$/.test(String(d).trim())?String(n).trim()+'/'+String(d).trim():'';}
function grade(m,stage,input){
 const expected=stage===1?m.share:m.answer;
 if(m.mode==='decimal'&&!/^(?:\d{1,5}(?:\.\d{1,6})?|\.\d{1,6})$/.test(String(input).trim()))return {status:'retry',message:'Enter an exact decimal value.'};
 if(m.mode==='fraction'&&!/^\d{1,5}\/\d{1,5}$/.test(String(input).trim()))return {status:'retry',message:'Enter both parts of the fraction.'};
 let v;try{v=read(input);}catch{return {status:'retry',message:'Enter a valid positive value; a denominator cannot be zero.'};}
 if(eq(v,expected)){
  if(m.mode==='fraction'){const [n,d]=input.split('/').map(Number);if(gcd(n,d)!==1)return {status:'form',message:'The value is correct. Simplify the fraction to lowest terms.'};}
  return {status:'correct',message:stage===1?'Correct. You have found one unit share.':'Correct. Multiply the unit share by the numerator to find the required amount.'};
 }
 if(stage===2&&eq(v,m.share))return {status:'retry',message:'That is one share. Multiply it by '+m.n+' to find the selected shares.'};
 return {status:'retry',message:stage===1?'Divide the whole amount by '+m.d+'. Keep the value exact.':'Multiply the value of one share by '+m.n+'.'};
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
if(typeof module==='object'&&module.exports)module.exports={rounds,read,reduce,eq,decimal,model,grade,bridgeValue,tokens};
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
function setup(){
 enhanceAll();formatDisplays();
 if(typeof MutationObserver==='function')new MutationObserver(()=>{enhanceAll();formatDisplays();for(const x of enhanced){const inv=x.source.getAttribute('aria-invalid')==='true';for(const f of x.fields){if(inv&&f.getAttribute('aria-invalid')!=='true')f.setAttribute('aria-invalid','true');if(!inv&&f.getAttribute('aria-invalid')!==null)f.removeAttribute('aria-invalid');}}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid']});
 document.getElementById('reset')?.addEventListener('click',()=>{for(const x of enhanced)if(x.control.closest('#practice'))for(const f of x.fields){f.value='';f.removeAttribute('aria-invalid');}});
 const panel=document.getElementById('ni-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#ni-'+id),round=get('round'),question=get('question'),total=get('total'),bar=get('bar'),caption=get('caption'),unitLabel=get('unit-label'),shareCalc=get('share-calc'),shareEntry=get('share-entry'),shareForm=get('share-form'),shareFeedback=get('share-feedback'),step2=get('step2'),target=get('target'),totalCalc=get('total-calc'),totalEntry=get('total-entry'),totalForm=get('total-form'),totalFeedback=get('total-feedback'),result=get('result'),next=get('next'),reset=get('reset');
 let m=null,shareOK=false,shareField=null,totalField=null;
 function say(e,msg,status=''){e.textContent=msg;e.dataset.outcome=status==='form'?'retry':status;}
 function value(s){const b=el('span');for(const t of tokens(s))b.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));return b;}
 function out(r){return m.mode==='decimal'?document.createTextNode(decimal(r)):frac(r.n,r.d);}
 function showPrompt(node,n){node.replaceChildren();node.append(document.createTextNode('Find '),frac(n,m.d),document.createTextNode(' of '),value(m.amount),document.createTextNode('.'));}
 function draw(stage){bar.replaceChildren();bar.style.setProperty('--d',String(m.d));bar.setAttribute('aria-label',m.amount+' divided into '+m.d+' shares, '+m.n+' highlighted'+(stage?' each share has value '+(m.mode==='decimal'?decimal(m.share):m.share.n+' over '+m.share.d):''));for(let i=0;i<m.d;i++){const seg=el('div','uf-segment'+(i<m.n?' chosen':''));seg.append(stage?out(m.share):document.createTextNode('?'));bar.append(seg);}caption.textContent=stage===2?'The highlighted shares give the required amount.':stage===1?'Multiply the value of one share by the numerator.':m.n+' equal shares are selected.';}
 function entry(node,label,change){node.replaceChildren();let e;if(m.mode==='fraction'){e=fractionEntry(label);node.append(e.box);}
 else{const f=el('input','ni-decimal');f.type='text';f.inputMode='decimal';f.maxLength=12;f.autocomplete='off';f.setAttribute('aria-label',label+' as decimal');node.append(f);e={fields:[f],read:()=>f.value};}
 for(const f of e.fields)f.addEventListener('input',()=>{for(const x of e.fields)x.removeAttribute('aria-invalid');change();});return e;}
 function clear2(){shareOK=false;step2.hidden=true;totalEntry.replaceChildren();totalField=null;result.replaceChildren();say(totalFeedback,'');}
 function load(){
  m=model(rounds[Number(round.value)]||rounds[0]);clear2();showPrompt(question,m.n);total.replaceChildren();total.append(document.createTextNode('Whole amount = '),value(m.amount));showPrompt(unitLabel,1);shareCalc.replaceChildren();shareCalc.append(value(m.amount),document.createTextNode(' ÷ '+m.d+' ='));draw(0);
  shareField=entry(shareEntry,'Unit share',()=>{clear2();draw(0);say(shareFeedback,'Check the unit share.');});say(shareFeedback,m.mode==='decimal'?'Enter an exact decimal.':'Enter a fraction in lowest terms.');
 }
 shareForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m)return;clear2();const g=grade(m,1,shareField.read());say(shareFeedback,g.message,g.status);draw(g.status==='correct'?1:0);if(g.status!=='correct'){for(const f of shareField.fields)f.setAttribute('aria-invalid','true');return;}for(const f of shareField.fields)f.removeAttribute('aria-invalid');
  shareOK=true;step2.hidden=false;showPrompt(target,m.n);totalCalc.replaceChildren();totalCalc.append(out(m.share),document.createTextNode(' × '+m.n+' ='));totalField=entry(totalEntry,'Selected amount',()=>{result.replaceChildren();draw(1);say(totalFeedback,'Check the selected amount.');});say(totalFeedback,m.mode==='decimal'?'Enter an exact decimal.':'Enter a fraction in lowest terms.');
 });
 totalForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!shareOK||!totalField)return;const g=grade(m,2,totalField.read());say(totalFeedback,g.message,g.status);result.replaceChildren();draw(g.status==='correct'?2:1);if(g.status==='correct'){for(const f of totalField.fields)f.removeAttribute('aria-invalid');result.append(frac(m.n,m.d),document.createTextNode(' of '),value(m.amount),document.createTextNode(' = '),out(m.answer));}else for(const f of totalField.fields)f.setAttribute('aria-invalid','true');});
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%rounds.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
