---
layout: skill
title: Short and Long Division
skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-division
objective: Divide whole numbers using written short and long division, regrouping remainders into the next column, inserting quotient zeros where required and recording any final remainder.
hero:
  left: 936 ÷ 24
  right: '39'
  caption: Divide, multiply, subtract, bring down
video_id: ''
video_title: Short and long division of whole numbers
video_plan:
- Retrieve multiplication facts and place value; introduce dividend, divisor, quotient and remainder.
- Model short division using 648 ÷ 3. Show how a remainder from one place is regrouped into the next place.
- Use 8,256 ÷ 8 to demonstrate why a zero sometimes needs to be written in the quotient.
- Model long division using 936 ÷ 24, following the divide, multiply, subtract, bring down cycle; then use 1,247 ÷ 35 to demonstrate a final remainder.
- Pause and try 2,412 ÷ 12. Reveal 201 and show why a zero belongs between the 2 and the 1.
examples:
- heading: Short division with regrouping
  prompt: Calculate 648 ÷ 3 using written division.
  steps:
  - 'Hundreds: 6 ÷ 3 = 2 remainder 0. Write 2 in the quotient.'
  - 'Tens: 4 ÷ 3 = 1 remainder 1. Write 1 in the quotient. Carry the remainder 1 to the next place.'
  - 'Ones: 18 ÷ 3 = 6 remainder 0. Write 6 in the quotient.'
  answer: '216'
  note: The remainder of 1 ten becomes 10 ones. Combine these with the 8 ones to divide 18 by 3.
- heading: Short division with a zero in the quotient
  prompt: Calculate 8,256 ÷ 8 using written division.
  steps:
  - 'Thousands: 8 ÷ 8 = 1 remainder 0. Write 1 in the quotient.'
  - 'Hundreds: 2 ÷ 8 = 0 remainder 2. Write 0 in the quotient. Carry the remainder 2 to the next place.'
  - 'Tens: 25 ÷ 8 = 3 remainder 1. Write 3 in the quotient. Carry the remainder 1 to the next place.'
  - 'Ones: 16 ÷ 8 = 2 remainder 0. Write 2 in the quotient.'
  answer: 1,032
  note: After the initial 1, a zero is needed in the hundreds place. Leaving it out would give 132 rather than 1,032.
- heading: Long division by a two-digit divisor
  prompt: Calculate 936 ÷ 24 using written division.
  steps:
  - The first 9 is less than 24. Include the next digit before starting the quotient.
  - 24 fits into 93 3 times. Write 3 in the quotient; 3 × 24 = 72, and 93 − 72 = 21.
  - Bring down the next digit to make 216. 24 fits into 216 9 times. Write 9 in the quotient; 9 × 24 = 216, and 216 − 216 = 0.
  answer: '39'
  note: Use known multiples of 24; at every stage the remainder must be smaller than 24.
- heading: Long division with a final remainder
  prompt: Calculate 1,247 ÷ 35 using written division.
  steps:
  - The first 1 is less than 35. Include the next digit before starting the quotient.
  - The first 12 is less than 35. Include the next digit before starting the quotient.
  - 35 fits into 124 3 times. Write 3 in the quotient; 3 × 35 = 105, and 124 − 105 = 19.
  - Bring down the next digit to make 197. 35 fits into 197 5 times. Write 5 in the quotient; 5 × 35 = 175, and 197 − 175 = 22.
  answer: 35 remainder 22
  note: 'Check: 35 × 35 + 22 = 1,247. The final remainder 22 is less than the divisor 35.'
diagnostic:
- prompt: When calculating 742 ÷ 3 by short division, 7 ÷ 3 = 2 remainder 1. What number should you divide next?
  options:
  - text: '4'
    correct: false
    feedback: The remainder from the hundreds column must be regrouped into the tens column.
  - text: '5'
    correct: false
    feedback: The remaining 1 hundred represents 10 tens, not 1 ten.
  - text: '14'
    correct: true
    feedback: 'Correct: regroup 1 hundred as 10 tens, then combine it with the 4 tens.'
  - text: '41'
    correct: false
    feedback: The remainder of 1 goes before the next digit, forming 14.
