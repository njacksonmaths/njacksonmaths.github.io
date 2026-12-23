---
layout: skill
title: Adding and Subtracting Fractions with Common Denominators
skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-common-denominators
objective: Add or subtract fractions with the same denominator by combining or subtracting their numerators, retaining the denominator and simplifying when needed.
hero:
  left: 2/7 + 3/7
  right: 5/7
  caption: Add the number of sevenths; each part remains one seventh.
video_id: ''
video_title: Adding and subtracting fractions with common denominators
video_plan:
- Recall that a common denominator means fractions count equal-sized parts. Use two coloured groups of sevenths to model 2/7 + 3/7 = 5/7.
- For subtraction, start with the first fraction and remove the number of equal-sized parts in the second fraction. Model 5/8 − 2/8 = 3/8.
- 'State the rule: add or subtract numerators, retain the common denominator. Do not add or subtract denominators.'
- Model simplifying an answer, including sums that make one whole or an improper fraction and differences equal to zero.
- Apply the method to missing numerators and contextual questions. Explain that fractions with different denominators must first be rewritten to count equal-sized parts.
examples:
- heading: Add fractions with a common denominator
  prompt: Calculate 2/7 + 3/7.
  steps:
  - Both fractions count sevenths.
  - 'Add the numerators: 2 + 3 = 5.'
  - Retain denominator 7.
  answer: 2/7 + 3/7 = 5/7
  note: Five equal-sized sevenths, not five fourteenths.
- heading: Subtract fractions with a common denominator
  prompt: Calculate 7/9 − 2/9.
  steps:
  - Both fractions count ninths.
  - 'Subtract the numerators: 7 − 2 = 5.'
  - Retain denominator 9.
  answer: 7/9 − 2/9 = 5/9
  note: Only the number of equal parts changes; the size of the parts does not.
- heading: Simplify the result
  prompt: Calculate 3/8 + 1/8. Give the result in lowest terms.
  steps:
  - 'Add the numerators: 3 + 1 = 4.'
  - Retain denominator 8, giving 4/8.
  - Divide the numerator and denominator by 4 to simplify.
  answer: 3/8 + 1/8 = 1/2
  note: Keep the common denominator for the calculation; simplify afterwards.
- heading: Add fractions that exceed one whole
  prompt: Calculate 5/6 + 4/6. Give the answer as an improper fraction in lowest terms.
  steps:
  - 'Add the numerators: 5 + 4 = 9.'
  - 'Retain denominator 6: 9/6.'
  - Divide both by 3, giving 3/2.
  answer: 5/6 + 4/6 = 3/2
  note: The sum is greater than 1. An improper fraction is valid; it also equals 1 1/2.
diagnostic:
- prompt: What is 2/5 + 1/5?
  options:
  - text: 3/10
    correct: false
    feedback: The denominators have been added, changing the size of the parts.
  - text: 3/5
    correct: true
    feedback: Correct. Two fifths plus one fifth equals three fifths.
  - text: 2/5
    correct: false
    feedback: The numerator should increase when one more fifth is added.
  - text: 1/5
    correct: false
    feedback: This subtracts instead of adding.
- prompt: What is 7/8 − 3/8?
  options:
  - text: 4/0
    correct: false
    feedback: The denominator represents the size of the equal parts. It must not be subtracted.
  - text: 10/8
    correct: false
    feedback: This adds the numerators instead of subtracting.
  - text: 4/8
    correct: true
    feedback: Correct. Seven eighths minus three eighths gives four eighths, which also simplifies to 1/2.
  - text: 3/8
    correct: false
    feedback: This is the amount removed, not the amount left.
- prompt: Which is the simplest form of 3/10 + 5/10?
  options:
  - text: 8/10
    correct: false
    feedback: This is the correct value, but the result can be simplified.
  - text: 8/20
    correct: false
    feedback: Do not add the denominators.
  - text: 2/5
    correct: false
    feedback: Eight tenths simplify to four fifths, not two fifths.
  - text: 4/5
    correct: true
    feedback: Correct. Add the numerators to get 8/10, then divide both parts by 2.
