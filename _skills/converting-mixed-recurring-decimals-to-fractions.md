---
layout: skill
title: Converting Mixed Recurring Decimals to Fractions
skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-mixed-recurring-decimals-to-fractions
objective: Convert a recurring decimal with a non-repeating prefix into an exact simplified fraction by multiplying by two powers of ten and subtracting the equations.
hero:
  left: 0.16̇
  right: 1/6
  caption: Align the recurring tails, then subtract.
video_id: ''
video_title: Converting mixed recurring decimals to fractions
video_plan:
- Contrast pure 0.2̇7̇ and mixed 0.16̇ recurring decimals. A mixed recurring decimal has one or more decimal digits before the repeating block.
- 'Model 0.16̇: let x = 0.1666…, form 10x and 100x, subtract to obtain 90x = 15 and simplify to 1/6.'
- Use 0.12̇3̇ to show that the two powers depend on both the length of the non-repeating prefix and the length of the repeating block.
- Include leading zeros, for example 0.042̇7̇. Use 100x and 10000x so the two decimal tails match.
- Extend to an original value greater than one, for example 2.051̇8̇. Subtract both whole-number parts, then simplify.
- Compare the algebraic method with the denominator pattern of 9s followed by zeros. Emphasise that the numerator comes from subtraction, not simply the written recurring digits.
examples:
- heading: One non-repeating digit and one recurring digit
  prompt: Convert 0.16̇ to a fraction in lowest terms.
  steps:
  - Let x = 0.16̇ = 0.1666….
  - 'Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 1.666….'
  - 'Multiply the original x by 100 to move past the non-repeating digits and one whole recurring block: 100x = 16.666….'
  - 'Subtract the smaller equation from the larger: 100x − 10x = 16 − 1. The identical recurring parts cancel.'
  - 90x = 15, so x = 15/90.
  - 'Divide numerator and denominator by their highest common factor, 15: 15/90 = 1/6.'
  answer: 1/6
  note: Use 10x and 100x; subtract to obtain 90x, not 99x.
- heading: A two-digit recurring block
  prompt: Convert 0.12̇3̇ to a fraction in lowest terms.
  steps:
  - Let x = 0.12̇3̇ = 0.1232323….
  - 'Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 1.232323….'
  - 'Multiply the original x by 1000 to move past the non-repeating digits and one whole recurring block: 1000x = 123.232323….'
  - 'Subtract the smaller equation from the larger: 1000x − 10x = 123 − 1. The identical recurring parts cancel.'
  - 990x = 122, so x = 122/990.
  - 'Divide numerator and denominator by their highest common factor, 2: 122/990 = 61/495.'
  answer: 61/495
  note: The recurring block is 23, so align 10x and 1000x to cancel the complete block.
- heading: Non-repeating digits containing a zero
  prompt: Convert 0.042̇7̇ to a fraction in lowest terms.
  steps:
  - Let x = 0.042̇7̇ = 0.04272727….
  - 'Multiply by 100 to move the non-repeating decimal digits to the left of the decimal point: 100x = 4.272727….'
  - 'Multiply the original x by 10000 to move past the non-repeating digits and one whole recurring block: 10000x = 427.272727….'
  - 'Subtract the smaller equation from the larger: 10000x − 100x = 427 − 4. The identical recurring parts cancel.'
  - 9900x = 423, so x = 423/9900.
  - 'Divide numerator and denominator by their highest common factor, 9: 423/9900 = 47/1100.'
  answer: 47/1100
  note: The prefix 04 has two decimal digits, so the smaller multiplier is 100 even though its integer value is 4.
- heading: A mixed recurring decimal greater than one
  prompt: Convert 2.051̇8̇ to a fraction in lowest terms.
  steps:
  - Let x = 2.051̇8̇ = 2.05181818….
  - 'Multiply by 100 to move the non-repeating decimal digits to the left of the decimal point: 100x = 205.181818….'
  - 'Multiply the original x by 10000 to move past the non-repeating digits and one whole recurring block: 10000x = 20518.181818….'
  - 'Subtract the smaller equation from the larger: 10000x − 100x = 20518 − 205. The identical recurring parts cancel.'
  - 9900x = 20313, so x = 20313/9900.
  - 'Divide numerator and denominator by their highest common factor, 9: 20313/9900 = 2257/1100.'
  answer: 2257/1100
  note: The whole-number part 2 is included in both multiplications. The result is an improper fraction.
