---
layout: skill
title: Priority of Operations
skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
objective: Evaluate calculations involving the four operations by multiplying and dividing before adding and subtracting, and working from left to right when operations have equal priority.
hero:
  left: 6 + 4 × 3
  right: '18'
  caption: Multiply first, then add
video_id: ''
video_title: Priority of the four operations
video_plan:
- Show why 3 + 4 × 5 represents three individual objects and four groups of five, giving 23 rather than 35.
- 'Introduce the two priority levels: multiplication and division first, then addition and subtraction.'
- Model 9 + 18 ÷ 3 and 25 − 4 × 5, keeping the other terms unchanged while carrying out the first operation.
- Compare 48 ÷ 6 × 2 and 20 − 8 + 3. Explain why both operation pairs have equal priority and why their chains are evaluated left to right.
- Model a mixed expression with two higher-priority operations, then invite pupils to pause and calculate 30 − 12 ÷ 3 + 2 × 4.
examples:
- heading: Multiply before adding
  prompt: Calculate 7 + 3 × 4.
  steps:
  - Multiplication has priority over addition. Calculate 3 × 4 = 12 first.
  - 'Keep the 7 and the addition sign unchanged: 7 + 12.'
  - 'Now add: 7 + 12 = 19.'
  answer: '19'
  note: Do not add 7 and 3 first. That would change the expression and give 40.
- heading: Divide before subtracting
  prompt: Calculate 30 − 18 ÷ 3.
  steps:
  - Division has priority over subtraction. Calculate 18 ÷ 3 = 6 first.
  - 'Rewrite the expression: 30 − 6.'
  - 'Subtract: 30 − 6 = 24.'
  answer: '24'
  note: Do not work from left to right across operations of different priority.
- heading: Multiplication and division have equal priority
  prompt: Calculate 48 ÷ 6 × 2.
  steps:
  - 'Division and multiplication have equal priority. Begin with the leftmost operation: 48 ÷ 6 = 8.'
  - Rewrite as 8 × 2.
  - 'Multiply: 8 × 2 = 16.'
  answer: '16'
  note: Multiplication does not always come before division. In a chain of these operations, work from left to right.
- heading: Apply both priority levels
  prompt: Calculate 20 − 4 × 3 + 7.
  steps:
  - 'First multiply: 4 × 3 = 12.'
  - Rewrite as 20 − 12 + 7.
  - 'Addition and subtraction have equal priority. Work from left to right: 20 − 12 = 8.'
  - Then 8 + 7 = 15.
  answer: '15'
  note: Addition does not always come before subtraction. Once multiplication and division have been completed, follow the remaining chain from left to right.
diagnostic:
- prompt: Which operation should be performed first in 15 − 3 × 4?
  options:
  - text: 15 − 3
    correct: false
    feedback: Multiplication has a higher priority than subtraction, even when it appears later.
  - text: 3 × 4
    correct: true
    feedback: Correct. Multiply 3 by 4 before subtracting from 15.
  - text: 15 × 4
    correct: false
    feedback: The multiplication sign connects 3 and 4, not 15 and 4.
  - text: The operations can be completed in either order
    correct: false
    feedback: Changing the order here changes the value of the expression.
- prompt: What is the value of 36 ÷ 6 × 3?
  options:
  - text: '2'
    correct: false
    feedback: 'This is the result of multiplying 6 × 3 first. Multiplication and division have equal priority: start on the left.'
  - text: '6'
    correct: false
    feedback: 36 ÷ 6 is the first step, but you still need to multiply by 3.
  - text: '18'
    correct: true
    feedback: Correct. 36 ÷ 6 = 6, then 6 × 3 = 18.
  - text: '108'
    correct: false
    feedback: Multiplying 36 × 3 ignores the division by 6.
- prompt: What is the value of 22 − 9 + 4?
  options:
  - text: '17'
    correct: true
    feedback: 'Correct. Subtract and add from left to right: 22 − 9 = 13, then 13 + 4 = 17.'
  - text: '9'
    correct: false
    feedback: This comes from adding 9 + 4 first. Addition does not have priority over subtraction.
  - text: '13'
    correct: false
    feedback: You have completed the subtraction but not the addition.
  - text: '35'
    correct: false
    feedback: This treats the subtraction as addition.
practice:
- heading: Multiplication and division first
  items:
  - prompt: Calculate 8 + 5 × 3.
    answer_type: integer
    answer: 23
    solution: |-
      5 × 3 = 15.
      8 + 15 = 23.
    misconceptions:
    - answer: 39
      feedback: You added before multiplying. Calculate 5 × 3 first.
  - prompt: Calculate 29 − 4 × 6.
    answer_type: integer
    answer: 5
    solution: |-
      4 × 6 = 24.
      29 − 24 = 5.
    misconceptions:
    - answer: 150
      feedback: You subtracted before multiplying. Calculate 4 × 6 first.
  - prompt: Calculate 20 + 24 ÷ 4.
    answer_type: integer
    answer: 26
    solution: |-
      24 ÷ 4 = 6.
      20 + 6 = 26.
    misconceptions:
    - answer: 11
      feedback: You added before dividing. Calculate 24 ÷ 4 first.
  - prompt: Calculate 50 − 36 ÷ 6.
    answer_type: integer
    answer: 44
    solution: |-
      36 ÷ 6 = 6.
      50 − 6 = 44.
    misconceptions:
    - answer: 14
      feedback: 36 must first be divided by 6; do not subtract 36 directly.
