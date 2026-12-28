---
layout: skill
title: Substitution into Expressions with Powers and Brackets
skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substitution-into-expressions-with-powers-and-brackets
objective: Evaluate expressions containing brackets and powers by substituting the given values, preserving grouping and following the correct order of operations.
hero:
  left: (𝑥+2)²
  right: '9'
  caption: 'When 𝑥=−5, substitute using brackets: ((−5)+2)²=(−3)²=9.'
video_id: ''
video_title: Substitution into expressions with powers and brackets
video_plan:
- Recap substitution, enclosing negative and fractional values in brackets and keeping the original operators.
- Calculate expressions inside brackets first. Then evaluate powers, then multiplication or division, then addition or subtraction.
- Show how a negative value squared becomes positive, whereas the negative of a square remains negative.
- Contrast 2𝑥² with (2𝑥)². The exponent applies to the base immediately before it, not to an outside coefficient.
- Combine brackets and powers with more than one variable, including a power within a bracket.
- Extend to fractional and decimal values; retain an exact answer.
examples:
- heading: Evaluate brackets before multiplying
  prompt: Evaluate 3(𝑥+2) when 𝑥=−4.
  steps:
  - 'Write the substitution: 3×((−4)+2).'
  - 'Evaluate inside brackets: (−4)+2=−2.'
  - 'Multiply: 3×(−2)=−6.'
  answer: −6
  note: The multiplier 3 acts on the entire bracket, not just the first term.
- heading: Square a negative number
  prompt: Evaluate 𝑥² when 𝑥=−3.
  steps:
  - 'Substitute the whole value, including its sign: (−3)².'
  - 'Square by multiplying the base by itself: (−3)×(−3)=9.'
  answer: '9'
  note: Brackets make it clear that the base is the negative number −3.
- heading: Distinguish a square from the negative of a square
  prompt: Evaluate −𝑥² when 𝑥=−3.
  steps:
  - 'Substitute: −(−3)².'
  - 'Evaluate the power first: (−3)²=9.'
  - 'Apply the minus sign outside the power: −9.'
  answer: −9
  note: The minus sign in the original expression lies outside the square.
- heading: Use powers before multiplying
  prompt: Evaluate 2𝑥²+5 when 𝑥=−3.
  steps:
  - 'Substitute: 2×(−3)²+5.'
  - 'Square first: 2×9+5.'
  - 'Multiply and then add: 18+5=23.'
  answer: '23'
  note: The coefficient 2 is not squared, unless it is inside the base bracket.
- heading: Evaluate a bracket before squaring
  prompt: Evaluate (𝑎−𝑏)² when 𝑎=−2 and 𝑏=3.
  steps:
  - 'Substitute: ((−2)−3)².'
  - 'Evaluate the difference in the bracket: (−2)−3=−5.'
  - 'Square the result: (−5)²=25.'
  answer: '25'
  note: Squaring the difference is not the same as subtracting the squares.
- heading: Substitute a fraction into a bracket and power
  prompt: Evaluate (2𝑥+1)² when 𝑥=1⁄2.
  steps:
  - 'Substitute the fraction: (2×(1⁄2)+1)².'
  - 'Within the bracket, multiply before adding: (1+1)².'
  - 'Evaluate the bracket and then square: 2²=4.'
  answer: '4'
  note: If a bracket contains more than one operation, apply the order of operations within it.
diagnostic:
- prompt: Evaluate −𝑥² when 𝑥=−4.
  options:
  - text: '16'
    correct: false
    feedback: The original leading minus sign is outside the power, so the final result is negative.
  - text: −16
    correct: true
    feedback: 'Correct: −(−4)²=−16.'
  - text: −8
    correct: false
    feedback: Squaring is multiplying the base by itself, not doubling it.
  - text: '8'
    correct: false
    feedback: Squaring is not doubling; also keep the original minus sign.
- prompt: Evaluate 2(𝑎+3)² when 𝑎=−1.
  options:
  - text: '16'
    correct: false
    feedback: The outside coefficient 2 must not be squared.
  - text: '4'
    correct: false
    feedback: This is only the value of the square; multiply it by 2.
  - text: '8'
    correct: true
    feedback: 'Correct: 2×((−1)+3)²=2×2²=8.'
  - text: −16
    correct: false
    feedback: Evaluate the bracket first; its value is positive 2.
- prompt: Evaluate (𝑥−1)² when 𝑥=3⁄2.
  options:
  - text: 1⁄4
    correct: true
    feedback: 'Correct: ((3⁄2)−1)²=(1⁄2)²=1⁄4.'
  - text: 1⁄2
    correct: false
    feedback: You have found the value inside the bracket; square that value.
  - text: 5⁄4
    correct: false
    feedback: This subtracts 1 from the square of x, rather than squaring the difference.
  - text: '1'
    correct: false
    feedback: Subtract 1 from three halves first, then square the result.
