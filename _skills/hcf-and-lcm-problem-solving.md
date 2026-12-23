---
layout: skill
title: HCF and LCM Problem Solving
skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-and-lcm-problem-solving
objective: Decide whether to use the highest common factor or lowest common multiple in context, calculate it efficiently, and interpret the result in the problem.
hero:
  left: HCF(12, 18)
  right: '6'
  caption: The same numbers have LCM(12, 18) = 36; the context determines which is needed
video_id: ''
video_title: Choosing the HCF or LCM in problem solving
video_plan:
- Retrieve the meanings of HCF and LCM and the two calculation methods from the previous skills.
- 'Compare two problems using 12 and 18: making identical groups using all items, and finding when two repeating events next coincide.'
- 'Explain how to identify the relationship: does the unknown divide both given numbers, or must it be divisible by both?'
- Model cutting lengths and buying equal quantities in whole packs, avoiding reliance on keywords alone.
- Model checking constraints and interpreting the calculated value in the context, including the units and any follow-up calculation.
examples:
- heading: 'HCF: make the greatest number of identical groups'
  prompt: There are 12 red counters and 18 blue counters. Make the greatest number of identical bags, using every counter. How many bags can be made, and what goes in each bag?
  steps:
  - The number of bags must divide 12 and 18 exactly. We want the greatest possible number of bags, so use the HCF.
  - Common factors of 12 and 18 are 1, 2, 3 and 6. HCF = 6.
  - 12 ÷ 6 = 2 red counters and 18 ÷ 6 = 3 blue counters per bag.
  answer: 6 bags; 2 red and 3 blue counters in each
  note: The HCF gives the number of bags here, not the number of counters in each bag.
- heading: 'LCM: find when two events next coincide'
  prompt: Two alarms sound together now. One sounds every 12 minutes and the other every 18 minutes. How long will it be until they next sound together?
  steps:
  - The elapsed time must be a positive multiple of 12 and 18. We want the earliest shared time, so use the LCM.
  - 'Multiples of 12: 12, 24, 36. Multiples of 18: 18, 36.'
  - The first positive shared value is 36.
  answer: 36 minutes
  note: The same two numbers occur in Example 1, but the context changes which method is needed.
- heading: 'HCF: cut equal lengths without waste'
  prompt: Two pieces of rope measure 48 cm and 60 cm. They are cut into pieces of equal length with no rope left over. Find the greatest possible length of each piece.
  steps:
  - A piece length must divide both lengths exactly, so use the HCF.
  - 48 = 2⁴ × 3 and 60 = 2² × 3 × 5.
  - 'Use minimum exponents: 2² × 3 = 12.'
  answer: 12 cm
  note: The HCF gives the length of each piece. There are 4 pieces from the first rope and 5 from the second.
- heading: 'LCM: buy equal quantities in whole packs'
  prompt: Apples come in packs of 6 and oranges in packs of 8. What is the smallest equal positive number of apples and oranges you can buy, using only whole packs?
  steps:
  - The number of apples must be a multiple of 6 and the number of oranges a multiple of 8. The quantities must be equal, so use the LCM.
  - '6 = 2 × 3 and 8 = 2³. Take maximum exponents: 2³ × 3 = 24.'
  - Buy 24 ÷ 6 = 4 packs of apples and 24 ÷ 8 = 3 packs of oranges.
  answer: 24 of each; 4 apple packs and 3 orange packs
  note: The LCM gives the smallest shared quantity, not the number of packs.
diagnostic:
- prompt: A teacher has 24 pencils and 36 rulers. She wants the greatest number of identical packs using all items. Which calculation gives the number of packs?
  options:
  - text: 24 + 36
    correct: false
    feedback: This counts all the items, not the number of identical packs.
  - text: HCF(24, 36)
    correct: true
    feedback: Correct. The number of packs must divide both totals exactly and be as large as possible.
  - text: LCM(24, 36)
    correct: false
    feedback: The number of packs must be a common factor, not a common multiple.
  - text: 36 − 24
    correct: false
    feedback: The difference does not generally give the greatest possible number of packs.
