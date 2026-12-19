---
layout: skill
title: Using Memory and Previous Answers
skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-memory-and-previous-answers
objective: Reuse a calculator’s previous exact result or a stored memory value in further calculations, choosing the appropriate register and avoiding unnecessary re-entry and premature rounding.
hero:
  left: (5/6) × 18
  right: '15'
  caption: Use the exact previous answer rather than a rounded display
video_id: ''
video_title: Using previous answers and calculator memory
video_plan:
- Retrieve accurate expression entry. Evaluate 48 × 7, then use the previous-answer function to divide the result by 12 without retyping it.
- Explain that Ans is the last successfully evaluated answer and is overwritten by the next successful calculation; clearing an expression does not necessarily clear previous answers.
- 'Demonstrate exact value retention: calculate 5/6, display an approximate decimal, then use Ans × 18 to obtain exactly 15.'
- Introduce a named memory register. Store an exact result in M, perform an unrelated calculation, then recall M; compare the different values held by Ans and M.
- Use the same stored value in two separate calculations. Ask pupils to predict when to use Ans and when to recall memory, and to explain why typing a rounded display can change an answer.
examples:
- heading: Continue a calculation using Ans
  prompt: Calculate 48 × 7, then divide the result by 12 using the previous-answer function.
  steps:
  - 'Enter 48 × 7 and evaluate: the result is 336. The previous-answer register now holds 336.'
  - Clear the expression if necessary without clearing Ans. Enter Ans ÷ 12.
  - 'Evaluate: 336 ÷ 12 = 28. Ans now holds 28.'
  answer: '28'
  note: Ans refers to the latest successfully evaluated result. Each new successful calculation replaces that result.
- heading: Reuse an exact result from a decimal display
  prompt: Calculate 5 ÷ 6, switch to decimal display, then multiply the previous answer by 18.
  steps:
  - Evaluate 5 ÷ 6. Its exact value is 5/6.
  - Switch to decimal display. It may show approximately 0.833333333333.
  - Enter Ans × 18 without retyping the decimal. The exact value 5/6 is used.
  - (5/6) × 18 = 15.
  answer: '15'
  note: Typing 0.83 × 18 instead would give 14.94. Switching the display does not round the exact retained answer in this practice calculator.
- heading: Store a result for later use
  prompt: Calculate 37.5 × 2.4 and store it in memory. Then calculate 15 × 3. Find the stored value minus the previous answer.
  steps:
  - Evaluate 37.5 × 2.4 = 90. Store the displayed result in memory M.
  - Clear the expression and evaluate 15 × 3 = 45. Ans now holds 45, while M still holds 90.
  - Enter M − Ans. Calculate 90 − 45 = 45.
  answer: '45'
  note: A stored memory value is separate from Ans. In this practice calculator, it remains unchanged until you store another value or clear memory.
- heading: Reuse one stored value more than once
  prompt: Store 7/12 in memory. Use it to calculate the products of 7/12 with 24 and with 60.
  steps:
  - Evaluate 7 ÷ 12, then store the exact result in M.
  - 'Enter M × 24 and evaluate: the result is 14. Ans now holds 14, but M still holds 7/12.'
  - 'Clear the expression, then enter M × 60 and evaluate: the result is 35.'
  answer: 14 and 35
  note: Recall M for both calculations because they use the same original quantity. Using Ans × 60 after calculating 14 would instead multiply 14 by 60.
diagnostic:
- prompt: You evaluate 6 × 8 = 48, then evaluate 10 + 3 = 13. What does Ans contain now?
  options:
  - text: '48'
    correct: false
    feedback: 48 was the previous answer before the second calculation.
  - text: '13'
    correct: true
    feedback: Correct. Ans contains the most recent successfully evaluated result.
  - text: '61'
    correct: false
    feedback: Ans is replaced, not added to the previous answer.
  - text: '0'
    correct: false
    feedback: A successful evaluation updates Ans with its result.
