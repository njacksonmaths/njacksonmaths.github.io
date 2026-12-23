---
layout: skill
title: Converting Improper Fractions to Mixed Numbers
skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-improper-fractions-to-mixed-numbers
objective: Convert an improper fraction into a mixed number by dividing the numerator by the denominator, using the quotient for the whole-number part and the remainder for the fractional part.
hero:
  left: 17/5
  right: 3 2/5
  caption: Three complete wholes and two fifths remain
video_id: ''
video_title: Converting improper fractions to mixed numbers
video_plan:
- Retrieve improper fraction models, counting equal parts across more than one whole. Connect complete groups and remaining pieces to a mixed number.
- Model 17/5 using three fully shaded bars plus two fifths of another. Show 17 ÷ 5 = 3 remainder 2.
- 'Teach the division method: quotient becomes the whole-number part, remainder becomes the numerator, original denominator is retained initially.'
- Model an example where the remaining fraction can be simplified, and an example with zero remainder that is exactly a whole number.
- 'Use the inverse check: whole-number part × original denominator + original remainder equals the original numerator. Check misconceptions involving reversing numerator and denominator or changing the denominator.'
examples:
- heading: Use division to convert an improper fraction
  prompt: Convert 17/5 to a mixed number.
  steps:
  - 'Divide the numerator by the denominator: 17 ÷ 5 = 3 remainder 2.'
  - The quotient 3 is the whole-number part.
  - The remainder 2 is the numerator of the fractional part. Keep the denominator 5.
  answer: 17/5 = 3 2/5
  note: 'Check: 3 × 5 + 2 = 17.'
- heading: Convert and simplify the fractional part
  prompt: Convert 22/6 to a mixed number with its fractional part in lowest terms.
  steps:
  - 22 ÷ 6 = 3 remainder 4.
  - 'Write the quotient and the remainder over the original denominator: 3 4/6.'
  - 'Simplify the fractional part: 4/6 = 2/3.'
  answer: 22/6 = 3 2/3
  note: The whole-number part stays 3 when the fractional part is simplified.
- heading: Recognise a zero remainder
  prompt: Convert 24/8 to a whole or mixed number.
  steps:
  - 24 ÷ 8 = 3 remainder 0.
  - There are three complete wholes and no extra eighths.
  - There is no need for a fractional part.
  answer: 24/8 = 3
  note: When the remainder is zero, write just the whole number.
- heading: Convert a larger improper fraction
  prompt: Convert 43/7 to a mixed number.
  steps:
  - 43 ÷ 7 = 6 remainder 1 because 6 × 7 = 42.
  - The whole-number part is 6.
  - The fractional remainder is 1/7.
  answer: 43/7 = 6 1/7
  note: The numerator may be much larger than the denominator. The method is unchanged.
diagnostic:
- prompt: What is 14/5 written as a mixed number?
  options:
  - text: 2 4/14
    correct: false
    feedback: Use the original denominator 5, not the numerator 14.
  - text: 2 4/5
    correct: true
    feedback: Correct. 14 ÷ 5 = 2 remainder 4.
  - text: 4 2/5
    correct: false
    feedback: The quotient is 2 and the remainder is 4, not the other way round.
  - text: 3 1/5
    correct: false
    feedback: Three complete wholes need 15 fifths, which is more than 14.
- prompt: 20 ÷ 6 = 3 remainder 2. Which mixed number represents 20/6 in simplest form?
  options:
  - text: 2 3/6
    correct: false
    feedback: The quotient, not the remainder, becomes the whole-number part.
  - text: 3 2/20
    correct: false
    feedback: The original denominator is 6, not 20.
  - text: 3 1/3
    correct: true
    feedback: Correct. 20/6 = 3 2/6 = 3 1/3.
  - text: 3 2/6
    correct: false
    feedback: This has the correct value, but the fractional part is not in lowest terms.
