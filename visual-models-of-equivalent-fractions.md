---
layout: skill
title: Visual Models of Equivalent Fractions
skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--visual-models-of-equivalent-fractions
objective: Recognise and represent equivalent fractions by comparing equal portions of the same whole, using fraction bars, grids and number lines.
hero:
  left: 1/2
  right: 3/6
  caption: Different partitions, the same proportion of the whole
video_id: ''
video_title: Recognising equivalent fractions using visual models
video_plan:
- 'Review numerator and denominator: the denominator is the number of equal parts in one whole; the numerator is the number of parts selected.'
- Compare equal-length fraction bars showing one half, two quarters and three sixths. Explain that the portion remains unchanged when each original part is subdivided.
- Use equal-area grids to recognise equivalent fractions, including different shading arrangements.
- Show equivalent fractions on aligned number lines with the same endpoints. Emphasise that the fractions mark the same point.
- Address unequal parts, differently sized wholes, and the misconception that having the same numerator or denominator is enough to make fractions equivalent.
examples:
- heading: Compare equal portions of bars
  prompt: A bar has 1 of its 2 equal parts shaded. Another same-sized bar is divided into 6 equal parts. How many sixths cover the same portion?
  steps:
  - The first bar represents 1/2.
  - Divide each half into three equal pieces. The whole now has 6 equal pieces.
  - The shaded half now has 3 of those pieces. The shaded portion has not changed.
  answer: 1/2 = 3/6
  note: The whole stays the same size; only the partitions change.
- heading: Compare grids
  prompt: A rectangle is divided into 4 equal parts and 3 are shaded. A same-sized rectangle is divided into 8 equal parts. How many parts must be shaded to show the same amount?
  steps:
  - The first grid shows 3/4.
  - Imagine splitting every quarter into two equal pieces.
  - The three shaded quarters become six shaded eighths.
  answer: 3/4 = 6/8
  note: The shaded shapes do not need to look identical, but they must represent the same proportion of the whole.
- heading: Compare positions on number lines
  prompt: The point 2/3 is marked on a number line from 0 to 1. An aligned number line is divided into 9 equal intervals. What fraction in ninths marks the same position?
  steps:
  - There are 3 equal jumps to make one whole in thirds.
  - The first point is 2 of those jumps from 0.
  - Each third can be divided into 3 smaller jumps, so the same point is 6 of the 9 jumps from 0.
  answer: 2/3 = 6/9
  note: Equivalent fractions have the same position on a number line. Count intervals, not tick marks.
- heading: Recognise fractions that are not equivalent
  prompt: A bar shows 2/3 shaded. A same-sized bar shows 2/6 shaded. Are the fractions equivalent?
  steps:
  - In both models, two parts are shaded.
  - A third is larger than a sixth because the whole is divided into fewer equal parts.
  - The shaded two thirds cover more of the whole than the shaded two sixths.
  answer: 'No: 2/3 is greater than 2/6'
  note: Matching numerators alone does not make fractions equivalent.
diagnostic:
- prompt: One half of a bar is shaded. The same-sized bar is divided into 8 equal parts. Which fraction shows the same portion?
  options:
  - text: 1/8
    correct: false
    feedback: One eighth is only one small part, not half the bar.
  - text: 4/8
    correct: true
    feedback: Correct. Four of eight equal parts cover half of the whole.
  - text: 2/8
    correct: false
    feedback: Two eighths cover one quarter of the bar.
  - text: 8/8
    correct: false
    feedback: Eight eighths cover the whole bar, not half.
- prompt: Two equal-sized rectangles show 2/3 shaded and 4/6 shaded. Why are these equivalent?
  options:
  - text: Both numerators are even.
    correct: false
    feedback: Even numerators do not guarantee that fractions are equivalent.
  - text: The second rectangle has more shaded parts, so it is bigger.
    correct: false
    feedback: Its parts are smaller. Compare the proportion, not only the number of shaded parts.
  - text: Both cover exactly the same proportion of the whole.
    correct: true
    feedback: Correct. Each third corresponds to two sixths, so two thirds cover four sixths.
  - text: The numbers in the fractions differ by 2.
    correct: false
    feedback: Adding the same number to numerator and denominator does not generally preserve the fraction.
