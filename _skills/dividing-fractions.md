---
layout: skill
title: Dividing Fractions
skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--dividing-fractions
objective: Divide by a non-zero fraction by multiplying by its reciprocal, then simplify the result.
hero:
  left: 2/3 ÷ 4/5
  right: 5/6
  caption: Keep the first fraction, multiply by the reciprocal of the second.
video_id: ''
video_title: Dividing fractions
video_plan:
- Interpret division as asking how many groups of a given size fit into an amount, including part of a group.
- Use aligned fraction bars for 3/4 ÷ 1/8, then 5/6 ÷ 1/2. Count how many divisor-sized groups fit; the second example includes a partial group.
- Explain the reciprocal of a non-zero fraction and why multiplying by it undoes multiplication by the original fraction. Show 2/3 ÷ 4/5 = 2/3 × 5/4.
- Model simplifying quotients and dividing a whole number by a fraction, or a fraction by a whole number.
- Address reversing the wrong fraction, multiplying without taking the reciprocal, and the misconception that division must make a number smaller. Division by zero is undefined.
examples:
- heading: Divide by a unit fraction
  prompt: Calculate 3/4 ÷ 1/8.
  steps:
  - The reciprocal of 1/8 is 8/1.
  - 'Keep the first fraction unchanged: 3/4 × 8/1 = 24/4.'
  - Divide 24 by 4.
  answer: '6'
  note: Six groups of size one eighth fit into three quarters.
- heading: Divide by a non-unit fraction
  prompt: Calculate 2/3 ÷ 4/5.
  steps:
  - The reciprocal of 4/5 is 5/4.
  - 'Multiply: 2/3 × 5/4 = 10/12.'
  - Simplify by dividing both parts by 2.
  answer: 5/6
  note: Only the divisor is replaced by its reciprocal.
- heading: Divide a whole number by a fraction
  prompt: Calculate 2 ÷ 3/4.
  steps:
  - Write 2 as 2/1.
  - The reciprocal of 3/4 is 4/3.
  - 'Multiply: 2/1 × 4/3 = 8/3.'
  answer: 8/3
  note: The quotient can be greater than the original amount.
- heading: Divide a fraction by a whole number
  prompt: Calculate 9/10 ÷ 3.
  steps:
  - Write 3 as 3/1. Its reciprocal is 1/3.
  - 'Multiply: 9/10 × 1/3 = 9/30.'
  - Simplify by dividing both parts by 3.
  answer: 3/10
  note: Dividing by a positive whole number greater than one gives a smaller positive result.
diagnostic:
- prompt: Which multiplication is equivalent to 3/5 ÷ 2/7?
  options:
  - text: 5/3 × 2/7
    correct: false
    feedback: Take the reciprocal of the divisor, not the dividend.
  - text: 3/5 × 2/7
    correct: false
    feedback: The divisor must be replaced by its reciprocal.
  - text: 3/5 × 7/2
    correct: true
    feedback: Correct. Change division to multiplication and take the reciprocal of the divisor.
  - text: 5/3 × 7/2
    correct: false
    feedback: Only take the reciprocal of the second fraction.
- prompt: What is 5/6 ÷ 1/2 in lowest terms?
  options:
  - text: 5/12
    correct: false
    feedback: This multiplies the original fractions instead of dividing.
  - text: 5/3
    correct: true
    feedback: Correct. 5/6 × 2/1 = 10/6 = 5/3.
  - text: 3/5
    correct: false
    feedback: This is the reciprocal of the correct quotient. Take the reciprocal of the divisor only.
  - text: 10/6
    correct: false
    feedback: The value is correct but it is not in lowest terms.
- prompt: Which statement is true?
  options:
  - text: Division always makes positive numbers smaller.
    correct: false
    feedback: Dividing a positive number by a positive fraction less than one makes the result larger.
  - text: The reciprocal of zero is zero.
    correct: false
    feedback: Zero has no reciprocal; division by zero is undefined.
  - text: The first fraction must be flipped.
    correct: false
    feedback: Only the divisor is replaced by its reciprocal.
  - text: Dividing by 1/4 is the same as multiplying by 4.
    correct: true
    feedback: Correct. The reciprocal of one quarter is four.