- prompt: What should 30/10 be written as?
  options:
  - text: '3'
    correct: true
    feedback: Correct. 30 ÷ 10 = 3 with no remainder.
  - text: 3 1/10
    correct: false
    feedback: There is no extra tenth because the remainder is zero.
  - text: 2 10/10
    correct: false
    feedback: The fractional part of a mixed number must be less than one whole.
  - text: 10 3/30
    correct: false
    feedback: The division result is 3, not 10.
practice:
- heading: Convert using quotient and remainder
  items:
  - prompt: Convert 7/3 to a mixed number.
    answer_type: fraction
    answer: 2 1/3
    required_form: mixed_number
    solution: 7 ÷ 3 = 2 remainder 1. Therefore 7/3 = 2 1/3.
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Convert 11/4 to a mixed number.
    answer_type: fraction
    answer: 2 3/4
    required_form: mixed_number
    solution: 11 ÷ 4 = 2 remainder 3. Therefore 11/4 = 2 3/4.
    input_hint: Enter the whole number and simplified fractional part.
    misconceptions:
    - answer: 3 2/4
      feedback: The quotient and remainder are reversed. The quotient is 2 and the remainder is 3.
  - prompt: Convert 19/5 to a mixed number.
    answer_type: fraction
    answer: 3 4/5
    required_form: mixed_number
    solution: 19 ÷ 5 = 3 remainder 4. Therefore 19/5 = 3 4/5.
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Convert 23/6 to a mixed number.
    answer_type: fraction
    answer: 3 5/6
    required_form: mixed_number
    solution: 23 ÷ 6 = 3 remainder 5. Therefore 23/6 = 3 5/6.
    input_hint: Enter the whole number and simplified fractional part.
- heading: Convert and simplify if needed
  items:
  - prompt: Convert 29/8 to a mixed number in simplest form.
    answer_type: fraction
    answer: 3 5/8
    required_form: mixed_number
    solution: 29 ÷ 8 = 3 remainder 5. 29/8 = 3 5/8.
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Convert 47/9 to a mixed number in simplest form.
    answer_type: fraction
    answer: 5 2/9
    required_form: mixed_number
    solution: 47 ÷ 9 = 5 remainder 2. 47/9 = 5 2/9.
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Convert 54/12 to a mixed number in simplest form.
    answer_type: fraction
    answer: 4 1/2
    required_form: mixed_number
    solution: 54 ÷ 12 = 4 remainder 6. 54/12 = 4 6/12 = 4 1/2.
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: 'Convert 36/9 to a whole number. '
    answer_type: integer
    answer: '4'
    solution: 36 ÷ 9 = 4 remainder 0. Therefore 36/9 = 4.
- heading: Solve more demanding conversion problems
  items:
  - prompt: Convert 76/15 to a mixed number in simplest form.
    answer_type: fraction
    answer: 5 1/15
    required_form: mixed_number
    solution: 76 ÷ 15 = 5 remainder 1, so 76/15 = 5 1/15.
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Convert 86/12 to a mixed number in simplest form.
    answer_type: fraction
    answer: 7 1/6
    required_form: mixed_number
    solution: 86 ÷ 12 = 7 remainder 2. 86/12 = 7 2/12 = 7 1/6.
    input_hint: Enter the whole number and simplified fractional part.
  - prompt: Convert 91/13 to a whole number.
    answer_type: integer
    answer: '7'
    solution: 91 ÷ 13 = 7 remainder 0. Therefore 91/13 = 7.
  - prompt: A ribbon measures 25/6 metres. Express its length as a mixed number of metres in simplest form.
    answer_type: fraction
    answer: 4 1/6
    required_form: mixed_number
    solution: 25 ÷ 6 = 4 remainder 1, so the length is 4 1/6 metres.
    input_hint: Enter the whole number and simplified fractional part.
