---
layout: skill
title: Converting Large Numbers to Standard Form
skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-large-numbers-to-standard-form
objective: Write large positive numbers in standard form as a coefficient between 1 and 10 multiplied by a positive whole-number power of ten, and convert back to ordinary notation.
hero:
  left: 4,320,000
  right: 4.32 × 10⁶
  caption: Divide by 10 six times to create the coefficient; multiply by 10⁶ to preserve the value.
video_id: ''
video_title: Writing large numbers in standard form
video_plan:
- Recall powers of ten and their effect on place value.
- Introduce the form a × 10ⁿ, where 1 ≤ a < 10 and n is an integer.
- Use a place-value sequence to divide the number by ten until the coefficient lies in the required interval.
- Record the number of divisions as the positive power of ten and keep the value exactly the same.
- Convert large numbers with internal zeros and decimal parts, without rounding.
- Convert back to ordinary notation and correct expressions whose coefficients are not in the required interval.
examples:
- heading: Convert a whole number
  prompt: Write 4,320,000 in standard form.
  steps:
  - The first non-zero digit is 4. Place the decimal point after it to create the coefficient 4.32.
  - Divide the original number by 10⁶ to obtain 4.32.
  - Multiply the coefficient by 10⁶ to keep the original value.
  answer: 4.32 × 10⁶
  note: The exponent is the number of places moved, not the number of zero digits.
- heading: Keep internal zeros
  prompt: Write 7,005,000 in standard form.
  steps:
  - The coefficient begins 7.005. Keep the zeros between the non-zero digits.
  - The original number has seven digits before its decimal point. Move six places left.
  - The coefficient is 7.005 and the power is 10⁶.
  answer: 7.005 × 10⁶
  note: Removing internal zeros would change the value. Unneeded trailing zeros may be omitted.
- heading: Include an existing decimal part
  prompt: Write 63,045.8 in standard form.
  steps:
  - Move the decimal point four places left to produce 6.30458.
  - 4 places corresponds to 10⁴.
  - Keep all significant digits. No rounding is needed.
  answer: 6.30458 × 10⁴
  note: Count from the original decimal point, not from the end of the number.
- heading: Correct an equivalent expression
  prompt: Write 52.6 × 10⁴ in standard form.
  steps:
  - '52.6 is too large to be the coefficient. Divide it by 10: 5.26.'
  - To keep the value unchanged, multiply the power-of-ten factor by 10. The exponent increases by one.
  - 5.26 × 10⁵ has the same value and meets the coefficient rule.
  answer: 5.26 × 10⁵
  note: Equivalent representations are not necessarily in standard form.
diagnostic:
- prompt: Write 680,000 in standard form.
  options:
  - text: 68 × 10⁴
    correct: false
    feedback: This has the correct value, but the coefficient must be less than 10.
  - text: 6.8 × 10⁵
    correct: true
    feedback: Correct. The decimal point moves five places left, so multiply the coefficient by 10⁵.
  - text: 6.8 × 10⁴
    correct: false
    feedback: The exponent is one too small.
  - text: 0.68 × 10⁶
    correct: false
    feedback: This has the correct value, but the coefficient must be at least 1.
- prompt: Write 4,007,000 in standard form.
  options:
  - text: 4.7 × 10⁶
    correct: false
    feedback: The zeros between the 4 and 7 must be preserved.
  - text: 4.007 × 10⁵
    correct: false
    feedback: The coefficient is correct, but the exponent is one too small.
  - text: 4.007 × 10⁶
    correct: true
    feedback: Correct. Move the decimal point six places, keeping the internal zeros.
  - text: 4.007 × 10⁷
    correct: false
    feedback: The exponent is one too large.
- prompt: Which expression is in standard form and equals 0.82 × 10⁸?
  options:
  - text: 8.2 × 10⁷
    correct: true
    feedback: Correct. Multiply the coefficient by 10 and divide the power-of-ten factor by 10.
  - text: 8.2 × 10⁹
    correct: false
    feedback: Increasing both factors changes the value.
  - text: 82 × 10⁶
    correct: false
    feedback: The value is equal, but the coefficient must be less than 10.
  - text: 0.82 × 10⁸
    correct: false
    feedback: The value is equal, but the coefficient must be at least 1.
