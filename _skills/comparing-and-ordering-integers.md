---
layout: skill
title: Comparing and Ordering Integers
skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-integers
objective: Compare non-negative whole numbers using place value and arrange them in ascending or descending order, including numbers with similar digits.
hero:
  left: 4,782
  right: '4782'
  caption: Same value, with or without a separator
video_id: ''
video_title: Comparing and ordering whole numbers using place value
video_plan:
- 'Retrieve integer place value: identify the thousands and hundreds digits in 5,682.'
- Introduce the symbols <, > and =. Show that the open side faces the greater value and the pointed side faces the smaller value.
- Compare numbers with different digit counts, then align two numbers with the same number of digits and compare from the left until a digit differs.
- Model ascending and descending order for a set of four whole numbers, including numbers with zeros and repeated digits.
- 'Pause and try: compare 73,098 and 73,180, then order 61,702; 61,270; 60,721 from smallest to largest. Reveal the answers and explain the decisive digits.'
examples:
- heading: Different numbers of digits
  prompt: Compare 9,875 and 10,203 using <, > or =.
  steps:
  - 9,875 has four digits and 10,203 has five digits.
  - For non-negative integers written without leading zeros, the number with more digits is greater.
  - The smaller number is on the left, so the pointed end of the symbol faces it.
  answer: 9,875 < 10,203
  note: Compare the number of digits first, not just the first digit.
- heading: Same number of digits
  prompt: Compare 53,684 and 53,468.
  steps:
  - Both numbers have five digits. Compare from the left.
  - The ten-thousands digits are both 5 and the thousands digits are both 3.
  - 'The first differing place is hundreds: 6 is greater than 4.'
  answer: 53,684 > 53,468
  note: There is no need to compare later digits after the first difference.
- heading: Ascending order
  prompt: Put 8,507; 8,075; 8,570; 7,850 in ascending order.
  steps:
  - Ascending means smallest to largest.
  - 7,850 has the smallest thousands digit and comes first.
  - Of the numbers beginning with 8, the hundreds digits are 0, 5 and 5. Compare the tens digits of 8,507 and 8,570 to break the tie.
  answer: 7,850 < 8,075 < 8,507 < 8,570
  note: Every number should be larger than the number before it.
- heading: Descending order
  prompt: Put 62,420; 62,042; 62,402; 61,999 in descending order.
  steps:
  - Descending means largest to smallest.
  - 61,999 is smaller than each of the numbers beginning with 62.
  - 62,420 and 62,402 have the same hundreds digit (4), but 62,420 has the greater tens digit. 62,042 has zero hundreds.
  answer: 62,420 > 62,402 > 62,042 > 61,999
  note: Each number must be smaller than the number before it.
diagnostic:
- prompt: Which comparison is correct?
  options:
  - text: 8,999 > 10,001
    correct: false
    feedback: 10,001 has five digits; 8,999 has only four.
  - text: 8,999 = 10,001
    correct: false
    feedback: These have different values. Compare their number of digits.
  - text: 8,999 < 10,001
    correct: true
    feedback: 'Correct: any five-digit positive integer is larger than any four-digit positive integer.'
  - text: 8,999 > 9,010
    correct: false
    feedback: 'With equal digit counts, compare the thousands: 8 is less than 9.'
- prompt: 'Which is the greater number: 607,821 or 607,182?'
  options:
  - text: 607,821
    correct: true
    feedback: 'Correct: the first three digits match; 8 hundreds is more than 1 hundred.'
  - text: 607,182
    correct: false
    feedback: Do not start at the ones digit. The hundreds digit decides the comparison.
  - text: They are equal
    correct: false
    feedback: They contain the same digits, but those digits occupy different positions.
  - text: It cannot be decided
    correct: false
    feedback: Compare from the left until a pair of digits differs.
- prompt: Which list is in ascending order?
  options:
  - text: 4,980; 4,809; 4,098
    correct: false
    feedback: This is in descending order, from largest to smallest.
  - text: 4,809; 4,098; 4,980
    correct: false
    feedback: 4,098 is smaller than 4,809, so it must come first.
  - text: 4,098; 4,980; 4,809
    correct: false
    feedback: 4,809 is smaller than 4,980, so it must come before it.
  - text: 4,098; 4,809; 4,980
    correct: true
    feedback: 'Correct: every number is greater than the previous one.'
practice:
- heading: Fluency · comparing whole numbers
  items:
  - prompt: 'Choose the symbol that makes this statement true: 47 □ 74.'
    answer_type: choice
    answer: <
    choices:
    - <
    - '>'
    - '='
    solution: Both numbers have two digits. The tens digit 4 is less than 7, so 47 < 74.
    misconceptions:
    - answer: '>'
      feedback: The first number is smaller, so the pointed end must face 47.
  - prompt: 'Choose the symbol that makes this statement true: 605 □ 560.'
    answer_type: choice
    answer: '>'
    choices:
    - <
    - '>'
    - '='
    solution: The hundreds digit 6 is greater than 5, so 605 > 560.
  - prompt: 'Choose the symbol that makes this statement true: 9,999 □ 10,000.'
    answer_type: choice
    answer: <
    choices:
    - <
    - '>'
    - '='
    solution: 9,999 has four digits; 10,000 has five. Therefore 9,999 < 10,000.
    misconceptions:
    - answer: '>'
      feedback: Compare the number of digits before comparing their first digits.
  - prompt: 'Choose the symbol that makes this statement true: 4,026 □ 4026.'
    answer_type: choice
    answer: '='
    choices:
    - <
    - '>'
    - '='
    solution: The comma separates thousands but makes no difference to the value. Both numbers are 4,026.
