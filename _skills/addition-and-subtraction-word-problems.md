---
layout: skill
title: Addition and Subtraction Word Problems
skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--addition-and-subtraction-word-problems
objective: Interpret whole-number word problems, choose addition or subtraction, represent the relationships between quantities and calculate an answer in context.
hero:
  left: 328 + 247
  right: '575'
  caption: Combine two known parts to find the total
video_id: ''
video_title: Choosing addition or subtraction in word problems
video_plan:
- Retrieve mental or written addition and subtraction, along with the part–whole model from missing-number problems.
- Model a combining problem and a decrease problem, explaining how each story can be represented as a number sentence or bar model.
- 'Model comparison: find how many more or fewer one quantity is than another. Show why “more” does not automatically mean add.'
- Demonstrate a two-step problem using 920 items, 268 sold in the morning and 175 in the afternoon. Identify the intermediate quantity required.
- 'Pause and try: 568 cans were collected on Friday, 124 fewer than on Thursday. How many were collected on Thursday? Reveal 692 and explain why addition is needed.'
examples:
- heading: Combine known parts to find a total
  prompt: A school fair sells 328 adult tickets and 247 child tickets. How many tickets are sold altogether?
  steps:
  - The adult tickets and child tickets are separate parts of the total.
  - 'To find the whole, add the two parts: 328 + 247.'
  - 'Calculate using a mental or written method: 328 + 247 = 575.'
  answer: 575 tickets
  note: The unit in the answer must match the question.
- heading: Find what remains
  prompt: A warehouse has 835 boxes. It sends 278 boxes to a shop. How many boxes remain in the warehouse?
  steps:
  - 835 is the starting whole. 278 boxes are removed.
  - 'Subtract the removed part from the starting whole: 835 − 278.'
  - Calculate 835 − 278 = 557. Check that the answer is smaller than 835.
  answer: 557 boxes
  note: The remaining amount and the removed amount add to the original total.
- heading: Compare two quantities
  prompt: The Red team scores 1,245 points and the Blue team scores 987 points. How many more points does Red have than Blue?
  steps:
  - The question asks for the difference between two scores, not their combined score.
  - 'Subtract the smaller score from the larger score: 1,245 − 987.'
  - Calculate 1,245 − 987 = 258.
  answer: 258 points more
  note: “How many more?” often asks you to subtract to find the difference.
- heading: Solve a two-step problem
  prompt: A market stall starts the day with 920 items. It sells 268 items in the morning and 175 items in the afternoon. How many items remain?
  steps:
  - 'Find the total number of items sold: 268 + 175 = 443.'
  - Subtract the total sold from the original 920 items.
  - 920 − 443 = 477.
  answer: 477 items
  note: Decide which intermediate quantity you need before finding the final answer.
diagnostic:
- prompt: A theatre has 785 seats. Tickets have been booked for 468 seats. Which calculation finds the number of unbooked seats?
  options:
  - text: 785 − 468
    correct: true
    feedback: 'Correct: subtract occupied seats from the total capacity.'
  - text: 785 + 468
    correct: false
    feedback: 785 is already the whole capacity. Adding bookings would exceed it.
  - text: 468 − 785
    correct: false
    feedback: Start with the total capacity, then subtract the booked places.
  - text: 785 − 785
    correct: false
    feedback: Not all seats have been booked.
- prompt: Zara scored 147 points. She scored 62 fewer points than Noah. Which calculation finds Noah’s score?
  options:
  - text: 147 − 62
    correct: false
    feedback: Zara has fewer points. Noah’s score must be greater, not smaller.
  - text: 147 + 147
    correct: false
    feedback: Noah scored 62 more, not twice as many.
  - text: 147 + 62
    correct: true
    feedback: 'Correct: Noah scored 62 more than Zara.'
  - text: 147 − 147
    correct: false
    feedback: The scores are not equal.
