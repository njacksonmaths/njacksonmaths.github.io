---
layout: skill
title: Writing Expressions from Words
skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-expressions-from-words
objective: Translate a verbal calculation into an algebraic expression using the given letters and the correct order of operations.
hero:
  left: Three times <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math>, then add 5
  right: <math class=nj-algebra-math data-nj-expression=3x%2B5><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>x</mi></mrow><mo>+</mo><mn>5</mn></mrow></math>
  caption: Use a letter to represent a number; translate each operation.
video_id: ''
video_title: Writing expressions from words
video_plan:
- Introduce a letter as a number whose value may vary.
- Translate add, subtract, multiply and divide into algebraic notation.
- Recognise the order of subtraction in “less than” and “subtract from”.
- Translate two-step instructions and use brackets or a fraction bar when the whole result is acted on.
- Distinguish an expression from an equation and check that equivalent expressions represent the same calculation.
examples:
- heading: A single operation
  prompt: Write an expression for seven more than <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math>.
  steps:
  - Begin with <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math>.
  - “Seven more than” means add 7.
  answer: <math class=nj-algebra-math data-nj-expression=n%2B7><mrow><mi>n</mi><mo>+</mo><mn>7</mn></mrow></math>
  note: Adding 7 to <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math> gives the same expression value as 7 plus n.
- heading: The order of subtraction
  prompt: Write an expression for p subtracted from 12.
  steps:
  - The phrase “from 12” tells us to begin with 12.
  - Subtract p from that starting value.
  answer: <math class=nj-algebra-math data-nj-expression=12-p><mrow><mn>12</mn><mo>−</mo><mi>p</mi></mrow></math>
  note: Do not write <math class=nj-algebra-math data-nj-expression=p-12><mrow><mi>p</mi><mo>−</mo><mn>12</mn></mrow></math>. Subtraction is not commutative.
- heading: Multiply and then add
  prompt: Write an expression for three times <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math>, then add 5.
  steps:
  - Three times <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math> is <math class=nj-algebra-math data-nj-expression=3x><mrow><mn>3</mn><mo>⁢</mo><mi>x</mi></mrow></math>.
  - Add 5 to the result.
  answer: <math class=nj-algebra-math data-nj-expression=3x%2B5><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>x</mi></mrow><mo>+</mo><mn>5</mn></mrow></math>
  note: The multiplication is completed before the addition.
- heading: Operate on the whole result
  prompt: Add 5 to <math class=nj-algebra-math data-nj-expression=y><mi>y</mi></math>, then divide the result by 3.
  steps:
  - The first result is <math class=nj-algebra-math data-nj-expression=y%2B5><mrow><mi>y</mi><mo>+</mo><mn>5</mn></mrow></math>.
  - Divide this entire sum by 3, using a fraction bar over the whole numerator.
  answer: <math class=nj-algebra-math data-nj-expression=%28y%2B5%29%2F3><mfrac><mrow><mi>y</mi><mo>+</mo><mn>5</mn></mrow><mn>3</mn></mfrac></math>
  note: This is not <math class=nj-algebra-math data-nj-expression=y%2B5%2F3><mrow><mi>y</mi><mo>+</mo><mfrac><mn>5</mn><mn>3</mn></mfrac></mrow></math>. Brackets are needed when typing (y+5)/3.
diagnostic:
- prompt: Which expression means 5 less than <math class=nj-algebra-math data-nj-expression=m><mi>m</mi></math>?
  options:
  - text: <math class=nj-algebra-math data-nj-expression=5-m><mrow><mn>5</mn><mo>−</mo><mi>m</mi></mrow></math>
    correct: false
    feedback: “5 less than <math class=nj-algebra-math data-nj-expression=m><mi>m</mi></math>” means subtract 5 from m, not the reverse.
  - text: <math class=nj-algebra-math data-nj-expression=m-5><mrow><mi>m</mi><mo>−</mo><mn>5</mn></mrow></math>
    correct: true
    feedback: Correct. Start with <math class=nj-algebra-math data-nj-expression=m><mi>m</mi></math> and subtract 5.
  - text: <math class=nj-algebra-math data-nj-expression=m%2B5><mrow><mi>m</mi><mo>+</mo><mn>5</mn></mrow></math>
    correct: false
    feedback: This means 5 more than m.
  - text: <math class=nj-algebra-math data-nj-expression=5m><mrow><mn>5</mn><mo>⁢</mo><mi>m</mi></mrow></math>
    correct: false
    feedback: This means 5 multiplied by m.
