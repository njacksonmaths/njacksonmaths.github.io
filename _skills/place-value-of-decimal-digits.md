---
layout: skill
title: Place Value of Decimal Digits
skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-decimal-digits
objective: Identify the place and value of digits after the decimal point, including tenths, hundredths, thousandths and ten-thousandths.
hero:
  left: 7 hundredths
  right: '0.07'
  caption: A digit’s value depends on its position
video_id: ''
video_title: Finding the place and value of decimal digits
video_plan:
- 'Retrieve integer place value using 382: each place to the right is worth one tenth of the previous place.'
- Extend the chart to the right of the decimal point. Show tenths, hundredths, thousandths and ten-thousandths; there is no ones column after the decimal point.
- Use two hundred-squares to contrast 0.3 (three tenths) with 0.03 (three hundredths).
- Model the difference between a digit, its place and its value using 6.482. Identify zeros and repeated digits using 4.404 and 5.0304.
- 'Pause and try: find the value of the 8 in 9.081 and the digit in the thousandths place of 12.3065. Reveal 0.08 and 6 respectively.'
examples:
- heading: Digit, place and value
  prompt: What is the value of the digit 8 in 6.482?
  steps:
  - Find the decimal point.
  - 'Count the places to its right: 4 tenths, 8 hundredths, 2 thousandths.'
  - 'The 8 represents eight hundredths: 8 × 0.01 = 0.08.'
  answer: '0.08'
  note: The digit is 8, its place is hundredths, and its value is 0.08.
- heading: Finding a digit from its place
  prompt: Which digit is in the thousandths place of 23.507?
  steps:
  - Start immediately to the right of the decimal point.
  - The 5 is in the tenths place; the 0 is in the hundredths place.
  - The third digit after the point is 7.
  answer: '7'
  note: The zero is a placeholder. It must be counted.
- heading: Repeated digits
  prompt: Find the values of the two 4s after the decimal point in 4.404, starting from the left.
  steps:
  - 'The first decimal 4 is in the tenths place: 4 × 0.1 = 0.4.'
  - 'The second decimal 4 is in the thousandths place: 4 × 0.001 = 0.004.'
  answer: 0.4 and 0.004
  note: The same digit can have different values depending on its position.
- heading: Constructing a decimal
  prompt: Write the number with 5 ones, 3 hundredths and 4 ten-thousandths. Every other place is zero.
  steps:
  - 'Set out the places: ones | tenths | hundredths | thousandths | ten-thousandths.'
  - Write 5 to the left of the point and 0 | 3 | 0 | 4 to the right.
  - Keep the zeros in the empty places.
  answer: '5.0304'
  note: 5.34 would give the 3 and the 4 different values.
diagnostic:
- prompt: What is the value of the digit 6 in 4.067?
  options:
  - text: '6'
    correct: false
    feedback: That is the digit itself, not its value.
  - text: '0.6'
    correct: false
    feedback: The tenths digit is zero; the 6 is one place further right.
  - text: '0.06'
    correct: true
    feedback: 'Correct: the 6 is in the hundredths place.'
  - text: '0.006'
    correct: false
    feedback: The thousandths digit is 7. The 6 is in the hundredths place.
- prompt: Which digit is in the tenths place of 38.259?
  options:
  - text: '2'
    correct: true
    feedback: 'Correct: tenths is the first place to the right of the decimal point.'
  - text: '8'
    correct: false
    feedback: The 8 is in the ones place, before the decimal point.
  - text: '5'
    correct: false
    feedback: The 5 is in the hundredths place, one place further right.
  - text: '0.2'
    correct: false
    feedback: That is the value of the digit. The question asks which digit it is.
- prompt: Which number has 7 hundredths and 3 thousandths, with zero in every other place?
  options:
  - text: '0.703'
    correct: false
    feedback: This places the 7 in the tenths column, not the hundredths column.
  - text: '0.037'
    correct: false
    feedback: This has 3 hundredths and 7 thousandths, the other way round.
  - text: '0.73'
    correct: false
    feedback: There is no tenths digit other than zero in the required number.
  - text: '0.073'
    correct: true
    feedback: 'Correct: 0.07 + 0.003 = 0.073.'
