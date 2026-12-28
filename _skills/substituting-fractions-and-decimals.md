---
layout: skill
title: Substituting Fractions and Decimals
skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-fractions-and-decimals
objective: Evaluate algebraic expressions by substituting fractional and decimal values, following the correct order of operations and keeping answers exact.
hero:
  left: 3𝑥+2
  right: 7⁄2
  caption: When 𝑥=1⁄2, write 3×(1⁄2)+2 before evaluating.
video_id: ''
video_title: Substituting fractions and decimals
video_plan:
- 'Recap substitution: replace every occurrence of each variable with its assigned value.'
- Use decimals in linear expressions, writing the full calculation before evaluating.
- Use brackets to keep a substituted fraction together, particularly in a product or quotient.
- Use equivalent fractions with a common denominator when adding or subtracting fractions; multiply or divide using the appropriate fraction rules.
- For mixed representations, convert fractions and decimals into a common exact form. Do not round a recurring or non-terminating value.
- Include negative fractional or decimal values, preserving their signs with brackets.
examples:
- heading: Substitute a decimal
  prompt: Evaluate 4𝑎 when 𝑎=0.35.
  steps:
  - 'Replace a with the given decimal: 4×0.35.'
  - 'Multiply: 4×0.35=1.4.'
  answer: '1.4'
  note: The coefficient 4 means multiplication, not addition.
- heading: Substitute a fraction and use operation priority
  prompt: Evaluate 3𝑥+2 when 𝑥=1⁄2.
  steps:
  - 'Substitute: 3×(1⁄2)+2.'
  - 'Multiply first: 3⁄2+2.'
  - 'Write 2 as 4⁄2, then add: 3⁄2+4⁄2=7⁄2.'
  answer: 7⁄2
  note: The exact value may also be written as the decimal 3.5.
- heading: Add fractions with different denominators
  prompt: Evaluate 𝑝+1⁄4 when 𝑝=2⁄3.
  steps:
  - 'Substitute: 2⁄3+1⁄4.'
  - 'Use a common denominator of 12: 8⁄12+3⁄12.'
  - 'Add the numerators: 8⁄12+3⁄12=11⁄12.'
  answer: 11⁄12
  note: Keep the exact fraction instead of rounding a recurring decimal.
- heading: Divide by a fraction
  prompt: Evaluate 𝑥⁄𝑦 when 𝑥=3⁄4 and 𝑦=1⁄2.
  steps:
  - 'Substitute: (3⁄4)⁄(1⁄2).'
  - 'Divide by a fraction by multiplying by its reciprocal: (3⁄4)×2.'
  - 'Multiply and simplify: 6⁄4=3⁄2.'
  answer: 3⁄2
  note: Only the divisor is inverted. A quotient with a fractional numerator and denominator is still a division.
- heading: Mix decimals and fractions
  prompt: Evaluate 2𝑝+𝑞 when 𝑝=0.6 and 𝑞=3⁄4.
  steps:
  - 'Substitute: 2×0.6+3⁄4.'
  - 'Multiply first: 1.2+3⁄4.'
  - Use exact decimals since 3⁄4=0.75.
  - 'Add: 1.2+0.75=1.95.'
  answer: '1.95'
  note: An equivalent exact fraction is 39⁄20. Choose a representation that makes the calculation straightforward.
diagnostic:
- prompt: Evaluate 3𝑥+0.5 when 𝑥=0.4.
  options:
  - text: '2.7'
    correct: false
    feedback: This adds 0.4 and 0.5 before multiplying. Multiply first.
  - text: '1.7'
    correct: true
    feedback: 'Correct: 3×0.4+0.5=1.7.'
  - text: '3.9'
    correct: false
    feedback: The coefficient 3 means multiply 0.4 by 3, not add 3.
  - text: '1.2'
    correct: false
    feedback: The multiplication is correct; remember to add 0.5.
- prompt: Evaluate 𝑥+1⁄3 when 𝑥=1⁄2.
  options:
  - text: 2⁄5
    correct: false
    feedback: Do not add the denominators. Find a common denominator.
  - text: 2⁄6
    correct: false
    feedback: The denominator is 6, but the fractions must first be made equivalent to sixths.
  - text: 5⁄6
    correct: true
    feedback: 'Correct: 1⁄2+1⁄3=3⁄6+2⁄6=5⁄6.'
  - text: 1⁄6
    correct: false
    feedback: That is the product, not the sum.
- prompt: Evaluate 𝑎⁄𝑏 when 𝑎=2⁄3 and 𝑏=1⁄4.
  options:
  - text: 8⁄3
    correct: true
    feedback: 'Correct: (2⁄3)⁄(1⁄4)=(2⁄3)×4=8⁄3.'
  - text: 1⁄6
    correct: false
    feedback: This multiplies by the divisor instead of its reciprocal.
  - text: 3⁄8
    correct: false
    feedback: This is the reciprocal of the correct answer.
  - text: 2⁄7
    correct: false
    feedback: Do not add the denominators when dividing fractions.
