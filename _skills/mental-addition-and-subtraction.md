---
layout: skill
title: Mental Addition and Subtraction
skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
objective: Use efficient mental strategies to add and subtract whole numbers, including partitioning, bridging, compensation and counting up.
hero:
  left: 48 + 99
  right: '147'
  caption: Add 100, then subtract 1
video_id: ''
video_title: Efficient mental strategies for adding and subtracting
video_plan:
- Retrieve number bonds to 10 and 100, and the place value of hundreds, tens and ones.
- 'Model partitioning and bridging: 47 + 36 by adding 30, then splitting 6 to reach the next multiple of 10.'
- Model compensation with 263 + 98 and 452 − 197. Show why adding too much requires subtraction, whereas subtracting too much requires addition.
- Use an open number line to count up from 487 to 503, combining the jumps to find the difference.
- Pause and try 354 + 99 and 602 − 198. Reveal 453 and 404, and ask which compensation adjustments were required.
examples:
- heading: Partition and bridge
  prompt: Calculate 47 + 36 mentally.
  steps:
  - 'Partition 36 into 30 and 6. Add 30 first: 47 + 30 = 77.'
  - Split 6 into 3 and 3. Add 3 to reach 80.
  - 'Add the remaining 3: 80 + 3 = 83.'
  answer: '83'
  note: Adding a multiple of ten first makes the remaining calculation easier.
- heading: Addition using compensation
  prompt: Calculate 263 + 98 mentally.
  steps:
  - Replace 98 with the nearby friendly number 100.
  - 263 + 100 = 363.
  - 'You added 2 too many, so subtract 2: 363 − 2 = 361.'
  answer: '361'
  note: When you add too much, subtract the amount added in error.
- heading: Subtraction using compensation
  prompt: Calculate 452 − 197 mentally.
  steps:
  - 'Subtract 200 instead of 197: 452 − 200 = 252.'
  - You subtracted 3 too many, so add 3 back.
  - 252 + 3 = 255.
  answer: '255'
  note: When you subtract too much, the answer must increase to compensate.
- heading: Count up to find a small difference
  prompt: Calculate 503 − 487 mentally.
  steps:
  - 'Start at 487 and count up to 500: add 13.'
  - 'Count up from 500 to 503: add 3.'
  - 'Combine the jumps: 13 + 3 = 16.'
  answer: '16'
  note: Counting up is efficient when the two numbers are close together.
diagnostic:
- prompt: Which calculation correctly finds 58 + 27 by partitioning?
  options:
  - text: 58 + 20 + 7 = 85
    correct: true
    feedback: 'Correct: 27 is 20 + 7.'
  - text: 58 + 2 + 7 = 67
    correct: false
    feedback: The 2 in 27 represents 20, not 2.
  - text: 58 + 20 − 7 = 71
    correct: false
    feedback: Both parts of 27 need to be added.
  - text: 58 + 20 + 10 = 88
    correct: false
    feedback: The ones part is 7, not 10.
- prompt: To calculate 316 + 99, first add 100 to get 416. What must you do next?
  options:
  - text: Add 1
    correct: false
    feedback: Adding 100 was already 1 too much. Adding another 1 makes the error larger.
  - text: Leave the answer as 416
    correct: false
    feedback: You added 100 rather than 99, so you need to make an adjustment.
  - text: Subtract 1
    correct: true
    feedback: 'Correct: 416 − 1 = 415.'
  - text: Subtract 100
    correct: false
    feedback: Only the extra 1 needs to be removed.
- prompt: What is 640 − 198?
  options:
  - text: '438'
    correct: false
    feedback: You have subtracted 200 and then subtracted another 2. You need to add 2 back.
  - text: '440'
    correct: false
    feedback: 440 is 640 − 200. You subtracted 2 too many.
  - text: '638'
    correct: false
    feedback: Subtracting just 2 ignores almost all of 198.
  - text: '442'
    correct: true
    feedback: 'Correct: 640 − 200 + 2 = 442.'
