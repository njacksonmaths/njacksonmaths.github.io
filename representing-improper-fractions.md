---
layout: skill
title: Representing Improper Fractions
skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--representing-improper-fractions
objective: Represent quantities equal to or greater than one whole as improper fractions, using equal-sized fraction bars and number lines.
hero:
  left: 7/4
  right: 4/4 + 3/4
  caption: Seven quarters are one complete whole and three more quarters
video_id: ''
video_title: Representing improper fractions with visual models
video_plan:
- Retrieve numerator and denominator from a fraction of one whole. The denominator counts equal parts in each single whole.
- Use multiple equal-sized fraction bars to represent five thirds and seven quarters. Explain that the numerator can be greater than the denominator.
- Show fractions equal to an exact whole number, such as 4/4 and 8/4, and compare proper and improper fractions.
- Extend a number line beyond 1. Keep the same unit interval and mark a fraction using the number of equal intervals from 0.
- Address counting all visible pieces as the denominator, counting ticks rather than intervals, and changing the denominator after moving past one whole.
examples:
- heading: Read an improper fraction from a bar model
  prompt: A model has one whole divided into thirds and fully shaded. Two thirds of a second equally sized whole are shaded. What improper fraction is shown?
  steps:
  - Each whole is divided into 3 equal parts, so the denominator is 3.
  - There are 3 shaded thirds in the first whole and 2 in the second.
  - The total number of shaded thirds is 3 + 2 = 5.
  answer: 5/3
  note: The denominator is 3, not 6. It tells us how many equal parts make ONE whole.
- heading: Represent an exact whole number
  prompt: Two equal-sized bars are each divided into four equal parts. Both bars are fully shaded. Write the quantity as an improper fraction in quarters.
  steps:
  - Each whole contains 4 quarters.
  - The first whole contributes 4 quarters and the second contributes 4 more.
  - 8 quarters are shaded in total.
  answer: 8/4
  note: An improper fraction can represent an exact whole number. 8/4 is equal to 2.
- heading: Find an improper fraction on a number line
  prompt: A number line from 0 to 3 is divided into fifths within each whole interval. Point A is four equal intervals after 1. Write A as an improper fraction in fifths.
  steps:
  - There are 5 equal intervals from 0 to 1.
  - Point A is 4 more intervals along the line.
  - Count 5 + 4 = 9 fifths from zero.
  answer: 9/5
  note: The denominator stays 5 after crossing 1. Count intervals from 0, not the tick marks.
- heading: Represent an improper fraction using several wholes
  prompt: Show 11/4 using identical bars divided into quarters.
  steps:
  - The denominator 4 means each bar is divided into 4 equal parts.
  - Shade all 4 quarters of the first bar, then all 4 of the second.
  - There are 3 quarters left to shade because 4 + 4 + 3 = 11.
  - The total shaded amount is 11 quarters.
  answer: 11/4
  note: The fraction represents more than two whole bars but less than three.
diagnostic:
- prompt: Two equal-sized bars are divided into thirds. One whole and two further thirds are shaded. What is the improper fraction?
  options:
  - text: 5/6
    correct: false
    feedback: 6 is the total number of parts shown across the two bars, not the number in one whole.
  - text: 5/3
    correct: true
    feedback: Correct. There are 5 shaded thirds, and each whole is divided into 3 equal parts.
  - text: 2/3
    correct: false
    feedback: This counts only the shading in the second whole.
  - text: 3/5
    correct: false
    feedback: The numerator and denominator have been reversed.
- prompt: Which fraction is equal to exactly two wholes?
  options:
  - text: 4/8
    correct: false
    feedback: 4/8 is one half.
  - text: 5/4
    correct: false
    feedback: 5 quarters are more than one whole but less than two.
  - text: 8/4
    correct: true
    feedback: Correct. Each whole contains 4 quarters, so 8 quarters make two wholes.
  - text: 2/4
    correct: false
    feedback: 2 quarters are one half.
- prompt: A number line is divided into thirds between each pair of consecutive whole numbers. What fraction is two intervals after 1?
  options:
  - text: 5/3
    correct: true
    feedback: Correct. 1 is 3 thirds; two further thirds make 5/3.
  - text: 2/3
    correct: false
    feedback: This counts from 1 instead of from 0.
  - text: 4/3
    correct: false
    feedback: 4/3 is only one interval after 1.
  - text: 5/6
    correct: false
    feedback: The denominator counts parts in one whole interval, not in two intervals.