practice:
- heading: Brackets and single powers
  items:
  - prompt: Evaluate 4(𝑥−2) when 𝑥=−3.
    solution: 4×((−3)−2)=4×(−5)=−20.
    answer_type: fraction
    answer: '-20'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 𝑎² when 𝑎=−6.
    solution: (−6)²=36.
    answer_type: fraction
    answer: '36'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate −𝑏² when 𝑏=−5.
    solution: −(−5)²=−25.
    answer_type: fraction
    answer: '-25'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 𝑐³ when 𝑐=−4.
    solution: (−4)³=(−4)×(−4)×(−4)=−64.
    answer_type: fraction
    answer: '-64'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
- heading: Powers and brackets together
  items:
  - prompt: Evaluate 3𝑚²−2 when 𝑚=−2.
    solution: 3×(−2)²−2=3×4−2=10.
    answer_type: fraction
    answer: '10'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate (2𝑝)² when 𝑝=−3.
    solution: (2×(−3))²=(−6)²=36.
    answer_type: fraction
    answer: '36'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate (𝑞−4)² when 𝑞=1.
    solution: (1−4)²=(−3)²=9.
    answer_type: fraction
    answer: '9'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 2(𝑟²+3) when 𝑟=−4.
    solution: 2×((−4)²+3)=2×(16+3)=38. Evaluate the power inside the bracket before adding.
    answer_type: fraction
    answer: '38'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
- heading: Several variables, fractions and decimals
  items:
  - prompt: Evaluate (𝑎+𝑏)²−𝑎² when 𝑎=−4 and 𝑏=1.
    solution: ((−4)+1)²−(−4)²=(−3)²−16=9−16=−7.
    answer_type: fraction
    answer: '-7'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate (𝑥+1)² when 𝑥=0.5.
    solution: (0.5+1)²=1.5²=2.25=9⁄4.
    answer_type: fraction
    answer: 9/4
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate 2(𝑦−1)² when 𝑦=1⁄4.
    solution: 2×((1⁄4)−1)²=2×(−3⁄4)²=2×(9⁄16)=9⁄8.
    answer_type: fraction
    answer: 9/8
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - prompt: Evaluate (𝑝²+𝑞²)⁄2 when 𝑝=1⁄2 and 𝑞=3⁄2.
    solution: ((1⁄2)²+(3⁄2)²)⁄2=((1⁄4)+(9⁄4))⁄2=(10⁄4)⁄2=5⁄4.
    answer_type: fraction
    answer: 5/4
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
challenge:
  prompt: Let 𝑥=−3 and 𝑦=2. (a) Write the numerical calculation for (𝑥+𝑦)²−𝑥² without evaluating it, maintaining the grouping of the expression. (b) Evaluate it exactly. (c) Evaluate −(𝑥−𝑦)². Explain why part (c) is negative even though a negative number squared is positive.
  answer_type: multi_part
  parts:
  - label: a) Unevaluated calculation
    answer_type: algebra
    answer: ((-3)+2)^2-(-3)^2
    variables: []
    substitution_form: true
    input_hint: Use ^ for powers and brackets around the substituted negative values. Do not evaluate yet.
  - label: b) Exact value
    answer_type: fraction
    answer: '-8'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  - label: c) Exact value
    answer_type: fraction
    answer: '-25'
    evaluated_rational: true
    input_hint: Enter an exact whole number, fraction, decimal or mixed number. Use / for a fraction.
  solution: (a) ((−3)+2)²−(−3)². (b) ((−3)+2)²−(−3)²=(−1)²−9=1−9=−8. (c) −((−3)−2)²=−(−5)²=−25. The difference is −5 and its square is 25. However, the leading negative sign in the original expression is outside the power, so the final value is −25.
related:
- kind: Prerequisite
  title: Substituting Negative Numbers
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-negative-numbers
  description: Preserve the sign when replacing a letter with a negative value.
- kind: Prerequisite
  title: Substituting Fractions and Decimals
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-fractions-and-decimals
  description: Evaluate non-integer substitutions exactly.
- kind: Prerequisite
  title: Expressions with Brackets
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-brackets
  description: Evaluate grouped expressions first.
- kind: Prerequisite
  title: Expressions with Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-powers-and-roots
  description: Evaluate powers at the correct priority.
- kind: Related skill
  title: Identifying Coefficients and Substituting
  skill_id: skill-algebra--quadratic-algebra--the-quadratic-formula--identifying-coefficients-and-substituting
  description: Use careful substitution in the quadratic formula.
