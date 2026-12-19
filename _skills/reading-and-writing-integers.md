---
layout: skill
title: Reading and Writing Integers
skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--reading-and-writing-integers
objective: Read and write whole numbers from zero to millions, converting between digits and words accurately, including numbers containing zeros.
hero:
  left: '42'
  right: forty-two
  caption: Two ways to write the same number
video_id: ''
video_title: Reading and writing whole numbers in digits and words
video_plan:
- Introduce digits and words as two representations of the same number. Read 0, 37 and 306 aloud.
- Show how to split large numbers into groups of three digits from the right. Read 24,615 by naming the thousands group and then the final group.
- 'Model writing a number in digits: seventy-two thousand and nineteen → 72 | 019 → 72,019. Explain why the zeros matter.'
- 'Extend the method to millions: 4,007,030. Read the groups from left to right, without saying empty groups.'
- 'Pause and try in both directions: write 63,004 in words and eight hundred and six thousand and nine in digits. Reveal the answers and explain the zeros.'
examples:
- heading: Reading a three-digit number
  prompt: Write 406 in words.
  steps:
  - 'Read the hundreds: four hundred.'
  - 'Read the remaining two digits: six.'
  - Use “and” before the six. Do not read the zero separately.
  answer: four hundred and six
  note: The zero shows that there are no tens.
- heading: Reading thousands
  prompt: Write 38,217 in words.
  steps:
  - 'Split into groups: 38 | 217.'
  - Read 38 as thirty-eight, then say thousand.
  - Read 217 as two hundred and seventeen.
  answer: thirty-eight thousand two hundred and seventeen
  note: Read each group as an ordinary number.
- heading: Writing digits with zeros
  prompt: Write seventy-two thousand and nineteen in digits.
  steps:
  - 'Write the thousands group: 72.'
  - The final group must have three digits. Write nineteen as 019.
  - 'Join the groups: 72 | 019.'
  answer: 72,019
  note: 72,19 is not correctly grouped; 72,190 would mean a different number.
- heading: Reading millions
  prompt: Write 4,007,030 in words.
  steps:
  - 'Split into groups: 4 | 007 | 030.'
  - 'Read the first group: four million.'
  - 'Read the second group: seven thousand.'
  - 'Read the last group: thirty.'
  answer: four million seven thousand and thirty
  note: The zeros keep the digits in the correct positions; do not say them individually.
diagnostic:
- prompt: Which is 205 written in words?
  options:
  - text: two hundred and fifty
    correct: false
    feedback: Fifty is 50, not 5. Read the final two digits as five.
  - text: two thousand and five
    correct: false
    feedback: Two thousand requires a thousands group. Here there are two hundreds.
  - text: two hundred and five
    correct: true
    feedback: 'Correct: 205 has two hundreds, no tens and five ones.'
  - text: twenty-five
    correct: false
    feedback: Twenty-five is 25. Do not drop the zero in 205.
- prompt: Write six thousand and forty in digits.
  options:
  - text: 6,040
    correct: true
    feedback: 'Correct: write 6 | 040. The final group must have three digits.'
  - text: 6,400
    correct: false
    feedback: This reads six thousand four hundred. Forty is 40, not 400.
  - text: '640'
    correct: false
    feedback: This is six hundred and forty, not six thousand and forty.
  - text: 6,004
    correct: false
    feedback: This reads six thousand and four. Forty needs a zero after the 4.
- prompt: How is 3,000,216 written in words?
  options:
  - text: three thousand two hundred and sixteen
    correct: false
    feedback: The first group is millions, not thousands.
  - text: three million two hundred and sixteen thousand
    correct: false
    feedback: The middle group is 000 and the last group is 216.
  - text: three million two thousand and sixteen
    correct: false
    feedback: The middle group is empty. Read 216 as one group.
  - text: three million two hundred and sixteen
    correct: true
    feedback: 'Correct: 3 | 000 | 216. Skip the empty thousands group.'
