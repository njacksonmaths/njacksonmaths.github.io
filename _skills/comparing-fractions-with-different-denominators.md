---
layout: skill
title: Comparing Fractions with Different Denominators
skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-different-denominators
objective: Compare fractions with different denominators by creating equivalent fractions with a common denominator and comparing their numerators.
hero:
  left: 2/3
  right: 8/12
  caption: Rewrite fractions in equal-sized parts before comparing them.
video_id: ''
video_title: Comparing fractions with different denominators
video_plan:
- Retrieve equivalent fractions and comparing fractions with common denominators. Show why comparing the numerators of 2/3 and 3/4 directly is not valid.
- Use aligned bars to repartition thirds and quarters as twelfths. Explain why 2/3 = 8/12 and 3/4 = 9/12, and hence 2/3 < 3/4.
- Find a common denominator by using multiples, including cases where one denominator is already a multiple of the other. A lowest common denominator keeps the numbers smaller, but any positive common multiple works.
- Compare fractions using <, > and =, including equivalent fractions and improper fractions. Multiply each numerator and denominator by the same factor.
- Discuss comparing the denominators alone, incorrectly changing just the denominator, and comparing fractions of different-sized wholes.
examples:
- heading: One denominator is a multiple of the other
  prompt: Compare 3/4 and 5/8.
  steps:
  - 8 is a multiple of 4, so choose denominator 8.
  - 'Multiply the numerator and denominator of 3/4 by 2: 3/4 = 6/8.'
  - 6/8 > 5/8.
  answer: 3/4 > 5/8
  note: Only the first fraction needs changing.
- heading: Find a common denominator
  prompt: Compare 2/3 and 3/4.
  steps:
  - The lowest common multiple of 3 and 4 is 12.
  - 2/3 = 8/12 (multiply by 4).
  - 3/4 = 9/12 (multiply by 3).
  - 8 < 9, so the first fraction is smaller.
  answer: 2/3 < 3/4
  note: Multiply both parts of each fraction by the same factor.
- heading: Recognise equivalent fractions
  prompt: Compare 4/6 and 6/9.
  steps:
  - The lowest common multiple of 6 and 9 is 18.
  - 4/6 = 12/18 and 6/9 = 12/18.
  - The numerators are equal when the denominators match.
  answer: 4/6 = 6/9
  note: Different numerators and denominators can represent equal values.
- heading: Compare improper fractions
  prompt: Compare 7/4 and 5/3.
  steps:
  - Use the common denominator 12.
  - 7/4 = 21/12 and 5/3 = 20/12.
  - 21 > 20.
  answer: 7/4 > 5/3
  note: The same method works for fractions greater than one; conversion to mixed numbers is not required.
diagnostic:
- prompt: Which statement is true?
  options:
  - text: 3/5 > 2/3
    correct: false
    feedback: Three is greater than two, but fifths and thirds are different-sized parts.
  - text: 3/5 < 2/3
    correct: true
    feedback: Correct. 3/5 = 9/15 and 2/3 = 10/15.
  - text: 3/5 = 2/3
    correct: false
    feedback: 9 fifteenths and 10 fifteenths are not equal.
  - text: You cannot compare these fractions.
    correct: false
    feedback: Create equivalent fractions with a common denominator.
- prompt: What is the lowest common denominator for 5/6 and 3/8?
  options:
  - text: '14'
    correct: false
    feedback: Adding the denominators does not give a multiple of both.
  - text: '48'
    correct: false
    feedback: 48 is a common denominator, but 24 is smaller.
  - text: '24'
    correct: true
    feedback: Correct. 24 is the lowest common multiple of 6 and 8.
  - text: '8'
    correct: false
    feedback: 8 is not a multiple of 6.
- prompt: A pupil rewrites 2/5 as 2/15. What should they have written?
  options:
  - text: 6/15
    correct: true
    feedback: Correct. Multiply the numerator and denominator by 3.
  - text: 2/15
    correct: false
    feedback: Changing only the denominator changes the fraction.
  - text: 4/15
    correct: false
    feedback: The denominator was multiplied by 3, not 2.
  - text: 6/5
    correct: false
    feedback: Both numerator and denominator need multiplying by 3.