- prompt: You store 32 in memory M, then evaluate 7 × 5 = 35. What does M contain?
  options:
  - text: '35'
    correct: false
    feedback: The latest answer is 35, but a separate stored memory value is not automatically replaced.
  - text: '67'
    correct: false
    feedback: Memory M has not been added to the answer.
  - text: '32'
    correct: true
    feedback: Correct. M remains 32 until a new value is deliberately stored or memory is cleared.
  - text: '0'
    correct: false
    feedback: A new calculation does not clear memory in this practice calculator.
- prompt: You calculate 1 ÷ 3, and display the result as a decimal approximation. Which method gives the exact value of that result multiplied by 9?
  options:
  - text: Enter Ans × 9
    correct: true
    feedback: Correct. Ans retains the exact previous result 1/3, so the new result is 3.
  - text: Retype 0.33 × 9
    correct: false
    feedback: 0.33 is rounded; multiplying it by 9 gives 2.97.
  - text: Retype 0.333 × 9
    correct: false
    feedback: A finite decimal of recurring thirds is still rounded.
  - text: Store 0.33 and multiply memory by 9
    correct: false
    feedback: Storing a rounded value cannot restore the omitted precision.
practice:
- heading: Use the previous answer in a chain
  items:
  - prompt: Enter 36 × 8 and evaluate. Then use Ans ÷ 6. What is the final result?
    answer_type: decimal
    answer: '48'
    solution: |-
      36 × 8 = 288.
      Ans ÷ 6 = 288 ÷ 6 = 48.
    misconceptions:
    - answer: '288'
      feedback: 288 is the first result. Use Ans in the next calculation and divide by 6.
  - prompt: Evaluate (28 + 14) ÷ 3. Then use Ans^2. What is the final result?
    answer_type: decimal
    answer: '196'
    solution: |-
      (28 + 14) ÷ 3 = 14.
      Ans^2 = 14² = 196.
    misconceptions:
    - answer: '14'
      feedback: You have only completed the first calculation.
    - answer: '28'
      feedback: Squaring multiplies 14 by itself, not by 2.
  - prompt: Evaluate 5.6 × 7.5. Then use Ans − 9.4. What is the final result?
    answer_type: decimal
    answer: '32.6'
    solution: |-
      5.6 × 7.5 = 42.
      Ans − 9.4 = 42 − 9.4 = 32.6.
    misconceptions:
    - answer: '42'
      feedback: 42 is the previous result; the requested final answer is after subtracting 9.4.
  - prompt: Evaluate 20 − 7 × 3. Then use Ans × (−6). What is the final result?
    answer_type: decimal
    answer: '6'
    solution: |-
      20 − 7 × 3 = 20 − 21 = −1.
      Ans × (−6) = (−1) × (−6) = 6.
    misconceptions:
    - answer: '-6'
      feedback: The previous answer is −1. Multiplying two negatives gives a positive result.
    - answer: '-1'
      feedback: The first result is −1; now multiply by −6.
- heading: Retain exact answers
  items:
  - prompt: Evaluate 1 ÷ 3. Switch the display to decimal, then enter Ans × 15. What is the exact final result?
    answer_type: decimal
    answer: '5'
    solution: |-
      Ans retains 1/3 even when the decimal display is approximate.
      (1/3) × 15 = 5.
    misconceptions:
    - answer: '4.95'
      feedback: This is 0.33 × 15. Retyping a rounded decimal changes the calculation.
  - prompt: Evaluate 7 ÷ 12. Use Ans × 24 without retyping the displayed decimal. What is the exact result?
    answer_type: decimal
    answer: '14'
    solution: |-
      Ans = 7/12.
      (7/12) × 24 = 14.
    misconceptions:
    - answer: '13.92'
      feedback: This is the result of multiplying 0.58 by 24. Use the exact previous value instead.
  - prompt: Calculate 2 ÷ 7, then Ans × 7. Compare this with re-entering the rounded decimal 0.29 and multiplying by 7. Give both results.
    answer_type: multi_part
    parts:
    - label: Using the exact previous answer
      answer_type: decimal
      answer: '2'
    - label: Using 0.29 × 7
      answer_type: decimal
      answer: '2.03'
    solution: |-
      Exact previous result = 2/7.
      (2/7) × 7 = 2 exactly.
      0.29 × 7 = 2.03. The rounded input gives a different result.
  - prompt: Evaluate 11 ÷ 8, then enter Ans + 1/8. Switch to fraction form and record the exact fraction in simplest form.
    answer_type: fraction
    answer: 3/2
    required_form: simplest_form
    input_hint: Use / to enter a fraction in simplest form.
    solution: |-
      Ans = 11/8.
      11/8 + 1/8 = 12/8 = 3/2.
      The fraction result is exact; a decimal of 1.5 is also exact, but a fraction is requested.
