---
layout: skill
title: Mental Multiplication and Division
skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--mental-multiplication-and-division
objective: Use known multiplication and division facts, partitioning, compensation and convenient factors to multiply and divide whole numbers mentally.
hero:
  left: 6 × 40
  right: '240'
  caption: 6 × 4 tens = 24 tens
video_id: ''
video_title: Efficient mental multiplication and division
video_plan:
- Retrieve multiplication and related division facts. Extend 7 × 8 = 56 to 7 × 80 = 560 and 560 ÷ 7 = 80 using place value.
- 'Model partitioning a number to multiply it mentally: 34 × 6 = (30 × 6) + (4 × 6).'
- 'Use a nearby multiple of 10 for mental multiplication: 48 × 9 = (48 × 10) − 48. Explain why one group must be removed.'
- 'Model splitting a dividend into convenient multiples of the divisor: 156 ÷ 6 = (120 ÷ 6) + (36 ÷ 6).'
- Pause and try 27 × 6 and 168 ÷ 7. Reveal 162 and 24, then discuss efficient alternatives such as multiplying by 5 using ×10 then ÷2.
examples:
- heading: Scale a known division fact
  prompt: Calculate 560 ÷ 8 mentally.
  steps:
  - Recall the related fact 56 ÷ 8 = 7.
  - 560 is 56 tens. Divide 56 tens by 8 to give 7 tens.
  - Seven tens is 70.
  answer: '70'
  note: The result is ten times the result of 56 ÷ 8 because the dividend is ten times as large.
- heading: Multiply by partitioning
  prompt: Calculate 34 × 6 mentally.
  steps:
  - Partition 34 into 30 and 4.
  - 'Multiply both parts by 6: 30 × 6 = 180 and 4 × 6 = 24.'
  - 'Add the partial products: 180 + 24 = 204.'
  answer: '204'
  note: Every part must be multiplied by the other number.
- heading: Use compensation
  prompt: Calculate 48 × 9 mentally.
  steps:
  - Nine groups of 48 are one fewer than ten groups of 48.
  - 48 × 10 = 480.
  - 'Subtract one group of 48: 480 − 48 = 432.'
  answer: '432'
  note: Subtract the entire extra group, not just 1.
- heading: Divide by partitioning the dividend
  prompt: Calculate 156 ÷ 6 mentally.
  steps:
  - Partition 156 into 120 and 36, both of which are easy to divide by 6.
  - 120 ÷ 6 = 20 and 36 ÷ 6 = 6.
  - 'Add the partial quotients: 20 + 6 = 26.'
  answer: '26'
  note: 'Check using multiplication: 26 × 6 = 156.'
diagnostic:
- prompt: What is 7 × 50?
  options:
  - text: '35'
    correct: false
    feedback: 35 is the result of 7 × 5. Here there are 50, or five tens, in each group.
  - text: '350'
    correct: true
    feedback: 'Correct: 7 × 5 tens = 35 tens = 350.'
  - text: 3,500
    correct: false
    feedback: 50 is five tens, not five hundreds.
  - text: '57'
    correct: false
    feedback: This adds 7 and 50 instead of multiplying.
- prompt: Which calculation correctly uses partitioning to find 42 × 6?
  options:
  - text: (40 × 6) + 2
    correct: false
    feedback: The 2 ones also need to be multiplied by 6.
  - text: (40 + 6) × 2
    correct: false
    feedback: The correct partition is 42 = 40 + 2.
  - text: (40 × 6) + (2 × 6)
    correct: true
    feedback: 'Correct: multiply every part of 42 by 6.'
  - text: (40 × 6) − (2 × 6)
    correct: false
    feedback: The parts 40 and 2 make 42 by addition, not subtraction.
- prompt: Which mental calculation correctly finds 154 ÷ 7?
  options:
  - text: (140 ÷ 7) + (14 ÷ 7)
    correct: true
    feedback: 'Correct: 140 and 14 are both multiples of 7 and sum to 154.'
  - text: (140 ÷ 7) + 14
    correct: false
    feedback: You also need to divide the second part by 7.
  - text: (154 ÷ 5) + (154 ÷ 2)
    correct: false
    feedback: Splitting the divisor this way does not give a valid division method.
  - text: (140 ÷ 7) − (14 ÷ 7)
    correct: false
    feedback: 154 is 140 plus 14, not 140 minus 14.
practice:
- heading: Fluency · scale known facts
  items:
  - prompt: Calculate 6 × 40 mentally.
    answer_type: integer
    answer: 240
    solution: 6 × 4 = 24, so 6 × 4 tens = 24 tens = 240.
    misconceptions:
    - answer: 24
      feedback: 40 is ten times 4; the answer must be ten times 24.
  - prompt: Calculate 9 × 300 mentally.
    answer_type: integer
    answer: 2700
    solution: 9 × 3 = 27. Nine groups of 3 hundreds are 27 hundreds = 2,700.
  - prompt: Calculate 480 ÷ 6 mentally.
    answer_type: integer
    answer: 80
    solution: 48 ÷ 6 = 8, so 48 tens ÷ 6 = 8 tens = 80.
  - prompt: Calculate 6,300 ÷ 9 mentally.
    answer_type: integer
    answer: 700
    solution: 63 ÷ 9 = 7. Dividing 63 hundreds by 9 gives 7 hundreds = 700.
