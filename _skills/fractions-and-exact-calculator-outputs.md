---
layout: skill
title: Fractions and Exact Calculator Outputs
skill_id: skill-number--number-sense-and-calculation--calculator-skills--fractions-and-exact-calculator-outputs
objective: Enter fractions on a calculator, interpret simplified exact fractional results, switch between fraction and decimal display forms, and choose whether an exact answer or decimal approximation is required.
hero:
  left: 3 ÷ 8
  right: 3/8
  caption: A fraction can represent an exact quotient
video_id: ''
video_title: Fractions and exact calculator outputs
video_plan:
- 'Show that a fraction is a division: enter 3 ÷ 8 or 3/8 and display the exact result 3/8. Switch to the equivalent exact terminating decimal, 0.375.'
- Enter 2 ÷ 3. Compare the exact 2/3 with a finite decimal approximation and explain why switching displays does not change the retained exact value.
- Model entering 5/12 + 1/6 using fraction templates or division and brackets. Read the simplified exact fraction result.
- Demonstrate division of fractions, using brackets to make clear which quantities form the dividend and divisor.
- Compare multiplying 7/12 by 18 directly with multiplying a rounded value of 0.58 by 18. Explain why rounding an intermediate result too early can change the final result.
examples:
- heading: Switch from a fraction to an exact decimal
  prompt: Calculate 3 ÷ 8 and express the answer as both a fraction and a decimal.
  steps:
  - Enter 3 ÷ 8 or 3/8.
  - In fraction form, the result is 3/8. It is already in simplest form.
  - Switch the result to decimal using the calculator’s display-conversion control.
  - The decimal output is 0.375, which equals 3/8 exactly.
  answer: 3/8 = 0.375
  note: Both forms are exact because the decimal terminates. Use the form requested in the question.
- heading: Recognise a decimal approximation
  prompt: Calculate 2 ÷ 3. Give the exact answer.
  steps:
  - Enter 2 ÷ 3.
  - The exact fractional result is 2/3.
  - A decimal display might show 0.666666666667, rounded to the available digits.
  - 'Keep the fraction when an exact answer is required: a finite string of sixes is not exactly 2/3.'
  answer: 2/3
  note: The decimal expansion of 2/3 is recurring. A calculator’s finite decimal display cannot show infinitely many digits.
- heading: Read a simplified fractional result
  prompt: Calculate 5/12 + 1/6, giving the exact answer in simplest form.
  steps:
  - Enter the two fractions with a fraction template or as 5/12 + 1/6.
  - Check that the addition is between the two fractions, not inside one of the denominators.
  - Evaluate. The exact simplified result is 7/12.
  - If you switch to decimal, the finite display is an approximation, about 0.583333333333.
  answer: 7/12
  note: A fraction result may already be in simplest form. Avoid replacing an exact fraction with a rounded decimal unless required.
- heading: Divide grouped fractions
  prompt: Calculate (7/10) ÷ (3/5), giving the exact answer.
  steps:
  - Enter the fraction 7/10 as the dividend.
  - Enter division, then the fraction 3/5 as the complete divisor. With linear entry, use (7/10) ÷ (3/5).
  - Evaluate in fraction form to obtain 7/6.
  - The result is an improper fraction greater than 1; a mixed-number display may show 1 1/6. Both are exact.
  answer: 7/6
  note: The two fraction groups must remain intact. Typing 7 ÷ 10 ÷ 3 ÷ 5 would represent a different calculation.
diagnostic:
- prompt: Which statement about 1/8 and 0.125 is correct?
  options:
  - text: 0.125 is only an approximation to 1/8
    correct: false
    feedback: This decimal terminates and is exactly equal to the fraction.
  - text: 1/8 = 0.125 exactly
    correct: true
    feedback: Correct. Switching between these forms does not change the value.
  - text: 1/8 is less than 0.125
    correct: false
    feedback: Both forms represent the same number.
  - text: 1/8 equals 0.18
    correct: false
    feedback: The fraction bar means 1 divided by 8, not the digits 1 and 8 joined after a decimal point.