practice:
- heading: Fluency · tenths and hundredths
  items:
  - prompt: What is the value of the digit 5 in 2.53?
    answer_type: number
    answer: 0.5
    solution: '5 is in the tenths place: 5 × 0.1 = 0.5.'
    misconceptions:
    - answer: 5
      feedback: 5 is the digit. It represents five tenths.
  - prompt: What is the value of the digit 8 in 0.38?
    answer_type: number
    answer: 0.08
    solution: '8 is in the hundredths place: 8 × 0.01 = 0.08.'
    misconceptions:
    - answer: 0.8
      feedback: That would be eight tenths. The 8 is in the hundredths place.
  - prompt: Which digit is in the tenths place of 17.46?
    answer_type: integer
    answer: 4
    solution: The first digit after the decimal point is 4.
    misconceptions:
    - answer: 0.4
      feedback: 0.4 is the value of the digit. The digit itself is 4.
  - prompt: Which place does the digit 7 occupy in 9.27?
    answer_type: text
    answer: hundredths
    accepted:
    - hundredth
    - hundredths place
    - hundredth place
    - the hundredths place
    - the hundredth place
    input_hint: Write the name of the place, e.g. tenths.
    solution: 7 is the second digit after the decimal point, so it is in the hundredths place.
- heading: Extending place value · zeros and repeated digits
  items:
  - prompt: What is the value of the digit 9 in 14.209?
    answer_type: number
    answer: 0.009
    solution: '9 is in the thousandths place: 9 × 0.001 = 0.009.'
    misconceptions:
    - answer: 0.09
      feedback: The hundredths digit is zero. Count three places after the decimal point.
  - prompt: Which digit is in the hundredths place of 3.4072?
    answer_type: integer
    answer: 0
    solution: The second digit after the decimal point is zero.
    misconceptions:
    - answer: 7
      feedback: The 7 is in the thousandths place. Remember to count the zero.
  - prompt: What is the value of the final digit 6 in 8.606?
    answer_type: number
    answer: 0.006
    solution: 'The last 6 is three places after the decimal point: 6 thousandths = 0.006.'
    misconceptions:
    - answer: 0.6
      feedback: That is the value of the first 6 after the decimal point.
  - prompt: What is the value of the digit 4 in 0.0234?
    answer_type: number
    answer: 0.0004
    solution: 4 is the fourth digit after the decimal point. It represents four ten-thousandths.
    misconceptions:
    - answer: 0.004
      feedback: That would be four thousandths. Count four places after the point.
- heading: Applying decimal place value
  items:
  - prompt: Write the number with 3 ones, 6 hundredths and 2 thousandths. Every other place is zero.
    answer_type: number
    answer: 3.062
    solution: 'Write the place-value digits: 3 . 0 | 6 | 2 → 3.062.'
    misconceptions:
    - answer: 3.62
      feedback: The tenths place is empty. Write a zero immediately after the point.
  - prompt: 'Write the number: 20 + 4 + 0.5 + 0.007.'
    answer_type: number
    answer: 24.507
    solution: 'Combine the values: 2 tens, 4 ones, 5 tenths, 0 hundredths, 7 thousandths → 24.507.'
  - prompt: In 5.5055, find the value of the first 5 after the decimal point and the last 5 in the number.
    answer_type: multi_part
    parts:
    - label: First 5 after the decimal point
      answer_type: number
      answer: 0.5
    - label: Last 5 in the number
      answer_type: number
      answer: 0.0005
    solution: The first decimal 5 is in the tenths place and represents 0.5. The last 5 is in the ten-thousandths place and represents 0.0005.
  - prompt: Construct a number with 8 tens, 1 one, 4 hundredths and 9 ten-thousandths. All other digits are zero.
    answer_type: number
    answer: 81.0409
    solution: 'Put 8 and 1 to the left of the decimal point, then 0 | 4 | 0 | 9 to the right: 81.0409.'