- prompt: In 6,126 ÷ 6, you have written 1 in the thousands place. The next digit, 1, is less than 6. What should you do?
  options:
  - text: Write 0 in the hundreds place and regroup the 1
    correct: true
    feedback: 'Correct: keep the hundreds position in the quotient and bring the remainder to the tens column.'
  - text: Skip the hundreds place entirely
    correct: false
    feedback: Skipping the zero changes the place value of every later digit.
  - text: Write 1 again in the hundreds place
    correct: false
    feedback: 6 does not fit into 1 even once.
  - text: Stop and write remainder 1
    correct: false
    feedback: There are still tens and ones digits to process.
- prompt: In long division of 858 ÷ 26, the first useful calculation is 85 ÷ 26 = 3 remainder 7. What value should you divide next?
  options:
  - text: '7'
    correct: false
    feedback: You also need to bring down the next digit, 8.
  - text: '8'
    correct: false
    feedback: The remainder 7 must be combined with the next digit.
  - text: '87'
    correct: false
    feedback: Bring down the 8 after the 7, making 78.
  - text: '78'
    correct: true
    feedback: 'Correct: 85 − 78 = 7, then bring down the final 8 to make 78.'
practice:
- heading: Short division · one-digit divisors
  items:
  - prompt: Use written division to calculate 846 ÷ 3.
    answer_type: integer
    answer: 282
    solution: |-
      Hundreds: 8 ÷ 3 = 2 remainder 2. Write 2 in the quotient. Carry the remainder 2 to the next place.
      Tens: 24 ÷ 3 = 8 remainder 0. Write 8 in the quotient.
      Ones: 6 ÷ 3 = 2 remainder 0. Write 2 in the quotient.
      Answer: 282. Check: 3 × 282 = 846.
  - prompt: Use written division to calculate 7,245 ÷ 5.
    answer_type: integer
    answer: 1449
    solution: |-
      Thousands: 7 ÷ 5 = 1 remainder 2. Write 1 in the quotient. Carry the remainder 2 to the next place.
      Hundreds: 22 ÷ 5 = 4 remainder 2. Write 4 in the quotient. Carry the remainder 2 to the next place.
      Tens: 24 ÷ 5 = 4 remainder 4. Write 4 in the quotient. Carry the remainder 4 to the next place.
      Ones: 45 ÷ 5 = 9 remainder 0. Write 9 in the quotient.
      Answer: 1,449. Check: 5 × 1,449 = 7,245.
  - prompt: Use written division to calculate 6,048 ÷ 6.
    answer_type: integer
    answer: 1008
    solution: |-
      Thousands: 6 ÷ 6 = 1 remainder 0. Write 1 in the quotient.
      Hundreds: 0 ÷ 6 = 0 remainder 0. Write 0 in the quotient.
      Tens: 4 ÷ 6 = 0 remainder 4. Write 0 in the quotient. Carry the remainder 4 to the next place.
      Ones: 48 ÷ 6 = 8 remainder 0. Write 8 in the quotient.
      Answer: 1,008. Check: 6 × 1,008 = 6,048.
    misconceptions:
    - answer: 18
      feedback: 'The internal zeros are essential: 6,048 ÷ 6 = 1,008, not 18.'
  - prompt: Use written division to calculate 9,637 ÷ 8. Give the whole-number quotient and remainder.
    answer_type: multi_part
    parts:
    - label: Quotient
      answer_type: integer
      answer: 1204
    - label: Remainder
      answer_type: integer
      answer: 5
    solution: |-
      Thousands: 9 ÷ 8 = 1 remainder 1. Write 1 in the quotient. Carry the remainder 1 to the next place.
      Hundreds: 16 ÷ 8 = 2 remainder 0. Write 2 in the quotient.
      Tens: 3 ÷ 8 = 0 remainder 3. Write 0 in the quotient. Carry the remainder 3 to the next place.
      Ones: 37 ÷ 8 = 4 remainder 5. Write 4 in the quotient.
      Answer: 1,204 remainder 5. Check: 8 × 1,204 + 5 = 9,637.
