---
layout: skill
title: Coefficients Terms and Constants
skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--coefficients-terms-and-constants
objective: Identify signed terms, numerical coefficients, variable parts and constant terms in algebraic expressions.
hero:
  left: ⟦5x-3y+7⟧
  right: 3 terms
  caption: Coefficients 5 and −3; constant 7.
video_id: ''
video_title: Coefficients, terms and constants
video_plan:
- Identify the terms of a sum or difference, including the sign attached to each term.
- Distinguish a term, its numerical coefficient and its variable part.
- Identify a constant, including a negative constant or one which is not at the end.
- Recognise implied coefficients of 1 and −1.
- Use fractions and decimals as coefficients, and recognise expressions with no written constant term.
examples:
- heading: Identify the terms
  prompt: List the terms in ⟦5x-3y+7⟧.
  steps:
  - 'Read across the expression: the first term is ⟦5x⟧.'
  - 'Keep the minus sign with the next term: ⟦-3y⟧.'
  - The final term is ⟦7⟧, which contains no variable.
  answer: ⟦5x⟧, ⟦-3y⟧, ⟦7⟧
  note: There are three terms. Do not count the operation signs as extra terms.
- heading: Read negative coefficients
  prompt: What are the coefficients of a and b, and the constant in ⟦-4a+6b-9⟧?
  steps:
  - The term ⟦-4a⟧ has coefficient −4.
  - The term ⟦6b⟧ has coefficient 6.
  - The term ⟦-9⟧ has no variable, so it is the constant.
  answer: 'Coefficients: −4 and 6. Constant: −9.'
  note: The sign belongs to the coefficient and to the constant.
- heading: Implied coefficients
  prompt: Identify the coefficients of m and n in ⟦m-n+8⟧.
  steps:
  - 'A letter on its own means one times that letter: ⟦m=1m⟧.'
  - 'A negative letter means negative one times that letter: ⟦-n=-1n⟧.'
  - 8 is a constant and is not the coefficient of either variable.
  answer: 'Coefficient of m: 1. Coefficient of n: −1.'
  note: A missing written coefficient does not mean a coefficient of zero.
- heading: A fractional coefficient
  prompt: What are the coefficient of p and the constant in ⟦p/4-6⟧?
  steps:
  - Dividing p by 4 is the same as multiplying p by one quarter.
  - The coefficient of p is ⟦1/4⟧.
  - The second term is ⟦-6⟧, which is the constant.
  answer: 'Coefficient: ⟦1/4⟧. Constant: −6.'
  note: Numerical coefficients can be fractions or decimals as well as integers.
diagnostic:
- prompt: How many terms are written in ⟦3x-2y+8⟧?
  options:
  - text: '2'
    correct: false
    feedback: Both variable terms and the constant count as terms.
  - text: '3'
    correct: true
    feedback: Correct. The terms are ⟦3x⟧, ⟦-2y⟧ and ⟦8⟧.
  - text: '4'
    correct: false
    feedback: The operation signs are part of the terms, not separate terms.
  - text: '5'
    correct: false
    feedback: A number and its letter multiplied together form one term.
- prompt: What is the coefficient of q in ⟦7p-q-5⟧?
  options:
  - text: '1'
    correct: false
    feedback: 'The sign is negative: −q means −1 times q.'
  - text: '0'
    correct: false
    feedback: There is a q term, with an implied coefficient.
  - text: −1
    correct: true
    feedback: Correct. The term −q has an implied coefficient of −1.
  - text: −5
    correct: false
    feedback: −5 is the constant, not the coefficient of q.
- prompt: What is the constant term in ⟦4-3a+2b⟧?
  options:
  - text: −3
    correct: false
    feedback: −3 multiplies a, so it is a coefficient.
  - text: '2'
    correct: false
    feedback: 2 multiplies b.
  - text: '0'
    correct: false
    feedback: A constant term is present, even though it is not last.
  - text: '4'
    correct: true
    feedback: Correct. 4 is the only term with no variable.
