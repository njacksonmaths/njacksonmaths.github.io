---
layout: skill
title: Converting Pure Recurring Decimals to Fractions
skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-pure-recurring-decimals-to-fractions
objective: Convert a decimal whose recurring block starts immediately after the decimal point into an exact fraction using multiplication, subtraction and simplification.
hero:
  left: 0.2̇7̇
  right: 3/11
  caption: Eliminate the recurring decimal digits.
video_id: ''
video_title: Converting pure recurring decimals to fractions
video_plan:
- Recall dot notation. Explain that a pure recurring decimal has a repeating block starting immediately after the decimal point.
- 'Model 0.6̇: let x equal the decimal, multiply by 10, subtract x, solve 9x = 6 and simplify to 2/3.'
- 'Model 0.2̇7̇: multiply by 100 because the block has two digits. Subtract x and simplify 27/99 to 3/11.'
- Include a leading zero in the recurring block, such as 0.0̇9̇, and a three-digit block.
- Extend to a whole-number part, for example 2.3̇6̇. Subtract the whole parts as well as the repeating decimal parts.
- Explain why the unsimplified denominator consists of as many 9s as the block has digits. Check the final fraction is in lowest terms.
examples:
- heading: One recurring digit
  prompt: Convert 0.6̇ to a fraction in lowest terms.
  steps:
  - Let x = 0.6̇ = 0.666….
  - 'Multiply by 10 because the repeating block contains 1 digit: 10x = 6.666….'
  - Subtract x = 0.666… from 10x = 6.666…. The identical recurring decimal parts cancel.
  - 9x = 6, so x = 6/9.
  - 'Divide numerator and denominator by their highest common factor, 3: 6/9 = 2/3.'
  answer: 2/3
  note: Multiplying by 10 shifts one digit. The recurring tail stays the same.
- heading: Two recurring digits
  prompt: Convert 0.2̇7̇ to a fraction in lowest terms.
  steps:
  - Let x = 0.2̇7̇ = 0.272727….
  - 'Multiply by 100 because the repeating block contains 2 digits: 100x = 27.272727….'
  - Subtract x = 0.272727… from 100x = 27.272727…. The identical recurring decimal parts cancel.
  - 99x = 27, so x = 27/99.
  - 'Divide numerator and denominator by their highest common factor, 9: 27/99 = 3/11.'
  answer: 3/11
  note: Multiplying by 100 shifts two digits, so subtraction eliminates the recurring part.
- heading: A recurring block containing zero
  prompt: Convert 0.0̇9̇ to a fraction in lowest terms.
  steps:
  - Let x = 0.0̇9̇ = 0.090909….
  - 'Multiply by 100 because the repeating block contains 2 digits: 100x = 9.090909….'
  - Subtract x = 0.090909… from 100x = 9.090909…. The identical recurring decimal parts cancel.
  - 99x = 9, so x = 9/99.
  - 'Divide numerator and denominator by their highest common factor, 9: 9/99 = 1/11.'
  answer: 1/11
  note: The repeating block is 09, which has two digits. Use 100, not 10.
- heading: A decimal greater than one
  prompt: Convert 2.3̇6̇ to a fraction in lowest terms.
  steps:
  - Let x = 2.3̇6̇ = 2.363636….
  - 'Multiply by 100 because the repeating block contains 2 digits: 100x = 236.363636….'
  - Subtract x = 2.363636… from 100x = 236.363636…. The identical recurring decimal parts cancel.
  - 99x = 234, so x = 234/99.
  - 'Divide numerator and denominator by their highest common factor, 9: 234/99 = 26/11.'
  answer: 26/11
  note: 'The whole-number part is included: 236 − 2 = 234. The result is an improper fraction.'
diagnostic:
- prompt: If x = 0.3̇14̇, what should you multiply x by to align the recurring tail?
  options:
  - text: '10'
    correct: false
    feedback: The recurring block contains three digits, not one.
  - text: '100'
    correct: false
    feedback: This shifts two digits rather than three.
  - text: '1000'
    correct: true
    feedback: Correct. Shifting three places moves exactly one complete recurring block.
  - text: '999'
    correct: false
    feedback: 999 is the coefficient after subtraction, not the multiplier.
- prompt: Let x = 0.2̇4̇. Then 100x = 24.242424…. What is 100x − x?
  options:
  - text: 100x = 24
    correct: false
    feedback: Subtract the x on the left as well.
  - text: 99x = 24
    correct: true
    feedback: Correct. The decimal parts cancel, leaving a whole number.
  - text: 99x = 0.24
    correct: false
    feedback: The remaining whole-number part is 24.
  - text: 100x = 0.24
    correct: false
    feedback: Subtract both sides of the original equation.
- prompt: Which fraction is exactly equivalent to 0.3̇6̇ and in lowest terms?
  options:
  - text: 36/100
    correct: false
    feedback: This represents the terminating decimal 0.36.
  - text: 36/99
    correct: false
    feedback: This is equivalent but still needs simplifying.
  - text: 4/9
    correct: false
    feedback: This equals a decimal with a repeating digit of 4.
  - text: 4/11
    correct: true
    feedback: Correct. 36/99 simplifies by dividing both parts by 9.
