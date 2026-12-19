---
layout: skill
title: Directed Number Problems in Context
skill_id: skill-number--number-sense-and-calculation--negative-numbers--directed-number-problems-in-context
objective: Represent positive and negative quantities in real-life contexts, select the appropriate directed number operations, and distinguish between signed positions, signed changes and unsigned distances.
hero:
  left: −4 + 8
  right: '4'
  caption: From −4 °C, a rise of 8 °C reaches 4 °C
video_id: ''
video_title: Solving directed number problems in context
video_plan:
- Retrieve the meanings of positive, negative and zero using temperature, sea level and account balances as reference points.
- Model a temperature rise from −4 °C to +4 °C using a number line. Identify the starting value and signed change.
- Compare heights above and below sea level. Distinguish vertical separation from a signed change in position.
- Model an account that starts with a negative balance and receives a deposit before a withdrawal. Use the signed changes and check the final balance.
- Use multiplication for repeated equal changes and division for finding an equal change per interval. Pause for a multi-step submarine problem, then compare net change with total distance.
examples:
- heading: Find a final temperature
  prompt: The temperature is −4 °C at sunrise. It rises by 8 °C. What is the new temperature?
  steps:
  - The starting temperature is −4 °C.
  - 'A rise is a positive change: +8 °C.'
  - Calculate −4 + 8 = 4.
  answer: 4 °C
  note: A change of +8 °C is not the same as a final temperature of 8 °C. Add the signed change to the starting temperature.
- heading: Find the vertical separation
  prompt: A research platform is 10 m above sea level. A diver is 15 m below sea level. What is the vertical separation between them?
  steps:
  - 'Represent the two positions using sea level as zero: +10 m and −15 m.'
  - 'Subtract the smaller position from the larger: 10 − (−15).'
  - 'Subtracting a negative is equivalent to adding: 10 + 15 = 25.'
  answer: 25 m
  note: Separation is an unsigned distance. If the diver moved from the platform down to the dive position, the signed vertical change would be −25 m.
- heading: Find an account balance
  prompt: A bank account has a balance of −£25. A deposit of £40 is made, followed by a withdrawal of £18. What is the final balance?
  steps:
  - Start at −£25. A deposit of £40 is a positive change, so −25 + 40 = 15.
  - 'A withdrawal of £18 is a negative change: 15 − 18 = −3.'
  - The final balance is below zero by £3.
  answer: −£3
  note: For this example, a negative balance means money is owed. Keep the sign and include the units in the answer.
- heading: Find an equal change per interval
  prompt: A research submarine starts at 9 m below sea level. After 4 minutes of steady descent, it is 33 m below sea level. What is its signed vertical change per minute?
  steps:
  - Initial position = −9 m; final position = −33 m.
  - Overall signed change = final position − initial position = −33 − (−9) = −24 m.
  - The change is the same in each of 4 minutes, so (−24) ÷ 4 = −6 m/min.
  answer: −6 m/min
  note: 'The negative sign describes direction: the submarine descends at 6 metres per minute. Multiplying −6 by 4 checks the overall change.'
diagnostic:
- prompt: The temperature is −3 °C and falls by 5 °C. Which calculation models this change?
  options:
  - text: −3 + 5
    correct: false
    feedback: Adding positive 5 would represent a temperature rise.
  - text: −3 + (−5)
    correct: true
    feedback: Correct. A fall of 5 °C is a signed change of −5 °C.
  - text: 3 − 5
    correct: false
    feedback: The starting temperature is −3 °C, not positive 3 °C.
  - text: 5 − (−3)
    correct: false
    feedback: This does not model starting at −3 °C and then moving down by 5 °C.
- prompt: One point is 7 m below sea level and another is 4 m above sea level. How far apart are their elevations?
  options:
  - text: 3 m
    correct: false
    feedback: The points are on opposite sides of sea level, so their separation crosses zero.
  - text: −11 m
    correct: false
    feedback: A signed downward change may be −11 m, but a distance is non-negative.
  - text: 11 m
    correct: true
    feedback: Correct. Their elevations are −7 m and +4 m, giving 4 − (−7) = 11 m.
  - text: −3 m
    correct: false
    feedback: This adds the two signed positions rather than finding their separation.