- heading: Comparing larger numbers · identify the first difference
  items:
  - prompt: 'Choose the symbol that makes this statement true: 73,609 □ 73,690.'
    answer_type: choice
    answer: <
    choices:
    - <
    - '>'
    - '='
    solution: The ten-thousands, thousands and hundreds digits are the same. The tens digit 0 is less than 9.
  - prompt: 'Choose the symbol that makes this statement true: 4,080,012 □ 4,008,210.'
    answer_type: choice
    answer: '>'
    choices:
    - <
    - '>'
    - '='
    solution: 'Compare from the left. The first difference is in the ten-thousands place: 8 is greater than 0.'
  - prompt: 'Which is the greatest of these numbers: 35,087; 35,807; 35,780?'
    answer_type: integer
    answer: 35807
    solution: All have 35 thousands. The hundreds digits are 0, 8 and 7 respectively, so 35,807 is greatest.
    misconceptions:
    - answer: 35780
      feedback: Compare the hundreds digits before looking at the tens and ones.
  - prompt: 'Which is the smallest of these numbers: 206,408; 206,480; 206,084?'
    answer_type: integer
    answer: 206084
    solution: All have 206 thousands. The hundreds digits are 4, 4 and 0, so 206,084 is smallest.
- heading: Ordering and applying comparisons
  items:
  - prompt: 'Put these numbers in ascending order (smallest to largest): 570 ; 507 ; 705.'
    answer_type: multi_part
    parts:
    - label: First number
      answer_type: integer
      answer: 507
    - label: Second number
      answer_type: integer
      answer: 570
    - label: Third number
      answer_type: integer
      answer: 705
    solution: |-
      Start with the smallest number. Compare the digits by place from left to right when numbers have the same number of digits.
      507 ; 570 ; 705.
  - prompt: 'Put these numbers in descending order (largest to smallest): 4,031 ; 4,301 ; 4,130.'
    answer_type: multi_part
    parts:
    - label: First number
      answer_type: integer
      answer: 4301
    - label: Second number
      answer_type: integer
      answer: 4130
    - label: Third number
      answer_type: integer
      answer: 4031
    solution: |-
      Start with the greatest number. Compare the digits by place from left to right when numbers have the same number of digits.
      4,301 ; 4,130 ; 4,031.
  - prompt: 'Put these numbers in ascending order (smallest to largest): 99,999 ; 100,099 ; 100,009 ; 100,090.'
    answer_type: multi_part
    parts:
    - label: First number
      answer_type: integer
      answer: 99999
    - label: Second number
      answer_type: integer
      answer: 100009
    - label: Third number
      answer_type: integer
      answer: 100090
    - label: Fourth number
      answer_type: integer
      answer: 100099
    solution: |-
      Start with the smallest number. Compare the digits by place from left to right when numbers have the same number of digits.
      99,999 ; 100,009 ; 100,090 ; 100,099.
  - prompt: A stadium recorded 41,608 visitors on Monday; 41,860 on Tuesday; and 41,068 on Wednesday. What was the middle figure when the totals were ordered from smallest to largest?
    answer_type: integer
    answer: 41608
    solution: 'Order the totals: 41,068 < 41,608 < 41,860. The middle figure is 41,608.'
challenge:
  prompt: Use the digits 0, 2, 4, 7 and 9 exactly once in each number. Find the greatest five-digit number less than 70,000 and the smallest five-digit number greater than 70,000.
  answer_type: multi_part
  parts:
  - label: Greatest number less than 70,000
    answer_type: integer
    answer: 49720
  - label: Smallest number greater than 70,000
    answer_type: integer
    answer: 70249
  solution: |-
    To stay below 70,000, the largest possible first digit is 4: starting with 7 would make the number greater than 70,000. Arrange the remaining digits from greatest to smallest: 9, 7, 2, 0 → 49,720.
    To go above 70,000 while staying as small as possible, begin with 7. Arrange the remaining digits from smallest to largest: 0, 2, 4, 9 → 70,249.
related:
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Identify and compare the value of digits in corresponding integer places.
- kind: Next skill
  title: Comparing and Ordering Decimals
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-decimals
  description: Extend this comparison method to decimal place-value columns.
- kind: Related skill
  title: Number Lines
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--number-lines
  description: Represent numbers in order and locate them on scaled number lines.
