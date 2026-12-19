---
layout: skill
title: Expressions with Brackets
skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-brackets
objective: Evaluate expressions by calculating inside brackets first, applying the usual operation priorities within each bracket, then completing the remaining calculations.
hero:
  left: 4 × (3 + 5)
  right: '32'
  caption: Evaluate the grouped expression first
video_id: ''
video_title: Using brackets in numerical expressions
video_plan:
- Retrieve the priority of the four operations. Compare 4 × (3 + 2) with 4 × 3 + 2 using groups of counters.
- Model simple grouped expressions such as (23 − 5) ÷ 3 and 48 ÷ (10 − 4), replacing the bracket with its value before proceeding.
- 'Demonstrate a bracket containing more than one operation: 7 × (12 − 2 × 4). Explain that the normal priorities still apply inside brackets.'
- Evaluate two separate brackets in (9 + 7) × (12 − 8), then show how to work from the innermost bracket outwards in a nested expression.
- Pause for pupils to calculate 72 ÷ (2 × (3 + 1)). Reveal the steps and explain the effect of the brackets.
examples:
- heading: Brackets change the order
  prompt: Calculate 4 × (3 + 5).
  steps:
  - 'Evaluate the expression in the brackets first: 3 + 5 = 8.'
  - 'Replace the whole bracket with its value: 4 × 8.'
  - 'Multiply: 4 × 8 = 32.'
  answer: '32'
  note: Without brackets, 4 × 3 + 5 would be 17. Brackets change the grouping.
- heading: Divide by the value of a bracket
  prompt: Calculate 48 ÷ (10 − 4).
  steps:
  - 'Calculate inside the brackets: 10 − 4 = 6.'
  - 'Replace (10 − 4) with 6: 48 ÷ 6.'
  - 'Divide: 48 ÷ 6 = 8.'
  answer: '8'
  note: The entire bracket is the divisor, not just the first number inside it.
- heading: Use the usual priorities inside brackets
  prompt: Calculate 7 × (12 − 2 × 4).
  steps:
  - 'Start inside the brackets. Multiplication still has priority over subtraction: 2 × 4 = 8.'
  - 'Rewrite: 7 × (12 − 8).'
  - 'Finish evaluating the bracket: 12 − 8 = 4.'
  - 'Multiply: 7 × 4 = 28.'
  answer: '28'
  note: Brackets take priority as a group; operations inside them must still be evaluated in the correct order.
- heading: Evaluate nested brackets
  prompt: Calculate (18 − (3 + 2)) × 4.
  steps:
  - 'The inner bracket (3 + 2) is evaluated first: 3 + 2 = 5.'
  - 'Rewrite the outer bracket: (18 − 5) × 4.'
  - 'Evaluate the outer bracket: 18 − 5 = 13.'
  - 'Multiply: 13 × 4 = 52.'
  answer: '52'
  note: Work from the innermost brackets outwards, completing each group before using its value.
diagnostic:
- prompt: Which calculation should be completed first in 6 × (5 + 2)?
  options:
  - text: 6 × 5
    correct: false
    feedback: Multiplication is outside the brackets. Evaluate the group first.
  - text: 5 + 2
    correct: true
    feedback: Correct. The brackets make 5 + 2 a single grouped expression.
  - text: 6 + 2
    correct: false
    feedback: These two numbers are not the operands of the addition.
  - text: All operations must be completed at once
    correct: false
    feedback: Evaluate the bracket first, then multiply.
- prompt: What is the value of 12 − (3 + 4)?
  options:
  - text: '13'
    correct: false
    feedback: This is the value of 12 − 3 + 4. The brackets mean you must subtract the entire sum.
  - text: '9'
    correct: false
    feedback: This subtracts only 3. The bracket has value 3 + 4 = 7.
  - text: '5'
    correct: true
    feedback: Correct. 3 + 4 = 7, then 12 − 7 = 5.
  - text: '7'
    correct: false
    feedback: Seven is the value inside the brackets, but the subtraction still needs to be completed.
