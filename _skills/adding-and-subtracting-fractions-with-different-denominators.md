---
layout: skill
title: Adding and Subtracting Fractions with Different Denominators
skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-different-denominators
objective: Add or subtract fractions with different denominators by generating equivalent fractions with a common denominator, then combining or subtracting the numerators and simplifying.
hero:
  left: 2/3 + 1/4
  right: 11/12
  caption: Rewrite the fractions in twelfths before adding.
video_id: ''
video_title: Adding and subtracting fractions with different denominators
video_plan:
- 'Recall common denominators and equivalent fractions. Explain why thirds and quarters cannot be added directly: the parts have different sizes.'
- Use aligned fraction bars to rewrite 2/3 as 8/12 and 1/4 as 3/12. Combine eleven twelfths to find the sum.
- Model finding a common denominator using multiples. If one denominator is a multiple of the other, only one fraction needs changing. Any positive common multiple works, but the lowest keeps numbers smaller.
- Subtract by rewriting the fractions with a common denominator, then subtract the equivalent numerators. Include simplification and improper fractions.
- Address adding or subtracting the original denominators, changing only denominators, and simplifying during the calculation incorrectly. Record the original calculation and show equivalent steps.
examples:
- heading: One denominator is a multiple of the other
  prompt: Calculate 1/4 + 3/8.
  steps:
  - 8 is a multiple of 4, so use denominator 8.
  - 'Multiply the numerator and denominator of 1/4 by 2: 1/4 = 2/8.'
  - 'Add: 2/8 + 3/8 = 5/8.'
  answer: 5/8
  note: Only the first fraction needs changing.
- heading: Subtract using a common denominator
  prompt: Calculate 2/3 − 1/4.
  steps:
  - The lowest common multiple of 3 and 4 is 12.
  - 2/3 = 8/12 and 1/4 = 3/12.
  - 'Subtract: 8/12 − 3/12 = 5/12.'
  answer: 5/12
  note: Retain the denominator once the fractions count the same-sized parts.
- heading: Add across a whole
  prompt: Calculate 5/6 + 3/8.
  steps:
  - The lowest common multiple of 6 and 8 is 24.
  - 5/6 = 20/24 and 3/8 = 9/24.
  - 'Add: 20/24 + 9/24 = 29/24.'
  answer: 29/24
  note: The result is an improper fraction. This is valid; it is greater than one whole.
- heading: Simplify the result
  prompt: Calculate 7/10 − 1/6. Give the answer in lowest terms.
  steps:
  - The lowest common multiple of 10 and 6 is 30.
  - 7/10 = 21/30 and 1/6 = 5/30.
  - 'Subtract: 21/30 − 5/30 = 16/30.'
  - Simplify by dividing both parts by 2.
  answer: 8/15
  note: Generate equivalent fractions before calculating, then simplify afterwards.
diagnostic:
- prompt: Which is the lowest common denominator for 3/4 and 5/6?
  options:
  - text: '10'
    correct: false
    feedback: Adding the denominators does not give a common multiple.
  - text: '24'
    correct: false
    feedback: 24 is a common denominator, but a smaller common multiple exists.
  - text: '12'
    correct: true
    feedback: Correct. The lowest common multiple of 4 and 6 is 12.
  - text: '6'
    correct: false
    feedback: 6 is not a multiple of 4.
- prompt: Which calculation is equivalent to 2/3 + 1/5?
  options:
  - text: 10/15 + 3/15
    correct: true
    feedback: Correct. Both fractions are equivalent to the originals and have denominator 15.
  - text: 2/15 + 1/15
    correct: false
    feedback: Changing the denominators without multiplying the numerators changes the values.
  - text: 2/8 + 1/8
    correct: false
    feedback: 8 is not a multiple of both denominators.
  - text: 10/15 + 1/15
    correct: false
    feedback: Multiply both parts of the second fraction by 3.
