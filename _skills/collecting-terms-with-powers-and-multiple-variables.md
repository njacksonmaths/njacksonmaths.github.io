---
layout: skill
title: Collecting Terms with Powers and Multiple Variables
skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-terms-with-powers-and-multiple-variables
objective: Simplify expressions by collecting signed coefficients only when every variable and its power match, regardless of factor order.
hero:
  left: 3𝑥²𝑦+5𝑦𝑥²
  right: 8𝑥²𝑦
  caption: The complete variable part must match; add the coefficients, not the powers.
video_id: ''
video_title: Collecting terms with powers and multiple variables
video_plan:
- Recap coefficient, variable part and implicit index of 1. Contrast 3𝑥, 3𝑥² and 3𝑥𝑦.
- 'Collect terms with the same power: 5𝑎²−2𝑎²=3𝑎². Unlike powers cannot be combined.'
- 'Recognise that multiplication is commutative: 𝑎𝑏=𝑏𝑎 and 𝑥²𝑦=𝑦𝑥².'
- 'Group terms with matching variable structures, including examples with the same letters but different powers: 𝑎²𝑏 and 𝑎𝑏².'
- Add signed coefficients separately for each group, including constants, and omit any group whose coefficients cancel.
- Demonstrate equivalent term orders and factor orders, and explain the difference between adding and multiplying algebraic terms.
examples:
- heading: Same letter and same power
  prompt: Simplify 7𝑥²−3𝑥²+4𝑥.
  steps:
  - The first two terms have variable part 𝑥².
  - 'Collect their signed coefficients: 7−3=4.'
  - The third term has variable part 𝑥, so it is unlike.
  answer: 4𝑥²+4𝑥
  note: The power does not change when like terms are added.
- heading: Reorder the factors
  prompt: Simplify 5𝑎𝑏−2𝑏𝑎+3𝑎.
  steps:
  - 'Multiplication is commutative: 𝑏𝑎=𝑎𝑏.'
  - The first two terms have the same variable part 𝑎𝑏.
  - 'Add their coefficients: 5−2=3. Keep 3𝑎 separately.'
  answer: 3𝑎𝑏+3𝑎
  note: The expression has two unlike terms. Factorising is a separate skill.
- heading: A power belongs to its own letter
  prompt: Simplify 4𝑎²𝑏+3𝑎𝑏²−6𝑏𝑎²+2𝑏²𝑎.
  steps:
  - 'Reorder factors: 𝑏𝑎²=𝑎²𝑏 and 𝑏²𝑎=𝑎𝑏².'
  - The 𝑎²𝑏 coefficients give 4−6=−2.
  - The 𝑎𝑏² coefficients give 3+2=5.
  answer: −2𝑎²𝑏+5𝑎𝑏²
  note: Although the two groups contain the same letters, the powers of those letters differ.
- heading: Cancellation and constants
  prompt: Simplify 3𝑥²𝑦−2𝑥𝑦²−3𝑦𝑥²+5+𝑥𝑦²−7.
  steps:
  - 'The 𝑥²𝑦 terms cancel: 3𝑥²𝑦−3𝑦𝑥²=0.'
  - The 𝑥𝑦² coefficients total −2+1=−1.
  - 'Collect the constants: 5−7=−2.'
  answer: −𝑥𝑦²−2
  note: A variable group with coefficient zero is omitted. A coefficient of −1 is written as a minus sign.
- heading: Three variables in a term
  prompt: Simplify 4𝑎𝑏𝑐−2𝑐𝑎𝑏+𝑏𝑐𝑎+3𝑎𝑏.
  steps:
  - The variable factors in 𝑎𝑏𝑐, 𝑐𝑎𝑏 and 𝑏𝑐𝑎 are identical.
  - 'Add the coefficients: 4−2+1=3.'
  - The term 3𝑎𝑏 does not contain c, so keep it separately.
  answer: 3𝑎𝑏𝑐+3𝑎𝑏
  note: Every letter must match, including every letter’s power.
diagnostic:
- prompt: Simplify 3𝑥²+5𝑥².
  options:
  - text: 8𝑥⁴
    correct: false
    feedback: Adding like terms does not add the indices. That rule applies to multiplying powers with the same base.
  - text: 15𝑥²
    correct: false
    feedback: The coefficients are added, not multiplied.
  - text: 8𝑥²
    correct: true
    feedback: Correct. Add 3 and 5, and retain 𝑥².
  - text: 8𝑥
    correct: false
    feedback: The variable part remains squared.
- prompt: Which is like 7𝑎²𝑏?
  options:
  - text: 3𝑎𝑏²
    correct: false
    feedback: The powers of a and b have been swapped.
  - text: −2𝑏𝑎²
    correct: true
    feedback: Correct. Reordering multiplication does not change the variable structure.
  - text: 7𝑎𝑏
    correct: false
    feedback: The power of a is different.
  - text: 7𝑎²
    correct: false
    feedback: The letter b is missing.