- kind: Related skill
  title: Ordering and Interpreting Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--ordering-and-interpreting-standard-form
  description: Compare magnitudes when large and small numbers are written in standard form.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall the place of each digit in a whole number. For example, in 53,684 the 5 represents 50,000 and the 6 represents 600.</p></div>
  <p>Comparing numbers means deciding whether one is greater than, less than or equal to another. In this skill we compare zero and positive whole numbers. Negative integers are covered separately.</p>
  <h3 style="margin-top:18px">Comparison symbols</h3>
  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center;margin:14px 0">
    <div style="border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px 4px"><strong style="font-size:1.9rem;color:#185ea7">&lt;</strong><p><strong>Less than</strong></p><p>3 &lt; 8</p></div>
    <div style="border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px 4px"><strong style="font-size:1.9rem;color:#185ea7">&gt;</strong><p><strong>Greater than</strong></p><p>8 &gt; 3</p></div>
    <div style="border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px 4px"><strong style="font-size:1.9rem;color:#087b70">=</strong><p><strong>Equal to</strong></p><p>8 = 8</p></div>
  </div>
  <div class="tip"><strong>Remember:</strong> The pointed side faces the smaller number. The open side faces the greater number.</div>
  <h3 style="margin-top:18px">Step 1: Compare the number of digits</h3>
  <p>When whole numbers are written without leading zeros, the number with more digits is greater.</p>
  <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;text-align:center;margin:14px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:10px;padding:14px">
    <div><strong style="font-size:1.5rem">9,875</strong><p class="under small">4 digits</p></div>
    <strong style="font-size:1.65rem;color:#185ea7">&lt;</strong>
    <div><strong style="font-size:1.5rem">10,203</strong><p class="under small">5 digits</p></div>
  </div>
  <h3 style="margin-top:18px">Step 2: Compare digits from the left</h3>
  <p>If the numbers have the same number of digits, compare the largest place first. Move right until you find a pair of different digits.</p>
  <div style="overflow-x:auto;margin:14px 0" tabindex="0" aria-label="Compare 53,684 and 53,468. The hundreds digits, six and four, decide which is greater.">
    <table style="width:100%;min-width:360px;border-collapse:collapse;table-layout:fixed;text-align:center;font-variant-numeric:tabular-nums"><colgroup><col style="width:68px"><col><col><col><col><col></colgroup>
      <thead><tr><th scope="col" style="font-size:.75rem;color:#53677a">Number</th><th scope="col" style="border:1px solid #bad0e4;background:#e1edf8;padding:8px 2px;font-size:.72rem;overflow-wrap:anywhere">Ten-<wbr>thousands</th><th scope="col" style="border:1px solid #bad0e4;background:#e1edf8;padding:8px 2px;font-size:.72rem;overflow-wrap:anywhere">Thousands</th><th scope="col" style="border:1px solid #bad0e4;background:#dff4ef;padding:8px 2px;font-size:.72rem;overflow-wrap:anywhere">Hundreds</th><th scope="col" style="border:1px solid #bad0e4;background:#e1edf8;padding:8px 2px;font-size:.72rem;overflow-wrap:anywhere">Tens</th><th scope="col" style="border:1px solid #bad0e4;background:#e1edf8;padding:8px 2px;font-size:.72rem;overflow-wrap:anywhere">Ones</th></tr></thead>
      <tbody><tr><th scope="row" style="color:#53677a;font-size:.8rem;white-space:nowrap;padding:6px 4px">53,684</th><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">5</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">3</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#dff4ef;color:#075d55">6</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">8</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">4</td></tr><tr><th scope="row" style="color:#53677a;font-size:.8rem;white-space:nowrap;padding:6px 4px">53,468</th><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">5</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">3</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#dff4ef;color:#075d55">4</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">6</td><td style="padding:11px 3px;border:1px solid #bad0e4;font-size:1.35rem;font-weight:750;background:#f3f8fd;color:#132b45">8</td></tr></tbody>
    </table>
  </div>
  <p>The ten-thousands and thousands digits match. The highlighted hundreds column is the <strong>first difference</strong>: 6 hundreds is more than 4 hundreds. Therefore <strong>53,684 &gt; 53,468</strong>.</p>
  <p>If every corresponding digit is the same, the numbers are equal. Commas used as thousands separators do not change the value.</p>
  <h3 style="margin-top:18px">Ordering numbers</h3>
  <p>To order several numbers, use the same comparison method to find the smallest or greatest number, then repeat with the remaining numbers.</p>
  <div style="display:grid;grid-template-columns:1fr;gap:9px;margin:14px 0">
    <div style="border:1px solid #b1d6cf;border-radius:10px;background:#e8f7f3;padding:13px">
      <strong style="color:#075d55">Ascending order: smallest to largest</strong>
      <p style="font-size:1.05rem;text-align:center;margin:7px 0 0;font-weight:700">1,802 &lt; 1,820 &lt; 2,018</p>
    </div>
    <div style="border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:13px">
      <strong style="color:#154e89">Descending order: largest to smallest</strong>
      <p style="font-size:1.05rem;text-align:center;margin:7px 0 0;font-weight:700">2,018 &gt; 1,820 &gt; 1,802</p>
    </div>
  </div>
  <div class="warning"><strong>Common mistake:</strong> 4,209 is not greater than 4,290 because its last digit is higher. The tens digits differ first: 0 &lt; 9. Compare from left to right, not from the right.</div>
</div>
