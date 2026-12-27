---
layout: skill
title: Converting Small Numbers to Standard Form
skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-small-numbers-to-standard-form
objective: Write positive numbers smaller than 1 in standard form using negative whole-number powers of ten, and convert back to ordinary decimal notation.
hero:
  left: '0.000432'
  right: 4.32 × 10⁻⁴
  caption: Multiply by 10 four times to create the coefficient; multiply by 10⁻⁴ to preserve the value.
video_id: ''
video_title: Writing small numbers in standard form
video_plan:
- Recall that standard form is a × 10ⁿ, where 1 ≤ a < 10 and n is an integer.
- 'Connect negative powers of ten to reciprocals: 10⁻¹ = 0.1, 10⁻² = 0.01 and so on.'
- Use a place-value sequence to multiply a small positive number by ten until the coefficient is in the required interval.
- Record the negative of the number of shifts as the exponent, keeping the number exactly the same.
- Convert decimals with leading and internal zeros, and convert standard form back to ordinary notation.
- Correct equivalent representations whose coefficients are outside the standard-form interval.
examples:
- heading: Convert a small decimal
  prompt: Write 0.00072 in standard form.
  steps:
  - The first non-zero digit is 7. Move the decimal point after it to make 7.2.
  - The decimal point moves four places to the right.
  - The compensating power is 10⁻⁴.
  answer: 7.2 × 10⁻⁴
  note: Count places moved, not just the number of leading zero digits.
- heading: Keep internal zeros
  prompt: Write 0.00050307 in standard form.
  steps:
  - Move the point four places right. The coefficient is 5.0307.
  - Keep the zeros between the non-zero digits.
  - The exponent is −4.
  answer: 5.0307 × 10⁻⁴
  note: The leading zeros tell us the size of the power; the internal zeros are part of the coefficient.
- heading: Convert back to an ordinary decimal
  prompt: Write 6.025 × 10⁻⁵ as an ordinary decimal.
  steps:
  - 10⁻⁵ means divide by 100,000.
  - Move the decimal point five places left from 6.025. Add placeholder zeros as needed.
  - Keep all the original significant digits.
  answer: '0.00006025'
  note: A negative exponent does not mean the number is negative.
- heading: Correct the coefficient
  prompt: Write 46.8 × 10⁻⁷ in standard form.
  steps:
  - The coefficient 46.8 is too large. Divide by 10 to get 4.68.
  - Multiply the power-of-ten factor by 10 to maintain the value, so the exponent increases from −7 to −6.
  - The coefficient is now within the standard-form interval.
  answer: 4.68 × 10⁻⁶
  note: Increasing a negative exponent by 1 makes it less negative.
diagnostic:
- prompt: Write 0.00068 in standard form.
  options:
  - text: 6.8 × 10⁻³
    correct: false
    feedback: The exponent is one too large. Move four places right.
  - text: 6.8 × 10⁻⁴
    correct: true
    feedback: Correct. Multiply the original number by 10 four times, then compensate with 10⁻⁴.
  - text: 6.8 × 10⁴
    correct: false
    feedback: A positive exponent would make the value large.
  - text: 0.68 × 10⁻³
    correct: false
    feedback: The value is equal, but the coefficient must be at least 1.
- prompt: Write 0.000004007 in standard form.
  options:
  - text: 4.7 × 10⁻⁶
    correct: false
    feedback: The zeros between the 4 and 7 must be retained.
  - text: 4.007 × 10⁻⁵
    correct: false
    feedback: The exponent is one too large.
  - text: 4.007 × 10⁻⁶
    correct: true
    feedback: Correct. Move the decimal point six places right, keeping the internal zeros.
  - text: 4.007 × 10⁶
    correct: false
    feedback: A positive exponent gives a large number.
- prompt: Which expression is in standard form and equals 0.82 × 10⁻⁵?
  options:
  - text: 8.2 × 10⁻⁶
    correct: true
    feedback: Correct. The coefficient is multiplied by 10, so the exponent decreases by 1.
  - text: 8.2 × 10⁻⁴
    correct: false
    feedback: Increasing the coefficient and the exponent changes the value.
  - text: 82 × 10⁻⁷
    correct: false
    feedback: The value is equal, but the coefficient must be less than 10.
  - text: 0.82 × 10⁻⁵
    correct: false
    feedback: The coefficient must be at least 1.