- prompt: Simplify 3𝑥²𝑦−3𝑦𝑥²+4𝑥𝑦²−2.
  options:
  - text: 4𝑥𝑦²−2
    correct: true
    feedback: Correct. The first two terms cancel; keep the remaining variable group and constant.
  - text: 4𝑥²𝑦−2
    correct: false
    feedback: The remaining term contains y squared, not x squared.
  - text: 2𝑥𝑦²
    correct: false
    feedback: The constant −2 cannot be collected with a variable term.
  - text: 0𝑥²𝑦+4𝑥𝑦²−2
    correct: false
    feedback: Equivalent, but omit zero terms in a fully simplified expression.
practice:
- heading: Match powers of one variable
  items:
  - prompt: Simplify 4𝑥²+9𝑥².
    solution: 4+9=13. The variable part remains 𝑥², giving 13𝑥².
    answer_type: algebra
    answer: 13x^2
    variables:
    - x
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 7𝑎³−10𝑎³.
    solution: '7−10=−3. Answer: −3𝑎³.'
    answer_type: algebra
    answer: -3a^3
    variables:
    - a
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 3𝑚²+5𝑚−2𝑚²+𝑚.
    solution: The squared terms give 3𝑚²−2𝑚²=𝑚² and the linear terms give 5𝑚+𝑚=6𝑚.
    answer_type: algebra
    answer: m^2+6m
    variables:
    - m
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 4𝑝³−4𝑝³+2𝑝²−𝑝.
    solution: The cubed terms cancel. The squared and linear terms are unlike, so the result is 2𝑝²−𝑝.
    answer_type: algebra
    answer: 2p^2-p
    variables:
    - p
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
- heading: Collect terms containing several variables
  items:
  - prompt: Simplify 8𝑎𝑏−3𝑏𝑎.
    solution: '𝑏𝑎=𝑎𝑏, so 8−3=5. Answer: 5𝑎𝑏.'
    answer_type: algebra
    answer: 5ab
    variables:
    - a
    - b
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 4𝑥𝑦+3𝑥−2𝑦𝑥+5𝑦.
    solution: Collect 4𝑥𝑦−2𝑦𝑥=2𝑥𝑦. The x and y terms remain separate.
    answer_type: algebra
    answer: 2xy+3x+5y
    variables:
    - x
    - y
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 2𝑎𝑏𝑐+5𝑐𝑎𝑏−4𝑏𝑐𝑎+3𝑎𝑏.
    solution: The three-letter groups have coefficients totaling 2+5−4=3. Keep 3𝑎𝑏.
    answer_type: algebra
    answer: 3abc+3ab
    variables:
    - a
    - b
    - c
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 5𝑎²𝑏−3𝑎𝑏²+2𝑏𝑎²+𝑏²𝑎.
    solution: 'The 𝑎²𝑏 coefficients total 7. The 𝑎𝑏² coefficients total −2. Answer: 7𝑎²𝑏−2𝑎𝑏².'
    answer_type: algebra
    answer: 7a^2b-2ab^2
    variables:
    - a
    - b
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
- heading: Combine powers, signs and constants
  items:
  - prompt: Simplify 2𝑥²𝑦+3𝑥𝑦²−2𝑦𝑥²+4.
    solution: The 𝑥²𝑦 group cancels. Keep 3𝑥𝑦²+4.
    answer_type: algebra
    answer: 3xy^2+4
    variables:
    - x
    - y
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 3𝑝²𝑞²−5𝑞²𝑝²+4𝑝𝑞−6.
    solution: 3−5=−2 for the 𝑝²𝑞² group. Keep 4𝑝𝑞 and −6.
    answer_type: algebra
    answer: -2p^2q^2+4pq-6
    variables:
    - p
    - q
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify −4𝑎²𝑏+3𝑎𝑏²+2𝑏𝑎²−5𝑏²𝑎−7+4.
    solution: 'Collect each structure separately: −4+2=−2, 3−5=−2 and −7+4=−3. Answer: −2𝑎²𝑏−2𝑎𝑏²−3.'
    answer_type: algebra
    answer: -2a^2b-2ab^2-3
    variables:
    - a
    - b
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - prompt: Simplify 2𝑚²𝑛−3𝑚𝑛²+3𝑛²𝑚−2𝑛𝑚²+5−5.
    solution: 'Each complete variable structure has coefficients that sum to zero, as do the constants. Answer: 0.'
    answer_type: algebra
    answer: '0'
    variables:
    - m
    - n
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
challenge:
  prompt: (a) Fully simplify 4𝑎²𝑏−7𝑎𝑏²+3𝑏𝑎²+2𝑏²𝑎−5+2. (b) Find the single missing signed term that, when added to 5𝑥²𝑦−3𝑥𝑦²,
    produces 5𝑥²𝑦+4𝑥𝑦². (c) Simplify 3𝑎𝑏𝑐−2𝑎²𝑏−3𝑐𝑎𝑏+2𝑏𝑎²+5𝑎𝑏−2𝑏𝑎.
    Explain why having the same set of letters is not sufficient for two terms to be like.
  answer_type: multi_part
  parts:
  - label: a) Simplified expression
    answer_type: algebra
    answer: 7a^2b-5ab^2-3
    variables:
    - a
    - b
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - label: b) Missing term
    answer_type: algebra
    answer: 7xy^2
    variables:
    - x
    - y
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  - label: c) Simplified expression
    answer_type: algebra
    answer: 3ab
    variables:
    - a
    - b
    - c
    required_form: simplified
    structure_collected: true
    input_hint: Enter the fully simplified expression. Use ^ for powers, for example x^2y. Combine only identical variable parts, keeping signs. Omit zero terms.
  solution: '(a) Group by identical powers: 4+3=7 for 𝑎²𝑏, −7+2=−5 for 𝑎𝑏², and −5+2=−3. Answer: 7𝑎²𝑏−5𝑎𝑏²−3.
    (b) The 𝑥²𝑦 term is unchanged; −3+7=4, so the missing term is 7𝑥𝑦². (c) The 𝑎𝑏𝑐 and 𝑎²𝑏 groups cancel, and 5𝑎𝑏−2𝑏𝑎=3𝑎𝑏.
    Two terms are like only when every variable has the same power in both terms, even if the factors are arranged differently.'