diagnostic:
- prompt: If x = 0.12̇3̇, which pair of equations should you form to make the recurring decimal parts match?
  options:
  - text: x and 100x
    correct: false
    feedback: The original x has a non-repeating 1, so its decimal part does not match 100x.
  - text: 10x and 100x
    correct: false
    feedback: The recurring block has two digits. These equations differ by just one decimal-place shift.
  - text: 10x and 1000x
    correct: true
    feedback: Correct. Move past the prefix, then one complete recurring block.
  - text: x and 1000x
    correct: false
    feedback: The original x still contains the non-repeating prefix after the decimal point.
- prompt: Let x = 0.27̇. Then 10x = 2.777… and 100x = 27.777…. What is 100x − 10x?
  options:
  - text: 90x = 25
    correct: true
    feedback: Correct. Subtract coefficients and whole-number parts; the recurring tails cancel.
  - text: 99x = 25
    correct: false
    feedback: Subtract 10x, not x.
  - text: 90x = 27
    correct: false
    feedback: You also need to subtract the whole-number part 2.
  - text: 100x = 25
    correct: false
    feedback: You must subtract 10x from 100x.
- prompt: Which fraction is exactly equivalent to 0.06̇ and is in lowest terms?
  options:
  - text: 6/99
    correct: false
    feedback: A non-repeating zero changes the two multipliers; use 10x and 100x.
  - text: 6/100
    correct: false
    feedback: This is the terminating decimal 0.06.
  - text: 6/90
    correct: false
    feedback: This is equivalent but is not simplified.
  - text: 1/15
    correct: true
    feedback: Correct. 90x = 6, so x = 6/90 = 1/15.
