---
layout: skill
title: Ordering Fractions on a Number Line
skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-fractions-on-a-number-line
objective: Locate fractions, including improper fractions, on a scaled number line and order their values from left to right.
hero:
  left: 7/4
  right: 1 3/4
  caption: Fractions greater than one lie beyond the point marked 1.
video_id: ''
video_title: Ordering fractions on a number line
video_plan:
- 'Revisit number lines: equal distances represent equal changes in value. Count the equal intervals between whole numbers, not the number of tick marks.'
- Place proper fractions on a number line between 0 and 1. For quarters, count four equal intervals per whole and place 3/4 three intervals after zero.
- Read a fraction from a marked point and extend the scale beyond 1 whole to locate improper fractions such as 7/4.
- Use equivalent fractions to plot fractions with different denominators on one common scale. Turn 1/2, 2/3 and 5/6 into sixths before plotting.
- Read the values from left to right for ascending order. Reverse that order for descending order. Explain how equivalent fractions share a point.
examples:
- heading: Place a proper fraction
  prompt: A number line runs from 0 to 1 in four equal intervals. Where is 3/4?
  steps:
  - The denominator 4 means each whole is divided into four equal intervals.
  - Each interval represents 1/4.
  - The numerator 3 tells us to move three intervals from zero.
  answer: 3/4 is at the third interval from 0
  note: Count the intervals, not the ticks. The tick at zero is the starting point.
- heading: Read an improper fraction
  prompt: A number line from 0 to 2 has five equal intervals per whole. A point is two intervals after 1. What fraction in fifths does it represent?
  steps:
  - Each interval is 1/5.
  - One whole is 5/5.
  - Two more fifths from 1 give 5/5 + 2/5 = 7/5.
  answer: 7/5
  note: The numerator counts the total equal intervals from zero, including the intervals in complete wholes.
- heading: Use a common scale for unlike denominators
  prompt: Place 2/3, 1/2 and 5/6 on a number line and order them from smallest to largest.
  steps:
  - The denominators 3, 2 and 6 have lowest common multiple 6.
  - 2/3 = 4/6 and 1/2 = 3/6; 5/6 is already in sixths.
  - Place the fractions on the fourth, third and fifth ticks after zero respectively.
  - Read from left to right.
  answer: 1/2 < 2/3 < 5/6
  note: Equivalent fractions occupy the same location.
- heading: Order fractions beyond one whole
  prompt: Order 7/4, 3/4 and 5/4 from greatest to least.
  steps:
  - All three fractions count quarters, so divide each whole into four equal intervals.
  - Plot the points three, five and seven intervals from zero.
  - The rightmost fraction is greatest. Read from right to left.
  answer: 7/4 > 5/4 > 3/4
  note: Ascending means left to right; descending means right to left.
diagnostic:
- prompt: A number line from 0 to 1 has six equal intervals. Which fraction is at the fourth interval after zero?
  options:
  - text: 4/6
    correct: true
    feedback: Correct. Four of the six intervals have been travelled.
  - text: 4/7
    correct: false
    feedback: There are seven tick marks, but six equal intervals.
  - text: 3/6
    correct: false
    feedback: The zero tick is not the first interval.
  - text: 6/4
    correct: false
    feedback: The denominator gives the number of intervals per whole.
- prompt: Where is 7/4 on a number line divided into quarters?
  options:
  - text: Between 0 and 1
    correct: false
    feedback: Seven quarters are greater than one whole.
  - text: Exactly at 1
    correct: false
    feedback: One whole is four quarters.
  - text: Three intervals after 1
    correct: true
    feedback: Correct. 7/4 = 1 3/4.
  - text: Three intervals after 2
    correct: false
    feedback: Seven quarters are less than two wholes.
- prompt: Which two fractions occupy exactly the same point?
  options:
  - text: 2/5 and 2/3
    correct: false
    feedback: Equal numerators do not necessarily represent equal values.
  - text: 1/2 and 3/6
    correct: true
    feedback: Correct. These are equivalent fractions.
  - text: 3/4 and 4/3
    correct: false
    feedback: The first is less than one; the second is greater than one.
  - text: 5/6 and 5/7
    correct: false
    feedback: These have different-sized parts.