practice:
- heading: Fluency · partitioning and bridging
  items:
  - prompt: Calculate 46 + 27 mentally.
    answer_type: integer
    answer: 73
    solution: 'Add 20 to reach 66. Add 4 to reach 70, then the remaining 3: 73.'
    misconceptions:
    - answer: 66
      feedback: You added the tens in 27 but still need to add the 7 ones.
  - prompt: Calculate 85 − 32 mentally.
    answer_type: integer
    answer: 53
    solution: 'Subtract 30: 85 − 30 = 55. Subtract 2: 55 − 2 = 53.'
    misconceptions:
    - answer: 57
      feedback: After subtracting 30, subtract the remaining 2 rather than adding it.
  - prompt: Calculate 68 + 25 mentally.
    answer_type: integer
    answer: 93
    solution: '68 + 20 = 88. Add 2 to reach 90, then 3 more: 93.'
    misconceptions:
    - answer: 95
      feedback: After using 2 of the 5 ones to reach 90, only 3 ones remain.
  - prompt: Calculate 134 − 28 mentally.
    answer_type: integer
    answer: 106
    solution: '134 − 20 = 114. Subtract 4 to reach 110, then the remaining 4: 106.'
- heading: Compensation · use a nearby multiple of 10 or 100
  items:
  - prompt: Calculate 247 + 99 mentally.
    answer_type: integer
    answer: 346
    solution: '247 + 100 = 347. You added 1 too many, so subtract 1: 346.'
    misconceptions:
    - answer: 347
      feedback: You added 100, not 99. Subtract the extra 1.
  - prompt: Calculate 367 + 198 mentally.
    answer_type: integer
    answer: 565
    solution: '367 + 200 = 567. Subtract 2 to compensate: 565.'
    misconceptions:
    - answer: 569
      feedback: Adding 200 is 2 too much; subtract 2 instead of adding it.
  - prompt: Calculate 524 − 199 mentally.
    answer_type: integer
    answer: 325
    solution: '524 − 200 = 324. You subtracted 1 too many, so add 1: 325.'
    misconceptions:
    - answer: 323
      feedback: You already subtracted too much. Add 1 back, rather than subtracting 1.
  - prompt: Calculate 706 − 298 mentally.
    answer_type: integer
    answer: 408
    solution: '706 − 300 = 406. Add the 2 you subtracted in excess: 408.'
    misconceptions:
    - answer: 404
      feedback: Subtracting 300 removed 2 too many. Add 2 back.
- heading: Choosing an efficient strategy
  items:
  - prompt: Calculate 304 − 287 mentally.
    answer_type: integer
    answer: 17
    solution: 'Count up: 287 → 300 is a jump of 13; 300 → 304 is a jump of 4. Total difference: 13 + 4 = 17.'
  - prompt: Calculate 1,002 − 986 mentally.
    answer_type: integer
    answer: 16
    solution: 'Count up from 986 to 1,000 (14), then to 1,002 (2): 14 + 2 = 16.'
  - prompt: Calculate 38 + 67 + 62 mentally.
    answer_type: integer
    answer: 167
    solution: 'Rearrange the addition to make a friendly total: 38 + 62 = 100. Then 100 + 67 = 167.'
  - prompt: Calculate 997 − 498 mentally.
    answer_type: integer
    answer: 499
    solution: 'Subtract 500 first: 997 − 500 = 497. Add back 2: 499. Alternatively, add 2 to both numbers to get 999 − 500 = 499.'
challenge:
  prompt: A pupil replaces 598 + 297 − 199 with the easier calculation 600 + 300 − 200 = 700. Work out the single correction to apply to 700, then find the exact answer to the original calculation.
  answer_type: multi_part
  parts:
  - label: Correction to 700 (choose one)
    answer_type: choice
    answer: Subtract 4
    choices:
    - Add 4
    - Subtract 4
    - Subtract 6
    - Add 6
  - label: Exact value of 598 + 297 − 199
    answer_type: integer
    answer: 696
  solution: |-
    598 is 2 less than 600, and 297 is 3 less than 300. These changes require subtracting 2 and subtracting 3.
    199 is 1 less than 200, so the original calculation subtracts 1 less: add 1 back.
    The net correction is −2 − 3 + 1 = −4.
    700 − 4 = 696.
related:
- kind: Prerequisite
  title: Place Value of Integer Digits
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--place-value-of-integer-digits
  description: Partition whole numbers into hundreds, tens and ones to make mental calculations easier.
