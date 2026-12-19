---
layout: skill
title: Inverse Operations and Missing Numbers
skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
objective: Use the inverse relationship between addition and subtraction to find missing whole numbers, recognising which part or whole is unknown.
hero:
  left: 28 + 37
  right: '65'
  caption: 'Related inverse fact: 65 − 28 = 37'
video_id: ''
video_title: Finding missing numbers using inverse operations
video_plan:
- Retrieve mental and written addition and subtraction. Explain that addition and subtraction are inverse operations because one undoes the other.
- Use a part–whole bar model for 14 + 22 = 36. Write the related fact family, including both subtraction facts.
- 'Model missing addends on either side of the plus sign: 28 + □ = 65 and □ + 146 = 392. Identify the missing part and subtract the known part from the whole.'
- 'Contrast two subtraction equations: 90 − □ = 37 has a missing part, while □ − 178 = 345 has a missing whole. Use a bar model to choose the operation.'
- 'Pause and try: 402 − □ = 175 and □ − 63 = 48. Reveal 227 and 111 and check each value by substitution.'
examples:
- heading: Missing second addend
  prompt: 'Find the missing number: 28 + □ = 65.'
  steps:
  - The whole is 65. One part is 28 and the other part is unknown.
  - 'Subtract the known part from the whole: 65 − 28 = 37.'
  - Check that 28 + 37 = 65.
  answer: '37'
  note: A missing part is found by subtracting the known part from the whole.
- heading: Missing first addend
  prompt: 'Find the missing number: □ + 146 = 392.'
  steps:
  - The whole is 392. One part is 146.
  - The unknown is still a part, even though the box is before the plus sign.
  - 'Subtract: 392 − 146 = 246. Check: 246 + 146 = 392.'
  answer: '246'
  note: Addition can be written in either order without changing the total.
- heading: Missing amount subtracted
  prompt: 'Find the missing number: 90 − □ = 37.'
  steps:
  - 90 is the starting whole. 37 is the part left after subtraction.
  - 'The missing amount is the other part: 90 − 37 = 53.'
  - 'Check: 90 − 53 = 37.'
  answer: '53'
  note: Do not add 90 and 37. Both 37 and the missing amount are parts of 90.
- heading: Missing starting number
  prompt: 'Find the missing number: □ − 178 = 345.'
  steps:
  - The starting whole is unknown. 178 was removed and 345 remains.
  - 'Put the two known parts together: 178 + 345 = 523.'
  - 'Check: 523 − 178 = 345.'
  answer: '523'
  note: A missing whole is found by adding the two parts.
diagnostic:
- prompt: Which calculation finds the missing number in 37 + □ = 82?
  options:
  - text: 82 − 37
    correct: true
    feedback: 'Correct: subtract the known part from the whole.'
  - text: 82 + 37
    correct: false
    feedback: 82 is already the total. Adding another 37 makes it too large.
  - text: 37 + 37
    correct: false
    feedback: This doubles the known part; the missing part need not be the same.
  - text: 82 − 82
    correct: false
    feedback: You must subtract the known part, 37, from 82.
- prompt: Find the missing number in 96 − □ = 58.
  options:
  - text: '154'
    correct: false
    feedback: This adds the two known values. The missing number is a part of 96.
  - text: '96'
    correct: false
    feedback: Subtracting 96 from itself gives zero, not 58.
  - text: '38'
    correct: true
    feedback: 'Correct: 96 − 58 = 38, and 96 − 38 = 58.'
  - text: '58'
    correct: false
    feedback: 58 is the amount remaining, not the amount removed.
- prompt: Find the missing number in □ − 47 = 86.
  options:
  - text: '39'
    correct: false
    feedback: 86 − 47 gives 39, but the unknown is the whole before subtraction.
  - text: '47'
    correct: false
    feedback: 47 is the amount subtracted, not the starting number.
  - text: '86'
    correct: false
    feedback: 86 is the amount left, not the starting number.
  - text: '133'
    correct: true
    feedback: 'Correct: add the two parts, 47 + 86 = 133. Check: 133 − 47 = 86.'