- prompt: A 12 cm bar has half shaded. An 8 cm bar also has half shaded. Which statement is correct?
  options:
  - text: The fractions are equivalent, but the shaded lengths differ.
    correct: true
    feedback: Correct. Each fraction is 1/2 of its own whole, but the shaded lengths are 6 cm and 4 cm.
  - text: The shaded lengths must be equal.
    correct: false
    feedback: The whole bars are different lengths, so their halves have different lengths.
  - text: The fractions cannot be equivalent.
    correct: false
    feedback: They are both one half, so the fractions are equivalent.
  - text: The longer bar has a greater fraction shaded.
    correct: false
    feedback: Both have the same proportion shaded, regardless of their total lengths.
practice:
- heading: Recognise equivalent visual models
  items:
  - prompt: Model A has 1 of 2 equal parts shaded. Model B has 6 equal parts and the same proportion shaded. How many sixths are shaded in B?
    answer_type: integer
    answer: '3'
    solution: The shaded half corresponds to 3 of the 6 equal parts. 1/2 = 3/6.
    visual:
      models:
      - label: A
        n: 1
        d: 2
        type: bar
      - label: B
        n: 3
        d: 6
        type: bar
  - prompt: Model A shows one third shaded. Model B is divided into ninths. How many ninths must be shaded to match A?
    answer_type: integer
    answer: '3'
    solution: Each third can be subdivided into 3 ninths. The same portion is 3/9.
    visual:
      models:
      - label: A
        n: 1
        d: 3
        type: bar
      - label: B
        n: 0
        d: 9
        type: bar
  - prompt: Grid A has 2 of 4 equal cells shaded. Grid B has 4 of 8 equal cells shaded. Do the models show equivalent fractions?
    answer_type: choice
    answer: 'Yes'
    choices:
    - 'Yes'
    - 'No'
    solution: 'Both grids have half their area shaded: 2/4 = 4/8 = 1/2.'
    visual:
      models:
      - label: A
        n: 2
        d: 4
        type: grid
      - label: B
        n: 4
        d: 8
        type: grid
  - prompt: Model A has 2 of 3 equal parts shaded. Model B has 3 of 6 equal parts shaded. Are these fractions equivalent?
    answer_type: choice
    answer: 'No'
    choices:
    - 'Yes'
    - 'No'
    solution: 2/3 covers more than half the whole, whereas 3/6 covers exactly one half.
    visual:
      models:
      - label: A
        n: 2
        d: 3
        type: bar
      - label: B
        n: 3
        d: 6
        type: bar
- heading: Find the matching fraction
  items:
  - prompt: Model A shows 3/4. Model B is divided into 12 equal parts. How many twelfths must be shaded to match A?
    answer_type: integer
    answer: '9'
    solution: 'Each quarter is equivalent to 3 twelfths. Three quarters cover 9 twelfths: 3/4 = 9/12.'
    visual:
      models:
      - label: A
        n: 3
        d: 4
        type: bar
      - label: B
        n: 0
        d: 12
        type: bar
  - prompt: Grid A has 2/5 shaded. Grid B has 10 equal cells. How many tenths must be shaded to represent the same fraction?
    answer_type: integer
    answer: '4'
    solution: Each fifth corresponds to two tenths. Two fifths are 4/10.
    visual:
      models:
      - label: A
        n: 2
        d: 5
        type: grid
      - label: B
        n: 0
        d: 10
        type: grid
  - prompt: On the first number line, A marks 1/3. On the second line divided into sixths, B is at the same position. What is the numerator of the fraction with denominator 6 at B?
    answer_type: integer
    answer: '2'
    solution: The point B is two of the six equal intervals from 0. 1/3 = 2/6.
    visual:
      models:
      - label: Thirds
        n: 1
        d: 3
        type: line
        point: A
      - label: Sixths
        n: 2
        d: 6
        type: line
        point: B
  - prompt: On the first number line, A marks 3/4. On the second line divided into eighths, B is at the same point. How many eighths is B from 0?
    answer_type: integer
    answer: '6'
    solution: B is six of the eight equal intervals from 0. 3/4 = 6/8.
    visual:
      models:
      - label: Quarters
        n: 3
        d: 4
        type: line
        point: A
      - label: Eighths
        n: 6
        d: 8
        type: line
        point: B
