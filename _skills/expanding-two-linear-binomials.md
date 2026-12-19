---
layout: skill
title: Expanding Two Linear Binomials
skill_id: skill-algebra--quadratic-algebra--expanding-double-brackets--expanding-two-linear-binomials
objective: Expand and simplify the product of two linear binomials by multiplying every term in the first bracket by every term in the second bracket.
video_id: ''
video_title: Expanding double brackets with an area model
video_plan:
- Retrieve expanding a single bracket.
- Model four products using a 2 × 2 area grid.
- Collect the two like terms to obtain a quadratic expression.
- Model a negative constant in one or both brackets.
- Address missing products, incorrect signs and failure to collect like terms.
examples:
- heading: Positive constants
  prompt: Expand and simplify (x + 2)(x + 3).
  steps:
  - 'Multiply x by x and 3: x² + 3x.'
  - 'Multiply 2 by x and 3: 2x + 6.'
  - 'Collect like terms: 3x + 2x = 5x.'
  answer: x² + 5x + 6
  note: ''
- heading: A negative constant
  prompt: Expand and simplify (x + 4)(x − 2).
  steps:
  - 'Four products: x², −2x, 4x and −8.'
  - Collect −2x + 4x = 2x.
  answer: x² + 2x − 8
  note: ''
- heading: Two negative constants
  prompt: Expand and simplify (x − 3)(x − 5).
  steps:
  - 'Four products: x², −5x, −3x and +15.'
  - Collect −5x − 3x = −8x.
  answer: x² − 8x + 15
  note: ''
- heading: A different variable
  prompt: Expand and simplify (y + 7)(y − 1).
  steps:
  - 'Four products: y², −y, 7y and −7.'
  - Collect −y + 7y = 6y.
  answer: y² + 6y − 7
  note: ''
diagnostic:
- prompt: Expand and simplify (x + 2)(x + 5).
  options:
  - text: x² + 10
    correct: false
    feedback: You have missed the two cross-products.
  - text: x² + 7x + 10
    correct: true
    feedback: 'Correct: 2x + 5x = 7x.'
  - text: x² + 10x + 7
    correct: false
    feedback: The coefficients of x and the constant have been swapped.
  - text: 2x + 7
    correct: false
    feedback: Multiplying x by x gives x².
- prompt: Expand and simplify (x − 3)(x + 4).
  options:
  - text: x² + x + 12
    correct: false
    feedback: −3 × 4 = −12.
  - text: x² − x − 12
    correct: false
    feedback: −3x + 4x = +x.
  - text: x² + x − 12
    correct: true
    feedback: 'Correct: x² + x − 12.'
  - text: x² + 7x − 12
    correct: false
    feedback: The −3x term is negative.
- prompt: Which is the fully simplified expansion of (x + 1)(x + 6)?
  options:
  - text: x² + 6x + x + 6
    correct: false
    feedback: All four products are present, but collect 6x + x.
  - text: (x + 1)(x + 6)
    correct: false
    feedback: The expression still needs expanding.
  - text: x² + 6
    correct: false
    feedback: The two cross-products have been omitted.
  - text: x² + 7x + 6
    correct: true
    feedback: 'Correct: all products are included and like terms collected.'
practice:
- heading: Positive constants
  items:
  - prompt: Expand and simplify (x + 1)(x + 4).
    answer_type: algebra
    answer: x^2+5x+4
    variables: &id001
    - x
    required_form: expanded
    solution: x² + 4x + x + 4 = x² + 5x + 4.
    misconceptions:
    - answer: x^2+4
      feedback: 'Remember the two cross-products: 4x and x.'
  - prompt: Expand and simplify (x + 2)(x + 6).
    answer_type: algebra
    answer: x^2+8x+12
    variables: *id001
    required_form: expanded
    solution: x² + 6x + 2x + 12 = x² + 8x + 12.
    misconceptions:
    - answer: x^2+12
      feedback: Multiply x by 6 and 2 by x as well.
  - prompt: Expand and simplify (x + 3)(x + 5).
    answer_type: algebra
    answer: x^2+8x+15
    variables: *id001
    required_form: expanded
    solution: x² + 5x + 3x + 15 = x² + 8x + 15.
  - prompt: Expand and simplify (y + 4)(y + 7).
    answer_type: algebra
    answer: y^2+11y+28
    variables:
    - y
    required_form: expanded
    solution: y² + 7y + 4y + 28 = y² + 11y + 28.