practice:
- heading: Fluency · missing addends
  items:
  - prompt: 'Find the missing number: 43 + □ = 91.'
    answer_type: integer
    answer: 48
    solution: 'The whole is 91. Subtract the known part: 91 − 43 = 48. Check: 43 + 48 = 91.'
    misconceptions:
    - answer: 134
      feedback: 91 is already the whole. Subtract rather than add.
  - prompt: 'Find the missing number: □ + 26 = 84.'
    answer_type: integer
    answer: 58
    solution: '84 − 26 = 58. Check: 58 + 26 = 84.'
  - prompt: 'Find the missing number: 156 + □ = 320.'
    answer_type: integer
    answer: 164
    solution: '320 − 156 = 164. Check: 156 + 164 = 320.'
  - prompt: 'Find the missing number: 645 = □ + 278.'
    answer_type: integer
    answer: 367
    solution: 'The equals sign means both sides have the same value. The whole is 645. Subtract: 645 − 278 = 367.'
- heading: Missing starting numbers and amounts subtracted
  items:
  - prompt: 'Find the missing number: 94 − □ = 57.'
    answer_type: integer
    answer: 37
    solution: 94 is the whole and 57 is the part that remains. The missing part is 94 − 57 = 37.
    misconceptions:
    - answer: 151
      feedback: The starting whole is known. Find the missing part using subtraction.
  - prompt: 'Find the missing number: □ − 63 = 48.'
    answer_type: integer
    answer: 111
    solution: 'The starting whole is missing. Add the parts: 63 + 48 = 111. Check: 111 − 63 = 48.'
    misconceptions:
    - answer: 15
      feedback: 48 is the part left, not the whole. Adding back 63 gives the starting number.
  - prompt: 'Find the missing number: 402 − □ = 175.'
    answer_type: integer
    answer: 227
    solution: 'Subtract the remaining part from the whole: 402 − 175 = 227. Check: 402 − 227 = 175.'
  - prompt: 'Find the missing number: □ − 367 = 498.'
    answer_type: integer
    answer: 865
    solution: 'Add the two known parts: 367 + 498 = 865. Check: 865 − 367 = 498.'
- heading: Mixed practice · choose the operation
  items:
  - prompt: 'Find the missing number: 1,205 = □ − 296.'
    answer_type: integer
    answer: 1501
    solution: 'The starting whole is unknown. Add back the amount removed: 1,205 + 296 = 1,501.'
  - prompt: 'Find the missing number: 2,000 − □ = 843.'
    answer_type: integer
    answer: 1157
    solution: 'The missing part is 2,000 − 843 = 1,157. Check: 2,000 − 1,157 = 843.'
  - prompt: 'Find the missing number: 729 + □ = 1,638.'
    answer_type: integer
    answer: 909
    solution: 'Subtract the known part from the whole: 1,638 − 729 = 909. Check: 729 + 909 = 1,638.'
  - prompt: 'The same square represents the same number in both statements. Find □ in 1,460 − □ = 637, then complete the related addition: □ + 637 = ?'
    answer_type: multi_part
    parts:
    - label: Value of the square
      answer_type: integer
      answer: 823
    - label: Total of the related addition
      answer_type: integer
      answer: 1460
    solution: 1,460 − 637 = 823. The related addition is 823 + 637 = 1,460.
challenge:
  prompt: 'Two number sentences share the same value of the square. Find both missing numbers: □ + 248 = 913 and □ − △ = 286.'
  answer_type: multi_part
  parts:
  - label: Value of □
    answer_type: integer
    answer: 665
  - label: Value of △
    answer_type: integer
    answer: 379
  solution: |-
    First find the missing part in the addition: □ = 913 − 248 = 665.
    Replace □ with 665 in the subtraction: 665 − △ = 286.
    The missing part is △ = 665 − 286 = 379.
    Check: 665 + 248 = 913 and 665 − 379 = 286.
related:
- kind: Prerequisite
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Use mental calculation when the related addition or subtraction is straightforward.
- kind: Prerequisite
  title: Written Addition of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-addition-of-integers
  description: Use column addition to calculate missing wholes involving larger integers.
- kind: Prerequisite
  title: Written Subtraction of Integers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--written-subtraction-of-integers
  description: Use column subtraction to calculate missing parts involving larger integers.
