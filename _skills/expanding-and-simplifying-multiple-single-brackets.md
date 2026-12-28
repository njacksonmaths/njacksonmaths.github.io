---
layout: skill
title: Expanding and Simplifying Multiple Single Brackets
skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-and-simplifying-multiple-single-brackets
objective: Expand each separate single bracket, including brackets being subtracted, then collect like terms to give a fully simplified expression.
hero:
  left: 3(2𝑥+4)−2(𝑥−5)
  right: 4𝑥+22
  caption: 'Expand first: 6𝑥+12−2𝑥+10. Then collect like terms.'
video_id: ''
video_title: Expanding and simplifying multiple single brackets
video_plan:
- Recap the distributive law and collecting signed like terms.
- 'Explain the two-stage method: expand each bracket separately, then collect the resulting like terms.'
- Model two brackets added together and group the variable terms and constants.
- Model subtraction of a bracket using the signed outside multiplier.
- Extend to three separate brackets, different variables and algebraic multipliers.
- Show that terms which cancel are omitted and check that no like terms remain uncollected.
examples:
- heading: Expand two brackets joined by addition
  prompt: Expand and simplify 2(𝑥+3)+3(𝑥+4).
  steps:
  - 'Expand the first bracket: 2(𝑥+3)=2𝑥+6.'
  - 'Expand the second bracket: 3(𝑥+4)=3𝑥+12.'
  - 'Collect the x terms and the constants: 2𝑥+6+3𝑥+12=5𝑥+18.'
  answer: 5𝑥+18
  note: First remove both brackets. Then add the coefficients of the like terms.
- heading: Subtract a bracket
  prompt: Expand and simplify 3(2𝑥+4)−2(𝑥−5).
  steps:
  - 'Expand the first bracket: 3(2𝑥+4)=6𝑥+12.'
  - The second multiplier is −2, so −2(𝑥−5)=−2𝑥+10.
  - 'Collect signed terms: 6𝑥+12−2𝑥+10=4𝑥+22.'
  answer: 4𝑥+22
  note: The minus sign applies to the entire second bracket, not just its first term.
- heading: Collect terms that cancel
  prompt: Expand and simplify 4(𝑎+2)−2(2𝑎−3).
  steps:
  - 'Expand the brackets: 4𝑎+8−4𝑎+6.'
  - 'The a terms cancel: 4𝑎−4𝑎=0.'
  - 'Collect the constants: 8+6=14.'
  answer: '14'
  note: If a variable term has a combined coefficient of zero, leave it out.
- heading: Three brackets and different variables
  prompt: Expand and simplify 2(3𝑥+𝑦)−3(𝑥−2𝑦)+(𝑥−𝑦).
  steps:
  - 'Expand all three brackets: 6𝑥+2𝑦−3𝑥+6𝑦+𝑥−𝑦.'
  - 'Collect x terms: 6𝑥−3𝑥+𝑥=4𝑥.'
  - 'Collect y terms: 2𝑦+6𝑦−𝑦=7𝑦.'
  answer: 4𝑥+7𝑦
  note: Treat x and y as different groups of like terms. The last bracket has an implicit multiplier of 1.
- heading: Algebraic multipliers and powers
  prompt: Expand and simplify 2𝑥(𝑥+3)−3𝑥(𝑥−2).
  steps:
  - 'Expand the first bracket: 2𝑥²+6𝑥.'
  - 'Expand the second using the negative multiplier: −3𝑥²+6𝑥.'
  - 'Collect the squared terms and the linear terms separately: 2𝑥²+6𝑥−3𝑥²+6𝑥=−𝑥²+12𝑥.'
  answer: −𝑥²+12𝑥
  note: Terms in x squared are not like terms with terms in x.
diagnostic:
- prompt: Expand and simplify 2(𝑥+5)+3(𝑥+1).
  options:
  - text: 5𝑥+6
    correct: false
    feedback: The constant in each bracket must be multiplied before collecting.
  - text: 5𝑥+13
    correct: true
    feedback: 'Correct: 2𝑥+10+3𝑥+3=5𝑥+13.'
  - text: 2𝑥+10+3𝑥+3
    correct: false
    feedback: Both brackets are expanded, but like terms still need collecting.
  - text: 5(𝑥+6)
    correct: false
    feedback: Expand each bracket independently; their multipliers cannot simply be added.
- prompt: Expand and simplify 4(2𝑥−3)−3(𝑥−2).
  options:
  - text: 5𝑥−18
    correct: false
    feedback: The product of −3 and −2 is positive, so the last constant is +6.
  - text: 11𝑥−6
    correct: false
    feedback: The second x term is −3x, not +3x.
  - text: 5𝑥−6
    correct: true
    feedback: 'Correct: 8𝑥−12−3𝑥+6=5𝑥−6.'
  - text: 5𝑥+6
    correct: false
    feedback: 'Collect the constants with their signs: −12+6=−6.'
