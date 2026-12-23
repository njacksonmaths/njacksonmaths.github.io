---
layout: skill
title: Simplifying to Lowest Terms
skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--simplifying-to-lowest-terms
objective: Simplify a fraction to its lowest terms by dividing numerator and denominator by common factors until no common factor greater than 1 remains.
hero:
  left: 24/36
  right: 2/3
  caption: Divide both parts by their highest common factor, 12
video_id: ''
video_title: Simplifying fractions to their lowest terms
video_plan:
- Retrieve equivalent fractions and explain that simplifying means reducing both the numerator and denominator without changing the fraction’s value.
- Use fraction bars to show that 12/18, 6/9 and 2/3 shade the same proportion.
- Model repeated division by common factors until the numerator and denominator share no common factor greater than 1.
- 'Connect the one-step method to the HCF: dividing both parts by their HCF gives the fraction in lowest terms.'
- Identify fractions already in lowest terms, and explain why an equivalent fraction is not necessarily the simplest fraction.
examples:
- heading: Simplify in one step
  prompt: Simplify 8/12 to its lowest terms.
  steps:
  - 8 and 12 share the factor 4.
  - 'Divide both parts by 4: 8 ÷ 4 = 2 and 12 ÷ 4 = 3.'
  - 2 and 3 have no common factor other than 1.
  answer: 2/3
  note: 2/3 is equivalent to 8/12 and is in its lowest terms.
- heading: Simplify in repeated steps
  prompt: Simplify 24/36 to its lowest terms.
  steps:
  - Divide both parts by 2 to get 12/18.
  - Divide both parts by 2 again to get 6/9.
  - Divide both parts by 3 to get 2/3.
  - 2 and 3 have no common factor greater than 1, so stop.
  answer: 2/3
  note: 12/18 and 6/9 are equivalent to the original fraction, but neither is yet in lowest terms.
- heading: Use the HCF to simplify in one step
  prompt: Simplify 84/132 to its lowest terms.
  steps:
  - 84 = 2² × 3 × 7 and 132 = 2² × 3 × 11.
  - The highest common factor is 2² × 3 = 12.
  - 84 ÷ 12 = 7 and 132 ÷ 12 = 11.
  - 7 and 11 share only the factor 1.
  answer: 7/11
  note: Dividing by the HCF removes all shared prime factors at once.
- heading: Recognise a fraction that is already simplified
  prompt: Simplify 14/25 to its lowest terms.
  steps:
  - 'Factors of 14: 1, 2, 7, 14.'
  - 'Factors of 25: 1, 5, 25.'
  - The only common factor is 1. There is no common factor greater than 1 to divide by.
  answer: 14/25
  note: A fraction does not need to have prime numerator and denominator to be in lowest terms. They simply need to be coprime.
diagnostic:
- prompt: Which fraction is 18/24 written in lowest terms?
  options:
  - text: 9/12
    correct: false
    feedback: This fraction is equivalent, but 9 and 12 still share the factor 3.
  - text: 3/4
    correct: true
    feedback: Correct. Divide both parts by 6. The resulting numerator and denominator have HCF 1.
  - text: 6/8
    correct: false
    feedback: This fraction is equivalent, but both parts can still be divided by 2.
  - text: 9/24
    correct: false
    feedback: Only the numerator was divided. Both parts must be divided by the same factor.
- prompt: A pupil simplifies 12/20 to 6/10. What should they do next?
  options:
  - text: Stop, because both parts are smaller.
    correct: false
    feedback: Smaller numbers alone do not guarantee lowest terms.
  - text: Divide only the denominator by 2.
    correct: false
    feedback: Changing only one part changes the fraction’s value.
  - text: Divide both parts by 2 to get 3/5.
    correct: true
    feedback: Correct. 6 and 10 share the factor 2, and 3/5 is fully simplified.
  - text: Subtract 1 from both parts.
    correct: false
    feedback: Subtracting the same number does not generally preserve equivalence.
- prompt: Which statement is true of a fraction in its lowest terms?
  options:
  - text: The HCF of the numerator and denominator is 1.
    correct: true
    feedback: Correct. There is no common factor greater than 1.
  - text: The numerator and denominator are both prime.
    correct: false
    feedback: For example, 8/15 is fully simplified even though both parts are composite.
  - text: Both numbers must be odd.
    correct: false
    feedback: 2/3 is fully simplified even though the numerator is even.
  - text: The denominator must be less than 10.
    correct: false
    feedback: 14/25 is fully simplified because its parts are coprime.
