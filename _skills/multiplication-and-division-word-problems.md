---
layout: skill
title: Multiplication and Division Word Problems
skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-and-division-word-problems
objective: Identify the relationship between quantities, choose multiplication or division to solve contextual problems, and interpret the answer using the correct units and any remainder.
hero:
  left: 7 × 24
  right: '168'
  caption: Groups × amount in each group = total
video_id: ''
video_title: Choosing multiplication or division in word problems
video_plan:
- 'Introduce the equal-groups relationship: number of groups × amount per group = total. Model it with 3 groups of 5.'
- Use the same relationship to compare multiplication, division by the number of groups, and division by the group size.
- 'Model a multiplicative comparison: one quantity is several times another. Identify which quantity is unknown.'
- Work through a grouping problem with a non-zero remainder; decide what the context requires.
- Model a two-step problem by calculating a total first and then dividing it into new groups. Pause the video for pupils to complete a similar problem.
examples:
- heading: Find a total using multiplication
  prompt: A coach has 24 seats. There are 7 identical coaches. How many seats are there altogether?
  steps:
  - 'Identify the number of groups: 7 coaches.'
  - 'Identify the size of each group: 24 seats. The total is unknown.'
  - 'Multiply: 7 × 24 = 7 × 20 + 7 × 4 = 140 + 28 = 168.'
  answer: 168 seats
  note: When you know both the number of equal groups and the amount in each group, multiply.
- heading: Find the size of each equal group
  prompt: A school shares 156 pencils equally among 12 classrooms. How many pencils does each classroom receive?
  steps:
  - The total is 156 pencils and the number of equal groups is 12 classrooms.
  - 'Find the unknown group size using division: 156 ÷ 12.'
  - 12 × 13 = 156, so 156 ÷ 12 = 13.
  answer: 13 pencils per classroom
  note: Sharing a known total among a known number of equal groups gives the size of each group.
- heading: Find the number of groups
  prompt: There are 158 tickets to file. Each folder can hold at most 12 tickets. What is the minimum number of folders needed?
  steps:
  - The total is 158 tickets and the group size is 12 tickets per folder.
  - 158 ÷ 12 = 13 remainder 2, because 12 × 13 = 156.
  - Thirteen folders are not enough. A fourteenth folder is needed for the last two tickets.
  answer: 14 folders
  note: The unknown is the number of groups. Divide, then decide whether the remainder requires an extra group.
- heading: Choose an operation at each step
  prompt: A supplier delivers 18 boxes containing 24 notebooks each. The school shares all the notebooks equally among 12 classes. How many notebooks does each class receive?
  steps:
  - 'Find the total number of notebooks: 18 × 24 = 432.'
  - 'The total is now known. Share it equally between 12 classes: 432 ÷ 12 = 36.'
  - 'Check: 12 × 36 = 432, the number delivered.'
  answer: 36 notebooks per class
  note: In a multi-step problem, a result from the first calculation becomes a known quantity in the next calculation.
diagnostic:
- prompt: A box contains 18 rulers. There are 14 identical boxes. Which calculation finds the total number of rulers?
  options:
  - text: 18 + 14
    correct: false
    feedback: The numbers represent rulers per box and boxes, not two quantities of rulers to add.
  - text: 18 × 14
    correct: true
    feedback: 'Correct: number of groups × amount in each group finds the total.'
  - text: 18 ÷ 14
    correct: false
    feedback: Division finds an unknown group size or number of groups when the total is known.
  - text: 14 − 18
    correct: false
    feedback: There is no difference to find; both numbers contribute to the total.
- prompt: 72 bottles are shared equally between 8 crates. Which calculation gives the number of bottles in each crate?
  options:
  - text: 72 × 8
    correct: false
    feedback: Multiplying would treat 72 as the number in each crate, rather than the total.
  - text: 72 − 8
    correct: false
    feedback: Subtracting once does not find the size of eight equal shares.
  - text: 8 ÷ 72
    correct: false
    feedback: The dividend must be the total number of bottles.
  - text: 72 ÷ 8
    correct: true
    feedback: 'Correct: divide the total by the known number of equal groups.'
