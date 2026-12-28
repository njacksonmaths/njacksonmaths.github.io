---
layout: skill
title: Writing Powers in Algebraic Notation
skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-powers-in-algebraic-notation
objective: Represent repeated multiplication of the same variable using powers, and interpret a positive whole-number index as the number of repeated factors.
hero:
  left: ⟦x*x*x⟧
  right: ⟦x^3⟧
  caption: 'Three factors of x: base x, index 3.'
video_id: ''
video_title: Writing powers in algebraic notation
video_plan:
- Recap squares and cubing as repeated multiplication.
- 'Identify the base and index: the index counts the factors of the base.'
- Convert repeated letter factors to index notation; distinguish powers from repeated addition.
- Group different variables separately and multiply numerical factors to form the coefficient.
- Read powers back into expanded multiplication and distinguish 2x³ from (2x)³.
examples:
- heading: One repeated variable
  prompt: Write ⟦a*a*a*a⟧ using index notation.
  steps:
  - The same base a is multiplied by itself.
  - 'Count the copies of a: there are four factors.'
  - Write the index 4 above and to the right of a.
  answer: ⟦a^4⟧
  note: The index counts factors, not multiplication signs. Four factors have three multiplication signs.
- heading: Group different variables
  prompt: Write ⟦x*y*x*y*x⟧ using index notation.
  steps:
  - There are three factors of x and two factors of y.
  - 'Group matching factors: ⟦x*x*x*y*y⟧.'
  - Write a power for each letter.
  answer: ⟦x^3y^2⟧
  note: The indices belong to separate bases; do not combine them into one index.
- heading: Keep a numerical coefficient
  prompt: Write ⟦2*p*3*p*p⟧ in conventional index notation.
  steps:
  - 'Multiply the numerical factors: 2 × 3 = 6.'
  - There are three factors of p.
  - Write 6 as the coefficient, then p cubed.
  answer: ⟦6p^3⟧
  note: The index applies only to p; it does not apply to the coefficient 6.
- heading: Read index notation
  prompt: Write ⟦3m^2n^3⟧ as repeated multiplication.
  steps:
  - The coefficient is 3, so write it once.
  - ⟦m^2⟧ means two factors of m.
  - ⟦n^3⟧ means three factors of n.
  answer: ⟦3*m*m*n*n*n⟧
  note: The index tells you the number of identical factors, not how many times to add the base.
diagnostic:
- prompt: Which expression is equal to ⟦x*x*x*x⟧?
  options:
  - text: ⟦4x⟧
    correct: false
    feedback: That means four lots of x added together, not four factors multiplied.
  - text: ⟦x^4⟧
    correct: true
    feedback: Correct. There are four factors of x.
  - text: ⟦x^3⟧
    correct: false
    feedback: There are three multiplication signs but four factors.
  - text: ⟦4^x⟧
    correct: false
    feedback: The letter is the base and 4 is the index, not the reverse.
- prompt: Write ⟦3*a*a⟧ in index notation.
  options:
  - text: ⟦3a^3⟧
    correct: false
    feedback: Only two factors are a. The factor 3 is the coefficient.
  - text: ⟦(3a)^2⟧
    correct: false
    feedback: This repeats the entire product 3a twice, producing two factors of 3.
  - text: ⟦3a^2⟧
    correct: true
    feedback: Correct. The coefficient 3 stays outside the power.
  - text: ⟦6a⟧
    correct: false
    feedback: This would not multiply the two factors of a.
- prompt: What does ⟦p^3q^2⟧ mean?
  options:
  - text: ⟦3p*2q⟧
    correct: false
    feedback: Indices are not coefficients.
  - text: ⟦p*p*q*q*q⟧
    correct: false
    feedback: This swaps the number of factors of the two letters.
  - text: ⟦p+ p+p+q+q⟧
    correct: false
    feedback: Powers represent repeated multiplication, not addition.
  - text: ⟦p*p*p*q*q⟧
    correct: true
    feedback: Correct. Three factors of p and two factors of q.
