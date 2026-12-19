---
layout: skill
title: Written Addition of Integers
skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-addition-of-integers
objective: Add whole numbers accurately using written column addition, aligning place values and carrying to the next column where necessary.
hero:
  left: 247 + 315
  right: '562'
  caption: Align digits; start with the ones
video_id: ''
video_title: Written column addition with carrying
video_plan:
- Retrieve number bonds and place value; explain when a written method is more reliable than a mental method.
- 'Model aligning digits from the right and adding each column starting with the ones: 243 + 516.'
- Use 247 + 315 to demonstrate exchanging 10 ones for 1 ten and recording the carry above the tens column.
- Work through 2,786 + 593 to model multiple carries and different digit lengths. Extend to 9,786 + 654 + 82, including a carry of 2.
- 'Pause and try: calculate 586 + 478. Reveal 1,064 and show how carrying creates an extra digit.'
examples:
- heading: Addition without carrying
  prompt: Calculate 243 + 516 using column addition.
  steps:
  - Align the numbers from the right, placing digits of the same place value in the same column.
  - 'Ones: 3 + 6 = 9. Write 9.'
  - 'Tens: 4 + 1 = 5. Write 5.'
  - 'Hundreds: 2 + 5 = 7. Write 7.'
  answer: '759'
  note: Work from the right even when no carrying is needed.
- heading: One carry
  prompt: Calculate 247 + 315 using column addition.
  steps:
  - Align the numbers from the right, placing digits of the same place value in the same column.
  - 'Ones: 7 + 5 = 12. Write 2 and carry 1 to the tens place.'
  - 'Tens: 4 + 1 + 1 = 6. Write 6.'
  - 'Hundreds: 2 + 3 = 5. Write 5.'
  answer: '562'
  note: The carried 1 above the tens column represents 10, not 1 one.
- heading: Different digit lengths and multiple carries
  prompt: Calculate 2,786 + 593 using column addition.
  steps:
  - Align the numbers from the right, placing digits of the same place value in the same column.
  - 'Ones: 6 + 3 = 9. Write 9.'
  - 'Tens: 8 + 9 = 17. Write 7 and carry 1 to the hundreds place.'
  - 'Hundreds: 7 + 5 + 1 = 13. Write 3 and carry 1 to the thousands place.'
  - 'Thousands: 2 + 0 + 1 = 3. Write 3.'
  answer: 3,379
  note: The empty thousands place of 593 represents zero.
- heading: Adding three integers
  prompt: Calculate 9,786 + 654 + 82 using column addition.
  steps:
  - Align the numbers from the right, placing digits of the same place value in the same column.
  - 'Ones: 6 + 4 + 2 = 12. Write 2 and carry 1 to the tens place.'
  - 'Tens: 8 + 5 + 8 + 1 = 22. Write 2 and carry 2 to the hundreds place.'
  - 'Hundreds: 7 + 6 + 0 + 2 = 15. Write 5 and carry 1 to the thousands place.'
  - 'Thousands: 9 + 0 + 0 + 1 = 10. Write 0 and carry 1 to the ten-thousands place.'
  - Write the final carry of 1 in the new ten-thousands column.
  answer: 10,522
  note: With several addends, a carried digit may be greater than 1.
diagnostic:
- prompt: When setting out 426 + 53 in columns, which digit should be written directly underneath the 2 in 426?
  options:
  - text: '5'
    correct: true
    feedback: 'Correct: the 2 and the 5 are both in the tens column.'
  - text: '3'
    correct: false
    feedback: The 3 is in the ones column, underneath the 6.
  - text: '0'
    correct: false
    feedback: The tens digit of 53 is 5.
  - text: Leave the column blank
    correct: false
    feedback: Only the hundreds place of 53 is empty.
- prompt: When adding 278 + 356, the ones total is 14. What should be recorded?
  options:
  - text: Write 14 in the ones column
    correct: false
    feedback: Only one digit is written in each answer column. Exchange 10 ones for 1 ten.
  - text: Write 1 in the ones column and carry 4
    correct: false
    feedback: The 4 represents four ones, not four tens.
  - text: Write 4 in the ones column and carry 1 ten
    correct: true
    feedback: 'Correct: 14 ones is 1 ten and 4 ones.'
  - text: Write 4 and do not carry
    correct: false
    feedback: There is also one ten which must be added to the tens column.
- prompt: A pupil calculates 465 + 287 as shown. What is the mistake?
  options:
  - text: The digits are not aligned
    correct: false
    feedback: The ones, tens and hundreds are aligned correctly.
  - text: They should start with the hundreds
    correct: false
    feedback: Column addition starts with the ones on the right.
  - text: They added the carrying digits twice
    correct: false
    feedback: No carrying digits were included in their working.
  - text: They forgot to carry from the ones and tens columns
    correct: true
    feedback: 'Correct: the column totals are 12, 15 and 7 when the carries are included. The answer is 752.'