- prompt: The calculator displays approximately 0.333333333333. Which is the exact result of 1 ÷ 3?
  options:
  - text: '0.33'
    correct: false
    feedback: Rounding to two decimal places gives an approximation.
  - text: '0.333333333333'
    correct: false
    feedback: This is a finite decimal approximation, not the exact recurring value.
  - text: 1/3
    correct: true
    feedback: Correct. The fraction represents the exact quotient.
  - text: '0.3'
    correct: false
    feedback: This is an approximation rounded to one decimal place.
- prompt: Which linear entry divides the fraction 2/3 by the fraction 5/6?
  options:
  - text: (2/3) ÷ (5/6)
    correct: true
    feedback: Correct. The brackets preserve both fractions as groups.
  - text: 2 ÷ 3 ÷ 5 ÷ 6
    correct: false
    feedback: Without brackets, the divisions form one left-to-right chain.
  - text: (2/3) × (5/6)
    correct: false
    feedback: This multiplies the fractions rather than dividing them.
  - text: 2 ÷ (3 ÷ 5) ÷ 6
    correct: false
    feedback: This groups the wrong part of the calculation.
practice:
- heading: Read exact fractional outputs
  items:
  - prompt: Use a calculator to evaluate 6 ÷ 8. Record the exact answer as a fraction in simplest form.
    answer_type: fraction
    answer: 3/4
    required_form: simplest_form
    input_hint: Enter a simplified fraction using /, for example 3/4.
    solution: The exact result of 6 ÷ 8 is 6/8, which simplifies to 3/4.
    misconceptions:
    - answer: 4/3
      feedback: 'The order matters: 6 divided by 8 is less than 1.'
  - prompt: Use a calculator to evaluate 14 ÷ 21. Record the exact answer as a fraction in simplest form.
    answer_type: fraction
    answer: 2/3
    required_form: simplest_form
    input_hint: Enter a simplified fraction using /, for example 3/4.
    solution: 14/21 simplifies to 2/3. The decimal form is recurring, so retain the exact fraction.
    misconceptions:
    - answer: 3/2
      feedback: 14 is smaller than 21, so the quotient is less than 1.
  - prompt: Use a calculator to evaluate 2/5 + 1/4. Record the exact answer as a fraction in simplest form.
    answer_type: fraction
    answer: 13/20
    required_form: simplest_form
    input_hint: Enter a simplified fraction using /, for example 3/4.
    solution: |-
      Enter both fractions and the addition operation.
      2/5 + 1/4 = 8/20 + 5/20 = 13/20.
    misconceptions:
    - answer: 3/9
      feedback: Do not add both numerators and both denominators. Enter the fractions as separate quantities.
  - prompt: Use a calculator to evaluate 3/4 − 1/6. Record the exact answer as a fraction in simplest form.
    answer_type: fraction
    answer: 7/12
    required_form: simplest_form
    input_hint: Enter a simplified fraction using /, for example 3/4.
    solution: |-
      Enter the two fractions separated by subtraction.
      3/4 − 1/6 = 9/12 − 2/12 = 7/12.
    misconceptions:
    - answer: 1/2
      feedback: Check the denominator and subtraction operation. The exact difference is 7/12.