- prompt: Two buses leave together at 09:00, then every 8 and 12 minutes respectively. What does the LCM of 8 and 12 represent?
  options:
  - text: The number of buses leaving.
    correct: false
    feedback: The LCM is a time interval in this context.
  - text: The total number of departures in an hour.
    correct: false
    feedback: This is not an elapsed time to a simultaneous departure.
  - text: The time in minutes until they next leave together.
    correct: true
    feedback: Correct. It is 24 minutes, the smallest positive time divisible by both intervals.
  - text: The time between any two bus departures.
    correct: false
    feedback: The buses can depart separately; the LCM identifies their next simultaneous departure.
- prompt: A shop sells pens in packs of 4 and pencils in packs of 6. The owner wants to buy an equal positive number of pens and pencils using whole packs. What is the smallest number of each item?
  options:
  - text: '12'
    correct: true
    feedback: Correct. 12 is the LCM of 4 and 6.
  - text: '2'
    correct: false
    feedback: 2 is the HCF but cannot be bought as whole packs of either product.
  - text: '10'
    correct: false
    feedback: 10 is not a multiple of either pack size.
  - text: '24'
    correct: false
    feedback: 24 is a common multiple, but 12 is smaller.
practice:
- heading: Decide which method is needed
  items:
  - prompt: 36 red beads and 48 white beads are shared into the greatest possible number of identical bags with no beads left over. Which method finds the number of bags?
    answer_type: choice
    answer: HCF
    choices:
    - HCF
    - LCM
    solution: The number of bags must divide both 36 and 48 exactly, so use the highest common factor.
  - prompt: Two flashing lights start together and flash every 9 and 15 seconds. Which method finds the time until they next flash together?
    answer_type: choice
    answer: LCM
    choices:
    - HCF
    - LCM
    solution: The time must be a positive multiple of both intervals. Use the first common multiple.
  - prompt: A 40 cm by 56 cm rectangle is covered with equal square tiles with whole-number side lengths in centimetres. Which method finds the largest tile side length, with no cuts?
    answer_type: choice
    answer: HCF
    choices:
    - HCF
    - LCM
    solution: The tile side length must divide each dimension exactly. Use the HCF.
  - prompt: Biscuits come in packs of 10 and juice cartons in packs of 14. Which method finds the smallest equal positive number of biscuits and cartons that can be bought in whole packs?
    answer_type: choice
    answer: LCM
    choices:
    - HCF
    - LCM
    solution: The equal quantity must be a positive multiple of both pack sizes. Use the LCM.
- heading: Choose, calculate and interpret
  items:
  - prompt: A teacher has 42 red pens and 56 blue pens. She makes the greatest possible number of identical packs with no leftovers. Find the number of packs and the contents of each.
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: HCF
    - label: Number of packs
      answer_type: integer
      answer: '14'
    - label: Red pens per pack
      answer_type: integer
      answer: '3'
    - label: Blue pens per pack
      answer_type: integer
      answer: '4'
    solution: |-
      The number of packs must divide 42 and 56 exactly.
      42 = 2 × 3 × 7; 56 = 2³ × 7. HCF = 2 × 7 = 14.
      Each pack contains 42 ÷ 14 = 3 red and 56 ÷ 14 = 4 blue pens.
  - prompt: Two buses depart together at 10:00. One departs every 16 minutes, and the other every 20 minutes. How many minutes until they next depart together?
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: LCM
    - label: Minutes until they next depart together
      answer_type: integer
      answer: '80'
    solution: |-
      The time must be a multiple of 16 and 20.
      16 = 2⁴; 20 = 2² × 5. LCM = 2⁴ × 5 = 80 minutes (11:20).
  - prompt: Two pieces of ribbon measure 96 cm and 144 cm. Both are cut into pieces of equal length with no leftovers. Find the greatest possible piece length and the total number of pieces.
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: HCF
    - label: Length of each piece (cm)
      answer_type: integer
      answer: '48'
    - label: Total number of pieces
      answer_type: integer
      answer: '5'
    solution: |-
      The piece length must divide both ribbon lengths.
      96 = 2⁵ × 3; 144 = 2⁴ × 3². HCF = 2⁴ × 3 = 48 cm.
      There are 96 ÷ 48 + 144 ÷ 48 = 2 + 3 = 5 pieces.
  - prompt: Markers come in packs of 12 and notebooks in packs of 18. Find the smallest equal positive number of markers and notebooks that can be bought in whole packs, and the number of packs of each.
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: LCM
    - label: Number of each item
      answer_type: integer
      answer: '36'
    - label: Marker packs
      answer_type: integer
      answer: '3'
    - label: Notebook packs
      answer_type: integer
      answer: '2'
    solution: |-
      The shared quantity must be a multiple of 12 and 18.
      12 = 2² × 3; 18 = 2 × 3². LCM = 2² × 3² = 36.
      Buy 36 ÷ 12 = 3 marker packs and 36 ÷ 18 = 2 notebook packs.
