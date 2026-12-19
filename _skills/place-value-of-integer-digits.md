---
layout: skill
title: Place Value of Integer Digits
skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
objective: Identify the position and value of each digit in a whole number, including numbers with repeated digits and zeros.
hero:
  left: 6 hundreds
  right: '600'
  caption: A digit’s value depends on its place
video_id: ''
video_title: Finding the place and value of integer digits
video_plan:
- 'Retrieve reading a whole number in digits and words: 24,306.'
- Introduce a place-value chart from ones to millions. Read from right to left and identify each column; every step left is worth ten times as much.
- Model the difference between a digit, its place and its value using 4,682. The digit 6 is in the hundreds place and has a value of 600.
- Show repeated digits and placeholders using 505,050. Explain why identical digits in different columns can have different values, and why zero is still a digit in a number.
- 'Pause and try: find the value of the 7 in 2,070,451 and the digit in the ten-thousands place of 684,120. Reveal 70,000 and 8 respectively.'
examples:
- heading: Digit, place and value
  prompt: What is the value of the digit 7 in 3,742?
  steps:
  - Find the digit 7.
  - Reading from the right, the places are ones, tens, hundreds, thousands.
  - The digit 7 is in the hundreds place. 7 × 100 = 700.
  answer: '700'
  note: The digit is 7, the place is hundreds, and its value is 700.
- heading: Finding a digit from its place
  prompt: Which digit is in the ten-thousands place of 583,260?
  steps:
  - Start at the right with ones.
  - 'Move left: tens, hundreds, thousands, ten-thousands.'
  - The fifth digit from the right is 8.
  answer: '8'
  note: This question asks for the digit, not its value (80,000).
- heading: Repeated digits
  prompt: Find the value of each 4 in 4,034,002.
  steps:
  - 'The 4 on the left is in the millions place: 4 × 1,000,000.'
  - 'The other 4 is in the thousands place: 4 × 1,000.'
  answer: 4,000,000 and 4,000
  note: The digits are identical, but their values are different.
- heading: Using zeros as placeholders
  prompt: Write the number with 5 hundred-thousands, 3 thousands, 8 tens and 2 ones, and zeros in all other places.
  steps:
  - 'Start with six places: hundred-thousands, ten-thousands, thousands, hundreds, tens, ones.'
  - 'Put the named digits into their places: 5 | 0 | 3 | 0 | 8 | 2.'
  - Write all six digits in order.
  answer: 503,082
  note: Do not leave a blank when a place has no value. Write a zero.
diagnostic:
- prompt: What is the value of the digit 6 in 4,618?
  options:
  - text: '6'
    correct: false
    feedback: This is the digit itself. The question asks for its value.
  - text: '60'
    correct: false
    feedback: The tens digit is 1. The digit 6 is one place further left.
  - text: '600'
    correct: true
    feedback: 'Correct: 6 is in the hundreds place, so its value is 600.'
  - text: 6,000
    correct: false
    feedback: The thousands digit is 4. The 6 is in the hundreds place.
- prompt: Which digit is in the thousands place of 705,082?
  options:
  - text: '5'
    correct: true
    feedback: 'Correct: the fourth digit from the right is 5.'
  - text: '7'
    correct: false
    feedback: The 7 is in the hundred-thousands place.
  - text: '0'
    correct: false
    feedback: Count four places from the right; do not skip zeros.
  - text: 5,000
    correct: false
    feedback: That is the value of the digit. The question asks for the digit itself.
- prompt: In 303,030, which 3 has a value of 3,000?
  options:
  - text: The first 3 from the left
    correct: false
    feedback: That 3 is in the hundred-thousands place and is worth 300,000.
  - text: The last 3 from the left
    correct: false
    feedback: That 3 is in the tens place and is worth 30.
  - text: All of them
    correct: false
    feedback: Their digit is the same, but their values depend on their positions.
  - text: The middle 3
    correct: true
    feedback: 'Correct: the middle 3 is in the thousands place, worth 3,000.'