- prompt: A school needs 900 cans. It collects 365 on Monday and 287 on Tuesday. Which calculation gives the number still needed?
  options:
  - text: 365 + 287
    correct: false
    feedback: That finds the number already collected, not the number still needed.
  - text: 900 − 365 + 287
    correct: false
    feedback: Tuesday’s cans should reduce the number still needed.
  - text: 900 + 365 + 287
    correct: false
    feedback: Add the collected amounts, then subtract from the target.
  - text: 900 − (365 + 287)
    correct: true
    feedback: 'Correct: first find the collected total, then subtract it from the target.'
practice:
- heading: Fluency · choose an operation
  items:
  - prompt: A library has 248 fiction books and 173 non-fiction books on a display. How many books are on the display altogether?
    answer_type: integer
    answer: 421
    solution: 'The two types are separate parts. Add: 248 + 173 = 421 books.'
    misconceptions:
    - answer: 75
      feedback: 75 is the difference between the numbers. The question asks for the combined total.
  - prompt: A coach has 65 seats. There are passengers in 47 seats. How many seats are empty?
    answer_type: integer
    answer: 18
    solution: 'Subtract the occupied seats from the capacity: 65 − 47 = 18 empty seats.'
    misconceptions:
    - answer: 112
      feedback: 65 is already the total number of seats. Subtract the occupied seats.
  - prompt: Ava scores 186 points and Liam scores 249 points. How many more points does Liam have than Ava?
    answer_type: integer
    answer: 63
    solution: The difference is 249 − 186 = 63 points.
    misconceptions:
    - answer: 435
      feedback: Adding the scores finds the combined total, not the difference.
  - prompt: A museum has counted 967 visitors so far. Another 258 visitors enter. How many visitors have been counted in total?
    answer_type: integer
    answer: 1225
    solution: 'Add the increase to the original total: 967 + 258 = 1,225 visitors.'
- heading: Interpret the relationship · decide what is missing
  items:
  - prompt: Oak team raises £475. Birch team raises £86 more than Oak. How much money does Birch team raise?
    answer_type: integer
    answer: 561
    solution: 'Birch has more, so add the difference to Oak’s total: 475 + 86 = £561.'
    misconceptions:
    - answer: 389
      feedback: Birch raises more than Oak, so its amount must exceed 475.
    unit: pounds
  - prompt: A walk is 2,480 metres long. A walker has completed 1,735 metres. How many metres remain?
    answer_type: integer
    answer: 745
    solution: 'Subtract the distance completed from the total length: 2,480 − 1,735 = 745 metres.'
    unit: m
  - prompt: A class collects 568 cans on Friday. This is 124 fewer than they collected on Thursday. How many cans did they collect on Thursday?
    answer_type: integer
    answer: 692
    solution: 'Thursday’s amount was greater than Friday’s. Add 124 back: 568 + 124 = 692 cans.'
    misconceptions:
    - answer: 444
      feedback: Friday is the smaller value. Thursday must have more than 568 cans.
  - prompt: After donating 245 books, a school has 1,376 books left. How many books did it have before the donation?
    answer_type: integer
    answer: 1621
    solution: 'The original total consists of the remaining books and the donated books. Add: 1,376 + 245 = 1,621 books.'
    misconceptions:
    - answer: 1131
      feedback: The donation has already been removed; add it back to find the original number.
- heading: Multi-step problems · plan before calculating
  items:
  - prompt: A library begins the month with 1,340 books available. It buys another 286 books and then lends 417 books. How many are available at the end?
    answer_type: integer
    answer: 1209
    solution: 'First add the new stock: 1,340 + 286 = 1,626. Then subtract the books lent: 1,626 − 417 = 1,209 books.'
  - prompt: An event has room for 1,850 people. It sells 746 tickets online and 638 tickets at the door. How many spaces remain unfilled?
    answer_type: integer
    answer: 466
    solution: 'Total tickets sold: 746 + 638 = 1,384. Remaining spaces: 1,850 − 1,384 = 466.'
  - prompt: A school house scores 526 points on Monday and 487 on Tuesday. Another house scores 981 points in total over the same two days. How many more points does the first house score?
    answer_type: integer
    answer: 32
    solution: 'First house total: 526 + 487 = 1,013. Difference: 1,013 − 981 = 32 points.'
  - prompt: A charity has a target of £3,500. It raises £1,248 in week one and £1,365 in week two. How much more must it raise to reach its target?
    answer_type: integer
    answer: 887
    solution: 'Money raised: 1,248 + 1,365 = £2,613. Remaining: 3,500 − 2,613 = £887.'
    unit: pounds
