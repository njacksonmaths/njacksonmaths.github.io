---
layout: skill
title: Comparing and Ordering Decimals
skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-decimals
objective: Compare decimals with different numbers of decimal places by aligning place-value columns, and arrange decimals in ascending or descending order.
hero:
  left: '0.8'
  right: '0.80'
  caption: Trailing zeros do not change value
video_id: ''
video_title: Comparing and ordering decimals using place value
video_plan:
- Retrieve the comparison symbols <, > and =, and the decimal places tenths, hundredths and thousandths.
- Compare whole-number parts first. For example, 4.12 is greater than 3.99 because 4 ones is greater than 3 ones.
- Use a place-value chart to compare 0.8 with 0.76. Align decimal points and show that 0.8 = 0.80.
- Model ascending and descending order for decimals of different lengths. Compare from left to right and stop at the first differing place.
- 'Pause and try: compare 2.09 and 2.1, then order 0.503; 0.53; 0.35 from smallest to largest. Reveal the answers and explain the place values.'
examples:
- heading: Compare whole-number parts
  prompt: Compare 4.12 and 3.99 using <, > or =.
  steps:
  - 'Compare the whole-number parts first: 4 is greater than 3.'
  - The decimal digits cannot change which is greater, because each fractional part is less than 1.
  answer: 4.12 > 3.99
  note: Do not compare the hundredths digits first.
- heading: Equivalent decimal places
  prompt: Compare 0.8 and 0.76.
  steps:
  - The whole-number parts are both zero.
  - Write 0.8 as 0.80 to align the hundredths.
  - 'Compare tenths: 8 tenths is greater than 7 tenths.'
  answer: 0.8 > 0.76
  note: A decimal with more digits is not necessarily greater.
- heading: Recognising equal decimals
  prompt: Compare 6.050 and 6.05.
  steps:
  - Align the decimal points.
  - Write 6.05 as 6.050 by adding a trailing zero.
  - Every corresponding digit is equal.
  answer: 6.050 = 6.05
  note: A zero at the end of the decimal part does not change the value.
- heading: Order decimals of different lengths
  prompt: Put 2.4; 2.045; 2.405; 2.35 in ascending order.
  steps:
  - 'Write them to three decimal places: 2.400; 2.045; 2.405; 2.350.'
  - 'The whole-number parts are equal. Compare the tenths: 0, 3, 4 and 4.'
  - Compare hundredths and thousandths to break the tie between 2.400 and 2.405.
  answer: 2.045 < 2.35 < 2.4 < 2.405
  note: Return to the original decimal representations when listing the numbers.
diagnostic:
- prompt: Which statement is correct?
  options:
  - text: 0.9 < 0.85
    correct: false
    feedback: '0.9 = 0.90. Compare the tenths digits: 9 is greater than 8.'
  - text: 0.9 > 0.85
    correct: true
    feedback: 'Correct: 9 tenths is more than 8 tenths.'
  - text: 0.9 = 0.85
    correct: false
    feedback: 0.9 = 0.90, which is not equal to 0.85.
  - text: 0.9 > 0.95
    correct: false
    feedback: 0.9 = 0.90, which is smaller than 0.95.
- prompt: Which is equal to 5.07?
  options:
  - text: '5.070'
    correct: true
    feedback: 'Correct: adding a zero at the end does not change the value.'
  - text: '5.7'
    correct: false
    feedback: 5.7 has 7 tenths rather than 7 hundredths.
  - text: '5.007'
    correct: false
    feedback: This has 7 thousandths rather than 7 hundredths.
  - text: '5.700'
    correct: false
    feedback: This is equal to 5.7, not 5.07.
- prompt: Which list is in ascending order?
  options:
  - text: 0.82; 0.8; 0.208
    correct: false
    feedback: This is largest to smallest, not smallest to largest.
  - text: 0.8; 0.208; 0.82
    correct: false
    feedback: 0.208 has fewer tenths and must come first.
  - text: 0.208; 0.82; 0.8
    correct: false
    feedback: Compare 0.820 with 0.800. 0.8 must come before 0.82.
  - text: 0.208; 0.8; 0.82
    correct: true
    feedback: 'Correct: 0.208 < 0.800 < 0.820.'