practice:
- heading: Fluency · numbers up to 1,000
  items:
  - prompt: Write 0 in words.
    answer_type: text
    answer: zero
    accepted:
    - zero.
    input_hint: Write the number in words.
    solution: 0 is read as zero.
  - prompt: Write sixty-eight in digits.
    answer_type: text
    answer: '68'
    accepted: []
    input_hint: Enter digits, with or without thousands separators.
    solution: Sixty means 60; eight means 8. The digits are 68.
  - prompt: Write 306 in words.
    answer_type: text
    answer: three hundred and six
    accepted:
    - three hundred and six.
    - three hundred six
    - three hundred six.
    input_hint: Write the number in words.
    solution: 'Read 3 hundreds, then 6. The zero is not spoken: three hundred and six.'
  - prompt: Write nine hundred and forty-two in digits.
    answer_type: text
    answer: '942'
    accepted: []
    input_hint: Enter digits, with or without thousands separators.
    solution: Nine hundred = 900; forty-two = 42. Write 942.
- heading: Thousands · keep the zeros
  items:
  - prompt: Write 4,825 in words.
    answer_type: text
    answer: four thousand eight hundred and twenty-five
    accepted:
    - four thousand eight hundred and twenty five
    - four thousand eight hundred and twenty five.
    - four thousand eight hundred and twenty-five.
    - four thousand eight hundred twenty five
    - four thousand eight hundred twenty five.
    - four thousand eight hundred twenty-five
    - four thousand eight hundred twenty-five.
    - four thousand, eight hundred and twenty five
    - four thousand, eight hundred and twenty five.
    - four thousand, eight hundred and twenty-five
    - four thousand, eight hundred and twenty-five.
    - four thousand, eight hundred twenty five
    - four thousand, eight hundred twenty five.
    - four thousand, eight hundred twenty-five
    - four thousand, eight hundred twenty-five.
    input_hint: Write the number in words.
    solution: 4 | 825 → four thousand eight hundred and twenty-five.
  - prompt: Write eleven thousand and seventy in digits.
    answer_type: text
    answer: '11070'
    accepted:
    - 11,070
    - 11 070
    input_hint: Enter digits, with or without thousands separators.
    solution: 11 | 070 → 11,070. The final group is 070, not 700.
  - prompt: Write 60,504 in words.
    answer_type: text
    answer: sixty thousand five hundred and four
    accepted:
    - sixty thousand five hundred and four.
    - sixty thousand five hundred four
    - sixty thousand five hundred four.
    - sixty thousand, five hundred and four
    - sixty thousand, five hundred and four.
    - sixty thousand, five hundred four
    - sixty thousand, five hundred four.
    input_hint: Write the number in words.
    solution: 60 | 504 → sixty thousand five hundred and four.
  - prompt: Write three hundred and two thousand and nine in digits.
    answer_type: text
    answer: '302009'
    accepted:
    - 302,009
    - 302 009
    input_hint: Enter digits, with or without thousands separators.
    solution: 302 | 009 → 302,009. The last group contains three digits.
