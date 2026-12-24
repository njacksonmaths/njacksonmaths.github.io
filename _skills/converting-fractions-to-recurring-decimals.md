---
layout: skill
title: Converting Fractions to Recurring Decimals
skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-fractions-to-recurring-decimals
objective: Convert fractions into exact recurring decimals by dividing the numerator by the denominator, recognising repeated remainders and using dot notation.
hero:
  left: 2/11
  right: 0.1̇8̇
  caption: The block 18 repeats forever.
video_id: ''
video_title: Converting fractions to recurring decimals
video_plan:
- 'Recall that the fraction bar means division: divide the numerator by the denominator. Begin with the whole-number part and remainder.'
- Model 1/3 = 0.3̇, showing how the same remainder appears again.
- Model 2/11 = 0.1̇8̇; use dots above the first and last digits of the repeating block.
- Convert 5/12 = 0.416̇, identifying the non-repeating prefix before the block begins.
- Include a zero inside a recurring block, a longer period and an improper fraction. Retain exact dot notation instead of rounding.
examples:
- heading: One recurring digit
  prompt: Convert 1/3 to an exact recurring decimal.
  steps:
  - Divide 1 by 3. The whole-number quotient is 0, with remainder 1.
  - 1 × 10 = 10; 10 ÷ 3 gives digit 3, remainder 1.
  - Remainder 1 has appeared before. Repeat the block 3 indefinitely.
  answer: 1/3 = 0.3̇
  note: The same non-zero remainder returns immediately, so only one digit repeats.
- heading: A repeating block of two digits
  prompt: Convert 2/11 to an exact recurring decimal.
  steps:
  - Divide 2 by 11. The whole-number quotient is 0, with remainder 2.
  - 2 × 10 = 20; 20 ÷ 11 gives digit 1, remainder 9.
  - 9 × 10 = 90; 90 ÷ 11 gives digit 8, remainder 2.
  - Remainder 2 has appeared before. Repeat the block 18 indefinitely.
  answer: 2/11 = 0.1̇8̇
  note: The repetition starts at the first division step because remainder 2 returns.
- heading: A mixed recurring decimal
  prompt: Convert 5/12 to an exact recurring decimal.
  steps:
  - Divide 5 by 12. The whole-number quotient is 0, with remainder 5.
  - 5 × 10 = 50; 50 ÷ 12 gives digit 4, remainder 2.
  - 2 × 10 = 20; 20 ÷ 12 gives digit 1, remainder 8.
  - 8 × 10 = 80; 80 ÷ 12 gives digit 6, remainder 8.
  - Remainder 8 has appeared before. Write the prefix 41 once, then repeat the block 6 indefinitely.
  answer: 5/12 = 0.416̇
  note: The digits 4 and 1 are non-repeating. Only 6 recurs.
- heading: An improper fraction
  prompt: Convert 13/11 to an exact recurring decimal.
  steps:
  - Divide 13 by 11. The whole-number quotient is 1, with remainder 2.
  - 2 × 10 = 20; 20 ÷ 11 gives digit 1, remainder 9.
  - 9 × 10 = 90; 90 ÷ 11 gives digit 8, remainder 2.
  - Remainder 2 has appeared before. Repeat the block 18 indefinitely.
  answer: 13/11 = 1.1̇8̇
  note: The whole-number quotient is 1. The decimal part has the same recurring block as 2/11.
diagnostic:
- prompt: Which calculation converts a fraction such as 2/11 to a decimal?
  options:
  - text: 11 ÷ 2
    correct: false
    feedback: This would divide the denominator by the numerator, reversing the fraction.
  - text: 2 ÷ 11
    correct: true
    feedback: Correct. Divide the numerator by the denominator.
  - text: 2 × 11
    correct: false
    feedback: Multiplying does not convert the fraction to a decimal.
  - text: 11 − 2
    correct: false
    feedback: Subtraction does not calculate the value of the fraction.
- prompt: When dividing 1 by 6, the first two decimal digits are 1 and 6, and remainder 4 has repeated. Which exact notation is correct?
  options:
  - text: 0.1̇6̇
    correct: false
    feedback: This repeats both 1 and 6, giving 0.161616….
  - text: 0.6̇
    correct: false
    feedback: This incorrectly omits the non-repeating first digit 1.
  - text: '0.167'
    correct: false
    feedback: This is a rounded approximation, not the exact fraction.
  - text: 0.16̇
    correct: true
    feedback: Correct. The 1 occurs once, and the 6 repeats forever.
