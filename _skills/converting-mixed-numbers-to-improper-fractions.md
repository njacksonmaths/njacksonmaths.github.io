---
layout: skill
title: Converting Mixed Numbers to Improper Fractions
skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-mixed-numbers-to-improper-fractions
objective: Convert a mixed number into an improper fraction by multiplying its whole-number part by the denominator, adding the numerator and retaining the original denominator.
hero:
  left: 3 2/5
  right: 17/5
  caption: Three whole units contain fifteen fifths; add two more fifths
video_id: ''
video_title: Converting mixed numbers to improper fractions
video_plan:
- Retrieve mixed numbers and improper fractions. Use equal-sized bars to show how a whole consists of a number of equal fraction parts.
- 'Model 3 2/5: each whole has five fifths, so three complete wholes contain fifteen fifths. Add the two extra fifths to obtain 17/5.'
- 'Teach the numerical method: multiply the whole-number part by the denominator, add the numerator, and keep the denominator.'
- Convert larger mixed numbers using multiplication facts, and check by performing the reverse conversion.
- Address adding the whole number and numerator, multiplying by the numerator rather than the denominator, and changing the denominator unnecessarily.
examples:
- heading: Convert using a fraction model
  prompt: Convert 2 1/3 to an improper fraction.
  steps:
  - Each complete whole contains 3 thirds.
  - 2 × 3 = 6 thirds in the two complete wholes.
  - 'Add the extra third: 6 + 1 = 7 thirds.'
  - The original denominator is 3, so the fraction is 7/3.
  answer: 2 1/3 = 7/3
  note: The denominator tells us the number of equal parts per whole. It does not change when the form changes.
- heading: Apply the multiplication-and-addition method
  prompt: Convert 4 3/7 to an improper fraction.
  steps:
  - 'Multiply the whole-number part by the denominator: 4 × 7 = 28.'
  - 'Add the numerator: 28 + 3 = 31.'
  - Keep the denominator 7.
  answer: 4 3/7 = 31/7
  note: 'Check by reversing: 31 ÷ 7 = 4 remainder 3.'
- heading: Convert a larger mixed number
  prompt: Convert 12 5/8 to an improper fraction.
  steps:
  - Each complete whole contains 8 eighths.
  - 12 × 8 = 96. Add the remaining 5 eighths.
  - 96 + 5 = 101. Retain the original denominator.
  answer: 12 5/8 = 101/8
  note: Use multiplication facts or written multiplication for larger whole-number parts.
- heading: Keep the original denominator during conversion
  prompt: Convert 2 4/6 to an improper fraction in sixths.
  steps:
  - Two complete wholes contain 2 × 6 = 12 sixths.
  - 'Add the additional 4 sixths: 12 + 4 = 16.'
  - Keep denominator 6, giving 16/6.
  answer: 2 4/6 = 16/6
  note: If lowest terms are requested, simplify 16/6 to 8/3 afterwards. The first conversion retains the original denominator.
diagnostic:
- prompt: Which improper fraction is equivalent to 3 1/4?
  options:
  - text: 4/4
    correct: false
    feedback: This adds 3 and 1 but does not count four quarters in each whole.
  - text: 13/4
    correct: true
    feedback: Correct. 3 × 4 + 1 = 13 quarters.
  - text: 7/4
    correct: false
    feedback: This does not count all three complete wholes.
  - text: 13/12
    correct: false
    feedback: The numerator is correct but the denominator stays 4.
- prompt: When converting 5 2/3 into an improper fraction, what calculation gives the new numerator?
  options:
  - text: 5 + 2 + 3
    correct: false
    feedback: Adding all the numbers does not count the equal parts.
  - text: 5 × 2 + 3
    correct: false
    feedback: Multiply the whole number by the denominator, not the numerator.
  - text: 5 × 3 + 2
    correct: true
    feedback: Correct. Five wholes contain 15 thirds, then add the 2 extra thirds.
  - text: 5 × 3 × 2
    correct: false
    feedback: The extra parts need to be added, not multiplied.