- heading: Solve more demanding problems
  items:
  - prompt: Two buses leave simultaneously at 08:10. They depart every 18 and 24 minutes respectively. Work out when they next leave together, giving the elapsed time and the time on a 24-hour clock.
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: LCM
    - label: Elapsed time (minutes)
      answer_type: integer
      answer: '72'
    - label: Hour
      answer_type: integer
      answer: '9'
    - label: Minute
      answer_type: integer
      answer: '22'
    solution: |-
      18 = 2 × 3²; 24 = 2³ × 3. The first positive common multiple is 2³ × 3² = 72.
      08:10 + 72 minutes = 09:22.
  - prompt: A rectangular display board measures 84 cm by 126 cm. It is to be covered with the largest possible equal square tiles with whole-number side lengths in centimetres, without any cuts. Find the tile side length and the total number of tiles.
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: HCF
    - label: Tile side length (cm)
      answer_type: integer
      answer: '42'
    - label: Total number of tiles
      answer_type: integer
      answer: '6'
    solution: |-
      84 = 2² × 3 × 7; 126 = 2 × 3² × 7. HCF = 2 × 3 × 7 = 42 cm.
      The layout has 84 ÷ 42 = 2 tiles by 126 ÷ 42 = 3 tiles, so 6 tiles.
  - prompt: Three machines begin a cycle simultaneously. Their cycles last 8, 12 and 18 seconds. After how many seconds will all three next begin a cycle together?
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: LCM
    - label: Seconds until all three next start together
      answer_type: integer
      answer: '72'
    solution: |-
      8 = 2³; 12 = 2² × 3; 18 = 2 × 3².
      The maximum exponents give LCM = 2³ × 3² = 72 seconds.
  - prompt: A stall has 54 red, 72 green and 90 blue tokens. It creates the greatest possible number of identical bags, using every token. Work out the number of bags and the number of tokens of each colour in each bag.
    answer_type: multi_part
    parts:
    - label: Method
      answer_type: choice
      choices:
      - HCF
      - LCM
      answer: HCF
    - label: Number of bags
      answer_type: integer
      answer: '18'
    - label: Red tokens per bag
      answer_type: integer
      answer: '3'
    - label: Green tokens per bag
      answer_type: integer
      answer: '4'
    - label: Blue tokens per bag
      answer_type: integer
      answer: '5'
    solution: |-
      54 = 2 × 3³; 72 = 2³ × 3²; 90 = 2 × 3² × 5.
      HCF = 2 × 3² = 18. Divide each quantity by 18: 3 red, 4 green and 5 blue per bag.
