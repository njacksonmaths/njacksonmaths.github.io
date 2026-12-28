---
layout: skill
title: Expanding Triple Brackets
skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-triple-brackets
objective: Expand three linear brackets by expanding and simplifying two brackets first, then multiplying the resulting quadratic expression by the third bracket and collecting like terms.
hero:
  left: (𝑥+1)(𝑥+2)(𝑥+3)
  right: 𝑥³+6𝑥²+11𝑥+6
  caption: 'Multiply two brackets first: (𝑥²+3𝑥+2)(𝑥+3). Then expand and collect.'
video_id: ''
video_title: Expanding triple brackets
video_plan:
- Recap expanding two linear brackets using a multiplication grid.
- Explain the difference between brackets that are added and three brackets that are multiplied.
- Expand two brackets first. Collect their like terms to form a quadratic.
- Multiply each term of that quadratic by each term of the third linear bracket, using a second grid.
- Collect cubic, quadratic, linear and constant terms separately and omit terms whose coefficients cancel.
- Extend to negative constants, repeated brackets and non-monic linear factors.
examples:
- heading: Three brackets with positive constants
  prompt: Expand and simplify (𝑥+1)(𝑥+2)(𝑥+3).
  steps:
  - 'Expand the first two brackets: (𝑥+1)(𝑥+2)=𝑥²+3𝑥+2.'
  - 'Multiply every term of the quadratic by both terms of the last bracket: (𝑥²+3𝑥+2)(𝑥+3)=𝑥³+3𝑥²+3𝑥²+9𝑥+2𝑥+6.'
  - 'Collect like terms: two terms in x squared and two terms in x.'
  answer: 𝑥³+6𝑥²+11𝑥+6
  note: It is helpful to collect after expanding the first two brackets, so the second grid has at most six products.
- heading: Expand with a negative constant
  prompt: Expand and simplify (𝑥−2)(𝑥+3)(𝑥+4).
  steps:
  - 'Expand the first two brackets: (𝑥−2)(𝑥+3)=𝑥²+𝑥−6.'
  - 'Multiply by the third bracket: (𝑥²+𝑥−6)(𝑥+4)=𝑥³+4𝑥²+𝑥²+4𝑥−6𝑥−24.'
  - 'Collect signed terms: 4𝑥²+𝑥²=5𝑥² and 4𝑥−6𝑥=−2𝑥.'
  answer: 𝑥³+5𝑥²−2𝑥−24
  note: Preserve the signs of every term in both multiplication stages.
- heading: Choose a pair that simplifies quickly
  prompt: Expand and simplify (𝑥−3)(𝑥+3)(𝑥−2).
  steps:
  - 'Notice the opposite constants in the first two brackets: (𝑥−3)(𝑥+3)=𝑥²−9.'
  - The linear terms cancel, leaving only two terms to multiply by the third bracket.
  - 'Expand: (𝑥²−9)(𝑥−2)=𝑥³−2𝑥²−9𝑥+18.'
  answer: 𝑥³−2𝑥²−9𝑥+18
  note: You may multiply the brackets in any order. Choosing a convenient pair can reduce the number of calculations.
- heading: A non-monic linear factor
  prompt: Expand and simplify (2𝑎+1)(𝑎+3)(𝑎−2).
  steps:
  - 'Expand the first two brackets: (2𝑎+1)(𝑎+3)=2𝑎²+7𝑎+3.'
  - 'Multiply the quadratic by the last bracket: (2𝑎²+7𝑎+3)(𝑎−2)=2𝑎³−4𝑎²+7𝑎²−14𝑎+3𝑎−6.'
  - Collect the quadratic and linear terms.
  answer: 2𝑎³+3𝑎²−11𝑎−6
  note: The coefficient of the cubic term is the product of the coefficients of the linear terms in the original three brackets.
- heading: Several non-monic factors and negative constants
  prompt: Expand and simplify (2𝑝−1)(3𝑝+2)(𝑝−4).
  steps:
  - 'Expand the first two brackets: (2𝑝−1)(3𝑝+2)=6𝑝²+𝑝−2.'
  - 'Multiply by the third bracket: (6𝑝²+𝑝−2)(𝑝−4)=6𝑝³−24𝑝²+𝑝²−4𝑝−2𝑝+8.'
  - Collect like terms to write the cubic in descending powers.
  answer: 6𝑝³−23𝑝²−6𝑝+8
  note: 'As a quick check, the constant term is the product of the three original constants: (−1)×2×(−4)=8.'
diagnostic:
- prompt: Expand and simplify (𝑥+1)(𝑥+2)(𝑥+4).
  options:
  - text: 𝑥²+3𝑥+2
    correct: false
    feedback: You have expanded only the first two brackets. Multiply by the third bracket too.
  - text: 𝑥³+7𝑥²+14𝑥+8
    correct: true
    feedback: 'Correct: (𝑥²+3𝑥+2)(𝑥+4)=𝑥³+7𝑥²+14𝑥+8.'
  - text: 𝑥³+4𝑥²+3𝑥²+12𝑥+2𝑥+8
    correct: false
    feedback: All products are correct, but like terms still need collecting.
  - text: 𝑥³+7𝑥²+8
    correct: false
    feedback: Do not omit the terms in x when expanding the second pair.