practice:
- heading: Identify terms and count them
  items:
  - prompt: How many terms are written in ⟦6x+9⟧?
    solution: The two terms are ⟦6x⟧ and ⟦9⟧.
    answer_type: integer
    answer: '2'
    input_hint: Include the negative sign if needed.
  - prompt: Write the second term in ⟦8a-5b+3⟧, including its sign.
    solution: The first term is ⟦8a⟧, the second is ⟦-5b⟧ and the third is ⟦3⟧.
    answer_type: algebra
    answer: -5b
    variables:
    - b
    input_hint: Type the expression using letters; include its sign. Use / for fractions and ^ for powers.
    single_term: true
  - prompt: How many terms are written in ⟦9-2p+3q-4r⟧?
    solution: 'Count the signed terms: ⟦9⟧, ⟦-2p⟧, ⟦3q⟧, ⟦-4r⟧. There are 4.'
    answer_type: integer
    answer: '4'
    input_hint: Include the negative sign if needed.
  - prompt: Write the first term in ⟦-m+5n-2⟧, including its sign.
    solution: The first term is ⟦-m⟧ (equivalently ⟦-1m⟧).
    answer_type: algebra
    answer: -m
    variables:
    - m
    input_hint: Type the expression using letters; include its sign. Use / for fractions and ^ for powers.
    single_term: true
- heading: Identify coefficients and constants
  items:
  - prompt: What is the coefficient of x in ⟦-7x+4⟧?
    solution: In ⟦-7x⟧, −7 is the number multiplying x.
    answer_type: integer
    answer: '-7'
    input_hint: Include the negative sign if needed.
  - prompt: What is the constant in ⟦6p-11⟧?
    solution: The constant term is ⟦-11⟧. It has no variable.
    answer_type: integer
    answer: '-11'
    input_hint: Include the negative sign if needed.
  - prompt: What is the coefficient of b in ⟦4a+b-9⟧?
    solution: The term b is the same as ⟦1b⟧, so its coefficient is 1.
    answer_type: integer
    answer: '1'
    input_hint: Include the negative sign if needed.
  - prompt: What is the coefficient of t in ⟦5-s-t⟧?
    solution: The last term is ⟦-t⟧, meaning ⟦-1t⟧. Its coefficient is −1.
    answer_type: integer
    answer: '-1'
    input_hint: Include the negative sign if needed.
- heading: Interpret more varied expressions
  items:
  - prompt: What is the coefficient of n in ⟦n/5+3m-4⟧?
    solution: The term ⟦n/5⟧ means one fifth multiplied by n. The coefficient is ⟦1/5⟧.
    answer_type: fraction
    answer: 1/5
    input_hint: Include the negative sign if needed. Use / for fractions.
  - prompt: What is the coefficient of r in ⟦-0.6r+2s+7⟧?
    solution: The r term is ⟦-0.6r⟧, so its coefficient is −0.6.
    answer_type: fraction
    answer: '-0.6'
    input_hint: Include the negative sign if needed.
  - prompt: Write the second term in ⟦2p-3qr+8⟧, including its sign.
    solution: The second term is ⟦-3qr⟧. Its coefficient is −3 and its variable part is qr.
    answer_type: algebra
    answer: -3qr
    variables:
    - q
    - r
    input_hint: Type the expression using letters; include its sign. Use / for fractions and ^ for powers.
    single_term: true
  - prompt: What is the constant part of ⟦-4a+b⟧? Enter 0 if no constant term is written.
    solution: Both terms contain variables. There is no written constant term, so the constant part is 0.
    answer_type: integer
    answer: '0'
    input_hint: Include the negative sign if needed.