- heading: Store, recall and compare results
  items:
  - prompt: Evaluate 12 × 7.5 and store the result in M. Then evaluate 30 ÷ 5. Calculate M ÷ Ans. What is the result?
    answer_type: decimal
    answer: '15'
    solution: |-
      M = 12 × 7.5 = 90.
      Ans = 30 ÷ 5 = 6.
      M ÷ Ans = 90 ÷ 6 = 15.
    misconceptions:
    - answer: '1'
      feedback: M and Ans are different registers. M is still 90, whereas Ans is 6.
  - prompt: Evaluate 3 ÷ 8 and store the result in M. Calculate M × 40. Then clear the expression and calculate M × 96. Give both results.
    answer_type: multi_part
    parts:
    - label: M × 40
      answer_type: decimal
      answer: '15'
    - label: M × 96
      answer_type: decimal
      answer: '36'
    solution: |-
      M contains 3/8 throughout.
      (3/8) × 40 = 15.
      (3/8) × 96 = 36. The first calculation changes Ans but does not overwrite M.
  - prompt: Evaluate 5 ÷ 7 and store it in M. Then evaluate 2 × 8. You now need the original fraction multiplied by 14. Select the correct entry and give the result.
    answer_type: multi_part
    parts:
    - label: Correct next entry
      answer_type: choice
      answer: M × 14
      choices:
      - Ans × 14
      - M × 14
      - M + 14
    - label: Result
      answer_type: decimal
      answer: '10'
    solution: M = 5/7, whereas Ans = 16 after the unrelated calculation. Use M × 14 = (5/7) × 14 = 10.
  - prompt: Store 45 in M. Evaluate 12 and store that result in M, replacing the previous stored value. Then evaluate 7 + 2 and clear only the expression. What are the contents of M and Ans?
    answer_type: multi_part
    parts:
    - label: M
      answer_type: decimal
      answer: '12'
    - label: Ans
      answer_type: decimal
      answer: '9'
    solution: |-
      The later store operation replaces M = 45 with M = 12.
      The last successful calculation is 7 + 2 = 9, so Ans = 9.
      Clearing only the expression does not clear either register in this practice calculator.
challenge:
  prompt: A 7 m roll of ribbon is cut into 18 equal pieces. Store the exact length of one piece, 7 ÷ 18 metres, in M. Use the stored value to calculate the combined lengths of 12 pieces and of the remaining 6 pieces. Then compare the total with the result of rounding each piece to 0.39 m before multiplying by 18.
  answer_type: multi_part
  parts:
  - label: Length of 12 pieces as a simplified fraction of a metre
    answer_type: fraction
    answer: 14/3
    required_form: simplest_form
    input_hint: Use / for a fraction in simplest form.
  - label: Length of 6 pieces as a simplified fraction of a metre
    answer_type: fraction
    answer: 7/3
    required_form: simplest_form
    input_hint: Use / for a fraction in simplest form.
  - label: Exact total length of the 18 pieces
    answer_type: decimal
    answer: '7'
    unit: m
  - label: Total using 0.39 m per piece
    answer_type: decimal
    answer: '7.02'
    unit: m
  - label: Why recall M for the second group of pieces?
    answer_type: choice
    answer: M still holds the exact length of one piece, but Ans has changed.
    choices:
    - M still holds the exact length of one piece, but Ans has changed.
    - Ans always holds the very first result.
    - Memory values automatically round to two decimal places.
    - Clearing the expression replaces M with zero.
  solution: |-
    Store M = 7/18 metres, the exact length of one piece.
    M × 12 = (7/18) × 12 = 14/3 m. Ans now holds 14/3, but M still holds 7/18.
    M × 6 = (7/18) × 6 = 7/3 m.
    Exact total: 14/3 + 7/3 = 21/3 = 7 m, matching the original roll.
    Using the rounded length instead: 0.39 × 18 = 7.02 m. This is 0.02 m too long. Recall M to preserve the original exact length; round only when a final answer requires it.