practice:
- heading: Fluency · align and add each column
  items:
  - prompt: Use written column addition to calculate 342 + 516.
    answer_type: integer
    answer: 858
    solution: |-
      Ones: 2 + 6 = 8. Write 8.
      Tens: 4 + 1 = 5. Write 5.
      Hundreds: 3 + 5 = 8. Write 8.
      Answer: 858.
  - prompt: Use written column addition to calculate 2,034 + 1,251.
    answer_type: integer
    answer: 3285
    solution: |-
      Ones: 4 + 1 = 5. Write 5.
      Tens: 3 + 5 = 8. Write 8.
      Hundreds: 0 + 2 = 2. Write 2.
      Thousands: 2 + 1 = 3. Write 3.
      Answer: 3,285.
  - prompt: Use written column addition to calculate 257 + 324.
    answer_type: integer
    answer: 581
    solution: |-
      Ones: 7 + 4 = 11. Write 1 and carry 1 to the tens place.
      Tens: 5 + 2 + 1 = 8. Write 8.
      Hundreds: 2 + 3 = 5. Write 5.
      Answer: 581.
    misconceptions:
    - answer: 571
      feedback: You have left out the carried ten from the ones column.
  - prompt: Use written column addition to calculate 478 + 316.
    answer_type: integer
    answer: 794
    solution: |-
      Ones: 8 + 6 = 14. Write 4 and carry 1 to the tens place.
      Tens: 7 + 1 + 1 = 9. Write 9.
      Hundreds: 4 + 3 = 7. Write 7.
      Answer: 794.
- heading: Multiple carries and different digit lengths
  items:
  - prompt: Use written column addition to calculate 586 + 478.
    answer_type: integer
    answer: 1064
    solution: |-
      Ones: 6 + 8 = 14. Write 4 and carry 1 to the tens place.
      Tens: 8 + 7 + 1 = 16. Write 6 and carry 1 to the hundreds place.
      Hundreds: 5 + 4 + 1 = 10. Write 0 and carry 1 to the thousands place.
      Write the final carry of 1 in the new thousands column.
      Answer: 1,064.
    misconceptions:
    - answer: 64
      feedback: Do not lose the carry into the new thousands column.
  - prompt: Use written column addition to calculate 3,876 + 259.
    answer_type: integer
    answer: 4135
    solution: |-
      Ones: 6 + 9 = 15. Write 5 and carry 1 to the tens place.
      Tens: 7 + 5 + 1 = 13. Write 3 and carry 1 to the hundreds place.
      Hundreds: 8 + 2 + 1 = 11. Write 1 and carry 1 to the thousands place.
      Thousands: 3 + 0 + 1 = 4. Write 4.
      Answer: 4,135.
  - prompt: Use written column addition to calculate 7,096 + 2,847.
    answer_type: integer
    answer: 9943
    solution: |-
      Ones: 6 + 7 = 13. Write 3 and carry 1 to the tens place.
      Tens: 9 + 4 + 1 = 14. Write 4 and carry 1 to the hundreds place.
      Hundreds: 0 + 8 + 1 = 9. Write 9.
      Thousands: 7 + 2 = 9. Write 9.
      Answer: 9,943.
  - prompt: Use written column addition to calculate 8,495 + 6,758.
    answer_type: integer
    answer: 15253
    solution: |-
      Ones: 5 + 8 = 13. Write 3 and carry 1 to the tens place.
      Tens: 9 + 5 + 1 = 15. Write 5 and carry 1 to the hundreds place.
      Hundreds: 4 + 7 + 1 = 12. Write 2 and carry 1 to the thousands place.
      Thousands: 8 + 6 + 1 = 15. Write 5 and carry 1 to the ten-thousands place.
      Write the final carry of 1 in the new ten-thousands column.
      Answer: 15,253.