practice:
- heading: Convert large whole numbers into standard form
  items:
  - prompt: Write 8,000 in standard form.
    answer_type: standard_form
    answer: 8*10^3
    solution: 8,000 = 8 × 1,000 = 8 × 10³.
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 560,000 in standard form.
    answer_type: standard_form
    answer: 5.6*10^5
    solution: 'Move the decimal point five places left: 5.6 × 10⁵.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 7,340,000 in standard form.
    answer_type: standard_form
    answer: 7.34*10^6
    solution: The coefficient is 7.34 and six divisions by 10 were needed.
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 90,000,000 in standard form.
    answer_type: standard_form
    answer: 9*10^7
    solution: 90,000,000 = 9 × 10⁷.
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
- heading: Retain the digits and decimal places
  items:
  - prompt: Write 40,500 in standard form.
    answer_type: standard_form
    answer: 4.05*10^4
    solution: 'Retain the zero between the 4 and 5: 4.05 × 10⁴.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 2,006,000 in standard form.
    answer_type: standard_form
    answer: 2.006*10^6
    solution: 'Move six places left and retain both zeros: 2.006 × 10⁶.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 12,345.6 in standard form.
    answer_type: standard_form
    answer: 1.23456*10^4
    solution: 'Move four places left: 1.23456 × 10⁴.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 3,000,040,000 in standard form.
    answer_type: standard_form
    answer: 3.00004*10^9
    solution: 'Move nine places left and keep all internal zeros: 3.00004 × 10⁹.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
- heading: Convert back and correct the coefficient
  items:
  - prompt: Write 3.5 × 10⁶ as an ordinary whole number.
    answer_type: integer
    answer: '3500000'
    decimal_places: 0
    solution: 'Multiply 3.5 by 1,000,000: 3,500,000.'
    input_hint: Enter the ordinary whole number (digits, with optional commas).
  - prompt: Write 6.02 × 10⁴ as an ordinary whole number.
    answer_type: integer
    answer: '60200'
    decimal_places: 0
    solution: 'Multiply 6.02 by 10,000: 60,200.'
    input_hint: Enter the ordinary whole number (digits, with optional commas).
  - prompt: Write 47.2 × 10³ in standard form.
    answer_type: standard_form
    answer: 4.72*10^4
    solution: 'Divide the coefficient by 10 and increase the exponent by 1: 4.72 × 10⁴.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.81 × 10⁸ in standard form.
    answer_type: standard_form
    answer: 8.1*10^7
    solution: 'Multiply the coefficient by 10 and decrease the exponent by 1: 8.1 × 10⁷.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
challenge:
  prompt: A number N is divided by 10⁵ to give 4,072.5. Write N as an ordinary whole number and in standard form. Then find the integer k such that N = 40.725 × 10ᵏ.
  answer_type: multi_part
  parts:
  - label: N as an ordinary whole number
    answer_type: integer
    answer: '407250000'
    decimal_places: 0
  - label: N in standard form
    answer_type: standard_form
    answer: 4.0725*10^8
  - label: k
    answer_type: number
    answer: '7'
  solution: 'Multiply 4,072.5 by 10⁵ to get N = 407,250,000. Its standard form is 4.0725 × 10⁸. If the coefficient is 40.725 instead, divide the power-of-ten factor by 10 to maintain the value: 40.725 × 10⁷. Hence k = 7.'
related:
- kind: Prerequisite
  title: Multiplying and Dividing by Powers of Ten
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
  description: Scale numbers by powers of ten using place value.
- kind: Prerequisite
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Combine like-base powers of ten.
- kind: Related skill
  title: Multiplying and Dividing in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--multiplying-and-dividing-in-standard-form
  description: Combine coefficients and powers separately.
