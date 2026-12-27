---
layout: skill
title: Ordering and Interpreting Standard Form
skill_id: skill-number--powers-roots-and-standard-form--standard-form--ordering-and-interpreting-standard-form
objective: Compare and order positive numbers in standard form, using exponents to determine magnitude and coefficients to break ties, and interpret the size represented by a power of ten.
hero:
  left: 8.4 × 10⁵
  right: 0.84 × 10⁶
  caption: They represent the same number. Both are less than 2.1 × 10⁶.
video_id: ''
video_title: Comparing and interpreting numbers in standard form
video_plan:
- Recall a × 10ⁿ with 1 ≤ a < 10 and integral n.
- Explain why a positive number in standard form lies between 10ⁿ inclusive and 10ⁿ⁺¹ exclusive.
- Compare positive exponents and compare negative exponents using their order on a number line.
- Compare coefficients when the exponents match, including decimal coefficients with different numbers of digits.
- Order several positive values in ascending and descending order; check that their original representations are retained.
- Interpret quantities in context, powers of ten, and calculator E notation.
examples:
- heading: Compare different positive exponents
  prompt: 'Which is greater: 8.4 × 10⁵ or 2.1 × 10⁶?'
  steps:
  - Both values are in standard form. Compare the exponents first.
  - 6 > 5, so the second number is greater.
  - 'Check by writing ordinary numbers: 840 000 < 2 100 000.'
  answer: 8.4 × 10⁵ < 2.1 × 10⁶
  note: The larger coefficient does not necessarily give the larger value.
- heading: Compare negative exponents
  prompt: Compare 3.2 × 10⁻⁴ and 8.1 × 10⁻⁵.
  steps:
  - The exponents are −4 and −5. Since −4 > −5, 10⁻⁴ is the larger power.
  - The values are 0.00032 and 0.000081 respectively.
  - 0.00032 > 0.000081.
  answer: 3.2 × 10⁻⁴ > 8.1 × 10⁻⁵
  note: A negative exponent does not make a positive number negative.
- heading: Compare equal powers of ten
  prompt: Order 6.03 × 10⁻⁷, 6.3 × 10⁻⁷ and 6.003 × 10⁻⁷ from smallest to greatest.
  steps:
  - All three exponents are −7. Compare the coefficients.
  - 'Write the coefficients to three decimal places: 6.030, 6.300 and 6.003.'
  - 6.003 < 6.030 < 6.300. Return to the original expressions.
  answer: 6.003 × 10⁻⁷ < 6.03 × 10⁻⁷ < 6.3 × 10⁻⁷
  note: Trailing zeros do not change a coefficient.
- heading: Interpret magnitude in context
  prompt: Two samples have masses 7.2 × 10⁻⁴ g and 1.5 × 10⁻³ g. Which sample is heavier, and between which consecutive powers of ten does its mass lie?
  steps:
  - Compare −4 and −3. The exponent −3 is greater.
  - The heavier sample has mass 1.5 × 10⁻³ g.
  - Since 1 ≤ 1.5 < 10, its mass is at least 10⁻³ g and less than 10⁻² g.
  answer: 1.5 × 10⁻³ g; 10⁻³ ≤ mass in g < 10⁻²
  note: The exponent gives the magnitude band, not the exact number.
diagnostic:
- prompt: 'Which number is greater: 9.9 × 10⁴ or 1.1 × 10⁵?'
  options:
  - text: 9.9 × 10⁴
    correct: false
    feedback: 9.9 is the larger coefficient, but the exponent is smaller.
  - text: 1.1 × 10⁵
    correct: true
    feedback: Correct. Exponent 5 is larger than exponent 4.
  - text: They are equal.
    correct: false
    feedback: The first is 99,000, the second is 110,000.
  - text: There is not enough information.
    correct: false
    feedback: Both are in standard form, so their exponents determine the order.
- prompt: Which is the smallest positive value?
  options:
  - text: 2 × 10⁻²
    correct: false
    feedback: This exponent is greater than −5.
  - text: 8 × 10⁻³
    correct: false
    feedback: This exponent is greater than −5.
  - text: 9 × 10⁻⁵
    correct: true
    feedback: Correct. −5 is the smallest exponent.
  - text: 1 × 10⁰
    correct: false
    feedback: This equals 1, larger than all the other values.
- prompt: Which interval contains 5.4 × 10⁻⁶?
  options:
  - text: 10⁻⁶ ≤ x < 10⁻⁵
    correct: true
    feedback: Correct. The coefficient is at least 1 and less than 10.
  - text: 10⁻⁷ ≤ x < 10⁻⁶
    correct: false
    feedback: 5.4 × 10⁻⁶ is larger than 10⁻⁶.
  - text: 10⁻⁵ ≤ x < 10⁻⁴
    correct: false
    feedback: 5.4 × 10⁻⁶ is smaller than 10⁻⁵.
  - text: 10⁵ ≤ x < 10⁶
    correct: false
    feedback: A negative exponent gives a small positive number.