practice:
- heading: Read improper fractions from fraction bars
  items:
  - prompt: Each whole is divided into 3 equal parts. One whole and two further thirds are shaded. Write the improper fraction exactly as shown.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '5'
    - label: Denominator
      answer_type: integer
      answer: '3'
    solution: 3 + 2 = 5 thirds are shaded. Each whole contains 3 thirds, so the fraction is 5/3.
    visual:
      models:
      - label: Fraction bars
        n: 5
        d: 3
        w: 2
        type: bars
        point: A
  - prompt: Each whole is divided into quarters. One whole and three further quarters are shaded. Write the improper fraction.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '7'
    - label: Denominator
      answer_type: integer
      answer: '4'
    solution: 4 + 3 = 7 quarters. The denominator is 4, so the fraction is 7/4.
    visual:
      models:
      - label: Fraction bars
        n: 7
        d: 4
        w: 2
        type: bars
        point: A
  - prompt: Two identical wholes are fully shaded, each divided into 5 equal parts. Write the quantity as a fraction in fifths.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '10'
    - label: Denominator
      answer_type: integer
      answer: '5'
    solution: There are 5 + 5 = 10 fifths shaded. The fraction as shown is 10/5.
    visual:
      models:
      - label: Fraction bars
        n: 10
        d: 5
        w: 2
        type: bars
        point: A
  - prompt: Each whole is divided into quarters. Two complete wholes and one more quarter are shaded. Write the improper fraction.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '9'
    - label: Denominator
      answer_type: integer
      answer: '4'
    solution: 4 + 4 + 1 = 9 quarters. The improper fraction is 9/4.
    visual:
      models:
      - label: Fraction bars
        n: 9
        d: 4
        w: 3
        type: bars
        point: A
- heading: Read improper fractions on number lines
  items:
  - prompt: Each whole interval is divided into thirds. Point A is one interval after 2. Write its position as an improper fraction in thirds.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '7'
    - label: Denominator
      answer_type: integer
      answer: '3'
    solution: 2 is 6 thirds from 0, and one further third makes 7 thirds. A = 7/3.
    visual:
      models:
      - label: Thirds
        n: 7
        d: 3
        w: 3
        type: line
        point: A
  - prompt: Each whole interval is divided into fifths. Point B is four intervals after 1. Write its position as an improper fraction in fifths.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '9'
    - label: Denominator
      answer_type: integer
      answer: '5'
    solution: 1 is 5 fifths. Four more intervals make 9 fifths. B = 9/5.
    visual:
      models:
      - label: Fifths
        n: 9
        d: 5
        w: 2
        type: line
        point: B
  - prompt: Each whole interval is divided into thirds. Point C is at 2. Write the quantity in thirds, using an improper fraction.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '6'
    - label: Denominator
      answer_type: integer
      answer: '3'
    solution: Each whole contains 3 thirds. Two wholes contain 6 thirds, so C = 6/3.
    visual:
      models:
      - label: Thirds
        n: 6
        d: 3
        w: 3
        type: line
        point: C
  - prompt: Each whole interval is divided into quarters. Point D is three intervals after 2. Write the quantity as an improper fraction in quarters.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: integer
      answer: '11'
    - label: Denominator
      answer_type: integer
      answer: '4'
    solution: 2 is 8 quarters from 0. Three more quarters make 11/4.
    visual:
      models:
      - label: Quarters
        n: 11
        d: 4
        w: 3
        type: line
        point: D
- heading: Reason about wholes, parts and positions
  items:
  - prompt: Which fraction is an improper fraction equal to exactly one whole?
    answer_type: choice
    answer: 7/7
    choices:
    - 4/7
    - 7/7
    - 6/7
    - 3/7
    solution: 7 of the 7 equal parts in a whole are selected. The numerator equals the denominator, so the fraction represents exactly one whole.
  - prompt: Which description represents 13/5?
    answer_type: choice
    answer: Two complete wholes and three fifths
    choices:
    - One complete whole and three fifths
    - Two complete wholes and three fifths
    - Three complete wholes and two fifths
    - Thirteen complete wholes
    solution: Two whole bars contain 10 fifths. Three extra fifths give 13 fifths.
  - prompt: Three wholes are each divided into 6 equal parts. Two wholes and three more sixths are shaded. Write the number of shaded parts, the denominator of the improper fraction and the total number of parts drawn across all three wholes.
    answer_type: multi_part
    parts:
    - label: Number of shaded parts
      answer_type: integer
      answer: '15'
    - label: Denominator of the improper fraction
      answer_type: integer
      answer: '6'
    - label: Total parts drawn across the three wholes
      answer_type: integer
      answer: '18'
    solution: 12 + 3 = 15 shaded sixths. Each whole contains 6 equal parts, so the denominator is 6. Across the three whole bars there are 3 × 6 = 18 parts. The fraction represented is 15/6, not 15/18.
    visual:
      models:
      - label: Fraction bars
        n: 15
        d: 6
        w: 3
        type: bars
        point: A
  - prompt: To represent 11/4 in a model of three equally sized bars divided into quarters, how many complete bars must be shaded, and how many extra quarters?
    answer_type: multi_part
    parts:
    - label: Complete whole bars shaded
      answer_type: integer
      answer: '2'
    - label: Extra quarters shaded
      answer_type: integer
      answer: '3'
    solution: Two complete bars contain 8 quarters. Shade 3 more quarters to make 11 quarters. The third bar is not fully shaded.
    visual:
      models:
      - label: Three bars in quarters
        n: 0
        d: 4
        w: 3
        type: bars
        point: A