challenge:
  prompt: 'Sam writes ⟦5x-x+3⟧ and says it has only two terms because the x terms are like terms. (a) How many terms are written before simplifying? (b) Write the second term, including its sign. (c) Write an expression for the sum of three terms: an x term with coefficient −1, a y term with coefficient 5, and constant −4. Explain why a term and a coefficient are not the same thing.'
  answer_type: multi_part
  parts:
  - label: a) Number of written terms
    answer_type: integer
    answer: '3'
    input_hint: Include the negative sign if needed.
  - label: b) Second term
    answer_type: algebra
    answer: -x
    variables:
    - x
    input_hint: Type the expression using letters; include its sign. Use / for fractions and ^ for powers.
    single_term: true
  - label: c) An expression
    answer_type: algebra
    answer: -x+5y-4
    variables:
    - x
    - y
    input_hint: Type the expression using letters; include its sign. Use / for fractions and ^ for powers.
  solution: '(a) There are three written terms: ⟦5x⟧, ⟦-x⟧ and ⟦3⟧. Only after collecting like terms does the expression become ⟦4x+3⟧, with two terms. (b) The second term is ⟦-x⟧, with coefficient −1. (c) One expression is ⟦-x+5y-4⟧. A term includes the numerical multiplier and any variable part; a coefficient is only the numerical multiplier.'
related:
- kind: Prerequisite
  title: Writing Expressions from Words
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-expressions-from-words
  description: Translate a verbal calculation into algebraic notation.
- kind: Related skill
  title: Distinguishing Expressions Equations Identities and Formulae
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--distinguishing-expressions-equations-identities-and-formulae
  description: Recognise different kinds of algebraic statement.
- kind: Related skill
  title: Writing Powers in Algebraic Notation
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-powers-in-algebraic-notation
  description: Represent repeated multiplication using indices.
- kind: Next skill
  title: Writing Products and Quotients Algebraically
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-products-and-quotients-algebraically
  description: Use conventional multiplication and division notation.
