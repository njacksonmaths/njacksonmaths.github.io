---
layout: skill
title: Adding Directed Numbers
skill_id: skill-number--number-sense-and-calculation--negative-numbers--adding-directed-numbers
objective: Add positive and negative numbers using movement on a number line, zero pairs and the magnitudes and signs of the numbers.
hero:
  left: −3 + 7
  right: '4'
  caption: Start at −3 and move 7 units to the right
video_id: ''
video_title: Adding positive and negative numbers
video_plan:
- Retrieve the positions of positive numbers, negative numbers and zero on a horizontal number line.
- 'Model −3 + (+7) and 5 + (−8) as movement: start at the first number, move right when adding a positive and left when adding a negative.'
- Introduce a positive and negative counter as a zero pair. Model −5 + 3 by cancelling three zero pairs.
- 'Connect number lines and counters to efficient mental rules: same sign, add magnitudes and keep that sign; different signs, find the difference and use the sign of the larger magnitude.'
- Pause for pupils to calculate −24 + 15, −8 + 8 and −7 + 12 + (−9). Reveal answers with reasoning.
examples:
- heading: Add a positive to a negative number
  prompt: Calculate −3 + 7.
  steps:
  - Start at −3 on the number line.
  - Adding positive 7 means move 7 units to the right.
  - After 3 units you reach zero; another 4 units take you to +4.
  answer: '4'
  note: Adding a positive number always moves to the right, even when the starting number is negative.
- heading: Add a negative to a positive number
  prompt: Calculate 5 + (−8).
  steps:
  - Start at +5.
  - The second number is negative, so move 8 units to the left.
  - After 5 units you reach zero. Move 3 more units to the left and finish at −3.
  answer: −3
  note: The addition sign tells us to add a signed quantity; the minus sign inside the brackets tells us the direction of that quantity.
- heading: Add two negative numbers
  prompt: Calculate −4 + (−6).
  steps:
  - Start at −4.
  - Adding a negative 6 means move 6 more units to the left.
  - The total distance from zero is 4 + 6 = 10 units to the left.
  answer: −10
  note: When both numbers are negative, add their magnitudes and keep the negative sign.
- heading: Use magnitudes for larger numbers
  prompt: Calculate −37 + 52.
  steps:
  - 'The signs are different, so find the difference between the magnitudes: 52 − 37 = 15.'
  - 52 has the greater magnitude and is positive.
  - The result is positive 15.
  answer: '15'
  note: Magnitude means distance from zero. For opposite signs, the sign of the result comes from the number with the greater magnitude, not the number written first.
diagnostic:
- prompt: In the calculation −5 + 3, which movement represents adding 3?
  options:
  - text: Start at 3 and move 5 units right
    correct: false
    feedback: Begin at the first number, −5, and add positive 3 to it.
  - text: Start at −5 and move 3 units right
    correct: true
    feedback: Correct. Adding a positive quantity moves to the right.
  - text: Start at −5 and move 3 units left
    correct: false
    feedback: Moving left adds a negative quantity. Here the second number is positive.
  - text: Start at zero and move 3 units left
    correct: false
    feedback: The starting value is −5, not zero; adding 3 moves right.
- prompt: What is the value of 4 + (−9)?
  options:
  - text: '13'
    correct: false
    feedback: You added the magnitudes without taking account of the different signs.
  - text: '5'
    correct: false
    feedback: The magnitudes differ by 5, but the negative number has the greater magnitude.
  - text: −5
    correct: true
    feedback: Correct. From +4, moving 9 units left reaches −5.
  - text: −13
    correct: false
    feedback: This treats both numbers as negative. Their signs are different.
- prompt: What is the value of −6 + (−4)?
  options:
  - text: −10
    correct: true
    feedback: Correct. Both numbers are negative, so add the magnitudes and retain the negative sign.
  - text: −2
    correct: false
    feedback: Subtracting the magnitudes applies to numbers of opposite signs, not two negative numbers.
  - text: '10'
    correct: false
    feedback: Adding two negative numbers cannot give a positive total.
  - text: '2'
    correct: false
    feedback: Both numbers are negative and their sum must also be negative.