- kind: Related skill
  title: Finding Inputs Using Inverse Operations
  skill_id: skill-algebra--equations-and-formulae--function-machines--finding-inputs-using-inverse-operations
  description: Reverse operations to recover the input of a function machine.
- kind: Related skill
  title: One-Step Equations
  skill_id: skill-algebra--equations-and-formulae--solving-linear-equations--one-step-equations
  description: Use inverse operations to solve equations with an unknown.
- kind: Related skill
  title: Checking Using Inverse Operations
  skill_id: skill-number--accuracy-and-estimation--estimation-and-checking--checking-using-inverse-operations
  description: Check arithmetic results using the related inverse operation.
---

<div class="knowledge-text">
  <div class="recap" id="prerequisite"><strong>Before you start</strong><p>You should be able to add and subtract whole numbers using mental or written methods. Recall that an equals sign means that the expressions on either side have the same value.</p></div>
  <p>Addition and subtraction are <strong>inverse operations</strong>. Adding an amount and then subtracting the same amount returns you to the starting number.</p>
  <div style="border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:12px;margin:14px 0">
    <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;text-align:center;gap:8px;max-width:330px;margin:auto">
      <div style="background:#fff;border:1px solid #abc9e2;padding:15px 5px;border-radius:8px;font-size:1.25rem;font-weight:750">28</div>
      <div style="color:#185ea7;font-weight:700;text-align:center"><span style="display:block">+37 →</span><span style="display:block">← −37</span></div>
      <div style="background:#fff;border:1px solid #abc9e2;padding:15px 5px;border-radius:8px;font-size:1.25rem;font-weight:750">65</div>
    </div>
  </div>
  <h3 style="margin-top:18px">Fact families</h3>
  <p>The two parts of a whole can be added in either order. Subtract either part from the whole to find the other part.</p>
  <figure data-pw-target="knowledge1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">A fact family · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 36; first part 14; second part 22. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">36</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">14</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">22</strong></div></div></div></figure>
  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;text-align:center;margin:12px 0">
    <div style="border:1px solid #b1d6cf;background:#e8f7f3;border-radius:8px;padding:10px 3px;font-weight:700">14 + 22 = 36</div>
    <div style="border:1px solid #b1d6cf;background:#e8f7f3;border-radius:8px;padding:10px 3px;font-weight:700">22 + 14 = 36</div>
    <div style="border:1px solid #c7ddef;background:#f3f8fd;border-radius:8px;padding:10px 3px;font-weight:700">36 − 14 = 22</div>
    <div style="border:1px solid #c7ddef;background:#f3f8fd;border-radius:8px;padding:10px 3px;font-weight:700">36 − 22 = 14</div>
  </div>
  <h3 style="margin-top:18px">Decide whether the missing value is a part or the whole</h3>
  <figure data-pw-target="knowledge2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Find the missing whole by adding the parts · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole □; first part 19; second part 35. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">19</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">35</strong></div></div></div></figure>
  <div class="tip"><strong>Missing whole:</strong> Add the known parts. <p>□ = 19 + 35 = 54.</p></div>
  <div class="tip"><strong>Missing part:</strong> Subtract the known part from the whole. <p>If 19 + □ = 54, then □ = 54 − 19 = 35.</p></div>
  <h3 style="margin-top:18px">Where is the missing number?</h3>
  <div style="overflow-x:auto;margin:12px 0"><table style="border-collapse:collapse;width:100%;min-width:300px;text-align:left"><thead><tr><th scope="col" style="background:#e1edf8;padding:8px;border:1px solid #bad0e4">Number sentence</th><th scope="col" style="background:#e1edf8;padding:8px;border:1px solid #bad0e4">Calculation to find □</th></tr></thead><tbody><tr><td style="border:1px solid #bad0e4;padding:8px;font-weight:650">24 + □ = 56</td><td style="border:1px solid #bad0e4;padding:8px">56 − 24 = 32</td></tr><tr><td style="border:1px solid #bad0e4;padding:8px;font-weight:650">□ + 24 = 56</td><td style="border:1px solid #bad0e4;padding:8px">56 − 24 = 32</td></tr><tr><td style="border:1px solid #bad0e4;padding:8px;font-weight:650">56 − □ = 24</td><td style="border:1px solid #bad0e4;padding:8px">56 − 24 = 32</td></tr><tr><td style="border:1px solid #bad0e4;padding:8px;font-weight:650">□ − 24 = 32</td><td style="border:1px solid #bad0e4;padding:8px">24 + 32 = 56</td></tr></tbody></table></div>
  <p>Finally, substitute your answer into the original number sentence to check that both sides are equal.</p>
  <div class="warning"><strong>Common mistake:</strong> Thinking every missing-number subtraction must be solved by adding. In 90 − □ = 37, the whole is already known, so subtract 37 from 90 to find the missing part.</div>