practice:
- heading: Read fractions from a number line
  items:
  - prompt: The marked point P represents a fraction with denominator 5. Find its numerator.
    answer_type: integer
    answer: '3'
    solution: There are 5 equal intervals per whole. Start at 0, which is 0/5. Move 3 intervals to the right. The point is 3/5, so the numerator is 3.
    fraction_line:
      min: 0
      max: 1
      d: 5
      points:
      - label: P
        tick: 3
      description: Number line from 0 to 1, with 5 equal intervals per whole. P is 3 intervals to the right of 0.
  - prompt: The marked point Q represents a fraction with denominator 8. Find its numerator.
    answer_type: integer
    answer: '5'
    solution: There are 8 equal intervals per whole. Start at 0, which is 0/8. Move 5 intervals to the right. The point is 5/8, so the numerator is 5.
    fraction_line:
      min: 0
      max: 1
      d: 8
      points:
      - label: Q
        tick: 5
      description: Number line from 0 to 1, with 8 equal intervals per whole. Q is 5 intervals to the right of 0.
  - prompt: The marked point R represents a fraction with denominator 4. Find its numerator.
    answer_type: integer
    answer: '7'
    solution: There are 4 equal intervals per whole. Start at 0, which is 0/4. Move 7 intervals to the right. The point is 7/4, so the numerator is 7.
    fraction_line:
      min: 0
      max: 2
      d: 4
      points:
      - label: R
        tick: 7
      description: Number line from 0 to 2, with 4 equal intervals per whole. R is 7 intervals to the right of 0.
  - prompt: The marked point S represents a fraction with denominator 6. Find its numerator.
    answer_type: integer
    answer: '10'
    solution: There are 6 equal intervals per whole. Start at 1, which is 6/6. Move 4 intervals to the right. The point is 10/6, so the numerator is 10.
    fraction_line:
      min: 1
      max: 2
      d: 6
      points:
      - label: S
        tick: 4
      description: Number line from 1 to 2, with 6 equal intervals per whole. S is 4 intervals to the right of 1.
- heading: Locate fractions using a common scale
  items:
  - prompt: A number line has 12 equal intervals per whole. How many intervals from zero is 3/4?
    answer_type: integer
    answer: '9'
    solution: 3/4 = 9/12, so the point is 9 equal intervals from zero.
  - prompt: A number line has 6 equal intervals per whole. How many intervals from zero is 5/3?
    answer_type: integer
    answer: '10'
    solution: 5/3 = 10/6. Move 10 intervals from zero, passing 1 whole.
  - prompt: A number line has 10 equal intervals per whole. How many intervals from 1 to the right is 7/5?
    answer_type: integer
    answer: '4'
    solution: 7/5 = 14/10. One whole is 10/10, so move 4 tenths to the right of 1.
  - prompt: A number line is divided into eighths. At which interval from zero would both 1/2 and 4/8 be placed?
    answer_type: integer
    answer: '4'
    solution: 1/2 = 4/8, so both fractions occupy the fourth interval after zero.
- heading: Order and reason
  items:
  - prompt: A = 3/8, B = 7/8 and C = 1/8. Which order lists the fractions from smallest to largest?
    answer_type: choice
    choices:
    - A, B, C
    - C, A, B
    - B, A, C
    - A, C, B
    answer: C, A, B
    solution: 1/8 < 3/8 < 7/8, so the ascending order is C, A, B.
  - prompt: A = 5/6, B = 2/3 and C = 1/2. Which order lists the fractions from greatest to least?
    answer_type: choice
    choices:
    - C, B, A
    - B, A, C
    - A, B, C
    - A, C, B
    answer: A, B, C
    solution: 'In sixths, A = 5/6, B = 4/6 and C = 3/6. From right to left: A, B, C.'
  - prompt: A = 7/4, B = 5/4 and C = 3/4. Which order lists the fractions from smallest to largest?
    answer_type: choice
    choices:
    - B, A, C
    - A, B, C
    - C, A, B
    - C, B, A
    answer: C, B, A
    solution: Plot 3/4, 5/4 and 7/4 from left to right, so the order is C, B, A.
  - prompt: A = 7/6, B = 3/2 and C = 5/4. Which point lies between the other two?
    answer_type: choice
    choices:
    - A
    - B
    - C
    answer: C
    solution: 'Use twelfths: A = 14/12, B = 18/12 and C = 15/12. C lies between A and B.'