practice:
- heading: Use a number line
  items:
  - prompt: Calculate −4 + 6.
    answer_type: integer
    answer: 2
    solution: |-
      Start at −4 and move 6 units right. After reaching zero, move 2 more units.
      −4 + 6 = 2.
    misconceptions:
    - answer: 10
      feedback: The signs are different. The distance from zero in the final position is 2, not 10.
    - answer: -2
      feedback: The positive number has the greater magnitude, so the result is positive.
  - prompt: Calculate 7 + (−5).
    answer_type: integer
    answer: 2
    solution: |-
      Start at 7 and move 5 units left.
      7 + (−5) = 2.
    misconceptions:
    - answer: 12
      feedback: Adding a negative quantity moves left, not right.
    - answer: -2
      feedback: Seven positive units outweigh five negative units, leaving positive 2.
  - prompt: Calculate −3 + (−6).
    answer_type: integer
    answer: -9
    solution: |-
      Start at −3 and move 6 units further left.
      −3 + (−6) = −9.
    misconceptions:
    - answer: 9
      feedback: The magnitudes add to 9, but both numbers are negative.
    - answer: 3
      feedback: Adding a negative to a negative moves further left, not right.
  - prompt: Calculate −8 + 8.
    answer_type: integer
    answer: 0
    solution: |-
      Eight negative units and eight positive units form eight zero pairs.
      −8 + 8 = 0.
    misconceptions:
    - answer: -16
      feedback: The two numbers have opposite signs and equal magnitudes, so they cancel.
    - answer: 16
      feedback: The positive and negative quantities cancel rather than combine to give positive 16.
- heading: Calculate using magnitudes
  items:
  - prompt: Calculate −24 + 15.
    answer_type: integer
    answer: -9
    solution: |-
      The signs are different. Find the difference: 24 − 15 = 9. The larger magnitude is 24 from the negative number.
      −24 + 15 = −9.
    misconceptions:
    - answer: 9
      feedback: The difference is 9, but the negative number has the greater magnitude.
    - answer: -39
      feedback: Add magnitudes only when the signs are the same.
  - prompt: Calculate 36 + (−51).
    answer_type: integer
    answer: -15
    solution: |-
      Different signs: 51 − 36 = 15. The greater magnitude is 51 and its sign is negative.
      36 + (−51) = −15.
    misconceptions:
    - answer: 15
      feedback: Because 51 outweighs 36 and is negative, the answer must be negative.
    - answer: 87
      feedback: The numbers have opposite signs, so find the difference in magnitudes.
  - prompt: Calculate −48 + (−27).
    answer_type: integer
    answer: -75
    solution: |-
      Both signs are negative. Add the magnitudes: 48 + 27 = 75, and keep the negative sign.
      −48 + (−27) = −75.
    misconceptions:
    - answer: 75
      feedback: Both quantities are negative, so the total is negative.
    - answer: -21
      feedback: The signs are the same, so add the magnitudes rather than subtracting them.
  - prompt: Calculate −62 + 85.
    answer_type: integer
    answer: 23
    solution: |-
      Different signs: 85 − 62 = 23. The larger magnitude is positive, so the result is +23.
      −62 + 85 = 23.
    misconceptions:
    - answer: -23
      feedback: The result takes its sign from the larger magnitude, 85, not the first number.