practice:
- heading: Use the reciprocal
  items:
  - prompt: Calculate 2/5 ÷ 1/3. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 6/5
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Multiply by the reciprocal of the divisor: 2/5 × 3/1 = 6/5.'
  - prompt: Calculate 3/7 ÷ 2/5. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 15/14
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Multiply by the reciprocal of the divisor: 3/7 × 5/2 = 15/14.'
  - prompt: Calculate 5/8 ÷ 3/4. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 5/6
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Multiply by the reciprocal of the divisor: 5/8 × 4/3 = 20/24. Simplify to 5/6.'
  - prompt: Calculate 4/9 ÷ 2/3. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Multiply by the reciprocal of the divisor: 4/9 × 3/2 = 12/18. Simplify to 2/3.'
- heading: Simplify or find a whole-number result
  items:
  - prompt: Calculate 3/4 ÷ 1/4. Give your answer as a whole number.
    answer_type: integer
    answer: '3'
    solution: 'Multiply by the reciprocal of the divisor: 3/4 × 4/1 = 12/4. This equals 3.'
  - prompt: Calculate 7/12 ÷ 7/8. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Multiply by the reciprocal of the divisor: 7/12 × 8/7 = 56/84. Simplify to 2/3.'
  - prompt: Calculate 6/5 ÷ 9/10. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 4/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Multiply by the reciprocal of the divisor: 6/5 × 10/9 = 60/45. Simplify to 4/3.'
  - prompt: Calculate 4/7 ÷ 4/7. Give your answer as a whole number.
    answer_type: integer
    answer: '1'
    solution: 'Multiply by the reciprocal of the divisor: 4/7 × 7/4 = 28/28. This equals 1.'
- heading: Apply in context
  items:
  - prompt: Calculate 4 ÷ 3/5. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 20/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Write 4 as 4/1. Multiply by the reciprocal of the divisor: 4/1 × 5/3 = 20/3.'
  - prompt: Calculate 7/8 ÷ 2. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 7/16
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Write 2 as 2/1. Multiply by the reciprocal of the divisor: 7/8 × 1/2 = 7/16.'
  - prompt: A ribbon is 5/6 m long. A full piece would be 1/3 m long. How many piece-lengths of ribbon are there, including any fractional piece? Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 5/2
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: Calculate 5/6 ÷ 1/3 = 5/6 × 3/1 = 15/6 = 5/2 piece-lengths.
  - prompt: Complete 3/4 ÷ ?/8 = 2. Find the missing numerator.
    answer_type: integer
    answer: '3'
    solution: Rewrite as 3/4 × 8/?. The numerator of the unsimplified product is 24 and the denominator is four times the missing number. For the quotient to equal 2, that denominator must be 12. So the numerator is 3.
challenge:
  prompt: Two proper fractions have denominators 6 and 8, respectively, and positive whole-number numerators. The first fraction divided by the second equals 4/3. The first fraction is 1/8 greater than the second. Find both original numerators and give the fractions in lowest terms.
  answer_type: multi_part
  parts:
  - label: First numerator with denominator 6
    answer_type: integer
    answer: '3'
  - label: Second numerator with denominator 8
    answer_type: integer
    answer: '3'
  - label: First fraction in lowest terms
    answer_type: fraction
    answer: 1/2
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  - label: Second fraction in lowest terms
    answer_type: fraction
    answer: 3/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  solution: |-
    Call the numerators a and b. On dividing, the unsimplified numerator is 8 × a and the denominator is 6 × b. Since the quotient is 4/3, 8 × a × 3 = 6 × b × 4, so a = b.
    Use twenty-fourths to find their difference. With the same numerator, the first fraction has 4 × a twenty-fourths and the second has 3 × a twenty-fourths. Their difference is a twenty-fourths.
    1/8 = 3/24, so both numerators are 3. The fractions are 3/6 = 1/2 and 3/8. Check: 1/2 ÷ 3/8 = 4/3 and 1/2 − 3/8 = 1/8.