- prompt: What is 3/4 − 1/6?
  options:
  - text: 2/2
    correct: false
    feedback: Subtracting the denominators changes the size of the parts.
  - text: 7/12
    correct: true
    feedback: Correct. 3/4 = 9/12 and 1/6 = 2/12. Their difference is 7/12.
  - text: 2/12
    correct: false
    feedback: Find equivalent numerators before subtracting.
  - text: 11/12
    correct: false
    feedback: This adds the equivalent numerators, rather than subtracting.
practice:
- heading: Add fractions with different denominators
  items:
  - prompt: Calculate 1/3 + 1/6. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/2
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: The lowest common denominator is 6. 1/3 = 2/6; 1/6 = 1/6. 2/6 + 1/6 = 3/6. Simplify to 1/2.
  - prompt: Calculate 3/5 + 1/4. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 17/20
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: The lowest common denominator is 20. 3/5 = 12/20; 1/4 = 5/20. 12/20 + 5/20 = 17/20.
  - prompt: Calculate 5/12 + 1/8. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 13/24
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: The lowest common denominator is 24. 5/12 = 10/24; 1/8 = 3/24. 10/24 + 3/24 = 13/24.
  - prompt: Calculate 5/6 + 3/4. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 19/12
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: The lowest common denominator is 12. 5/6 = 10/12; 3/4 = 9/12. 10/12 + 9/12 = 19/12.
- heading: Subtract fractions with different denominators
  items:
  - prompt: Calculate 5/6 − 1/3. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 1/2
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: The lowest common denominator is 6. 5/6 = 5/6; 1/3 = 2/6. 5/6 − 2/6 = 3/6. Simplify to 1/2.
  - prompt: Calculate 7/8 − 1/4. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 5/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: The lowest common denominator is 8. 7/8 = 7/8; 1/4 = 2/8. 7/8 − 2/8 = 5/8.
  - prompt: Calculate 5/6 − 2/9. Give your answer as a fraction in lowest terms.
    answer_type: fraction
    answer: 11/18
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: The lowest common denominator is 18. 5/6 = 15/18; 2/9 = 4/18. 15/18 − 4/18 = 11/18.
  - prompt: Calculate 3/4 − 6/8. Give your answer as a whole number.
    answer_type: integer
    answer: '0'
    solution: The lowest common denominator is 8. 3/4 = 6/8; 6/8 = 6/8. 6/8 − 6/8 = 0/8. This equals 0.
- heading: Apply the method in context
  items:
  - prompt: A jug contains 2/3 litre of water. Another 1/4 litre is poured in. How much water is in the jug now? Give your answer as a fraction of a litre in lowest terms.
    answer_type: fraction
    answer: 11/12
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 2/3 = 8/12 and 1/4 = 3/12. The total is 11/12 litre.
  - prompt: A ribbon is 7/6 m long. A piece of length 1/4 m is cut off. How much ribbon remains? Give your answer as a fraction of a metre in lowest terms.
    answer_type: fraction
    answer: 11/12
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 7/6 = 14/12 and 1/4 = 3/12. Subtract to get 11/12 m.
  - prompt: Complete ?/6 + 1/4 = 7/12. Find the missing numerator.
    answer_type: integer
    answer: '2'
    solution: Rewrite using denominator 12. 7/12 − 3/12 = 4/12 = 2/6. The missing numerator is 2.
  - prompt: A pupil says 3/5 + 1/2 = 4/7. Give the correct result as a fraction in lowest terms.
    answer_type: fraction
    answer: 11/10
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Use denominator 10: 3/5 = 6/10 and 1/2 = 5/10. Add to give 11/10.'
    misconceptions:
    - answer: 4/7
      feedback: Do not add the denominators. First generate equivalent fractions with denominator 10.
challenge:
  prompt: Two proper fractions have positive whole-number numerators. The first has denominator 6 and the second has denominator 8. Their sum is 31/24, and the first fraction is exactly 1/24 greater than the second. Find the original numerators and write both fractions in lowest terms.
  answer_type: multi_part
  parts:
  - label: First numerator with denominator 6
    answer_type: integer
    answer: '4'
  - label: Second numerator with denominator 8
    answer_type: integer
    answer: '5'
  - label: First fraction in lowest terms
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  - label: Second fraction in lowest terms
    answer_type: fraction
    answer: 5/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  solution: |-
    Use the shared denominator 24. The equivalent numerators total 31 and differ by 1. The two numbers are 16 and 15.
    The first fraction is 16/24 = 4/6, and the second is 15/24 = 5/8.
    Therefore the original numerators are 4 and 5. In lowest terms the fractions are 2/3 and 5/8. Check: 16/24 + 15/24 = 31/24 and 16/24 − 15/24 = 1/24.