- kind: Next skill
  title: Written Addition of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-addition-of-integers
  description: Use an efficient written algorithm when a mental calculation is less convenient.
- kind: Related skill
  title: Written Subtraction of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-subtraction-of-integers
  description: Use column subtraction with exchanging for more demanding calculations.
- kind: Related skill
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Use the relationship between addition and subtraction to recover missing values.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall place value and number bonds to 10 and 100. For example, 36 = 30 + 6; 7 + 3 = 10; and 60 + 40 = 100.</p></div>
  <p>Mental calculation is about choosing a method that makes the numbers easier to work with. You may jot down intermediate totals, but aim to avoid a full written column method for these questions.</p>
  <h3 style="margin-top:18px">1. Partition and bridge</h3>
  <p>Split a number into useful parts, such as tens and ones. For <strong>56 + 27</strong>, add 20 first. Then split the remaining 7 into 4 and 3 so you can bridge through 80.</p>
  <div role="img" aria-label="56 plus 20 equals 76, plus 4 equals 80, plus 3 equals 83." style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr);gap:4px;align-items:center;margin:12px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:12px;padding:10px"><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">56</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">+20<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">76</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">+4<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">80</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">+3<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">83</div></div>
  <p>Partitioning works for subtraction too: 86 − 34 = 86 − 30 − 4 = 52.</p>
  <h3 style="margin-top:18px">2. Compensation</h3>
  <p>Replace a number with a nearby multiple of 10, 100 or 1,000, then correct the difference. For <strong>246 + 99</strong>, add 100 and remove the extra 1.</p>
  <div role="img" aria-label="246 plus 100 equals 346, minus 1 equals 345." style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr);gap:4px;align-items:center;margin:12px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:12px;padding:10px"><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">246</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">+100<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">346</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">−1<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">345</div></div>
  <p>For <strong>352 − 99</strong>, subtract 100 and add back the extra 1 that you removed.</p>
  <div role="img" aria-label="352 minus 100 equals 252, plus 1 equals 253." style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr);gap:4px;align-items:center;margin:12px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:12px;padding:10px"><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">352</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">−100<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">252</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">+1<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">253</div></div>
  <div class="tip"><strong>Keep the adjustment in mind.</strong><p>If you add too much, subtract the extra amount. If you subtract too much, add the extra amount back. If you add or subtract too little, make the opposite correction.</p></div>
  <h3 style="margin-top:18px">3. Count up to find a difference</h3>
  <p>When two numbers are close together, counting up from the smaller to the larger can be quicker than subtracting directly.</p>
  <p>For <strong>213 − 198</strong>, count up from 198 to 200, then to 213.</p>
  <div role="img" aria-label="Count up from 198 to 200 by adding two, then to 213 by adding thirteen." style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr) minmax(0,.72fr) minmax(0,1fr);gap:4px;align-items:center;margin:12px 0;background:#f3f8fd;border:1px solid #c7ddef;border-radius:12px;padding:10px"><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">198</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">+2<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">200</div><div style="text-align:center;color:#185ea7;font-weight:700;font-size:.85rem;line-height:1.25">+13<span aria-hidden="true" style="display:block;font-size:1.15rem">→</span></div><div style="background:#fff;border:1px solid #b1cce2;border-radius:8px;padding:9px 3px;text-align:center;font-weight:750;color:#132b45;font-size:1.05rem">213</div></div>
  <p>The difference is the total distance: 2 + 13 = <strong>15</strong>.</p>
  <h3 style="margin-top:18px">4. Rearrange additions to make friendly totals</h3>
  <p>For addition, numbers can be reordered without changing their sum. Look for number bonds or pairs that make a multiple of 10 or 100.</p>
  <div style="border:1px solid #b1d6cf;border-radius:10px;background:#e8f7f3;padding:12px;text-align:center">
    <strong style="font-size:1.1rem">27 + 58 + 73</strong>
    <p style="margin:6px 0"><strong style="color:#075d55">27 + 73</strong> + 58 = 100 + 58</p>
    <strong style="color:#075d55">= 158</strong>
  </div>
  <div class="warning"><strong>Common mistake:</strong> 470 − 98 is not 470 − 100 − 2. Subtracting 100 removes 2 too many, so add 2 back: 470 − 100 + 2 = 372.</div>
</div>
