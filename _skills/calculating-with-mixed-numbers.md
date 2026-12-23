---
layout: skill
title: Calculating with Mixed Numbers
skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--calculating-with-mixed-numbers
objective: Convert mixed numbers to improper fractions before adding, subtracting, multiplying or dividing, and express the result in its simplest appropriate form.
hero:
  left: 2 1/3 + 1 1/2
  right: 3 5/6
  caption: Convert, calculate, simplify and convert back when appropriate.
video_id: ''
video_title: Calculating with mixed numbers
video_plan:
- Recall that a mixed number represents a whole-number part plus a proper fraction. Model 2 1/3 as seven thirds using equal-sized fraction bars.
- Convert both mixed numbers to improper fractions before calculating. Add and subtract using a common denominator, showing a subtraction where the first fractional part is smaller.
- Multiply improper fractions by multiplying numerators and denominators. For division, multiply by the reciprocal of the second improper fraction.
- Convert the result to a simplified mixed number when it is greater than one and not a whole number; retain a proper fraction when less than one.
- Address multiplying whole and fractional parts separately, changing denominators without preserving value, and taking the reciprocal of the original mixed-number fractional part.
examples:
- heading: Add mixed numbers
  prompt: Calculate 2 1/3 + 1 1/2.
  steps:
  - 'Convert: 2 1/3 = 7/3 and 1 1/2 = 3/2.'
  - 'Use a common denominator: 7/3 = 14/6 and 3/2 = 9/6.'
  - 'Add: 14/6 + 9/6 = 23/6.'
  - 23 ÷ 6 = 3 remainder 5.
  answer: 3 5/6
  note: The common denominator is needed only for addition and subtraction.
- heading: Subtract mixed numbers
  prompt: Calculate 3 1/4 − 1 2/3.
  steps:
  - 'Convert: 3 1/4 = 13/4 and 1 2/3 = 5/3.'
  - 'Use denominator 12: 13/4 = 39/12 and 5/3 = 20/12.'
  - 'Subtract: 39/12 − 20/12 = 19/12.'
  - 19 ÷ 12 = 1 remainder 7.
  answer: 1 7/12
  note: Converting first avoids needing to regroup the whole-number and fractional parts separately.
- heading: Multiply mixed numbers
  prompt: Calculate 1 2/3 × 2 1/4.
  steps:
  - 'Convert: 1 2/3 = 5/3 and 2 1/4 = 9/4.'
  - 'Multiply: 5/3 × 9/4 = 45/12.'
  - Simplify to 15/4. Convert to a mixed number.
  answer: 3 3/4
  note: Do not multiply the whole-number parts and fractional parts separately.
- heading: Divide mixed numbers
  prompt: Calculate 2 1/4 ÷ 1 1/2.
  steps:
  - 'Convert: 2 1/4 = 9/4 and 1 1/2 = 3/2.'
  - Take the reciprocal of 3/2 to obtain 2/3.
  - 'Multiply: 9/4 × 2/3 = 18/12.'
  - Simplify to 3/2, then convert.
  answer: 1 1/2
  note: Take the reciprocal only after converting the divisor to an improper fraction.
diagnostic:
- prompt: What calculation is equivalent to 1 2/5 + 2 1/3?
  options:
  - text: 3/5 + 3/3
    correct: false
    feedback: The mixed-number conversion is incorrect. Multiply the whole-number part by the denominator, then add the numerator.
  - text: 7/5 + 7/3
    correct: true
    feedback: Correct. 1 2/5 = 7/5 and 2 1/3 = 7/3.
  - text: 7/5 + 3/3
    correct: false
    feedback: The second mixed number must be converted to seven thirds.
  - text: 2/5 + 1/3
    correct: false
    feedback: This omits both whole-number parts.
- prompt: What is 2 1/2 × 1 1/5?
  options:
  - text: 2 1/10
    correct: false
    feedback: Multiplying whole-number parts and fractional parts separately omits cross-products.
  - text: 3 7/10
    correct: false
    feedback: This is the sum, not the product.
  - text: '3'
    correct: true
    feedback: Correct. 5/2 × 6/5 = 30/10 = 3.
  - text: 5/12
    correct: false
    feedback: Convert both numbers and multiply, rather than taking a reciprocal.
- prompt: Which is equivalent to 3 1/3 ÷ 1 1/4?
  options:
  - text: 10/3 × 4/5
    correct: true
    feedback: Correct. Convert to improper fractions, then multiply by the reciprocal of 5/4.
  - text: 3/10 × 5/4
    correct: false
    feedback: The dividend must remain unchanged.
  - text: 10/3 × 5/4
    correct: false
    feedback: The divisor must be replaced by its reciprocal.
  - text: 10/3 × 4/1
    correct: false
    feedback: The reciprocal is of the entire divisor, not only its fractional part.