- heading: Long division · two-digit divisors
  items:
  - prompt: Use written division to calculate 672 ÷ 21.
    answer_type: integer
    answer: 32
    solution: |-
      The first 6 is less than 21. Include the next digit before starting the quotient.
      21 fits into 67 3 times. Write 3 in the quotient; 3 × 21 = 63, and 67 − 63 = 4.
      Bring down the next digit to make 42. 21 fits into 42 2 times. Write 2 in the quotient; 2 × 21 = 42, and 42 − 42 = 0.
      Answer: 32. Check: 21 × 32 = 672.
  - prompt: Use written division to calculate 936 ÷ 26.
    answer_type: integer
    answer: 36
    solution: |-
      The first 9 is less than 26. Include the next digit before starting the quotient.
      26 fits into 93 3 times. Write 3 in the quotient; 3 × 26 = 78, and 93 − 78 = 15.
      Bring down the next digit to make 156. 26 fits into 156 6 times. Write 6 in the quotient; 6 × 26 = 156, and 156 − 156 = 0.
      Answer: 36. Check: 26 × 36 = 936.
  - prompt: Use written division to calculate 2,412 ÷ 12.
    answer_type: integer
    answer: 201
    solution: |-
      The first 2 is less than 12. Include the next digit before starting the quotient.
      12 fits into 24 2 times. Write 2 in the quotient; 2 × 12 = 24, and 24 − 24 = 0.
      Bring down the next digit to make 1. 12 fits into 1 0 times. Write 0 in the quotient; 0 × 12 = 0, and 1 − 0 = 1.
      Bring down the next digit to make 12. 12 fits into 12 1 times. Write 1 in the quotient; 1 × 12 = 12, and 12 − 12 = 0.
      Answer: 201. Check: 12 × 201 = 2,412.
    misconceptions:
    - answer: 21
      feedback: After dividing 24 by 12, write a zero in the tens place because 12 does not fit into 1, then bring down the final 2.
  - prompt: Use written division to calculate 2,647 ÷ 32. Give the whole-number quotient and remainder.
    answer_type: multi_part
    parts:
    - label: Quotient
      answer_type: integer
      answer: 82
    - label: Remainder
      answer_type: integer
      answer: 23
    solution: |-
      The first 2 is less than 32. Include the next digit before starting the quotient.
      The first 26 is less than 32. Include the next digit before starting the quotient.
      32 fits into 264 8 times. Write 8 in the quotient; 8 × 32 = 256, and 264 − 256 = 8.
      Bring down the next digit to make 87. 32 fits into 87 2 times. Write 2 in the quotient; 2 × 32 = 64, and 87 − 64 = 23.
      Answer: 82 remainder 23. Check: 32 × 82 + 23 = 2,647.
- heading: Mixed practice · larger dividends and remainders
  items:
  - prompt: Use written division to calculate 5,472 ÷ 9.
    answer_type: integer
    answer: 608
    solution: |-
      The first 5 is less than 9. Include the next digit before starting the quotient.
      Hundreds: 54 ÷ 9 = 6 remainder 0. Write 6 in the quotient.
      Tens: 7 ÷ 9 = 0 remainder 7. Write 0 in the quotient. Carry the remainder 7 to the next place.
      Ones: 72 ÷ 9 = 8 remainder 0. Write 8 in the quotient.
      Answer: 608. Check: 9 × 608 = 5,472.
  - prompt: Use written division to calculate 13,824 ÷ 48.
    answer_type: integer
    answer: 288
    solution: |-
      The first 1 is less than 48. Include the next digit before starting the quotient.
      The first 13 is less than 48. Include the next digit before starting the quotient.
      48 fits into 138 2 times. Write 2 in the quotient; 2 × 48 = 96, and 138 − 96 = 42.
      Bring down the next digit to make 422. 48 fits into 422 8 times. Write 8 in the quotient; 8 × 48 = 384, and 422 − 384 = 38.
      Bring down the next digit to make 384. 48 fits into 384 8 times. Write 8 in the quotient; 8 × 48 = 384, and 384 − 384 = 0.
      Answer: 288. Check: 48 × 288 = 13,824.
  - prompt: Use written division to calculate 6,435 ÷ 25. Give the whole-number quotient and remainder.
    answer_type: multi_part
    parts:
    - label: Quotient
      answer_type: integer
      answer: 257
    - label: Remainder
      answer_type: integer
      answer: 10
    solution: |-
      The first 6 is less than 25. Include the next digit before starting the quotient.
      25 fits into 64 2 times. Write 2 in the quotient; 2 × 25 = 50, and 64 − 50 = 14.
      Bring down the next digit to make 143. 25 fits into 143 5 times. Write 5 in the quotient; 5 × 25 = 125, and 143 − 125 = 18.
      Bring down the next digit to make 185. 25 fits into 185 7 times. Write 7 in the quotient; 7 × 25 = 175, and 185 − 175 = 10.
      Answer: 257 remainder 10. Check: 25 × 257 + 10 = 6,435.
  - prompt: Use written division to calculate 48,528 ÷ 36.
    answer_type: integer
    answer: 1348
    solution: |-
      The first 4 is less than 36. Include the next digit before starting the quotient.
      36 fits into 48 1 times. Write 1 in the quotient; 1 × 36 = 36, and 48 − 36 = 12.
      Bring down the next digit to make 125. 36 fits into 125 3 times. Write 3 in the quotient; 3 × 36 = 108, and 125 − 108 = 17.
      Bring down the next digit to make 172. 36 fits into 172 4 times. Write 4 in the quotient; 4 × 36 = 144, and 172 − 144 = 28.
      Bring down the next digit to make 288. 36 fits into 288 8 times. Write 8 in the quotient; 8 × 36 = 288, and 288 − 288 = 0.
      Answer: 1,348. Check: 36 × 1,348 = 48,528.