- prompt: Which expression means add 4 to <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math>, then multiply the result by 3?
  options:
  - text: <math class=nj-algebra-math data-nj-expression=3x%2B4><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>x</mi></mrow><mo>+</mo><mn>4</mn></mrow></math>
    correct: false
    feedback: This multiplies <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math> first, then adds 4.
  - text: <math class=nj-algebra-math data-nj-expression=x%2B12><mrow><mi>x</mi><mo>+</mo><mn>12</mn></mrow></math>
    correct: false
    feedback: The entire sum must be multiplied, including x.
  - text: <math class=nj-algebra-math data-nj-expression=3%28x%2B4%29><mrow><mn>3</mn><mo>⁢</mo><mrow><mo>(</mo><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mo>)</mo></mrow></mrow></math>
    correct: true
    feedback: Correct. Brackets show that the addition is performed first.
  - text: <math class=nj-algebra-math data-nj-expression=x%2B4%2F3><mrow><mi>x</mi><mo>+</mo><mfrac><mn>4</mn><mn>3</mn></mfrac></mrow></math>
    correct: false
    feedback: This divides only 4 by 3.
- prompt: Which expression means divide <math class=nj-algebra-math data-nj-expression=p><mi>p</mi></math> by 6, then subtract 2?
  options:
  - text: <math class=nj-algebra-math data-nj-expression=%28p-2%29%2F6><mfrac><mrow><mi>p</mi><mo>−</mo><mn>2</mn></mrow><mn>6</mn></mfrac></math>
    correct: false
    feedback: This subtracts 2 before dividing.
  - text: <math class=nj-algebra-math data-nj-expression=6p-2><mrow><mrow><mn>6</mn><mo>⁢</mo><mi>p</mi></mrow><mo>−</mo><mn>2</mn></mrow></math>
    correct: false
    feedback: This multiplies by 6, rather than dividing.
  - text: <math class=nj-algebra-math data-nj-expression=2-p%2F6><mrow><mn>2</mn><mo>−</mo><mfrac><mi>p</mi><mn>6</mn></mfrac></mrow></math>
    correct: false
    feedback: This subtracts the quotient from 2, in the reverse order.
  - text: <math class=nj-algebra-math data-nj-expression=p%2F6-2><mrow><mfrac><mi>p</mi><mn>6</mn></mfrac><mo>−</mo><mn>2</mn></mrow></math>
    correct: true
    feedback: Correct. First divide <math class=nj-algebra-math data-nj-expression=p><mi>p</mi></math> by 6, then subtract 2.