- prompt: A diver’s signed vertical change is −4 m every minute for 3 minutes. Which expression gives the total signed change?
  options:
  - text: 3 × (−4)
    correct: true
    feedback: Correct. Three equal downward changes give a total of −12 m.
  - text: 3 + (−4)
    correct: false
    feedback: The same change happens three times, so multiply.
  - text: 3 × 4
    correct: false
    feedback: This finds the magnitude of the change but loses the downward direction.
  - text: (−4) ÷ 3
    correct: false
    feedback: The change per minute is already known; multiply it by the number of minutes.
practice:
- heading: Positions, changes and differences
  items:
  - prompt: At dawn the temperature is −6 °C. It rises by 9 °C. What is the new temperature?
    answer_type: integer
    answer: 3
    unit: °C
    solution: |-
      Start at −6. A rise of 9 is +9.
      −6 + 9 = 3 °C.
    misconceptions:
    - answer: 15
      feedback: The initial temperature is negative. Begin at −6 and move 9 units right.
    - answer: -15
      feedback: A rise is a positive change, not a negative change.
  - prompt: The temperature is 2 °C. During the night it falls by 8 °C. What is the new temperature?
    answer_type: integer
    answer: -6
    unit: °C
    solution: |-
      Start at 2. A fall of 8 is −8.
      2 + (−8) = −6 °C.
    misconceptions:
    - answer: 10
      feedback: A fall decreases the temperature. Subtract 8.
    - answer: 6
      feedback: After dropping 8 degrees from +2, the temperature is below zero.
  - prompt: A viewpoint is 17 m above a reference level. A tunnel is 9 m below the same level. What is the vertical separation between them?
    answer_type: integer
    answer: 26
    unit: m
    solution: |-
      The heights are +17 m and −9 m.
      17 − (−9) = 17 + 9 = 26 m.
    misconceptions:
    - answer: 8
      feedback: The separation crosses zero, so the distances from zero must be added.
    - answer: -26
      feedback: A distance is non-negative. The separation is 26 m.
  - prompt: In the morning the temperature is −3 °C. In the evening it is −11 °C. What is the signed change in temperature?
    answer_type: integer
    answer: -8
    unit: °C
    solution: |-
      Signed change = final − initial.
      −11 − (−3) = −11 + 3 = −8 °C.
      The negative sign indicates a fall.
    misconceptions:
    - answer: 8
      feedback: The magnitude is 8, but the temperature has fallen, so the signed change is negative.
    - answer: -14
      feedback: Subtract the initial temperature, which is −3. This means adding 3.
- heading: Balances and repeated changes
  items:
  - prompt: An account has a balance of −£18. A deposit of £25 is made. What is the new balance?
    answer_type: integer
    answer: 7
    unit: pounds
    solution: |-
      A deposit increases the balance.
      −18 + 25 = 7. The account has a positive balance of £7.
    misconceptions:
    - answer: -43
      feedback: A deposit increases the balance rather than decreasing it.
    - answer: -7
      feedback: After the deposit the balance is above zero by £7.
  - prompt: A bank account contains £14. Payments of £22 and £6 are made from the account. What is the new balance?
    answer_type: integer
    answer: -14
    unit: pounds
    solution: |-
      The total paid out is £22 + £6 = £28.
      14 − 28 = −14. The final balance is −£14.
    misconceptions:
    - answer: 14
      feedback: The payments exceed the original balance, so the final balance is negative.
    - answer: -8
      feedback: After paying £22, the balance is −£8. The second payment of £6 must still be subtracted.
  - prompt: A research submarine begins at a position of −10 m relative to sea level. It descends 7 m each minute for 5 minutes. What is its final signed position?
    answer_type: integer
    answer: -45
    unit: m
    solution: |-
      The total signed change is 5 × (−7) = −35 m.
      Initial position + change: −10 + (−35) = −45 m.
    misconceptions:
    - answer: -35
      feedback: −35 m is the change, not the final position. Include the starting position of −10 m.
    - answer: 25
      feedback: A descent is a negative change, so it takes the submarine further below sea level.
  - prompt: A freezer cools from 6 °C to −18 °C over 4 hours, changing by the same amount each hour. What is the signed change in temperature per hour?
    answer_type: integer
    answer: -6
    unit: °C per hour
    solution: |-
      Overall signed change = −18 − 6 = −24 °C.
      Divide the change by 4: −24 ÷ 4 = −6 °C per hour.
    misconceptions:
    - answer: 6
      feedback: The temperature is cooling, so the signed change per hour is negative.
    - answer: -24
      feedback: −24 °C is the change over all four hours. Divide by 4.