challenge:
  prompt: A point is strictly between 2 and 3 on a number line. It can be represented exactly by an improper fraction in sixths and also by an improper fraction in ninths, each with a whole-number numerator. Find all possible numerators in sixths and all possible numerators in ninths. Then identify the larger of the two possible quantities in both forms.
  answer_type: multi_part
  parts:
  - label: All possible numerators in sixths
    answer_type: solution_set
    answer:
    - 14
    - 16
    input_hint: Separate your numbers with commas.
  - label: All possible numerators in ninths
    answer_type: solution_set
    answer:
    - 21
    - 24
    input_hint: Separate your numbers with commas.
  - label: Numerator of the larger quantity in sixths
    answer_type: integer
    answer: '16'
  - label: Numerator of the larger quantity in ninths
    answer_type: integer
    answer: '24'
  solution: |-
    Between 2 and 3, the possible fractions in sixths are 13/6, 14/6, 15/6, 16/6 and 17/6.
    To match ninths, consider an aligned number line: 14/6 = 7/3 = 21/9 and 16/6 = 8/3 = 24/9. The fractions 13/6, 15/6 and 17/6 cannot be written using a whole number of ninths.
    The larger matching quantity is 16/6 = 24/9.
  visual:
    models:
    - label: Three wholes in sixths
      n: 0
      d: 6
      w: 3
      type: bars
      point: A
    - label: Three wholes in ninths
      n: 0
      d: 9
      w: 3
      type: bars
      point: A
related:
- kind: Prerequisite
  title: Visual Models of Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--visual-models-of-equivalent-fractions
  description: Interpret equal portions of wholes partitioned into equal parts.
- kind: Next skill
  title: Converting Improper Fractions to Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-improper-fractions-to-mixed-numbers
  description: Express improper fractions using whole units and a fractional remainder.
- kind: Related skill
  title: Converting Mixed Numbers to Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-mixed-numbers-to-improper-fractions
  description: Express whole units and extra fraction parts as a single fraction.
- kind: Related skill
  title: Ordering Fractions on a Number Line
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-fractions-on-a-number-line
  description: Position and compare fractions on an extended number line.