practice:
- heading: One recurring digit
  items:
  - prompt: Convert 0.2̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 2/9
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.2̇ = 0.222…. Multiply by 10 because the repeating block contains 1 digit: 10x = 2.222…. Subtract x = 0.222… from 10x = 2.222…. The identical recurring decimal parts cancel. 9x = 2, so x = 2/9. 2/9 is already in lowest terms.'
  - prompt: Convert 0.4̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 4/9
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.4̇ = 0.444…. Multiply by 10 because the repeating block contains 1 digit: 10x = 4.444…. Subtract x = 0.444… from 10x = 4.444…. The identical recurring decimal parts cancel. 9x = 4, so x = 4/9. 4/9 is already in lowest terms.'
  - prompt: Convert 0.6̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.6̇ = 0.666…. Multiply by 10 because the repeating block contains 1 digit: 10x = 6.666…. Subtract x = 0.666… from 10x = 6.666…. The identical recurring decimal parts cancel. 9x = 6, so x = 6/9. Divide numerator and denominator by their highest common factor, 3: 6/9 = 2/3.'
  - prompt: Convert 0.8̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 8/9
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.8̇ = 0.888…. Multiply by 10 because the repeating block contains 1 digit: 10x = 8.888…. Subtract x = 0.888… from 10x = 8.888…. The identical recurring decimal parts cancel. 9x = 8, so x = 8/9. 8/9 is already in lowest terms.'
- heading: Two and three recurring digits
  items:
  - prompt: Convert 0.2̇4̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 8/33
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.2̇4̇ = 0.242424…. Multiply by 100 because the repeating block contains 2 digits: 100x = 24.242424…. Subtract x = 0.242424… from 100x = 24.242424…. The identical recurring decimal parts cancel. 99x = 24, so x = 24/99. Divide numerator and denominator by their highest common factor, 3: 24/99 = 8/33.'
  - prompt: Convert 0.4̇5̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 5/11
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.4̇5̇ = 0.454545…. Multiply by 100 because the repeating block contains 2 digits: 100x = 45.454545…. Subtract x = 0.454545… from 100x = 45.454545…. The identical recurring decimal parts cancel. 99x = 45, so x = 45/99. Divide numerator and denominator by their highest common factor, 9: 45/99 = 5/11.'
  - prompt: Convert 0.0̇5̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 5/99
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.0̇5̇ = 0.050505…. Multiply by 100 because the repeating block contains 2 digits: 100x = 5.050505…. Subtract x = 0.050505… from 100x = 5.050505…. The identical recurring decimal parts cancel. 99x = 5, so x = 5/99. 5/99 is already in lowest terms.'
  - prompt: Convert 0.1̇35̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 5/37
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.1̇35̇ = 0.135135135…. Multiply by 1000 because the repeating block contains 3 digits: 1000x = 135.135135135…. Subtract x = 0.135135135… from 1000x = 135.135135135…. The identical recurring decimal parts cancel. 999x = 135, so x = 135/999. Divide numerator and denominator by their highest common factor, 27: 135/999 = 5/37.'
- heading: Longer blocks and values greater than one
  items:
  - prompt: Convert 0.0̇27̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 1/37
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.0̇27̇ = 0.027027027…. Multiply by 1000 because the repeating block contains 3 digits: 1000x = 27.027027027…. Subtract x = 0.027027027… from 1000x = 27.027027027…. The identical recurring decimal parts cancel. 999x = 27, so x = 27/999. Divide numerator and denominator by their highest common factor, 27: 27/999 = 1/37.'
  - prompt: Convert 0.1̇42857̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 1/7
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.1̇42857̇ = 0.142857142857142857…. Multiply by 1000000 because the repeating block contains 6 digits: 1000000x = 142857.142857142857142857…. Subtract x = 0.142857142857142857… from 1000000x = 142857.142857142857142857…. The identical recurring decimal parts cancel. 999999x = 142857, so x = 142857/999999. Divide numerator and denominator by their highest common factor, 142857: 142857/999999 = 1/7.'
  - prompt: Convert 1.6̇ to an improper fraction in lowest terms.
    answer_type: fraction
    answer: 5/3
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 1.6̇ = 1.666…. Multiply by 10 because the repeating block contains 1 digit: 10x = 16.666…. Subtract x = 1.666… from 10x = 16.666…. The identical recurring decimal parts cancel. 9x = 15, so x = 15/9. Divide numerator and denominator by their highest common factor, 3: 15/9 = 5/3.'
  - prompt: Convert 3.1̇8̇ to an improper fraction in lowest terms.
    answer_type: fraction
    answer: 35/11
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 3.1̇8̇ = 3.181818…. Multiply by 100 because the repeating block contains 2 digits: 100x = 318.181818…. Subtract x = 3.181818… from 100x = 318.181818…. The identical recurring decimal parts cancel. 99x = 315, so x = 315/99. Divide numerator and denominator by their highest common factor, 9: 315/99 = 35/11.'
challenge:
  prompt: Consider every two-digit recurring block from 01 to 98, where the block starts immediately after the decimal point and the whole-number part is 0. How many of these decimals simplify to a fraction with denominator 11? Give the smallest and greatest two-digit blocks (enter 09 as 9 if needed).
  answer_type: multi_part
  parts:
  - label: Number of recurring blocks
    answer_type: integer
    answer: '10'
  - label: Smallest block
    answer_type: integer
    answer: '9'
  - label: Greatest block
    answer_type: integer
    answer: '90'
  solution: For a two-digit block b, the algebra gives b/99. As 99 = 9 × 11, the denominator is 11 in lowest terms precisely when b is a multiple of 9 but not a multiple of 99. The blocks are 09, 18, 27, 36, 45, 54, 63, 72, 81 and 90. There are ten blocks. The smallest is 09 (1/11) and the greatest is 90 (10/11).
related:
- kind: Prerequisite
  title: Representing Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--representing-recurring-decimals
  description: Identify and write the repeating block using dots.
- kind: Prerequisite
  title: Two-Step Equations
  skill_id: skill-algebra--equations-and-formulae--solving-linear-equations--two-step-equations
  description: Solve linear equations by applying inverse operations.
- kind: Related skill
  title: Converting Fractions to Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-fractions-to-recurring-decimals
  description: Use division to check the exact recurring decimal.