practice:
- heading: Translate a single operation
  items:
  - prompt: Write an expression for 9 more than x.
    solution: 'Start with <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math> and add 9: <math class=nj-algebra-math data-nj-expression=x%2B9><mrow><mi>x</mi><mo>+</mo><mn>9</mn></mrow></math>.'
    answer_type: algebra
    answer: x+9
    variables:
    - x
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Write an expression for 4 less than <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math>.
    solution: 'Start with <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math> and subtract 4: <math class=nj-algebra-math data-nj-expression=n-4><mrow><mi>n</mi><mo>−</mo><mn>4</mn></mrow></math>.'
    answer_type: algebra
    answer: n-4
    variables:
    - n
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Write an expression for 6 times <math class=nj-algebra-math data-nj-expression=a><mi>a</mi></math>.
    solution: 'Multiply 6 by a. Write the number before the letter: <math class=nj-algebra-math data-nj-expression=6a><mrow><mn>6</mn><mo>⁢</mo><mi>a</mi></mrow></math>.'
    answer_type: algebra
    answer: 6a
    variables:
    - a
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Write an expression for <math class=nj-algebra-math data-nj-expression=t><mi>t</mi></math> divided by 7.
    solution: 'Use t as the numerator and 7 as the denominator: <math class=nj-algebra-math data-nj-expression=t%2F7><mfrac><mi>t</mi><mn>7</mn></mfrac></math>.'
    answer_type: algebra
    answer: t/7
    variables:
    - t
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
- heading: Read the order of operations carefully
  items:
  - prompt: Write an expression for q subtracted from 15.
    solution: 'Start with 15, then subtract <math class=nj-algebra-math data-nj-expression=q><mi>q</mi></math>: <math class=nj-algebra-math data-nj-expression=15-q><mrow><mn>15</mn><mo>−</mo><mi>q</mi></mrow></math>.'
    answer_type: algebra
    answer: 15-q
    variables:
    - q
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Write an expression for twice <math class=nj-algebra-math data-nj-expression=m><mi>m</mi></math>, then subtract 8.
    solution: Twice m is <math class=nj-algebra-math data-nj-expression=2m><mrow><mn>2</mn><mo>⁢</mo><mi>m</mi></mrow></math>. Subtract 8 to get <math class=nj-algebra-math data-nj-expression=2m-8><mrow><mrow><mn>2</mn><mo>⁢</mo><mi>m</mi></mrow><mo>−</mo><mn>8</mn></mrow></math>.
    answer_type: algebra
    answer: 2m-8
    variables:
    - m
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Write an expression for dividing <math class=nj-algebra-math data-nj-expression=y><mi>y</mi></math> by 4, then adding 3.
    solution: 'First divide <math class=nj-algebra-math data-nj-expression=y><mi>y</mi></math> by 4. Then add 3: <math class=nj-algebra-math data-nj-expression=y%2F4%2B3><mrow><mfrac><mi>y</mi><mn>4</mn></mfrac><mo>+</mo><mn>3</mn></mrow></math>.'
    answer_type: algebra
    answer: y/4+3
    variables:
    - y
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Write an expression for 6 more than three times <math class=nj-algebra-math data-nj-expression=b><mi>b</mi></math>.
    solution: 'Three times <math class=nj-algebra-math data-nj-expression=b><mi>b</mi></math> is <math class=nj-algebra-math data-nj-expression=3b><mrow><mn>3</mn><mo>⁢</mo><mi>b</mi></mrow></math>. Add 6: <math class=nj-algebra-math data-nj-expression=3b%2B6><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>b</mi></mrow><mo>+</mo><mn>6</mn></mrow></math>.'
    answer_type: algebra
    answer: 3b+6
    variables:
    - b
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
- heading: Use brackets and apply operations to the whole result
  items:
  - prompt: Add 4 to <math class=nj-algebra-math data-nj-expression=k><mi>k</mi></math>, then multiply the result by 5. Write an expression.
    solution: 'Add 4 to <math class=nj-algebra-math data-nj-expression=k><mi>k</mi></math> to get <math class=nj-algebra-math data-nj-expression=k%2B4><mrow><mi>k</mi><mo>+</mo><mn>4</mn></mrow></math>. Multiply the whole sum by 5: <math class=nj-algebra-math data-nj-expression=5%28k%2B4%29><mrow><mn>5</mn><mo>⁢</mo><mrow><mo>(</mo><mrow><mi>k</mi><mo>+</mo><mn>4</mn></mrow><mo>)</mo></mrow></mrow></math>.'
    answer_type: algebra
    answer: 5(k+4)
    variables:
    - k
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Subtract 7 from <math class=nj-algebra-math data-nj-expression=r><mi>r</mi></math>, then divide the result by 2. Write an expression.
    solution: 'The first result is <math class=nj-algebra-math data-nj-expression=r-7><mrow><mi>r</mi><mo>−</mo><mn>7</mn></mrow></math>. Divide the whole difference by 2: <math class=nj-algebra-math data-nj-expression=%28r-7%29%2F2><mfrac><mrow><mi>r</mi><mo>−</mo><mn>7</mn></mrow><mn>2</mn></mfrac></math>.'
    answer_type: algebra
    answer: (r-7)/2
    variables:
    - r
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: Multiply <math class=nj-algebra-math data-nj-expression=z><mi>z</mi></math> by 3, add 5, then divide the result by 4. Write an expression.
    solution: The consecutive results are <math class=nj-algebra-math data-nj-expression=3z><mrow><mn>3</mn><mo>⁢</mo><mi>z</mi></mrow></math>, then <math class=nj-algebra-math data-nj-expression=3z%2B5><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>z</mi></mrow><mo>+</mo><mn>5</mn></mrow></math>, then <math class=nj-algebra-math data-nj-expression=%283z%2B5%29%2F4><mfrac><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>z</mi></mrow><mo>+</mo><mn>5</mn></mrow><mn>4</mn></mfrac></math>.
    answer_type: algebra
    answer: (3z+5)/4
    variables:
    - z
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - prompt: A notebook costs £p. Three notebooks and a £2 pen are bought. Write an expression for the total cost in pounds.
    solution: 'Three notebooks cost <math class=nj-algebra-math data-nj-expression=3p><mrow><mn>3</mn><mo>⁢</mo><mi>p</mi></mrow></math> pounds. Add 2 pounds: <math class=nj-algebra-math data-nj-expression=3p%2B2><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>p</mi></mrow><mo>+</mo><mn>2</mn></mrow></math>.'
    answer_type: algebra
    answer: 3p+2
    variables:
    - p
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
challenge:
  prompt: A pupil thinks of a number <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math>. Machine A adds 6 and then multiplies the result by 4. Machine B multiplies by 4 and then adds 6. (a) Write an expression for the output of Machine A. (b) Write an expression for the output of Machine B. (c) Write an expression for Machine A’s output minus Machine B’s output. What do you notice about this difference?
  answer_type: multi_part
  parts:
  - label: a) Machine A
    answer_type: algebra
    answer: 4(n+6)
    variables:
    - n
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - label: b) Machine B
    answer_type: algebra
    answer: 4n+6
    variables:
    - n
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  - label: c) Machine A minus Machine B
    answer_type: algebra
    answer: '18'
    variables:
    - n
    input_hint: Type letters and operations, e.g. 3x+2, (x+2)/3 or x^2. Use brackets around a whole numerator. Equivalent expressions are accepted.
  solution: '(a) The first machine adds 6 before multiplying: <math class=nj-algebra-math data-nj-expression=4%28n%2B6%29><mrow><mn>4</mn><mo>⁢</mo><mrow><mo>(</mo><mrow><mi>n</mi><mo>+</mo><mn>6</mn></mrow><mo>)</mo></mrow></mrow></math>. (b) The second machine multiplies first: <math class=nj-algebra-math data-nj-expression=4n%2B6><mrow><mrow><mn>4</mn><mo>⁢</mo><mi>n</mi></mrow><mo>+</mo><mn>6</mn></mrow></math>. (c) Subtract using brackets: <math class=nj-algebra-math data-nj-expression=4%28n%2B6%29-%284n%2B6%29><mrow><mrow><mn>4</mn><mo>⁢</mo><mrow><mo>(</mo><mrow><mi>n</mi><mo>+</mo><mn>6</mn></mrow><mo>)</mo></mrow></mrow><mo>−</mo><mrow><mo>(</mo><mrow><mrow><mn>4</mn><mo>⁢</mo><mi>n</mi></mrow><mo>+</mo><mn>6</mn></mrow><mo>)</mo></mrow></mrow></math>. This is <math class=nj-algebra-math data-nj-expression=4n%2B24-4n-6><mrow><mrow><mrow><mrow><mn>4</mn><mo>⁢</mo><mi>n</mi></mrow><mo>+</mo><mn>24</mn></mrow><mo>−</mo><mrow><mn>4</mn><mo>⁢</mo><mi>n</mi></mrow></mrow><mo>−</mo><mn>6</mn></mrow></math>,
    which equals 18 for every <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math>.'