practice:
- heading: One denominator is a multiple of the other
  items:
  - prompt: 'Choose the correct symbol: 1/2 ? 3/8.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: A common denominator is 8. 1/2 = 4/8 and 3/8 = 3/8. Since 4 > 3, 1/2 > 3/8.
  - prompt: 'Choose the correct symbol: 2/3 ? 5/6.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: A common denominator is 6. 2/3 = 4/6 and 5/6 = 5/6. Since 4 < 5, 2/3 < 5/6.
  - prompt: 'Choose the correct symbol: 3/4 ? 9/12.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '='
    solution: A common denominator is 12. 3/4 = 9/12 and 9/12 = 9/12. Since 9 = 9, 3/4 = 9/12.
  - prompt: 'Choose the correct symbol: 7/10 ? 3/5.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: A common denominator is 10. 7/10 = 7/10 and 3/5 = 6/10. Since 7 > 6, 7/10 > 3/5.
- heading: Find common denominators
  items:
  - prompt: 'Choose the correct symbol: 3/5 ? 5/8.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: A common denominator is 40. 3/5 = 24/40 and 5/8 = 25/40. Since 24 < 25, 3/5 < 5/8.
  - prompt: 'Choose the correct symbol: 5/6 ? 7/9.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: A common denominator is 18. 5/6 = 15/18 and 7/9 = 14/18. Since 15 > 14, 5/6 > 7/9.
  - prompt: 'Choose the correct symbol: 6/10 ? 9/15.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '='
    solution: A common denominator is 30. 6/10 = 18/30 and 9/15 = 18/30. Since 18 = 18, 6/10 = 9/15.
  - prompt: 'Choose the correct symbol: 7/4 ? 8/5.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: A common denominator is 20. 7/4 = 35/20 and 8/5 = 32/20. Since 35 > 32, 7/4 > 8/5.
- heading: Apply the comparison method
  items:
  - prompt: Find the lowest common denominator for 7/12 and 5/18.
    answer_type: integer
    answer: '36'
    solution: Multiples of 12 include 12, 24, 36. Multiples of 18 include 18, 36. The lowest common multiple is 36.
  - prompt: Write 5/8 with denominator 24. What is its new numerator?
    answer_type: integer
    answer: '15'
    solution: 24 ÷ 8 = 3, so 5 × 3 = 15. The equivalent fraction is 15/24.
  - prompt: Maya completes 5/6 of a task. Dan completes 7/9 of an identical task. Who completes the greater fraction?
    answer_type: choice
    choices:
    - Maya
    - Dan
    - They complete equal fractions
    answer: Maya
    solution: 5/6 = 15/18 and 7/9 = 14/18. Maya completes the greater fraction.
  - prompt: 'Which fraction is greater: the first fraction 13/15, or the second fraction 7/8?'
    answer_type: choice
    choices:
    - First fraction
    - Second fraction
    - They are equal
    answer: Second fraction
    solution: The common denominator is 120. 13/15 = 104/120 and 7/8 = 105/120. The second fraction is slightly greater.
challenge:
  prompt: A fraction with denominator 12 is strictly between 2/5 and 3/4. Its numerator is a whole number. Find the number of possible fractions and their smallest and largest numerators.
  answer_type: multi_part
  parts:
  - label: Number of possible fractions
    answer_type: integer
    answer: '4'
  - label: Smallest possible numerator
    answer_type: integer
    answer: '5'
  - label: Largest possible numerator
    answer_type: integer
    answer: '8'
  solution: |-
    Use a common denominator of 60: 2/5 = 24/60 and 3/4 = 45/60.
    Each twelfth is 5/60, so the numerator after conversion must be a multiple of 5 strictly between 24 and 45. These are 25, 30, 35 and 40.
    The possible fractions are 5/12, 6/12, 7/12 and 8/12. There are four possible fractions, with smallest numerator 5 and largest numerator 8.
related:
- kind: Prerequisite
  title: Generating Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--generating-equivalent-fractions
  description: Multiply both numerator and denominator by the same factor.
- kind: Prerequisite
  title: Comparing Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--comparing-fractions-with-common-denominators
  description: Compare numerators when denominators are equal.
- kind: Related skill
  title: LCM by Listing Multiples
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-by-listing-multiples
  description: Find the lowest common denominator efficiently.
- kind: Related skill
  title: Ordering Mixed Fractions and Decimals
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-mixed-fractions-and-decimals
  description: Compare fractions, mixed numbers and decimals together.