practice:
- heading: Substitute decimal values
  items:
  - prompt: Evaluate 𝑥+1.8 when 𝑥=0.7.
    solution: 0.7+1.8=2.5.
    answer_type: fraction
    answer: '2.5'
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 5𝑎 when 𝑎=0.36.
    solution: 5×0.36=1.8.
    answer_type: fraction
    answer: '1.8'
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 4𝑚−0.3 when 𝑚=0.65.
    solution: 4×0.65−0.3=2.6−0.3=2.3.
    answer_type: fraction
    answer: '2.3'
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 𝑛⁄4+0.2 when 𝑛=1.6.
    solution: 1.6⁄4+0.2=0.4+0.2=0.6.
    answer_type: fraction
    answer: '0.6'
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
- heading: Substitute fraction values
  items:
  - prompt: Evaluate 6𝑝 when 𝑝=2⁄3.
    solution: 6×(2⁄3)=12⁄3=4.
    answer_type: fraction
    answer: '4'
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 𝑞+1⁄5 when 𝑞=3⁄4.
    solution: 3⁄4+1⁄5=15⁄20+4⁄20=19⁄20.
    answer_type: fraction
    answer: 19/20
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 2𝑟−1⁄3 when 𝑟=3⁄4.
    solution: 2×(3⁄4)−1⁄3=3⁄2−1⁄3=9⁄6−2⁄6=7⁄6.
    answer_type: fraction
    answer: 7/6
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 𝑠⁄3 when 𝑠=4⁄5.
    solution: (4⁄5)⁄3=(4⁄5)×(1⁄3)=4⁄15.
    answer_type: fraction
    answer: 4/15
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
- heading: Combine fraction, decimal and negative values
  items:
  - prompt: Evaluate 2𝑥+𝑦 when 𝑥=0.6 and 𝑦=1⁄3.
    solution: 2×0.6+1⁄3=1.2+1⁄3=6⁄5+1⁄3=18⁄15+5⁄15=23⁄15.
    answer_type: fraction
    answer: 23/15
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 𝑎𝑏 when 𝑎=3⁄4 and 𝑏=0.8.
    solution: (3⁄4)×0.8=(3⁄4)×(4⁄5)=3⁄5. The exact decimal is 0.6.
    answer_type: fraction
    answer: 3/5
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 3𝑝−2𝑞 when 𝑝=−0.5 and 𝑞=1⁄4.
    solution: 3×(−0.5)−2×(1⁄4)=−1.5−0.5=−2.
    answer_type: fraction
    answer: '-2'
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 𝑎⁄𝑏+1⁄6 when 𝑎=2⁄3 and 𝑏=4⁄5.
    solution: (2⁄3)⁄(4⁄5)+1⁄6=(2⁄3)×(5⁄4)+1⁄6=5⁄6+1⁄6=1.
    answer_type: fraction
    answer: '1'
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
challenge:
  prompt: Let 𝑥=1⁄4 and 𝑦=0.5. (a) Write the numerical calculation for 3𝑥+𝑦 without evaluating, using the given fraction and decimal. (b) Evaluate it exactly. (c) Evaluate 𝑦⁄𝑥+1⁄3 exactly. Explain why it is helpful to leave the answer to part (c) as a fraction.
  answer_type: multi_part
  parts:
  - label: a) Unevaluated calculation
    answer_type: algebra
    answer: 3*(1/4)+0.5
    variables: []
    substitution_form: true
    input_hint: Use × or * and / for the fraction. Do not evaluate yet.
  - label: b) Exact value
    answer_type: fraction
    answer: 5/4
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  - label: c) Exact value
    answer_type: fraction
    answer: 7/3
    evaluated_rational: true
    input_hint: Enter an exact fraction, decimal or mixed number. Use / for a fraction.
  solution: (a) 3×(1⁄4)+0.5. (b) 3⁄4+1⁄2=5⁄4 (or 1.25). (c) 0.5⁄(1⁄4)+1⁄3=(1⁄2)×4+1⁄3=2+1⁄3=7⁄3. The decimal representation recurs; the fraction gives the exact value without rounding.
related:
- kind: Prerequisite
  title: Substituting Positive Integers
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-positive-integers
  description: Replace letters with their assigned values.
- kind: Prerequisite
  title: Adding and Subtracting Fractions with Different Denominators
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-different-denominators
  description: Find a common denominator before adding or subtracting.
- kind: Prerequisite
  title: Adding and Subtracting Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--adding-and-subtracting-decimals
  description: Calculate with decimal place value.
- kind: Related skill
  title: Substituting Negative Numbers
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-negative-numbers
  description: Preserve the sign of a negative value using brackets.
- kind: Next skill
  title: Substitution into Expressions with Powers and Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substitution-into-expressions-with-powers-and-brackets
  description: Apply grouping and index priority when substituting.
- kind: Related skill
  title: Adding and Subtracting Algebraic Fractions
  skill_id: skill-algebra--algebraic-notation-and-expressions--algebraic-fractions--adding-and-subtracting-algebraic-fractions
  description: Extend fraction arithmetic to algebraic expressions.