practice:
- heading: Write repeated factors using index notation
  items:
  - prompt: Write ⟦x*x⟧ using index notation.
    solution: Two factors of x give ⟦x^2⟧.
    answer_type: algebra
    answer: x^2
    variables:
    - x
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
  - prompt: Write ⟦a*a*a*a*a⟧ using index notation.
    solution: There are five factors of a, so write ⟦a^5⟧.
    answer_type: algebra
    answer: a^5
    variables:
    - a
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
  - prompt: Write ⟦m*m*m⟧ using index notation.
    solution: Three factors of m give ⟦m^3⟧.
    answer_type: algebra
    answer: m^3
    variables:
    - m
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
  - prompt: Write ⟦p*p*p*p*p*p⟧ using index notation.
    solution: Six factors of p give ⟦p^6⟧.
    answer_type: algebra
    answer: p^6
    variables:
    - p
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
- heading: Use powers of different variables and coefficients
  items:
  - prompt: Write ⟦a*b*a*b*a⟧ using index notation.
    solution: 'Count the letters separately: three a factors and two b factors. Answer: ⟦a^3b^2⟧.'
    answer_type: algebra
    answer: a^3b^2
    variables:
    - a
    - b
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
  - prompt: Write ⟦4*y*y*y⟧ in index notation.
    solution: '4 is the coefficient and y occurs three times. Answer: ⟦4y^3⟧.'
    answer_type: algebra
    answer: 4y^3
    variables:
    - y
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
  - prompt: Write ⟦2*r*5*r*s*s⟧ in index notation.
    solution: 'Multiply 2 and 5 to get 10. There are two r factors and two s factors. Answer: ⟦10r^2s^2⟧.'
    answer_type: algebra
    answer: 10r^2s^2
    variables:
    - r
    - s
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
  - prompt: Write ⟦-3*k*l*k*k⟧ in index notation.
    solution: 'Keep the coefficient −3, count three k factors and one l factor. Answer: ⟦-3k^3l⟧.'
    answer_type: algebra
    answer: -3k^3l
    variables:
    - k
    - l
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
- heading: Read powers as repeated multiplication
  items:
  - prompt: Write ⟦b^4⟧ as repeated multiplication using × or * between factors.
    solution: 'The index 4 means four factors: ⟦b*b*b*b⟧.'
    answer_type: algebra
    answer: b*b*b*b
    variables:
    - b
    notation_form: expanded_product
    input_hint: Type * or × between each repeated factor, e.g. x*x*x.
  - prompt: Write ⟦3n^2⟧ as repeated multiplication using × or * between factors.
    solution: 'Write the coefficient 3 once and two factors of n: ⟦3*n*n⟧.'
    answer_type: algebra
    answer: 3*n*n
    variables:
    - n
    notation_form: expanded_product
    input_hint: Type * or × between each repeated factor, e.g. x*x*x.
  - prompt: Write ⟦a^2c^3⟧ as repeated multiplication using × or * between factors.
    solution: 'There are two factors of a and three factors of c: ⟦a*a*c*c*c⟧.'
    answer_type: algebra
    answer: a*a*c*c*c
    variables:
    - a
    - c
    notation_form: expanded_product
    input_hint: Type * or × between each repeated factor, e.g. x*x*x.
  - prompt: Write ⟦-2p^3q⟧ as repeated multiplication using × or * between factors.
    solution: 'Write −2 once, p three times, and q once: ⟦-2*p*p*p*q⟧.'
    answer_type: algebra
    answer: -2*p*p*p*q
    variables:
    - p
    - q
    notation_form: expanded_product
    input_hint: Type * or × between each repeated factor, e.g. x*x*x.
challenge:
  prompt: (a) Write ⟦2*a*a*3*b*a*b⟧ in conventional index notation. (b) Write ⟦3a^2b^3⟧ as repeated multiplication. (c) A pupil claims ⟦2x^3⟧ and ⟦(2x)^3⟧ are the same. Find the value of each when x = 2 and explain why they are generally different.
  answer_type: multi_part
  parts:
  - label: a) Index notation
    answer_type: algebra
    answer: 6a^3b^2
    variables:
    - a
    - b
    notation_form: power_product
    input_hint: Type ^ for an index, e.g. x^3 or 2x^2y^3. You may also use superscript digits.
  - label: b) Repeated multiplication
    answer_type: algebra
    answer: 3*a*a*b*b*b
    variables:
    - a
    - b
    notation_form: expanded_product
    input_hint: Type * or × between each repeated factor, e.g. x*x*x.
  - label: c) Value of 2x³
    answer_type: integer
    answer: '16'
  - label: c) Value of (2x)³
    answer_type: integer
    answer: '64'
  solution: '(a) Multiply the numerical factors: 2 × 3 = 6. There are three a factors and two b factors, giving ⟦6a^3b^2⟧. (b) ⟦3*a*a*b*b*b⟧. (c) When x=2, ⟦2x^3=2*2*2*2=16⟧. For the bracketed power, ⟦(2x)^3=4*4*4=64⟧. In the first expression the index applies only to x; in the second it applies to the whole bracketed product.'
related:
- kind: Prerequisite
  title: Coefficients Terms and Constants
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--coefficients-terms-and-constants
  description: Identify numerical multipliers and variable parts.
- kind: Prerequisite
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Recognise a square as repeated multiplication.
- kind: Related skill
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Use repeated factors to understand the multiplication index law.
- kind: Related skill
  title: Prime Factorisation Using Index Notation
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-index-notation
  description: Use powers to represent repeated prime factors.
- kind: Related skill
  title: Simplifying Algebraic Fractions by Cancelling Factors
  skill_id: skill-algebra--algebraic-notation-and-expressions--algebraic-fractions--simplifying-algebraic-fractions-by-cancelling-factors
  description: Identify repeated variable factors.
- kind: Next skill
  title: Distinguishing Expressions Equations Identities and Formulae
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--distinguishing-expressions-equations-identities-and-formulae
  description: Distinguish different kinds of algebraic statement.