related:
- kind: Prerequisite
  title: Identifying Like and Unlike Terms
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--identifying-like-and-unlike-terms
  description: Compare complete variable structures.
- kind: Prerequisite
  title: Collecting Signed Like Terms
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-signed-like-terms
  description: Add signed coefficients and remove zero groups.
- kind: Related skill
  title: Collecting Positive Like Terms
  skill_id: skill-algebra--algebraic-notation-and-expressions--collecting-like-terms--collecting-positive-like-terms
  description: Practise collecting terms with positive coefficients.
- kind: Related skill
  title: Coefficients Terms and Constants
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--coefficients-terms-and-constants
  description: Identify numerical coefficients and variable parts.
- kind: Related skill
  title: Expanding and Simplifying Multiple Single Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-and-simplifying-multiple-single-brackets
  description: Collect the matching groups after expanding brackets.
- kind: Next skill
  title: Substituting Positive Integers
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substituting-positive-integers
  description: Evaluate algebraic expressions at specified positive integer values.
---
<style>
.nj-safe-fraction{display:inline-flex;vertical-align:middle;flex-direction:column;align-items:stretch;justify-content:center;text-align:center;line-height:1.1;font-family:"Cambria Math","STIX Two Math",math,serif;margin:0 .12em}
.nj-safe-fraction>span:first-child{border-bottom:1px solid currentColor;padding:0 .16em .08em}
.nj-safe-fraction>span:last-child{padding:.08em .16em 0}
</style>