- prompt: Why does the denominator stay the same when converting a mixed number to an improper fraction?
  options:
  - text: The number of equal parts in one whole has not changed.
    correct: true
    feedback: Correct. We are counting more parts of the same size.
  - text: The denominator counts the total number of parts in all the wholes.
    correct: false
    feedback: It counts equal parts in one whole, not across every whole.
  - text: The denominator must always be smaller than 10.
    correct: false
    feedback: The size of the denominator is unrelated to the conversion rule.
  - text: The denominator is the whole-number part.
    correct: false
    feedback: The whole-number part counts complete wholes; the denominator counts parts in one whole.
practice:
- heading: Convert using multiplication and addition
  items:
  - prompt: Convert 1 2/3 to an improper fraction.
    answer_type: fraction
    answer: 5/3
    required_form: simplest_form
    solution: '1 × 3 + 2 = 5. Keep the denominator 3: 5/3.'
    input_hint: Enter the numerator and denominator of the improper fraction.
  - prompt: Convert 2 1/4 to an improper fraction.
    answer_type: fraction
    answer: 9/4
    required_form: simplest_form
    solution: 2 × 4 + 1 = 9. The improper fraction is 9/4.
    input_hint: Enter the numerator and denominator of the improper fraction.
    misconceptions:
    - answer: 3/4
      feedback: You added the whole number and the numerator, but each whole contains four quarters.
  - prompt: Convert 3 2/5 to an improper fraction.
    answer_type: fraction
    answer: 17/5
    required_form: simplest_form
    solution: 3 × 5 + 2 = 17, giving 17/5.
    input_hint: Enter the numerator and denominator of the improper fraction.
  - prompt: Convert 4 5/6 to an improper fraction.
    answer_type: fraction
    answer: 29/6
    required_form: simplest_form
    solution: 4 × 6 + 5 = 29. Keep the denominator 6.
    input_hint: Enter the numerator and denominator of the improper fraction.
- heading: Convert larger mixed numbers
  items:
  - prompt: Convert 5 3/8 to an improper fraction.
    answer_type: fraction
    answer: 43/8
    required_form: simplest_form
    solution: 5 × 8 + 3 = 43. The improper fraction is 43/8.
    input_hint: Enter the numerator and denominator of the improper fraction.
  - prompt: Convert 6 7/9 to an improper fraction.
    answer_type: fraction
    answer: 61/9
    required_form: simplest_form
    solution: 6 × 9 + 7 = 61. The improper fraction is 61/9.
    input_hint: Enter the numerator and denominator of the improper fraction.
  - prompt: Convert 9 5/12 to an improper fraction.
    answer_type: fraction
    answer: 113/12
    required_form: simplest_form
    solution: 9 × 12 + 5 = 108 + 5 = 113. The improper fraction is 113/12.
    input_hint: Enter the numerator and denominator of the improper fraction.
  - prompt: Convert 12 3/7 to an improper fraction.
    answer_type: fraction
    answer: 87/7
    required_form: simplest_form
    solution: 12 × 7 + 3 = 84 + 3 = 87, giving 87/7.
    input_hint: Enter the numerator and denominator of the improper fraction.
- heading: Reason and apply the conversion
  items:
  - prompt: Convert 15 4/5 to an improper fraction.
    answer_type: fraction
    answer: 79/5
    required_form: simplest_form
    solution: 15 × 5 + 4 = 75 + 4 = 79. The improper fraction is 79/5.
    input_hint: Enter the numerator and denominator of the improper fraction.
  - prompt: Complete the conversion 2 4/6 = ?/6. Find the missing numerator without changing the denominator.
    answer_type: integer
    answer: '16'
    solution: 2 × 6 + 4 = 16. The fraction in sixths is 16/6.
  - prompt: A bottle contains 4 3/8 litres of water. Express the volume as an improper fraction of a litre.
    answer_type: fraction
    answer: 35/8
    required_form: simplest_form
    solution: 4 × 8 + 3 = 35. The volume is 35/8 litres.
    input_hint: Enter the numerator and denominator of the improper fraction.
  - prompt: Zoe says 3 2/7 = 5/7 because she adds 3 and 2. Correct her conversion.
    answer_type: fraction
    answer: 23/7
    required_form: simplest_form
    solution: Each complete whole contains 7 sevenths. Three wholes contain 3 × 7 = 21 sevenths. Add the 2 extra sevenths to give 23/7.
    input_hint: Enter the numerator and denominator of the improper fraction.
    misconceptions:
    - answer: 5/7
      feedback: Three wholes represent 21 sevenths, not 3 sevenths. Multiply the whole-number part by 7 before adding 2.
