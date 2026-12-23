---
layout: skill
title: Mixed Fraction Calculations and Word Problems
skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--mixed-fraction-calculations-and-word-problems
objective: Select and combine fraction operations in numerical and contextual problems, following the order of operations and interpreting the answer appropriately.
hero:
  left: (2 1/2 − 3/4) × 2/3
  right: 1 1/6
  caption: Work out the brackets first; then multiply and simplify.
video_id: ''
video_title: Mixed fraction calculations and word problems
video_plan:
- Recall the four fraction operations and mixed-number conversion. Emphasise that multiplication and division have equal priority, as do addition and subtraction.
- Compare 1/2 + 3/4 × 2/3 with (1/2 + 3/4) × 2/3. Explain why brackets change which quantity is multiplied.
- Translate a contextual problem into an expression. Use a bar model to show the difference between a fraction of the original amount and a fraction of what remains.
- Use a second example that subtracts a repeated quantity from a total. Show how intermediate results should remain exact.
- Interpret division answers in context, distinguishing fractional piece-lengths from the number of complete pieces and the length left over.
examples:
- heading: Follow the order of operations
  prompt: Calculate 1/2 + 3/4 × 2/3.
  steps:
  - 'Multiply before adding: 3/4 × 2/3 = 6/12 = 1/2.'
  - 'Then add: 1/2 + 1/2 = 1.'
  answer: '1'
  note: Do not automatically work from left to right when operations have different priorities.
- heading: Calculate a fraction of the remainder
  prompt: A jug contains 3 1/2 litres. First, 1 1/4 litres are poured out. Then 2/3 of what remains is poured out. How much is poured out the second time?
  steps:
  - 'Subtract the first amount: 3 1/2 − 1 1/4 = 14/4 − 5/4 = 9/4.'
  - 'Multiply the remainder by 2/3: 9/4 × 2/3 = 18/12 = 3/2.'
  - Convert to a mixed number.
  answer: 1 1/2 litres
  note: The fraction applies to the remainder, not to the original amount.
- heading: Subtract a repeated quantity
  prompt: There are 5 1/4 kg of flour. Three batches each require 1 1/6 kg. How much flour remains?
  steps:
  - 'Multiply the amount per batch by three: 3 × 7/6 = 21/6 = 7/2.'
  - 'Subtract from the total: 21/4 − 7/2 = 21/4 − 14/4 = 7/4.'
  - Convert to a mixed number.
  answer: 1 3/4 kg
  note: The expression is 5 1/4 − 3 × 1 1/6. Multiply before subtracting.
- heading: Interpret complete groups and remainders
  prompt: A strip is 4 1/2 m long. After 3/4 m is removed, it is cut into full pieces of length 2/3 m. How many full pieces can be cut, and how much is left?
  steps:
  - 'Remaining length: 4 1/2 − 3/4 = 15/4 m.'
  - 'Find piece-lengths: 15/4 ÷ 2/3 = 45/8 = 5 5/8.'
  - There are 5 full pieces. Their length is 5 × 2/3 = 10/3 m.
  - 'Leftover length: 15/4 − 10/3 = 45/12 − 40/12 = 5/12 m.'
  answer: 5 full pieces; 5/12 m left
  note: The fractional part of the quotient is a fraction of a piece, not a length in metres.
diagnostic:
- prompt: Which operation should be performed first in 2/3 + 1/4 × 3/5?
  options:
  - text: 2/3 + 1/4
    correct: false
    feedback: Multiplication has higher priority than addition.
  - text: 1/4 × 3/5
    correct: true
    feedback: Correct. Multiply first, then add.
  - text: 2/3 × 3/5
    correct: false
    feedback: These factors are not grouped together.
  - text: 2/3 + 3/5
    correct: false
    feedback: Use the expression as written.
- prompt: A container holds 2 1/2 litres. 1/2 litre is removed, then 3/4 of the remainder is used. Which expression finds the amount used in the second step?
  options:
  - text: 2 1/2 × 3/4 − 1/2
    correct: false
    feedback: This takes a fraction of the original amount before subtracting.
  - text: 2 1/2 − 1/2 × 3/4
    correct: false
    feedback: Without brackets, only the half litre is multiplied.
  - text: (2 1/2 − 1/2) × 3/4
    correct: true
    feedback: Correct. Subtract first to find the remainder, then multiply.
  - text: (2 1/2 − 1/2) ÷ 3/4
    correct: false
    feedback: Finding a fraction of an amount requires multiplication.