practice:
- heading: Add and subtract mixed numbers
  items:
  - prompt: Calculate 1 1/2 + 2 1/3. Give your answer as a mixed number in simplest form.
    answer: 3 5/6
    solution: 'Convert both mixed numbers: 1 1/2 = 3/2 and 2 1/3 = 7/3. Use denominator 6: 9/6 + 14/6 = 23/6. Write the result as 3 5/6.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Calculate 2 3/4 + 1 5/6. Give your answer as a mixed number in simplest form.
    answer: 4 7/12
    solution: 'Convert both mixed numbers: 2 3/4 = 11/4 and 1 5/6 = 11/6. Use denominator 12: 33/12 + 22/12 = 55/12. Write the result as 4 7/12.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Calculate 4 1/5 − 2 3/10. Give your answer as a mixed number in simplest form.
    answer: 1 9/10
    solution: 'Convert both mixed numbers: 4 1/5 = 21/5 and 2 3/10 = 23/10. Use denominator 10: 42/10 − 23/10 = 19/10. Write the result as 1 9/10.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Calculate 2 1/3 − 1 5/6. Give your answer as a fraction in lowest terms.
    answer: 1/2
    solution: 'Convert both mixed numbers: 2 1/3 = 7/3 and 1 5/6 = 11/6. Use denominator 6: 14/6 − 11/6 = 3/6. Write the result as 1/2.'
    answer_type: fraction
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
- heading: Multiply and divide mixed numbers
  items:
  - prompt: Calculate 1 1/2 × 2 2/3. Give your answer as a whole number.
    answer: '4'
    solution: 'Convert both mixed numbers: 1 1/2 = 3/2 and 2 2/3 = 8/3. Multiply: 3/2 × 8/3 = 24/6. Write the result as 4.'
    answer_type: integer
  - prompt: Calculate 2 1/5 × 1 3/4. Give your answer as a mixed number in simplest form.
    answer: 3 17/20
    solution: 'Convert both mixed numbers: 2 1/5 = 11/5 and 1 3/4 = 7/4. Multiply: 11/5 × 7/4 = 77/20. Write the result as 3 17/20.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Calculate 3 1/2 ÷ 1 1/4. Give your answer as a mixed number in simplest form.
    answer: 2 4/5
    solution: 'Convert both mixed numbers: 3 1/2 = 7/2 and 1 1/4 = 5/4. Multiply by the reciprocal: 7/2 × 4/5 = 28/10. Write the result as 2 4/5.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Calculate 1 1/2 ÷ 2 1/4. Give your answer as a fraction in lowest terms.
    answer: 2/3
    solution: 'Convert both mixed numbers: 1 1/2 = 3/2 and 2 1/4 = 9/4. Multiply by the reciprocal: 3/2 × 4/9 = 12/18. Write the result as 2/3.'
    answer_type: fraction
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
- heading: Apply the four operations in context
  items:
  - prompt: A board is 2 3/4 m long and another is 1 2/3 m long. Find their total length as a mixed number of metres in simplest form.
    answer: 4 5/12
    solution: 2 3/4 + 1 2/3 = 11/4 + 5/3 = 33/12 + 20/12 = 53/12 = 4 5/12 m.
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: A jug contains 3 1/8 litres. 1 3/4 litres are poured out. Find the remaining volume as a mixed number of litres in simplest form.
    answer: 1 3/8
    solution: 3 1/8 − 1 3/4 = 25/8 − 7/4 = 25/8 − 14/8 = 11/8 = 1 3/8 litres.
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: A rectangle has length 2 1/2 m and width 1 1/3 m. Find its area as a mixed number of square metres in simplest form.
    answer: 3 1/3
    solution: 2 1/2 × 1 1/3 = 5/2 × 4/3 = 20/6 = 10/3 = 3 1/3 square metres.
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: A roll contains 7 1/2 m of fabric. A full piece would be 2 1/4 m long. How many piece-lengths are there, including any partial piece? Give your answer as a mixed number in simplest form.
    answer: 3 1/3
    solution: 7 1/2 ÷ 2 1/4 = 15/2 ÷ 9/4 = 15/2 × 4/9 = 60/18 = 10/3 = 3 1/3 piece-lengths.
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
challenge:
  prompt: Two mixed numbers have a sum of 5 1/6 and a difference of 1 1/2. Find the larger and smaller mixed numbers, then find their product. Give all three answers as mixed numbers in simplest form.
  answer_type: multi_part
  parts:
  - label: Larger mixed number
    answer: 3 1/3
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - label: Smaller mixed number
    answer: 1 5/6
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - label: Product
    answer: 6 1/9
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  solution: |-
    Convert the sum and difference: 5 1/6 = 31/6 and 1 1/2 = 9/6.
    Adding these gives twice the larger number: 31/6 + 9/6 = 40/6. Half is 20/6 = 10/3 = 3 1/3.
    Subtract the larger from the sum to find the smaller: 31/6 − 20/6 = 11/6 = 1 5/6.
    Multiply: 10/3 × 11/6 = 110/18 = 55/9 = 6 1/9.