practice:
- heading: Fluency · compare decimal values
  items:
  - prompt: 'Choose the symbol that makes this statement true: 0.6 □ 0.4.'
    answer_type: choice
    answer: '>'
    choices:
    - <
    - '>'
    - '='
    solution: 6 tenths is greater than 4 tenths.
  - prompt: 'Choose the symbol that makes this statement true: 1.9 □ 2.01.'
    answer_type: choice
    answer: <
    choices:
    - <
    - '>'
    - '='
    solution: 'Compare whole-number parts: 1 < 2.'
  - prompt: 'Choose the symbol that makes this statement true: 0.7 □ 0.65.'
    answer_type: choice
    answer: '>'
    choices:
    - <
    - '>'
    - '='
    solution: 'Write 0.7 as 0.70. Compare tenths: 7 > 6.'
    misconceptions:
    - answer: <
      feedback: More decimal digits do not make a number greater. Write 0.7 as 0.70.
  - prompt: 'Choose the symbol that makes this statement true: 3.20 □ 3.2.'
    answer_type: choice
    answer: '='
    choices:
    - <
    - '>'
    - '='
    solution: A zero at the end of a decimal does not change its value. Both represent three and two tenths.
- heading: Comparing similar decimals · zeros and different lengths
  items:
  - prompt: 'Choose the symbol that makes this statement true: 2.09 □ 2.1.'
    answer_type: choice
    answer: <
    choices:
    - <
    - '>'
    - '='
    solution: Write 2.1 as 2.10. The tenths digits are 0 and 1, so 2.09 < 2.10.
    misconceptions:
    - answer: '>'
      feedback: A leading zero in the decimal part matters. 2.09 has zero tenths, whereas 2.10 has one tenth.
  - prompt: 'Choose the symbol that makes this statement true: 7.304 □ 7.34.'
    answer_type: choice
    answer: <
    choices:
    - <
    - '>'
    - '='
    solution: Write 7.34 as 7.340. The tenths digits match, but 0 hundredths is less than 4 hundredths.
  - prompt: 'Which is the greatest of these decimals: 0.105; 0.15; 0.151?'
    answer_type: number
    answer: '0.151'
    solution: Write them as 0.105; 0.150; 0.151. The first differs at the hundredths place, and 0.151 is one thousandth greater than 0.150.
  - prompt: 'Which is the smallest of these decimals: 12.408; 12.48; 12.048?'
    answer_type: number
    answer: '12.048'
    solution: The whole-number parts are equal. The tenths digits are 4, 4 and 0 respectively, so 12.048 is smallest.
- heading: Ordering and applying comparisons
  items:
  - prompt: 'Put these numbers in ascending order (smallest to largest): 0.56 ; 0.506 ; 0.65.'
    answer_type: multi_part
    parts:
    - label: First number
      answer_type: number
      answer: '0.506'
    - label: Second number
      answer_type: number
      answer: '0.56'
    - label: Third number
      answer_type: number
      answer: '0.65'
    solution: |-
      Use three decimal places: 0.560; 0.506; 0.650. Compare tenths, then hundredths.
      0.506 ; 0.56 ; 0.65.
  - prompt: 'Put these numbers in descending order (largest to smallest): 4.2 ; 4.02 ; 4.22.'
    answer_type: multi_part
    parts:
    - label: First number
      answer_type: number
      answer: '4.22'
    - label: Second number
      answer_type: number
      answer: '4.2'
    - label: Third number
      answer_type: number
      answer: '4.02'
    solution: |-
      Write 4.2 as 4.20. The greatest is 4.22, followed by 4.20 and then 4.02.
      4.22 ; 4.2 ; 4.02.
  - prompt: 'Put these numbers in ascending order (smallest to largest): 3.009 ; 3.09 ; 3.0098 ; 3.9.'
    answer_type: multi_part
    parts:
    - label: First number
      answer_type: number
      answer: '3.009'
    - label: Second number
      answer_type: number
      answer: '3.0098'
    - label: Third number
      answer_type: number
      answer: '3.09'
    - label: Fourth number
      answer_type: number
      answer: '3.9'
    solution: |-
      Write them to four decimal places: 3.0090; 3.0900; 3.0098; 3.9000. Compare the digits from left to right.
      3.009 ; 3.0098 ; 3.09 ; 3.9.
  - prompt: Four runners finish a race in 12.6 s, 12.58 s, 12.605 s and 12.65 s. What is the fastest time in seconds?
    answer_type: number
    answer: '12.58'
    solution: 'The fastest time is the smallest. Order the equivalent times: 12.580 < 12.600 < 12.605 < 12.650. The fastest is 12.58 s.'