- heading: Partition for multiplication and division
  items:
  - prompt: Calculate 27 × 6 mentally.
    answer_type: integer
    answer: 162
    solution: (20 × 6) + (7 × 6) = 120 + 42 = 162.
    misconceptions:
    - answer: 127
      feedback: 'Both parts must be multiplied by 6: 120 + 42.'
  - prompt: Calculate 43 × 7 mentally.
    answer_type: integer
    answer: 301
    solution: (40 × 7) + (3 × 7) = 280 + 21 = 301.
  - prompt: Calculate 126 ÷ 6 mentally.
    answer_type: integer
    answer: 21
    solution: Partition 126 into 120 + 6. (120 ÷ 6) + (6 ÷ 6) = 20 + 1 = 21.
    misconceptions:
    - answer: 26
      feedback: You divided 120 by 6 but did not divide the remaining 6.
  - prompt: Calculate 168 ÷ 7 mentally.
    answer_type: integer
    answer: 24
    solution: 'Partition 168 into 140 + 28. 140 ÷ 7 = 20 and 28 ÷ 7 = 4. Add: 20 + 4 = 24.'
- heading: Choose an efficient mental strategy
  items:
  - prompt: Calculate 38 × 5 mentally.
    answer_type: integer
    answer: 190
    solution: 'Multiplying by 5 is equivalent to multiplying by 10 then halving: 38 × 10 ÷ 2 = 380 ÷ 2 = 190.'
  - prompt: Calculate 67 × 9 mentally.
    answer_type: integer
    answer: 603
    solution: 'Multiply by 10 and subtract one group: 670 − 67 = 603.'
    misconceptions:
    - answer: 669
      feedback: Subtract one entire group of 67, rather than subtracting 1.
  - prompt: Calculate 144 ÷ 4 mentally.
    answer_type: integer
    answer: 36
    solution: 'Dividing by 4 is the same as halving twice: 144 ÷ 2 = 72, then 72 ÷ 2 = 36.'
  - prompt: Calculate 252 ÷ 9 mentally.
    answer_type: integer
    answer: 28
    solution: 'Split 252 into 180 + 72, both multiples of 9. 180 ÷ 9 = 20 and 72 ÷ 9 = 8. Add: 28.'
challenge:
  prompt: Use the fact that 4 × 25 = 100 to calculate both 48 × 25 and 1,700 ÷ 25 mentally. Look for a way to use convenient groups of four or hundreds rather than a written method.
  answer_type: multi_part
  parts:
  - label: 48 × 25
    answer_type: integer
    answer: 1200
  - label: 1,700 ÷ 25
    answer_type: integer
    answer: 68
  solution: |-
    48 × 25: group the 48 lots of 25 into 12 sets of four. Each set is 100, so 12 × 100 = 1,200.
    1,700 ÷ 25: there are four 25s in each hundred. 1,700 contains 17 hundreds, so 17 × 4 = 68.
    Check: 68 × 25 = 1,700.
related:
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Recall the times-table products and exact division facts used to perform mental calculations.
- kind: Next skill
  title: Short and Long Multiplication
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-multiplication
  description: Use a written multiplication method when the numbers are less convenient.
- kind: Related skill
  title: Short and Long Division
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-division
  description: Use a written division algorithm when mental partitioning is not efficient.
