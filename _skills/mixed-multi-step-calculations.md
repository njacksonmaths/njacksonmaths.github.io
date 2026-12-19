---
layout: skill
title: Mixed Multi-Step Calculations
skill_id: skill-number--number-sense-and-calculation--order-of-operations--mixed-multi-step-calculations
objective: Evaluate longer numerical expressions involving brackets, powers, roots and the four arithmetic operations, following the operation priorities and recording accurate intermediate working.
hero:
  left: 36 ÷ (2 + 1) + 2³ × √9 − 7
  right: '29'
  caption: Group first, then powers and roots, then the four operations
video_id: ''
video_title: Combining all the operation priorities
video_plan:
- Retrieve the full order of operations, emphasising that multiplication and division share a priority, as do addition and subtraction.
- Model a longer expression with the four operations, rewriting unchanged numbers and signs after each calculation.
- Combine a bracket with a power or root. Evaluate independent higher-priority parts before moving on to lower-priority operations.
- Model an expression with nested brackets, a square and a square root; show how the innermost group is simplified first.
- Show two incorrect solutions and ask pupils to identify the first mistake. Pause for an independent calculation and reveal a step-by-step solution.
examples:
- heading: Apply the four operations in the correct order
  prompt: Calculate 45 − 24 ÷ 6 × 3 + 7.
  steps:
  - 'In the multiplication/division chain, work from left to right: 24 ÷ 6 = 4.'
  - Rewrite as 45 − 4 × 3 + 7. Now 4 × 3 = 12.
  - 'The expression becomes 45 − 12 + 7. Work from left to right: 45 − 12 = 33, then 33 + 7 = 40.'
  answer: '40'
  note: Do not read the four operations as four different priority levels. Division and multiplication share one level; subtraction and addition share another.
- heading: Simplify independent powers and roots
  prompt: Calculate 34 − 3² × 2 + 48 ÷ √16.
  steps:
  - 'Evaluate the power and the root: 3² = 9 and √16 = 4.'
  - Rewrite as 34 − 9 × 2 + 48 ÷ 4.
  - 'Evaluate multiplication and division: 9 × 2 = 18 and 48 ÷ 4 = 12.'
  - The expression becomes 34 − 18 + 12 = 16 + 12 = 28.
  answer: '28'
  note: When higher-priority parts are separate, they can be evaluated independently. Keep the signs between them unchanged.
- heading: Combine brackets with powers and roots
  prompt: Calculate (6 + 2)² ÷ 4 + √49.
  steps:
  - 'Complete the bracket: 6 + 2 = 8.'
  - 'Evaluate the power and root: 8² = 64 and √49 = 7.'
  - Rewrite as 64 ÷ 4 + 7. Division comes before addition.
  - 64 ÷ 4 = 16, then 16 + 7 = 23.
  answer: '23'
  note: The power applies to the entire bracket value, not just to the last number inside the bracket.
- heading: Evaluate nested and grouped expressions
  prompt: Calculate ((14 − 6) ÷ 2)² + √(25 + 11) × 3 − 5.
  steps:
  - 'Start with the inner bracket: 14 − 6 = 8. Also, the quantity under the root is 25 + 11 = 36.'
  - The first group is now (8 ÷ 2)² = 4². Rewrite as 4² + √36 × 3 − 5.
  - 'Evaluate the power and root: 16 + 6 × 3 − 5.'
  - 'Multiply: 6 × 3 = 18, giving 16 + 18 − 5.'
  - 'Add and subtract from left to right: 34 − 5 = 29.'
  answer: '29'
  note: Finish each grouped expression before applying an operation to it. In longer expressions, rewrite every remaining sign and term so that none are lost.
