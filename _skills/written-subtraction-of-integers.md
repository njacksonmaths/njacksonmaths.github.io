---
layout: skill
title: Written Subtraction of Integers
skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-subtraction-of-integers
objective: Subtract whole numbers accurately using written column subtraction, aligning place values and exchanging across columns when necessary.
hero:
  left: 582 − 247
  right: '335'
  caption: Exchange one ten for ten ones
video_id: ''
video_title: Written column subtraction using exchanges
video_plan:
- Retrieve digit place values and subtraction facts. Align the starting number and the number being subtracted with ones beneath ones.
- 'Model column subtraction without exchange, starting from the right: 764 − 321.'
- Use 582 − 247 to explain exchanging one ten for ten ones. Cross out amended digits and write their new values above them.
- Model consecutive exchanges with 4,362 − 785. Show why exchanges across zeros in 6,002 − 487 must pass through the intervening places.
- 'Pause and try: 4,003 − 876. Reveal 3,127 and check whether the result is reasonable by estimating mentally.'
examples:
- heading: Subtraction without exchanging
  prompt: Calculate 764 − 321 using column subtraction.
  steps:
  - Align the digits from the right, with the number being subtracted beneath the starting number.
  - 'Ones: 4 − 1 = 3.'
  - 'Tens: 6 − 2 = 4.'
  - 'Hundreds: 7 − 3 = 4.'
  answer: '443'
  note: Subtract the smaller row from the top row, starting with the ones.
- heading: Exchange one ten
  prompt: Calculate 582 − 247 using column subtraction.
  steps:
  - Align the digits from the right, with the number being subtracted beneath the starting number.
  - 'Ones: exchange 1 ten for 10 ones. This leaves 7 tens, 12 ones. Now 12 − 7 = 5.'
  - 'Tens: 7 − 4 = 3.'
  - 'Hundreds: 5 − 2 = 3.'
  answer: '335'
  note: One ten is equivalent to ten ones; the overall starting value has not changed.
- heading: Consecutive exchanges and different digit lengths
  prompt: Calculate 4,362 − 785 using column subtraction.
  steps:
  - Align the digits from the right, with the number being subtracted beneath the starting number.
  - 'Ones: exchange 1 ten for 10 ones. This leaves 5 tens, 12 ones. Now 12 − 5 = 7.'
  - 'Tens: exchange 1 hundred for 10 tens. This leaves 2 hundreds, 15 tens. Now 15 − 8 = 7.'
  - 'Hundreds: exchange 1 thousand for 10 hundreds. This leaves 3 thousands, 12 hundreds. Now 12 − 7 = 5.'
  - 'Thousands: 3 − 0 = 3.'
  answer: 3,577
  note: Leave the empty thousands place of 785 blank or treat it as zero. Always update the top digit you exchanged from.
- heading: Exchanging across zeros
  prompt: Calculate 6,002 − 487 using column subtraction.
  steps:
  - Align the digits from the right, with the number being subtracted beneath the starting number.
  - 'Ones: exchange 1 thousand for 10 hundreds, then 1 hundred for 10 tens, then 1 ten for 10 ones. This leaves 5 thousands, 9 hundreds, 9 tens, 12 ones. Now 12 − 7 = 5.'
  - 'Tens: 9 − 8 = 1.'
  - 'Hundreds: 9 − 4 = 5.'
  - 'Thousands: 5 − 0 = 5.'
  answer: 5,515
  note: A zero cannot give away a unit of its place. Move left to the nearest non-zero digit and exchange through each intervening place.
diagnostic:
- prompt: When setting out 746 − 58 in columns, which digit should be written directly underneath the 4 in 746?
  options:
  - text: '5'
    correct: true
    feedback: 'Correct: both the 4 and the 5 are in the tens column.'
  - text: '8'
    correct: false
    feedback: The 8 belongs in the ones column, underneath the 6.
  - text: '0'
    correct: false
    feedback: The tens digit of 58 is 5.
  - text: Leave the column blank
    correct: false
    feedback: Only the hundreds place of 58 is empty.