practice:
- heading: Simplify using a common factor
  items:
  - prompt: Simplify 4/6 to its lowest terms.
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    solution: 'The HCF of 4 and 6 is 2. Divide both parts by 2: 4/6 = 2/3.'
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: Simplify 6/8 to its lowest terms.
    answer_type: fraction
    answer: 3/4
    required_form: simplest_form
    solution: 'Divide both parts by 2: 6/8 = 3/4. The numerator and denominator now have HCF 1.'
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: Simplify 12/20 to its lowest terms.
    answer_type: fraction
    answer: 3/5
    required_form: simplest_form
    solution: 12 and 20 share the factor 4. Divide both by 4 to get 3/5.
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: Simplify 14/35 to its lowest terms.
    answer_type: fraction
    answer: 2/5
    required_form: simplest_form
    solution: The highest common factor is 7. 14 ÷ 7 = 2 and 35 ÷ 7 = 5.
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
- heading: Simplify larger fractions
  items:
  - prompt: Simplify 18/24 to its lowest terms.
    answer_type: fraction
    answer: 3/4
    required_form: simplest_form
    solution: For example, divide both parts by 2 to get 9/12, then by 3 to get 3/4. Alternatively, divide by the HCF, 6.
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: Simplify 27/45 to its lowest terms.
    answer_type: fraction
    answer: 3/5
    required_form: simplest_form
    solution: Both parts divide by 9. 27 ÷ 9 = 3 and 45 ÷ 9 = 5.
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: Simplify 42/54 to its lowest terms.
    answer_type: fraction
    answer: 7/9
    required_form: simplest_form
    solution: The HCF is 6. Divide both parts by 6 to get 7/9.
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: Simplify 90/144 to its lowest terms.
    answer_type: fraction
    answer: 5/8
    required_form: simplest_form
    solution: '90 = 2 × 3² × 5; 144 = 2⁴ × 3². The HCF is 18. Divide both parts by 18: 5/8.'
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
- heading: Reason and use the simplest form in context
  items:
  - prompt: Write 13/20 in its lowest terms.
    answer_type: fraction
    answer: 13/20
    required_form: simplest_form
    solution: 13 and 20 share no factor greater than 1. The fraction is already in lowest terms.
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: 18 of the 48 pupils in a group choose option A. Write the fraction choosing option A in its lowest terms.
    answer_type: fraction
    answer: 3/8
    required_form: simplest_form
    solution: The fraction is 18/48. The HCF of 18 and 48 is 6, so 18/48 = 3/8.
    input_hint: Enter a fraction in its lowest terms, e.g. 3/4.
  - prompt: Maya divides both parts of 24/60 by 2 and gets 12/30. She says this is in lowest terms. Find the HCF of 12 and 30, then write the fraction in lowest terms.
    answer_type: multi_part
    parts:
    - label: HCF of 12 and 30
      answer_type: integer
      answer: '6'
    - label: Fraction in lowest terms
      answer_type: fraction
      answer: 2/5
      required_form: simplest_form
      input_hint: Enter a fraction in its lowest terms.
    solution: '12/30 is equivalent to 24/60, but it is not fully simplified. The HCF of 12 and 30 is 6. Divide both parts by 6: 12/30 = 2/5.'
  - prompt: Which fraction is already in its lowest terms?
    answer_type: choice
    answer: 14/25
    choices:
    - 21/35
    - 14/25
    - 16/24
    - 18/27
    solution: The HCFs of the numerator and denominator in each choice are 7, 1, 8 and 9 respectively. Only 14/25 has HCF 1.