diagnostic:
- prompt: The expression 24 ÷ 4 × 3 + 2² has been simplified to 24 ÷ 4 × 3 + 4. What is the next operation in the multiplication/division chain?
  options:
  - text: 4 × 3
    correct: false
    feedback: This works from the right of the chain. Division and multiplication share priority.
  - text: 24 ÷ 4
    correct: true
    feedback: Correct. From left to right, division comes first in this chain.
  - text: 3 + 4
    correct: false
    feedback: Addition is lower priority than the multiplication/division chain.
  - text: 24 ÷ 3
    correct: false
    feedback: The 24 is divided by 4, not by 3.
- prompt: Which is the correct first simplification of 5 × (8 + 3²) − √25?
  options:
  - text: 5 × (8 + 6) − 5
    correct: false
    feedback: 3² is 9, not 3 × 2 = 6.
  - text: 5 × 8 + 9 − 5
    correct: false
    feedback: The brackets have not been evaluated; 5 multiplies the entire grouped expression.
  - text: 5 × (8 + 9) − 5
    correct: true
    feedback: Correct. The square inside the bracket is evaluated before adding, and √25 becomes 5.
  - text: 5 × (11²) − 5
    correct: false
    feedback: The exponent applies only to 3, not to 8 + 3.
- prompt: A pupil has reached 42 − 16 + 9 after evaluating all higher-priority operations. What should they do next?
  options:
  - text: Calculate 42 − 16, then add 9
    correct: true
    feedback: Correct. Addition and subtraction have equal priority and are evaluated from left to right.
  - text: Calculate 16 + 9, then subtract from 42
    correct: false
    feedback: This changes the meaning of the expression. The addition is not in brackets.
  - text: Calculate 42 + 9, then add 16
    correct: false
    feedback: The −16 term must remain a subtraction.
  - text: Stop at 42 − 16
    correct: false
    feedback: The final addition still needs to be completed.
practice:
- heading: Combine the four operations and brackets
  items:
  - prompt: Calculate 35 − 6 × 4 + 18 ÷ 3.
    answer_type: integer
    answer: 17
    solution: |-
      6 × 4 = 24 and 18 ÷ 3 = 6.
      35 − 24 + 6 = 11 + 6 = 17.
    misconceptions:
    - answer: 5
      feedback: After multiplication and division, work from left to right. Do not subtract the sum of 24 and 6.
  - prompt: Calculate 48 ÷ 6 × 3 − 5 + 4.
    answer_type: integer
    answer: 23
    solution: |-
      48 ÷ 6 = 8, then 8 × 3 = 24.
      24 − 5 + 4 = 19 + 4 = 23.
    misconceptions:
    - answer: 15
      feedback: After multiplication and division, subtract 5 before adding 4.
  - prompt: Calculate 3 × (18 − 5 × 2) + 7.
    answer_type: integer
    answer: 31
    solution: |-
      Inside the bracket, 5 × 2 = 10.
      18 − 10 = 8.
      3 × 8 + 7 = 24 + 7 = 31.
    misconceptions:
    - answer: 85
      feedback: The usual priorities still apply inside brackets. Calculate 5 × 2 before subtracting.
  - prompt: Calculate (30 − 6) ÷ (5 + 3) + 12.
    answer_type: integer
    answer: 15
    solution: |-
      Evaluate the two brackets: 30 − 6 = 24 and 5 + 3 = 8.
      24 ÷ 8 + 12 = 3 + 12 = 15.
    misconceptions:
    - answer: 3
      feedback: Three is the quotient, but the final addition of 12 must still be completed.