- heading: Switch between exact and decimal outputs
  items:
  - prompt: Enter 7/8. Switch to decimal form and record its exact decimal value.
    answer_type: decimal
    answer: '0.875'
    solution: 7 ÷ 8 = 0.875. This terminating decimal is exactly equal to 7/8.
    misconceptions:
    - answer: '0.78'
      feedback: The fraction is a division, not the digits written together after a decimal point.
  - prompt: Enter 13/20. Switch to decimal form and record its exact decimal value.
    answer_type: decimal
    answer: '0.65'
    solution: 13 ÷ 20 = 0.65 exactly.
    misconceptions:
    - answer: '0.132'
      feedback: Enter 13 divided by 20, rather than joining the digits.
  - prompt: A calculator shows 0.833333333333 for 5 ÷ 6, rounded to fit its display. Which is the exact result?
    answer_type: choice
    answer: 5/6
    choices:
    - '0.83'
    - '0.833333333333'
    - 5/6
    - '0.8'
    solution: 5/6 is exactly five divided by six. The finite decimal display rounds its recurring decimal expansion. Use 5/6 when the question asks for an exact result.
    misconceptions:
    - answer: '0.833333333333'
      feedback: The decimal contains a finite number of digits and is rounded. The exact fraction is 5/6.
  - prompt: Enter the exact decimal 0.45 and display its equivalent fraction in simplest form.
    answer_type: fraction
    answer: 9/20
    required_form: simplest_form
    input_hint: Enter a simplified fraction using /, for example 3/4.
    solution: '0.45 = 45/100. Simplify by dividing numerator and denominator by 5: 9/20.'
    misconceptions:
    - answer: 45/10
      feedback: 0.45 means forty-five hundredths, not forty-five tenths.
- heading: Grouped fractions and exact calculations
  items:
  - prompt: Use a calculator to evaluate (3 + 4) ÷ (12 − 2). Record the exact answer as a fraction in simplest form.
    answer_type: fraction
    answer: 7/10
    required_form: simplest_form
    input_hint: Enter a simplified fraction using /, for example 3/4.
    solution: The brackets give numerator 3 + 4 = 7 and denominator 12 − 2 = 10. The exact result is 7/10.
    misconceptions:
    - answer: 7/12
      feedback: Both grouped calculations must be evaluated, including 12 − 2.
  - prompt: Use a calculator to evaluate (5/6) ÷ (3/4). Record the exact answer as a fraction in simplest form.
    answer_type: fraction
    answer: 10/9
    required_form: simplest_form
    input_hint: Enter a simplified fraction using /, for example 3/4.
    solution: Keep each fraction as a group. Enter (5/6) ÷ (3/4). The exact simplified output is 10/9.
    misconceptions:
    - answer: 5/8
      feedback: That is the result of multiplying the fractions, not dividing them.
  - prompt: You want to calculate (1/3) × 3 exactly. Which entry should you use, and what is its value?
    answer_type: multi_part
    parts:
    - label: Exact entry
      answer_type: choice
      answer: (1/3) × 3
      choices:
      - 0.33 × 3
      - 0.333 × 3
      - (1/3) × 3
    - label: Exact result
      answer_type: decimal
      answer: '1'
    solution: Enter (1/3) × 3. The exact result is 1. Multiplying 0.33 by 3 gives 0.99, because 0.33 is a rounded approximation to 1/3.
  - prompt: Calculate 5/8 + 3/4. Switch between the two display forms and give both the exact fraction in simplest form and the exact decimal.
    answer_type: multi_part
    parts:
    - label: Exact fraction
      answer_type: fraction
      answer: 11/8
      required_form: simplest_form
      input_hint: Use / for a fraction in simplest form.
    - label: Exact decimal
      answer_type: decimal
      answer: '1.375'
    solution: |-
      5/8 + 3/4 = 5/8 + 6/8 = 11/8.
      Switch to decimal: 11 ÷ 8 = 1.375 exactly.
challenge:
  prompt: A calculation requires multiplying 7/12 by 18. One pupil enters the fraction exactly. Another pupil first rounds 7/12 to 0.58 and uses 0.58 × 18 instead. Compare their results and explain why they differ.
  answer_type: multi_part
  parts:
  - label: Exact result of (7/12) × 18 as a simplified fraction
    answer_type: fraction
    answer: 21/2
    required_form: simplest_form
    input_hint: Use / for a fraction in simplest form.
  - label: Exact result as a decimal
    answer_type: decimal
    answer: '10.5'
  - label: Result of 0.58 × 18
    answer_type: decimal
    answer: '10.44'
  - label: Difference between the two results
    answer_type: decimal
    answer: '0.06'
  - label: Reason for the difference
    answer_type: choice
    answer: 0.58 is a rounded approximation to 7/12.
    choices:
    - 0.58 is a rounded approximation to 7/12.
    - Multiplying a fraction always produces a different answer from multiplying a decimal.
    - The original fraction equals 0.58 exactly.
    - Switching the display changes the exact value stored by the calculator.
  solution: |-
    The exact calculation is (7/12) × 18 = 126/12 = 21/2 = 10.5.
    The rounded-input calculation is 0.58 × 18 = 10.44.
    Difference = 10.5 − 10.44 = 0.06.
    7/12 is exact, whereas 0.58 is rounded. Re-entering the rounded display discards information. Switching display forms on a calculator that retains the exact value need not discard this precision. Keep exact values where possible, rounding only the final result when required.