- heading: Multi-step problems and reasoning
  items:
  - prompt: A lift starts on floor −2. The ground floor is numbered 0 and the floor numbers are consecutive. It moves up 7 floors and then down 9 floors. Which floor does it finish on?
    answer_type: integer
    answer: -4
    unit: ''
    solution: |-
      Start at −2. Moving up gives −2 + 7 = 5.
      Moving down gives 5 − 9 = −4.
    misconceptions:
    - answer: 5
      feedback: The lift reaches floor 5 after the upward movement, but then moves down 9 floors.
    - answer: 4
      feedback: The last movement takes the lift below ground level.
  - prompt: A diver starts at a position of −24 m relative to sea level. The diver rises by 11 m and then descends by 5 m. Find both the final signed position and the distance below sea level.
    answer_type: multi_part
    parts:
    - label: Final signed position
      answer_type: integer
      answer: -18
      unit: m
    - label: Distance below sea level
      answer_type: integer
      answer: 18
      unit: m
    solution: |-
      Initial position −24 m. Rise 11 m: −24 + 11 = −13 m. Descend 5 m: −13 − 5 = −18 m.
      The signed position is −18 m. The distance below sea level is 18 m, a non-negative distance.
  - prompt: A bank account has a balance of −£30. Four equal deposits bring the balance to £18, with no other transactions. How much is each deposit?
    answer_type: integer
    answer: 12
    unit: pounds
    solution: |-
      The total positive change is 18 − (−30) = 48 pounds.
      Divide equally into 4 deposits: 48 ÷ 4 = 12 pounds per deposit.
    misconceptions:
    - answer: 48
      feedback: £48 is the total amount deposited. There are four equal deposits.
    - answer: 3
      feedback: The account must first return to zero and then rise to £18. The total change is £48, not £12.
  - prompt: At 6 am, Location A is −3.5 °C and Location B is 1.6 °C. By noon, A has warmed by 4.2 °C and B has cooled by 2.1 °C. Find their noon temperatures, the warmer location and the temperature difference.
    answer_type: multi_part
    parts:
    - label: Location A at noon
      answer_type: decimal
      answer: '0.7'
      unit: °C
    - label: Location B at noon
      answer_type: decimal
      answer: '-0.5'
      unit: °C
    - label: Warmer location at noon
      answer_type: choice
      answer: Location A
      choices:
      - Location A
      - Location B
      - They are equal
    - label: Temperature difference
      answer_type: decimal
      answer: '1.2'
      unit: °C
    solution: |-
      A: −3.5 + 4.2 = 0.7 °C.
      B: 1.6 − 2.1 = −0.5 °C.
      A is warmer because 0.7 > −0.5. The difference is 0.7 − (−0.5) = 1.2 °C.