- prompt: Expand and simplify (𝑥−2)(𝑥+2)(𝑥+3).
  options:
  - text: 𝑥³+3𝑥²+4𝑥+12
    correct: false
    feedback: The product of the first two brackets is x squared minus 4, not plus 4.
  - text: 𝑥³+3𝑥²−12
    correct: false
    feedback: The constant −4 in the intermediate quadratic also multiplies x.
  - text: 𝑥³+3𝑥²−4𝑥−12
    correct: true
    feedback: 'Correct: (𝑥²−4)(𝑥+3)=𝑥³+3𝑥²−4𝑥−12.'
  - text: 𝑥³−3𝑥²−4𝑥+12
    correct: false
    feedback: The third bracket contains positive 3; keep its sign.
- prompt: Expand and simplify (2𝑎+1)(𝑎−2)(𝑎+1).
  options:
  - text: 2𝑎³−𝑎²−5𝑎−2
    correct: true
    feedback: Correct. Expand the first pair, then distribute both terms of the third bracket.
  - text: 𝑎³−𝑎²−5𝑎−2
    correct: false
    feedback: 'The leading coefficient must be the product of the linear coefficients: 2, 1 and 1.'
  - text: 2𝑎³−3𝑎²−2𝑎
    correct: false
    feedback: The intermediate quadratic must be multiplied by both a and positive 1.
  - text: 2𝑎³−𝑎²−5𝑎+2
    correct: false
    feedback: The constant is the product of 1, −2 and 1, which is −2.
