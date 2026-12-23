---
layout: skill
title: Finding Missing Numerators and Denominators
skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--finding-missing-numerators-and-denominators
objective: Find a missing numerator or denominator in equivalent fractions by identifying the scale factor linking the known parts and applying the same relationship to the other parts.
hero:
  left: 3/5
  right: 12/20
  caption: Find the scale factor from known values, then complete the missing part
video_id: ''
video_title: Finding missing values in equivalent fractions
video_plan:
- Retrieve generating equivalent fractions using the same multiplication or exact division factor on numerator and denominator.
- Model a missing numerator by comparing the known denominators, and a missing denominator by comparing the known numerators.
- Model scaling down and missing values on the left-hand side, explaining how to work backwards when needed.
- Show how to use an intermediate simplified fraction when the two given values are not directly related by a whole-number multiplication or division.
- Check the completed equation by verifying the same fraction value; address adding the same amount, comparing numerator with denominator, and applying the inverse operation incorrectly.
examples:
- heading: Find a missing numerator
  prompt: Complete 3/5 = ?/20.
  steps:
  - 'The denominators are known: 5 and 20.'
  - 5 × 4 = 20, so the scale factor from left to right is 4.
  - 'Apply the same factor to the numerators: 3 × 4 = 12.'
  answer: 3/5 = 12/20
  note: 'Compare corresponding parts of the fractions: denominator to denominator.'
- heading: Find a missing denominator
  prompt: Complete 4/7 = 20/?.
  steps:
  - 'The numerators are known: 4 and 20.'
  - 4 × 5 = 20.
  - 'The denominator must be multiplied by 5 as well: 7 × 5 = 35.'
  answer: 4/7 = 20/35
  note: When the numerator is known in both fractions, use it to find the scale factor.
- heading: Find a missing value on the left
  prompt: Complete ?/24 = 5/8.
  steps:
  - 'Read the denominators from left to right: 24 ÷ 3 = 8.'
  - The numerators must have the same left-to-right relationship.
  - 'The missing numerator is on the left, so reverse the division: 5 × 3 = 15.'
  answer: 15/24 = 5/8
  note: Work backwards from the given numerator, not forwards from the missing one.
- heading: Use a simplified intermediate fraction
  prompt: Complete 6/10 = ?/15.
  steps:
  - 10 does not multiply or divide by a whole-number factor greater than 1 to become 15.
  - Simplify 6/10 by dividing both parts by 2 to get 3/5.
  - 5 × 3 = 15, so multiply both parts of 3/5 by 3.
  - 3 × 3 = 9.
  answer: 6/10 = 9/15
  note: Equivalent fractions may be linked using more than one scaling step.
diagnostic:
- prompt: In the equation 4/7 = ?/21, which known values should you compare first?
  options:
  - text: 4 and 7
    correct: false
    feedback: These are two different parts of the same fraction.
  - text: 7 and 21
    correct: true
    feedback: Correct. Both denominators are known. Their relationship is × 3.
  - text: 4 and 21
    correct: false
    feedback: These are not corresponding parts of the two fractions.
  - text: 21 and the missing number
    correct: false
    feedback: You cannot determine the scale by comparing with an unknown.
- prompt: Complete 15/25 = 3/?.
  options:
  - text: '125'
    correct: false
    feedback: The known numerators are scaled down, not up.
  - text: '13'
    correct: false
    feedback: Subtracting 12 from both parts does not preserve the fraction.
  - text: '5'
    correct: true
    feedback: Correct. 15 ÷ 5 = 3, so 25 ÷ 5 = 5.
  - text: '20'
    correct: false
    feedback: Subtracting 5 from the denominator does not apply the same scaling relationship.
- prompt: Complete ?/18 = 2/3.
  options:
  - text: '12'
    correct: true
    feedback: 'Correct. 18 ÷ 6 = 3. Work backwards: 2 × 6 = 12.'
  - text: '6'
    correct: false
    feedback: 6 is the scale factor, not the missing numerator.
  - text: '2'
    correct: false
    feedback: The numerators cannot remain the same when the denominators differ.
  - text: '36'
    correct: false
    feedback: Multiplying the known numerator by 18 does not use the correct scale factor.