challenge:
  prompt: A decimal is written as 0.5□8, where the square represents a single digit. The number is strictly greater than 0.548 and strictly less than 0.58. Find the smallest and greatest possible values of the decimal.
  answer_type: multi_part
  parts:
  - label: Smallest possible decimal
    answer_type: number
    answer: '0.558'
  - label: Greatest possible decimal
    answer_type: number
    answer: '0.578'
  solution: |-
    Write the upper bound as 0.580, so the conditions are 0.548 < 0.5□8 < 0.580.
    The missing digit must be greater than 4: a 4 would give 0.548, which is not strictly greater than itself.
    A missing digit of 8 would give 0.588, which is greater than 0.580, so the digit must be less than 8.
    Possible digits are 5, 6 and 7, giving 0.558, 0.568 and 0.578.
    Smallest: 0.558. Greatest: 0.578.
related:
- kind: Prerequisite
  title: Place Value of Decimal Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
  description: Recall the values of tenths, hundredths, thousandths and smaller decimal places.
- kind: Prerequisite
  title: Comparing and Ordering Integers
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-integers
  description: Use comparison symbols and compare corresponding digits from the left.
- kind: Related skill
  title: Ordering and Interpreting Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--ordering-and-interpreting-standard-form
  description: Compare very large and very small numbers written in standard form.