practice:
- heading: Convert small decimals into standard form
  items:
  - prompt: Write 0.004 in standard form.
    answer_type: standard_form
    answer: 4*10^-3
    solution: 'Move the decimal point three places right: 4 × 10⁻³.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.00056 in standard form.
    answer_type: standard_form
    answer: 5.6*10^-4
    solution: 'Move the decimal point four places right: 5.6 × 10⁻⁴.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.00000734 in standard form.
    answer_type: standard_form
    answer: 7.34*10^-6
    solution: 'The first non-zero digit is in the sixth decimal place: 7.34 × 10⁻⁶.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.00000009 in standard form.
    answer_type: standard_form
    answer: 9*10^-8
    solution: 'Move the point eight places right: 9 × 10⁻⁸.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
- heading: Retain the significant digits and internal zeros
  items:
  - prompt: Write 0.000405 in standard form.
    answer_type: standard_form
    answer: 4.05*10^-4
    solution: 'Keep the zero between 4 and 5: 4.05 × 10⁻⁴.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.000002006 in standard form.
    answer_type: standard_form
    answer: 2.006*10^-6
    solution: 'Move six places right, preserving both internal zeros: 2.006 × 10⁻⁶.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.0123456 in standard form.
    answer_type: standard_form
    answer: 1.23456*10^-2
    solution: 'Move two places right: 1.23456 × 10⁻².'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.00000000300004 in standard form.
    answer_type: standard_form
    answer: 3.00004*10^-9
    solution: 'The first non-zero digit is in the ninth decimal place: 3.00004 × 10⁻⁹.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
- heading: Convert back and correct the coefficient
  items:
  - prompt: Write 3.5 × 10⁻⁶ as an ordinary decimal, without unnecessary trailing zeros.
    answer_type: number
    answer: '0.0000035'
    decimal_places: 7
    solution: 'Divide 3.5 by 1,000,000: 0.0000035.'
    input_hint: Enter the ordinary decimal, without unnecessary trailing zeros.
  - prompt: Write 6.02 × 10⁻⁴ as an ordinary decimal, without unnecessary trailing zeros.
    answer_type: number
    answer: '0.000602'
    decimal_places: 6
    solution: 'Divide 6.02 by 10,000: 0.000602.'
    input_hint: Enter the ordinary decimal, without unnecessary trailing zeros.
  - prompt: Write 47.2 × 10⁻⁷ in standard form.
    answer_type: standard_form
    answer: 4.72*10^-6
    solution: 'Divide the coefficient by 10 and increase the exponent by 1: 4.72 × 10⁻⁶.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
  - prompt: Write 0.81 × 10⁻⁸ in standard form.
    answer_type: standard_form
    answer: 8.1*10^-9
    solution: 'Multiply the coefficient by 10 and decrease the exponent by 1: 8.1 × 10⁻⁹.'
    input_hint: Use × 10^n, for example 3.2 × 10^5. The coefficient must be at least 1 and less than 10.
challenge:
  prompt: A positive number N is multiplied by 10⁵ to give 0.40725. Write N as an ordinary decimal without unnecessary trailing zeros and in standard form. Then find the integer k such that N = 40.725 × 10ᵏ.
  answer_type: multi_part
  parts:
  - label: N as an ordinary decimal
    answer_type: number
    answer: '0.0000040725'
    decimal_places: 10
  - label: N in standard form
    answer_type: standard_form
    answer: 4.0725*10^-6
  - label: k
    answer_type: number
    answer: '-7'
  solution: 'Divide 0.40725 by 10⁵ to get N = 0.0000040725. Its standard form is 4.0725 × 10⁻⁶. If the coefficient is 40.725 instead, divide the power-of-ten factor by 10 to maintain the value: 40.725 × 10⁻⁷. Hence k = −7.'