- prompt: Which calculation should be completed first in 2 × (15 − 3 × 4)?
  options:
  - text: 3 × 4
    correct: true
    feedback: Correct. Work inside the bracket first, where multiplication has priority over subtraction.
  - text: 15 − 3
    correct: false
    feedback: The usual operation priorities still apply inside brackets.
  - text: 2 × 15
    correct: false
    feedback: The 2 multiplies the entire bracket, not just the 15.
  - text: 2 × 4
    correct: false
    feedback: These numbers are not joined by a single multiplication in the expression.
practice:
- heading: Evaluate a single bracket
  items:
  - prompt: Calculate 6 × (7 + 3).
    answer_type: integer
    answer: 60
    solution: |-
      7 + 3 = 10.
      6 × 10 = 60.
    misconceptions:
    - answer: 45
      feedback: You multiplied 6 × 7 before adding. Evaluate 7 + 3 first.
    - answer: 10
      feedback: You evaluated the bracket correctly, but still need to multiply by 6.
  - prompt: Calculate (23 − 5) ÷ 3.
    answer_type: integer
    answer: 6
    solution: |-
      23 − 5 = 18.
      18 ÷ 3 = 6.
    misconceptions:
    - answer: 18
      feedback: You calculated inside the bracket, but must still divide by 3.
  - prompt: Calculate 45 ÷ (4 + 5).
    answer_type: integer
    answer: 5
    solution: |-
      4 + 5 = 9.
      45 ÷ 9 = 5.
    misconceptions:
    - answer: 9
      feedback: Nine is the value of the bracket, not the final answer. Divide 45 by 9.
  - prompt: Calculate 27 − (8 + 6).
    answer_type: integer
    answer: 13
    solution: |-
      8 + 6 = 14.
      27 − 14 = 13.
    misconceptions:
    - answer: 25
      feedback: You treated the expression as 27 − 8 + 6. Subtract the whole bracket value of 14 instead.
- heading: Apply priorities inside brackets and evaluate two brackets
  items:
  - prompt: Calculate (4 + 3 × 5) × 2.
    answer_type: integer
    answer: 38
    solution: |-
      Inside the bracket, 3 × 5 = 15 first.
      (4 + 15) × 2 = 19 × 2 = 38.
    misconceptions:
    - answer: 70
      feedback: You added 4 + 3 before multiplying by 5. Multiplication still has priority inside brackets.
    - answer: 19
      feedback: You evaluated the bracket correctly. Now multiply its value by 2.
  - prompt: Calculate 60 ÷ (18 − 3 × 4).
    answer_type: integer
    answer: 10
    solution: |-
      Inside the bracket, 3 × 4 = 12.
      18 − 12 = 6.
      60 ÷ 6 = 10.
    misconceptions:
    - answer: 1
      feedback: You subtracted before multiplying inside the bracket. Calculate 3 × 4 first.
  - prompt: Calculate (9 + 7) × (12 − 8).
    answer_type: integer
    answer: 64
    solution: |-
      Evaluate each bracket: 9 + 7 = 16 and 12 − 8 = 4.
      16 × 4 = 64.
    misconceptions:
    - answer: 16
      feedback: Sixteen is only the value of the first bracket.
    - answer: 4
      feedback: Four is only the value of the second bracket.
  - prompt: Calculate (30 − 6) ÷ (2 + 4).
    answer_type: integer
    answer: 4
    solution: |-
      Evaluate each bracket: 30 − 6 = 24 and 2 + 4 = 6.
      24 ÷ 6 = 4.
    misconceptions:
    - answer: 16
      feedback: You divided 24 by 2 and then added 4. The entire second bracket is the divisor.