---
<style>
.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.22}
.ctc-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:14px 0}.ctc-builder h4,.ctc-card h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.ctc-card{background:#fff;border:1px solid #c6dce0;border-radius:10px;padding:12px;min-width:0}.ctc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0}
.ctc-termbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;justify-content:center;border:1px solid #c6dce0;background:#fff;padding:14px;border-radius:10px;margin:10px 0}
.ctc-chip{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:8px 14px;border-radius:8px;border:2px solid #b6cfe8;background:#eaf4ff;color:#245e90;font:inherit;font-weight:750;font-size:clamp(1.12rem,3vw,1.5rem);cursor:pointer}
.ctc-chip.constant{background:#fff6e5;color:#795617;border-color:#e6c58a}.ctc-chip.active{outline:3px solid #137f78;outline-offset:2px}.ctc-static{cursor:default}
.ctc-equation{font-size:clamp(1.25rem,3.9vw,1.75rem);text-align:center;color:#23445e;font-weight:750;line-height:1.8;overflow:auto;padding:8px 0}
.ctc-label{font-size:.82rem;font-weight:700;color:#526877}.ctc-value{font-size:1.2rem;line-height:1.6;font-weight:750;color:#075d55;overflow-wrap:anywhere;margin:4px 0}
.ctc-detail{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;padding:12px;margin:10px 0}.ctc-detail .ctc-value{font-size:1.4rem}
.ctc-table{width:100%;border-collapse:collapse;margin:10px 0}.ctc-table th,.ctc-table td{border:1px solid #c6dce0;text-align:center;padding:10px}.ctc-table th{background:#eaf4ff;color:#23445e;font-size:.87rem}.ctc-table td{background:#fff}
.ctc-controls{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;margin:10px 0}.ctc-field{display:flex;flex:1 1 140px;min-width:0;flex-direction:column;gap:4px;font-size:.88rem;color:#23445e;font-weight:700}.ctc-field select,.ctc-field input{font:inherit;padding:9px;background:#fff;color:#23445e;border:1px solid #a6bdc6;border-radius:7px;width:100%;box-sizing:border-box}
.ctc-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 12px;min-height:40px;border-radius:8px;cursor:pointer}.ctc-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}.ctc-btn:disabled,.ctc-keyline button:disabled{opacity:.5;cursor:not-allowed}
.ctc-btn:focus-visible,.ctc-field input:focus-visible,.ctc-field select:focus-visible,.ctc-chip:focus-visible,.ctc-keyline button:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ctc-small{font-size:.87rem;color:#526877}.ctc-question{font-size:1.25rem;font-weight:750;color:#23445e;text-align:center;line-height:1.55;margin:10px 0}.ctc-feedback{font-size:.92rem;font-weight:650;color:#23445e;min-height:1.4em}.ctc-feedback[data-state=correct]{color:#075d55}.ctc-feedback[data-state=retry],.ctc-feedback[data-state=empty]{color:#a63b25}
.ctc-keyline,.ctc-keyline>span{display:flex;gap:6px;flex-wrap:wrap}.ctc-keyline button{font:inherit;background:white;color:#23445e;border:1px solid #a6bdc6;border-radius:6px;min-width:36px;min-height:35px;cursor:pointer}
@media(max-width:560px){.ctc-grid{grid-template-columns:1fr}.ctc-builder{padding:10px}.ctc-table th,.ctc-table td{padding:6px}.ctc-chip{padding:6px 10px}.ctc-termbar{padding:10px}}
</style>
<div class="knowledge-text">
<h3>An expression is made up of terms</h3><p>A term in an expression is a number, variable or product, possibly including division by a fixed number. In expressions like the ones below, addition and subtraction separate the terms. Keep the sign with each term.</p>
<div class="ctc-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="5x-3y+7"><mrow><mrow><mrow><mn>5</mn><mo>⁢</mo><mi>x</mi></mrow><mo>−</mo><mrow><mn>3</mn><mo>⁢</mo><mi>y</mi></mrow></mrow><mo>+</mo><mn>7</mn></mrow></math></div><div class="ctc-termbar" aria-label="Three signed terms: 5x, negative 3y, and positive 7"><span class="ctc-chip ctc-static"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="5x"><mrow><mn>5</mn><mo>⁢</mo><mi>x</mi></mrow></math></span><span class="ctc-chip ctc-static"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="-3y"><mrow><mrow><mo>−</mo><mn>3</mn></mrow><mo>⁢</mo><mi>y</mi></mrow></math></span><span class="ctc-chip ctc-static constant"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="+7"><mrow><mo>+</mo><mn>7</mn></mrow></math></span></div>
<p>There are <strong>three terms</strong>: two containing variables, and one constant. The plus sign on a positive term can be omitted when that term is written on its own.</p>
<h3>Coefficient, variable part and constant</h3><div class="ctc-grid"><div class="ctc-card"><div class="ctc-label">Variable term</div><div class="ctc-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="-3y"><mrow><mrow><mo>−</mo><mn>3</mn></mrow><mo>⁢</mo><mi>y</mi></mrow></math></div><p><strong>Coefficient:</strong> −3 (the numerical multiplier).</p><p><strong>Variable part:</strong> y (the letter or product of letters).</p></div><div class="ctc-card" style="background:#fff8e9;border-color:#e6c58a"><div class="ctc-label">Constant term</div><div class="ctc-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="+7"><mrow><mo>+</mo><mn>7</mn></mrow></math></div><p><strong>Constant:</strong> 7 (a fixed value).</p><p>There is no variable part.</p></div></div>
<table class="ctc-table"><thead><tr><th scope="col">Term</th><th scope="col">Coefficient</th><th scope="col">Variable part</th></tr></thead><tbody><tr><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="5x"><mrow><mn>5</mn><mo>⁢</mo><mi>x</mi></mrow></math></td><td>5</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x"><mi>x</mi></math></td></tr><tr><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="-3y"><mrow><mrow><mo>−</mo><mn>3</mn></mrow><mo>⁢</mo><mi>y</mi></mrow></math></td><td>−3</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="y"><mi>y</mi></math></td></tr><tr><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a"><mi>a</mi></math></td><td>1</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a"><mi>a</mi></math></td></tr><tr><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="-b"><mrow><mo>−</mo><mi>b</mi></mrow></math></td><td>−1</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="b"><mi>b</mi></math></td></tr><tr><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="p/4"><mfrac><mi>p</mi><mn>4</mn></mfrac></math></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="1/4"><mfrac><mn>1</mn><mn>4</mn></mfrac></math></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="p"><mi>p</mi></math></td></tr></tbody></table>
<div class="ctc-detail"><h4>Remember implied coefficients</h4><p><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x=1x"><mrow><mi>x</mi><mo>=</mo><mrow><mn>1</mn><mo>⁢</mo><mi>x</mi></mrow></mrow></math> and <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="-x=-1x"><mrow><mrow><mo>−</mo><mi>x</mi></mrow><mo>=</mo><mrow><mrow><mo>−</mo><mn>1</mn></mrow><mo>⁢</mo><mi>x</mi></mrow></mrow></math>. The coefficient is not zero just because a number is not written.</p></div>
<h3>A constant can appear anywhere</h3><p>In <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="4-3a+2b"><mrow><mrow><mn>4</mn><mo>−</mo><mrow><mn>3</mn><mo>⁢</mo><mi>a</mi></mrow></mrow><mo>+</mo><mrow><mn>2</mn><mo>⁢</mo><mi>b</mi></mrow></mrow></math>, 4 is the constant term, even though it comes first. In <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a-b"><mrow><mi>a</mi><mo>−</mo><mi>b</mi></mrow></math> there is no written constant term; the constant part is 0.</p>
<p>Count terms <strong>as written</strong> unless asked to simplify. For example, <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="5x-x+3"><mrow><mrow><mrow><mn>5</mn><mo>⁢</mo><mi>x</mi></mrow><mo>−</mo><mi>x</mi></mrow><mo>+</mo><mn>3</mn></mrow></math> has three written terms. After simplifying it becomes <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="4x+3"><mrow><mrow><mn>4</mn><mo>⁢</mo><mi>x</mi></mrow><mo>+</mo><mn>3</mn></mrow></math> with two terms.</p>
<div class="ctc-builder"><h4>Interactive expression explorer</h4><p>Choose an expression. Select any signed term to identify its coefficient, its variable part and whether it is constant.</p><div class="ctc-controls"><label class="ctc-field" for="ctc-preset">Expression example<select id="ctc-preset"><option value="0">Two variable terms and a constant</option><option value="1">Negative constant</option><option value="2">Implied coefficient of 1</option><option value="3">Implied coefficient of −1</option><option value="4">Constant in the middle</option><option value="5">No written constant</option><option value="6">Fractional coefficient</option><option value="7">Decimal coefficient</option><option value="8">A product of letters</option><option value="9">Like terms, not yet collected</option><option value="10">One variable term</option><option value="11">Three variable terms</option></select></label></div>
<div class="ctc-equation" id="ctc-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="5x-3y+7"><mrow><mrow><mrow><mn>5</mn><mo>⁢</mo><mi>x</mi></mrow><mo>−</mo><mrow><mn>3</mn><mo>⁢</mo><mi>y</mi></mrow></mrow><mo>+</mo><mn>7</mn></mrow></math></div><div class="ctc-termbar" id="ctc-chips" aria-label="Select a signed term"></div>
<div class="ctc-controls"><button id="ctc-prev-term" type="button" class="ctc-btn secondary">Previous term</button><button id="ctc-next-term" type="button" class="ctc-btn">Next term</button></div>
<div class="ctc-detail" aria-live="polite"><div class="ctc-label">Selected term</div><div id="ctc-selected" class="ctc-value"></div><div id="ctc-kind" class="ctc-small"></div><div class="ctc-grid"><div class="ctc-card"><div class="ctc-label">Coefficient of variable part</div><div id="ctc-coefficient" class="ctc-value"></div></div><div class="ctc-card"><div class="ctc-label">Variable part</div><div id="ctc-variable" class="ctc-value"></div></div></div><p id="ctc-explanation"></p></div>
<div class="ctc-grid"><div class="ctc-card"><div class="ctc-label">Number of written terms</div><div class="ctc-value" id="ctc-count"></div></div><div class="ctc-card"><div class="ctc-label">Constant term</div><div class="ctc-value" id="ctc-constant"></div></div></div></div>
<h3>Practise identifying parts of expressions</h3>
<div class="ctc-builder"><div class="ctc-controls"><label class="ctc-field" for="ctc-mode">Question type<select id="ctc-mode"><option value="count">Count the written terms</option><option value="coefficient">Identify a coefficient</option><option value="constant">Identify the constant part</option><option value="term">Write a signed term</option><option value="all" selected>Mixed practice</option></select></label><button class="ctc-btn secondary" id="ctc-reset" type="button" data-algebra-clear>Reset practice</button></div>
<p class="ctc-small" id="ctc-round">Question 1</p><div class="ctc-question" id="ctc-question" aria-live="polite"></div><p id="ctc-prompt" aria-live="polite"></p>
<form id="ctc-answer-form" novalidate><div id="ctc-trainer-control" data-nj-algebra-preview><div class="ctc-controls"><label for="ctc-answer" class="ctc-field">Your answer<input id="ctc-answer" type="text" maxlength="150" autocomplete="off" spellcheck="false" placeholder="e.g. -3 or -3y"></label><button type="submit" class="ctc-btn" id="ctc-check">Check answer</button></div><div id="ctc-keys" class="ctc-keyline"><span id="ctc-letters"></span><button type="button" data-insert="−" aria-label="Insert −">−</button><button type="button" data-insert="+" aria-label="Insert +">+</button><button type="button" data-insert="×" aria-label="Insert ×">×</button><button type="button" data-insert="/" aria-label="Insert /">/</button><button type="button" data-insert="(" aria-label="Insert (">(</button><button type="button" data-insert=")" aria-label="Insert )">)</button><button type="button" data-insert="^2" aria-label="Insert ^2">^2</button></div></div></form><p class="ctc-small">For a coefficient, enter only its number and sign. For a term, include the letter or letters too. Use / for fractions and ^ for powers.</p><p class="ctc-feedback" role="status" id="ctc-feedback"></p>
<div class="ctc-controls"><button id="ctc-reveal" type="button" class="ctc-btn secondary">Reveal answer</button><button id="ctc-next" type="button" class="ctc-btn" disabled>Next question</button></div><p id="ctc-score" aria-live="polite" class="ctc-small">First answers correct: 0 / 0</p><p class="ctc-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the explorer and trainer. The static worked examples and solutions remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> dropping a minus sign; writing a letter as part of a coefficient; reading an implied coefficient as zero; treating the number and letter of a product as separate terms; and assuming the last term must be constant.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how a letter represents a number and how verbal calculations become algebraic expressions.</p></div>
</div>
<script>
(function(){
'use strict';
const T=(c,v='')=>({c:String(c),v});
const presets=[
 {name:'Two variable terms and a constant',terms:[T(5,'x'),T(-3,'y'),T(7)]},
 {name:'Negative constant',terms:[T(4,'a'),T(-9)]},
 {name:'Implied coefficient of 1',terms:[T(1,'m'),T(6,'n'),T(-8)]},
 {name:'Implied coefficient of −1',terms:[T(-1,'p'),T(2,'q'),T(3)]},
 {name:'Constant in the middle',terms:[T(7,'x'),T(-4),T(1,'y')]},
 {name:'No written constant',terms:[T(-6,'a'),T(1,'b')]},
 {name:'Fractional coefficient',terms:[T('1/3','r'),T(-2,'s'),T(5)]},
 {name:'Decimal coefficient',terms:[T('-0.5','t'),T(4,'u'),T(-6)]},
 {name:'A product of letters',terms:[T(-3,'ab'),T(1,'c'),T(2)]},
 {name:'Like terms, not yet collected',terms:[T(8,'x'),T(-1,'x'),T(-5)]},
 {name:'One variable term',terms:[T(-1,'k')]},
 {name:'Three variable terms',terms:[T(2,'p'),T(-1,'q'),T(6,'r'),T(-4)]}
];
function unsigned(t){const c=t.c.replace(/^-/,'');if(!t.v)return c;if(c.includes('/')){const [n,d]=c.split('/');return (n==='1'?'':n)+t.v+'/'+d;}return (c==='1'?'':c)+t.v;}
function signed(t){return (t.c.startsWith('-')?'-':'')+unsigned(t);}
function expression(terms){return terms.map((t,i)=>i===0?signed(t):(t.c.startsWith('-')?' - ':' + ')+unsigned(t)).join('');}
function positiveSigned(t,i){return (t.c.startsWith('-')?'-':i>0?'+':'')+unsigned(t);}
function termLabel(i){return ['first','second','third','fourth','fifth'][i]||('number '+(i+1));}
function parts(terms,i){const t=terms[i];return {term:signed(t),coefficient:t.v?t.c:null,variable:t.v||null,kind:t.v?'Variable term':'Constant term'};}
const cfgs=[
 [T(5,'x'),T(-3,'y'),T(7)],
 [T(-4,'a'),T(2,'b'),T(-9)],
 [T(1,'m'),T(-8)],
 [T(-1,'p'),T(3,'q'),T(6)],
 [T(-4),T(7,'r'),T(-2,'s')],
 [T(6,'x'),T(-1,'y')],
 [T('1/3','n'),T(5),T(-4,'m')],
 [T('-0.5','t'),T(8,'u'),T(-6)],
 [T(-3,'ab'),T(1,'c'),T(2)],
 [T(8,'k'),T(-1,'k'),T(-5)],
 [T(-1,'h')],
 [T(2,'v'),T(-1,'w'),T(6,'z'),T(-4)]
];
const indices=[1,0,0,0,2,1,0,0,0,1,0,2],termIndices=[1,0,1,0,0,1,2,0,0,1,0,3];
function numerical(answer){return {answer_type: String(answer).includes('/')||String(answer).includes('.')?'fraction':'integer',answer:String(answer)};}
function termSpec(t){return t.v?{answer_type:'algebra',answer:signed(t),variables:[...new Set(t.v.match(/[A-Za-z]/g)||[])],single_term:true}:numerical(t.c);}
function model(group,i){
 const terms=cfgs[i],expr=expression(terms),t=terms[indices[i]],constant=terms.find(t=>!t.v),marked=terms[termIndices[i]];let prompt,spec,why;
 if(group==='count'){prompt='How many terms are written?';spec=numerical(terms.length);why='Read each signed term separately: '+terms.map(x=>'⟦'+signed(x)+'⟧').join(', ')+'. There are '+terms.length+'.';}
 else if(group==='coefficient'){prompt='What is the coefficient in the '+termLabel(indices[i])+' term?';spec=numerical(t.c);why='The '+termLabel(indices[i])+' term is ⟦'+signed(t)+'⟧. Its coefficient is ⟦'+t.c+'⟧, including the sign.';}
 else if(group==='constant'){prompt='What is the constant part? Enter 0 if no constant term is written.';spec=numerical(constant?.c||0);why=constant?'⟦'+constant.c+'⟧ has no variable, so it is the constant term.':'There is no written constant term, so the constant part is 0.';}
 else if(group==='term'){prompt='Write the '+termLabel(termIndices[i])+' term, including its sign.';spec=termSpec(marked);why='The '+termLabel(termIndices[i])+' term is ⟦'+signed(marked)+'⟧. Include its sign and any letter(s).';}
 else throw Error('Unknown question type.');
 return {id:group+i,group,terms,expr,prompt,spec,why};
}
function questions(mode){return ['count','coefficient','constant','term'].flatMap(group=>cfgs.map((_,i)=>model(group,i))).filter(q=>mode==='all'||q.group===mode);}
function mark(input,spec,engine){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.single_term)&&Array.isArray(input)){
  const parts=spec.parts.map((p,i)=>mark(input[i],p,engine)),n=parts.filter(p=>p.status==='correct').length;
  return n===parts.length?{status:'correct',message:'Correct — all parts!',parts}:{status:n?'partial':'incorrect',message:n+' of '+parts.length+' parts correct.',parts};
 }
 const result=engine.check(input,spec);if(!spec?.single_term||result.status!=='correct')return result;
 // Reject equivalent sums of terms, while accepting ordinary algebraic notation
 // such as -3y, -3*y, y*(-3) and reordered variable factors.
 const s=engine.normalize(input).replace(/\s+/g,'');
 if(/[+\-]/.test(s.replace(/(^|[*(/^-])[+\-]/g,'$1'))){
  return {status:'form',message:'Your expression has an equivalent value, but write just the one signed term.'};
 }
 return result;
}
function install(engine){if(!engine||engine.ctcSignedTerms)return;window.NJAnswers=Object.freeze({...engine,ctcSignedTerms:true,check:(v,s)=>mark(v,s,engine)});}
function grade(q,input,engine){if(!String(input??'').trim())return {state:'empty',message:'Enter an answer first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the answer instead.'};const result=engine.ctcSignedTerms?engine.check(input,q.spec):mark(input,q.spec,engine);if(result.status==='correct')return {state:'correct',message:'Correct! '+q.why};if(result.status==='invalid'||result.status==='unable'||result.status==='form')return {state:'retry',message:result.message};const msg={count:'Separate the expression at its addition and subtraction signs. Keep each sign with its term.',coefficient:'Find the specified term. The coefficient is the numerical multiplier, including its sign.',constant:'Find the term with no variable, or enter 0 if there is none.',term:'Include the sign, number and every variable in that term.'};return {state:'retry',message:'Not quite. '+msg[q.group]};}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={presets,parts,expression,signed,questions,grade,mark};
if(typeof document==='undefined')return;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
function math(s){try{return window.NJAlgebraInput.math(s);}catch{return esc(String(s).replaceAll('-','−'));}}
function formatted(s){return window.NJAlgebraInput?.formatText(s)||esc(s.replaceAll('⟦','').replaceAll('⟧',''));}
function setup(){
 const by=id=>document.getElementById('ctc-'+id),preset=by('preset');if(!preset)return;install(window.NJAnswers);
 let selected=0,terms=presets[0].terms;
 function render(){
  by('expression').innerHTML=math(expression(terms));by('chips').replaceChildren();
  terms.forEach((t,i)=>{const btn=document.createElement('button');btn.type='button';btn.className='ctc-chip'+(i===selected?' active':'')+(!t.v?' constant':'');btn.innerHTML=math(positiveSigned(t,i));btn.setAttribute('aria-label','Select '+termLabel(i)+' term: '+signed(t));btn.setAttribute('aria-pressed',String(i===selected));btn.addEventListener('click',()=>{selected=i;render();});by('chips').append(btn);});
  const p=parts(terms,selected);by('selected').innerHTML=math(p.term);by('kind').textContent=p.kind;by('coefficient').innerHTML=p.coefficient===null?'Not applicable':math(p.coefficient);by('variable').innerHTML=p.variable?math(p.variable):'None';
  by('count').textContent=String(terms.length);const c=terms.find(x=>!x.v);by('constant').innerHTML=c?math(c.c):'None written (constant part 0)';
  by('explanation').textContent=p.coefficient===null?'This term contains no variable, so it is constant.':p.coefficient==='1'?'There is an implied coefficient of 1.':p.coefficient==='-1'?'The minus sign means the implied coefficient is −1.':'The coefficient includes the sign of the selected term.';
 }
 preset.addEventListener('change',()=>{terms=presets[+preset.value].terms;selected=0;render();});by('prev-term').addEventListener('click',()=>{selected=(selected+terms.length-1)%terms.length;render();});by('next-term').addEventListener('click',()=>{selected=(selected+1)%terms.length;render();});render();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback');let pool,i,item,attempted,finished,stats;
 function say(m,state=''){feedback.innerHTML=formatted(m);feedback.dataset.state=state;}
 function update(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function nextItem(){item=pool[i];by('question').innerHTML=math(item.expr);by('prompt').textContent=item.prompt;input.value='';window.NJAlgebraInput?.refresh(input);by('letters').replaceChildren();for(const v of [...new Set(item.terms.flatMap(t=>Array.from(t.v)))]){const b=document.createElement('button');b.type='button';b.textContent=v;b.setAttribute('aria-label','Insert '+v);b.addEventListener('click',()=>insert(v));by('letters').append(b);}attempted=finished=false;next.disabled=true;say('');freeze(false);update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(item,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});for(const b of by('keys').querySelectorAll('[data-insert]'))b.addEventListener('click',()=>insert(b.dataset.insert));
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;input.value=item.spec.answer;window.NJAlgebraInput?.refresh(input);say(item.why);freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput?.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