- kind: Related skill
  title: Finding Composite Functions Algebraically
  skill_id: skill-algebra--functions--composite-functions--finding-composite-functions-algebraically
  description: Preserve grouping when substituting an expression into a function.
- kind: Next skill
  title: Expanding a Constant Times a Bracket
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-a-constant-times-a-bracket
  description: Distribute a multiplier across every term in a bracket.
---
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.spb-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.spb-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.spb-field{display:grid;gap:5px;flex:1;min-width:150px;color:#415b70;font-weight:650;font-size:.85rem}.spb-field select,.spb-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.spb-field input{font-size:1.15rem}.spb-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.spb-btn.secondary{background:#fff;color:#1c6b86}.spb-btn:disabled,.spb-keyline button:disabled{opacity:.48;cursor:not-allowed}.spb-btn:focus-visible,.spb-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.spb-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.spb-model-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:10px;margin:12px 0}.spb-model-card{border:1px solid #c6dce0;border-top:4px solid var(--tile-border);background:#fff;padding:12px;border-radius:10px;min-width:0}.spb-model-heading{font-weight:700;color:#254356;margin:0 0 7px;font-size:1.05rem}.spb-tiles{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.spb-tile{display:inline-flex;align-items:center;justify-content:center;min-width:31px;height:33px;border:1px solid var(--tile-border);border-radius:5px;background:var(--tile-bg);color:var(--tile-ink);font-weight:700;font-size:1.1rem;box-sizing:border-box}.spb-tile.constant{min-width:25px;height:25px;font-size:.9rem}.spb-model-card.v0,.spb-tile.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.spb-model-card.v1,.spb-tile.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.spb-model-card.v2,.spb-tile.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.spb-model-card.constant,.spb-tile.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.spb-group-expression{font-size:1.2rem;color:#23445e;margin:8px 0}.spb-combined{margin:10px 0 0;padding-top:8px;border-top:1px solid #d6e4e9;font-size:1.35rem;color:#07584f;font-weight:700}.spb-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.spb-result .spb-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.spb-result[hidden]{display:none!important}.spb-small{font-size:.85rem;color:#526877;margin:6px 0}.spb-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.spb-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.spb-feedback[data-state=retry]{background:#fff1e3;color:#944511}.spb-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.spb-keyline span{display:contents}.spb-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer}.spb-table{border-collapse:collapse;width:100%;margin:10px 0}.spb-table th,.spb-table td{border:1px solid #cedee6;text-align:center;padding:10px}.spb-table th{background:#edf5fa;color:#23445e}.spb-table td{background:white}.spb-table math{font-size:1.13em}.spb-step-label{font-size:.88rem;font-weight:700;color:#416175}.spb-model-card .spb-tiles:not(:first-of-type){border-top:1px dashed #d5e1e5;padding-top:5px}
@media(max-width:560px){.spb-box{padding:10px}.spb-controls{align-items:stretch}.spb-btn{flex:1}.spb-model-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.spb-tile{min-width:27px;height:29px}.spb-table th,.spb-table td{padding:6px;font-size:.83rem}}

.spb-tile.negative{background:#fff0f0;color:#8c3034;border-color:#ca767c;border-style:dashed}.spb-tile.positive{border-style:solid}.spb-pair-list{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.spb-pair{display:flex;align-items:center;gap:3px;background:#f2f2f2;border:1px dashed #85939e;border-radius:6px;padding:3px}.spb-pair .spb-tile{opacity:.67;text-decoration:line-through}.spb-pair-label{font-size:.72rem;font-weight:700;color:#53677a}.spb-no-tiles{color:#526877;font-size:.9rem;padding:7px 0}.spb-pair-summary{font-size:.86rem;color:#415b70;margin:8px 0}.spb-sign-legend{display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:.86rem;color:#415b70;margin:10px 0}.spb-sign-legend>span{display:flex;align-items:center;gap:5px}

.spb-model-card.v3,.spb-tile.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.spb-model-card.v4,.spb-tile.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}
.spb-model-grid{grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr))}.spb-term-chip{border:1px solid var(--tile-border);border-radius:7px;background:var(--tile-bg);color:var(--tile-ink);min-height:42px;padding:6px 9px;font-size:1.12rem;display:inline-flex;align-items:center;justify-content:center}.spb-term-chip.negative{border-style:dashed}.spb-chipline{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.spb-structure{display:inline-block;background:#f5f8fa;border:1px solid #d7e3e8;color:#34556a;border-radius:6px;padding:5px 9px;margin:5px 0}.spb-term-chip,.spb-structure{white-space:nowrap}.spb-term-chip.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.spb-term-chip.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.spb-term-chip.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.spb-term-chip.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.spb-term-chip.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}.spb-term-chip.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.spb-neutral-card{border-top-color:#92aebb}.spb-neutral-card .spb-term-chip{--tile-bg:#f1f6f9;--tile-border:#9bb8c7;--tile-ink:#244259}.spb-combined{overflow-wrap:anywhere}.spb-model-heading math{font-size:1.11em}

.spb-value-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}.spb-value-card{background:#fff;border:1px solid #b6d0df;border-radius:7px;padding:8px 13px;font-size:1.14rem;color:#23445e}.spb-model-grid{grid-template-columns:1fr}.spb-step-card{display:grid;grid-template-columns:minmax(90px,.6fr) minmax(0,1.5fr);gap:10px;align-items:center;border:1px solid #c6dce0;background:#fff;border-radius:9px;padding:12px}.spb-step-card.current{border-color:#28917e;background:#f1f9f6}.spb-step-title{font-size:.9rem;font-weight:700;color:#38576b}.spb-step-math{font-size:clamp(1.12rem,3.3vw,1.55rem);color:#173451;overflow:auto;min-width:0}.spb-step-description{grid-column:1/-1;color:#526877;font-size:.86rem}.spb-assignment{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}.spb-assignment math{font-size:1.15em}.spb-static-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));gap:10px;margin:12px 0}.spb-static-card{background:#fff;border:1px solid #c6dce0;border-radius:10px;padding:12px;text-align:center;color:#23445e}.spb-static-card .spb-static-math{font-size:1.3rem;margin:8px 0}.spb-static-card .spb-small{font-weight:650}.spb-keyline button{min-width:36px}
@media(max-width:560px){.spb-step-card{grid-template-columns:1fr}.spb-step-description{grid-column:1}.spb-step-math{text-align:center}}
</style>
<div class="knowledge-text">
<h3>Substitute first, then follow the order of operations</h3><p>Keep the brackets and powers from the original expression. Put each substituted negative or fractional value in brackets so that it remains a single number. Work inside brackets first, then powers, then multiplication and division, then addition and subtraction.</p>
<div class="spb-model-grid"><div class="spb-step-card"><div class="spb-step-title">Expression</div><div class="spb-step-math">2(𝑥+3)²</div><p class="spb-step-description">Given 𝑥=−1.</p></div><div class="spb-step-card"><div class="spb-step-title">Substitute</div><div class="spb-step-math">2×((−1)+3)²</div><p class="spb-step-description">Replace x; preserve the bracket and the power.</p></div><div class="spb-step-card"><div class="spb-step-title">Brackets first</div><div class="spb-step-math">2×2²</div><p class="spb-step-description">The bracket has value 2.</p></div><div class="spb-step-card"><div class="spb-step-title">Evaluate the power</div><div class="spb-step-math">2×4</div><p class="spb-step-description">Square the base 2, not the outside multiplier.</p></div><div class="spb-step-card current"><div class="spb-step-title">Multiply</div><div class="spb-step-math">8</div><p class="spb-step-description">The evaluated value.</p></div></div>
<h3>Identify the complete base of a power</h3>
<p>The exponent applies to the base immediately before it. A bracket makes the whole bracket the base. A negative sign or numerical coefficient outside that base does not get squared. Compare these expressions when 𝑥=−3.</p>
<table class="spb-table"><thead><tr><th scope="col">Original expression</th><th scope="col">Substitution</th><th scope="col">Exact value</th></tr></thead><tbody><tr><td>𝑥²</td><td>(−3)²</td><td>9</td></tr><tr><td>−𝑥²</td><td>−(−3)²</td><td>−9</td></tr><tr><td>2𝑥²</td><td>2×(−3)²</td><td>18</td></tr><tr><td>(2𝑥)²</td><td>(2×(−3))²</td><td>36</td></tr><tr><td>𝑥³</td><td>(−3)³</td><td>−27</td></tr></tbody></table>
<p>A negative number squared gives a positive number, but a negative number cubed gives a negative number. If the expression has several operations inside a bracket, use the same priority rules inside it. For example, 2(𝑥²+1) when 𝑥=−2 gives 2×((−2)²+1)=2×(4+1)=10.</p>
<p>Fractions and decimals also need careful grouping. For example, when 𝑎=1⁄2, the value of 𝑎² is (1⁄2)²=1⁄4. Keep the result exact.</p>
<div class="spb-box"><h4>Interactive substitution explorer</h4><p>Choose an example and change the given values. Step through the substitution and calculation in order.</p>
<div class="spb-controls"><label class="spb-field" for="spb-preset">Expression<select id="spb-preset"><option value="0">Evaluate the bracket first</option><option value="1">Square a given value</option><option value="2">Negative sign outside a square</option><option value="3">Square a bracket</option><option value="4">Square before multiplying by coefficient</option><option value="5">Square a difference</option><option value="6">Cube an integer, fraction or decimal</option><option value="7">Bracket, power, then division</option></select></label><button type="button" class="spb-btn secondary" id="spb-model-reset">Reset model</button></div><div id="spb-inputs" class="spb-controls"></div><div id="spb-expression" class="spb-equation">3(𝑥+2)</div><div id="spb-values" class="spb-value-row"></div><p class="spb-step-label" id="spb-model-status" role="status"></p><div class="spb-model-grid" id="spb-model"></div><div class="spb-result" id="spb-result" hidden>Evaluated value<div class="spb-equation" id="spb-result-expression"></div></div><div class="spb-controls"><button type="button" class="spb-btn secondary" id="spb-back" disabled>Previous step</button><button type="button" class="spb-btn" id="spb-forward">Substitute values</button></div></div>
<h3>Practise substituting values</h3><div class="spb-box"><div class="spb-controls"><label class="spb-field" for="spb-mode">Practice type<select id="spb-mode"><option value="brackets">Brackets</option><option value="powers">Powers and signs</option><option value="combined">Powers and brackets together</option><option value="fractional">Fraction and decimal values</option><option value="all" selected>All questions</option></select></label><button class="spb-btn secondary" type="button" id="spb-reset">Reset practice</button></div><p class="spb-small" id="spb-round" aria-live="polite">Question 1</p><div class="spb-equation" id="spb-question" aria-live="polite"></div><div id="spb-question-values" class="spb-value-row"></div>
<form id="spb-answer-form" novalidate><label class="spb-field" for="spb-answer">Evaluated value<input type="text" id="spb-answer" autocomplete="off" spellcheck="false" maxlength="40" placeholder="e.g. 3/4 or 0.75"></label><div class="spb-keyline" id="spb-keys"><button type="button" data-insert="/" aria-label="Insert fraction slash">/</button><button type="button" data-insert="." aria-label="Insert decimal point">.</button><button type="button" data-insert="−" aria-label="Insert minus">−</button></div><div id="spb-preview" class="spb-equation" aria-label="Notation preview" hidden></div><p class="spb-small">Enter the exact evaluated integer, decimal, fraction or mixed number. Equivalent exact forms are accepted; do not round.</p><div class="spb-controls"><button class="spb-btn" type="submit" id="spb-check">Check answer</button><button class="spb-btn secondary" type="button" id="spb-reveal">Reveal answer</button><button class="spb-btn" type="button" id="spb-next" disabled>Next question</button></div></form><p class="spb-feedback" id="spb-feedback" role="status"></p><p class="spb-small" id="spb-score" aria-live="polite">First answers correct: 0 / 0</p><p class="spb-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> losing the sign of a substituted negative value; squaring an outside coefficient; treating squaring as doubling; ignoring a bracket; evaluating an outside multiplication before a power; rounding a fraction or decimal too soon.</div><div class="recap" id="prerequisite"><strong>Before you begin:</strong> substitute negative numbers, fractions and decimals accurately; recall the order of operations, including brackets and powers.</div></div>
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
const displayToken=/<math\s+class=(?:"nj-algebra-math"|'nj-algebra-math'|nj-algebra-math)\s+data-nj-expression=(?:"([A-Za-z0-9%._~+-]+)"|'([A-Za-z0-9%._~+-]+)'|([A-Za-z0-9%._~+-]+))\s*>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧|([0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*[\u{1D434}-\u{1D467}ℎ⁄⁰¹²³⁴⁵⁶⁷⁸⁹][0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*(?<!\.))/gu;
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
function operate(op,a,b){if(op==='+')return Q(a.n*b.d+b.n*a.d,a.d*b.d);if(op==='-')return Q(a.n*b.d-b.n*a.d,a.d*b.d);if(op==='*')return Q(a.n*b.n,a.d*b.d);if(op==='/')return Q(a.n*b.d,a.d*b.n);if(op==='^'){if(b.d!==1n||b.n<0n||b.n>8n)throw Error('Use a small non-negative integer power.');return Q(a.n**b.n,a.d**b.n);}throw Error('Unsupported operation');}
const exact=q=>q.d===1n?String(q.n):q.n+'/'+q.d;
function terminating(q){let d=q.d;while(d%2n===0n)d/=2n;while(d%5n===0n)d/=5n;if(d!==1n)return null;const neg=q.n<0n?'-':'',n=abs(q.n);let r=n%q.d,s=neg+String(n/q.d);if(!r)return s;s+='.';while(r){r*=10n;s+=String(r/q.d);r%=q.d;}return s;}
const display=(q,mode)=>mode==='decimal'?(terminating(q)??exact(q)):exact(q);
const integers=['-5','-4','-3','-2','-1','0','1','2','3','4','5'];
const small=['-3','-2','-1','0','1','2','3'];
const mixed=['-2','-1.5','-1/2','0','1/2','1.5','2'];
const frac=['-3/2','-1/2','1/4','1/2','3/4','3/2'];
const preset=(name,source,values,allowed)=>({name,source,values,allowed});
const presets=[
 preset('Evaluate the bracket first','3(x+2)',{x:'-4'},{x:integers}),
 preset('Square a given value','x^2',{x:'-3'},{x:integers}),
 preset('Negative sign outside a square','-x^2',{x:'-3'},{x:integers}),
 preset('Square a bracket','(x+2)^2',{x:'-5'},{x:integers}),
 preset('Square before multiplying by coefficient','2x^2+1',{x:'-4'},{x:integers}),
 preset('Square a difference','(x-y)^2',{x:'-3',y:'2'},{x:small,y:small}),
 preset('Cube an integer, fraction or decimal','x^3+2',{x:'-2'},{x:mixed}),
 preset('Bracket, power, then division','(a+b)^2/4',{a:'1/2',b:'3/2'},{a:frac,b:frac})
];
const precedence={'+':1,'-':1,'*':2,'/':2,neg:3,pos:3,'^':4,n:5,v:5,group:6};
function atom(q,v=exact(q),bracket=false){return {k:'n',v:String(v),q,bracket};}
function serial(n,child=false){
 if(n.k==='n'){const s=String(n.v);return child&&(n.bracket||s.includes('/')||s.startsWith('-'))?'('+s+')':s;}
 if(n.k==='v')return n.v;
 if(n.k==='group')return '('+serial(n.a)+')';
 if(n.k==='neg'||n.k==='pos'){
  const a=serial(n.a,true),prefix=n.k==='neg'?'-':'+';
  return prefix+(n.a.k!=='n'&&precedence[n.a.k]<precedence[n.k]?'('+a+')':a);
 }
 const wrap=(v,right)=>{const s=serial(v,true);if(v.k==='n'||v.k==='group')return s;return (precedence[v.k]<precedence[n.k]||right&&n.k==='-'&&precedence[v.k]===1||right&&n.k==='/'&&precedence[v.k]<=2||!right&&n.k==='^'&&v.k==='^')?'('+s+')':s;};
 return wrap(n.a,false)+n.k+wrap(n.b,true);
}
function substitute(n,values){
 if(n.k==='v'){const v=values[n.v];if(v===undefined)throw Error('Missing value');return atom(literal(v),v,String(v).includes('/')||String(v).startsWith('-'));}
 if(n.k==='n')return atom(decimal(n.v),n.v);
 if(n.k==='/'&&n.a.k==='n'&&n.b.k==='n'&&/^\d+$/.test(n.a.v)&&/^\d+$/.test(n.b.v)){const v=n.a.v+'/'+n.b.v;return atom(literal(v),v,true);}
 // A negative numerical coefficient is a constant; a negative sign
 // applied to a power stays outside the power's AST.
 if(n.k==='neg'&&n.a.k==='n')return atom(decimal('-'+n.a.v),'-'+n.a.v);
 if(n.k==='group'||n.k==='neg'||n.k==='pos')return {...n,a:substitute(n.a,values)};
 return {...n,a:substitute(n.a,values),b:substitute(n.b,values)};
}
function reduceOnce(n,mode){
 // Work inside innermost original brackets before selecting a ready power,
 // unary sign, multiplication/division or addition/subtraction.
 function innermost(x,path=[]){if(!x||x.k==='n')return null;const a=innermost(x.a,[...path,'a']);if(a)return a;const b=innermost(x.b,[...path,'b']);if(b)return b;return x.k==='group'?{x,path}:null;}
 function eligible(x,priority,path=[]){if(!x||x.k==='n')return null;if(x.a&&x.b){const a=eligible(x.a,priority,[...path,'a']);if(a)return a;const b=eligible(x.b,priority,[...path,'b']);if(b)return b;if(x.a.k==='n'&&x.b.k==='n'&&priority.includes(x.k))return{x,path};}else if(x.a){const a=eligible(x.a,priority,[...path,'a']);if(a)return a;if(x.a.k==='n'&&priority.includes(x.k))return{x,path};}return null;}
 const group=innermost(n);
 let focus=group?group.x.a:n,path=group?[...group.path,'a']:[];
 if(group&&focus.k==='n'){
  // The bracket is already evaluated. Its numeric base remains grouped
  // automatically whenever a negative or fractional base needs it.
  function collapse(x){if(!group.path.length)return focus;function set(t,p){return p.length?{...t,[p[0]]:set(t[p[0]],p.slice(1))}:focus;}return set(x,group.path);}
  return {node:collapse(n),operation:'group',calculation:serial(group.x)+'='+serial(focus),tip:' The value inside the bracket is ready.'};
 }
 const hit=eligible(focus,['^'],path)||eligible(focus,['neg','pos'],path)||eligible(focus,['*','/'],path)||eligible(focus,['+','-'],path);
 if(!hit)throw Error('Expression cannot be evaluated: '+serial(n));
 const x=hit.x,op=x.k,a=x.a.q,b=x.b?.q,q=op==='neg'?Q(-a.n,a.d):op==='pos'?a:operate(op,a,b),v=display(q,mode);
 // When this operation finishes a bracket, the whole bracket becomes
 // its evaluated value. The serializer will still group negative bases.
 let where=hit.path;if(group&&hit.path.length===path.length&&hit.path.every((k,i)=>k===path[i]))where=group.path;
 function replace(node,p){return p.length?{...node,[p[0]]:replace(node[p[0]],p.slice(1))}:atom(q,v);}
 let result=replace(n,where);
 // If a leading sign is the only remaining operation, display its signed
 // evaluated value directly; the power calculation remains visible.
 if(result.k==='neg'&&result.a.k==='n'&&op==='^'){const r=Q(-result.a.q.n,result.a.q.d);result=atom(r,display(r,mode));}
 let tip='';
 if(op==='^'){const power=Number(b.n);tip=power===2?' Square the entire base: multiply it by itself.':power===3?' Cube the entire base: multiply three copies of it.':' Apply the exponent to the entire base.';if(n.k==='neg')tip+=' The leading minus sign is outside the power.';}
 else if(group)tip=' Evaluate inside the bracket before operations outside it.';
 else if(mode==='fraction'&&b&&(a.d!==1n||b.d!==1n)){if(op==='+'||op==='-')tip=' Use a common denominator.';if(op==='*')tip=' Multiply and simplify.';if(op==='/')tip=' Multiply by the reciprocal.';}
 return {node:result,operation:op,calculation:serial(x)+'='+v,tip,inside:!!group};
}
const opLabel={'^':'Evaluate the power','*':'Multiply','/':'Divide','+':'Add','-':'Subtract',group:'Evaluate brackets',neg:'Apply the sign',pos:'Apply the sign'};
function plan(source,values,mode=Object.values(values).some(v=>String(v).includes('/'))?'fraction':'decimal',notation=getNotation()){
 let n=substitute(notation.parse(source),values),steps=[{title:'Write the expression',expression:source,detail:'Start with the given algebraic expression.'},{title:'Substitute the values',expression:serial(n),detail:'Replace every letter; put negative and fractional values in brackets and preserve all original grouping.'}];
 let last=0;while(n.k!=='n'){const r=reduceOnce(n,mode);if(++last>50)throw Error('Too many operations');n=r.node;const exp=serial(n);if(exp===steps.at(-1).expression&&!r.inside&&r.operation!=='^'&&n.k==='n'){steps.at(-1).detail+=' '+r.tip;continue;}steps.push({title:r.inside&&r.operation!=='group'?'In brackets: '+opLabel[r.operation].toLowerCase():opLabel[r.operation],expression:exp,detail:'⟦'+r.calculation+'⟧'+r.tip});}
 steps.at(-1).final=true;return {steps,answer:exact(n.q),shown:display(n.q,mode),substituted:steps[1].expression,mode};
}
function assignments(values){return Object.entries(values).map(([v,n])=>v+'='+n);}
function numericalSpec(answer){return {answer_type:'fraction',answer:String(answer),evaluated_rational:true};}
const rawBanks={
 brackets:[
 ['3(x+2)',{x:'-4'}],['4(a-3)',{a:'5'}],['-2(b+5)',{b:'-1'}],['2(m-4)+1',{m:'-2'}],['5(p+1)-3',{p:'2'}],['(q+6)/2',{q:'-2'}],['3(r-s)',{r:'-1',s:'4'}],['2(t+u)+5',{t:'-3',u:'2'}],['7-(v+3)',{v:'-2'}],['2(3w+1)',{w:'-1'}],['(a+b)*(a-b)',{a:'4',b:'-1'}],['6/(x+1)',{x:'2'}]],
 powers:[
 ['x^2',{x:'-3'}],['-a^2',{a:'-4'}],['b^3',{b:'-2'}],['-c^3',{c:'-3'}],['2d^2',{d:'-5'}],['-3e^2',{e:'-2'}],['(2f)^2',{f:'-3'}],['g^2+5',{g:'-4'}],['h^3-2',{h:'3'}],['4j^2-1',{j:'-2'}],['k^2+l^2',{k:'-3',l:'4'}],['m^2-n^2',{m:'-4',n:'5'}]],
 combined:[
 ['(x+2)^2',{x:'-5'}],['(a-3)^2',{a:'1'}],['3(b+1)^2',{b:'-3'}],['(2m-1)^2',{m:'-2'}],['-(p-4)^2',{p:'1'}],['(q+2)^3',{q:'-4'}],['(r-s)^2',{r:'-3',s:'2'}],['(t+u)^2-1',{t:'-4',u:'1'}],['2(v^2-3)',{v:'-3'}],['(w^2+4)/2',{w:'-2'}],['(a+b)^2-a^2',{a:'-3',b:'2'}],['(2x+1)^2+3x',{x:'-2'}]],
 fractional:[
 ['x^2+1',{x:'1/2'}],['-a^2+1',{a:'-1/2'}],['b^3+2',{b:'-0.5'}],['(c+1)^2',{c:'0.5'}],['2(d-1)^2',{d:'1/4'}],['(2e)^2',{e:'-3/4'}],['3f^2-1',{f:'0.6'}],['(g-0.5)^2',{g:'1.2'}],['(h+j)^2/4',{h:'1/2',j:'3/2'}],['(k-l)^2',{k:'3/4',l:'1/4'}],['2(m+n)^3',{m:'1/2',n:'0.25'}],['(p^2+q^2)/2',{p:'1/3',q:'2/3'}]]
};

function questions(mode='all'){return Object.entries(rawBanks).flatMap(([g,rows])=>rows.map(([source,values],i)=>{const p=plan(source,values,undefined);return{id:g+i,group:g,source,values,answer:p.answer,shown:p.shown,spec:numericalSpec(p.answer),why:'Substitute: ⟦'+p.substituted+'⟧. '+p.steps.slice(2).map(s=>s.detail.endsWith('.')?s.detail:s.detail+'.').join(' ')+' Value: ⟦'+p.shown+'⟧.'};})).filter(q=>mode==='all'||q.group===mode);}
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
 return {status:'form',message:'Write the unevaluated calculation using the given values. Preserve the original grouping and place negative bases in brackets.'};
}
function grade(q,value,engine){if(!String(value??'').trim())return {state:'empty',message:'Enter the exact numerical value first.'};if(!engine)return {state:'empty',message:'Answer checking did not load. Reveal the answer instead.'};const r=mark(value,q.spec,engine);return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?r.message:'Not quite. Replace each letter, calculate inside brackets first, then powers, then multiplication and division, then addition and subtraction. Check negative signs.'};}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,plan,questions,assignments,fingerprint,mark,grade,terminating,literal,exact};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('spb-'+id),math=s=>window.NJAlgebraInput.math(String(s)),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){const preset=by('preset');if(!preset)return;if(window.NJAnswers&&!window.NJAnswers.powersSubstitutionForm){const base=window.NJAnswers;window.NJAnswers=Object.freeze({...base,powersSubstitutionForm:true,check:(v,s)=>mark(v,s,base)});}
 if(!window.NJAlgebraInput){by('model-status').textContent='Notation renderer unavailable. Reload to use the model.';return;}
 let stage=0,selected=presets[0],values={...selected.values},p;
 const model=by('model'),forward=by('forward'),back=by('back');
 function showValues(visual,vs){visual.replaceChildren();for(const a of assignments(vs)){let box=el('span','spb-value-card');box.innerHTML=math(a);visual.append(box);}}
 function draw(){
  p=plan(selected.source,values);stage=Math.min(stage,p.steps.length-1);by('expression').innerHTML=math(selected.source);showValues(by('values'),values);
  model.replaceChildren();for(let i=0;i<=stage;i++){const s=p.steps[i],card=el('div','spb-step-card'+(i===stage?' current':'')),title=el('div','spb-step-title',s.title),value=el('div','spb-step-math');value.innerHTML=math(s.expression);const detail=el('div','spb-step-description');detail.innerHTML=fmt(s.detail);card.append(title,value,detail);model.append(card);}
  const done=stage===p.steps.length-1;by('result').hidden=!done;by('result-expression').innerHTML=math(p.shown);by('model-status').textContent='Step '+(stage+1)+' of '+p.steps.length+(done?' — evaluated':'');
  back.disabled=stage===0;forward.disabled=done;forward.textContent=done?'Evaluated':stage===0?'Substitute values':'Next calculation';
 }
 function controls(){by('inputs').replaceChildren();for(const v of Object.keys(values)){const label=el('label','spb-field');const title=el('span');title.innerHTML='Value of '+math(v);const sel=el('select');sel.setAttribute('aria-label','Value of '+v);for(const n of selected.allowed[v]){const op=el('option','',String(n).replace('/','⁄').replace('-','−'));op.value=String(n);sel.append(op);}sel.value=String(values[v]);sel.addEventListener('change',()=>{values[v]=sel.value;stage=0;draw();});label.append(title,sel);by('inputs').append(label);}}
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