challenge:
  prompt: A charity has a target of £3,000. On Monday it raises £785. On Tuesday it raises £126 less than on Monday. At the end of Wednesday it is still £874 short of its target. Find the amounts raised on Tuesday and Wednesday.
  answer_type: multi_part
  parts:
  - label: Amount raised on Tuesday
    answer_type: integer
    answer: 659
    unit: pounds
  - label: Amount raised on Wednesday
    answer_type: integer
    answer: 682
    unit: pounds
  solution: |-
    Tuesday: 785 − 126 = £659.
    Total raised by the end of Wednesday: 3,000 − 874 = £2,126.
    Monday and Tuesday together: 785 + 659 = £1,444.
    Wednesday: 2,126 − 1,444 = £682.
    Check: 785 + 659 + 682 + 874 = £3,000.
related:
- kind: Prerequisite
  title: Written Addition of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-addition-of-integers
  description: Use a reliable written method to calculate sums in larger-number word problems.
- kind: Prerequisite
  title: Written Subtraction of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-subtraction-of-integers
  description: Use column subtraction when calculating differences or remaining amounts.
- kind: Related skill
  title: Translating Words into Equations
  skill_id: skill-algebra--equations-and-formulae--forming-equations--translating-words-into-equations
  description: Translate a relationship described in words into an equation with an unknown.