practice:
- heading: Monic brackets with positive constants
  items:
  - prompt: Expand and simplify (𝑥+1)(𝑥+2)(𝑥+5).
    solution: 'Expand the first two brackets: (𝑥+1)(𝑥+2)=𝑥²+3𝑥+2. Then multiply by the third bracket: (𝑥²+3𝑥+2)(𝑥+5)=𝑥³+5𝑥²+3𝑥²+15𝑥+2𝑥+10=𝑥³+8𝑥²+17𝑥+10.'
    answer_type: algebra
    answer: x^3+8x^2+17x+10
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (𝑎+2)(𝑎+3)(𝑎+4).
    solution: 'Expand the first two brackets: (𝑎+2)(𝑎+3)=𝑎²+5𝑎+6. Then multiply by the third bracket: (𝑎²+5𝑎+6)(𝑎+4)=𝑎³+4𝑎²+5𝑎²+20𝑎+6𝑎+24=𝑎³+9𝑎²+26𝑎+24.'
    answer_type: algebra
    answer: a^3+9a^2+26a+24
    variables:
    - a
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (𝑝+1)(𝑝+3)(𝑝+3).
    solution: 'Expand the first two brackets: (𝑝+1)(𝑝+3)=𝑝²+4𝑝+3. Then multiply by the third bracket: (𝑝²+4𝑝+3)(𝑝+3)=𝑝³+3𝑝²+4𝑝²+12𝑝+3𝑝+9=𝑝³+7𝑝²+15𝑝+9.'
    answer_type: algebra
    answer: p^3+7p^2+15p+9
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (𝑚+4)(𝑚+2)(𝑚+1).
    solution: 'Expand the first two brackets: (𝑚+4)(𝑚+2)=𝑚²+6𝑚+8. Then multiply by the third bracket: (𝑚²+6𝑚+8)(𝑚+1)=𝑚³+𝑚²+6𝑚²+6𝑚+8𝑚+8=𝑚³+7𝑚²+14𝑚+8.'
    answer_type: algebra
    answer: m^3+7m^2+14m+8
    variables:
    - m
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Negative constants and cancellation
  items:
  - prompt: Expand and simplify (𝑥−1)(𝑥+2)(𝑥+4).
    solution: 'Expand the first two brackets: (𝑥−1)(𝑥+2)=𝑥²+𝑥−2. Then multiply by the third bracket: (𝑥²+𝑥−2)(𝑥+4)=𝑥³+4𝑥²+𝑥²+4𝑥−2𝑥−8=𝑥³+5𝑥²+2𝑥−8.'
    answer_type: algebra
    answer: x^3+5x^2+2x-8
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (𝑦−3)(𝑦−2)(𝑦+1).
    solution: 'Expand the first two brackets: (𝑦−3)(𝑦−2)=𝑦²−5𝑦+6. Then multiply by the third bracket: (𝑦²−5𝑦+6)(𝑦+1)=𝑦³+𝑦²−5𝑦²−5𝑦+6𝑦+6=𝑦³−4𝑦²+𝑦+6.'
    answer_type: algebra
    answer: y^3-4y^2+y+6
    variables:
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (𝑏−4)(𝑏+4)(𝑏−2).
    solution: 'Expand the first two brackets: (𝑏−4)(𝑏+4)=𝑏²−16. Then multiply by the third bracket: (𝑏²−16)(𝑏−2)=𝑏³−2𝑏²−16𝑏+32=𝑏³−2𝑏²−16𝑏+32.'
    answer_type: algebra
    answer: b^3-2b^2-16b+32
    variables:
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (𝑞+2)(𝑞−2)(𝑞+5).
    solution: 'Expand the first two brackets: (𝑞+2)(𝑞−2)=𝑞²−4. Then multiply by the third bracket: (𝑞²−4)(𝑞+5)=𝑞³+5𝑞²−4𝑞−20=𝑞³+5𝑞²−4𝑞−20.'
    answer_type: algebra
    answer: q^3+5q^2-4q-20
    variables:
    - q
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Non-monic factors and mixed signs
  items:
  - prompt: Expand and simplify (2𝑟+1)(𝑟+2)(𝑟+3).
    solution: 'Expand the first two brackets: (2𝑟+1)(𝑟+2)=2𝑟²+5𝑟+2. Then multiply by the third bracket: (2𝑟²+5𝑟+2)(𝑟+3)=2𝑟³+6𝑟²+5𝑟²+15𝑟+2𝑟+6=2𝑟³+11𝑟²+17𝑟+6.'
    answer_type: algebra
    answer: 2r^3+11r^2+17r+6
    variables:
    - r
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (3𝑡−1)(𝑡+2)(𝑡−4).
    solution: 'Expand the first two brackets: (3𝑡−1)(𝑡+2)=3𝑡²+5𝑡−2. Then multiply by the third bracket: (3𝑡²+5𝑡−2)(𝑡−4)=3𝑡³−12𝑡²+5𝑡²−20𝑡−2𝑡+8=3𝑡³−7𝑡²−22𝑡+8.'
    answer_type: algebra
    answer: 3t^3-7t^2-22t+8
    variables:
    - t
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (2𝑥+3)(3𝑥−2)(𝑥+1).
    solution: 'Expand the first two brackets: (2𝑥+3)(3𝑥−2)=6𝑥²+5𝑥−6. Then multiply by the third bracket: (6𝑥²+5𝑥−6)(𝑥+1)=6𝑥³+6𝑥²+5𝑥²+5𝑥−6𝑥−6=6𝑥³+11𝑥²−𝑥−6.'
    answer_type: algebra
    answer: 6x^3+11x^2-x-6
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand and simplify (2𝑛−1)(2𝑛+3)(3𝑛−2).
    solution: 'Expand the first two brackets: (2𝑛−1)(2𝑛+3)=4𝑛²+4𝑛−3. Then multiply by the third bracket: (4𝑛²+4𝑛−3)(3𝑛−2)=12𝑛³−8𝑛²+12𝑛²−8𝑛−9𝑛+6=12𝑛³+4𝑛²−17𝑛+6.'
    answer_type: algebra
    answer: 12n^3+4n^2-17n+6
    variables:
    - n
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
challenge:
  prompt: (a) Expand and simplify (𝑥−3)(𝑥+3)(𝑥+2), choosing a convenient pair to multiply first. (b) The expression obtained by expanding (𝑥+𝑘)(𝑥+2)(𝑥−1) has constant term −10. Find k. (c) Use your value of k to fully expand and simplify that expression.
  answer_type: multi_part
  parts:
  - label: a) Simplified cubic
    answer_type: algebra
    answer: x^3+2x^2-9x-18
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - label: b) Value of k
    answer_type: integer
    answer: '5'
  - label: c) Simplified cubic
    answer_type: algebra
    answer: x^3+6x^2+3x-10
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  solution: '(a) (𝑥−3)(𝑥+3)=𝑥²−9, so (𝑥²−9)(𝑥+2)=𝑥³+2𝑥²−9𝑥−18. (b) The product of the constants is 𝑘×2×(−1)=−2𝑘. Since it equals −10, k = 5. (c) Expand the last two brackets first: (𝑥+2)(𝑥−1)=𝑥²+𝑥−2. Hence (𝑥+5)(𝑥²+𝑥−2)=𝑥³+𝑥²−2𝑥+5𝑥²+5𝑥−10=𝑥³+6𝑥²+3𝑥−10.'
related:
- kind: Prerequisite
  title: Expanding Two Linear Binomials
  skill_id: skill-algebra--quadratic-algebra--expanding-double-brackets--expanding-two-linear-binomials
  description: Multiply every term of one bracket by every term of the other.
- kind: Prerequisite
  title: Expanding and Simplifying Multiple Single Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-and-simplifying-multiple-single-brackets
  description: Collect like terms after expansion.