---
<style>
.if-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.if-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.if-fraction{display:inline-grid;vertical-align:middle;text-align:center;line-height:1.15;font-weight:750;min-width:1.35em;margin:0 .08em}
.if-fraction span:first-child{border-bottom:1.6px solid currentColor;padding:0 .15em .1em}
.if-fraction span:last-child{padding:.1em .15em 0}
.if-pair{display:grid;gap:12px;margin:12px 0}
.if-row{min-width:0;max-width:100%;display:grid;grid-template-columns:minmax(44px,76px) minmax(0,1fr);align-items:center;column-gap:8px}
.if-row-label{font-weight:750;color:#23445e;font-size:.88rem;overflow-wrap:anywhere}
.if-cells{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));grid-template-rows:repeat(var(--rows),minmax(0,1fr));width:var(--width,100%);height:var(--height,48px);box-sizing:border-box;border:2px solid #244b62;border-radius:6px;overflow:hidden;background:white;gap:0}
.if-cell{display:flex;align-items:center;justify-content:center;border:0;border-right:1px solid #708e9f;border-bottom:1px solid #708e9f;background:#f5f8fa;color:#1c4f58;box-sizing:border-box;min-width:0;min-height:0;border-radius:0;font:inherit;margin:0;padding:0}
.if-cell.if-last-col{border-right:0}.if-cell.if-last-row{border-bottom:0}
.if-cell.if-shaded{background:#137f78;color:white}
.if-cell.if-shaded::after{content:'✓';font-size:.82rem;font-weight:800}
.if-cells.if-exact .if-cell.if-shaded::after{content:''}
button.if-cell{cursor:pointer;touch-action:manipulation}
button.if-cell:focus-visible{outline:3px solid #183d57;outline-offset:-3px;z-index:2}
button.if-cell:hover{box-shadow:inset 0 0 0 2px #e4a634}
.if-legend{display:flex;flex-wrap:wrap;gap:12px;margin:.7rem 0;font-size:.82rem;color:#526877;align-items:center}
.if-swatch{display:inline-block;width:15px;height:15px;border:1px solid #708e9f;border-radius:3px;vertical-align:middle;background:white;margin-right:4px}
.if-swatch.if-shaded{background:#137f78}
.if-line{position:relative;height:70px;min-width:0;margin:6px 11px 0}
.if-track{position:absolute;inset:28px 0 auto;height:2px;background:#244b62}
.if-tick{position:absolute;width:1.5px;height:12px;background:#244b62;top:23px;transform:translateX(-50%)}
.if-mark-point{position:absolute;top:21px;transform:translateX(-50%);width:16px;height:16px;border:2px solid white;box-shadow:0 0 0 1px #086b63;background:#137f78;border-radius:50%;z-index:2}
.if-point-label,.if-end-label{position:absolute;color:#23445e;transform:translateX(-50%);font-weight:750;font-size:.85rem}
.if-point-label{top:0;color:#075d55}.if-end-label{top:43px}
.if-explorer{max-width:760px;margin:1rem auto;padding:14px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.if-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:.7rem 0}
.if-field{flex:1;min-width:104px}
.if-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.if-explorer select{font:inherit;width:100%;padding:10px 7px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.if-button,.if-reset{border:1px solid #087c73;background:#087c73;color:white;border-radius:8px;padding:10px 14px;min-height:43px;font-weight:750;font-size:.9rem;cursor:pointer}
.if-reset{background:white;color:#23445e;border-color:#a8c6cc}
.if-button:hover{background:#086960}.if-reset:hover{background:#dceeea}
.if-button:focus-visible,.if-reset:focus-visible,.if-explorer select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.if-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.if-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.if-feedback[data-outcome="correct"]{color:#075d55}.if-feedback[data-outcome="retry"]{color:#855617}
.if-equation{font-size:1.15rem;font-weight:750;color:#075d55;margin:.6rem 0}
.if-question-model{padding:8px;border:1px solid #d5e3e8;border-radius:9px;background:#f7fafb;margin:8px 0 12px}
.if-question-model .if-row{grid-template-columns:minmax(36px,66px) minmax(0,1fr)}
.if-question-model .if-cells{height:var(--height,40px)}
.if-row .if-line{margin-left:11px;margin-right:11px}
@media(max-width:420px){.if-explorer{padding:10px}.if-row{grid-template-columns:45px minmax(0,1fr);gap:5px}.if-question-model .if-row{grid-template-columns:40px minmax(0,1fr)}.if-row-label{font-size:.78rem}.if-cell.if-shaded::after{font-size:.7rem}}


.if-wholes{display:grid;grid-template-columns:repeat(var(--wholes),minmax(0,1fr));gap:8px;align-items:end;margin:.7rem 0}.if-whole-label{display:block;text-align:center;color:#526877;font-size:.78rem;font-weight:750;margin:6px 0 0}.if-whole{min-width:0}.if-wholes .if-cells{height:var(--height,48px);width:100%}.if-line{height:82px;margin:8px 11px 0}.if-track{top:31px}.if-tick{top:27px;height:10px}.if-tick.if-major{top:23px;height:18px;width:2px}.if-mark-point{top:24px}.if-point-label{top:0}.if-end-label{top:47px}.if-slider{width:100%;accent-color:#137f78;box-sizing:border-box;min-height:36px}.if-line-panel{border-top:1px solid #d9e4e8;margin-top:12px;padding-top:10px}.if-explorer input[type=text]{font:inherit;width:100%;padding:10px 7px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}.if-button:disabled,.if-reset:disabled,.if-slider:disabled{opacity:.55;cursor:not-allowed}.if-caption{color:#23445e;font-weight:750;font-size:.95rem}.if-controls input:focus-visible,.if-slider:focus-visible{outline:3px solid #278a83;outline-offset:2px}.if-question-model .if-wholes{gap:6px}.if-question-model .if-whole-label{font-size:.76rem}.if-summary{color:#075d55;font-weight:750;font-size:1rem;margin:.5rem 0}.if-mark-point.if-muted{display:none}
@media(max-width:420px){.if-wholes{gap:5px}.if-whole-label{font-size:.7rem}.if-cells{border-width:1.5px}.if-cell.if-shaded::after{content:none}.if-cell{border-right-width:1px}.if-line{margin-left:7px;margin-right:7px}.if-tick{width:1px}.if-mark-point{width:13px;height:13px;top:25.5px}.if-point-label,.if-end-label{font-size:.74rem}}
.if-wholes.if-interactive,.if-question-model .if-wholes{grid-template-columns:1fr;gap:7px}.if-wholes.if-interactive .if-whole-label,.if-question-model .if-whole-label{text-align:left;margin:4px 0 0}.if-wholes.if-interactive .if-cells{height:48px}
</style>
<div class="knowledge-text">
<h3>What is an improper fraction?</h3>
<p>A fraction tells us the number of equal parts selected and how many such parts make one whole. The denominator is the number of equal parts in <strong>one whole</strong>. The numerator is the total number of those parts selected.</p>
<div class="if-model"><p><strong>Proper fraction: 3/4</strong> — less than one whole.</p><div><div class="if-wholes" style="--wholes:1" role="img" aria-label="1 equally sized wholes, each divided into 4 equal parts; 3 parts shaded in total."><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col" aria-hidden="true"></span></div><span class="if-whole-label">Whole 1</span></div></div></div><p><strong>Improper fraction: 4/4</strong> — exactly one whole.</p><div><div class="if-wholes" style="--wholes:1" role="img" aria-label="1 equally sized wholes, each divided into 4 equal parts; 4 parts shaded in total."><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col if-shaded" aria-hidden="true"></span></div><span class="if-whole-label">Whole 1</span></div></div></div><p><strong>Improper fraction: 7/4</strong> — more than one whole.</p><div><div class="if-wholes" style="--wholes:2" role="img" aria-label="2 equally sized wholes, each divided into 4 equal parts; 7 parts shaded in total."><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col if-shaded" aria-hidden="true"></span></div><span class="if-whole-label">Whole 1</span></div><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col" aria-hidden="true"></span></div><span class="if-whole-label">Whole 2</span></div></div></div><p>An improper fraction has a numerator greater than or equal to its denominator.</p></div>
<h3>Count parts across more than one whole</h3>
<div class="if-model"><p>Each of these bars is an identical whole divided into three equal parts. One whole and two further thirds are shaded.</p><div><div class="if-wholes" style="--wholes:2" role="img" aria-label="2 equally sized wholes, each divided into 3 equal parts; 5 parts shaded in total."><div class="if-whole"><div class="if-cells if-exact" style="--cols:3;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col if-shaded" aria-hidden="true"></span></div><span class="if-whole-label">Whole 1</span></div><div class="if-whole"><div class="if-cells if-exact" style="--cols:3;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col" aria-hidden="true"></span></div><span class="if-whole-label">Whole 2</span></div></div></div><p class="if-equation"><span class="if-fraction" aria-label="3 over 3"><span>3</span><span>3</span></span> + <span class="if-fraction" aria-label="2 over 3"><span>2</span><span>3</span></span> = <span class="if-fraction" aria-label="5 over 3"><span>5</span><span>3</span></span></p><p>There are five shaded thirds in total. The denominator is 3 because <em>each</em> whole contains three equal parts. It is not 6, even though six parts are drawn across the two bars.</p></div>
<h3>Represent exact whole numbers as fractions</h3>
<div class="if-model"><div><div class="if-wholes" style="--wholes:2" role="img" aria-label="2 equally sized wholes, each divided into 4 equal parts; 8 parts shaded in total."><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col if-shaded" aria-hidden="true"></span></div><span class="if-whole-label">Whole 1</span></div><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col if-shaded" aria-hidden="true"></span></div><span class="if-whole-label">Whole 2</span></div></div></div><p class="if-equation"><span class="if-fraction" aria-label="4 over 4"><span>4</span><span>4</span></span> + <span class="if-fraction" aria-label="4 over 4"><span>4</span><span>4</span></span> = <span class="if-fraction" aria-label="8 over 4"><span>8</span><span>4</span></span> = 2</p><p>Two complete wholes contain eight quarters. Improper fractions can represent exact whole numbers as well as values between them.</p></div>
<h3>Show an improper fraction on a number line</h3>
<p>Extend the number line beyond 1. Divide every interval between consecutive whole numbers into the same number of equal parts. Keep counting from 0, even after you pass 1.</p>
<div class="if-model"><div><p class="if-caption">Number line in quarters</p><div class="if-line" role="img" aria-label="Number line from 0 to 3, with each whole interval split into 4 equal intervals. Point A is 7 intervals from 0."><div class="if-track"></div><span class="if-tick if-major" style="left:0.00000000%" aria-hidden="true"></span><span class="if-end-label" style="left:0.00000000%" aria-hidden="true">0</span><span class="if-tick" style="left:8.33333333%" aria-hidden="true"></span><span class="if-tick" style="left:16.66666667%" aria-hidden="true"></span><span class="if-tick" style="left:25.00000000%" aria-hidden="true"></span><span class="if-tick if-major" style="left:33.33333333%" aria-hidden="true"></span><span class="if-end-label" style="left:33.33333333%" aria-hidden="true">1</span><span class="if-tick" style="left:41.66666667%" aria-hidden="true"></span><span class="if-tick" style="left:50.00000000%" aria-hidden="true"></span><span class="if-tick" style="left:58.33333333%" aria-hidden="true"></span><span class="if-tick if-major" style="left:66.66666667%" aria-hidden="true"></span><span class="if-end-label" style="left:66.66666667%" aria-hidden="true">2</span><span class="if-tick" style="left:75.00000000%" aria-hidden="true"></span><span class="if-tick" style="left:83.33333333%" aria-hidden="true"></span><span class="if-tick" style="left:91.66666667%" aria-hidden="true"></span><span class="if-tick if-major" style="left:100.00000000%" aria-hidden="true"></span><span class="if-end-label" style="left:100.00000000%" aria-hidden="true">3</span><span class="if-mark-point" style="left:58.33333333%" aria-hidden="true"></span><span class="if-point-label" style="left:58.33333333%" aria-hidden="true">A</span></div></div><p>Each whole interval is split into four equal intervals. Point A is seven quarters from 0, so A = 7/4.</p><div><p class="if-caption">Matching shaded bars</p><div class="if-wholes" style="--wholes:3" role="img" aria-label="3 equally sized wholes, each divided into 4 equal parts; 7 parts shaded in total."><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col if-shaded" aria-hidden="true"></span></div><span class="if-whole-label">Whole 1</span></div><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-shaded" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col" aria-hidden="true"></span></div><span class="if-whole-label">Whole 2</span></div><div class="if-whole"><div class="if-cells if-exact" style="--cols:4;--rows:1"><span class="if-cell if-last-row" aria-hidden="true"></span><span class="if-cell if-last-row" aria-hidden="true"></span><span class="if-cell if-last-row" aria-hidden="true"></span><span class="if-cell if-last-row if-last-col" aria-hidden="true"></span></div><span class="if-whole-label">Whole 3</span></div></div></div><p class="if-note">The number line and bar model represent the same quantity.</p></div>
<h3>Shade an improper fraction and place it on a number line</h3>
<p>Choose a denominator from 2 to 8 and a numerator between the denominator and three times the denominator. Each of the three bars represents one whole. Shade the correct number of equal parts, then move point A on the number line to represent the same fraction.</p>
<div id="if-explorer" class="if-explorer">
<form id="if-form" novalidate><div class="if-controls"><div class="if-field"><label for="if-num">Numerator</label><input id="if-num" type="text" inputmode="numeric" maxlength="2" autocomplete="off" value="7"></div><div class="if-field"><label for="if-den">Denominator</label><select id="if-den"><option value="2">2</option><option value="3">3</option><option value="4" selected>4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></div><button class="if-button" type="submit">Start model</button></div></form>
<div class="if-screen"><p id="if-target" class="if-caption">Represent 7/4</p><div id="if-wholes"></div><p id="if-count" class="if-summary" aria-live="polite"></p><div class="if-controls"><button id="if-check" type="button" class="if-button">Check shading</button><button id="if-reset" type="button" class="if-reset">Clear shading</button></div><p id="if-feedback" class="if-feedback" role="status" aria-live="polite"></p>
<div class="if-line-panel"><p class="if-caption">Place point A</p><div id="if-line"></div><label for="if-slider">Move point A along the number line</label><input type="range" id="if-slider" class="if-slider" min="0" max="12" value="0" step="1" disabled><p id="if-line-count" class="if-note" aria-live="polite"></p><button id="if-line-check" type="button" class="if-button" disabled>Check number line</button><p id="if-line-feedback" class="if-feedback" role="status" aria-live="polite">Shade the correct number of parts first.</p></div></div>
<p class="if-note">Try 5/3, 8/4, 11/4 or 16/6. Remember that changing the number of whole bars shown does not change the denominator of the fraction.</p><noscript><p class="if-note">The interactive activity requires JavaScript. Use the static examples to practise.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> using the total number of pieces across every bar as the denominator. The denominator always counts the number of equal parts in <em>one whole</em>. On a number line, count equal intervals from zero, not tick marks.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how a fraction represents a number of equal parts of a whole. Every whole must be equally sized and partitioned into the same number of equal parts for these models.</p></div>
</div>
<script>
(function(){
'use strict';
function valid(n,d,w=3){return Number.isSafeInteger(n)&&Number.isSafeInteger(d)&&Number.isSafeInteger(w)&&d>=2&&d<=12&&w>=1&&w<=4&&n>=0&&n<=w*d;}
function distribute(n,d,w=3){
 if(!valid(n,d,w))throw Error('Invalid fraction or number of wholes.');
 return Array.from({length:w},(_,i)=>Math.max(0,Math.min(d,n-i*d)));
}
function gradeCount(n,d,k){
 if(!Number.isInteger(k)||k<0)return {status:'invalid',message:'Shade a whole number of equal parts.'};
 if(k===n)return {status:'correct',message:'Correct. You have shaded '+n+' '+(d===2?'halves':d===3?'thirds':d===4?'quarters':'parts of size 1/'+d)+'. Each whole contains '+d+' equal parts.'};
 return {status:'retry',message:k<n?'Too few parts shaded. You need '+(n-k)+' more.':'Too many parts shaded. Unshade '+(k-n)+' parts.'};
}
function gradeLine(n,d,k){
 if(k===n)return {status:'correct',message:'Correct. '+n+'/'+d+' lies '+n+' equal intervals of size 1/'+d+' from 0.'};
 return {status:'retry',message:k<n?'The point is too far left. Move it to the right.':'The point is too far right. Move it to the left.'};
}
if(typeof module==='object'&&module.exports)module.exports={distribute,gradeCount,gradeLine};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function renderWholes(container,n,d,w,interactive,selected,toggle){
 const parts=distribute(n,d,w);
 container.replaceChildren();container.className='if-wholes'+(interactive?' if-interactive':'');container.style.setProperty('--wholes',String(w));
 container.setAttribute('role',interactive?'group':'img');
 container.setAttribute('aria-label',interactive?w+' wholes, each divided into '+d+' equal parts. Select parts to shade.':w+' equally sized wholes, each divided into '+d+' equal parts; '+n+' parts shaded in total.');
 for(let i=0;i<w;i++){
  const whole=el('div','if-whole'),bar=el('div','if-cells'+(interactive?'':' if-exact'));bar.style.setProperty('--cols',String(d));bar.style.setProperty('--rows','1');
  for(let j=0;j<d;j++){
   const idx=i*d+j,shaded=interactive?selected.has(idx):j<parts[i];
   const c=el(interactive?'button':'span','if-cell if-last-row'+(j===d-1?' if-last-col':'')+(shaded?' if-shaded':''));
   if(interactive){c.type='button';c.setAttribute('aria-label','Whole '+(i+1)+', part '+(j+1)+' of '+d);c.setAttribute('aria-pressed',String(shaded));c.addEventListener('click',()=>toggle(idx,c));}
   else c.setAttribute('aria-hidden','true');
   bar.append(c);
  }
  whole.append(bar,el('span','if-whole-label','Whole '+(i+1)));container.append(whole);
 }
}
function renderLine(container,n,d,w,point,visible=true){
 container.replaceChildren();container.className='if-line';
 container.setAttribute('role','img');container.setAttribute('aria-label',visible?'Number line from 0 to '+w+', with each whole interval split into '+d+' equal intervals. Point '+point+' is '+n+' intervals from 0.':'Number line from 0 to '+w+', with each whole split into '+d+' equal intervals.');
 container.append(el('div','if-track'));
 const place=(cls,i,txt)=>{const e=el('span',cls,txt);e.style.left=(100*i/(d*w))+'%';e.setAttribute('aria-hidden','true');container.append(e);};
 for(let i=0;i<=w*d;i++){const major=i%d===0;place('if-tick'+(major?' if-major':''),i);if(major)place('if-end-label',i,i/d);}
 if(visible){place('if-mark-point',n);place('if-point-label',n,point);}
}
function staticVisuals(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  if(card.querySelector('.if-question-model'))continue;
  let q;try{q=JSON.parse(card.dataset.spec);}catch{continue;}
  if(!q.visual||!Array.isArray(q.visual.models))continue;
  const root=el('div','if-question-model');
  for(const m of q.visual.models){const section=el('div');if(m.label)section.append(el('p','if-caption',m.label));const view=el('div');
   if(m.type==='line')renderLine(view,m.n,m.d,m.w,m.point||'A');else renderWholes(view,m.n,m.d,m.w,false);
   section.append(view);root.append(section);
  }
  const form=card.querySelector('form');if(form)form.before(root);else card.append(root);
 }
}
function setup(){
 staticVisuals();const panel=document.getElementById('if-explorer');if(!panel||panel.dataset.ready==='true')return;
 const get=id=>panel.querySelector('#if-'+id),form=get('form'),num=get('num'),den=get('den'),target=get('target'),wholes=get('wholes'),check=get('check'),reset=get('reset'),count=get('count'),feedback=get('feedback'),line=get('line'),slider=get('slider'),lineCheck=get('line-check'),lineFeedback=get('line-feedback'),lineCount=get('line-count');
 if([form,num,den,target,wholes,check,reset,count,feedback,line,slider,lineCheck,lineFeedback,lineCount].some(x=>!x))return;
 panel.dataset.ready='true';let n=null,d=null,selected=new Set(),shadeOK=false;
 const say=(e,msg,status='')=>{e.textContent=msg;e.dataset.outcome=status;};
 function clearLine(){shadeOK=false;slider.value='0';slider.disabled=lineCheck.disabled=true;lineCount.textContent='';if(d!==null)renderLine(line,0,d,3,'A',false);else line.replaceChildren();say(lineFeedback,'Shade the correct number of parts first.');}
 function updateCount(){count.textContent=selected.size+' parts shaded in total. Each whole has '+d+' equal parts.';}
 function toggle(i,button){if(selected.has(i))selected.delete(i);else selected.add(i);button.classList.toggle('if-shaded',selected.has(i));button.setAttribute('aria-pressed',String(selected.has(i)));updateCount();clearLine();say(feedback,'Compare the shaded count with the target numerator.');}
 function clear(){n=d=null;selected=new Set();target.textContent='Select a fraction to represent.';wholes.replaceChildren();count.textContent='';check.disabled=reset.disabled=true;clearLine();}
 function build(){
  clear();const raw=num.value.trim(),a=Number(raw),b=Number(den.value);
  if(!/^\d{1,2}$/.test(raw)||!valid(a,b,3)||a<b||b>8){num.setAttribute('aria-invalid','true');say(feedback,'Enter a numerator from '+b+' to '+(3*b)+' for this denominator.','error');return;}
  num.removeAttribute('aria-invalid');n=a;d=b;target.textContent='Represent '+n+'/'+d;renderWholes(wholes,0,d,3,true,selected,toggle);
  slider.max=String(3*d);slider.min='0';slider.step='1';clearLine();updateCount();check.disabled=reset.disabled=false;say(feedback,'Shade exactly '+n+' parts. Each whole is divided into '+d+' equal parts.');
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();build();});
 num.addEventListener('input',()=>{num.removeAttribute('aria-invalid');clear();say(feedback,'Select Start model to load the new numerator.');});
 den.addEventListener('change',()=>{clear();say(feedback,'Select Start model to load the new denominator.');});
 check.addEventListener('click',()=>{
  if(n===null)return;const g=gradeCount(n,d,selected.size);clearLine();say(feedback,g.message,g.status);
  if(g.status==='correct'){shadeOK=true;slider.disabled=lineCheck.disabled=false;slider.value='0';renderLine(line,0,d,3,'A');lineCount.textContent='Point A: at 0';say(lineFeedback,'Move point A to the position representing the same fraction.');}
 });
 slider.addEventListener('input',()=>{
  if(!shadeOK)return;const k=Number(slider.value);renderLine(line,k,d,3,'A');lineCount.textContent='Point A: '+k+' equal intervals from 0';say(lineFeedback,'Check the position of point A.');
 });
 lineCheck.addEventListener('click',()=>{if(!shadeOK)return;const g=gradeLine(n,d,Number(slider.value));say(lineFeedback,g.message,g.status);});
 reset.addEventListener('click',build);build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