---
<style>
.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.22}
.wpa-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:14px 0}.wpa-builder h4,.wpa-card h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.wpa-card{background:#fff;border:1px solid #c6dce0;border-radius:10px;padding:12px;min-width:0}.wpa-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0}
.wpa-termbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;justify-content:center;border:1px solid #c6dce0;background:#fff;padding:14px;border-radius:10px;margin:10px 0}
.wpa-chip{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:8px 14px;border-radius:8px;border:2px solid #b6cfe8;background:#eaf4ff;color:#245e90;font:inherit;font-weight:750;font-size:clamp(1.12rem,3vw,1.5rem);cursor:pointer}
.wpa-chip.constant{background:#fff6e5;color:#795617;border-color:#e6c58a}.wpa-chip.active{outline:3px solid #137f78;outline-offset:2px}.wpa-static{cursor:default}
.wpa-equation{font-size:clamp(1.25rem,3.9vw,1.75rem);text-align:center;color:#23445e;font-weight:750;line-height:1.8;overflow:auto;padding:8px 0}
.wpa-label{font-size:.82rem;font-weight:700;color:#526877}.wpa-value{font-size:1.2rem;line-height:1.6;font-weight:750;color:#075d55;overflow-wrap:anywhere;margin:4px 0}
.wpa-detail{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;padding:12px;margin:10px 0}.wpa-detail .wpa-value{font-size:1.4rem}
.wpa-table{width:100%;border-collapse:collapse;margin:10px 0}.wpa-table th,.wpa-table td{border:1px solid #c6dce0;text-align:center;padding:10px}.wpa-table th{background:#eaf4ff;color:#23445e;font-size:.87rem}.wpa-table td{background:#fff}
.wpa-controls{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;margin:10px 0}.wpa-field{display:flex;flex:1 1 140px;min-width:0;flex-direction:column;gap:4px;font-size:.88rem;color:#23445e;font-weight:700}.wpa-field select,.wpa-field input{font:inherit;padding:9px;background:#fff;color:#23445e;border:1px solid #a6bdc6;border-radius:7px;width:100%;box-sizing:border-box}
.wpa-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 12px;min-height:40px;border-radius:8px;cursor:pointer}.wpa-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}.wpa-btn:disabled,.wpa-keyline button:disabled{opacity:.5;cursor:not-allowed}
.wpa-btn:focus-visible,.wpa-field input:focus-visible,.wpa-field select:focus-visible,.wpa-chip:focus-visible,.wpa-keyline button:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.wpa-small{font-size:.87rem;color:#526877}.wpa-question{font-size:1.25rem;font-weight:750;color:#23445e;text-align:center;line-height:1.55;margin:10px 0}.wpa-feedback{font-size:.92rem;font-weight:650;color:#23445e;min-height:1.4em}.wpa-feedback[data-state=correct]{color:#075d55}.wpa-feedback[data-state=retry],.wpa-feedback[data-state=empty]{color:#a63b25}
.wpa-keyline,.wpa-keyline>span{display:flex;gap:6px;flex-wrap:wrap}.wpa-keyline button{font:inherit;background:white;color:#23445e;border:1px solid #a6bdc6;border-radius:6px;min-width:36px;min-height:35px;cursor:pointer}
@media(max-width:560px){.wpa-grid{grid-template-columns:1fr}.wpa-builder{padding:10px}.wpa-table th,.wpa-table td{padding:6px}.wpa-chip{padding:6px 10px}.wpa-termbar{padding:10px}}
.wpa-op{font-weight:750;color:#526877;display:inline-block;padding:0 3px}
.wpa-transform{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:15px 10px;background:#f7fafb;border:1px solid #c6dce0;border-radius:10px;margin:12px 0}
.wpa-transform>div{flex:1 1 120px;min-width:0;text-align:center}.wpa-transform-arrow{font-size:1.6rem;color:#075d55;font-weight:750}
.wpa-numerator,.wpa-denominator{border-radius:8px;padding:12px;text-align:center}.wpa-numerator{background:#eaf4ff;border:1px solid #b6cfe8;color:#245e90}.wpa-denominator{background:#e4f4ef;border:1px solid #b9dbd2;color:#075d55}
.wpa-fraction-stack{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;max-width:320px;margin:10px auto}.wpa-fraction-line{height:3px;border-radius:2px;background:#23445e;margin:0 8px}
.wpa-stage{background:#fff;border:1px solid #c6dce0;border-radius:9px;padding:12px;margin:10px 0}.wpa-stage[hidden],.wpa-builder [hidden]{display:none!important}
.wpa-step{font-size:.88rem;font-weight:750;color:#23445e;margin-bottom:8px}
@media(max-width:520px){.wpa-transform{flex-direction:column;align-items:stretch;gap:7px}.wpa-transform>div{flex-basis:auto}.wpa-transform-arrow{text-align:center;transform:rotate(90deg)}}
.wpa-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin:12px 0}
.wpa-factor-tile{min-width:44px;min-height:47px;display:inline-flex;align-items:center;justify-content:center;padding:7px 12px;border:2px solid #b6cfe8;background:#eaf4ff;border-radius:8px;font-size:1.25rem;font-weight:750;color:#245e90}
.wpa-factor-tile.var-1{background:#e4f4ef;color:#075d55;border-color:#b9dbd2}.wpa-factor-tile.var-2{background:#fff6e5;color:#795617;border-color:#e6c58a}.wpa-factor-tile.coef{background:#f1edf8;color:#513d83;border-color:#d1c4eb}
.wpa-factor-tile.unrevealed{background:#fff;color:#627788;border-style:dashed;border-color:#a6bdc6}
.wpa-group-row{display:flex;flex-wrap:wrap;align-items:stretch;justify-content:center;gap:10px;margin:10px 0}.wpa-group-card{flex:1 1 145px;min-width:0;border:1px solid #b6cfe8;background:#eaf4ff;color:#245e90;border-radius:9px;padding:10px;text-align:center}.wpa-group-card.var-1{background:#e4f4ef;color:#075d55;border-color:#b9dbd2}.wpa-group-card.var-2{background:#fff6e5;color:#795617;border-color:#e6c58a}.wpa-group-card.coef{background:#f1edf8;color:#513d83;border-color:#d1c4eb}
.wpa-group-card .wpa-equation{font-size:1.4rem;color:inherit}.wpa-index-key{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:14px;padding:14px;background:white;border:1px solid #c6dce0;border-radius:10px}.wpa-power-large{font-family:"Cambria Math","STIX Two Math",math;font-size:clamp(2rem,6vw,3.2rem);font-weight:750;color:#23445e;line-height:1.3}.wpa-power-large sup{color:#08786f;position:relative;font-size:.6em;vertical-align:super}
.wpa-index-key .wpa-label-pair{font-size:.88rem;color:#23445e;line-height:1.7}.wpa-index-key .wpa-base-label{color:#245e90;font-weight:750}.wpa-index-key .wpa-exp-label{color:#075d55;font-weight:750}
@media(max-width:500px){.wpa-factor-tile{min-width:34px;min-height:40px;padding:5px 8px;font-size:1.08rem}}
</style>
<div class="knowledge-text">
<h3>A power represents repeated multiplication</h3><p>When the same letter occurs as a factor several times, we can write it as a power rather than writing it repeatedly.</p>
<div class="wpa-transform"><div class="wpa-card"><div class="wpa-label">Repeated multiplication</div><div class="wpa-factor-row" aria-label="three factors of x"><span class="wpa-factor-tile"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x"><mi>x</mi></math></span><span class="wpa-op">×</span><span class="wpa-factor-tile"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x"><mi>x</mi></math></span><span class="wpa-op">×</span><span class="wpa-factor-tile"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x"><mi>x</mi></math></span></div></div><span class="wpa-transform-arrow" aria-hidden="true">→</span><div class="wpa-detail" style="margin:0"><div class="wpa-label">Index notation</div><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x^3"><msup><mi>x</mi><mn>3</mn></msup></math></div></div></div>
<div class="wpa-index-key"><div class="wpa-power-large" aria-label="x cubed">x<sup>3</sup></div><div class="wpa-label-pair"><span class="wpa-base-label">Base:</span> x is the factor that is repeated.<br><span class="wpa-exp-label">Index (exponent):</span> 3 means three identical factors.</div></div>
<p>An index of 2 is read as <strong>squared</strong>; an index of 3 is read as <strong>cubed</strong>. A letter occurring once is usually written without an index: <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x^1=x"><mrow><msup><mi>x</mi><mn>1</mn></msup><mo>=</mo><mi>x</mi></mrow></math>. Count factors, not the number of multiplication signs.</p>
<div class="wpa-grid"><div class="wpa-card"><h4>Repeated addition</h4><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x+x+x=3x"><mrow><mrow><mrow><mi>x</mi><mo>+</mo><mi>x</mi></mrow><mo>+</mo><mi>x</mi></mrow><mo>=</mo><mrow><mn>3</mn><mo>⁢</mo><mi>x</mi></mrow></mrow></math></div><p>3 is the coefficient.</p></div><div class="wpa-card"><h4>Repeated multiplication</h4><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x*x*x=x^3"><mrow><mrow><mrow><mi>x</mi><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mi>x</mi></mrow><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup></mrow></math></div><p>3 is the index.</p></div></div>
<h3>Count the factors of each variable separately</h3><p>Multiplication is commutative, so matching letters can be grouped together. Each different letter has its own index.</p>
<div class="wpa-factor-row" aria-label="a times b times a times a times b"><span class="wpa-factor-tile"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a"><mi>a</mi></math></span><span class="wpa-op">×</span><span class="wpa-factor-tile var-1"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="b"><mi>b</mi></math></span><span class="wpa-op">×</span><span class="wpa-factor-tile"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a"><mi>a</mi></math></span><span class="wpa-op">×</span><span class="wpa-factor-tile"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a"><mi>a</mi></math></span><span class="wpa-op">×</span><span class="wpa-factor-tile var-1"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="b"><mi>b</mi></math></span></div>
<div class="wpa-group-row"><div class="wpa-group-card"><span class="wpa-label">3 factors of a</span><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a*a*a"><mrow><mrow><mi>a</mi><mo>×</mo><mi>a</mi></mrow><mo>×</mo><mi>a</mi></mrow></math></div><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a^3"><msup><mi>a</mi><mn>3</mn></msup></math></div></div><div class="wpa-group-card var-1"><span class="wpa-label">2 factors of b</span><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="b*b"><mrow><mi>b</mi><mo>×</mo><mi>b</mi></mrow></math></div><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="b^2"><msup><mi>b</mi><mn>2</mn></msup></math></div></div></div><div class="wpa-detail"><div class="wpa-label">Combined product</div><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="a^3b^2"><mrow><msup><mi>a</mi><mn>3</mn></msup><mo>⁢</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></math></div></div>
<h3>Keep numerical coefficients separate</h3><p>Multiply the numerical factors together, and count the repeated letters.</p><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="2*x*3*x*x"><mrow><mrow><mrow><mrow><mn>2</mn><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mn>3</mn></mrow><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mi>x</mi></mrow></math></div><div class="wpa-group-row"><div class="wpa-group-card coef"><span class="wpa-label">Numbers</span><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="2*3=6"><mrow><mrow><mn>2</mn><mo>×</mo><mn>3</mn></mrow><mo>=</mo><mn>6</mn></mrow></math></div></div><div class="wpa-group-card"><span class="wpa-label">3 factors of x</span><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x^3"><msup><mi>x</mi><mn>3</mn></msup></math></div></div></div><div class="wpa-detail"><div class="wpa-label">Coefficient followed by power</div><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="6x^3"><mrow><mn>6</mn><mo>⁢</mo><msup><mi>x</mi><mn>3</mn></msup></mrow></math></div></div>
<h3>What does the index apply to?</h3><div class="wpa-grid"><div class="wpa-card"><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="2x^3"><mrow><mn>2</mn><mo>⁢</mo><msup><mi>x</mi><mn>3</mn></msup></mrow></math></div><p>Only x is cubed.</p><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="2*x*x*x"><mrow><mrow><mrow><mn>2</mn><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mi>x</mi></mrow></math></div></div><div class="wpa-card"><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="(2x)^3"><msup><mrow><mo>(</mo><mrow><mn>2</mn><mo>⁢</mo><mi>x</mi></mrow><mo>)</mo></mrow><mn>3</mn></msup></math></div><p>The whole bracketed product is cubed.</p><div class="wpa-equation"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="(2x)*(2x)*(2x)"><mrow><mrow><mrow><mo>(</mo><mrow><mn>2</mn><mo>⁢</mo><mi>x</mi></mrow><mo>)</mo></mrow><mo>×</mo><mrow><mo>(</mo><mrow><mn>2</mn><mo>⁢</mo><mi>x</mi></mrow><mo>)</mo></mrow></mrow><mo>×</mo><mrow><mo>(</mo><mrow><mn>2</mn><mo>⁢</mo><mi>x</mi></mrow><mo>)</mo></mrow></mrow></math></div></div></div>
<div class="wpa-builder"><h4>Interactive repeated-factor explorer</h4><p>Select an example and reveal the factor groups, then the conventional written notation. The colours identify matching variable factors and numerical factors.</p><div class="wpa-controls"><label class="wpa-field" for="wpa-preset">Example<select id="wpa-preset"><option value="0">One repeated letter</option><option value="1">Four equal factors</option><option value="2">Two different repeated letters</option><option value="3">A numerical coefficient</option><option value="4">Multiply numerical factors separately</option><option value="5">A negative coefficient</option><option value="6">One variable occurs only once</option><option value="7">Read a power as repeated factors</option><option value="8">Read a product of powers</option></select></label></div>
<div class="wpa-stage"><div class="wpa-step" id="wpa-source-label">Original multiplication</div><div class="wpa-equation" id="wpa-source"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x*x*x"><mrow><mrow><mi>x</mi><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mi>x</mi></mrow></math></div></div><div class="wpa-controls"><button class="wpa-btn" type="button" id="wpa-next-step">Count the factors</button><button type="button" class="wpa-btn secondary" id="wpa-back" disabled>Back a step</button><button type="button" class="wpa-btn secondary" id="wpa-show-all">Show all steps</button></div>
<div id="wpa-stage1" class="wpa-stage" hidden><div class="wpa-step" id="wpa-step-label"></div><div id="wpa-factor-row" class="wpa-factor-row"></div><div id="wpa-groups" class="wpa-group-row"></div><p id="wpa-explanation"></p></div><div id="wpa-stage2" class="wpa-detail" hidden><div class="wpa-label" id="wpa-result-label">Conventional index notation</div><div class="wpa-equation" id="wpa-result" aria-live="polite"></div></div></div>
<h3>Entering powers and factors</h3><p>Use ^ for a power. For repeated multiplication, type * or use the × button between the factors. The mathematical preview displays superscripts and multiplication symbols correctly.</p>
<table class="wpa-table"><thead><tr><th scope="col">Type</th><th scope="col">Displayed as</th></tr></thead><tbody><tr><td><code>x^3</code> or <code>x³</code></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x^3"><msup><mi>x</mi><mn>3</mn></msup></math></td></tr><tr><td><code>2a^3b^2</code></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="2a^3b^2"><mrow><mrow><mn>2</mn><mo>⁢</mo><msup><mi>a</mi><mn>3</mn></msup></mrow><mo>⁢</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></math></td></tr><tr><td><code>3*x*x*x</code></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="3*x*x*x"><mrow><mrow><mrow><mn>3</mn><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mi>x</mi></mrow><mo>×</mo><mi>x</mi></mrow></math></td></tr></tbody></table>
<p>The checker recognises equivalent algebra but requests the specified form: powers when asked for index notation, and separate factors when asked for repeated multiplication.</p>
<h3>Practise converting both ways</h3><div class="wpa-builder"><div class="wpa-controls"><label class="wpa-field" for="wpa-mode">Question type<select id="wpa-mode"><option value="single">One repeated variable</option><option value="mixed">Powers of different variables</option><option value="coefficient">Include a numerical coefficient</option><option value="expanded">Read powers as repeated multiplication</option><option value="all" selected>Mixed practice</option></select></label><button class="wpa-btn secondary" id="wpa-reset" type="button" data-algebra-clear>Reset practice</button></div><p class="wpa-small" id="wpa-round">Question 1</p><div class="wpa-question" id="wpa-question" aria-live="polite"></div><p id="wpa-prompt" aria-live="polite"></p><form id="wpa-answer-form" novalidate><div id="wpa-trainer-control" data-nj-algebra-preview><div class="wpa-controls"><label class="wpa-field" for="wpa-answer">Your expression<input type="text" id="wpa-answer" maxlength="150" autocomplete="off" spellcheck="false" placeholder="e.g. x^3 or x*x*x"></label><button type="submit" class="wpa-btn" id="wpa-check">Check answer</button></div><div class="wpa-keyline" id="wpa-keys"><span id="wpa-letters"></span><button type="button" data-insert="−" aria-label="Insert −">−</button><button type="button" data-insert="×" aria-label="Insert ×">×</button><button type="button" data-insert="^" aria-label="Insert ^">^</button><button type="button" data-insert="^2" aria-label="Insert ^2">^2</button><button type="button" data-insert="^3" aria-label="Insert ^3">^3</button><button type="button" data-insert="(" aria-label="Insert (">(</button><button type="button" data-insert=")" aria-label="Insert )">)</button></div></div></form><p class="wpa-small">Use ^ or superscript characters for indices. For repeated multiplication, write * or × between each factor.</p><p class="wpa-feedback" id="wpa-feedback" role="status"></p><div class="wpa-controls"><button class="wpa-btn secondary" id="wpa-reveal" type="button">Reveal answer</button><button class="wpa-btn" type="button" id="wpa-next" disabled>Next question</button></div><p class="wpa-small" id="wpa-score" aria-live="polite">First answers correct: 0 / 0</p><p class="wpa-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the explorer and trainer. The static worked examples and solutions remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> confusing repeated addition with repeated multiplication; counting the multiplication signs instead of the factors; using one index for different variables; and applying an index to a coefficient without brackets.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to identify a numerical coefficient, write products algebraically, and recognise squares as repeated multiplication.</p></div></div>
<script>
(function(){
'use strict';
const entry=(name,factors,reverse=false)=>({name,factors,reverse});
const presets=[
 entry('One repeated letter',['x','x','x']),
 entry('Four equal factors',['a','a','a','a']),
 entry('Two different repeated letters',['m','n','m','n','m']),
 entry('A numerical coefficient',['2','p','p','p']),
 entry('Multiply numerical factors separately',['3','x','2','x','x']),
 entry('A negative coefficient',['-4','y','y']),
 entry('One variable occurs only once',['b','a','b','b']),
 entry('Read a power as repeated factors',['r','r','r','r','r'],true),
 entry('Read a product of powers',['3','s','s','t','t','t'],true)
];
function model(factors){
 const counts=new Map();let coefficient=1;for(const f of factors){if(/^-?\d+$/.test(f))coefficient*=+f;else if(/^[A-Za-z]$/.test(f))counts.set(f,(counts.get(f)||0)+1);else throw Error('Invalid factor');}
 const sorted=[...counts].sort((a,b)=>a[0].localeCompare(b[0])),groups=sorted.map(([v,n])=>({v,n,notation:n===1?v:v+'^'+n}));
 const cf=coefficient===1?'':coefficient===-1?'-':String(coefficient),power=cf+groups.map(g=>g.notation).join('');
 const expanded=[...(coefficient===1?[]:coefficient===-1?['-1']:[String(coefficient)]),...groups.flatMap(g=>Array(g.n).fill(g.v))].join('*');
 return {factors,coefficient,groups,power,expanded,source:factors.map((f,i)=>f.startsWith('-')&&i>0?'('+f+')':f).join('*')};
}
const rep=(v,n)=>Array(n).fill(v);
const banks={
 single:[rep('x',2),rep('a',3),rep('m',4),rep('p',5),rep('t',2),rep('b',6),rep('y',3),rep('r',4),rep('n',5),rep('q',2),rep('k',6),rep('s',3)],
 mixed:[['a','b','a'],['m','n','n','m'],['p','q','p','p'],['x','y','x','y','x'],['r','s','s','s'],['b','a','b','a','b'],['u','v','u','u','v','v'],['k','m','k'],['a','c','c','c','a'],['g','h','g','h','h'],['t','s','s'],['x','z','z','x']],
 coefficient:[['3','x','x'],['2','a','a','a'],['-4','m','m'],['5','p','p','p','p'],['2','b','3','b'],['-1','r','r','r'],['6','x','y','x'],['4','t','t','s','s'],['-2','a','3','a','a'],['2','m','n','m','n','n'],['5','q','q','r'],['-3','k','k','k','p']],
 expanded:[rep('v',4),rep('c',2),rep('h',5),rep('j',3),['2','u','u'],['5','w','w','w'],['-3','g','g'],['a','a','b'],['p','p','q','q','q'],['4','m','m','n'],['2','x','x','y','y'],['-1','t','t','t']]
};
function question(group,factors,i){
 const m=model(factors),reverse=group==='expanded',answer=reverse?m.expanded:m.power;
 return {...m,group,id:group+i,reverse,answer,prompt:reverse?'Write as repeated multiplication using × or * between factors.':'Write as a product using index notation. Do not expand into repeated factors.',spec:{answer_type:'algebra',answer,variables:m.groups.map(g=>g.v),notation_form:reverse?'expanded_product':'power_product'},why:reverse?'Replace each positive index with that many copies of its base. Answer: ⟦'+m.expanded+'⟧.':m.groups.map(g=>g.v+' occurs '+g.n+' time'+(g.n===1?'':'s')).join('; ')+'. '+(m.coefficient===1?'':'The numerical coefficient is '+m.coefficient+'. ')+'Answer: ⟦'+m.power+'⟧.'};
}
function questions(mode){return Object.entries(banks).flatMap(([group,list])=>list.map((f,i)=>question(group,f,i))).filter(q=>mode==='all'||q.group===mode);}
function unwrap(a){while(a?.k==='group')a=a.a;return a;}
function productShape(ast,expanded){
 let a=unwrap(ast);if(!a)return false;const factors=[];
 function collect(n){n=unwrap(n);if(n.k==='*'){if(expanded?!n.explicit:n.explicit)return false;return collect(n.a)&&collect(n.b);}factors.push(n);return true;}
 if(!collect(a))return false;
 let nnum=0,variables=new Set(),nvar=0,hasPower=false;
 for(let i=0;i<factors.length;i++){
  let n=factors[i];
  if(n.k==='neg'||n.k==='pos'){if(!expanded&&i!==0)return false;n=unwrap(n.a);}
  if(n.k==='n'){if(++nnum>1||(!expanded&&(i!==0||Number(n.v)===1)))return false;continue;}
  if(n.k==='v'){++nvar;if(!expanded&&variables.has(n.v))return false;variables.add(n.v);continue;}
  if(!expanded&&n.k==='^'){
   const base=unwrap(n.a),exp=unwrap(n.b);
   if(base.k!=='v'||exp.k!=='n'||!/^\d+$/.test(exp.v)||Number(exp.v)<2||variables.has(base.v))return false;
   hasPower=true;variables.add(base.v);++nvar;continue;
  }
  return false;
 }
 return expanded?nvar>=2:nvar>0&&hasPower;
}
function getNotation(){if(typeof window!=='undefined')return window.NJAlgebraInput;if(typeof require==='function')return require('../../reference/algebra-input.js');return null;}
function mark(input,spec,engine,notation=getNotation()){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.notation_form)&&Array.isArray(input)){
  const parts=spec.parts.map((p,i)=>mark(input[i],p,engine,notation)),n=parts.filter(p=>p.status==='correct').length;
  return n===parts.length?{status:'correct',message:'Correct — all parts!',parts}:{status:n?'partial':'incorrect',message:n+' of '+parts.length+' parts correct.',parts};
 }
 const result=engine.check(input,spec);if(result.status!=='correct'||!spec?.notation_form)return result;
 let ok=true;try{const ast=notation?.parse(input);if(ast)ok=productShape(ast,spec.notation_form==='expanded_product');else{const s=engine.normalize(input);ok=spec.notation_form==='expanded_product'?s.includes('*')&&!s.includes('^'):s.includes('^')&&!s.includes('*');}}catch{return result;}
 return ok?result:{status:'form',message:spec.notation_form==='expanded_product'?'Your value is equivalent. Expand the power into repeated copies of the base, using multiplication signs between the factors.':'Your value is equivalent. Collect repeated variable factors into a single power of each letter. Keep the coefficient once, before the variables.'};
}
function install(engine){if(!engine||engine.wpaNotation)return;window.NJAnswers=Object.freeze({...engine,wpaNotation:true,check:(v,s)=>mark(v,s,engine)});}
function grade(q,input,engine){if(!String(input??'').trim())return {state:'empty',message:'Enter an expression first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the answer instead.'};const r=engine.wpaNotation?engine.check(input,q.spec):mark(input,q.spec,engine);if(r.status==='correct')return {state:'correct',message:'Correct! '+q.why};if(['invalid','unable','form'].includes(r.status))return {state:'retry',message:r.message};return {state:'retry',message:q.reverse?'Not quite. The index tells you how many factors of the base to write, not how many times to add the base.':'Not quite. Count how many times each letter occurs as a factor. The count becomes the index, and numerical factors are multiplied separately.'};}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={presets,model,questions,mark,grade,productShape};
if(typeof document==='undefined')return;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
function math(s){try{return window.NJAlgebraInput.math(s);}catch{return esc(String(s).replaceAll('-','−'));}}
function formatted(s){return window.NJAlgebraInput?.formatText(s)||esc(s.replaceAll('⟦','').replaceAll('⟧',''));}
function setup(){
 const by=id=>document.getElementById('wpa-'+id),preset=by('preset');if(!preset)return;install(window.NJAnswers);let q,stage=0;
 function el(tag,cls,txt){let n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
 function factors(container,f,model,reveal=true){
  container.replaceChildren();
  f.forEach((v,i)=>{if(i)container.append(el('span','wpa-op','×'));const pos=model.groups.findIndex(g=>g.v===v),tile=el('span','wpa-factor-tile '+(pos<0?'coef':'var-'+pos)+(reveal?'':' unrevealed'));tile.innerHTML=reveal?math(v):'?';container.append(tile);});
 }
 function render(){
  by('source').innerHTML=math(q.reverse?q.power:q.source);by('stage1').hidden=stage<1;by('stage2').hidden=stage<2;
  by('source-label').textContent=q.reverse?'Original index notation':'Original multiplication';
  by('step-label').textContent=q.reverse?'Read each index and write its factors':'Count and group the matching factors';
  factors(by('factor-row'),q.reverse?q.expanded.split('*'):q.factors,q,stage>=1);
  by('groups').replaceChildren();
  if(q.coefficient!==1){const card=el('div','wpa-group-card coef');card.append(el('span','wpa-label','Numerical coefficient'));const val=el('div','wpa-equation');val.innerHTML=math(String(q.coefficient));card.append(val);by('groups').append(card);}
  q.groups.forEach((g,i)=>{const card=el('div','wpa-group-card var-'+i),title=el('span','wpa-label',g.n+' factor'+(g.n===1?'':'s')+' of '+g.v),val=el('div','wpa-equation');val.innerHTML=math(q.reverse?rep(g.v,g.n).join('*'):g.notation);card.append(title,val);by('groups').append(card);});
  by('result').innerHTML=math(q.reverse?q.expanded:q.power);by('result-label').textContent=q.reverse?'Repeated multiplication':'Conventional index notation';
  by('explanation').textContent=q.reverse?'The index gives the number of identical factors. Keep the numerical coefficient once.':'Each repeated letter becomes a power. A letter occurring once needs no written index.';
  by('next-step').textContent=stage===0?(q.reverse?'Reveal repeated factors':'Count the factors'):stage===1?(q.reverse?'Show the full multiplication':'Write in index notation'):'All steps shown';by('next-step').disabled=stage===2;by('back').disabled=stage===0;by('show-all').disabled=stage===2;
 }
 function load(){const p=presets[+preset.value];q={...model(p.factors),reverse:p.reverse};stage=0;render();}
 preset.addEventListener('change',load);by('next-step').addEventListener('click',()=>{if(stage<2){stage++;render();}});by('back').addEventListener('click',()=>{if(stage>0){stage--;render();}});by('show-all').addEventListener('click',()=>{stage=2;render();});load();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback');let pool,i,item,attempted,finished,stats;
 function say(m,state=''){feedback.innerHTML=formatted(m);feedback.dataset.state=state;}
 function update(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function nextItem(){item=pool[i];by('question').innerHTML=math(item.reverse?item.power:item.source);by('prompt').textContent=item.prompt;input.value='';window.NJAlgebraInput?.refresh(input);by('letters').replaceChildren();for(const g of item.groups){const b=el('button','',g.v);b.type='button';b.setAttribute('aria-label','Insert '+g.v);b.addEventListener('click',()=>insert(g.v));by('letters').append(b);}attempted=finished=false;next.disabled=true;say('');freeze(false);update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(item,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});for(const b of by('keys').querySelectorAll('[data-insert]'))b.addEventListener('click',()=>insert(b.dataset.insert));
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;input.value=item.answer;window.NJAlgebraInput?.refresh(input);say(item.why);freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput?.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