- kind: Next skill
  title: Ordering Fractions on a Number Line
  skill_id: skill-number--fractions-and-decimals--comparing-and-ordering-fractions-and-decimals--ordering-fractions-on-a-number-line
  description: Use a consistent scale to position fractions.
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
 
.cf-explorer{margin:1rem 0;padding:16px;border:1px solid #c8dce0;border-radius:14px;background:#eef3f4}
.cf-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(155px,100%),1fr));gap:12px;margin:12px 0}
.cf-control{display:flex;flex-direction:column;gap:6px;padding:10px;background:white;border:1px solid #d4e2e5;border-radius:8px}
.cf-control label{font-weight:700;color:#244b62}.cf-control input{width:100%;accent-color:#087c73}.cf-control select{width:100%;font:inherit;padding:7px;background:white;color:#173451;border:1px solid #a7bfc6;border-radius:6px}
.cf-range-value{font-weight:750;color:#075d55;text-align:center;font-size:1.14rem}
.cf-board{background:white;border:1px solid #cbdce0;border-radius:10px;padding:14px;margin:12px 0}
.cf-row{display:grid;grid-template-columns:4.5rem minmax(0,1fr);align-items:center;gap:10px;margin:12px 0}
.cf-label{display:flex;align-items:center;justify-content:center;gap:5px;color:#23445e;font-size:1.17rem;font-weight:750}
.cf-bar{height:42px;display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));border:2px solid #244b62;border-radius:4px;overflow:hidden;box-sizing:border-box}
.cf-segment{background:#f5f8fa;border-right:1px solid #708e9f}.cf-segment:last-child{border-right:0}.cf-segment.shaded{background:#137f78}.cf-row.second .cf-segment.shaded{background:#426ba4}
.cf-choice{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;font-size:1.4rem;color:#23445e;margin:13px 0}
.cf-buttons{display:flex;gap:5px;flex-wrap:wrap}
.cf-button,.cf-reset{border:1px solid #8baeb5;color:#23445e;background:white;border-radius:8px;padding:10px 14px;min-height:43px;font-weight:750;font-size:1.15rem;cursor:pointer}
.cf-button:hover,.cf-reset:hover{background:#deeeeb}.cf-button[aria-pressed="true"]{background:#087c73;color:white;border-color:#087c73}
.cf-reset{font-size:.9rem}.cf-feedback{min-height:1.5em;font-weight:700;margin:8px 0;color:#526877}.cf-feedback[data-outcome="correct"]{color:#075d55}.cf-feedback[data-outcome="retry"]{color:#855617}
.cf-button:focus-visible,.cf-reset:focus-visible,.cf-control input:focus-visible,.cf-control select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.cf-caption{font-size:.85rem;color:#526877;margin:6px 0 0}.cf-legend{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-size:.85rem;color:#526877}.cf-dot{width:12px;height:12px;border-radius:2px;display:inline-block;margin-right:4px;background:#137f78}.cf-dot.blue{background:#426ba4}
@media(max-width:420px){.cf-row{grid-template-columns:3.2rem minmax(0,1fr);gap:5px}.cf-board,.cf-explorer{padding:10px}.cf-choice{gap:6px}}
 
.cd-step{margin:14px 0;padding:12px;background:white;border:1px solid #cbdbde;border-radius:10px}
.cd-step[hidden]{display:none!important}
.cd-step h4{margin:0 0 7px;color:#23445e;font-size:1rem}
.cd-form{display:flex;gap:9px;align-items:flex-end;flex-wrap:wrap}
.cd-field{display:flex;flex-direction:column;gap:5px;min-width:110px;max-width:100%;font-weight:700;color:#23445e;font-size:.86rem}
.cd-field input{font:inherit;border:1px solid #9bb2bd;border-radius:8px;padding:10px;box-sizing:border-box;background:white;color:#23445e;width:106px;font-size:1.1rem;text-align:center}
.cd-action{border:1px solid #087c73;background:#087c73;color:white;padding:10px 13px;border-radius:8px;font-weight:750;min-height:43px;cursor:pointer}
.cd-action:hover{background:#086960}.cd-action:focus-visible,.cd-field input:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.cd-convert{display:flex;gap:16px;margin:8px 0;align-items:center;flex-wrap:wrap}
.cd-frac-entry{display:grid;grid-template-rows:auto auto;align-items:center;text-align:center;gap:3px;color:#23445e;font-weight:700}
.cd-frac-entry input{width:80px;text-align:center;padding:8px;border:1px solid #9bb2bd;border-radius:7px;font:inherit}
.cd-frac-den{border-top:2px solid #23445e;padding-top:5px;font-size:1.05rem}
.cd-eq{display:flex;align-items:center;gap:9px;font-weight:750;font-size:1.18rem}
.cd-refined .cf-segment{border-right:1px solid #b0becd}.cd-refined .cf-segment:last-child{border-right:0}
.cd-equations{display:flex;gap:20px;justify-content:center;align-items:center;flex-wrap:wrap;color:#075d55;font-weight:750;font-size:1.2rem;margin:10px 0}
.cd-step .cf-feedback{font-size:.94rem}.cd-step .cf-row{margin:8px 0}
@media(max-width:420px){.cd-step{padding:9px}.cd-convert{gap:9px}}
</style>
<div class="knowledge-text">
<h3>Different denominators mean different-sized parts</h3>
<p>When fractions have different denominators, their numerators alone do not tell us which is greater. For example, <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> and <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> represent different-sized parts of the same whole.</p>
<div class="mx-model"><div class="cf-row"><div class="cf-label"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></div><div class="cf-bar" style="--parts:3" role="img" aria-label="2 of 3 equal parts shaded"><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment"></span></div></div><div class="cf-row second"><div class="cf-label"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></div><div class="cf-bar" style="--parts:4" role="img" aria-label="3 of 4 equal parts shaded"><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment"></span></div></div><p>Thirds and quarters have different sizes. To compare them numerically, divide each whole into the same number of equal parts. The lowest common multiple of 3 and 4 is 12.</p><div class="cf-row"><div class="cf-label"><span class="mx-fraction" aria-label="8 over 12"><span class="mx-top" aria-hidden="true">8</span><span class="mx-bottom" aria-hidden="true">12</span></span></div><div class="cf-bar" style="--parts:12" role="img" aria-label="8 of 12 equal parts shaded"><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment"></span><span class="cf-segment"></span><span class="cf-segment"></span><span class="cf-segment"></span></div></div><div class="cf-row second"><div class="cf-label"><span class="mx-fraction" aria-label="9 over 12"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">12</span></span></div><div class="cf-bar" style="--parts:12" role="img" aria-label="9 of 12 equal parts shaded"><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment shaded"></span><span class="cf-segment"></span><span class="cf-segment"></span><span class="cf-segment"></span></div></div><p class="mx-equation"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="8 over 12"><span class="mx-top" aria-hidden="true">8</span><span class="mx-bottom" aria-hidden="true">12</span></span> &nbsp; and &nbsp; <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span> = <span class="mx-fraction" aria-label="9 over 12"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">12</span></span></p><p class="mx-equation"><span class="mx-fraction" aria-label="8 over 12"><span class="mx-top" aria-hidden="true">8</span><span class="mx-bottom" aria-hidden="true">12</span></span> &lt; <span class="mx-fraction" aria-label="9 over 12"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">12</span></span> therefore <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> &lt; <span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></p><p>Subdividing the bars changes the number and size of their parts, not the shaded proportion.</p></div>
<h3>Find a common denominator</h3>
<ol><li>Find a positive common multiple of the denominators. Choosing the lowest common multiple often makes the calculation easier.</li><li>For each fraction, multiply its numerator and denominator by the same factor to create an equivalent fraction.</li><li>Compare the new numerators using &lt;, &gt; or =.</li><li>State the comparison using the original fractions.</li></ol>
<div class="mx-model"><p>Compare <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> and <span class="mx-fraction" aria-label="7 over 9"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">9</span></span>. The lowest common multiple of 6 and 9 is 18.</p><p class="mx-equation"><span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> = <span class="mx-fraction" aria-label="15 over 18"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">18</span></span> &nbsp; (multiply by 3)</p><p class="mx-equation"><span class="mx-fraction" aria-label="7 over 9"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">9</span></span> = <span class="mx-fraction" aria-label="14 over 18"><span class="mx-top" aria-hidden="true">14</span><span class="mx-bottom" aria-hidden="true">18</span></span> &nbsp; (multiply by 2)</p><p>Since <span class="mx-fraction" aria-label="15 over 18"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">18</span></span> &gt; <span class="mx-fraction" aria-label="14 over 18"><span class="mx-top" aria-hidden="true">14</span><span class="mx-bottom" aria-hidden="true">18</span></span>, we can conclude that <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> &gt; <span class="mx-fraction" aria-label="7 over 9"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">9</span></span>.</p></div>
<p><strong>Any common denominator works.</strong> Multiplying the two denominators gives a common multiple, although the lowest common multiple can make the numbers easier to work with.</p>
<h3>Explore equivalent fractions</h3>
<p>Choose different denominators from 2 to 8 and adjust the numerators. Find the lowest common denominator, create equivalent fractions using the refined bars, then compare them.</p>
<div class="cf-explorer" id="cd-explorer">
<div class="cf-controls"><div class="cf-control"><label for="cd-d">First denominator (A)</label><select id="cd-d"><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></div><div class="cf-control"><label for="cd-a">First numerator (A)</label><input id="cd-a" type="range" min="0" max="3" step="1" value="2"><output id="cd-aout" for="cd-a" class="cf-range-value">2</output></div><div class="cf-control"><label for="cd-e">Second denominator (B)</label><select id="cd-e"><option value="2">2</option><option value="3">3</option><option value="4" selected>4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></div><div class="cf-control"><label for="cd-b">Second numerator (B)</label><input id="cd-b" type="range" min="0" max="4" step="1" value="3"><output id="cd-bout" for="cd-b" class="cf-range-value">3</output></div></div>
<div class="cf-board">
<div class="cf-legend"><span><span class="cf-dot"></span> A: first fraction</span><span><span class="cf-dot blue"></span> B: second fraction</span></div>
<div class="cf-row"><div id="cd-label-a" class="cf-label"><span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></div><div id="cd-original-a" class="cf-bar" role="img" aria-label="2 of 3 equal parts shaded"></div></div>
<div class="cf-row second"><div id="cd-label-b" class="cf-label"><span class="mx-fraction" aria-label="3 over 4"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">4</span></span></div><div id="cd-original-b" class="cf-bar" role="img" aria-label="3 of 4 equal parts shaded"></div></div>
<p class="cf-feedback" id="cd-intro" role="status" aria-live="polite"></p>
</div>
<div class="cd-step" id="cd-step1" hidden><h4>1. Find the lowest common denominator</h4>
<form class="cd-form" id="cd-den-form" novalidate><label class="cd-field" for="cd-den-input">Lowest common denominator<input id="cd-den-input" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></label><button class="cd-action" type="submit">Check denominator</button></form><p class="cf-feedback" id="cd-den-feedback" role="status" aria-live="polite"></p></div>
<div class="cd-step" id="cd-step2" hidden><h4>2. Create equivalent fractions</h4>
<p>Both bars are now divided into the same number of equal parts. Count the shaded parts, or calculate the equivalent numerators.</p>
<div class="cf-row cd-refined"><div class="cf-label">A</div><div id="cd-refined-a" class="cf-bar" role="img"></div></div><div class="cf-row second cd-refined"><div class="cf-label">B</div><div id="cd-refined-b" class="cf-bar" role="img"></div></div>
<form id="cd-num-form" novalidate><div class="cd-convert"><div class="cd-eq"><span id="cd-eq-a"></span><span>=</span><div class="cd-frac-entry"><input id="cd-new-a" type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="First equivalent numerator"><span class="cd-frac-den" id="cd-new-den-a"></span></div></div><div class="cd-eq"><span id="cd-eq-b"></span><span>=</span><div class="cd-frac-entry"><input id="cd-new-b" type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="Second equivalent numerator"><span class="cd-frac-den" id="cd-new-den-b"></span></div></div></div><button class="cd-action" type="submit">Check equivalent numerators</button></form><p class="cf-feedback" id="cd-num-feedback" role="status" aria-live="polite"></p></div>
<div class="cd-step" id="cd-step3" hidden><h4>3. Compare the equivalent fractions</h4><div class="cf-choice"><span id="cd-compare-a"></span><div class="cf-buttons" role="group" aria-label="Choose a comparison symbol"><button type="button" class="cf-button" data-symbol="&lt;" aria-label="Less than" aria-pressed="false">&lt;</button><button type="button" class="cf-button" data-symbol="=" aria-label="Equals" aria-pressed="false">=</button><button type="button" class="cf-button" data-symbol="&gt;" aria-label="Greater than" aria-pressed="false">&gt;</button></div><span id="cd-compare-b"></span></div><p class="cf-feedback" id="cd-sign-feedback" role="status" aria-live="polite"></p><div class="mx-equation" id="cd-result" aria-live="polite"></div></div>
<button type="button" class="cf-reset" id="cd-reset">Reset activity</button><p class="mx-note">Try <span class="mx-fraction" aria-label="1 over 2"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">2</span></span> and <span class="mx-fraction" aria-label="3 over 6"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">6</span></span>; <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> and <span class="mx-fraction" aria-label="5 over 8"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">8</span></span>; <span class="mx-fraction" aria-label="5 over 6"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">6</span></span> and <span class="mx-fraction" aria-label="7 over 8"><span class="mx-top" aria-hidden="true">7</span><span class="mx-bottom" aria-hidden="true">8</span></span>.</p><noscript><p>The activity requires JavaScript. The static worked models above can be used without it.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> changing only the denominator. For example, <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> ≠ <span class="mx-fraction" aria-label="2 over 12"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">12</span></span>. The denominator was multiplied by 4, so the numerator must also be multiplied by 4: <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> = <span class="mx-fraction" aria-label="8 over 12"><span class="mx-top" aria-hidden="true">8</span><span class="mx-bottom" aria-hidden="true">12</span></span>.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to generate equivalent fractions and compare fractions with a common denominator. Practise finding common multiples if choosing a denominator is difficult.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}
function pair(a,d,b,e){
 if(![a,b,d,e].every(Number.isSafeInteger)||d<2||e<2||d>8||e>8||d===e||a<0||a>d||b<0||b>e)throw Error('Choose different denominators from 2 to 8 and valid numerators.');
 const l=d/gcd(d,e)*e,x=a*(l/d),y=b*(l/e);
 return {a,d,b,e,l,x,y,sign:x<y?'<':x>y?'>':'='};
}
function read(v){const s=String(v).trim();return /^\d{1,3}$/.test(s)?Number(s):null;}
function gradeDen(p,v){
 const n=read(v);if(n===null||n<1)return {status:'retry',message:'Enter a positive whole number.'};
 if(n===p.l)return {status:'correct',message:'Correct. '+n+' is the smallest positive multiple of both denominators.'};
 if(n%p.d===0&&n%p.e===0)return {status:'retry',message:'That is a common denominator, but a smaller one is possible. Find the lowest common multiple.'};
 return {status:'retry',message:'The denominator must be a multiple of both '+p.d+' and '+p.e+'.'};
}
function gradeNums(p,a,b){
 const x=read(a),y=read(b);if(x===null||y===null)return {status:'retry',message:'Enter both new numerators.'};
 if(x===p.x&&y===p.y)return {status:'correct',message:'Correct. The equivalent fractions now count parts of the same size.'};
 if(x===p.a&&y===p.b)return {status:'retry',message:'Changing only the denominator usually changes the fraction. Multiply each numerator by the same factor as its denominator.'};
 return {status:'retry',message:'For the first fraction multiply by '+p.l/p.d+'; for the second fraction multiply by '+p.l/p.e+'. Apply each factor to its numerator.'};
}
function gradeSign(p,v){
 if(v!==p.sign)return {status:'retry',message:'Compare the new numerators. Which symbol makes the comparison true?'};
 return {status:'correct',message:p.x===p.y?'Correct. The new numerators are equal, so the fractions are equivalent.':'Correct. '+Math.max(p.x,p.y)+' is greater than '+Math.min(p.x,p.y)+', so the fraction with more equal-sized parts is greater.'};
}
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
if(typeof module==='object'&&module.exports)module.exports={pair,gradeDen,gradeNums,gradeSign,tokens};
if(typeof document==='undefined')return;
function setup(){
 formatDisplays();
 if(typeof MutationObserver==='function')new MutationObserver(formatDisplays).observe(document.body,{subtree:true,childList:true,characterData:true});
 const panel=document.getElementById('cd-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#cd-'+id),d=get('d'),e=get('e'),a=get('a'),b=get('b'),aout=get('aout'),bout=get('bout'),originalA=get('original-a'),originalB=get('original-b'),labelA=get('label-a'),labelB=get('label-b'),intro=get('intro'),step1=get('step1'),step2=get('step2'),step3=get('step3'),denForm=get('den-form'),denInput=get('den-input'),denFeedback=get('den-feedback'),numForm=get('num-form'),newA=get('new-a'),newB=get('new-b'),newDenA=get('new-den-a'),newDenB=get('new-den-b'),numFeedback=get('num-feedback'),eqA=get('eq-a'),eqB=get('eq-b'),refinedA=get('refined-a'),refinedB=get('refined-b'),compareA=get('compare-a'),compareB=get('compare-b'),signFeedback=get('sign-feedback'),result=get('result'),reset=get('reset');
 const buttons=[...panel.querySelectorAll('button[data-symbol]')];let p=null,denOK=false,numsOK=false;
 function say(node,msg,status=''){node.textContent=msg;node.dataset.outcome=status;}
 function draw(bar,n,parts){bar.replaceChildren();bar.style.setProperty('--parts',String(parts));bar.setAttribute('aria-label',n+' of '+parts+' equal parts shaded');for(let i=0;i<parts;i++)bar.append(el('span','cf-segment'+(i<n?' shaded':'')));}
 function show(node,n,den){node.replaceChildren();node.append(frac(n,den));}
 function clearSign(){numsOK=false;step3.hidden=true;result.replaceChildren();say(signFeedback,'');for(const btn of buttons)btn.setAttribute('aria-pressed','false');}
 function clearNums(){denOK=false;step2.hidden=true;newA.value='';newB.value='';say(numFeedback,'');clearSign();}
 function load(){
  a.max=d.value;b.max=e.value;a.value=String(Math.min(Number(a.value),Number(d.value)));b.value=String(Math.min(Number(b.value),Number(e.value)));
  const x=Number(a.value),y=Number(b.value),v=Number(d.value),w=Number(e.value);
  aout.textContent=x;bout.textContent=y;show(labelA,x,v);show(labelB,y,w);draw(originalA,x,v);draw(originalB,y,w);
  p=null;denInput.value='';say(denFeedback,'');clearNums();step1.hidden=true;
  try{p=pair(x,v,y,w);}catch{say(intro,'Choose two different denominators to practise this skill.','retry');return;}
  say(intro,'Find the lowest common multiple of '+v+' and '+w+'.');step1.hidden=false;
 }
 function buildEquivalent(){
  denOK=true;step2.hidden=false;show(eqA,p.a,p.d);show(eqB,p.b,p.e);newDenA.textContent=p.l;newDenB.textContent=p.l;
  draw(refinedA,p.x,p.l);draw(refinedB,p.y,p.l);say(numFeedback,'Count the smaller parts, or multiply each numerator by the correct factor.');
 }
 for(const node of [a,b])node.addEventListener('input',load);for(const node of [d,e])node.addEventListener('change',load);
 denInput.addEventListener('input',()=>{clearNums();say(denFeedback,'Check the common denominator.');});
 denForm.addEventListener('submit',ev=>{ev.preventDefault();if(!p)return;clearNums();const g=gradeDen(p,denInput.value);say(denFeedback,g.message,g.status);if(g.status==='correct')buildEquivalent();});
 for(const node of [newA,newB])node.addEventListener('input',()=>{clearSign();say(numFeedback,'Check the equivalent numerators.');});
 numForm.addEventListener('submit',ev=>{ev.preventDefault();if(!p||!denOK)return;clearSign();const g=gradeNums(p,newA.value,newB.value);say(numFeedback,g.message,g.status);if(g.status==='correct'){numsOK=true;step3.hidden=false;show(compareA,p.x,p.l);show(compareB,p.y,p.l);say(signFeedback,'Choose the symbol that makes the comparison true.');}});
 for(const btn of buttons)btn.addEventListener('click',()=>{if(!p||!numsOK)return;const v=btn.dataset.symbol,g=gradeSign(p,v);for(const bt of buttons)bt.setAttribute('aria-pressed',String(bt===btn));say(signFeedback,g.message,g.status);result.replaceChildren();if(g.status==='correct')result.append(frac(p.a,p.d),document.createTextNode(' '+p.sign+' '),frac(p.b,p.e));});
 reset.addEventListener('click',()=>{d.value='3';e.value='4';a.max='3';b.max='4';a.value='2';b.value='3';load();});load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