- heading: Negative constants
  items:
  - prompt: Expand and simplify (x + 5)(x − 2).
    answer_type: algebra
    answer: x^2+3x-10
    variables: *id001
    required_form: expanded
    solution: x² − 2x + 5x − 10 = x² + 3x − 10.
    misconceptions:
    - answer: x^2+3x+10
      feedback: Check the sign of 5 × (−2).
  - prompt: Expand and simplify (x − 4)(x + 3).
    answer_type: algebra
    answer: x^2-x-12
    variables: *id001
    required_form: expanded
    solution: x² + 3x − 4x − 12 = x² − x − 12.
  - prompt: Expand and simplify (x − 2)(x − 7).
    answer_type: algebra
    answer: x^2-9x+14
    variables: *id001
    required_form: expanded
    solution: x² − 7x − 2x + 14 = x² − 9x + 14.
  - prompt: Expand and simplify (a − 6)(a − 1).
    answer_type: algebra
    answer: a^2-7a+6
    variables:
    - a
    required_form: expanded
    solution: a² − a − 6a + 6 = a² − 7a + 6.
- heading: Fluency and application
  items:
  - prompt: Expand and simplify (x − 8)(x + 3).
    answer_type: algebra
    answer: x^2-5x-24
    variables: *id001
    required_form: expanded
    solution: x² + 3x − 8x − 24 = x² − 5x − 24.
  - prompt: Expand and simplify (x + 9)(x − 4).
    answer_type: algebra
    answer: x^2+5x-36
    variables: *id001
    required_form: expanded
    solution: x² − 4x + 9x − 36 = x² + 5x − 36.
  - prompt: A rectangle has length (x + 7) cm and width (x + 2) cm. Find its area as an expanded expression.
    answer_type: algebra
    answer: x^2+9x+14
    variables: *id001
    required_form: expanded
    solution: (x + 7)(x + 2) = x² + 2x + 7x + 14 = x² + 9x + 14 cm².
  - prompt: Expand and simplify (p − 3)(p + 11).
    answer_type: algebra
    answer: p^2+8p-33
    variables:
    - p
    required_form: expanded
    solution: p² + 11p − 3p − 33 = p² + 8p − 33.
challenge:
  prompt: A large rectangle has side lengths (x + 6) and (x + 4). A smaller rectangle with side lengths (x + 1) and (x + 2) is removed. Find the remaining area as a simplified expression.
  answer_type: algebra
  answer: 7x+22
  variables: *id001
  required_form: expanded
  solution: 'Large area: x² + 10x + 24.

    Small area: x² + 3x + 2.

    Subtract: x² + 10x + 24 − (x² + 3x + 2) = 7x + 22.'
related:
- kind: Prerequisite
  title: Expanding a Constant Times a Bracket
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-a-constant-times-a-bracket
  description: Apply the distributive law to a single bracket.
- kind: Related skill
  title: Expanding Brackets with Negative Terms
  skill_id: skill-algebra--quadratic-algebra--expanding-double-brackets--expanding-brackets-with-negative-terms
  description: Handle negative signs in the cross-products.
- kind: Next skill
  title: Factorising Monic Quadratics
  skill_id: skill-algebra--quadratic-algebra--factorising-quadratics--factorising-monic-quadratics
  description: Reverse expansion to express a quadratic as the product of two brackets.
---

<div class="knowledge-text">
<div class="recap" id="prerequisite"><strong>Before you start</strong><p>Remember that x × x = x² and that expanding a single bracket means multiplying every term inside the bracket.</p></div>
<p>To expand two brackets, multiply each of the two terms in the first bracket by each of the two terms in the second bracket.</p>
<p><strong>Example: expand (x + 2)(x + 3).</strong></p>
<table class="area-model" aria-label="2 by 2 multiplication grid for double brackets"><thead><tr><th scope="col">×</th><th scope="col">x</th><th scope="col">+3</th></tr></thead><tbody><tr><th scope="row">x</th><td>x²</td><td>3x</td></tr><tr><th scope="row">+2</th><td>2x</td><td>6</td></tr></tbody></table>
<p>Add the four products: x² + 3x + 2x + 6.</p><p><strong>Collect like terms:</strong> x² + 5x + 6.</p>
<div class="tip"><strong>Check your method.</strong><p>There should be four products before simplification, unless terms have already been combined. Check the signs and then collect the like terms.</p></div>
<div class="warning"><strong>Common mistake:</strong> (x + 2)(x + 3) is not x² + 6. The two cross-products produce 5x.</div>
</div>