challenge:
  prompt: Two pupils simplify 126/180. Aisha divides both parts by 6 to get 21/30. Ben divides both parts by 9 to get 14/20. They claim their different first steps will lead to different fractions in lowest terms. Investigate whether they are correct.
  answer_type: multi_part
  parts:
  - label: HCF of 126 and 180
    answer_type: integer
    answer: '18'
  - label: HCF of Aisha’s 21 and 30
    answer_type: integer
    answer: '3'
  - label: HCF of Ben’s 14 and 20
    answer_type: integer
    answer: '2'
  - label: Lowest-terms fraction reached by either pupil
    answer_type: fraction
    answer: 7/10
    required_form: simplest_form
    input_hint: Enter a fraction in its lowest terms.
  - label: Total division factor used on each original part
    answer_type: integer
    answer: '18'
  solution: |-
    126 = 2 × 3² × 7 and 180 = 2² × 3² × 5, so HCF = 2 × 3² = 18.
    Aisha: 126/180 → 21/30 (÷ 6) → 7/10 (÷ 3). The combined divisor is 6 × 3 = 18.
    Ben: 126/180 → 14/20 (÷ 9) → 7/10 (÷ 2). The combined divisor is 9 × 2 = 18.
    7 and 10 have HCF 1. Both pupils arrive at 7/10, the same lowest-terms fraction. Dividing by common factors in different orders preserves the fraction’s value; the combined divisor needed for lowest terms is the HCF.
related:
- kind: Prerequisite
  title: Generating Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--generating-equivalent-fractions
  description: Divide numerator and denominator by the same common factor.
- kind: Prerequisite
  title: Identifying Factors and Factor Pairs
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-factors-and-factor-pairs
  description: Identify divisors of whole numbers.
- kind: Related skill
  title: HCF by Listing Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-by-listing-factors
  description: Find the largest common factor for one-step simplification.
- kind: Next skill
  title: Finding Missing Numerators and Denominators
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--finding-missing-numerators-and-denominators
  description: Use equivalence to calculate a missing part of a fraction.
- kind: Related skill
  title: Simplifying Whole Number Ratios
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--ratio-notation-and-simplifying-ratios--simplifying-whole-number-ratios
  description: Divide all terms of a ratio by a common factor.
- kind: Related skill
  title: Simplifying Algebraic Fractions by Cancelling Factors
  skill_id: skill-algebra--algebraic-notation-and-expressions--algebraic-fractions--simplifying-algebraic-fractions-by-cancelling-factors
  description: Extend cancelling common factors to algebraic fractions.