- heading: Nested brackets and longer calculations
  items:
  - prompt: Calculate 5 × (18 − (4 + 8)).
    answer_type: integer
    answer: 30
    solution: |-
      Innermost bracket: 4 + 8 = 12.
      Outer bracket: 18 − 12 = 6.
      5 × 6 = 30.
    misconceptions:
    - answer: 110
      feedback: You treated 18 − (4 + 8) as 18 − 4 + 8. Evaluate the inner bracket first.
  - prompt: Calculate 72 ÷ (2 × (3 + 1)).
    answer_type: integer
    answer: 9
    solution: |-
      Innermost bracket: 3 + 1 = 4.
      Outer bracket: 2 × 4 = 8.
      72 ÷ 8 = 9.
    misconceptions:
    - answer: 144
      feedback: The full outer bracket is the divisor. Divide 72 by 8 rather than applying an outside multiplication.
    - answer: 8
      feedback: Eight is the value of the outer bracket, but you still need to divide 72 by 8.
  - prompt: Calculate (36 ÷ (3 + 3)) + 2 × (8 − 5).
    answer_type: integer
    answer: 12
    solution: |-
      Evaluate inner and separate brackets: 3 + 3 = 6 and 8 − 5 = 3.
      (36 ÷ 6) + 2 × 3 = 6 + 2 × 3.
      Multiply first: 2 × 3 = 6.
      6 + 6 = 12.
    misconceptions:
    - answer: 24
      feedback: After evaluating brackets, multiply 2 × 3 before adding to 6.
  - prompt: Calculate 50 − (3 × (10 − 4) + 7).
    answer_type: integer
    answer: 25
    solution: |-
      Innermost bracket: 10 − 4 = 6.
      Inside the outer bracket, first multiply: 3 × 6 = 18.
      Then add: 18 + 7 = 25.
      50 − 25 = 25.
    misconceptions:
    - answer: 39
      feedback: You subtracted 18 but added 7. Both 18 and 7 are inside the bracket being subtracted.
challenge:
  prompt: Start with 24 ÷ 6 + 2 × 3. Add exactly one pair of brackets without changing the order of any numbers or operation signs. Select the bracket placement that gives each target value.
  answer_type: multi_part
  parts:
  - label: 'Target value: 9'
    answer_type: choice
    answer: 24 ÷ (6 + 2) × 3
    choices: &id001
    - 24 ÷ 6 + (2 × 3)
    - (24 ÷ 6 + 2) × 3
    - 24 ÷ (6 + 2 × 3)
    - 24 ÷ (6 + 2) × 3
    - (24 ÷ 6) + 2 × 3
  - label: 'Target value: 18'
    answer_type: choice
    answer: (24 ÷ 6 + 2) × 3
    choices: *id001
  - label: 'Target value: 2'
    answer_type: choice
    answer: 24 ÷ (6 + 2 × 3)
    choices: *id001
  solution: |-
    To obtain 9: 24 ÷ (6 + 2) × 3 = 24 ÷ 8 × 3 = 3 × 3 = 9.
    To obtain 18: (24 ÷ 6 + 2) × 3 = (4 + 2) × 3 = 6 × 3 = 18.
    To obtain 2: 24 ÷ (6 + 2 × 3) = 24 ÷ (6 + 6) = 24 ÷ 12 = 2.
    Compare the other choices: 24 ÷ 6 + (2 × 3) and (24 ÷ 6) + 2 × 3 both give 10, the same value as the original expression. Not every pair of brackets changes the result.
related:
- kind: Prerequisite
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Apply multiplication and division before addition and subtraction, working left to right for equal priorities.
- kind: Next skill
  title: Expressions with Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-powers-and-roots
  description: Extend numerical operation priorities to powers and roots.
- kind: Related skill
  title: Mixed Multi-Step Calculations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--mixed-multi-step-calculations
  description: Combine brackets, powers, roots and the four operations.
- kind: Related skill
  title: Using Brackets Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-brackets-powers-and-roots
  description: Enter grouped calculations accurately on a calculator.
- kind: Related skill
  title: Substitution into Expressions with Powers and Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substitution-into-expressions-with-powers-and-brackets
  description: Use bracket priority when substituting numbers into algebraic expressions.
---