- prompt: Maya collects 96 stickers. Alex collects 4 times as many stickers as Maya. Which statement is correct?
  options:
  - text: Alex collects 384 stickers
    correct: true
    feedback: 'Correct: Alex has four groups of 96 stickers, so 96 × 4 = 384.'
  - text: Alex collects 24 stickers
    correct: false
    feedback: Dividing by 4 would give a smaller amount; Alex has the larger amount.
  - text: Alex collects 100 stickers
    correct: false
    feedback: Four times as many means multiply by 4, not add 4.
  - text: Alex collects 92 stickers
    correct: false
    feedback: Four times as many does not mean subtract 4.
practice:
- heading: Identify the relationship
  items:
  - prompt: A shop receives 8 boxes of 36 tennis balls. How many tennis balls does it receive altogether?
    answer_type: integer
    answer: 288
    unit: balls
    solution: |-
      There are 8 equal groups, each containing 36 balls.
      8 × 36 = 288 balls.
    misconceptions:
    - answer: 44
      feedback: Adding 8 and 36 mixes the number of boxes with the number of balls in each box.
  - prompt: A teacher shares 144 exercise books equally among 9 tables. How many exercise books are placed on each table?
    answer_type: integer
    answer: 16
    unit: books
    solution: |-
      The total is 144 and there are 9 equal groups.
      144 ÷ 9 = 16 books per table.
    misconceptions:
    - answer: 1296
      feedback: 144 is the total, not the amount on one table. Divide it by 9.
  - prompt: A factory has 216 jars. Exactly 12 jars are packed into each crate. How many crates are filled?
    answer_type: integer
    answer: 18
    unit: crates
    solution: |-
      The total is 216 and each group contains 12.
      216 ÷ 12 = 18 crates.
    misconceptions:
    - answer: 2592
      feedback: 216 is the total number of jars. Divide by the number in each crate.
  - prompt: A runner completes 16 laps. A second runner completes 3 times as many laps. How many laps does the second runner complete?
    answer_type: integer
    answer: 48
    unit: laps
    solution: |-
      The second runner completes three groups of 16 laps.
      16 × 3 = 48 laps.
    misconceptions:
    - answer: 19
      feedback: Three times as many means multiply by 3, not add 3.
- heading: Choose and apply the operation
  items:
  - prompt: A school orders 28 packs of 45 folders. How many folders are ordered in total?
    answer_type: integer
    answer: 1260
    unit: folders
    solution: |-
      There are 28 equal groups of 45 folders.
      28 × 45 = (20 × 45) + (8 × 45) = 900 + 360 = 1,260 folders.
    misconceptions:
    - answer: 73
      feedback: The two numbers describe the number of packs and the amount per pack, so multiply.
  - prompt: An aquarium sells 468 tickets on Saturday. This is 6 times as many tickets as on Friday. How many tickets were sold on Friday?
    answer_type: integer
    answer: 78
    unit: tickets
    solution: |-
      Saturday’s total is six equal copies of Friday’s total.
      468 ÷ 6 = 78 tickets.
      Check: 78 × 6 = 468.
    misconceptions:
    - answer: 2808
      feedback: Saturday is already the larger amount. Divide to find Friday’s smaller amount.
    - answer: 462
      feedback: Six times as many is a multiplicative relationship, not a difference of 6.
  - prompt: A print shop has 397 leaflets. A full bundle contains 25 leaflets. How many full bundles can be made?
    answer_type: integer
    answer: 15
    unit: bundles
    solution: |-
      397 ÷ 25 = 15 remainder 22.
      15 full bundles use 375 leaflets. The remaining 22 cannot fill a bundle.
    misconceptions:
    - answer: 16
      feedback: Sixteen full bundles would require 400 leaflets.
  - prompt: There are 257 boxes to move. A van can carry at most 24 boxes on each trip. What is the minimum number of trips needed to move every box?
    answer_type: integer
    answer: 11
    unit: trips
    solution: |-
      257 ÷ 24 = 10 remainder 17.
      Ten trips carry 240 boxes. The final 17 boxes need one extra trip, so 11 trips.
    misconceptions:
    - answer: 10
      feedback: Ten trips leave 17 boxes behind. A further trip is needed.