- prompt: Expand and simplify 3𝑎(𝑎+2)−𝑎(3𝑎−4).
  options:
  - text: 10𝑎
    correct: true
    feedback: Correct. The squared terms cancel and the linear terms give 6𝑎+4𝑎=10𝑎.
  - text: 2𝑎
    correct: false
    feedback: The second multiplier is −a, so the product with −4 is +4a.
  - text: 6𝑎²+10𝑎
    correct: false
    feedback: The second squared term is negative, so the squared terms cancel.
  - text: 3𝑎²+6𝑎−3𝑎²+4𝑎
    correct: false
    feedback: You have expanded both brackets. Now collect the like terms.
practice:
- heading: Two brackets joined by addition
  items:
  - prompt: Expand and simplify 2(𝑥+4)+3(𝑥+1).
    solution: 2𝑥+8+3𝑥+3=5𝑥+11.
    answer_type: algebra
    answer: 5x+11
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 4(𝑎+2)+2(3𝑎+5).
    solution: 4𝑎+8+6𝑎+10=10𝑎+18.
    answer_type: algebra
    answer: 10a+18
    variables:
    - a
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 3(2𝑏−1)+5(𝑏+4).
    solution: 6𝑏−3+5𝑏+20=11𝑏+17.
    answer_type: algebra
    answer: 11b+17
    variables:
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 6(𝑝−2)+2(3𝑝−1).
    solution: 6𝑝−12+6𝑝−2=12𝑝−14.
    answer_type: algebra
    answer: 12p-14
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Subtraction and cancellation
  items:
  - prompt: Expand and simplify 4(𝑦+3)−2(𝑦+5).
    solution: 4𝑦+12−2𝑦−10=2𝑦+2.
    answer_type: algebra
    answer: 2y+2
    variables:
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 5(2𝑚−1)−3(𝑚−4).
    solution: 10𝑚−5−3𝑚+12=7𝑚+7.
    answer_type: algebra
    answer: 7m+7
    variables:
    - m
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify −3(2𝑛+4)+5(𝑛−1).
    solution: −6𝑛−12+5𝑛−5=−𝑛−17.
    answer_type: algebra
    answer: -n-17
    variables:
    - n
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 3(2𝑞+5)−6(𝑞−2).
    solution: 6𝑞+15−6𝑞+12=27. The q terms cancel.
    answer_type: algebra
    answer: '27'
    variables:
    - q
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Several brackets, variables and powers
  items:
  - prompt: Expand and simplify 2(3𝑎+𝑏)−3(𝑎−2𝑏).
    solution: 6𝑎+2𝑏−3𝑎+6𝑏=3𝑎+8𝑏.
    answer_type: algebra
    answer: 3a+8b
    variables:
    - a
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 4(𝑥−2)−2(𝑥+3)+3(2𝑥+1).
    solution: 4𝑥−8−2𝑥−6+6𝑥+3=8𝑥−11.
    answer_type: algebra
    answer: 8x-11
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 3𝑝(2𝑝−1)−2𝑝(𝑝+4).
    solution: 6𝑝²−3𝑝−2𝑝²−8𝑝=4𝑝²−11𝑝.
    answer_type: algebra
    answer: 4p^2-11p
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify 2𝑟(𝑟−3)−3(𝑟²−2𝑟+5).
    solution: 2𝑟²−6𝑟−3𝑟²+6𝑟−15=−𝑟²−15. The linear terms cancel.
    answer_type: algebra
    answer: -r^2-15
    variables:
    - r
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
challenge:
  prompt: (a) Expand and simplify 3(2𝑥−5)−2(𝑥−7)+4(𝑥+1). (b) What positive integer multiplier of 3𝑥−2 makes the expression obtained by adding 2(𝑥+3) equal to 14𝑥−2? (c) Expand and simplify 2𝑎(3𝑎−4)−3𝑎(2𝑎+1)+11𝑎. Explain why the two expressions in part (c) are equal for every value of a.
  answer_type: multi_part
  parts:
  - label: a) Simplified expression
    answer_type: algebra
    answer: 8x+3
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - label: b) Missing multiplier
    answer_type: integer
    answer: '4'
  - label: c) Simplified expression
    answer_type: algebra
    answer: '0'
    variables:
    - a
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  solution: '(a) 6𝑥−15−2𝑥+14+4𝑥+4=8𝑥+3. (b) The multiplier is 4: 2(𝑥+3)+4(3𝑥−2)=2𝑥+6+12𝑥−8=14𝑥−2. (c) 2𝑎(3𝑎−4)−3𝑎(2𝑎+1)+11𝑎=6𝑎²−8𝑎−6𝑎²−3𝑎+11𝑎=0. Both the quadratic terms and the linear terms cancel for every value of a, so the original expression is identically zero.'
related:
- kind: Prerequisite
  title: Expanding Brackets with Negative Multipliers
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-brackets-with-negative-multipliers
  description: Expand a bracket with a negative outside multiplier accurately.