challenge:
  prompt: A research submarine begins at −12 m relative to sea level. It descends at 7 m per minute for 4 minutes, then rises at 5 m per minute for 6 minutes. It does not change direction during either stage. Find the deepest position, final position, overall signed vertical change, total vertical distance travelled and the further rise needed to reach −2 m.
  answer_type: multi_part
  parts:
  - label: Deepest signed position
    answer_type: integer
    answer: -40
    unit: m
  - label: Final signed position
    answer_type: integer
    answer: -10
    unit: m
  - label: Overall signed vertical change
    answer_type: integer
    answer: 2
    unit: m
  - label: Total vertical distance travelled
    answer_type: integer
    answer: 58
    unit: m
  - label: Further rise needed to reach −2 m
    answer_type: integer
    answer: 8
    unit: m
  solution: |-
    First stage: 4 × (−7) = −28 m. The submarine descends from −12 to −12 − 28 = −40 m, its deepest position.
    Second stage: 6 × 5 = +30 m. The final position is −40 + 30 = −10 m.
    Overall signed change = −10 − (−12) = +2 m.
    Total vertical distance travelled = 28 + 30 = 58 m. Distance adds the lengths of both stages, not their signed changes.
    To reach −2 m: −2 − (−10) = +8 m, so it needs to rise a further 8 m.
related:
- kind: Prerequisite
  title: Adding Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--adding-directed-numbers
  description: Combine starting values and signed changes.
- kind: Prerequisite
  title: Subtracting Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--subtracting-directed-numbers
  description: Find signed changes and differences between positions.
- kind: Prerequisite
  title: Multiplying and Dividing Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--multiplying-and-dividing-directed-numbers
  description: Calculate repeated equal changes and equal changes per interval.
- kind: Related skill
  title: Ordering Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--ordering-directed-numbers
  description: Compare temperatures and other signed quantities.
- kind: Related skill
  title: Number Lines
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--number-lines
  description: Interpret changes and positions on a scaled number line.
- kind: Related skill
  title: Interpreting Journeys on Distance-Time Graphs
  skill_id: skill-ratio-proportion-and-rates-of-change--real-life-graphs-and-rates-of-change--distance-time-graphs--interpreting-journeys-on-distance-time-graphs
  description: Extend reasoning about movements and distance to graphs.
- kind: Next skill
  title: Entering Calculations Correctly
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--entering-calculations-correctly
  description: Move on to entering mathematical expressions accurately on a calculator.
---