<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.ctm-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.ctm-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.ctm-field{display:grid;gap:5px;flex:1;min-width:150px;color:#415b70;font-weight:650;font-size:.85rem}.ctm-field select,.ctm-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.ctm-field input{font-size:1.15rem}.ctm-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.ctm-btn.secondary{background:#fff;color:#1c6b86}.ctm-btn:disabled,.ctm-keyline button:disabled{opacity:.48;cursor:not-allowed}.ctm-btn:focus-visible,.ctm-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.ctm-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.ctm-model-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:10px;margin:12px 0}.ctm-model-card{border:1px solid #c6dce0;border-top:4px solid var(--tile-border);background:#fff;padding:12px;border-radius:10px;min-width:0}.ctm-model-heading{font-weight:700;color:#254356;margin:0 0 7px;font-size:1.05rem}.ctm-tiles{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.ctm-tile{display:inline-flex;align-items:center;justify-content:center;min-width:31px;height:33px;border:1px solid var(--tile-border);border-radius:5px;background:var(--tile-bg);color:var(--tile-ink);font-weight:700;font-size:1.1rem;box-sizing:border-box}.ctm-tile.constant{min-width:25px;height:25px;font-size:.9rem}.ctm-model-card.v0,.ctm-tile.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.ctm-model-card.v1,.ctm-tile.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.ctm-model-card.v2,.ctm-tile.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.ctm-model-card.constant,.ctm-tile.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.ctm-group-expression{font-size:1.2rem;color:#23445e;margin:8px 0}.ctm-combined{margin:10px 0 0;padding-top:8px;border-top:1px solid #d6e4e9;font-size:1.35rem;color:#07584f;font-weight:700}.ctm-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.ctm-result .ctm-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.ctm-result[hidden]{display:none!important}.ctm-small{font-size:.85rem;color:#526877;margin:6px 0}.ctm-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.ctm-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.ctm-feedback[data-state=retry]{background:#fff1e3;color:#944511}.ctm-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.ctm-keyline span{display:contents}.ctm-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer}.ctm-table{border-collapse:collapse;width:100%;margin:10px 0}.ctm-table th,.ctm-table td{border:1px solid #cedee6;text-align:center;padding:10px}.ctm-table th{background:#edf5fa;color:#23445e}.ctm-table td{background:white}.ctm-table math{font-size:1.13em}.ctm-step-label{font-size:.88rem;font-weight:700;color:#416175}.ctm-model-card .ctm-tiles:not(:first-of-type){border-top:1px dashed #d5e1e5;padding-top:5px}
@media(max-width:560px){.ctm-box{padding:10px}.ctm-controls{align-items:stretch}.ctm-btn{flex:1}.ctm-model-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ctm-tile{min-width:27px;height:29px}.ctm-table th,.ctm-table td{padding:6px;font-size:.83rem}}

.ctm-tile.negative{background:#fff0f0;color:#8c3034;border-color:#ca767c;border-style:dashed}.ctm-tile.positive{border-style:solid}.ctm-pair-list{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.ctm-pair{display:flex;align-items:center;gap:3px;background:#f2f2f2;border:1px dashed #85939e;border-radius:6px;padding:3px}.ctm-pair .ctm-tile{opacity:.67;text-decoration:line-through}.ctm-pair-label{font-size:.72rem;font-weight:700;color:#53677a}.ctm-no-tiles{color:#526877;font-size:.9rem;padding:7px 0}.ctm-pair-summary{font-size:.86rem;color:#415b70;margin:8px 0}.ctm-sign-legend{display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:.86rem;color:#415b70;margin:10px 0}.ctm-sign-legend>span{display:flex;align-items:center;gap:5px}

.ctm-model-card.v3,.ctm-tile.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.ctm-model-card.v4,.ctm-tile.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}
.ctm-model-grid{grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr))}.ctm-term-chip{border:1px solid var(--tile-border);border-radius:7px;background:var(--tile-bg);color:var(--tile-ink);min-height:42px;padding:6px 9px;font-size:1.12rem;display:inline-flex;align-items:center;justify-content:center}.ctm-term-chip.negative{border-style:dashed}.ctm-chipline{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.ctm-structure{display:inline-block;background:#f5f8fa;border:1px solid #d7e3e8;color:#34556a;border-radius:6px;padding:5px 9px;margin:5px 0}.ctm-term-chip,.ctm-structure{white-space:nowrap}.ctm-term-chip.v0{--tile-border:#3384b3;--tile-bg:#e3f2ff;--tile-ink:#1d5c85}.ctm-term-chip.v1{--tile-border:#269283;--tile-bg:#e1f5ed;--tile-ink:#145a50}.ctm-term-chip.v2{--tile-border:#986cc6;--tile-bg:#f2eaff;--tile-ink:#62348f}.ctm-term-chip.v3{--tile-border:#b56b45;--tile-bg:#fff0e4;--tile-ink:#7b4528}.ctm-term-chip.v4{--tile-border:#52717e;--tile-bg:#eaf2f6;--tile-ink:#324d60}.ctm-term-chip.constant{--tile-border:#c49437;--tile-bg:#fff3d6;--tile-ink:#805719}.ctm-neutral-card{border-top-color:#92aebb}.ctm-neutral-card .ctm-term-chip{--tile-bg:#f1f6f9;--tile-border:#9bb8c7;--tile-ink:#244259}.ctm-combined{overflow-wrap:anywhere}.ctm-model-heading math{font-size:1.11em}
</style>
<div class="knowledge-text">
<h3>Match the entire variable part</h3><p>The coefficient is the signed number multiplying the variable part. For −4𝑥²𝑦 the coefficient is −4 and the variable part is 𝑥²𝑦. When collecting terms, the numerical coefficients may be different: every letter and its power must be identical.</p>
<div class="ctm-model-grid"><div class="ctm-model-card v0"><div class="ctm-model-heading">Variable part 𝑥²</div><div class="ctm-chipline"><span class="ctm-term-chip v0">3𝑥²</span><span class="ctm-term-chip v0 negative">−2𝑥²</span></div><div class="ctm-combined">𝑥²</div></div><div class="ctm-model-card v1"><div class="ctm-model-heading">Variable part 𝑥</div><div class="ctm-chipline"><span class="ctm-term-chip v1">5𝑥</span><span class="ctm-term-chip v1">4𝑥</span></div><div class="ctm-combined">9𝑥</div></div></div><div class="ctm-equation">3𝑥²−2𝑥²+5𝑥+4𝑥=𝑥²+9𝑥</div><p>Unlike powers cannot be collected. In particular, 𝑥²+𝑥 is already simplified. The powers in a sum are not added together.</p>
<h3>Letter order is not important, but each power is</h3><p>Multiplication is commutative, so 𝑎𝑏=𝑏𝑎 and 𝑥²𝑦=𝑦𝑥². Write factors in a consistent order when grouping terms. Compare the power of each letter separately.</p>
<table class="ctm-table"><thead><tr><th scope="col">Pair of terms</th><th scope="col">Complete variable parts</th><th scope="col">Like or unlike?</th></tr></thead><tbody><tr><td>4𝑎𝑏, −3𝑏𝑎</td><td>𝑎𝑏, 𝑎𝑏</td><td>Like</td></tr><tr><td>2𝑥²𝑦, 5𝑦𝑥²</td><td>𝑥²𝑦, 𝑥²𝑦</td><td>Like</td></tr><tr><td>4𝑎²𝑏, −2𝑎𝑏²</td><td>𝑎²𝑏, 𝑎𝑏²</td><td>Unlike: different powers</td></tr><tr><td>3𝑎𝑏𝑐, 3𝑎𝑏</td><td>𝑎𝑏𝑐, 𝑎𝑏</td><td>Unlike: different letters</td></tr></tbody></table>
<h3>Collect signed coefficients within each group</h3><p>Simplify 3𝑎²𝑏−4𝑎𝑏²+5𝑏𝑎²+2𝑏²𝑎−7+3.</p><div class="ctm-model-grid"><div class="ctm-model-card v0"><div class="ctm-model-heading">𝑎²𝑏 group</div><div class="ctm-chipline"><span class="ctm-term-chip v0">3𝑎²𝑏</span><span class="ctm-term-chip v0">5𝑏𝑎²</span></div><div class="ctm-group-expression">3+5=8</div><div class="ctm-combined">8𝑎²𝑏</div></div><div class="ctm-model-card v1"><div class="ctm-model-heading">𝑎𝑏² group</div><div class="ctm-chipline"><span class="ctm-term-chip v1 negative">−4𝑎𝑏²</span><span class="ctm-term-chip v1">2𝑏²𝑎</span></div><div class="ctm-group-expression">−4+2=−2</div><div class="ctm-combined">−2𝑎𝑏²</div></div><div class="ctm-model-card constant"><div class="ctm-model-heading">Constants</div><div class="ctm-chipline"><span class="ctm-term-chip constant negative">−7</span><span class="ctm-term-chip constant">3</span></div><div class="ctm-group-expression">−7+3=−4</div><div class="ctm-combined">−4</div></div></div><div class="ctm-equation">8𝑎²𝑏−2𝑎𝑏²−4</div><p>Keep any unmatched terms. If the coefficients in a matching group sum to zero, omit that group. If every group cancels, write 0.</p>
<div class="ctm-box"><h4>Interactive variable structure explorer</h4><p>Choose an expression. First identify each complete variable part, then group matching structures and collect their signed coefficients. Factor order within a term can change without changing its value.</p><div class="ctm-controls"><label class="ctm-field" for="ctm-preset">Example<select id="ctm-preset"><option value="0">Same letter, different powers</option><option value="1">Order of letters does not matter</option><option value="2">The power belongs to its own variable</option><option value="3">Implied and negative coefficients</option><option value="4">Three letters and equivalent letter order</option><option value="5">Constants and different variable powers</option><option value="6">No matching variable structures</option><option value="7">Cancellation to zero</option></select></label><button type="button" class="ctm-btn secondary" id="ctm-model-reset">Reset model</button></div>
<div class="ctm-equation" id="ctm-expression">4𝑥²+3𝑥+2𝑥²−𝑥</div><p class="ctm-step-label" id="ctm-model-status" role="status"></p><div class="ctm-model-grid" id="ctm-model"></div><div class="ctm-result" id="ctm-result" hidden>Fully simplified<div class="ctm-equation" id="ctm-result-expression"></div></div><div class="ctm-controls"><button class="ctm-btn secondary" type="button" id="ctm-back" disabled>Previous step</button><button class="ctm-btn" type="button" id="ctm-forward">Group matching structures</button></div></div>
<h3>Practise collecting complete variable structures</h3><div class="ctm-box"><div class="ctm-controls"><label class="ctm-field" for="ctm-mode">Practice type<select id="ctm-mode"><option value="powers">Different powers of a letter</option><option value="multiple">Multiple variables</option><option value="exponents">Powers and multiple variables</option><option value="mixed">Signs, constants and cancellation</option><option value="all" selected>All questions</option></select></label><button class="ctm-btn secondary" type="button" id="ctm-reset" data-algebra-clear>Reset practice</button></div><p class="ctm-small" id="ctm-round" aria-live="polite">Question 1</p><div class="ctm-equation" id="ctm-question" aria-live="polite"></div>
<form id="ctm-answer-form" novalidate><div data-nj-algebra-preview id="ctm-trainer-control"><label class="ctm-field" for="ctm-answer">Simplify fully<input type="text" id="ctm-answer" autocomplete="off" spellcheck="false" maxlength="150" placeholder="e.g. 5x^2y−3xy^2"></label><div class="ctm-keyline" id="ctm-keys"><span id="ctm-letters"></span><button type="button" data-insert="^" aria-label="Insert power">^</button><button type="button" data-insert="^2" aria-label="Square">□²</button><button type="button" data-insert="^3" aria-label="Cube">□³</button><button type="button" data-insert="+" aria-label="Insert plus">+</button><button type="button" data-insert="−" aria-label="Insert minus">−</button><button type="button" data-insert="(" aria-label="Insert open bracket">(</button><button type="button" data-insert=")" aria-label="Insert close bracket">)</button></div></div><p class="ctm-small">Type ^ for powers, for example x^2y. You may also type superscript digits. Terms and factors may appear in any order. Combine every matching variable group and omit zero terms.</p><div class="ctm-controls"><button class="ctm-btn" type="submit" id="ctm-check">Check answer</button><button class="ctm-btn secondary" type="button" id="ctm-reveal">Reveal answer</button><button class="ctm-btn" type="button" id="ctm-next" disabled>Next question</button></div></form><p class="ctm-feedback" id="ctm-feedback" role="status"></p><p class="ctm-small" id="ctm-score" aria-live="polite">First answers correct: 0 / 0</p><p class="ctm-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive model and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> adding powers rather than coefficients; treating rearranged factors as different variable parts; combining terms with different powers or missing letters; dropping negative signs; failing to remove zero terms.</div>
<div class="recap" id="prerequisite"><strong>Before you begin:</strong> identify like terms and collect signed coefficients.</div></div>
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
const displayToken=/<math\s+class=(?:"nj-algebra-math"|'nj-algebra-math'|nj-algebra-math)\s+data-nj-expression=(?:"([A-Za-z0-9%._~+-]+)"|'([A-Za-z0-9%._~+-]+)'|([A-Za-z0-9%._~+-]+))\s*>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧|([0-9\u{1D434}-\u{1D467}ℎ+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*[\u{1D434}-\u{1D467}ℎ][0-9\u{1D434}-\u{1D467}ℎ+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*)/gu;
function formatText(value){
 const s=String(value);let last=0,out='';
 for(const m of s.matchAll(displayToken)){
  out+=escape(s.slice(last,m.index));let raw=m[4]??(m[5]===undefined?undefined:deitalic(m[5]));
  try{if(raw===undefined)raw=decodeURIComponent(m[1]??m[2]??m[3]);out+=math(raw);}
  catch{out+=escape(raw??m[0]);}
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
const skip='script,style,math,.nj-safe-fraction,textarea,input,pre,code,select,option,noscript,svg,[contenteditable]';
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
const terms=(...a)=>a.map(([c,v=''])=>({c,v}));
const presets=[
 {name:'Same letter, different powers',terms:terms([4,'x^2'],[3,'x'],[2,'x^2'],[-1,'x'])},
 {name:'Order of letters does not matter',terms:terms([5,'ab'],[-2,'ba'],[3,'a'])},
 {name:'The power belongs to its own variable',terms:terms([2,'a^2b'],[3,'ab^2'],[4,'ba^2'],[-1,'b^2a'])},
 {name:'Implied and negative coefficients',terms:terms([1,'p^2q'],[-1,'qp^2'],[-3,'pq^2'],[2,'q^2p'])},
 {name:'Three letters and equivalent letter order',terms:terms([4,'abc'],[-2,'cab'],[3,'ab'],[1,'bca'])},
 {name:'Constants and different variable powers',terms:terms([3,'m^2'],[-5],[2,'m'],[-1,'m^2'],[2])},
 {name:'No matching variable structures',terms:terms([2,'x^2y'],[-3,'xy^2'],[4,'xy'],[1,'x^3'])},
 {name:'Cancellation to zero',terms:terms([3,'a^2b'],[-4,'ab^2'],[-3,'ba^2'],[4,'b^2a'],[2],[-2])}
];
function canonical(v){const counts={};for(const m of v.matchAll(/([a-z])(?:\^(\d+))?/g)){counts[m[1]]=(counts[m[1]]||0)+Number(m[2]||1);}return Object.keys(counts).sort().map(k=>k+(counts[k]===1?'':'^'+counts[k])).join('');}
function term(t){if(t.c===0)return '0';const c=Math.abs(t.c);return (t.c<0?'-':'')+(t.v?(c===1?'':String(c))+t.v:String(c));}
function expr(ts){if(!ts.length)return '0';return ts.map((t,i)=>(i&&t.c>=0?'+':'')+term(t)).join('');}
function grouping(ts){const map=new Map();for(const t of ts){const key=canonical(t.v);if(!map.has(key))map.set(key,{v:key,parts:[],sum:0});const g=map.get(key);g.parts.push(t);g.sum+=t.c;}return [...map.values()].sort((a,b)=>a.v===b.v?0:!a.v?1:!b.v?-1:a.v.localeCompare(b.v));}
function collect(ts){return expr(grouping(ts).filter(g=>g.sum!==0).map(g=>({v:g.v,c:g.sum})));}
function specification(ts){return {answer_type:'algebra',answer:collect(ts),variables:[...new Set(ts.flatMap(t=>t.v.match(/[a-z]/g)||[]))].sort(),required_form:'simplified',structure_collected:true};}
function calculation(g){return expr(g.parts.map(p=>({c:p.c,v:''})))+'='+g.sum;}
function explanation(ts){return grouping(ts).map(g=>g.parts.length>1?(g.v?'Variable part ⟦'+g.v+'⟧: ':'Constants: ')+'⟦'+calculation(g)+'⟧.'+(g.sum===0?' This group cancels completely.':''):'Keep ⟦'+term(g.parts[0])+'⟧ unchanged.').join(' ')+' Simplified: ⟦'+collect(ts)+'⟧.';}
const banks={
 powers:[
 [[3,'x^2'],[5,'x^2']],[[4,'a'],[2,'a^2'],[6,'a']],[[7,'m^3'],[-2,'m^3']],[[2,'p^2'],[6,'p'],[-5,'p^2']],[[1,'n^2'],[-4,'n^2'],[3,'n']],[[9,'q^4'],[-1,'q^4']],[[2,'t^3'],[3,'t^2'],[-2,'t^3']],[[5,'b^2'],[-2,'b'],[-1,'b^2']],[[-6,'r^2'],[2,'r^2'],[3,'r']],[[12,'s^3'],[-8,'s^3'],[-6,'s']],[[-3,'k^2'],[5,'k^2'],[-4,'k']],[[3,'h^4'],[-9,'h^4'],[2,'h^3']]],
 multiple:[
 [[5,'ab'],[-2,'ba']],[[1,'xy'],[4,'yx'],[2,'x']],[[3,'pq'],[-5,'qp'],[2,'p']],[[6,'abc'],[2,'cab'],[-1,'bac']],[[2,'mn'],[-3,'mn'],[4,'nm']],[[4,'uv'],[4,'vu'],[-3,'v']],[[3,'xy'],[4,'xz'],[-2,'yx']],[[7,'abc'],[-3,'ab'],[2,'cba']],[[2,'kl'],[-2,'lk'],[1,'k']],[[9,'ab'],[-3,'ba'],[-4,'a']],[[4,'rst'],[1,'trs'],[-2,'str']],[[3,'pq'],[-1,'pr'],[4,'qp'],[2,'rp']]],
 exponents:[
 [[3,'x^2y'],[5,'xy^2'],[-2,'yx^2']],[[4,'a^2b'],[3,'ab^2'],[-6,'ba^2'],[-5,'b^2a']],[[1,'p^2q'],[-1,'pq^2'],[-3,'qp^2'],[4,'q^2p']],[[-7,'m^2n'],[5,'mn^2'],[9,'nm^2'],[-2,'n^2m']],[[3,'s^3t'],[-4,'st^3'],[-1,'ts^3'],[-5,'t^3s']],[[2,'x^2y'],[-3,'xy^2'],[4,'x^3'],[-6,'yx^2']],[[4,'b^2a'],[-1,'a^2b'],[-3,'ab^2'],[-7,'ba^2']],[[5,'p^2q^2'],[-2,'pq^2'],[-1,'q^2p^2'],[-1,'q^2p']],[[7,'k^2l'],[-3,'kl^2'],[-2,'lk^2'],[4,'l^2k']],[[3,'a^2bc'],[-5,'ab^2c'],[2,'cba^2'],[1,'cb^2a']],[[-6,'r^3s'],[1,'rs^3'],[4,'sr^3'],[-2,'s^3r']],[[9,'x^2y^2'],[-1,'xy^2'],[-3,'x^2y'],[-2,'y^2x^2'],[3,'y^2x']]],
 mixed:[
 [[2,'x^2'],[-5],[-3,'x^2'],[1]],[[7],[-4,'p^2q'],[-3],[2,'qp^2']],[[1,'a^2'],[-2],[-3,'a'],[-6]],[[5,'mn'],[-4],[3,'m^2n'],[6]],[[-3],[2,'k^3'],[8],[-4,'k^3']],[[4,'q^2'],[-1],[-4,'q^2'],[-5]],[[2,'x^2y'],[-3,'xy^2'],[4],[-5,'yx^2'],[-2]],[[7,'ab'],[-4],[2,'a^2b'],[-1,'ba'],[6]],[[2],[-4,'mn^2'],[-7]],[[5,'t^3'],[-3],[-5,'t^3'],[3]],[[1,'h^2'],[-3],[-2,'h^2'],[1,'h^2'],[-4]],[[1,'a^2b'],[1,'ab^2'],[1],[-2,'ba^2'],[-2,'b^2a'],[-2]]]
};
function questions(mode='all'){return Object.entries(banks).flatMap(([g,rows])=>rows.map((r,i)=>{const ts=terms(...r);return {id:g+i,group:g,terms:ts,source:expr(ts),answer:collect(ts),spec:specification(ts),why:explanation(ts)};})).filter(q=>mode==='all'||q.group===mode);}
const getNotation=()=>typeof window!=='undefined'?window.NJAlgebraInput:require('./notation.cjs');
function ungroup(n){while(n?.k==='group')n=n.a;return n;}
function unsigned(n){n=ungroup(n);while(n?.k==='neg'||n?.k==='pos')n=ungroup(n.a);return n;}
function numeric(n){n=unsigned(n);return n?.k==='n'&&Number.isSafeInteger(Number(n.v))?Number(n.v):null;}
function shape(n){
 n=unsigned(n);let count=0,c=1;const powers={};
 function factor(x){
  x=unsigned(x);
  if(x.k==='*')return factor(x.a)&&factor(x.b);
  if(x.k==='n'){const val=numeric(x);if(val===null||++count>1)return false;c=val;return true;}
  let v,p;
  if(x.k==='v'){v=x.v;p=1;}
  else if(x.k==='^'&&ungroup(x.a).k==='v'&&ungroup(x.b).k==='n'){v=ungroup(x.a).v;p=Number(ungroup(x.b).v);if(!Number.isSafeInteger(p)||p<1||p>24)return false;}
  else return false;
  if(Object.hasOwn(powers,v))return false;powers[v]=p;return true;
 }
 if(!factor(n))return null;
 return {v:Object.keys(powers).sort().map(v=>v+(powers[v]===1?'':'^'+powers[v])).join(''),c};
}
function fullyCollected(value,notation=getNotation()){try{const root=notation.parse(String(value));const leaves=[];function split(n){n=ungroup(n);if(n.k==='+'||n.k==='-'){split(n.a);split(n.b);}else leaves.push(n);}split(root);const seen=new Set();for(const p of leaves){const t=shape(p);if(!t||seen.has(t.v)||t.c===0&&(t.v||leaves.length!==1))return false;seen.add(t.v);}return leaves.length>0;}catch{return false;}}
function mark(value,spec,engine,notation=getNotation()){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.structure_collected)){if(!Array.isArray(value))return {status:'invalid',message:'Complete the answer fields.'};const parts=spec.parts.map((p,i)=>mark(value[i],p,engine,notation)),good=parts.filter(p=>p.status==='correct').length;return {status:good===parts.length?'correct':good?'partial':'incorrect',message:good===parts.length?'Correct — all parts!':good+' of '+parts.length+' parts correct.',parts};}
 if(!spec?.structure_collected)return engine.check(value,spec);
 const r=engine.check(value,{...spec,required_form:undefined});if(r.status!=='correct')return r;
 return fullyCollected(value,notation)?{status:'correct',message:'Correct!'}:{status:'form',message:'Your expression is equivalent, but collect all matching variable structures into one term each, write repeated factors as powers, and omit zero terms.'};
}
function install(engine){if(engine&&!engine.structureCollection)window.NJAnswers=Object.freeze({...engine,structureCollection:true,check:(v,s)=>mark(v,s,engine)});}
function grade(q,value,engine){if(!String(value??'').trim())return {state:'empty',message:'Enter a simplified expression first.'};if(!engine)return {state:'empty',message:'Answer checking did not load. You can reveal the answer.'};const r=engine.structureCollection?engine.check(value,q.spec):mark(value,q.spec,engine);return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?r.message:'Not quite. Match every letter and its power. Add the signed coefficients only within identical groups.'};}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,terms,canonical,term,expr,grouping,collect,specification,explanation,questions,grade,mark,fullyCollected};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('ctm-'+id),math=s=>window.NJAlgebraInput.math(s),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){const preset=by('preset');if(!preset)return;install(window.NJAnswers);
 if(!window.NJAlgebraInput){by('model-status').textContent='Notation renderer unavailable. Reload to use the model.';return;}
 let stage=0,ts=presets[0].terms;
 const model=by('model'),forward=by('forward'),back=by('back');
 function chip(t,colour){const n=el('span','ctm-term-chip '+colour+(t.c<0?' negative':''));n.innerHTML=math(term(t));return n;}
 function colour(v){if(!v)return 'constant';return 'v'+grouping(ts).filter(g=>g.v).findIndex(g=>g.v===v);}
 function draw(){
  by('expression').innerHTML=math(expr(ts));model.replaceChildren();const gs=grouping(ts);
  if(stage===0){for(const t of ts){const key=canonical(t.v),card=el('div','ctm-model-card ctm-neutral-card');const h=el('div','ctm-model-heading');h.innerHTML=math(term(t));const badge=el('div','ctm-structure');badge.innerHTML=key?('Variable part: '+math(key)):'Constant (no variables)';card.append(h,badge);const label=el('p','ctm-small');label.innerHTML='Coefficient: '+math(String(t.c));card.append(label);model.append(card);}}
  else for(const g of gs){const col=colour(g.v),card=el('div','ctm-model-card '+col);const h=el('div','ctm-model-heading');h.innerHTML=g.v?'Variable part '+math(g.v):'Constants';card.append(h);const list=el('div','ctm-chipline');for(const t of g.parts)list.append(chip(t,col));card.append(list);if(stage===2){const equation=el('div','ctm-group-expression');equation.innerHTML=math(calculation(g));card.append(equation);const result=el('div','ctm-combined');result.innerHTML=g.sum===0?'Cancels to '+math('0'):math(term({c:g.sum,v:g.v}));card.append(result);}model.append(card);}
  by('result').hidden=stage!==2;by('result-expression').innerHTML=math(expr(ts)+'='+collect(ts));by('model-status').textContent=['Step 1 of 3: Identify the coefficient and complete variable part of every term.','Step 2 of 3: Group terms with identical letters and powers. The order of factors does not matter.','Step 3 of 3: Add the signed coefficients within each group; keep its variable part unchanged.'][stage];
  back.disabled=stage===0;forward.disabled=stage===2;forward.textContent=['Group matching structures','Collect coefficients','Collected'][stage];
 }
 preset.addEventListener('change',()=>{ts=presets[+preset.value].terms;stage=0;draw();});forward.addEventListener('click',()=>{stage=Math.min(2,stage+1);draw();});back.addEventListener('click',()=>{stage=Math.max(0,stage-1);draw();});by('model-reset').addEventListener('click',()=>{stage=0;draw();});draw();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),status=by('feedback');let pool,i,q,attempted,finished,score,n;
 function say(text,state=''){status.innerHTML=fmt(text);status.dataset.state=state;}
 function stats(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+score+' / '+n;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function item(){q=pool[i];by('question').innerHTML=math(q.source);input.value='';window.NJAlgebraInput.refresh(input);by('letters').replaceChildren();for(const v of q.spec.variables){const b=el('button','',v);b.type='button';b.setAttribute('aria-label','Insert '+v);b.addEventListener('click',()=>insert(v));by('letters').append(b);}attempted=finished=false;next.disabled=true;freeze(false);say('');stats();}
 function start(){pool=shuffle(questions(mode.value));i=0;score=n=0;item();}
 function record(correct){if(!attempted){n++;score+=correct?1:0;attempted=true;}next.disabled=false;stats();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(q,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});for(const b of by('keys').querySelectorAll('[data-insert]'))b.addEventListener('click',()=>insert(b.dataset.insert));
 reveal.addEventListener('click',()=>{if(finished)return;record(false);input.value=q.answer;window.NJAlgebraInput.refresh(input);say(q.why);finished=true;freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const prev=q.id;pool=shuffle(questions(mode.value));if(pool[0].id===prev)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;item();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