related:
- kind: Prerequisite
  title: Multiplying Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--multiplying-fractions
  description: Multiply fractions accurately after taking a reciprocal.
- kind: Prerequisite
  title: Converting Mixed Numbers to Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-mixed-numbers-to-improper-fractions
  description: Write mixed numbers and whole numbers as single fractions.
- kind: Related skill
  title: Multiplying and Dividing Algebraic Fractions
  skill_id: skill-algebra--algebraic-notation-and-expressions--algebraic-fractions--multiplying-and-dividing-algebraic-fractions
  description: Apply the reciprocal method to rational expressions.
- kind: Next skill
  title: Calculating with Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--calculating-with-mixed-numbers
  description: Convert mixed numbers to improper fractions before calculating.
- kind: Related skill
  title: Fractions and Exact Calculator Outputs
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--fractions-and-exact-calculator-outputs
  description: Interpret exact fraction results on a calculator.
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

.fa-first{background:#137f78!important;color:white!important}.fa-second{background:#426ba4!important;color:white!important}
.fa-removed{background:repeating-linear-gradient(135deg,#fff2d5 0,#fff2d5 5px,#cf9851 5px,#cf9851 7px)!important;color:#654613!important}
.fa-blank{background:#e9f1f4!important}
.fa-models{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:12px;margin:10px 0}
.fa-model-card{padding:8px;background:#fff;border:1px solid #d3e0e4;border-radius:8px;min-width:0;overflow-x:auto}
.fa-whole-title{font-size:.83rem;font-weight:750;color:#23445e;margin:0 0 5px}
.fa-model-card .uf-bar{min-height:46px;min-width:calc(var(--d)*16px)}
.fa-legend{display:flex;gap:12px;flex-wrap:wrap;margin:7px 0;font-size:.83rem;color:#526877}
.fa-legend span i{display:inline-block;width:13px;height:13px;border-radius:3px;vertical-align:middle;margin-right:5px;border:1px solid #7893a4}
.fa-entry-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}
.fa-set{display:flex;flex-direction:column;gap:4px;background:#fff;border:1px solid #d3e0e4;border-radius:8px;padding:9px 11px;min-width:115px;align-items:center}
.fa-set .ni-fraction-entry{width:75px}
.fa-control-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(135px,100%),1fr));gap:9px}
.fa-control-grid .uf-field{background:#fff;padding:8px;border:1px solid #d3e0e4;border-radius:8px;min-width:0}
.fa-control-grid input[type=range]{width:100%;accent-color:#087c73}
.fa-control-grid select{width:100%}
.fa-equation{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:1.25rem;font-weight:750;color:#23445e;margin:.8rem 0}
.fa-final{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;color:#075d55;font-size:1.2rem;font-weight:750;min-height:1.5em}



.dv-scroll{overflow-x:auto;margin:10px 0;padding:5px 0}
.dv-model{min-width:calc(var(--parts)*11px + 72px)}
.dv-line{display:grid;grid-template-columns:62px 1fr;gap:7px;align-items:center;margin:10px 0}
.dv-label{text-align:center;font-size:.83rem;color:#23445e;font-weight:750;line-height:1.5}
.dv-label .mx-fraction{font-size:1.05rem;display:inline-grid}
.dv-bar{display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));height:42px;border:2px solid #244b62;border-radius:5px;overflow:hidden;box-sizing:border-box;background:#eff4f6}
.dv-cell{border-right:1px solid #91a7b2;min-width:0}.dv-cell:last-child{border-right:0}.dv-cell.dv-end{border-right:3px solid #244b62}
.dv-unit{background:#426ba4}.dv-group1{background:#137f78}.dv-group2{background:#b6ded7}.dv-remainder{background:repeating-linear-gradient(135deg,#fff1d1 0,#fff1d1 5px,#d4a252 5px,#d4a252 8px)}.dv-blank{background:#e9f1f4}
.dv-step-entry{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0}
.dv-step-entry .fa-equation{margin:0}
.dv-caption{text-align:center;color:#526877;font-size:.88rem}
</style>
<div class="knowledge-text">
<h3>Division asks how many groups fit</h3>
<p>When we divide by a fraction, we ask how many groups of that fraction's size fit into the first amount. The groups may include a fractional group.</p>
<div class="mx-model"><p>Calculate <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> ÷ <span class="mx-fraction" aria-label="1 over 8"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">8</span></span>.</p><div class="dv-scroll"><div class="dv-model" style="--parts:8"><div class="dv-line"><div class="dv-label">Divisor<div><span class="mx-fraction" aria-label="1 over 8"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">8</span></span></div></div><div class="dv-bar" role="img" aria-label="1 of 8 equal cells. Divisor-sized group: 1 cells."><div class="dv-cell dv-unit dv-end"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div></div></div><div class="dv-line"><div class="dv-label">Dividend<div><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></div></div><div class="dv-bar" role="img" aria-label="6 of 8 equal cells. 6 complete groups and 0 extra cells."><div class="dv-cell dv-group1 dv-end"></div><div class="dv-cell dv-group2 dv-end"></div><div class="dv-cell dv-group1 dv-end"></div><div class="dv-cell dv-group2 dv-end"></div><div class="dv-cell dv-group1 dv-end"></div><div class="dv-cell dv-group2 dv-end"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div></div></div></div></div><div class="fa-legend"><span><i class="dv-unit"></i>One divisor-sized group</span><span><i class="dv-group1"></i><i class="dv-group2"></i>Complete groups</span><span><i class="dv-remainder"></i>Part of a group</span><span><i class="dv-blank"></i>Unused portion of the whole</span></div><p class="dv-caption">Six groups, each one eighth of a whole, fit into three quarters.</p><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> ÷ <span class="mx-fraction" aria-label="1 over 8"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 6</p></div>
<div class="mx-model"><p>Calculate <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> ÷ <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span>. Each bar represents one whole. Divide both bars into sixths so that we can compare group sizes.</p><div class="dv-scroll"><div class="dv-model" style="--parts:6"><div class="dv-line"><div class="dv-label">Divisor<div><span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></div></div><div class="dv-bar" role="img" aria-label="3 of 6 equal cells. Divisor-sized group: 3 cells."><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit dv-end"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div></div></div><div class="dv-line"><div class="dv-label">Dividend<div><span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span></div></div><div class="dv-bar" role="img" aria-label="5 of 6 equal cells. 1 complete groups and 2 extra cells."><div class="dv-cell dv-group1"></div><div class="dv-cell dv-group1"></div><div class="dv-cell dv-group1 dv-end"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-blank"></div></div></div></div></div><div class="fa-legend"><span><i class="dv-unit"></i>One divisor-sized group</span><span><i class="dv-group1"></i><i class="dv-group2"></i>Complete groups</span><span><i class="dv-remainder"></i>Part of a group</span><span><i class="dv-blank"></i>Unused portion of the whole</span></div><p>There is one complete group of three cells and two more cells. The two remaining cells are two thirds of a divisor-sized group, not two thirds of the whole.</p><p class="mx-equation"><span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> ÷ <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> × <span class="mx-fraction" aria-label="2 over 1"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">1</span></span> = <span class="mx-fraction" aria-label="10 over 6"><span class="mx-top" aria-hidden="true">10</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="5 over 3"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">3</span></span></p></div>
<h3>Multiply by the reciprocal</h3>
<p>The reciprocal of a non-zero number is the number we multiply by to make 1. For example, <span class="mx-fraction" aria-label="4 over 5"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">5</span></span> × <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span> = 1. To divide by <span class="mx-fraction" aria-label="4 over 5"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">5</span></span>, multiply by <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span> instead.</p>
<ol><li>Keep the first fraction unchanged.</li><li>Change division to multiplication.</li><li>Swap the numerator and denominator of the second fraction.</li><li>Multiply and simplify.</li></ol>
<div class="mx-model"><p>Calculate <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> ÷ <span class="mx-fraction" aria-label="4 over 5"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">5</span></span>.</p><p class="mx-equation"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> ÷ <span class="mx-fraction" aria-label="4 over 5"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">5</span></span> = <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> × <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="10 over 12"><span class="mx-top" aria-hidden="true">10</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span></p><p>Why does the method work? If we write both fractions in fifteenths, they are <span class="mx-fraction" aria-label="10 over 15"><span class="mx-top" aria-hidden="true">10</span><span class="mx-bottom" aria-hidden="true">15</span></span> and <span class="mx-fraction" aria-label="12 over 15"><span class="mx-top" aria-hidden="true">12</span><span class="mx-bottom" aria-hidden="true">15</span></span>. We are asking how many groups of 12 equal cells fit into 10 equal cells. The answer is <span class="mx-fraction" aria-label="10 over 12"><span class="mx-top" aria-hidden="true">10</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span>. Taking the reciprocal gives the same result without needing a common denominator.</p><div class="dv-scroll"><div class="dv-model" style="--parts:15"><div class="dv-line"><div class="dv-label">Divisor<div><span class="mx-fraction" aria-label="4 over 5"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">5</span></span></div></div><div class="dv-bar" role="img" aria-label="12 of 15 equal cells. Divisor-sized group: 12 cells."><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit"></div><div class="dv-cell dv-unit dv-end"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div></div></div><div class="dv-line"><div class="dv-label">Dividend<div><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></div></div><div class="dv-bar" role="img" aria-label="10 of 15 equal cells. 0 complete groups and 10 extra cells."><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-remainder"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div><div class="dv-cell dv-blank"></div></div></div></div></div><div class="fa-legend"><span><i class="dv-unit"></i>One divisor-sized group</span><span><i class="dv-group1"></i><i class="dv-group2"></i>Complete groups</span><span><i class="dv-remainder"></i>Part of a group</span><span><i class="dv-blank"></i>Unused portion of the whole</span></div></div>
<h3>Whole numbers and zero</h3>
<p>Write a whole number over 1 before calculating: 3 ÷ <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> = <span class="mx-fraction" aria-label="3 over 1"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">1</span></span> × <span class="mx-fraction" aria-label="5 over 2"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="15 over 2"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">2</span></span>. To divide by a whole number, multiply by its reciprocal: <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> ÷ 2 = <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> × <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span>. Division by zero is undefined, because zero does not have a reciprocal.</p>
<h3>Explore dividing fractions</h3>
<p>Choose a dividend between zero and one and a positive divisor up to one. The aligned bars compare the dividend with the divisor. Find the reciprocal, multiply, then simplify the quotient.</p>
<div class="uf-explorer" id="dv-explorer">
<div class="fa-control-grid"><label class="uf-field" for="dv-d">Dividend denominator<select id="dv-d"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6" selected>6</option><option value="7">7</option><option value="8">8</option></select></label><label class="uf-field" for="dv-a">Dividend numerator <output id="dv-aout" for="dv-a">5</output><input id="dv-a" type="range" min="0" max="6" step="1" value="5"></label><label class="uf-field" for="dv-e">Divisor denominator<select id="dv-e"><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></label><label class="uf-field" for="dv-b">Divisor numerator <output id="dv-bout" for="dv-b">1</output><input id="dv-b" type="range" min="1" max="2" step="1" value="1"></label></div>
<div class="uf-panel"><div id="dv-model"></div><div class="fa-legend"><span><i class="dv-unit"></i>One divisor-sized group</span><span><i class="dv-group1"></i><i class="dv-group2"></i>Complete groups</span><span><i class="dv-remainder"></i>Part of a group</span><span><i class="dv-blank"></i>Unused portion of the whole</span></div><p class="dv-caption" id="dv-caption"></p><p class="fa-equation" id="dv-equation"></p>
<div class="uf-step"><h4>1. Find the reciprocal of the divisor</h4><form id="dv-recip-form" novalidate><div class="dv-step-entry"><span class="fa-equation" id="dv-recip-label"></span><div id="dv-recip-entry"></div><button class="uf-btn" type="submit">Check reciprocal</button></div></form><p class="uf-feedback" id="dv-recip-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="dv-step2" hidden><h4>2. Multiply</h4><p>Keep the first fraction, multiply by the reciprocal and write the result before simplifying.</p><form id="dv-raw-form" novalidate><div class="dv-step-entry"><span class="fa-equation" id="dv-multiply"></span><div id="dv-raw-entry"></div><button class="uf-btn" type="submit">Check product</button></div></form><p id="dv-raw-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="dv-step3" hidden><h4>3. Simplify the quotient</h4><p class="uf-heading" id="dv-simplify-label"></p><form id="dv-simple-form" novalidate><div class="fa-entry-row"><div id="dv-simple-entry"></div><button class="uf-btn" type="submit">Check simplest form</button></div></form><p id="dv-simple-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div><div class="fa-final" id="dv-result" aria-live="polite"></div></div>
<button class="uf-btn secondary" type="button" id="dv-reset">Reset activity</button><noscript><p>The interactive activity requires JavaScript. Use the static models instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> multiplying the original fractions or taking the reciprocal of the wrong fraction. For example, <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> ÷ <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> ≠ <span class="mx-fraction" aria-label="1 over 8"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">8</span></span>. Instead, <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> × <span class="mx-fraction" aria-label="4 over 1"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">1</span></span> = 2.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplying fractions and writing whole numbers as fractions with denominator 1. To divide mixed numbers, first convert them to improper fractions.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function quotient(a,d,b,e){
 if(![a,d,b,e].every(Number.isSafeInteger)||d<2||d>8||e<2||e>8||a<0||a>d||b<1||b>e)throw Error('Choose a dividend from zero to one and a positive divisor up to one.');
 const n=a*e,k=d*b,g=gcd(n,k),l=d/gcd(d,e)*e,A=a*l/d,B=b*l/e;
 return {a,d,b,e,n,k,sn:n/g,sd:k/g,l,A,B,full:Math.floor(A/B),rem:A%B};
}
function read(v){v=String(v).trim();return /^\d{1,5}$/.test(v)?Number(v):null;}
function bridgeValue(n,d){return read(n)!==null&&read(d)!==null?String(n).trim()+'/'+String(d).trim():'';}
function parse(s){const m=String(s).match(/^(\d{1,5})\/(\d{1,5})$/);return m&&Number(m[2])>0?{n:Number(m[1]),d:Number(m[2])}:null;}

function gradeReciprocal(m,s){
 const v=parse(s);
 if(!v)return {status:'retry',message:'Enter a numerator and a positive denominator.'};
 if(v.n===m.e&&v.d===m.b)return {status:'correct',message:'Correct. Swap the numerator and denominator of the divisor.'};
 if(v.n*m.b===v.d*m.e)return {status:'form',message:'That is equivalent. For this step, swap the original numerator and denominator without simplifying.'};
 return {status:'retry',message:'Keep the dividend unchanged. Swap the numerator and denominator of the divisor.'};
}
function gradeRaw(m,s){
 const v=parse(s);
 if(!v)return {status:'retry',message:'Enter a numerator and a positive denominator.'};
 if(v.n===m.n&&v.d===m.k)return {status:'correct',message:'Correct. Multiply the numerators and multiply the denominators.'};
 if(v.n*m.k===v.d*m.n)return {status:'form',message:'That is equivalent. First write the product before simplifying.'};
 return {status:'retry',message:'Multiply the original numerator by the reciprocal numerator, and the original denominator by the reciprocal denominator.'};
}
function gradeSimple(m,s){
 if(m.sd===1){const v=read(s);return v===m.sn?{status:'correct',message:'Correct. The quotient is a whole number.'}:{status:'retry',message:'Divide the numerator by the denominator to find the whole number.'};}
 const v=parse(s);if(!v)return {status:'retry',message:'Enter a numerator and positive denominator.'};
 if(v.n===m.sn&&v.d===m.sd)return {status:'correct',message:'Correct. The quotient is in lowest terms.'};
 if(v.n*m.k===v.d*m.n)return {status:'form',message:'The value is correct, but the fraction can be simplified further.'};
 return {status:'retry',message:'Divide the numerator and denominator by the same common factor.'};
}

function cells(m){
 return [Array.from({length:m.l},(_,i)=>({type:i<m.B?'unit':'blank',end:i===m.B-1})),
 Array.from({length:m.l},(_,i)=>({type:i<m.full*m.B?(Math.floor(i/m.B)%2===0?'group1':'group2'):i<m.A?'remainder':'blank',end:i<m.A&&(i+1)%m.B===0}))];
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
if(typeof module==='object'&&module.exports)module.exports={quotient,gradeReciprocal,gradeRaw,gradeSimple,cells,bridgeValue,tokens};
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


 const panel=document.getElementById('dv-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#dv-'+id),d=get('d'),e=get('e'),a=get('a'),b=get('b'),aout=get('aout'),bout=get('bout'),model=get('model'),caption=get('caption'),equation=get('equation'),recipForm=get('recip-form'),recipEntry=get('recip-entry'),recipLabel=get('recip-label'),recipFeedback=get('recip-feedback'),step2=get('step2'),multiply=get('multiply'),rawForm=get('raw-form'),rawEntry=get('raw-entry'),rawFeedback=get('raw-feedback'),step3=get('step3'),simpleForm=get('simple-form'),simpleEntry=get('simple-entry'),simpleFeedback=get('simple-feedback'),simplifyLabel=get('simplify-label'),result=get('result'),reset=get('reset');
 let m=null,recipOK=false,rawOK=false,recipField=null,rawField=null,simpleField=null;
 function say(node,msg,status=''){node.textContent=msg;node.dataset.outcome=status==='form'?'retry':status;}
 function draw(){
  model.replaceChildren();const scroll=el('div','dv-scroll'),area=el('div','dv-model');area.style.setProperty('--parts',m.l);
  cells(m).forEach((row,i)=>{
   const line=el('div','dv-line'),label=el('div','dv-label',i===0?'Divisor':'Dividend'),f=el('div'),bar=el('div','dv-bar');
   f.append(i===0?frac(m.b,m.e):frac(m.a,m.d));label.append(f);
   bar.setAttribute('role','img');bar.setAttribute('aria-label',i===0?m.B+' selected cells of '+m.l+', forming one divisor-sized group.':m.A+' selected cells of '+m.l+'. '+m.full+' complete groups and '+m.rem+' extra cells.');
   for(const c of row)bar.append(el('div','dv-cell dv-'+c.type+(c.end?' dv-end':'')));
   line.append(label,bar);area.append(line);
  });scroll.append(area);model.append(scroll);caption.textContent='Each bar is divided into '+m.l+' equal cells. Each divisor-sized group contains '+m.B+' cell'+(m.B===1?'':'s')+'.';
  equation.replaceChildren();equation.append(frac(m.a,m.d),document.createTextNode(' ÷ '),frac(m.b,m.e));recipLabel.replaceChildren();recipLabel.append(document.createTextNode('Reciprocal of '),frac(m.b,m.e),document.createTextNode(' ='));
 }
 function clearSimple(){rawOK=false;step3.hidden=true;simpleEntry.replaceChildren();simpleField=null;result.replaceChildren();say(simpleFeedback,'');}
 function clearRaw(){recipOK=false;step2.hidden=true;rawEntry.replaceChildren();multiply.replaceChildren();rawField=null;say(rawFeedback,'');clearSimple();}
 function addEntry(container,label,onChange){
  container.replaceChildren();const f=fractionEntry(label);container.append(f.box);for(const x of f.fields)x.addEventListener('input',()=>{for(const el of f.fields)el.removeAttribute('aria-invalid');onChange();});return f;
 }
 function load(){
  clearRaw();a.max=d.value;b.max=e.value;a.value=String(Math.min(Number(a.value),Number(d.value)));b.value=String(Math.max(1,Math.min(Number(b.value),Number(e.value))));aout.textContent=a.value;bout.textContent=b.value;
  m=quotient(Number(a.value),Number(d.value),Number(b.value),Number(e.value));draw();
  recipField=addEntry(recipEntry,'Reciprocal of divisor',()=>{clearRaw();say(recipFeedback,'Check the reciprocal.');});say(recipFeedback,'Swap the numerator and denominator of the second fraction. Do not simplify yet.');
 }
 function final(){
  result.replaceChildren();result.append(frac(m.a,m.d),document.createTextNode(' ÷ '),frac(m.b,m.e),document.createTextNode(' = '),frac(m.a,m.d),document.createTextNode(' × '),frac(m.e,m.b),document.createTextNode(' = '),frac(m.n,m.k));
  if(m.sd===1)result.append(document.createTextNode(' = '+m.sn));
  else if(m.sd!==m.k)result.append(document.createTextNode(' = '),frac(m.sn,m.sd));
 }
 recipForm.addEventListener('submit',ev=>{ev.preventDefault();clearRaw();const g=gradeReciprocal(m,recipField.read());say(recipFeedback,g.message,g.status);
  if(g.status==='correct'){for(const f of recipField.fields)f.removeAttribute('aria-invalid');recipOK=true;step2.hidden=false;multiply.append(frac(m.a,m.d),document.createTextNode(' × '),frac(m.e,m.b),document.createTextNode(' ='));rawField=addEntry(rawEntry,'Product before simplification',()=>{clearSimple();say(rawFeedback,'Check the product.');});say(rawFeedback,'Multiply across the numerator and denominator.');}
  else for(const f of recipField.fields)f.setAttribute('aria-invalid','true');
 });
 rawForm.addEventListener('submit',ev=>{ev.preventDefault();if(!recipOK||!rawField)return;clearSimple();const g=gradeRaw(m,rawField.read());say(rawFeedback,g.message,g.status);
  if(g.status!=='correct'){for(const f of rawField.fields)f.setAttribute('aria-invalid','true');return;}
  for(const f of rawField.fields)f.removeAttribute('aria-invalid');rawOK=true;
  if(m.k===m.sd){say(rawFeedback,g.message+' It is already in lowest terms.','correct');final();return;}
  step3.hidden=false;simplifyLabel.replaceChildren();simplifyLabel.append(document.createTextNode('Simplify '),frac(m.n,m.k),document.createTextNode(m.sd===1?' to a whole number.':' to lowest terms.'));
  if(m.sd===1){const input=el('input','ni-decimal');input.type='text';input.inputMode='numeric';input.maxLength=5;input.setAttribute('aria-label','Quotient as a whole number');simpleEntry.append(input);simpleField={fields:[input],read:()=>input.value};input.addEventListener('input',()=>{result.replaceChildren();input.removeAttribute('aria-invalid');say(simpleFeedback,'Check the whole number.');});}
  else simpleField=addEntry(simpleEntry,'Quotient in lowest terms',()=>{result.replaceChildren();say(simpleFeedback,'Check the simplest form.');});
  say(simpleFeedback,m.sd===1?'Divide the numerator by the denominator.':'Divide both parts by the same common factor.');
 });
 simpleForm.addEventListener('submit',ev=>{ev.preventDefault();if(!rawOK||!simpleField)return;const g=gradeSimple(m,simpleField.read());say(simpleFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct'){for(const f of simpleField.fields)f.removeAttribute('aria-invalid');final();}else for(const f of simpleField.fields)f.setAttribute('aria-invalid','true');});
 for(const x of [a,b])x.addEventListener('input',load);for(const x of [d,e])x.addEventListener('change',load);
 reset.addEventListener('click',()=>{d.value='6';e.value='2';a.max='6';b.max='2';a.value='5';b.value='1';load();});load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