practice:
- heading: Compare numbers in standard form
  items:
  - prompt: 'Choose the correct symbol: 4.6 × 10³ ? 3.9 × 10⁴.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: 'Compare the exponents first: 3 < 4. The coefficient cannot reverse the order of positive numbers in standard form with different exponents. Therefore 4.6 × 10³ < 3.9 × 10⁴.'
  - prompt: 'Choose the correct symbol: 2.8 × 10⁻³ ? 9.2 × 10⁻⁴.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '>'
    solution: 'Compare the exponents first: −3 > −4. The coefficient cannot reverse the order of positive numbers in standard form with different exponents. Therefore 2.8 × 10⁻³ > 9.2 × 10⁻⁴.'
  - prompt: 'Choose the correct symbol: 7.03 × 10⁻⁶ ? 7.3 × 10⁻⁶.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: <
    solution: 'The powers match, so compare the coefficients: 7.03 < 7.3. Therefore 7.03 × 10⁻⁶ < 7.3 × 10⁻⁶.'
  - prompt: 'Choose the correct symbol: 5.4 × 10⁵ ? 5.40 × 10⁵.'
    answer_type: choice
    choices:
    - <
    - '='
    - '>'
    answer: '='
    solution: 'The powers match, so compare the coefficients: 5.4 = 5.40. Therefore 5.4 × 10⁵ = 5.40 × 10⁵.'
- heading: Order four values
  items:
  - prompt: A = 3.5 × 10⁶; B = 8.4 × 10⁵; C = 1.2 × 10⁷; D = 3.05 × 10⁶. Order from smallest to greatest. Enter the letters in order, using commas.
    answer_type: text
    answer: B, D, A, C
    accepted:
    - BDAC
    - B,D,A,C
    - B D A C
    - B < D < A < C
    - B<D<A<C
    solution: 'Compare exponents first and coefficients when the powers match. 8.4 × 10⁵ < 3.05 × 10⁶ < 3.5 × 10⁶ < 1.2 × 10⁷. Order: B, D, A, C.'
    input_hint: 'For example: A, C, D, B.'
  - prompt: A = 5.4 × 10⁻⁴; B = 1.1 × 10⁻³; C = 9.5 × 10⁻⁵; D = 5.04 × 10⁻⁴. Order from smallest to greatest. Enter the letters in order, using commas.
    answer_type: text
    answer: C, D, A, B
    accepted:
    - CDAB
    - C,D,A,B
    - C D A B
    - C < D < A < B
    - C<D<A<B
    solution: 'Compare exponents first and coefficients when the powers match. 9.5 × 10⁻⁵ < 5.04 × 10⁻⁴ < 5.4 × 10⁻⁴ < 1.1 × 10⁻³. Order: C, D, A, B.'
    input_hint: 'For example: A, C, D, B.'
  - prompt: A = 9.8 × 10⁻¹; B = 1.2 × 10⁰; C = 1.03 × 10⁰; D = 4.1 × 10⁻². Order from greatest to smallest. Enter the letters in order, using commas.
    answer_type: text
    answer: B, C, A, D
    accepted:
    - BCAD
    - B,C,A,D
    - B C A D
    - B > C > A > D
    - B>C>A>D
    solution: 'Compare exponents first and coefficients when the powers match. 1.2 × 10⁰ > 1.03 × 10⁰ > 9.8 × 10⁻¹ > 4.1 × 10⁻². Order: B, C, A, D.'
    input_hint: 'For example: A, C, D, B.'
  - prompt: A = 6.8 × 10⁻⁷; B = 6.08 × 10⁻⁷; C = 6.008 × 10⁻⁷; D = 7.1 × 10⁻⁷. Order from greatest to smallest. Enter the letters in order, using commas.
    answer_type: text
    answer: D, A, B, C
    accepted:
    - DABC
    - D,A,B,C
    - D A B C
    - D > A > B > C
    - D>A>B>C
    solution: 'Compare exponents first and coefficients when the powers match. 7.1 × 10⁻⁷ > 6.8 × 10⁻⁷ > 6.08 × 10⁻⁷ > 6.008 × 10⁻⁷. Order: D, A, B, C.'
    input_hint: 'For example: A, C, D, B.'
- heading: Interpret magnitudes and apply in context
  items:
  - prompt: Which interval contains 2.7 × 10⁸?
    answer_type: choice
    choices:
    - 10⁷ ≤ x < 10⁸
    - 10⁸ ≤ x < 10⁹
    - 10⁹ ≤ x < 10¹⁰
    answer: 10⁸ ≤ x < 10⁹
    solution: 1 ≤ 2.7 < 10, so 10⁸ ≤ 2.7 × 10⁸ < 10⁹.
  - prompt: Three model lengths are A = 8.5 × 10⁻³ m, B = 1.2 × 10⁻² m and C = 1.15 × 10⁻² m. Which is longest?
    answer_type: choice
    choices:
    - A
    - B
    - C
    answer: B
    solution: 'B and C have the larger exponent, −2. Then compare the coefficients: 1.2 > 1.15. B is longest.'
  - prompt: A calculator shows 3.6E−5. Which ordinary decimal is equal to this?
    answer_type: choice
    choices:
    - '0.00036'
    - '0.000036'
    - '0.0000036'
    - '360000'
    answer: '0.000036'
    solution: 3.6E−5 means 3.6 × 10⁻⁵. Divide 3.6 by 100,000 to get 0.000036.
  - prompt: Which number is 100 times 6.4 × 10⁻⁶?
    answer_type: choice
    choices:
    - 6.4 × 10⁻⁸
    - 6.4 × 10⁻⁵
    - 6.4 × 10⁻⁴
    - 6.4 × 10⁴
    answer: 6.4 × 10⁻⁴
    solution: 'Multiply by 10², increasing the exponent by 2: −6 + 2 = −4.'