challenge:
  prompt: An improper fraction has a denominator of 12 and a whole-number numerator from 40 to 80 inclusive. When converted to a mixed number in simplest form, its fractional part is 3/4. Find every possible numerator. Then convert the fractions with the smallest and largest possible numerators to mixed numbers in simplest form.
  answer_type: multi_part
  parts:
  - label: All possible numerators
    answer_type: solution_set
    answer:
    - 45
    - 57
    - 69
    input_hint: Separate your numbers with commas.
  - label: Mixed number for the smallest numerator
    answer_type: fraction
    answer: 3 3/4
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  - label: Mixed number for the largest numerator
    answer_type: fraction
    answer: 5 3/4
    required_form: mixed_number
    input_hint: Enter the whole number and simplified fractional part.
  solution: |-
    The fractional part 3/4 is equivalent to 9/12. Therefore the remainder when the numerator is divided by 12 must be 9.
    The numerators with remainder 9 in the allowed range are 45, 57 and 69.
    45 ÷ 12 = 3 remainder 9, so 45/12 = 3 9/12 = 3 3/4.
    69 ÷ 12 = 5 remainder 9, so 69/12 = 5 9/12 = 5 3/4.
related:
- kind: Prerequisite
  title: Representing Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--representing-improper-fractions
  description: Count complete wholes and remaining equal parts across multiple bars.
- kind: Prerequisite
  title: Short and Long Division
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--short-and-long-division
  description: Find quotients and remainders using division.
- kind: Related skill
  title: Simplifying to Lowest Terms
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--simplifying-to-lowest-terms
  description: Reduce the fractional remainder to lowest terms.
- kind: Next skill
  title: Converting Mixed Numbers to Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-mixed-numbers-to-improper-fractions
  description: Reverse the process to express mixed numbers as improper fractions.
- kind: Related skill
  title: Ordering Mixed Fractions and Decimals
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-mixed-fractions-and-decimals
  description: Compare values represented in mixed-number and decimal form.
