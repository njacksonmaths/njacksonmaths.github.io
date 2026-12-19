---
layout: skill
title: Expressions with Powers and Roots
skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-powers-and-roots
objective: Evaluate powers and square or cube roots at the correct priority when calculating numerical expressions, following bracket grouping and the usual order of operations.
hero:
  left: 5 + 4²
  right: '21'
  caption: Evaluate the power before adding
video_id: ''
video_title: The priority of powers and roots
video_plan:
- 'Retrieve common squares, cubes and roots using inverse relationships: 4² = 16, √16 = 4, 2³ = 8 and ∛8 = 2.'
- 'Introduce powers and roots in the order of operations: bracketed groups first, powers and roots, multiplication and division, then addition and subtraction.'
- Model 5 + 4² and 72 ÷ 3². Explain why the raised index applies only to its base, not to other numbers around it.
- Model 2 × √49 + 3 and (7 − 3)² + ∛27; evaluate each power or root at the correct point.
- Pause for pupils to calculate 48 ÷ 2³ + √49. Reveal the answer and discuss common errors, including treating a square as multiplication by 2.
examples:
- heading: Evaluate a power before addition
  prompt: Calculate 5 + 4².
  steps:
  - 'The small raised 2 means 4 is squared: 4 × 4 = 16.'
  - Powers have priority over addition, so rewrite as 5 + 16.
  - 'Add: 5 + 16 = 21.'
  answer: '21'
  note: 4² does not mean 4 × 2. Also, the exponent applies to 4 only, not to the entire sum.
- heading: Evaluate a power before division
  prompt: Calculate 72 ÷ 3².
  steps:
  - 'Evaluate the power first: 3² = 3 × 3 = 9.'
  - Rewrite as 72 ÷ 9.
  - 'Divide: 72 ÷ 9 = 8.'
  answer: '8'
  note: Do not divide 72 by 3 first and then square the result. The divisor is 3².
- heading: Evaluate a root before multiplication
  prompt: Calculate 2 × √49 + 3.
  steps:
  - √49 = 7 because 7 × 7 = 49.
  - Rewrite as 2 × 7 + 3.
  - 'Multiply before adding: 2 × 7 = 14.'
  - 'Add: 14 + 3 = 17.'
  answer: '17'
  note: The square root symbol asks for the non-negative square root of 49. The root is evaluated before the outside multiplication.
- heading: Brackets before the outside power
  prompt: Calculate (7 − 3)² + ∛27.
  steps:
  - 'Evaluate the bracket: 7 − 3 = 4.'
  - 'Square the bracket value: 4² = 16.'
  - 'Evaluate the cube root: ∛27 = 3 because 3 × 3 × 3 = 27.'
  - 'Add: 16 + 3 = 19.'
  answer: '19'
  note: A power written after a closing bracket applies to the entire value inside that bracket.
diagnostic:
- prompt: Which operation should be completed first in 6 + 5² × 2?
  options:
  - text: 6 + 5
    correct: false
    feedback: Addition is lower priority than both powers and multiplication.
  - text: 5²
    correct: true
    feedback: Correct. Evaluate the power, then multiply by 2, then add 6.
  - text: 5 × 2
    correct: false
    feedback: The base 5 must be squared before the outside multiplication.
  - text: 2²
    correct: false
    feedback: The small raised 2 is attached to 5, not to the final 2.
- prompt: What is the value of 36 ÷ √9?
  options:
  - text: '4'
    correct: false
    feedback: This divides 36 by 9. Evaluate the square root of 9 first.
  - text: '2'
    correct: false
    feedback: A root applies only to the number under the radical, not to the entire division.
  - text: '12'
    correct: true
    feedback: Correct. √9 = 3, then 36 ÷ 3 = 12.
  - text: '3'
    correct: false
    feedback: Three is the value of the root, but the division still needs to be completed.
- prompt: What is the value of (2 + 3)²?
  options:
  - text: '25'
    correct: true
    feedback: Correct. Evaluate 2 + 3 = 5, then square 5 to obtain 25.
  - text: '11'
    correct: false
    feedback: This is the result of 2 + 3². The exponent applies to the whole bracket.
  - text: '13'
    correct: false
    feedback: Squaring each number separately and adding is not the same as squaring the sum.
  - text: '10'
    correct: false
    feedback: Squaring 5 means 5 × 5, not 5 × 2.