- prompt: When calculating 643 − 218, why must you exchange before subtracting the ones?
  options:
  - text: 8 is smaller than 3
    correct: false
    feedback: 8 is greater than 3.
  - text: You must always exchange in the ones column
    correct: false
    feedback: An exchange is only needed if the top amount in the column is too small.
  - text: There are only 3 ones to subtract 8 from
    correct: true
    feedback: 'Correct: exchange one ten for 10 ones, leaving 3 tens and 13 ones.'
  - text: Exchange one hundred directly for one one
    correct: false
    feedback: A hundred must be exchanged into ten tens; here one ten is sufficient.
- prompt: A pupil calculates 532 − 178 as shown. What mistake have they made?
  options:
  - text: The digits are not aligned
    correct: false
    feedback: The ones, tens and hundreds are aligned correctly.
  - text: They should have begun with the hundreds
    correct: false
    feedback: Written column subtraction starts with the ones.
  - text: They have added the two numbers
    correct: false
    feedback: 446 is not the sum of the numbers.
  - text: They subtracted the smaller digit from the larger digit in each column
    correct: true
    feedback: 'Correct: you must subtract the bottom digit from the top digit, exchanging where needed. The correct answer is 354.'
practice:
- heading: Fluency · align and subtract each column
  items:
  - prompt: Use written column subtraction to calculate 865 − 342.
    answer_type: integer
    answer: 523
    solution: |-
      Ones: 5 − 2 = 3.
      Tens: 6 − 4 = 2.
      Hundreds: 8 − 3 = 5.
      Answer: 523.
  - prompt: Use written column subtraction to calculate 6,958 − 2,437.
    answer_type: integer
    answer: 4521
    solution: |-
      Ones: 8 − 7 = 1.
      Tens: 5 − 3 = 2.
      Hundreds: 9 − 4 = 5.
      Thousands: 6 − 2 = 4.
      Answer: 4,521.
  - prompt: Use written column subtraction to calculate 572 − 248.
    answer_type: integer
    answer: 324
    solution: |-
      Ones: exchange 1 ten for 10 ones. This leaves 6 tens, 12 ones. Now 12 − 8 = 4.
      Tens: 6 − 4 = 2.
      Hundreds: 5 − 2 = 3.
      Answer: 324.
    misconceptions:
    - answer: 336
      feedback: Subtract the bottom digit from the top digit, exchanging if needed. Do not simply take the smaller digit from the larger digit.
  - prompt: Use written column subtraction to calculate 943 − 526.
    answer_type: integer
    answer: 417
    solution: |-
      Ones: exchange 1 ten for 10 ones. This leaves 3 tens, 13 ones. Now 13 − 6 = 7.
      Tens: 3 − 2 = 1.
      Hundreds: 9 − 5 = 4.
      Answer: 417.
- heading: Multiple exchanges and different digit lengths
  items:
  - prompt: Use written column subtraction to calculate 834 − 597.
    answer_type: integer
    answer: 237
    solution: |-
      Ones: exchange 1 ten for 10 ones. This leaves 2 tens, 14 ones. Now 14 − 7 = 7.
      Tens: exchange 1 hundred for 10 tens. This leaves 7 hundreds, 12 tens. Now 12 − 9 = 3.
      Hundreds: 7 − 5 = 2.
      Answer: 237.
    misconceptions:
    - answer: 363
      feedback: When the top digit is too small, exchange from the next column instead of reversing the subtraction.
  - prompt: Use written column subtraction to calculate 4,267 − 859.
    answer_type: integer
    answer: 3408
    solution: |-
      Ones: exchange 1 ten for 10 ones. This leaves 5 tens, 17 ones. Now 17 − 9 = 8.
      Tens: 5 − 5 = 0.
      Hundreds: exchange 1 thousand for 10 hundreds. This leaves 3 thousands, 12 hundreds. Now 12 − 8 = 4.
      Thousands: 3 − 0 = 3.
      Answer: 3,408.
  - prompt: Use written column subtraction to calculate 5,321 − 2,786.
    answer_type: integer
    answer: 2535
    solution: |-
      Ones: exchange 1 ten for 10 ones. This leaves 1 tens, 11 ones. Now 11 − 6 = 5.
      Tens: exchange 1 hundred for 10 tens. This leaves 2 hundreds, 11 tens. Now 11 − 8 = 3.
      Hundreds: exchange 1 thousand for 10 hundreds. This leaves 4 thousands, 12 hundreds. Now 12 − 7 = 5.
      Thousands: 4 − 2 = 2.
      Answer: 2,535.
  - prompt: Use written column subtraction to calculate 9,214 − 6,587.
    answer_type: integer
    answer: 2627
    solution: |-
      Ones: exchange 1 ten for 10 ones. This leaves 0 tens, 14 ones. Now 14 − 7 = 7.
      Tens: exchange 1 hundred for 10 tens. This leaves 1 hundreds, 10 tens. Now 10 − 8 = 2.
      Hundreds: exchange 1 thousand for 10 hundreds. This leaves 8 thousands, 11 hundreds. Now 11 − 5 = 6.
      Thousands: 8 − 6 = 2.
      Answer: 2,627.