practice:
- heading: Fluency · ones to thousands
  items:
  - prompt: What is the value of the digit 8 in 82?
    answer_type: integer
    answer: 80
    solution: '8 is in the tens place: 8 × 10 = 80.'
    misconceptions:
    - answer: 8
      feedback: 8 is the digit. It represents eight tens.
  - prompt: What is the value of the digit 5 in 5,314?
    answer_type: integer
    answer: 5000
    solution: '5 is in the thousands place: 5 × 1,000 = 5,000.'
    misconceptions:
    - answer: 500
      feedback: The hundreds digit is 3. The 5 represents five thousands.
  - prompt: Which digit is in the hundreds place of 9,726?
    answer_type: integer
    answer: 7
    solution: 'The hundreds place is the third digit from the right: 7.'
    misconceptions:
    - answer: 700
      feedback: 700 is its value. The digit itself is 7.
  - prompt: In 4,163, which place is occupied by the digit 1?
    answer_type: text
    answer: hundreds
    accepted:
    - hundred
    - hundreds place
    - hundred place
    - the hundreds place
    - the hundred place
    - 100s
    - 100s place
    input_hint: Write the name of the place, e.g. hundreds.
    solution: The third digit from the right, 1, is in the hundreds place.
- heading: Larger numbers · zeros and repeated digits
  items:
  - prompt: What is the value of the digit 7 in 701,028?
    answer_type: integer
    answer: 700000
    solution: '7 is in the hundred-thousands place: 7 × 100,000 = 700,000.'
  - prompt: Which digit is in the ten-thousands place of 805,416?
    answer_type: integer
    answer: 0
    solution: 'Count from the right: 6 ones, 1 ten, 4 hundreds, 5 thousands, 0 ten-thousands. The digit is 0.'
    misconceptions:
    - answer: 5
      feedback: 5 is the thousands digit. Move one place further left.
  - prompt: In 266,419, what is the value of the first 6 from the left?
    answer_type: integer
    answer: 60000
    solution: 'The first 6 is in the ten-thousands place: 6 × 10,000 = 60,000.'
    misconceptions:
    - answer: 6000
      feedback: That is the value of the second 6, not the first.
  - prompt: In 2,040,040, what is the value of the last 4 from the left?
    answer_type: integer
    answer: 40
    solution: 'The last 4 is in the tens place: 4 × 10 = 40.'
    misconceptions:
    - answer: 40000
      feedback: That is the value of the first 4, not the last.
- heading: Applying place value
  items:
  - prompt: Write the number with 8 thousands, 2 hundreds, no tens and 7 ones.
    answer_type: integer
    answer: 8207
    solution: 'Place the digits in order: 8 | 2 | 0 | 7 → 8,207.'
    misconceptions:
    - answer: 827
      feedback: Use a zero to fill the empty tens place.
  - prompt: 'Write the number: 6,000,000 + 300,000 + 4,000 + 50 + 1.'
    answer_type: integer
    answer: 6304051
    solution: 'Put the digits in their places: 6 | 3 | 0 | 4 | 0 | 5 | 1 → 6,304,051.'
  - prompt: For the number 9,280,519, give the value of each 9.
    answer_type: multi_part
    parts:
    - label: First 9 from the left
      answer_type: integer
      answer: 9000000
    - label: Last 9 from the left
      answer_type: integer
      answer: 9
    solution: The first 9 is in the millions place and is worth 9,000,000. The last 9 is in the ones place and is worth 9.
  - prompt: A number contains four millions, six ten-thousands, two hundreds and three ones. Every other digit is zero. Write the number.
    answer_type: integer
    answer: 4060203
    solution: 'Use the seven columns: 4 | 0 | 6 | 0 | 2 | 0 | 3 → 4,060,203.'
challenge:
  prompt: A six-digit number contains exactly two 4s. Together they have a value of 40,040. The hundred-thousands digit is 1, the thousands digit is 0, the ones digit is 3, and the hundreds digit is twice the ones digit. What is the number?
  answer_type: integer
  answer: 140643
  solution: |-
    The two 4s must be worth 40,000 and 40, so they occupy the ten-thousands and tens places.
    The hundreds digit is 2 × 3 = 6.
    Fill all six places: 1 | 4 | 0 | 6 | 4 | 3.
    The number is 140,643.