- heading: Multiple addends, decimals and missing values
  items:
  - prompt: Calculate −7 + 12 + (−9).
    answer_type: integer
    answer: -4
    solution: |-
      −7 + 12 = 5.
      Then add −9: 5 + (−9) = −4.
    misconceptions:
    - answer: 4
      feedback: After the first two terms the total is +5. Adding −9 crosses zero and ends at −4.
    - answer: 14
      feedback: The final addend is negative, so move left rather than right.
  - prompt: Calculate −18 + (−7) + 30.
    answer_type: integer
    answer: 5
    solution: |-
      −18 + (−7) = −25.
      Then −25 + 30 = 5.
    misconceptions:
    - answer: -5
      feedback: The final positive quantity has a greater magnitude than −25, so the answer is positive.
    - answer: -55
      feedback: The final 30 is positive, so it moves right rather than left.
  - prompt: Calculate −2.5 + 1.8.
    answer_type: decimal
    answer: '-0.7'
    solution: |-
      The signs are different. Compare the magnitudes: 2.5 − 1.8 = 0.7. The larger magnitude is negative.
      −2.5 + 1.8 = −0.7.
    misconceptions:
    - answer: '0.7'
      feedback: The distance from zero is 0.7, but the larger magnitude is negative.
    - answer: '-4.3'
      feedback: The signs differ, so find the difference between 2.5 and 1.8.
  - prompt: 'Find the missing number: −6 + □ = 4.'
    answer_type: integer
    answer: 10
    solution: |-
      Start at −6. To reach zero, move 6 units right; then move another 4 units right.
      6 + 4 = 10 units in the positive direction.
      Check: −6 + 10 = 4.
    misconceptions:
    - answer: -10
      feedback: The total must increase from −6 to 4, so the missing addend must be positive.
    - answer: 2
      feedback: The movement crosses zero. It takes 6 units to reach zero and another 4 to reach +4.
challenge:
  prompt: Complete the two additions −9 + □ = −4 + □ so that both sides have the same value. Use the numbers +2 and +7 exactly once, one in each blank. Find both missing numbers and the common total.
  answer_type: multi_part
  parts:
  - label: 'First blank: −9 + □'
    answer_type: integer
    answer: 7
  - label: 'Second blank: −4 + □'
    answer_type: integer
    answer: 2
  - label: Common total
    answer_type: integer
    answer: -2
  solution: |-
    The first starting number, −9, is further left than −4, so it needs the greater positive movement to reach the same position. Use +7 with −9 and +2 with −4.
    −9 + 7 = −2 and −4 + 2 = −2.
    The alternative assignment gives −9 + 2 = −7 and −4 + 7 = 3, which are not equal.
    The unique solution is +7, +2 and the common total −2.
related:
- kind: Prerequisite
  title: Ordering Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--ordering-directed-numbers
  description: Locate positive and negative numbers and their distances from zero.
- kind: Prerequisite
  title: Mental Addition and Subtraction
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--mental-addition-and-subtraction
  description: Use efficient methods for comparing, adding and finding differences between magnitudes.
- kind: Related skill
  title: Number Lines
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--number-lines
  description: Read positions and intervals along a number line.
- kind: Next skill
  title: Subtracting Directed Numbers
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--subtracting-directed-numbers
  description: Extend direction and magnitude reasoning to subtracting signed quantities.
- kind: Related skill
  title: Directed Number Problems in Context
  skill_id: skill-number--number-sense-and-calculation--negative-numbers--directed-number-problems-in-context
  description: Use directed number operations to model changes in money, elevation and temperature.
- kind: Related skill
  title: Adding Vectors
  skill_id: skill-geometry-and-measures--vectors--vector-arithmetic--adding-vectors
  description: Apply signed addition to corresponding vector components.
---