related:
- kind: Prerequisite
  title: Entering Calculations Correctly
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--entering-calculations-correctly
  description: Accurately enter each expression and evaluate it.
- kind: Related skill
  title: Fractions and Exact Calculator Outputs
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--fractions-and-exact-calculator-outputs
  description: Distinguish exact retained values from rounded decimal displays.
- kind: Related skill
  title: Using Brackets Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-brackets-powers-and-roots
  description: Preserve grouping when using a previous answer or stored value in a larger expression.
- kind: Next skill
  title: Interpreting Calculator Displays
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--interpreting-calculator-displays
  description: Understand how calculator outputs are presented and which form to record.
---

<style>
.ec-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ec-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.7rem;margin:.75rem 0}
.ec-info{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.ec-info strong{display:block;color:#23445e}
.ec-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.ec-eq{font-size:1.16rem;font-weight:750;color:#075d55;line-height:1.8}
.ec-flow{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:.7rem 0}
.ec-stage{background:#dceeea;border-radius:7px;padding:10px;color:#075d55;font-weight:750;text-align:center;min-width:95px}
.ec-arrow{font-weight:750;color:#526877;font-size:.9rem}
.ec-table{width:100%;max-width:570px;border-collapse:collapse;margin:.6rem 0;font-variant-numeric:tabular-nums;font-size:clamp(.82rem,2.2vw,.98rem)}
.ec-table th,.ec-table td{padding:9px 8px;text-align:left;border-bottom:1px solid #d9e4e8}
.ec-table th{background:#e4eeef;color:#23445e}
.ec-table td:nth-child(2),.ec-table td:nth-child(3){text-align:center;font-weight:700}
.ec-calculator{max-width:540px;margin:1rem auto;border:1px solid #d0e0e5;background:#eef3f4;border-radius:14px;padding:14px;box-sizing:border-box}
.ec-calculator label{display:block;font-size:.84rem;font-weight:750;color:#526877;margin:0 0 5px}
.ec-calculator input{font:inherit;font-variant-numeric:tabular-nums;width:100%;box-sizing:border-box;padding:12px 10px;border:1px solid #9bb2bd;border-radius:7px;background:white;color:#23445e;outline-offset:2px}
.ec-registers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:0 0 11px}
.ec-reg{border:1px solid #c4d7db;border-radius:8px;padding:7px 9px;background:#f7fafb;min-width:0}
.ec-reg span{display:block;color:#526877;font-size:.77rem;font-weight:750}
.ec-reg output{display:block;margin-top:4px;font-size:1.07rem;color:#075d55;font-weight:750;overflow-wrap:anywhere}
.ec-display{display:flex;justify-content:space-between;gap:8px;align-items:baseline;padding:11px 4px;color:#23445e}
.ec-display output{font-size:1.35rem;line-height:1.4;font-weight:750;color:#075d55;text-align:right;overflow-wrap:anywhere;max-width:72%}
.ec-mode-row{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px}
.ec-toggle,.ec-reset{padding:8px 10px;border:1px solid #8fb9b0;border-radius:7px;background:white;color:#075d55;font-weight:750;font-size:.85rem;cursor:pointer}
.ec-toggle:hover,.ec-reset:hover,.ec-memkey:hover{background:#dceeea}
.ec-mode{font-size:.85rem;color:#526877;font-weight:650}
.ec-memory-keys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0 0 9px}
.ec-memkey{padding:9px 3px;min-height:42px;border:1px solid #a7c6bc;background:#dceeea;border-radius:7px;color:#075d55;font-size:.84rem;font-weight:750;cursor:pointer}
.ec-keypad{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.ec-key{padding:10px 3px;border:1px solid #b8ccd3;border-radius:8px;background:#fff;color:#23445e;font-size:1.05rem;font-weight:750;cursor:pointer;min-height:44px}
.ec-key:hover{background:#dfebed}
.ec-key:focus-visible,.ec-memkey:focus-visible,.ec-toggle:focus-visible,.ec-reset:focus-visible{outline:3px solid #278a83;outline-offset:1px}
.ec-key.ec-op,.ec-key.ec-function{background:#dce9ec}
.ec-key.ec-special{background:#e2efea;color:#075d55;border-color:#a7c6bc}
.ec-key.ec-equals{background:#087c73;color:white;border-color:#087c73}
.ec-status{min-height:1.35rem;font-size:.82rem;color:#526877;margin:.4rem 0 0}
</style>
<div class="knowledge-text">
<h3>What is Ans?</h3>
<p>Many scientific calculators have an Ans or previous-answer function. It uses the result of the most recent successfully evaluated calculation. You can use it in a new expression without retyping the result.</p>
<div class="ec-model">
<div class="ec-flow"><div class="ec-stage">48 × 7<br>= 336</div><div class="ec-arrow">Ans holds 336 →</div><div class="ec-stage">Ans ÷ 12<br>= 28</div><div class="ec-arrow">Ans now holds 28</div></div>
<p class="ec-note">Each successful new calculation replaces Ans. A display change or a failed calculation does not replace it in this practice calculator.</p>
</div>
<h3>What is stored memory?</h3>
<p>Memory allows you to deliberately store a value for later calculations. Physical calculator layouts and keys vary: some have store and recall functions for named variables, some have separate memory functions. This practice calculator uses one named register, M.</p>
<div class="ec-model">
<table class="ec-table" aria-label="Comparison of previous answer and independent memory register after a sequence of calculations">
<thead><tr><th scope="col">Action</th><th scope="col">Ans</th><th scope="col">M</th></tr></thead>
<tbody><tr><td>Evaluate 37.5 × 2.4</td><td>90</td><td>Empty</td></tr><tr><td>Store the result in M</td><td>90</td><td>90</td></tr><tr><td>Evaluate 15 × 3</td><td>45</td><td>90</td></tr><tr><td>Evaluate M − Ans</td><td>45</td><td>90</td></tr><tr><td>Clear M</td><td>45</td><td>Empty</td></tr></tbody>
</table>
<p class="ec-note">Ans is updated automatically after each successful evaluation. M changes only if you explicitly store a result or clear it.</p>
</div>
<h3>Practise using Ans and memory</h3>
<p>Use the calculator below or your own scientific calculator. In this model, select Ans to insert the latest result, Store M to store the current exact result, Recall M to insert the stored value, and Clear M to empty memory. C clears only the expression; Reset all clears both registers as well. Enter a complete new expression before evaluating; if you press equals again on an unchanged expression containing Ans, it will use the newly updated Ans.</p>
<div class="ec-calculator" id="ec-practice-calculator">
<div class="ec-registers"><div class="ec-reg"><span>Ans · latest exact result</span><output id="ec-ans" aria-live="polite">Empty</output></div><div class="ec-reg"><span>M · stored exact value</span><output id="ec-memory" aria-live="polite">Empty</output></div></div>
<label for="ec-entry">Expression</label>
<input id="ec-entry" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="e.g. 5/6, then Ans × 18" inputmode="text">
<div class="ec-display"><span>Result</span><output id="ec-result" for="ec-entry" aria-live="polite">—</output></div>
<div class="ec-mode-row"><span class="ec-mode" id="ec-mode">Exact fraction / whole number</span><button type="button" class="ec-toggle" data-ec-key="toggle" aria-label="Switch between exact fraction and decimal display">Fraction ↔ Decimal</button><button type="button" class="ec-reset" data-ec-key="reset" aria-label="Reset calculation, Ans and memory">Reset all</button></div>
<div class="ec-memory-keys" role="group" aria-label="Previous answer and memory controls"><button type="button" class="ec-memkey" data-ec-key="Ans" aria-label="Insert previous answer">Ans</button><button type="button" class="ec-memkey" data-ec-key="store" aria-label="Store the current exact result in memory M">Store M</button><button type="button" class="ec-memkey" data-ec-key="M" aria-label="Insert the stored value M">Recall M</button><button type="button" class="ec-memkey" data-ec-key="mc" aria-label="Clear memory M without clearing Ans">Clear M</button></div>
<div class="ec-keypad" role="group" aria-label="Practice calculator keypad"><button type="button" class="ec-key ec-function" data-ec-key="clear" aria-label="Clear expression only">C</button><button type="button" class="ec-key ec-function" data-ec-key="delete" aria-label="Delete last character or selection">DEL</button><button type="button" class="ec-key ec-op" data-ec-key="(" aria-label="Open bracket">(</button><button type="button" class="ec-key ec-op" data-ec-key=")" aria-label="Close bracket">)</button><button type="button" class="ec-key ec-special" data-ec-key="/" aria-label="Fraction bar or division">a/b</button><button type="button" class="ec-key " data-ec-key="7" aria-label="7">7</button><button type="button" class="ec-key " data-ec-key="8" aria-label="8">8</button><button type="button" class="ec-key " data-ec-key="9" aria-label="9">9</button><button type="button" class="ec-key ec-op" data-ec-key="÷" aria-label="Divide">÷</button><button type="button" class="ec-key ec-special" data-ec-key="√(" aria-label="Square root; opens a bracket">√</button><button type="button" class="ec-key " data-ec-key="4" aria-label="4">4</button><button type="button" class="ec-key " data-ec-key="5" aria-label="5">5</button><button type="button" class="ec-key " data-ec-key="6" aria-label="6">6</button><button type="button" class="ec-key ec-op" data-ec-key="×" aria-label="Multiply">×</button><button type="button" class="ec-key ec-special" data-ec-key="^2" aria-label="Square">x²</button><button type="button" class="ec-key " data-ec-key="1" aria-label="1">1</button><button type="button" class="ec-key " data-ec-key="2" aria-label="2">2</button><button type="button" class="ec-key " data-ec-key="3" aria-label="3">3</button><button type="button" class="ec-key ec-op" data-ec-key="−" aria-label="Minus or negative sign">−</button><button type="button" class="ec-key ec-special" data-ec-key="^" aria-label="General power">xʸ</button><button type="button" class="ec-key " data-ec-key="0" aria-label="0">0</button><button type="button" class="ec-key " data-ec-key="." aria-label="Decimal point">.</button><button type="button" class="ec-key ec-op" data-ec-key="+" aria-label="Add">+</button><button type="button" class="ec-key ec-equals" data-ec-key="=" aria-label="Evaluate calculation">=</button><button type="button" class="ec-key ec-special" data-ec-key="∛(" aria-label="Cube root; opens a bracket">∛</button></div>
<p id="ec-status" class="ec-status" role="status" aria-live="polite"></p>
<noscript><p class="ec-note">The practice calculator requires JavaScript. Use a separate scientific calculator instead.</p></noscript>
</div>
<p class="ec-note">This practice calculator retains exact rational values in both registers, supports the four operations, brackets, integer powers and rational roots, and displays decimals to at most 12 decimal places. It is a simplified model, not a simulation of a particular manufacturer's keys.</p>
<h3>Avoid premature rounding</h3>
<div class="ec-model"><div class="ec-card-grid">
<div class="ec-info"><strong>Reuse Ans exactly</strong><div class="ec-eq">5 ÷ 6 = 5/6</div><div class="ec-eq">Ans × 18 = 15</div><p class="ec-note">The complete exact value is used, even if the decimal display is rounded.</p></div>
<div class="ec-info"><strong>Retype a rounded display</strong><div class="ec-eq">5/6 ≈ 0.83</div><div class="ec-eq">0.83 × 18 = 14.94</div><p class="ec-note">Retyping only the rounded digits changes the value used in the next calculation.</p></div>
</div></div>
<h3>Decide which register to use</h3>
<div class="ec-card-grid">
<div class="ec-info"><strong>Use Ans for a chain</strong><p class="ec-note">When the next operation must use the immediately preceding result, use Ans.</p></div>
<div class="ec-info"><strong>Use memory for a reusable quantity</strong><p class="ec-note">When several later calculations need the same original value, store it once and recall it each time.</p></div>
</div>
<div class="warning"><strong>Common mistake:</strong> using Ans when a calculation actually requires an earlier stored value. Ans is overwritten after every successful evaluation. Check the expression and the register contents before evaluating.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall accurate calculator entry and exact fraction and decimal representations. Complete each stated calculation before reusing its result, and reset or store a fresh value at the start of each independent practice question.</p></div>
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
function calculate(source,registers={}){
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
  if(s.slice(i,i+3).toLowerCase()==='ans'){
   i+=3;if(!registers.ans)throw Error('Ans is empty: evaluate a calculation first.');
   return registers.ans;
  }
  if(s[i]==='M'||s[i]==='m'){
   i++;if(!registers.memory)throw Error('Memory M is empty: store a value first.');
   return registers.memory;
  }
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
 const input=panel.querySelector('#ec-entry'),result=panel.querySelector('#ec-result'),status=panel.querySelector('#ec-status'),modeLabel=panel.querySelector('#ec-mode'),ansLabel=panel.querySelector('#ec-ans'),memLabel=panel.querySelector('#ec-memory');
 if(!input||!result||!status||!modeLabel||!ansLabel||!memLabel)return;
 panel.dataset.ready='true';
 let mode='fraction',value=null,ans=null,memory=null;
 const pretty=x=>fractionText(x).replace(/-/g,'−');
 const registers=()=>{ansLabel.textContent=ans===null?'Empty':pretty(ans);memLabel.textContent=memory===null?'Empty':pretty(memory);};
 const clearResult=()=>{value=null;result.textContent='—';status.textContent='';input.removeAttribute('aria-invalid');};
 const render=()=>{
  registers();modeLabel.textContent=mode==='fraction'?'Exact fraction / whole number':'Decimal';
  if(value===null){result.textContent='—';return;}
  if(mode==='fraction'){result.textContent=pretty(value);status.textContent='Exact result. Ans holds this value.';}
  else{const resultData=decimalText(value);result.textContent=(resultData.exact?'':'≈ ')+resultData.text.replace(/-/g,'−');status.textContent=resultData.exact?'Exact terminating decimal. Ans is stored exactly.':'Approximate decimal, rounded to at most 12 decimal places. Ans is stored exactly.';}
 };
 const run=()=>{try{const next=calculate(input.value,{ans,memory});value=next;ans=next;input.removeAttribute('aria-invalid');render();}catch(e){value=null;result.textContent='—';status.textContent=e.message;input.setAttribute('aria-invalid','true');registers();}};
 function press(k){
  if(k==='='){run();return;}
  if(k==='toggle'){mode=mode==='fraction'?'decimal':'fraction';render();return;}
  if(k==='store'){
   if(value===null){status.textContent='Evaluate an expression before storing its result.';return;}
   memory=value;registers();status.textContent='Exact result stored in M.';return;
  }
  if(k==='mc'){memory=null;registers();status.textContent='Memory M cleared. Ans is unchanged.';return;}
  if(k==='reset'){ans=null;memory=null;input.value='';clearResult();registers();status.textContent='Calculator and both registers reset.';input.focus();return;}
  if(k==='Ans'&&ans===null){status.textContent='Ans is empty: evaluate a calculation first.';return;}
  if(k==='M'&&memory===null){status.textContent='Memory M is empty: store a value first.';return;}
  clearResult();
  if(k==='clear'){input.value='';input.focus();status.textContent='Entry cleared. Ans and M are unchanged.';return;}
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