practice:
- heading: Powers before the four operations
  items:
  - prompt: Calculate 6 + 4².
    answer_type: integer
    answer: 22
    solution: |-
      4² = 4 × 4 = 16.
      6 + 16 = 22.
    misconceptions:
    - answer: 14
      feedback: You multiplied 4 by 2 instead of squaring 4.
    - answer: 100
      feedback: Only 4 is squared. Do not add 6 before squaring.
  - prompt: Calculate 3 × 5².
    answer_type: integer
    answer: 75
    solution: |-
      5² = 5 × 5 = 25.
      3 × 25 = 75.
    misconceptions:
    - answer: 30
      feedback: 5² means 5 × 5, not 5 × 2.
    - answer: 225
      feedback: Only 5 is squared, not the entire product 3 × 5.
  - prompt: Calculate 50 − 3³.
    answer_type: integer
    answer: 23
    solution: |-
      3³ = 3 × 3 × 3 = 27.
      50 − 27 = 23.
    misconceptions:
    - answer: 41
      feedback: Cubing 3 means multiplying three copies of 3, not multiplying 3 by 3.
  - prompt: Calculate 96 ÷ 2⁴.
    answer_type: integer
    answer: 6
    solution: |-
      2⁴ = 2 × 2 × 2 × 2 = 16.
      96 ÷ 16 = 6.
    misconceptions:
    - answer: 12
      feedback: 2⁴ means four factors of 2, giving 16, not 2 × 4 = 8.
- heading: Roots before the four operations
  items:
  - prompt: Calculate 7 + √81.
    answer_type: integer
    answer: 16
    solution: |-
      √81 = 9 because 9² = 81.
      7 + 9 = 16.
    misconceptions:
    - answer: 88
      feedback: Do not add 81 directly. Evaluate its square root first.
  - prompt: Calculate 4 × √36.
    answer_type: integer
    answer: 24
    solution: |-
      √36 = 6 because 6² = 36.
      4 × 6 = 24.
    misconceptions:
    - answer: 12
      feedback: The root covers only 36, not 4 × 36.
  - prompt: Calculate 64 ÷ √16.
    answer_type: integer
    answer: 16
    solution: |-
      √16 = 4 because 4² = 16.
      64 ÷ 4 = 16.
    misconceptions:
    - answer: 4
      feedback: You divided by 16 rather than its square root. Evaluate √16 first.
  - prompt: Calculate 20 − ∛125.
    answer_type: integer
    answer: 15
    solution: |-
      ∛125 = 5 because 5 × 5 × 5 = 125.
      20 − 5 = 15.
    misconceptions:
    - answer: 5
      feedback: Five is the cube root; you must still subtract it from 20.
- heading: Combine powers, roots and brackets
  items:
  - prompt: Calculate 8 + 3² × 2.
    answer_type: integer
    answer: 26
    solution: |-
      3² = 9.
      8 + 9 × 2 = 8 + 18 = 26.
    misconceptions:
    - answer: 34
      feedback: After calculating the square, multiply 9 × 2 before adding 8.
    - answer: 20
      feedback: 3² means 3 × 3, not 3 × 2.
  - prompt: Calculate 48 ÷ 2³ + √49.
    answer_type: integer
    answer: 13
    solution: |-
      2³ = 8 and √49 = 7.
      48 ÷ 8 + 7 = 6 + 7 = 13.
    misconceptions:
    - answer: 15
      feedback: 2³ is 2 × 2 × 2 = 8, not 2 × 3 = 6.
  - prompt: Calculate 4 × √(16 + 9).
    answer_type: integer
    answer: 20
    solution: |-
      Calculate the quantity under the root: 16 + 9 = 25.
      √25 = 5.
      4 × 5 = 20.
    misconceptions:
    - answer: 28
      feedback: The square root applies to the entire sum, not to each term separately.
    - answer: 5
      feedback: Five is the square root of 25, but the outside multiplication is still required.
  - prompt: Calculate (7 − 4)³ + √64.
    answer_type: integer
    answer: 35
    solution: |-
      Evaluate the bracket: 7 − 4 = 3.
      3³ = 27 and √64 = 8.
      27 + 8 = 35.
    misconceptions:
    - answer: 17
      feedback: 3³ = 27, not 3 × 3 = 9.
    - answer: 287
      feedback: Do not cube 7 and 4 separately. Cube the difference (7 − 4) instead.