<style>
.dc-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.dc-eq{font-size:1.18rem;font-weight:750;color:#075d55;line-height:1.7}
.dc-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.dc-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.65rem;margin:.75rem 0}
.dc-card{padding:12px;border:1px solid #d9e4e8;border-radius:10px;background:white}
.dc-card strong{display:block;color:#23445e}
.dc-axis{display:grid;grid-template-columns:repeat(var(--dc-count),minmax(0,1fr));position:relative;padding-top:38px;margin:.9rem 0;isolation:isolate}
.dc-axis:before{content:"";position:absolute;top:55px;left:calc(50% / var(--dc-count));right:calc(50% / var(--dc-count));height:2px;background:#52707e;z-index:-1}
.dc-tick{display:flex;flex-direction:column;align-items:center;min-width:0}
.dc-tick>span{width:2px;height:14px;margin-top:11px;background:#52707e}
.dc-tick>b{font-size:.88rem;color:#23445e;margin-top:4px;font-variant-numeric:tabular-nums}
.dc-marked>span{width:13px;height:13px;margin-top:12px;border-radius:50%;background:#087c73;outline:2px solid #f7fafb}
.dc-marked>b{color:#075d55;font-weight:800}
.dc-zero>span{height:18px;margin-top:9px;background:#b56b29}
.dc-zero>b{color:#805021;margin-top:2px}
.dc-rise{height:3px;position:absolute;top:21px;background:#087c73}
.dc-rise span{position:absolute;left:50%;transform:translateX(-50%);top:-22px;white-space:nowrap;color:#075d55;font-size:.85rem;font-weight:750}
.dc-rise:after{content:"";position:absolute;right:0;top:-5px;border-left:9px solid #087c73;border-top:6px solid transparent;border-bottom:6px solid transparent}
.dc-rise:before{content:"";position:absolute;left:0;right:0;top:3px;height:29px;border-left:1px dashed #8fb9b0;border-right:1px dashed #8fb9b0}
.dc-elevation{width:100%;max-width:440px;position:relative;margin:.6rem 0}
.dc-height{display:grid;grid-template-columns:62px 15px minmax(0,1fr);gap:2px;align-items:center;min-height:28px}
.dc-height-label{font-size:.85rem;text-align:right;color:#526877;font-variant-numeric:tabular-nums}
.dc-height-tick{height:28px;display:flex;align-items:center;position:relative;border-left:2px solid #52707e;margin-left:8px}
.dc-height-tick:before{content:"";width:9px;height:1px;position:absolute;left:-5px;background:#52707e}
.dc-height-name{font-size:.82rem;font-weight:750;color:#075d55}
.dc-sea{background:#e4eeef;border-radius:4px}
.dc-sea .dc-height-name{color:#23445e}
.dc-ledger{width:100%;max-width:560px;border-collapse:collapse;margin:.6rem 0;font-variant-numeric:tabular-nums;font-size:clamp(.82rem,2.2vw,.98rem)}
.dc-ledger th,.dc-ledger td{padding:9px 8px;text-align:left;border-bottom:1px solid #d9e4e8}
.dc-ledger th{background:#e4eeef;color:#23445e}
.dc-ledger td:nth-child(2),.dc-ledger td:nth-child(3){text-align:right;white-space:nowrap}
.dc-ledger tr:last-child td{font-weight:750;color:#075d55;background:#dceeea}
.dc-flow{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:.7rem 0}
.dc-stage{background:#dceeea;border-radius:7px;padding:9px 10px;color:#075d55;font-weight:750;text-align:center}
.dc-arrow{font-weight:750;color:#526877;font-size:.9rem}
</style>
<div class="knowledge-text">
<h3>Choose the reference point</h3>
<p>A directed number makes sense relative to a reference value of zero. The sign indicates which side of that reference the quantity lies on.</p>
<div class="dc-cards">
<div class="dc-card"><strong>Temperature</strong><p class="dc-note">0 °C is the reference. Values below zero are negative; values above zero are positive.</p></div>
<div class="dc-card"><strong>Elevation</strong><p class="dc-note">Sea level may be the reference. Above sea level is positive; below sea level is negative.</p></div>
<div class="dc-card"><strong>Account balance</strong><p class="dc-note">A balance of zero means neither money in credit nor money owed. In these example accounts, a negative balance means money is owed.</p></div>
</div>
<h3>Find a final value from a signed change</h3>
<p>A rise, upward movement or deposit is a positive change. A fall, downward movement or withdrawal is a negative change. Add the signed change to the starting value.</p>
<div class="dc-model">
<div class="dc-flow"><div class="dc-stage">Starting value<br>−4 °C</div><div class="dc-arrow">+8 °C →</div><div class="dc-stage">Final value<br>4 °C</div></div>
<div class="dc-axis" role="img" aria-label="Temperature number line from minus eight to positive six degrees Celsius in steps of two. Temperature increases from minus four to positive four, a rise of eight degrees." style="--dc-count:8"><div class="dc-rise" style="left:31.25%;width:50.0%"><span>rise 8 °C →</span></div><div class="dc-tick" data-temp="-8"><span></span><b>−8</b></div><div class="dc-tick" data-temp="-6"><span></span><b>−6</b></div><div class="dc-tick dc-marked" data-temp="-4"><span></span><b>−4</b></div><div class="dc-tick" data-temp="-2"><span></span><b>−2</b></div><div class="dc-tick dc-zero" data-temp="0"><span></span><b>0</b></div><div class="dc-tick" data-temp="2"><span></span><b>2</b></div><div class="dc-tick dc-marked" data-temp="4"><span></span><b>4</b></div><div class="dc-tick" data-temp="6"><span></span><b>6</b></div></div>
<div class="dc-eq">−4 + 8 = 4 °C</div>
<p class="dc-note">The scale is marked in steps of 2 °C. The temperature rises through zero and reaches +4 °C.</p>
</div>
<h3>Distinguish signed change from distance</h3>
<p>Signed change is final value minus initial value. A separation or distance is non-negative, so subtract the smaller position from the greater position when finding how far apart two points are.</p>
<div class="dc-model" role="img" aria-label="An elevation scale from plus twenty metres to minus twenty metres in steps of five. A research platform is at plus ten metres, a diver is at minus fifteen metres, and sea level is zero. The vertical separation is twenty-five metres.">
<div class="dc-elevation"><div class="dc-height" data-elevation="20"><span class="dc-height-label">20 m</span><span class="dc-height-tick"></span><span class="dc-height-name"></span></div><div class="dc-height" data-elevation="15"><span class="dc-height-label">15 m</span><span class="dc-height-tick"></span><span class="dc-height-name"></span></div><div class="dc-height" data-elevation="10"><span class="dc-height-label">10 m</span><span class="dc-height-tick"></span><span class="dc-height-name">Research platform: +10 m</span></div><div class="dc-height" data-elevation="5"><span class="dc-height-label">5 m</span><span class="dc-height-tick"></span><span class="dc-height-name"></span></div><div class="dc-height dc-sea" data-elevation="0"><span class="dc-height-label">0 m</span><span class="dc-height-tick"></span><span class="dc-height-name">Sea level: 0 m</span></div><div class="dc-height" data-elevation="-5"><span class="dc-height-label">−5 m</span><span class="dc-height-tick"></span><span class="dc-height-name"></span></div><div class="dc-height" data-elevation="-10"><span class="dc-height-label">−10 m</span><span class="dc-height-tick"></span><span class="dc-height-name"></span></div><div class="dc-height" data-elevation="-15"><span class="dc-height-label">−15 m</span><span class="dc-height-tick"></span><span class="dc-height-name">Diver: −15 m</span></div><div class="dc-height" data-elevation="-20"><span class="dc-height-label">−20 m</span><span class="dc-height-tick"></span><span class="dc-height-name"></span></div></div>
<div class="dc-eq">10 − (−15) = 25 m</div>
<p class="dc-note">The vertical separation is 25 m. A movement from the platform at +10 m down to the diver’s position at −15 m would be a signed change of −25 m.</p>
</div>
<h3>Keep a running balance</h3>
<p>For several changes, keep track of the new value after each step. In this example, an account starts with a negative balance, receives a deposit, and then has a withdrawal.</p>
<div class="dc-model">
<table class="dc-ledger" aria-label="Account balance after each transaction">
<thead><tr><th scope="col">Event</th><th scope="col">Signed change</th><th scope="col">Balance</th></tr></thead>
<tbody><tr><td>Starting balance</td><td>—</td><td data-balance="-25">−£25</td></tr><tr><td>Deposit</td><td data-change="40">+£40</td><td data-balance="15">£15</td></tr><tr><td>Withdrawal</td><td data-change="-18">−£18</td><td data-balance="-3">−£3</td></tr></tbody>
</table>
<div class="dc-eq">−25 + 40 − 18 = −3</div>
<p class="dc-note">The negative final balance indicates £3 is owed.</p>
</div>
<h3>Repeated changes</h3>
<div class="dc-cards">
<div class="dc-card"><strong>Multiply for a total change</strong><p>When a value changes by −4 m per minute for 3 minutes:</p><div class="dc-eq">3 × (−4) = −12 m</div></div>
<div class="dc-card"><strong>Divide for the change per interval</strong><p>When the value changes by −12 m in 3 equal intervals:</p><div class="dc-eq">(−12) ÷ 3 = −4 m</div></div>
</div>
<div class="tip"><strong>Check what is asked for:</strong> a final position, signed change, distance or amount per interval are different quantities. State the relevant value and its units.</div>
<div class="warning"><strong>Common mistake:</strong> using the signed total change as the total distance travelled. If you move down 8 m and back up 8 m, your signed change is 0 m, but you have travelled 16 m vertically.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall ordering, adding, subtracting, multiplying and dividing directed numbers. In practice, type a minus sign for a negative position or change. Where a distance is requested, the value should not be negative.</p></div>
</div>