- heading: Combine powers, roots and the four operations
  items:
  - prompt: Calculate 6² ÷ 9 + 4 × √25 − 3.
    answer_type: integer
    answer: 21
    solution: |-
      6² = 36 and √25 = 5.
      36 ÷ 9 + 4 × 5 − 3 = 4 + 20 − 3.
      4 + 20 − 3 = 24 − 3 = 21.
    misconceptions:
    - answer: 24
      feedback: You have evaluated the power, root, multiplication, division and addition. The final subtraction is still required.
  - prompt: Calculate 50 − 2³ × 4 + √81.
    answer_type: integer
    answer: 27
    solution: |-
      2³ = 8 and √81 = 9.
      50 − 8 × 4 + 9 = 50 − 32 + 9.
      50 − 32 + 9 = 18 + 9 = 27.
    misconceptions:
    - answer: 9
      feedback: Once the higher-priority operations are complete, subtract 32 before adding 9.
    - answer: 35
      feedback: 2³ means 2 × 2 × 2, not 2 × 3.
  - prompt: Calculate (7 − 3)² + 42 ÷ √49.
    answer_type: integer
    answer: 22
    solution: |-
      7 − 3 = 4.
      4² = 16 and √49 = 7.
      16 + 42 ÷ 7 = 16 + 6 = 22.
    misconceptions:
    - answer: 14
      feedback: 'After evaluating 7 − 3, square 4: 4² = 16, not 4 × 2 = 8.'
  - prompt: Calculate 64 ÷ 2³ × 3 + ∛27.
    answer_type: integer
    answer: 27
    solution: |-
      2³ = 8 and ∛27 = 3.
      64 ÷ 8 × 3 + 3 = 8 × 3 + 3.
      24 + 3 = 27.
    misconceptions:
    - answer: 11
      feedback: You divided and added the cube root but missed the multiplication by 3.
- heading: Longer and nested expressions
  items:
  - prompt: Calculate 5 × (3² + √16) − 2³.
    answer_type: integer
    answer: 57
    solution: |-
      Inside the bracket, 3² = 9 and √16 = 4.
      5 × (9 + 4) − 8 = 5 × 13 − 8.
      5 × 13 = 65, then 65 − 8 = 57.
    misconceptions:
    - answer: 41
      feedback: The 5 multiplies the entire bracket, not only 3². Evaluate the bracket first.
  - prompt: Calculate 100 ÷ (2 × (6 − 1)) + 3² − √36.
    answer_type: integer
    answer: 13
    solution: |-
      Innermost bracket: 6 − 1 = 5.
      Outer bracket: 2 × 5 = 10.
      100 ÷ 10 + 9 − 6 = 10 + 9 − 6.
      19 − 6 = 13.
    misconceptions:
    - answer: 253
      feedback: The entire outer bracket is the divisor. Calculate 2 × 5 before dividing.
  - prompt: Calculate (8 + 4)² ÷ (√81 − 3) + ∛64.
    answer_type: integer
    answer: 28
    solution: |-
      Evaluate brackets: 8 + 4 = 12 and √81 − 3 = 9 − 3 = 6.
      Evaluate the square and cube root: 12² = 144 and ∛64 = 4.
      144 ÷ 6 + 4 = 24 + 4 = 28.
    misconceptions:
    - answer: 8
      feedback: The bracket value 12 must be squared, not multiplied by 2.
    - answer: 24
      feedback: Twenty-four is the quotient, but the cube root of 64 must still be added.
  - prompt: Calculate 72 ÷ √(25 + 11) + 2³ × (9 − 5) − 7.
    answer_type: integer
    answer: 37
    solution: |-
      Evaluate the grouped quantities: 25 + 11 = 36 and 9 − 5 = 4.
      √36 = 6 and 2³ = 8.
      72 ÷ 6 + 8 × 4 − 7 = 12 + 32 − 7.
      44 − 7 = 37.
    misconceptions:
    - answer: 44
      feedback: You have added 12 + 32, but still need to subtract 7.
    - answer: 29
      feedback: 2³ = 8, not 2 × 3 = 6.