challenge:
  prompt: A pupil claims that 4,159 ÷ 12 = 345 remainder 19. They check that 12 × 345 + 19 = 4,159, which is true. Explain why their answer is not in correct remainder form, and give the correct quotient and remainder.
  answer_type: multi_part
  parts:
  - label: What is the issue?
    answer_type: choice
    answer: The remainder must be less than 12
    choices:
    - The remainder must be less than 12
    - The remainder must be equal to 12
    - The remainder must always be zero
    - The check is not true
  - label: Correct quotient
    answer_type: integer
    answer: 346
  - label: Correct remainder
    answer_type: integer
    answer: 7
  solution: |-
    A remainder must be smaller than the divisor. Here 19 contains another complete group of 12.
    Add one to the quotient and reduce the remainder by 12: 345 + 1 = 346 and 19 − 12 = 7.
    The correct answer is 346 remainder 7. Check: 12 × 346 + 7 = 4,159, and 7 < 12.
related:
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Regroup a remainder into the next place and maintain the place value of quotient digits.
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Use known products to decide how many times the divisor fits into each partial dividend.
- kind: Next skill
  title: Interpreting Remainders
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--interpreting-remainders
  description: Decide what a final remainder means in a particular context, including fractions and rounded counts.
- kind: Related skill
  title: Multiplication and Division Word Problems
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-and-division-word-problems
  description: Apply written division to contextual problems.