- kind: Related skill
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Choose efficient mental calculations for simpler word problems and check reasonableness.
- kind: Related skill
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Use related addition and subtraction facts when the original amount or a part is unknown.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall written and mental addition and subtraction. A part–whole model shows how two or more parts relate to a total.</p></div>
  <p>In a word problem, you need to decide <strong>what calculation the situation represents</strong>. Do not choose an operation using a single word alone.</p>
  <h3 style="margin-top:18px">Model the situation</h3>
  <p><strong>Combine:</strong> If two separate groups are put together, add the parts to find the total.</p>
  <figure data-wp-target="knowledge1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Combine two known parts · not to scale</figcaption><div role="img" aria-label="Part-whole model: Total pupils ?; Class A 18; Class B 24. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Total pupils</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Class A</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">18</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Class B</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">24</strong></div></div></div></figure>
  <p><strong>Change:</strong> If part of a known starting amount is removed, subtract it to find the remaining amount.</p>
  <figure data-wp-target="knowledge2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Find the remaining part · not to scale</figcaption><div role="img" aria-label="Part-whole model: Original stock 80; Removed 25; Remaining ?. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Original stock</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">80</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Removed</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">25</strong></div><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Remaining</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div></div></div></figure>
  <p><strong>Compare:</strong> To find how many more or fewer one quantity is than another, subtract the smaller value from the larger value.</p>
  <figure data-wp-target="knowledge3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px">
      <figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Find the difference · not to scale</figcaption>
      <div role="img" aria-label="Comparison model. Team A: 85. Team B: 62. The difference between the aligned bars is unknown. Diagram not to scale." style="max-width:365px;margin:auto">
        <p style="font-size:.8rem;font-weight:650;color:#132b45;margin:3px 0">Team A: 85</p>
        <div style="display:grid;grid-template-columns:2fr 1fr;gap:0">
          <div style="height:28px;background:#dcecf8;border:1px solid #a9c8e0;border-radius:5px 0 0 5px"></div>
          <div style="height:28px;background:#fff4dd;border:1px solid #ddb972;border-radius:0 5px 5px 0;text-align:center;font-weight:700;padding:3px">?</div>
        </div>
        <p style="font-size:.8rem;font-weight:650;color:#132b45;margin:5px 0 3px">Team B: 62</p>
        <div style="display:grid;grid-template-columns:2fr 1fr"><div style="height:28px;background:#dcecf8;border:1px solid #a9c8e0;border-radius:5px"></div><div style="border-top:1px dashed #bb9b59;text-align:center;font-size:.72rem;color:#71521c;padding-top:4px">Difference</div></div>
      </div></figure>
  <h3 style="margin-top:18px">Read carefully when the starting amount is missing</h3>
  <p>If 17 items have been removed and 43 remain, the original amount is unknown. You need to add: 17 + 43 = 60.</p>
  <div class="tip"><strong>Words are clues, not rules.</strong><p>“Fewer than” can require addition. If Bea has 15 fewer stickers than Ali and Bea has 32, Ali must have 32 + 15 = 47. Decide which quantity is larger and which is unknown.</p></div>
  <h3 style="margin-top:18px">Plan your approach</h3>
  <div style="display:grid;grid-template-columns:1fr;gap:7px;margin:12px 0">
    <div style="display:grid;grid-template-columns:30px minmax(0,1fr);gap:7px;align-items:start;border:1px solid #c7ddef;padding:9px;border-radius:8px;background:#f3f8fd"><strong style="color:#185ea7;text-align:center">1</strong><div><strong>Understand.</strong> Identify what is known and what the question is asking you to find.</div></div>
    <div style="display:grid;grid-template-columns:30px minmax(0,1fr);gap:7px;align-items:start;border:1px solid #c7ddef;padding:9px;border-radius:8px;background:#f3f8fd"><strong style="color:#185ea7;text-align:center">2</strong><div><strong>Represent.</strong> Make a bar model, number sentence or short calculation plan.</div></div>
    <div style="display:grid;grid-template-columns:30px minmax(0,1fr);gap:7px;align-items:start;border:1px solid #c7ddef;padding:9px;border-radius:8px;background:#f3f8fd"><strong style="color:#185ea7;text-align:center">3</strong><div><strong>Calculate.</strong> Choose a mental or written method; for multi-step problems, calculate the intermediate quantity first.</div></div>
    <div style="display:grid;grid-template-columns:30px minmax(0,1fr);gap:7px;align-items:start;border:1px solid #c7ddef;padding:9px;border-radius:8px;background:#f3f8fd"><strong style="color:#185ea7;text-align:center">4</strong><div><strong>Check and answer.</strong> Does the value make sense, and does it answer the actual question? Include the appropriate unit.</div></div>
  </div>
  <div class="warning"><strong>Common mistake:</strong> Adding every number in a question. For “A shop has 250 items and sells 70,” adding gives 320 items, which cannot be the stock remaining. Use the relationship between the quantities.</div>