<style>
.ad-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ad-line{display:grid;grid-template-columns:repeat(var(--ad-count),minmax(0,1fr));position:relative;padding-top:40px;margin:1rem 0 .5rem;isolation:isolate}
.ad-line:before{content:"";position:absolute;top:57px;left:calc(50% / var(--ad-count));right:calc(50% / var(--ad-count));height:2px;background:#52707e;z-index:-1}
.ad-tick{display:flex;flex-direction:column;align-items:center;position:relative;min-width:0}
.ad-tickmark{width:2px;height:14px;background:#52707e;margin-top:11px}
.ad-num{font-size:clamp(.65rem,1.8vw,.94rem);white-space:nowrap;color:#23445e;font-variant-numeric:tabular-nums;margin-top:4px}
.ad-zero .ad-tickmark{height:18px;margin-top:9px;background:#b56b29;width:3px}
.ad-zero .ad-num{margin-top:2px;color:#805021;font-weight:750}
.ad-start .ad-tickmark,.ad-end .ad-tickmark{height:13px;margin-top:12px;width:13px;border-radius:50%}
.ad-start .ad-tickmark{background:white;border:2px solid #087c73;box-sizing:border-box}
.ad-end .ad-tickmark{background:#087c73;outline:2px solid #f7fafb}
.ad-start .ad-num,.ad-end .ad-num{color:#075d55;font-weight:800}
.ad-motion{height:3px;position:absolute;top:21px;background:#087c73}
.ad-motion span{position:absolute;left:50%;transform:translateX(-50%);top:-21px;white-space:nowrap;color:#075d55;font-size:.85rem;font-weight:750}
.ad-motion:after{content:"";position:absolute;top:-5px;width:0;height:0;border-top:6px solid transparent;border-bottom:6px solid transparent}
.ad-right:after{right:0;border-left:9px solid #087c73}
.ad-left:after{left:0;border-right:9px solid #087c73}
.ad-motion:before{content:"";position:absolute;left:0;right:0;top:3px;height:30px;border-left:1px dashed #8fb9b0;border-right:1px dashed #8fb9b0;box-sizing:border-box}
.ad-eq{font-size:1.2rem;font-weight:750;color:#075d55;line-height:1.7}
.ad-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.ad-compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.7rem;margin:.7rem 0}
.ad-card{padding:12px;border:1px solid #d9e4e8;border-radius:10px;background:white}
.ad-card strong{display:block;color:#23445e}
.ad-pairs{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:.8rem 0}
.ad-pair-set{display:flex;flex-wrap:wrap;gap:6px}
.ad-pair-caption{font-size:.82rem;color:#526877;font-weight:700;margin-top:5px}
.ad-pair{display:flex;gap:4px;border:1px dashed #81949c;padding:5px;border-radius:8px;background:white}
.ad-counter{width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800}
.ad-plus{background:#dceeea;border:1px solid #8fb9b0;color:#075d55}
.ad-minus{background:#fff0dd;border:1px solid #dcc4a7;color:#805021}
.ad-leftover{display:flex;gap:4px}
.ad-legend{display:flex;flex-wrap:wrap;gap:12px;color:#526877;font-size:.85rem;margin-top:.5rem}
.ad-key{display:inline-flex;align-items:center;gap:5px}
.ad-key:before{content:"";display:inline-block;width:10px;height:10px;border:2px solid #087c73;box-sizing:border-box;border-radius:50%;background:white}
.ad-key.ad-destination:before{background:#087c73}
</style>
<div class="knowledge-text">
<h3>Addition as movement</h3>
<p>Start at the first number. The sign of the number you are adding determines which direction you move, and its magnitude (distance from zero) determines how far.</p>
<div class="ad-compare">
<div class="ad-card"><strong>Adding a positive number</strong><div class="ad-eq">Move right →</div><p class="ad-note">The value increases.</p></div>
<div class="ad-card"><strong>Adding a negative number</strong><div class="ad-eq">← Move left</div><p class="ad-note">The value decreases.</p></div>
</div>
<div class="ad-model">
<div class="ad-eq">−3 + 7 = 4</div>
<div class="ad-line" role="img" aria-label="Number line from −6 to 6. Start at −3 and move 7 units right, ending at 4." data-start="-3" data-addend="7" data-end="4" style="--ad-count:13"><div class="ad-motion ad-right" style="left:26.92307692%;width:53.84615385%"><span>7 right</span></div><div class="ad-tick" data-value="-6"><span class="ad-tickmark"></span><span class="ad-num">−6</span></div><div class="ad-tick" data-value="-5"><span class="ad-tickmark"></span><span class="ad-num">−5</span></div><div class="ad-tick" data-value="-4"><span class="ad-tickmark"></span><span class="ad-num">−4</span></div><div class="ad-tick ad-start" data-value="-3"><span class="ad-tickmark"></span><span class="ad-num">−3</span></div><div class="ad-tick" data-value="-2"><span class="ad-tickmark"></span><span class="ad-num">−2</span></div><div class="ad-tick" data-value="-1"><span class="ad-tickmark"></span><span class="ad-num">−1</span></div><div class="ad-tick ad-zero" data-value="0"><span class="ad-tickmark"></span><span class="ad-num">0</span></div><div class="ad-tick" data-value="1"><span class="ad-tickmark"></span><span class="ad-num">1</span></div><div class="ad-tick" data-value="2"><span class="ad-tickmark"></span><span class="ad-num">2</span></div><div class="ad-tick" data-value="3"><span class="ad-tickmark"></span><span class="ad-num">3</span></div><div class="ad-tick ad-end" data-value="4"><span class="ad-tickmark"></span><span class="ad-num">4</span></div><div class="ad-tick" data-value="5"><span class="ad-tickmark"></span><span class="ad-num">5</span></div><div class="ad-tick" data-value="6"><span class="ad-tickmark"></span><span class="ad-num">6</span></div></div>
<p class="ad-note">Start at −3 and move 7 units right, passing through zero.</p>
<div class="ad-legend"><span class="ad-key">Starting number</span><span class="ad-key ad-destination">Final number</span></div>
</div>
<div class="ad-model">
<div class="ad-eq">5 + (−8) = −3</div>
<div class="ad-line" role="img" aria-label="Number line from −5 to 7. Start at 5 and move 8 units left, ending at −3." data-start="5" data-addend="-8" data-end="-3" style="--ad-count:13"><div class="ad-motion ad-left" style="left:19.23076923%;width:61.53846154%"><span>8 left</span></div><div class="ad-tick" data-value="-5"><span class="ad-tickmark"></span><span class="ad-num">−5</span></div><div class="ad-tick" data-value="-4"><span class="ad-tickmark"></span><span class="ad-num">−4</span></div><div class="ad-tick ad-end" data-value="-3"><span class="ad-tickmark"></span><span class="ad-num">−3</span></div><div class="ad-tick" data-value="-2"><span class="ad-tickmark"></span><span class="ad-num">−2</span></div><div class="ad-tick" data-value="-1"><span class="ad-tickmark"></span><span class="ad-num">−1</span></div><div class="ad-tick ad-zero" data-value="0"><span class="ad-tickmark"></span><span class="ad-num">0</span></div><div class="ad-tick" data-value="1"><span class="ad-tickmark"></span><span class="ad-num">1</span></div><div class="ad-tick" data-value="2"><span class="ad-tickmark"></span><span class="ad-num">2</span></div><div class="ad-tick" data-value="3"><span class="ad-tickmark"></span><span class="ad-num">3</span></div><div class="ad-tick" data-value="4"><span class="ad-tickmark"></span><span class="ad-num">4</span></div><div class="ad-tick ad-start" data-value="5"><span class="ad-tickmark"></span><span class="ad-num">5</span></div><div class="ad-tick" data-value="6"><span class="ad-tickmark"></span><span class="ad-num">6</span></div><div class="ad-tick" data-value="7"><span class="ad-tickmark"></span><span class="ad-num">7</span></div></div>
<p class="ad-note">Start at 5 and move 8 units left, passing through zero.</p>
<div class="ad-legend"><span class="ad-key">Starting number</span><span class="ad-key ad-destination">Final number</span></div>
</div>
<div class="ad-model">
<div class="ad-eq">−4 + (−6) = −10</div>
<div class="ad-line" role="img" aria-label="Number line from −11 to 1. Start at −4 and move 6 units left, ending at −10." data-start="-4" data-addend="-6" data-end="-10" style="--ad-count:13"><div class="ad-motion ad-left" style="left:11.53846154%;width:46.15384615%"><span>6 left</span></div><div class="ad-tick" data-value="-11"><span class="ad-tickmark"></span><span class="ad-num">−11</span></div><div class="ad-tick ad-end" data-value="-10"><span class="ad-tickmark"></span><span class="ad-num">−10</span></div><div class="ad-tick" data-value="-9"><span class="ad-tickmark"></span><span class="ad-num">−9</span></div><div class="ad-tick" data-value="-8"><span class="ad-tickmark"></span><span class="ad-num">−8</span></div><div class="ad-tick" data-value="-7"><span class="ad-tickmark"></span><span class="ad-num">−7</span></div><div class="ad-tick" data-value="-6"><span class="ad-tickmark"></span><span class="ad-num">−6</span></div><div class="ad-tick" data-value="-5"><span class="ad-tickmark"></span><span class="ad-num">−5</span></div><div class="ad-tick ad-start" data-value="-4"><span class="ad-tickmark"></span><span class="ad-num">−4</span></div><div class="ad-tick" data-value="-3"><span class="ad-tickmark"></span><span class="ad-num">−3</span></div><div class="ad-tick" data-value="-2"><span class="ad-tickmark"></span><span class="ad-num">−2</span></div><div class="ad-tick" data-value="-1"><span class="ad-tickmark"></span><span class="ad-num">−1</span></div><div class="ad-tick ad-zero" data-value="0"><span class="ad-tickmark"></span><span class="ad-num">0</span></div><div class="ad-tick" data-value="1"><span class="ad-tickmark"></span><span class="ad-num">1</span></div></div>
<p class="ad-note">Start at −4 and move another 6 units left. The result is further below zero.</p>
<div class="ad-legend"><span class="ad-key">Starting number</span><span class="ad-key ad-destination">Final number</span></div>
</div>
<h3>Zero pairs explain opposite signs</h3>
<p>A positive unit and a negative unit cancel to make zero: +1 + (−1) = 0. Pairing opposite counters helps you see which units are left.</p>
<div class="ad-model" role="img" aria-label="Five negative counters and three positive counters form three zero pairs, leaving two negative counters. Minus five plus three equals minus two.">
<div class="ad-eq">−5 + 3 = −2</div>
<div class="ad-pairs"><div><div class="ad-pair-set"><div class="ad-pair"><span class="ad-counter ad-minus">−</span><span class="ad-counter ad-plus">+</span></div><div class="ad-pair"><span class="ad-counter ad-minus">−</span><span class="ad-counter ad-plus">+</span></div><div class="ad-pair"><span class="ad-counter ad-minus">−</span><span class="ad-counter ad-plus">+</span></div></div><div class="ad-pair-caption">3 zero pairs</div></div><div><div class="ad-leftover"><span class="ad-counter ad-minus">−</span><span class="ad-counter ad-minus">−</span></div><div class="ad-pair-caption">2 unpaired negatives</div></div></div>
<p class="ad-note">Three outlined pairs each have value zero. Two negative units remain, so the total is −2.</p>
</div>
<h3>Efficient strategies for larger numbers</h3>
<div class="ad-compare">
<div class="ad-card"><strong>Same sign</strong><p>Add the magnitudes and keep that sign.</p><div class="ad-eq">−12 + (−5) = −17</div><div class="ad-eq">12 + 5 = 17</div></div>
<div class="ad-card"><strong>Different signs</strong><p>Find the difference between the magnitudes. Use the sign of the number with the greater magnitude.</p><div class="ad-eq">−12 + 5 = −7</div><div class="ad-eq">−5 + 12 = 7</div></div>
</div>
<div class="tip"><strong>Zero is special:</strong> adding zero leaves a number unchanged. Opposite numbers with equal magnitudes cancel, such as −9 + 9 = 0. The magnitude strategy works for decimals as well as integers.</div>
<div class="warning"><strong>Common mistake:</strong> deciding the sign of the answer from the first number alone, or always adding the magnitudes. Check both signs and the distance of each number from zero.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall number lines and ordering directed numbers: values increase to the right and decrease to the left. Practise mental sums and differences; then use those facts when adding signed quantities. Type a minus sign before a negative answer.</p></div>
</div>