practice:
- heading: Find the missing value by scaling up
  items:
  - prompt: Complete 2/5 = ?/15.
    answer_type: integer
    answer: '6'
    solution: '5 × 3 = 15. Multiply the numerator by the same factor: 2 × 3 = 6.'
    misconceptions:
    - answer: '12'
      feedback: Adding 10 to the numerator does not preserve equivalence. Multiply both parts by 3.
  - prompt: Complete 3/4 = 15/?.
    answer_type: integer
    answer: '20'
    solution: '3 × 5 = 15. Multiply the denominator by 5: 4 × 5 = 20.'
    misconceptions:
    - answer: '16'
      feedback: The numerator increases by 12, but adding 12 to the denominator changes the fraction. Use × 5.
  - prompt: Complete 5/8 = ?/32.
    answer_type: integer
    answer: '20'
    solution: '8 × 4 = 32. Apply × 4 to the numerator: 5 × 4 = 20.'
  - prompt: Complete 4/9 = 12/?.
    answer_type: integer
    answer: '27'
    solution: 4 × 3 = 12. The missing denominator is 9 × 3 = 27.
- heading: Scale down or work backwards
  items:
  - prompt: Complete 12/18 = ?/3.
    answer_type: integer
    answer: '2'
    solution: '18 ÷ 6 = 3. Divide the numerator by 6 as well: 12 ÷ 6 = 2.'
  - prompt: Complete 21/35 = 3/?.
    answer_type: integer
    answer: '5'
    solution: '21 ÷ 7 = 3. Divide the denominator by 7: 35 ÷ 7 = 5.'
  - prompt: Complete ?/28 = 3/4.
    answer_type: integer
    answer: '21'
    solution: '28 ÷ 7 = 4. Work backwards from the known numerator: 3 × 7 = 21.'
    misconceptions:
    - answer: '7'
      feedback: 7 is the factor, not the missing numerator. Multiply 3 by 7.
  - prompt: Complete 18/? = 3/5.
    answer_type: integer
    answer: '30'
    solution: 18 ÷ 6 = 3. The denominator on the left must be 5 × 6 = 30.
- heading: Use equivalence in more demanding situations
  items:
  - prompt: Complete 8/12 = ?/15.
    answer_type: integer
    answer: '10'
    solution: 'Simplify 8/12 to 2/3. Then multiply both parts by 5: 2/3 = 10/15.'
  - prompt: Complete 12/20 = 9/?.
    answer_type: integer
    answer: '15'
    solution: Simplify 12/20 to 3/5. To obtain numerator 9, multiply both parts by 3. The missing denominator is 5 × 3 = 15.
  - prompt: 'Complete the chain of equivalent fractions: ?/18 = 2/3 = 14/?.'
    answer_type: multi_part
    parts:
    - label: Missing numerator of the first fraction
      answer_type: integer
      answer: '12'
    - label: Missing denominator of the third fraction
      answer_type: integer
      answer: '21'
    solution: Starting from 2/3, multiply both parts by 6 to make 12/18. Multiply both parts by 7 to make 14/21. The completed chain is 12/18 = 2/3 = 14/21.
  - prompt: In a sample, 15 of 25 counters are blue. A second sample has 40 counters and exactly the same fraction are blue. How many blue counters are in the second sample?
    answer_type: integer
    answer: '24'
    solution: 'The fraction 15/25 simplifies to 3/5. For a total of 40, multiply both parts by 8: 3/5 = 24/40. There are 24 blue counters.'