<style>
.eb-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.eb-compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:.8rem}
.eb-panel{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.eb-groups{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;margin:.65rem 0}
.eb-group{display:flex;gap:4px;padding:7px;border:1px solid #8fb9b0;border-radius:7px;background:#fff}
.eb-free{display:flex;gap:4px;padding:7px}
.eb-dot{width:11px;height:11px;display:block;background:#087c73;border-radius:50%}
.eb-orange{background:#b56b29}
.eb-eq{font-size:1.14rem;font-weight:750;color:#23445e;line-height:1.85;overflow-wrap:anywhere}
.eb-focus{background:#dceeea;border-bottom:2px solid #087c73;color:#075d55;padding:1px 3px;border-radius:4px}
.eb-inner{background:#fff0dd;border-bottom:2px solid #b56b29;color:#805021;padding:1px 3px;border-radius:4px}
.eb-note{margin:.4rem 0 0;color:#526877;font-size:.9rem}
.eb-rules{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.7rem;margin:1rem 0}
.eb-rule{border:1px solid #d9e4e8;border-radius:10px;padding:12px}
.eb-rule strong{display:block;color:#075d55;margin-bottom:.45rem}
</style>
<div class="knowledge-text">
<h3>Brackets make a group</h3>
<p>Brackets tell you to evaluate everything inside them as a single grouped expression before completing operations that use its value. Compare these two expressions.</p>
<div class="eb-model">
<div class="eb-compare">
<div class="eb-panel" role="img" aria-label="Four groups each contain three green counters and two orange counters. There are twenty counters in total.">
<div class="eb-eq">4 × <span class="eb-focus">(3 + 2)</span></div>
<div class="eb-groups"><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot eb-orange"></span><span class="eb-dot eb-orange"></span></div><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot eb-orange"></span><span class="eb-dot eb-orange"></span></div><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot eb-orange"></span><span class="eb-dot eb-orange"></span></div><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot eb-orange"></span><span class="eb-dot eb-orange"></span></div></div>
<p class="eb-note">Each of the four groups contains 3 + 2 = 5 counters.</p>
<div class="eb-eq">4 × 5 = 20</div>
</div>
<div class="eb-panel" role="img" aria-label="Four groups each contain three green counters, plus two separate orange counters outside the groups. Fourteen counters in total.">
<div class="eb-eq"><span class="eb-focus">4 × 3</span> + 2</div>
<div class="eb-groups"><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span></div><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span></div><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span></div><div class="eb-group"><span class="eb-dot"></span><span class="eb-dot"></span><span class="eb-dot"></span></div><strong>+</strong><div class="eb-free"><span class="eb-dot eb-orange"></span><span class="eb-dot eb-orange"></span></div></div>
<p class="eb-note">Multiply 4 × 3 first, then add the two separate counters.</p>
<div class="eb-eq">12 + 2 = 14</div>
</div>
</div>
<p class="eb-note">The brackets change which numbers are part of the repeated group.</p>
</div>
<h3>Rules for evaluating brackets</h3>
<div class="eb-rules">
<div class="eb-rule"><strong>Grouped expression first</strong>Complete the bracket and substitute its value before operating on it.</div>
<div class="eb-rule"><strong>Usual priorities inside</strong>Within the bracket, multiply and divide before adding and subtracting.</div>
<div class="eb-rule"><strong>Nested brackets</strong>Evaluate the innermost bracket before the surrounding bracket.</div>
</div>
<p>When two brackets are separate, evaluate both of them before performing the operation between them. You can evaluate either of the independent brackets first.</p>
<div class="eb-model" role="img" aria-label="The product of two grouped expressions, nine plus three and eight minus six. Evaluate the two brackets to obtain twelve times two, giving twenty-four.">
<div class="eb-eq"><span class="eb-focus">(9 + 3)</span> × <span class="eb-focus">(8 − 6)</span></div>
<div class="eb-eq">12 × 2 = 24</div>
</div>
<h3>Work from the inside out</h3>
<p>When brackets are nested, complete the smallest group first. Keep the rest of the expression unchanged at each step.</p>
<div class="eb-model" role="img" aria-label="Six times the quantity ten minus the inner sum of two and three. First calculate two plus three to get five. The outer bracket is then ten minus five, which is five. Six times five is thirty.">
<div class="eb-eq">6 × (10 − <span class="eb-inner">(2 + 3)</span>)</div>
<div class="eb-eq">6 × <span class="eb-focus">(10 − 5)</span></div>
<div class="eb-eq">6 × 5 = 30</div>
<p class="eb-note">Inner bracket first, outer bracket next, then multiply.</p>
</div>
<div class="warning"><strong>Common mistake:</strong> removing brackets before you have evaluated their contents. For example, 15 − (4 + 3) = 15 − 7 = 8, not 15 − 4 + 3 = 14.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the usual operation priorities: multiplication and division first, then addition and subtraction. Within a chain of operations at the same priority, work from left to right. These rules also apply inside each bracket.</p></div>
</div>