- kind: Related skill
  title: Plotting Basic Cubic Graphs
  skill_id: skill-algebra--non-linear-graphs--cubic-graphs--plotting-basic-cubic-graphs
  description: Recognise and plot the basic cubic power function.
- kind: Related skill
  title: Expanding Brackets with Negative Multipliers
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-brackets-with-negative-multipliers
  description: Preserve signed coefficients during expansion.
- kind: Related skill
  title: Expanding a Variable Times a Bracket
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-a-variable-times-a-bracket
  description: Multiply variable terms using index notation.
- kind: Next skill
  title: Factorising a Common Numerical Factor
  skill_id: skill-algebra--algebraic-notation-and-expressions--factorising-into-a-single-bracket--factorising-a-common-numerical-factor
  description: Reverse expansion by taking a common numerical factor outside a bracket.
---
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.etb-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.etb-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.etb-field{display:grid;gap:5px;flex:1;min-width:145px;color:#415b70;font-weight:650;font-size:.85rem}.etb-field select,.etb-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.etb-field input{font-size:1.15rem}.etb-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.etb-btn.secondary{background:#fff;color:#1c6b86}.etb-btn:disabled,.etb-keyline button:disabled{opacity:.48;cursor:not-allowed}.etb-btn:focus-visible,.etb-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.etb-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.etb-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.etb-result .etb-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.etb-result[hidden],.etb-equation[hidden]{display:none!important}.etb-small{font-size:.85rem;color:#526877;margin:6px 0}.etb-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.etb-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.etb-feedback[data-state=retry]{background:#fff1e3;color:#944511}.etb-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.etb-keyline span{display:contents}.etb-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer;min-width:36px}
.etb-grid-wrap{overflow-x:auto;margin:13px 0}.etb-dgrid{border-collapse:separate;border-spacing:5px;width:100%;table-layout:fixed;min-width:270px;color:#173451}.etb-dgrid th,.etb-dgrid td{padding:12px 5px;text-align:center;border-radius:7px;border:1px solid #bed3dd;background:white;font-size:clamp(1rem,2.5vw,1.45rem)}.etb-dgrid th{background:#e3edf4;font-weight:650}.etb-dgrid th:first-child{width:17%;background:#d6e5ed}.etb-dgrid td.pending{border-style:dashed;color:#758894;background:#f7fafb}.etb-dgrid td.done{background:#e4f4eb;color:#175e45;border-color:#a6d2be}.etb-dgrid th.current,.etb-dgrid td.current{background:#d9f0e8;border:2px solid #21816d;color:#155d4d}.etb-grid-detail{font-size:.85rem;color:#486174;margin-top:6px;font-weight:500}.etb-grid-product{font-weight:700;font-size:1.1em}.etb-step-label{font-size:.88rem;font-weight:700;color:#416175}.etb-rule{padding:14px;border-left:4px solid #26816e;background:#edf7f3;border-radius:8px;margin:12px 0}
@media(max-width:560px){.etb-box{padding:10px}.etb-controls{align-items:stretch}.etb-btn{flex:1}.etb-dgrid th,.etb-dgrid td{padding:8px 3px}.etb-grid-detail{font-size:.72rem}}
.etb-sign{display:inline-block;margin:4px 0;padding:3px 8px;border-radius:999px;font-size:.78rem;font-weight:650;white-space:nowrap}.etb-neg{background:#fbe9e9;color:#8b3030;border:1px solid #e9b6b6}.etb-pos{background:#e0f3e8;color:#176047;border:1px solid #b4dfc5}.etb-sign-grid th:first-child{width:30%}

.etb-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,215px),1fr));gap:10px;margin:12px 0}.etb-card{border:1px solid #c6dce0;border-radius:11px;background:white;padding:12px;min-width:0}.etb-card.current{border:2px solid #298575;background:#effaf5}.etb-card.pending{background:#f7fafc;border-style:dashed}.etb-card-label{font-size:.84rem;font-weight:700;color:#34566b}.etb-card-expression{text-align:center;font-size:clamp(1.14rem,2.4vw,1.55rem);padding:8px 0;overflow:auto;color:#173451}.etb-products{display:grid;gap:5px;margin-top:6px}.etb-product{background:#e8f3f8;border-radius:6px;border:1px solid #ccdde6;padding:7px;text-align:center;overflow:auto}.etb-collect{background:#fff;border:1px solid #b6d1dc;border-radius:10px;padding:12px;margin:10px 0}.etb-collect-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px}.etb-collect-group{border:1px solid #c6dce0;border-radius:8px;padding:10px;background:#f3f8fa;min-width:0;text-align:center}.etb-collect-group[data-cancelled=true]{background:#f6f6f6;border-style:dashed}.etb-collect-group .etb-card-expression{min-height:28px}.etb-collect[hidden]{display:none!important}.etb-collection-label{font-weight:700;color:#34566b;font-size:.86rem}.etb-demo-steps{display:grid;gap:7px;margin:10px 0}.etb-demo-steps>div{padding:10px;background:#f6fafc;border-left:3px solid #27816e;border-radius:6px}.etb-demo-steps math{font-size:1.15em}

.etb-stage{border:1px solid #c6dce0;border-radius:10px;background:white;padding:13px;margin:12px 0}.etb-stage[hidden]{display:none!important}.etb-stage-title{font-size:1rem;font-weight:700;color:#34566b;margin:0 0 8px}.etb-grid-wrap{overflow-x:auto;margin:10px 0}.etb-dgrid{border-collapse:collapse;width:100%;min-width:290px;table-layout:fixed;text-align:center}.etb-dgrid th,.etb-dgrid td{border:1px solid #bad1db;padding:10px;vertical-align:middle;font-size:clamp(1rem,2.1vw,1.25rem)}.etb-dgrid th{background:#deedf3;color:#23445e;font-weight:650}.etb-dgrid th:first-child{width:30%}.etb-dgrid td{background:#f4fafb;color:#173451}.etb-dgrid td.pending{background:#f8fafb;color:#6a7e8d;border:1px dashed #abbdc7}.etb-dgrid td.done{background:#e4f4eb;color:#155e46}.etb-dgrid .etb-product-detail{font-size:.75rem;color:#526877;margin:0 0 5px}.etb-stage .etb-equation{font-size:clamp(1.12rem,2.9vw,1.65rem)}.etb-collect-group .etb-card-expression{font-size:clamp(1rem,2vw,1.25rem)}.etb-note{font-size:.84rem;color:#51697b;margin:8px 0}
@media(max-width:560px){.etb-dgrid td,.etb-dgrid th{padding:8px 4px}.etb-stage{padding:9px}}
</style>
<div class="knowledge-text">
<h3>Multiply two brackets first, then multiply by the third</h3>
<p>Three brackets written next to each other are multiplied. To expand them, first expand any two brackets and collect their like terms. Then multiply the resulting quadratic by the remaining linear bracket. Finally, collect all like terms in the cubic. A monic linear factor has a leading coefficient of 1, such as 𝑥+2; a non-monic example is 2𝑥+3.</p>
<div class="etb-rule"><strong>Worked method: (𝑥+1)(𝑥+2)(𝑥+3)</strong><p>Unlike an expression that adds separate brackets, here all three factors are multiplied.</p></div>
<h3>Stage 1: expand the first two brackets</h3>
<div class="etb-grid-wrap"><table class="etb-dgrid" aria-label="Multiplication grid for x plus one and x plus two"><thead><tr><th scope="col">×</th><th scope="col">𝑥</th><th scope="col">2</th></tr></thead><tbody><tr><th scope="row">𝑥</th><td class="done">𝑥²</td><td class="done">2𝑥</td></tr><tr><th scope="row">1</th><td class="done">𝑥</td><td class="done">2</td></tr></tbody></table></div>
<div class="etb-equation">(𝑥+1)(𝑥+2)=𝑥²+3𝑥+2</div>
<h3>Stage 2: multiply the quadratic by the third bracket</h3>
<p>Use the simplified quadratic and the third linear factor. Each term of the quadratic must multiply both terms of the linear factor.</p>
<div class="etb-grid-wrap"><table class="etb-dgrid" aria-label="Multiplication grid for the quadratic times x plus three"><thead><tr><th scope="col">×</th><th scope="col">𝑥</th><th scope="col">3</th></tr></thead><tbody><tr><th scope="row">𝑥²</th><td class="done">𝑥³</td><td class="done">3𝑥²</td></tr><tr><th scope="row">3𝑥</th><td class="done">3𝑥²</td><td class="done">9𝑥</td></tr><tr><th scope="row">2</th><td class="done">2𝑥</td><td class="done">6</td></tr></tbody></table></div>
<div class="etb-equation">𝑥³+3𝑥²+3𝑥²+9𝑥+2𝑥+6</div>
<h3>Stage 3: collect like terms</h3>
<div class="etb-collect-grid"><div class="etb-collect-group"><div class="etb-collection-label">Cubic term</div><div class="etb-card-expression">𝑥³</div></div><div class="etb-collect-group"><div class="etb-collection-label">Quadratic terms</div><div class="etb-card-expression">3𝑥²+3𝑥²=6𝑥²</div></div><div class="etb-collect-group"><div class="etb-collection-label">Linear terms</div><div class="etb-card-expression">9𝑥+2𝑥=11𝑥</div></div><div class="etb-collect-group"><div class="etb-collection-label">Constant</div><div class="etb-card-expression">6</div></div></div>
<div class="etb-equation">(𝑥+1)(𝑥+2)(𝑥+3)=𝑥³+6𝑥²+11𝑥+6</div>
<p>Collect terms with the same power separately. A helpful check is that the cubic coefficient is the product of the three original linear coefficients, and the constant term is the product of the three original constants. These checks are useful but do not by themselves verify the middle coefficients.</p>
<div class="etb-box"><h4>Interactive triple-bracket model</h4><p>Choose the leading coefficients and adjust the signed constants. Work through the two multiplication grids and collect like terms at each stage.</p>
<div class="etb-controls"><label class="etb-field" for="etb-preset">Leading coefficients<select id="etb-preset"><option value="0">1, 1, 1 (monic)</option><option value="1">2, 1, 1</option><option value="2">1, 2, 3</option><option value="3">2, 3, 2</option></select></label><label class="etb-field" for="etb-c1">Bracket 1 constant<select id="etb-c1"><option value="-4">−4</option><option value="-3">−3</option><option value="-2">−2</option><option value="-1">−1</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label><label class="etb-field" for="etb-c2">Bracket 2 constant<select id="etb-c2"><option value="-4">−4</option><option value="-3">−3</option><option value="-2">−2</option><option value="-1">−1</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label><label class="etb-field" for="etb-c3">Bracket 3 constant<select id="etb-c3"><option value="-4">−4</option><option value="-3">−3</option><option value="-2">−2</option><option value="-1">−1</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label><button class="etb-btn secondary" type="button" id="etb-model-reset">Reset model</button></div>
<div id="etb-expression" class="etb-equation">(𝑥+1)(𝑥+2)(𝑥+3)</div><p class="etb-step-label" id="etb-model-status" role="status"></p>
<div class="etb-stage"><h5 class="etb-stage-title">First two brackets</h5><div class="etb-grid-wrap" id="etb-grid1"></div><div class="etb-collect" id="etb-quadratic" hidden><strong>Collect the quadratic</strong><div class="etb-equation" id="etb-first-expanded"></div><div class="etb-equation" id="etb-quadratic-expression"></div></div></div>
<div class="etb-stage" id="etb-stage2" hidden><h5 class="etb-stage-title">Quadratic × third bracket</h5><div class="etb-equation" id="etb-intermediate"></div><div class="etb-grid-wrap" id="etb-grid2"></div><div class="etb-collect" id="etb-expanded" hidden><strong>Expanded, before collecting</strong><div class="etb-equation" id="etb-expanded-expression"></div></div></div>
<div class="etb-collect" id="etb-collection" hidden><strong>Collect like terms</strong><div id="etb-collection-groups" class="etb-collect-grid"></div></div><div id="etb-result" class="etb-result" hidden>Fully simplified cubic<div class="etb-equation" id="etb-result-expression"></div></div><div class="etb-controls"><button class="etb-btn secondary" id="etb-back" type="button" disabled>Previous step</button><button class="etb-btn" id="etb-forward" type="button">Multiply first two brackets</button></div></div>
<h3>Practise expanding triple brackets</h3><div class="etb-box"><div class="etb-controls"><label class="etb-field" for="etb-mode">Practice type<select id="etb-mode"><option value="basic">Positive constants</option><option value="signed">Negative constants</option><option value="multi">Repeated brackets and cancellation</option><option value="powers">Non-monic factors</option><option value="all" selected>All questions</option></select></label><button class="etb-btn secondary" id="etb-reset" type="button">Reset practice</button></div>
<p class="etb-small" id="etb-round" aria-live="polite">Question 1</p><div class="etb-equation" id="etb-question" aria-live="polite"></div>
<form id="etb-answer-form" novalidate><label class="etb-field" for="etb-answer">Fully simplified cubic<input id="etb-answer" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="e.g. x^3+6x^2+11x+6"></label><div class="etb-keyline" id="etb-keys"><span id="etb-variables"></span><button type="button" data-insert="+">+</button><button type="button" data-insert="−">−</button><button type="button" data-insert="^2" aria-label="Insert squared exponent">²</button><button type="button" data-insert="^3" aria-label="Insert cubed exponent">³</button><button type="button" data-insert="^">^</button></div><div class="etb-equation" id="etb-preview" aria-label="Notation preview" hidden></div><p class="etb-small">Enter the fully expanded and collected expression. Use ^ for powers. Equivalent simplified expressions with reordered terms are accepted.</p><div class="etb-controls"><button class="etb-btn" id="etb-check" type="submit">Check answer</button><button class="etb-btn secondary" id="etb-reveal" type="button">Reveal answer</button><button class="etb-btn" id="etb-next" type="button" disabled>Next question</button></div></form><p class="etb-feedback" id="etb-feedback" role="status"></p><p class="etb-small" id="etb-score" aria-live="polite">First answers correct: 0 / 0</p><p class="etb-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive model and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> expanding only two brackets; adding the third bracket instead of multiplying; omitting products in the second grid; losing negative signs; treating x squared and x cubed as like terms; leaving the expression uncollected.</div><div class="recap" id="prerequisite"><strong>Before you begin:</strong> expand two linear binomials, multiply signed algebraic terms, and collect like terms.</div></div>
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
const presets=[
 {name:'1, 1, 1 (monic)',a:[1,1,1],b:[1,2,3]},
 {name:'2, 1, 1',a:[2,1,1],b:[1,3,-2]},
 {name:'1, 2, 3',a:[1,2,3],b:[-2,1,4]},
 {name:'2, 3, 2',a:[2,3,2],b:[-1,2,-4]}
];
const T=(c,d)=>({c,d});
function term(t,v){const m=Math.abs(t.c);return (t.c<0?'-':'')+(t.d?(m===1?'':m)+v+(t.d===1?'':'^'+t.d):String(m));}
function expression(ts,v='x'){const good=ts.filter(t=>t.c);return good.length?good.map((t,i)=>(i&&t.c>0?'+':'')+term(t,v)).join(''):'0';}
function collect(ts,v){
 const groups=new Map();
 for(const t of ts){if(!groups.has(t.d))groups.set(t.d,[]);groups.get(t.d).push(t);}
 return [...groups.entries()].sort((a,b)=>b[0]-a[0]).map(([d,terms])=>{const c=terms.reduce((s,t)=>s+t.c,0),out=T(c,d);return {d,terms,expression:expression(terms,v),total:c?term(out,v):'0',out,cancelled:c===0};});
}
function grid(left,right,v){const rows=left.map(a=>right.map(b=>{const out=T(a.c*b.c,a.d+b.d);return {out,product:term(out,v),calculation:(a.c<0?'('+term(a,v)+')':term(a,v))+'*'+(b.c<0?'('+term(b,v)+')':term(b,v))};}));const products=rows.flat().map(t=>t.out),collection=collect(products,v),simplified=collection.filter(c=>!c.cancelled).map(c=>c.out);return {left,right,rows,products,collection,expanded:expression(products,v),simplified,answer:expression(simplified,v)};}
function plan(factors,v='x'){
 const terms=factors.map(([a,b])=>[T(a,1),T(b,0)]),f=terms.map(t=>'('+expression(t,v)+')');
 const first=grid(terms[0],terms[1],v),second=grid(first.simplified,terms[2],v);
 return {v,source:f.join(''),first,second,intermediate:'('+first.answer+')'+f[2],answer:second.answer};
}
const rawBanks={
basic:[
 ['x',[1,1],[1,2],[1,4]],['a',[1,2],[1,3],[1,5]],['b',[1,1],[1,4],[1,6]],['p',[1,2],[1,5],[1,3]],['q',[1,3],[1,4],[1,2]],['r',[1,1],[1,5],[1,2]],['m',[1,3],[1,2],[1,6]],['n',[1,4],[1,1],[1,3]],['y',[1,2],[1,4],[1,5]],['t',[1,6],[1,3],[1,1]],['s',[1,5],[1,4],[1,2]],['w',[1,3],[1,5],[1,6]]],
signed:[
 ['x',[1,-1],[1,3],[1,4]],['a',[1,2],[1,-5],[1,3]],['b',[1,-2],[1,-3],[1,5]],['p',[1,3],[1,2],[1,-4]],['q',[1,-4],[1,-2],[1,-3]],['r',[1,-3],[1,5],[1,2]],['m',[1,4],[1,-1],[1,-2]],['n',[1,-5],[1,3],[1,-2]],['y',[1,1],[1,-3],[1,-4]],['t',[1,-6],[1,5],[1,2]],['s',[1,-2],[1,-4],[1,3]],['w',[1,5],[1,-3],[1,-1]]],
multi:[
 ['x',[1,-2],[1,2],[1,3]],['a',[1,-3],[1,3],[1,2]],['b',[1,2],[1,2],[1,-3]],['p',[1,-1],[1,1],[1,-4]],['q',[1,-4],[1,4],[1,-2]],['r',[1,3],[1,3],[1,3]],['m',[1,-2],[1,-2],[1,5]],['n',[1,-3],[1,1],[1,3]],['y',[1,4],[1,-4],[1,5]],['t',[1,-5],[1,5],[1,1]],['s',[1,1],[1,1],[1,1]],['w',[1,-2],[1,-2],[1,-2]]],
powers:[
 ['x',[2,1],[1,2],[1,4]],['a',[3,-1],[1,3],[1,-2]],['b',[1,2],[2,3],[1,-1]],['p',[2,-3],[3,1],[1,4]],['q',[3,2],[2,-1],[1,3]],['r',[2,-2],[1,5],[3,1]],['m',[1,-3],[2,4],[2,-1]],['n',[2,-1],[3,-2],[2,3]],['y',[3,1],[1,-2],[3,2]],['t',[2,5],[2,-3],[1,-4]],['s',[3,-4],[2,1],[2,-1]],['w',[2,-3],[3,-2],[3,1]]]
};
function questions(mode='all'){
 return Object.entries(rawBanks).flatMap(([g,rows])=>rows.map(([v,...factors],i)=>{const p=plan(factors,v);return {id:g+i,group:g,v,factors,source:p.source,answer:p.answer,expanded:p.second.expanded,spec:{answer_type:'algebra',answer:p.answer,variables:[v],required_form:'expanded_and_collected'},why:'First expand the initial pair: ⟦'+p.first.expanded+'='+p.first.answer+'⟧. Then ⟦'+p.intermediate+'='+p.second.expanded+'='+p.answer+'⟧.'};})).filter(q=>mode==='all'||q.group===mode);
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
 return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?r.message:'Expand two brackets first and collect. Multiply each term of that quadratic by both terms of the third bracket, then collect equal powers.'};
}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,plan,questions,grade,mark,expression};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('etb-'+id),math=s=>window.NJAlgebraInput.math(String(s)),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){
 const preset=by('preset');if(!preset)return;
 if(window.NJAnswers&&!window.NJAnswers.tripleExpansionForm){const base=window.NJAnswers;window.NJAnswers=Object.freeze({...base,tripleExpansionForm:true,check:(v,s)=>mark(v,s,base)});}
 if(!window.NJAlgebraInput){by('model-status').textContent='Reload to use the notation renderer.';return;}
 const consts=[by('c1'),by('c2'),by('c3')],forward=by('forward'),back=by('back');let stage=0,selected=presets[0],p;
 function mathNode(tag,cls,expr){const n=el(tag,cls);n.innerHTML=math(expr);return n;}
 function drawGrid(node,g,revealed,label){
  const table=el('table','etb-dgrid'),thead=el('thead'),head=el('tr'),tbody=el('tbody');table.setAttribute('aria-label',label);
  const cross=el('th','','×');cross.setAttribute('scope','col');head.append(cross);
  for(const t of g.right){const th=mathNode('th','',term(t,p.v));th.setAttribute('scope','col');head.append(th);}
  thead.append(head);
  g.left.forEach((t,i)=>{const row=el('tr'),th=mathNode('th','',term(t,p.v));th.setAttribute('scope','row');row.append(th);g.rows[i].forEach(prod=>{const td=el('td',revealed?'done':'pending');if(revealed){td.append(mathNode('div','etb-product-detail',prod.calculation),mathNode('div','etb-grid-product',prod.product));}else{td.textContent='?';td.setAttribute('aria-label','Product not yet revealed');}row.append(td);});tbody.append(row);});table.append(thead,tbody);node.replaceChildren(table);
 }
 function draw(){
  p=plan(selected.a.map((a,i)=>[a,+consts[i].value]));stage=Math.max(0,Math.min(stage,4));by('expression').innerHTML=math(p.source);
  drawGrid(by('grid1'),p.first,stage>=1,'First two linear factors multiplication grid');
  by('quadratic').hidden=stage<2;by('first-expanded').innerHTML=stage>=2?math(p.first.expanded):'';by('quadratic-expression').innerHTML=stage>=2?math(p.first.answer):'';
  by('stage2').hidden=stage<2;by('intermediate').innerHTML=stage>=2?math(p.intermediate):'';
  if(stage>=2)drawGrid(by('grid2'),p.second,stage>=3,'Quadratic times third linear factor multiplication grid');else by('grid2').replaceChildren();
  by('expanded').hidden=stage<3;by('expanded-expression').innerHTML=stage>=3?math(p.second.expanded):'';
  const done=stage===4;by('collection').hidden=!done;const grouped=by('collection-groups');grouped.replaceChildren();
  if(done){for(const c of p.second.collection){const box=el('div','etb-collect-group');box.dataset.cancelled=String(c.cancelled);const label=el('div','etb-collection-label');if(c.d)label.innerHTML='Terms in '+math(p.v+(c.d===1?'':'^'+c.d));else label.textContent='Constants';box.append(label,mathNode('div','etb-card-expression',c.terms.length===1&&!c.cancelled?c.total:c.expression+'='+c.total));if(c.cancelled)box.append(el('p','etb-small','Cancels to zero'));grouped.append(box);}}
  by('result').hidden=!done;by('result-expression').innerHTML=done?math(p.answer):'';
  by('model-status').textContent=['Ready: identify the signed terms of the first two brackets.','Four products found. Collect the quadratic.','Quadratic collected. Multiply by the third bracket.','Every product found. Collect the cubic.','All like terms collected.'][stage];
  back.disabled=stage===0;forward.disabled=done;forward.textContent=['Multiply first two brackets','Collect quadratic','Multiply by third bracket','Collect cubic','Expansion complete'][stage];
 }
 function reset(){selected=presets[+preset.value];consts.forEach((e,i)=>e.value=String(selected.b[i]));stage=0;draw();}
 preset.addEventListener('change',reset);for(const control of consts)control.addEventListener('change',()=>{stage=0;draw();});forward.addEventListener('click',()=>{stage++;draw();});back.addEventListener('click',()=>{stage--;draw();});by('model-reset').addEventListener('click',reset);reset();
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