- kind: Related skill
  title: Finding the Median of Raw Data
  skill_id: skill-statistics--averages-and-spread--mean-median-mode-and-range--finding-the-median-of-raw-data
  description: Express fractional median values in a useful form.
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
.mx-division{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin:12px 0;padding:12px 8px;background:white;border:1px solid #d9e4e8;border-radius:10px;font-size:1.1rem;font-weight:750;color:#23445e}
.mx-divider-label{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;padding:5px 8px;min-width:48px;color:#075d55;background:#e5f2ee;border-radius:7px;line-height:1.2}.mx-divider-label small{color:#526877;font-weight:650;font-size:.75rem}
.mx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:10px;margin:.7rem 0}
.mx-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}.mx-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.mx-explorer{max-width:760px;margin:1rem auto;padding:14px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.mx-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:.7rem 0}
.mx-field{flex:1;min-width:96px}
.mx-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.mx-explorer input,.mx-answer-field{font:inherit;width:100%;padding:10px 7px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box;min-width:0}
.mx-answer-field{text-align:center;font-size:1.12rem;font-weight:750;width:72px;max-width:100%}
.mx-explorer input:disabled{background:#eef2f3;color:#667781}
.mx-button,.mx-reset{border:1px solid #087c73;background:#087c73;color:white;border-radius:8px;padding:10px 14px;min-height:43px;font-weight:750;font-size:.9rem;cursor:pointer}
.mx-reset{background:white;color:#23445e;border-color:#a8c6cc}.mx-button:not(:disabled):hover{background:#086960}.mx-reset:not(:disabled):hover{background:#dceeea}
.mx-button:disabled,.mx-reset:disabled{opacity:.55;cursor:not-allowed}
.mx-button:focus-visible,.mx-reset:focus-visible,.mx-explorer input:focus-visible,.mx-answer-field:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.mx-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.mx-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.mx-feedback[data-outcome="correct"]{color:#075d55}.mx-feedback[data-outcome="retry"],.mx-feedback[data-outcome="error"]{color:#855617}
.mx-step{border-top:1px solid #d9e4e8;padding-top:10px;margin-top:10px}
.mx-title{color:#23445e;font-weight:750;font-size:.96rem;margin:.5rem 0}
.mx-mixed-entry{display:grid;grid-template-columns:minmax(62px,82px) minmax(74px,96px);gap:9px;align-items:center;max-width:100%;margin:7px 0}
.mx-mixed-entry .mx-entry-whole{display:flex;flex-direction:column;align-items:center;gap:5px}
.mx-mixed-entry .mx-entry-frac{display:grid;grid-template-rows:auto 2px auto;gap:5px;align-items:center;justify-items:center}
.mx-mixed-entry label,.mx-entry-label{color:#526877;font-size:.74rem;font-weight:700;text-align:center;margin:0!important}
.mx-entry-rule{width:100%;height:2px;background:#23445e}
.mx-entry-num,.mx-entry-den{display:flex;flex-direction:column;align-items:center;gap:4px}
.mx-enhanced>.input-wrap,.mx-enhanced>.math-keys,.mx-enhanced>.math-editor-panel{display:none!important}
.mx-enhanced>.mx-mixed-entry{margin-top:6px}
.mx-enhanced input[aria-invalid="true"],.mx-explorer input[aria-invalid="true"]{border-color:#b17a23;background:#fff4e4}
.mx-explorer .mx-mixed-entry{max-width:186px}.mx-explorer .mx-mixed-entry input{width:76px;text-align:center}
.mx-mixed-result{color:#075d55;font-weight:750;font-size:1.3rem;line-height:1.6;text-align:center;margin:8px 0;min-height:1.2em}
.mx-step[hidden]{display:none!important}
@media(max-width:420px){.mx-explorer{padding:10px}.mx-visual{grid-template-columns:1fr}.mx-divider-label{padding:5px}.mx-model{padding:10px}.mx-mixed-entry{gap:7px}}
</style>

<div class="knowledge-text">
<h3>What is a mixed number?</h3>
<p>A mixed number combines a whole number with a proper fraction. An improper fraction and a mixed number can represent exactly the same quantity.</p>
<div class="mx-model"><p>Consider <span class="mx-fraction" aria-label="17 over 5"><span class="mx-top" aria-hidden="true">17</span><span class="mx-bottom" aria-hidden="true">5</span></span>. Every whole has five equal parts. The shaded parts make three complete wholes, with two fifths left over.</p><div class="mx-visual"><div class="mx-whole-model"><p class="mx-whole-title">Whole 1</p><div class="mx-bar" style="--parts:5" role="img" aria-label="5 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mx-whole-model"><p class="mx-whole-title">Whole 2</p><div class="mx-bar" style="--parts:5" role="img" aria-label="5 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mx-whole-model"><p class="mx-whole-title">Whole 3</p><div class="mx-bar" style="--parts:5" role="img" aria-label="5 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mx-whole-model"><p class="mx-whole-title">Whole 4</p><div class="mx-bar" style="--parts:5" role="img" aria-label="2 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment" aria-hidden="true"></span><span class="mx-segment" aria-hidden="true"></span><span class="mx-segment" aria-hidden="true"></span></div><p class="mx-bar-caption"><span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> remaining</p></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="17 over 5"><span class="mx-top" aria-hidden="true">17</span><span class="mx-bottom" aria-hidden="true">5</span></span> = 3 + <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> = <span class="mx-mixed" aria-label="3 and 2 over 5"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span></span></p><p>The whole-number part tells us how many complete wholes there are. The fraction tells us how many extra equal parts remain.</p></div>
<h3>Use quotient and remainder</h3>
<p>Divide the numerator by the denominator. The quotient is the whole-number part; the remainder becomes the numerator of the fractional part. Keep the original denominator initially.</p>
<div class="mx-model"><div class="mx-division"><span>17 ÷ 5 =</span><span class="mx-divider-label">3<small>quotient</small></span><span>remainder</span><span class="mx-divider-label">2<small>remainder</small></span></div><p class="mx-equation"><span class="mx-fraction" aria-label="17 over 5"><span class="mx-top" aria-hidden="true">17</span><span class="mx-bottom" aria-hidden="true">5</span></span> = <span class="mx-mixed" aria-label="3 and 2 over 5"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span></span></p><div class="mx-grid"><div class="mx-card"><strong>Quotient → whole number</strong><p>3 complete wholes.</p></div><div class="mx-card"><strong>Remainder → numerator</strong><p>2 extra parts.</p></div><div class="mx-card"><strong>Original denominator</strong><p>5 equal parts per whole.</p></div></div></div>
<ol><li>Divide the numerator by the denominator.</li><li>Write the quotient as the whole-number part.</li><li>Write the remainder over the original denominator.</li><li>Simplify the fractional part if it has a common factor greater than 1.</li><li>If the remainder is zero, write a whole number only.</li></ol>
<h3>Check the fractional remainder</h3>
<div class="mx-grid"><div class="mx-card"><strong>A remainder that can be simplified</strong><p>22 ÷ 6 = 3 remainder 4.</p><p class="mx-equation"><span class="mx-fraction" aria-label="22 over 6"><span class="mx-top" aria-hidden="true">22</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-mixed" aria-label="3 and 4 over 6"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">6</span></span></span> = <span class="mx-mixed" aria-label="3 and 2 over 3"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></span></p><p class="mx-note">Simplify the fractional part only. The whole-number part remains unchanged.</p></div><div class="mx-card"><strong>Zero remainder</strong><p>24 ÷ 8 = 3 remainder 0.</p><p class="mx-equation"><span class="mx-fraction" aria-label="24 over 8"><span class="mx-top" aria-hidden="true">24</span><span class="mx-bottom" aria-hidden="true">8</span></span> = 3</p><p class="mx-note">A whole number is all that is needed.</p></div></div>
<h3>Explore improper-to-mixed conversion</h3>
<p>Choose a denominator from 2 to 12 and a numerator between the denominator and six times it. Look at the complete wholes and remaining pieces. Calculate the quotient and remainder, then write the mixed number with its fractional part simplified.</p>
<div id="mx-explorer" class="mx-explorer"><form id="mx-start-form" novalidate><div class="mx-controls"><div class="mx-field"><label for="mx-num">Numerator</label><input id="mx-num" type="text" inputmode="numeric" maxlength="3" value="17" autocomplete="off"></div><div class="mx-field"><label for="mx-den">Denominator</label><input id="mx-den" type="text" inputmode="numeric" maxlength="2" value="5" autocomplete="off"></div><button type="submit" class="mx-button">Start conversion</button></div></form>
<div class="mx-screen"><p id="mx-target" class="mx-title"></p><div id="mx-visual" class="mx-visual"></div>
<form id="mx-division-form" novalidate><p class="mx-title">Divide the numerator by the denominator</p><div class="mx-controls"><div class="mx-field"><label for="mx-q">Quotient (complete wholes)</label><input id="mx-q" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><div class="mx-field"><label for="mx-r">Remainder (extra parts)</label><input id="mx-r" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><button id="mx-check-div" class="mx-button" type="submit">Check division</button></div></form><p id="mx-div-feedback" class="mx-feedback" role="status" aria-live="polite"></p>
<div id="mx-division-result" class="mx-mixed-result" aria-live="polite"></div>
<div id="mx-mixed-step" class="mx-step" hidden><form id="mx-mixed-form" novalidate><p class="mx-title">Write the mixed number in simplest form</p><div class="mx-mixed-entry"><div class="mx-entry-whole"><label for="mx-w">Whole</label><input id="mx-w" class="mx-answer-field" type="text" inputmode="numeric" maxlength="3" autocomplete="off" disabled></div><div class="mx-entry-frac"><div class="mx-entry-num"><label for="mx-n">Numerator</label><input id="mx-n" class="mx-answer-field" type="text" inputmode="numeric" maxlength="3" autocomplete="off" disabled></div><div class="mx-entry-rule"></div><div class="mx-entry-den"><input id="mx-d" class="mx-answer-field" type="text" inputmode="numeric" maxlength="3" autocomplete="off" disabled><label for="mx-d">Denominator</label></div></div></div><button id="mx-check-mixed" class="mx-button" type="submit" disabled>Check mixed number</button></form><p id="mx-mixed-feedback" class="mx-feedback" role="status" aria-live="polite"></p><div id="mx-result" class="mx-mixed-result" aria-live="polite"></div></div></div>
<div class="mx-controls"><button id="mx-reset" class="mx-reset" type="button">Start again</button></div><p class="mx-note">Try <span class="mx-fraction" aria-label="11 over 4"><span class="mx-top" aria-hidden="true">11</span><span class="mx-bottom" aria-hidden="true">4</span></span>, <span class="mx-fraction" aria-label="22 over 6"><span class="mx-top" aria-hidden="true">22</span><span class="mx-bottom" aria-hidden="true">6</span></span>, <span class="mx-fraction" aria-label="24 over 8"><span class="mx-top" aria-hidden="true">24</span><span class="mx-bottom" aria-hidden="true">8</span></span> and <span class="mx-fraction" aria-label="35 over 12"><span class="mx-top" aria-hidden="true">35</span><span class="mx-bottom" aria-hidden="true">12</span></span>. Some mixed numbers need a simplified fractional part; some fractions convert to an exact whole number.</p><noscript><p class="mx-note">The interactive activity requires JavaScript. Use the static models and worked examples instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> using the remainder as the whole-number part or changing the denominator before simplifying. The quotient counts complete wholes and the remainder counts extra parts of the original size.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to represent quantities greater than one whole as improper fractions, and divide whole numbers to find a quotient and remainder.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
function convert(n,d){
 if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<2||d>12||n<d||n>6*d)throw Error('Invalid improper fraction.');
 const q=Math.floor(n/d),r=n%d,g=r?gcd(r,d):d;
 return {n,d,q,r,fn:r/g,fd:d/g};
}
function whole(raw){const s=String(raw).trim();return /^\d{1,3}$/.test(s)?Number(s):null;}
function gradeDivision(v,rawQ,rawR){
 const q=whole(rawQ),r=whole(rawR);
 if(q===null||r===null)return {status:'invalid',message:'Enter whole numbers for both the quotient and remainder.'};
 if(r>=v.d)return {status:'retry',message:'The remainder must be smaller than the denominator.'};
 if(q===v.q&&r===v.r)return {status:'correct',message:'Correct. '+v.n+' = '+v.d+' × '+q+' + '+r+'. The quotient gives the complete wholes; the remainder counts the extra parts.'};
 return {status:'retry',message:'Check the division: denominator × quotient + remainder must equal the original numerator.'};
}
function gradeMixed(v,w,n,d){
 const a=whole(w),b=whole(n),c=whole(d);
 if(a===null||b===null||c===null||c===0)return {status:'invalid',message:'Enter a whole number, numerator and positive denominator.'};
 if(a!==v.q)return {status:'retry',message:'Use the quotient as the whole-number part.'};
 if(b>=c)return {status:'retry',message:'The fractional part must be a proper fraction, smaller than one whole.'};
 if(b*v.d!==v.r*c)return {status:'retry',message:'The fractional part must equal the remainder over the original denominator.'};
 if(gcd(b,c)!==1)return {status:'form',message:'The value is correct, but simplify the fractional part to its lowest terms.'};
 return {status:'correct',message:'Correct. Your mixed number is equivalent to the original improper fraction and the fractional part is simplified.'};
}
// Numeric tokens are formatted only for display. The marking data stays in canonical slash notation.
function tokens(text){
 const re=/(?<![\w/])(?:(\d+)[ \u00a0]+)?(\d+)\s*\/\s*(\d+)(?![\w/])/g;
 const out=[];let i=0;
 for(const m of String(text).matchAll(re)){if(m.index>i)out.push({text:text.slice(i,m.index)});out.push({whole:m[1]??null,n:m[2],d:m[3]});i=m.index+m[0].length;}
 if(i<text.length)out.push({text:text.slice(i)});return out;
}
function bridgeValue(vals){return vals.every(v=>/^\d{1,4}$/.test(v.trim()))?vals[0].trim()+' '+vals[1].trim()+'/'+vals[2].trim():'';}
if(typeof module==='object'&&module.exports)module.exports={convert,gradeDivision,gradeMixed,tokens,bridgeValue};
if(typeof document==='undefined')return;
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
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry'))return;
 for(const child of [...node.childNodes])formatNode(child);
}
const displaySelectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback,.answer-hint';
function formatDisplays(){for(const e of document.querySelectorAll(displaySelectors))formatNode(e);}
const enhanced=[];

function enhanceControl(control){
 if(!control||control.dataset.mxReady==='true')return;
 const source=control.querySelector('.input-wrap input');if(!source)return;
 control.dataset.mxReady='true';control.classList.add('mx-enhanced');
 source.setAttribute('tabindex','-1');source.setAttribute('aria-hidden','true');
 const entry=el('div','mx-mixed-entry'),wholeWrap=el('div','mx-entry-whole'),fracWrap=el('div','mx-entry-frac'),numWrap=el('div','mx-entry-num'),denWrap=el('div','mx-entry-den');
 function field(label,wrap){const e=el('input','mx-answer-field');e.type='text';e.inputMode='numeric';e.autocomplete='off';e.maxLength=4;e.setAttribute('aria-label',source.getAttribute('aria-label')+' '+label);const caption=el('span','mx-entry-label',label);if(label==='Denominator')wrap.append(e,caption);else wrap.append(caption,e);return e;}
 const fields=[field('Whole',wholeWrap),field('Numerator',numWrap),field('Denominator',denWrap)];fracWrap.append(numWrap,el('div','mx-entry-rule'),denWrap);entry.append(wholeWrap,fracWrap);
 const hint=control.querySelector('.answer-hint');if(hint){hint.textContent='Enter the whole number and simplified fractional part.';hint.before(entry);}else control.append(entry);
 function sync(){for(const e of fields)e.removeAttribute('aria-invalid');source.value=bridgeValue(fields.map(f=>f.value));source.dispatchEvent(new Event('input',{bubbles:true}));}
 for(const f of fields)f.addEventListener('input',sync);
 enhanced.push({control,source,fields});
}
function enhanceAll(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  const fields=card.querySelector('.answer-fields');if(!fields)continue;
  if(spec.answer_type==='fraction'&&spec.required_form==='mixed_number')enhanceControl(fields.querySelector('.answer-control'));
  else if(spec.answer_type==='multi_part'){
   const rows=fields.querySelectorAll('.multi-row');
   for(const [i,p] of (spec.parts||[]).entries())if(p.answer_type==='fraction'&&p.required_form==='mixed_number')enhanceControl(rows[i]?.querySelector('.answer-control'));
  }
 }
}
function startFormatting(){
 formatDisplays();enhanceAll();
 if(typeof MutationObserver==='function'){
  const observer=new MutationObserver(()=>{enhanceAll();formatDisplays();for(const item of enhanced){const invalid=item.source.getAttribute('aria-invalid')==='true';for(const e of item.fields){if(invalid&&e.getAttribute('aria-invalid')!=='true')e.setAttribute('aria-invalid','true');else if(!invalid&&e.getAttribute('aria-invalid')!==null)e.removeAttribute('aria-invalid');}}});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid']});
 }
 const reset=document.getElementById('reset');
 if(reset)reset.addEventListener('click',()=>{for(const item of enhanced){if(item.control.closest('#practice'))for(const f of item.fields){f.value='';f.removeAttribute('aria-invalid');}}});
}
function setup(){
 startFormatting();
 const panel=document.getElementById('mx-explorer');if(!panel||panel.dataset.ready==='true')return;
 const get=id=>panel.querySelector('#mx-'+id);
 const startForm=get('start-form'),num=get('num'),den=get('den'),target=get('target'),visual=get('visual'),divisionForm=get('division-form'),qInput=get('q'),rInput=get('r'),checkDiv=get('check-div'),divFeedback=get('div-feedback'),divisionResult=get('division-result'),mixedStep=get('mixed-step'),mixedForm=get('mixed-form'),wInput=get('w'),nInput=get('n'),dInput=get('d'),checkMixed=get('check-mixed'),mixedFeedback=get('mixed-feedback'),result=get('result'),reset=get('reset');
 if([startForm,num,den,target,visual,divisionForm,qInput,rInput,checkDiv,divFeedback,divisionResult,mixedStep,mixedForm,wInput,nInput,dInput,checkMixed,mixedFeedback,result,reset].some(x=>!x))return;
 panel.dataset.ready='true';let v=null,divisionOK=false;
 function say(e,text,status=''){e.textContent=text;e.dataset.outcome=status;}
 function drawVisual(){
  visual.replaceChildren();const w=Math.ceil(v.n/v.d);
  for(let i=0;i<w;i++){const k=Math.max(0,Math.min(v.d,v.n-i*v.d)),card=el('div','mx-whole-model'),bar=el('div','mx-bar');bar.style.setProperty('--parts',String(v.d));bar.setAttribute('role','img');bar.setAttribute('aria-label',k+' of '+v.d+' equal parts shaded');for(let j=0;j<v.d;j++)bar.append(el('span','mx-segment'+(j<k?' mx-shaded':'')));card.append(el('p','mx-whole-title','Whole '+(i+1)),bar,el('p','mx-bar-caption',k===v.d?'Complete whole':'Remaining parts'));visual.append(card);}
 }
 function clearMixed(){
  divisionOK=false;for(const f of [wInput,nInput,dInput]){f.value='';f.removeAttribute('aria-invalid');f.disabled=true;}checkMixed.disabled=true;mixedStep.hidden=true;divisionResult.replaceChildren();result.replaceChildren();say(mixedFeedback,'');
 }
 function clear(){
  v=null;target.replaceChildren();visual.replaceChildren();for(const f of [qInput,rInput]){f.value='';f.disabled=true;f.removeAttribute('aria-invalid');}checkDiv.disabled=reset.disabled=true;clearMixed();
 }
 function build(){
  clear();const n=whole(num.value),d=whole(den.value);
  try{v=convert(n,d);}catch{say(divFeedback,'Enter a denominator from 2 to 12 and a numerator from that denominator to six times it.','error');return;}
  target.append(document.createTextNode('Convert '),frac(v.n,v.d),document.createTextNode(' to a mixed number.'));drawVisual();qInput.disabled=rInput.disabled=checkDiv.disabled=reset.disabled=false;say(divFeedback,'Divide the numerator by the denominator. Enter the quotient and remainder.');
 }
 startForm.addEventListener('submit',e=>{e.preventDefault();build();});
 for(const f of [num,den])f.addEventListener('input',()=>{clear();say(divFeedback,'Select Start conversion to load your new fraction.');});
 for(const f of [qInput,rInput])f.addEventListener('input',()=>{clearMixed();say(divFeedback,'Check the quotient and remainder.');});
 divisionForm.addEventListener('submit',e=>{
  e.preventDefault();if(!v)return;const g=gradeDivision(v,qInput.value,rInput.value);clearMixed();say(divFeedback,g.message,g.status==='invalid'?'error':g.status);
  if(g.status!=='correct')return;divisionOK=true;
  if(v.r===0){divisionResult.append(frac(v.n,v.d),document.createTextNode(' = '+v.q));say(divFeedback,'Correct. The remainder is zero, so the answer is the whole number '+v.q+'.','correct');return;}
  divisionResult.append(frac(v.n,v.d),document.createTextNode(' = '+v.q+' + '),frac(v.r,v.d));
  mixedStep.hidden=false;wInput.disabled=nInput.disabled=dInput.disabled=checkMixed.disabled=false;
  say(mixedFeedback,'Write the quotient as the whole-number part and simplify the fractional part if needed.');
 });
 for(const f of [wInput,nInput,dInput])f.addEventListener('input',()=>{result.replaceChildren();say(mixedFeedback,'Check your mixed number.');});
 mixedForm.addEventListener('submit',e=>{
  e.preventDefault();if(!v||!divisionOK||v.r===0)return;const g=gradeMixed(v,wInput.value,nInput.value,dInput.value);result.replaceChildren();say(mixedFeedback,g.message,g.status==='correct'?'correct':g.status==='invalid'?'error':'retry');
  if(g.status==='correct')result.append(frac(v.n,v.d),document.createTextNode(' = '),mixed(v.q,v.fn,v.fd));
 });
 reset.addEventListener('click',build);build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