- heading: Exchange across zeros and larger numbers
  items:
  - prompt: Use written column subtraction to calculate 4,003 − 876.
    answer_type: integer
    answer: 3127
    solution: |-
      Ones: exchange 1 thousand for 10 hundreds, then 1 hundred for 10 tens, then 1 ten for 10 ones. This leaves 3 thousands, 9 hundreds, 9 tens, 13 ones. Now 13 − 6 = 7.
      Tens: 9 − 7 = 2.
      Hundreds: 9 − 8 = 1.
      Thousands: 3 − 0 = 3.
      Answer: 3,127.
  - prompt: Use written column subtraction to calculate 20,001 − 8,796.
    answer_type: integer
    answer: 11205
    solution: |-
      Ones: exchange 1 ten-thousand for 10 thousands, then 1 thousand for 10 hundreds, then 1 hundred for 10 tens, then 1 ten for 10 ones. This leaves 1 ten-thousands, 9 thousands, 9 hundreds, 9 tens, 11 ones. Now 11 − 6 = 5.
      Tens: 9 − 9 = 0.
      Hundreds: 9 − 7 = 2.
      Thousands: 9 − 8 = 1.
      Ten-thousands: 1 − 0 = 1.
      Answer: 11,205.
  - prompt: Use written column subtraction to calculate 60,205 − 7,897.
    answer_type: integer
    answer: 52308
    solution: |-
      Ones: exchange 1 hundred for 10 tens, then 1 ten for 10 ones. This leaves 1 hundreds, 9 tens, 15 ones. Now 15 − 7 = 8.
      Tens: 9 − 9 = 0.
      Hundreds: exchange 1 ten-thousand for 10 thousands, then 1 thousand for 10 hundreds. This leaves 5 ten-thousands, 9 thousands, 11 hundreds. Now 11 − 8 = 3.
      Thousands: 9 − 7 = 2.
      Ten-thousands: 5 − 0 = 5.
      Answer: 52,308.
  - prompt: Use written column subtraction to calculate 400,000 − 68,493.
    answer_type: integer
    answer: 331507
    solution: |-
      Ones: exchange 1 hundred-thousand for 10 ten-thousands, then 1 ten-thousand for 10 thousands, then 1 thousand for 10 hundreds, then 1 hundred for 10 tens, then 1 ten for 10 ones. This leaves 3 hundred-thousands, 9 ten-thousands, 9 thousands, 9 hundreds, 9 tens, 10 ones. Now 10 − 3 = 7.
      Tens: 9 − 9 = 0.
      Hundreds: 9 − 4 = 5.
      Thousands: 9 − 8 = 1.
      Ten-thousands: 9 − 6 = 3.
      Hundred-thousands: 3 − 0 = 3.
      Answer: 331,507.
challenge:
  prompt: The squares in this column subtraction each represent a missing digit. Find the missing tens digit in 6□3 and the missing ones digit in 27□ if the answer is 389.
  answer_type: multi_part
  parts:
  - label: Missing tens digit in 6□3
    answer_type: integer
    answer: 6
  - label: Missing ones digit in 27□
    answer_type: integer
    answer: 4
  solution: |-
    Ones: to get 9 from the ones column, we must exchange a ten to make 13 ones. 13 − □ = 9, so the missing ones digit is 4.
    Tens: one ten has already been exchanged away. To get 8 after subtracting 7 tens, we need 15 tens, which means exchanging one hundred. The original tens digit must be 6: 6 − 1 + 10 = 15.
    Hundreds: after exchanging one hundred, 5 − 2 = 3.
    Check: 663 − 274 = 389.