related:
- kind: Prerequisite
  title: Entering Calculations Correctly
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--entering-calculations-correctly
  description: Enter division, decimal points and operation signs accurately.
- kind: Prerequisite
  title: Generating Equivalent Fractions
  skill_id: skill-number--fractions-and-decimals--equivalent-fractions-and-simplifying--generating-equivalent-fractions
  description: Recognise fractions representing the same value.
- kind: Related skill
  title: Using Brackets Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-brackets-powers-and-roots
  description: Use grouping to keep complete numerators and denominators intact.
- kind: Related skill
  title: Dividing Fractions
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--dividing-fractions
  description: Develop non-calculator understanding of division of fractions.
- kind: Next skill
  title: Using Memory and Previous Answers
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-memory-and-previous-answers
  description: Reuse previous results without prematurely rounding them.
- kind: Related skill
  title: Interpreting Calculator Displays
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--interpreting-calculator-displays
  description: Extend understanding of calculator output notation and recording choices.
---

<style>
.ec-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ec-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.7rem;margin:.75rem 0}
.ec-info{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.ec-info strong{display:block;color:#23445e}
.ec-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.ec-screen-example{background:#e4eeef;border:1px solid #c4d7db;border-radius:9px;padding:12px 14px;font-variant-numeric:tabular-nums;max-width:100%;overflow-wrap:anywhere}
.ec-expression{font-size:1.13rem;font-weight:750;color:#23445e;line-height:1.8}
.ec-eq{font-size:1.15rem;font-weight:750;color:#075d55;line-height:1.8}
.ec-frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 4px;color:#075d55;font-weight:750;font-variant-numeric:tabular-nums}
.ec-frac>span{padding:2px 5px;min-width:22px;text-align:center}
.ec-frac>span:first-child{border-bottom:2px solid #075d55}
.ec-screen-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;margin:.65rem 0}
.ec-display-label{font-size:.84rem;color:#526877;font-weight:750;margin-bottom:8px}
.ec-result-example{font-size:1.43rem;line-height:1.4;font-weight:750;color:#075d55;text-align:right;overflow-wrap:anywhere}
.ec-calculator{max-width:500px;margin:1rem auto;border:1px solid #d0e0e5;background:#eef3f4;border-radius:14px;padding:14px;box-sizing:border-box}
.ec-calculator label{display:block;font-size:.84rem;font-weight:750;color:#526877;margin:0 0 5px}
.ec-calculator input{font:inherit;font-variant-numeric:tabular-nums;width:100%;box-sizing:border-box;padding:12px 10px;border:1px solid #9bb2bd;border-radius:7px;background:white;color:#23445e;outline-offset:2px}
.ec-display{display:flex;justify-content:space-between;gap:8px;align-items:baseline;padding:11px 4px;color:#23445e}
.ec-display output{font-size:1.35rem;line-height:1.4;font-weight:750;color:#075d55;text-align:right;overflow-wrap:anywhere;max-width:72%}
.ec-mode-row{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px}
.ec-toggle{padding:8px 10px;border:1px solid #8fb9b0;border-radius:7px;background:white;color:#075d55;font-weight:750;font-size:.9rem;cursor:pointer}
.ec-toggle:hover{background:#dceeea}
.ec-toggle:focus-visible{outline:3px solid #278a83;outline-offset:1px}
.ec-mode{font-size:.85rem;color:#526877;font-weight:650}
.ec-keypad{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.ec-key{padding:10px 3px;border:1px solid #b8ccd3;border-radius:8px;background:#fff;color:#23445e;font-size:1.05rem;font-weight:750;cursor:pointer;min-height:44px}
.ec-key:hover{background:#dfebed}
.ec-key:focus-visible{outline:3px solid #278a83;outline-offset:1px}
.ec-key.ec-op,.ec-key.ec-function{background:#dce9ec}
.ec-key.ec-special{background:#e2efea;color:#075d55;border-color:#a7c6bc}
.ec-key.ec-equals{background:#087c73;color:white;border-color:#087c73}
.ec-status{min-height:1.35rem;font-size:.82rem;color:#526877;margin:.4rem 0 0}
</style>
<div class="knowledge-text">
<h3>A fraction represents division</h3>
<p>Enter a fraction using your calculator's fraction template, or enter the numerator divided by the denominator. On this practice calculator, the a/b button enters a fraction bar using the slash symbol. Use brackets to group numerators or denominators containing more than one operation.</p>
<div class="ec-model">
<div class="ec-eq"><span class="ec-frac" role="img" aria-label="3 over 8"><span>3</span><span>8</span></span> = 3 ÷ 8 = 0.375</div>
<div class="ec-screen-pair">
<div class="ec-screen-example"><div class="ec-display-label">Exact fraction display</div><div class="ec-result-example"><span class="ec-frac" role="img" aria-label="3 over 8"><span>3</span><span>8</span></span></div></div>
<div class="ec-screen-example"><div class="ec-display-label">Decimal display</div><div class="ec-result-example">0.375</div></div>
</div>
<p class="ec-note">Both results are exact. The decimal terminates, so no rounding is required.</p>
</div>
<h3>Switch between exact fractions and decimal approximations</h3>
<p>Many scientific calculators have a display-conversion key or function, sometimes labelled with fraction and decimal symbols. It can change the representation of an answer without re-entering the number.</p>
<div class="ec-model">
<div class="ec-eq"><span class="ec-frac" role="img" aria-label="2 over 3"><span>2</span><span>3</span></span> ≈ 0.666666666667</div>
<div class="ec-screen-pair">
<div class="ec-screen-example"><div class="ec-display-label">Exact fraction display</div><div class="ec-result-example"><span class="ec-frac" role="img" aria-label="2 over 3"><span>2</span><span>3</span></span></div></div>
<div class="ec-screen-example"><div class="ec-display-label">Decimal approximation</div><div class="ec-result-example">≈ 0.666666666667</div></div>
</div>
<p class="ec-note">The decimal expansion recurs indefinitely. The finite decimal shown is rounded; the exact result is still 2/3. The symbol ≈ means approximately equal.</p>
</div>
<h3>Keep the fraction groups intact</h3>
<div class="ec-card-grid">
<div class="ec-info"><strong>Add fractions</strong><div class="ec-eq"><span class="ec-frac" role="img" aria-label="5 over 12"><span>5</span><span>12</span></span> + <span class="ec-frac" role="img" aria-label="1 over 6"><span>1</span><span>6</span></span> = <span class="ec-frac" role="img" aria-label="7 over 12"><span>7</span><span>12</span></span></div><p class="ec-note">Linear entry: 5/12 + 1/6</p></div>
<div class="ec-info"><strong>Divide fractions</strong><div class="ec-eq"><span class="ec-frac" role="img" aria-label="7 over 10"><span>7</span><span>10</span></span> ÷ <span class="ec-frac" role="img" aria-label="3 over 5"><span>3</span><span>5</span></span> = <span class="ec-frac" role="img" aria-label="7 over 6"><span>7</span><span>6</span></span></div><p class="ec-note">Linear entry: (7/10) ÷ (3/5). Brackets group each fraction.</p></div>
</div>
<p>Exact calculators may simplify the fraction automatically and may also offer a mixed-number display. For example, 7/6 and 1 1/6 represent the same value. This practice calculator displays simplified improper fractions rather than mixed numbers.</p>
<h3>Practise with an exact fraction calculator</h3>
<p>Enter a calculation, evaluate it, then use the Fraction ↔ Decimal button to switch the output form. The original exact rational result is kept; the decimal display is rounded only if necessary.</p>
<div class="ec-calculator" id="ec-practice-calculator">
<label for="ec-entry">Expression</label>
<input id="ec-entry" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="e.g. 5/12 + 1/6" inputmode="text">
<div class="ec-display"><span>Result</span><output id="ec-result" for="ec-entry" aria-live="polite">—</output></div>
<div class="ec-mode-row"><span class="ec-mode" id="ec-mode">Exact fraction / whole number</span><button type="button" class="ec-toggle ec-key-toggle" data-ec-key="toggle" aria-label="Switch between exact fraction and decimal display">Fraction ↔ Decimal</button></div>
<div class="ec-keypad" role="group" aria-label="Exact fraction calculator keypad"><button type="button" class="ec-key ec-function" data-ec-key="clear" aria-label="Clear calculation">C</button><button type="button" class="ec-key ec-function" data-ec-key="delete" aria-label="Delete last character or selection">DEL</button><button type="button" class="ec-key ec-op" data-ec-key="(" aria-label="Open bracket">(</button><button type="button" class="ec-key ec-op" data-ec-key=")" aria-label="Close bracket">)</button><button type="button" class="ec-key ec-special" data-ec-key="/" aria-label="Fraction bar or division">a/b</button><button type="button" class="ec-key " data-ec-key="7" aria-label="7">7</button><button type="button" class="ec-key " data-ec-key="8" aria-label="8">8</button><button type="button" class="ec-key " data-ec-key="9" aria-label="9">9</button><button type="button" class="ec-key ec-op" data-ec-key="÷" aria-label="Divide">÷</button><button type="button" class="ec-key ec-special" data-ec-key="√(" aria-label="Square root; opens a bracket">√</button><button type="button" class="ec-key " data-ec-key="4" aria-label="4">4</button><button type="button" class="ec-key " data-ec-key="5" aria-label="5">5</button><button type="button" class="ec-key " data-ec-key="6" aria-label="6">6</button><button type="button" class="ec-key ec-op" data-ec-key="×" aria-label="Multiply">×</button><button type="button" class="ec-key ec-special" data-ec-key="^2" aria-label="Square">x²</button><button type="button" class="ec-key " data-ec-key="1" aria-label="1">1</button><button type="button" class="ec-key " data-ec-key="2" aria-label="2">2</button><button type="button" class="ec-key " data-ec-key="3" aria-label="3">3</button><button type="button" class="ec-key ec-op" data-ec-key="−" aria-label="Minus or negative sign">−</button><button type="button" class="ec-key ec-special" data-ec-key="^" aria-label="General power">xʸ</button><button type="button" class="ec-key " data-ec-key="0" aria-label="0">0</button><button type="button" class="ec-key " data-ec-key="." aria-label="Decimal point">.</button><button type="button" class="ec-key ec-op" data-ec-key="+" aria-label="Add">+</button><button type="button" class="ec-key ec-equals" data-ec-key="=" aria-label="Evaluate calculation">=</button><button type="button" class="ec-key ec-special" data-ec-key="∛(" aria-label="Cube root; opens a bracket">∛</button></div>
<p id="ec-status" class="ec-status" role="status" aria-live="polite"></p>
<noscript><p class="ec-note">The practice calculator requires JavaScript. Use a separate scientific calculator instead.</p></noscript>
</div>
<p class="ec-note">This practice calculator evaluates rational numbers exactly. It supports the four operations, brackets, integer powers and square or cube roots with rational results. Non-rational roots are outside this calculator's scope. Its decimal view shows at most 12 decimal places and indicates when rounding has occurred.</p>
<h3>Choose the form the question asks for</h3>
<div class="ec-card-grid">
<div class="ec-info"><strong>Exact answer</strong><p class="ec-note">Use a simplified fraction when the question asks for a fraction or an exact result that does not have a terminating decimal.</p></div>
<div class="ec-info"><strong>Exact terminating decimal</strong><p class="ec-note">For example, 3/8 = 0.375. Both forms are exact; follow the requested answer format.</p></div>
<div class="ec-info"><strong>Decimal approximation</strong><p class="ec-note">For a recurring decimal, use the requested degree of accuracy. Keep the exact calculation until the final rounding step.</p></div>
</div>
<div class="warning"><strong>Common mistake:</strong> copying a rounded decimal into the next calculation. For example, (1/3) × 3 = 1 exactly, but 0.33 × 3 = 0.99. Re-entering the rounded value changes the calculation.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall that a fraction bar represents division and that equivalent fractions represent the same value. Use / to enter fractions in practice answers (for example, 3/4). Where simplest form is requested, simplify the fraction fully.</p></div>
</div>
<script>
(function(){
'use strict';
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const r=a%b;a=b;b=r;}return a;}
function rational(n,d=1n){
 if(d===0n)throw Error('You cannot divide by zero.');
 if(d<0n){n=-n;d=-d;}
 const g=gcd(n,d);n/=g;d/=g;
 if(abs(n).toString().length>120||d.toString().length>120)throw Error('This result is too large for the practice calculator.');
 return {n,d};
}
const add=(a,b)=>rational(a.n*b.d+b.n*a.d,a.d*b.d);
const sub=(a,b)=>rational(a.n*b.d-b.n*a.d,a.d*b.d);
const mul=(a,b)=>rational(a.n*b.n,a.d*b.d);
const div=(a,b)=>rational(a.n*b.d,a.d*b.n);
function pow(a,b){
 if(b.d!==1n)throw Error('Use an integer exponent for an exact rational result in this practice calculator.');
 if(abs(b.n)>100n)throw Error('Use an exponent between −100 and 100.');
 if(a.n===0n&&b.n===0n)throw Error('Zero to the power zero is not supported.');
 const e=abs(b.n);
 return b.n<0n?rational(a.d**e,a.n**e):rational(a.n**e,a.d**e);
}
function exactRoot(n,k){
 let lo=0n,hi=1n;
 while(hi**k<n)hi*=2n;
 while(lo<=hi){
  const m=(lo+hi)/2n,p=m**k;
  if(p===n)return m;
  if(p<n)lo=m+1n;else hi=m-1n;
 }
 return null;
}
function root(a,k){
 if(k===2n&&a.n<0n)throw Error('The square root of a negative number is not real.');
 const n=exactRoot(abs(a.n),k),d=exactRoot(a.d,k);
 if(n===null||d===null)throw Error('This root is not rational. Use a scientific calculator for non-rational roots.');
 return rational(a.n<0n?-n:n,d);
}
function decimalToken(s){
 const parts=s.split('.'),whole=parts[0]||'0',frac=parts[1]||'';
 return rational(BigInt(whole+frac),10n**BigInt(frac.length));
}
function calculate(source){
 const raw=String(source).trim();
 if(/[\d.]\s+[\d.]/.test(raw))throw Error('Check the spacing inside a number.');
 const s=raw.replace(/\s+/g,'').replace(/[−–—]/g,'-').replace(/×/g,'*').replace(/[÷⁄]/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/sqrt/gi,'√').replace(/cbrt/gi,'∛');
 if(!s)throw Error('Enter a calculation first.');
 if(s.length>100)throw Error('Use a shorter calculation.');
 let i=0;
 function grouped(){
  if(s[i]!=='(')throw Error('Use an opening and closing bracket around the grouped expression.');
  i++;const v=expression();
  if(s[i]!==')')throw Error('Check that every opening bracket has a matching closing bracket.');
  i++;return v;
 }
 function atom(){
  if(s[i]==='(')return grouped();
  if(s[i]==='√'||s[i]==='∛'){
   const op=s[i++];if(s[i]!=='(')throw Error('Enter the quantity under the root in brackets, e.g. √(49).');
   return root(grouped(),op==='√'?2n:3n);
  }
  const m=s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
  if(!m)throw Error('Check the numbers, brackets and operation signs.');
  i+=m[0].length;return decimalToken(m[0]);
 }
 function power(){
  const a=atom();if(s[i]!=='^')return a;i++;return pow(a,unary());
 }
 function unary(){
  if(s[i]==='-'||s[i]==='+'){const op=s[i++],v=unary();return op==='-'?rational(-v.n,v.d):v;}
  return power();
 }
 function product(){
  let v=unary();while(s[i]==='*'||s[i]==='/'){const op=s[i++],b=unary();v=op==='*'?mul(v,b):div(v,b);}return v;
 }
 function expression(){
  let v=product();while(s[i]==='+'||s[i]==='-'){const op=s[i++],b=product();v=op==='+'?add(v,b):sub(v,b);}return v;
 }
 const value=expression();
 if(i!==s.length)throw Error('Check unmatched brackets, missing multiplication signs or unsupported symbols.');
 return value;
}
function fractionText(a){return a.d===1n?String(a.n):String(a.n)+'/'+String(a.d);}
function decimalText(a){
 const places=12n,scale=10n**places,positive=abs(a.n),remainder=positive*scale%a.d;
 let scaled=positive*scale/a.d;
 if(remainder*2n>=a.d)scaled++;
 const whole=scaled/scale,frac=String(scaled%scale).padStart(Number(places),'0').replace(/0+$/,'');
 return {text:(a.n<0n&&scaled!==0n?'-':'')+String(whole)+(frac?'.'+frac:''),exact:remainder===0n};
}
if(typeof module==='object'&&module.exports)module.exports={calculate,fractionText,decimalText};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('ec-practice-calculator');
 if(!panel||panel.dataset.ready==='true')return;
 const input=panel.querySelector('#ec-entry'),result=panel.querySelector('#ec-result'),status=panel.querySelector('#ec-status'),modeLabel=panel.querySelector('#ec-mode');
 if(!input||!result||!status||!modeLabel)return;
 panel.dataset.ready='true';
 let mode='fraction',value=null;
 const clearResult=()=>{value=null;result.textContent='—';status.textContent='';input.removeAttribute('aria-invalid');};
 const render=()=>{
  modeLabel.textContent=mode==='fraction'?'Exact fraction / whole number':'Decimal';
  if(value===null){result.textContent='—';return;}
  if(mode==='fraction'){result.textContent=fractionText(value).replace(/-/g,'−');status.textContent='Exact value. The fraction is in simplest form.';}
  else{const resultData=decimalText(value);result.textContent=(resultData.exact?'':'≈ ')+resultData.text.replace(/-/g,'−');status.textContent=resultData.exact?'Exact terminating decimal.':'Approximate decimal, rounded to at most 12 decimal places. The exact fraction is retained.';}
 };
 const run=()=>{try{value=calculate(input.value);input.removeAttribute('aria-invalid');render();}catch(e){value=null;result.textContent='—';status.textContent=e.message;input.setAttribute('aria-invalid','true');}};
 function press(k){
  if(k==='='){run();return;}
  if(k==='toggle'){mode=mode==='fraction'?'decimal':'fraction';render();return;}
  clearResult();
  if(k==='clear'){input.value='';input.focus();return;}
  const start=Math.min(input.selectionStart??input.value.length,input.value.length),end=Math.min(input.selectionEnd??start,input.value.length);
  if(k==='delete'){
   if(start!==end)input.setRangeText('',start,end,'end');
   else if(start>0)input.setRangeText('',start-1,start,'end');
  }else if(input.value.length-(end-start)+k.length<=100){input.setRangeText(k,start,end,'end');}
  input.focus();
 }
 panel.querySelectorAll('button[data-ec-key]').forEach(b=>b.addEventListener('click',()=>press(b.dataset.ecKey)));
 input.addEventListener('input',clearResult);
 input.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key==='='){ev.preventDefault();run();}else if(ev.key==='Escape'){ev.preventDefault();press('clear');}});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