- heading: Multi-step word problems
  items:
  - prompt: A leisure centre has 15 racks with 32 balls on each rack. All the balls are redistributed equally into 12 storage bins. How many balls are put in each bin?
    answer_type: integer
    answer: 40
    unit: balls
    solution: |-
      First find the total: 15 × 32 = 480 balls.
      Then share equally: 480 ÷ 12 = 40 balls per bin.
    misconceptions:
    - answer: 480
      feedback: 480 is the total, but the question asks for the number in each bin.
  - prompt: A company buys 216 identical notebooks for 9 departments, sharing them equally. Each notebook costs £3. What is the cost of the notebooks allocated to one department?
    answer_type: integer
    answer: 72
    unit: pounds
    solution: |-
      216 ÷ 9 = 24 notebooks per department.
      24 × £3 = £72 per department.
    misconceptions:
    - answer: 24
      feedback: 24 is the number of notebooks, not their cost.
    - answer: 648
      feedback: £648 is the cost for all departments, not one department.
  - prompt: A fundraiser receives 23 boxes, each containing 18 packets. The packets are repacked into full gift bags containing 8 packets each. How many full gift bags can be made?
    answer_type: integer
    answer: 51
    unit: bags
    solution: |-
      23 × 18 = 414 packets.
      414 ÷ 8 = 51 remainder 6.
      Only 51 bags can be full; 52 bags would require 416 packets.
    misconceptions:
    - answer: 52
      feedback: The question asks for full bags. There are not enough packets for a 52nd full bag.
    - answer: 414
      feedback: 414 is the number of packets; now divide by 8 to find full gift bags.
  - prompt: A delivery company has 15 crates, each containing 27 parcels. Every parcel must be moved in trolleys that carry at most 35 parcels each. The company fills each trolley before using another. Find both quantities.
    answer_type: multi_part
    parts:
    - label: Minimum number of trolleys needed
      answer_type: integer
      answer: 12
      unit: trolleys
    - label: Parcels in the last trolley
      answer_type: integer
      answer: 20
      unit: parcels
    solution: |-
      First multiply: 15 × 27 = 405 parcels.
      Then divide: 405 ÷ 35 = 11 remainder 20.
      Eleven full trolleys carry 385 parcels. A twelfth trolley carries the remaining 20 parcels.
challenge:
  prompt: A school needs 3 pencils for each of its 186 pupils. Supplier A sells boxes of 24 pencils at £7 per box. Supplier B sells boxes of 30 pencils at £9 per box. The school must buy all the pencils from one supplier and can only buy whole boxes. Which supplier can supply enough pencils for the lowest total cost?
  answer_type: multi_part
  parts:
  - label: Minimum boxes from supplier A
    answer_type: integer
    answer: 24
    unit: boxes
  - label: Total cost from supplier A
    answer_type: integer
    answer: 168
    unit: pounds
  - label: Minimum boxes from supplier B
    answer_type: integer
    answer: 19
    unit: boxes
  - label: Total cost from supplier B
    answer_type: integer
    answer: 171
    unit: pounds
  - label: Cheaper supplier
    answer_type: choice
    answer: Supplier A
    choices:
    - Supplier A
    - Supplier B
    - Both cost the same
  solution: |-
    Pencils required: 186 × 3 = 558.
    Supplier A: 558 ÷ 24 = 23 remainder 6, so 24 boxes are needed. 24 × £7 = £168.
    Supplier B: 558 ÷ 30 = 18 remainder 18, so 19 boxes are needed. 19 × £9 = £171.
    Supplier A is £3 cheaper, even though the school buys more boxes. The calculations must compare total cost, not just box count or price per box.
related:
- kind: Prerequisite
  title: Short and Long Multiplication
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-multiplication
  description: Use a reliable written method to multiply larger whole numbers.
- kind: Prerequisite
  title: Short and Long Division
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-division
  description: Divide accurately using an appropriate written method.
- kind: Prerequisite
  title: Interpreting Remainders
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--interpreting-remainders
  description: Decide whether a contextual quotient calls for rounding up, rounding down, or reporting the remainder.
- kind: Related skill
  title: Mental Multiplication and Division
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--mental-multiplication-and-division
  description: Use known facts and efficient mental methods when the numbers allow.
- kind: Related skill
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Use related multiplication and division calculations to check answers.
- kind: Next skill
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Evaluate expressions involving more than one operation in the correct order.
- kind: Related skill
  title: Solving Direct Proportion Word Problems
  skill_id: skill-ratio-proportion-and-rates-of-change--direct-and-inverse-proportion--direct-proportion--solving-direct-proportion-word-problems
  description: Extend multiplicative reasoning to proportional relationships.
---