- heading: Longer calculations and three addends
  items:
  - prompt: Use written column addition to calculate 12,804 + 8,679.
    answer_type: integer
    answer: 21483
    solution: |-
      Ones: 4 + 9 = 13. Write 3 and carry 1 to the tens place.
      Tens: 0 + 7 + 1 = 8. Write 8.
      Hundreds: 8 + 6 = 14. Write 4 and carry 1 to the thousands place.
      Thousands: 2 + 8 + 1 = 11. Write 1 and carry 1 to the ten-thousands place.
      Ten-thousands: 1 + 0 + 1 = 2. Write 2.
      Answer: 21,483.
  - prompt: Use written column addition to calculate 604,982 + 79,635.
    answer_type: integer
    answer: 684617
    solution: |-
      Ones: 2 + 5 = 7. Write 7.
      Tens: 8 + 3 = 11. Write 1 and carry 1 to the hundreds place.
      Hundreds: 9 + 6 + 1 = 16. Write 6 and carry 1 to the thousands place.
      Thousands: 4 + 9 + 1 = 14. Write 4 and carry 1 to the ten-thousands place.
      Ten-thousands: 0 + 7 + 1 = 8. Write 8.
      Hundred-thousands: 6 + 0 = 6. Write 6.
      Answer: 684,617.
  - prompt: Use written column addition to calculate 386 + 274 + 519.
    answer_type: integer
    answer: 1179
    solution: |-
      Ones: 6 + 4 + 9 = 19. Write 9 and carry 1 to the tens place.
      Tens: 8 + 7 + 1 + 1 = 17. Write 7 and carry 1 to the hundreds place.
      Hundreds: 3 + 2 + 5 + 1 = 11. Write 1 and carry 1 to the thousands place.
      Write the final carry of 1 in the new thousands column.
      Answer: 1,179.
  - prompt: Use written column addition to calculate 8,957 + 786 + 69.
    answer_type: integer
    answer: 9812
    solution: |-
      Ones: 7 + 6 + 9 = 22. Write 2 and carry 2 to the tens place.
      Tens: 5 + 8 + 6 + 2 = 21. Write 1 and carry 2 to the hundreds place.
      Hundreds: 9 + 7 + 0 + 2 = 18. Write 8 and carry 1 to the thousands place.
      Thousands: 8 + 0 + 0 + 1 = 9. Write 9.
      Answer: 9,812.
challenge:
  prompt: The squares in the column addition each represent a missing digit. Find the missing tens digit in 4□7 and the missing ones digit in 28□. The total is 736.
  answer_type: multi_part
  parts:
  - label: Missing tens digit in 4□7
    answer_type: integer
    answer: 4
  - label: Missing ones digit in 28□
    answer_type: integer
    answer: 9
  solution: |-
    Ones: 7 + □ must end in 6. The only possibility is 7 + 9 = 16, so the missing ones digit is 9 and we carry 1 ten.
    Tens: □ + 8 + 1 must end in 3. This is 4 + 8 + 1 = 13, so the missing tens digit is 4 and we carry 1 hundred.
    Hundreds: 4 + 2 + 1 = 7. Check: 447 + 289 = 736.
related:
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Recognise the ones, tens, hundreds and larger columns when aligning numbers.
- kind: Prerequisite
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Use mental addition facts to calculate columns and check a total is sensible.
- kind: Related skill
  title: Addition and Subtraction Word Problems
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--addition-and-subtraction-word-problems
  description: Choose the operation and use a written method where needed.
- kind: Related skill
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Use the relationship between addition and subtraction to recover missing values.
- kind: Related skill
  title: Adding and Subtracting Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--adding-and-subtracting-decimals
  description: Extend written column methods to decimals by aligning decimal points.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall the places of digits in whole numbers and basic addition facts. For example, 247 contains 2 hundreds, 4 tens and 7 ones.</p></div>
  <p><strong>Column addition</strong> is a written method for adding numbers by working with one place-value column at a time. It is especially useful when a mental calculation would be difficult.</p>
  <h3 style="margin-top:18px">Set out the numbers accurately</h3>
  <ul><li>Write the numbers underneath one another, aligning each place value from the right: ones beneath ones, tens beneath tens, and so on.</li><li>Draw a line beneath the numbers. Start in the ones column and work left.</li><li>When a column total reaches 10 or more, write the ones digit of that total in the answer and carry the remaining tens to the next column.</li></ul>
  <figure data-ca-target="knowledge1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">H = hundreds, T = tens, O = ones. Small red digits are carries.</figcaption><div role="img" aria-label="Column addition, right-aligned: 247, plus 315. Answer: 562 Carried digits: 1 in the 10 place."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><thead><tr><th scope="col"></th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">H</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">T</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">O</th></tr></thead><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">2</td></tr></tbody></table></div></figure>
  <div class="tip"><strong>Why carrying works</strong><p>7 ones + 5 ones = 12 ones. Exchange 10 ones for 1 ten, leaving 2 ones. The 1 written above the tens column represents one ten. Add it to the other tens in that column.</p></div>
  <h3 style="margin-top:18px">Numbers with different lengths</h3>
  <p>Align the place values from the right, not the first digits from the left. Empty places to the left of a shorter number represent zero.</p>
  <figure data-ca-target="knowledge2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Align 45 beneath the tens and ones of 2,608.</figcaption><div role="img" aria-label="Column addition, right-aligned: 2608, plus 45. Answer: 2653 Carried digits: 1 in the 10 place."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><thead><tr><th scope="col"></th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">TH</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">H</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">T</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">O</th></tr></thead><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td></tr></tbody></table></div></figure>
  <p>In 2,608 + 45, the 4 in 45 belongs under the 0 in the tens column, and the 5 belongs under the 8 in the ones column. The answer is 2,653.</p>
  <h3 style="margin-top:18px">Carry to a new column</h3>
  <p>If a carry is created in the leftmost column, write it in a new column on the left. This may give an answer with more digits than either starting number.</p>
  <p>When adding three or more numbers, a column total may require a carry greater than 1. For example, 24 ones = 2 tens and 4 ones, so write 4 and carry 2 tens.</p>
  <div class="warning"><strong>Common mistake:</strong> If a carry has been written above a column, remember to include it in that column's total. A carry of 1 in the hundreds column represents one hundred, not one one.</div>