</div>
<div id="pw-diagram-bank">
  <h3>Part–whole diagrams for the questions</h3>
  <p>Use the model labelled with the corresponding worked example or practice question.</p>
  <figure data-pw-target="example1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 1 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 65; first part 28; second part □. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">65</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">28</strong></div><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div></div></div></figure><figure data-pw-target="example2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 2 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 392; first part □; second part 146. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">392</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">146</strong></div></div></div></figure><figure data-pw-target="example3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 3 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 90; first part □; second part 37. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">90</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">37</strong></div></div></div></figure><figure data-pw-target="example4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Worked example 4 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole □; first part 178; second part 345. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">178</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">345</strong></div></div></div></figure><figure data-pw-target="practice1" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 1 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 91; first part 43; second part □. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">91</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">43</strong></div><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div></div></div></figure><figure data-pw-target="practice2" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 2 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 84; first part □; second part 26. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">84</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">26</strong></div></div></div></figure><figure data-pw-target="practice3" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 3 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 320; first part 156; second part □. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">320</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">156</strong></div><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div></div></div></figure><figure data-pw-target="practice4" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 4 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 645; first part □; second part 278. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">645</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">278</strong></div></div></div></figure><figure data-pw-target="practice5" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 5 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole 94; first part □; second part 57. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #a9c8e0;background:#e0edf9;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">94</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">57</strong></div></div></div></figure><figure data-pw-target="practice6" style="margin:10px 0;border:1px solid #c7ddef;border-radius:10px;background:#f3f8fd;padding:10px"><figcaption style="font-size:.78rem;color:#53677a;margin-bottom:5px">Question 6 · diagram not to scale</figcaption><div role="img" aria-label="Part-whole model: whole □; first part 63; second part 48. Not to scale." style="max-width:345px;margin:auto;display:grid;gap:4px"><div style="border:1px solid #ddb972;background:#fff4dd;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Whole</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">□</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px"><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">63</strong></div><div style="border:1px solid #a9c8e0;background:#e8f7f3;border-radius:5px;text-align:center;padding:8px 3px;color:#132b45;min-width:0"><span style="display:block;color:#53677a;font-size:.75rem">Part</span><strong style="display:block;font-size:1.14rem;font-variant-numeric:tabular-nums">48</strong></div></div></div></figure>
</div>
<script>
/* Place the authored models by the relevant prompts in the shared layout.
   The labelled model bank remains visible if JavaScript is unavailable. */
(function() {
  function placeFigures() {
    var bank = document.getElementById('pw-diagram-bank');
    if (!bank) return;
    var map = {example: ['#examples .example', '.prompt'], practice: ['#practice .question', '.question-header']};
    Array.from(bank.querySelectorAll('figure[data-pw-target]')).forEach(function(fig) {
      var key = fig.getAttribute('data-pw-target');
      var m = /^(example|practice)([0-9]+)$/.exec(key);
      if (!m) return;
      var card = document.querySelectorAll(map[m[1]][0])[Number(m[2])-1];
      var anchor = card && card.querySelector(map[m[1]][1]);
      if (!anchor || !anchor.parentNode) return;
      anchor.parentNode.insertBefore(fig, anchor.nextSibling);
      var caption = fig.querySelector('figcaption');
      if (caption) caption.textContent = 'Part–whole model · not to scale';
    });
    if (!bank.querySelector('figure[data-pw-target]')) bank.hidden = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFigures);
  else placeFigures();
})();
</script>