- heading: Explain and reason about visual models
  items:
  - prompt: Six of eight equal parts are shaded in Model A. Which fraction would shade the same proportion of a whole?
    answer_type: choice
    answer: 3/4
    choices:
    - 2/4
    - 3/4
    - 4/6
    - 5/8
    solution: Pair the eighths to make quarters. Six shaded eighths form three quarters.
    visual:
      models:
      - label: A
        n: 6
        d: 8
        type: bar
      - label: Quarters
        n: 0
        d: 4
        type: bar
  - prompt: Model A shows 3 of 6 equal parts shaded. Model B shows 5 of 10 equal parts shaded. Write both fractions exactly as pictured, and decide whether they are equivalent.
    answer_type: multi_part
    parts:
    - label: Numerator of A
      answer_type: integer
      answer: '3'
    - label: Denominator of A
      answer_type: integer
      answer: '6'
    - label: Numerator of B
      answer_type: integer
      answer: '5'
    - label: Denominator of B
      answer_type: integer
      answer: '10'
    - label: Are they equivalent?
      answer_type: choice
      choices:
      - 'Yes'
      - 'No'
      answer: 'Yes'
    solution: A shows 3/6 and B shows 5/10. They both cover half of their whole, so the fractions are equivalent.
    visual:
      models:
      - label: A
        n: 3
        d: 6
        type: bar
      - label: B
        n: 5
        d: 10
        type: bar
  - prompt: A 12 cm bar and an 8 cm bar are each divided into two equal parts, with one part shaded. Which statement is true?
    answer_type: choice
    answer: Both show 1/2, but the shaded lengths differ.
    choices:
    - Both show 1/2, and both shaded lengths are equal.
    - Both show 1/2, but the shaded lengths differ.
    - The longer bar shows a greater fraction.
    - The shorter bar shows a greater fraction.
    solution: The bars both show 1/2. Their shaded lengths are 6 cm and 4 cm because the wholes are different sizes.
    visual:
      models:
      - label: 12 cm
        n: 1
        d: 2
        type: bar
      - label: 8 cm
        n: 1
        d: 2
        type: bar
        width: 66.66666666666667
  - prompt: Model A shows 2/3. Model B is divided into 8 equal parts. Can a whole number of eighths shade exactly the same proportion?
    answer_type: choice
    answer: No whole number of eighths works
    choices:
    - Yes, 4/8
    - Yes, 5/8
    - Yes, 6/8
    - No whole number of eighths works
    solution: 5/8 is less than 2/3 and 6/8 is more than 2/3. 2/3 lies between them, so no whole number of eighths represents exactly the same fraction.
    visual:
      models:
      - label: A
        n: 2
        d: 3
        type: bar
      - label: 5/8
        n: 5
        d: 8
        type: bar
      - label: 6/8
        n: 6
        d: 8
        type: bar
challenge:
  prompt: Mia shades some of the 12 equal parts in a bar. Her shaded fraction is strictly between 1/3 and 2/3. She can also show exactly the same fraction using a bar divided into 4 equal parts and a bar divided into 6 equal parts. Find the number of parts she shades in each of the three bars.
  answer_type: multi_part
  parts:
  - label: Parts shaded out of 12
    answer_type: integer
    answer: '6'
  - label: Parts shaded out of 4
    answer_type: integer
    answer: '2'
  - label: Parts shaded out of 6
    answer_type: integer
    answer: '3'
  solution: |-
    1/3 = 4/12 and 2/3 = 8/12. Strictly between them, Mia could shade 5, 6 or 7 twelfths.
    Each quarter covers 3 twelfths, so the only one of these choices that can also be represented in quarters is 6/12 = 2/4.
    Each sixth covers 2 twelfths, so 6/12 = 3/6.
    The three bars therefore show 6/12 = 2/4 = 3/6 = 1/2.
  visual:
    models:
    - label: Twelfths
      n: 0
      d: 12
      type: bar
    - label: Quarters
      n: 0
      d: 4
      type: bar
    - label: Sixths
      n: 0
      d: 6
      type: bar
related:
- kind: Next skill
  title: Generating Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--generating-equivalent-fractions
  description: Use the numerical rule for scaling numerator and denominator by the same factor.
- kind: Related skill
  title: Using Ratio Tables and Bar Models
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--equivalent-ratios--using-ratio-tables-and-bar-models
  description: Represent equivalent ratios with aligned visual models.
- kind: Related skill
  title: Representing Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--representing-improper-fractions
  description: Represent fractions that are equal to or greater than one whole.