---
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.sfd-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.sfd-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.sfd-field{display:grid;gap:5px;flex:1;min-width:150px;color:#415b70;font-weight:650;font-size:.85rem}.sfd-field select,.sfd-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.sfd-field input{font-size:1.15rem}.sfd-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.sfd-btn.secondary{background:#fff;color:#1c6b86}.sfd-btn:disabled,.sfd-keyline button:disabled{opacity:.48;cursor:not-allowed}.sfd-btn:focus-visible,.sfd-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.sfd-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.sfd-model-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:10px;margin:12px 0}.sfd-model-card{border:1px solid #c6dce0;border-top:4px solid var(--tile-border);background:#fff;padding:12px;border-radius:10px;min-width:0}.sfd-model-heading{font-weight:700;color:#254356;margin:0 0 7px;font-size:1.05rem}.sfd-tiles{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.sfd-tile{display:inline-flex;align-items:center;justify-content:center;min-width:31px;height:33px;border:1px solid var(--tile-border);border-radius:5px;background:var(--tile-bg);color:var(--tile-ink);font-weight:700;font-size:1.1rem;box-sizing:border-box}.sfd-tile.constant{min-width:25px;height:25px;font-size:.9rem}.sfd-model-card.v0,.sfd-tile.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.sfd-model-card.v1,.sfd-tile.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.sfd-model-card.v2,.sfd-tile.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.sfd-model-card.constant,.sfd-tile.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.sfd-group-expression{font-size:1.2rem;color:#23445e;margin:8px 0}.sfd-combined{margin:10px 0 0;padding-top:8px;border-top:1px solid #d6e4e9;font-size:1.35rem;color:#07584f;font-weight:700}.sfd-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.sfd-result .sfd-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.sfd-result[hidden]{display:none!important}.sfd-small{font-size:.85rem;color:#526877;margin:6px 0}.sfd-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.sfd-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.sfd-feedback[data-state=retry]{background:#fff1e3;color:#944511}.sfd-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.sfd-keyline span{display:contents}.sfd-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer}.sfd-table{border-collapse:collapse;width:100%;margin:10px 0}.sfd-table th,.sfd-table td{border:1px solid #cedee6;text-align:center;padding:10px}.sfd-table th{background:#edf5fa;color:#23445e}.sfd-table td{background:white}.sfd-table math{font-size:1.13em}.sfd-step-label{font-size:.88rem;font-weight:700;color:#416175}.sfd-model-card .sfd-tiles:not(:first-of-type){border-top:1px dashed #d5e1e5;padding-top:5px}
@media(max-width:560px){.sfd-box{padding:10px}.sfd-controls{align-items:stretch}.sfd-btn{flex:1}.sfd-model-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sfd-tile{min-width:27px;height:29px}.sfd-table th,.sfd-table td{padding:6px;font-size:.83rem}}

.sfd-tile.negative{background:#fff0f0;color:#8c3034;border-color:#ca767c;border-style:dashed}.sfd-tile.positive{border-style:solid}.sfd-pair-list{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.sfd-pair{display:flex;align-items:center;gap:3px;background:#f2f2f2;border:1px dashed #85939e;border-radius:6px;padding:3px}.sfd-pair .sfd-tile{opacity:.67;text-decoration:line-through}.sfd-pair-label{font-size:.72rem;font-weight:700;color:#53677a}.sfd-no-tiles{color:#526877;font-size:.9rem;padding:7px 0}.sfd-pair-summary{font-size:.86rem;color:#415b70;margin:8px 0}.sfd-sign-legend{display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:.86rem;color:#415b70;margin:10px 0}.sfd-sign-legend>span{display:flex;align-items:center;gap:5px}

.sfd-model-card.v3,.sfd-tile.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.sfd-model-card.v4,.sfd-tile.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}
.sfd-model-grid{grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr))}.sfd-term-chip{border:1px solid var(--tile-border);border-radius:7px;background:var(--tile-bg);color:var(--tile-ink);min-height:42px;padding:6px 9px;font-size:1.12rem;display:inline-flex;align-items:center;justify-content:center}.sfd-term-chip.negative{border-style:dashed}.sfd-chipline{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.sfd-structure{display:inline-block;background:#f5f8fa;border:1px solid #d7e3e8;color:#34556a;border-radius:6px;padding:5px 9px;margin:5px 0}.sfd-term-chip,.sfd-structure{white-space:nowrap}.sfd-term-chip.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.sfd-term-chip.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.sfd-term-chip.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.sfd-term-chip.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.sfd-term-chip.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}.sfd-term-chip.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.sfd-neutral-card{border-top-color:#92aebb}.sfd-neutral-card .sfd-term-chip{--tile-bg:#f1f6f9;--tile-border:#9bb8c7;--tile-ink:#244259}.sfd-combined{overflow-wrap:anywhere}.sfd-model-heading math{font-size:1.11em}

.sfd-value-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}.sfd-value-card{background:#fff;border:1px solid #b6d0df;border-radius:7px;padding:8px 13px;font-size:1.14rem;color:#23445e}.sfd-model-grid{grid-template-columns:1fr}.sfd-step-card{display:grid;grid-template-columns:minmax(90px,.6fr) minmax(0,1.5fr);gap:10px;align-items:center;border:1px solid #c6dce0;background:#fff;border-radius:9px;padding:12px}.sfd-step-card.current{border-color:#28917e;background:#f1f9f6}.sfd-step-title{font-size:.9rem;font-weight:700;color:#38576b}.sfd-step-math{font-size:clamp(1.12rem,3.3vw,1.55rem);color:#173451;overflow:auto;min-width:0}.sfd-step-description{grid-column:1/-1;color:#526877;font-size:.86rem}.sfd-assignment{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}.sfd-assignment math{font-size:1.15em}.sfd-static-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));gap:10px;margin:12px 0}.sfd-static-card{background:#fff;border:1px solid #c6dce0;border-radius:10px;padding:12px;text-align:center;color:#23445e}.sfd-static-card .sfd-static-math{font-size:1.3rem;margin:8px 0}.sfd-static-card .sfd-small{font-weight:650}.sfd-keyline button{min-width:36px}
@media(max-width:560px){.sfd-step-card{grid-template-columns:1fr}.sfd-step-description{grid-column:1}.sfd-step-math{text-align:center}}
</style>
<div class="knowledge-text">
<h3>Replace each letter with its exact value</h3><p>Substitution works in the same way for fractions and decimals as for integers. Write each value in place of its letter and show multiplication explicitly. Brackets keep a substituted fraction or negative value together.</p>
<div class="sfd-model-grid"><div class="sfd-step-card"><div class="sfd-step-title">Expression</div><div class="sfd-step-math">3𝑥+2</div><p class="sfd-step-description">Given 𝑥=1⁄2.</p></div><div class="sfd-step-card"><div class="sfd-step-title">Substitute</div><div class="sfd-step-math">3×(1⁄2)+2</div><p class="sfd-step-description">Put the fraction in place of x.</p></div><div class="sfd-step-card"><div class="sfd-step-title">Multiply first</div><div class="sfd-step-math">3⁄2+2</div><p class="sfd-step-description">Multiplication has priority over addition.</p></div><div class="sfd-step-card current"><div class="sfd-step-title">Evaluate exactly</div><div class="sfd-step-math">7⁄2</div><p class="sfd-step-description">Add using a common denominator; 3.5 is also exact.</p></div></div>
<h3>Which representation should you use?</h3><p>When values are decimals, decimal arithmetic may be simplest. When values are fractions, calculate with fractions. If both appear, choose a common representation. Use exact fractions whenever a decimal would recur.</p>
<table class="sfd-table"><thead><tr><th scope="col">Expression</th><th scope="col">Given value</th><th scope="col">Substitute</th><th scope="col">Exact value</th></tr></thead><tbody><tr><td>4𝑎</td><td>𝑎=0.35</td><td>4×0.35</td><td>1.4</td></tr><tr><td>𝑝+1⁄4</td><td>𝑝=2⁄3</td><td>2⁄3+1⁄4</td><td>11⁄12</td></tr><tr><td>3𝑟</td><td>𝑟=−0.4</td><td>3×(−0.4)</td><td>−1.2</td></tr><tr><td>𝑎⁄𝑏</td><td>𝑎=3⁄4, 𝑏=1⁄2</td><td>(3⁄4)⁄(1⁄2)</td><td>3⁄2</td></tr><tr><td>𝑥+𝑦</td><td>𝑥=0.6, 𝑦=1⁄3</td><td>3⁄5+1⁄3</td><td>14⁄15</td></tr></tbody></table>
<p>For addition and subtraction of fractions, use a common denominator. Multiply fractions by multiplying their numerators and denominators, then simplify. Divide by a fraction by multiplying by its reciprocal. Always apply multiplication and division before addition and subtraction.</p>
<div class="sfd-box"><h4>Interactive substitution explorer</h4><p>Choose an example and change the fraction or decimal values. Step through the substitution and calculation in order.</p>
<div class="sfd-controls"><label class="sfd-field" for="sfd-preset">Expression<select id="sfd-preset"><option value="0">Decimal addition</option><option value="1">Multiply a decimal</option><option value="2">Multiply then add</option><option value="3">Add fractions</option><option value="4">Mixed representations</option><option value="5">Product of two fractions</option><option value="6">Divide a decimal by an integer</option><option value="7">Divide by a fraction</option></select></label><button type="button" class="sfd-btn secondary" id="sfd-model-reset">Reset model</button></div><div id="sfd-inputs" class="sfd-controls"></div><div id="sfd-expression" class="sfd-equation">𝑥+1.6</div><div id="sfd-values" class="sfd-value-row"></div><p class="sfd-step-label" id="sfd-model-status" role="status"></p><div class="sfd-model-grid" id="sfd-model"></div><div class="sfd-result" id="sfd-result" hidden>Evaluated value<div class="sfd-equation" id="sfd-result-expression"></div></div><div class="sfd-controls"><button type="button" class="sfd-btn secondary" id="sfd-back" disabled>Previous step</button><button type="button" class="sfd-btn" id="sfd-forward">Substitute values</button></div></div>
<h3>Practise substituting values</h3><div class="sfd-box"><div class="sfd-controls"><label class="sfd-field" for="sfd-mode">Practice type<select id="sfd-mode"><option value="decimal">Decimal values</option><option value="fraction">Fraction values</option><option value="mixed">Mixed fractions and decimals</option><option value="division">Division and multi-step</option><option value="all" selected>All questions</option></select></label><button class="sfd-btn secondary" type="button" id="sfd-reset">Reset practice</button></div><p class="sfd-small" id="sfd-round" aria-live="polite">Question 1</p><div class="sfd-equation" id="sfd-question" aria-live="polite"></div><div id="sfd-question-values" class="sfd-value-row"></div>
<form id="sfd-answer-form" novalidate><label class="sfd-field" for="sfd-answer">Evaluated value<input type="text" id="sfd-answer" autocomplete="off" spellcheck="false" maxlength="40" placeholder="e.g. 3/4 or 0.75"></label><div class="sfd-keyline" id="sfd-keys"><button type="button" data-insert="/" aria-label="Insert fraction slash">/</button><button type="button" data-insert="." aria-label="Insert decimal point">.</button><button type="button" data-insert="−" aria-label="Insert minus">−</button></div><div id="sfd-preview" class="sfd-equation" aria-label="Notation preview" hidden></div><p class="sfd-small">Enter the exact evaluated integer, decimal, fraction or mixed number. Equivalent exact forms are accepted; do not round.</p><div class="sfd-controls"><button class="sfd-btn" type="submit" id="sfd-check">Check answer</button><button class="sfd-btn secondary" type="button" id="sfd-reveal">Reveal answer</button><button class="sfd-btn" type="button" id="sfd-next" disabled>Next question</button></div></form><p class="sfd-feedback" id="sfd-feedback" role="status"></p><p class="sfd-small" id="sfd-score" aria-live="polite">First answers correct: 0 / 0</p><p class="sfd-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> losing a fraction bar or negative sign; confusing multiplication with addition; adding denominators; multiplying by the divisor instead of its reciprocal; rounding an exact answer too soon.</div><div class="recap" id="prerequisite"><strong>Before you begin:</strong> substitute positive and negative integers accurately; recall fraction and decimal arithmetic and the priority of operations.</div></div>
<script>
/* Page-local algebra notation rendering and preview; original marking data is unchanged. */
(function(){
'use strict';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const supers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-'};
const deitalic=s=>String(s).replace(/[\u{1D434}-\u{1D467}ℎ]/gu,c=>c.normalize('NFKC'));
function normalize(s){return deitalic(s).trim().replace(/[−–—]/g,'-').replace(/[×·∙]/g,'*').replace(/[÷⁄]/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,x=>'^('+Array.from(x,c=>supers[c]).join('')+')');}
function parse(raw){
 const s=normalize(raw);if(!s||s.length>300)throw Error('Incomplete expression');let pos=0,t=[];
 while(pos<s.length){const r=s.slice(pos),m=r.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|^sqrt|^pi|^[A-Za-z]|^(?:<=|>=|[=≡<>+*/^()\-])|^\s+/);if(!m)throw Error('Unreadable notation');let v=m[0];pos+=v.length;if(!v.trim())continue;let k=/^(?:\d|\.)/.test(v)?'n':v==='sqrt'?'sqrt':/^[a-z]/i.test(v)?'v':v;t.push({k,v});if(t.length>220)throw Error('Expression too long');}
 t.push({k:'end'});let i=0,depth=0;const peek=()=>t[i].k,take=k=>{if(peek()!==k)throw Error('Incomplete expression');return t[i++];};
 function relation(){let a=expr();while(['=','≡','<','>','<=','>='].includes(peek()))a={k:take(peek()).k,a,b:expr()};return a;}
 function expr(){let a=term();while(['+','-'].includes(peek()))a={k:take(peek()).k,a,b:term()};return a;}
 function term(){let a=unary();while(true){let k=peek();if(k==='*'||k==='/'){take(k);a={k,a,b:unary(),explicit:true};}else if(['n','v','sqrt','('].includes(k)){if(a.k==='n'&&k==='n')throw Error('Separate numbers');a={k:'*',a,b:unary(),explicit:false};}else return a;}}
 function unary(){if(++depth>60)throw Error('Too many operations');let a;if(peek()==='-'||peek()==='+'){let op=take(peek()).k;a={k:op==='-'?'neg':'pos',a:unary()};}else a=power();depth--;return a;}
 function power(){let a=atom();if(peek()==='^'){take('^');a={k:'^',a,b:unary()};}return a;}
 function atom(){let k=peek();if(k==='n'||k==='v')return take(k);if(k==='('){take('(');let a=expr();take(')');return {k:'group',a};}if(k==='sqrt'){take('sqrt');return {k:'sqrt',a:atom()};}throw Error('Incomplete expression');}
 const a=relation();take('end');return a;
}
const row=(...p)=>'<mrow>'+p.join('')+'</mrow>',op=s=>'<mo>'+escape(s)+'</mo>',unGroup=a=>a.k==='group'?a.a:a;
function render(a){
 switch(a.k){
 case 'n':return '<mn>'+escape(a.v)+'</mn>';
 case 'v':return '<mi>'+escape(a.v==='pi'?'π':a.v)+'</mi>';
 case 'group':return row(op('('),render(a.a),op(')'));
 case 'sqrt':return '<msqrt>'+render(unGroup(a.a))+'</msqrt>';
 case 'neg':case 'pos':return row(op(a.k==='neg'?'−':'+'),render(a.a));
 case '/':return '<mfrac>'+render(unGroup(a.a))+render(unGroup(a.b))+'</mfrac>';
 case '^':return '<msup>'+render(a.a)+render(unGroup(a.b))+'</msup>';
 case '*':return row(render(a.a),op(a.explicit?'×':'\u2062'),render(a.b));
 default:return row(render(a.a),op({'-':'−','<=':'≤','>=':'≥'}[a.k]||a.k),render(a.b));
 }
}
function math(raw){const s=String(raw);return '<math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="'+escape(s)+'">'+render(parse(s))+'</math>';}
function staticMath(raw){
 const value=String(raw),encoded=encodeURIComponent(value).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
 return '<math class=nj-algebra-math data-nj-expression='+encoded+'>'+render(parse(value))+'</math>';
}
// In Jekyll, display fields may be inserted as HTML or escaped as text,
// and skill.js uses textContent for diagnostic feedback. Repair the latter
// by decoding only our expression attribute and re-rendering the parsed AST.
// Never insert the original HTML as executable markup.
const displayToken=/<math\s+class=(?:"nj-algebra-math"|'nj-algebra-math'|nj-algebra-math)\s+data-nj-expression=(?:"([A-Za-z0-9%._~+-]+)"|'([A-Za-z0-9%._~+-]+)'|([A-Za-z0-9%._~+-]+))\s*>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧|([0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*[\u{1D434}-\u{1D467}ℎ⁄][0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*(?<!\.))/gu;
function formatText(value){
 const s=String(value);let last=0,out='';
 for(const m of s.matchAll(displayToken)){
  out+=escape(s.slice(last,m.index));let raw=m[4]??(m[5]===undefined?undefined:deitalic(m[5]));
  try{if(raw===undefined)raw=decodeURIComponent(m[1]??m[2]??m[3]);out+=math(raw);}
  catch{out+=escape(m[5]??raw??m[0]);}
  last=m.index+m[0].length;
 }
 return out+escape(s.slice(last));
}
const api={parse,math,staticMath,formatText,normalize};
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
if((window.NJAlgebraInput?.pageDisplayRevision||0)>=2)return;
const existing=window.NJAlgebraInput;
api.pageDisplayRevision=2;window.NJAlgebraInput=api;
const installed=new WeakMap();
function attach(input,spec,control){
 if(installed.has(input))return;
 const preview=document.createElement('div');preview.className='nj-algebra-preview';preview.hidden=true;preview.setAttribute('aria-label','Notation preview');
 const update=()=>{const value=input.value.trim();if(!value){preview.hidden=true;preview.replaceChildren();return;}preview.hidden=false;try{const mixed=spec.answer_type==='fraction'&&normalize(value).match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/);preview.innerHTML='<span class="nj-preview-label">As written</span>'+(mixed?math(mixed[1])+' '+math(mixed[2]+'/'+mixed[3]):math(value));preview.dataset.valid='true';}catch{preview.textContent='Keep typing to complete the notation.';preview.dataset.valid='false';}};
 const buttons=control.querySelector('.math-keys');if(buttons){
  const vars=spec.answer_type==='fraction'?[]:Array.isArray(spec.variables)?spec.variables.filter(v=>/^[a-zA-Z]$/.test(v)):['x','y'];
  const existing=Array.from(buttons.querySelectorAll('.math-key'));for(const b of existing)if(['x','y','='].includes(b.textContent)&&(b.textContent!=='='||spec.answer_type==='algebra'))b.remove();
  for(const token of [...new Set((spec.answer_type==='fraction'?['.','/','−']:[...vars,'+','÷']))].reverse()){
   if(Array.from(buttons.querySelectorAll('.math-key')).some(b=>b.textContent===token))continue;
   const b=document.createElement('button');b.type='button';b.className='math-key';b.textContent=token;b.setAttribute('aria-label','Insert '+token);
   b.addEventListener('click',()=>{input.setRangeText(token,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));});buttons.prepend(b);
  }
  buttons.after(preview);
 }else control.append(preview);
 installed.set(input,update);input.addEventListener('input',update);update();
}
function scan(fractionOnly=false){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  const forms=spec.answer_type==='multi_part'?(spec.parts||[]).map((p,i)=>[p,card.querySelectorAll('.multi-row')[i]]):[[spec,card]];
  for(const [p,root] of forms){if(!root||!(fractionOnly?['fraction']:['algebra','equation','inequality','fraction']).includes(p.answer_type))continue;const input=root.querySelector('.answer-control input[type=text]');if(input)attach(input,p,input.closest('.answer-control'));}
 }
 if(!fractionOnly)for(const node of document.querySelectorAll('[data-nj-algebra-preview]')){const input=node.querySelector('input[type=text]');if(input)attach(input,{answer_type:'algebra',variables:(node.dataset.variables||'xy').split('')},node);}
}
const skip='script,style,math,textarea,input,pre,code,select,option,noscript,svg,[contenteditable]';
function upgrade(root){
 if(!root||!document.createTreeWalker)return;
 function convert(t){
  if(t.parentElement?.closest(skip))return;
  const value=t.nodeValue||'';
  if(![...value.matchAll(displayToken)].length)return;
  const wrapper=document.createElement('span');
  wrapper.innerHTML=formatText(value);
  t.replaceWith(...wrapper.childNodes);
 }
 if(root.nodeType===3){convert(root);return;}
 if(root.nodeType===1&&root.closest(skip))return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(tw.nextNode())nodes.push(tw.currentNode);
 for(const t of nodes)convert(t);
}
const delegate=existing&&typeof existing.scan==='function'&&typeof existing.refresh==='function';
function scanAll(){if(delegate){existing.scan();scan(true);}else scan();}
function setup(){
 if(!document.getElementById('nj-algebra-input-styles')){
  const css=document.createElement('style');css.id='nj-algebra-input-styles';css.textContent='.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.22}.nj-algebra-preview{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#f5f9fb;border:1px solid #c9dce4;border-radius:7px;color:#23445e;padding:8px;min-height:34px;overflow:auto;margin-top:5px}.nj-algebra-preview[hidden]{display:none!important}.nj-preview-label{font-size:.75rem;color:#526877;font-weight:650}.nj-algebra-preview math{font-size:1.35em}.nj-algebra-preview[data-valid=false]{color:#795617;font-size:.82rem}';document.head.append(css);
 }
 scanAll();upgrade(document.body);
 if(typeof MutationObserver==='function'){
  const ob=new MutationObserver(records=>{let need=false;for(const r of records){
   if(r.type==='characterData'){upgrade(r.target);continue;}
   for(const node of r.addedNodes){upgrade(node);if(node.nodeType===1&&(node.matches?.('.answer-control,.question,[data-nj-algebra-preview]')||node.querySelector?.('.answer-control,[data-nj-algebra-preview]')))need=true;}
  }if(need)scanAll();});ob.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
 document.addEventListener('click',e=>{if(e.target.closest?.('#reset,[data-algebra-clear]'))queueMicrotask(()=>{for(const input of document.querySelectorAll('input[type=text]'))api.refresh(input);});});
}
api.scan=scanAll;api.refresh=input=>{const own=installed.get(input);if(own)own();else if(delegate)existing.refresh(input);};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>

<script>
(function(){
'use strict';
const getNotation=()=>typeof window!=='undefined'?window.NJAlgebraInput:require('./notation.cjs');
const abs=n=>n<0n?-n:n;
function gcd(n,d){n=abs(n);d=abs(d);while(d)[n,d]=[d,n%d];return n;}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error('Division by zero');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
function decimal(s){const m=String(s).match(/^([+-]?)(\d+)(?:\.(\d+))?$/);if(!m)throw Error('Not a decimal number: '+s);const f=m[3]||'';return Q(BigInt(m[1]+m[2]+f),10n**BigInt(f.length));}
function literal(s){s=String(s);if(s.includes('/')){const [a,b]=s.split('/');return Q(BigInt(a),BigInt(b));}return decimal(s);}
function operate(op,a,b){if(op==='+')return Q(a.n*b.d+b.n*a.d,a.d*b.d);if(op==='-')return Q(a.n*b.d-b.n*a.d,a.d*b.d);if(op==='*')return Q(a.n*b.n,a.d*b.d);if(op==='/')return Q(a.n*b.d,a.d*b.n);throw Error('Unsupported operation');}
const exact=q=>q.d===1n?String(q.n):q.n+'/'+q.d;
function terminating(q){let d=q.d;while(d%2n===0n)d/=2n;while(d%5n===0n)d/=5n;if(d!==1n)return null;const neg=q.n<0n?'-':'',n=abs(q.n);let r=n%q.d,s=neg+String(n/q.d);if(!r)return s;s+='.';while(r){r*=10n;s+=String(r/q.d);r%=q.d;}return s;}
const display=(q,mode)=>mode==='decimal'?(terminating(q)??exact(q)):exact(q);
const fractions=['1/2','1/3','2/3','1/4','3/4','2/5','3/5','5/6'];
const decimals=['0.2','0.5','0.75','1.2','1.5','2.4','-0.5','-1.25'];
const preset=(name,source,values,allowed,mode)=>({name,source,values,allowed,mode});
const presets=[
 preset('Decimal addition','x+1.6',{x:'0.7'},{x:['0.2','0.7','1.25','2.4','-0.5','-1.6']},'decimal'),
 preset('Multiply a decimal','4a',{a:'0.35'},{a:['0.15','0.35','0.6','1.25','2.4','-0.5']},'decimal'),
 preset('Multiply then add','3x+2',{x:'1/2'},{x:fractions},'fraction'),
 preset('Add fractions','x+y',{x:'2/3',y:'1/4'},{x:fractions,y:fractions},'fraction'),
 preset('Mixed representations','2p+q',{p:'0.6',q:'3/4'},{p:decimals,q:fractions},'fraction'),
 preset('Product of two fractions','xy',{x:'2/3',y:'3/5'},{x:fractions,y:fractions},'fraction'),
 preset('Divide a decimal by an integer','x/2',{x:'3.5'},{x:['1.2','2.5','3.5','4.8','-2.4','0.75']},'decimal'),
 preset('Divide by a fraction','a/b',{a:'3/4',b:'1/2'},{a:fractions,b:fractions},'fraction')
];
const precedence={'+':1,'-':1,'*':2,'/':2,'n':4,'v':4,'group':4};
function atom(q,v=exact(q),bracket=false){return {k:'n',v:String(v),q,bracket};}
function serial(n,child=false){
 if(n.k==='n'){const s=String(n.v);return child&&(n.bracket||s.includes('/')||s.startsWith('-'))?'('+s+')':s;}
 if(n.k==='v')return n.v;
 if(n.k==='group')return '('+serial(n.a)+')';
 if(n.k==='neg'||n.k==='pos')return (n.k==='neg'?'-':'+')+serial(n.a,true);
 const wrap=(v,right)=>{const s=serial(v,true);return v.k!=='n'&&(precedence[v.k]<precedence[n.k]||right&&n.k==='-'&&precedence[v.k]===1||right&&n.k==='/'&&precedence[v.k]<=2)?'('+s+')':s;};
 return wrap(n.a,false)+n.k+wrap(n.b,true);
}
function substitute(n,values){
 if(n.k==='v'){const v=values[n.v];if(v===undefined)throw Error('Missing value');return atom(literal(v),v,String(v).includes('/')||String(v).startsWith('-'));}
 if(n.k==='n')return atom(decimal(n.v),n.v);
 // A written numerical fraction is already an exact constant, not a separate calculation step.
 if(n.k==='/'&&n.a.k==='n'&&n.b.k==='n'&&/^\d+$/.test(n.a.v)&&/^\d+$/.test(n.b.v)){const v=n.a.v+'/'+n.b.v;return atom(literal(v),v,true);}
 if(n.k==='neg'&&n.a.k==='n')return atom(decimal('-'+n.a.v),'-'+n.a.v);
 if(n.k==='group'||n.k==='neg'||n.k==='pos')return {...n,a:substitute(n.a,values)};
 return {...n,a:substitute(n.a,values),b:substitute(n.b,values)};
}
function reduceOnce(n,mode){
 function eligible(x,priority,path=[]){if(!x||x.k==='n')return null;if(x.a&&x.b){const a=eligible(x.a,priority,[...path,'a']);if(a)return a;const b=eligible(x.b,priority,[...path,'b']);if(b)return b;if(x.a.k==='n'&&x.b.k==='n'&&priority.includes(x.k))return{x,path};}else if(x.a){const a=eligible(x.a,priority,[...path,'a']);if(a)return a;if(x.a.k==='n'&&priority.includes(x.k))return{x,path};}return null;}
 const hit=eligible(n,['group','neg','pos'])||eligible(n,['*','/'])||eligible(n,['+','-']);
 if(!hit)throw Error('Expression cannot be evaluated');
 const x=hit.x,op=x.k,a=x.a.q,b=x.b?.q,q=op==='neg'?Q(-a.n,a.d):op==='group'||op==='pos'?a:operate(op,a,b),v=display(q,mode);
 function replace(node,path){return path.length?{...node,[path[0]]:replace(node[path[0]],path.slice(1))}:atom(q,v);}
 let tip='';
 if(mode==='fraction'&&b&&(a.d!==1n||b.d!==1n)){
  if(op==='+'||op==='-'){const den=a.d*b.d/gcd(a.d,b.d);tip=' Write equivalent fractions with common denominator '+den+', then '+(op==='+'?'add':'subtract')+' the numerators.';}
  if(op==='*')tip=' Multiply the fractions and simplify the result.';
  if(op==='/')tip=' Divide by the second value by multiplying by its reciprocal.';
 }
 return {node:replace(n,hit.path),operation:op,calculation:serial(x)+'='+v,tip};
}
const opLabel={'*':'Multiply','/':'Divide','+':'Add','-':'Subtract',group:'Evaluate brackets',neg:'Apply the sign',pos:'Apply the sign'};
function plan(source,values,mode=Object.values(values).some(v=>String(v).includes('/'))?'fraction':'decimal',notation=getNotation()){
 let n=substitute(notation.parse(source),values),steps=[{title:'Write the expression',expression:source,detail:'Start with the given algebraic expression.'},{title:'Substitute the values',expression:serial(n),detail:'Replace each letter with its stated value. Show multiplication explicitly and keep fraction and negative values grouped.'}];
 let last=0;while(n.k!=='n'){const r=reduceOnce(n,mode);if(++last>30)throw Error('Too many operations');n=r.node;steps.push({title:opLabel[r.operation],expression:serial(n),detail:'⟦'+r.calculation+'⟧'+r.tip});}
 steps.at(-1).final=true;return {steps,answer:exact(n.q),shown:display(n.q,mode),substituted:steps[1].expression,mode};
}
function assignments(values){return Object.entries(values).map(([v,n])=>v+'='+n);}
function numericalSpec(answer){return {answer_type:'fraction',answer:String(answer),evaluated_rational:true};}
const rawBanks={
 decimal:[
 ['x+1.6',{x:'0.7'}],['4a',{a:'0.35'}],['3m-0.4',{m:'1.2'}],['n-0.5',{n:'0.3'}],['2p+0.7',{p:'0.8'}],['5q-1.25',{q:'0.6'}],['0.4r',{r:'0.3'}],['2.5s',{s:'1.2'}],['6t+0.5',{t:'-0.25'}],['1.2-u',{u:'0.75'}],['0.5v+1',{v:'1.8'}],['3w-2',{w:'-0.5'}]],
 fraction:[
 ['x+1/4',{x:'2/3'}],['a-1/5',{a:'3/4'}],['3b',{b:'2/5'}],['4c+1',{c:'3/8'}],['2d-1/3',{d:'1/2'}],['5e',{e:'1/6'}],['f+2/7',{f:'3/7'}],['1-g',{g:'5/8'}],['4h-2',{h:'1/3'}],['j/3',{j:'3/5'}],['2k+1/2',{k:'1/4'}],['3l-1/2',{l:'2/3'}]],
 mixed:[
 ['x+y',{x:'0.6',y:'3/4'}],['2a+b',{a:'0.5',b:'1/3'}],['3m-n',{m:'2/5',n:'0.7'}],['pq',{p:'3/4',q:'0.8'}],['2r+3s',{r:'1/3',s:'0.5'}],['u-v',{u:'1/2',v:'0.75'}],['ab+2',{a:'2/3',b:'3/5'}],['4x-y',{x:'0.25',y:'2/3'}],['2p-3q',{p:'-0.5',q:'1/4'}],['m+n-1',{m:'-1/3',n:'0.5'}],['3ab',{a:'1/2',b:'0.4'}],['x-y+z',{x:'1/4',y:'0.2',z:'1/3'}]],
 division:[
 ['x/2',{x:'3.5'}],['a/b',{a:'3/4',b:'1/2'}],['m/4+0.2',{m:'1.6'}],['2/p',{p:'2/5'}],['n/3-0.4',{n:'1.2'}],['q/5',{q:'0.6'}],['r/s',{r:'2/3',s:'4/5'}],['t/2+1/4',{t:'3/5'}],['1/u',{u:'0.25'}],['x/y+1',{x:'0.6',y:'3/5'}],['v/3+1/6',{v:'1/2'}],['p/q-1/3',{p:'-1/2',q:'3/4'}]]
};
function questions(mode='all'){return Object.entries(rawBanks).flatMap(([g,rows])=>rows.map(([source,values],i)=>{const p=plan(source,values,g==='decimal'?'decimal':undefined);return{id:g+i,group:g,source,values,answer:p.answer,shown:p.shown,spec:numericalSpec(p.answer),why:'Substitute: ⟦'+p.substituted+'⟧. '+p.steps.slice(2).map(s=>s.detail.endsWith('.')?s.detail:s.detail+'.').join(' ')+' Value: ⟦'+p.shown+'⟧.'};})).filter(q=>mode==='all'||q.group===mode);}
function fingerprint(n){while(n.k==='group')n=n.a;if(n.k==='n')return 'n'+exact(decimal(n.v));if(n.k==='v')return 'v'+n.v;if(n.k==='+'||n.k==='*'){const op=n.k,a=[];function gather(x){while(x.k==='group')x=x.a;if(x.k===op){gather(x.a);gather(x.b);}else a.push(fingerprint(x));}gather(n);return op+'('+a.sort().join(',')+')';}return n.k+'('+fingerprint(n.a)+(n.b?','+fingerprint(n.b):'')+')';}
function evaluated(value){
 const s=String(value??'').replace(/[−–—]/g,'-').replace(/⁄/g,'/').trim();
 // Accept single whole numbers, decimals, exact fractions, or mixed numbers.
 // MathLive can transfer a fraction with enclosing parentheses.
 const m=s.replace(/^\(\s*([+-]?\d+\s*\/\s*\d+)\s*\)$/,'$1').replace(/^\(\s*([+-]?\d+)\s*\)\s*\//,'$1/').replace(/\/\s*\(\s*(\d+)\s*\)$/,'/$1');
 return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(m)||/^[+-]?\d+(?:\s+\d+)?\s*\/\s*[1-9]\d*$/.test(m)?m:null;
}
function mark(value,spec,engine,notation=getNotation()){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.substitution_form||p.evaluated_rational)){
  if(!Array.isArray(value))return {status:'invalid',message:'Complete the answer fields.'};
  const parts=spec.parts.map((p,i)=>mark(value[i],p,engine,notation)),good=parts.filter(p=>p.status==='correct').length;return {status:good===parts.length?'correct':good?'partial':'incorrect',message:good===parts.length?'Correct — all parts!':good+' of '+parts.length+' parts correct.',parts};
 }
 if(spec?.evaluated_rational){const s=evaluated(value);if(s===null)return {status:'form',message:'Write the evaluated value as a fraction, decimal or mixed number, not an unevaluated calculation.'};return engine.check(s,spec);}
 if(!spec?.substitution_form)return engine.check(value,spec);const r=engine.check(value,spec);if(r.status!=='correct')return r;
 try{if(fingerprint(notation.parse(value))===fingerprint(notation.parse(spec.answer)))return {status:'correct',message:'Correct substitution!'};}catch{}
 return {status:'form',message:'Write the unevaluated calculation using the given fraction and decimal values, before doing the arithmetic.'};
}
function grade(q,value,engine){if(!String(value??'').trim())return {state:'empty',message:'Enter the exact numerical value first.'};if(!engine)return {state:'empty',message:'Answer checking did not load. Reveal the answer instead.'};const r=mark(value,q.spec,engine);return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?r.message:'Not quite. Replace each letter, evaluate the multiplication or division before addition or subtraction, and keep your answer exact.'};}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,plan,questions,assignments,fingerprint,mark,grade,terminating,literal,exact};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('sfd-'+id),math=s=>window.NJAlgebraInput.math(String(s)),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){const preset=by('preset');if(!preset)return;if(window.NJAnswers&&!window.NJAnswers.fractionSubstitutionForm){const base=window.NJAnswers;window.NJAnswers=Object.freeze({...base,fractionSubstitutionForm:true,check:(v,s)=>mark(v,s,base)});}
 if(!window.NJAlgebraInput){by('model-status').textContent='Notation renderer unavailable. Reload to use the model.';return;}
 let stage=0,selected=presets[0],values={...selected.values},p;
 const model=by('model'),forward=by('forward'),back=by('back');
 function showValues(visual,vs){visual.replaceChildren();for(const a of assignments(vs)){let box=el('span','sfd-value-card');box.innerHTML=math(a);visual.append(box);}}
 function draw(){
  p=plan(selected.source,values,selected.mode);stage=Math.min(stage,p.steps.length-1);by('expression').innerHTML=math(selected.source);showValues(by('values'),values);
  model.replaceChildren();for(let i=0;i<=stage;i++){const s=p.steps[i],card=el('div','sfd-step-card'+(i===stage?' current':'')),title=el('div','sfd-step-title',s.title),value=el('div','sfd-step-math');value.innerHTML=math(s.expression);const detail=el('div','sfd-step-description');detail.innerHTML=fmt(s.detail);card.append(title,value,detail);model.append(card);}
  const done=stage===p.steps.length-1;by('result').hidden=!done;by('result-expression').innerHTML=math(p.shown);by('model-status').textContent='Step '+(stage+1)+' of '+p.steps.length+(done?' — evaluated':'');
  back.disabled=stage===0;forward.disabled=done;forward.textContent=done?'Evaluated':stage===0?'Substitute values':'Next calculation';
 }
 function controls(){by('inputs').replaceChildren();for(const v of Object.keys(values)){const label=el('label','sfd-field');const title=el('span');title.innerHTML='Value of '+math(v);const sel=el('select');sel.setAttribute('aria-label','Fraction or decimal value of '+v);for(const n of selected.allowed[v]){const op=el('option','',String(n).replace('/','⁄').replace('-','−'));op.value=String(n);sel.append(op);}sel.value=String(values[v]);sel.addEventListener('change',()=>{values[v]=sel.value;stage=0;draw();});label.append(title,sel);by('inputs').append(label);}}
 function reset(){selected=presets[+preset.value];values={...selected.values};stage=0;controls();draw();}
 preset.addEventListener('change',reset);forward.addEventListener('click',()=>{stage++;draw();});back.addEventListener('click',()=>{stage=Math.max(0,stage-1);draw();});by('model-reset').addEventListener('click',reset);reset();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),status=by('feedback');let pool,i,q,attempted,finished,score,n;
 function updatePreview(){const p=by('preview'),v=input.value.trim();if(!v){p.hidden=true;p.replaceChildren();return;}p.hidden=false;try{const clean=evaluated(v);const mixed=clean&&clean.match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/);p.innerHTML=mixed?math(mixed[1])+' '+math(mixed[2]+'/'+mixed[3]):math(v);}catch{p.textContent='Finish entering your fraction or decimal.';}}
 function say(text,state=''){status.innerHTML=fmt(text);status.dataset.state=state;}
 function stats(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+score+' / '+n;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function item(){q=pool[i];by('question').innerHTML=math(q.source);showValues(by('question-values'),q.values);input.value='';updatePreview();attempted=finished=false;next.disabled=true;freeze(false);say('');stats();}
 function start(){pool=shuffle(questions(mode.value));i=0;score=n=0;item();}
 function record(correct){if(!attempted){n++;score+=correct?1:0;attempted=true;}next.disabled=false;stats();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(q,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{updatePreview();if(!finished)say('');});for(const b of by('keys').querySelectorAll('[data-insert]'))b.addEventListener('click',()=>insert(b.dataset.insert));
 reveal.addEventListener('click',()=>{if(finished)return;record(false);input.value=String(q.shown);updatePreview();say(q.why);finished=true;freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const prev=q.id;pool=shuffle(questions(mode.value));if(pool[0].id===prev)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;item();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