challenge:
  prompt: 'Ava writes this chain of equivalent fractions: ?/24 = 45/? = 25/40 = ?/56. Complete the chain. Then find every denominator from 40 to 80 inclusive that can be used in a fraction equivalent to 25/40 with a whole-number numerator.'
  answer_type: multi_part
  parts:
  - label: Missing numerator of the first fraction
    answer_type: integer
    answer: '15'
  - label: Missing denominator of the second fraction
    answer_type: integer
    answer: '72'
  - label: Missing numerator of the fourth fraction
    answer_type: integer
    answer: '35'
  - label: All possible denominators from 40 to 80
    answer_type: solution_set
    answer:
    - 40
    - 48
    - 56
    - 64
    - 72
    - 80
    input_hint: Separate your numbers with commas.
  solution: |-
    Simplify 25/40 to 5/8.
    To make denominator 24, multiply both parts by 3: 15/24.
    To make numerator 45, multiply both parts by 9: 45/72.
    To make denominator 56, multiply both parts by 7: 35/56.
    The completed chain is 15/24 = 45/72 = 25/40 = 35/56.
    Because 5/8 is in lowest terms, any equivalent fraction with whole-number numerator and denominator must have a denominator that is a positive multiple of 8. The permitted denominators are 40, 48, 56, 64, 72 and 80.
related:
- kind: Prerequisite
  title: Generating Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--generating-equivalent-fractions
  description: Apply the same scale factor to numerator and denominator.
- kind: Related skill
  title: Simplifying to Lowest Terms
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--simplifying-to-lowest-terms
  description: Find a simplified intermediate fraction for more difficult equivalences.
- kind: Related skill
  title: Visual Models of Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--visual-models-of-equivalent-fractions
  description: Check that equivalent fractions represent the same proportion.
- kind: Related skill
  title: Finding One Quantity Given Another in a Ratio
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--finding-missing-quantities--finding-one-quantity-given-another-in-a-ratio
  description: Apply corresponding scale factors to the entries of a ratio.
- kind: Next skill
  title: Representing Improper Fractions
  skill_id: skill-number--fractions-and-decimals--improper-fractions-and-mixed-numbers--representing-improper-fractions
  description: Begin working with quantities of one whole or more.