- kind: Related skill
  title: Ordering and Interpreting Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--ordering-and-interpreting-standard-form
  description: Compare numbers represented using powers of ten.
- kind: Related skill
  title: Adding and Subtracting in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--adding-and-subtracting-in-standard-form
  description: Align powers of ten before combining values.
- kind: Next skill
  title: Converting Small Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-small-numbers-to-standard-form
  description: Use negative powers of ten for positive numbers smaller than one.
---
<style>
.sf-card{background:#fff;border:1px solid #d5e0e8;border-radius:10px;padding:14px;min-width:0}
.sf-card h4,.sf-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.sf-small{font-size:.88rem;color:#526877}
.sf-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.sf-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.sf-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.sf-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.sf-field select,.sf-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.sf-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.sf-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.sf-btn:disabled{opacity:.5;cursor:not-allowed}
.sf-btn:focus-visible,.sf-field input:focus-visible,.sf-field select:focus-visible,.sf-slider:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.sf-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.sf-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.sf-rule .sf-eq{margin:8px 0;font-size:clamp(1.4rem,4vw,2.1rem)}
.sf-rule strong{color:#075d55}
.sf-components{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:10px 0}
.sf-component{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;text-align:center;padding:12px;min-width:0;color:#075d55}
.sf-component.power{background:#fff8e9;border-color:#e6c58a;color:#895812}
.sf-component strong{display:block;font-size:1.55rem;line-height:1.4}
.sf-component span{display:block;font-size:.85rem;font-weight:700;color:#23445e;margin-top:4px}
.sf-table{width:100%;border-collapse:separate;border-spacing:0;overflow:hidden;border:1px solid #c6dce0;background:white;border-radius:10px;margin:12px 0}
.sf-table th,.sf-table td{padding:8px 10px;border-bottom:1px solid #e0e8ec;text-align:center;vertical-align:middle}
.sf-table th{font-weight:750;color:#23445e;background:#e9f1f4;font-size:.88rem}
.sf-table tbody tr:last-child td{border-bottom:0}
.sf-table td{font-weight:700;color:#23445e;line-height:1.4}
.sf-table td.sf-valid{background:#e4f4ef;color:#075d55}
.sf-table td.sf-invalid{background:#fff4df;color:#895812}
.sf-scroll{overflow-x:auto;padding:5px 2px;margin:10px 0;background:white;border:1px solid #d5e0e8;border-radius:10px}
.sf-strip{display:grid;gap:6px;width:max-content;min-width:100%;padding:8px}
.sf-strip-label{font-size:.83rem;font-weight:750;color:#526877}
.sf-digitrow{display:flex;align-items:center;gap:1px;white-space:nowrap;min-height:46px;justify-content:flex-start}
.sf-digit{display:inline-flex;justify-content:center;align-items:center;width:clamp(20px,4vw,35px);min-width:20px;height:39px;box-sizing:border-box;border:1px solid #cbdde3;background:#f2f6f8;color:#23445e;border-radius:4px;font-size:clamp(1rem,2.5vw,1.35rem);font-weight:750;font-variant-numeric:tabular-nums}
.sf-digit.sf-pad{visibility:hidden}
.sf-digit.leading{background:#e4f4ef;border-color:#a8d7ce;color:#075d55}
.sf-point{display:inline-flex;align-items:center;justify-content:center;width:15px;height:39px;color:#895812;font-size:1.9rem;font-weight:900;background:#fff8e9;border-radius:4px}
.sf-gap{display:inline-block;width:15px;height:39px;flex:none}
.sf-slider{accent-color:#08786f;width:100%;min-height:30px}
.sf-slider-label{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;color:#23445e}
.sf-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.sf-equation{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:9px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.1rem,3vw,1.5rem);font-weight:750;color:#075d55;line-height:1.5;overflow-wrap:anywhere}
.sf-power{white-space:nowrap;display:inline-block}.sf-power sup{font-size:.7em;vertical-align:super;line-height:1}
.sf-status{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:8px;padding:10px;margin:10px 0;color:#075d55;font-weight:700}
.sf-status[data-state=retry]{background:#fff8e9;border-color:#e6c58a;color:#795617}
.sf-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.sf-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.sf-question{text-align:center;font-size:clamp(1.3rem,4vw,1.85rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0;overflow-wrap:anywhere}
.sf-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.sf-feedback[data-state=correct]{color:#075d55}.sf-feedback[data-state=retry]{color:#a63b25}
.sf-form-answer{display:flex;align-items:end;gap:8px;flex:1 1 240px;min-width:0}
.sf-form-answer .sf-field{flex:1 1 100px}
.sf-form-answer .sf-field.exponent{flex:0 1 90px}
.sf-form-answer .sf-multiplier{font-size:1.15rem;color:#23445e;font-weight:800;padding-bottom:8px;white-space:nowrap}
.sf-builder [hidden]{display:none!important}
@media(max-width:680px){.sf-layout{grid-template-columns:1fr}.sf-table th,.sf-table td{padding:6px}}
@media(max-width:440px){.sf-builder,.sf-card{padding:10px}.sf-btn{font-size:.86rem}.sf-equation{padding:8px}.sf-components{gap:5px}.sf-component{padding:8px}.sf-component strong{font-size:1.25rem}}
@media print{.sf-controls,.sf-slider,.sf-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>What is standard form?</h3>
<p>Standard form writes a number using a coefficient multiplied by a whole-number power of 10. It is particularly useful when numbers have many digits.</p>
<div class="sf-rule"><p class="sf-eq">a × <span class="sf-power">10<sup>n</sup></span></p><p><strong>1 ≤ a &lt; 10</strong> and n is an integer. When a positive number is at least 10, the exponent is positive.</p></div>
<div class="sf-components"><div class="sf-component"><strong>4.32</strong><span>Coefficient: at least 1, less than 10</span></div><div class="sf-component power"><strong>10⁶</strong><span>Power of ten: six places</span></div></div>
<p class="sf-eq">4.32 × 10⁶ = 4,320,000</p>
<p>Numbers from 1 up to but not including 10 have exponent zero. This lesson concentrates on large positive numbers, with positive exponents.</p>
<h3>How place value and the exponent work together</h3>
<p>Divide the original number by 10 repeatedly until the coefficient has one non-zero digit before the decimal point. Each division is compensated by multiplying the power-of-ten factor by 10, so the overall value is unchanged.</p>
<table class="sf-table"><thead><tr><th scope="col">Representation</th><th scope="col">Coefficient</th><th scope="col">Standard form?</th></tr></thead><tbody>
<tr><td>432 × 10⁴</td><td>432</td><td class="sf-invalid">No — too large</td></tr>
<tr><td>43.2 × 10⁵</td><td>43.2</td><td class="sf-invalid">No — too large</td></tr>
<tr><td>4.32 × 10⁶</td><td>4.32</td><td class="sf-valid">Yes</td></tr>
<tr><td>0.432 × 10⁷</td><td>0.432</td><td class="sf-invalid">No — too small</td></tr>
</tbody></table>
<p>All four representations equal 4,320,000. Only the third is in standard form.</p>
<div class="sf-builder"><h4>Interactive place-value explorer</h4><p>Choose or enter a large number. Move the decimal point left one place at a time, keeping the overall value unchanged.</p>
<div class="sf-controls"><label class="sf-field" for="sf-preset">Example number<select id="sf-preset"><option value="4320000" selected>4,320,000</option><option value="75000">75,000</option><option value="7005000">7,005,000</option><option value="63045.8">63,045.8</option><option value="3000040000">3,000,040,000</option><option value="987654321012">987,654,321,012</option><option value="custom">Custom number</option></select></label></div>
<form id="sf-custom-form" class="sf-controls" novalidate><label class="sf-field" for="sf-custom">Enter your own large positive number<input type="text" id="sf-custom" value="4320000" maxlength="30" inputmode="decimal" autocomplete="off"></label><button class="sf-btn" type="submit">Use number</button></form>
<p class="sf-error" id="sf-error" role="status"></p>
<label for="sf-shift" class="sf-slider-label">Places shifted left <strong id="sf-shift-value">6</strong></label><input id="sf-shift" class="sf-slider" type="range" min="0" max="7" step="1" value="6"><div class="sf-slider-end"><span>0</span><span id="sf-shift-max">7</span></div>
<div class="sf-controls"><button class="sf-btn secondary" id="sf-less" type="button">Undo one place</button><button class="sf-btn secondary" id="sf-more" type="button">Shift left one place</button><button class="sf-btn" id="sf-normalise" type="button">Show standard form</button></div>
<div class="sf-scroll"><div class="sf-strip" aria-label="Decimal point positions"><div class="sf-strip-label">Original number (decimal point shown)</div><div class="sf-digitrow" id="sf-original-row"><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit leading">4</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">3</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">2</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-point">.</span></div><div class="sf-strip-label">After dividing by a power of ten</div><div class="sf-digitrow" id="sf-current-row"><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit leading">4</span><span class="sf-point">.</span><span class="sf-digit">3</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">2</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">0</span><span class="sf-gap" aria-hidden="true"></span></div></div></div>
<div class="sf-components"><div class="sf-component"><strong id="sf-coefficient">4.32</strong><span>Current coefficient</span></div><div class="sf-component power"><strong id="sf-ten-power">10⁶</strong><span>Compensating power of ten</span></div></div>
<div class="sf-equation" id="sf-equation" aria-live="polite">4,320,000 = 4.32 × 10⁶</div>
<p class="sf-status" id="sf-status" role="status">This is standard form: the coefficient is at least 1 and less than 10.</p>
<p class="sf-small">Trailing zeros after the decimal point may be omitted. The number itself is not rounded or changed.</p></div>
<h3>Convert in either direction</h3>
<div class="sf-layout"><div class="sf-card"><h4>Ordinary number → standard form</h4><p class="sf-eq">7,005,000 = 7.005 × 10⁶</p><p>Move six places left to obtain the coefficient, then record the positive exponent.</p></div><div class="sf-card"><h4>Standard form → ordinary number</h4><p class="sf-eq">6.02 × 10⁴ = 60,200</p><p>Multiply by 10,000. Move the decimal point four places right, adding placeholder zeros if needed.</p></div><div class="sf-card"><h4>Coefficient too large</h4><p class="sf-eq">52.6 × 10⁴ = 5.26 × 10⁵</p><p>Divide the coefficient by 10 and increase the exponent by 1.</p></div><div class="sf-card"><h4>Coefficient too small</h4><p class="sf-eq">0.82 × 10⁸ = 8.2 × 10⁷</p><p>Multiply the coefficient by 10 and decrease the exponent by 1.</p></div></div>
<h3>Keep the number exact</h3>
<p>Unless a question specifies a degree of accuracy, retain the original digits. For example, 63,045.8 = 6.30458 × 10⁴ exactly. Do not round it to 6.3 × 10⁴ unless asked to round.</p>
<h3>Practise converting large numbers</h3>
<div class="sf-builder"><div class="sf-controls"><label class="sf-field" for="sf-mode">Question type<select id="sf-mode"><option value="whole">Large whole numbers</option><option value="detail">Internal zeros and decimals</option><option value="reverse">Standard form to ordinary notation</option><option value="fix">Correct the coefficient</option><option value="mixed">Mixed practice</option></select></label><button type="button" id="sf-reset" class="sf-btn secondary">Reset practice</button></div>
<div class="sf-recall"><p id="sf-round" class="sf-small">Question 1</p><p id="sf-prompt"></p><div id="sf-question" class="sf-question" aria-live="polite"></div>
<form id="sf-answer-form" novalidate><div class="sf-controls"><div class="sf-form-answer" id="sf-standard-fields"><label class="sf-field" for="sf-answer-coefficient">Coefficient<input id="sf-answer-coefficient" type="text" maxlength="24" inputmode="decimal" autocomplete="off"></label><span class="sf-multiplier">× 10<sup>?</sup></span><label class="sf-field exponent" for="sf-answer-power">Exponent<input id="sf-answer-power" type="text" maxlength="5" inputmode="numeric" autocomplete="off"></label></div><label class="sf-field" id="sf-ordinary-field" for="sf-answer-ordinary" hidden>Ordinary number<input type="text" id="sf-answer-ordinary" maxlength="35" inputmode="decimal" autocomplete="off"></label><button type="submit" id="sf-check" class="sf-btn">Check answer</button></div></form>
<p id="sf-feedback" class="sf-feedback" role="status"></p><div class="sf-controls"><button type="button" id="sf-reveal" class="sf-btn secondary">Reveal answer</button><button id="sf-next" class="sf-btn" type="button" disabled>Next question</button></div><p id="sf-score" class="sf-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="sf-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive place-value explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> counting zero digits rather than places, choosing a coefficient of 10 or more, choosing a coefficient smaller than 1, using a negative exponent for a large number, losing internal zeros, or rounding without being asked.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall place value, positive powers of ten and multiplying or dividing by powers of ten.</p></div>
</div>
<script>
(function(){
'use strict';
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(c=>c==='-'?'⁻':SUP[Number(c)]).join('');
function canonical(input){
 let s=String(input??'').trim().replace(/\u00a0|\u202f/g,' ').replace(/^\+/,'');
 if(s.length>60)return null;
 // Accept ungrouped digits or correctly grouped thousands using commas or spaces.
 if(/^(?:\d{1,3})(?:,\d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/,/g,'');
 else if(/^(?:\d{1,3})(?: \d{3})+(?:\.\d+)?$/.test(s))s=s.replace(/ /g,'');
 if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return null;
 const [w,f='']=s.split('.'),whole=(w||'0').replace(/^0+(?=\d)/,'')||'0',frac=f.replace(/0+$/,'');
 return whole+(frac?'.'+frac:'');
}
function shift(input,k){
 const s=canonical(input);if(s===null||!Number.isInteger(k)||Math.abs(k)>100)throw Error('Choose a decimal and a whole-number shift.');
 if(s==='0')return '0';
 const [w,f='']=s.split('.'),digits=w+f,pos=w.length+k;
 let r=pos<=0?'0.'+'0'.repeat(-pos)+digits:pos>=digits.length?digits+'0'.repeat(pos-digits.length):digits.slice(0,pos)+'.'+digits.slice(pos);
 // Normalise without imposing the size limit for intermediate expanded values.
 const [a,b='']=r.split('.'),whole=a.replace(/^0+(?=\d)/,'')||'0',frac=b.replace(/0+$/,'');
 return whole+(frac?'.'+frac:'');
}
function normal(input){
 const s=canonical(input);if(s===null||s==='0')throw Error('Use a positive number.');
 const [w,f='']=s.split('.');let n;
 if(w!=='0')n=w.length-1;else n=-(f.search(/[1-9]/)+1);
 return {ordinary:s,coefficient:shift(s,-n),exponent:n};
}
function explorerModel(input,k){
 const s=canonical(input);if(s===null)throw Error('Enter a positive number.');
 const [w,f='']=s.split('.');if(w.length<2||w.length>15||w.length+f.length>18)throw Error('Enter a number from 10 upwards with at most 15 whole-number digits and 18 digits in total.');
 if(!Number.isInteger(k)||k<0||k>w.length)throw Error('Choose an available shift.');
 const target=w.length-1,coefficient=shift(s,-k),digits=w+f;
 return {number:s,digits,originalPoint:w.length,currentPoint:w.length-k,coefficient,k,max:w.length,target,valid:k===target};
}
function grouped(s){const [w,f]=String(s).split('.');return w.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(f?'.'+f:'');}
function questions(mode){
 const all=[];
 const whole=['5000','83000','920000','7800000','64000','300000000','7200000000','1450000','96000000','12000000000','689000000000','2700000000000'];
 const detail=['4020','500400','7000003','10506000','987654','12345.67','450.025','9000000.2','1000.005','101010.1','450000001','3000000001.25'];
 function push(group,ordinary,shown=null){
  const v=normal(ordinary);all.push({id:group+all.length,group,ordinary:v.ordinary,coefficient:v.coefficient,exponent:v.exponent,shown,
   type:group==='reverse'?'ordinary':'standard'});
 }
 for(const n of whole)push('whole',n);
 for(const n of detail)push('detail',n);
 for(const [a,n] of [['3.2',4],['7.4',6],['1.009',7],['8.05',3],['9.999',5],['2',9],['4.0056',8],['6.2',12],['1.2345',2],['4.56001',3],['5.4321',10],['1.000001',7]])push('reverse',shift(a,n),{coefficient:a,exponent:n});
 for(const [a,n] of [['32',4],['0.42',7],['105.3',2],['81.2',5],['0.075',8],['270',3],['0.9',9],['654.2',4],['0.0012',12],['45.67',1],['100',5],['0.54321',6]])push('fix',shift(a,n),{coefficient:a,exponent:n});
 return mode==='mixed'?all:all.filter(q=>q.group===mode);
}
function grade(q,answer){
 if(q.type==='ordinary'){
  const raw=String(answer??'').trim();if(!raw)return {state:'empty',message:'Enter the ordinary number first.'};
  const a=canonical(raw);
  if(a===q.ordinary)return {state:'correct',message:'Correct. Multiplying by '+10n**BigInt(q.exponent)+' gives '+grouped(q.ordinary)+'.'};
  return {state:'retry',message:'Not quite. Move the decimal point '+q.exponent+' places right, using placeholder zeros if needed. Enter an ordinary number, not a power of ten.'};
 }
 if(!Array.isArray(answer)||!String(answer[0]??'').trim()||!String(answer[1]??'').trim())return {state:'empty',message:'Enter both the coefficient and exponent.'};
 const a=canonical(answer[0]),ntext=String(answer[1]).trim().replace('−','-');
 if(a===null||!/^[-+]?\d+$/.test(ntext)||Math.abs(Number(ntext))>100)return {state:'retry',message:'Enter a positive decimal coefficient and a whole-number exponent.'};
 const n=Number(ntext),value=shift(a,n),valid=normal(q.ordinary);
 if(value===q.ordinary&&a===valid.coefficient&&n===valid.exponent)return {state:'correct',message:'Correct. '+grouped(q.ordinary)+' = '+valid.coefficient+' × 10'+sup(valid.exponent)+'.'};
 if(value===q.ordinary)return {state:'retry',message:'The value is correct, but the coefficient must be at least 1 and less than 10. Adjust the coefficient and compensate with the exponent.'};
 if(a===valid.coefficient)return {state:'retry',message:'Your coefficient is correct. Check how many places the decimal point moves.'};
 return {state:'retry',message:'Not quite. Keep the original digits, make the coefficient at least 1 and less than 10, and count the decimal places moved.'};
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={canonical,shift,normal,explorerModel,grouped,questions,grade,sup,shuffle};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function powNode(n){const p=el('span','sf-power','10');p.append(el('sup','',String(n).replace('-','−')));p.setAttribute('aria-label','ten to the power '+n);return p;}
function sfNode(a,n){const r=el('span','');r.append(el('span','',a+' × '),powNode(n));return r;}
function setup(){
 const by=id=>document.getElementById('sf-'+id),preset=by('preset');if(!preset)return;
 const custom=by('custom'),customForm=by('custom-form'),error=by('error'),slider=by('shift'),shiftValue=by('shift-value'),shiftMax=by('shift-max'),less=by('less'),more=by('more'),normalise=by('normalise'),originalRow=by('original-row'),currentRow=by('current-row'),coefficient=by('coefficient'),tenPower=by('ten-power'),equation=by('equation'),status=by('status');
 let number='4320000';
 function digitRow(row,digits,point){
  row.replaceChildren();
  // Leave a leading cell on both rows so the decimal point can move before the first original digit.
  row.append(point===0?el('span','sf-digit','0'):el('span','sf-digit sf-pad',''));
  for(let i=0;i<=digits.length;i++){
   row.append(i===point?el('span','sf-point','.'):el('span','sf-gap'));
   if(i<digits.length)row.append(el('span','sf-digit'+(i===0?' leading':''),digits[i]));
  }
  const written=point===0?'0.'+digits:digits.slice(0,point)+'.'+digits.slice(point);
  row.setAttribute('aria-label',written);
 }
 function render(){
  const m=explorerModel(number,Number(slider.value));slider.max=String(m.max);shiftMax.textContent=String(m.max);shiftValue.textContent=String(m.k);slider.setAttribute('aria-valuetext',m.k+' places left');
  digitRow(originalRow,m.digits,m.originalPoint);digitRow(currentRow,m.digits,m.currentPoint);
  coefficient.textContent=m.coefficient;tenPower.replaceChildren(powNode(m.k));equation.replaceChildren(el('span','',grouped(m.number)+' = '),sfNode(m.coefficient,m.k));
  status.dataset.state=m.valid?'correct':'retry';
  status.textContent=m.valid?'This is standard form: the coefficient is at least 1 and less than 10.':m.k<m.target?'The coefficient is 10 or more. Move the decimal point further left, and increase the exponent.':'The coefficient is less than 1. Move the decimal point one place right, and decrease the exponent.';
  less.disabled=m.k===0;more.disabled=m.k===m.max;
 }
 function setNumber(raw,initial=null){
  try{const m=explorerModel(raw,0);number=m.number;custom.value=number;slider.max=String(m.max);slider.value=String(initial===null?0:Math.min(m.max,initial));error.textContent='';custom.removeAttribute('aria-invalid');render();return true;}
  catch(e){error.textContent=e.message;custom.setAttribute('aria-invalid','true');return false;}
 }
 preset.addEventListener('change',()=>{if(preset.value!=='custom')setNumber(preset.value);});
 customForm.addEventListener('submit',e=>{e.preventDefault();if(setNumber(custom.value))preset.value='custom';});
 slider.addEventListener('input',render);less.addEventListener('click',()=>{if(!less.disabled){slider.value=String(Number(slider.value)-1);render();}});more.addEventListener('click',()=>{if(!more.disabled){slider.value=String(Number(slider.value)+1);render();}});
 normalise.addEventListener('click',()=>{slider.value=String(explorerModel(number,0).target);render();});setNumber(number,6);
 const mode=by('mode'),round=by('round'),question=by('question'),prompt=by('prompt'),fields=by('standard-fields'),ordinaryField=by('ordinary-field'),a=by('answer-coefficient'),n=by('answer-power'),o=by('answer-ordinary'),form=by('answer-form'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.textContent=message;feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){a.disabled=n.disabled=o.disabled=check.disabled=reveal.disabled=on;}
 function load(){
  q=pool[i];const ordinary=q.type==='ordinary';fields.hidden=ordinary;ordinaryField.hidden=!ordinary;
  prompt.textContent=ordinary?'Write as an ordinary number.':q.group==='fix'?'Rewrite correctly in standard form.':'Write in standard form.';
  question.replaceChildren(q.shown?sfNode(q.shown.coefficient,q.shown.exponent):el('span','',grouped(q.ordinary)));
  a.value=n.value=o.value='';attempted=false;finished=false;next.disabled=true;freeze(false);say('');update();
 }
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};load();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,q.type==='ordinary'?o.value:[a.value,n.value]);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 for(const field of [a,n,o])field.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;if(q.type==='ordinary'){o.value=q.ordinary;say('Answer revealed: '+grouped(q.ordinary)+'.');}else{a.value=q.coefficient;n.value=String(q.exponent);say('Answer revealed: '+q.coefficient+' × 10'+sup(q.exponent)+'.');}freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;load();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