challenge:
  prompt: N = a × 10ⁿ, where a is a whole number from 1 to 9 and n is an integer. N lies strictly between 2.4 × 10⁻⁵ and 6.1 × 10⁻⁴. Find the smallest and greatest possible exponent n, the total number of possible values, and the smallest and greatest possible N in standard form.
  answer_type: multi_part
  parts:
  - label: Smallest possible n
    answer_type: integer
    answer: '-5'
    decimal_places: 0
  - label: Greatest possible n
    answer_type: integer
    answer: '-4'
    decimal_places: 0
  - label: Number of possible N values
    answer_type: integer
    answer: '13'
    decimal_places: 0
  - label: Smallest N
    answer_type: standard_form
    answer: 3*10^-5
  - label: Greatest N
    answer_type: standard_form
    answer: 6*10^-4
  solution: Any exponent below −5 gives a value below 2.4 × 10⁻⁵; any exponent above −4 gives a value greater than 6.1 × 10⁻⁴. For n = −5, a can be 3, 4, 5, 6, 7, 8 or 9 (7 values). For n = −4, a can be 1, 2, 3, 4, 5 or 6 (6 values). There are 7 + 6 = 13 possibilities. The smallest is 3 × 10⁻⁵ and the greatest is 6 × 10⁻⁴.
related:
- kind: Prerequisite
  title: Converting Large Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-large-numbers-to-standard-form
  description: Express large positive numbers in standard form.
- kind: Prerequisite
  title: Converting Small Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-small-numbers-to-standard-form
  description: Use negative powers of ten for numbers below 1.
- kind: Prerequisite
  title: Comparing and Ordering Integers
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-integers
  description: Compare positive and negative whole numbers, including exponents.
- kind: Prerequisite
  title: Comparing and Ordering Decimals
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--comparing-and-ordering-decimals
  description: Compare coefficients using place value.
- kind: Related skill
  title: Adding and Subtracting in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--adding-and-subtracting-in-standard-form
  description: Align powers of ten before combining coefficients.
- kind: Related skill
  title: Multiplying and Dividing in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--multiplying-and-dividing-in-standard-form
  description: Use index laws and adjust coefficients.
- kind: Related skill
  title: Changing Bases and Mixed Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--changing-bases-and-mixed-indices
  description: Rewrite equivalent powers.
- kind: Next skill
  title: Recognising Irrational Roots
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--recognising-irrational-roots
  description: Distinguish exact rational values from irrational roots.