challenge:
  prompt: A mixed number has whole-number part 3 and a proper fractional part with denominator 8 and a positive whole-number numerator. When it is converted to an improper fraction without changing the denominator, the new numerator is a prime number. Find all possible new numerators, the corresponding numerators of the original fractional parts, and the smallest and largest possible improper fractions.
  answer_type: multi_part
  parts:
  - label: All possible new numerators
    answer_type: solution_set
    answer:
    - 29
    - 31
    input_hint: Separate your numbers with commas.
  - label: All possible original fractional numerators
    answer_type: solution_set
    answer:
    - 5
    - 7
    input_hint: Separate your numbers with commas.
  - label: Smallest possible improper fraction
    answer_type: fraction
    answer: 29/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator of the improper fraction.
  - label: Largest possible improper fraction
    answer_type: fraction
    answer: 31/8
    required_form: simplest_form
    input_hint: Enter the numerator and denominator of the improper fraction.
  solution: |-
    Three wholes contain 3 × 8 = 24 eighths. A positive proper fractional part can add 1 to 7 more eighths.
    The possible new numerators are 25, 26, 27, 28, 29, 30 and 31. Only 29 and 31 are prime.
    The corresponding original numerators are 29 − 24 = 5 and 31 − 24 = 7.
    The mixed numbers are 3 5/8 and 3 7/8, giving smallest improper fraction 29/8 and largest improper fraction 31/8.
related:
- kind: Prerequisite
  title: Representing Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--representing-improper-fractions
  description: Count equal parts across multiple whole units.
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Use multiplication to calculate the equal parts in complete wholes.
- kind: Related skill
  title: Converting Improper Fractions to Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--converting-improper-fractions-to-mixed-numbers
  description: Reverse the conversion using quotient and remainder.
- kind: Related skill
  title: Calculating with Mixed Numbers
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--calculating-with-mixed-numbers
  description: Convert mixed numbers before performing fraction operations.
- kind: Related skill
  title: Dividing Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--dividing-fractions
  description: Convert a mixed number into an improper fraction before dividing.
- kind: Next skill
  title: Comparing Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-common-denominators
  description: Begin comparing fractions by considering the size of their equal parts.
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