challenge:
  prompt: A number line from 0 to 2 is divided into eighths. A is at 3/4 and B is at 3/2. P lies exactly halfway between A and B. Find the number of intervals between A and B, the numerator of P when written in eighths, and how many intervals P is to the right of 1.
  answer_type: multi_part
  parts:
  - label: Number of intervals between A and B
    answer_type: integer
    answer: '6'
  - label: Numerator of P in eighths
    answer_type: integer
    answer: '9'
  - label: Intervals from 1 to P
    answer_type: integer
    answer: '1'
  solution: |-
    A = 3/4 = 6/8 and B = 3/2 = 12/8. There are 12 − 6 = 6 equal intervals between A and B.
    Half of six intervals is three. Starting at A, move three intervals right to reach P = 9/8.
    One whole is 8/8. Therefore P lies one interval to the right of 1.
related:
- kind: Prerequisite
  title: Number Lines
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--number-lines
  description: Recognise and read equally spaced intervals.
- kind: Prerequisite
  title: Comparing Fractions with Different Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-different-denominators
  description: Use equivalent fractions on a shared scale.
- kind: Related skill
  title: Representing Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--representing-improper-fractions
  description: Represent fractions greater than one whole.
- kind: Related skill
  title: Comparing Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-common-denominators
  description: Read relative positions of equal-sized fraction parts.
- kind: Next skill
  title: Ordering Mixed Fractions and Decimals
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-mixed-fractions-and-decimals
  description: Compare fractions, mixed numbers and decimals together.