</div>
<div id="wp-diagram-bank">
  <h3>Models for the questions</h3>
  <p>Use the model labelled with the corresponding worked example or practice question.</p>
  <figure data-wp-target="example1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 1 · not to scale</figcaption><div role="img" aria-label="Part-whole model: Total tickets ?; Adult tickets 328; Child tickets 247. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Total tickets</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Adult tickets</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">328</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Child tickets</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">247</strong></div></div></div></figure><figure data-wp-target="example2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 2 · not to scale</figcaption><div role="img" aria-label="Part-whole model: Original boxes 835; Sent to shop 278; Remaining ?. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Original boxes</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">835</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Sent to shop</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">278</strong></div><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Remaining</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div></div></div></figure><figure data-wp-target="example3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px">
      <figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 3 · not to scale</figcaption>
      <div role="img" aria-label="Comparison model. Red team: 1245. Blue team: 987. The difference between the aligned bars is unknown. Diagram not to scale." style="max-width:365px;margin:auto">
        <p style="font-size:.8rem;font-weight:650;color:#132b45;margin:3px 0">Red team: 1,245</p>
        <div style="display:grid;grid-template-columns:2fr 1fr;gap:0">
          <div style="height:28px;background:#dcecf8;border:1px solid #a9c8e0;border-radius:5px 0 0 5px"></div>
          <div style="height:28px;background:#fff4dd;border:1px solid #ddb972;border-radius:0 5px 5px 0;text-align:center;font-weight:700;padding:3px">?</div>
        </div>
        <p style="font-size:.8rem;font-weight:650;color:#132b45;margin:5px 0 3px">Blue team: 987</p>
        <div style="display:grid;grid-template-columns:2fr 1fr"><div style="height:28px;background:#dcecf8;border:1px solid #a9c8e0;border-radius:5px"></div><div style="border-top:1px dashed #bb9b59;text-align:center;font-size:.72rem;color:#71521c;padding-top:4px">Difference</div></div>
      </div></figure><figure data-wp-target="example4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 4 · not to scale</figcaption><div role="img" aria-label="Part-whole model: Original items 920; Total sold 268 + 175; Remaining ?. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Original items</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">920</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Total sold</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">268 + 175</strong></div><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Remaining</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div></div></div></figure><figure data-wp-target="practice1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 1 · not to scale</figcaption><div role="img" aria-label="Part-whole model: Total books ?; Fiction 248; Non-fiction 173. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Total books</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Fiction</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">248</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Non-fiction</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">173</strong></div></div></div></figure><figure data-wp-target="practice2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 2 · not to scale</figcaption><div role="img" aria-label="Part-whole model: Total seats 65; Occupied 47; Empty ?. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Total seats</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">65</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Occupied</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">47</strong></div><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Empty</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div></div></div></figure><figure data-wp-target="practice3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px">
      <figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 3 · not to scale</figcaption>
      <div role="img" aria-label="Comparison model. Liam: 249. Ava: 186. The difference between the aligned bars is unknown. Diagram not to scale." style="max-width:365px;margin:auto">
        <p style="font-size:.8rem;font-weight:650;color:#132b45;margin:3px 0">Liam: 249</p>
        <div style="display:grid;grid-template-columns:2fr 1fr;gap:0">
          <div style="height:28px;background:#dcecf8;border:1px solid #a9c8e0;border-radius:5px 0 0 5px"></div>
          <div style="height:28px;background:#fff4dd;border:1px solid #ddb972;border-radius:0 5px 5px 0;text-align:center;font-weight:700;padding:3px">?</div>
        </div>
        <p style="font-size:.8rem;font-weight:650;color:#132b45;margin:5px 0 3px">Ava: 186</p>
        <div style="display:grid;grid-template-columns:2fr 1fr"><div style="height:28px;background:#dcecf8;border:1px solid #a9c8e0;border-radius:5px"></div><div style="border-top:1px dashed #bb9b59;text-align:center;font-size:.72rem;color:#71521c;padding-top:4px">Difference</div></div>
      </div></figure><figure data-wp-target="practice4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 4 · not to scale</figcaption><div role="img" aria-label="Part-whole model: Total visitors ?; Original count 967; Another group 258. Diagram not to scale." style="max-width:365px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Total visitors</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">?</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Original count</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">967</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:7px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem;overflow-wrap:anywhere">Another group</span><strong style="display:block;font-size:1.04rem;font-variant-numeric:tabular-nums">258</strong></div></div></div></figure>
</div>
<script>
/* Place the authored models by the relevant prompts in the shared layout.
   The labelled model bank remains visible if JavaScript is unavailable. */
(function() {
  function placeFigures() {
    var bank = document.getElementById('wp-diagram-bank');
    if (!bank) return;
    var map = {example: ['#examples .example', '.prompt'], practice: ['#practice .question', '.question-header']};
    Array.from(bank.querySelectorAll('figure[data-wp-target]')).forEach(function(fig) {
      var key = fig.getAttribute('data-wp-target');
      var m = /^(example|practice)([0-9]+)$/.exec(key);
      if (!m) return;
      var card = document.querySelectorAll(map[m[1]][0])[Number(m[2])-1];
      var anchor = card && card.querySelector(map[m[1]][1]);
      if (!anchor || !anchor.parentNode) return;
      anchor.parentNode.insertBefore(fig, anchor.nextSibling);
      var caption = fig.querySelector('figcaption');
      if (caption) caption.textContent = 'Bar model · not to scale';
    });
    if (!bank.querySelector('figure[data-wp-target]')) bank.hidden = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFigures);
  else placeFigures();
})();
</script>