practice:
- heading: Add fractions with common denominators
  items:
  - prompt: Calculate 1/7 + 3/7. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 4/7
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'The denominators are both 7. Calculate 1 + 3 = 4 and retain denominator 7: 4/7.'
  - prompt: Calculate 3/12 + 5/12. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'The denominators are both 12. Calculate 3 + 5 = 8 and retain denominator 12: 8/12. Simplify to 2/3.'
  - prompt: Calculate 4/9 + 2/9. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'The denominators are both 9. Calculate 4 + 2 = 6 and retain denominator 9: 6/9. Simplify to 2/3.'
  - prompt: Calculate 7/8 + 4/8. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 11/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'The denominators are both 8. Calculate 7 + 4 = 11 and retain denominator 8: 11/8.'
- heading: Subtract fractions with common denominators
  items:
  - prompt: Calculate 6/7 − 2/7. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 4/7
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'The denominators are both 7. Calculate 6 − 2 = 4 and retain denominator 7: 4/7.'
  - prompt: Calculate 11/12 − 5/12. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/2
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'The denominators are both 12. Calculate 11 − 5 = 6 and retain denominator 12: 6/12. Simplify to 1/2.'
  - prompt: Calculate 9/10 − 9/10. Give your answer as a whole number.
    answer_type: integer
    answer: '0'
    solution: 'The denominators are both 10. Calculate 9 − 9 = 0 and retain denominator 10: 0/10. This equals 0.'
  - prompt: Calculate 13/8 − 5/8. Give your answer as a whole number.
    answer_type: integer
    answer: '1'
    solution: 'The denominators are both 8. Calculate 13 − 5 = 8 and retain denominator 8: 8/8. This equals 1.'
- heading: Apply addition and subtraction in context
  items:
  - prompt: Maya drinks 3/10 of a bottle in the morning and 4/10 in the afternoon. What fraction of the bottle has she drunk in total? Give the answer in lowest terms.
    answer_type: fraction
    answer: 7/10
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 3/10 + 4/10 = 7/10. Seven tenths is in lowest terms.
  - prompt: Eight ninths of a wall is painted. Three ninths of the whole wall is painted blue and the rest of the painted area is white. What fraction of the whole wall is painted white? Give the answer in lowest terms.
    answer_type: fraction
    answer: 5/9
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Subtract the blue portion from the total painted portion: 8/9 − 3/9 = 5/9.'
  - prompt: Complete 3/11 + ?/11 = 8/11. Find the missing numerator.
    answer_type: integer
    answer: '5'
    solution: The denominators match. Solve 3 + ? = 8, so the missing numerator is 5.
  - prompt: A length of ribbon is 15/12 m. A piece of length 5/12 m is cut off. What length remains? Give your answer as a fraction of a metre in lowest terms.
    answer_type: fraction
    answer: 5/6
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 15/12 − 5/12 = 10/12. Simplify by dividing the numerator and denominator by 2 to give 5/6 m.
challenge:
  prompt: Two proper fractions have denominator 12 and positive whole-number numerators. Their sum is 11/12. The greater fraction is exactly 1/4 more than the smaller fraction. Find their original numerators and then write both fractions in lowest terms.
  answer_type: multi_part
  parts:
  - label: Greater numerator with denominator 12
    answer_type: integer
    answer: '7'
  - label: Smaller numerator with denominator 12
    answer_type: integer
    answer: '4'
  - label: Greater fraction in lowest terms
    answer_type: fraction
    answer: 7/12
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  - label: Smaller fraction in lowest terms
    answer_type: fraction
    answer: 1/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  solution: |-
    Rewrite the difference using the common denominator: 1/4 = 3/12.
    The numerators add to 11 and differ by 3. The positive whole-number pairs that add to 11 are 10 and 1, 9 and 2, 8 and 3, 7 and 4, and 6 and 5.
    Only 7 and 4 differ by 3. The fractions are 7/12 and 4/12. The greater fraction is already in lowest terms; the smaller fraction simplifies to 1/3.