---
<style>
.mx-fraction{display:inline-grid!important;grid-template-rows:auto auto;align-items:center;vertical-align:middle;text-align:center;line-height:1.05!important;font-variant-numeric:tabular-nums;min-width:1.12em;margin:0 .09em;white-space:nowrap;font-weight:inherit}
.mx-fraction>.mx-top{display:block;border-bottom:1.5px solid currentColor;padding:0 .15em .11em;line-height:1.1!important}
.mx-fraction>.mx-bottom{display:block;padding:.11em .15em 0;line-height:1.1!important}
.mx-mixed{display:inline-flex!important;align-items:center;vertical-align:middle;gap:.12em;white-space:nowrap;font-variant-numeric:tabular-nums}
.mx-mixed>.mx-whole{display:inline!important;font-size:1.12em;line-height:1.05!important}
.mx-mixed .mx-fraction{font-size:.88em;margin:0}
.hero-equivalence .mx-mixed{justify-content:center}.hero-equivalence .mx-fraction{margin:0 .1em}
.mx-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.mx-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.mx-equation{font-weight:750;font-size:1.25rem;color:#075d55;margin:.8rem 0;text-align:center;line-height:1.6}
.mx-visual{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:10px;margin:10px 0}
.mx-whole-model{border:1px solid #d9e4e8;border-radius:8px;background:white;padding:8px;min-width:0}
.mx-whole-title{font-size:.82rem;font-weight:750;color:#23445e;margin:0 0 6px}
.mx-bar{height:40px;display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));border:2px solid #244b62;border-radius:5px;overflow:hidden;background:#f5f8fa;box-sizing:border-box}
.mx-segment{background:#f5f8fa;border-right:1px solid #708e9f}.mx-segment:last-child{border-right:0}.mx-segment.mx-shaded{background:#137f78}
.mx-bar-caption{font-size:.78rem;color:#526877;margin:5px 0 0}
 

.nl-wrap{margin:12px 0;padding:10px 6px 4px;border:1px solid #d7e2e7;background:#fff;border-radius:10px;overflow-x:auto}
.nl-axis{height:110px;margin:0 21px;position:relative;min-width:290px}
.nl-axis-line{position:absolute;top:64px;left:0;right:0;height:2px;background:#23445e}
.nl-tick{position:absolute;top:57px;width:1px;height:16px;background:#668497;transform:translateX(-50%)}
.nl-tick.major{width:2px;height:22px;top:54px;background:#23445e}
.nl-whole{position:absolute;top:78px;transform:translateX(-50%);font-weight:750;font-size:.88rem;color:#23445e}
.nl-marker{position:absolute;top:58px;transform:translateX(-50%);width:14px;height:14px;border:2px solid white;background:#087c73;border-radius:50%;box-shadow:0 0 0 1px #075d55;z-index:2}
.nl-marker.blue{background:#426ba4;box-shadow:0 0 0 1px #315a91}
.nl-pointer{position:absolute;top:34px;height:23px;width:1px;background:#087c73;transform:translateX(-50%)}
.nl-point-label{position:absolute;top:4px;transform:translateX(-50%);font-size:1.1rem;font-weight:750;white-space:nowrap;color:#075d55;display:flex;align-items:center;justify-content:center;min-height:30px}
.nl-point-label.blue{color:#315a91}
.nl-instruction{color:#526877;font-size:.88rem;margin:7px 0}
.nl-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.nl-controls{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;margin:9px 0}
.nl-field{display:flex;flex-direction:column;gap:5px;color:#23445e;font-size:.87rem;font-weight:750}
.nl-field select{font:inherit;padding:8px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px}
.nl-btn{background:#087c73;border:1px solid #087c73;color:white;border-radius:8px;min-height:43px;padding:9px 13px;font-weight:750;cursor:pointer}
.nl-btn.secondary{background:white;color:#23445e;border-color:#9ab7bf}
.nl-btn:disabled{opacity:.5;cursor:not-allowed}
.nl-btn:focus-visible,.nl-field input:focus-visible,.nl-field select:focus-visible,.nl-hit:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.nl-targets{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.nl-target{padding:7px 11px;min-width:66px;border:1px solid #c3d3d9;background:white;border-radius:8px;text-align:center;font-size:1.1rem;font-weight:700;color:#23445e}
.nl-target.current{border:2px solid #087c73;padding:6px 10px;background:#e5f2ee;color:#075d55}.nl-target.done{background:#e3efe8;color:#075d55}
.nl-target strong{font-size:.8rem;display:block;margin-bottom:4px}.nl-status{font-weight:750;color:#23445e}
.nl-live-axis{min-width:460px;height:126px}.nl-live-axis .nl-axis-line{top:83px}.nl-live-axis .nl-tick{top:76px}.nl-live-axis .nl-tick.major{top:73px}.nl-live-axis .nl-whole{top:97px}.nl-live-axis .nl-marker{top:77px}.nl-live-axis .nl-point-label{top:30px}
.nl-live-axis .nl-pointer{top:55px;height:22px}
.nl-hit{position:absolute;top:70px;transform:translateX(-50%);height:28px;width:25px;border:0;background:transparent;border-radius:5px;cursor:pointer;z-index:3}
.nl-hit[aria-pressed=true]{border:2px solid #a76b19;background:#f8dca54d}
.nl-hit:disabled{cursor:default}
.nl-selected{position:absolute;top:77px;width:14px;height:14px;border-radius:50%;transform:translateX(-50%);background:#edb44d;border:2px solid #8a5c14;z-index:2;box-sizing:border-box}
.nl-range{width:100%;accent-color:#087c73;display:block}
.nl-feedback{min-height:1.5em;font-weight:700;color:#526877;margin:8px 0}
.nl-feedback[data-outcome=correct]{color:#075d55}.nl-feedback[data-outcome=retry]{color:#855617}
.nl-answer{display:flex;justify-content:center;gap:8px;align-items:center;flex-wrap:wrap;color:#075d55;font-weight:750;font-size:1.25rem;min-height:1.4rem}
.nl-question-diagram .nl-axis{height:96px}.nl-question-diagram .nl-axis-line{top:52px}.nl-question-diagram .nl-tick{top:45px}.nl-question-diagram .nl-tick.major{top:42px}.nl-question-diagram .nl-whole{top:66px}.nl-question-diagram .nl-marker{top:46px}.nl-question-diagram .nl-pointer{top:27px;height:19px}.nl-question-diagram .nl-point-label{top:0}
@media(max-width:420px){.nl-explorer{padding:10px}.nl-controls{gap:7px}.nl-target{min-width:50px}}
</style>
<div class="knowledge-text">
<h3>Count the equal intervals</h3>
<p>A number line shows numbers in order, with smaller values to the left and greater values to the right. The denominator tells us how many equal intervals make one whole. The numerator tells us how many of those intervals to move from zero.</p>
<div class="mx-model"><p>Split the distance from 0 to 1 into four equal intervals. To place <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span>, move three intervals from zero.</p><div class="nl-wrap" role="img" aria-label="Number line from 0 to 1, with 4 equal intervals per whole. 1/4 is 1 intervals to the right of 0. 2/4 is 2 intervals to the right of 0. 3/4 is 3 intervals to the right of 0."><div class="nl-axis"><div class="nl-axis-line"></div><span class="nl-tick major" style="left:0.0000000%"></span><span class="nl-whole" style="left:0.0000000%">0</span><span class="nl-tick" style="left:25.0000000%"></span><span class="nl-tick" style="left:50.0000000%"></span><span class="nl-tick" style="left:75.0000000%"></span><span class="nl-tick major" style="left:100.0000000%"></span><span class="nl-whole" style="left:100.0000000%">1</span><span class="nl-pointer" style="left:25.0000000%"></span><span class="nl-marker" style="left:25.0000000%"></span><span class="nl-point-label" style="left:25.0000000%"><span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span></span><span class="nl-pointer" style="left:50.0000000%"></span><span class="nl-marker blue" style="left:50.0000000%"></span><span class="nl-point-label blue" style="left:50.0000000%"><span class="mx-fraction" aria-label="2 over 4"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">4</span></span></span><span class="nl-pointer" style="left:75.0000000%"></span><span class="nl-marker" style="left:75.0000000%"></span><span class="nl-point-label" style="left:75.0000000%"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></span></div></div><p>Four equal intervals need five tick marks including the start and end. Count the spaces, not the marks.</p></div>
<h3>Fractions can be greater than one</h3>
<p>Extend the number line beyond 1 using the same interval size. For fifths, 1 is <span class="mx-fraction" aria-label="5 over 5"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">5</span></span> and 2 is <span class="mx-fraction" aria-label="10 over 5"><span class="mx-top" aria-hidden="true">10</span><span class="mx-bottom" aria-hidden="true">5</span></span>.</p>
<div class="mx-model"><div class="nl-wrap" role="img" aria-label="Number line from 0 to 2, with 5 equal intervals per whole. 4/5 is 4 intervals to the right of 0. 7/5 is 7 intervals to the right of 0."><div class="nl-axis"><div class="nl-axis-line"></div><span class="nl-tick major" style="left:0.0000000%"></span><span class="nl-whole" style="left:0.0000000%">0</span><span class="nl-tick" style="left:10.0000000%"></span><span class="nl-tick" style="left:20.0000000%"></span><span class="nl-tick" style="left:30.0000000%"></span><span class="nl-tick" style="left:40.0000000%"></span><span class="nl-tick major" style="left:50.0000000%"></span><span class="nl-whole" style="left:50.0000000%">1</span><span class="nl-tick" style="left:60.0000000%"></span><span class="nl-tick" style="left:70.0000000%"></span><span class="nl-tick" style="left:80.0000000%"></span><span class="nl-tick" style="left:90.0000000%"></span><span class="nl-tick major" style="left:100.0000000%"></span><span class="nl-whole" style="left:100.0000000%">2</span><span class="nl-pointer" style="left:40.0000000%"></span><span class="nl-marker" style="left:40.0000000%"></span><span class="nl-point-label" style="left:40.0000000%"><span class="mx-fraction" aria-label="4 over 5"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">5</span></span></span><span class="nl-pointer" style="left:70.0000000%"></span><span class="nl-marker blue" style="left:70.0000000%"></span><span class="nl-point-label blue" style="left:70.0000000%"><span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span></span></div></div><p><span class="mx-fraction" aria-label="7 over 5"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">5</span></span> is seven intervals from zero, or two fifths after 1 whole.</p></div>
<h3>Use common denominators to create a shared scale</h3>
<p>When fractions have different denominators, generate equivalent fractions so that they can all be placed on a number line with equal intervals.</p>
<div class="mx-model"><p>Consider <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span>, <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> and <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span>. Use sixths because 6 is a common multiple of 2, 3 and 6.</p><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> = <span class="mx-fraction" aria-label="3 over 6"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">6</span></span> &nbsp; &nbsp; <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="4 over 6"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">6</span></span></p><div class="nl-wrap" role="img" aria-label="Number line from 0 to 1, with 6 equal intervals per whole. 1/2 is 3 intervals to the right of 0. 2/3 is 4 intervals to the right of 0. 5/6 is 5 intervals to the right of 0."><div class="nl-axis"><div class="nl-axis-line"></div><span class="nl-tick major" style="left:0.0000000%"></span><span class="nl-whole" style="left:0.0000000%">0</span><span class="nl-tick" style="left:16.6666667%"></span><span class="nl-tick" style="left:33.3333333%"></span><span class="nl-tick" style="left:50.0000000%"></span><span class="nl-tick" style="left:66.6666667%"></span><span class="nl-tick" style="left:83.3333333%"></span><span class="nl-tick major" style="left:100.0000000%"></span><span class="nl-whole" style="left:100.0000000%">1</span><span class="nl-pointer" style="left:50.0000000%"></span><span class="nl-marker" style="left:50.0000000%"></span><span class="nl-point-label" style="left:50.0000000%"><span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span></span><span class="nl-pointer" style="left:66.6666667%"></span><span class="nl-marker blue" style="left:66.6666667%"></span><span class="nl-point-label blue" style="left:66.6666667%"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></span><span class="nl-pointer" style="left:83.3333333%"></span><span class="nl-marker" style="left:83.3333333%"></span><span class="nl-point-label" style="left:83.3333333%"><span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span></span></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> &lt; <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> &lt; <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span></p><p>Equivalent fractions occupy the same point. Read the fractions from left to right for ascending order, and right to left for descending order.</p></div>
<h3>Explore placing and ordering fractions</h3>
<p>Choose a set of three fractions. Place A, B and C one at a time on the equally spaced number line. Select a tick directly or move the slider, then check the location. Once all three points are placed, read them from left to right.</p>
<div class="nl-explorer" id="nl-explorer"><div class="nl-controls"><label class="nl-field" for="nl-round">Choose a set<select id="nl-round"><option value="0">Set 1 – Quarters</option><option value="1">Set 2 – Sixths</option><option value="2">Set 3 – Improper quarters</option><option value="3">Set 4 – Improper thirds</option><option value="4">Set 5 – Sixths beyond one</option><option value="5">Set 6 – Improper fifths</option><option value="6">Set 7 – Mixed denominators</option><option value="7">Set 8 – Mixed denominators beyond one</option></select></label><button class="nl-btn secondary" id="nl-next" type="button">Next set</button><button class="nl-btn secondary" id="nl-reset" type="button">Reset set</button></div>
<div class="nl-targets" id="nl-targets"></div><p class="nl-instruction" id="nl-info"></p><p class="nl-status" id="nl-prompt" aria-live="polite"></p><div class="nl-wrap" id="nl-axis" aria-label="Interactive number line"></div>
<label class="nl-field" for="nl-range">Select a tick using the slider<input class="nl-range" id="nl-range" type="range" min="0" max="4" step="1" value="0"></label><p class="nl-instruction" id="nl-selection"></p>
<button class="nl-btn" type="button" id="nl-check">Check position</button><p class="nl-feedback" id="nl-feedback" role="status" aria-live="polite"></p><div class="nl-answer" id="nl-result" aria-live="polite"></div>
<noscript><p>The interactive activity requires JavaScript. Use the static diagrams above instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> counting all tick marks rather than counting the equal intervals between consecutive whole numbers. The denominator is the number of intervals in one whole, even when the line extends beyond 1.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to read number lines and find common denominators to compare fractions. Representing improper fractions will help when the number line extends beyond one whole.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {d:4,max:1,targets:[[1,4],[3,4],[1,2]]},
 {d:6,max:1,targets:[[2,3],[1,6],[1,2]]},
 {d:4,max:2,targets:[[7,4],[3,4],[5,4]]},
 {d:3,max:2,targets:[[4,3],[2,3],[5,3]]},
 {d:6,max:2,targets:[[7,6],[1,2],[5,3]]},
 {d:5,max:2,targets:[[2,5],[7,5],[9,5]]},
 {d:4,max:2,targets:[[5,4],[1,2],[7,4]]},
 {d:6,max:2,targets:[[1,3],[5,6],[3,2]]}
];
function position(n,d,divisions,max){
 if(![n,d,divisions,max].every(Number.isSafeInteger)||n<0||d<=0||divisions<=0||max<=0||n>d*max||n*divisions%d!==0)throw Error('Fraction is not on a tick of the scale.');
 return n*divisions/d;
}
function grade(r,i,tick){
 if(!Number.isSafeInteger(tick)||tick<0||tick>r.d*r.max)return {status:'retry',message:'Select one of the ticks on the number line.'};
 const [n,d]=r.targets[i],expected=position(n,d,r.d,r.max);
 if(tick===expected)return {status:'correct',message:'Correct. '+expected+' equal intervals from zero.'};
 if(tick<expected)return {status:'retry',message:'That position is too far left. Count the equal intervals from zero; remember that the denominator gives the number of parts per whole.'};
 return {status:'retry',message:'That position is too far right. Count the equal intervals from zero, not the tick marks themselves.'};
}
function order(r){return r.targets.map((f,i)=>({f,i,tick:position(f[0],f[1],r.d,r.max)})).sort((a,b)=>a.tick-b.tick);}
function tokens(text){
 const re=/(?<![\w/])(?:(\d+)[ \u00a0]+)?(\d+|\?)\s*\/\s*(\d+|\?)(?![\w/])/g;
 const out=[];let i=0;
 for(const m of String(text).matchAll(re)){if(m.index>i)out.push({text:text.slice(i,m.index)});out.push({whole:m[1]??null,n:m[2],d:m[3]});i=m.index+m[0].length;}
 if(i<text.length)out.push({text:text.slice(i)});return out;
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function frac(n,d){
 const f=el('span','mx-fraction');f.setAttribute('aria-label',n+' over '+d);const top=el('span','mx-top',n),bottom=el('span','mx-bottom',d);
 top.setAttribute('aria-hidden','true');bottom.setAttribute('aria-hidden','true');f.append(top,bottom);return f;
}
function mixed(w,n,d){
 const m=el('span','mx-mixed');m.setAttribute('aria-label',w+' and '+n+' over '+d);
 const whole=el('span','mx-whole',w),f=frac(n,d);whole.setAttribute('aria-hidden','true');f.setAttribute('aria-hidden','true');m.append(whole,f);return m;
}
function formatNode(node){
 if(node.nodeType===3){const ts=tokens(node.nodeValue);if(!ts.some(t=>t.n!==undefined))return;const fragment=document.createDocumentFragment();
  for(const t of ts)fragment.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));node.replaceWith(fragment);return;
 }
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry,.mx-fraction-entry'))return;
 for(const child of [...node.childNodes])formatNode(child);
}
const displaySelectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback,.answer-hint';
function formatDisplays(){for(const e of document.querySelectorAll(displaySelectors))formatNode(e);}
if(typeof module==='object'&&module.exports)module.exports={rounds,position,grade,order,tokens};
if(typeof document==='undefined')return;
function at(e,p){e.style.left=p+'%';return e;}
function drawAxis(container,cfg,points=[],onSelect=null,selected=null,done=false){
 const d=cfg.d,min=cfg.min??0,max=cfg.max,N=(max-min)*d;
 const axis=el('div','nl-axis'+(onSelect?' nl-live-axis':''));axis.append(el('div','nl-axis-line'));
 for(let k=0;k<=N;k++){
  const percent=k/N*100,major=k%d===0;
  axis.append(at(el('span','nl-tick'+(major?' major':'')),percent));
  if(major)axis.append(at(el('span','nl-whole',String(min+k/d)),percent));
  if(onSelect){const b=at(el('button','nl-hit'),percent);b.type='button';b.setAttribute('aria-label','Tick '+k+(min===0?', '+k+' intervals from zero':''));b.setAttribute('aria-pressed',String(k===selected));b.disabled=done;b.addEventListener('click',()=>onSelect(k,true));axis.append(b);}
 }
 for(const p of points){
  const pc=p.tick/N*100;
  axis.append(at(el('span','nl-pointer'),pc),at(el('span','nl-marker'+(p.blue?' blue':'')),pc));
  const label=at(el('span','nl-point-label'+(p.blue?' blue':'')),pc);
  if(p.fraction)label.append(frac(...p.fraction));else label.textContent=p.label;
  axis.append(label);
 }
 if(selected!==null&&!done)axis.append(at(el('span','nl-selected'),selected/N*100));
 container.replaceChildren();container.append(axis);
}
function ensureDiagrams(){
 for(const q of document.querySelectorAll('.question[data-spec]')){
  if(q.querySelector('.nl-question-diagram'))continue;
  let spec;try{spec=JSON.parse(q.dataset.spec);}catch{continue;}
  const cfg=spec.fraction_line;if(!cfg)continue;
  const wrap=el('div','nl-wrap nl-question-diagram');
  wrap.setAttribute('role','img');wrap.setAttribute('aria-label',cfg.description);
  drawAxis(wrap,cfg,cfg.points);
  const form=q.querySelector('.response');if(form)form.before(wrap);else q.append(wrap);
 }
}
function setup(){
 ensureDiagrams();formatDisplays();
 if(typeof MutationObserver==='function')new MutationObserver(()=>{ensureDiagrams();formatDisplays();}).observe(document.body,{subtree:true,childList:true,characterData:true});
 const panel=document.getElementById('nl-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#nl-'+id),round=get('round'),targets=get('targets'),info=get('info'),axis=get('axis'),range=get('range'),selection=get('selection'),prompt=get('prompt'),check=get('check'),feedback=get('feedback'),result=get('result'),next=get('next'),reset=get('reset');
 let r=rounds[0],i=0,selected=0,placed=[];
 const letters=['A','B','C'];
 function say(msg,status=''){feedback.textContent=msg;feedback.dataset.outcome=status;}
 function draw(){
  const done=i===r.targets.length;const points=placed.map((t,j)=>({tick:t,label:letters[j],blue:j===1}));
  drawAxis(axis,r,points,select,selected,done);targets.replaceChildren();
  for(const [j,f] of r.targets.entries()){
   const tile=el('div','nl-target'+(j===i?' current':j<i?' done':''));tile.append(el('strong',null,letters[j]+(j<i?' ✓':'')),frac(...f));targets.append(tile);
  }
  prompt.replaceChildren();if(done){prompt.textContent='All three fractions are placed. Read them from left to right.';}else{prompt.append(document.createTextNode('Place '+letters[i]+': '),frac(...r.targets[i]));}
  info.textContent='Scale: 0 to '+r.max+'; '+r.d+' equal intervals per whole.';range.max=String(r.d*r.max);range.value=String(selected);range.disabled=check.disabled=done;selection.textContent='Selected tick: '+selected+' intervals from zero';
 }
 function select(k,focus=false){if(i>=r.targets.length)return;selected=k;draw();say('Check your selected tick.');if(focus){const btn=axis.querySelector('button[aria-pressed="true"]');if(btn)btn.focus();}}
 function load(){r=rounds[Number(round.value)]||rounds[0];i=0;selected=0;placed=[];result.replaceChildren();draw();say('Select a tick on the number line or use the slider.');}
 function submit(){
  if(i>=r.targets.length)return;
  const g=grade(r,i,selected);say(g.message,g.status);
  if(g.status!=='correct')return;
  placed.push(selected);i++;draw();
  if(i===r.targets.length){
   const sorted=order(r);for(const [j,x] of sorted.entries()){if(j)result.append(document.createTextNode(' < '));result.append(frac(...x.f));}
   say('Correct. All fractions are positioned. Their ascending order is shown below.','correct');
  }
 }
 round.addEventListener('change',load);range.addEventListener('input',()=>select(Number(range.value)));check.addEventListener('click',submit);reset.addEventListener('click',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%rounds.length);load();});load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