challenge:
  prompt: A number has one digit before the decimal point and four digits after it. Exactly two of the decimal digits are 7s, with a combined value of 0.0707. Its tenths digit is 3, its thousandths digit is 0, and its ones digit is twice its tenths digit. What is the number?
  answer_type: number
  answer: 6.3707
  solution: |-
    The two 7s represent 0.07 and 0.0007, so they are in the hundredths and ten-thousandths places.
    The ones digit is 2 × 3 = 6. The tenths digit is 3 and the thousandths digit is 0.
    Write the digits in order: 6 . 3 | 7 | 0 | 7 = 6.3707.
related:
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Recall that each place to the right has one tenth of the value of the previous place.
- kind: Related skill
  title: Comparing and Ordering Decimals
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-decimals
  description: Compare digits in the corresponding place-value columns.
- kind: Related skill
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Identify the place to round to and the digit immediately to its right.
- kind: Related skill
  title: Multiplying and Dividing by Powers of Ten
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
  description: Use changes in place value when scaling a number by 10, 100 or 1,000.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall integer place value: the ones, tens and hundreds places are worth 1, 10 and 100. Moving one place to the right divides a place's value by 10.</p></div>
  <p>The <strong>decimal point</strong> separates the whole-number part from the fractional part. The first place to its right is <strong>tenths</strong>, the second is <strong>hundredths</strong>, the third is <strong>thousandths</strong> and the fourth is <strong>ten-thousandths</strong>.</p>
  <h3 style="margin-top:18px">Extend the place-value chart</h3>
  <p>Look at the number <strong>24.5837</strong>. Each digit is multiplied by the value of the place it occupies.</p>
  <div style="overflow-x:auto;margin:14px 0;border-radius:8px" tabindex="0" aria-label="Scrollable decimal place-value chart">
    <table style="width:100%;min-width:490px;border-collapse:collapse;table-layout:fixed;text-align:center;font-variant-numeric:tabular-nums">
      <colgroup><col style="width:52px"><col><col><col style="width:23px"><col><col><col><col></colgroup>
      <thead><tr><th scope="col" style="color:#53677a;font-size:.75rem">Place</th><th scope="col" style="background:#e1edf8;border:1px solid #b1cce2;font-size:.76rem;padding:8px 2px">Tens</th><th scope="col" style="background:#e1edf8;border:1px solid #b1cce2;font-size:.76rem;padding:8px 2px">Ones</th><th scope="col" aria-label="Decimal point" style="background:#d6e4f1"></th><th scope="col" style="background:#e0f3ef;border:1px solid #aed6cc;font-size:.76rem;padding:8px 2px;overflow-wrap:anywhere">Tenths</th><th scope="col" style="background:#e0f3ef;border:1px solid #aed6cc;font-size:.76rem;padding:8px 2px;overflow-wrap:anywhere">Hundredths</th><th scope="col" style="background:#e0f3ef;border:1px solid #aed6cc;font-size:.76rem;padding:8px 2px;overflow-wrap:anywhere">Thousandths</th><th scope="col" style="background:#e0f3ef;border:1px solid #aed6cc;font-size:.76rem;padding:8px 2px;overflow-wrap:anywhere">Ten-<wbr>thousandths</th></tr></thead>
      <tbody><tr><th scope="row" style="color:#53677a;font-size:.82rem">Digit</th><td style="border:1px solid #b1cce2;background:#fff;font-size:1.35rem;font-weight:750;padding:10px 2px;color:#132b45">2</td><td style="border:1px solid #b1cce2;background:#fff;font-size:1.35rem;font-weight:750;padding:10px 2px;color:#132b45">4</td><td style="font-size:1.5rem;font-weight:800;background:#d6e4f1;color:#132b45">.</td><td style="border:1px solid #b1cce2;background:#fff;font-size:1.35rem;font-weight:750;padding:10px 2px;color:#132b45">5</td><td style="border:1px solid #b1cce2;background:#dff4ef;font-size:1.35rem;font-weight:750;padding:10px 2px;color:#132b45">8</td><td style="border:1px solid #b1cce2;background:#fff;font-size:1.35rem;font-weight:750;padding:10px 2px;color:#132b45">3</td><td style="border:1px solid #b1cce2;background:#fff;font-size:1.35rem;font-weight:750;padding:10px 2px;color:#132b45">7</td></tr>
      <tr><th scope="row" style="color:#53677a;font-size:.82rem">Value</th><td style="border:1px solid #b1cce2;background:#f3f8fd;padding:8px 2px;font-size:.82rem">20</td><td style="border:1px solid #b1cce2;background:#f3f8fd;padding:8px 2px;font-size:.82rem">4</td><td style="background:#d6e4f1"></td><td style="border:1px solid #b1cce2;background:#f3f8fd;padding:8px 2px;font-size:.82rem">0.5</td><td style="border:1px solid #b1cce2;background:#f3f8fd;padding:8px 2px;font-size:.82rem">0.08</td><td style="border:1px solid #b1cce2;background:#f3f8fd;padding:8px 2px;font-size:.82rem">0.003</td><td style="border:1px solid #b1cce2;background:#f3f8fd;padding:8px 2px;font-size:.82rem">0.0007</td></tr></tbody>
    </table>
  </div>
  <div class="tip"><strong>Digit, place and value are different.</strong><p>The digit <strong>8</strong> in 24.5837 is in the <strong>hundredths</strong> place, so its value is <strong>0.08</strong>.</p></div>
  <h3 style="margin-top:18px">Tenths and hundredths</h3>
  <p>Each hundred-square below represents one whole. Three tenths is thirty hundredths, whereas three hundredths is three of the small squares.</p>
  <div role="group" aria-label="Compare three tenths with three hundredths" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:15px 0;border:1px solid #c7ddef;border-radius:12px;background:#f3f8fd;padding:16px">
    <div style="text-align:center;min-width:0"><div aria-hidden="true" style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));max-width:155px;margin:0 auto 8px;gap:0"><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span></div><strong>0.3 = three tenths</strong><p class="under small">30 of 100 squares shaded</p></div>
    <div style="text-align:center;min-width:0"><div aria-hidden="true" style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));max-width:155px;margin:0 auto 8px;gap:0"><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#185ea7;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span><span style="background:#e8f1f8;border:1px solid #c1d4e5;aspect-ratio:1"></span></div><strong>0.03 = three hundredths</strong><p class="under small">3 of 100 squares shaded</p></div>
  </div>
  <p>Moving one place to the right makes the place worth one tenth as much. So 0.1 is one tenth of 1; 0.01 is one tenth of 0.1; and 0.001 is one tenth of 0.01.</p>
  <h3 style="margin-top:18px">Zeros and repeated digits</h3>
  <p>Zeros keep the other digits in their correct places. For example, in 0.505 the first 5 is worth 0.5 and the final 5 is worth 0.005. The middle zero represents zero hundredths.</p>
  <p>A zero at the end of a decimal does not change its value: 0.50 and 0.5 represent the same amount. A zero that changes the position of another digit can change the value: 0.05 is not equal to 0.5.</p>
  <h3 style="margin-top:18px">Partitioning a decimal</h3>
  <p>Write the number as the sum of the values of its digits, leaving out any zero terms.</p>
  <div class="tip" style="text-align:center;font-weight:700">6.3042 = 6 + 0.3 + 0.004 + 0.0002</div>
  <div class="warning"><strong>Common mistake:</strong> Calling the first place after the point “tens”. It is <strong>tenths</strong>. The tens place is to the left of the ones place.</div>
</div>