- kind: Next skill
  title: Converting Mixed Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-mixed-recurring-decimals-to-fractions
  description: Apply the subtraction method when non-repeating digits come first.
- kind: Related skill
  title: Converting Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-decimals-to-fractions
  description: Write terminating decimals as simplified fractions.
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
.ni-answer-entry{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:9px 0}
.ni-fraction-entry{display:inline-grid;grid-template-rows:auto 2px auto;gap:4px;align-items:center;width:91px;max-width:100%;text-align:center}
.ni-entry-rule{background:#23445e;height:2px;width:100%}
.ni-entry-num,.ni-entry-den{display:flex;flex-direction:column;gap:4px;align-items:center}
.ni-entry-label{color:#526877;font-weight:700;font-size:.74rem;text-align:center}
.ni-entry-field,.ni-decimal{font:inherit;background:white;color:#23445e;border:1px solid #a6bdc6;border-radius:7px;padding:8px;text-align:center;width:100%;box-sizing:border-box;font-weight:750}
.ni-decimal{width:110px;font-size:1.1rem}.ni-entry-field[aria-invalid=true],.ni-decimal[aria-invalid=true]{border-color:#ac761c;background:#fff4e0}
.ni-entry-field:focus-visible,.ni-decimal:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.ni-enhanced>.input-wrap,.ni-enhanced>.math-keys,.ni-enhanced>.math-editor-panel{display:none!important}
.ni-enhanced>.ni-fraction-entry{margin:6px 0}

.pc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:12px;margin:12px 0}
.pc-example,.pc-panel{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.pc-example h4,.pc-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.pc-number{font-weight:750;font-size:clamp(1.15rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.8;overflow-wrap:anywhere}
.pc-scroll{overflow-x:auto;margin:12px 0}
.pc-equations{display:grid;grid-template-columns:max-content max-content max-content max-content;column-gap:4px;row-gap:6px;align-items:baseline;width:max-content;max-width:none;margin:0 auto;font-size:1.05rem;font-variant-numeric:tabular-nums;font-weight:700;color:#23445e;line-height:1.6}
.pc-row{display:contents}.pc-lhs,.pc-integer{text-align:right;white-space:nowrap}.pc-equals{text-align:center}.pc-tail{background:#d5efe9;border-radius:4px;color:#075d55;padding:1px 3px;white-space:nowrap}
.pc-line{grid-column:1/-1;height:1.5px;background:#526877}
.pc-equations .pc-difference{color:#075d55}
.pc-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.pc-panel{margin-top:10px}.pc-panel[hidden]{display:none!important}
.pc-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.pc-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 155px;color:#23445e}
.pc-field select,.pc-field input{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%;box-sizing:border-box}
.pc-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.pc-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.pc-small{font-size:.88rem;color:#526877}
.pc-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.pc-feedback[data-state=correct]{color:#075d55}.pc-feedback[data-state=retry]{color:#a63b25}.pc-feedback[data-state=simplify]{color:#875417}
.pc-frac-box{display:inline-grid;grid-template-rows:auto 2px auto;gap:6px;width:110px;text-align:center}
.pc-frac-box label{display:flex;flex-direction:column;gap:4px;font-weight:700;color:#526877;font-size:.78rem}
.pc-frac-box input{font:inherit;font-size:1rem;font-weight:750;text-align:center;padding:8px;width:100%;border:1px solid #a6bdc6;border-radius:7px;color:#23445e}
.pc-frac-rule{height:2px;background:#23445e;width:100%}
.pc-result,.pc-raw{display:flex;align-items:center;flex-wrap:wrap;gap:9px;font-weight:750;font-size:1.25rem;color:#075d55;line-height:1.8}
.pc-raw{font-size:1.1rem;color:#23445e;margin:10px 0}
@media(max-width:480px){.pc-explorer{padding:10px}.pc-panel{padding:10px}.pc-btn{font-size:.87rem}.pc-equations{font-size:.92rem}}
/* Explicit recurring decimal dots — independent of the font's combining-mark placement. */
.nj-recurring{
 display:inline-block!important;
 white-space:nowrap;
 vertical-align:baseline;
 font-variant-numeric:tabular-nums;
 letter-spacing:normal;
 line-height:inherit!important;
}
.nj-recurring-digit{
 display:inline-block!important;
 position:relative!important;
 vertical-align:baseline;
 line-height:1.05!important;
 padding-top:.24em;
 text-align:center;
 white-space:nowrap;
}
.nj-recurring-digit::before{
 content:"";
 position:absolute;
 left:50%;
 top:.035em;
 width:.135em;
 height:.135em;
 transform:translateX(-50%);
 background:currentColor;
 border-radius:50%;
 pointer-events:none;
}
/* The dot-placement activity buttons use a centred CSS circle too. */
.rp-marker,.frd-marker{
 display:grid!important;
 place-items:center;
 align-self:stretch;
 width:100%;
 height:16px;
 font-size:0!important;
 line-height:1!important;
}
.rp-digit[aria-pressed="true"] .rp-marker::before,
.frd-digit[aria-pressed="true"] .frd-marker::before{
 content:"";
 width:.19rem;
 height:.19rem;
 border-radius:50%;
 background:currentColor;
}
/* Native option elements cannot reliably display centred, custom-styled digits.
   The actual select remains the value source for the shared marking engine. */
.nj-dot-choice-source{display:none!important}
.nj-dot-choice-list{display:grid;gap:7px;margin:5px 0}
.nj-dot-choice{
 display:flex;
 gap:9px;
 align-items:center;
 border:1px solid #c6d7e1;
 border-radius:8px;
 padding:8px 10px;
 background:#fff;
 color:inherit;
 cursor:pointer;
 min-width:0;
}
.nj-dot-choice:hover{background:#f2f8fb}
.nj-dot-choice:has(input:checked){background:#e7f5f2;border-color:#168578}
.nj-dot-choice:focus-within{outline:3px solid #278a83;outline-offset:2px}
.nj-dot-choice input{accent-color:#08786f;width:1rem;height:1rem;flex:0 0 1rem;margin:0}
.nj-dot-choice-text{min-width:0}
.nj-dot-choice-list[aria-invalid="true"]{outline:2px solid #a63b25;outline-offset:3px;border-radius:8px}

</style>

<div class="knowledge-text">
<h3>What is a pure recurring decimal?</h3>
<p>The repeating block begins immediately after the decimal point. For example, <span class="nj-recurring" role="math" aria-label="0 point 6 recurring" data-nj-recurring="0.6̇">0.<span class="nj-recurring-digit">6</span></span> and <span class="nj-recurring" role="math" aria-label="0 point 2 7 recurring" data-nj-recurring="0.2̇7̇">0.<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span> are pure recurring decimals. In contrast, <span class="nj-recurring" role="math" aria-label="0 point 1 then 6 recurring" data-nj-recurring="0.16̇">0.1<span class="nj-recurring-digit">6</span></span> has a non-repeating 1 before the repeating 6: this is a mixed recurring decimal.</p>
<h3>The algebraic subtraction method</h3>
<p>Let x equal the recurring decimal. Multiply by a power of ten to move exactly one complete repeating block to the left of the decimal point. The repeating tails will then match exactly, so subtracting the original equation eliminates them.</p>
<div class="pc-grid"><div class="pc-example"><h4>One-digit block</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="0 point 6 recurring" data-nj-recurring="0.6̇">0.<span class="nj-recurring-digit">6</span></span>. Multiply by 10.</p><div class="pc-scroll"><div class="pc-equations" aria-label="10 x equals 6 point 6 recurring. Subtract x equals 0 point 6 recurring. Result 9 x equals 6."><div class="pc-row"><span class="pc-lhs">10x</span><span class="pc-equals">=</span><span class="pc-integer">6.</span><span class="pc-tail">666…</span></div><div class="pc-row"><span class="pc-lhs">− x</span><span class="pc-equals">=</span><span class="pc-integer">0.</span><span class="pc-tail">666…</span></div><div class="pc-line"></div><div class="pc-row"><span class="pc-lhs pc-difference">9x</span><span class="pc-equals">=</span><span class="pc-integer pc-difference">6</span><span></span></div></div></div><p class="pc-number">x = <span class="mx-fraction" aria-label="6 over 9"><span class="mx-top" aria-hidden="true">6</span><span class="mx-bottom" aria-hidden="true">9</span></span> = <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span></p><p class="pc-small">The shaded recurring tails are identical and cancel.</p></div><div class="pc-example"><h4>Two-digit block</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="0 point 2 7 recurring" data-nj-recurring="0.2̇7̇">0.<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span>. Multiply by 100.</p><div class="pc-scroll"><div class="pc-equations" aria-label="100 x equals 27 point 27 recurring. Subtract x equals 0 point 27 recurring. Result 99 x equals 27."><div class="pc-row"><span class="pc-lhs">100x</span><span class="pc-equals">=</span><span class="pc-integer">27.</span><span class="pc-tail">272727…</span></div><div class="pc-row"><span class="pc-lhs">− x</span><span class="pc-equals">=</span><span class="pc-integer">0.</span><span class="pc-tail">272727…</span></div><div class="pc-line"></div><div class="pc-row"><span class="pc-lhs pc-difference">99x</span><span class="pc-equals">=</span><span class="pc-integer pc-difference">27</span><span></span></div></div></div><p class="pc-number">x = <span class="mx-fraction" aria-label="27 over 99"><span class="mx-top" aria-hidden="true">27</span><span class="mx-bottom" aria-hidden="true">99</span></span> = <span class="mx-fraction" aria-label="3 over 11"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">11</span></span></p><p class="pc-small">The shaded recurring tails are identical and cancel.</p></div></div>
<div class="mx-model"><p><strong>Choose the multiplier from the number of recurring digits.</strong></p><div class="pc-scroll"><table style="border-collapse:collapse;width:100%;text-align:center;font-size:.95rem"><thead><tr><th scope="col">Block length</th><th scope="col">Multiply x by</th><th scope="col">Coefficient after subtracting x</th></tr></thead><tbody><tr><td>1</td><td>10</td><td>9</td></tr><tr><td>2</td><td>100</td><td>99</td></tr><tr><td>3</td><td>1000</td><td>999</td></tr><tr><td>4</td><td>10000</td><td>9999</td></tr></tbody></table></div><p>For a pure recurring decimal between 0 and 1, the unsimplified numerator is the recurring block as a whole number and the denominator consists of the same number of 9s. This follows from the subtraction method; it is not a rounding rule.</p></div>
<h3>Keep leading zeros and the whole-number part</h3>
<div class="pc-grid"><div class="pc-example"><h4>Two-digit block with a zero</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="0 point 0 9 recurring" data-nj-recurring="0.0̇9̇">0.<span class="nj-recurring-digit">0</span><span class="nj-recurring-digit">9</span></span>. Multiply by 100.</p><div class="pc-scroll"><div class="pc-equations" aria-label="100 x equals 9 point 09 recurring. Subtract x equals 0 point 09 recurring. Result 99 x equals 9."><div class="pc-row"><span class="pc-lhs">100x</span><span class="pc-equals">=</span><span class="pc-integer">9.</span><span class="pc-tail">090909…</span></div><div class="pc-row"><span class="pc-lhs">− x</span><span class="pc-equals">=</span><span class="pc-integer">0.</span><span class="pc-tail">090909…</span></div><div class="pc-line"></div><div class="pc-row"><span class="pc-lhs pc-difference">99x</span><span class="pc-equals">=</span><span class="pc-integer pc-difference">9</span><span></span></div></div></div><p class="pc-number">x = <span class="mx-fraction" aria-label="9 over 99"><span class="mx-top" aria-hidden="true">9</span><span class="mx-bottom" aria-hidden="true">99</span></span> = <span class="mx-fraction" aria-label="1 over 11"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">11</span></span></p><p class="pc-small">The shaded recurring tails are identical and cancel.</p></div><div class="pc-example"><h4>A decimal greater than one</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="2 point 3 6 recurring" data-nj-recurring="2.3̇6̇">2.<span class="nj-recurring-digit">3</span><span class="nj-recurring-digit">6</span></span>. Multiply by 100.</p><div class="pc-scroll"><div class="pc-equations" aria-label="100 x equals 236 point 36 recurring. Subtract x equals 2 point 36 recurring. Result 99 x equals 234."><div class="pc-row"><span class="pc-lhs">100x</span><span class="pc-equals">=</span><span class="pc-integer">236.</span><span class="pc-tail">363636…</span></div><div class="pc-row"><span class="pc-lhs">− x</span><span class="pc-equals">=</span><span class="pc-integer">2.</span><span class="pc-tail">363636…</span></div><div class="pc-line"></div><div class="pc-row"><span class="pc-lhs pc-difference">99x</span><span class="pc-equals">=</span><span class="pc-integer pc-difference">234</span><span></span></div></div></div><p class="pc-number">x = <span class="mx-fraction" aria-label="234 over 99"><span class="mx-top" aria-hidden="true">234</span><span class="mx-bottom" aria-hidden="true">99</span></span> = <span class="mx-fraction" aria-label="26 over 11"><span class="mx-top" aria-hidden="true">26</span><span class="mx-bottom" aria-hidden="true">11</span></span></p><p class="pc-small">The shaded recurring tails are identical and cancel.</p></div></div>
<p>In the first example, the block 09 has two digits even though its value as an integer is 9. In the second, the whole-number parts must also be subtracted: 236 − 2 = 234.</p>
<h3>Practise the subtraction method</h3>
<p>Choose a pure recurring decimal. Enter the multiplier, subtract the two equations, and then give the resulting fraction in lowest terms.</p>
<div class="pc-explorer" id="pc-explorer">
 <div class="pc-controls"><label class="pc-field" for="pc-round">Choose an example<select id="pc-round"><option value="0">Example 1</option><option value="1">Example 2</option><option value="2">Example 3</option><option value="3">Example 4</option><option value="4">Example 5</option><option value="5">Example 6</option><option value="6">Example 7</option><option value="7">Example 8</option><option value="8">Example 9</option><option value="9">Example 10</option><option value="10">Example 11</option><option value="11">Example 12</option></select></label><button type="button" id="pc-next" class="pc-btn secondary">Next example</button><button type="button" id="pc-reset" class="pc-btn secondary">Reset</button></div>
 <div class="pc-panel"><h4>1. Choose the power of ten</h4><p class="pc-number" id="pc-decimal" aria-live="polite"></p><p id="pc-first"></p><form id="pc-mult-form" novalidate><div class="pc-controls"><label class="pc-field" for="pc-multiplier">Multiply x by<input id="pc-multiplier" type="text" inputmode="numeric" autocomplete="off" maxlength="8"></label><button class="pc-btn" type="submit">Check multiplier</button><button class="pc-btn secondary" id="pc-mult-reveal" type="button">Reveal step</button></div></form><p id="pc-mult-feedback" class="pc-feedback" role="status"></p></div>
 <div class="pc-panel" id="pc-sub-panel" hidden><h4>2. Subtract the equations</h4><p class="pc-small">The green repeating tails are identical. Subtract the original equation from the multiplied equation.</p><div class="pc-scroll"><div class="pc-equations"><div id="pc-shifted" class="pc-row"></div><div id="pc-base" class="pc-row"></div><div class="pc-line"></div></div></div><form id="pc-sub-form" novalidate><div class="pc-controls"><label class="pc-field" for="pc-coefficient">Coefficient of x<input id="pc-coefficient" type="text" inputmode="numeric" autocomplete="off" maxlength="8"></label><label class="pc-field" for="pc-numerator">Number on the right<input id="pc-numerator" type="text" inputmode="numeric" autocomplete="off" maxlength="8"></label><button class="pc-btn" type="submit">Check subtraction</button><button class="pc-btn secondary" id="pc-sub-reveal" type="button">Reveal step</button></div></form><p id="pc-sub-feedback" class="pc-feedback" role="status"></p></div>
 <div class="pc-panel" id="pc-frac-panel" hidden><h4>3. Find the fraction in lowest terms</h4><div id="pc-raw" class="pc-raw"></div><p class="pc-small">Divide the numerator and denominator by their highest common factor, where possible.</p><form id="pc-frac-form" novalidate><div class="pc-controls"><div class="pc-frac-box"><label for="pc-simple-n">Numerator<input id="pc-simple-n" type="text" inputmode="numeric" autocomplete="off" maxlength="8"></label><div class="pc-frac-rule"></div><label for="pc-simple-d">Denominator<input id="pc-simple-d" type="text" inputmode="numeric" autocomplete="off" maxlength="8"></label></div><button class="pc-btn" type="submit">Check fraction</button><button class="pc-btn secondary" id="pc-frac-hint" type="button">Hint</button><button class="pc-btn secondary" id="pc-frac-reveal" type="button">Reveal answer</button></div></form><p id="pc-frac-feedback" class="pc-feedback" role="status"></p><div id="pc-result" class="pc-result" aria-live="polite"></div></div>
 <noscript><p>The interactive activity requires JavaScript. Follow the worked examples above.</p></noscript>
</div>
<div class="warning"><strong>Common mistake:</strong> using denominator 100 for a two-digit pure recurring decimal. <span class="mx-fraction" aria-label="27 over 100"><span class="mx-top" aria-hidden="true">27</span><span class="mx-bottom" aria-hidden="true">100</span></span> = 0.27, which terminates, but <span class="nj-recurring" role="math" aria-label="0 point 2 7 recurring" data-nj-recurring="0.2̇7̇">0.<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span> = <span class="mx-fraction" aria-label="27 over 99"><span class="mx-top" aria-hidden="true">27</span><span class="mx-bottom" aria-hidden="true">99</span></span> = <span class="mx-fraction" aria-label="3 over 11"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">11</span></span>. Multiplying by 100 and subtracting x leaves 99x, not 100x.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall recurring decimal notation, solving linear equations and simplifying fractions to their lowest terms.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {w:0,c:'3'},{w:0,c:'6'},{w:0,c:'24'},{w:0,c:'09'},
 {w:0,c:'45'},{w:0,c:'125'},{w:0,c:'027'},{w:0,c:'432'},
 {w:1,c:'6'},{w:2,c:'36'},{w:3,c:'018'},{w:0,c:'142857'}
];
function gcd(a,b){while(b!==0n){const t=a%b;a=b;b=t;}return a<0n?-a:a;}
function model(w,c){
 if(!Number.isSafeInteger(w)||w<0||w>99||!/^\d{1,6}$/.test(c)||/^0+$/.test(c))throw new Error('Invalid pure recurring decimal');
 const whole=BigInt(w),block=BigInt(c),scale=10n**BigInt(c.length),coef=scale-1n,shift=whole*scale+block,num=shift-whole,den=coef,g=gcd(num,den);
 return {w:whole,c,block,scale,coef,shift,num,den,g,sn:num/g,sd:den/g,notation:w+'.'+(c.length===1?c+'\u0307':c[0]+'\u0307'+c.slice(1,-1)+c.at(-1)+'\u0307')};
}
function integer(s){s=String(s).trim();return /^\d{1,9}$/.test(s)?BigInt(s):null;}
function gradeMultiplier(m,value){
 const n=integer(value);
 if(n===m.scale)return {status:'correct',message:'Correct. Shift the decimal by exactly '+m.c.length+' place'+(m.c.length===1?'':'s')+'.'};
 return {status:'retry',message:'Use a power of ten with one zero for each digit in the repeating block.'};
}
function gradeSubtract(m,coefficient,numerator){
 const a=integer(coefficient),b=integer(numerator);
 if(a!==m.coef)return {status:'retry',field:'coef',message:'Subtract the coefficient of x in the second equation (1) from '+m.scale+'.'};
 if(b!==m.num)return {status:'retry',field:'num',message:'The identical recurring tails cancel. Subtract the whole-number parts: '+m.shift+' − '+m.w+'.'};
 return {status:'correct',message:'Correct. The repeating decimal parts have cancelled.'};
}
function gradeFraction(m,n,d){
 const a=integer(n),b=integer(d);
 if(a===null||b===null||b===0n)return {status:'retry',message:'Enter a whole-number numerator and a positive whole-number denominator.'};
 if(a*m.den!==b*m.num)return {status:'retry',message:'The fraction must be equivalent to '+m.num+' over '+m.den+'.'};
 if(gcd(a,b)!==1n)return {status:'simplify',message:'That fraction is equivalent, but it is not in lowest terms. Divide top and bottom by a common factor.'};
 return {status:'correct',message:'Correct. The exact fraction is in lowest terms.'};
}
function bridgeValue(n,d){return /^\d{1,7}$/.test(String(n).trim())&&/^\d{1,7}$/.test(String(d).trim())?String(n).trim()+'/'+String(d).trim():'';}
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
const enhanced=[];
function fractionEntry(label){
 const box=el('div','ni-fraction-entry'),top=el('div','ni-entry-num'),bottom=el('div','ni-entry-den'),n=el('input','ni-entry-field'),d=el('input','ni-entry-field');
 for(const [node,caption] of [[n,'Numerator'],[d,'Denominator']]){node.type='text';node.inputMode='numeric';node.autocomplete='off';node.maxLength=5;node.setAttribute('aria-label',label+' '+caption);}
 top.append(el('span','ni-entry-label','Numerator'),n);bottom.append(d,el('span','ni-entry-label','Denominator'));box.append(top,el('div','ni-entry-rule'),bottom);
 return {box,fields:[n,d],read:()=>bridgeValue(n.value,d.value)};
}
function enhance(control){
 if(!control||control.dataset.niReady==='true')return;const source=control.querySelector('.input-wrap input');if(!source)return;
 control.dataset.niReady='true';control.classList.add('ni-enhanced');source.setAttribute('tabindex','-1');source.setAttribute('aria-hidden','true');
 const entry=fractionEntry(source.getAttribute('aria-label')||'Answer'),hint=control.querySelector('.answer-hint');
 if(hint){hint.textContent='Enter the numerator and denominator in lowest terms.';hint.before(entry.box);}else control.append(entry.box);
 function sync(){for(const f of entry.fields)f.removeAttribute('aria-invalid');source.value=entry.read();source.dispatchEvent(new Event('input',{bubbles:true}));}
 for(const f of entry.fields)f.addEventListener('input',sync);enhanced.push({control,source,...entry});
}
function enhanceAll(){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}const fields=card.querySelector('.answer-fields');if(!fields)continue;
  if(spec.answer_type==='fraction')enhance(fields.querySelector('.answer-control'));
  else if(spec.answer_type==='multi_part'){const rows=fields.querySelectorAll('.multi-row');(spec.parts||[]).forEach((p,i)=>{if(p.answer_type==='fraction')enhance(rows[i]?.querySelector('.answer-control'));});}
 }
}
function setupShared(){
 enhanceAll();formatDisplays();
 if(typeof MutationObserver==='function')new MutationObserver(()=>{enhanceAll();formatDisplays();for(const x of enhanced){const inv=x.source.getAttribute('aria-invalid')==='true';for(const f of x.fields){if(inv&&f.getAttribute('aria-invalid')!=='true')f.setAttribute('aria-invalid','true');if(!inv&&f.getAttribute('aria-invalid')!==null)f.removeAttribute('aria-invalid');}}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid']});
 document.getElementById('reset')?.addEventListener('click',()=>{for(const x of enhanced)if(x.control.closest('#practice'))for(const f of x.fields){f.value='';f.removeAttribute('aria-invalid');}});
}
if(typeof module==='object'&&module.exports)module.exports={rounds,model,gradeMultiplier,gradeSubtract,gradeFraction,bridgeValue};
if(typeof document==='undefined')return;
function setup(){
 setupShared();
 const by=id=>document.getElementById('pc-'+id);
 const round=by('round'),next=by('next'),reset=by('reset'),decimal=by('decimal'),first=by('first'),multiplier=by('multiplier'),multForm=by('mult-form'),multFeedback=by('mult-feedback'),multReveal=by('mult-reveal'),subPanel=by('sub-panel'),shifted=by('shifted'),base=by('base'),coef=by('coefficient'),num=by('numerator'),subForm=by('sub-form'),subFeedback=by('sub-feedback'),subReveal=by('sub-reveal'),fracPanel=by('frac-panel'),raw=by('raw'),sn=by('simple-n'),sd=by('simple-d'),fracForm=by('frac-form'),fracFeedback=by('frac-feedback'),fracHint=by('frac-hint'),fracReveal=by('frac-reveal'),result=by('result');
 if(!round)return;
 let m;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function eqRow(node,label,whole){
  const tail=el('span','pc-tail',m.c.repeat(3)+'…');
  tail.setAttribute('aria-label','point '+m.c.split('').join(' ')+' recurring');
  node.replaceChildren(el('span','pc-lhs',label),el('span','pc-equals','='),el('span','pc-integer',whole+'.'),tail);
 }
 function clearFrac(){fracPanel.hidden=true;sn.value='';sd.value='';raw.replaceChildren();result.replaceChildren();say(fracFeedback,'');}
 function clearSub(){subPanel.hidden=true;coef.value='';num.value='';say(subFeedback,'');clearFrac();}
 function load(){
  const r=rounds[Number(round.value)]||rounds[0];m=model(r.w,r.c);
  decimal.textContent=m.notation;first.textContent='x = '+m.notation;multiplier.value='';say(multFeedback,'');clearSub();
 }
 function submitMult(reveal=false){
  clearSub();const g=gradeMultiplier(m,multiplier.value);
  say(multFeedback,reveal?'Multiplier revealed: '+m.scale+'.':g.message,reveal?'':g.status);
  if(g.status!=='correct')return;
  eqRow(shifted,m.scale+'x',m.shift);eqRow(base,'− x',m.w);subPanel.hidden=false;
 }
 function submitSub(reveal=false){
  clearFrac();const g=gradeSubtract(m,coef.value,num.value);
  say(subFeedback,reveal?'Subtraction revealed: '+m.coef+'x = '+m.num+'.':g.message,reveal?'':g.status);
  if(g.status!=='correct')return;
  raw.append(document.createTextNode(m.coef+'x = '+m.num+';  x = '),frac(m.num,m.den));fracPanel.hidden=false;
 }
 function final(reveal=false){
  const g=gradeFraction(m,sn.value,sd.value);
  say(fracFeedback,reveal?'Answer revealed. Try another example without revealing the steps.':g.message,reveal?'':g.status);
  result.replaceChildren();
  if(g.status==='correct'){result.append(document.createTextNode(m.notation+' = '),frac(m.num,m.den));if(m.g!==1n)result.append(document.createTextNode(' = '),frac(m.sn,m.sd));}
 }
 multiplier.addEventListener('input',()=>{clearSub();say(multFeedback,'');});
 multForm.addEventListener('submit',ev=>{ev.preventDefault();submitMult();});
 multReveal.addEventListener('click',()=>{multiplier.value=String(m.scale);submitMult(true);});
 for(const f of [coef,num])f.addEventListener('input',()=>{clearFrac();say(subFeedback,'');});
 subForm.addEventListener('submit',ev=>{ev.preventDefault();submitSub();});
 subReveal.addEventListener('click',()=>{coef.value=String(m.coef);num.value=String(m.num);submitSub(true);});
 for(const f of [sn,sd])f.addEventListener('input',()=>{result.replaceChildren();say(fracFeedback,'');});
 fracForm.addEventListener('submit',ev=>{ev.preventDefault();final();});
 fracHint.addEventListener('click',()=>{say(fracFeedback,m.g===1n?'The original fraction is already in lowest terms. Its numerator and denominator have no common factor greater than 1.':'The highest common factor is '+m.g+'. Divide the numerator and denominator by '+m.g+'.');});
 fracReveal.addEventListener('click',()=>{sn.value=String(m.sn);sd.value=String(m.sd);final(true);});
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%rounds.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>


<script>
/* Render dot notation as visual marks without altering the original answer strings. */
(function(){
'use strict';
const DOT='\u0307';
const pattern=/[0-9]+\.(?:[0-9]\u0307?)+/g;
const skip='script,style,textarea,select,option,input,noscript,pre,code,math,svg,[contenteditable],.nj-recurring';
const choices=new Map();
let serial=0;
function notationParts(value){
 const [whole,decimal]=String(value).split('.');
 if(!whole||!decimal||!/^(?:[0-9]\u0307?)+$/.test(decimal)||!decimal.includes(DOT))return null;
 const digits=[];for(const ch of decimal){if(ch===DOT){if(!digits.length)return null;digits.at(-1).dotted=true;}else digits.push({value:ch,dotted:false});}
 const indices=digits.map((v,i)=>v.dotted?i:-1).filter(i=>i>=0);
 const first=indices[0],last=indices.at(-1);
 const spoken=whole+' point '+digits.slice(0,first).map(x=>x.value).join(' ')+(first?' then ':'')+digits.slice(first,last+1).map(x=>x.value).join(' ')+' recurring'+(last<digits.length-1?' followed by '+digits.slice(last+1).map(x=>x.value).join(' '):'');
 return {whole,digits,spoken:spoken.replace(/\s+/g,' ').trim()};
}
function splitText(text){
 const chunks=[];let pos=0;
 for(const match of String(text).matchAll(pattern)){if(!match[0].includes(DOT))continue;if(match.index>pos)chunks.push({text:text.slice(pos,match.index)});chunks.push({notation:match[0]});pos=match.index+match[0].length;}
 if(pos<text.length)chunks.push({text:text.slice(pos)});
 return chunks;
}
function makeNotation(value){
 const p=notationParts(value);
 if(!p)return document.createTextNode(value);
 const span=document.createElement('span');span.className='nj-recurring';span.setAttribute('role','math');span.setAttribute('aria-label',p.spoken);span.dataset.njRecurring=value;
 span.append(document.createTextNode(p.whole+'.'));
 for(const digit of p.digits){
  if(!digit.dotted){span.append(document.createTextNode(digit.value));continue;}
  const mark=document.createElement('span');mark.className='nj-recurring-digit';mark.textContent=digit.value;span.append(mark);
 }
 return span;
}
function renderText(node){
 if(!node.nodeValue||!node.nodeValue.includes(DOT)||node.parentElement?.closest(skip))return;
 const chunks=splitText(node.nodeValue);
 if(!chunks.some(v=>v.notation))return;
 const fragment=document.createDocumentFragment();
 for(const piece of chunks)fragment.append(piece.notation?makeNotation(piece.notation):document.createTextNode(piece.text));
 node.replaceWith(fragment);
}
function renderTree(node){
 if(!node)return;
 if(node.nodeType===3){renderText(node);return;}
 if(node.nodeType!==1&&node.nodeType!==11)return;
 if(node.nodeType===1&&node.closest(skip))return;
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 const pending=[];while(walker.nextNode())pending.push(walker.currentNode);
 for(const textNode of pending)renderText(textNode);
}
function syncChoice(select,entry){
 for(const r of entry.radios){r.checked=r.value===select.value;r.disabled=select.disabled;}
 const invalid=select.getAttribute('aria-invalid')==='true';
 if(invalid&&entry.list.getAttribute('aria-invalid')!=='true')entry.list.setAttribute('aria-invalid','true');
 if(!invalid&&entry.list.hasAttribute('aria-invalid'))entry.list.removeAttribute('aria-invalid');
}
function enhanceChoice(select){
 if(choices.has(select)||![...select.options].some(o=>o.textContent.includes(DOT)))return;
 const list=document.createElement('div');list.className='nj-dot-choice-list';list.setAttribute('role','radiogroup');list.setAttribute('aria-label',select.getAttribute('aria-label')||'Choose an answer');
 const name='nj-dot-choice-'+(++serial),radios=[];
 for(const option of select.options){
  if(!option.value)continue;
  const label=document.createElement('label');label.className='nj-dot-choice';
  const radio=document.createElement('input');radio.type='radio';radio.name=name;radio.value=option.value;radio.disabled=select.disabled||option.disabled;
  const text=document.createElement('span');text.className='nj-dot-choice-text';text.textContent=option.textContent;
  radio.addEventListener('change',()=>{if(radio.checked){select.value=radio.value;select.dispatchEvent(new Event('change',{bubbles:true}));}});
  label.append(radio,text);list.append(label);radios.push(radio);
 }
 const entry={list,radios};choices.set(select,entry);
 select.classList.add('nj-dot-choice-source');select.hidden=true;select.setAttribute('aria-hidden','true');select.tabIndex=-1;
 select.after(list);
 select.addEventListener('change',()=>syncChoice(select,entry));
 syncChoice(select,entry);renderTree(list);
}
function updateChoices(){
 for(const select of document.querySelectorAll('select.answer-select'))enhanceChoice(select);
 for(const [select,entry] of choices){if(!select.isConnected){choices.delete(select);continue;}syncChoice(select,entry);}
}
function start(){
 if(!document.body)return;
 renderTree(document.body);updateChoices();
 if(typeof MutationObserver==='function'){
  const observer=new MutationObserver(records=>{
   for(const change of records){
    if(change.type==='characterData')renderText(change.target);
    else if(change.type==='childList')for(const node of change.addedNodes)renderTree(node);
   }
   updateChoices();
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid','disabled']});
 }
 // The skill layout resets the hidden original select; synchronise the visible radios
 // after its existing click/reset handlers have run.
 document.addEventListener('click',event=>{
  if(event.target.closest?.('#reset'))Promise.resolve().then(updateChoices);
 });
 document.addEventListener('reset',()=>Promise.resolve().then(updateChoices));
}
if(typeof module==='object'&&module.exports)module.exports={notationParts,splitText,makeNotation,renderText,renderTree,enhanceChoice,syncChoice,updateChoices};
if(typeof document==='undefined')return;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

</script>