- prompt: A board is 2 3/4 m long. A full piece is 1/2 m. Dividing gives 5 1/2 piece-lengths. How much board remains after cutting the 5 complete pieces?
  options:
  - text: 1/2 m
    correct: false
    feedback: The fractional part of the quotient is half of a piece, not half a metre.
  - text: 5/2 m
    correct: false
    feedback: This is the length used by the five pieces.
  - text: 3/4 m
    correct: false
    feedback: Subtract the length used from the original board.
  - text: 1/4 m
    correct: true
    feedback: Correct. Half of a half-metre piece is one quarter of a metre.
practice:
- heading: Calculate in the correct order
  items:
  - prompt: Calculate 2/3 + 1/4 × 4/5. Give your answer as a fraction in lowest terms.
    answer: 13/15
    solution: 'Multiply first: 1/4 × 4/5 = 1/5. Then 2/3 + 1/5 = 10/15 + 3/15 = 13/15.'
    answer_type: fraction
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  - prompt: Calculate (3/4 + 1/2) × 2/3. Give your answer as a fraction in lowest terms.
    answer: 5/6
    solution: 'Brackets first: 3/4 + 1/2 = 5/4. Multiply: 5/4 × 2/3 = 10/12 = 5/6.'
    answer_type: fraction
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  - prompt: Calculate 2 1/4 − 3/5 ÷ 2/3. Give your answer as a mixed number in simplest form.
    answer: 1 7/20
    solution: 'Divide first: 3/5 ÷ 2/3 = 3/5 × 3/2 = 9/10. Then 9/4 − 9/10 = 45/20 − 18/20 = 27/20 = 1 7/20.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Calculate (1 1/2 − 2/3) ÷ 5/6. Give your answer as a whole number.
    answer: '1'
    solution: 'Brackets first: 3/2 − 2/3 = 9/6 − 4/6 = 5/6. Dividing 5/6 by 5/6 gives 1.'
    answer_type: integer
- heading: Select operations in context
  items:
  - prompt: A bottle contains 2 1/4 litres. 3/4 litre is removed. Then 2/3 of the remaining liquid is used. How much is used in the second step? Give your answer as a whole number of litres.
    answer: '1'
    solution: The remainder is 9/4 − 3/4 = 6/4 = 3/2. Then 3/2 × 2/3 = 1 litre.
    answer_type: integer
  - prompt: A cyclist travels 3 3/4 km, then travels 2/5 of that distance. Find the total distance as a mixed number of kilometres in simplest form.
    answer: 5 1/4
    solution: 'Second distance: 15/4 × 2/5 = 3/2. Total: 15/4 + 3/2 = 21/4 = 5 1/4 km.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: A bag contains 6 1/2 kg of seeds. Four trays each need 3/4 kg. Find the mass left as a mixed number of kilograms in simplest form.
    answer: 3 1/2
    solution: 'Four trays use 4 × 3/4 = 3 kg. Remaining: 6 1/2 − 3 = 3 1/2 kg.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: A book has 240 pages. A reader reads 1/3 of the book on Monday and 1/4 of the remaining pages on Tuesday. How many pages are unread?
    answer: '120'
    solution: 'Monday: 240 × 1/3 = 80. 160 remain. Tuesday: 160 × 1/4 = 40. Unread: 160 − 40 = 120 pages.'
    answer_type: integer
- heading: Multi-step calculations and interpretation
  items:
  - prompt: A piece of ribbon is 5 1/2 m long. A length of 3/4 m is removed. How many complete 2/3 m pieces can be cut from the remaining ribbon? Give a whole number.
    answer: '7'
    solution: 'Remaining length: 11/2 − 3/4 = 19/4. Divide: 19/4 × 3/2 = 57/8 = 7 1/8 piece-lengths. There are 7 complete pieces.'
    answer_type: integer
  - prompt: The ribbon in the previous question has 7 complete pieces of length 2/3 m cut from its remaining 4 3/4 m. How much ribbon remains? Give your answer as a fraction of a metre in lowest terms.
    answer: 1/12
    solution: 'Subtract the used length: 19/4 − 7 × 2/3 = 57/12 − 56/12 = 1/12 m.'
    answer_type: fraction
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  - prompt: A tank contains 8 1/4 litres. One third of the contents is removed, then 1 1/2 litres are added. Find the final volume as a whole number of litres.
    answer: '7'
    solution: 'After removing one third, two thirds remain: 33/4 × 2/3 = 11/2. Add 3/2: 11/2 + 3/2 = 7 litres.'
    answer_type: integer
  - prompt: A recipe uses 3/4 kg of flour for one batch. A baker makes 2 1/2 batches and has 3 1/4 kg of flour initially. Find the mass remaining as a mixed number of kilograms in simplest form.
    answer: 1 3/8
    solution: 'Used: 3/4 × 5/2 = 15/8. Remaining: 13/4 − 15/8 = 26/8 − 15/8 = 11/8 = 1 3/8 kg.'
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
challenge:
  prompt: A rope is 7 1/2 m long. First, 1/5 of the original length is removed. Then 2/3 of the remaining length is removed. The rest is cut into full pieces, each 3/8 m long. Find the length removed in the first step, the length available just before cutting the full pieces, the number of full pieces and the final leftover length. Give lengths in their simplest appropriate form (mixed numbers for non-whole lengths greater than one metre).
  answer_type: multi_part
  parts:
  - label: Length removed first (m)
    answer: 1 1/2
    answer_type: fraction
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - label: Length available before cutting (m)
    answer: '2'
    answer_type: integer
  - label: Number of complete pieces
    answer: '5'
    answer_type: integer
  - label: Final leftover length (m)
    answer: 1/8
    answer_type: fraction
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
  solution: |-
    First removed: 15/2 × 1/5 = 3/2 = 1 1/2 m. The remaining rope is 6 m.
    After removing 2/3 of 6 m, one third remains: 6 × 1/3 = 2 m.
    Divide by 3/8: 2 × 8/3 = 16/3 = 5 1/3 piece-lengths. There are 5 complete pieces.
    They use 5 × 3/8 = 15/8 m. The leftover is 2 − 15/8 = 1/8 m.