---
<style>
.sl-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.sl-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.sl-fraction{display:inline-grid;vertical-align:middle;text-align:center;line-height:1.15;font-weight:750;min-width:1.35em;margin:0 .08em}
.sl-fraction span:first-child{border-bottom:1.6px solid currentColor;padding:0 .18em .1em}
.sl-fraction span:last-child{padding:.1em .18em 0}
.sl-pair{display:grid;gap:12px;margin:12px 0}
.sl-bar-row{min-width:0;display:grid;grid-template-columns:minmax(44px,76px) minmax(0,1fr);align-items:center;gap:8px}
.sl-bar-label{font-weight:750;color:#23445e;font-size:.9rem}
.sl-bar{display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));height:44px;border:2px solid #244b62;border-radius:5px;overflow:hidden;background:white;box-sizing:border-box}
.sl-segment{background:#f5f8fa;border-right:1px solid #708e9f;box-sizing:border-box;min-width:0}
.sl-segment:last-child{border-right:0}.sl-segment.sl-shaded{background:#137f78}
.sl-band{display:flex;height:44px;border:2px solid #244b62;border-radius:5px;overflow:hidden;background:#f5f8fa;box-sizing:border-box}.sl-band span{height:100%;background:#137f78}
.sl-scale{display:grid;grid-template-columns:minmax(48px,1fr) minmax(72px,1.3fr) minmax(58px,1fr);gap:8px;max-width:410px;margin:12px auto;align-items:center;font-variant-numeric:tabular-nums}
.sl-stack{display:grid;grid-template-rows:1fr auto 1fr;gap:5px;text-align:center;align-items:center;min-width:0}
.sl-value{font-size:1.65rem;font-weight:750;color:#23445e;line-height:1.35;padding:5px 4px}
.sl-frac-rule{height:2px;background:#23445e;border-radius:1px;min-width:70%;margin:0 9px}
.sl-op-stack{display:grid;grid-template-rows:1fr auto 1fr;gap:5px;text-align:center;align-items:center}
.sl-op{font-size:1.05rem;font-weight:750;color:#075d55;background:#e5f2ee;border:1px solid #a7c6bc;border-radius:8px;padding:8px 4px}
.sl-op-mid{height:2px}.sl-title{font-size:.9rem;color:#23445e;font-weight:750;text-align:center;margin-top:5px}
.sl-equation{font-size:1.2rem;font-weight:750;color:#075d55;text-align:center;margin:.7rem 0}
.sl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:10px;margin:.7rem 0}
.sl-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}.sl-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.sl-explorer{max-width:760px;margin:1rem auto;padding:14px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.sl-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:.7rem 0}
.sl-field{flex:1;min-width:104px}
.sl-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.sl-explorer select,.sl-explorer input{font:inherit;width:100%;padding:10px 7px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.sl-explorer input{font-size:1.2rem;text-align:center;font-weight:750;min-width:0}
.sl-explorer input:disabled{background:#eef2f3;color:#667781}
.sl-explorer input[data-result="correct"]{border:2px solid #087c73;background:#e5f2ee;color:#075d55}
.sl-explorer input[data-result="wrong"]{border:2px solid #b17a23;background:#fff4e4}
.sl-button,.sl-reset{border:1px solid #087c73;background:#087c73;color:white;border-radius:8px;padding:10px 14px;min-height:43px;font-weight:750;font-size:.9rem;cursor:pointer}
.sl-reset{background:white;color:#23445e;border-color:#a8c6cc}
.sl-button:not(:disabled):hover{background:#086960}.sl-reset:not(:disabled):hover{background:#dceeea}
.sl-button:disabled,.sl-reset:disabled{opacity:.55;cursor:not-allowed}
.sl-button:focus-visible,.sl-reset:focus-visible,.sl-explorer select:focus-visible,.sl-explorer input:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.sl-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.sl-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.sl-feedback[data-outcome="correct"]{color:#075d55}.sl-feedback[data-outcome="retry"],.sl-feedback[data-outcome="error"]{color:#855617}
.sl-result-model[hidden]{display:none}.sl-result-model{border-top:1px solid #d9e4e8;padding-top:10px;margin-top:10px}
@media(max-width:420px){.sl-explorer{padding:10px}.sl-scale{gap:5px;grid-template-columns:minmax(40px,1fr) minmax(60px,1.2fr) minmax(52px,1fr)}.sl-value{font-size:1.4rem}.sl-op{font-size:.95rem;padding:8px 3px}.sl-bar-row{grid-template-columns:48px minmax(0,1fr);gap:5px}}


.sl-chain{display:flex;flex-wrap:wrap;gap:9px;align-items:center;justify-content:flex-start;margin:.8rem 0}.sl-chain-fraction{border:1px solid #adc4cc;border-radius:8px;background:white;padding:9px 13px;color:#23445e;font-size:1.3rem}.sl-chain-op{font-weight:750;font-size:.85rem;color:#075d55;padding:4px 6px;text-align:center}.sl-chain-final{border-color:#087c73;background:#e5f2ee;color:#075d55}.sl-field-result{flex:1;min-width:90px}.sl-field-result label{min-height:2em}.sl-hint{font-size:.92rem;color:#526877;margin:.5rem 0}.sl-current{font-size:1.3rem;font-weight:750;color:#23445e;text-align:center;margin:.5rem 0}.sl-input-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:.8rem 0}.sl-input-row label{font-size:.8rem;min-height:2.2rem;display:flex;align-items:flex-end}.sl-fraction-value{font-size:1.2rem;font-weight:750;color:#23445e}
@media(max-width:420px){.sl-chain{gap:6px}.sl-chain-fraction{padding:6px 9px}.sl-chain-op{padding:3px 4px}.sl-input-row{gap:5px}.sl-input-row label{font-size:.72rem}.sl-input-row input{padding:7px 3px}}
</style>
<div class="knowledge-text">
<h3>What does simplifying a fraction mean?</h3>
<p>To simplify a fraction, divide both the numerator and denominator by the same common factor. The value of the fraction does not change. A fraction is in its <strong>lowest terms</strong> when its numerator and denominator have no common factor greater than 1. Their HCF is 1; they are <strong>coprime</strong>.</p>
<div class="sl-model"><p><strong>Compare these equivalent fraction bars.</strong></p><div class="sl-pair"><div class="sl-bar-row"><span class="sl-bar-label">12/18</span><div class="sl-bar" style="--parts:18" role="img" aria-label="12 of 18 equal parts shaded"><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span></div></div><div class="sl-bar-row"><span class="sl-bar-label">6/9</span><div class="sl-bar" style="--parts:9" role="img" aria-label="6 of 9 equal parts shaded"><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span></div></div><div class="sl-bar-row"><span class="sl-bar-label">2/3</span><div class="sl-bar" style="--parts:3" role="img" aria-label="2 of 3 equal parts shaded"><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment sl-shaded" aria-hidden="true"></span><span class="sl-segment" aria-hidden="true"></span></div></div></div><p class="sl-equation"><span class="sl-fraction" aria-label="12 over 18"><span>12</span><span>18</span></span> = <span class="sl-fraction" aria-label="6 over 9"><span>6</span><span>9</span></span> = <span class="sl-fraction" aria-label="2 over 3"><span>2</span><span>3</span></span></p><p>All three bars have the same proportion shaded. Only 2/3 is in lowest terms, because 2 and 3 have no shared factor greater than 1.</p></div>
<h3>Method 1: divide by common factors repeatedly</h3>
<p>Choose a common factor greater than 1. Divide both numerator and denominator by it. Keep going until there are no common factors greater than 1.</p>
<div class="sl-model"><div class="sl-chain"><span class="sl-chain-fraction"><span class="sl-fraction" aria-label="24 over 36"><span>24</span><span>36</span></span></span><span class="sl-chain-op">÷ 2 →</span><span class="sl-chain-fraction"><span class="sl-fraction" aria-label="12 over 18"><span>12</span><span>18</span></span></span><span class="sl-chain-op">÷ 2 →</span><span class="sl-chain-fraction"><span class="sl-fraction" aria-label="6 over 9"><span>6</span><span>9</span></span></span><span class="sl-chain-op">÷ 3 →</span><span class="sl-chain-fraction sl-chain-final"><span class="sl-fraction" aria-label="2 over 3"><span>2</span><span>3</span></span></span></div><p>At each arrow, divide <em>both</em> parts by the number shown. The first two reductions are not yet fully simplified. The final 2/3 is in lowest terms.</p></div>
<h3>Method 2: divide by the highest common factor</h3>
<p>Finding the HCF first lets you simplify in one step. The HCF of 24 and 36 is 12, so divide both numerator and denominator by 12.</p>
<div class="sl-model"><div class="sl-chain"><span class="sl-chain-fraction"><span class="sl-fraction" aria-label="24 over 36"><span>24</span><span>36</span></span></span><span class="sl-chain-op">÷ 12 →</span><span class="sl-chain-fraction sl-chain-final"><span class="sl-fraction" aria-label="2 over 3"><span>2</span><span>3</span></span></span></div><p class="sl-equation">24 ÷ 12 = 2 &nbsp; and &nbsp; 36 ÷ 12 = 3</p><p>Both methods reach the same fraction. Repeated division by 2, 2 and 3 has the same effect as dividing by 12 because 2 × 2 × 3 = 12.</p></div>
<div class="sl-grid"><div class="sl-card"><strong>Equivalent but not lowest terms</strong><p>12/20 = 6/10</p><p class="sl-note">6 and 10 have a common factor of 2, so simplify again.</p></div><div class="sl-card"><strong>Already in lowest terms</strong><p>8/15</p><p class="sl-note">The HCF of 8 and 15 is 1. Neither number has to be prime.</p></div></div>
<h3>Explore simplifying step by step</h3>
<p>Choose a positive numerator and denominator from 1 to 120, with the numerator no larger than the denominator. Enter a common factor greater than 1 and the new numerator and denominator. Repeat as needed. When you think the fraction is fully simplified, select Check lowest terms.</p>
<div id="sl-explorer" class="sl-explorer">
<form id="sl-start-form" novalidate><div class="sl-controls"><div class="sl-field"><label for="sl-start-n">Starting numerator</label><input id="sl-start-n" type="text" inputmode="numeric" maxlength="3" autocomplete="off" value="24"></div><div class="sl-field"><label for="sl-start-d">Starting denominator</label><input id="sl-start-d" type="text" inputmode="numeric" maxlength="3" autocomplete="off" value="36"></div><button type="submit" class="sl-button">Start fraction</button></div></form>
<div class="sl-screen"><div id="sl-current" class="sl-current"></div><div id="sl-chain" class="sl-chain" aria-live="polite" aria-label="Simplification steps"></div>
<form id="sl-form" novalidate><div class="sl-input-row"><div><label for="sl-divisor">Divide both parts by</label><input id="sl-divisor" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><div><label for="sl-answer-n">New numerator</label><input id="sl-answer-n" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div><div><label for="sl-answer-d">New denominator</label><input id="sl-answer-d" type="text" inputmode="numeric" maxlength="3" autocomplete="off"></div></div><div class="sl-controls"><button id="sl-check" class="sl-button" type="submit">Check reduction</button><button id="sl-finish" class="sl-button" type="button">Check lowest terms</button></div></form>
<div class="sl-controls"><button id="sl-hint" class="sl-reset" type="button">Show common factors</button><button id="sl-reset" class="sl-reset" type="button">Start again</button></div><p id="sl-hint-text" class="sl-hint" aria-live="polite"></p><p id="sl-feedback" class="sl-feedback" role="status" aria-live="polite"></p></div>
<p class="sl-note">Try 42/56, 84/120, 8/15 or 30/30. Compare simplifying step by step with dividing both parts by the HCF.</p><noscript><p class="sl-note">The interactive activity requires JavaScript. Use the worked examples and simplify fractions on paper.</p></noscript></div>
<h3>Check the final fraction</h3>
<ol><li>Have both parts been divided by the same factor at every step?</li><li>Is the final fraction equivalent to the original?</li><li>Is the HCF of the final numerator and denominator 1?</li></ol>
<div class="warning"><strong>Common mistake:</strong> stopping after one division, even though another common factor remains. Dividing by any common factor gives an equivalent fraction, but it is only in lowest terms when the HCF is 1.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to generate equivalent fractions using the same division factor for both parts. Retrieve common factors and the HCF of two whole numbers.</p></div>
</div>
<script>
(function(){
'use strict';
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
function valid(n,d){return Number.isSafeInteger(n)&&Number.isSafeInteger(d)&&n>=1&&n<=d&&d<=120;}
function factors(n,d){const g=gcd(n,d),f=[];for(let k=2;k<=g;k++)if(g%k===0)f.push(k);return f;}
function lowest(n,d){if(!valid(n,d))throw Error('Use positive whole numbers with numerator no larger than denominator, up to 120.');const g=gcd(n,d);return {n:n/g,d:d/g,g};}
function integer(raw){const s=String(raw).trim();return /^\d{1,3}$/.test(s)&&Number(s)>0?Number(s):null;}
function step(n,d,rawDiv,rawN,rawD){
 const k=integer(rawDiv),a=integer(rawN),b=integer(rawD);
 if(k===null||k<2)return {status:'invalid-divisor',message:'Enter a whole-number common factor greater than 1.'};
 if(n%k!==0||d%k!==0)return {status:'not-common',message:k+' does not divide '+(n%k!==0&&d%k!==0?'either part':n%k!==0?'the numerator':'the denominator')+' exactly. Choose a common factor.'};
 const expected={n:n/k,d:d/k},top=a===expected.n,bottom=b===expected.d;
 if(a===null||b===null)return {status:'invalid-answer',top,bottom,message:'Enter positive whole numbers for the new numerator and denominator.'};
 if(top&&bottom)return {status:'correct',top,bottom,k,...expected,message:'Correct. You divided both parts by '+k+', giving '+a+'/'+b+'. Check whether it can be reduced further.'};
 if(a*d===b*n)return {status:'form',top,bottom,message:'Your fraction is equivalent, but it does not result from dividing both parts by '+k+'. Check the specified division.'};
 return {status:'retry',top,bottom,message:top?'The numerator is correct. Check the denominator.':bottom?'The denominator is correct. Check the numerator.':'Divide both the numerator and denominator by '+k+'.'};
}
if(typeof module==='object'&&module.exports)module.exports={gcd,lowest,factors,step};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('sl-explorer');if(!panel||panel.dataset.ready==='true')return;
 const get=id=>panel.querySelector('#sl-'+id),startForm=get('start-form'),startN=get('start-n'),startD=get('start-d'),chain=get('chain'),current=get('current'),divisor=get('divisor'),answerN=get('answer-n'),answerD=get('answer-d'),form=get('form'),check=get('check'),finish=get('finish'),hint=get('hint'),hintText=get('hint-text'),reset=get('reset'),feedback=get('feedback');
 if([startForm,startN,startD,chain,current,divisor,answerN,answerD,form,check,finish,hint,hintText,reset,feedback].some(x=>!x))return;
 panel.dataset.ready='true';let state=null,history=[],done=false;
 const say=(msg,status='')=>{feedback.textContent=msg;feedback.dataset.outcome=status;};
 function el(tag,cls,text){const e=document.createElement(tag);e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
 function fraction(n,d,final=false){
  const wrap=el('span','sl-chain-fraction'+(final?' sl-chain-final':'')),f=el('span','sl-fraction');
  f.setAttribute('aria-label',n+' over '+d+(final?', lowest terms':''));f.append(el('span','',n),el('span','',d));wrap.append(f);return wrap;
 }
 function drawChain(){
  chain.replaceChildren();
  history.forEach((v,i)=>{if(i)chain.append(el('span','sl-chain-op','÷ '+v.k+' →'));chain.append(fraction(v.n,v.d,done&&i===history.length-1));});
  current.textContent=state?'Current fraction: '+state.n+'/'+state.d:'Choose a starting fraction.';
 }
 function clearFields(){
  for(const e of [divisor,answerN,answerD]){e.value='';e.dataset.result='';e.removeAttribute('aria-invalid');}
  hintText.textContent='';
 }
 function setEnabled(on){for(const e of [divisor,answerN,answerD,check,finish,hint])e.disabled=!on;reset.disabled=!state;}
 function clear(){
  state=null;history=[];done=false;clearFields();drawChain();setEnabled(false);
 }
 function start(){
  clear();const n=integer(startN.value),d=integer(startD.value);
  if(n===null||n>120){startN.setAttribute('aria-invalid','true');}else startN.removeAttribute('aria-invalid');
  if(d===null||d>120||d<n){startD.setAttribute('aria-invalid','true');}else startD.removeAttribute('aria-invalid');
  if(!valid(n,d)){say('Enter positive whole numbers from 1 to 120, with the numerator no larger than the denominator.','error');return;}
  state={n,d};history=[state];drawChain();setEnabled(true);say('Find a common factor greater than 1, or check whether the fraction is already in lowest terms.');
 }
 startForm.addEventListener('submit',ev=>{ev.preventDefault();start();});
 for(const e of [startN,startD])e.addEventListener('input',()=>{e.removeAttribute('aria-invalid');clear();say('Select Start fraction to load your new numbers.');});
 function edit(){for(const e of [divisor,answerN,answerD]){e.dataset.result='';e.removeAttribute('aria-invalid');}say('Check the common factor and the two division calculations.');}
 for(const e of [divisor,answerN,answerD])e.addEventListener('input',edit);
 form.addEventListener('submit',ev=>{
  ev.preventDefault();if(!state||done)return;
  const g=step(state.n,state.d,divisor.value,answerN.value,answerD.value);
  edit();
  if(g.status==='invalid-divisor'||g.status==='not-common'){divisor.setAttribute('aria-invalid','true');divisor.dataset.result='wrong';say(g.message,'retry');return;}
  divisor.dataset.result='correct';
  for(const [e,ok] of [[answerN,g.top],[answerD,g.bottom]]){e.dataset.result=ok?'correct':'wrong';if(!ok)e.setAttribute('aria-invalid','true');}
  if(g.status==='correct'){
   state={n:g.n,d:g.d,k:g.k};history.push(state);drawChain();clearFields();say(g.message,'correct');
  }else say(g.message,g.status==='invalid-answer'?'error':'retry');
 });
 finish.addEventListener('click',()=>{
  if(!state||done)return;
  if(gcd(state.n,state.d)===1){done=true;drawChain();clearFields();setEnabled(false);say('Correct. '+state.n+'/'+state.d+' is in lowest terms because its numerator and denominator have no common factor greater than 1.','correct');}
  else say('This fraction is equivalent to the original, but it is not yet in lowest terms. Find another common factor greater than 1.','retry');
 });
 hint.addEventListener('click',()=>{
  if(!state||done)return;const f=factors(state.n,state.d);
  hintText.textContent=f.length?'Common factors greater than 1: '+f.join(', ')+'. Choose one to divide both parts.':'There is no common factor greater than 1. Check whether the fraction is in lowest terms.';
 });
 reset.addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