related:
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Recognise place-value columns and understand the equivalence between one larger unit and ten smaller units.
- kind: Prerequisite
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Use mental subtraction facts and estimate to check if an answer is sensible.
- kind: Related skill
  title: Addition and Subtraction Word Problems
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--addition-and-subtraction-word-problems
  description: Identify the operation needed and apply written subtraction to contextual questions.
- kind: Related skill
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Use the inverse relationship between addition and subtraction to find missing values.
- kind: Related skill
  title: Adding and Subtracting Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--adding-and-subtracting-decimals
  description: Apply place-value exchanges to decimal subtraction.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall integer place value and subtraction facts. One ten is equivalent to ten ones; one hundred is equivalent to ten tens.</p></div>
  <p><strong>Column subtraction</strong> is a written method for finding a difference. In this episode, the starting whole number is at least as large as the number being subtracted.</p>
  <h3 style="margin-top:18px">Set out the calculation</h3>
  <ul><li>Write the starting number on top. Align the number being subtracted beneath it, with ones beneath ones, tens beneath tens, and so on.</li><li>Draw a line underneath. Work from the ones column on the right towards the left.</li><li>Subtract the bottom digit from the top value in each column. If the top value is too small, exchange one unit from the next column to the left for ten units of the current place. If that column has zero, exchange through the intervening places first.</li></ul>
  <h3 style="margin-top:18px">Exchange when there are not enough ones</h3>
  <p>For 582 − 247, we cannot subtract 7 ones from 2 ones without exchanging. Exchange one of the 8 tens for 10 ones. There are now 7 tens and 12 ones.</p>
  <figure data-cs-target="knowledge1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">H = hundreds, T = tens, O = ones. Crossed-out digits have exchanged; their new values are shown in red.</figcaption><div role="img" aria-label="Column subtraction, right aligned: 582 minus 247. Answer: 335. After exchanges the changed top entries are: 7 in the 10 place, 12 in the 1 place."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><thead><tr><th scope="col"></th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">H</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">T</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">O</th></tr></thead><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">12</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>8</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>2</s></td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td></tr></tbody></table></div></figure>
  <p>Ones: 12 − 7 = 5. Tens: 7 − 4 = 3. Hundreds: 5 − 2 = 3.</p>
  <div class="tip"><strong>Exchanging keeps the same total value.</strong><p>500 + 80 + 2 = 500 + 70 + 12. We have changed how 582 is represented without changing the number itself.</p></div>
  <h3 style="margin-top:18px">Exchange across zeros</h3>
  <p>If the next column to the left is zero, look further left to find the nearest column with a non-zero value. Exchange through each intervening place in turn. For 3,001 − 286, first exchange one thousand for 10 hundreds; then one hundred for 10 tens; then one ten for 10 ones. That leaves 2 thousands, 9 hundreds, 9 tens and 11 ones.</p>
  <figure data-cs-target="knowledge2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Exchange from the thousands, through the hundreds and tens, into the ones.</figcaption><div role="img" aria-label="Column subtraction, right aligned: 3001 minus 286. Answer: 2715. After exchanges the changed top entries are: 2 in the 1,000 place, 9 in the 100 place, 9 in the 10 place, 11 in the 1 place."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><thead><tr><th scope="col"></th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">TH</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">H</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">T</th><th scope="col" style="font-size:.75rem;color:#53677a;text-align:center;padding:3px">O</th></tr></thead><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">11</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>3</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>0</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>0</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>1</s></td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td></tr></tbody></table></div></figure>
  <h3 style="margin-top:18px">Check that the answer is sensible</h3>
  <p>Use a mental check or estimate. For 3,001 − 286, subtracting about 300 from 3,000 gives about 2,700. The exact answer 2,715 is reasonable.</p>
  <div class="warning"><strong>Common mistake:</strong> Do not simply subtract the smaller digit from the larger digit in a column. The top number is the starting value and the lower number is the amount being removed. Exchange whenever the top value is too small.</div>