- prompt: In the decimal division for 1/11, the first decimal digit is 0 and the second is 9, after which remainder 1 returns. Which is correct?
  options:
  - text: 0.0̇9̇
    correct: true
    feedback: Correct. The entire block 09 recurs.
  - text: 0.09̇
    correct: false
    feedback: This denotes 0.09999…, not 0.090909….
  - text: 0.9̇
    correct: false
    feedback: The leading zero in the repeating block must be kept.
  - text: '0.09'
    correct: false
    feedback: This is a terminating decimal and is not exactly 1/11.
practice:
- heading: Pure recurring decimals
  items:
  - prompt: Convert 2/3 to an exact recurring decimal.
    answer_type: choice
    choices:
    - '0.67'
    - 0.6̇
    - 0.2̇
    - 0.67̇
    answer: 0.6̇
    solution: '2 ÷ 3: whole-number quotient 0, remainder 2. 20 ÷ 3 gives 6 remainder 2. Remainder 2 repeats. The repeating block is 6. Hence 2/3 = 0.6̇.'
  - prompt: Convert 4/9 to an exact recurring decimal.
    answer_type: choice
    choices:
    - '0.4'
    - 0.9̇
    - 0.4̇
    - 0.5̇
    answer: 0.4̇
    solution: '4 ÷ 9: whole-number quotient 0, remainder 4. 40 ÷ 9 gives 4 remainder 4. Remainder 4 repeats. The repeating block is 4. Hence 4/9 = 0.4̇.'
  - prompt: Convert 5/11 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.4̇5̇
    - 0.45̇
    - 0.5̇4̇
    - '0.45'
    answer: 0.4̇5̇
    solution: '5 ÷ 11: whole-number quotient 0, remainder 5. 50 ÷ 11 gives 4 remainder 6. 60 ÷ 11 gives 5 remainder 5. Remainder 5 repeats. The repeating block is 45. Hence 5/11 = 0.4̇5̇.'
  - prompt: Convert 1/11 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.09̇
    - 0.9̇
    - '0.09'
    - 0.0̇9̇
    answer: 0.0̇9̇
    solution: '1 ÷ 11: whole-number quotient 0, remainder 1. 10 ÷ 11 gives 0 remainder 10. 100 ÷ 11 gives 9 remainder 1. Remainder 1 repeats. The repeating block is 09. Hence 1/11 = 0.0̇9̇.'
- heading: Mixed recurring decimals
  items:
  - prompt: Convert 1/6 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.1̇6̇
    - 0.16̇
    - 0.6̇
    - '0.167'
    answer: 0.16̇
    solution: '1 ÷ 6: whole-number quotient 0, remainder 1. 10 ÷ 6 gives 1 remainder 4. 40 ÷ 6 gives 6 remainder 4. Remainder 4 repeats. The non-repeating decimal digits are 1. The repeating block is 6. Hence 1/6 = 0.16̇.'
  - prompt: Convert 7/12 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.5̇8̇
    - 0.58̇
    - 0.583̇
    - '0.583'
    answer: 0.583̇
    solution: '7 ÷ 12: whole-number quotient 0, remainder 7. 70 ÷ 12 gives 5 remainder 10. 100 ÷ 12 gives 8 remainder 4. 40 ÷ 12 gives 3 remainder 4. Remainder 4 repeats. The non-repeating decimal digits are 58. The repeating block is 3. Hence 7/12 = 0.583̇.'
  - prompt: Convert 1/15 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.06̇
    - 0.6̇
    - 0.0̇6̇
    - '0.067'
    answer: 0.06̇
    solution: '1 ÷ 15: whole-number quotient 0, remainder 1. 10 ÷ 15 gives 0 remainder 10. 100 ÷ 15 gives 6 remainder 10. Remainder 10 repeats. The non-repeating decimal digits are 0. The repeating block is 6. Hence 1/15 = 0.06̇.'
  - prompt: Convert 7/30 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.2̇3̇
    - 0.3̇
    - '0.233'
    - 0.23̇
    answer: 0.23̇
    solution: '7 ÷ 30: whole-number quotient 0, remainder 7. 70 ÷ 30 gives 2 remainder 10. 100 ÷ 30 gives 3 remainder 10. Remainder 10 repeats. The non-repeating decimal digits are 2. The repeating block is 3. Hence 7/30 = 0.23̇.'