- heading: Millions · apply the method
  items:
  - prompt: Write 1,200,000 in words.
    answer_type: text
    answer: one million two hundred thousand
    accepted:
    - one million two hundred thousand.
    - one million, two hundred thousand
    - one million, two hundred thousand.
    input_hint: Write the number in words.
    solution: 1 | 200 | 000 → one million two hundred thousand. Do not read the empty final group.
  - prompt: Write five million and sixteen in digits.
    answer_type: text
    answer: '5000016'
    accepted:
    - 5,000,016
    - 5 000 016
    input_hint: Enter digits, with or without thousands separators.
    solution: 5 | 000 | 016 → 5,000,016. The middle group is empty, and the final group is 016.
  - prompt: A town’s annual visitor total is 7,090,040. Write this number in words.
    answer_type: text
    answer: seven million ninety thousand and forty
    accepted:
    - seven million ninety thousand and forty.
    - seven million ninety thousand forty
    - seven million ninety thousand forty.
    - seven million ninety thousand, and forty
    - seven million ninety thousand, and forty.
    - seven million ninety thousand, forty
    - seven million ninety thousand, forty.
    - seven million, ninety thousand and forty
    - seven million, ninety thousand and forty.
    - seven million, ninety thousand forty
    - seven million, ninety thousand forty.
    - seven million, ninety thousand, and forty
    - seven million, ninety thousand, and forty.
    - seven million, ninety thousand, forty
    - seven million, ninety thousand, forty.
    input_hint: Write the number in words.
    solution: 7 | 090 | 040 → seven million ninety thousand and forty.
  - prompt: A report states a total of twenty-four million six thousand three hundred and eight. Write this number in digits.
    answer_type: text
    answer: '24006308'
    accepted:
    - 24,006,308
    - 24 006 308
    input_hint: Enter digits, with or without thousands separators.
    solution: 24 | 006 | 308 → 24,006,308.
challenge:
  prompt: Aisha reads 2,045,007 as “two million four hundred and five thousand and seven”. Correct her reading, then write the number that Aisha actually said in digits.
  answer_type: multi_part
  parts:
  - label: Correct number in words
    answer_type: text
    answer: two million forty-five thousand and seven
    accepted:
    - two million forty five thousand and seven
    - two million forty five thousand and seven.
    - two million forty five thousand seven
    - two million forty five thousand seven.
    - two million forty five thousand, and seven
    - two million forty five thousand, and seven.
    - two million forty five thousand, seven
    - two million forty five thousand, seven.
    - two million forty-five thousand and seven.
    - two million forty-five thousand seven
    - two million forty-five thousand seven.
    - two million forty-five thousand, and seven
    - two million forty-five thousand, and seven.
    - two million forty-five thousand, seven
    - two million forty-five thousand, seven.
    - two million, forty five thousand and seven
    - two million, forty five thousand and seven.
    - two million, forty five thousand seven
    - two million, forty five thousand seven.
    - two million, forty five thousand, and seven
    - two million, forty five thousand, and seven.
    - two million, forty five thousand, seven
    - two million, forty five thousand, seven.
    - two million, forty-five thousand and seven
    - two million, forty-five thousand and seven.
    - two million, forty-five thousand seven
    - two million, forty-five thousand seven.
    - two million, forty-five thousand, and seven
    - two million, forty-five thousand, and seven.
    - two million, forty-five thousand, seven
    - two million, forty-five thousand, seven.
    input_hint: Write the number in words.
  - label: Number Aisha actually said in digits
    answer_type: text
    answer: '2405007'
    accepted:
    - 2,405,007
    - 2 405 007
    input_hint: Enter digits, with or without thousands separators.
  solution: |-
    2 | 045 | 007 reads “two million forty-five thousand and seven”.
    Aisha said “four hundred and five thousand”, so her middle group is 405 rather than 045.
    Her words represent 2 | 405 | 007 = 2,405,007.
related:
- kind: Next skill
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Identify the value of each digit according to its position.
- kind: Related skill
  title: Comparing and Ordering Integers
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-integers
  description: Use the digits to determine which whole number is greater.
- kind: Related skill
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Extend place-value knowledge to digits after the decimal point.
---

