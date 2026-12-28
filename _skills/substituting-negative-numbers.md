---
layout: skill
title: Substituting Negative Numbers
skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-negative-numbers
objective: Substitute negative integer values into algebraic expressions, preserving their signs with brackets and using the correct order of operations.
hero:
  left: 3𝑥−5
  right: −17
  caption: When 𝑥=−4, write 3×(−4)−5 before evaluating.
video_id: ''
video_title: Substituting negative numbers
video_plan:
- 'Recap substitution: every occurrence of a letter is replaced by its assigned value.'
- 'Model why a negative substituted value is placed in brackets: when 𝑥=−4, 3𝑥 becomes 3×(−4).'
- 'Distinguish adding a negative from subtracting a negative: 8+(−3)=5 and 8−(−3)=11.'
- Use signed multiplication and division, including negative coefficients and two negative factors.
- Substitute into expressions with several letters and apply multiplication and division before addition and subtraction.
examples:
- heading: Add a negative value
  prompt: Evaluate 𝑥+7 when 𝑥=−4.
  steps:
  - 'Substitute the value, including its sign: (−4)+7.'
  - 'Add: (−4)+7=3.'
  answer: '3'
  note: Adding 7 to −4 moves seven places to the right on a number line.
- heading: Subtract a negative value
  prompt: Evaluate 12−𝑎 when 𝑎=−3.
  steps:
  - 'Substitute using brackets: 12−(−3).'
  - 'Subtracting a negative is equivalent to adding its opposite: 12+3=15.'
  answer: '15'
  note: Keep both minus signs in the substituted calculation.
- heading: A negative coefficient
  prompt: Evaluate −5𝑝 when 𝑝=−4.
  steps:
  - The expression means negative five multiplied by p.
  - 'Substitute: −5×(−4).'
  - 'Two negative factors give a positive product: −5×(−4)=20.'
  answer: '20'
  note: Do not lose the sign of either the coefficient or the variable value.
- heading: Two letters and the order of operations
  prompt: Evaluate 3𝑥−2𝑦 when 𝑥=−4 and 𝑦=−5.
  steps:
  - 'Substitute: 3×(−4)−2×(−5).'
  - 'Multiply both terms first: −12−(−10).'
  - 'Subtract the negative value: −12+10=−2.'
  answer: −2
  note: Calculate each product before subtracting.
- heading: Divide by a negative value
  prompt: Evaluate 24⁄𝑡+5 when 𝑡=−6.
  steps:
  - 'Substitute: 24⁄(−6)+5.'
  - 'Divide before adding: −4+5.'
  - 'Add: −4+5=1.'
  answer: '1'
  note: A positive divided by a negative gives a negative quotient.
diagnostic:
- prompt: Which calculation represents 8−2𝑥 when 𝑥=−3?
  options:
  - text: 8−2×3
    correct: false
    feedback: The negative sign of x has been lost.
  - text: 8−2×(−3)
    correct: true
    feedback: Correct. The substituted value −3 is enclosed in brackets.
  - text: 8+2×(−3)
    correct: false
    feedback: The original subtraction must be preserved.
  - text: 8−(−2)×(−3)
    correct: false
    feedback: The multiplier 2 must remain positive because the original operation is subtraction.
- prompt: Evaluate −4𝑎 when 𝑎=−2.
  options:
  - text: −8
    correct: false
    feedback: A negative multiplied by a negative is positive.
  - text: −6
    correct: false
    feedback: Adjacent coefficient and letter mean multiplication, not addition.
  - text: '8'
    correct: true
    feedback: 'Correct: −4×(−2)=8.'
  - text: '2'
    correct: false
    feedback: Multiply the two numbers, keeping both signs.
- prompt: Evaluate 3𝑝−𝑞 when 𝑝=−2 and 𝑞=−7.
  options:
  - text: '1'
    correct: true
    feedback: 'Correct: 3×(−2)−(−7)=−6+7=1.'
  - text: −13
    correct: false
    feedback: Subtracting −7 is equivalent to adding 7, not subtracting 7.
  - text: '13'
    correct: false
    feedback: The product of 3 and −2 is −6, not 6.
  - text: −1
    correct: false
    feedback: After multiplying, −6+7=1, not −1.
practice:
- heading: Substitute into a single operation
  items:
  - prompt: Evaluate 𝑥+8 when 𝑥=−5.
    solution: (−5)+8=3.
    answer_type: integer
    answer: '3'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate 9−𝑎 when 𝑎=−4.
    solution: 9−(−4)=9+4=13.
    answer_type: integer
    answer: '13'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate 6𝑚 when 𝑚=−7.
    solution: 6×(−7)=−42.
    answer_type: integer
    answer: '-42'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate −3𝑝 when 𝑝=−8.
    solution: −3×(−8)=24.
    answer_type: integer
    answer: '24'
    input_hint: Enter the evaluated whole-number value.