practice:
- heading: One non-repeating digit and one recurring digit
  items:
  - prompt: Convert 0.23̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 7/30
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.23̇ = 0.2333…. Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 2.333…. Multiply the original x by 100 to move past the non-repeating digits and one whole recurring block: 100x = 23.333…. Subtract the smaller equation from the larger: 100x − 10x = 23 − 2. The identical recurring parts cancel. 90x = 21, so x = 21/90. Divide numerator and denominator by their highest common factor, 3: 21/90 = 7/30.'
  - prompt: Convert 0.46̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 7/15
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.46̇ = 0.4666…. Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 4.666…. Multiply the original x by 100 to move past the non-repeating digits and one whole recurring block: 100x = 46.666…. Subtract the smaller equation from the larger: 100x − 10x = 46 − 4. The identical recurring parts cancel. 90x = 42, so x = 42/90. Divide numerator and denominator by their highest common factor, 6: 42/90 = 7/15.'
  - prompt: Convert 0.58̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 53/90
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.58̇ = 0.5888…. Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 5.888…. Multiply the original x by 100 to move past the non-repeating digits and one whole recurring block: 100x = 58.888…. Subtract the smaller equation from the larger: 100x − 10x = 58 − 5. The identical recurring parts cancel. 90x = 53, so x = 53/90. 53/90 is already in lowest terms.'
  - prompt: Convert 0.06̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 1/15
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.06̇ = 0.0666…. Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 0.666…. Multiply the original x by 100 to move past the non-repeating digits and one whole recurring block: 100x = 6.666…. Subtract the smaller equation from the larger: 100x − 10x = 6 − 0. The identical recurring parts cancel. 90x = 6, so x = 6/90. Divide numerator and denominator by their highest common factor, 6: 6/90 = 1/15.'
- heading: Longer prefixes and recurring blocks
  items:
  - prompt: Convert 0.24̇5̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 27/110
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.24̇5̇ = 0.2454545…. Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 2.454545…. Multiply the original x by 1000 to move past the non-repeating digits and one whole recurring block: 1000x = 245.454545…. Subtract the smaller equation from the larger: 1000x − 10x = 245 − 2. The identical recurring parts cancel. 990x = 243, so x = 243/990. Divide numerator and denominator by their highest common factor, 9: 243/990 = 27/110.'
  - prompt: Convert 0.036̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 11/300
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.036̇ = 0.03666…. Multiply by 100 to move the non-repeating decimal digits to the left of the decimal point: 100x = 3.666…. Multiply the original x by 1000 to move past the non-repeating digits and one whole recurring block: 1000x = 36.666…. Subtract the smaller equation from the larger: 1000x − 100x = 36 − 3. The identical recurring parts cancel. 900x = 33, so x = 33/900. Divide numerator and denominator by their highest common factor, 3: 33/900 = 11/300.'
  - prompt: Convert 0.042̇7̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 47/1100
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.042̇7̇ = 0.04272727…. Multiply by 100 to move the non-repeating decimal digits to the left of the decimal point: 100x = 4.272727…. Multiply the original x by 10000 to move past the non-repeating digits and one whole recurring block: 10000x = 427.272727…. Subtract the smaller equation from the larger: 10000x − 100x = 427 − 4. The identical recurring parts cancel. 9900x = 423, so x = 423/9900. Divide numerator and denominator by their highest common factor, 9: 423/9900 = 47/1100.'
  - prompt: Convert 0.120̇9̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 133/1100
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.120̇9̇ = 0.12090909…. Multiply by 100 to move the non-repeating decimal digits to the left of the decimal point: 100x = 12.090909…. Multiply the original x by 10000 to move past the non-repeating digits and one whole recurring block: 10000x = 1209.090909…. Subtract the smaller equation from the larger: 10000x − 100x = 1209 − 12. The identical recurring parts cancel. 9900x = 1197, so x = 1197/9900. Divide numerator and denominator by their highest common factor, 9: 1197/9900 = 133/1100.'
- heading: Longer cycles and decimals greater than one
  items:
  - prompt: Convert 0.11̇42857̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 4/35
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.11̇42857̇ = 0.1142857142857142857…. Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 1.142857142857142857…. Multiply the original x by 10000000 to move past the non-repeating digits and one whole recurring block: 10000000x = 1142857.142857142857142857…. Subtract the smaller equation from the larger: 10000000x − 10x = 1142857 − 1. The identical recurring parts cancel. 9999990x = 1142856, so x = 1142856/9999990. Divide numerator and denominator by their highest common factor, 285714: 1142856/9999990 = 4/35.'
  - prompt: Convert 0.0073̇ to a fraction in lowest terms.
    answer_type: fraction
    answer: 11/1500
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 0.0073̇ = 0.007333…. Multiply by 1000 to move the non-repeating decimal digits to the left of the decimal point: 1000x = 7.333…. Multiply the original x by 10000 to move past the non-repeating digits and one whole recurring block: 10000x = 73.333…. Subtract the smaller equation from the larger: 10000x − 1000x = 73 − 7. The identical recurring parts cancel. 9000x = 66, so x = 66/9000. Divide numerator and denominator by their highest common factor, 6: 66/9000 = 11/1500.'
  - prompt: Convert 1.27̇ to an improper fraction in lowest terms.
    answer_type: fraction
    answer: 23/18
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 1.27̇ = 1.2777…. Multiply by 10 to move the non-repeating decimal digits to the left of the decimal point: 10x = 12.777…. Multiply the original x by 100 to move past the non-repeating digits and one whole recurring block: 100x = 127.777…. Subtract the smaller equation from the larger: 100x − 10x = 127 − 12. The identical recurring parts cancel. 90x = 115, so x = 115/90. Divide numerator and denominator by their highest common factor, 5: 115/90 = 23/18.'
  - prompt: Convert 4.051̇8̇ to an improper fraction in lowest terms.
    answer_type: fraction
    answer: 4457/1100
    required_form: simplest_form
    input_hint: Enter the numerator and denominator in lowest terms.
    solution: 'Let x = 4.051̇8̇ = 4.05181818…. Multiply by 100 to move the non-repeating decimal digits to the left of the decimal point: 100x = 405.181818…. Multiply the original x by 10000 to move past the non-repeating digits and one whole recurring block: 10000x = 40518.181818…. Subtract the smaller equation from the larger: 10000x − 100x = 40518 − 405. The identical recurring parts cancel. 9900x = 40113, so x = 40113/9900. Divide numerator and denominator by their highest common factor, 9: 40113/9900 = 4457/1100.'
challenge:
  prompt: A mixed recurring decimal has 3 as its first decimal digit, followed by a single recurring digit d. The digit d is between 1 and 8 inclusive, but cannot be 3. For how many choices of d does the exact fraction have denominator 45 in lowest terms? Find the smallest and greatest such values of d.
  answer_type: multi_part
  parts:
  - label: Number of choices
    answer_type: integer
    answer: '3'
  - label: Smallest possible d
    answer_type: integer
    answer: '1'
  - label: Greatest possible d
    answer_type: integer
    answer: '7'
  solution: 'Let x = 0.3 followed by d recurring. Then 10x = 3 followed by d recurring after the decimal point, and 100x = (30 + d) followed by d recurring after the decimal point. Subtract: 90x = 27 + d, so x is (27 + d) over 90. The simplified denominator is 45 precisely when the highest common factor of 27 + d and 90 is 2. Testing the allowed digits gives d = 1, 5 or 7. For d = 1, x = 28/90 = 14/45; for d = 5, x = 32/90 = 16/45; for d = 7, x = 34/90 = 17/45. Hence there are three choices, from 1 to 7.'