challenge:
  prompt: At a school fair, a stall has 84 red tokens and 126 blue tokens. It must make at least 20 identical packs using every token, and wants as many tokens as possible in each pack. Separately, two games start together at 10:00 and repeat every 14 and 21 minutes. Find the answers below, including how many more times both games start together by 12:30.
  answer_type: multi_part
  parts:
  - label: Greatest possible number of identical packs
    answer_type: integer
    answer: '42'
  - label: Smallest common factor of 84 and 126 that is at least 20
    answer_type: integer
    answer: '21'
  - label: Number of packs to make to maximise tokens per pack
    answer_type: integer
    answer: '21'
  - label: Red tokens per pack
    answer_type: integer
    answer: '4'
  - label: Blue tokens per pack
    answer_type: integer
    answer: '6'
  - label: Minutes between simultaneous game starts
    answer_type: integer
    answer: '42'
  - label: Simultaneous starts after 10:00 and by 12:30 inclusive
    answer_type: integer
    answer: '3'
  solution: |-
    The possible numbers of identical packs are the common factors of 84 and 126: 1, 2, 3, 6, 7, 14, 21 and 42. HCF = 42.
    But the aim is to maximise tokens per pack while making at least 20 packs. Choose the smallest common factor at least 20: 21. Each pack contains 84 ÷ 21 = 4 red and 126 ÷ 21 = 6 blue tokens.
    For the games, use LCM(14, 21) = 42. Starting from 10:00, the simultaneous starts are at 10:42, 11:24 and 12:06. The next one is 12:48, after 12:30. Answer: 3 more simultaneous starts.
related:
- kind: Prerequisite
  title: HCF by Listing Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-by-listing-factors
  description: Find the highest common factor of two numbers.
- kind: Prerequisite
  title: LCM by Listing Multiples
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-by-listing-multiples
  description: Find the lowest positive shared multiple.
- kind: Related skill
  title: HCF Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-using-prime-factors
  description: Use minimum prime exponents to calculate HCF efficiently.
- kind: Related skill
  title: LCM Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-using-prime-factors
  description: Use maximum prime exponents to calculate LCM efficiently.
- kind: Related skill
  title: Combining Two Ratios with a Common Term
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--combining-ratios--combining-two-ratios-with-a-common-term
  description: Scale quantities to a shared multiple.
- kind: Next skill
  title: Visual Models of Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--visual-models-of-equivalent-fractions
  description: Begin the next topic by representing equal portions in different ways.