- heading: Operations of equal priority
  items:
  - prompt: Calculate 72 ÷ 9 × 4.
    answer_type: integer
    answer: 32
    solution: |-
      Multiplication and division have equal priority, so work from left to right.
      72 ÷ 9 = 8.
      8 × 4 = 32.
    misconceptions:
    - answer: 2
      feedback: You multiplied 9 × 4 first. Division and multiplication have equal priority, so start on the left.
  - prompt: Calculate 8 × 12 ÷ 4.
    answer_type: integer
    answer: 24
    solution: |-
      8 × 12 = 96.
      96 ÷ 4 = 24.
    misconceptions:
    - answer: 96
      feedback: You have completed the multiplication, but must still divide by 4.
  - prompt: Calculate 30 − 12 + 7.
    answer_type: integer
    answer: 25
    solution: |-
      Addition and subtraction have equal priority, so work from left to right.
      30 − 12 = 18.
      18 + 7 = 25.
    misconceptions:
    - answer: 11
      feedback: You added 12 + 7 before subtracting. Start with the subtraction on the left.
  - prompt: Calculate 96 ÷ 8 ÷ 3.
    answer_type: integer
    answer: 4
    solution: |-
      Each operation is division, so work from left to right.
      96 ÷ 8 = 12.
      12 ÷ 3 = 4.
    misconceptions:
    - answer: 36
      feedback: You divided 8 by 3 first. Start with 96 ÷ 8.
- heading: Combine the priority rules
  items:
  - prompt: Calculate 6 + 7 × 4 − 9.
    answer_type: integer
    answer: 25
    solution: |-
      7 × 4 = 28.
      6 + 28 − 9 = 34 − 9 = 25.
    misconceptions:
    - answer: 43
      feedback: You added 6 + 7 before multiplying. Multiply 7 × 4 first.
  - prompt: Calculate 36 − 24 ÷ 6 + 5 × 3.
    answer_type: integer
    answer: 47
    solution: |-
      24 ÷ 6 = 4 and 5 × 3 = 15.
      36 − 4 + 15 = 32 + 15 = 47.
    misconceptions:
    - answer: 17
      feedback: After division and multiplication, work from left to right. Do not add 4 + 15 before subtracting.
  - prompt: Calculate 56 ÷ 7 × 3 + 6.
    answer_type: integer
    answer: 30
    solution: |-
      56 ÷ 7 = 8.
      8 × 3 = 24.
      24 + 6 = 30.
    misconceptions:
    - answer: 24
      feedback: You have completed the multiplication and division, but still need to add 6.
  - prompt: Calculate 80 − 32 ÷ 4 × 3 + 2.
    answer_type: integer
    answer: 58
    solution: |-
      32 ÷ 4 = 8, then 8 × 3 = 24.
      80 − 24 + 2 = 56 + 2 = 58.
    misconceptions:
    - answer: 54
      feedback: Do not add 24 + 2 before subtracting; addition and subtraction have equal priority.
challenge:
  prompt: Insert the three operation signs +, × and ÷ into the expression 48 □ 12 □ 6 □ 2 = 26. Use each operation exactly once. Find the sign for each blank, without changing the order of the numbers or using brackets.
  answer_type: multi_part
  parts:
  - label: '48 □ 12: first sign'
    answer_type: choice
    answer: ÷
    choices:
    - +
    - ×
    - ÷
  - label: '12 □ 6: second sign'
    answer_type: choice
    answer: ×
    choices:
    - +
    - ×
    - ÷
  - label: '6 □ 2: third sign'
    answer_type: choice
    answer: +
    choices:
    - +
    - ×
    - ÷
  solution: |-
    If the first sign is +, the possible values are 84 and 52. Neither is 26.
    If the first sign is ×, the possible values are 579 and 98. Neither is 26.
    If the first sign is ÷, 48 ÷ 12 + 6 × 2 = 4 + 12 = 16, but 48 ÷ 12 × 6 + 2 = 4 × 6 + 2 = 26.
    Therefore the signs, in order, are ÷, ×, +. This is the only solution using each of the three signs once.
related:
- kind: Prerequisite
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Use efficient strategies for the lower-priority operations.
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Recall products and quotients when simplifying higher-priority operations.
- kind: Next skill
  title: Expressions with Brackets
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-brackets
  description: Learn how brackets change which part of an expression is evaluated first.
- kind: Related skill
  title: Expressions with Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-powers-and-roots
  description: Extend the priority rules to powers and roots.
- kind: Related skill
  title: Mixed Multi-Step Calculations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--mixed-multi-step-calculations
  description: Combine the full set of priority rules in longer calculations.
- kind: Related skill
  title: Substitution into Expressions with Powers and Brackets
  skill_id: skill-algebra--algebraic-notation-and-expressions--substitution--substitution-into-expressions-with-powers-and-brackets
  description: Apply the correct order of operations after substituting numerical values.