- kind: Related skill
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Use decimal place value to round to a required degree of accuracy.
- kind: Related skill
  title: Grouping Data into Class Intervals
  skill_id: skill-statistics--representing-data--tally-charts-and-frequency-tables--grouping-data-into-class-intervals
  description: Compare continuous values to determine which interval contains each one.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall the symbols &lt;, &gt; and =, and that tenths, hundredths and thousandths are the first three places to the right of the decimal point.</p></div>
  <p>Compare decimal numbers using <strong>place value</strong>. Count whole-number digits first where needed, then compare each corresponding digit from the largest place to the smallest. Here we focus on non-negative decimals.</p>
  <h3 style="margin-top:18px">Step 1: Compare the whole-number parts</h3>
  <p>If the whole-number parts are different, the decimal digits do not affect which number is greater.</p>
  <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;text-align:center;margin:14px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:10px;padding:14px">
    <div><strong style="font-size:1.5rem;color:#132b45">12<span style="color:#53677a">.02</span></strong><p class="under small">12 whole ones</p></div>
    <strong style="font-size:1.65rem;color:#185ea7">&gt;</strong>
    <div><strong style="font-size:1.5rem;color:#132b45">11<span style="color:#53677a">.98</span></strong><p class="under small">11 whole ones</p></div>
  </div>
  <h3 style="margin-top:18px">Step 2: Align the decimal points</h3>
  <p>If the whole-number parts match, compare the tenths, then the hundredths, then the thousandths, until the first difference.</p>
  <p>To compare <strong>0.8</strong> and <strong>0.76</strong>, write 0.8 as 0.80. The extra zero does not change its value.</p>
  <div style="overflow-x:auto;margin:14px 0" tabindex="0" aria-label="Aligned place-value chart showing 0.80 and 0.76. The tenths digits are eight and seven.">
    <table style="width:100%;min-width:280px;border-collapse:collapse;text-align:center;table-layout:fixed;font-variant-numeric:tabular-nums"><colgroup><col style="width:68px"><col><col style="width:22px"><col><col></colgroup>
      <thead><tr><th scope="col" style="color:#53677a;font-size:.75rem">Number</th><th scope="col" style="border:1px solid #bad0e4;background:#e1edf8;padding:8px 2px;font-size:.8rem">Ones</th><th scope="col" aria-label="Decimal point" style="background:#d6e4f1"></th><th scope="col" style="border:1px solid #bad0e4;background:#dff4ef;padding:8px 2px;font-size:.8rem">Tenths</th><th scope="col" style="border:1px solid #bad0e4;background:#e1edf8;padding:8px 2px;font-size:.8rem;overflow-wrap:anywhere">Hundredths</th></tr></thead>
      <tbody><tr><th scope="row" style="color:#53677a;font-size:.84rem;padding:7px 4px">0.8</th><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#f3f8fd;color:#132b45">0</td><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#d6e4f1;color:#132b45">.</td><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#dff4ef;color:#075d55">8</td><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#f3f8fd;color:#132b45">0</td></tr><tr><th scope="row" style="color:#53677a;font-size:.84rem;padding:7px 4px">0.76</th><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#f3f8fd;color:#132b45">0</td><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#d6e4f1;color:#132b45">.</td><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#dff4ef;color:#075d55">7</td><td style="padding:11px 4px;border:1px solid #bad0e4;font-size:1.4rem;font-weight:750;background:#f3f8fd;color:#132b45">6</td></tr></tbody>
    </table>
  </div>
  <p>The first differing place is tenths: 8 tenths is greater than 7 tenths. So <strong>0.8 &gt; 0.76</strong>.</p>
  <div class="tip"><strong>Trailing zeros are useful.</strong><p>0.5 = 0.50 = 0.500. Adding zeros at the end of the decimal part does not change its value. In contrast, 0.05 and 0.005 have the 5 in different places, and are not equal to 0.5.</p></div>
  <h3 style="margin-top:18px">Ordering decimals</h3>
  <p>Write each decimal to the same number of decimal places if it helps. Compare the digits in matching columns. Return to the original numbers when giving the order.</p>
  <div style="overflow-x:auto;margin:14px 0;border:1px solid #c7ddef;border-radius:10px;padding:12px;background:#f3f8fd">
    <table style="border-collapse:collapse;table-layout:fixed;text-align:center;width:100%;font-variant-numeric:tabular-nums">
      <thead><tr><th scope="col" style="padding:6px;color:#53677a;font-size:.82rem">Original</th><th scope="col" style="padding:6px;color:#53677a;font-size:.82rem">Same decimal places</th></tr></thead>
      <tbody><tr><td style="border-top:1px solid #c7ddef;padding:7px;font-weight:650">0.3</td><td style="border-top:1px solid #c7ddef;padding:7px;font-weight:650;color:#154e89">0.300</td></tr><tr><td style="border-top:1px solid #c7ddef;padding:7px;font-weight:650">0.035</td><td style="border-top:1px solid #c7ddef;padding:7px;font-weight:650;color:#154e89">0.035</td></tr><tr><td style="border-top:1px solid #c7ddef;padding:7px;font-weight:650">0.305</td><td style="border-top:1px solid #c7ddef;padding:7px;font-weight:650;color:#154e89">0.305</td></tr></tbody>
    </table>
    <div style="display:grid;grid-template-columns:1fr;gap:5px;text-align:center;margin:10px 0 0">
      <p><strong>Ascending:</strong> 0.035 &lt; 0.3 &lt; 0.305</p>
      <p><strong>Descending:</strong> 0.305 &gt; 0.3 &gt; 0.035</p>
    </div>
  </div>
  <div class="warning"><strong>Common mistake:</strong> Thinking 0.125 is greater than 0.2 because 125 is greater than 2. Compare 0.125 and 0.200 using matching places. 0.125 is less than 0.2 because 1 tenth is less than 2 tenths.</div>
</div>