challenge:
  prompt: Place the numbers 2, 3 and 4 into the three blanks, using each number exactly once, to make the equation □² + □ × □³ − √49 = 130 true. Which number must go in each blank?
  answer_type: multi_part
  parts:
  - label: First number (the base being squared)
    answer_type: integer
    answer: 3
  - label: Second number (the multiplier)
    answer_type: integer
    answer: 2
  - label: Third number (the base being cubed)
    answer_type: integer
    answer: 4
  solution: |-
    First note that √49 = 7. The square plus the product must therefore total 137.
    Consider the cubed number. If it is 2, the two possible totals before subtracting 7 are 41 and 40. If it is 3, the two totals are 112 and 70. None equals 137.
    If it is 4, 4³ = 64. Using 3 as the squared number and 2 as the multiplier gives 3² + 2 × 4³ = 9 + 128 = 137. Swapping those two numbers would give 196 instead.
    Check: 3² + 2 × 4³ − √49 = 9 + 128 − 7 = 130. The unique solution is 3, 2, 4.
related:
- kind: Prerequisite
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Recall the relative priority of the four arithmetic operations.
- kind: Prerequisite
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Calculate common square numbers accurately.
- kind: Prerequisite
  title: Square Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
  description: Find the non-negative number whose square is the given value.
- kind: Related skill
  title: Expressions with Brackets
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-brackets
  description: Evaluate grouped expressions before applying an outside power or other operation.
- kind: Related skill
  title: Cubes and Cube Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cubes-and-cube-numbers
  description: Calculate common cube numbers using three equal factors.
- kind: Related skill
  title: Cube Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cube-roots
  description: Find the number whose cube is the given value.
- kind: Next skill
  title: Mixed Multi-Step Calculations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--mixed-multi-step-calculations
  description: Combine all parts of the order of operations in longer numerical expressions.
- kind: Related skill
  title: Using Brackets Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-brackets-powers-and-roots
  description: Enter brackets, powers and roots correctly using a calculator.
- kind: Related skill
  title: Substitution into Expressions with Powers and Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substitution-into-expressions-with-powers-and-brackets
  description: Apply numerical operation priorities when substituting into algebraic expressions.
---