.mx-fraction-entry{display:grid;grid-template-rows:auto 2px auto;gap:5px;width:96px;max-width:100%;align-items:center;justify-items:center;margin:7px 0}.mx-fraction-entry .mx-answer-field{width:86px;text-align:center}.mx-enhanced>.mx-fraction-entry{margin-top:6px}.mx-entry-num,.mx-entry-den{width:100%}.mx-fraction-entry .mx-entry-rule{width:100%}.mx-step .mx-fraction-entry input{text-align:center}.mx-whole-units{font-size:.95rem;font-weight:750;color:#23445e;margin:.65rem 0}
</style>
<div class="knowledge-text">
<h3>Count all of the equal parts</h3>
<p>A mixed number contains complete wholes and a proper fractional part. An improper fraction counts the total number of those equal parts across all the wholes.</p>
<div class="mx-model"><p>Consider <span class="mx-mixed" aria-label="3 and 2 over 5"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span></span>. Every whole contains five fifths. The three complete wholes contain fifteen fifths; there are two more fifths to add.</p><div class="mx-visual"><div class="mx-whole-model"><p class="mx-whole-title">Whole 1</p><div class="mx-bar" style="--parts:5" role="img" aria-label="5 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mx-whole-model"><p class="mx-whole-title">Whole 2</p><div class="mx-bar" style="--parts:5" role="img" aria-label="5 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mx-whole-model"><p class="mx-whole-title">Whole 3</p><div class="mx-bar" style="--parts:5" role="img" aria-label="5 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span></div><p class="mx-bar-caption">Complete whole</p></div><div class="mx-whole-model"><p class="mx-whole-title">Whole 4</p><div class="mx-bar" style="--parts:5" role="img" aria-label="2 of 5 equal parts shaded"><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment mx-shaded" aria-hidden="true"></span><span class="mx-segment" aria-hidden="true"></span><span class="mx-segment" aria-hidden="true"></span><span class="mx-segment" aria-hidden="true"></span></div><p class="mx-bar-caption"><span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> extra</p></div></div><p class="mx-equation"><span class="mx-mixed" aria-label="3 and 2 over 5"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span></span> = <span class="mx-fraction" aria-label="15 over 5"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">5</span></span> + <span class="mx-fraction" aria-label="2 over 5"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span> = <span class="mx-fraction" aria-label="17 over 5"><span class="mx-top" aria-hidden="true">17</span><span class="mx-bottom" aria-hidden="true">5</span></span></p><p>The denominator is still 5 because each whole is divided into five equal parts. The new numerator is 17 because there are seventeen fifths in total.</p></div>
<h3>Multiply, add, keep the denominator</h3>
<p>Multiply the whole-number part by the denominator to count the parts in the complete wholes. Add the fractional numerator to count the extra parts. Retain the original denominator.</p>
<div class="mx-model"><div class="mx-division"><span class="mx-divider-label">3<small>wholes</small></span><span>×</span><span class="mx-divider-label">5<small>parts per whole</small></span><span>+</span><span class="mx-divider-label">2<small>extra parts</small></span><span>=</span><span class="mx-divider-label">17<small>total parts</small></span></div><p class="mx-equation"><span class="mx-mixed" aria-label="3 and 2 over 5"><span class="mx-whole" aria-hidden="true">3</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">5</span></span></span> = <span class="mx-fraction" aria-label="17 over 5"><span class="mx-top" aria-hidden="true">17</span><span class="mx-bottom" aria-hidden="true">5</span></span></p></div>
<ol><li>Multiply the whole-number part by the denominator.</li><li>Add the fractional numerator.</li><li>Use the result as the new numerator.</li><li>Keep the denominator unchanged. If lowest terms are requested, simplify afterwards.</li></ol>
<h3>Check the reverse conversion</h3>
<div class="mx-model"><p>Convert <span class="mx-mixed" aria-label="4 and 3 over 7"><span class="mx-whole" aria-hidden="true">4</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">7</span></span></span> to an improper fraction.</p><p class="mx-equation">4 × 7 + 3 = 31</p><p class="mx-equation"><span class="mx-mixed" aria-label="4 and 3 over 7"><span class="mx-whole" aria-hidden="true">4</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">7</span></span></span> = <span class="mx-fraction" aria-label="31 over 7"><span class="mx-top" aria-hidden="true">31</span><span class="mx-bottom" aria-hidden="true">7</span></span></p><p>Check: 31 ÷ 7 = 4 remainder 3. This returns the original mixed number.</p></div>
<div class="mx-grid"><div class="mx-card"><strong>Correct: count parts per whole.</strong><p class="mx-equation"><span class="mx-mixed" aria-label="2 and 3 over 4"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> = <span class="mx-fraction" aria-label="11 over 4"><span class="mx-top" aria-hidden="true">11</span><span class="mx-bottom" aria-hidden="true">4</span></span></p><p class="mx-note">2 × 4 + 3 = 11.</p></div><div class="mx-card"><strong>Incorrect: add the whole and numerator.</strong><p class="mx-equation"><span class="mx-mixed" aria-label="2 and 3 over 4"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></span> ≠ <span class="mx-fraction" aria-label="5 over 4"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">4</span></span></p><p class="mx-note">2 + 3 = 5 ignores the four quarters in each whole.</p></div></div>
<h3>Explore mixed-to-improper conversion</h3>
<p>Choose 1 to 6 complete wholes, a denominator from 2 to 12 and a positive numerator smaller than the denominator. First calculate the number of parts in the complete wholes. Then add the extra parts and write the improper fraction using the original denominator.</p>
<div id="mx-explorer" class="mx-explorer"><form id="mx-start-form" novalidate><div class="mx-mixed-entry"><div class="mx-entry-whole"><label for="mx-whole">Whole</label><input id="mx-whole" type="text" inputmode="numeric" maxlength="1" value="3" autocomplete="off"></div><div class="mx-entry-frac"><div class="mx-entry-num"><label for="mx-num">Numerator</label><input id="mx-num" type="text" inputmode="numeric" maxlength="2" value="2" autocomplete="off"></div><div class="mx-entry-rule"></div><div class="mx-entry-den"><input id="mx-den" type="text" inputmode="numeric" maxlength="2" value="5" autocomplete="off"><label for="mx-den">Denominator</label></div></div></div><button type="submit" class="mx-button">Start conversion</button></form>
<div class="mx-screen" style="margin-top:12px"><p id="mx-target" class="mx-title"></p><div id="mx-visual" class="mx-visual"></div>
<form id="mx-whole-form" novalidate><p class="mx-title">Count the parts in the complete wholes</p><div class="mx-controls"><div class="mx-field"><label for="mx-whole-parts">Number of equal parts in the complete wholes</label><input id="mx-whole-parts" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><button id="mx-check-whole" class="mx-button" type="submit">Check complete wholes</button></div></form><p id="mx-whole-feedback" class="mx-feedback" role="status" aria-live="polite"></p>
<div id="mx-calculation" class="mx-mixed-result" aria-live="polite"></div>
<div id="mx-fraction-step" class="mx-step" hidden><form id="mx-fraction-form" novalidate><p class="mx-title">Write the improper fraction</p><div class="mx-fraction-entry"><div class="mx-entry-num"><label for="mx-new-n">Numerator</label><input id="mx-new-n" class="mx-answer-field" type="text" inputmode="numeric" maxlength="3" autocomplete="off" disabled></div><div class="mx-entry-rule"></div><div class="mx-entry-den"><input id="mx-new-d" class="mx-answer-field" type="text" inputmode="numeric" maxlength="3" autocomplete="off" disabled><label for="mx-new-d">Denominator</label></div></div><button id="mx-check-fraction" class="mx-button" type="submit" disabled>Check improper fraction</button></form><p id="mx-fraction-feedback" class="mx-feedback" role="status" aria-live="polite"></p><div id="mx-result" class="mx-mixed-result" aria-live="polite"></div></div></div>
<div class="mx-controls"><button id="mx-reset" class="mx-reset" type="button">Start again</button></div><p class="mx-note">Try <span class="mx-mixed" aria-label="2 and 1 over 3"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span></span>, <span class="mx-mixed" aria-label="5 and 3 over 8"><span class="mx-whole" aria-hidden="true">5</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></span> and <span class="mx-mixed" aria-label="2 and 4 over 6"><span class="mx-whole" aria-hidden="true">2</span><span class="mx-fraction" aria-hidden="true"><span class="mx-top" aria-hidden="true">4</span><span class="mx-bottom" aria-hidden="true">6</span></span></span>. In this activity, the denominator must remain unchanged, even if the result can be simplified afterwards.</p>
<noscript><p class="mx-note">The interactive activity requires JavaScript. Use the static diagrams and worked examples instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> adding the whole-number part and the fractional numerator directly. You must first multiply the whole number by the denominator because each whole contains that many equal parts.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall representing improper fractions across multiple wholes and converting improper fractions to mixed numbers using division.</p></div>
</div>
<script>
(function(){
'use strict';
function convert(w,n,d){
 if(!Number.isSafeInteger(w)||!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||w<1||w>6||d<2||d>12||n<1||n>=d)throw Error('Invalid mixed number.');
 return {w,n,d,wholeParts:w*d,total:w*d+n};
}
function read(raw){const s=String(raw).trim();return /^\d{1,3}$/.test(s)?Number(s):null;}
function gradeWhole(v,raw){
 const p=read(raw);if(p===null)return {status:'invalid',message:'Enter a positive whole number.'};
 if(p===v.wholeParts)return {status:'correct',message:'Correct. '+v.w+' × '+v.d+' = '+v.wholeParts+'. Now add the remaining '+v.n+' parts.'};
 return {status:'retry',message:'Multiply the number of complete wholes by the number of equal parts in each whole.'};
}
function gradeImproper(v,rawN,rawD){
 const n=read(rawN),d=read(rawD);
 if(n===null||d===null||n<1||d<1)return {status:'invalid',message:'Enter positive whole numbers for the numerator and denominator.'};
 if(n===v.total&&d===v.d)return {status:'correct',message:'Correct. Add the parts from the complete wholes and the extra parts. Keep the original denominator.'};
 if(n*v.d===d*v.total)return {status:'form',message:'Your fraction is equivalent, but this activity asks you to retain the original denominator. Count the parts in that partition.'};
 if(d!==v.d)return {status:'retry',message:'Keep the original denominator: each whole is still divided into '+v.d+' equal parts.'};
 if(n===v.wholeParts)return {status:'retry',message:'You counted the complete wholes. Add the extra '+v.n+' parts to the numerator.'};
 return {status:'retry',message:'Use the total number of parts: whole number × denominator + extra numerator.'};
}
// Numeric tokens are formatted only for display. The marking data stays in canonical slash notation.
function tokens(text){
 const re=/(?<![\w/])(?:(\d+)[ \u00a0]+)?(\d+|\?)\s*\/\s*(\d+|\?)(?![\w/])/g;
 const out=[];let i=0;
 for(const m of String(text).matchAll(re)){if(m.index>i)out.push({text:text.slice(i,m.index)});out.push({whole:m[1]??null,n:m[2],d:m[3]});i=m.index+m[0].length;}
 if(i<text.length)out.push({text:text.slice(i)});return out;
}
function bridgeValue(vals){return vals.every(v=>/^\d{1,4}$/.test(v.trim()))?vals[0].trim()+'/'+vals[1].trim():'';}
if(typeof module==='object'&&module.exports)module.exports={convert,gradeWhole,gradeImproper,tokens,bridgeValue};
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
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry,.mx-fraction-entry'))return;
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
 const entry=el('div','mx-fraction-entry'),numWrap=el('div','mx-entry-num'),denWrap=el('div','mx-entry-den');
 function field(label,wrap){const e=el('input','mx-answer-field');e.type='text';e.inputMode='numeric';e.autocomplete='off';e.maxLength=4;e.setAttribute('aria-label',source.getAttribute('aria-label')+' '+label);const caption=el('span','mx-entry-label',label);if(label==='Denominator')wrap.append(e,caption);else wrap.append(caption,e);return e;}
 const fields=[field('Numerator',numWrap),field('Denominator',denWrap)];entry.append(numWrap,el('div','mx-entry-rule'),denWrap);
 const hint=control.querySelector('.answer-hint');if(hint){hint.textContent='Enter the numerator and denominator of the improper fraction.';hint.before(entry);}else control.append(entry);
 function sync(){for(const e of fields)e.removeAttribute('aria-invalid');source.value=bridgeValue(fields.map(f=>f.value));source.dispatchEvent(new Event('input',{bubbles:true}));}
 for(const f of fields)f.addEventListener('input',sync);
 enhanced.push({control,source,fields});
}
function enhanceAll(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  const fields=card.querySelector('.answer-fields');if(!fields)continue;
  if(spec.answer_type==='fraction'&&['fraction','simplest_form'].includes(spec.required_form))enhanceControl(fields.querySelector('.answer-control'));
  else if(spec.answer_type==='multi_part'){
   const rows=fields.querySelectorAll('.multi-row');
   for(const [i,p] of (spec.parts||[]).entries())if(p.answer_type==='fraction'&&['fraction','simplest_form'].includes(p.required_form))enhanceControl(rows[i]?.querySelector('.answer-control'));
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
 const form=get('start-form'),whole=get('whole'),num=get('num'),den=get('den'),target=get('target'),visual=get('visual'),wholeForm=get('whole-form'),wholeParts=get('whole-parts'),checkWhole=get('check-whole'),wholeFeedback=get('whole-feedback'),calculation=get('calculation'),fractionStep=get('fraction-step'),fractionForm=get('fraction-form'),newN=get('new-n'),newD=get('new-d'),checkFraction=get('check-fraction'),fractionFeedback=get('fraction-feedback'),result=get('result'),reset=get('reset');
 if([form,whole,num,den,target,visual,wholeForm,wholeParts,checkWhole,wholeFeedback,calculation,fractionStep,fractionForm,newN,newD,checkFraction,fractionFeedback,result,reset].some(x=>!x))return;
 panel.dataset.ready='true';let v=null,wholeOK=false;
 function say(e,msg,status=''){e.textContent=msg;e.dataset.outcome=status;}
 function drawVisual(){
  visual.replaceChildren();
  for(let i=0;i<=v.w;i++){
   const k=i<v.w?v.d:v.n,card=el('div','mx-whole-model'),bar=el('div','mx-bar');bar.style.setProperty('--parts',String(v.d));bar.setAttribute('role','img');bar.setAttribute('aria-label',k+' of '+v.d+' equal parts shaded');
   for(let j=0;j<v.d;j++)bar.append(el('span','mx-segment'+(j<k?' mx-shaded':'')));
   card.append(el('p','mx-whole-title','Whole '+(i+1)),bar,el('p','mx-bar-caption',i<v.w?'Complete whole':'Extra parts'));visual.append(card);
  }
 }
 function clearFraction(){
  wholeOK=false;for(const f of [newN,newD]){f.value='';f.removeAttribute('aria-invalid');f.disabled=true;}
  checkFraction.disabled=true;fractionStep.hidden=true;calculation.replaceChildren();result.replaceChildren();say(fractionFeedback,'');
 }
 function clear(){v=null;target.replaceChildren();visual.replaceChildren();wholeParts.value='';wholeParts.disabled=checkWhole.disabled=reset.disabled=true;clearFraction();}
 function build(){
  clear();const w=read(whole.value),n=read(num.value),d=read(den.value);
  try{v=convert(w,n,d);}catch{say(wholeFeedback,'Enter 1 to 6 whole units, a denominator from 2 to 12 and a numerator from 1 to one less than the denominator.','error');return;}
  target.append(document.createTextNode('Convert '),mixed(v.w,v.n,v.d),document.createTextNode(' into an improper fraction.'));
  drawVisual();wholeParts.disabled=checkWhole.disabled=reset.disabled=false;say(wholeFeedback,'How many equal parts are there in the complete wholes?');
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();build();});
 for(const f of [whole,num,den])f.addEventListener('input',()=>{clear();say(wholeFeedback,'Select Start conversion to load the new mixed number.');});
 wholeParts.addEventListener('input',()=>{clearFraction();say(wholeFeedback,'Check the parts in the complete wholes.');});
 wholeForm.addEventListener('submit',ev=>{
  ev.preventDefault();if(!v)return;const g=gradeWhole(v,wholeParts.value);clearFraction();say(wholeFeedback,g.message,g.status==='invalid'?'error':g.status);
  if(g.status!=='correct')return;wholeOK=true;
  calculation.append(frac(v.wholeParts,v.d),document.createTextNode(' + '),frac(v.n,v.d));
  fractionStep.hidden=false;newN.disabled=newD.disabled=checkFraction.disabled=false;
  say(fractionFeedback,'Add the extra parts and keep the original denominator.');
 });
 for(const f of [newN,newD])f.addEventListener('input',()=>{result.replaceChildren();say(fractionFeedback,'Check the improper fraction.');});
 fractionForm.addEventListener('submit',ev=>{
  ev.preventDefault();if(!v||!wholeOK)return;const g=gradeImproper(v,newN.value,newD.value);result.replaceChildren();say(fractionFeedback,g.message,g.status==='correct'?'correct':g.status==='invalid'?'error':'retry');
  if(g.status==='correct')result.append(mixed(v.w,v.n,v.d),document.createTextNode(' = '),frac(v.total,v.d));
 });
 reset.addEventListener('click',build);build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