related:
- kind: Prerequisite
  title: Comparing Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-common-denominators
  description: Recognise fractions that count equal-sized parts.
- kind: Prerequisite
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Add and subtract whole-number numerators accurately.
- kind: Related skill
  title: Multiplying Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--multiplying-fractions
  description: Learn a different operation on fractions.
- kind: Related skill
  title: Dividing Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--dividing-fractions
  description: Use reciprocals to divide fractional values.
- kind: Next skill
  title: Adding and Subtracting Fractions with Different Denominators
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-different-denominators
  description: Create a common denominator before adding or subtracting.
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
</style>
<div class="knowledge-text">
<h3>Combining equal-sized parts</h3>
<p>When fractions have a common denominator, each fraction describes parts of the same size. To add fractions, combine the numbers of parts. The denominator remains the same because the size of each part has not changed.</p>
<div class="mx-model"><p>Add <span class="mx-fraction" aria-label="2 over 7"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">7</span></span> and <span class="mx-fraction" aria-label="3 over 7"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">7</span></span>. The first colour represents two sevenths and the second represents three sevenths.</p><div class="fa-legend"><span><i class="fa-first"></i>First fraction</span><span><i class="fa-second"></i>Second fraction</span><span><i class="fa-blank"></i>Unfilled parts</span></div><div class="fa-models"><div class="fa-model-card"><p class="fa-whole-title">Whole 1</p><div class="uf-bar" style="--d:7" role="img" aria-label="first or remaining part, first or remaining part, added part, added part, added part, unfilled part, unfilled part"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="2 over 7"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">7</span></span> + <span class="mx-fraction" aria-label="3 over 7"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">7</span></span> = <span class="mx-fraction" aria-label="5 over 7"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">7</span></span></p><p>Two sevenths plus three sevenths equals five sevenths. We add the numerators, not the denominators.</p></div>
<h3>Subtracting equal-sized parts</h3>
<p>When subtracting fractions with a common denominator, remove the number of equal-sized parts represented by the second numerator. The size of the parts does not change.</p>
<div class="mx-model"><p>Calculate <span class="mx-fraction" aria-label="5 over 8"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">8</span></span> − <span class="mx-fraction" aria-label="2 over 8"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">8</span></span>. Start with five eighths and remove two eighths.</p><div class="fa-legend"><span><i class="fa-first"></i>Parts remaining</span><span><i class="fa-removed"></i>Parts removed</span><span><i class="fa-blank"></i>Unfilled parts</span></div><div class="fa-models"><div class="fa-model-card"><p class="fa-whole-title">Whole 1</p><div class="uf-bar" style="--d:8" role="img" aria-label="first or remaining part, first or remaining part, first or remaining part, removed part, removed part, unfilled part, unfilled part, unfilled part"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-removed"></div><div class="uf-segment fa-removed"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="5 over 8"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">8</span></span> − <span class="mx-fraction" aria-label="2 over 8"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">8</span></span> = <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></p><p>Three eighths remain. The denominator is still eight.</p></div>
<h3>Simplify after calculating</h3>
<ol><li>Check that the denominators are the same.</li><li>Add or subtract the numerators, keeping the denominator unchanged.</li><li>Simplify the resulting fraction to lowest terms when possible.</li></ol>
<div class="mx-model"><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> + <span class="mx-fraction" aria-label="1 over 8"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">8</span></span> = <span class="mx-fraction" aria-label="4 over 8"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">8</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="7 over 10"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">10</span></span> − <span class="mx-fraction" aria-label="3 over 10"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">10</span></span> = <span class="mx-fraction" aria-label="4 over 10"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">10</span></span> = <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span></p><p>A result may be zero, a whole number or an improper fraction. All are valid results.</p><p class="mx-equation"><span class="mx-fraction" aria-label="4 over 7"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">7</span></span> − <span class="mx-fraction" aria-label="4 over 7"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">7</span></span> = <span class="mx-fraction" aria-label="0 over 7"><span class="mx-top" aria-hidden="true">0</span><span class="mx-bottom" aria-hidden="true">7</span></span> = 0</p><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> + <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> = <span class="mx-fraction" aria-label="5 over 5"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">5</span></span> = 1</p></div>
<h3>Adding beyond one whole</h3>
<div class="mx-model"><p>Calculate <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> + <span class="mx-fraction" aria-label="4 over 6"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">6</span></span>. When the number of parts exceeds the denominator, extend the model to another whole.</p><div class="fa-legend"><span><i class="fa-first"></i>First fraction</span><span><i class="fa-second"></i>Second fraction</span><span><i class="fa-blank"></i>Unfilled parts</span></div><div class="fa-models"><div class="fa-model-card"><p class="fa-whole-title">Whole 1</p><div class="uf-bar" style="--d:6" role="img" aria-label="first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, added part"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-second"></div></div></div><div class="fa-model-card"><p class="fa-whole-title">Whole 2</p><div class="uf-bar" style="--d:6" role="img" aria-label="added part, added part, added part, unfilled part, unfilled part, unfilled part"><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> + <span class="mx-fraction" aria-label="4 over 6"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="9 over 6"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span></p><p>The answer exceeds one because nine sixths contain more than six sixths. You may leave the result as an improper fraction unless a mixed number is requested.</p></div>
<h3>Explore adding and subtracting fractions</h3>
<p>Choose a shared denominator, two numerators and an operation. The model shows the equal-sized parts being combined or removed. First enter the result using the original denominator. Then simplify if needed. For subtraction, this activity uses non-negative results.</p>
<div class="uf-explorer" id="fa-explorer">
<div class="fa-control-grid">
<label class="uf-field" for="fa-op">Operation<select id="fa-op"><option value="+">Add</option><option value="-">Subtract</option></select></label>
<label class="uf-field" for="fa-den">Shared denominator<select id="fa-den"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8" selected>8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></label>
<label class="uf-field" for="fa-a">First numerator <output id="fa-aout" for="fa-a">3</output><input id="fa-a" type="range" min="0" max="8" step="1" value="3"></label>
<label class="uf-field" for="fa-b">Second numerator <output id="fa-bout" for="fa-b">1</output><input id="fa-b" type="range" min="0" max="8" step="1" value="1"></label>
</div>
<div class="uf-panel"><div id="fa-legend" class="fa-legend"></div><div id="fa-models" class="fa-models"></div><p id="fa-intro" class="uf-feedback" role="status" aria-live="polite"></p>
<div class="uf-step" id="fa-step1" hidden><h4>1. Calculate using the common denominator</h4><form id="fa-raw-form" novalidate><div class="fa-entry-row"><span class="fa-equation" id="fa-equation"></span><div id="fa-raw-entry"></div><button class="uf-btn" type="submit">Check calculation</button></div></form><p class="uf-feedback" id="fa-raw-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="fa-step2" hidden><h4>2. Simplify the result</h4><p class="uf-heading" id="fa-simplify-label"></p><form id="fa-simple-form" novalidate><div class="fa-entry-row"><div id="fa-simple-entry"></div><button class="uf-btn" type="submit">Check simplest form</button></div></form><p class="uf-feedback" id="fa-simple-feedback" role="status" aria-live="polite"></p></div>
<div id="fa-result" class="fa-final" aria-live="polite"></div></div><button type="button" id="fa-reset" class="uf-btn secondary">Reset activity</button>
<noscript><p>The interactive activity requires JavaScript. Use the static fraction models instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> adding or subtracting the denominators. For example, <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> + <span class="mx-fraction" aria-label="1 over 5"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">5</span></span> ≠ <span class="mx-fraction" aria-label="3 over 10"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">10</span></span>. Each part remains one fifth, so the result is <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span>.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall common denominators, improper fractions and simplifying fractions to lowest terms.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function operation(a,b,d,op){
 if(![a,b,d].every(Number.isSafeInteger)||d<2||d>12||a<0||a>d||b<0||b>d||!['+','-'].includes(op)||op==='-'&&b>a)throw Error('Use a non-negative result and numerators from zero to the shared denominator.');
 const r=op==='+'?a+b:a-b,g=gcd(r,d);
 return {a,b,d,op,r,n:r/g,s:d/g};
}
function bridgeValue(n,d){return /^\d{1,5}$/.test(String(n).trim())&&/^\d{1,5}$/.test(String(d).trim())?String(n).trim()+'/'+String(d).trim():'';}
function parse(s){const m=String(s).match(/^(\d{1,5})\/(\d{1,5})$/);return m&&Number(m[2])>0?{n:Number(m[1]),d:Number(m[2])}:null;}
function gradeRaw(m,s){
 const v=parse(s);if(!v)return {status:'retry',message:'Enter a numerator and a positive denominator.'};
 if(v.n===m.r&&v.d===m.d)return {status:'correct',message:'Correct. '+(m.op==='+'?'Add':'Subtract')+' the numerators and keep the common denominator.'};
 if(v.n*m.d===v.d*m.r)return {status:'form',message:'The value is equivalent. First write the answer with the original common denominator.'};
 if(v.d!==m.d)return {status:'retry',message:'The denominator gives the number of equal parts in a whole. Keep it unchanged while adding or subtracting.'};
 return {status:'retry',message:'Calculate '+m.a+' '+(m.op==='+'?'+':'−')+' '+m.b+' for the new numerator.'};
}
function gradeSimplified(m,s){
 const v=parse(s);if(!v)return {status:'retry',message:'Enter both parts of the fraction, with a positive denominator.'};
 if(v.n===m.n&&v.d===m.s)return {status:'correct',message:'Correct. You divided the numerator and denominator by the same common factor.'};
 if(v.n*m.d===v.d*m.r)return {status:'form',message:'The value is correct, but simplify the numerator and denominator to their lowest terms.'};
 return {status:'retry',message:'Simplify without changing the value. Divide the numerator and denominator by the same factor.'};
}
function cells(m){
 const count=m.op==='+'?Math.max(1,Math.ceil(m.r/m.d)):1;
 return Array.from({length:count},(_,w)=>Array.from({length:m.d},(_,j)=>{const i=w*m.d+j;return m.op==='+'?(i<m.a?'first':i<m.r?'second':'blank'):(i<m.r?'first':i<m.a?'removed':'blank');}));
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
if(typeof module==='object'&&module.exports)module.exports={operation,gradeRaw,gradeSimplified,cells,bridgeValue,tokens};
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
 const panel=document.getElementById('fa-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#fa-'+id),op=get('op'),den=get('den'),a=get('a'),b=get('b'),aout=get('aout'),bout=get('bout'),models=get('models'),legend=get('legend'),equation=get('equation'),intro=get('intro'),step1=get('step1'),rawForm=get('raw-form'),rawEntry=get('raw-entry'),rawFeedback=get('raw-feedback'),step2=get('step2'),simplifyLabel=get('simplify-label'),simpleForm=get('simple-form'),simpleEntry=get('simple-entry'),simpleFeedback=get('simple-feedback'),result=get('result'),reset=get('reset');
 let m=null,rawField=null,simpleField=null,rawOK=false;
 function say(e,msg,status=''){e.textContent=msg;e.dataset.outcome=status==='form'?'retry':status;}
 function show(node,calculation=true){node.replaceChildren();node.append(frac(m.a,m.d),document.createTextNode(m.op==='+'?' + ':' − '),frac(m.b,m.d),document.createTextNode(' = '));if(!calculation)node.append(frac(m.r,m.d));}
 function draw(){
  models.replaceChildren();legend.replaceChildren();
  const legendItems=m.op==='+'?[['first','First fraction'],['second','Second fraction'],['blank','Unfilled parts']]:[['first','Parts remaining'],['removed','Parts removed'],['blank','Unfilled parts']];
  for(const [cls,label] of legendItems){const item=el('span');item.append(el('i','fa-'+cls),document.createTextNode(label));legend.append(item);}
  for(const [i,row] of cells(m).entries()){
   const box=el('div','fa-model-card');box.append(el('p','fa-whole-title','Whole '+(i+1)));
   const bar=el('div','uf-bar');bar.style.setProperty('--d',String(m.d));bar.setAttribute('role','img');bar.setAttribute('aria-label',row.map(x=>x==='first'?'first or remaining part':x==='second'?'added part':x==='removed'?'removed part':'unfilled part').join(', '));
   for(const c of row)bar.append(el('div','uf-segment fa-'+c));box.append(bar);models.append(box);
  }
 }
 function clear2(){rawOK=false;step2.hidden=true;simpleEntry.replaceChildren();simpleField=null;result.replaceChildren();say(simpleFeedback,'');}
 function entry(container,label,change){container.replaceChildren();const e=fractionEntry(label);container.append(e.box);for(const f of e.fields)f.addEventListener('input',()=>{for(const x of e.fields)x.removeAttribute('aria-invalid');change();});return e;}
 function load(){
  clear2();m=null;rawEntry.replaceChildren();rawField=null;models.replaceChildren();equation.replaceChildren();legend.replaceChildren();step1.hidden=true;say(rawFeedback,'');
  const d=Number(den.value);a.max=b.max=String(d);a.value=String(Math.min(Number(a.value),d));b.value=String(Math.min(Number(b.value),d));aout.textContent=a.value;bout.textContent=b.value;
  try{m=operation(Number(a.value),Number(b.value),d,op.value);}catch(e){say(intro,'For subtraction in this activity, choose a first numerator at least as large as the second.','retry');return;}
  step1.hidden=false;draw();show(equation);rawField=entry(rawEntry,'Result with common denominator',()=>{clear2();say(rawFeedback,'Check the numerator and common denominator.');});say(intro,'Each whole has '+m.d+' equal parts. '+(m.op==='+'?'Count the first and added parts.':'Count the parts remaining after subtraction.'));say(rawFeedback,'Enter the result using the original denominator.');
 }
 function finalResult(){
  show(result,false);
  if(m.s===1)result.append(document.createTextNode(' = '+m.n));
  else if(m.s!==m.d)result.append(document.createTextNode(' = '),frac(m.n,m.s));
 }
 rawForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!rawField)return;clear2();const g=gradeRaw(m,rawField.read());say(rawFeedback,g.message,g.status);if(g.status!=='correct'){for(const f of rawField.fields)f.setAttribute('aria-invalid','true');return;}for(const f of rawField.fields)f.removeAttribute('aria-invalid');rawOK=true;
  if(m.s===m.d||m.s===1){finalResult();if(m.s===1)say(rawFeedback,g.message+' The fraction represents '+m.n+' whole'+(m.n===1?'':'s')+'.','correct');return;}
  step2.hidden=false;simplifyLabel.replaceChildren();simplifyLabel.append(document.createTextNode('Simplify '),frac(m.r,m.d),document.createTextNode(' to lowest terms.'));simpleField=entry(simpleEntry,'Simplest fraction',()=>{result.replaceChildren();say(simpleFeedback,'Check the simplified fraction.');});say(simpleFeedback,'Divide the numerator and denominator by the same common factor.');
 });
 simpleForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!rawOK||!simpleField)return;const g=gradeSimplified(m,simpleField.read());say(simpleFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct'){for(const f of simpleField.fields)f.removeAttribute('aria-invalid');finalResult();}else for(const f of simpleField.fields)f.setAttribute('aria-invalid','true');});
 for(const x of [a,b])x.addEventListener('input',load);for(const x of [den,op])x.addEventListener('change',load);
 reset.addEventListener('click',()=>{den.value='8';op.value='+';a.max=b.max='8';a.value='3';b.value='1';load();});load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