- kind: Prerequisite
  title: Collecting Signed Like Terms
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-signed-like-terms
  description: Group terms with matching variable factors and combine signed coefficients.
- kind: Related skill
  title: Using Algebra to Prove Identities
  skill_id: skill-algebra--algebraic-notation-and-expressions--algebraic-proof--using-algebra-to-prove-identities
  description: Use expanding and collecting to establish identities.
- kind: Related skill
  title: Expanding Non-Monic Quadratic Expressions
  skill_id: skill-algebra--quadratic-algebra--expanding-double-brackets--expanding-non-monic-quadratic-expressions
  description: Collect like terms after expanding double brackets.
- kind: Next skill
  title: Expanding Triple Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-triple-brackets
  description: Expand three factors using double-bracket expansion followed by collection.
---
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.msb-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.msb-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.msb-field{display:grid;gap:5px;flex:1;min-width:145px;color:#415b70;font-weight:650;font-size:.85rem}.msb-field select,.msb-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.msb-field input{font-size:1.15rem}.msb-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.msb-btn.secondary{background:#fff;color:#1c6b86}.msb-btn:disabled,.msb-keyline button:disabled{opacity:.48;cursor:not-allowed}.msb-btn:focus-visible,.msb-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.msb-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.msb-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.msb-result .msb-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.msb-result[hidden],.msb-equation[hidden]{display:none!important}.msb-small{font-size:.85rem;color:#526877;margin:6px 0}.msb-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.msb-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.msb-feedback[data-state=retry]{background:#fff1e3;color:#944511}.msb-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.msb-keyline span{display:contents}.msb-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer;min-width:36px}
.msb-grid-wrap{overflow-x:auto;margin:13px 0}.msb-dgrid{border-collapse:separate;border-spacing:5px;width:100%;table-layout:fixed;min-width:270px;color:#173451}.msb-dgrid th,.msb-dgrid td{padding:12px 5px;text-align:center;border-radius:7px;border:1px solid #bed3dd;background:white;font-size:clamp(1rem,2.5vw,1.45rem)}.msb-dgrid th{background:#e3edf4;font-weight:650}.msb-dgrid th:first-child{width:17%;background:#d6e5ed}.msb-dgrid td.pending{border-style:dashed;color:#758894;background:#f7fafb}.msb-dgrid td.done{background:#e4f4eb;color:#175e45;border-color:#a6d2be}.msb-dgrid th.current,.msb-dgrid td.current{background:#d9f0e8;border:2px solid #21816d;color:#155d4d}.msb-grid-detail{font-size:.85rem;color:#486174;margin-top:6px;font-weight:500}.msb-grid-product{font-weight:700;font-size:1.1em}.msb-step-label{font-size:.88rem;font-weight:700;color:#416175}.msb-rule{padding:14px;border-left:4px solid #26816e;background:#edf7f3;border-radius:8px;margin:12px 0}
@media(max-width:560px){.msb-box{padding:10px}.msb-controls{align-items:stretch}.msb-btn{flex:1}.msb-dgrid th,.msb-dgrid td{padding:8px 3px}.msb-grid-detail{font-size:.72rem}}
.msb-sign{display:inline-block;margin:4px 0;padding:3px 8px;border-radius:999px;font-size:.78rem;font-weight:650;white-space:nowrap}.msb-neg{background:#fbe9e9;color:#8b3030;border:1px solid #e9b6b6}.msb-pos{background:#e0f3e8;color:#176047;border:1px solid #b4dfc5}.msb-sign-grid th:first-child{width:30%}

.msb-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,215px),1fr));gap:10px;margin:12px 0}.msb-card{border:1px solid #c6dce0;border-radius:11px;background:white;padding:12px;min-width:0}.msb-card.current{border:2px solid #298575;background:#effaf5}.msb-card.pending{background:#f7fafc;border-style:dashed}.msb-card-label{font-size:.84rem;font-weight:700;color:#34566b}.msb-card-expression{text-align:center;font-size:clamp(1.14rem,2.4vw,1.55rem);padding:8px 0;overflow:auto;color:#173451}.msb-products{display:grid;gap:5px;margin-top:6px}.msb-product{background:#e8f3f8;border-radius:6px;border:1px solid #ccdde6;padding:7px;text-align:center;overflow:auto}.msb-collect{background:#fff;border:1px solid #b6d1dc;border-radius:10px;padding:12px;margin:10px 0}.msb-collect-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px}.msb-collect-group{border:1px solid #c6dce0;border-radius:8px;padding:10px;background:#f3f8fa;min-width:0;text-align:center}.msb-collect-group[data-cancelled=true]{background:#f6f6f6;border-style:dashed}.msb-collect-group .msb-card-expression{min-height:28px}.msb-collect[hidden]{display:none!important}.msb-collection-label{font-weight:700;color:#34566b;font-size:.86rem}.msb-demo-steps{display:grid;gap:7px;margin:10px 0}.msb-demo-steps>div{padding:10px;background:#f6fafc;border-left:3px solid #27816e;border-radius:6px}.msb-demo-steps math{font-size:1.15em}
</style>
<div class="knowledge-text">
<h3>Expand first, then collect like terms</h3>
<p>Several separate brackets can occur in one expression, joined by addition or subtraction. Expand each bracket individually by distributing its entire signed multiplier. Then collect the resulting like terms. This is different from multiplying two brackets together.</p>
<div class="msb-rule"><strong>Two-stage method</strong><div class="msb-demo-steps"><div><strong>1. Expand every bracket:</strong><div class="msb-equation">3(2𝑥+4)−2(𝑥−5)=6𝑥+12−2𝑥+10</div></div><div><strong>2. Collect like terms:</strong><div class="msb-equation">6𝑥+12−2𝑥+10=4𝑥+22</div></div></div><p>The negative multiplier of the second bracket applies to both terms. Keep their signs when collecting.</p></div>
<h3>Group terms of the same type</h3>
<div class="msb-collect-grid"><div class="msb-collect-group"><div class="msb-collection-label">Terms in x</div><div class="msb-card-expression">6𝑥−2𝑥</div><div class="msb-card-expression">4𝑥</div></div><div class="msb-collect-group"><div class="msb-collection-label">Constants</div><div class="msb-card-expression">12+10</div><div class="msb-card-expression">22</div></div></div><div class="msb-equation">4𝑥+22</div>
<p>Only like terms can be collected. The variable factors and their powers must match, for example, terms in x squared collect with other terms in x squared, not with terms in x. If a group's coefficients add to zero, the whole group cancels.</p>
<div class="msb-box"><h4>Interactive expand-and-collect model</h4><p>Choose an expression, adjust the coefficients of the first two multipliers, then expand the brackets one by one. Collect the signed products only after all brackets have been expanded.</p>
<div class="msb-controls"><label class="msb-field" for="msb-preset">Expression type<select id="msb-preset"><option value="0">Two positive brackets</option><option value="1">Subtract a bracket</option><option value="2">Negative first multiplier</option><option value="3">Variable terms cancel</option><option value="4">Different variables</option><option value="5">Three separate brackets</option><option value="6">Quadratic and linear terms</option><option value="7">Algebraic multipliers</option></select></label><label class="msb-field" for="msb-coeff1">First multiplier coefficient<select id="msb-coeff1"><option value="-5">−5</option><option value="-4">−4</option><option value="-3">−3</option><option value="-2">−2</option><option value="-1">−1</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select></label><label class="msb-field" for="msb-coeff2">Second multiplier coefficient<select id="msb-coeff2"><option value="-5">−5</option><option value="-4">−4</option><option value="-3">−3</option><option value="-2">−2</option><option value="-1">−1</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select></label><button class="msb-btn secondary" type="button" id="msb-model-reset">Reset model</button></div>
<div id="msb-expression" class="msb-equation">2(𝑥+3)+3(𝑥+4)</div><p class="msb-step-label" id="msb-model-status" role="status"></p><div class="msb-cards" id="msb-model"></div><div id="msb-expanded" class="msb-collect" hidden><strong>Expanded, before collecting</strong><div class="msb-equation" id="msb-expanded-expression"></div></div><div id="msb-collection" class="msb-collect" hidden><strong>Collect like terms</strong><div class="msb-collect-grid" id="msb-collection-groups"></div></div><div id="msb-result" class="msb-result" hidden>Fully simplified expression<div class="msb-equation" id="msb-result-expression"></div></div><div class="msb-controls"><button class="msb-btn secondary" id="msb-back" type="button" disabled>Previous step</button><button class="msb-btn" id="msb-forward" type="button">Expand next bracket</button></div></div>
<h3>Practise expanding and collecting</h3><div class="msb-box"><div class="msb-controls"><label class="msb-field" for="msb-mode">Practice type<select id="msb-mode"><option value="basic">Two brackets added</option><option value="signed">Subtraction and cancellation</option><option value="multi">Multiple variables and brackets</option><option value="powers">Algebraic multipliers and powers</option><option value="all" selected>All questions</option></select></label><button class="msb-btn secondary" id="msb-reset" type="button">Reset practice</button></div>
<p class="msb-small" id="msb-round" aria-live="polite">Question 1</p><div class="msb-equation" id="msb-question" aria-live="polite"></div>
<form id="msb-answer-form" novalidate><label class="msb-field" for="msb-answer">Fully simplified expression<input id="msb-answer" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="e.g. 4x+22"></label><div class="msb-keyline" id="msb-keys"><span id="msb-variables"></span><button type="button" data-insert="+">+</button><button type="button" data-insert="−">−</button><button type="button" data-insert="^2" aria-label="Insert squared exponent">²</button><button type="button" data-insert="^3" aria-label="Insert cubed exponent">³</button><button type="button" data-insert="^">^</button></div><div class="msb-equation" id="msb-preview" aria-label="Notation preview" hidden></div><p class="msb-small">Enter the expanded and fully collected expression. Use ^ for powers, e.g. x^2. Equivalent simplified expressions with reordered terms are accepted.</p><div class="msb-controls"><button class="msb-btn" id="msb-check" type="submit">Check answer</button><button class="msb-btn secondary" id="msb-reveal" type="button">Reveal answer</button><button class="msb-btn" id="msb-next" type="button" disabled>Next question</button></div></form><p class="msb-feedback" id="msb-feedback" role="status"></p><p class="msb-small" id="msb-score" aria-live="polite">First answers correct: 0 / 0</p><p class="msb-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive model and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> collecting inside different brackets before distributing their multipliers; losing the negative sign on a subtracted bracket; expanding only one term; collecting unlike terms; leaving the expression expanded but not collected.</div><div class="recap" id="prerequisite"><strong>Before you begin:</strong> expand single brackets accurately and collect like terms with signed coefficients.</div></div>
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
const T=(c,v='')=>({c,v});
const G=(k,...ts)=>({k:T(...k),terms:ts.map(t=>T(...t))});
const presets=[
 {name:'Two positive brackets',groups:[G([2],[1,'x'],[3]),G([3],[1,'x'],[4])]},
 {name:'Subtract a bracket',groups:[G([3],[2,'x'],[4]),G([-2],[1,'x'],[-5])]},
 {name:'Negative first multiplier',groups:[G([-3],[2,'x'],[4]),G([5],[1,'x'],[-1])]},
 {name:'Variable terms cancel',groups:[G([4],[1,'x'],[2]),G([-2],[2,'x'],[-3])]},
 {name:'Different variables',groups:[G([2],[3,'x'],[1,'y']),G([-3],[1,'x'],[-2,'y'])]},
 {name:'Three separate brackets',groups:[G([4],[1,'x'],[-2]),G([-2],[1,'x'],[3]),G([3],[2,'x'],[1])]},
 {name:'Quadratic and linear terms',groups:[G([2],[3,'x^2'],[1,'x'],[-4]),G([-3],[1,'x^2'],[-2,'x'],[5])]},
 {name:'Algebraic multipliers',groups:[G([2,'x'],[1,'x'],[3]),G([-3,'x'],[1,'x'],[-2])]}
];
function term(t){const abs=Math.abs(t.c);return (t.c<0?'-':'')+(t.v?(abs===1?'':abs)+t.v:String(abs));}
function expression(terms){return terms.length?terms.map((t,i)=>(i&&t.c>0?'+':'')+term(t)).join(''):'0';}
function factors(v){const r={};for(const m of v.matchAll(/([a-z])(?:\^(\d+))?/g))r[m[1]]=(r[m[1]]||0)+Number(m[2]||1);return r;}
function mul(k,t){const vars=factors(k.v+t.v),v=Object.keys(vars).sort().map(x=>x+(vars[x]===1?'':'^'+vars[x])).join('');return T(k.c*t.c,v);}
function degree(v){return Object.values(factors(v)).reduce((a,b)=>a+b,0);}
function plan(groups){
 const expandedGroups=groups.map(({k,terms},i)=>{
  const coefficient=!k.v&&Math.abs(k.c)===1?(k.c<0?'-':''):term(k);
  const source=coefficient+'('+expression(terms)+')';
  const products=terms.map(t=>{const out=mul(k,t);return {input:term(t),calculation:(k.c<0?'('+term(k)+')':term(k))+'*'+(t.c<0?'('+term(t)+')':term(t)),product:term(out),out};});
  return {source,products,expanded:expression(products.map(t=>t.out)),positive:k.c>0};
 });
 const source=expandedGroups.map((g,i)=>(i&&g.positive?'+':'')+g.source).join('');
 const expandedTerms=expandedGroups.flatMap(g=>g.products.map(t=>t.out)),expanded=expression(expandedTerms);
 const grouped=new Map();
 for(const t of expandedTerms){if(!grouped.has(t.v))grouped.set(t.v,[]);grouped.get(t.v).push(t);}
 const collection=[...grouped.entries()].sort((a,b)=>degree(b[0])-degree(a[0])||a[0].localeCompare(b[0])).map(([v,terms])=>{const c=terms.reduce((sum,t)=>sum+t.c,0);return {v,terms,expression:expression(terms),out:T(c,v),total:c===0?'0':term(T(c,v)),cancelled:c===0};});
 const answer=expression(collection.filter(x=>!x.cancelled).map(x=>x.out));
 return {source,groups:expandedGroups,expanded,expandedTerms,collection,answer};
}
const rawBanks={
basic:[
 [G([2],[1,'x'],[3]),G([4],[1,'x'],[2])],
 [G([3],[2,'a'],[1]),G([2],[1,'a'],[5])],
 [G([4],[1,'b'],[4]),G([3],[2,'b'],[3])],
 [G([5],[3,'p'],[2]),G([2],[2,'p'],[-1])],
 [G([6],[1,'q'],[-2]),G([2],[3,'q'],[4])],
 [G([2],[3,'r'],[5]),G([7],[1,'r'],[-1])],
 [G([8],[2,'m'],[-3]),G([3],[1,'m'],[2])],
 [G([3],[2,'n'],[5]),G([4],[3,'n'],[-2])],
 [G([4],[1,'y'],[-7]),G([2],[2,'y'],[4])],
 [G([9],[1,'t'],[4]),G([1],[2,'t'],[3])],
 [G([2],[-3,'s'],[7]),G([4],[2,'s'],[2])],
 [G([5],[4,'w'],[8]),G([3],[2,'w'],[-4])]],
signed:[
 [G([2],[3,'x'],[7]),G([-4],[1,'x'],[3])],
 [G([3],[2,'a'],[-4]),G([-2],[3,'a'],[2])],
 [G([-4],[-1,'b'],[6]),G([2],[2,'b'],[-1])],
 [G([5],[3,'p'],[-2]),G([-2],[1,'p'],[-4])],
 [G([-6],[-2,'q'],[5]),G([-3],[1,'q'],[-2])],
 [G([7],[2,'r'],[-3]),G([-1],[3,'r'],[1])],
 [G([4],[1,'m'],[-5]),G([-4],[1,'m'],[-5])],
 [G([-3],[-4,'n'],[-2]),G([1],[5,'n'],[4])],
 [G([4],[5],[-2,'y']),G([-2],[1,'y'],[-3])],
 [G([9],[3,'t'],[-1]),G([-3],[9,'t'],[-2])],
 [G([-2],[-6,'s'],[7]),G([-4],[2,'s'],[3])],
 [G([5],[-1,'w'],[-4]),G([-3],[2,'w'],[-1])]],
multi:[
 [G([2],[1,'x'],[3,'y']),G([3],[2,'x'],[-1,'y'])],
 [G([3],[2,'a'],[-1,'b']),G([-2],[1,'a'],[2,'b'])],
 [G([4],[3,'p'],[2,'q'],[5]),G([-3],[1,'p'],[2,'q'],[-1])],
 [G([5],[2,'m'],[-3,'n']),G([2],[3,'m'],[2,'n']),G([-1],[1,'m'],[3,'n'])],
 [G([6],[1,'r'],[1,'s'],[-4]),G([-2],[3,'r'],[1,'s'],[2])],
 [G([7],[-2,'u'],[3,'v']),G([2],[4,'u'],[-1,'v'])],
 [G([3],[2,'a'],[-1,'c']),G([-2],[1,'a'],[2,'c']),G([1],[1,'a'],[-1,'c'])],
 [G([3],[1,'p'],[2,'q'],[-3,'r']),G([-2],[2,'p'],[1,'q'],[-1,'r'])],
 [G([4],[-3,'y'],[-2,'x'],[4]),G([2],[3,'y'],[2,'x'],[-1])],
 [G([2],[2,'m'],[-3]),G([3],[1,'m'],[2]),G([-4],[1,'m'],[-1])],
 [G([2],[5],[-4,'b']),G([-3],[2,'b'],[-1]),G([1],[2,'b'],[4])],
 [G([-5],[-1,'a'],[-1,'b']),G([3],[2,'a'],[1,'b']),G([-2],[1,'a'],[-2,'b'])]],
powers:[
 [G([2,'x'],[3,'x'],[4]),G([-3,'x'],[1,'x'],[-2])],
 [G([3,'a'],[2,'a'],[-1]),G([2,'a'],[3,'a'],[5])],
 [G([-4,'b'],[-1,'b'],[-3]),G([2,'b'],[1,'b'],[-1])],
 [G([5,'p'],[-2,'p'],[1,'q']),G([-2,'p'],[3,'p'],[-2,'q'])],
 [G([2],[3,'q^2'],[-2,'q'],[1]),G([-3],[1,'q^2'],[2,'q'],[-4])],
 [G([2,'r'],[1,'r^2'],[-1,'r']),G([3,'r'],[1,'r^2'],[2,'r'])],
 [G([4,'m'],[2,'m'],[-3,'n']),G([-2,'m'],[4,'m'],[-1,'n'])],
 [G([-3,'x'],[4,'x^2'],[-2,'x'],[-1]),G([2,'x'],[3,'x^2'],[1,'x'],[4])],
 [G([4,'y'],[-1,'x'],[2,'y'],[-6]),G([-2,'y'],[3,'x'],[-2,'y'],[3])],
 [G([3],[2,'t^2'],[5]),G([-2],[3,'t^2'],[4])],
 [G([2,'s'],[-3,'s^2'],[4,'u'],[-2]),G([-1,'s'],[2,'s^2'],[-1,'u'],[4])],
 [G([3,'w'],[2,'w'],[3]),G([-3,'w'],[2,'w'],[3])]]
};
function questions(mode='all'){
 return Object.entries(rawBanks).flatMap(([g,rows])=>rows.map((groups,i)=>{const p=plan(groups),variables=[...new Set(groups.flatMap(({k,terms})=>[k,...terms].flatMap(t=>t.v.match(/[a-z]/g)||[])))].sort();return {id:g+i,group:g,groups,source:p.source,answer:p.answer,expanded:p.expanded,spec:{answer_type:'algebra',answer:p.answer,variables,required_form:'expanded_and_collected'},why:'Expand: ⟦'+p.source+'='+p.expanded+'⟧. Collect: '+p.collection.map(c=>'⟦'+c.expression+'='+c.total+'⟧').join('; ')+'. Result: ⟦'+p.answer+'⟧.'};})).filter(q=>mode==='all'||q.group===mode);
}
// Correct the shared engine's leading-negative-coefficient form check only
// for genuinely expanded, collected monomials with exact equivalence.
function conventional(value,engine){
 const s=engine.normalize(String(value)).replace(/\^\(\s*(\d+)\s*\)/g,'^$1');
 const re=/([+-]?)\s*(?:(\d+(?:\.\d+)?)\s*(?:\*\s*)?((?:[a-zA-Z](?:\s*\^\s*\d+)?)(?:\s*\*?\s*[a-zA-Z](?:\s*\^\s*\d+)?)*)|((?:[a-zA-Z](?:\s*\^\s*\d+)?)(?:\s*\*?\s*[a-zA-Z](?:\s*\^\s*\d+)?)*)|(\d+(?:\.\d+)?))\s*/gy;
 const seen=new Set();let at=0;
 while(at<s.length){
  re.lastIndex=at;const m=re.exec(s);if(!m||(at>0&&!m[1]))return false;
  const fs=[...(m[3]||m[4]||'').matchAll(/([a-zA-Z])(?:\s*\^\s*(\d+))?/g)];
  if(new Set(fs.map(x=>x[1])).size!==fs.length||fs.some(f=>Number(f[2]||1)<1))return false;
  const key=fs.map(f=>f[1]+'^'+Number(f[2]||1)).sort().join('')||'constant';
  if(seen.has(key)||Number(m[2]??m[5]??1)===0)return false;seen.add(key);at=re.lastIndex;
 }
 return seen.size>0;
}
// A leading minus before a grouped sum is itself an unexpanded bracket.
// The shared engine flattens the unary sign, so check the displayed form
// before accepting an equivalent expression.
function needsDistribution(value){
 if(typeof value!=='string'||!value.includes('('))return false;
 try{
  const parse=(typeof module==='object'&&module.exports?require('./notation.cjs'):window.NJAlgebraInput).parse;
  const isSum=n=>{while(n&&(n.k==='group'||n.k==='pos'))n=n.a;return n&&(n.k==='+'||n.k==='-');};
  const walk=n=>!!n&&((n.k==='neg'&&isSum(n.a))||(n.k==='-'&&isSum(n.b))||(n.k==='*'&&(isSum(n.a)||isSum(n.b)))||walk(n.a)||walk(n.b));
  return walk(parse(value));
 }catch{return false;}
}
function mark(value,spec,engine){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.required_form==='expanded_and_collected')){
  if(!Array.isArray(value))return {status:'invalid',message:'Complete the answer fields.'};
  const parts=spec.parts.map((p,i)=>mark(value[i],p,engine)),good=parts.filter(p=>p.status==='correct').length;
  return {status:good===parts.length?'correct':good?'partial':'incorrect',message:good===parts.length?'Correct — all parts!':good+' of '+parts.length+' parts correct.',parts};
 }
 if(typeof value==='string')value=value.replace(/[\u{1D434}-\u{1D467}ℎ]/gu,c=>c.normalize('NFKC'));
 const r=engine.check(value,spec);
 if(spec?.answer_type==='algebra'&&spec.required_form==='expanded_and_collected'&&r.status==='correct'&&needsDistribution(value))return {status:'form',message:'Your expression is equivalent, but expand every bracket and collect all like terms.'};
 if(spec?.answer_type==='algebra'&&spec.required_form==='expanded_and_collected'&&r.status==='form'&&conventional(value,engine)&&engine.check(value,{...spec,required_form:undefined}).status==='correct')return {status:'correct',message:'Correct!'};
 return r;
}
function grade(q,value,engine){
 if(!String(value??'').trim())return {state:'empty',message:'Enter your fully simplified expression first.'};
 if(!engine)return {state:'empty',message:'Answer checking did not load. Reveal the answer instead.'};
 const r=mark(value,q.spec,engine);
 return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?r.message:'Expand every bracket using its signed multiplier. Then collect only terms with the same variable factors and powers.'};
}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,plan,questions,grade,mark,expression};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('msb-'+id),math=s=>window.NJAlgebraInput.math(String(s)),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){
 const preset=by('preset');if(!preset)return;
 if(window.NJAnswers&&!window.NJAnswers.multipleExpansionForm){const base=window.NJAnswers;window.NJAnswers=Object.freeze({...base,multipleExpansionForm:true,check:(v,s)=>mark(v,s,base)});}
 if(!window.NJAlgebraInput){by('model-status').textContent='Reload to use the notation renderer.';return;}
 const coeff1=by('coeff1'),coeff2=by('coeff2'),model=by('model'),forward=by('forward'),back=by('back');let stage=0,selected=presets[0],p;
 function mathNode(cls,expr){const n=el('div',cls);n.innerHTML=math(expr);return n;}
 function draw(){
  const groups=selected.groups.map((g,i)=>({k:T(i===0?+coeff1.value:i===1?+coeff2.value:g.k.c,g.k.v),terms:g.terms}));
  p=plan(groups);const count=p.groups.length,done=stage>count;stage=Math.max(0,Math.min(stage,count+1));by('expression').innerHTML=math(p.source);
  model.replaceChildren();
  p.groups.forEach((g,i)=>{
   const revealed=stage>i,active=stage===i+1;
   const card=el('div','msb-card'+(active?' current':revealed?'':' pending'));
   card.append(el('div','msb-card-label','Bracket '+(i+1)),mathNode('msb-card-expression',g.source));
   if(revealed){const products=el('div','msb-products');for(const prod of g.products)products.append(mathNode('msb-product',prod.calculation+'='+prod.product));card.append(products,el('div','msb-card-label','Expanded'),mathNode('msb-card-expression',g.expanded));}
   else card.append(el('p','msb-small','Waiting to expand'));
   model.append(card);
  });
  by('expanded').hidden=stage<count;by('expanded-expression').innerHTML=stage>=count?math(p.expanded):'';
  by('collection').hidden=!done;const grouped=by('collection-groups');grouped.replaceChildren();
  if(done){for(const c of p.collection){const box=el('div','msb-collect-group');box.dataset.cancelled=String(c.cancelled);const label=el('div','msb-collection-label');if(c.v)label.innerHTML='Terms in '+math(c.v);else label.textContent='Constants';box.append(label,mathNode('msb-card-expression',c.expression+'='+c.total));if(c.cancelled)box.append(el('p','msb-small','Cancels to zero'));grouped.append(box);}}
  by('result').hidden=!done;by('result-expression').innerHTML=done?math(p.answer):'';
  by('model-status').textContent=stage===0?'Ready: identify each signed multiplier.':done?'All like terms collected.':stage===count?'All brackets expanded. Now collect like terms.':'Bracket '+stage+' of '+count+' expanded.';
  back.disabled=stage===0;forward.disabled=done;forward.textContent=done?'Simplification complete':stage===count?'Collect like terms':'Expand next bracket';
 }
 function reset(){selected=presets[+preset.value];coeff1.value=String(selected.groups[0].k.c);coeff2.value=String(selected.groups[1].k.c);stage=0;draw();}
 preset.addEventListener('change',reset);for(const control of [coeff1,coeff2])control.addEventListener('change',()=>{stage=0;draw();});forward.addEventListener('click',()=>{stage++;draw();});back.addEventListener('click',()=>{stage--;draw();});by('model-reset').addEventListener('click',reset);reset();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),status=by('feedback');let pool,i,q,attempted,finished,score,n;
 function updatePreview(){const node=by('preview'),v=input.value.trim();if(!v){node.hidden=true;node.replaceChildren();return;}node.hidden=false;try{node.innerHTML=math(v);}catch{node.textContent='Finish entering the expression.';}}
 function say(text,state=''){status.innerHTML=fmt(text);status.dataset.state=state;}
 function stats(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+score+' / '+n;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function item(){q=pool[i];by('question').innerHTML=math(q.source);const vars=by('variables');vars.replaceChildren();for(const v of q.spec.variables){const b=el('button','',v);b.type='button';b.dataset.insert=v;b.setAttribute('aria-label','Insert '+v);vars.append(b);}input.value='';updatePreview();attempted=finished=false;next.disabled=true;freeze(false);say('');stats();}
 function start(){pool=shuffle(questions(mode.value));i=0;score=n=0;item();}
 function record(correct){if(!attempted){n++;score+=correct?1:0;attempted=true;}next.disabled=false;stats();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(q,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{updatePreview();if(!finished)say('');});by('keys').addEventListener('click',e=>{const b=e.target.closest('[data-insert]');if(b&&!b.disabled)insert(b.dataset.insert);});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);input.value=q.answer;updatePreview();say(q.why);finished=true;freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const prev=q.id;pool=shuffle(questions(mode.value));if(pool[0].id===prev)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;item();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