- heading: Use sign rules and the order of operations
  items:
  - prompt: Evaluate 4𝑞+2 when 𝑞=−6.
    solution: 4×(−6)+2=−24+2=−22.
    answer_type: integer
    answer: '-22'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate 20−3𝑟 when 𝑟=−5.
    solution: 20−3×(−5)=20−(−15)=35.
    answer_type: integer
    answer: '35'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate −3𝑏−10 when 𝑏=−2.
    solution: −3×(−2)−10=6−10=−4.
    answer_type: integer
    answer: '-4'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate 𝑡⁄4−3 when 𝑡=−20.
    solution: (−20)⁄4−3=−5−3=−8.
    answer_type: integer
    answer: '-8'
    input_hint: Enter the evaluated whole-number value.
- heading: Substitute into multi-variable expressions
  items:
  - prompt: Evaluate 𝑎𝑏 when 𝑎=−6 and 𝑏=−4.
    solution: (−6)×(−4)=24.
    answer_type: integer
    answer: '24'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate 3𝑚𝑛−5 when 𝑚=−2 and 𝑛=4.
    solution: 3×(−2)×4−5=−24−5=−29.
    answer_type: integer
    answer: '-29'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate 2𝑥−5𝑦 when 𝑥=−3 and 𝑦=−4.
    solution: 2×(−3)−5×(−4)=−6−(−20)=14.
    answer_type: integer
    answer: '14'
    input_hint: Enter the evaluated whole-number value.
  - prompt: Evaluate 𝑝⁄𝑞+2𝑟 when 𝑝=−24, 𝑞=−6 and 𝑟=−5.
    solution: (−24)⁄(−6)+2×(−5)=4−10=−6.
    answer_type: integer
    answer: '-6'
    input_hint: Enter the evaluated whole-number value.
challenge:
  prompt: Let 𝑥=−4 and 𝑦=−5. (a) Write the numerical calculation for 3𝑥−𝑦 without evaluating it; put negative values in brackets. (b) Evaluate it. (c) Evaluate −2𝑥𝑦. Explain why these two expressions have negative values, even though substituting two negatives can sometimes give a positive result.
  answer_type: multi_part
  parts:
  - label: a) Unevaluated calculation
    answer_type: algebra
    answer: 3*(-4)-(-5)
    variables: []
    substitution_form: true
    bracket_negatives: true
    input_hint: Use × or * and brackets around both substituted negative values. Do not evaluate yet.
  - label: b) Value
    answer_type: integer
    answer: '-7'
    input_hint: Enter the evaluated whole-number value.
  - label: c) Value
    answer_type: integer
    answer: '-40'
    input_hint: Enter the evaluated whole-number value.
  solution: (a) 3×(−4)−(−5). (b) 3×(−4)−(−5)=−12+5=−7. (c) −2×(−4)×(−5)=8×(−5)=−40. In part (b), subtracting a negative adds 5, but that is not enough to make −12 positive. In part (c), there are three negative factors, so the product is negative.
related:
- kind: Prerequisite
  title: Substituting Positive Integers
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-positive-integers
  description: Replace letters with given positive values and evaluate.
- kind: Prerequisite
  title: Multiplying and Dividing Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--multiplying-and-dividing-directed-numbers
  description: Apply sign rules to multiplication and division.
- kind: Next skill
  title: Substituting Fractions and Decimals
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-fractions-and-decimals
  description: Extend substitution to non-integer values.
- kind: Related skill
  title: Substitution into Expressions with Powers and Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substitution-into-expressions-with-powers-and-brackets
  description: Apply grouping and index priority when substituting.
- kind: Related skill
  title: Expanding Brackets with Negative Multipliers
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-brackets-with-negative-multipliers
  description: Use negative multipliers confidently.