---
<style>
.mn-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.mn-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.mn-fraction{display:inline-grid;vertical-align:middle;text-align:center;line-height:1.15;font-weight:750;min-width:1.35em;margin:0 .08em}
.mn-fraction span:first-child{border-bottom:1.6px solid currentColor;padding:0 .18em .1em}
.mn-fraction span:last-child{padding:.1em .18em 0}
.mn-pair{display:grid;gap:12px;margin:12px 0}
.mn-bar-row{min-width:0;display:grid;grid-template-columns:minmax(44px,76px) minmax(0,1fr);align-items:center;gap:8px}
.mn-bar-label{font-weight:750;color:#23445e;font-size:.9rem}
.mn-bar{display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));height:44px;border:2px solid #244b62;border-radius:5px;overflow:hidden;background:white;box-sizing:border-box}
.mn-segment{background:#f5f8fa;border-right:1px solid #708e9f;box-sizing:border-box;min-width:0}
.mn-segment:last-child{border-right:0}.mn-segment.mn-shaded{background:#137f78}
.mn-band{display:flex;height:44px;border:2px solid #244b62;border-radius:5px;overflow:hidden;background:#f5f8fa;box-sizing:border-box}.mn-band span{height:100%;background:#137f78}
.mn-scale{display:grid;grid-template-columns:minmax(48px,1fr) minmax(72px,1.3fr) minmax(58px,1fr);gap:8px;max-width:410px;margin:12px auto;align-items:center;font-variant-numeric:tabular-nums}
.mn-stack{display:grid;grid-template-rows:1fr auto 1fr;gap:5px;text-align:center;align-items:center;min-width:0}
.mn-value{font-size:1.65rem;font-weight:750;color:#23445e;line-height:1.35;padding:5px 4px}
.mn-frac-rule{height:2px;background:#23445e;border-radius:1px;min-width:70%;margin:0 9px}
.mn-op-stack{display:grid;grid-template-rows:1fr auto 1fr;gap:5px;text-align:center;align-items:center}
.mn-op{font-size:1.05rem;font-weight:750;color:#075d55;background:#e5f2ee;border:1px solid #a7c6bc;border-radius:8px;padding:8px 4px}
.mn-op-mid{height:2px}.mn-title{font-size:.9rem;color:#23445e;font-weight:750;text-align:center;margin-top:5px}
.mn-equation{font-size:1.2rem;font-weight:750;color:#075d55;text-align:center;margin:.7rem 0}
.mn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:10px;margin:.7rem 0}
.mn-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}.mn-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.mn-explorer{max-width:760px;margin:1rem auto;padding:14px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.mn-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:.7rem 0}
.mn-field{flex:1;min-width:104px}
.mn-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.mn-explorer select,.mn-explorer input{font:inherit;width:100%;padding:10px 7px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.mn-explorer input{font-size:1.2rem;text-align:center;font-weight:750;min-width:0}
.mn-explorer input:disabled{background:#eef2f3;color:#667781}
.mn-explorer input[data-result="correct"]{border:2px solid #087c73;background:#e5f2ee;color:#075d55}
.mn-explorer input[data-result="wrong"]{border:2px solid #b17a23;background:#fff4e4}
.mn-button,.mn-reset{border:1px solid #087c73;background:#087c73;color:white;border-radius:8px;padding:10px 14px;min-height:43px;font-weight:750;font-size:.9rem;cursor:pointer}
.mn-reset{background:white;color:#23445e;border-color:#a8c6cc}
.mn-button:not(:disabled):hover{background:#086960}.mn-reset:not(:disabled):hover{background:#dceeea}
.mn-button:disabled,.mn-reset:disabled{opacity:.55;cursor:not-allowed}
.mn-button:focus-visible,.mn-reset:focus-visible,.mn-explorer select:focus-visible,.mn-explorer input:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.mn-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.mn-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.mn-feedback[data-outcome="correct"]{color:#075d55}.mn-feedback[data-outcome="retry"],.mn-feedback[data-outcome="error"]{color:#855617}
.mn-result-model[hidden]{display:none}.mn-result-model{border-top:1px solid #d9e4e8;padding-top:10px;margin-top:10px}
@media(max-width:420px){.mn-explorer{padding:10px}.mn-scale{gap:5px;grid-template-columns:minmax(40px,1fr) minmax(60px,1.2fr) minmax(52px,1fr)}.mn-value{font-size:1.4rem}.mn-op{font-size:.95rem;padding:8px 3px}.mn-bar-row{grid-template-columns:48px minmax(0,1fr);gap:5px}}


.mn-compare{max-width:480px;margin:12px auto;display:grid;grid-template-columns:minmax(52px,1fr) minmax(70px,1.25fr) minmax(52px,1fr);gap:8px;align-items:center}.mn-compare-fraction{display:grid;grid-template-rows:44px 2px 44px;align-items:center;text-align:center;gap:6px;min-width:0}.mn-compare-arrows{display:grid;grid-template-rows:44px 2px 44px;align-items:center;text-align:center;gap:6px}.mn-number{font-size:1.45rem;line-height:1;font-weight:750;color:#23445e;border:1px solid transparent;padding:8px 4px;border-radius:8px;box-sizing:border-box}.mn-known{background:#dceeea;border-color:#88b9ad;color:#075d55}.mn-missing{border:1.5px dashed #ae8552;background:#fff5e5;color:#855617}.mn-revealed{border:1px solid #087c73;background:#e5f2ee;color:#075d55}.mn-compare .mn-op{min-width:0;padding:6px 3px}.mn-compare .mn-op.mn-unknown-op{background:#f0f3f4;border-color:#d9e4e8;color:#526877}.mn-form-heading{color:#23445e;font-size:.98rem;font-weight:750;margin:.4rem 0}.mn-step{border-top:1px solid #d9e4e8;padding-top:10px;margin-top:9px}.mn-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px}.mn-counter{font-size:.85rem;color:#526877;font-weight:750}.mn-explorer input{font-size:1rem;text-align:left}.mn-chain{display:flex;justify-content:center;gap:12px;align-items:center;flex-wrap:wrap;margin:.9rem 0}.mn-chain-item{border:1px solid #adc4cc;border-radius:8px;background:white;padding:9px 13px;color:#23445e;font-size:1.35rem}.mn-chain-equal{font-weight:750;color:#075d55}.mn-arrow-note{font-size:.85rem;color:#526877;margin:.5rem 0;text-align:center}
@media(max-width:420px){.mn-compare{grid-template-columns:minmax(46px,1fr) minmax(65px,1.2fr) minmax(46px,1fr);gap:5px}.mn-compare-fraction,.mn-compare-arrows{grid-template-rows:40px 2px 40px}.mn-number{font-size:1.3rem}.mn-compare .mn-op{font-size:.92rem}}
</style>
<div class="knowledge-text">
<h3>Use the same scale relationship</h3>
<p>Equivalent fractions have the same value. Multiplying or dividing both parts by the same factor preserves the fraction. If one value is missing, compare the corresponding parts that are both known, then use that relationship to find the missing value.</p>
<div class="mn-model"><p><strong>Missing numerator: 3/5 = ?/20</strong></p><p>Compare the denominators: 5 × 4 = 20. Apply × 4 to the numerator.</p><div class="mn-compare" aria-label="Equivalent fractions 3 over 5 and 12 over 20; apply × 4 from left to right"><div class="mn-compare-fraction"><span class="mn-number">3</span><div class="mn-frac-rule"></div><span class="mn-number mn-known">5</span></div><div class="mn-compare-arrows"><div class="mn-op">× 4 →</div><div class="mn-op-mid">=</div><div class="mn-op">× 4 →</div></div><div class="mn-compare-fraction"><span class="mn-number mn-revealed">12</span><div class="mn-frac-rule"></div><span class="mn-number mn-known">20</span></div></div><p class="mn-arrow-note">The known denominators are highlighted. The missing numerator is 12.</p><p class="mn-equation"><span class="mn-fraction" aria-label="3 over 5"><span>3</span><span>5</span></span> = <span class="mn-fraction" aria-label="12 over 20"><span>12</span><span>20</span></span></p></div>
<div class="mn-model"><p><strong>Missing denominator: 4/7 = 20/?</strong></p><p>Compare the numerators: 4 × 5 = 20. Apply × 5 to the denominator.</p><div class="mn-compare" aria-label="Equivalent fractions 4 over 7 and 20 over 35; apply × 5 from left to right"><div class="mn-compare-fraction"><span class="mn-number mn-known">4</span><div class="mn-frac-rule"></div><span class="mn-number">7</span></div><div class="mn-compare-arrows"><div class="mn-op">× 5 →</div><div class="mn-op-mid">=</div><div class="mn-op">× 5 →</div></div><div class="mn-compare-fraction"><span class="mn-number mn-known">20</span><div class="mn-frac-rule"></div><span class="mn-number mn-revealed">35</span></div></div><p class="mn-arrow-note">The known numerators are highlighted. The missing denominator is 35.</p><p class="mn-equation"><span class="mn-fraction" aria-label="4 over 7"><span>4</span><span>7</span></span> = <span class="mn-fraction" aria-label="20 over 35"><span>20</span><span>35</span></span></p></div>
<h3>Scale down or work backwards</h3>
<div class="mn-grid"><div class="mn-card"><strong>Missing value on the right</strong><p>18/30 = ?/5</p><p>30 ÷ 6 = 5. Divide the numerator by 6: 18 ÷ 6 = 3.</p><p class="mn-equation"><span class="mn-fraction" aria-label="18 over 30"><span>18</span><span>30</span></span> = <span class="mn-fraction" aria-label="3 over 5"><span>3</span><span>5</span></span></p></div><div class="mn-card"><strong>Missing value on the left</strong><p>?/24 = 5/8</p><p>24 ÷ 3 = 8. Work backwards from 5: 5 × 3 = 15.</p><p class="mn-equation"><span class="mn-fraction" aria-label="15 over 24"><span>15</span><span>24</span></span> = <span class="mn-fraction" aria-label="5 over 8"><span>5</span><span>8</span></span></p></div></div>
<h3>What if a whole-number scale factor does not link the known values directly?</h3>
<p>For 6/10 = ?/15, the denominators 10 and 15 are not linked by a single multiplication or division by a whole number greater than 1. Simplify the known fraction, then generate a fraction with the required denominator.</p>
<div class="mn-model"><div class="mn-chain"><span class="mn-chain-item"><span class="mn-fraction" aria-label="6 over 10"><span>6</span><span>10</span></span></span><span class="mn-chain-equal">=</span><span class="mn-chain-item"><span class="mn-fraction" aria-label="3 over 5"><span>3</span><span>5</span></span></span><span class="mn-chain-equal">=</span><span class="mn-chain-item"><span class="mn-fraction" aria-label="9 over 15"><span>9</span><span>15</span></span></span></div><p class="mn-equation">First ÷ 2, then × 3.</p><p>6/10 = 3/5 = 9/15. The missing numerator is 9.</p></div>
<h3>Practise finding the missing value</h3>
<p>For each question, compare the two known parts from left to right. Choose the operation and enter its whole-number factor. Once you identify the relationship, calculate the missing numerator or denominator. If the missing value is on the left, work backwards.</p>
<div id="mn-explorer" class="mn-explorer">
<div class="mn-screen"><p id="mn-position" class="mn-counter" aria-live="polite">Question 1 of 32</p>
<div class="mn-compare" aria-label="Fraction equivalence with a missing value"><div class="mn-compare-fraction"><span id="mn-ln" class="mn-number"></span><div class="mn-frac-rule"></div><span id="mn-ld" class="mn-number"></span></div><div class="mn-compare-arrows"><span id="mn-arrow-n" class="mn-op mn-unknown-op">? →</span><div class="mn-op-mid">=</div><span id="mn-arrow-d" class="mn-op mn-unknown-op">? →</span></div><div class="mn-compare-fraction"><span id="mn-rn" class="mn-number"></span><div class="mn-frac-rule"></div><span id="mn-rd" class="mn-number"></span></div></div>
<p id="mn-compare-text" class="mn-form-heading"></p>
<form id="mn-scale-form" novalidate><div class="mn-controls"><div class="mn-field"><label for="mn-op">Left-to-right operation</label><select id="mn-op"><option value="">Choose operation</option><option value="multiply">Multiply (×)</option><option value="divide">Divide (÷)</option></select></div><div class="mn-field"><label for="mn-factor">Whole-number factor</label><input id="mn-factor" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><button class="mn-button" type="submit">Check scale</button></div></form>
<p id="mn-scale-feedback" class="mn-feedback" role="status" aria-live="polite"></p>
<div class="mn-step"><p id="mn-value-hint" class="mn-form-heading"></p><form id="mn-value-form" novalidate><div class="mn-controls"><div class="mn-field"><label for="mn-value">Missing value</label><input id="mn-value" type="text" inputmode="numeric" maxlength="3" autocomplete="off" disabled></div><button id="mn-check-value" class="mn-button" type="submit" disabled>Check value</button></div></form><p id="mn-value-feedback" class="mn-feedback" role="status" aria-live="polite">Find the scale factor first.</p></div></div>
<div class="mn-actions"><button id="mn-prev" type="button" class="mn-reset">Previous question</button><button id="mn-reset" type="button" class="mn-reset">Start again</button><button id="mn-next" type="button" class="mn-button">Next question</button></div>
<noscript><p class="mn-note">The interactive activity requires JavaScript. Use the static worked examples instead.</p></noscript></div>
<h3>Check your answer</h3>
<ol><li>Did you compare numerators with numerators, or denominators with denominators?</li><li>Did you use the same scaling relationship between both corresponding parts?</li><li>Did you work in the correct direction? If you needed to work backwards, did you reverse the operation?</li><li>Are the two completed fractions equivalent?</li></ol>
<div class="warning"><strong>Common mistake:</strong> using addition or subtraction. For example, 3/5 is not equivalent to 18/20 just because 15 was added to both parts. Multiply or divide both parts by the same factor.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall generating equivalent fractions and simplifying a fraction by dividing both parts by a common factor.</p></div>
</div>
<script>
(function(){
'use strict';
const seeds=[[2,3,4],[3,5,3],[4,7,5],[5,8,3],[3,4,6],[2,9,4],[5,6,7],[7,10,4]];
function problem(n,d,k,dir,missing){
 if(![n,d,k].every(Number.isSafeInteger)||n<1||n>=d||k<2||!['multiply','divide'].includes(dir)||!Number.isInteger(missing)||missing<0||missing>3)throw Error('Invalid question.');
 const vals=dir==='multiply'?[n,d,n*k,d*k]:[n*k,d*k,n,d];
 const pair=missing%2===0?[1,3]:[0,2];
 return {vals,dir,k,missing,pair,answer:vals[missing]};
}
// Interleave all four missing positions and both directions, and avoid exact repeated questions.
const bank=[];const used=new Set();
for(let round=0;round<8;round++)for(let pos=0;pos<4;pos++){
 const [n,d,k]=seeds[(round+pos*3)%seeds.length],dir=(round+pos)%2===0?'multiply':'divide';
 const p=problem(n,d,k,dir,pos),key=p.vals.join(',')+'|'+pos;
 if(!used.has(key)){bank.push(p);used.add(key);}
}
function read(raw){const s=String(raw).trim();return /^\d{1,3}$/.test(s)&&Number(s)>0?Number(s):null;}
function gradeScale(p,op,raw){
 const k=read(raw),[a,b]=p.pair.map(i=>p.vals[i]);
 if(!['multiply','divide'].includes(op)||k===null||k<2)return {status:'invalid',message:'Choose multiply or divide and enter a whole-number factor greater than 1.'};
 if(op!==p.dir||k!==p.k){
  return {status:'retry',message:'Compare '+a+' and '+b+' from left to right. Which operation and factor turn '+a+' into '+b+' exactly?'};
 }
 return {status:'correct',message:'Correct. '+a+' '+(p.dir==='multiply'?'×':'÷')+' '+p.k+' = '+b+'. Use the same relationship between the other two values.'};
}
function gradeValue(p,raw){
 const n=read(raw);if(n===null)return {status:'invalid',message:'Enter a positive whole number.'};
 if(n===p.answer)return {status:'correct',message:'Correct. '+p.vals[0]+'/'+p.vals[1]+' = '+p.vals[2]+'/'+p.vals[3]+'. The fractions are equivalent.'};
 return {status:'retry',message:'Use the '+(p.missing<2?'reverse ':'')+'operation on the known '+(p.missing%2===0?'numerator':'denominator')+'. Both fractions must use the same relationship.'};
}
if(typeof module==='object'&&module.exports)module.exports={problem,bank,gradeScale,gradeValue};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('mn-explorer');if(!panel||panel.dataset.ready==='true')return;
 const get=id=>panel.querySelector('#mn-'+id);
 const vals=['ln','ld','rn','rd'].map(get),arrows=['arrow-n','arrow-d'].map(get),position=get('position'),compareText=get('compare-text'),op=get('op'),factor=get('factor'),scaleForm=get('scale-form'),scaleFeedback=get('scale-feedback'),valueForm=get('value-form'),value=get('value'),checkValue=get('check-value'),valueFeedback=get('value-feedback'),valueHint=get('value-hint'),prev=get('prev'),next=get('next'),reset=get('reset');
 if([...vals,...arrows,position,compareText,op,factor,scaleForm,scaleFeedback,valueForm,value,checkValue,valueFeedback,valueHint,prev,next,reset].some(x=>!x))return;
 panel.dataset.ready='true';let index=0,scaleOK=false,solved=false;
 const say=(el,msg,status='')=>{el.textContent=msg;el.dataset.outcome=status;};
 function drawEquation(){
  const p=bank[index];
  vals.forEach((e,i)=>{
   const missing=i===p.missing,known=p.pair.includes(i);
   e.textContent=missing&&!solved?'?':String(p.vals[i]);
   e.className='mn-number'+(missing?(solved?' mn-revealed':' mn-missing'):known?' mn-known':'');
   const side=i<2?'Left':'Right',kind=i%2===0?'numerator':'denominator';
   e.setAttribute('aria-label',side+' '+kind+': '+(missing&&!solved?'missing':p.vals[i]));
  });
  for(const arrow of arrows){arrow.textContent=scaleOK?(p.dir==='multiply'?'×':'÷')+' '+p.k+' →':'? →';arrow.className='mn-op'+(scaleOK?'':' mn-unknown-op');}
 }
 function clearValue(){
  solved=false;value.value='';value.removeAttribute('aria-invalid');value.disabled=checkValue.disabled=true;valueHint.textContent='';
  say(valueFeedback,'Find the scale factor first.');
 }
 function draw(){
  const p=bank[index];scaleOK=false;op.value='';factor.value='';factor.removeAttribute('aria-invalid');op.removeAttribute('aria-invalid');clearValue();drawEquation();
  const [a,b]=p.pair.map(i=>p.vals[i]),kind=p.missing%2===0?'denominators':'numerators';
  position.textContent='Question '+(index+1)+' of '+bank.length;
  compareText.textContent='Compare the known '+kind+': '+a+' to '+b+' from left to right.';
  say(scaleFeedback,'Choose the operation and factor that link the known values.');
  prev.disabled=index===0;next.disabled=index===bank.length-1;
 }
 function editScale(){scaleOK=false;clearValue();factor.removeAttribute('aria-invalid');op.removeAttribute('aria-invalid');drawEquation();say(scaleFeedback,'Check the operation and factor.');}
 op.addEventListener('change',editScale);factor.addEventListener('input',editScale);
 scaleForm.addEventListener('submit',ev=>{
  ev.preventDefault();const p=bank[index],g=gradeScale(p,op.value,factor.value);clearValue();scaleOK=g.status==='correct';drawEquation();
  if(!scaleOK){say(scaleFeedback,g.message,g.status==='invalid'?'error':'retry');return;}
  say(scaleFeedback,g.message,'correct');value.disabled=checkValue.disabled=false;
  if(p.missing<2){const symbol=p.dir==='multiply'?'÷':'×';valueHint.textContent='The missing value is on the left. Work backwards from '+p.vals[p.missing+2]+': '+symbol+' '+p.k+'.';}
  else{const symbol=p.dir==='multiply'?'×':'÷';valueHint.textContent='The missing value is on the right. Apply '+symbol+' '+p.k+' to '+p.vals[p.missing-2]+'.';}
  say(valueFeedback,'Enter the missing whole number.');
 });
 value.addEventListener('input',()=>{solved=false;value.removeAttribute('aria-invalid');drawEquation();say(valueFeedback,'Check the missing value.');});
 valueForm.addEventListener('submit',ev=>{
  ev.preventDefault();if(!scaleOK)return;const g=gradeValue(bank[index],value.value);solved=g.status==='correct';drawEquation();if(g.status==='invalid')value.setAttribute('aria-invalid','true');else value.removeAttribute('aria-invalid');say(valueFeedback,g.message,g.status==='invalid'?'error':g.status);
 });
 prev.addEventListener('click',()=>{if(index>0){index--;draw();}});next.addEventListener('click',()=>{if(index<bank.length-1){index++;draw();}});reset.addEventListener('click',draw);draw();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