</div>
<div id="ca-diagram-bank">
  <h3>Column addition diagrams</h3>
  <p>Each diagram is labelled with the worked example or question it belongs to. In practice, use the column method on paper before checking your answer.</p>
  <figure data-ca-target="example1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 1</figcaption><div role="img" aria-label="Column addition, right-aligned: 243, plus 516. Answer: 759"><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">9</td></tr></tbody></table></div></figure><figure data-ca-target="example2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 2</figcaption><div role="img" aria-label="Column addition, right-aligned: 247, plus 315. Answer: 562 Carried digits: 1 in the 10 place."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">2</td></tr></tbody></table></div></figure><figure data-ca-target="example3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 3</figcaption><div role="img" aria-label="Column addition, right-aligned: 2786, plus 593. Answer: 3379 Carried digits: 1 in the 1,000 place, 1 in the 100 place."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">9</td></tr></tbody></table></div></figure><figure data-ca-target="example4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 4</figcaption><div role="img" aria-label="Column addition, right-aligned: 9786, plus 654, plus 82. Answer: 10522 Carried digits: 1 in the 10,000 place, 1 in the 1,000 place, 2 in the 100 place, 1 in the 10 place."><table aria-hidden="true" style="width:min(100%,216px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.75rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">2</td></tr></tbody></table></div></figure><figure data-ca-target="diagnostic3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Pupil’s incorrect calculation</figcaption><div role="img" aria-label="Column addition, right-aligned: 465, plus 287. Answer: 642"><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">2</td></tr></tbody></table></div></figure><figure data-ca-target="practice1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 1</figcaption><div role="img" aria-label="Column addition, right-aligned: 342, plus 516. Answer blank."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-ca-target="practice2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 2</figcaption><div role="img" aria-label="Column addition, right-aligned: 2034, plus 1251. Answer blank."><table aria-hidden="true" style="width:min(100%,216px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">0</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-ca-target="practice3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 3</figcaption><div role="img" aria-label="Column addition, right-aligned: 257, plus 324. Answer blank."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-ca-target="practice4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 4</figcaption><div role="img" aria-label="Column addition, right-aligned: 478, plus 316. Answer blank."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-ca-target="challenge" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Thinking hard</figcaption><div role="img" aria-label="Column addition, right-aligned: 4□7, plus 28□. Answer: 736"><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">□</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">+</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">□</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">6</td></tr></tbody></table></div></figure>
</div>
<script>
/* Move authored figures next to the matching prompt using the shared layout.
   Without JavaScript the labelled diagram bank remains in Key knowledge. */
(function() {
  function placeFigures() {
    var bank = document.getElementById('ca-diagram-bank');
    if (!bank) return;
    var map = {example: ['#examples .example', '.prompt'], diagnostic: ['#check .quiz-card', '.quiz-title'], practice: ['#practice .question', '.question-header']};
    Array.from(bank.querySelectorAll('figure[data-ca-target]')).forEach(function(fig) {
      var key = fig.getAttribute('data-ca-target');
      var anchor = null;
      if (key === 'challenge') anchor = document.querySelector('#challenge .challenge h3');
      else {
        var m = /^(example|diagnostic|practice)([0-9]+)$/.exec(key);
        if (m) {
          var rows = document.querySelectorAll(map[m[1]][0]);
          var card = rows[Number(m[2]) - 1];
          if (card) anchor = card.querySelector(map[m[1]][1]);
        }
      }
      if (!anchor || !anchor.parentNode) return;
      anchor.parentNode.insertBefore(fig, anchor.nextSibling);
      var caption = fig.querySelector('figcaption');
      if (caption && key !== 'diagnostic3') caption.hidden = true;
    });
    if (!bank.querySelector('figure[data-ca-target]')) bank.hidden = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFigures);
  else placeFigures();
})();
</script>