related:
- kind: Prerequisite
  title: Adding and Subtracting Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-common-denominators
  description: Add and subtract numerators once the denominators match.
- kind: Prerequisite
  title: Generating Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--generating-equivalent-fractions
  description: Scale the numerator and denominator by the same factor.
- kind: Related skill
  title: Adding and Subtracting Algebraic Fractions
  skill_id: skill-algebra--algebraic-notation-and-expressions--algebraic-fractions--adding-and-subtracting-algebraic-fractions
  description: Use common algebraic denominators.
- kind: Related skill
  title: Calculating with Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--calculating-with-mixed-numbers
  description: Apply fraction operations to mixed numbers.
- kind: Related skill
  title: Equations with Fractions
  skill_id: skill-algebra--equations-and-formulae--solving-linear-equations--equations-with-fractions
  description: Use common denominators when solving equations.
- kind: Next skill
  title: Multiplying Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--multiplying-fractions
  description: Learn the different rule for fraction multiplication.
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

.fd-scale{overflow-x:auto;padding:7px 0;margin:8px 0}
.fd-aligned{min-width:calc(65px + var(--parts)*9px)}
.fd-row{display:grid;grid-template-columns:57px minmax(0,1fr);align-items:center;gap:9px;margin:9px 0}
.fd-label{display:flex;justify-content:center;align-items:center;color:#23445e;font-weight:750;font-size:1.12rem;gap:3px}
.fd-aligned .uf-bar{min-width:0;height:44px;min-height:44px}
.fd-aligned .uf-segment{min-width:0;padding:0}
.fd-equivalent-fields{display:flex;flex-wrap:wrap;gap:16px;margin:9px 0}
.fd-equivalent-card{display:flex;align-items:center;gap:7px;padding:9px;border-radius:8px;background:#fff;border:1px solid #d3e0e4;font-weight:750;color:#23445e;font-size:1.1rem}
.fd-fixed-frac{display:grid;grid-template-rows:auto 2px auto;align-items:center;gap:4px;width:75px;text-align:center;font-weight:750}
.fd-fixed-frac .ni-entry-field{font-size:1.1rem}
.fd-result-bar{min-width:calc(var(--d)*9px)!important}
.fd-operation-model{overflow-x:auto}
.fd-static-caption{color:#526877;font-size:.88rem;text-align:center;margin:7px 0}
</style>
<div class="knowledge-text">
<h3>Different denominators count different-sized parts</h3>
<p>We can only add or subtract numerators directly when the denominators are the same. For instance, thirds and quarters are different-sized parts of an equal-sized whole. Rewrite them as equivalent fractions with a common denominator before calculating.</p>
<div class="mx-model"><p>Add <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> and <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span>. These bars represent equal-sized wholes.</p><div class="fd-scale"><div class="fd-aligned" style="--parts:4"><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></div><div class="uf-bar" style="--d:3" role="img" aria-label="2 of 3 equal parts shaded"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-blank"></div></div></div><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></div><div class="uf-bar" style="--d:4" role="img" aria-label="1 of 4 equal parts shaded"><div class="uf-segment fa-second"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div></div><p class="fd-static-caption">The first bar is divided into thirds; the second is divided into quarters.</p><p>Use the lowest common multiple, 12. Subdivide each whole into twelfths without changing the shaded amount.</p><div class="fd-scale"><div class="fd-aligned" style="--parts:12"><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="8 over 12"><span class="mx-top" aria-hidden="true">8</span><span class="mx-bottom" aria-hidden="true">12</span></span></div><div class="uf-bar" style="--d:12" role="img" aria-label="8 of 12 equal parts shaded"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="3 over 12"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">12</span></span></div><div class="uf-bar" style="--d:12" role="img" aria-label="3 of 12 equal parts shaded"><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="8 over 12"><span class="mx-top" aria-hidden="true">8</span><span class="mx-bottom" aria-hidden="true">12</span></span> &nbsp; and &nbsp; <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="3 over 12"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">12</span></span></p><div class="fa-legend"><span><i class="fa-first"></i>First fraction</span><span><i class="fa-second"></i>Second fraction</span><span><i class="fa-blank"></i>Unfilled parts</span></div><div class="fa-models"><div class="fa-model-card"><p class="fa-whole-title">Whole 1</p><div class="uf-bar fd-result-bar" style="--d:12" role="img" aria-label="first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, added part, added part, added part, unfilled part"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-blank"></div></div></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="8 over 12"><span class="mx-top" aria-hidden="true">8</span><span class="mx-bottom" aria-hidden="true">12</span></span> + <span class="mx-fraction" aria-label="3 over 12"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-fraction" aria-label="11 over 12"><span class="mx-top" aria-hidden="true">11</span><span class="mx-bottom" aria-hidden="true">12</span></span></p><p>Therefore <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> + <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="11 over 12"><span class="mx-top" aria-hidden="true">11</span><span class="mx-bottom" aria-hidden="true">12</span></span>.</p></div>
<h3>Use the same process for subtraction</h3>
<div class="mx-model"><p>Calculate <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> − <span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span>. The lowest common multiple of 4 and 6 is 12.</p><div class="fd-scale"><div class="fd-aligned" style="--parts:6"><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></div><div class="uf-bar" style="--d:4" role="img" aria-label="3 of 4 equal parts shaded"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-blank"></div></div></div><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span></div><div class="uf-bar" style="--d:6" role="img" aria-label="1 of 6 equal parts shaded"><div class="uf-segment fa-second"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div></div><div class="fd-scale"><div class="fd-aligned" style="--parts:12"><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="9 over 12"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">12</span></span></div><div class="uf-bar" style="--d:12" role="img" aria-label="9 of 12 equal parts shaded"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div><div class="fd-row"><div class="fd-label"><span class="mx-fraction" aria-label="2 over 12"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">12</span></span></div><div class="uf-bar" style="--d:12" role="img" aria-label="2 of 12 equal parts shaded"><div class="uf-segment fa-second"></div><div class="uf-segment fa-second"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="9 over 12"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">12</span></span> &nbsp; and &nbsp; <span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="2 over 12"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">12</span></span></p><div class="fa-legend"><span><i class="fa-first"></i>Parts remaining</span><span><i class="fa-removed"></i>Parts removed</span><span><i class="fa-blank"></i>Unfilled parts</span></div><div class="fa-models"><div class="fa-model-card"><p class="fa-whole-title">Whole 1</p><div class="uf-bar fd-result-bar" style="--d:12" role="img" aria-label="first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, first or remaining part, removed part, removed part, unfilled part, unfilled part, unfilled part"><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-first"></div><div class="uf-segment fa-removed"></div><div class="uf-segment fa-removed"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div><div class="uf-segment fa-blank"></div></div></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="9 over 12"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">12</span></span> − <span class="mx-fraction" aria-label="2 over 12"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-fraction" aria-label="7 over 12"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">12</span></span></p><p>Therefore <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> − <span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="7 over 12"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">12</span></span>.</p></div>
<h3>Choose a common denominator, calculate, simplify</h3>
<ol><li>Find a positive common multiple of the two denominators. The lowest common multiple usually keeps calculations smaller.</li><li>Generate equivalent fractions by multiplying each numerator and denominator by the same factor.</li><li>Add or subtract the equivalent numerators, retaining the common denominator.</li><li>Simplify the result when possible.</li></ol>
<div class="mx-model"><p>For example, calculate <span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span> + <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span>. Only the second fraction needs changing because 6 is a multiple of 3.</p><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span> + <span class="mx-fraction" aria-label="2 over 6"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="3 over 6"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></p><p>Using denominator 12, 18 or any other positive common multiple would give the same value. Choosing 6 makes the working shorter.</p></div>
<h3>Explore different denominators</h3>
<p>Choose two different denominators from 2 to 8, two numerators and an operation. Find the lowest common denominator, generate equivalent fractions, calculate with the common denominator and simplify if required. Subtraction in this activity is limited to non-negative results.</p>
<div class="uf-explorer" id="fd-explorer">
<div class="fa-control-grid"><label for="fd-op" class="uf-field">Operation<select id="fd-op"><option value="+">Add</option><option value="-">Subtract</option></select></label><label class="uf-field" for="fd-d">First denominator<select id="fd-d"><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></label><label class="uf-field" for="fd-a">First numerator <output id="fd-aout" for="fd-a">2</output><input id="fd-a" type="range" min="0" max="3" step="1" value="2"></label><label class="uf-field" for="fd-e">Second denominator<select id="fd-e"><option value="2">2</option><option value="3">3</option><option value="4" selected>4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></label><label class="uf-field" for="fd-b">Second numerator <output id="fd-bout" for="fd-b">1</output><input id="fd-b" type="range" min="0" max="4" step="1" value="1"></label></div>
<div class="uf-panel"><div class="fd-scale" id="fd-original"></div><p id="fd-intro" class="uf-feedback" role="status" aria-live="polite"></p>
<div class="uf-step" id="fd-step1" hidden><h4>1. Find the lowest common denominator</h4><form id="fd-den-form" class="uf-controls" novalidate><label class="uf-field" for="fd-den-input">Lowest common denominator<input id="fd-den-input" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></label><button class="uf-btn" type="submit">Check denominator</button></form><p id="fd-den-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="fd-step2" hidden><h4>2. Generate equivalent fractions</h4><p>Count the smaller parts, or multiply each numerator by the same factor as its denominator.</p><div class="fd-scale" id="fd-refined"></div>
<form id="fd-eq-form" novalidate><div class="fd-equivalent-fields"><div class="fd-equivalent-card"><span id="fd-eq-a"></span><span>=</span><div class="fd-fixed-frac"><input class="ni-entry-field" id="fd-new-a" type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="First equivalent numerator"><div class="ni-entry-rule"></div><span id="fd-new-den-a"></span></div></div><div class="fd-equivalent-card"><span id="fd-eq-b"></span><span>=</span><div class="fd-fixed-frac"><input class="ni-entry-field" id="fd-new-b" type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="Second equivalent numerator"><div class="ni-entry-rule"></div><span id="fd-new-den-b"></span></div></div></div><button type="submit" class="uf-btn">Check equivalent fractions</button></form><p id="fd-eq-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="fd-step3" hidden><h4>3. Calculate with the common denominator</h4><div class="fa-legend" id="fd-legend"></div><div class="fa-models fd-operation-model" id="fd-models"></div><form id="fd-raw-form" novalidate><div class="fa-entry-row"><span class="fa-equation" id="fd-equation"></span><div id="fd-raw-entry"></div><button class="uf-btn" type="submit">Check calculation</button></div></form><p class="uf-feedback" id="fd-raw-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="fd-step4" hidden><h4>4. Simplify the result</h4><p class="uf-heading" id="fd-simplify-label"></p><form id="fd-simple-form" novalidate><div class="fa-entry-row"><div id="fd-simple-entry"></div><button class="uf-btn" type="submit">Check simplest form</button></div></form><p id="fd-simple-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div><div id="fd-result" class="fa-final" aria-live="polite"></div></div>
<button class="uf-btn secondary" type="button" id="fd-reset">Reset activity</button><noscript><p>The interactive activity requires JavaScript. Use the static fraction models instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> adding or subtracting the original numerators and denominators. For example, <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> + <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> ≠ <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span>. Rewrite the fractions in sixths first: <span class="mx-fraction" aria-label="3 over 6"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">6</span></span> + <span class="mx-fraction" aria-label="2 over 6"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span>.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall generating equivalent fractions, finding common denominators and adding or subtracting fractions when their denominators match.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function operation(a,d,b,e,op){
 if(![a,b,d,e].every(Number.isSafeInteger)||d<2||d>8||e<2||e>8||d===e||a<0||a>d||b<0||b>e||!['+','-'].includes(op)||op==='-'&&a*e<b*d)throw Error('Use different denominators and a non-negative result.');
 const l=d/gcd(d,e)*e,x=a*l/d,y=b*l/e,r=op==='+'?x+y:x-y,g=gcd(r,l);
 return {a,d,b,e,op,l,x,y,r,n:r/g,s:l/g};
}
function read(s){s=String(s).trim();return /^\d{1,5}$/.test(s)?Number(s):null;}
function bridgeValue(n,d){return /^\d{1,5}$/.test(String(n).trim())&&/^\d{1,5}$/.test(String(d).trim())?String(n).trim()+'/'+String(d).trim():'';}
function parse(s){const m=String(s).match(/^(\d{1,5})\/(\d{1,5})$/);return m&&Number(m[2])>0?{n:Number(m[1]),d:Number(m[2])}:null;}
function gradeDen(m,v){
 const n=read(v);if(n===null||n<=0)return {status:'retry',message:'Enter a positive whole-number denominator.'};
 if(n===m.l)return {status:'correct',message:'Correct. '+n+' is the lowest common multiple of '+m.d+' and '+m.e+'.'};
 if(n%m.d===0&&n%m.e===0)return {status:'retry',message:'That is a common denominator, but find the smallest positive common multiple for this activity.'};
 return {status:'retry',message:'Choose a multiple of both '+m.d+' and '+m.e+'.'};
}
function gradeEquiv(m,a,b){
 const x=read(a),y=read(b);if(x===null||y===null)return {status:'retry',message:'Enter both equivalent numerators.'};
 if(x===m.x&&y===m.y)return {status:'correct',message:'Correct. Both fractions now count equal-sized parts.'};
 return {status:'retry',message:'Multiply the first numerator by '+m.l/m.d+' and the second numerator by '+m.l/m.e+'. Use the same factor as for each denominator.'};
}
function gradeRaw(m,s){
 const v=parse(s);if(!v)return {status:'retry',message:'Enter a numerator and a positive denominator.'};
 if(v.n===m.r&&v.d===m.l)return {status:'correct',message:'Correct. '+(m.op==='+'?'Add':'Subtract')+' the equivalent numerators and retain the common denominator.'};
 if(v.n*m.l===v.d*m.r)return {status:'form',message:'The value is equivalent. First write the result with the common denominator '+m.l+'.'};
 if(v.d!==m.l)return {status:'retry',message:'Keep the common denominator '+m.l+' unchanged when you add or subtract.'};
 return {status:'retry',message:'Calculate '+m.x+' '+(m.op==='+'?'+':'−')+' '+m.y+' for the new numerator.'};
}
function gradeSimplified(m,s){
 const v=parse(s);if(!v)return {status:'retry',message:'Enter both parts of the fraction, with a positive denominator.'};
 if(v.n===m.n&&v.d===m.s)return {status:'correct',message:'Correct. The fraction is in its lowest terms.'};
 if(v.n*m.l===v.d*m.r)return {status:'form',message:'The value is correct, but simplify the numerator and denominator to their lowest terms.'};
 return {status:'retry',message:'Divide the numerator and denominator by the same factor. The value must stay the same.'};
}
function cells(m){
 const count=m.op==='+'?Math.max(1,Math.ceil(m.r/m.l)):1;
 return Array.from({length:count},(_,w)=>Array.from({length:m.l},(_,j)=>{const i=w*m.l+j;return m.op==='+'?(i<m.x?'first':i<m.r?'second':'blank'):(i<m.r?'first':i<m.x?'removed':'blank');}));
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
if(typeof module==='object'&&module.exports)module.exports={operation,gradeDen,gradeEquiv,gradeRaw,gradeSimplified,cells,bridgeValue,tokens};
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
 const panel=document.getElementById('fd-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#fd-'+id),op=get('op'),d=get('d'),e=get('e'),a=get('a'),b=get('b'),aout=get('aout'),bout=get('bout'),original=get('original'),intro=get('intro'),step1=get('step1'),denForm=get('den-form'),denInput=get('den-input'),denFeedback=get('den-feedback'),step2=get('step2'),refined=get('refined'),eqA=get('eq-a'),eqB=get('eq-b'),newA=get('new-a'),newB=get('new-b'),newDenA=get('new-den-a'),newDenB=get('new-den-b'),eqForm=get('eq-form'),eqFeedback=get('eq-feedback'),step3=get('step3'),models=get('models'),legend=get('legend'),equation=get('equation'),rawForm=get('raw-form'),rawEntry=get('raw-entry'),rawFeedback=get('raw-feedback'),step4=get('step4'),simplifyLabel=get('simplify-label'),simpleForm=get('simple-form'),simpleEntry=get('simple-entry'),simpleFeedback=get('simple-feedback'),result=get('result'),reset=get('reset');
 let m=null,denOK=false,eqOK=false,rawOK=false,rawField=null,simpleField=null;
 function say(e,msg,status=''){e.textContent=msg;e.dataset.outcome=status==='form'?'retry':status;}
 function toFrac(node,n,d){node.replaceChildren();node.append(frac(n,d));}
 function aligned(container,pairs,labelPairs){
  const model=el('div','fd-aligned');model.style.setProperty('--parts',String(Math.max(...pairs.map(p=>p[1]))));
  for(const [i,p] of pairs.entries()){const [n,d]=p,row=el('div','fd-row'),label=el('div','fd-label'),bar=el('div','uf-bar');label.append(frac(...(labelPairs?.[i]||p)));bar.style.setProperty('--d',String(d));bar.setAttribute('role','img');bar.setAttribute('aria-label',n+' of '+d+' equal parts shaded');for(let j=0;j<d;j++)bar.append(el('div','uf-segment '+(j<n?(i===0?'fa-first':'fa-second'):'fa-blank')));row.append(label,bar);model.append(row);}
  container.replaceChildren();container.append(model);
 }
 function drawOp(){
  models.replaceChildren();legend.replaceChildren();
  const items=m.op==='+'?[['first','First fraction'],['second','Second fraction']]:[['first','Parts remaining'],['removed','Parts removed']];
  for(const [cls,label] of [...items,['blank','Unfilled parts']]){const item=el('span');item.append(el('i','fa-'+cls),document.createTextNode(label));legend.append(item);}
  for(const [i,row] of cells(m).entries()){const box=el('div','fa-model-card'),bar=el('div','uf-bar fd-result-bar');box.append(el('p','fa-whole-title','Whole '+(i+1)));bar.style.setProperty('--d',String(m.l));bar.setAttribute('role','img');bar.setAttribute('aria-label',row.map(x=>x==='first'?'first or remaining part':x==='second'?'added part':x==='removed'?'removed part':'unfilled part').join(', '));for(const c of row)bar.append(el('div','uf-segment fa-'+c));box.append(bar);models.append(box);}
 }
 function clear4(){rawOK=false;step4.hidden=true;simpleEntry.replaceChildren();simpleField=null;result.replaceChildren();say(simpleFeedback,'');}
 function clear3(){eqOK=false;step3.hidden=true;models.replaceChildren();legend.replaceChildren();rawEntry.replaceChildren();rawField=null;say(rawFeedback,'');clear4();}
 function clear2(){denOK=false;step2.hidden=true;newA.value='';newB.value='';say(eqFeedback,'');clear3();}
 function entry(container,label,change){container.replaceChildren();const e=fractionEntry(label);container.append(e.box);for(const f of e.fields)f.addEventListener('input',()=>{for(const x of e.fields)x.removeAttribute('aria-invalid');change();});return e;}
 function load(){
  clear2();m=null;original.replaceChildren();step1.hidden=true;denInput.value='';say(denFeedback,'');
  a.max=d.value;b.max=e.value;a.value=String(Math.min(Number(a.value),Number(d.value)));b.value=String(Math.min(Number(b.value),Number(e.value)));aout.textContent=a.value;bout.textContent=b.value;
  aligned(original,[[Number(a.value),Number(d.value)],[Number(b.value),Number(e.value)]]);
  try{m=operation(Number(a.value),Number(d.value),Number(b.value),Number(e.value),op.value);}catch{say(intro,Number(d.value)===Number(e.value)?'Choose two different denominators for this activity.':'For subtraction, choose a first fraction at least as large as the second.','retry');return;}
  step1.hidden=false;say(intro,'Find the lowest common multiple of '+m.d+' and '+m.e+'.');say(denFeedback,'Enter the lowest common denominator.');
 }
 function buildEquivalent(){denOK=true;step2.hidden=false;aligned(refined,[[m.x,m.l],[m.y,m.l]],[[m.a,m.d],[m.b,m.e]]);toFrac(eqA,m.a,m.d);toFrac(eqB,m.b,m.e);newDenA.textContent=m.l;newDenB.textContent=m.l;say(eqFeedback,'Find the equivalent numerators using the same factor as for each denominator.');}
 function buildCalculation(){eqOK=true;step3.hidden=false;drawOp();equation.replaceChildren();equation.append(frac(m.x,m.l),document.createTextNode(m.op==='+'?' + ':' − '),frac(m.y,m.l),document.createTextNode(' ='));rawField=entry(rawEntry,'Result with common denominator',()=>{clear4();say(rawFeedback,'Check your result.');});say(rawFeedback,'Enter the result using the common denominator.');}
 function finalResult(){result.replaceChildren();result.append(frac(m.a,m.d),document.createTextNode(m.op==='+'?' + ':' − '),frac(m.b,m.e),document.createTextNode(' = '),frac(m.r,m.l));if(m.s===1)result.append(document.createTextNode(' = '+m.n));else if(m.s!==m.l)result.append(document.createTextNode(' = '),frac(m.n,m.s));}
 denInput.addEventListener('input',()=>{clear2();say(denFeedback,'Check the common denominator.');});
 denForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m)return;clear2();const g=gradeDen(m,denInput.value);say(denFeedback,g.message,g.status);if(g.status==='correct')buildEquivalent();});
 for(const f of [newA,newB])f.addEventListener('input',()=>{clear3();say(eqFeedback,'Check the equivalent numerators.');});
 eqForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!denOK)return;clear3();const g=gradeEquiv(m,newA.value,newB.value);say(eqFeedback,g.message,g.status);if(g.status==='correct')buildCalculation();});
 rawForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!eqOK||!rawField)return;clear4();const g=gradeRaw(m,rawField.read());say(rawFeedback,g.message,g.status);if(g.status!=='correct'){for(const f of rawField.fields)f.setAttribute('aria-invalid','true');return;}for(const f of rawField.fields)f.removeAttribute('aria-invalid');rawOK=true;
  if(m.s===m.l||m.s===1){finalResult();if(m.s===1)say(rawFeedback,g.message+' The fraction represents '+m.n+' whole'+(m.n===1?'':'s')+'.','correct');return;}
  step4.hidden=false;simplifyLabel.replaceChildren();simplifyLabel.append(document.createTextNode('Simplify '),frac(m.r,m.l),document.createTextNode(' to lowest terms.'));simpleField=entry(simpleEntry,'Simplest fraction',()=>{result.replaceChildren();say(simpleFeedback,'Check the simplest form.');});say(simpleFeedback,'Divide the numerator and denominator by the same common factor.');
 });
 simpleForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!rawOK||!simpleField)return;const g=gradeSimplified(m,simpleField.read());say(simpleFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct'){for(const f of simpleField.fields)f.removeAttribute('aria-invalid');finalResult();}else for(const f of simpleField.fields)f.setAttribute('aria-invalid','true');});
 for(const x of [a,b])x.addEventListener('input',load);for(const x of [d,e,op])x.addEventListener('change',load);
 reset.addEventListener('click',()=>{d.value='3';e.value='4';a.max='3';b.max='4';a.value='2';b.value='1';op.value='+';load();});load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