---
<style>
.ps-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ps-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.ps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:.7rem;margin:.7rem 0}
.ps-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.ps-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.ps-chip-row{display:flex;gap:5px;flex-wrap:wrap;margin:.45rem 0}
.ps-chip{display:inline-flex;justify-content:center;align-items:center;min-width:31px;min-height:30px;padding:6px 9px;border-radius:7px;border:1px solid #d9e4e8;background:#f0f3f4;color:#526877;font-weight:700;font-variant-numeric:tabular-nums;box-sizing:border-box}
.ps-chip.ps-shared{background:#dceeea;border-color:#88b9ad;color:#075d55;box-shadow:inset 0 -2px 0 #88b9ad}
.ps-chip.ps-lowest{background:#087c73;color:#fff;border-color:#087c73;box-shadow:none}
.ps-shared-card{background:#e5f2ee;border:1px solid #a7c6bc;border-radius:9px;padding:12px;margin-top:.7rem;color:#075d55}
.ps-equation{font-size:1.15rem;font-weight:750;color:#075d55;margin:.6rem 0}
.ps-explorer{max-width:760px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.ps-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.ps-field{flex:1;min-width:96px}
.ps-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.ps-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.ps-submit,.ps-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.ps-submit:not(:disabled):hover{background:#086960}
.ps-reset{color:#23445e;background:white;border-color:#a8c6cc}
.ps-reset:not(:disabled):hover{background:#dceeea}
.ps-submit:disabled,.ps-reset:disabled{opacity:.55;cursor:not-allowed}
.ps-explorer input:focus-visible,.ps-submit:focus-visible,.ps-reset:focus-visible,.ps-option:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.ps-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.ps-option{border:1px solid #a8c6cc;background:white;border-radius:7px;min-height:42px;min-width:42px;padding:6px 9px;font-size:1rem;font-weight:750;color:#23445e;cursor:pointer}
.ps-option[aria-pressed="true"]{background:#dceeea;border-color:#88b9ad;color:#075d55;outline:2px solid #278a83;outline-offset:-1px}
.ps-option[data-result="correct"]{background:#c8e8df;color:#075d55;border-color:#087c73}
.ps-option[data-result="wrong"]{background:#fbeed8;color:#855617;border-color:#dbb87d;outline-color:#b17a23}
.ps-label{font-size:.9rem;font-weight:750;color:#23445e;margin-top:7px}
.ps-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.ps-feedback[data-outcome="correct"]{color:#075d55}
.ps-feedback[data-outcome="retry"],.ps-feedback[data-outcome="error"]{color:#855617}

.ps-group-model{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}.ps-bag{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;border:1px solid #b3c7ce;border-radius:8px;background:white;padding:10px 4px}.ps-counter{width:18px;height:18px;border-radius:50%;border:1px solid rgba(0,0,0,.2);display:inline-flex;align-items:center;justify-content:center;font-size:.68rem;font-weight:750;color:white}.ps-red{background:#bd4c4c}.ps-blue{background:#337ab0}.ps-timeline{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:3px;text-align:center;font-size:.85rem;margin-top:10px}.ps-timeline th:first-child{width:68px;text-align:left;color:#23445e}.ps-time{padding:5px 1px;border-radius:6px;border:1px solid transparent;height:30px;box-sizing:border-box;text-align:center;vertical-align:middle;color:#526877}.ps-event{background:#d8e8f4;color:#23445e;font-weight:800;border-color:#a4bdce}.ps-both{background:#087c73;color:white;font-weight:800;border-color:#087c73}.ps-question{font-size:1.1rem;color:#23445e;font-weight:750;line-height:1.6;margin:.7rem 0}.ps-choices{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:10px 0}.ps-choices button{text-align:center;white-space:normal;padding:12px}.ps-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px}.ps-explorer input:disabled{background:#f1f3f4;color:#627682}.ps-label-large{font-size:1.05rem;font-weight:750;color:#23445e}.ps-legend{display:flex;gap:12px;flex-wrap:wrap;align-items:center}.ps-legend span{display:inline-flex;gap:6px;align-items:center}.ps-legend .ps-counter{flex:none}
@media(max-width:420px){.ps-explorer{padding:10px}.ps-timeline{font-size:.74rem;border-spacing:2px}.ps-timeline th:first-child{width:54px}.ps-group-model{gap:5px}.ps-bag{padding:8px 3px}}
</style>
<div class="knowledge-text">
<h3>Choose a common factor or a common multiple</h3>
<p>HCF and LCM can both help solve problems involving two or more quantities. Before calculating, decide how the unknown quantity relates to the given numbers.</p>
<div class="ps-grid"><div class="ps-card"><strong>HCF — greatest shared factor</strong><p>The answer must divide each given number exactly.</p><p>Examples: greatest number of identical groups, longest equal pieces without waste, largest square tiles.</p><p class="ps-equation">HCF(12, 18) = 6</p></div><div class="ps-card"><strong>LCM — smallest positive shared multiple</strong><p>The answer must be divisible by each given number.</p><p>Examples: earliest time events repeat together, smallest equal quantity purchased in full packs.</p><p class="ps-equation">LCM(12, 18) = 36</p></div></div>
<h3>Compare problems using the same numbers</h3>
<div class="ps-model"><strong>HCF: identical bags with all 12 red and 18 blue counters</strong><p>We need the greatest number of identical bags. The number of bags must divide both totals.</p><div class="ps-group-model"><div class="ps-bag" aria-label="2 red and 3 blue counters"><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span></div><div class="ps-bag" aria-label="2 red and 3 blue counters"><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span></div><div class="ps-bag" aria-label="2 red and 3 blue counters"><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span></div><div class="ps-bag" aria-label="2 red and 3 blue counters"><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span></div><div class="ps-bag" aria-label="2 red and 3 blue counters"><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span></div><div class="ps-bag" aria-label="2 red and 3 blue counters"><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-red" aria-hidden="true">R</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span><span class="ps-counter ps-blue" aria-hidden="true">B</span></div></div><div class="ps-legend"><span><i class="ps-counter ps-red">R</i> Red counter</span><span><i class="ps-counter ps-blue">B</i> Blue counter</span></div><p class="ps-equation">HCF(12, 18) = 6 bags</p><p>Each bag contains 12 ÷ 6 = 2 red and 18 ÷ 6 = 3 blue counters.</p></div>
<div class="ps-model"><strong>LCM: two alarms sounding every 12 and 18 minutes</strong><p>The alarms sound together at time 0. We need the earliest positive time that is a multiple of both intervals.</p><table class="ps-timeline" aria-label="Elapsed minutes and simultaneous alarm times"><thead><tr><th scope="col">Minutes</th><th class="ps-time" scope="col">0</th><th class="ps-time" scope="col">6</th><th class="ps-time" scope="col">12</th><th class="ps-time" scope="col">18</th><th class="ps-time" scope="col">24</th><th class="ps-time" scope="col">30</th><th class="ps-time" scope="col">36</th></tr></thead><tbody><tr><th scope="row">Alarm A</th><td class="ps-time ps-both" aria-label="Alarm A, 0 minutes: sounds">✓</td><td class="ps-time" aria-label="Alarm A, 6 minutes: silent">·</td><td class="ps-time ps-event" aria-label="Alarm A, 12 minutes: sounds">✓</td><td class="ps-time" aria-label="Alarm A, 18 minutes: silent">·</td><td class="ps-time ps-event" aria-label="Alarm A, 24 minutes: sounds">✓</td><td class="ps-time" aria-label="Alarm A, 30 minutes: silent">·</td><td class="ps-time ps-both" aria-label="Alarm A, 36 minutes: sounds">✓</td></tr><tr><th scope="row">Alarm B</th><td class="ps-time ps-both" aria-label="Alarm B, 0 minutes: sounds">✓</td><td class="ps-time" aria-label="Alarm B, 6 minutes: silent">·</td><td class="ps-time" aria-label="Alarm B, 12 minutes: silent">·</td><td class="ps-time ps-event" aria-label="Alarm B, 18 minutes: sounds">✓</td><td class="ps-time" aria-label="Alarm B, 24 minutes: silent">·</td><td class="ps-time" aria-label="Alarm B, 30 minutes: silent">·</td><td class="ps-time ps-both" aria-label="Alarm B, 36 minutes: sounds">✓</td></tr></tbody></table><p class="ps-note">✓ = alarm sounds. Green shows when both alarms sound together.</p><p class="ps-equation">LCM(12, 18) = 36 minutes</p><p>The next simultaneous alarm is 36 minutes later, not at time 0.</p></div>
<h3>A reliable decision process</h3>
<ol><li>Identify what the question asks for, including the units.</li><li>Does the unknown divide the given quantities exactly, or must it be divisible by all of them?</li><li>If the greatest shared factor is required, find the HCF. If the smallest positive shared multiple is required, find the LCM.</li><li>Calculate using listing or prime factorisation, whichever is more efficient.</li><li>Interpret the result, do any follow-up calculation and check the conditions of the question.</li></ol>
<div class="warning"><strong>Do not rely on keywords alone.</strong> A problem may ask for the smallest number of groups subject to a constraint, rather than the greatest possible number. Think about divisibility and which shared value satisfies the question.</div>
<h3>Practise choosing the method</h3>
<p>Read each problem and choose HCF or LCM. Once you have selected the correct method, calculate the answer. Try the next scenario to practise spotting different structures.</p>
<div id="ps-explorer" class="ps-explorer">
<p id="ps-position" class="ps-note" aria-live="polite">Problem 1 of 8</p><p id="ps-question" class="ps-question"></p>
<div class="ps-choices" role="group" aria-label="Choose HCF or LCM"><button type="button" id="ps-hcf" class="ps-option" aria-pressed="false">HCF — common factor</button><button type="button" id="ps-lcm" class="ps-option" aria-pressed="false">LCM — common multiple</button></div>
<p id="ps-method-feedback" class="ps-feedback" role="status" aria-live="polite"></p>
<div class="ps-screen"><p id="ps-hint" class="ps-label-large"></p>
<form id="ps-form" novalidate><div class="ps-controls"><div class="ps-field"><label for="ps-answer">Answer <span id="ps-unit" class="ps-note"></span></label><input id="ps-answer" type="text" inputmode="numeric" maxlength="4" autocomplete="off" disabled></div><button id="ps-check" class="ps-submit" type="submit" disabled>Check answer</button></div></form><p id="ps-feedback" class="ps-feedback" role="status" aria-live="polite">Choose the correct method first.</p></div>
<div class="ps-nav"><button id="ps-prev" type="button" class="ps-reset">Previous problem</button><button id="ps-reset" type="button" class="ps-reset">Start again</button><button id="ps-next" type="button" class="ps-submit">Next problem</button></div>
<noscript><p class="ps-note">The interactive activity requires JavaScript. Practise choosing the method using the worked examples below.</p></noscript></div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall finding the HCF by listing factors or taking minimum prime exponents, and finding the LCM by listing multiples or taking maximum prime exponents.</p></div>
</div>
<script>
(function(){
'use strict';
const scenarios=[
 {prompt:'A teacher has 18 green pens and 30 black pens. She shares them into the greatest possible number of identical sets, using every pen. How many sets can she make?',a:18,b:30,method:'HCF',unit:'sets',reason:'The number of sets must divide both pen totals exactly. We need the greatest such number.',context:'Each set contains 3 green pens and 5 black pens.'},
 {prompt:'Two lights flash together now. One flashes every 6 seconds and the other every 10 seconds. In how many seconds will they next flash together?',a:6,b:10,method:'LCM',unit:'seconds',reason:'The next shared time must be a positive multiple of both intervals. We need the earliest such time.',context:'The lights next flash together 30 seconds from now.'},
 {prompt:'Two pieces of ribbon are 45 cm and 75 cm long. Both are cut into equal-length pieces with no leftovers. What is the greatest possible length of each piece?',a:45,b:75,method:'HCF',unit:'cm',reason:'The piece length must divide both ribbon lengths exactly. We need the largest such length.',context:'The shorter ribbon gives 3 pieces and the longer gives 5.'},
 {prompt:'Bread rolls come in packs of 8 and sausages come in packs of 12. A caterer wants the same positive number of each, buying only full packs. What is the smallest number of each item she can buy?',a:8,b:12,method:'LCM',unit:'of each item',reason:'The quantity of each item must be a positive multiple of both pack sizes. We need the smallest such quantity.',context:'Buy 3 packs of rolls and 2 packs of sausages.'},
 {prompt:'A librarian has 28 fiction books and 42 non-fiction books. She makes the largest possible number of identical displays using all of the books. How many displays can she make?',a:28,b:42,method:'HCF',unit:'displays',reason:'The number of displays must divide both book totals exactly. We need the greatest possible number of displays.',context:'Each display contains 2 fiction and 3 non-fiction books.'},
 {prompt:'Two trains leave a station together at 09:00. One leaves every 12 minutes and the other every 18 minutes. How many minutes pass before the next simultaneous departure?',a:12,b:18,method:'LCM',unit:'minutes',reason:'The elapsed time is a positive multiple of both departure intervals. We need the first common multiple.',context:'Both trains next leave at 09:36.'},
 {prompt:'A rectangular board is 30 cm by 42 cm. It is to be covered with equal square tiles whose side length is a whole number of centimetres, without cutting any tiles. What is the largest possible side length?',a:30,b:42,method:'HCF',unit:'cm',reason:'The tile side length must divide both dimensions of the board exactly. We need the largest available side length.',context:'The board is covered by 5 × 7 = 35 tiles.'},
 {prompt:'Stickers are sold in sheets of 9, and bookmarks in packs of 15. A club wants an equal positive number of stickers and bookmarks. It cannot buy part of a sheet or pack. What is the smallest number of each?',a:9,b:15,method:'LCM',unit:'of each item',reason:'The shared quantity must be divisible by both package sizes. We want the smallest positive shared multiple.',context:'Buy 5 sticker sheets and 3 bookmark packs.'}
];
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}
function solve(s){return s.method==='HCF'?gcd(s.a,s.b):s.a*s.b/gcd(s.a,s.b);}
function assess(s,raw){
 const v=String(raw).trim();if(!/^\d{1,4}$/.test(v)||Number(v)<1)return {status:'invalid',message:'Enter a positive whole number.'};
 const n=Number(v),target=solve(s);
 if(n===target)return {status:'correct',message:'Correct. '+s.method+'('+s.a+', '+s.b+') = '+n+' '+s.unit+'. '+s.context};
 if(s.method==='HCF'){
  return {status:'retry',message:s.a%n===0&&s.b%n===0?n+' divides both quantities exactly, but a larger shared factor exists.':'Your answer must divide both '+s.a+' and '+s.b+' exactly.'};
 }
 return {status:'retry',message:n%s.a===0&&n%s.b===0?n+' is a common multiple, but a smaller positive common multiple exists.':'Your answer must be divisible by both '+s.a+' and '+s.b+'.'};
}
if(typeof module==='object'&&module.exports)module.exports={scenarios,gcd,solve,assess};
if(typeof document==='undefined')return;
function setup(){
 const root=document.getElementById('ps-explorer');if(!root||root.dataset.ready==='true')return;
 const get=id=>root.querySelector('#ps-'+id);
 const question=get('question'),position=get('position'),hcf=get('hcf'),lcm=get('lcm'),methodFeedback=get('method-feedback'),form=get('form'),answer=get('answer'),unit=get('unit'),check=get('check'),feedback=get('feedback'),prev=get('prev'),next=get('next'),reset=get('reset'),hint=get('hint');
 if([question,position,hcf,lcm,methodFeedback,form,answer,unit,check,feedback,prev,next,reset,hint].some(x=>!x))return;
 root.dataset.ready='true';let index=0,method=null;
 function say(e,text,status=''){e.textContent=text;e.dataset.outcome=status;}
 function clearAnswer(){answer.value='';answer.removeAttribute('aria-invalid');answer.disabled=check.disabled=true;say(feedback,'Choose the correct method first.');hint.textContent='';}
 function draw(){
  const s=scenarios[index];method=null;question.textContent=s.prompt;position.textContent='Problem '+(index+1)+' of '+scenarios.length;unit.textContent='('+s.unit+')';
  for(const b of [hcf,lcm]){b.setAttribute('aria-pressed','false');b.dataset.result='';}
  say(methodFeedback,'Decide whether the unknown is a common factor or a common multiple.');clearAnswer();prev.disabled=index===0;next.disabled=index===scenarios.length-1;
 }
 function select(value){
  const s=scenarios[index];method=value;
  for(const [b,m] of [[hcf,'HCF'],[lcm,'LCM']]){b.setAttribute('aria-pressed',String(m===value));b.dataset.result=m===value?(m===s.method?'correct':'wrong'):'';}
  clearAnswer();
  if(value===s.method){say(methodFeedback,'Correct. '+s.reason,'correct');hint.textContent='Calculate '+s.method+'('+s.a+', '+s.b+'). Use listing or prime factorisation.';answer.disabled=check.disabled=false;say(feedback,'Enter the numerical answer.');}
  else{say(methodFeedback,'Not quite. '+s.reason+' Choose the method that matches that relationship.','retry');}
 }
 hcf.addEventListener('click',()=>select('HCF'));lcm.addEventListener('click',()=>select('LCM'));
 answer.addEventListener('input',()=>{answer.removeAttribute('aria-invalid');say(feedback,'Check your calculation.');});
 form.addEventListener('submit',e=>{
  e.preventDefault();const s=scenarios[index];if(method!==s.method||answer.disabled)return;const g=assess(s,answer.value);
  if(g.status==='invalid')answer.setAttribute('aria-invalid','true');else answer.removeAttribute('aria-invalid');
  say(feedback,g.message,g.status==='invalid'?'error':g.status);
 });
 prev.addEventListener('click',()=>{if(index>0){index--;draw();}});next.addEventListener('click',()=>{if(index<scenarios.length-1){index++;draw();}});reset.addEventListener('click',draw);
 draw();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