<style>
.pr-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.pr-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.8rem}
.pr-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.pr-square,.pr-layer{display:grid;gap:3px;width:max-content;margin:.65rem 0}
.pr-square{grid-template-columns:repeat(4,19px)}
.pr-layer{grid-template-columns:repeat(2,19px);padding:6px;border:1px solid #9db6c3;border-radius:5px;background:#f7fafb}
.pr-cell{width:19px;height:19px;border:1px solid #85b2a8;background:#dceeea;box-sizing:border-box;border-radius:2px}
.pr-layers{display:flex;gap:8px;align-items:center;margin:.4rem 0}
.pr-eq{font-size:1.18rem;font-weight:750;color:#23445e;line-height:1.85;overflow-wrap:anywhere}
.pr-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.pr-levels{display:grid;gap:.6rem;margin:1rem 0}
.pr-tier{display:flex;flex-wrap:wrap;gap:12px;align-items:center;border:1px solid #d9e4e8;padding:10px 12px;border-radius:10px}
.pr-sign{display:flex;align-items:center;justify-content:center;min-width:87px;min-height:38px;border-radius:6px;background:#dceeea;color:#075d55;font-size:1.18rem;font-weight:750}
.pr-tier:nth-child(2){border:2px solid #087c73;background:#f5fbf9}
.pr-tier:nth-child(2) .pr-sign{background:#087c73;color:white}
.pr-label{flex:1;min-width:155px}
.pr-label strong{display:block}
.pr-focus{background:#dceeea;border-bottom:2px solid #087c73;color:#075d55;padding:1px 3px;border-radius:4px}
.pr-bracket{background:#fff0dd;border-bottom:2px solid #b56b29;color:#805021;padding:1px 3px;border-radius:4px}
</style>
<div class="knowledge-text">
<h3>Recall powers and roots</h3>
<p>The power tells us how many copies of a base are multiplied together. A root reverses the corresponding power.</p>
<div class="pr-model">
<div class="pr-cards">
<div class="pr-card" role="img" aria-label="A four-by-four array of sixteen squares. Four squared is sixteen, and the square root of sixteen is four.">
<strong>Square and square root</strong>
<div class="pr-square"><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span></div>
<div class="pr-eq">4² = 4 × 4 = 16</div>
<div class="pr-eq">√16 = 4</div>
<p class="pr-note">The square root symbol gives the non-negative square root.</p>
</div>
<div class="pr-card" role="img" aria-label="A cube of side two can be represented by two layers, each with two rows and two columns. Eight unit cubes in total. Two cubed is eight, and the cube root of eight is two.">
<strong>Cube and cube root</strong>
<div class="pr-layers"><div class="pr-layer"><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span></div><div class="pr-layer"><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span><span class="pr-cell"></span></div></div>
<div class="pr-eq">2³ = 2 × 2 × 2 = 8</div>
<div class="pr-eq">∛8 = 2</div>
<p class="pr-note">Two layers of 2 × 2 unit cubes make a 2 × 2 × 2 cube.</p>
</div>
</div>
</div>
<h3>The order of operations</h3>
<p>Insert powers and roots into the established priority rules. A grouped expression must be evaluated before applying an operation to that group. Then evaluate powers and roots before the surrounding multiplication, division, addition and subtraction.</p>
<div class="pr-levels">
<div class="pr-tier"><div class="pr-sign">( &nbsp; )</div><div class="pr-label"><strong>Brackets</strong>Evaluate grouped expressions first, applying the usual priorities within each group.</div></div>
<div class="pr-tier"><div class="pr-sign">x² &nbsp; √ &nbsp; ∛</div><div class="pr-label"><strong>Powers and roots</strong>Evaluate the power of its base or the root of the quantity under the radical.</div></div>
<div class="pr-tier"><div class="pr-sign">× &nbsp; ÷</div><div class="pr-label"><strong>Multiplication and division</strong>For a chain, work from left to right.</div></div>
<div class="pr-tier"><div class="pr-sign">+ &nbsp; −</div><div class="pr-label"><strong>Addition and subtraction</strong>For a chain, work from left to right.</div></div>
</div>
<h3>Which quantity is raised to a power or rooted?</h3>
<div class="pr-model">
<div class="pr-cards">
<div class="pr-card"><strong>Power of one number</strong>
<div class="pr-eq">2 + <span class="pr-focus">3²</span></div>
<div class="pr-eq">2 + 9 = 11</div>
<p class="pr-note">The ² applies only to the base 3.</p></div>
<div class="pr-card"><strong>Power of a group</strong>
<div class="pr-eq"><span class="pr-bracket">(2 + 3)</span>²</div>
<div class="pr-eq">5² = 25</div>
<p class="pr-note">The ² applies to the entire bracket value.</p></div>
<div class="pr-card"><strong>Root of a group</strong>
<div class="pr-eq">√<span class="pr-bracket">(9 + 16)</span></div>
<div class="pr-eq">√25 = 5</div>
<p class="pr-note">Evaluate the entire quantity under the radical before taking its root.</p></div>
</div>
</div>
<h3>Keep the other terms unchanged at each step</h3>
<div class="pr-model" role="img" aria-label="Five plus three times two squared minus the square root of nine. First evaluate two squared as four and the square root of nine as three. Multiply three by four, then add five and subtract three to get fourteen.">
<div class="pr-eq">5 + 3 × <span class="pr-focus">2²</span> − <span class="pr-focus">√9</span></div>
<div class="pr-eq">5 + <span class="pr-bracket">3 × 4</span> − 3</div>
<div class="pr-eq">5 + 12 − 3</div>
<div class="pr-eq">17 − 3 = 14</div>
</div>
<div class="warning"><strong>Common mistake:</strong> a power is not a multiplication by the raised number. For example, 6² = 6 × 6 = 36, not 6 × 2 = 12. Likewise, the root symbol is not division by 2 or 3.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall common squares and their square roots, and the priority of the four operations. The questions in this skill use whole-number results and exact roots; more advanced index laws and non-exact roots are covered in later skills.</p></div>
</div>