related:
- kind: Prerequisite
  title: Reading and Writing Integers
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--reading-and-writing-integers
  description: Read and record whole numbers accurately before identifying individual digit values.
- kind: Next skill
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Continue the chart to the right of the decimal point to find tenths, hundredths and smaller place values.
- kind: Related skill
  title: Comparing and Ordering Integers
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-integers
  description: Compare digits starting with the largest place value.
- kind: Related skill
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Use place value to partition numbers and calculate mentally.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>You should be able to read and write whole numbers in words and digits. For example, 24,306 reads as twenty-four thousand three hundred and six.</p></div>
  <p>The <strong>place</strong> of a digit is its position in a number. The <strong>value</strong> of a digit depends on that position.</p>
  <p>Look at the whole number <strong>2,583,746</strong>. The chart shows the place of each digit and the amount it represents.</p>
  <div style="overflow-x:auto;margin:14px 0;border-radius:8px" tabindex="0" aria-label="Scrollable place-value chart"><table style="width:100%;min-width:480px;border-collapse:collapse;table-layout:fixed;text-align:center;font-variant-numeric:tabular-nums"><thead><tr><th scope="col" style="width:60px;color:#53677a;font-size:.75rem">Place</th><th scope="col" style="background:#e1edf8;color:#132b45;padding:8px 5px;border:1px solid #b1cce2;font-size:.76rem;line-height:1.3">Millions</th><th scope="col" style="background:#e1edf8;color:#132b45;padding:8px 5px;border:1px solid #b1cce2;font-size:.76rem;line-height:1.3">Hundred-<wbr>thousands</th><th scope="col" style="background:#e1edf8;color:#132b45;padding:8px 5px;border:1px solid #b1cce2;font-size:.76rem;line-height:1.3">Ten-<wbr>thousands</th><th scope="col" style="background:#e1edf8;color:#132b45;padding:8px 5px;border:1px solid #b1cce2;font-size:.76rem;line-height:1.3">Thousands</th><th scope="col" style="background:#e1edf8;color:#132b45;padding:8px 5px;border:1px solid #b1cce2;font-size:.76rem;line-height:1.3">Hundreds</th><th scope="col" style="background:#e1edf8;color:#132b45;padding:8px 5px;border:1px solid #b1cce2;font-size:.76rem;line-height:1.3">Tens</th><th scope="col" style="background:#e1edf8;color:#132b45;padding:8px 5px;border:1px solid #b1cce2;font-size:.76rem;line-height:1.3">Ones</th></tr></thead><tbody><tr><th scope="row" style="font-size:.82rem;color:#53677a">Digit</th><td style="font-weight:750;font-size:1.35rem;color:#132b45;background:#fff;border:1px solid #b1cce2;padding:10px 4px">2</td><td style="font-weight:750;font-size:1.35rem;color:#132b45;background:#fff;border:1px solid #b1cce2;padding:10px 4px">5</td><td style="font-weight:750;font-size:1.35rem;color:#132b45;background:#fff;border:1px solid #b1cce2;padding:10px 4px">8</td><td style="font-weight:750;font-size:1.35rem;color:#132b45;background:#fff;border:1px solid #b1cce2;padding:10px 4px">3</td><td style="font-weight:750;font-size:1.35rem;color:#075d55;background:#dff4ef;border:1px solid #b1cce2;padding:10px 4px">7</td><td style="font-weight:750;font-size:1.35rem;color:#132b45;background:#fff;border:1px solid #b1cce2;padding:10px 4px">4</td><td style="font-weight:750;font-size:1.35rem;color:#132b45;background:#fff;border:1px solid #b1cce2;padding:10px 4px">6</td></tr><tr><th scope="row" style="font-size:.82rem;color:#53677a">Value</th><td style="background:#f3f8fd;border:1px solid #b1cce2;padding:8px 4px;font-size:.82rem">2,000,000</td><td style="background:#f3f8fd;border:1px solid #b1cce2;padding:8px 4px;font-size:.82rem">500,000</td><td style="background:#f3f8fd;border:1px solid #b1cce2;padding:8px 4px;font-size:.82rem">80,000</td><td style="background:#f3f8fd;border:1px solid #b1cce2;padding:8px 4px;font-size:.82rem">3,000</td><td style="background:#f3f8fd;border:1px solid #b1cce2;padding:8px 4px;font-size:.82rem">700</td><td style="background:#f3f8fd;border:1px solid #b1cce2;padding:8px 4px;font-size:.82rem">40</td><td style="background:#f3f8fd;border:1px solid #b1cce2;padding:8px 4px;font-size:.82rem">6</td></tr></tbody></table></div>
  <div class="tip"><strong>Digit, place and value are different.</strong><p>In 2,583,746 the digit <strong>7</strong> is in the <strong>hundreds</strong> place, so its value is <strong>700</strong>.</p></div>
  <h3 style="margin-top:18px">Find a place by counting from the right</h3>
  <p>Begin with ones (also called units). Moving one column to the left makes the place worth <strong>ten times as much</strong>.</p>
  <div style="overflow-x:auto;margin:14px 0;border:1px solid #c7ddef;border-radius:12px;background:#f3f8fd;padding:12px" tabindex="0" aria-label="Place value increases tenfold from right to left">
    <div style="display:grid;grid-template-columns:1fr auto 1fr auto 1fr auto 1fr;min-width:320px;text-align:center;align-items:center;gap:4px">
      <div><strong>1,000</strong><p class="under small">Thousands</p></div><span style="color:#185ea7;font-weight:700">← ×10</span>
      <div><strong>100</strong><p class="under small">Hundreds</p></div><span style="color:#185ea7;font-weight:700">← ×10</span>
      <div><strong>10</strong><p class="under small">Tens</p></div><span style="color:#185ea7;font-weight:700">← ×10</span>
      <div><strong>1</strong><p class="under small">Ones</p></div>
    </div>
  </div>
  <p>To find a digit's <strong>value</strong>, multiply the digit by the value of its place. For instance, the 8 in 83,106 represents 8 × 10,000 = 80,000.</p>
  <h3 style="margin-top:18px">Zeros and repeated digits</h3>
  <p>In <strong>404,040</strong>, all three 4s are the same digit but have different values.</p>
  <div style="overflow-x:auto;margin:14px 0" tabindex="0" aria-label="Repeated fours in 404,040 have values 400,000, 4,000 and 40">
    <table style="width:100%;border-collapse:collapse;table-layout:fixed;text-align:center">
      <thead><tr><th scope="col" style="color:#154e89;background:#e1edf8;padding:8px;border:1px solid #b1cce2">First 4</th><th scope="col" style="color:#075d55;background:#e0f3ef;padding:8px;border:1px solid #b1cce2">Second 4</th><th scope="col" style="color:#154e89;background:#e1edf8;padding:8px;border:1px solid #b1cce2">Third 4</th></tr></thead>
      <tbody><tr><td style="font-weight:750;background:#f3f8fd;padding:12px 3px;border:1px solid #b1cce2">400,000</td><td style="font-weight:750;background:#f3f8fd;padding:12px 3px;border:1px solid #b1cce2">4,000</td><td style="font-weight:750;background:#f3f8fd;padding:12px 3px;border:1px solid #b1cce2">40</td></tr></tbody>
    </table>
  </div>
  <p>Each zero has a value of zero but is essential as a <strong>placeholder</strong>. For example, the 8 in 8,035 is worth 8,000. In 835 it is worth 800.</p>
  <h3 style="margin-top:18px">Partitioning by place value</h3>
  <p>Write a number as the sum of the values of its digits. For example:</p><div class="tip" style="text-align:center;font-weight:700">305,082 = 300,000 + 5,000 + 80 + 2</div>
  <p>The terms for the zero digits can be left out of the sum, but their positions must be kept when writing the number in digits.</p>
  <div class="warning"><strong>Common mistake:</strong> The hundreds digit of 51,406 is 4, not 400. If asked for the <em>digit</em>, give 4; if asked for its <em>value</em>, give 400.</div>
</div>