<style>
.mw-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.mw-groups{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem;margin:.8rem 0}
.mw-group{display:flex;gap:4px;align-items:center;padding:9px;border:1px solid #8fb9b0;background:#fff;border-radius:7px}
.mw-dot{width:13px;height:13px;display:block;background:#087c73;border-radius:50%}
.mw-eq{font-size:1.16rem;font-weight:750;color:#075d55}
.mw-total{font-size:.9rem;color:#526877;margin:.45rem 0}
.mw-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.7rem;margin:1rem 0}
.mw-choice{border:1px solid #d9e4e8;border-radius:10px;padding:12px}
.mw-choice strong{display:block;color:#075d55}
.mw-bar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;max-width:420px;margin:.45rem 0}
.mw-part{min-width:0;padding:9px 0;text-align:center;border:1px solid #8fb9b0;background:#dceeea;border-radius:4px;color:#124a44;font-weight:700}
.mw-blank{visibility:hidden}
.mw-tag{font-size:.87rem;color:#526877;margin-top:.6rem}
.mw-flow{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem}
.mw-stage{padding:.65rem;border-radius:8px;background:#e4f1ed;color:#124a44;font-weight:700;text-align:center}
.mw-arrow{color:#526877;font-weight:700;padding:3px}
</style>
<div class="knowledge-text">
<h3>Use the equal-groups relationship</h3>
<p>Many multiplication and division problems involve equal groups. Identify the number of groups, the amount in each group and the total. Decide which of those quantities is unknown.</p>
<div class="mw-model" role="img" aria-label="Three groups each contain five counters; there are fifteen counters in total.">
<div class="mw-groups"><div class="mw-group"><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span></div><div class="mw-group"><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span></div><div class="mw-group"><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span><span class="mw-dot"></span></div></div>
<div class="mw-eq">3 × 5 = 15</div>
<p class="mw-total">Number of groups × amount in each group = total</p>
</div>
<div class="mw-cards">
<div class="mw-choice"><strong>Find the total</strong><p>3 groups of 5 counters.</p><div class="mw-eq">3 × 5 = 15</div><p class="mw-total">15 counters altogether.</p></div>
<div class="mw-choice"><strong>Find the amount in each group</strong><p>15 counters shared among 3 groups.</p><div class="mw-eq">15 ÷ 3 = 5</div><p class="mw-total">5 counters per group.</p></div>
<div class="mw-choice"><strong>Find the number of groups</strong><p>15 counters packed in groups of 5.</p><div class="mw-eq">15 ÷ 5 = 3</div><p class="mw-total">3 groups.</p></div>
</div>
<h3>Multiplicative comparisons</h3>
<p>Sometimes one amount is a multiple of another rather than a collection of physical groups. A bar model can help you identify the larger amount and the unknown.</p>
<div class="mw-model" role="img" aria-label="Sam has 12 books. Priya has three equal bars of 12 books, representing three times Sam's amount, or 36 books.">
<div class="mw-tag">Sam: 12 books</div><div class="mw-bar"><div class="mw-part">12</div><div class="mw-part mw-blank"></div><div class="mw-part mw-blank"></div></div>
<div class="mw-tag">Priya: 3 times as many books</div><div class="mw-bar"><div class="mw-part">12</div><div class="mw-part">12</div><div class="mw-part">12</div></div>
<p class="mw-total">If Sam's amount is known, multiply: 12 × 3 = 36.<br>If Priya's amount is known, divide: 36 ÷ 3 = 12.</p>
</div>
<h3>Multi-step problems</h3>
<p>Read the question, identify what you know and decide what must be calculated first. Then use that result in the next step. For example, 6 boxes each contain 15 pencils. All the pencils are shared equally among 10 tables.</p>
<div class="mw-model" role="img" aria-label="Six boxes with 15 pencils each make 90 pencils. Dividing 90 pencils equally among ten tables gives nine pencils per table.">
<div class="mw-flow"><div class="mw-stage">6 boxes<br>× 15 pencils</div><div class="mw-arrow">→</div><div class="mw-stage">90 pencils</div><div class="mw-arrow">÷ 10 tables →</div><div class="mw-stage">9 pencils<br>per table</div></div>
</div>
<div class="tip"><strong>Check your answer:</strong> Does the size of the answer make sense? Use inverse operations where possible, include the appropriate units and interpret any remainder in the context.</div>
<div class="warning"><strong>Common mistake:</strong> do not choose the operation from a single word. “Times as many” may require multiplication or division, depending on which amount is known. Identify the relationship first.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplication and division facts, written methods, and how to interpret a remainder. For example, 49 ÷ 6 = 8 remainder 1 gives 8 full groups but 9 containers if every item must be included.</p></div>
</div>