related:
- kind: Prerequisite
  title: Calculating with Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--calculating-with-mixed-numbers
  description: Convert mixed numbers and use the four fraction operations.
- kind: Prerequisite
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Decide which calculation to perform first.
- kind: Related skill
  title: Multi-Step Ratio Problems
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--ratio-problem-solving--multi-step-ratio-problems
  description: Select and combine operations in ratio contexts.
- kind: Related skill
  title: Dividing Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--dividing-fractions
  description: Interpret division as counting groups, including partial groups.
- kind: Related skill
  title: Multiplying Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--multiplying-fractions
  description: Find a fraction of a fractional amount.
- kind: Next skill
  title: Adding and Subtracting Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--adding-and-subtracting-decimals
  description: Move on to the decimal calculation skills.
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





.mc-mixed-entry{display:inline-flex;align-items:center;gap:8px;margin:6px 0}
.mc-whole-entry{display:flex;flex-direction:column;align-items:center;width:72px;gap:4px}
.mc-mixed-entry .ni-fraction-entry{width:80px}
.wp-visual{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;max-width:580px;margin:10px 0}
.wp-model .mx-bar{height:38px}
.wp-first-used{background:#9faab3}.wp-second-used{background:#137f78}.wp-left{background:#e1b45f}.wp-empty{background:#f5f8fa}
.wp-context{font-weight:650;color:#23445e;font-size:1.08rem;line-height:1.65}
.wp-choices{display:grid;gap:8px;margin:10px 0}
.wp-option{display:flex;align-items:center;gap:8px;border:1px solid #b8cbd2;border-radius:8px;padding:10px;background:#f7fafb;cursor:pointer;color:#23445e;font-weight:750;font-size:1.03rem;line-height:1.65}
.wp-option:has(input:checked){border-color:#137f78;background:#e4f3ee;box-shadow:0 0 0 1px #137f78}
.wp-option input{accent-color:#087c73;flex-shrink:0}
.wp-option .wp-expression{display:inline;overflow-wrap:anywhere}
.wp-steps{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr));margin:10px 0}
.wp-step-box{padding:9px;background:#f7fafb;border:1px solid #d3e0e4;border-radius:8px;color:#23445e;font-weight:700;line-height:1.55}
.wp-step-box .wp-amount{font-size:1.14rem;color:#075d55;margin-top:5px}
.wp-answer-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:10px 0}
.wp-unit{font-weight:750;color:#526877}
.wp-piece-fields{display:flex;gap:16px;align-items:flex-end;flex-wrap:wrap;margin:10px 0}
.wp-piece-field{display:flex;flex-direction:column;align-items:flex-start;gap:7px}
.wp-piece-field label{font-weight:750;color:#23445e}
.wp-section-label{font-size:.86rem;font-weight:700;color:#526877;margin:4px 0}
.wp-toolbar{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}
.wp-toolbar select{width:235px;max-width:100%}
@media(max-width:420px){.wp-visual{gap:4px}.wp-model .mx-bar{height:30px}.wp-option{padding:7px;gap:6px}}
</style>
<div class="knowledge-text">
<h3>Choose the order of operations</h3>
<p>Calculate inside brackets first. Multiplication and division have equal priority: work from left to right if both occur at the same level. Addition and subtraction also have equal priority, after multiplication and division. Convert mixed numbers to improper fractions where helpful and keep intermediate results exact.</p>
<div class="mx-model"><p>Compare two similar-looking expressions.</p><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> + <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> × <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> + <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = 1</p><p>Multiply before adding.</p><p class="mx-equation">(<span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> + <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span>) × <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span> × <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span></p><p>Brackets change which amount is multiplied.</p></div>
<h3>Identify the quantity a fraction is acting on</h3>
<p>A jug contains <span class="mx-mixed" aria-label="3 and 1 over 2"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> litres. First, <span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> litres are poured out. Then <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> of what remains is poured out. Find how much is poured out the second time.</p>
<div class="mx-model"><p>Each small section is one quarter of a litre.</p><div class="wp-visual wp-model"><div><div class="mx-bar" style="--parts:4" role="img" aria-label="Litre 1, four quarter-litre cells"><span class="mx-segment wp-first-used"></span><span class="mx-segment wp-first-used"></span><span class="mx-segment wp-first-used"></span><span class="mx-segment wp-first-used"></span></div><p class="mx-bar-caption">Litre 1</p></div><div><div class="mx-bar" style="--parts:4" role="img" aria-label="Litre 2, four quarter-litre cells"><span class="mx-segment wp-first-used"></span><span class="mx-segment wp-second-used"></span><span class="mx-segment wp-second-used"></span><span class="mx-segment wp-second-used"></span></div><p class="mx-bar-caption">Litre 2</p></div><div><div class="mx-bar" style="--parts:4" role="img" aria-label="Litre 3, four quarter-litre cells"><span class="mx-segment wp-second-used"></span><span class="mx-segment wp-second-used"></span><span class="mx-segment wp-second-used"></span><span class="mx-segment wp-left"></span></div><p class="mx-bar-caption">Litre 3</p></div><div><div class="mx-bar" style="--parts:4" role="img" aria-label="Litre 4, four quarter-litre cells"><span class="mx-segment wp-left"></span><span class="mx-segment wp-left"></span><span class="mx-segment wp-empty"></span><span class="mx-segment wp-empty"></span></div><p class="mx-bar-caption">Litre 4</p></div></div><div class="fa-legend"><span><i class="wp-first-used"></i>First pour</span><span><i class="wp-second-used"></i>Second pour</span><span><i class="wp-left"></i>Left in jug</span><span><i class="wp-empty"></i>Not part of original amount</span></div><p>After the first pour, nine quarter-litres remain. The second pour is two thirds of those nine sections, or six quarter-litres.</p><p class="mx-equation">(<span class="mx-mixed" aria-label="3 and 1 over 2"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> − <span class="mx-mixed" aria-label="1 and 1 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span>) × <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="9 over 4"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">4</span></span> × <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="3 over 2"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-mixed" aria-label="1 and 1 over 2"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span> litres</p><p>The second pour is <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> of the remainder, not of the original amount.</p></div>
<h3>Translate a word problem into a calculation</h3>
<div class="wp-steps"><div class="wp-step-box">Identify the starting amount and what the question asks.</div><div class="wp-step-box">Choose the operations and use brackets if needed.</div><div class="wp-step-box">Calculate each step exactly, then simplify and check the units.</div></div>
<div class="mx-model"><p>A bag holds <span class="mx-mixed" aria-label="5 and 1 over 4"><span class="mx-whole" aria-hidden="true">5</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> kg of flour. Three batches each use <span class="mx-mixed" aria-label="1 and 1 over 6"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span></span> kg. How much flour remains?</p><p class="mx-equation"><span class="mx-mixed" aria-label="5 and 1 over 4"><span class="mx-whole" aria-hidden="true">5</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> − 3 × <span class="mx-mixed" aria-label="1 and 1 over 6"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="21 over 4"><span class="mx-top" aria-hidden="true">21</span><span class="mx-bottom" aria-hidden="true">4</span></span> − <span class="mx-fraction" aria-label="7 over 2"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="7 over 4"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-mixed" aria-label="1 and 3 over 4"><span class="mx-whole" aria-hidden="true">1</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> kg</p><p>Multiply the amount per batch by the number of batches before subtracting.</p></div>
<h3>Interpret the quotient in context</h3>
<p>When cutting complete pieces, a fractional part of the quotient refers to a fraction of one piece. It is not automatically the length left over.</p>
<div class="mx-model"><p>A board of length <span class="mx-mixed" aria-label="2 and 3 over 4"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> m is cut into pieces, each <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> m long.</p><p class="mx-equation"><span class="mx-mixed" aria-label="2 and 3 over 4"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> ÷ <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="11 over 4"><span class="mx-top" aria-hidden="true">11</span><span class="mx-bottom" aria-hidden="true">4</span></span> × <span class="mx-fraction" aria-label="2 over 1"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">1</span></span> = <span class="mx-fraction" aria-label="11 over 2"><span class="mx-top" aria-hidden="true">11</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-mixed" aria-label="5 and 1 over 2"><span class="mx-whole" aria-hidden="true">5</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span></p><p>There are five complete pieces. Half of one piece is <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> × <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> m left over.</p></div>
<h3>Explore contextual fraction calculations</h3>
<p>Choose a problem type and try different numbers. Select a calculation, work out the intermediate amount, find the exact result, and interpret the quotient when cutting complete pieces.</p>
<div class="uf-explorer" id="wp-explorer">
<div class="wp-toolbar"><label class="uf-field" for="wp-type">Problem type<select id="wp-type"><option value="remainder">Fraction of the remainder</option><option value="total">Fraction of an original amount</option><option value="batches">Repeated quantities</option><option value="pieces">Complete pieces and leftover</option></select></label><button type="button" class="uf-btn secondary" id="wp-new">New numbers</button></div>
<div class="uf-panel">
<p class="wp-context" id="wp-prompt"></p>
<div class="uf-step"><h4>1. Choose the correct calculation</h4><form id="wp-choice-form" novalidate><div class="wp-choices" id="wp-choices" role="radiogroup" aria-label="Choose a calculation"></div><button type="submit" class="uf-btn">Check calculation</button></form><p id="wp-choice-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="wp-step2" hidden><h4>2. Calculate the intermediate amount</h4><p id="wp-mid-prompt"></p><p class="fa-equation" id="wp-mid-expression"></p><form id="wp-mid-form" novalidate><div class="wp-answer-row"><div id="wp-mid-entry"></div><span class="wp-unit" id="wp-mid-unit"></span><button type="submit" class="uf-btn">Check intermediate answer</button></div></form><p id="wp-mid-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="wp-step3" hidden><h4>3. Calculate the exact result</h4><p id="wp-final-prompt"></p><p class="fa-equation" id="wp-final-expression"></p><form id="wp-final-form" novalidate><div class="wp-answer-row"><div id="wp-final-entry"></div><span class="wp-unit" id="wp-final-unit"></span><button type="submit" class="uf-btn">Check result</button></div></form><p id="wp-final-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="wp-step4" hidden><h4>4. Interpret the result</h4><p>How many complete pieces can be cut, and what length is left? The fractional part of the quotient is a fraction of one piece.</p><form id="wp-piece-form" novalidate><div class="wp-piece-fields"><div class="wp-piece-field"><label for="wp-count">Complete pieces</label><input class="ni-decimal" id="wp-count" type="text" inputmode="numeric" maxlength="5" autocomplete="off"></div><div class="wp-piece-field"><label>Leftover length (m)</label><div id="wp-left-entry"></div></div></div><button class="uf-btn" type="submit">Check interpretation</button></form><p id="wp-piece-feedback" class="uf-feedback" role="status" aria-live="polite"></p></div>
<div class="fa-final" id="wp-result" aria-live="polite"></div></div>
<button class="uf-btn secondary" type="button" id="wp-reset">Restart this problem</button><noscript><p>The interactive activity requires JavaScript. Use the worked examples and practice questions instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> using the fraction of the wrong quantity, or rounding an intermediate result. Use brackets to show the correct starting amount and keep fractions exact until the final answer.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall calculating with mixed numbers, the four fraction operations and the order of operations.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return Math.abs(a);}
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw Error('Invalid fraction');const g=gcd(n,d);return {n:n/g,d:d/g};}
function add(a,b){return rat(a.n*b.d+b.n*a.d,a.d*b.d);}
function sub(a,b){return rat(a.n*b.d-b.n*a.d,a.d*b.d);}
function mul(a,b){return rat(a.n*b.n,a.d*b.d);}
function div(a,b){if(b.n<=0)throw Error('Divisor must be positive');return rat(a.n*b.d,a.d*b.n);}
function equal(a,b){return a.n*b.d===a.d*b.n;}
function pretty(a){const w=Math.floor(a.n/a.d),r=a.n%a.d;if(!r)return String(w);return w?w+' '+r+'/'+a.d:r+'/'+a.d;}
function kind(a){return a.d===1?'whole':a.n>a.d?'mixed':'fraction';}
function formatName(a){return kind(a)==='whole'?'a whole number':kind(a)==='mixed'?'a mixed number in simplest form':'a fraction in lowest terms';}
function read(v){v=String(v).trim();return /^\d{1,5}$/.test(v)?Number(v):null;}
function bridgeValue(n,d){return read(n)!==null&&read(d)!==null?String(n).trim()+'/'+String(d).trim():'';}
function parse(s){const m=String(s).match(/^(\d{1,5})\/(\d{1,5})$/);return m&&Number(m[2])>0?{n:Number(m[1]),d:Number(m[2])}:null;}


function mixedBridge(w,n,d){return read(w)!==null&&read(n)!==null&&read(d)!==null?String(w).trim()+' '+bridgeValue(n,d):'';}

function grade(target,s){
 const k=kind(target);
 if(k==='whole'){const n=read(s);return n===target.n?{status:'correct',message:'Correct.'}:{status:'retry',message:'Recheck the calculation. Enter the whole number.'};}
 if(k==='fraction'){
  const x=parse(s);if(!x)return {status:'retry',message:'Enter a numerator and a positive denominator.'};
  if(x.n*target.d!==x.d*target.n)return {status:'retry',message:'Recheck your calculation using exact fractions.'};
  if(gcd(x.n,x.d)!==1)return {status:'form',message:'Correct value. Simplify to lowest terms.'};
  return {status:'correct',message:'Correct.'};
 }
 const m=String(s).match(/^(\d{1,5}) (\d{1,5})\/(\d{1,5})$/);
 if(!m||Number(m[3])===0)return {status:'retry',message:'Enter a whole number, numerator and positive denominator.'};
 const w=Number(m[1]),n=Number(m[2]),d=Number(m[3]);
 if(n<=0||n>=d||(w*d+n)*target.d!==target.n*d)return {status:'retry',message:'Recheck the calculation and the whole-number and fractional parts.'};
 if(gcd(n,d)!==1)return {status:'form',message:'Correct value. Simplify the fractional part.'};
 return {status:'correct',message:'Correct.'};
}
const types=['remainder','total','batches','pieces'];
const ranges={
 remainder:[[[7,2],[9,4],[11,3],[13,4]],[[3,4],[1,2],[5,4]],[[2,3],[3,5],[3,4]]],
 total:[[[15,4],[5,2],[10,3],[13,4]],[[2,5],[1,2],[3,4],[3,5]]],
 batches:[[[21,4],[13,2],[29,4],[8,1]],[[7,6],[3,4],[5,4]],[[2,1],[3,1],[4,1]]],
 pieces:[[[9,2],[11,2],[17,4],[15,4]],[[3,4],[1,2],[5,4]],[[2,3],[3,4],[5,8],[4,5]]]
};
function count(type){return ranges[type].reduce((p,a)=>p*a.length,1);}
function scenario(type,index=0){
 if(!types.includes(type)||!Number.isSafeInteger(index)||index<0)throw Error('Unknown problem');
 let i=index%count(type),params=ranges[type].map(row=>{const value=row[i%row.length];i=Math.floor(i/row.length);return rat(...value);});
 const [A,B,C]=params,a=pretty(A),b=pretty(B),c=C?pretty(C):'';
 let result,mid,midExp,finalExp,prompt,midPrompt,finalPrompt,unit,finalUnit,options,feedback,full,left,conclusion;
 if(type==='remainder'){
  mid=sub(A,B);result=mul(mid,C);midExp=a+' − '+b;finalExp=pretty(mid)+' × '+c;
  prompt='A jug contains '+a+' litres. '+b+' litres are poured out. Then '+c+' of what remains is poured out. How much is poured out the second time?';
  options=['('+a+' − '+b+') × '+c,a+' − '+b+' × '+c,'('+a+' − '+b+') ÷ '+c];
  feedback=['Correct. Find the remainder first, then multiply by the fraction.','Without brackets only the first amount removed is multiplied.','Finding a fraction of the remainder requires multiplication.'];
  midPrompt='How much liquid remains after the first pour?';finalPrompt='How much is poured out the second time?';unit=finalUnit='litres';conclusion=pretty(result)+' litres are poured out the second time.';
 }else if(type==='total'){
  mid=mul(A,B);result=add(A,mid);midExp=a+' × '+b;finalExp=a+' + '+pretty(mid);
  prompt='A cyclist travels '+a+' km in the first stage. The second stage is '+b+' of the first stage’s distance. Find the total distance.';
  options=[a+' + '+a+' × '+b,a+' − '+a+' × '+b,'('+a+' + '+a+') × '+b];
  feedback=['Correct. Find the second-stage distance and add it to the first.','The cyclist travels both stages, so add their lengths.','Only the second stage is a fraction of the first.'];
  midPrompt='Find the distance travelled in the second stage.';finalPrompt='Find the total distance travelled.';unit=finalUnit='km';conclusion='Total distance: '+pretty(result)+' km.';
 }else if(type==='batches'){
  mid=mul(B,C);result=sub(A,mid);midExp=c+' × '+b;finalExp=a+' − '+pretty(mid);
  prompt='A baker has '+a+' kg of flour. '+c+' batches each require '+b+' kg. How much flour remains?';
  options=[a+' − '+c+' × '+b,'('+a+' − '+b+') × '+c,a+' − '+c+' ÷ '+b];
  feedback=['Correct. Multiply the number of batches by the amount per batch, then subtract.','The total remaining after one batch is not repeated.','To find the total used, multiply, rather than divide.'];
  midPrompt='How much flour is used for all the batches?';finalPrompt='How much flour remains?';unit=finalUnit='kg';conclusion='Flour remaining: '+pretty(result)+' kg.';
 }else{
  mid=sub(A,B);result=div(mid,C);midExp=a+' − '+b;finalExp=pretty(mid)+' ÷ '+c;
  full=Math.floor(result.n/result.d);left=sub(mid,mul(rat(full),C));
  prompt='A ribbon is '+a+' m long. '+b+' m is removed. The rest is cut into pieces, each '+c+' m long. Find the number of complete pieces and the length left over.';
  options=['('+a+' − '+b+') ÷ '+c,a+' − '+b+' ÷ '+c,'('+a+' − '+b+') × '+c];
  feedback=['Correct. First find the remaining length, then divide by one piece’s length.','Find the entire remaining length before dividing.','Use division to count how many piece-lengths fit.'];
  midPrompt='What length remains after the first cut?';finalPrompt='How many piece-lengths fit in the remaining ribbon, including any partial piece?';unit='m';finalUnit='piece-lengths';conclusion=full+' complete pieces; '+pretty(left)+' m left over.';
 }
 const correctIndex=(index+types.indexOf(type))%3;
 const rotated=options.map((_,j)=>({text:options[(j-correctIndex+3)%3],feedback:feedback[(j-correctIndex+3)%3],correct:j===correctIndex}));
 return {type,index,params,A,B,C,prompt,mid,result,midExp,finalExp,midPrompt,finalPrompt,unit,finalUnit,options:rotated,correctIndex,full,left,conclusion};
}
function gradeChoice(m,index){if(!Number.isInteger(index)||index<0||index>2)return {status:'retry',message:'Choose one calculation first.'};const o=m.options[index];return {status:o.correct?'correct':'retry',message:o.feedback};}
function gradePieces(m,countAnswer,leftAnswer){
 if(m.type!=='pieces')throw Error('Not a cutting problem');
 if(read(countAnswer)!==m.full)return {status:'retry',message:'Count full pieces only. Use the whole-number part of the exact quotient.'};
 const g=grade(m.left,leftAnswer);if(g.status!=='correct')return {status:g.status,message:g.status==='form'?g.message:'Find the actual leftover length: remaining length minus the length of the complete pieces.'};
 return {status:'correct',message:'Correct. You have interpreted both the count and leftover length.'};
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
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry,.mc-mixed-entry,.mx-fraction-entry'))return;
 for(const child of [...node.childNodes])formatNode(child);
}
const displaySelectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback,.answer-hint';
function formatDisplays(){for(const e of document.querySelectorAll(displaySelectors))formatNode(e);}
if(typeof module==='object'&&module.exports)module.exports={rat,add,sub,mul,div,equal,pretty,kind,grade,types,count,scenario,gradeChoice,gradePieces,bridgeValue,mixedBridge,tokens};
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




 const panel=document.getElementById('wp-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#wp-'+id),type=get('type'),next=get('new'),reset=get('reset'),prompt=get('prompt'),choices=get('choices'),choiceForm=get('choice-form'),choiceFeedback=get('choice-feedback'),step2=get('step2'),midPrompt=get('mid-prompt'),midExp=get('mid-expression'),midEntry=get('mid-entry'),midUnit=get('mid-unit'),midForm=get('mid-form'),midFeedback=get('mid-feedback'),step3=get('step3'),finalPrompt=get('final-prompt'),finalExp=get('final-expression'),finalEntry=get('final-entry'),finalUnit=get('final-unit'),finalForm=get('final-form'),finalFeedback=get('final-feedback'),step4=get('step4'),pieceForm=get('piece-form'),pieceCount=get('count'),leftEntry=get('left-entry'),pieceFeedback=get('piece-feedback'),result=get('result');
 let m=null,index=0,selected=-1,choiceOK=false,midOK=false,finalOK=false,midField=null,finalField=null,leftField=null,radios=[];
 function say(node,msg,status=''){node.textContent=msg;node.dataset.outcome=status==='form'?'retry':status;}
 function show(node,text){node.replaceChildren();for(const t of tokens(text)){node.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));}}
 function addEntry(container,label,target,onChange){
  container.replaceChildren();let f;const k=kind(target);
  if(k==='whole'){const input=el('input','ni-decimal');input.type='text';input.inputMode='numeric';input.maxLength=5;input.setAttribute('aria-label',label);f={box:input,fields:[input],read:()=>input.value};}
  else f=(k==='mixed'?mixedEntry:fractionEntry)(label);
  container.append(f.box);for(const x of f.fields)x.addEventListener('input',()=>{for(const el of f.fields)el.removeAttribute('aria-invalid');onChange();});return f;
 }
 function clearPieces(){finalOK=false;step4.hidden=true;leftEntry.replaceChildren();pieceCount.value='';pieceCount.removeAttribute('aria-invalid');leftField=null;result.replaceChildren();say(pieceFeedback,'');}
 function clearFinal(){midOK=false;step3.hidden=true;finalEntry.replaceChildren();finalField=null;say(finalFeedback,'');clearPieces();}
 function clearMid(){choiceOK=false;step2.hidden=true;midEntry.replaceChildren();midField=null;say(midFeedback,'');clearFinal();}
 function finalResult(){show(result,m.conclusion);}
 function load(){
  clearMid();selected=-1;m=scenario(type.value,index);show(prompt,m.prompt);choices.replaceChildren();radios=[];
  m.options.forEach((o,i)=>{const label=el('label','wp-option'),input=el('input'),caption=el('span','wp-expression');input.type='radio';input.name='wp-calc-choice';input.value=String(i);show(caption,o.text);label.append(input,caption);choices.append(label);radios.push(input);
   input.addEventListener('change',()=>{selected=i;clearMid();say(choiceFeedback,'Check the selected calculation.');});
  });
  say(choiceFeedback,'Choose the expression that matches the problem.');
 }
 choiceForm.addEventListener('submit',ev=>{ev.preventDefault();clearMid();const g=gradeChoice(m,selected);say(choiceFeedback,g.message,g.status);if(g.status!=='correct')return;
  choiceOK=true;step2.hidden=false;show(midPrompt,m.midPrompt+' Give your answer as '+formatName(m.mid)+'.');show(midExp,m.midExp);midUnit.textContent=m.unit;
  midField=addEntry(midEntry,'Intermediate answer',m.mid,()=>{clearFinal();say(midFeedback,'Check the intermediate amount.');});say(midFeedback,'Calculate this part first.');
 });
 midForm.addEventListener('submit',ev=>{ev.preventDefault();if(!choiceOK||!midField)return;clearFinal();const g=grade(m.mid,midField.read());say(midFeedback,g.message,g.status);if(g.status!=='correct'){for(const f of midField.fields)f.setAttribute('aria-invalid','true');return;}
  for(const f of midField.fields)f.removeAttribute('aria-invalid');midOK=true;step3.hidden=false;show(finalPrompt,m.finalPrompt+' Give your answer as '+formatName(m.result)+'.');show(finalExp,m.finalExp);finalUnit.textContent=m.finalUnit;
  finalField=addEntry(finalEntry,'Exact result',m.result,()=>{clearPieces();say(finalFeedback,'Check the exact result.');});say(finalFeedback,'Use the intermediate amount to complete the calculation.');
 });
 finalForm.addEventListener('submit',ev=>{ev.preventDefault();if(!midOK||!finalField)return;clearPieces();const g=grade(m.result,finalField.read());say(finalFeedback,g.message,g.status);if(g.status!=='correct'){for(const f of finalField.fields)f.setAttribute('aria-invalid','true');return;}
  for(const f of finalField.fields)f.removeAttribute('aria-invalid');finalOK=true;
  if(m.type!=='pieces'){finalResult();return;}
  step4.hidden=false;leftField=addEntry(leftEntry,'Leftover length in metres',m.left,()=>{result.replaceChildren();say(pieceFeedback,'Check the interpretation.');});say(pieceFeedback,'Enter the number of complete pieces and the leftover length as '+formatName(m.left)+'.');
 });
 pieceCount.addEventListener('input',()=>{result.replaceChildren();pieceCount.removeAttribute('aria-invalid');say(pieceFeedback,'Check the interpretation.');});
 pieceForm.addEventListener('submit',ev=>{ev.preventDefault();if(!finalOK||!leftField)return;const g=gradePieces(m,pieceCount.value,leftField.read());say(pieceFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct'){pieceCount.removeAttribute('aria-invalid');for(const f of leftField.fields)f.removeAttribute('aria-invalid');finalResult();}else{if(read(pieceCount.value)!==m.full)pieceCount.setAttribute('aria-invalid','true');else for(const f of leftField.fields)f.setAttribute('aria-invalid','true');}});
 type.addEventListener('change',()=>{index=0;load();});next.addEventListener('click',()=>{index=(index+1)%count(type.value);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