- heading: Longer repeating blocks and improper fractions
  items:
  - prompt: Convert 1/7 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.1̇4285̇
    - 0.1̇42875̇
    - 0.1̇42857̇
    - '0.142857'
    answer: 0.1̇42857̇
    solution: '1 ÷ 7: whole-number quotient 0, remainder 1. 10 ÷ 7 gives 1 remainder 3. 30 ÷ 7 gives 4 remainder 2. 20 ÷ 7 gives 2 remainder 6. 60 ÷ 7 gives 8 remainder 4. 40 ÷ 7 gives 5 remainder 5. 50 ÷ 7 gives 7 remainder 1. Remainder 1 repeats. The repeating block is 142857. Hence 1/7 = 0.1̇42857̇.'
  - prompt: Convert 4/13 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 0.3̇07692̇
    - 0.3̇0769̇
    - 0.3̇07629̇
    - 0.30̇7692̇
    answer: 0.3̇07692̇
    solution: '4 ÷ 13: whole-number quotient 0, remainder 4. 40 ÷ 13 gives 3 remainder 1. 10 ÷ 13 gives 0 remainder 10. 100 ÷ 13 gives 7 remainder 9. 90 ÷ 13 gives 6 remainder 12. 120 ÷ 13 gives 9 remainder 3. 30 ÷ 13 gives 2 remainder 4. Remainder 4 repeats. The repeating block is 307692. Hence 4/13 = 0.3̇07692̇.'
  - prompt: Convert 19/6 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 3.1̇6̇
    - 3.6̇
    - '3.167'
    - 3.16̇
    answer: 3.16̇
    solution: '19 ÷ 6: whole-number quotient 3, remainder 1. 10 ÷ 6 gives 1 remainder 4. 40 ÷ 6 gives 6 remainder 4. Remainder 4 repeats. The non-repeating decimal digits are 1. The repeating block is 6. Hence 19/6 = 3.16̇.'
  - prompt: Convert 29/22 to an exact recurring decimal.
    answer_type: choice
    choices:
    - 1.3̇1̇
    - 1.31̇8̇
    - 1.3̇18̇
    - 1.318̇
    answer: 1.31̇8̇
    solution: '29 ÷ 22: whole-number quotient 1, remainder 7. 70 ÷ 22 gives 3 remainder 4. 40 ÷ 22 gives 1 remainder 18. 180 ÷ 22 gives 8 remainder 4. Remainder 4 repeats. The non-repeating decimal digits are 3. The repeating block is 18. Hence 29/22 = 1.31̇8̇.'
challenge:
  prompt: Consider the fractions n/12, where n is a whole number from 1 to 11. Which numerators give an exact recurring decimal whose shortest recurring block consists of the single digit 3? Find the smallest numerator, the greatest numerator, and the number of such fractions.
  answer_type: multi_part
  parts:
  - label: Smallest numerator
    answer_type: integer
    answer: '1'
  - label: Greatest numerator
    answer_type: integer
    answer: '10'
  - label: Number of fractions
    answer_type: integer
    answer: '4'
  solution: The four fractions are 1/12 = 0.083̇, 4/12 = 0.3̇, 7/12 = 0.583̇ and 10/12 = 0.83̇. The numerators increase by 3 because 3/12 = 0.25, which changes the non-repeating prefix, while the recurring digit remains 3. The fractions with numerators 2, 5, 8 and 11 recur with digit 6; those with 3, 6 and 9 terminate. Therefore the smallest numerator is 1, the greatest is 10, and there are four fractions.
related:
- kind: Prerequisite
  title: Converting Fractions to Decimals
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-to-decimals
  description: Divide the numerator by the denominator.
- kind: Prerequisite
  title: Representing Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--representing-recurring-decimals
  description: Write a repeating block using dot notation.
- kind: Related skill
  title: Recognising Terminating and Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--recognising-terminating-and-recurring-decimals
  description: Identify a repeated non-zero remainder.
- kind: Next skill
  title: Converting Pure Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-pure-recurring-decimals-to-fractions
  description: Reverse the conversion when the repeating block starts immediately.
- kind: Related skill
  title: Converting Mixed Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-mixed-recurring-decimals-to-fractions
  description: Reverse the conversion when non-repeating digits come first.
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