related:
- kind: Prerequisite
  title: Converting Mixed Numbers to Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-mixed-numbers-to-improper-fractions
  description: Express the entire mixed number as a single fraction.
- kind: Prerequisite
  title: Adding and Subtracting Fractions with Different Denominators
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-different-denominators
  description: Use a common denominator before adding or subtracting.
- kind: Prerequisite
  title: Multiplying Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--multiplying-fractions
  description: Multiply numerators and denominators.
- kind: Prerequisite
  title: Dividing Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--dividing-fractions
  description: Multiply by the reciprocal of the divisor.
- kind: Next skill
  title: Mixed Fraction Calculations and Word Problems
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--mixed-fraction-calculations-and-word-problems
  description: Choose and combine fraction operations in context.
- kind: Related skill
  title: Adding and Subtracting Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-common-denominators
  description: Combine equal-sized fractional parts.
- kind: Related skill
  title: Ordering Mixed Fractions and Decimals
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-mixed-fractions-and-decimals
  description: Compare mixed numbers and other exact representations.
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




.mc-model{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;max-width:570px;margin:8px 0}
.mc-whole{min-width:0}
.mc-whole .mx-bar{height:32px;border-radius:4px}
.mc-whole .mx-bar-caption{font-size:.76rem;margin-top:3px;text-align:center}
.mc-second .mx-shaded{background:#426ba4}
.mc-model-label{font-weight:750;color:#23445e;margin:6px 0}
.mc-operand-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px;margin:10px 0}
.mc-operand{padding:10px;background:white;border:1px solid #d3e0e4;border-radius:9px;min-width:0}
.mc-operand h4{margin:0 0 8px;color:#23445e}
.mc-operand .uf-field{min-width:0;margin-bottom:8px}
.mc-operand .uf-field select,.mc-operand .uf-field input[type=range]{width:100%;accent-color:#087c73}
.mc-conversion{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0}
.mc-conv-card{display:flex;align-items:center;gap:8px;padding:9px;background:#f7fafb;border:1px solid #d3e0e4;border-radius:8px;font-weight:750;color:#23445e}
.mc-conv-card .ni-fraction-entry{width:76px}
.mc-mixed-entry{display:inline-flex;align-items:center;gap:8px;margin:6px 0}
.mc-whole-entry{display:flex;flex-direction:column;align-items:center;width:72px;gap:4px}
.mc-mixed-entry .ni-fraction-entry{width:80px}
.mc-conv-label{font-size:1.12rem;white-space:nowrap}
.mc-method{font-weight:700;color:#23445e}
.mc-work{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:1.15rem;color:#23445e;font-weight:750;margin:9px 0}
@media(max-width:420px){.mc-model{gap:4px}.mc-whole .mx-bar{height:28px}.mc-whole .mx-bar-caption{font-size:.67rem}}
</style>
<div class="knowledge-text">
<h3>Convert the entire mixed number first</h3>
<p>A mixed number combines a whole-number part and a proper fraction. Convert it to an improper fraction by multiplying the whole-number part by the denominator, then adding the numerator. Keep the denominator.</p>
<div class="mx-model"><p class="mc-model-label"><span class="mx-mixed" aria-label="2 and 1 over 3"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span></span></p><div class="mc-model"><div class="mc-whole"><div class="mx-bar" style="--parts:3" role="img" aria-label="3 of 3 equal parts shaded"><span class="mx-segment mx-shaded"></span><span class="mx-segment mx-shaded"></span><span class="mx-segment mx-shaded"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mc-whole"><div class="mx-bar" style="--parts:3" role="img" aria-label="3 of 3 equal parts shaded"><span class="mx-segment mx-shaded"></span><span class="mx-segment mx-shaded"></span><span class="mx-segment mx-shaded"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mc-whole"><div class="mx-bar" style="--parts:3" role="img" aria-label="1 of 3 equal parts shaded"><span class="mx-segment mx-shaded"></span><span class="mx-segment"></span><span class="mx-segment"></span></div><p class="mx-bar-caption">Fractional part</p></div></div><p>Two complete wholes contain six thirds. Add one more third.</p><p class="mx-equation"><span class="mx-mixed" aria-label="2 and 1 over 3"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span></span> = <span class="mx-fraction" aria-label="6 over 3"><span class="mx-top" aria-hidden="true">6</span><span class="mx-bottom" aria-hidden="true">3</span></span> + <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="7 over 3"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">3</span></span></p><p class="mc-model-label"><span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span></p><div class="mc-model mc-second"><div class="mc-whole"><div class="mx-bar" style="--parts:2" role="img" aria-label="2 of 2 equal parts shaded"><span class="mx-segment mx-shaded"></span><span class="mx-segment mx-shaded"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mc-whole"><div class="mx-bar" style="--parts:2" role="img" aria-label="1 of 2 equal parts shaded"><span class="mx-segment mx-shaded"></span><span class="mx-segment"></span></div><p class="mx-bar-caption">Fractional part</p></div></div><p class="mx-equation"><span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> = <span class="mx-fraction" aria-label="2 over 2"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">2</span></span> + <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span></p></div>
<h3>Add or subtract</h3>
<p>Convert both mixed numbers, choose a common denominator, then add or subtract the numerators. Keep the common denominator.</p>
<div class="mx-model"><p class="mx-equation"><span class="mx-mixed" aria-label="2 and 1 over 3"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span></span> + <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> = <span class="mx-fraction" aria-label="7 over 3"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">3</span></span> + <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="14 over 6"><span class="mx-top" aria-hidden="true">14</span><span class="mx-bottom" aria-hidden="true">6</span></span> + <span class="mx-fraction" aria-label="9 over 6"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="23 over 6"><span class="mx-top" aria-hidden="true">23</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-mixed" aria-label="3 and 5 over 6"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span></span></p><p>Subtraction works in the same way, even if the first fractional part is smaller than the second:</p><p class="mx-equation"><span class="mx-mixed" aria-label="3 and 1 over 4"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> − <span class="mx-mixed" aria-label="1 and 2 over 3"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></span> = <span class="mx-fraction" aria-label="13 over 4"><span class="mx-top" aria-hidden="true">13</span><span class="mx-bottom" aria-hidden="true">4</span></span> − <span class="mx-fraction" aria-label="5 over 3"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">3</span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="39 over 12"><span class="mx-top" aria-hidden="true">39</span><span class="mx-bottom" aria-hidden="true">12</span></span> − <span class="mx-fraction" aria-label="20 over 12"><span class="mx-top" aria-hidden="true">20</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-fraction" aria-label="19 over 12"><span class="mx-top" aria-hidden="true">19</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-mixed" aria-label="1 and 7 over 12"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">12</span></span></span></p></div>
<h3>Multiply or divide</h3>
<p>For multiplication, multiply the numerators and the denominators. For division, multiply by the reciprocal of the second improper fraction. You do not need a common denominator.</p>
<div class="mx-model"><p class="mx-equation"><span class="mx-mixed" aria-label="1 and 2 over 3"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></span> × <span class="mx-mixed" aria-label="2 and 1 over 4"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> = <span class="mx-fraction" aria-label="5 over 3"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">3</span></span> × <span class="mx-fraction" aria-label="9 over 4"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">4</span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="45 over 12"><span class="mx-top" aria-hidden="true">45</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-fraction" aria-label="15 over 4"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-mixed" aria-label="3 and 3 over 4"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></span></p><p class="mx-equation"><span class="mx-mixed" aria-label="2 and 1 over 4"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> ÷ <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> = <span class="mx-fraction" aria-label="9 over 4"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">4</span></span> ÷ <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="9 over 4"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">4</span></span> × <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="18 over 12"><span class="mx-top" aria-hidden="true">18</span><span class="mx-bottom" aria-hidden="true">12</span></span> = <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span></p></div>
<h3>Choose the appropriate final form</h3>
<p>Simplify the fraction. If it is greater than one and not a whole number, convert it back to a mixed number. If it is less than one, leave it as a proper fraction. If it is a whole number, write the whole number alone.</p>
<div class="mx-model"><p><span class="mx-fraction" aria-label="12 over 8"><span class="mx-top" aria-hidden="true">12</span><span class="mx-bottom" aria-hidden="true">8</span></span> = <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> (mixed number)</p><p><span class="mx-fraction" aria-label="6 over 8"><span class="mx-top" aria-hidden="true">6</span><span class="mx-bottom" aria-hidden="true">8</span></span> = <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> (proper fraction)</p><p><span class="mx-fraction" aria-label="12 over 4"><span class="mx-top" aria-hidden="true">12</span><span class="mx-bottom" aria-hidden="true">4</span></span> = 3 (whole number)</p></div>
<h3>Explore all four operations</h3>
<p>Choose two positive mixed numbers and an operation. Use the fraction bars to convert each mixed number. Calculate with improper fractions, then express the answer in its simplest appropriate form. Subtraction in this activity is limited to non-negative results.</p>
<div class="uf-explorer" id="mc-explorer">
<label class="uf-field" for="mc-op">Operation<select id="mc-op"><option value="+">Add</option><option value="-">Subtract</option><option value="*">Multiply</option><option value="/">Divide</option></select></label>
<div class="mc-operand-controls"><div class="mc-operand"><h4>First mixed number</h4><label class="uf-field" for="mc-w">Whole-number part<select id="mc-w"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option></select></label><label class="uf-field" for="mc-d">Denominator<select id="mc-d"><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></label><label class="uf-field" for="mc-a">Numerator <output id="mc-aout" for="mc-a">1</output><input id="mc-a" type="range" min="1" max="2" step="1" value="1"></label></div><div class="mc-operand"><h4>Second mixed number</h4><label class="uf-field" for="mc-v">Whole-number part<select id="mc-v"><option value="1" selected>1</option><option value="2">2</option><option value="3">3</option></select></label><label class="uf-field" for="mc-e">Denominator<select id="mc-e"><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></label><label class="uf-field" for="mc-b">Numerator <output id="mc-bout" for="mc-b">1</output><input id="mc-b" type="range" min="1" max="1" step="1" value="1"></label></div></div>
<div class="uf-panel"><div id="mc-model"></div><p class="fa-equation" id="mc-equation"></p><p id="mc-intro" class="uf-feedback" role="status" aria-live="polite"></p>
<div class="uf-step" id="mc-step1" hidden><h4>1. Convert both mixed numbers</h4><form id="mc-convert-form" novalidate><div class="mc-conversion"><div class="mc-conv-card"><span class="mc-conv-label" id="mc-label-a"></span><div id="mc-convert-a"></div></div><div class="mc-conv-card"><span class="mc-conv-label" id="mc-label-b"></span><div id="mc-convert-b"></div></div></div><button class="uf-btn" type="submit">Check conversions</button></form><p id="mc-convert-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="mc-step2" hidden><h4>2. Calculate with improper fractions</h4><p class="mc-method" id="mc-method"></p><p class="mc-work" id="mc-working"></p><form id="mc-raw-form" novalidate><div class="fa-entry-row"><div id="mc-raw-entry"></div><button class="uf-btn" type="submit">Check calculation</button></div></form><p id="mc-raw-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="mc-step3" hidden><h4>3. Give the simplest appropriate form</h4><p class="uf-heading" id="mc-simplify-label"></p><form id="mc-simple-form" novalidate><div class="fa-entry-row"><div id="mc-simple-entry"></div><button class="uf-btn" type="submit">Check final answer</button></div></form><p id="mc-simple-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div><div class="fa-final" id="mc-result" aria-live="polite"></div></div>
<button class="uf-btn secondary" type="button" id="mc-reset">Reset activity</button><noscript><p>The interactive activity requires JavaScript. Use the static models and worked examples instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> multiplying or dividing the whole-number parts and fractional parts separately. For example, <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> × <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> ≠ <span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span>. Convert first: <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span> × <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="9 over 4"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-mixed" aria-label="2 and 1 over 4"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span>.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall converting mixed numbers to improper fractions and the four operations with fractions.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function calculate(w,a,d,v,b,e,op){
 if(![w,a,d,v,b,e].every(Number.isSafeInteger)||w<1||w>3||v<1||v>3||d<2||d>6||e<2||e>6||a<1||a>=d||b<1||b>=e||!['+','-','*','/'].includes(op))throw Error('Choose two positive mixed numbers.');
 const A=w*d+a,B=v*e+b;
 if(op==='-'&&A*e<B*d)throw Error('Use non-negative subtraction.');
 let n,k,x,y,l;
 if(op==='+'||op==='-'){l=d/gcd(d,e)*e;x=A*l/d;y=B*l/e;n=op==='+'?x+y:x-y;k=l;}
 else if(op==='*'){n=A*B;k=d*e;}
 else{n=A*e;k=d*B;}
 const g=gcd(n,k),sn=n/g,sd=k/g;
 return {w,a,d,v,b,e,op,A,B,n,k,x,y,l,sn,sd,whole:Math.floor(sn/sd),rem:sn%sd};
}
function read(v){v=String(v).trim();return /^\d{1,5}$/.test(v)?Number(v):null;}
function bridgeValue(n,d){return read(n)!==null&&read(d)!==null?String(n).trim()+'/'+String(d).trim():'';}
function parse(s){const m=String(s).match(/^(\d{1,5})\/(\d{1,5})$/);return m&&Number(m[2])>0?{n:Number(m[1]),d:Number(m[2])}:null;}


function mixedBridge(w,n,d){return read(w)!==null&&read(n)!==null&&read(d)!==null?String(w).trim()+' '+bridgeValue(n,d):'';}
function gradeConversions(m,s,t){
 const a=parse(s),b=parse(t);
 if(!a||!b)return {status:'retry',message:'Enter two fractions with positive denominators.'};
 if(a.n===m.A&&a.d===m.d&&b.n===m.B&&b.d===m.e)return {status:'correct',message:'Correct. Both mixed numbers are now improper fractions.'};
 if(a.n*m.d===a.d*m.A&&b.n*m.e===b.d*m.B)return {status:'form',message:'The values are equivalent. At this step, retain each original denominator before simplifying.'};
 return {status:'retry',message:'Multiply each whole-number part by its denominator, then add its numerator. Keep the original denominators.'};
}
function gradeRaw(m,s){
 const v=parse(s);if(!v)return {status:'retry',message:'Enter a numerator and a positive denominator.'};
 if(v.n===m.n&&v.d===m.k)return {status:'correct',message:'Correct. Now express the result in its simplest appropriate form.'};
 if(v.n*m.k===v.d*m.n)return {status:'form',message:'The value is equivalent. Use the shown calculation to write the fraction before simplifying.'};
 return {status:'retry',message:m.op==='+'||m.op==='-'?'Add or subtract the equivalent numerators and keep the common denominator.':'Multiply the numerators and multiply the denominators in the shown calculation.'};
}
function gradeFinal(m,s){
 if(m.sd===1)return read(s)===m.sn?{status:'correct',message:'Correct. The result is a whole number.'}:{status:'retry',message:'Divide the numerator by the denominator to find the whole number.'};
 if(m.whole===0){const v=parse(s);if(!v)return {status:'retry',message:'Enter a numerator and positive denominator.'};
  if(v.n===m.sn&&v.d===m.sd)return {status:'correct',message:'Correct. The fraction is in lowest terms.'};
  if(v.n*m.sd===m.sn*v.d)return {status:'form',message:'The value is equivalent, but simplify the fraction further.'};
  return {status:'retry',message:'Divide the numerator and denominator by the same common factor.'};
 }
 const a=String(s).match(/^(\d{1,5}) (\d{1,5})\/(\d{1,5})$/);
 if(!a||Number(a[3])===0)return {status:'retry',message:'Enter a whole number, numerator and positive denominator.'};
 const w=Number(a[1]),n=Number(a[2]),d=Number(a[3]);
 if(n>=d||w!==m.whole)return {status:'retry',message:'Divide the numerator by the denominator. Use the quotient as the whole-number part and a proper fractional remainder.'};
 if((w*d+n)*m.sd!==m.sn*d)return {status:'retry',message:'Check the remaining fractional part.'};
 if(gcd(n,d)!==1)return {status:'form',message:'The value is equivalent, but simplify the fractional part further.'};
 return {status:'correct',message:'Correct. The mixed number is in simplest form.'};
}
function modelCells(w,n,d){return Array.from({length:w+1},(_,i)=>Array.from({length:d},(_,j)=>i<w||j<n));}
function sym(op){return {'+':'+','-':'−','*':'×','/':'÷'}[op];}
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
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry,.mc-mixed-entry,.mx-fraction-entry'))return;
 for(const child of [...node.childNodes])formatNode(child);
}
const displaySelectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback,.answer-hint';
function formatDisplays(){for(const e of document.querySelectorAll(displaySelectors))formatNode(e);}
if(typeof module==='object'&&module.exports)module.exports={calculate,gradeConversions,gradeRaw,gradeFinal,modelCells,bridgeValue,mixedBridge,tokens};
if(typeof document==='undefined')return;
const enhanced=[];
function fractionEntry(label){
 const box=el('div','ni-fraction-entry'),top=el('div','ni-entry-num'),bottom=el('div','ni-entry-den'),n=el('input','ni-entry-field'),d=el('input','ni-entry-field');
 for(const [node,caption] of [[n,'Numerator'],[d,'Denominator']]){node.type='text';node.inputMode='numeric';node.autocomplete='off';node.maxLength=5;node.setAttribute('aria-label',label+' '+caption);}
 top.append(el('span','ni-entry-label','Numerator'),n);bottom.append(d,el('span','ni-entry-label','Denominator'));box.append(top,el('div','ni-entry-rule'),bottom);
 return {box,fields:[n,d],read:()=>bridgeValue(n.value,d.value)};
}

function mixedEntry(label){
 const box=el('div','mc-mixed-entry'),wrap=el('div','mc-whole-entry'),w=el('input','ni-entry-field'),f=fractionEntry(label);
 w.type='text';w.inputMode='numeric';w.autocomplete='off';w.maxLength=5;w.setAttribute('aria-label',label+' Whole number');wrap.append(el('span','ni-entry-label','Whole'),w);box.append(wrap,f.box);
 return {box,fields:[w,...f.fields],read:()=>mixedBridge(w.value,f.fields[0].value,f.fields[1].value)};
}
function enhance(control,isMixed){
 if(!control||control.dataset.niReady==='true')return;const source=control.querySelector('.input-wrap input');if(!source)return;
 control.dataset.niReady='true';control.classList.add('ni-enhanced');source.setAttribute('tabindex','-1');source.setAttribute('aria-hidden','true');
 const entry=(isMixed?mixedEntry:fractionEntry)(source.getAttribute('aria-label')||'Answer'),hint=control.querySelector('.answer-hint');
 if(hint){hint.textContent=isMixed?'Enter the whole number and simplified fractional part.':'Enter the numerator and denominator in lowest terms.';hint.before(entry.box);}else control.append(entry.box);
 function sync(){for(const f of entry.fields)f.removeAttribute('aria-invalid');source.value=entry.read();source.dispatchEvent(new Event('input',{bubbles:true}));}
 for(const f of entry.fields)f.addEventListener('input',sync);enhanced.push({control,source,...entry});
}
function enhanceAll(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}const fields=card.querySelector('.answer-fields');if(!fields)continue;
  if(spec.answer_type==='fraction')enhance(fields.querySelector('.answer-control'),spec.required_form==='mixed_number');
  else if(spec.answer_type==='multi_part'){const rows=fields.querySelectorAll('.multi-row');(spec.parts||[]).forEach((p,i)=>{if(p.answer_type==='fraction')enhance(rows[i]?.querySelector('.answer-control'),p.required_form==='mixed_number');});}
 }
}
function setup(){
 enhanceAll();formatDisplays();
 if(typeof MutationObserver==='function')new MutationObserver(()=>{enhanceAll();formatDisplays();for(const x of enhanced){const inv=x.source.getAttribute('aria-invalid')==='true';for(const f of x.fields){if(inv&&f.getAttribute('aria-invalid')!=='true')f.setAttribute('aria-invalid','true');if(!inv&&f.getAttribute('aria-invalid')!==null)f.removeAttribute('aria-invalid');}}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid']});
 document.getElementById('reset')?.addEventListener('click',()=>{for(const x of enhanced)if(x.control.closest('#practice'))for(const f of x.fields){f.value='';f.removeAttribute('aria-invalid');}});



 const panel=document.getElementById('mc-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#mc-'+id),w=get('w'),v=get('v'),d=get('d'),e=get('e'),a=get('a'),b=get('b'),op=get('op'),aout=get('aout'),bout=get('bout'),models=get('model'),equation=get('equation'),intro=get('intro'),step1=get('step1'),convertForm=get('convert-form'),convertA=get('convert-a'),convertB=get('convert-b'),labelA=get('label-a'),labelB=get('label-b'),convertFeedback=get('convert-feedback'),step2=get('step2'),method=get('method'),working=get('working'),rawForm=get('raw-form'),rawEntry=get('raw-entry'),rawFeedback=get('raw-feedback'),step3=get('step3'),simpleForm=get('simple-form'),simpleEntry=get('simple-entry'),simpleFeedback=get('simple-feedback'),simplifyLabel=get('simplify-label'),result=get('result'),reset=get('reset');
 let m=null,convOK=false,rawOK=false,first=null,second=null,rawField=null,simpleField=null;
 function say(node,msg,status=''){node.textContent=msg;node.dataset.outcome=status==='form'?'retry':status;}
 function drawModel(w,n,d,second){
  const area=el('div','mc-model'+(second?' mc-second':'')),label=el('p','mc-model-label',second?'Second number: ':'First number: ');label.append(mixed(w,n,d));models.append(label);
  for(const [i,row] of modelCells(w,n,d).entries()){const box=el('div','mc-whole'),bar=el('div','mx-bar');bar.style.setProperty('--parts',d);bar.setAttribute('role','img');bar.setAttribute('aria-label',row.filter(Boolean).length+' of '+d+' equal parts shaded');for(const yes of row)bar.append(el('span','mx-segment'+(yes?' mx-shaded':'')));box.append(bar,el('p','mx-bar-caption',i<w?'Complete whole':'Fractional part'));area.append(box);}
  models.append(area);
 }
 function clearSimple(){rawOK=false;step3.hidden=true;simpleEntry.replaceChildren();simpleField=null;result.replaceChildren();say(simpleFeedback,'');}
 function clearRaw(){convOK=false;step2.hidden=true;rawEntry.replaceChildren();working.replaceChildren();method.textContent='';rawField=null;say(rawFeedback,'');clearSimple();}
 function addEntry(container,label,onChange,kind='fraction'){
  container.replaceChildren();let f;
  if(kind==='whole'){const input=el('input','ni-decimal');input.type='text';input.inputMode='numeric';input.maxLength=5;input.setAttribute('aria-label',label);f={box:input,fields:[input],read:()=>input.value};}
  else f=(kind==='mixed'?mixedEntry:fractionEntry)(label);
  container.append(f.box);for(const x of f.fields)x.addEventListener('input',()=>{for(const el of f.fields)el.removeAttribute('aria-invalid');onChange();});return f;
 }
 function load(){
  clearRaw();m=null;first=second=null;step1.hidden=true;convertA.replaceChildren();convertB.replaceChildren();say(convertFeedback,'');
  a.max=String(Number(d.value)-1);b.max=String(Number(e.value)-1);a.value=String(Math.max(1,Math.min(Number(a.value),Number(d.value)-1)));b.value=String(Math.max(1,Math.min(Number(b.value),Number(e.value)-1)));aout.textContent=a.value;bout.textContent=b.value;
  const W=Number(w.value),V=Number(v.value),A=Number(a.value),B=Number(b.value),D=Number(d.value),E=Number(e.value);
  models.replaceChildren();drawModel(W,A,D,false);drawModel(V,B,E,true);equation.replaceChildren();equation.append(mixed(W,A,D),document.createTextNode(' '+sym(op.value)+' '),mixed(V,B,E));
  try{m=calculate(W,A,D,V,B,E,op.value);}catch{say(intro,'For subtraction, choose a first mixed number at least as large as the second.','retry');return;}
  say(intro,'Convert the two mixed numbers to improper fractions.');step1.hidden=false;
  labelA.replaceChildren();labelA.append(mixed(m.w,m.a,m.d),document.createTextNode(' = '));labelB.replaceChildren();labelB.append(mixed(m.v,m.b,m.e),document.createTextNode(' = '));
  const change=()=>{clearRaw();say(convertFeedback,'Check both conversions.');};
  first=addEntry(convertA,'First improper fraction',change);second=addEntry(convertB,'Second improper fraction',change);
  say(convertFeedback,'Multiply each whole-number part by the denominator and add the numerator. Retain the original denominator.');
 }
 function final(){
  result.replaceChildren();result.append(mixed(m.w,m.a,m.d),document.createTextNode(' '+sym(m.op)+' '),mixed(m.v,m.b,m.e),document.createTextNode(' = '),frac(m.n,m.k));
  if(m.sd===1)result.append(document.createTextNode(' = '+m.sn));
  else if(m.whole>0)result.append(document.createTextNode(' = '),mixed(m.whole,m.rem,m.sd));
  else if(m.sn!==m.n||m.sd!==m.k)result.append(document.createTextNode(' = '),frac(m.sn,m.sd));
 }
 convertForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!first||!second)return;clearRaw();
  const g=gradeConversions(m,first.read(),second.read());say(convertFeedback,g.message,g.status);
  if(g.status!=='correct'){for(const f of [...first.fields,...second.fields])f.setAttribute('aria-invalid','true');return;}
  for(const f of [...first.fields,...second.fields])f.removeAttribute('aria-invalid');convOK=true;step2.hidden=false;
  working.append(frac(m.A,m.d),document.createTextNode(' '+sym(m.op)+' '),frac(m.B,m.e));
  if(m.op==='+'||m.op==='-'){method.textContent='Use the lowest common denominator '+m.l+'. '+(m.op==='+'?'Add':'Subtract')+' the equivalent numerators.';working.append(document.createTextNode(' = '),frac(m.x,m.l),document.createTextNode(' '+sym(m.op)+' '),frac(m.y,m.l));}
  else if(m.op==='/'){method.textContent='Multiply by the reciprocal of the second improper fraction.';working.append(document.createTextNode(' = '),frac(m.A,m.d),document.createTextNode(' × '),frac(m.e,m.B));}
  else method.textContent='Multiply across the numerator and denominator.';
  rawField=addEntry(rawEntry,'Calculation before simplifying',()=>{clearSimple();say(rawFeedback,'Check the calculated fraction.');});say(rawFeedback,'Write the calculation result before simplifying.');
 });
 rawForm.addEventListener('submit',ev=>{ev.preventDefault();if(!convOK||!rawField)return;clearSimple();const g=gradeRaw(m,rawField.read());say(rawFeedback,g.message,g.status);
  if(g.status!=='correct'){for(const f of rawField.fields)f.setAttribute('aria-invalid','true');return;}
  for(const f of rawField.fields)f.removeAttribute('aria-invalid');rawOK=true;step3.hidden=false;
  const kind=m.sd===1?'whole':m.whole>0?'mixed':'fraction',description=kind==='whole'?'a whole number':kind==='mixed'?'a mixed number in simplest form':'a proper fraction in lowest terms';
  simplifyLabel.replaceChildren();simplifyLabel.append(document.createTextNode('Write '),frac(m.n,m.k),document.createTextNode(' as '+description+'.'));
  simpleField=addEntry(simpleEntry,'Final answer',()=>{result.replaceChildren();say(simpleFeedback,'Check the final answer.');},kind);
  say(simpleFeedback,kind==='whole'?'Divide the numerator by the denominator.':kind==='mixed'?'Divide to find complete wholes and the fractional remainder. Simplify the fractional part.':'Simplify the fraction if possible.');
 });
 simpleForm.addEventListener('submit',ev=>{ev.preventDefault();if(!rawOK||!simpleField)return;const g=gradeFinal(m,simpleField.read());say(simpleFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct'){for(const f of simpleField.fields)f.removeAttribute('aria-invalid');final();}else for(const f of simpleField.fields)f.setAttribute('aria-invalid','true');});
 for(const x of [a,b])x.addEventListener('input',load);for(const x of [w,v,d,e,op])x.addEventListener('change',load);
 reset.addEventListener('click',()=>{w.value='2';v.value='1';d.value='3';e.value='2';a.max='2';b.max='1';a.value='1';b.value='1';op.value='+';load();});load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