challenge:
  prompt: Two pupils are evaluating 144 ÷ (2 + 2) × 3² − √16 + 7. Both correctly simplify it to 144 ÷ 4 × 9 − 4 + 7. Aisha then writes this as 144 ÷ 36 − 4 + 7. Ben correctly reaches 324 − 4 + 7, but then writes 324 − 11. Identify each pupil’s first error and calculate the correct final value.
  answer_type: multi_part
  parts:
  - label: Aisha’s error
    answer_type: choice
    answer: She multiplied before the division to its left.
    choices:
    - She multiplied before the division to its left.
    - She evaluated the power incorrectly.
    - She evaluated the square root incorrectly.
    - Her calculation is correct.
  - label: Ben’s error
    answer_type: choice
    answer: He added before the subtraction to its left.
    choices:
    - He should have squared 324.
    - He added before the subtraction to its left.
    - He evaluated the original bracket incorrectly.
    - His calculation is correct.
  - label: Correct final value
    answer_type: integer
    answer: 327
  solution: |-
    The shared first step is correct: (2 + 2) = 4, 3² = 9 and √16 = 4.
    Aisha’s first error is calculating 4 × 9 before 144 ÷ 4. Multiplication and division have equal priority. The new expression must be 36 × 9 − 4 + 7, then 324 − 4 + 7.
    Ben’s first error is combining 4 + 7 before subtracting. Addition and subtraction also have equal priority. From 324 − 4 + 7, subtract 4 to obtain 320 and then add 7.
    The correct final value is 327.
related:
- kind: Prerequisite
  title: Expressions with Brackets
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-brackets
  description: Evaluate grouped and nested expressions first.
- kind: Prerequisite
  title: Expressions with Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-powers-and-roots
  description: Evaluate powers and roots at the appropriate stage.
- kind: Related skill
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Use left-to-right evaluation when operations share a priority.
- kind: Related skill
  title: Estimating Multi-Step Calculations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--estimating-multi-step-calculations
  description: Estimate longer calculations by approximating intermediate quantities.
- kind: Related skill
  title: Using Brackets Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-brackets-powers-and-roots
  description: Enter combined operations on a calculator accurately.
- kind: Next skill
  title: Ordering Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--ordering-directed-numbers
  description: Move on to comparing positive and negative numbers relative to zero.
---