---
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.sni-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.sni-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.sni-field{display:grid;gap:5px;flex:1;min-width:150px;color:#415b70;font-weight:650;font-size:.85rem}.sni-field select,.sni-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.sni-field input{font-size:1.15rem}.sni-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.sni-btn.secondary{background:#fff;color:#1c6b86}.sni-btn:disabled,.sni-keyline button:disabled{opacity:.48;cursor:not-allowed}.sni-btn:focus-visible,.sni-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.sni-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.sni-model-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:10px;margin:12px 0}.sni-model-card{border:1px solid #c6dce0;border-top:4px solid var(--tile-border);background:#fff;padding:12px;border-radius:10px;min-width:0}.sni-model-heading{font-weight:700;color:#254356;margin:0 0 7px;font-size:1.05rem}.sni-tiles{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.sni-tile{display:inline-flex;align-items:center;justify-content:center;min-width:31px;height:33px;border:1px solid var(--tile-border);border-radius:5px;background:var(--tile-bg);color:var(--tile-ink);font-weight:700;font-size:1.1rem;box-sizing:border-box}.sni-tile.constant{min-width:25px;height:25px;font-size:.9rem}.sni-model-card.v0,.sni-tile.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.sni-model-card.v1,.sni-tile.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.sni-model-card.v2,.sni-tile.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.sni-model-card.constant,.sni-tile.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.sni-group-expression{font-size:1.2rem;color:#23445e;margin:8px 0}.sni-combined{margin:10px 0 0;padding-top:8px;border-top:1px solid #d6e4e9;font-size:1.35rem;color:#07584f;font-weight:700}.sni-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.sni-result .sni-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.sni-result[hidden]{display:none!important}.sni-small{font-size:.85rem;color:#526877;margin:6px 0}.sni-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.sni-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.sni-feedback[data-state=retry]{background:#fff1e3;color:#944511}.sni-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.sni-keyline span{display:contents}.sni-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer}.sni-table{border-collapse:collapse;width:100%;margin:10px 0}.sni-table th,.sni-table td{border:1px solid #cedee6;text-align:center;padding:10px}.sni-table th{background:#edf5fa;color:#23445e}.sni-table td{background:white}.sni-table math{font-size:1.13em}.sni-step-label{font-size:.88rem;font-weight:700;color:#416175}.sni-model-card .sni-tiles:not(:first-of-type){border-top:1px dashed #d5e1e5;padding-top:5px}
@media(max-width:560px){.sni-box{padding:10px}.sni-controls{align-items:stretch}.sni-btn{flex:1}.sni-model-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sni-tile{min-width:27px;height:29px}.sni-table th,.sni-table td{padding:6px;font-size:.83rem}}

.sni-tile.negative{background:#fff0f0;color:#8c3034;border-color:#ca767c;border-style:dashed}.sni-tile.positive{border-style:solid}.sni-pair-list{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.sni-pair{display:flex;align-items:center;gap:3px;background:#f2f2f2;border:1px dashed #85939e;border-radius:6px;padding:3px}.sni-pair .sni-tile{opacity:.67;text-decoration:line-through}.sni-pair-label{font-size:.72rem;font-weight:700;color:#53677a}.sni-no-tiles{color:#526877;font-size:.9rem;padding:7px 0}.sni-pair-summary{font-size:.86rem;color:#415b70;margin:8px 0}.sni-sign-legend{display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:.86rem;color:#415b70;margin:10px 0}.sni-sign-legend>span{display:flex;align-items:center;gap:5px}

.sni-model-card.v3,.sni-tile.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.sni-model-card.v4,.sni-tile.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}
.sni-model-grid{grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr))}.sni-term-chip{border:1px solid var(--tile-border);border-radius:7px;background:var(--tile-bg);color:var(--tile-ink);min-height:42px;padding:6px 9px;font-size:1.12rem;display:inline-flex;align-items:center;justify-content:center}.sni-term-chip.negative{border-style:dashed}.sni-chipline{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.sni-structure{display:inline-block;background:#f5f8fa;border:1px solid #d7e3e8;color:#34556a;border-radius:6px;padding:5px 9px;margin:5px 0}.sni-term-chip,.sni-structure{white-space:nowrap}.sni-term-chip.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.sni-term-chip.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.sni-term-chip.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.sni-term-chip.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.sni-term-chip.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}.sni-term-chip.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.sni-neutral-card{border-top-color:#92aebb}.sni-neutral-card .sni-term-chip{--tile-bg:#f1f6f9;--tile-border:#9bb8c7;--tile-ink:#244259}.sni-combined{overflow-wrap:anywhere}.sni-model-heading math{font-size:1.11em}

.sni-value-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}.sni-value-card{background:#fff;border:1px solid #b6d0df;border-radius:7px;padding:8px 13px;font-size:1.14rem;color:#23445e}.sni-model-grid{grid-template-columns:1fr}.sni-step-card{display:grid;grid-template-columns:minmax(90px,.6fr) minmax(0,1.5fr);gap:10px;align-items:center;border:1px solid #c6dce0;background:#fff;border-radius:9px;padding:12px}.sni-step-card.current{border-color:#28917e;background:#f1f9f6}.sni-step-title{font-size:.9rem;font-weight:700;color:#38576b}.sni-step-math{font-size:clamp(1.12rem,3.3vw,1.55rem);color:#173451;overflow:auto;min-width:0}.sni-step-description{grid-column:1/-1;color:#526877;font-size:.86rem}.sni-assignment{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}.sni-assignment math{font-size:1.15em}.sni-static-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));gap:10px;margin:12px 0}.sni-static-card{background:#fff;border:1px solid #c6dce0;border-radius:10px;padding:12px;text-align:center;color:#23445e}.sni-static-card .sni-static-math{font-size:1.3rem;margin:8px 0}.sni-static-card .sni-small{font-weight:650}.sni-keyline button{min-width:36px}
@media(max-width:560px){.sni-step-card{grid-template-columns:1fr}.sni-step-description{grid-column:1}.sni-step-math{text-align:center}}
</style>
<div class="knowledge-text">
<h3>Keep the negative sign when substituting</h3><p>Replace each letter with its given value. If the value is negative, put the entire negative number in brackets. This makes the original operation clear and prevents sign errors.</p>
<div class="sni-model-grid"><div class="sni-step-card"><div class="sni-step-title">Expression</div><div class="sni-step-math">3𝑥−5</div><p class="sni-step-description">Given 𝑥=−4.</p></div><div class="sni-step-card"><div class="sni-step-title">Substitute</div><div class="sni-step-math">3×(−4)−5</div><p class="sni-step-description">Keep the negative value inside brackets.</p></div><div class="sni-step-card"><div class="sni-step-title">Multiply first</div><div class="sni-step-math">−12−5</div><p class="sni-step-description">Positive multiplied by negative is negative.</p></div><div class="sni-step-card current"><div class="sni-step-title">Evaluate</div><div class="sni-step-math">−17</div><p class="sni-step-description">Subtract 5 from −12.</p></div></div>
<h3>Check the signs of each operation</h3><p>Adding a negative number is equivalent to subtracting its magnitude. Subtracting a negative number is equivalent to adding its magnitude. For multiplication and division, two negative numbers give a positive result, while mixed signs give a negative result.</p>
<table class="sni-table"><thead><tr><th scope="col">Expression</th><th scope="col">Given value</th><th scope="col">Substitute</th><th scope="col">Value</th></tr></thead><tbody><tr><td>8+𝑎</td><td>𝑎=−3</td><td>8+(−3)</td><td>5</td></tr><tr><td>8−𝑎</td><td>𝑎=−3</td><td>8−(−3)</td><td>11</td></tr><tr><td>4𝑎</td><td>𝑎=−3</td><td>4×(−3)</td><td>−12</td></tr><tr><td>−4𝑎</td><td>𝑎=−3</td><td>−4×(−3)</td><td>12</td></tr><tr><td>12⁄𝑎</td><td>𝑎=−3</td><td>12⁄(−3)</td><td>−4</td></tr></tbody></table>
<p>When substituting several values, enclose each negative value in brackets and write the full calculation before evaluating. A negative coefficient is part of the original expression and must be kept. Multiply or divide before adding or subtracting.</p>
<div class="sni-box"><h4>Interactive substitution explorer</h4><p>Choose an example and change the integer values. Step through the substitution and calculation in order.</p>
<div class="sni-controls"><label class="sni-field" for="sni-preset">Expression<select id="sni-preset"><option value="0">Adding a negative number</option><option value="1">Subtracting a negative number</option><option value="2">Positive coefficient: 4x</option><option value="3">Negative coefficient: −3p</option><option value="4">Mixed signs: 2x + 3y</option><option value="5">Product of two negative values</option><option value="6">Division by a negative number</option><option value="7">Division and subtraction</option></select></label><button type="button" class="sni-btn secondary" id="sni-model-reset">Reset model</button></div><div id="sni-inputs" class="sni-controls"></div><div id="sni-expression" class="sni-equation">𝑎+7</div><div id="sni-values" class="sni-value-row"></div><p class="sni-step-label" id="sni-model-status" role="status"></p><div class="sni-model-grid" id="sni-model"></div><div class="sni-result" id="sni-result" hidden>Evaluated value<div class="sni-equation" id="sni-result-expression"></div></div><div class="sni-controls"><button type="button" class="sni-btn secondary" id="sni-back" disabled>Previous step</button><button type="button" class="sni-btn" id="sni-forward">Substitute values</button></div></div>
<h3>Practise substituting values</h3><div class="sni-box"><div class="sni-controls"><label class="sni-field" for="sni-mode">Practice type<select id="sni-mode"><option value="single">Single operation</option><option value="linear">Multiplication and addition or subtraction</option><option value="multiple">Multiple letters</option><option value="division">Division</option><option value="all" selected>All questions</option></select></label><button class="sni-btn secondary" type="button" id="sni-reset">Reset practice</button></div><p class="sni-small" id="sni-round" aria-live="polite">Question 1</p><div class="sni-equation" id="sni-question" aria-live="polite"></div><div id="sni-question-values" class="sni-value-row"></div>
<form id="sni-answer-form" novalidate><label class="sni-field" for="sni-answer">Evaluated value<input type="text" id="sni-answer" autocomplete="off" spellcheck="false" maxlength="20" placeholder="e.g. −24"></label><div class="sni-keyline" id="sni-keys"><button type="button" data-insert="−" aria-label="Insert minus">−</button></div><p class="sni-small">Enter the calculated integer, not the algebraic expression or unevaluated calculation.</p><div class="sni-controls"><button class="sni-btn" type="submit" id="sni-check">Check answer</button><button class="sni-btn secondary" type="button" id="sni-reveal">Reveal answer</button><button class="sni-btn" type="button" id="sni-next" disabled>Next question</button></div></form><p class="sni-feedback" id="sni-feedback" role="status"></p><p class="sni-small" id="sni-score" aria-live="polite">First answers correct: 0 / 0</p><p class="sni-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> dropping a substituted negative sign; omitting brackets so the operation becomes unclear; treating subtraction of a negative as subtraction of a positive; assuming two negative factors give a negative product; adding or subtracting before multiplying.</div><div class="recap" id="prerequisite"><strong>Before you begin:</strong> substitute positive integers, recall directed number addition, subtraction, multiplication and division, and use the priority of operations.</div></div>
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
 case '/':return '<mfrac>'+render(a.a)+render(a.b)+'</mfrac>';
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
const displayToken=/<math\s+class=(?:"nj-algebra-math"|'nj-algebra-math'|nj-algebra-math)\s+data-nj-expression=(?:"([A-Za-z0-9%._~+-]+)"|'([A-Za-z0-9%._~+-]+)'|([A-Za-z0-9%._~+-]+))\s*>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧|([0-9\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*[\u{1D434}-\u{1D467}ℎ⁄][0-9\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*)/gu;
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
 const update=()=>{const value=input.value.trim();if(!value){preview.hidden=true;preview.replaceChildren();return;}preview.hidden=false;try{preview.innerHTML='<span class="nj-preview-label">As written</span>'+math(value);preview.dataset.valid='true';}catch{preview.textContent='Keep typing to complete the notation.';preview.dataset.valid='false';}};
 const buttons=control.querySelector('.math-keys');if(buttons){
  const vars=Array.isArray(spec.variables)?spec.variables.filter(v=>/^[a-zA-Z]$/.test(v)):['x','y'];
  const existing=Array.from(buttons.querySelectorAll('.math-key'));for(const b of existing)if(['x','y','='].includes(b.textContent)&&(b.textContent!=='='||spec.answer_type==='algebra'))b.remove();
  for(const token of [...new Set([...vars,'+','÷'])].reverse()){
   if(Array.from(buttons.querySelectorAll('.math-key')).some(b=>b.textContent===token))continue;
   const b=document.createElement('button');b.type='button';b.className='math-key';b.textContent=token;b.setAttribute('aria-label','Insert '+token);
   b.addEventListener('click',()=>{input.setRangeText(token,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));});buttons.prepend(b);
  }
  buttons.after(preview);
 }else control.append(preview);
 installed.set(input,update);input.addEventListener('input',update);update();
}
function scan(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  const forms=spec.answer_type==='multi_part'?(spec.parts||[]).map((p,i)=>[p,card.querySelectorAll('.multi-row')[i]]):[[spec,card]];
  for(const [p,root] of forms){if(!root||!['algebra','equation','inequality'].includes(p.answer_type))continue;const input=root.querySelector('.answer-control input[type=text]');if(input)attach(input,p,input.closest('.answer-control'));}
 }
 for(const node of document.querySelectorAll('[data-nj-algebra-preview]')){const input=node.querySelector('input[type=text]');if(input)attach(input,{answer_type:'algebra',variables:(node.dataset.variables||'xy').split('')},node);}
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
function scanAll(){if(delegate)existing.scan();else scan();}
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
api.scan=scanAll;api.refresh=input=>delegate?existing.refresh(input):installed.get(input)?.();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>

<script>
(function(){
'use strict';
const getNotation=()=>typeof window!=='undefined'?window.NJAlgebraInput:require('./notation.cjs');
const range=(a,b,step=1)=>Array.from({length:Math.floor((b-a)/step)+1},(_,i)=>a+i*step);
const preset=(name,source,values,allowed={})=>({name,source,values,allowed:Object.fromEntries(Object.keys(values).map(v=>[v,allowed[v]||range(-12,-1)]))});
const presets=[
 preset('Adding a negative number','a+7',{a:-4}),
 preset('Subtracting a negative number','12-x',{x:-3}),
 preset('Positive coefficient: 4x','4x',{x:-3}),
 preset('Negative coefficient: −3p','-3p',{p:-6}),
 preset('Mixed signs: 2x + 3y','2x+3y',{x:-3,y:4},{y:range(1,12)}),
 preset('Product of two negative values','2ab',{a:-3,b:-4}),
 preset('Division by a negative number','24/m',{m:-6},{m:[-24,-12,-8,-6,-4,-3,-2,-1]}),
 preset('Division and subtraction','n/3-2p',{n:-12,p:-3},{n:range(-36,-3,3)})
];
const precedence={'+':1,'-':1,'*':2,'/':2,'n':4,'v':4,'group':4};
function serial(n){
 if(n.k==='n')return n.bracket?'('+n.v+')':String(n.v);
 if(n.k==='v')return n.v;
 if(n.k==='group')return '('+serial(n.a)+')';
 if(n.k==='neg'||n.k==='pos'){const s=serial(n.a);return (n.k==='neg'?'-':'+')+(n.a.k==='n'&&Number(n.a.v)<0&&!n.a.bracket?'('+s+')':n.a.k==='n'||n.a.k==='v'?s:'('+s+')');}
 if(!['+','-','*','/'].includes(n.k))throw Error('Unsupported operation');
 const child=(v,right)=>{const s=serial(v);return (precedence[v.k]<precedence[n.k]||right&&n.k==='-'&&precedence[v.k]===1||right&&n.k==='/'&&precedence[v.k]<=2||right&&/^[-+]/.test(s))?'('+s+')':s;};
 return child(n.a,false)+n.k+child(n.b,true);
}
function substitute(n,values){
 if(n.k==='v'){const val=values[n.v];if(!Number.isSafeInteger(val))throw Error('Use an integer for '+n.v);return {k:'n',v:String(val),bracket:val<0};}
 if(n.k==='n')return {...n};
 if(n.k==='neg'&&n.a.k==='n')return {k:'n',v:String(-Number(n.a.v))};
 if(n.k==='group'||n.k==='neg'||n.k==='pos')return {...n,a:substitute(n.a,values)};
 return {...n,a:substitute(n.a,values),b:substitute(n.b,values)};
}
function calculate(op,a,b){if(op==='+')return a+b;if(op==='-')return a-b;if(op==='*')return a*b;if(op==='/'){if(!b||a%b!==0)throw Error('Use values giving a whole-number quotient.');return a/b;}throw Error('Unsupported operation.');}
function reduceOnce(n){
 // Work from the leaves of the parsed, precedence-aware expression tree.
 if(n.k==='n')return null;
 if(n.k==='group'||n.k==='neg'||n.k==='pos'){
  if(n.a.k!=='n'){const r=reduceOnce(n.a);return r&&{...r,node:{...n,a:r.node}};}
  const val=Number(n.a.v)*(n.k==='neg'?-1:1);return {node:{k:'n',v:String(val)},operation:n.k,calculation:serial(n)+'='+val};
 }
 // Among eligible subexpressions, prefer multiplication and division
 // globally. The expression tree also preserves left-to-right operations.
 function eligible(x,priority,path=[]){
  if(!x||x.k==='n')return null;
  if(x.a&&x.b){const a=eligible(x.a,priority,[...path,'a']);if(a)return a;const b=eligible(x.b,priority,[...path,'b']);if(b)return b;if(x.a.k==='n'&&x.b.k==='n'&&priority.includes(x.k))return {x,path};}
  else if(x.a){const a=eligible(x.a,priority,[...path,'a']);if(a)return a;if(x.a.k==='n'&&priority.includes(x.k))return {x,path};}
  return null;
 }
 const hit=eligible(n,['group','neg','pos'])||eligible(n,['*','/'])||eligible(n,['+','-']);
 if(!hit)throw Error('Expression cannot be evaluated.');
 const op=hit.x.k,val=op==='group'||op==='pos'?Number(hit.x.a.v):op==='neg'?-Number(hit.x.a.v):calculate(op,Number(hit.x.a.v),Number(hit.x.b.v));
 if(!Number.isSafeInteger(val))throw Error('Result not a safe integer');
 function replace(node,path){return path.length?{...node,[path[0]]:replace(node[path[0]],path.slice(1))}:{k:'n',v:String(val)};}
 return {node:replace(n,hit.path),operation:op,calculation:serial(hit.x)+'='+val};
}
const opLabel={'*':'Multiply','/':'Divide','+':'Add','-':'Subtract',group:'Evaluate brackets',neg:'Apply the sign',pos:'Apply the sign'};
function plan(source,values,notation=getNotation()){
 let node=substitute(notation.parse(source),values),steps=[{title:'Write the expression',expression:source,detail:'Start with the given algebraic expression.'},{title:'Substitute the values',expression:serial(node),detail:'Replace every letter with its stated value. Put each negative value in brackets and show multiplication explicitly.'}];
 let last=0;
 while(node.k!=='n'){const r=reduceOnce(node);if(!r||++last>30)throw Error('Could not complete calculation');node=r.node;steps.push({title:opLabel[r.operation],expression:serial(node),detail:'⟦'+r.calculation+'⟧'});}
 steps[steps.length-1].final=true;return {steps,answer:Number(node.v),substituted:steps[1].expression};
}
function assignments(values){return Object.entries(values).map(([v,n])=>v+'='+n);}
function numericalSpec(answer){return {answer_type:'integer',answer:String(answer)};}
const rawBanks={
 single:[
 ['x+5',{x:-3}],['a+7',{a:-10}],['n-2',{n:-9}],['12-p',{p:-5}],['4m',{m:-3}],['-7t',{t:-2}],['b+11',{b:-11}],['10-r',{r:-8}],['6q',{q:-5}],['k-6',{k:-6}],['-2h',{h:-12}],['-s',{s:-1}]],
 linear:[
 ['3x+2',{x:-4}],['5a-4',{a:-3}],['18-2b',{b:-5}],['-2m+7',{m:-8}],['9p-6',{p:-2}],['7+4q',{q:-3}],['3t-10',{t:-2}],['12-4r',{r:-3}],['-6k+5',{k:-7}],['20-3h',{h:-4}],['8n-9',{n:-2}],['2s+3s-1',{s:-4}]],
 multiple:[
 ['x+y',{x:-4,y:7}],['a-b',{a:-9,b:-4}],['2p+3q',{p:-3,q:5}],['4m-n',{m:2,n:-6}],['xy',{x:-4,y:5}],['3ab',{a:-2,b:-4}],['2r+5s',{r:-5,s:-3}],['pq+2',{p:-6,q:3}],['7x-2y',{x:-3,y:-4}],['2a+b+c',{a:-2,b:7,c:-3}],['-3mn-4',{m:-5,n:-2}],['x+y-z',{x:-4,y:-2,z:-8}]],
 division:[
 ['x/2',{x:-14}],['m/5',{m:-35}],['y/3+2',{y:-18}],['a/4+5',{a:-20}],['12/p',{p:-4}],['b/6-2',{b:-30}],['q/3+2q',{q:-9}],['n/2+p',{n:-14,p:3}],['a/b',{a:-24,b:-6}],['4+r/5',{r:-25}],['x/y+2z',{x:18,y:-3,z:-4}],['p/4-q/2',{p:-28,q:-6}]]
};
function questions(mode='all'){return Object.entries(rawBanks).flatMap(([g,rows])=>rows.map(([source,values],i)=>{const p=plan(source,values);return {id:g+i,group:g,source,values,answer:p.answer,spec:numericalSpec(p.answer),why:'Substitute: ⟦'+p.substituted+'⟧. '+p.steps.slice(2).map(s=>s.detail+'.').join(' ')+' Value: ⟦'+p.answer+'⟧.'};})).filter(q=>mode==='all'||q.group===mode);}
function fingerprint(n){while(n.k==='group')n=n.a;if(n.k==='n')return 'n'+Number(n.v);if(n.k==='v')return 'v'+n.v;if(n.k==='+'||n.k==='*'){const op=n.k,a=[];function gather(x){while(x.k==='group')x=x.a;if(x.k===op){gather(x.a);gather(x.b);}else a.push(fingerprint(x));}gather(n);return op+'('+a.sort().join(',')+')';}return n.k+'('+fingerprint(n.a)+(n.b?','+fingerprint(n.b):'')+')';}
function negativeLiteralsBracketed(n,parent=null){
 if(n.k==='neg'&&n.a.k==='n'&&parent?.k!=='group')return false;
 return (!n.a||negativeLiteralsBracketed(n.a,n))&&(!n.b||negativeLiteralsBracketed(n.b,n));
}
function mark(value,spec,engine,notation=getNotation()){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.substitution_form)){if(!Array.isArray(value))return {status:'invalid',message:'Complete the answer fields.'};const parts=spec.parts.map((p,i)=>mark(value[i],p,engine,notation)),good=parts.filter(p=>p.status==='correct').length;return {status:good===parts.length?'correct':good?'partial':'incorrect',message:good===parts.length?'Correct — all parts!':good+' of '+parts.length+' parts correct.',parts};}
 if(!spec?.substitution_form)return engine.check(value,spec);const r=engine.check(value,spec);if(r.status!=='correct')return r;
 try{if(fingerprint(notation.parse(value))===fingerprint(notation.parse(spec.answer))&&(!spec.bracket_negatives||negativeLiteralsBracketed(notation.parse(value))))return {status:'correct',message:'Correct substitution!'};}catch{}
 return {status:'form',message:'Your value is equivalent, but write the numerical calculation before evaluating. Replace each letter with its given value, use brackets for negative values and show the multiplication signs.'};
}
function grade(q,value,engine){if(!String(value??'').trim())return {state:'empty',message:'Enter the numerical value first.'};if(!engine)return {state:'empty',message:'Answer checking did not load. You can reveal the answer.'};const r=engine.check(value,q.spec);return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='invalid'?'Enter the calculated whole-number value, not the unevaluated expression.':'Not quite. Use brackets around each negative value. Check the sign rules and calculate multiplication or division before addition or subtraction.'};}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,plan,questions,assignments,fingerprint,mark,grade};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('sni-'+id),math=s=>window.NJAlgebraInput.math(String(s)),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){const preset=by('preset');if(!preset)return;if(window.NJAnswers&&!window.NJAnswers.negativeSubstitutionForm){const base=window.NJAnswers;window.NJAnswers=Object.freeze({...base,negativeSubstitutionForm:true,check:(v,s)=>mark(v,s,base)});}
 if(!window.NJAlgebraInput){by('model-status').textContent='Notation renderer unavailable. Reload to use the model.';return;}
 let stage=0,selected=presets[0],values={...selected.values},p;
 const model=by('model'),forward=by('forward'),back=by('back');
 function showValues(visual,vs){visual.replaceChildren();for(const a of assignments(vs)){let box=el('span','sni-value-card');box.innerHTML=math(a);visual.append(box);}}
 function draw(){
  p=plan(selected.source,values);stage=Math.min(stage,p.steps.length-1);by('expression').innerHTML=math(selected.source);showValues(by('values'),values);
  model.replaceChildren();for(let i=0;i<=stage;i++){const s=p.steps[i],card=el('div','sni-step-card'+(i===stage?' current':'')),title=el('div','sni-step-title',s.title),value=el('div','sni-step-math');value.innerHTML=math(s.expression);const detail=el('div','sni-step-description');detail.innerHTML=fmt(s.detail);card.append(title,value,detail);model.append(card);}
  const done=stage===p.steps.length-1;by('result').hidden=!done;by('result-expression').innerHTML=math(p.answer);by('model-status').textContent='Step '+(stage+1)+' of '+p.steps.length+(done?' — evaluated':'');
  back.disabled=stage===0;forward.disabled=done;forward.textContent=done?'Evaluated':stage===0?'Substitute values':'Next calculation';
 }
 function controls(){by('inputs').replaceChildren();for(const v of Object.keys(values)){const label=el('label','sni-field');const title=el('span');title.innerHTML='Value of '+math(v);const sel=el('select');sel.setAttribute('aria-label','Integer value of '+v);for(const n of selected.allowed[v]){const op=el('option','',String(n));op.value=String(n);sel.append(op);}sel.value=String(values[v]);sel.addEventListener('change',()=>{values[v]=Number(sel.value);stage=0;draw();});label.append(title,sel);by('inputs').append(label);}}
 function reset(){selected=presets[+preset.value];values={...selected.values};stage=0;controls();draw();}
 preset.addEventListener('change',reset);forward.addEventListener('click',()=>{stage++;draw();});back.addEventListener('click',()=>{stage=Math.max(0,stage-1);draw();});by('model-reset').addEventListener('click',reset);reset();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),status=by('feedback');let pool,i,q,attempted,finished,score,n;
 function say(text,state=''){status.innerHTML=fmt(text);status.dataset.state=state;}
 function stats(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+score+' / '+n;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function item(){q=pool[i];by('question').innerHTML=math(q.source);showValues(by('question-values'),q.values);input.value='';attempted=finished=false;next.disabled=true;freeze(false);say('');stats();}
 function start(){pool=shuffle(questions(mode.value));i=0;score=n=0;item();}
 function record(correct){if(!attempted){n++;score+=correct?1:0;attempted=true;}next.disabled=false;stats();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(q,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});for(const b of by('keys').querySelectorAll('[data-insert]'))b.addEventListener('click',()=>insert(b.dataset.insert));
 reveal.addEventListener('click',()=>{if(finished)return;record(false);input.value=String(q.answer);say(q.why);finished=true;freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const prev=q.id;pool=shuffle(questions(mode.value));if(pool[0].id===prev)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;item();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