related:
- kind: Prerequisite
  title: Multiplying and Dividing by Powers of Ten
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
  description: Scale numbers by powers of ten using place value.
- kind: Prerequisite
  title: Negative Integer Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-integer-indices
  description: Interpret negative powers of ten as reciprocals.
- kind: Related skill
  title: Ordering and Interpreting Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--ordering-and-interpreting-standard-form
  description: Compare numbers expressed with positive and negative powers of ten.
- kind: Related skill
  title: Adding and Subtracting in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--adding-and-subtracting-in-standard-form
  description: Align powers of ten before adding or subtracting.
- kind: Next skill
  title: Multiplying and Dividing in Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--multiplying-and-dividing-in-standard-form
  description: Combine coefficients and powers separately.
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
<style>
.sf-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.18em;vertical-align:middle;line-height:1.2}
.sf-digit.zero-before{background:#f7fafb;color:#8797a1;border-color:#d9e4e8;font-weight:650}
.sf-digit.added-zero{background:#fff8e9;color:#895812;border-color:#e6c58a}
</style>

<div class="knowledge-text">
<h3>Negative powers of ten</h3>
<p>Standard form writes a number as a coefficient multiplied by a power of ten. For a positive number smaller than 1, the coefficient must become larger while the compensating power of ten is negative.</p>
<div class="sf-rule"><p class="sf-eq">a × <span class="sf-power">10<sup>n</sup></span></p><p><strong>1 ≤ a &lt; 10</strong> and n is an integer. If 0 &lt; the number &lt; 1, then n &lt; 0.</p></div>
<div class="sf-components"><div class="sf-component"><strong>4.32</strong><span>Coefficient: at least 1, less than 10</span></div><div class="sf-component power"><strong>10⁻⁴</strong><span>Power of ten: exponent −4</span></div></div>
<p class="sf-eq">4.32 × 10⁻⁴ = 0.000432</p>
<p>The minus sign in the exponent indicates a reciprocal, not a negative number. For example, <math class="sf-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="ten to the power minus three equals one over ten cubed, equals one over one thousand"><msup><mn>10</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup><mo>=</mo><mfrac><mn>1</mn><msup><mn>10</mn><mn>3</mn></msup></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>1000</mn></mfrac></math> = 0.001.</p>
<h3>How place value and the exponent work together</h3>
<p>Multiply the original number by 10 repeatedly until there is exactly one non-zero digit before the decimal point. Each multiplication is compensated by dividing the power-of-ten factor by 10, so the overall value stays unchanged.</p>
<table class="sf-table"><thead><tr><th scope="col">Representation</th><th scope="col">Coefficient</th><th scope="col">Standard form?</th></tr></thead><tbody>
<tr><td>0.0432 × 10⁻²</td><td>0.0432</td><td class="sf-invalid">No — too small</td></tr>
<tr><td>0.432 × 10⁻³</td><td>0.432</td><td class="sf-invalid">No — too small</td></tr>
<tr><td>4.32 × 10⁻⁴</td><td>4.32</td><td class="sf-valid">Yes</td></tr>
<tr><td>43.2 × 10⁻⁵</td><td>43.2</td><td class="sf-invalid">No — too large</td></tr>
</tbody></table>
<p>All four representations equal 0.000432. Only the third is in standard form.</p>
<div class="sf-builder"><h4>Interactive place-value explorer</h4><p>Choose or enter a small positive decimal. Move the decimal point to the right, preserving the original value by reducing the exponent.</p>
<div class="sf-controls"><label class="sf-field" for="sf-preset">Example number<select id="sf-preset"><option value="0.000432" selected>0.000432</option><option value="0.075">0.075</option><option value="0.00050307">0.00050307</option><option value="0.000000009">0.000000009</option><option value="0.090005">0.090005</option><option value="0.1">0.1</option><option value="custom">Custom number</option></select></label></div>
<form id="sf-custom-form" class="sf-controls" novalidate><label class="sf-field" for="sf-custom">Enter your own small positive number<input type="text" id="sf-custom" value="0.000432" maxlength="30" inputmode="decimal" autocomplete="off"></label><button class="sf-btn" type="submit">Use number</button></form>
<p class="sf-error" id="sf-error" role="status"></p>
<label for="sf-shift" class="sf-slider-label">Places shifted right <strong id="sf-shift-value">4</strong></label><input id="sf-shift" class="sf-slider" type="range" min="0" max="5" step="1" value="4"><div class="sf-slider-end"><span>0</span><span id="sf-shift-max">5</span></div>
<div class="sf-controls"><button class="sf-btn secondary" id="sf-less" type="button">Undo one place</button><button class="sf-btn secondary" id="sf-more" type="button">Shift right one place</button><button class="sf-btn" id="sf-normalise" type="button">Show standard form</button></div>
<div class="sf-scroll"><div class="sf-strip" aria-label="Decimal point positions"><div class="sf-strip-label">Original number</div><div class="sf-digitrow" id="sf-original-row"><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit zero-before">0</span><span class="sf-point">.</span><span class="sf-digit zero-before">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit zero-before">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit zero-before">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit leading">4</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">3</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">2</span><span class="sf-gap" aria-hidden="true"></span></div><div class="sf-strip-label">After multiplying by a power of ten</div><div class="sf-digitrow" id="sf-current-row"><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit zero-before">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit zero-before">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit zero-before">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit zero-before">0</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit leading">4</span><span class="sf-point">.</span><span class="sf-digit">3</span><span class="sf-gap" aria-hidden="true"></span><span class="sf-digit">2</span><span class="sf-gap" aria-hidden="true"></span></div></div></div>
<div class="sf-components"><div class="sf-component"><strong id="sf-coefficient">4.32</strong><span>Current coefficient</span></div><div class="sf-component power"><strong id="sf-ten-power">10⁻⁴</strong><span>Compensating power of ten</span></div></div>
<div class="sf-equation" id="sf-equation" aria-live="polite">0.000432 = 4.32 × 10⁻⁴</div>
<p class="sf-status" id="sf-status" role="status">This is standard form: the coefficient is at least 1 and less than 10.</p>
<p class="sf-small">The grey zeros before the first non-zero digit become unnecessary leading zeros when the point moves right. Keep any zeros between significant digits. No rounding is needed.</p></div>
<h3>Convert in either direction</h3>
<div class="sf-layout"><div class="sf-card"><h4>Ordinary decimal → standard form</h4><p class="sf-eq">0.00050307 = 5.0307 × 10⁻⁴</p><p>Move four places right to obtain the coefficient, then record the negative exponent.</p></div><div class="sf-card"><h4>Standard form → ordinary decimal</h4><p class="sf-eq">6.025 × 10⁻⁵ = 0.00006025</p><p>Divide by 100,000. Move the decimal point five places left, adding placeholder zeros as needed.</p></div><div class="sf-card"><h4>Coefficient too large</h4><p class="sf-eq">46.8 × 10⁻⁷ = 4.68 × 10⁻⁶</p><p>Divide the coefficient by 10 and increase the exponent by 1.</p></div><div class="sf-card"><h4>Coefficient too small</h4><p class="sf-eq">0.82 × 10⁻⁵ = 8.2 × 10⁻⁶</p><p>Multiply the coefficient by 10 and decrease the exponent by 1.</p></div></div>
<h3>Keep the number exact</h3>
<p>Unless asked to round, retain every significant digit. Leading zeros show the place value of the first non-zero digit; internal zeros remain in the coefficient. For example, 0.00050307 = 5.0307 × 10⁻⁴ exactly.</p>
<p class="sf-status">Zero itself cannot be written with a coefficient satisfying 1 ≤ a &lt; 10. The rule is being used here for positive numbers smaller than 1.</p>
<h3>Practise converting small numbers</h3>
<div class="sf-builder"><div class="sf-controls"><label class="sf-field" for="sf-mode">Question type<select id="sf-mode"><option value="whole">Small decimals</option><option value="detail">Internal zeros and extra digits</option><option value="reverse">Standard form to ordinary decimals</option><option value="fix">Correct the coefficient</option><option value="mixed">Mixed practice</option></select></label><button type="button" id="sf-reset" class="sf-btn secondary">Reset practice</button></div>
<div class="sf-recall"><p id="sf-round" class="sf-small">Question 1</p><p id="sf-prompt"></p><div id="sf-question" class="sf-question" aria-live="polite"></div>
<form id="sf-answer-form" novalidate><div class="sf-controls"><div class="sf-form-answer" id="sf-standard-fields"><label class="sf-field" for="sf-answer-coefficient">Coefficient<input id="sf-answer-coefficient" type="text" maxlength="24" inputmode="decimal" autocomplete="off"></label><span class="sf-multiplier">× 10<sup>?</sup></span><label class="sf-field exponent" for="sf-answer-power">Exponent<input id="sf-answer-power" type="text" maxlength="5" autocomplete="off"></label></div><label class="sf-field" id="sf-ordinary-field" for="sf-answer-ordinary" hidden>Ordinary decimal<input type="text" id="sf-answer-ordinary" maxlength="35" inputmode="decimal" autocomplete="off"></label><button type="submit" id="sf-check" class="sf-btn">Check answer</button></div></form>
<p id="sf-feedback" class="sf-feedback" role="status"></p><div class="sf-controls"><button type="button" id="sf-reveal" class="sf-btn secondary">Reveal answer</button><button id="sf-next" class="sf-btn" type="button" disabled>Next question</button></div><p id="sf-score" class="sf-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="sf-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive place-value explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> counting zeros rather than places, using a positive exponent, treating a negative exponent as a negative number, losing internal zeros, choosing a coefficient outside the interval, or rounding without being asked.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall dividing by powers of ten and the meaning of negative integer indices.</p></div>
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
 const s=canonical(input);if(s===null)throw Error('Enter a positive decimal smaller than 1.');
 const [w,f='']=s.split('.');if(w!=='0'||!f||f.length>18)throw Error('Enter a positive decimal smaller than 1 with at most 18 decimal places.');
 const target=f.search(/[1-9]/)+1,max=target+1;
 if(!Number.isInteger(k)||k<0||k>max)throw Error('Choose an available shift.');
 const coefficient=shift(s,k),digits=w+f,currentPoint=1+k,displayLength=Math.max(digits.length,1+max);
 return {number:s,digits,originalPoint:1,currentPoint,displayLength,coefficient,k,exponent:k===0?0:-k,max,target,valid:k===target};
}
function grouped(s){const [w,f]=String(s).split('.');return w.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(f?'.'+f:'');}
function questions(mode){
 const all=[];
 const whole=['0.005','0.083','0.0092','0.00078','0.0064','0.00000003','0.0000000072','0.000145','0.000096','0.00000000012','0.000000000689','0.0000000000027'];
 const detail=['0.00402','0.0005004','0.0000007000003','0.0010506','0.000987654','0.01234567','0.0450025','0.00000090000002','0.0001000005','0.0001010101','0.000000450000001','0.00000300000000125'];
 function push(group,ordinary,shown=null){
  const v=normal(ordinary);all.push({id:group+all.length,group,ordinary:v.ordinary,coefficient:v.coefficient,exponent:v.exponent,shown,
   type:group==='reverse'?'ordinary':'standard'});
 }
 for(const n of whole)push('whole',n);
 for(const n of detail)push('detail',n);
 for(const [a,n] of [['3.2',-4],['7.4',-6],['1.009',-7],['8.05',-3],['9.999',-5],['2',-9],['4.0056',-8],['6.2',-12],['1.2345',-2],['4.56001',-3],['5.4321',-10],['1.000001',-7]])push('reverse',shift(a,n),{coefficient:a,exponent:n});
 for(const [a,n] of [['32',-4],['0.42',-7],['105.3',-4],['81.2',-5],['0.075',-8],['270',-5],['0.9',-9],['654.2',-6],['0.0012',-12],['45.67',-3],['100',-5],['0.54321',-6]])push('fix',shift(a,n),{coefficient:a,exponent:n});
 return mode==='mixed'?all:all.filter(q=>q.group===mode);
}
function grade(q,answer){
 if(q.type==='ordinary'){
  const raw=String(answer??'').trim();if(!raw)return {state:'empty',message:'Enter the ordinary number first.'};
  const a=canonical(raw);
  if(a===q.ordinary)return {state:'correct',message:'Correct. Dividing by '+10n**BigInt(-q.exponent)+' gives '+grouped(q.ordinary)+'.'};
  return {state:'retry',message:'Not quite. Move the decimal point '+(-q.exponent)+' places left, using placeholder zeros if needed. Enter an ordinary number, not a power of ten.'};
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
 let number='0.000432';
 function digitRow(row,digits,point,displayLength,original=false){
  row.replaceChildren();const first=digits.search(/[1-9]/),padded=digits.padEnd(Math.max(digits.length,point),'0');
  for(let i=0;i<=displayLength;i++){
   row.append(i===point?el('span','sf-point','.'):el('span','sf-gap'));
   if(i<displayLength){
    const shown=i<padded.length,cls=!shown?'sf-digit sf-pad':i>=digits.length?'sf-digit added-zero':i<first?'sf-digit zero-before':i===first?'sf-digit leading':'sf-digit';
    row.append(el('span',cls,shown?padded[i]:''));
   }
  }
  const written=padded.slice(0,point)+'.'+padded.slice(point);
  row.setAttribute('aria-label',written);
 }
 function render(){
  const m=explorerModel(number,Number(slider.value));slider.max=String(m.max);shiftMax.textContent=String(m.max);shiftValue.textContent=String(m.k);slider.setAttribute('aria-valuetext',m.k+' places right');
  digitRow(originalRow,m.digits,m.originalPoint,m.displayLength,true);digitRow(currentRow,m.digits,m.currentPoint,m.displayLength);
  coefficient.textContent=m.coefficient;tenPower.replaceChildren(powNode(m.exponent));equation.replaceChildren(el('span','',m.number+' = '),sfNode(m.coefficient,m.exponent));
  status.dataset.state=m.valid?'correct':'retry';
  status.textContent=m.valid?'This is standard form: the coefficient is at least 1 and less than 10.':m.k<m.target?'The coefficient is less than 1. Move the decimal point further right, and decrease the exponent.':'The coefficient is 10 or more. Move the decimal point one place left, and increase the exponent.';
  less.disabled=m.k===0;more.disabled=m.k===m.max;
 }
 function setNumber(raw,initial=null){
  try{const m=explorerModel(raw,0);number=m.number;custom.value=number;slider.max=String(m.max);slider.value=String(initial===null?0:Math.min(m.max,initial));error.textContent='';custom.removeAttribute('aria-invalid');render();return true;}
  catch(e){error.textContent=e.message;custom.setAttribute('aria-invalid','true');return false;}
 }
 preset.addEventListener('change',()=>{if(preset.value!=='custom')setNumber(preset.value);});
 customForm.addEventListener('submit',e=>{e.preventDefault();if(setNumber(custom.value))preset.value='custom';});
 slider.addEventListener('input',render);less.addEventListener('click',()=>{if(!less.disabled){slider.value=String(Number(slider.value)-1);render();}});more.addEventListener('click',()=>{if(!more.disabled){slider.value=String(Number(slider.value)+1);render();}});
 normalise.addEventListener('click',()=>{slider.value=String(explorerModel(number,0).target);render();});setNumber(number,4);
 const mode=by('mode'),round=by('round'),question=by('question'),prompt=by('prompt'),fields=by('standard-fields'),ordinaryField=by('ordinary-field'),a=by('answer-coefficient'),n=by('answer-power'),o=by('answer-ordinary'),form=by('answer-form'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.textContent=message;feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){a.disabled=n.disabled=o.disabled=check.disabled=reveal.disabled=on;}
 function load(){
  q=pool[i];const ordinary=q.type==='ordinary';fields.hidden=ordinary;ordinaryField.hidden=!ordinary;
  prompt.textContent=ordinary?'Write as an ordinary decimal.':q.group==='fix'?'Rewrite correctly in standard form.':'Write in standard form.';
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