- kind: Related skill
  title: Converting Improper Fractions to Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-improper-fractions-to-mixed-numbers
  description: Use the quotient as the whole-number part and the remainder as the fractional numerator.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall multiplication and inverse division facts, and the value of each digit in a whole number. You will use those facts to find the next quotient digit.</p></div>
  <p>In a division calculation, the <strong>dividend</strong> is the number being divided, the <strong>divisor</strong> is the number dividing it, and the <strong>quotient</strong> is the result. A <strong>remainder</strong> is the amount left after making as many complete groups as possible.</p>
  <div style="border:1px solid #c7ddef;border-radius:10px;padding:10px;background:#f3f8fd;display:grid;grid-template-columns:1fr auto 1fr auto 1fr;text-align:center;align-items:center;gap:5px;margin:12px 0"><div><strong style="font-size:1.2rem">48</strong><p class="under small">Dividend</p></div><strong>÷</strong><div><strong style="font-size:1.2rem">6</strong><p class="under small">Divisor</p></div><strong>=</strong><div><strong style="font-size:1.2rem;color:#075d55">8</strong><p class="under small">Quotient</p></div></div>
  <h3 style="margin-top:18px">Short division (the bus stop method)</h3>
  <p>Short division is often useful with a single-digit divisor.</p>
  <ul><li>Write the dividend inside the bracket and the divisor to its left.</li><li>Work from left to right. Divide the current value by the divisor and write the quotient digit above the column.</li><li>If there is a remainder, regroup it into the next place to the right and combine it with the next digit.</li></ul>
  <figure data-sd-target="knowledge1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Short division: regrouped remainders in red</figcaption><div role="img" aria-label="Written division: 735 divided by 5. Quotient 147, remainder 0. Regrouped remainders before the next digit: 2 before digit 3 in position 2, 3 before digit 5 in position 3."><table aria-hidden="true" style="width:min(100%,141px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">7</td><td style="text-align:center;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;"><span style="font-size:.72rem;color:#a23742;vertical-align:super;font-weight:750">2</span>3</td><td style="text-align:center;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;"><span style="font-size:.72rem;color:#a23742;vertical-align:super;font-weight:750">3</span>5</td></tr></tbody></table></div></figure>
  <p>In 735 ÷ 5, 7 hundreds gives 1 hundred with 2 hundreds left. Regroup these as 20 tens, making 23 tens. Divide by 5 to give 4 tens with 3 tens left. Regroup the 3 tens and combine with 5 ones to make 35. The quotient is 147.</p>
  <h3 style="margin-top:18px">Long division</h3>
  <p>For a larger divisor, writing intermediate calculations makes the method easier to track. Find the first group of digits large enough to divide by the divisor, then repeat the four steps:</p>
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0">
    <div style="border:1px solid #c7ddef;border-radius:8px;padding:10px;background:#f3f8fd"><strong>Divide</strong><p>Find how many groups fit into the current value.</p></div>
    <div style="border:1px solid #c7ddef;border-radius:8px;padding:10px;background:#f3f8fd"><strong>Multiply</strong><p>Multiply the quotient digit by the divisor.</p></div>
    <div style="border:1px solid #c7ddef;border-radius:8px;padding:10px;background:#f3f8fd"><strong>Subtract</strong><p>Find the remaining amount.</p></div>
    <div style="border:1px solid #c7ddef;border-radius:8px;padding:10px;background:#f3f8fd"><strong>Bring down</strong><p>Combine the remainder with the next dividend digit.</p></div>
  </div>
  <figure data-sd-target="knowledge2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Long division: include a zero in the tens place of the quotient</figcaption><div role="img" aria-label="Written division: 1,236 divided by 12. Quotient 103, remainder 0. Long division partial dividends, products and remainders: 12 minus 12 leaves 0; 3 minus 0 leaves 3; 36 minus 36 leaves 0."><table aria-hidden="true" style="width:min(100%,176px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">3</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">12</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">0</td></tr></tbody></table></div></figure>
  <div class="tip"><strong>Keep zeros in the quotient.</strong><p>In 1,236 ÷ 12, 12 goes into 12 once. Bring down 3: 12 goes into 3 zero times. Write 0 in the tens place. Bring down 6 to make 36, then write 3 in the ones place. The answer is 103, not 13.</p></div>
  <h3 style="margin-top:18px">Record and check a final remainder</h3>
  <p>If nothing remains after the final digit is processed, the division is exact. Otherwise record the whole-number quotient and remainder.</p>
  <p>For example, 85 ÷ 6 = 14 remainder 1, because 6 × 14 + 1 = 85.</p>
  <div class="tip"><strong>Check:</strong><p>divisor × quotient + remainder = dividend. The remainder must be at least 0 and less than the divisor.</p></div>
  <div class="warning"><strong>Common mistake:</strong> Skipping a quotient digit if the current value is smaller than the divisor. Once the quotient has started, write a zero in that place and continue. Do not stop if there are more digits to bring down.</div>
</div>
<div id="sd-diagram-bank">
  <h3>Written division diagrams</h3><p>Use the labelled diagram for the corresponding worked example or question. Complete written calculations on paper before checking your answer.</p><figure data-sd-target="example1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 1</figcaption><div role="img" aria-label="Written division: 648 divided by 3. Quotient 216, remainder 0. Regrouped remainders before the next digit: 1 before digit 8 in position 3."><table aria-hidden="true" style="width:min(100%,141px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">4</td><td style="text-align:center;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;"><span style="font-size:.72rem;color:#a23742;vertical-align:super;font-weight:750">1</span>8</td></tr></tbody></table></div></figure><figure data-sd-target="example2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 2</figcaption><div role="img" aria-label="Written division: 8,256 divided by 8. Quotient 1,032, remainder 0. Regrouped remainders before the next digit: 2 before digit 5 in position 3, 1 before digit 6 in position 4."><table aria-hidden="true" style="width:min(100%,176px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">2</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td><td style="text-align:center;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;"><span style="font-size:.72rem;color:#a23742;vertical-align:super;font-weight:750">2</span>5</td><td style="text-align:center;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;"><span style="font-size:.72rem;color:#a23742;vertical-align:super;font-weight:750">1</span>6</td></tr></tbody></table></div></figure><figure data-sd-target="example3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 3</figcaption><div role="img" aria-label="Written division: 936 divided by 24. Quotient 39, remainder 0. Long division partial dividends, products and remainders: 93 minus 72 leaves 21; 216 minus 216 leaves 0."><table aria-hidden="true" style="width:min(100%,141px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">9</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">24</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">0</td></tr></tbody></table></div></figure><figure data-sd-target="example4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 4</figcaption><div role="img" aria-label="Written division: 1,247 divided by 35. Quotient 35, remainder 22. Long division partial dividends, products and remainders: 124 minus 105 leaves 19; 197 minus 175 leaves 22."><table aria-hidden="true" style="width:min(100%,176px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">35</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;border-bottom:1px solid #23445e;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;color:#53677a;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td></tr></tbody></table><p style="text-align:right;margin:6px 0 0;font-weight:700;color:#075d55;font-size:.86rem">Remainder: 22</p></div></figure><figure data-sd-target="practice1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 1</figcaption><div role="img" aria-label="Written division: 846 divided by 3. Quotient blank."><table aria-hidden="true" style="width:min(100%,141px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td></tr></tbody></table></div></figure><figure data-sd-target="practice2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 2</figcaption><div role="img" aria-label="Written division: 7,245 divided by 5. Quotient blank."><table aria-hidden="true" style="width:min(100%,176px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">5</td></tr></tbody></table></div></figure><figure data-sd-target="practice3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 3</figcaption><div role="img" aria-label="Written division: 6,048 divided by 6. Quotient blank."><table aria-hidden="true" style="width:min(100%,176px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">8</td></tr></tbody></table></div></figure><figure data-sd-target="practice4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 4</figcaption><div role="img" aria-label="Written division: 9,637 divided by 8. Quotient blank."><table aria-hidden="true" style="width:min(100%,176px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">7</td></tr></tbody></table></div></figure><figure data-sd-target="practice5" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 5</figcaption><div role="img" aria-label="Written division: 672 divided by 21. Quotient blank."><table aria-hidden="true" style="width:min(100%,141px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">21</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">2</td></tr></tbody></table></div></figure><figure data-sd-target="practice6" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 6</figcaption><div role="img" aria-label="Written division: 936 divided by 26. Quotient blank."><table aria-hidden="true" style="width:min(100%,141px);margin:4px auto;border-collapse:collapse;table-layout:fixed"><colgroup><col style="width:36px"></colgroup><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.15;">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;text-align:right;padding-right:5px;">26</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;border-left:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;font-size:1.16rem;font-weight:700;color:#132b45;line-height:1.18;">6</td></tr></tbody></table></div></figure>
</div>
<script>
/* Move authored figures next to the matching prompt using the shared layout.
   If JavaScript is unavailable, the labelled diagram bank remains visible. */
(function() {
  function placeFigures() {
    var bank = document.getElementById('sd-diagram-bank');
    if (!bank) return;
    var map = {example: ['#examples .example', '.prompt'], practice: ['#practice .question', '.question-header']};
    Array.from(bank.querySelectorAll('figure[data-sd-target]')).forEach(function(fig) {
      var key = fig.getAttribute('data-sd-target');
      var m = /^(example|practice)([0-9]+)$/.exec(key);
      if (!m) return;
      var card = document.querySelectorAll(map[m[1]][0])[Number(m[2])-1];
      var anchor = card && card.querySelector(map[m[1]][1]);
      if (!anchor || !anchor.parentNode) return;
      anchor.parentNode.insertBefore(fig, anchor.nextSibling);
      var caption = fig.querySelector('figcaption');
      if (caption) caption.hidden = true;
    });
    if (!bank.querySelector('figure[data-sd-target]')) bank.hidden = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFigures);
  else placeFigures();
})();
</script>