.frd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:12px;margin:12px 0}
.frd-example{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.frd-example h4,.frd-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.frd-number{font-weight:750;font-size:clamp(1.15rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.8;overflow-wrap:anywhere}
.frd-table-wrap{overflow-x:auto}
.frd-table{border-collapse:collapse;text-align:center;width:100%;font-size:.9rem;min-width:330px;font-variant-numeric:tabular-nums}
.frd-example .frd-table{min-width:0}
.frd-table th,.frd-table td{padding:8px 5px;border-bottom:1px solid #e2e8eb}
.frd-table th{background:#f1f6f8;color:#23445e;font-size:.8rem;line-height:1.3}
.frd-table .frd-repeat-start td{background:#f1f8f6}
.frd-table .frd-repeat-end td{font-weight:750;color:#075d55}
.frd-table .frd-repeat-start td:first-child,.frd-table .frd-repeat-end td:last-child{background:#d5efe9}
.frd-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.frd-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.frd-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 160px;color:#23445e}
.frd-field select,.frd-field input{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%;box-sizing:border-box}
.frd-field input[aria-invalid=true]{border:2px solid #a63b25;background:#fff7f4}
.frd-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.frd-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.frd-panel{border:1px solid #d9e4e8;background:white;border-radius:10px;padding:14px;margin-top:10px}
.frd-panel[hidden],.frd-form[hidden]{display:none!important}
.frd-fraction{font-weight:750;font-size:1.35rem;text-align:center;margin:9px 0}
.frd-small{font-size:.88rem;color:#526877}
.frd-working{font-size:1.5rem;font-weight:750;color:#23445e;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;margin:8px 0}
.frd-tiles{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;padding:12px 0}
.frd-whole{font-size:1.45rem;font-weight:750;font-variant-numeric:tabular-nums}
.frd-digit{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:0;background:#f4f8fa;color:#23445e;border:1px solid #a6bdc6;border-radius:7px;min-width:42px;min-height:56px;padding:3px 7px;cursor:pointer;line-height:1}
.frd-digit[aria-pressed=true]{background:#d5efe9;color:#075d55;border:2px solid #08786f;padding:2px 6px}
.frd-marker{display:block;height:16px;font-size:1.25rem;line-height:1;color:#075d55;font-weight:800}
.frd-value{font-size:1.4rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1.25}
.frd-preview{background:#f3f8f7;border:1px solid #d4e5e1;border-radius:9px;padding:9px 13px;margin:10px 0;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.frd-exact{font-weight:800;font-size:1.5rem;color:#075d55;font-variant-numeric:tabular-nums;line-height:1.8;overflow-wrap:anywhere}
.frd-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.frd-feedback[data-state=correct]{color:#075d55}.frd-feedback[data-state=retry]{color:#a63b25}
.frd-result{display:flex;align-items:center;flex-wrap:wrap;gap:12px}
@media(max-width:480px){.frd-explorer{padding:10px}.frd-panel{padding:10px}.frd-btn{font-size:.87rem}.frd-digit{min-width:38px;min-height:52px}.frd-table{font-size:.82rem}.frd-table th{font-size:.75rem}}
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
<h3>Divide the numerator by the denominator</h3>
<p>A fraction bar means division. Write the whole-number quotient first. To find the decimal digits, multiply the remainder by 10, divide by the denominator, then repeat the process using the new remainder.</p>
<div class="mx-model"><p class="mx-equation"><span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> = 1 ÷ 3</p><ol><li>1 ÷ 3 = 0 remainder 1.</li><li>10 ÷ 3 = 3 remainder 1.</li><li>The remainder 1 has returned, so every following decimal digit is 3.</li></ol><p class="frd-number"><span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span> = 0.333333… = <span class="nj-recurring" role="math" aria-label="0 point 3 recurring" data-nj-recurring="0.3̇">0.<span class="nj-recurring-digit">3</span></span></p></div>
<h3>Recognise the repeating remainder</h3>
<p>A repeated non-zero remainder leads to exactly the same future division steps. The repeating digits begin at the first step made from that remainder, and end just before it would be used again.</p>
<div class="frd-grid"><div class="frd-example"><h4>Pure recurring decimal: <span class="mx-fraction" aria-label="2 over 11"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">11</span></span></h4><p class="frd-small">Whole-number quotient 0; initial remainder 2.</p><div class="frd-table-wrap"><table class="frd-table"><thead><tr><th scope="col">Remainder before</th><th scope="col">× 10</th><th scope="col">Digit</th><th scope="col">Remainder after</th></tr></thead><tbody><tr class="frd-repeat-start"><td>2</td><td>20</td><td>1</td><td>9</td></tr><tr class="frd-repeat-end"><td>9</td><td>90</td><td>8</td><td>2</td></tr></tbody></table></div><p class="frd-number">0.181818… = <span class="nj-recurring" role="math" aria-label="0 point 1 8 recurring" data-nj-recurring="0.1̇8̇">0.<span class="nj-recurring-digit">1</span><span class="nj-recurring-digit">8</span></span></p><p>Remainder 2 returns. The repeating block is 18.</p></div><div class="frd-example"><h4>Mixed recurring decimal: <span class="mx-fraction" aria-label="5 over 12"><span class="mx-top" aria-hidden="true">5</span><span class="mx-bottom" aria-hidden="true">12</span></span></h4><p class="frd-small">Whole-number quotient 0; initial remainder 5.</p><div class="frd-table-wrap"><table class="frd-table"><thead><tr><th scope="col">Remainder before</th><th scope="col">× 10</th><th scope="col">Digit</th><th scope="col">Remainder after</th></tr></thead><tbody><tr class=""><td>5</td><td>50</td><td>4</td><td>2</td></tr><tr class=""><td>2</td><td>20</td><td>1</td><td>8</td></tr><tr class="frd-repeat-start frd-repeat-end"><td>8</td><td>80</td><td>6</td><td>8</td></tr></tbody></table></div><p class="frd-number">0.41666… = <span class="nj-recurring" role="math" aria-label="0 point 4 1 then 6 recurring" data-nj-recurring="0.416̇">0.41<span class="nj-recurring-digit">6</span></span></p><p>Remainder 8 returns. The repeating block is 6.</p></div></div>
<p>In the first example, both digits (18) recur. In the second, 41 occurs only once and only the digit 6 recurs. Place one dot above a single repeating digit, or dots above the first and last digits of a longer block.</p>
<h3>Keep zeros and the whole-number part</h3>
<div class="frd-grid"><div class="frd-example"><h4>A zero within the block: <span class="mx-fraction" aria-label="1 over 11"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">11</span></span></h4><p class="frd-small">Whole-number quotient 0; initial remainder 1.</p><div class="frd-table-wrap"><table class="frd-table"><thead><tr><th scope="col">Remainder before</th><th scope="col">× 10</th><th scope="col">Digit</th><th scope="col">Remainder after</th></tr></thead><tbody><tr class="frd-repeat-start"><td>1</td><td>10</td><td>0</td><td>10</td></tr><tr class="frd-repeat-end"><td>10</td><td>100</td><td>9</td><td>1</td></tr></tbody></table></div><p class="frd-number">0.090909… = <span class="nj-recurring" role="math" aria-label="0 point 0 9 recurring" data-nj-recurring="0.0̇9̇">0.<span class="nj-recurring-digit">0</span><span class="nj-recurring-digit">9</span></span></p><p>Remainder 1 returns. The repeating block is 09.</p></div><div class="frd-example"><h4>An improper fraction: <span class="mx-fraction" aria-label="13 over 11"><span class="mx-top" aria-hidden="true">13</span><span class="mx-bottom" aria-hidden="true">11</span></span></h4><p class="frd-small">Whole-number quotient 1; initial remainder 2.</p><div class="frd-table-wrap"><table class="frd-table"><thead><tr><th scope="col">Remainder before</th><th scope="col">× 10</th><th scope="col">Digit</th><th scope="col">Remainder after</th></tr></thead><tbody><tr class="frd-repeat-start"><td>2</td><td>20</td><td>1</td><td>9</td></tr><tr class="frd-repeat-end"><td>9</td><td>90</td><td>8</td><td>2</td></tr></tbody></table></div><p class="frd-number">1.181818… = <span class="nj-recurring" role="math" aria-label="1 point 1 8 recurring" data-nj-recurring="1.1̇8̇">1.<span class="nj-recurring-digit">1</span><span class="nj-recurring-digit">8</span></span></p><p>Remainder 2 returns. The repeating block is 18.</p></div></div>
<p>Keep every zero that belongs to a repeating block. If the numerator is larger than the denominator, first calculate the whole-number quotient and then continue with the remainder.</p>
<h3>Practise each division step</h3>
<p>Choose a fraction. Work out the quotient digit and remainder at every step. When a remainder repeats, place dots on the correct decimal digits to write the exact recurring decimal.</p>
<div class="frd-explorer" id="frd-explorer">
 <div class="frd-controls"><label class="frd-field" for="frd-round">Choose a fraction<select id="frd-round"><option value="0">Example 1</option><option value="1">Example 2</option><option value="2">Example 3</option><option value="3">Example 4</option><option value="4">Example 5</option><option value="5">Example 6</option><option value="6">Example 7</option><option value="7">Example 8</option><option value="8">Example 9</option><option value="9">Example 10</option><option value="10">Example 11</option><option value="11">Example 12</option></select></label><button type="button" id="frd-next" class="frd-btn secondary">Next example</button><button type="button" id="frd-reset" class="frd-btn secondary">Reset</button></div>
 <div class="frd-panel"><h4>1. Set up the division</h4><div class="frd-fraction" id="frd-fraction"></div><p id="frd-initial"></p></div>
 <div class="frd-panel"><h4>2. Calculate the decimal digits</h4><p class="frd-working" id="frd-working" aria-live="polite"></p><div class="frd-table-wrap"><table class="frd-table"><thead><tr><th scope="col">Step</th><th scope="col">Remainder before</th><th scope="col">× 10</th><th scope="col">Digit</th><th scope="col">Remainder after</th></tr></thead><tbody id="frd-rows"></tbody></table></div>
 <p id="frd-task" aria-live="polite"></p>
 <form id="frd-form" class="frd-form" novalidate><div class="frd-controls"><label class="frd-field" for="frd-digit">Next digit<input id="frd-digit" inputmode="numeric" type="text" autocomplete="off" maxlength="1"></label><label class="frd-field" for="frd-remainder">Remainder<input id="frd-remainder" inputmode="numeric" type="text" autocomplete="off" maxlength="3"></label><button class="frd-btn" type="submit">Check step</button></div><div class="frd-controls"><button class="frd-btn secondary" type="button" id="frd-hint">Hint</button><button class="frd-btn secondary" type="button" id="frd-reveal-step">Reveal step</button></div></form>
 <p class="frd-feedback" id="frd-step-feedback" role="status"></p></div>
 <div class="frd-panel" id="frd-dot-panel" hidden><h4>3. Write the exact recurring decimal</h4><p class="frd-small">Select the digit or digits to dot. Use one dot for one recurring digit; otherwise dot the first and last digits of the repeating block.</p><div class="frd-tiles" id="frd-dots" aria-label="Select digits to dot"></div><div class="frd-preview"><span class="frd-small">Your notation</span><span id="frd-preview" class="frd-exact" aria-live="polite"></span></div><div class="frd-controls"><button class="frd-btn" type="button" id="frd-check-dots">Check notation</button><button class="frd-btn secondary" type="button" id="frd-clear-dots">Clear dots</button><button class="frd-btn secondary" type="button" id="frd-dot-hint">Hint</button><button class="frd-btn secondary" type="button" id="frd-show-answer">Reveal answer</button></div><p class="frd-feedback" id="frd-dot-feedback" role="status"></p><p class="frd-small" id="frd-pattern" aria-live="polite"></p><div class="frd-result" id="frd-result" aria-live="polite"></div></div>
 <noscript><p>The activity requires JavaScript. Use the division tables and worked examples above.</p></noscript>
</div>
<div class="warning"><strong>Common mistake:</strong> rounding the decimal too early. For instance, <span class="mx-fraction" aria-label="2 over 3"><span class="mx-top" aria-hidden="true">2</span><span class="mx-bottom" aria-hidden="true">3</span></span> is approximately 0.67, but its exact value is <span class="nj-recurring" role="math" aria-label="0 point 6 recurring" data-nj-recurring="0.6̇">0.<span class="nj-recurring-digit">6</span></span>. Keep the exact recurring notation unless a question explicitly asks you to round.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall short division, how to convert fractions to decimals, and how to identify and represent recurring decimal digits.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {n:1,d:3},{n:5,d:9},{n:2,d:11},{n:1,d:6},
 {n:5,d:12},{n:1,d:90},{n:7,d:15},{n:1,d:7},
 {n:4,d:13},{n:6,d:18},{n:17,d:6},{n:29,d:22}
];
function analyse(n,d){
 if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<1||d>10000||n>1000000)throw new Error('Invalid fraction');
 const whole=Math.floor(n/d),initial=n%d,seen=new Map(),steps=[];
 let remainder=initial,digits='',start=-1;
 while(remainder!==0){
  if(seen.has(remainder)){start=seen.get(remainder);break;}
  seen.set(remainder,digits.length);
  const scaled=remainder*10,digit=Math.floor(scaled/d),next=scaled%d;
  steps.push({before:remainder,scaled,digit,after:next});
  digits+=digit;remainder=next;
 }
 return {n,d,whole,initial,steps,digits,start,remainder,type:start<0?'Terminating':'Recurring',prefix:start<0?digits:digits.slice(0,start),cycle:start<0?'':digits.slice(start)};
}
function dotsFor(m){return m.start<0?[]:m.cycle.length===1?[m.start]:[m.start,m.digits.length-1];}
function notation(m,dots=dotsFor(m)){return String(m.whole)+(m.digits?'.'+[...m.digits].map((v,i)=>v+(dots.includes(i)?'\u0307':'')).join(''):'');}
function gradeStep(m,pos,digit,remainder){
 const s=m.steps[pos];
 if(!s)return {status:'retry',message:'The division is already complete.'};
 digit=String(digit).trim();remainder=String(remainder).trim();
 if(!/^\d$/.test(digit)||!/^\d+$/.test(remainder))return {status:'retry',field:'both',message:'Enter a single decimal digit and a whole-number remainder.'};
 if(Number(digit)!==s.digit)return {status:'retry',field:'digit',message:'Check how many whole groups of '+m.d+' fit into '+s.scaled+'.'};
 if(Number(remainder)!==s.after)return {status:'retry',field:'remainder',message:'Subtract '+s.digit+' × '+m.d+' from '+s.scaled+' to find the remainder.'};
 return {status:'correct',message:'Correct: '+s.scaled+' = '+s.digit+' × '+m.d+' + '+s.after+'.'};
}
function gradeDots(m,dots){
 const correct=dotsFor(m),sorted=[...dots].sort((a,b)=>a-b);
 return sorted.length===correct.length&&sorted.every((v,i)=>v===correct[i]);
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
if(typeof module==='object'&&module.exports)module.exports={rounds,analyse,dotsFor,notation,gradeStep,gradeDots};
if(typeof document==='undefined')return;
function setup(){
 formatDisplays();
 if(typeof MutationObserver!=='undefined'){
  let pending=false;
  const obs=new MutationObserver(()=>{if(!pending){pending=true;Promise.resolve().then(()=>{pending=false;formatDisplays();});}});
  for(const node of document.querySelectorAll('#check,#practice,#challenge'))obs.observe(node,{childList:true,subtree:true,characterData:true});
 }
 const by=id=>document.getElementById('frd-'+id);
 const round=by('round'),next=by('next'),reset=by('reset'),fraction=by('fraction'),initial=by('initial'),table=by('rows'),working=by('working'),task=by('task'),form=by('form'),digit=by('digit'),rem=by('remainder'),hint=by('hint'),reveal=by('reveal-step'),stepFeedback=by('step-feedback'),dotPanel=by('dot-panel'),dotsBox=by('dots'),preview=by('preview'),dotFeedback=by('dot-feedback'),checkDots=by('check-dots'),clearDots=by('clear-dots'),dotHint=by('dot-hint'),showAnswer=by('show-answer'),result=by('result'),pattern=by('pattern');
 if(!round)return;
 let m,pos=0,dots=[];
 function say(node,message,status=''){node.textContent=message;node.dataset.state=status;}
 function clearInputs(){digit.value='';rem.value='';digit.removeAttribute('aria-invalid');rem.removeAttribute('aria-invalid');}
 function row(s,i,done){
  const tr=el('tr');for(const v of [i+1,s.before,s.scaled,s.digit,s.after])tr.append(el('td',null,v));
  if(done&&i===m.start)tr.classList.add('frd-repeat-start');
  if(done&&i===m.steps.length-1)tr.classList.add('frd-repeat-end');
  return tr;
 }
 function renderProgress(){
  const done=pos===m.steps.length;table.replaceChildren();
  if(!pos){const tr=el('tr'),td=el('td',null,'Complete the first division step below.');td.colSpan=5;tr.append(td);table.append(tr);}
  for(let i=0;i<pos;i++)table.append(row(m.steps[i],i,done));
  working.textContent=m.whole+'.'+m.digits.slice(0,pos)+(done?'':'…');
  form.hidden=done;dotPanel.hidden=!done;
  if(done){
   task.textContent=m.type==='Recurring'?'Remainder '+m.remainder+' has appeared before. From that remainder, the same digits will repeat.':'The remainder is zero, so the decimal terminates.';
   renderDots();return;
  }
  const s=m.steps[pos];task.textContent='Step '+(pos+1)+': '+s.before+' × 10 = '+s.scaled+'. Now divide '+s.scaled+' by '+m.d+'.';
 }
 function renderPreview(){
  preview.textContent=notation(m,dots);
  preview.setAttribute('aria-label','Your decimal: '+m.whole+' point '+[...m.digits].map((v,i)=>v+(dots.includes(i)?' dotted':'')).join(' '));
 }
 function renderDots(){
  dotsBox.replaceChildren(el('span','frd-whole',m.whole+'.'));
  for(const [i,v] of [...m.digits].entries()){
   const b=el('button','frd-digit');b.type='button';b.dataset.index=String(i);
   const marker=el('span','frd-marker',dots.includes(i)?'•':'');marker.setAttribute('aria-hidden','true');
   const value=el('span','frd-value',v);
   const set=()=>{b.setAttribute('aria-pressed',String(dots.includes(i)));b.setAttribute('aria-label','Decimal digit '+(i+1)+': '+v+'. '+(dots.includes(i)?'Remove dot':'Place dot'));marker.textContent=dots.includes(i)?'•':'';};
   set();b.append(marker,value);
   b.addEventListener('click',()=>{if(dots.includes(i))dots=dots.filter(j=>j!==i);else if(dots.length<2)dots.push(i);else{say(dotFeedback,'At most two dots are needed. Remove a dot before placing another.','retry');return;}set();renderPreview();say(dotFeedback,'');result.replaceChildren();});
   dotsBox.append(b);
  }
  renderPreview();
 }
 function load(){
  const r=rounds[Number(round.value)]||rounds[0];m=analyse(r.n,r.d);pos=0;dots=[];
  fraction.replaceChildren(frac(r.n,r.d));initial.textContent=r.n+' ÷ '+r.d+' = '+m.whole+' remainder '+m.initial+'.';
  clearInputs();say(stepFeedback,'');say(dotFeedback,'');pattern.textContent='';result.replaceChildren();dotPanel.hidden=true;renderProgress();
 }
 function advance(message){pos++;clearInputs();say(stepFeedback,message,'correct');renderProgress();if(pos<m.steps.length)digit.focus();}
 form.addEventListener('submit',ev=>{
  ev.preventDefault();const g=gradeStep(m,pos,digit.value,rem.value);
  digit.removeAttribute('aria-invalid');rem.removeAttribute('aria-invalid');
  if(g.status==='correct'){advance(g.message);return;}
  if(g.field==='digit'||g.field==='both')digit.setAttribute('aria-invalid','true');
  if(g.field==='remainder'||g.field==='both')rem.setAttribute('aria-invalid','true');
  say(stepFeedback,g.message,'retry');
 });
 hint.addEventListener('click',()=>{if(pos>=m.steps.length)return;const s=m.steps[pos];say(stepFeedback,'Use a multiple of '+m.d+' that is no larger than '+s.scaled+'. That multiple gives the digit; subtract it to find the remainder.');});
 reveal.addEventListener('click',()=>{if(pos>=m.steps.length)return;const s=m.steps[pos];advance('Step revealed: '+s.scaled+' = '+s.digit+' × '+m.d+' + '+s.after+'.');});
 function showResult(){const exact=el('span','frd-exact',notation(m));result.replaceChildren(exact,el('p','frd-small',(m.prefix?'Non-repeating decimal digits: '+m.prefix+'. ': 'The recurring block starts immediately after the decimal point. ')+'Repeating block: '+m.cycle+'.'));}
 checkDots.addEventListener('click',()=>{if(pos<m.steps.length)return;if(gradeDots(m,dots)){say(dotFeedback,'Correct. This is the exact recurring decimal.','correct');showResult();}else{say(dotFeedback,'Check which digit follows the first occurrence of the repeating remainder. Dot that digit and the last digit of the block (one dot if only one digit repeats).','retry');result.replaceChildren();}});
 clearDots.addEventListener('click',()=>{dots=[];renderDots();say(dotFeedback,'');result.replaceChildren();});
 dotHint.addEventListener('click',()=>{pattern.textContent='The repeating remainder is '+m.remainder+'. Find the earlier row with this value in the Remainder before column. From that row, '+m.cycle.length+' digit'+(m.cycle.length===1?' repeats.':'s repeat.');});
 showAnswer.addEventListener('click',()=>{if(pos<m.steps.length)return;dots=dotsFor(m);renderDots();say(dotFeedback,'Solution revealed. Try another fraction independently.');showResult();});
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