</div>
<div id="cs-diagram-bank">
  <h3>Column subtraction diagrams</h3>
  <p>Each diagram is labelled with the worked example or question it belongs to. Use the column method on paper before checking your answer.</p>
  <figure data-cs-target="example1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 1</figcaption><div role="img" aria-label="Column subtraction, right aligned: 764 minus 321. Answer: 443."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td></tr></tbody></table></div></figure><figure data-cs-target="example2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 2</figcaption><div role="img" aria-label="Column subtraction, right aligned: 582 minus 247. Answer: 335. After exchanges the changed top entries are: 7 in the 10 place, 12 in the 1 place."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">12</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>8</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>2</s></td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td></tr></tbody></table></div></figure><figure data-cs-target="example3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 3</figcaption><div role="img" aria-label="Column subtraction, right aligned: 4362 minus 785. Answer: 3577. After exchanges the changed top entries are: 3 in the 1,000 place, 12 in the 100 place, 15 in the 10 place, 12 in the 1 place."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">12</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">15</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">12</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>4</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>3</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>6</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>2</s></td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">7</td></tr></tbody></table></div></figure><figure data-cs-target="example4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Worked example 4</figcaption><div role="img" aria-label="Column subtraction, right aligned: 6002 minus 487. Answer: 5515. After exchanges the changed top entries are: 5 in the 1,000 place, 9 in the 100 place, 9 in the 10 place, 12 in the 1 place."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:.8rem;color:#a23742;font-weight:750;line-height:1.1">12</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>6</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>0</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>0</s></td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;color:#8291a0;"><s>2</s></td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">5</td></tr></tbody></table></div></figure><figure data-cs-target="diagnostic3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Pupil’s incorrect calculation</figcaption><div role="img" aria-label="Column subtraction, right aligned: 532 minus 178. Answer: 446."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">1</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">6</td></tr></tbody></table></div></figure><figure data-cs-target="practice1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 1</figcaption><div role="img" aria-label="Column subtraction, right aligned: 865 minus 342. Answer blank."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-cs-target="practice2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 2</figcaption><div role="img" aria-label="Column subtraction, right aligned: 6958 minus 2437. Answer blank."><table aria-hidden="true" style="width:min(100%,180px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-cs-target="practice3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 3</figcaption><div role="img" aria-label="Column subtraction, right aligned: 572 minus 248. Answer blank."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">8</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-cs-target="practice4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Question 4</figcaption><div role="img" aria-label="Column subtraction, right aligned: 943 minus 526. Answer blank."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">9</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">4</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">5</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">&nbsp;</td></tr></tbody></table></div></figure><figure data-cs-target="challenge" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:8px 12px 10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:4px">Thinking hard</figcaption><div role="img" aria-label="Column subtraction, right aligned: 6□3 minus 27□. Answer: 389."><table aria-hidden="true" style="width:min(100%,144px);margin:4px auto 0;border-collapse:collapse;table-layout:fixed"><tbody><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">6</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">□</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">3</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">−</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">2</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">7</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;font-size:1.2rem;line-height:1.2;color:#132b45;font-weight:700;">□</td></tr><tr><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e">&nbsp;</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">3</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">8</td><td style="text-align:center;vertical-align:middle;padding:3px 1px;font-variant-numeric:tabular-nums;border-top:2px solid #23445e;color:#075d55;font-size:1.2rem;font-weight:750;line-height:1.3">9</td></tr></tbody></table></div></figure>
</div>
<script>
/* Move authored figures next to the matching prompt using the shared layout.
   If JavaScript is unavailable, the labelled diagram bank remains visible. */
(function() {
  function placeFigures() {
    var bank = document.getElementById('cs-diagram-bank');
    if (!bank) return;
    var map = {example: ['#examples .example', '.prompt'], diagnostic: ['#check .quiz-card', '.quiz-title'], practice: ['#practice .question', '.question-header']};
    Array.from(bank.querySelectorAll('figure[data-cs-target]')).forEach(function(fig) {
      var key = fig.getAttribute('data-cs-target');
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
    if (!bank.querySelector('figure[data-cs-target]')) bank.hidden = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFigures);
  else placeFigures();
})();
</script>