- kind: Related skill
  title: Multiplication and Division Word Problems
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-and-division-word-problems
  description: Apply mental multiplication and division in contextual problems.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall multiplication and division facts up to 12 × 12. For example, 7 × 8 = 56, so 56 ÷ 7 = 8 and 56 ÷ 8 = 7.</p></div>
  <p>Mental multiplication and division use known number facts to make larger calculations easier. Choose a strategy suited to the numbers. In this skill, division questions have whole-number answers.</p>
  <h3 style="margin-top:18px">1. Scale a known fact</h3>
  <p>Use the same fact with tens or hundreds instead of ones. If 7 × 8 = 56, then 7 × 8 tens = 56 tens = 560.</p>
  <div role="img" aria-label="Scaling the fact 7 times 8 equals 56. 7 times 80 equals 560, and 560 divided by 7 equals 80." style="display:grid;grid-template-columns:1fr;gap:5px;margin:12px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:12px;text-align:center">
    <strong style="color:#132b45">7 × 8 = 56</strong><span style="font-size:.81rem;color:#53677a">Scale the second factor and product by 10</span><strong style="color:#185ea7">7 × 80 = 560</strong><strong style="color:#075d55">560 ÷ 7 = 80</strong>
  </div>
  <h3 style="margin-top:18px">2. Multiply by partitioning</h3>
  <p>Split one number into useful place-value parts, multiply each part, then add the partial products.</p>
  <div role="img" aria-label="Partition 32 into 30 and 2. Multiply each by 7 to get 210 and 14. Add to get 224." style="max-width:440px;margin:12px auto;border:1px solid #c7ddef;background:#f3f8fd;border-radius:10px;padding:11px;text-align:center">
    <div style="font-weight:750;color:#132b45;margin-bottom:6px">32 × 7 = (30 + 2) × 7</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
      <div style="border:1px solid #a9c8e0;background:#e1edf8;padding:8px 3px;border-radius:6px"><strong>30 × 7</strong><span style="display:block;color:#154e89;margin-top:3px;font-weight:650">210</span></div>
      <div style="border:1px solid #b1d6cf;background:#e8f7f3;padding:8px 3px;border-radius:6px"><strong>2 × 7</strong><span style="display:block;color:#075d55;margin-top:3px;font-weight:650">14</span></div>
    </div>
    <div style="margin-top:8px;color:#075d55;font-weight:750">210 + 14 = 224</div></div>
  <h3 style="margin-top:18px">3. Divide by partitioning</h3>
  <p>Split the dividend (the number being divided) into convenient multiples of the divisor. Divide each part by the <strong>same divisor</strong>, then add the quotients.</p>
  <div role="img" aria-label="Partition 132 into 120 and 12, divide each by 6 to get 20 and 2, add to get 22." style="max-width:440px;margin:12px auto;border:1px solid #c7ddef;background:#f3f8fd;border-radius:10px;padding:11px;text-align:center">
    <div style="font-weight:750;color:#132b45;margin-bottom:6px">132 ÷ 6 = (120 + 12) ÷ 6</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
      <div style="border:1px solid #a9c8e0;background:#e1edf8;padding:8px 3px;border-radius:6px"><strong>120 ÷ 6</strong><span style="display:block;color:#154e89;margin-top:3px;font-weight:650">20</span></div>
      <div style="border:1px solid #b1d6cf;background:#e8f7f3;padding:8px 3px;border-radius:6px"><strong>12 ÷ 6</strong><span style="display:block;color:#075d55;margin-top:3px;font-weight:650">2</span></div>
    </div>
    <div style="margin-top:8px;color:#075d55;font-weight:750">20 + 2 = 22</div></div>
  <p>You do not have to split a dividend into its ordinary hundreds, tens and ones. Choose parts that are easy to divide. For example, 168 ÷ 7 is easier as 140 ÷ 7 plus 28 ÷ 7.</p>
  <h3 style="margin-top:18px">4. Compensation and convenient factors</h3>
  <p>Use an easier nearby fact, then adjust. Multiplying by 9 is the same as multiplying by 10 and subtracting the original number once.</p>
  <div role="img" aria-label="36 times ten equals 360; subtract one group of 36 to obtain 324." style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr);gap:4px;align-items:center;margin:12px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:10px;padding:10px"><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">36</div><div style="text-align:center;color:#185ea7;font-size:.85rem;font-weight:700">×10<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">360</div><div style="text-align:center;color:#185ea7;font-size:.85rem;font-weight:700">−36<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">324</div></div>
  <p>Multiplying by 5 is multiplying by 10 and halving. For example, 46 × 5 = 460 ÷ 2 = 230.</p>
  <div role="img" aria-label="46 times ten gives 460, then halving gives 230." style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr);gap:4px;align-items:center;margin:12px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:10px;padding:10px"><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">46</div><div style="text-align:center;color:#185ea7;font-size:.85rem;font-weight:700">×10<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">460</div><div style="text-align:center;color:#185ea7;font-size:.85rem;font-weight:700">÷2<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">230</div></div>
  <p>Dividing by 4 can be performed by dividing by 2 twice. For example, 96 ÷ 4 = 96 ÷ 2 ÷ 2.</p>
  <div role="img" aria-label="96 divided by two gives 48; divide by two again to obtain 24." style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr);gap:4px;align-items:center;margin:12px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:10px;padding:10px"><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">96</div><div style="text-align:center;color:#185ea7;font-size:.85rem;font-weight:700">÷2<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">48</div><div style="text-align:center;color:#185ea7;font-size:.85rem;font-weight:700">÷2<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:8px 3px;text-align:center;font-weight:750;color:#132b45">24</div></div>
  <div class="tip"><strong>Check using a related fact.</strong><p>For 132 ÷ 6 = 22, check that 22 × 6 = 132. Choose a mental method that makes the arithmetic straightforward.</p></div>
  <div class="warning"><strong>Common mistake:</strong> In 34 × 6, do not multiply only the tens. Both 30 and 4 must be multiplied by 6. In 156 ÷ 6, divide each chosen part by 6. Splitting the divisor into added parts does not work in the same way.</div>
</div>