---

<style>
.po-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.po-groups{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center;margin:.6rem 0}
.po-free{display:flex;gap:5px;padding:6px 0}
.po-free .po-dot{background:#b56b29}
.po-group{display:flex;gap:4px;padding:7px;border:1px solid #8fb9b0;border-radius:7px;background:#fff}
.po-dot{width:12px;height:12px;display:block;background:#087c73;border-radius:50%}
.po-caption{margin:.5rem 0 0;color:#526877;font-size:.9rem}
.po-eq{font-size:1.2rem;font-weight:750;color:#23445e;line-height:1.8;overflow-wrap:anywhere}
.po-first{background:#dceeea;border-bottom:2px solid #087c73;color:#075d55;padding:1px 3px;border-radius:4px}
.po-second{background:#fff0dd;border-bottom:2px solid #b56b29;color:#805021;padding:1px 3px;border-radius:4px}
.po-levels{display:grid;gap:.6rem;margin:1rem 0}
.po-tier{display:flex;flex-wrap:wrap;align-items:center;gap:.8rem;padding:12px;border:1px solid #d9e4e8;border-radius:10px}
.po-symbols{display:flex;gap:6px;align-items:center;flex-shrink:0}
.po-symbol{display:inline-flex;width:39px;height:39px;border-radius:7px;align-items:center;justify-content:center;background:#dceeea;color:#075d55;font-weight:750;font-size:1.5rem}
.po-tier:last-child .po-symbol{background:#fff0dd;color:#805021}
.po-rule{flex:1;min-width:150px}
.po-rule strong{display:block}
.po-chain{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:.7rem;margin:.8rem 0}
.po-chain > div{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:#fff}
</style>
<div class="knowledge-text">
<h3>Why does the order of operations matter?</h3>
<p>Consider 3 + 4 × 5. The multiplication represents four groups of five objects. Add the three individual objects to that group total.</p>
<div class="po-model" role="img" aria-label="Three individual counters, plus four groups of five counters. Four groups of five make twenty, then add three to get twenty-three.">
<div class="po-groups"><div class="po-free"><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span></div><strong>+</strong><div class="po-group"><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span></div><div class="po-group"><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span></div><div class="po-group"><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span></div><div class="po-group"><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span><span class="po-dot"></span></div></div>
<div class="po-eq">3 + <span class="po-first">4 × 5</span></div>
<div class="po-eq"><span class="po-second">3 + 20</span> = 23</div>
<p class="po-caption"><strong>Multiply first, then add.</strong> There are 23 counters altogether.</p>
</div>
<h3>The priority of the four operations</h3>
<div class="po-levels">
<div class="po-tier"><div class="po-symbols"><span class="po-symbol">×</span><span class="po-symbol">÷</span></div><div class="po-rule"><strong>First: multiplication and division</strong>They have equal priority. For a chain of these operations, work from left to right.</div></div>
<div class="po-tier"><div class="po-symbols"><span class="po-symbol">+</span><span class="po-symbol">−</span></div><div class="po-rule"><strong>Then: addition and subtraction</strong>They have equal priority. Work from left to right through the resulting chain.</div></div>
</div>
<p>These rules apply to expressions containing the four operations alone. Brackets, powers and roots will be introduced in later skills.</p>
<h3>Equal priority means left to right</h3>
<div class="po-chain">
<div><strong>Division before multiplication when it is on the left</strong>
<div class="po-eq"><span class="po-first">24 ÷ 4</span> × 3<br>6 × 3<br>= 18</div>
<p class="po-caption">Do not multiply 4 × 3 first.</p></div>
<div><strong>Subtraction before addition when it is on the left</strong>
<div class="po-eq"><span class="po-second">16 − 5</span> + 2<br>11 + 2<br>= 13</div>
<p class="po-caption">Do not add 5 + 2 first.</p></div>
</div>
<h3>Rewrite after each step</h3>
<p>When an expression contains several operations, simplify the higher-priority parts first. Copy the rest of the expression without changing the order or signs.</p>
<div class="po-model" role="img" aria-label="14 plus 18 divided by 3 minus 2 times 4. First simplify 18 divided by 3 to 6 and 2 times 4 to 8. Then compute 14 plus 6 minus 8, getting 12.">
<div class="po-eq">14 + <span class="po-first">18 ÷ 3</span> − <span class="po-first">2 × 4</span></div>
<div class="po-eq"><span class="po-second">14 + 6</span> − 8</div>
<div class="po-eq"><span class="po-second">20 − 8</span></div>
<div class="po-eq">= 12</div>
<p class="po-caption">The two green underlined parts are evaluated first; the remaining addition and subtraction are evaluated from left to right.</p>
</div>
<div class="warning"><strong>Common mistake:</strong> treating every calculation as left to right, regardless of the operation, gives incorrect answers. Equally, do not treat multiplication as always before division, or addition as always before subtraction.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall your multiplication and division facts, and practise basic addition and subtraction. Fluency with these operations makes it easier to focus on the order.</p></div>
</div>