related:
- kind: Prerequisite
  title: Converting Pure Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-pure-recurring-decimals-to-fractions
  description: Use multiplication and subtraction to eliminate recurring decimal digits.
- kind: Prerequisite
  title: Adding and Subtracting Decimals
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--adding-and-subtracting-decimals
  description: Subtract accurately when the decimal points are aligned.
- kind: Related skill
  title: Adding and Subtracting Algebraic Fractions
  skill_id: skill-algebra--algebraic-notation-and-expressions--algebraic-fractions--adding-and-subtracting-algebraic-fractions
  description: Use algebraic fraction skills for more complex expressions.
- kind: Related skill
  title: Converting Fractions to Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-fractions-to-recurring-decimals
  description: Use division to check a fraction against the original decimal.
- kind: Related skill
  title: Representing Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--representing-recurring-decimals
  description: Distinguish the non-repeating prefix from the recurring block.
- kind: Next skill
  title: Rounding to Powers of Ten
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-powers-of-ten
  description: Round whole numbers to a specified place value.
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

.mc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:12px;margin:12px 0}
.mc-example,.mc-panel{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.mc-example h4,.mc-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.mc-number{font-weight:750;font-size:clamp(1.15rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.8;overflow-wrap:anywhere}
.mc-scroll{overflow-x:auto;margin:12px 0}
.mc-equations{display:grid;grid-template-columns:max-content max-content max-content max-content;column-gap:4px;row-gap:6px;align-items:baseline;width:max-content;max-width:none;margin:0 auto;font-size:1.05rem;font-variant-numeric:tabular-nums;font-weight:700;color:#23445e;line-height:1.6}
.mc-row{display:contents}.mc-lhs,.mc-integer{text-align:right;white-space:nowrap}.mc-equals{text-align:center}.mc-tail{background:#d5efe9;border-radius:4px;color:#075d55;padding:1px 3px;white-space:nowrap}
.mc-line{grid-column:1/-1;height:1.5px;background:#526877}
.mc-equations .mc-difference{color:#075d55}
.mc-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.mc-panel{margin-top:10px}.mc-panel[hidden]{display:none!important}
.mc-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.mc-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 155px;color:#23445e}
.mc-field select,.mc-field input{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%;box-sizing:border-box}
.mc-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.mc-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.mc-small{font-size:.88rem;color:#526877}
.mc-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.mc-feedback[data-state=correct]{color:#075d55}.mc-feedback[data-state=retry]{color:#a63b25}.mc-feedback[data-state=simplify]{color:#875417}
.mc-frac-box{display:inline-grid;grid-template-rows:auto 2px auto;gap:6px;width:110px;text-align:center}
.mc-frac-box label{display:flex;flex-direction:column;gap:4px;font-weight:700;color:#526877;font-size:.78rem}
.mc-frac-box input{font:inherit;font-size:1rem;font-weight:750;text-align:center;padding:8px;width:100%;border:1px solid #a6bdc6;border-radius:7px;color:#23445e}
.mc-frac-rule{height:2px;background:#23445e;width:100%}
.mc-result,.mc-raw{display:flex;align-items:center;flex-wrap:wrap;gap:9px;font-weight:750;font-size:1.25rem;color:#075d55;line-height:1.8}
.mc-raw{font-size:1.1rem;color:#23445e;margin:10px 0}
@media(max-width:480px){.mc-explorer{padding:10px}.mc-panel{padding:10px}.mc-btn{font-size:.87rem}.mc-equations{font-size:.92rem}}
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
<h3>Pure and mixed recurring decimals</h3>
<div class="mc-grid">
 <div class="mc-example"><h4>Pure recurring decimal</h4><p class="mc-number"><span class="nj-recurring" role="math" aria-label="0 point 2 7 recurring" data-nj-recurring="0.2̇7̇">0.<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span> = 0.272727…</p><p>The recurring block begins immediately after the decimal point.</p></div>
 <div class="mc-example"><h4>Mixed recurring decimal</h4><p class="mc-number"><span class="nj-recurring" role="math" aria-label="0 point 1 then 6 recurring" data-nj-recurring="0.16̇">0.1<span class="nj-recurring-digit">6</span></span> = 0.166666…</p><p>There is a non-repeating prefix (1), followed by a recurring digit (6).</p></div>
</div>
<p>For a mixed recurring decimal, multiplying by a power of ten based only on the length of the recurring block does not necessarily align the recurring tail with the original decimal. First move past the non-repeating digits; then move past one full recurring block.</p>
<h3>Align the tails and subtract</h3>
<p>Let x equal the original decimal. Choose a smaller power of ten to shift every non-repeating decimal digit to the left of the decimal point. Choose a larger power of ten to shift those digits and one full recurring block. Then subtract the smaller equation from the larger.</p>
<div class="mc-grid"><div class="mc-example"><h4>One non-repeating digit, one recurring digit</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="0 point 1 then 6 recurring" data-nj-recurring="0.16̇">0.1<span class="nj-recurring-digit">6</span></span>. The prefix is 1; the recurring block is 6. Multiply by 10 and 100.</p><div class="mc-scroll"><div class="mc-equations" aria-label="100 x equals 16 point 6 recurring. Subtract 10 x equals 1 point 6 recurring. Result 90 x equals 15."><div class="mc-row"><span class="mc-lhs">100x</span><span class="mc-equals">=</span><span class="mc-integer">16.</span><span class="mc-tail">666…</span></div><div class="mc-row"><span class="mc-lhs">− 10x</span><span class="mc-equals">=</span><span class="mc-integer">1.</span><span class="mc-tail">666…</span></div><div class="mc-line"></div><div class="mc-row"><span class="mc-lhs mc-difference">90x</span><span class="mc-equals">=</span><span class="mc-integer mc-difference">15</span><span></span></div></div></div><p class="mc-number">x = <span class="mx-fraction" aria-label="15 over 90"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">90</span></span> = <span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span></p><p class="mc-small">The coloured recurring tails are identical and cancel.</p></div><div class="mc-example"><h4>One non-repeating digit, two recurring digits</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="0 point 1 then 2 3 recurring" data-nj-recurring="0.12̇3̇">0.1<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">3</span></span>. The prefix is 1; the recurring block is 23. Multiply by 10 and 1000.</p><div class="mc-scroll"><div class="mc-equations" aria-label="1000 x equals 123 point 23 recurring. Subtract 10 x equals 1 point 23 recurring. Result 990 x equals 122."><div class="mc-row"><span class="mc-lhs">1000x</span><span class="mc-equals">=</span><span class="mc-integer">123.</span><span class="mc-tail">232323…</span></div><div class="mc-row"><span class="mc-lhs">− 10x</span><span class="mc-equals">=</span><span class="mc-integer">1.</span><span class="mc-tail">232323…</span></div><div class="mc-line"></div><div class="mc-row"><span class="mc-lhs mc-difference">990x</span><span class="mc-equals">=</span><span class="mc-integer mc-difference">122</span><span></span></div></div></div><p class="mc-number">x = <span class="mx-fraction" aria-label="122 over 990"><span class="mx-top" aria-hidden="true">122</span><span class="mx-bottom" aria-hidden="true">990</span></span> = <span class="mx-fraction" aria-label="61 over 495"><span class="mx-top" aria-hidden="true">61</span><span class="mx-bottom" aria-hidden="true">495</span></span></p><p class="mc-small">The coloured recurring tails are identical and cancel.</p></div></div>
<div class="mx-model"><p><strong>Choose the two powers of ten.</strong></p><div class="mc-scroll"><table style="border-collapse:collapse;width:100%;text-align:center;font-size:.95rem"><thead><tr><th scope="col">Non-repeating digits</th><th scope="col">Recurring digits</th><th scope="col">Smaller multiplier</th><th scope="col">Larger multiplier</th><th scope="col">Subtract</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>10</td><td>100</td><td>90</td></tr><tr><td>1</td><td>2</td><td>10</td><td>1000</td><td>990</td></tr><tr><td>2</td><td>1</td><td>100</td><td>1000</td><td>900</td></tr><tr><td>2</td><td>2</td><td>100</td><td>10000</td><td>9900</td></tr></tbody></table></div><p>The difference between the multipliers becomes the unsimplified denominator. It has one 9 for each recurring digit followed by one zero for each non-repeating decimal digit. The numerator is the difference between the two whole-number parts.</p></div>
<h3>Include leading zeros and the whole-number part</h3>
<div class="mc-grid"><div class="mc-example"><h4>A prefix containing a zero</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="0 point 0 4 then 2 7 recurring" data-nj-recurring="0.042̇7̇">0.04<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span>. The prefix is 04; the recurring block is 27. Multiply by 100 and 10000.</p><div class="mc-scroll"><div class="mc-equations" aria-label="10000 x equals 427 point 27 recurring. Subtract 100 x equals 4 point 27 recurring. Result 9900 x equals 423."><div class="mc-row"><span class="mc-lhs">10000x</span><span class="mc-equals">=</span><span class="mc-integer">427.</span><span class="mc-tail">272727…</span></div><div class="mc-row"><span class="mc-lhs">− 100x</span><span class="mc-equals">=</span><span class="mc-integer">4.</span><span class="mc-tail">272727…</span></div><div class="mc-line"></div><div class="mc-row"><span class="mc-lhs mc-difference">9900x</span><span class="mc-equals">=</span><span class="mc-integer mc-difference">423</span><span></span></div></div></div><p class="mc-number">x = <span class="mx-fraction" aria-label="423 over 9900"><span class="mx-top" aria-hidden="true">423</span><span class="mx-bottom" aria-hidden="true">9900</span></span> = <span class="mx-fraction" aria-label="47 over 1100"><span class="mx-top" aria-hidden="true">47</span><span class="mx-bottom" aria-hidden="true">1100</span></span></p><p class="mc-small">The coloured recurring tails are identical and cancel.</p></div><div class="mc-example"><h4>A decimal greater than one</h4><p>Let x = <span class="nj-recurring" role="math" aria-label="2 point 0 5 then 1 8 recurring" data-nj-recurring="2.051̇8̇">2.05<span class="nj-recurring-digit">1</span><span class="nj-recurring-digit">8</span></span>. The prefix is 05; the recurring block is 18. Multiply by 100 and 10000.</p><div class="mc-scroll"><div class="mc-equations" aria-label="10000 x equals 20518 point 18 recurring. Subtract 100 x equals 205 point 18 recurring. Result 9900 x equals 20313."><div class="mc-row"><span class="mc-lhs">10000x</span><span class="mc-equals">=</span><span class="mc-integer">20518.</span><span class="mc-tail">181818…</span></div><div class="mc-row"><span class="mc-lhs">− 100x</span><span class="mc-equals">=</span><span class="mc-integer">205.</span><span class="mc-tail">181818…</span></div><div class="mc-line"></div><div class="mc-row"><span class="mc-lhs mc-difference">9900x</span><span class="mc-equals">=</span><span class="mc-integer mc-difference">20313</span><span></span></div></div></div><p class="mc-number">x = <span class="mx-fraction" aria-label="20313 over 9900"><span class="mx-top" aria-hidden="true">20313</span><span class="mx-bottom" aria-hidden="true">9900</span></span> = <span class="mx-fraction" aria-label="2257 over 1100"><span class="mx-top" aria-hidden="true">2257</span><span class="mx-bottom" aria-hidden="true">1100</span></span></p><p class="mc-small">The coloured recurring tails are identical and cancel.</p></div></div>
<p>Count zeros in the prefix or block as digits. When the original decimal is greater than one, retain its whole-number part in both multiplied equations.</p>
<h3>Practise the algebraic subtraction method</h3>
<p>Choose a mixed recurring decimal. Enter the smaller and larger multipliers, subtract the two equations and then simplify the fraction.</p>
<div class="mc-explorer" id="mc-explorer">
 <div class="mc-controls"><label class="mc-field" for="mc-round">Choose an example<select id="mc-round"><option value="0">Example 1</option><option value="1">Example 2</option><option value="2">Example 3</option><option value="3">Example 4</option><option value="4">Example 5</option><option value="5">Example 6</option><option value="6">Example 7</option><option value="7">Example 8</option><option value="8">Example 9</option><option value="9">Example 10</option><option value="10">Example 11</option><option value="11">Example 12</option></select></label><button type="button" id="mc-next" class="mc-btn secondary">Next example</button><button type="button" id="mc-reset" class="mc-btn secondary">Reset</button></div>
 <div class="mc-panel"><h4>1. Choose the two powers of ten</h4><p class="mc-number" id="mc-decimal" aria-live="polite"></p><p id="mc-first"></p><form id="mc-power-form" novalidate><div class="mc-controls"><label class="mc-field" for="mc-low">Smaller multiplier<input id="mc-low" type="text" inputmode="numeric" autocomplete="off" maxlength="10"></label><label class="mc-field" for="mc-high">Larger multiplier<input id="mc-high" type="text" inputmode="numeric" autocomplete="off" maxlength="10"></label><button class="mc-btn" type="submit">Check multipliers</button><button class="mc-btn secondary" id="mc-power-reveal" type="button">Reveal step</button></div></form><p id="mc-power-feedback" class="mc-feedback" role="status"></p></div>
 <div class="mc-panel" id="mc-sub-panel" hidden><h4>2. Subtract the two equations</h4><p class="mc-small">The green recurring tails are identical. Subtract the smaller equation from the larger.</p><div class="mc-scroll"><div class="mc-equations"><div id="mc-shifted" class="mc-row"></div><div id="mc-base" class="mc-row"></div><div class="mc-line"></div></div></div><form id="mc-sub-form" novalidate><div class="mc-controls"><label class="mc-field" for="mc-coefficient">Coefficient of x<input id="mc-coefficient" type="text" inputmode="numeric" autocomplete="off" maxlength="10"></label><label class="mc-field" for="mc-numerator">Number on the right<input id="mc-numerator" type="text" inputmode="numeric" autocomplete="off" maxlength="10"></label><button class="mc-btn" type="submit">Check subtraction</button><button class="mc-btn secondary" id="mc-sub-reveal" type="button">Reveal step</button></div></form><p id="mc-sub-feedback" class="mc-feedback" role="status"></p></div>
 <div class="mc-panel" id="mc-frac-panel" hidden><h4>3. Find the fraction in lowest terms</h4><div id="mc-raw" class="mc-raw"></div><p class="mc-small">Divide the numerator and denominator by their highest common factor, where possible.</p><form id="mc-frac-form" novalidate><div class="mc-controls"><div class="mc-frac-box"><label for="mc-simple-n">Numerator<input id="mc-simple-n" type="text" inputmode="numeric" autocomplete="off" maxlength="10"></label><div class="mc-frac-rule"></div><label for="mc-simple-d">Denominator<input id="mc-simple-d" type="text" inputmode="numeric" autocomplete="off" maxlength="10"></label></div><button class="mc-btn" type="submit">Check fraction</button><button class="mc-btn secondary" id="mc-frac-hint" type="button">Hint</button><button class="mc-btn secondary" id="mc-frac-reveal" type="button">Reveal answer</button></div></form><p id="mc-frac-feedback" class="mc-feedback" role="status"></p><div id="mc-result" class="mc-result" aria-live="polite"></div></div>
 <noscript><p>The interactive activity requires JavaScript. Follow the worked examples above.</p></noscript>
</div>
<div class="warning"><strong>Common mistake:</strong> subtracting x from 100x when x = <span class="nj-recurring" role="math" aria-label="0 point 1 then 6 recurring" data-nj-recurring="0.16̇">0.1<span class="nj-recurring-digit">6</span></span>. The original decimal begins 0.1666… but 100x = 16.6666…, so the tails do not match. Instead subtract 10x = 1.6666… from 100x = 16.6666… to obtain 90x = 15, so x = <span class="mx-fraction" aria-label="15 over 90"><span class="mx-top" aria-hidden="true">15</span><span class="mx-bottom" aria-hidden="true">90</span></span> = <span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span>.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the algebraic method for pure recurring decimals, decimal subtraction, and simplifying fractions to their lowest terms.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {w:0,p:'1',c:'6'},{w:0,p:'2',c:'7'},{w:0,p:'0',c:'3'},
 {w:0,p:'12',c:'3'},{w:0,p:'1',c:'23'},{w:0,p:'04',c:'27'},
 {w:0,p:'3',c:'09'},{w:0,p:'0',c:'142857'},{w:0,p:'12',c:'06'},
 {w:1,p:'2',c:'7'},{w:2,p:'05',c:'18'},{w:3,p:'001',c:'6'}
];
function gcd(a,b){while(b!==0n){const t=a%b;a=b;b=t;}return a<0n?-a:a;}
function model(w,p,c){
 if(!Number.isSafeInteger(w)||w<0||w>99||!/^\d{1,3}$/.test(p)||!/^\d{1,6}$/.test(c)||/^0+$/.test(c))throw new Error('Invalid mixed recurring decimal');
 const whole=BigInt(w),prefix=BigInt(p),block=BigInt(c),low=10n**BigInt(p.length),period=10n**BigInt(c.length),high=low*period,small=whole*low+prefix,large=small*period+block,den=high-low,num=large-small,g=gcd(num,den);
 return {w:whole,p,c,low,high,small,large,den,num,g,sn:num/g,sd:den/g,notation:w+'.'+p+(c.length===1?c+'\u0307':c[0]+'\u0307'+c.slice(1,-1)+c.at(-1)+'\u0307')};
}
function integer(s){s=String(s).trim();return /^\d{1,12}$/.test(s)?BigInt(s):null;}
function gradePowers(m,low,high){
 const l=integer(low),h=integer(high);
 if(l!==m.low)return {status:'retry',field:'low',message:'First shift past the '+m.p.length+' non-repeating decimal digit'+(m.p.length===1?'':'s')+'. Use a power of ten with that many zeros.'};
 if(h!==m.high)return {status:'retry',field:'high',message:'Now shift past the non-repeating digits and one complete recurring block: '+(m.p.length+m.c.length)+' decimal places in total.'};
 return {status:'correct',message:'Correct. Both equations will have identical recurring tails.'};
}
function gradeSubtract(m,coefficient,numerator){
 const a=integer(coefficient),b=integer(numerator);
 if(a!==m.den)return {status:'retry',field:'coef',message:'Subtract the coefficients: '+m.high+' − '+m.low+'.'};
 if(b!==m.num)return {status:'retry',field:'num',message:'The identical recurring tails cancel. Subtract the whole-number parts: '+m.large+' − '+m.small+'.'};
 return {status:'correct',message:'Correct. The recurring decimal parts have cancelled.'};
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
if(typeof module==='object'&&module.exports)module.exports={rounds,model,gradePowers,gradeSubtract,gradeFraction,bridgeValue};
if(typeof document==='undefined')return;
function setup(){
 setupShared();
 const by=id=>document.getElementById('mc-'+id);
 const round=by('round'),next=by('next'),reset=by('reset'),decimal=by('decimal'),first=by('first'),low=by('low'),high=by('high'),powerForm=by('power-form'),powerFeedback=by('power-feedback'),powerReveal=by('power-reveal'),subPanel=by('sub-panel'),shifted=by('shifted'),base=by('base'),coef=by('coefficient'),num=by('numerator'),subForm=by('sub-form'),subFeedback=by('sub-feedback'),subReveal=by('sub-reveal'),fracPanel=by('frac-panel'),raw=by('raw'),sn=by('simple-n'),sd=by('simple-d'),fracForm=by('frac-form'),fracFeedback=by('frac-feedback'),fracHint=by('frac-hint'),fracReveal=by('frac-reveal'),result=by('result');
 if(!round)return;
 let m;
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function eqRow(node,label,whole){
  const tail=el('span','mc-tail',m.c.repeat(3)+'…');
  tail.setAttribute('aria-label','point '+m.c.split('').join(' ')+' recurring');
  node.replaceChildren(el('span','mc-lhs',label),el('span','mc-equals','='),el('span','mc-integer',whole+'.'),tail);
 }
 function clearFrac(){fracPanel.hidden=true;sn.value='';sd.value='';raw.replaceChildren();result.replaceChildren();say(fracFeedback,'');}
 function clearSub(){subPanel.hidden=true;coef.value='';num.value='';say(subFeedback,'');clearFrac();}
 function load(){
  const r=rounds[Number(round.value)]||rounds[0];m=model(r.w,r.p,r.c);
  decimal.textContent=m.notation;first.textContent='x = '+m.notation;low.value='';high.value='';say(powerFeedback,'');clearSub();
 }
 function submitPowers(reveal=false){
  clearSub();const g=gradePowers(m,low.value,high.value);
  say(powerFeedback,reveal?'Powers revealed: '+m.low+' and '+m.high+'.':g.message,reveal?'':g.status);
  if(g.status!=='correct')return;
  eqRow(shifted,m.high+'x',m.large);eqRow(base,'− '+m.low+'x',m.small);subPanel.hidden=false;
 }
 function submitSub(reveal=false){
  clearFrac();const g=gradeSubtract(m,coef.value,num.value);
  say(subFeedback,reveal?'Subtraction revealed: '+m.den+'x = '+m.num+'.':g.message,reveal?'':g.status);
  if(g.status!=='correct')return;
  raw.append(document.createTextNode(m.den+'x = '+m.num+';  x = '),frac(m.num,m.den));fracPanel.hidden=false;
 }
 function final(reveal=false){
  const g=gradeFraction(m,sn.value,sd.value);
  say(fracFeedback,reveal?'Answer revealed. Try another example without revealing the steps.':g.message,reveal?'':g.status);
  result.replaceChildren();
  if(g.status==='correct'){result.append(document.createTextNode(m.notation+' = '),frac(m.num,m.den));if(m.g!==1n)result.append(document.createTextNode(' = '),frac(m.sn,m.sd));}
 }
 for(const f of [low,high])f.addEventListener('input',()=>{clearSub();say(powerFeedback,'');});
 powerForm.addEventListener('submit',ev=>{ev.preventDefault();submitPowers();});
 powerReveal.addEventListener('click',()=>{low.value=String(m.low);high.value=String(m.high);submitPowers(true);});
 for(const f of [coef,num])f.addEventListener('input',()=>{clearFrac();say(subFeedback,'');});
 subForm.addEventListener('submit',ev=>{ev.preventDefault();submitSub();});
 subReveal.addEventListener('click',()=>{coef.value=String(m.den);num.value=String(m.num);submitSub(true);});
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