related:
- kind: Prerequisite
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Use the correct order of operations.
- kind: Related skill
  title: Distinguishing Expressions Equations Identities and Formulae
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--distinguishing-expressions-equations-identities-and-formulae
  description: Distinguish an expression from a mathematical statement.
- kind: Related skill
  title: Constructing Formulae from Contexts
  skill_id: skill-algebra--equations-and-formulae--using-formulae--constructing-formulae-from-contexts
  description: Translate a context into a formula.
- kind: Next skill
  title: Coefficients Terms and Constants
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--coefficients-terms-and-constants
  description: Identify parts of an algebraic expression and their roles.
---
<style>
.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.22}
.nj-algebra-preview{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#f5f9fb;border:1px solid #c9dce4;border-radius:7px;color:#23445e;padding:8px;min-height:34px;overflow:auto;margin-top:5px}
.nj-algebra-preview[hidden]{display:none!important}.nj-preview-label{font-size:.75rem;color:#526877;font-weight:650}.nj-algebra-preview math{font-size:1.35em}.nj-algebra-preview[data-valid=false]{color:#795617;font-size:.82rem}
.wew-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:14px 0}.wew-builder h4,.wew-card h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.wew-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0}
.wew-card{min-width:0;border:1px solid #c6dce0;border-radius:10px;background:white;padding:12px}
.wew-green{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}.wew-amber{background:#fff8e9;border-color:#e6c58a;color:#795617}
.wew-expression{font-size:clamp(1.25rem,3.3vw,1.65rem);color:#075d55;font-weight:750;min-height:44px;display:flex;align-items:center;justify-content:center;line-height:1.6;overflow:auto}
.wew-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;text-align:center}
.wew-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin:10px 0}
.wew-field{display:flex;flex:1 1 110px;min-width:0;flex-direction:column;gap:4px;color:#23445e;font-weight:700;font-size:.88rem}
.wew-field select,.wew-field input{font:inherit;background:white;border:1px solid #a6bdc6;color:#23445e;padding:9px;border-radius:7px;box-sizing:border-box;width:100%}
.wew-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 12px;min-height:40px;border-radius:8px;cursor:pointer}.wew-btn.secondary{background:#fff;color:#23445e;border-color:#a6bdc6}.wew-btn:disabled{opacity:.5;cursor:not-allowed}
.wew-btn:focus-visible,.wew-field select:focus-visible,.wew-field input:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.wew-machine{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin:12px 0}
.wew-machine-cell{flex:1 1 120px;min-width:0;max-width:240px;border:1px solid #b9dbd2;background:#e4f4ef;border-radius:9px;padding:10px;text-align:center}.wew-machine-cell.pending{background:white;border:1px dashed #a6bdc6}.wew-machine-cell.pending .wew-expression{color:#526877}
.wew-arrow{font-size:1.3rem;font-weight:800;color:#526877}.wew-operation{display:block;font-size:.82rem;font-weight:700;color:#23445e;min-height:32px}
.wew-question{font-size:1.2rem;font-weight:750;color:#23445e;line-height:1.5;margin:14px 0}
.wew-feedback{font-size:.92rem;font-weight:650;color:#23445e;min-height:1.4em}.wew-feedback[data-state=correct]{color:#075d55}.wew-feedback[data-state=retry],.wew-feedback[data-state=empty]{color:#a63b25}
.wew-small{font-size:.87rem;color:#526877}.wew-table{width:100%;border-collapse:collapse;margin:10px 0}.wew-table th,.wew-table td{text-align:left;padding:10px;border:1px solid #c6dce0}.wew-table th{background:#eaf4ff;color:#23445e}.wew-table td{background:white}
.wew-keyline{display:flex;gap:6px;flex-wrap:wrap}.wew-keyline button{font:inherit;border:1px solid #a6bdc6;background:white;color:#23445e;border-radius:6px;min-width:36px;min-height:35px;cursor:pointer}
@media(max-width:580px){.wew-cards{grid-template-columns:1fr}.wew-machine{flex-direction:column;align-items:stretch}.wew-machine-cell{max-width:none;flex-basis:auto}.wew-arrow{text-align:center;transform:rotate(90deg)}.wew-builder{padding:10px}.wew-table td,.wew-table th{padding:7px}}
</style>
<div class="knowledge-text">
<h3>A letter can represent a number</h3><p>In algebra, a letter such as <em>x</em> or <em>n</em> represents a number. An expression describes a calculation using numbers, letters and operations. It does not need an equals sign.</p>
<table class="wew-table"><thead><tr><th scope="col">Words</th><th scope="col">Expression</th></tr></thead><tbody><tr><td>Add 5 to <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math>; 5 more than x</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x+5"><mrow><mi>x</mi><mo>+</mo><mn>5</mn></mrow></math></td></tr><tr><td>Subtract 5 from x; 5 less than x</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x-5"><mrow><mi>x</mi><mo>−</mo><mn>5</mn></mrow></math></td></tr><tr><td>Multiply <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math> by 5; five times <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="5x"><mrow><mn>5</mn><mo>⁢</mo><mi>x</mi></mrow></math></td></tr><tr><td>Divide <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math> by 5; one fifth of x</td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x/5"><mfrac><mi>x</mi><mn>5</mn></mfrac></math></td></tr></tbody></table>
<p>In algebraic notation, the number is usually written before a letter when multiplying, and the multiplication sign can be omitted. Division is usually written with a fraction bar.</p>
<h3>Subtraction depends on order</h3><div class="wew-cards"><div class="wew-card wew-green"><h4>Subtract 7 from x</h4><div class="wew-machine"><div class="wew-machine-cell"><span class="wew-operation">Start with</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x"><mi>x</mi></math></div></div><span class="wew-arrow">→</span><div class="wew-machine-cell"><span class="wew-operation">Subtract 7</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x-7"><mrow><mi>x</mi><mo>−</mo><mn>7</mn></mrow></math></div></div></div></div><div class="wew-card wew-amber"><h4>Subtract x from 7</h4><div class="wew-machine"><div class="wew-machine-cell"><span class="wew-operation">Start with</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="7"><mn>7</mn></math></div></div><span class="wew-arrow">→</span><div class="wew-machine-cell"><span class="wew-operation">Subtract x</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="7-x"><mrow><mn>7</mn><mo>−</mo><mi>x</mi></mrow></math></div></div></div></div></div>
<h3>Brackets preserve the intended order</h3>
<div class="wew-cards"><div class="wew-card"><h4>Multiply <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math> by 3, then add 4</h4><div class="wew-machine"><div class="wew-machine-cell"><span class="wew-operation">Multiply</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="3n"><mrow><mn>3</mn><mo>⁢</mo><mi>n</mi></mrow></math></div></div><span class="wew-arrow">→</span><div class="wew-machine-cell"><span class="wew-operation">Add 4</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="3n+4"><mrow><mrow><mn>3</mn><mo>⁢</mo><mi>n</mi></mrow><mo>+</mo><mn>4</mn></mrow></math></div></div></div></div><div class="wew-card"><h4>Add 4 to <math class=nj-algebra-math data-nj-expression=n><mi>n</mi></math>, then multiply by 3</h4><div class="wew-machine"><div class="wew-machine-cell"><span class="wew-operation">Add 4</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="n+4"><mrow><mi>n</mi><mo>+</mo><mn>4</mn></mrow></math></div></div><span class="wew-arrow">→</span><div class="wew-machine-cell"><span class="wew-operation">Multiply the sum</span><div class="wew-expression"><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="3(n+4)"><mrow><mn>3</mn><mo>⁢</mo><mrow><mo>(</mo><mrow><mi>n</mi><mo>+</mo><mn>4</mn></mrow><mo>)</mo></mrow></mrow></math></div></div></div></div></div>
<p>A fraction bar groups the numerator too: add 2 to <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math>, then divide by 5 gives <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="(x+2)/5"><mfrac><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow><mn>5</mn></mfrac></math>, not <math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x+2/5"><mrow><mi>x</mi><mo>+</mo><mfrac><mn>2</mn><mn>5</mn></mfrac></mrow></math>.</p>
<div class="wew-builder"><h4>Interactive words-to-expression explorer</h4><p>Choose a verbal instruction, change the letter and numbers, and reveal the calculation one operation at a time.</p>
<div class="wew-controls"><label class="wew-field" for="wew-pattern">Instruction<select id="wew-pattern"><option value="0">Add a number</option><option value="1">Subtract a number</option><option value="2">Multiply by a number</option><option value="3">Divide by a number</option><option value="4">Number minus the letter</option><option value="5">Number less than the letter</option><option value="6">Letter less than a number</option><option value="7">Multiply then add</option><option value="8">Multiply then subtract</option><option value="9">Divide then add</option><option value="10" selected>Add then multiply</option><option value="11">Subtract then multiply</option><option value="12">Add then divide</option></select></label><label class="wew-field" for="wew-letter">Letter<select id="wew-letter"><option value="x" selected>x</option><option value="n">n</option><option value="a">a</option><option value="m">m</option><option value="p">p</option><option value="t">t</option><option value="y">y</option><option value="q">q</option></select></label><label class="wew-field" for="wew-a">Number A<select id="wew-a"><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></label><label class="wew-field" for="wew-b">Number B<select id="wew-b"><option value="2">2</option><option value="3">3</option><option value="4" selected>4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></label></div>
<p class="wew-question" id="wew-words">Add 4 to <math class=nj-algebra-math data-nj-expression=x><mi>x</mi></math>, then multiply the result by 3.</p><div id="wew-machine" class="wew-machine"></div><div class="wew-controls"><button class="wew-btn" type="button" id="wew-next-step">Reveal next step</button><button class="wew-btn secondary" type="button" id="wew-back" disabled>Back a step</button><button class="wew-btn secondary" type="button" id="wew-show-all">Show all steps</button></div><div class="wew-rule" id="wew-explanation" aria-live="polite"></div></div>
<h3>Entering algebraic notation</h3><p>Type using the keyboard or symbol buttons. A notation preview shows fractions and powers as they will be read. The checker accepts expressions that are algebraically equivalent, using the specified letter.</p>
<table class="wew-table"><thead><tr><th scope="col">Type</th><th scope="col">Displayed as</th></tr></thead><tbody><tr><td><code>4x+3</code> or <code>4*x+3</code></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="4x+3"><mrow><mrow><mn>4</mn><mo>⁢</mo><mi>x</mi></mrow><mo>+</mo><mn>3</mn></mrow></math></td></tr><tr><td><code>2(x+5)</code></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="2(x+5)"><mrow><mn>2</mn><mo>⁢</mo><mrow><mo>(</mo><mrow><mi>x</mi><mo>+</mo><mn>5</mn></mrow><mo>)</mo></mrow></mrow></math></td></tr><tr><td><code>(x+4)/3</code></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="(x+4)/3"><mfrac><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mn>3</mn></mfrac></math></td></tr><tr><td><code>x^2</code> or <code>x²</code></td><td><math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="x^2"><msup><mi>x</mi><mn>2</mn></msup></math></td></tr></tbody></table>
<h3>Practise translating words into algebra</h3><div class="wew-builder"><div class="wew-controls"><label class="wew-field" for="wew-mode">Question type<select id="wew-mode"><option value="single">Single operations</option><option value="order">Subtraction and order</option><option value="two">Two operations</option><option value="brackets">Operate on a whole result</option><option value="all" selected>Mixed practice</option></select></label><button class="wew-btn secondary" data-algebra-clear type="button" id="wew-reset">Reset practice</button></div><p class="wew-small" id="wew-round"></p><p class="wew-question" id="wew-question" aria-live="polite"></p><form id="wew-answer-form" novalidate><div id="wew-trainer-control" data-nj-algebra-preview data-variables="x"><div class="wew-controls"><label class="wew-field" for="wew-answer">Algebraic expression<input type="text" id="wew-answer" autocomplete="off" spellcheck="false" maxlength="240" placeholder="e.g. 3x+5"></label><button class="wew-btn" id="wew-check" type="submit">Check answer</button></div><div class="wew-keyline" id="wew-trainer-keys"><button type="button" id="wew-var-key">x</button><button type="button" data-insert="+" aria-label="Insert +">+</button><button type="button" data-insert="−" aria-label="Insert −">−</button><button type="button" data-insert="×" aria-label="Insert ×">×</button><button type="button" data-insert="/" aria-label="Insert /">/</button><button type="button" data-insert="(" aria-label="Insert (">(</button><button type="button" data-insert=")" aria-label="Insert )">)</button><button type="button" data-insert="^2" aria-label="Insert ^2">^2</button></div></div></form><p class="wew-small">Use the stated letter. Type / for division, ^ for powers and brackets to group operations.</p><p class="wew-feedback" id="wew-feedback" aria-live="polite"></p><div class="wew-controls"><button class="wew-btn secondary" id="wew-reveal" type="button">Reveal answer</button><button class="wew-btn" id="wew-next" type="button" disabled>Next question</button></div><p class="wew-small" id="wew-score" aria-live="polite">First answers correct: 0 / 0</p><p class="wew-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>The explorer and automatic checking require JavaScript. The static examples and worked solutions are still available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> reversing subtraction, using the wrong letter, confusing addition with multiplication, omitting brackets when the entire sum must be multiplied or divided, and adding an unnecessary equals sign.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the priority of operations, especially the effect of brackets.</p></div>
</div>
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.25}
</style>

<script>
/* Page-local algebra notation rendering and preview; original marking data is unchanged. */
(function(){
'use strict';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const supers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-'};
function normalize(s){return String(s).trim().replace(/[−–—]/g,'-').replace(/[×·∙]/g,'*').replace(/[÷⁄]/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,x=>'^('+Array.from(x,c=>supers[c]).join('')+')');}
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
const displayToken=/<math class=nj-algebra-math data-nj-expression=([A-Za-z0-9%._~+-]+)>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧/g;
function formatText(value){
 const s=String(value);let last=0,out='';
 for(const m of s.matchAll(displayToken)){
  out+=escape(s.slice(last,m.index));let raw=m[2];
  try{if(raw===undefined)raw=decodeURIComponent(m[1]);out+=math(raw);}
  catch{out+=escape(raw??m[0]);}
  last=m.index+m[0].length;
 }
 return out+escape(s.slice(last));
}
const api={parse,math,staticMath,formatText,normalize};
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
if(window.NJAlgebraInput?.pageDisplayRevision)return;
const existing=window.NJAlgebraInput;
api.pageDisplayRevision=1;window.NJAlgebraInput=api;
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
const patterns=[
 {name:'Add a number',group:'single',words:(v,a)=>'Add '+a+' to '+v+'.',steps:(v,a)=>[['Start with',v],['Add '+a,v+'+'+a]]},
 {name:'Subtract a number',group:'single',words:(v,a)=>'Subtract '+a+' from '+v+'.',steps:(v,a)=>[['Start with',v],['Subtract '+a,v+'-'+a]]},
 {name:'Multiply by a number',group:'single',words:(v,a)=>'Multiply '+v+' by '+a+'.',steps:(v,a)=>[['Start with',v],['Multiply by '+a,a+v]]},
 {name:'Divide by a number',group:'single',words:(v,a)=>'Divide '+v+' by '+a+'.',steps:(v,a)=>[['Start with',v],['Divide by '+a,v+'/'+a]]},
 {name:'Number minus the letter',group:'order',words:(v,a)=>'Subtract '+v+' from '+a+'.',steps:(v,a)=>[['Start with',String(a)],['Subtract '+v,a+'-'+v]]},
 {name:'Number less than the letter',group:'order',words:(v,a)=>a+' less than '+v+'.',steps:(v,a)=>[['Start with',v],['Subtract '+a,v+'-'+a]]},
 {name:'Letter less than a number',group:'order',words:(v,a)=>v+' less than '+a+'.',steps:(v,a)=>[['Start with',String(a)],['Subtract '+v,a+'-'+v]]},
 {name:'Multiply then add',group:'two',words:(v,a,b)=>'Multiply '+v+' by '+a+', then add '+b+'.',steps:(v,a,b)=>[['Start with',v],['Multiply by '+a,a+v],['Add '+b,a+v+'+'+b]]},
 {name:'Multiply then subtract',group:'two',words:(v,a,b)=>'Multiply '+v+' by '+a+', then subtract '+b+'.',steps:(v,a,b)=>[['Start with',v],['Multiply by '+a,a+v],['Subtract '+b,a+v+'-'+b]]},
 {name:'Divide then add',group:'two',words:(v,a,b)=>'Divide '+v+' by '+a+', then add '+b+'.',steps:(v,a,b)=>[['Start with',v],['Divide by '+a,v+'/'+a],['Add '+b,v+'/'+a+'+'+b]]},
 {name:'Add then multiply',group:'brackets',words:(v,a,b)=>'Add '+b+' to '+v+', then multiply the result by '+a+'.',steps:(v,a,b)=>[['Start with',v],['Add '+b,v+'+'+b],['Multiply the whole result by '+a,a+'('+v+'+'+b+')']]},
 {name:'Subtract then multiply',group:'brackets',words:(v,a,b)=>'Subtract '+b+' from '+v+', then multiply the result by '+a+'.',steps:(v,a,b)=>[['Start with',v],['Subtract '+b,v+'-'+b],['Multiply the whole result by '+a,a+'('+v+'-'+b+')']]},
 {name:'Add then divide',group:'brackets',words:(v,a,b)=>'Add '+b+' to '+v+', then divide the result by '+a+'.',steps:(v,a,b)=>[['Start with',v],['Add '+b,v+'+'+b],['Divide the whole result by '+a,'('+v+'+'+b+')/'+a]]}
];
function model(p,v,a,b){
 if(!Number.isInteger(p)||p<0||p>=patterns.length||!['x','n','a','m','p','t','y','q'].includes(v)||!Number.isInteger(a)||!Number.isInteger(b)||a<2||a>12||b<2||b>12)throw Error('Choose a letter and whole-number values from 2 to 12.');
 const pat=patterns[p],steps=pat.steps(v,a,b),answer=steps.at(-1)[1];
 return {p,v,a,b,prompt:pat.words(v,a,b),steps,answer,spec:{answer_type:'algebra',variables:[v],answer},explain:steps.map(([label,value])=>label+': ⟦'+value+'⟧').join(' → ')+'.'};
}
function questions(mode){
 const banks={single:[[0,3],[0,9],[0,6],[1,5],[1,8],[1,11],[2,2],[2,5],[2,9],[3,3],[3,7],[3,12]],
 order:[[4,8],[4,5],[4,11],[4,9],[5,2],[5,6],[5,10],[5,12],[6,3],[6,7],[6,8],[6,12]],
 two:[[7,2,5],[7,3,8],[7,7,2],[7,5,4],[8,2,3],[8,4,9],[8,6,5],[8,8,2],[9,3,5],[9,4,2],[9,5,7],[9,8,3]],
 brackets:[[10,2,3],[10,4,5],[10,6,2],[10,7,4],[11,2,5],[11,3,2],[11,4,7],[11,5,3],[12,3,4],[12,4,3],[12,6,5],[12,7,2]]};
 const vars=['n','m','x','p','a','t','q','y'];
 return Object.entries(banks).flatMap(([group,rows],g)=>rows.map(([p,a,b],i)=>({...model(p,vars[(i+g)%vars.length],a,b||4),group,id:group+i}))).filter(q=>mode==='all'||q.group===mode);
}
function grade(q,input,engine){if(!String(input??'').trim())return {state:'empty',message:'Enter an expression first.'};if(!engine)return {state:'empty',message:'Answer checking could not load. Reveal the worked expression instead.'};const r=engine.check(input,q.spec);if(r.status==='correct')return {state:'correct',message:'Correct! '+q.explain};if(r.status==='invalid'||r.status==='unable')return {state:'retry',message:r.message};return {state:'retry',message:q.p===4||q.p===6?'Not quite. Which quantity is being subtracted from which?':q.p>=10?'Not quite. Apply the final operation to the whole result. Use brackets or a fraction bar.':'Not quite. Start with the given letter and apply exactly the operations described, in order.'};}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={patterns,model,questions,grade};
if(typeof document==='undefined')return;
function setup(){
 const by=id=>document.getElementById('wew-'+id),mode=by('pattern');if(!mode)return;
 const fmt=s=>window.NJAlgebraInput.formatText(s),math=s=>window.NJAlgebraInput.math(s),letter=by('letter'),a=by('a'),b=by('b');let q,stage;
 function render(){
  by('words').textContent=q.prompt;by('machine').replaceChildren();
  q.steps.forEach(([label,val],i)=>{if(i){const arrow=document.createElement('span');arrow.className='wew-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='→';by('machine').append(arrow);}
   const cell=document.createElement('div');cell.className='wew-machine-cell'+(i>stage?' pending':'');const header=document.createElement('span');header.className='wew-operation';header.textContent=i>stage?'Next step':label;const expr=document.createElement('div');expr.className='wew-expression';if(i<=stage)expr.innerHTML=math(val);else expr.textContent='?';cell.append(header,expr);by('machine').append(cell);});
  by('explanation').innerHTML=stage===q.steps.length-1?fmt('Expression: ⟦'+q.answer+'⟧'):'Reveal the next operation and think about the expression it produces.';
  by('next-step').textContent=stage===q.steps.length-1?'All steps shown':'Reveal next step';by('next-step').disabled=stage===q.steps.length-1;by('back').disabled=stage===0;
 }
 function load(){q=model(+mode.value,letter.value,+a.value,+b.value);b.disabled=+mode.value<7;stage=0;render();}
 for(const field of [mode,letter,a,b])field.addEventListener('change',load);
 by('next-step').addEventListener('click',()=>{if(stage<q.steps.length-1){stage++;render();}});by('back').addEventListener('click',()=>{if(stage>0){stage--;render();}});by('show-all').addEventListener('click',()=>{stage=q.steps.length-1;render();});load();
 const group=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback');let pool=[],i=0,item,attempted,finished,stats;
 function say(m,state=''){feedback.innerHTML=fmt(m);feedback.dataset.state=state;}
 function update(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(v){input.disabled=check.disabled=reveal.disabled=v;}
 function nextItem(){item=pool[i];by('question').textContent=item.prompt;by('trainer-control').dataset.variables=item.v;by('var-key').textContent=item.v;by('var-key').setAttribute('aria-label','Insert '+item.v);input.value='';window.NJAlgebraInput.refresh(input);attempted=finished=false;next.disabled=true;say('');freeze(false);update();}
 function start(){pool=shuffle(questions(group.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(good){if(!attempted){stats.attempted++;if(good)stats.correct++;attempted=true;}next.disabled=false;update();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;let r=grade(item,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{if(!finished)say('');});
 by('var-key').addEventListener('click',()=>insert(item.v));
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 for(const key of by('trainer-keys').querySelectorAll('[data-insert]'))key.addEventListener('click',()=>insert(key.dataset.insert));
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;input.value=item.answer;window.NJAlgebraInput.refresh(input);say(item.explain);freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const old=item.id;pool=shuffle(questions(group.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 group.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