---
<style>
.ef-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ef-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.ef-fraction{display:inline-grid;vertical-align:middle;text-align:center;line-height:1.15;font-weight:750;min-width:1.35em;margin:0 .08em}
.ef-fraction span:first-child{border-bottom:1.6px solid currentColor;padding:0 .15em .1em}
.ef-fraction span:last-child{padding:.1em .15em 0}
.ef-pair{display:grid;gap:12px;margin:12px 0}
.ef-row{min-width:0;max-width:100%;display:grid;grid-template-columns:minmax(44px,76px) minmax(0,1fr);align-items:center;column-gap:8px}
.ef-row-label{font-weight:750;color:#23445e;font-size:.88rem;overflow-wrap:anywhere}
.ef-cells{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));grid-template-rows:repeat(var(--rows),minmax(0,1fr));width:var(--width,100%);height:var(--height,48px);box-sizing:border-box;border:2px solid #244b62;border-radius:6px;overflow:hidden;background:white;gap:0}
.ef-cell{display:flex;align-items:center;justify-content:center;border:0;border-right:1px solid #708e9f;border-bottom:1px solid #708e9f;background:#f5f8fa;color:#1c4f58;box-sizing:border-box;min-width:0;min-height:0;border-radius:0;font:inherit;margin:0;padding:0}
.ef-cell.ef-last-col{border-right:0}.ef-cell.ef-last-row{border-bottom:0}
.ef-cell.ef-shaded{background:#137f78;color:white}
.ef-cell.ef-shaded::after{content:'✓';font-size:.82rem;font-weight:800}
.ef-cells.ef-exact .ef-cell.ef-shaded::after{content:''}
button.ef-cell{cursor:pointer;touch-action:manipulation}
button.ef-cell:focus-visible{outline:3px solid #183d57;outline-offset:-3px;z-index:2}
button.ef-cell:hover{box-shadow:inset 0 0 0 2px #e4a634}
.ef-legend{display:flex;flex-wrap:wrap;gap:12px;margin:.7rem 0;font-size:.82rem;color:#526877;align-items:center}
.ef-swatch{display:inline-block;width:15px;height:15px;border:1px solid #708e9f;border-radius:3px;vertical-align:middle;background:white;margin-right:4px}
.ef-swatch.ef-shaded{background:#137f78}
.ef-line{position:relative;height:70px;min-width:0;margin:6px 11px 0}
.ef-track{position:absolute;inset:28px 0 auto;height:2px;background:#244b62}
.ef-tick{position:absolute;width:1.5px;height:12px;background:#244b62;top:23px;transform:translateX(-50%)}
.ef-mark-point{position:absolute;top:21px;transform:translateX(-50%);width:16px;height:16px;border:2px solid white;box-shadow:0 0 0 1px #086b63;background:#137f78;border-radius:50%;z-index:2}
.ef-point-label,.ef-end-label{position:absolute;color:#23445e;transform:translateX(-50%);font-weight:750;font-size:.85rem}
.ef-point-label{top:0;color:#075d55}.ef-end-label{top:43px}
.ef-explorer{max-width:760px;margin:1rem auto;padding:14px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.ef-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:.7rem 0}
.ef-field{flex:1;min-width:104px}
.ef-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.ef-explorer select{font:inherit;width:100%;padding:10px 7px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.ef-button,.ef-reset{border:1px solid #087c73;background:#087c73;color:white;border-radius:8px;padding:10px 14px;min-height:43px;font-weight:750;font-size:.9rem;cursor:pointer}
.ef-reset{background:white;color:#23445e;border-color:#a8c6cc}
.ef-button:hover{background:#086960}.ef-reset:hover{background:#dceeea}
.ef-button:focus-visible,.ef-reset:focus-visible,.ef-explorer select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.ef-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.ef-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.ef-feedback[data-outcome="correct"]{color:#075d55}.ef-feedback[data-outcome="retry"]{color:#855617}
.ef-equation{font-size:1.15rem;font-weight:750;color:#075d55;margin:.6rem 0}
.ef-question-model{padding:8px;border:1px solid #d5e3e8;border-radius:9px;background:#f7fafb;margin:8px 0 12px}
.ef-question-model .ef-row{grid-template-columns:minmax(36px,66px) minmax(0,1fr)}
.ef-question-model .ef-cells{height:var(--height,40px)}
.ef-row .ef-line{margin-left:11px;margin-right:11px}
@media(max-width:420px){.ef-explorer{padding:10px}.ef-row{grid-template-columns:45px minmax(0,1fr);gap:5px}.ef-question-model .ef-row{grid-template-columns:40px minmax(0,1fr)}.ef-row-label{font-size:.78rem}.ef-cell.ef-shaded::after{font-size:.7rem}}
</style>

<div class="knowledge-text">
<h3>What makes fractions equivalent?</h3>
<p>A fraction describes a part of a whole. The <strong>denominator</strong> tells us how many equal parts the whole is divided into. The <strong>numerator</strong> tells us how many of those parts are selected.</p>
<div class="ef-model"><p>Equivalent fractions represent exactly the same proportion, even when the wholes are divided into different numbers of equal parts.</p><div class="ef-pair"><div class="ef-row"><span class="ef-row-label">1/2</span><div class="ef-cells ef-exact" style="--cols:2;--rows:1;--width:100.00000000%;--height:48px" role="img" aria-label="1 of 2 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div><div class="ef-row"><span class="ef-row-label">2/4</span><div class="ef-cells ef-exact" style="--cols:4;--rows:1;--width:100.00000000%;--height:48px" role="img" aria-label="2 of 4 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div><div class="ef-row"><span class="ef-row-label">3/6</span><div class="ef-cells ef-exact" style="--cols:6;--rows:1;--width:100.00000000%;--height:48px" role="img" aria-label="3 of 6 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div><div class="ef-row"><span class="ef-row-label">4/8</span><div class="ef-cells ef-exact" style="--cols:8;--rows:1;--width:100.00000000%;--height:48px" role="img" aria-label="4 of 8 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div></div><div class="ef-legend"><span><i class="ef-swatch ef-shaded"></i>Shaded part</span><span><i class="ef-swatch"></i>Unshaded part</span></div><p class="ef-equation"><span class="ef-fraction" aria-label="1 over 2"><span>1</span><span>2</span></span> = <span class="ef-fraction" aria-label="2 over 4"><span>2</span><span>4</span></span> = <span class="ef-fraction" aria-label="3 over 6"><span>3</span><span>6</span></span> = <span class="ef-fraction" aria-label="4 over 8"><span>4</span><span>8</span></span></p><p>Each bar is the same length. The boundary between shaded and unshaded parts stays at the same position.</p></div>
<h3>Subdivide equal parts without changing the proportion</h3>
<div class="ef-model"><p>Start with two thirds shaded. Split every third into two equal pieces to create sixths. The two shaded thirds become four shaded sixths.</p><div class="ef-pair"><div class="ef-row"><span class="ef-row-label">2/3</span><div class="ef-cells ef-exact" style="--cols:3;--rows:1;--width:100.00000000%;--height:48px" role="img" aria-label="2 of 3 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div><div class="ef-row"><span class="ef-row-label">4/6</span><div class="ef-cells ef-exact" style="--cols:6;--rows:1;--width:100.00000000%;--height:48px" role="img" aria-label="4 of 6 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div></div><p class="ef-equation"><span class="ef-fraction" aria-label="2 over 3"><span>2</span><span>3</span></span> = <span class="ef-fraction" aria-label="4 over 6"><span>4</span><span>6</span></span></p><p>The number of parts changes, but the proportion of the whole that is shaded does not.</p></div>
<h3>Compare grids and number lines</h3>
<div class="ef-model"><p><strong>Equal-sized rectangles:</strong> both have three quarters of their area shaded.</p><div class="ef-pair"><div class="ef-row"><span class="ef-row-label">3/4</span><div class="ef-cells ef-exact" style="--cols:2;--rows:2;--width:100.00000000%;--height:96px" role="img" aria-label="3 of 4 equal parts shaded"><span class="ef-cell ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div><div class="ef-row"><span class="ef-row-label">6/8</span><div class="ef-cells ef-exact" style="--cols:4;--rows:2;--width:100.00000000%;--height:96px" role="img" aria-label="6 of 8 equal parts shaded"><span class="ef-cell ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-row" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div></div><p class="ef-note">The grids have equal areas. Each is partitioned into equal cells; compare the portion of the entire rectangle, rather than the number of cells alone.</p></div>
<div class="ef-model"><p><strong>Number lines:</strong> equivalent fractions mark the same point between 0 and 1.</p><div class="ef-pair"><div class="ef-row"><span class="ef-row-label">Thirds</span><div class="ef-line" role="img" aria-label="Number line from zero to one, divided into 3 equal intervals. Point A is 2 intervals from zero."><div class="ef-track"></div><span class="ef-tick" style="left:0.00000000%" aria-hidden="true"></span><span class="ef-tick" style="left:33.33333333%" aria-hidden="true"></span><span class="ef-tick" style="left:66.66666667%" aria-hidden="true"></span><span class="ef-tick" style="left:100.00000000%" aria-hidden="true"></span><span class="ef-mark-point" style="left:66.66666667%" aria-hidden="true"></span><span class="ef-point-label" style="left:66.66666667%" aria-hidden="true">A</span><span class="ef-end-label" style="left:0.00000000%" aria-hidden="true">0</span><span class="ef-end-label" style="left:100.00000000%" aria-hidden="true">1</span></div></div><div class="ef-row"><span class="ef-row-label">Sixths</span><div class="ef-line" role="img" aria-label="Number line from zero to one, divided into 6 equal intervals. Point B is 4 intervals from zero."><div class="ef-track"></div><span class="ef-tick" style="left:0.00000000%" aria-hidden="true"></span><span class="ef-tick" style="left:16.66666667%" aria-hidden="true"></span><span class="ef-tick" style="left:33.33333333%" aria-hidden="true"></span><span class="ef-tick" style="left:50.00000000%" aria-hidden="true"></span><span class="ef-tick" style="left:66.66666667%" aria-hidden="true"></span><span class="ef-tick" style="left:83.33333333%" aria-hidden="true"></span><span class="ef-tick" style="left:100.00000000%" aria-hidden="true"></span><span class="ef-mark-point" style="left:66.66666667%" aria-hidden="true"></span><span class="ef-point-label" style="left:66.66666667%" aria-hidden="true">B</span><span class="ef-end-label" style="left:0.00000000%" aria-hidden="true">0</span><span class="ef-end-label" style="left:100.00000000%" aria-hidden="true">1</span></div></div><div class="ef-row"><span class="ef-row-label">Ninths</span><div class="ef-line" role="img" aria-label="Number line from zero to one, divided into 9 equal intervals. Point C is 6 intervals from zero."><div class="ef-track"></div><span class="ef-tick" style="left:0.00000000%" aria-hidden="true"></span><span class="ef-tick" style="left:11.11111111%" aria-hidden="true"></span><span class="ef-tick" style="left:22.22222222%" aria-hidden="true"></span><span class="ef-tick" style="left:33.33333333%" aria-hidden="true"></span><span class="ef-tick" style="left:44.44444444%" aria-hidden="true"></span><span class="ef-tick" style="left:55.55555556%" aria-hidden="true"></span><span class="ef-tick" style="left:66.66666667%" aria-hidden="true"></span><span class="ef-tick" style="left:77.77777778%" aria-hidden="true"></span><span class="ef-tick" style="left:88.88888889%" aria-hidden="true"></span><span class="ef-tick" style="left:100.00000000%" aria-hidden="true"></span><span class="ef-mark-point" style="left:66.66666667%" aria-hidden="true"></span><span class="ef-point-label" style="left:66.66666667%" aria-hidden="true">C</span><span class="ef-end-label" style="left:0.00000000%" aria-hidden="true">0</span><span class="ef-end-label" style="left:100.00000000%" aria-hidden="true">1</span></div></div></div><p class="ef-equation">A = B = C: <span class="ef-fraction" aria-label="2 over 3"><span>2</span><span>3</span></span> = <span class="ef-fraction" aria-label="4 over 6"><span>4</span><span>6</span></span> = <span class="ef-fraction" aria-label="6 over 9"><span>6</span><span>9</span></span></p><p class="ef-note">Count the equal intervals from 0 to the marked point, not the tick marks themselves.</p></div>
<h3>Shade an equivalent fraction</h3>
<p>Choose a starting fraction, a different number of equal parts for the second whole, and a bar or grid model. Click parts of the second whole to shade exactly the same proportion. You can click shaded parts again to remove shading.</p>
<div id="ef-explorer" class="ef-explorer">
<div class="ef-controls"><div class="ef-field"><label for="ef-target">Starting fraction</label><select id="ef-target"><option value="1/2" selected>1/2</option><option value="1/3">1/3</option><option value="2/3">2/3</option><option value="1/4">1/4</option><option value="3/4">3/4</option><option value="2/5">2/5</option><option value="3/5">3/5</option><option value="4/5">4/5</option></select></div><div class="ef-field"><label for="ef-denom">Parts in second whole</label><select id="ef-denom"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6" selected>6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></div><div class="ef-field"><label for="ef-mode">Model</label><select id="ef-mode"><option value="bar">Fraction bar</option><option value="grid">Fraction grid</option></select></div></div>
<div class="ef-screen"><div class="ef-pair"><div class="ef-row"><span id="ef-ref-label" class="ef-row-label">1/2</span><div id="ef-ref"></div></div><div class="ef-row"><span id="ef-candidate-label" class="ef-row-label">0/6</span><div id="ef-candidate"></div></div></div>
<p id="ef-count" class="ef-note" aria-live="polite"></p><div class="ef-controls"><button id="ef-check" class="ef-button" type="button">Check equivalence</button><button id="ef-reset" class="ef-reset" type="button">Clear shading</button></div><p id="ef-feedback" class="ef-feedback" role="status" aria-live="polite">Shade the same proportion.</p></div><p class="ef-note">Try shading 3/4 in eighths, 2/5 in tenths and 2/3 in eighths. Sometimes a selected partition cannot represent the fraction exactly.</p>
<noscript><p class="ef-note">The interactive shading activity requires JavaScript. Use the static examples and draw your own bars instead.</p></noscript></div>
<h3>What if the wholes are different sizes?</h3>
<div class="ef-model"><p>Both bars have one half shaded, but the first bar represents 12 cm and the second represents 8 cm.</p><div class="ef-pair"><div class="ef-row"><span class="ef-row-label">12 cm</span><div class="ef-cells ef-exact" style="--cols:2;--rows:1;--width:100.00000000%;--height:48px" role="img" aria-label="1 of 2 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div><div class="ef-row"><span class="ef-row-label">8 cm</span><div class="ef-cells ef-exact" style="--cols:2;--rows:1;--width:66.66666667%;--height:48px" role="img" aria-label="1 of 2 equal parts shaded"><span class="ef-cell ef-last-row ef-shaded" aria-hidden="true"></span><span class="ef-cell ef-last-col ef-last-row" aria-hidden="true"></span></div></div></div><p>The fractions are equivalent because both describe half of their own whole. But the shaded lengths are different: 6 cm and 4 cm. Equal fractions do not always mean equal actual quantities if the wholes are different sizes.</p></div>
<div class="warning"><strong>Common mistake:</strong> assuming two fractions are equivalent because they have the same numerator, or counting parts which are not equal in size. Check that every part within a whole is equal, and compare the proportion of the whole.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>A fraction represents a portion of a whole partitioned into equal parts. The numerator counts selected parts; the denominator counts equal parts in the whole.</p></div>
</div>
<script>
(function(){
'use strict';
function equal(a,b,c,d){return Number.isInteger(a)&&Number.isInteger(b)&&Number.isInteger(c)&&Number.isInteger(d)&&b>0&&d>0&&a>=0&&a<=b&&c>=0&&c<=d&&a*d===c*b;}
function dimensions(d,mode){
 if(!Number.isInteger(d)||d<1||d>24)throw Error('Invalid partition.');
 if(mode==='grid'){for(let r=2;r<=Math.sqrt(d);r++)if(d%r===0)return {rows:r,cols:d/r};}
 return {rows:1,cols:d};
}
function grade(n,d,k,m){
 if(m===d)return {status:'same',message:'Choose a different number of equal parts so the two fractions are written differently.'};
 if(equal(n,d,k,m))return {status:'correct',message:n+'/'+d+' = '+k+'/'+m+'. The same proportion of each whole is shaded.'};
 if((n*m)%d!==0)return {status:'impossible',message:'No whole number of these parts can shade exactly the same proportion. Try a different partition.'};
 return k*d<n*m?{status:'retry',message:'Too little is shaded. Shade more parts and compare the two wholes.'}:{status:'retry',message:'Too much is shaded. Unshade some parts and compare again.'};
}
if(typeof module==='object'&&module.exports)module.exports={equal,dimensions,grade};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function cells(container,m,selected,mode,interactive,toggle,width=100){
 const {rows,cols}=dimensions(m,mode);
 container.replaceChildren();container.className='ef-cells'+(interactive?'':' ef-exact');
 container.style.setProperty('--cols',String(cols));container.style.setProperty('--rows',String(rows));container.style.setProperty('--width',width+'%');container.style.setProperty('--height',mode==='grid'?'96px':'48px');
 if(interactive){container.setAttribute('role','group');container.setAttribute('aria-label','Select parts to shade');}
 else{container.setAttribute('role','img');container.setAttribute('aria-label',selected.size+' of '+m+' equal parts shaded');}
 for(let i=0;i<m;i++){
  const c=el(interactive?'button':'span','ef-cell'+((i+1)%cols===0?' ef-last-col':'')+(i>=m-cols?' ef-last-row':'')+(selected.has(i)?' ef-shaded':''));
  if(interactive){c.type='button';c.setAttribute('aria-label','Part '+(i+1)+' of '+m);c.setAttribute('aria-pressed',String(selected.has(i)));c.addEventListener('click',()=>toggle(i,c));}
  else c.setAttribute('aria-hidden','true');
  container.append(c);
 }
}
function line(container,d,n,point){
 container.className='ef-line';container.setAttribute('role','img');container.setAttribute('aria-label','Number line from zero to one, divided into '+d+' equal intervals. Point '+point+' is '+n+' intervals from zero.');
 container.append(el('div','ef-track'));
 function place(cls,x,txt){const e=el('span',cls,txt);e.style.left=(100*x/d)+'%';e.setAttribute('aria-hidden','true');container.append(e);}
 for(let i=0;i<=d;i++)place('ef-tick',i);
 place('ef-mark-point',n);place('ef-point-label',n,point);place('ef-end-label',0,'0');place('ef-end-label',d,'1');
}
function staticVisuals(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  if(card.querySelector('.ef-question-model'))continue;
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  if(!spec.visual||!Array.isArray(spec.visual.models))continue;
  const root=el('div','ef-question-model'),pair=el('div','ef-pair');
  for(const model of spec.visual.models){
   const row=el('div','ef-row'),label=el('span','ef-row-label',model.label),view=el('div');
   if(model.type==='line')line(view,model.d,model.n,model.point||model.label);
   else cells(view,model.d,new Set(Array.from({length:model.n},(_,i)=>i)),model.type||'bar',false,null,model.width||100);
   row.append(label,view);pair.append(row);
  }
  root.append(pair);
  const form=card.querySelector('form');if(form)form.before(root);else card.append(root);
 }
}
function setup(){
 staticVisuals();
 const root=document.getElementById('ef-explorer');if(!root||root.dataset.ready==='true')return;
 const get=id=>root.querySelector('#ef-'+id);
 const target=get('target'),denom=get('denom'),mode=get('mode'),ref=get('ref'),candidate=get('candidate'),refLabel=get('ref-label'),candidateLabel=get('candidate-label'),count=get('count'),check=get('check'),reset=get('reset'),feedback=get('feedback');
 if([target,denom,mode,ref,candidate,refLabel,candidateLabel,count,check,reset,feedback].some(x=>!x))return;
 root.dataset.ready='true';let selected=new Set();
 const values=()=>{const [n,d]=target.value.split('/').map(Number);return {n,d,m:Number(denom.value),mode:mode.value};};
 function say(text,status=''){feedback.textContent=text;feedback.dataset.outcome=status;}
 function updateCount(){const {m}=values();count.textContent=selected.size+' of '+m+' equal parts shaded';candidateLabel.textContent=selected.size+'/'+m;}
 function toggle(i,button){
  if(selected.has(i))selected.delete(i);else selected.add(i);
  button.setAttribute('aria-pressed',String(selected.has(i)));button.classList.toggle('ef-shaded',selected.has(i));
  updateCount();say('Compare the shaded proportions, then check your model.');
 }
 function draw(){
  const v=values();refLabel.textContent=v.n+'/'+v.d;
  cells(ref,v.d,new Set(Array.from({length:v.n},(_,i)=>i)),v.mode,false);
  cells(candidate,v.m,selected,v.mode,true,toggle);updateCount();say('Shade parts of the second whole to match the first.');
 }
 function start(){selected=new Set();draw();}
 target.addEventListener('change',start);denom.addEventListener('change',start);mode.addEventListener('change',draw);reset.addEventListener('click',start);
 check.addEventListener('click',()=>{const v=values(),g=grade(v.n,v.d,selected.size,v.m);say(g.message,g.status==='correct'?'correct':'retry');});
 start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