<div class="knowledge-text">
  <div class="recap"><strong>Before you start</strong><p>This is an entry skill. You only need to recognise digits 0–9 and know the names of the smaller counting numbers.</p></div>
  <p>An <strong>integer</strong> is a whole number: it has no fractional part. Integers include zero, positive whole numbers and negative whole numbers. In this skill, we focus on zero and positive whole numbers.</p>
  <p><strong>Digits</strong> are the symbols from 0 to 9. A number can be written in digits (e.g. 326) or in words (three hundred and twenty-six).</p>
  <h3 style="margin-top:18px">Reading larger numbers</h3>
  <p>Separate the digits into <strong>groups of three</strong>, starting from the right. Read the groups from left to right, naming millions and thousands when needed.</p>
  <div style="margin:16px 0;overflow:hidden;border:1px solid #c7ddef;border-radius:12px;background:#f3f8fd;padding:14px">
    <table style="width:100%;table-layout:fixed;border-collapse:separate;border-spacing:4px;text-align:center" aria-label="Reading 2,045,307 as two million forty-five thousand three hundred and seven">
      <thead><tr><th scope="col" style="color:#185ea7;font-size:.82rem">Millions</th><th scope="col" style="color:#087b70;font-size:.82rem">Thousands</th><th scope="col" style="color:#53677a;font-size:.82rem">Ones</th></tr></thead>
      <tbody><tr style="font-size:clamp(1.1rem,3vw,2rem);font-weight:750;font-variant-numeric:tabular-nums"><td style="background:#e2efff;border-radius:7px;padding:8px 2px;color:#154e89">2</td><td style="background:#dff4ef;border-radius:7px;padding:8px 2px;color:#075d55">045</td><td style="background:#e8eef4;border-radius:7px;padding:8px 2px;color:#20364a">307</td></tr>
      <tr style="font-size:.83rem;vertical-align:top;overflow-wrap:break-word"><td>two million</td><td>forty-five thousand</td><td>three hundred and seven</td></tr></tbody>
    </table>
    <p style="text-align:center;font-weight:700;color:#132b45;margin:10px 0 0">2,045,307</p>
    <p class="under" style="text-align:center;margin:3px 0 0">Read: two million forty-five thousand three hundred and seven.</p>
  </div>
  <ul>
    <li>Read 045 as forty-five, not zero four five.</li>
    <li>Say “million” or “thousand” after the relevant non-zero group.</li>
    <li>Do not say an entire group of zeros: 6,000,012 is six million and twelve.</li>
  </ul>
  <h3 style="margin-top:18px">Writing numbers in digits</h3>
  <p>Listen for the names of the groups. Start with the largest named group, and write every group to its right using <strong>exactly three digits</strong>. Fill missing positions with zeros.</p>
  <div style="margin:16px 0;border:1px solid #c7ddef;border-radius:12px;background:#f3f8fd;padding:14px">
    <p style="text-align:center;font-weight:700;margin:0 0 10px">Eight million and twenty-three</p>
    <table style="width:100%;table-layout:fixed;border-collapse:separate;border-spacing:4px;text-align:center" aria-label="Eight million and twenty-three: groups 8, 000, 023">
      <thead><tr><th scope="col" style="font-size:.82rem;color:#185ea7">Millions</th><th scope="col" style="font-size:.82rem;color:#087b70">Thousands</th><th scope="col" style="font-size:.82rem;color:#53677a">Ones</th></tr></thead>
      <tbody><tr style="font-size:clamp(1.1rem,3vw,2rem);font-weight:750;font-variant-numeric:tabular-nums"><td style="background:#e2efff;border-radius:7px;padding:8px 2px;color:#154e89">8</td><td style="background:#dff4ef;border-radius:7px;padding:8px 2px;color:#075d55">000</td><td style="background:#e8eef4;border-radius:7px;padding:8px 2px;color:#20364a">023</td></tr>
      <tr style="font-size:.83rem;vertical-align:top"><td>8 million</td><td>no thousands</td><td>23 ones</td></tr></tbody>
    </table>
    <p style="text-align:center;margin:10px 0 0;font-weight:750;color:#132b45">8,000,023</p>
  </div>
  <div class="tip"><strong>Writing convention</strong><p>In British English, use “and” before the final tens or ones in a number such as 302 (three hundred and two), and a hyphen in names such as twenty-three. Commas or spaces help separate groups of three digits; they are not decimal points.</p></div>
  <div class="warning"><strong>Common mistake:</strong> Writing forty thousand and six as 40,600. The final group is 006, not 600. So the correct number is <strong>40,006</strong>.</div>
</div>