<style>
.mm-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.mm-ladder{display:grid;gap:.55rem;margin:1rem 0}
.mm-rung{display:flex;flex-wrap:wrap;gap:12px;align-items:center;border:1px solid #d9e4e8;border-radius:10px;padding:10px 12px}
.mm-sign{min-width:94px;min-height:38px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;background:#dceeea;color:#075d55;font-size:1.12rem;font-weight:750}
.mm-rung:nth-child(1) .mm-sign{background:#fff0dd;color:#805021}
.mm-rung:nth-child(4) .mm-sign{background:#e8edf6;color:#2c476c}
.mm-rule{flex:1;min-width:155px}
.mm-rule strong{display:block}
.mm-work{display:grid;gap:0;margin:.6rem 0}
.mm-line{display:flex;flex-wrap:wrap;align-items:center;gap:.7rem;padding:10px 0;border-top:1px solid #d9e4e8}
.mm-line:first-child{border-top:none}
.mm-equation{font-size:1.18rem;line-height:1.7;font-weight:750;color:#23445e;flex:1;min-width:210px;overflow-wrap:anywhere}
.mm-action{font-size:.84rem;color:#526877;max-width:100%;flex:0 1 180px}
.mm-focus{background:#dceeea;border-bottom:2px solid #087c73;color:#075d55;padding:1px 3px;border-radius:4px;white-space:nowrap}
.mm-group{background:#fff0dd;border-bottom:2px solid #b56b29;color:#805021;padding:1px 3px;border-radius:4px;white-space:nowrap}
.mm-result{font-size:1.4rem;font-weight:750;color:#075d55;margin-top:.5rem}
.mm-compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.7rem}
.mm-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:#fff}
.mm-note{margin:.4rem 0 0;color:#526877;font-size:.9rem}
</style>
<div class="knowledge-text">
<h3>Recall the entire order of operations</h3>
<p>A longer numerical expression uses the same rules as a shorter one. Identify the grouped and higher-priority parts, simplify them, then complete the remaining operations.</p>
<div class="mm-ladder">
<div class="mm-rung"><span class="mm-sign">( &nbsp; )</span><div class="mm-rule"><strong>Brackets first</strong>Work inside grouped expressions. Evaluate any innermost brackets first, using the usual priorities within them.</div></div>
<div class="mm-rung"><span class="mm-sign">x² &nbsp; √ &nbsp; ∛</span><div class="mm-rule"><strong>Powers and roots</strong>Evaluate the power of its base and the root of the quantity under the radical.</div></div>
<div class="mm-rung"><span class="mm-sign">× &nbsp; ÷</span><div class="mm-rule"><strong>Multiplication and division</strong>These share one priority. Follow a chain from left to right.</div></div>
<div class="mm-rung"><span class="mm-sign">+ &nbsp; −</span><div class="mm-rule"><strong>Addition and subtraction</strong>These also share one priority. Follow a chain from left to right.</div></div>
</div>
<h3>Rewrite the expression at each stage</h3>
<p>Keep the unchanged parts of the expression visible. The underlined parts in this example are the operations to simplify next.</p>
<div class="mm-model" role="img" aria-label="Starting with 36 divided by the bracket 2 plus 1, plus 2 cubed times the square root of 9, minus 7. First calculate 2 plus 1 to get 3. Then cube 2 to get 8 and take square root of 9 to get 3. Evaluate 36 divided by 3 to get 12 and 8 times 3 to get 24. Add 12 and 24, then subtract 7 to obtain 29.">
<div class="mm-work">
<div class="mm-line"><div class="mm-equation">36 ÷ <span class="mm-group">(2 + 1)</span> + 2³ × √9 − 7</div><div class="mm-action">Evaluate the bracket.</div></div>
<div class="mm-line"><div class="mm-equation">36 ÷ 3 + <span class="mm-focus">2³</span> × <span class="mm-focus">√9</span> − 7</div><div class="mm-action">Evaluate the power and root.</div></div>
<div class="mm-line"><div class="mm-equation"><span class="mm-focus">36 ÷ 3</span> + <span class="mm-focus">8 × 3</span> − 7</div><div class="mm-action">Evaluate the higher-priority chains.</div></div>
<div class="mm-line"><div class="mm-equation"><span class="mm-focus">12 + 24</span> − 7</div><div class="mm-action">Add from the left.</div></div>
<div class="mm-line"><div class="mm-equation"><span class="mm-focus">36 − 7</span></div><div class="mm-action">Subtract.</div></div>
</div><div class="mm-result">= 29</div>
</div>
<h3>Recognise independent operations and chains</h3>
<div class="mm-compare">
<div class="mm-card"><strong>Separate parts</strong><div class="mm-equation"><span class="mm-focus">7 × 3</span> + <span class="mm-focus">20 ÷ 5</span></div><div class="mm-equation">21 + 4 = 25</div><p class="mm-note">The two higher-priority operations are independent. Either can be evaluated first.</p></div>
<div class="mm-card"><strong>One connected chain</strong><div class="mm-equation"><span class="mm-focus">48 ÷ 8</span> × 2 + 5</div><div class="mm-equation">6 × 2 + 5 = 17</div><p class="mm-note">Division and multiplication form one chain. Begin with division because it is leftmost.</p></div>
</div>
<div class="tip"><strong>Check your working:</strong> before moving to a lower-priority operation, make sure all relevant higher-priority parts have been simplified. Check that the signs and untouched terms have been copied correctly. Recalculate any doubtful step.</div>
<div class="warning"><strong>Common mistake:</strong> using the mnemonic as six separate instructions, so that every multiplication is done before any division, or every addition before any subtraction. Treat each pair as having the same priority.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall bracket grouping, common powers and exact roots, and the operation priorities. The questions in this episode deliberately use whole-number results so that the focus is on choosing and applying the correct order.</p></div>
</div>