---
<style>
.sf-card,.sf-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.sf-card{background:white}.sf-builder{background:#eef3f4;margin:12px 0}
.sf-card h4,.sf-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.sf-small{font-size:.88rem;color:#526877}
.sf-eq{font-size:clamp(1.1rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.sf-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.sf-rule .sf-eq{margin:6px 0;font-size:clamp(1.25rem,3.5vw,1.85rem)}
.sf-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.sf-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.sf-field select,.sf-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.sf-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.sf-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.sf-btn:disabled{opacity:.5;cursor:not-allowed}
.sf-btn:focus-visible,.sf-field input:focus-visible,.sf-field select:focus-visible,.sf-option:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.sf-layout,.sf-components{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.sf-operands{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:end;gap:8px;margin:8px 0}
.sf-operand{background:white;border:1px solid #c6dce0;border-radius:8px;padding:10px;min-width:0}
.sf-form-answer{display:flex;align-items:end;gap:8px;flex:1 1 240px;min-width:0;flex-wrap:wrap}
.sf-form-answer .sf-field{flex:1 1 80px}.sf-form-answer .sf-field.exponent{flex:1 1 60px}
.sf-form-answer .sf-multiplier{font-size:1.15rem;color:#23445e;font-weight:800;padding-bottom:8px;white-space:nowrap}
.sf-components{margin:10px 0;align-items:stretch}
.sf-component{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;text-align:center;padding:12px;min-width:0;color:#075d55}
.sf-component.second{background:#fff8e9;border-color:#e6c58a;color:#895812}
.sf-component strong{display:block;font-size:clamp(1.05rem,2.5vw,1.45rem);line-height:1.45;overflow-wrap:anywhere}
.sf-component span{display:block;font-size:.85rem;font-weight:700;color:#23445e;margin:4px 0}
.sf-metrics{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}
.sf-metric{background:white;border:1px solid #cbdcde;border-radius:7px;padding:6px;min-width:0}
.sf-metric strong{color:inherit;font-size:1.3rem}
.sf-band{font-size:.88rem;font-weight:700;overflow-wrap:anywhere}
.sf-coeff-track{height:12px;border:1px solid #a6bdc6;border-radius:6px;background:white;position:relative;margin:10px 4px 2px}
.sf-coeff-fill{position:relative;height:100%;background:#137f78;border-radius:5px;min-width:0}
.sf-coeff-fill:after{content:"";position:absolute;right:-3px;top:-4px;height:18px;width:6px;background:#075d55;border-radius:3px}
.sf-component.second .sf-coeff-fill{background:#bc7c22}.sf-component.second .sf-coeff-fill:after{background:#895812}
.sf-scale-labels{display:flex;justify-content:space-between;color:#526877;font-size:.8rem;margin:0 4px 10px}
.sf-ordinary{font-size:.96rem!important;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.sf-equation{display:block;text-align:center;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.05rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.5;overflow-wrap:anywhere}
.sf-status{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:8px;padding:10px;margin:10px 0;color:#075d55;font-weight:700}
.sf-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.sf-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.sf-question{text-align:center;font-size:clamp(1.2rem,3.5vw,1.8rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0;overflow-wrap:anywhere}
.sf-question:empty{display:none}
.sf-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr));gap:8px;margin:10px 0}
.sf-option{font:inherit;font-weight:700;color:#23445e;background:#fff;border:1px solid #a6bdc6;border-radius:8px;padding:10px;min-height:44px;white-space:normal;overflow-wrap:anywhere;cursor:pointer}
.sf-option.chosen{border:2px solid #08786f;background:#e4f4ef;color:#075d55;padding:9px}
.sf-option:disabled{cursor:default;opacity:.65}
.sf-option.chosen:disabled{opacity:1}
.sf-sequence{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.sf-sequence:empty{display:none}
.sf-slot{padding:9px;text-align:center;border:1px dashed #a6bdc6;border-radius:7px;min-height:46px;color:#526877;overflow-wrap:anywhere}
.sf-slot.filled{background:#e4f4ef;border:1px solid #a8d7ce;font-weight:700;color:#075d55}
.sf-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.sf-feedback[data-state=correct]{color:#075d55}.sf-feedback[data-state=retry]{color:#a63b25}
.sf-band-table{width:100%;border-collapse:separate;border-spacing:0;border:1px solid #c6dce0;border-radius:10px;overflow:hidden;background:white;margin:12px 0}
.sf-band-table th,.sf-band-table td{text-align:center;padding:8px;border-bottom:1px solid #d5e0e8;overflow-wrap:anywhere}
.sf-band-table th{font-size:.85rem;background:#e9f1f4;color:#23445e}.sf-band-table tr:last-child td{border-bottom:0}
.sf-band-table td:first-child{font-weight:750;color:#075d55}
.sf-builder [hidden]{display:none!important}
@media(max-width:670px){.sf-layout,.sf-operands{grid-template-columns:1fr}}
@media(max-width:520px){.sf-components{grid-template-columns:1fr}.sf-builder,.sf-card{padding:10px}.sf-btn{font-size:.86rem}.sf-band-table th,.sf-band-table td{padding:6px;font-size:.85rem}}
@media print{.sf-controls,.sf-feedback{display:none!important}}
</style>
<div class="knowledge-text">
<h3>The exponent tells us the magnitude band</h3>
<p>For a positive number in standard form, <strong>a × 10<sup>n</sup></strong>, the coefficient satisfies 1 ≤ a &lt; 10 and n is an integer. Because the coefficient is at least 1 and below 10, the value lies between two consecutive powers of ten.</p>
<div class="sf-rule"><p class="sf-eq">10<sup>n</sup> ≤ a × 10<sup>n</sup> &lt; 10<sup>n+1</sup></p><p>Each whole-number increase in the exponent represents a new magnitude band, ten times the previous one.</p></div>
<table class="sf-band-table"><thead><tr><th scope="col">Exponent</th><th scope="col">Value lies in</th><th scope="col">Example</th></tr></thead><tbody>
<tr><td>−4</td><td>0.0001 ≤ x &lt; 0.001</td><td>8.2 × 10⁻⁴ = 0.00082</td></tr><tr><td>−3</td><td>0.001 ≤ x &lt; 0.01</td><td>2.5 × 10⁻³ = 0.0025</td></tr><tr><td>0</td><td>1 ≤ x &lt; 10</td><td>7 × 10⁰ = 7</td></tr><tr><td>2</td><td>100 ≤ x &lt; 1000</td><td>4 × 10² = 400</td></tr><tr><td>3</td><td>1000 ≤ x &lt; 10,000</td><td>1.1 × 10³ = 1100</td></tr></tbody></table>
<p>The rows are selected examples, not equally spaced intervals. The power of ten determines which band the number is in, while the coefficient specifies its value within that band.</p>
<h3>Compare exponents first, then coefficients</h3>
<div class="sf-layout"><div class="sf-card"><h4>Different exponents</h4><p class="sf-eq">9.9 × 10⁴ &lt; 1.1 × 10⁵</p><p>Because 4 &lt; 5, the first number is smaller. Even a coefficient close to 10 cannot reach the next band.</p></div><div class="sf-card"><h4>Same exponent</h4><p class="sf-eq">6.03 × 10⁻⁷ &lt; 6.3 × 10⁻⁷</p><p>Both have exponent −7. Compare 6.03 and 6.30, using decimal place value.</p></div></div>
<p>Negative exponents still follow the usual integer order. For example, −3 &gt; −4, so any positive standard-form value with exponent −3 is greater than a value with exponent −4. This rule is for <strong>positive numbers already in standard form</strong>; rewrite any expression with a coefficient outside the required interval before comparing.</p>
<div class="sf-builder"><h4>Interactive comparison explorer</h4><p>Choose an example or enter two positive numbers in standard form. Look at the magnitude bands and the coefficients before revealing the comparison.</p>
<div class="sf-controls"><label class="sf-field" for="sf-preset">Example<select id="sf-preset"><option value="0" selected>Different positive exponents</option><option value="1">Different negative exponents</option><option value="2">Equal negative exponents</option><option value="3">Across a power-of-ten boundary</option><option value="4">Equal values</option><option value="5">Compare below 1 with 1</option><option value="6">Equal positive exponents</option><option value="7">Close coefficients</option><option value="custom">Custom comparison</option></select></label></div>
<form id="sf-custom-form" novalidate><div class="sf-operands">
<div class="sf-operand"><div class="sf-form-answer"><label class="sf-field" for="sf-a">Coefficient A<input id="sf-a" type="text" inputmode="decimal" maxlength="8" value="8.4"></label><span class="sf-multiplier">× 10<sup>?</sup></span><label class="sf-field exponent" for="sf-m">Exponent A<input id="sf-m" type="text" value="5" maxlength="4"></label></div></div>
<div class="sf-operand"><div class="sf-form-answer"><label class="sf-field" for="sf-b">Coefficient B<input id="sf-b" type="text" inputmode="decimal" maxlength="8" value="2.1"></label><span class="sf-multiplier">× 10<sup>?</sup></span><label class="sf-field exponent" for="sf-n">Exponent B<input id="sf-n" type="text" value="6" maxlength="4"></label></div></div></div><button type="submit" class="sf-btn">Apply values</button><p class="sf-small">Use coefficients from 1 up to (but not including) 10, and integer exponents from −12 to 12.</p><p id="sf-error" class="sf-error" role="status"></p></form>
<div class="sf-components">
<div class="sf-component"><span>Number A</span><strong id="sf-sfval-a">8.4 × 10⁵</strong><div class="sf-metrics"><div class="sf-metric"><span>Exponent</span><strong id="sf-exponent-a">5</strong></div><div class="sf-metric"><span>Coefficient</span><strong id="sf-coefficient-a">8.4</strong></div></div><div class="sf-band" id="sf-band-a">10⁵ ≤ value &lt; 10⁶</div><span>Coefficient within its own magnitude band</span><div class="sf-coeff-track" id="sf-track-a" role="img" aria-label="Coefficient 8.4 on a scale from 1 to 10"><div class="sf-coeff-fill" id="sf-bar-a" style="width:82.22%"></div></div><div class="sf-scale-labels"><span>1</span><span>10</span></div><span>Ordinary number</span><strong class="sf-ordinary" id="sf-ordinary-a">840000</strong></div>
<div class="sf-component second"><span>Number B</span><strong id="sf-sfval-b">2.1 × 10⁶</strong><div class="sf-metrics"><div class="sf-metric"><span>Exponent</span><strong id="sf-exponent-b">6</strong></div><div class="sf-metric"><span>Coefficient</span><strong id="sf-coefficient-b">2.1</strong></div></div><div class="sf-band" id="sf-band-b">10⁶ ≤ value &lt; 10⁷</div><span>Coefficient within its own magnitude band</span><div class="sf-coeff-track" id="sf-track-b" role="img" aria-label="Coefficient 2.1 on a scale from 1 to 10"><div class="sf-coeff-fill" id="sf-bar-b" style="width:12.22%"></div></div><div class="sf-scale-labels"><span>1</span><span>10</span></div><span>Ordinary number</span><strong class="sf-ordinary" id="sf-ordinary-b">2100000</strong></div>
</div>
<p class="sf-small">The two tracks show coefficients, not absolute number sizes. Only use them to compare values when the exponents match.</p><div class="sf-controls"><button type="button" class="sf-btn" id="sf-compare-reveal">Reveal comparison</button></div><div class="sf-equation" id="sf-result" aria-live="polite">8.4 × 10⁵ ? 2.1 × 10⁶</div><p class="sf-status" id="sf-reason" role="status">Compare the exponent cards first. If the exponents match, compare coefficients.</p></div>
<h3>When ordering several values</h3>
<p>Group the values by their exponents, then order the coefficients within each group. For ascending order, start with the smallest exponent. For descending order, start with the greatest exponent.</p>
<div class="sf-card"><p>For example, order 3.2 × 10⁻³, 9.4 × 10⁻⁴, 3.02 × 10⁻³ and 1.1 × 10⁻² from smallest to greatest.</p><p class="sf-eq">9.4 × 10⁻⁴ &lt; 3.02 × 10⁻³ &lt; 3.2 × 10⁻³ &lt; 1.1 × 10⁻²</p><p>First use −4 &lt; −3 &lt; −2. Within exponent −3, 3.02 &lt; 3.20.</p></div>
<h3>Interpret the size of a number</h3>
<p>A negative exponent describes a positive number below 1; a zero exponent describes a number from 1 inclusive to 10 exclusive; a positive exponent describes a number at least 10. Multiplying by 10 increases an exponent by one, and dividing by 10 decreases it by one, if the coefficient stays the same. For example, 6.4 × 10⁻⁵ is ten times 6.4 × 10⁻⁶. On a calculator, 6.4E−5 means 6.4 × 10⁻⁵.</p>
<h3>Practise comparing, ordering and interpreting</h3>
<div class="sf-builder"><div class="sf-controls"><label class="sf-field" for="sf-mode">Question type<select id="sf-mode"><option value="same">Compare equal powers</option><option value="different">Compare different powers</option><option value="order">Order four values</option><option value="interpret">Interpret magnitudes</option><option value="mixed" selected>Mixed practice</option></select></label><button type="button" id="sf-reset" class="sf-btn secondary">Reset practice</button></div>
<div class="sf-recall"><p id="sf-round" class="sf-small">Question 1</p><p id="sf-prompt"></p><div id="sf-question" class="sf-question" aria-live="polite"></div><div id="sf-choices" class="sf-options"></div><div class="sf-sequence" id="sf-sequence" aria-live="polite"></div><div class="sf-controls" id="sf-order-controls" hidden><button type="button" class="sf-btn secondary" id="sf-undo">Undo last selection</button><button type="button" class="sf-btn secondary" id="sf-clear">Clear order</button></div>
<div class="sf-controls"><button type="button" id="sf-check" class="sf-btn">Check answer</button><button type="button" id="sf-reveal" class="sf-btn secondary">Reveal answer</button><button id="sf-next" class="sf-btn" type="button" disabled>Next question</button></div><p id="sf-feedback" class="sf-feedback" role="status"></p><p id="sf-score" class="sf-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="sf-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> comparing coefficients before exponents; treating more negative exponents as larger; thinking a negative exponent means a negative number; comparing expressions that are not in standard form as though they were; reversing ascending and descending order.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall how to convert large and small numbers into standard form, and how to compare integers and decimals.</p></div>
</div>
<script>
(function(){
'use strict';
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(c=>c==='-'?'⁻':SUP[Number(c)]).join(''),minus=n=>String(n).replace('-','−'),sf=v=>(v.display??v.a)+' × 10'+sup(v.n);
function canonical(input){
 const s=String(input??'').trim().replace(/^\+/,'');if(s.length>40||!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return null;
 const [w,f='']=s.split('.'),whole=(w||'0').replace(/^0+(?=\d)/,'')||'0',frac=f.replace(/0+$/,'');return whole+(frac?'.'+frac:'');
}
function shift(s,k){
 const [w,f='']=s.split('.'),digits=w+f,p=w.length+k,raw=p<=0?'0.'+'0'.repeat(-p)+digits:p>=digits.length?digits+'0'.repeat(p-digits.length):digits.slice(0,p)+'.'+digits.slice(p);
 const [a,b='']=raw.split('.'),whole=a.replace(/^0+(?=\d)/,'')||'0',frac=b.replace(/0+$/,'');return whole+(frac?'.'+frac:'');
}
function val(a,n){
 const display=String(a).trim().replace(/^\+/,'');a=canonical(a);
 if(a===null||!(Number(a)>=1&&Number(a)<10)||a.length>8)throw Error('Use a coefficient from 1 up to (but not including) 10, with at most 6 decimal places.');
 if(!Number.isInteger(n)||Math.abs(n)>12)throw Error('Use a whole-number exponent from −12 to 12.');
 return {a,n,display,ordinary:shift(a,n)};
}
function decCmp(a,b){
 const [aw,af='']=a.split('.'),[bw,bf='']=b.split('.'),k=Math.max(af.length,bf.length),x=BigInt(aw+af.padEnd(k,'0')),y=BigInt(bw+bf.padEnd(k,'0'));return x<y?-1:x>y?1:0;
}
function cmp(a,b){return a.n!==b.n?Math.sign(a.n-b.n):decCmp(a.a,b.a);}
const sign=r=>r<0?'<':r>0?'>':'=';
function compare(a,b){
 const r=cmp(a,b),s=sign(r);
 return {r,s,reason:a.n!==b.n?'Compare the exponents first: '+minus(a.n)+' '+s+' '+minus(b.n)+'. For positive numbers in standard form, that determines the order.':r===0?'Both exponents and coefficients are equal. The two values are equal.':'The exponents match, so compare the coefficients: '+a.a+' '+s+' '+b.a+'.'};
}
const presets=[['8.4',5,'2.1',6],['3.2',-4,'8.1',-5],['6.03',-7,'6.3',-7],['9.99',2,'1',3],['1.25',0,'1.25',0],['2.3',-1,'1',0],['7.8',4,'7.08',4],['1.001',-3,'1',-3]];
function comparisonQuestions(){
 const rows1=[['2.3',4,'2.8',4],['7.5',-3,'7.05',-3],['4.2',0,'4.20',0],['1.09',7,'1.9',7],['8.04',-6,'8.004',-6],['9.1',2,'9.100',2],['3.75',-4,'3.57',-4],['6.02',5,'6.2',5],['1.001',-8,'1.0001',-8],['5.6',3,'5.600',3],['2.99',-5,'3',-5],['7.04',-2,'7.4',-2]];
 const rows2=[['8',4,'1.2',5],['3.1',-3,'9.9',-4],['9.99',-3,'1',-2],['1.1',7,'9.8',6],['4.2',-8,'1.1',-7],['8.6',-1,'1.1',0],['2.5',2,'7.9',-2],['1',-12,'9.9',-11],['4.7',6,'6.5',7],['9.5',-6,'2.2',-5],['3.2',-3,'8.7',-4],['1.02',1,'9.99',0]];
 const make=(rows,group)=>rows.map(([a,m,b,n],i)=>{const A=val(a,m),B=val(b,n),c=compare(A,B);return {id:group+i,group,type:'compare',prompt:'Choose the correct comparison symbol.',A,B,answer:c.s,explain:c.reason+' Therefore '+sf(A)+' '+c.s+' '+sf(B)+'.'};});
 return [...make(rows1,'same'),...make(rows2,'different')];
}
function orderingQuestions(){
 const rows=[
 [['3',5],['8',4],['1.2',6],['2.5',5]],
 [['9',-4],['1.1',-3],['4',-5],['5.2',-4]],
 [['6.03',7],['6.3',7],['5.9',7],['1',8]],
 [['1.2',0],['9.9',-1],['1.02',0],['2',-2]],
 [['9.1',-6],['1.01',-5],['9.01',-6],['7.4',-7]],
 [['2.4',3],['2.4',5],['2.4',1],['2.4',4]],
 [['3.02',-3],['3.2',-3],['3.002',-3],['3.22',-3]],
 [['1.2',-8],['8.7',-7],['7.8',-8],['1.1',-7]],
 [['8.05',6],['8.5',6],['9.8',5],['1',7]],
 [['9.99',-1],['1',0],['1.001',0],['9.98',-1]],
 [['4.6',2],['4.06',2],['9.99',1],['2',3]],
 [['2.1',-11],['9.9',-12],['1.09',-10],['3.2',-11]]
 ];
 return rows.map((row,i)=>{
  const values=row.map(([a,n],j)=>({...val(a,n),label:'ABCD'[j]})),descending=i%2===1,sorted=values.slice().sort((a,b)=>cmp(a,b)*(descending?-1:1));
  return {id:'order'+i,group:'order',type:'order',values,descending,prompt:'Select the four values from '+(descending?'greatest to smallest.':'smallest to greatest.'),answer:sorted.map(v=>v.label).join(''),explain:'Compare exponents first, then coefficients when powers match. '+sorted.map(v=>v.label+' ('+sf(v)+')').join(descending?' > ':' < ')+'.'};
 });
}
function interpretQuestions(){
 const rows=[
 {prompt:'Which value is less than 1?',options:['2.3 × 10³','1.5 × 10⁰','8.2 × 10⁻²','1 × 10⁵'],answer:2,explain:'A negative exponent and a coefficient at least 1 and less than 10 give a positive number below 1.'},
 {prompt:'Which value is at least 1 but less than 10?',options:['5.2 × 10⁻¹','7 × 10⁰','1 × 10¹','9.8 × 10⁴'],answer:1,explain:'10⁰ = 1, so 7 × 10⁰ = 7.'},
 {prompt:'Which interval contains 4.7 × 10⁶?',options:['10⁵ ≤ x < 10⁶','10⁶ ≤ x < 10⁷','10⁷ ≤ x < 10⁸','10⁴ ≤ x < 10⁵'],answer:1,explain:'The coefficient 4.7 is between 1 and 10, so the value lies from 10⁶ inclusive to 10⁷ exclusive.'},
 {prompt:'Which interval contains 8.1 × 10⁻⁵?',options:['10⁻⁶ ≤ x < 10⁻⁵','10⁻⁴ ≤ x < 10⁻³','10⁻⁵ ≤ x < 10⁻⁴','10⁵ ≤ x < 10⁶'],answer:2,explain:'The value lies from 10⁻⁵ inclusive to 10⁻⁴ exclusive. The more negative exponent gives the smaller positive power.'},
 {prompt:'Which is equal to 6.4 × 10⁻³?',options:['0.064','0.0064','0.00064','6400'],answer:1,explain:'Divide 6.4 by 1000 to obtain 0.0064.'},
 {prompt:'Which value is closest to 10⁴?',options:['2 × 10⁴','8 × 10³','1.5 × 10⁵','5 × 10²'],answer:1,explain:'Distances from 10,000 are 10,000; 2,000; 140,000; and 9,500. The closest is 8 × 10³.'},
 {prompt:'Two particle diameters are 8.2 × 10⁻⁶ m and 1.2 × 10⁻⁵ m. Which is larger?',options:['8.2 × 10⁻⁶ m','1.2 × 10⁻⁵ m','They are equal.'],answer:1,explain:'−5 > −6, so 1.2 × 10⁻⁵ m is larger despite its smaller coefficient.'},
 {prompt:'Tank A contains 3.6 × 10⁴ L; tank B contains 3.06 × 10⁴ L. Which contains more?',options:['Tank A','Tank B','Equal volumes'],answer:0,explain:'The powers match; 3.6 > 3.06.'},
 {prompt:'A calculator shows 7.4E−6. What is its value in ordinary decimal notation?',options:['0.000074','0.0000074','0.00000074','7400000'],answer:1,explain:'E−6 means × 10⁻⁶, so move the point six places left.'},
 {prompt:'Which value is ten times 3.2 × 10⁻⁴?',options:['3.2 × 10⁻⁵','3.2 × 10⁻³','3.2 × 10⁴','3.2 × 10⁻²'],answer:1,explain:'Multiplying by 10 increases the exponent by 1: −4 + 1 = −3.'},
 {prompt:'Which value is 100 times smaller than 5.6 × 10⁴ (that is, divided by 100)?',options:['5.6 × 10⁶','5.6 × 10³','5.6 × 10²','5.6 × 10⁰'],answer:2,explain:'Divide by 10², so the exponent decreases from 4 to 2.'},
 {prompt:'What does the negative exponent in 2.1 × 10⁻⁷ tell us?',options:['The value is negative.','The coefficient is negative.','The positive number is smaller than 1.','The value is greater than 10.'],answer:2,explain:'A negative exponent means a reciprocal power of ten, not a negative number.'}
 ];
 return rows.map((q,i)=>({...q,id:'interpret'+i,group:'interpret',type:'interpret'}));
}
function questions(mode){const all=[...comparisonQuestions(),...orderingQuestions(),...interpretQuestions()];return mode==='mixed'?all:all.filter(q=>q.group===mode);}
function grade(q,answer){
 if(answer===null||answer===undefined||answer===''||(q.type==='order'&&String(answer).length<4))return {state:'empty',message:q.type==='order'?'Select all four values in order first.':'Choose an answer first.'};
 const correct=answer===q.answer;
 return {state:correct?'correct':'retry',message:correct?'Correct! '+q.explain:q.type==='compare'?'Not quite. Compare exponents first; only compare coefficients if the exponents match.':q.type==='order'?'Check the exponents first, and the coefficients for any matching exponents. Check the requested direction.':'Not quite. Think about what the power of ten means for the size of the number.'};
}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={val,cmp,compare,shift,grade,questions,presets,sf};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function setup(){
 const by=id=>document.getElementById('sf-'+id),preset=by('preset');if(!preset)return;
 const a=by('a'),m=by('m'),b=by('b'),n=by('n'),error=by('error'),form=by('custom-form'),result=by('result'),reason=by('reason'),revealComparison=by('compare-reveal');
 let A,B;
 function render(){
  for(const [name,v] of [['a',A],['b',B]]){
   by('sfval-'+name).textContent=sf(v);by('exponent-'+name).textContent=minus(v.n);by('coefficient-'+name).textContent=v.a;by('ordinary-'+name).textContent=v.ordinary;
   by('band-'+name).textContent='10'+sup(v.n)+' ≤ value < 10'+sup(v.n+1);
   by('bar-'+name).style.width=((Number(v.a)-1)/9*100)+'%';
   by('track-'+name).setAttribute('aria-label','Coefficient '+v.a+' on a scale from 1 to 10; power of ten '+v.n);
  }
  result.textContent=sf(A)+' ? '+sf(B);reason.textContent='Compare the exponent cards first. If the exponents match, compare coefficients.';revealComparison.disabled=false;
 }
 function load(row){const [av,mv,bv,nv]=row;const x=val(av,mv),y=val(bv,nv);A=x;B=y;[a.value,m.value,b.value,n.value]=row.map(String);error.textContent='';render();}
 preset.addEventListener('change',()=>{if(preset.value!=='custom')load(presets[Number(preset.value)]);});
 for(const x of [a,m,b,n])x.addEventListener('input',()=>{preset.value='custom';});
 form.addEventListener('submit',e=>{e.preventDefault();try{
  const mt=m.value.trim().replace('−','-'),nt=n.value.trim().replace('−','-');
  if(!/^[-+]?\d+$/.test(mt)||!/^[-+]?\d+$/.test(nt))throw Error('Enter both exponents as whole numbers.');
  load([a.value,+mt,b.value,+nt]);preset.value='custom';
 }catch(e){error.textContent=e.message;}});
 revealComparison.addEventListener('click',()=>{const c=compare(A,B);result.textContent=sf(A)+' '+c.s+' '+sf(B);reason.textContent=c.reason;revealComparison.disabled=true;});
 load(presets[0]);
 const mode=by('mode'),round=by('round'),prompt=by('prompt'),question=by('question'),choices=by('choices'),sequence=by('sequence'),orderControls=by('order-controls'),undo=by('undo'),clear=by('clear'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,item,selected=null,ordered=[],attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.textContent=message;feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function drawOptions(){
  choices.replaceChildren();sequence.replaceChildren();orderControls.hidden=item.type!=='order';
  const options=item.type==='compare'?['<','=','>'].map(s=>({label:s,value:s})):item.type==='interpret'?item.options.map((s,j)=>({label:s,value:j})):item.values.map(v=>({label:v.label+' · '+sf(v),value:v.label}));
  for(const [index,option] of options.entries()){
   const chosen=item.type==='order'?ordered.includes(option.value):selected===option.value;
   const button=el('button','sf-option'+(chosen?' chosen':''),option.label);button.type='button';button.disabled=finished||(item.type==='order'&&chosen);button.setAttribute('aria-pressed',String(chosen));
   button.addEventListener('click',()=>{if(finished)return;if(item.type==='order'){if(!ordered.includes(option.value))ordered.push(option.value);}else selected=option.value;say('');drawOptions();const focusTarget=item.type==='order'?(Array.from(choices.children).find(b=>!b.disabled)||check):choices.children[index];focusTarget?.focus();});
   choices.append(button);
  }
  if(item.type==='order'){
   for(let j=0;j<4;j++){const letter=ordered[j],v=item.values.find(x=>x.label===letter);const chip=el('div','sf-slot'+(v?' filled':''),v?letter+' · '+sf(v):'Position '+(j+1));sequence.append(chip);}
  }
  undo.disabled=clear.disabled=finished||ordered.length===0;
  check.disabled=finished;
 }
 function nextItem(){item=pool[i];prompt.textContent=item.prompt;question.textContent=item.type==='compare'?sf(item.A)+' ? '+sf(item.B):'';selected=null;ordered=[];attempted=finished=false;next.disabled=true;reveal.disabled=false;say('');drawOptions();update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 function lock(){finished=true;reveal.disabled=true;drawOptions();}
 undo.addEventListener('click',()=>{if(!finished){ordered.pop();say('');drawOptions();}});
 clear.addEventListener('click',()=>{if(!finished){ordered=[];say('');drawOptions();}});
 check.addEventListener('click',()=>{if(finished)return;const g=grade(item,item.type==='order'?ordered.join(''):selected);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct')lock();});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);if(item.type==='order')ordered=item.answer.split('');else selected=item.answer;say(item.explain);lock();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
