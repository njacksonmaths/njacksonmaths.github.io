---
layout: skill
title: Using Brackets Powers and Roots
skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-brackets-powers-and-roots
objective: Enter grouped expressions, powers and square or cube roots correctly on a scientific-style calculator, checking that each operation applies to the intended quantity.
hero:
  left: (6 + 2)²
  right: '64'
  caption: Group the base before entering the exponent
video_id: ''
video_title: Entering brackets, powers and roots on a calculator
video_plan:
- Retrieve the operation priorities. Compare 48 ÷ (10 − 4) with 48 ÷ 10 − 4 to explain why brackets must be entered accurately.
- Demonstrate entering a complete bracket group and a power, comparing (6 + 2)² and 6 + 2². Explain square shortcuts and the general power key.
- Enter a square root with a grouped quantity under the root. On a calculator with a two-dimensional display, check the extent of the radical bar and move out of the template before entering outside operations.
- Compare (−3)² and −3², explaining why a negative base must be grouped if the entire negative quantity is squared.
- Model a combined expression with a cube root, power and brackets. Pause for pupils to identify which of several calculator entries preserves the intended calculation.
examples:
- heading: Use brackets to group a divisor
  prompt: Calculate 48 ÷ (10 − 4).
  steps:
  - Clear the display.
  - Enter 48, divide, opening bracket, 10, subtract, 4, closing bracket.
  - Check that the displayed expression is 48 ÷ (10 − 4). Press equals.
  - The bracket has value 6, and 48 ÷ 6 = 8.
  answer: '8'
  note: Omitting the brackets changes the calculation to 48 ÷ 10 − 4, which gives 0.8.
- heading: Enter a power of a whole bracket
  prompt: Calculate (6 + 2)² + 3.
  steps:
  - Enter (6 + 2), including both brackets.
  - Use the square key, or the general power key followed by 2.
  - Enter + 3 outside the power. In a template-based display, move out of the exponent before entering + 3.
  - 'Check: (6 + 2)² + 3 = 8² + 3 = 64 + 3 = 67.'
  answer: '67'
  note: Without brackets, 6 + 2² + 3 describes a different calculation.
- heading: Check what lies under the root
  prompt: Calculate √(81 + 63).
  steps:
  - Select the square-root key. In this practice calculator it opens √(.
  - Enter 81 + 63 inside the brackets, then close the bracket.
  - On a calculator using a radical template, make sure the entire sum is under the radical bar.
  - 'Press equals: √(81 + 63) = √144 = 12.'
  answer: '12'
  note: If 63 is outside the radical, the result becomes √81 + 63 = 72 instead.
- heading: Combine roots, powers and grouped operations
  prompt: Calculate ∛(125) + 2³ × (9 − 6).
  steps:
  - Enter ∛(125), close the root group, then enter addition.
  - Enter 2³ using the cube or general power key and move outside the exponent if required.
  - Enter multiplication followed by (9 − 6). Check the complete display before evaluating.
  - ∛125 = 5, 2³ = 8 and (9 − 6) = 3. So 5 + 8 × 3 = 29.
  answer: '29'
  note: Calculator layouts vary. The cube root may be available through a shifted function or a general root template; check the notation on your calculator.
diagnostic:
- prompt: Which displayed entry correctly represents 60 ÷ the quantity 7 + 3?
  options:
  - text: 60 ÷ 7 + 3
    correct: false
    feedback: The addition is outside the division. The entire sum must be grouped.
  - text: 60 ÷ (7 + 3)
    correct: true
    feedback: Correct. Brackets group 7 + 3 as the entire divisor.
  - text: (60 ÷ 7) + 3
    correct: false
    feedback: This explicitly divides by 7 before adding 3.
  - text: 60 × (7 + 3)
    correct: false
    feedback: This uses multiplication instead of division.
- prompt: Which entry squares the entire negative number −4?
  options:
  - text: −4²
    correct: false
    feedback: This is interpreted as the negative of 4² under the usual operation priorities.
  - text: −(4²)
    correct: false
    feedback: This explicitly takes the negative of the square.
  - text: (−4)²
    correct: true
    feedback: Correct. The brackets group −4 as the base, and the square is positive 16.
  - text: (−4) × 2
    correct: false
    feedback: Squaring means multiplying the base by itself, not by 2.
- prompt: Which entry calculates the square root of the entire sum 16 + 9?
  options:
  - text: √(16 + 9)
    correct: true
    feedback: Correct. Both numbers are within the root group, so the result is 5.
  - text: √(16) + 9
    correct: false
    feedback: The second number is outside the root group.
  - text: √(16) + √(9)
    correct: false
    feedback: This adds the two separate roots instead of taking the root of their sum.
  - text: (16 + 9)²
    correct: false
    feedback: This squares the sum rather than taking its square root.
practice:
- heading: Select the correct calculator entry
  items:
  - prompt: Which entry matches 54 divided by the sum of 8 and 1?
    answer_type: choice
    answer: 54 ÷ (8 + 1)
    choices:
    - 54 ÷ 8 + 1
    - 54 × (8 + 1)
    - 54 ÷ (8 + 1)
    - 54 ÷ (8 − 1)
    solution: 'The entire sum is the divisor: 54 ÷ (8 + 1) = 54 ÷ 9 = 6.'
    misconceptions:
    - answer: 54 ÷ 8 + 1
      feedback: Without brackets, only 8 is the divisor.
    - answer: 54 × (8 + 1)
      feedback: The intended operation is division.
    - answer: 54 ÷ (8 − 1)
      feedback: The grouped operation is addition, not subtraction.
  - prompt: Which entry squares the sum of 4 and 3?
    answer_type: choice
    answer: (4 + 3)^2
    choices:
    - (4 + 3)^2
    - 4 + 3^2
    - (4 + 3) × 2
    - 4^2 + 3^2
    solution: 'Group the sum first, then enter the exponent: (4 + 3)^2 = 7² = 49.'
    misconceptions:
    - answer: 4 + 3^2
      feedback: Only 3 is squared in that entry.
    - answer: (4 + 3) × 2
      feedback: Multiplying by 2 is not the same as squaring.
    - answer: 4^2 + 3^2
      feedback: Squaring both numbers separately is not the same as squaring their sum.
  - prompt: Which entry takes the square root of 64 + 17?
    answer_type: choice
    answer: √(64 + 17)
    choices:
    - √(64) + 17
    - √(64) + √(17)
    - (64 + 17)^2
    - √(64 + 17)
    solution: The whole sum must be under the root. √(64 + 17) = √81 = 9.
    misconceptions:
    - answer: √(64) + 17
      feedback: The 17 is outside the root group.
    - answer: √(64) + √(17)
      feedback: This takes two separate roots, not the root of the sum.
    - answer: (64 + 17)^2
      feedback: This uses a power rather than a square root.
  - prompt: Which entry squares the negative number −5?
    answer_type: choice
    answer: (−5)^2
    choices:
    - −5^2
    - (−5)^2
    - −(5^2)
    - (−5) × 2
    solution: Bracket the negative base. (−5)^2 = (−5) × (−5) = 25.
    misconceptions:
    - answer: −5^2
      feedback: This is the negative of 5 squared, rather than the square of the negative base.
    - answer: −(5^2)
      feedback: This explicitly gives −25.
    - answer: (−5) × 2
      feedback: Multiplying by 2 is not squaring.
- heading: Evaluate grouped, powered and rooted expressions
  items:
  - prompt: Enter 135 ÷ (12 − 3) on a calculator and record the result.
    answer_type: decimal
    answer: '15'
    solution: |-
      Enter the full expression with brackets.
      135 ÷ (12 − 3) = 135 ÷ 9 = 15.
    misconceptions:
    - answer: '8.25'
      feedback: This is the value of 135 ÷ 12 − 3. Group the entire divisor with brackets.
  - prompt: Enter (7.5 − 2.5)^3 on a calculator and record the result.
    answer_type: decimal
    answer: '125'
    solution: |-
      The bracket value is 5.
      5³ = 5 × 5 × 5 = 125.
    misconceptions:
    - answer: '15'
      feedback: A cube multiplies three copies of the base; it does not multiply the base by 3.
  - prompt: Enter √(121 − 21) on a calculator and record the result.
    answer_type: decimal
    answer: '10'
    solution: |-
      Keep the difference inside the root group.
      √(121 − 21) = √100 = 10.
    misconceptions:
    - answer: '-10'
      feedback: This is √121 − 21. The 21 must be under the radical as part of the grouped quantity.
  - prompt: Enter ∛(216) + 4 on a calculator and record the result.
    answer_type: decimal
    answer: '10'
    solution: |-
      The cube root applies only to 216.
      ∛216 = 6, then add 4: 6 + 4 = 10.
    misconceptions:
    - answer: '6'
      feedback: The cube root is correct, but the outside addition of 4 must still be done.
- heading: Mixed expressions and error correction
  items:
  - prompt: Enter 2 × (3 + 4)^2 − √(81) on a calculator and record the result.
    answer_type: decimal
    answer: '89'
    solution: |-
      (3 + 4)^2 = 49 and √81 = 9.
      2 × 49 − 9 = 98 − 9 = 89.
    misconceptions:
    - answer: '29'
      feedback: Check the bracketed base. The power applies to the sum 3 + 4, not just 4.
  - prompt: Enter (−4)^2 + 2 × ∛(27) on a calculator and record the result.
    answer_type: decimal
    answer: '22'
    solution: |-
      (−4)^2 = 16 and ∛27 = 3.
      16 + 2 × 3 = 16 + 6 = 22.
    misconceptions:
    - answer: '-10'
      feedback: The base −4 must be bracketed before squaring, so its square is +16, not −16.
  - prompt: Enter √(144 ÷ 4) + 2^4 on a calculator and record the result.
    answer_type: decimal
    answer: '22'
    solution: |-
      Group 144 ÷ 4 under the square root: √36 = 6.
      2^4 = 16, then 6 + 16 = 22.
    misconceptions:
    - answer: '19'
      feedback: This comes from √144 ÷ 4 + 16 = 3 + 16. The division belongs under the radical.
  - prompt: The intended calculation is √(36 + 64) × 3. A pupil enters √(36) + 64 × 3. Select the correct entry and give its value.
    answer_type: multi_part
    parts:
    - label: Corrected entry
      answer_type: choice
      answer: √(36 + 64) × 3
      choices:
      - √(36) + 64 × 3
      - √(36 + 64) × 3
      - √(36 + 64 × 3)
      - (36 + 64)^2 × 3
    - label: Correct result
      answer_type: decimal
      answer: '30'
    solution: |-
      Both 36 and 64 must be under the root. Enter √(36 + 64) × 3.
      √100 × 3 = 10 × 3 = 30.
challenge:
  prompt: The intended calculation is (−4)^2 + √(25 + 11) × 3. Pupil A obtains 2 and Pupil B obtains 54. Neither answer is correct. Select which incorrect entry produced each answer, then choose the correctly grouped entry and find its result.
  answer_type: multi_part
  parts:
  - label: Entry that produced 2
    answer_type: choice
    answer: −4^2 + √(25 + 11) × 3
    choices:
    - (−4)^2 + √(25) + 11 × 3
    - −4^2 + √(25 + 11) × 3
    - (−4)^2 + √(25 + 11) × 3
  - label: Entry that produced 54
    answer_type: choice
    answer: (−4)^2 + √(25) + 11 × 3
    choices:
    - −4^2 + √(25 + 11) × 3
    - (−4)^2 + √(25 + 11) × 3
    - (−4)^2 + √(25) + 11 × 3
  - label: Correct entry
    answer_type: choice
    answer: (−4)^2 + √(25 + 11) × 3
    choices:
    - (−4)^2 + √(25 + 11) × 3
    - −4^2 + √(25 + 11) × 3
    - (−4)^2 + √(25) + 11 × 3
  - label: Correct result
    answer_type: decimal
    answer: '34'
  solution: |-
    Pupil A omitted the brackets around the negative base: −4² + √(25 + 11) × 3 = −16 + 6 × 3 = 2.
    Pupil B ended the root too early: (−4)² + √25 + 11 × 3 = 16 + 5 + 33 = 54.
    The correct entry keeps −4 grouped as the base, and 25 + 11 grouped under the radical.
    (−4)² + √(25 + 11) × 3 = 16 + 6 × 3 = 34.
related:
- kind: Prerequisite
  title: Entering Calculations Correctly
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--entering-calculations-correctly
  description: Enter digits, signs and operation keys accurately.
- kind: Prerequisite
  title: Expressions with Brackets
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-brackets
  description: Evaluate grouped and nested expressions in the correct order.
- kind: Prerequisite
  title: Expressions with Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-powers-and-roots
  description: Understand powers, roots and their priority in expressions.
- kind: Next skill
  title: Fractions and Exact Calculator Outputs
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--fractions-and-exact-calculator-outputs
  description: Read exact fractions and switch between equivalent output forms.
- kind: Related skill
  title: Using Memory and Previous Answers
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-memory-and-previous-answers
  description: Reuse stored values and the previous result accurately.
- kind: Related skill
  title: Interpreting Calculator Displays
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--interpreting-calculator-displays
  description: Interpret calculator notation and choose a suitable recording form.
---

<style>
.ec-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ec-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.7rem;margin:.75rem 0}
.ec-info{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.ec-info strong{display:block;color:#23445e}
.ec-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.ec-screen-example{background:#e4eeef;border:1px solid #c4d7db;border-radius:9px;padding:12px 14px;font-variant-numeric:tabular-nums;max-width:100%;overflow-wrap:anywhere}
.ec-expression{font-size:1.16rem;font-weight:750;color:#23445e;line-height:1.7}
.ec-eq{font-size:1.08rem;font-weight:750;color:#075d55;line-height:1.7}
.ec-result-example{font-size:1.35rem;font-weight:750;color:#075d55;text-align:right;margin-top:8px}
.ec-highlight{color:#075d55;border-bottom:2px solid #087c73;background:#dceeea;border-radius:4px;padding:1px 3px}
.ec-rootbar{border-top:2px solid currentColor;padding:0 2px;white-space:nowrap}
.ec-keypad-demo{display:flex;flex-wrap:wrap;gap:5px;margin:.7rem 0}
.ec-mini-key{display:inline-flex;min-width:28px;height:29px;padding:0 6px;align-items:center;justify-content:center;border:1px solid #9aafbc;background:white;border-radius:5px;font-size:.94rem;font-weight:750;color:#23445e}
.ec-calculator{max-width:500px;margin:1rem auto;border:1px solid #d0e0e5;background:#eef3f4;border-radius:14px;padding:14px;box-sizing:border-box}
.ec-calculator label{display:block;font-size:.84rem;font-weight:750;color:#526877;margin:0 0 5px}
.ec-calculator input{font:inherit;font-variant-numeric:tabular-nums;width:100%;box-sizing:border-box;padding:12px 10px;border:1px solid #9bb2bd;border-radius:7px;background:white;color:#23445e;outline-offset:2px}
.ec-display{display:flex;justify-content:space-between;gap:8px;align-items:baseline;padding:11px 4px;color:#23445e}
.ec-display output{font-size:1.35rem;line-height:1.4;font-weight:750;color:#075d55;text-align:right;overflow-wrap:anywhere;max-width:72%}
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
<h3>Brackets preserve a group</h3>
<p>Enter opening and closing brackets around the entire quantity you want the calculator to evaluate first. A calculator with expression entry follows the operation priorities; it cannot know that you intended a group if you leave out the brackets.</p>
<div class="ec-model">
<div class="ec-card-grid">
<div class="ec-info"><strong>Grouped divisor</strong><div class="ec-screen-example"><div class="ec-expression">48 ÷ <span class="ec-highlight">(10 − 4)</span></div><div class="ec-result-example">8</div></div></div>
<div class="ec-info"><strong>Ungrouped calculation</strong><div class="ec-screen-example"><div class="ec-expression">48 ÷ 10 − 4</div><div class="ec-result-example">0.8</div></div></div>
</div>
<p class="ec-note">The brackets make the whole difference, 10 − 4, the divisor.</p>
</div>
<h3>Enter powers: identify the base and exponent</h3>
<p>A square key applies a power of 2 to the base; a cube key applies a power of 3. A general power key lets you choose the exponent. This practice calculator displays these using the linear symbol ^, so 5^2 means 5².</p>
<div class="ec-model">
<div class="ec-card-grid">
<div class="ec-info"><strong>Power of a group</strong><div class="ec-expression"><span class="ec-highlight">(6 + 2)</span>^2</div><div class="ec-eq">8² = 64</div><p class="ec-note">Both numbers are inside the base group.</p></div>
<div class="ec-info"><strong>Power of a single number</strong><div class="ec-expression">6 + 2^2</div><div class="ec-eq">6 + 4 = 10</div><p class="ec-note">Only 2 is the base of the power.</p></div>
<div class="ec-info"><strong>Negative base</strong><div class="ec-expression"><span class="ec-highlight">(−3)</span>^2 = 9</div><div class="ec-expression">−3^2 = −9</div><p class="ec-note">Use brackets when you intend to square the entire negative number. Without them, the power is evaluated before the leading negative sign.</p></div>
</div>
</div>
<h3>Check the extent of a root</h3>
<p>On many scientific calculators, the radical bar shows which terms are under the root. On a linear display, use brackets to define the same group. For the on-page calculator, the root keys open a bracket; finish entering the quantity and close the bracket.</p>
<div class="ec-model">
<div class="ec-card-grid">
<div class="ec-info" role="img" aria-label="Square root of the entire sum, nine plus sixteen. The radical bar covers both terms, so the result is five."><strong>Root of the whole sum</strong><div class="ec-expression">√<span class="ec-rootbar">9 + 16</span></div><div class="ec-note">Linear entry: √(9 + 16)</div><div class="ec-result-example">5</div></div>
<div class="ec-info" role="img" aria-label="Square root of nine, plus sixteen outside the radical bar, giving nineteen."><strong>Root of only the first number</strong><div class="ec-expression">√<span class="ec-rootbar">9</span> + 16</div><div class="ec-note">Linear entry: √(9) + 16</div><div class="ec-result-example">19</div></div>
</div>
<p class="ec-note">A cube root uses a different function: ∛(27) = 3. The index on the radical determines which root you are taking.</p>
</div>
<h3>Practise with a scientific-style calculator</h3>
<p>Use your own calculator or this practice keypad. Enter an opening and closing bracket around a grouped expression. The x² and x³ keys insert ^2 and ^3; xʸ inserts ^. The √ and ∛ keys open a root group. Enter its contents and close the bracket with ). Type directly in the expression field if preferred; use explicit multiplication signs rather than implicit multiplication.</p>
<div class="ec-calculator" id="ec-practice-calculator">
<label for="ec-entry">Expression</label>
<input id="ec-entry" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="e.g. (6 + 2)^2" inputmode="text">
<div class="ec-display"><span>Result</span><output id="ec-result" for="ec-entry" aria-live="polite">—</output></div>
<div class="ec-keypad" role="group" aria-label="Scientific-style practice calculator keypad"><button type="button" class="ec-key ec-function" data-ec-key="clear" aria-label="Clear calculation">C</button><button type="button" class="ec-key ec-function" data-ec-key="delete" aria-label="Delete last character or selection">DEL</button><button type="button" class="ec-key ec-op" data-ec-key="(" aria-label="Open bracket">(</button><button type="button" class="ec-key ec-op" data-ec-key=")" aria-label="Close bracket">)</button><button type="button" class="ec-key ec-special" data-ec-key="√(" aria-label="Square root; opens a bracket">√</button><button type="button" class="ec-key " data-ec-key="7" aria-label="7">7</button><button type="button" class="ec-key " data-ec-key="8" aria-label="8">8</button><button type="button" class="ec-key " data-ec-key="9" aria-label="9">9</button><button type="button" class="ec-key ec-op" data-ec-key="÷" aria-label="Divide">÷</button><button type="button" class="ec-key ec-special" data-ec-key="∛(" aria-label="Cube root; opens a bracket">∛</button><button type="button" class="ec-key " data-ec-key="4" aria-label="4">4</button><button type="button" class="ec-key " data-ec-key="5" aria-label="5">5</button><button type="button" class="ec-key " data-ec-key="6" aria-label="6">6</button><button type="button" class="ec-key ec-op" data-ec-key="×" aria-label="Multiply">×</button><button type="button" class="ec-key ec-special" data-ec-key="^2" aria-label="Square">x²</button><button type="button" class="ec-key " data-ec-key="1" aria-label="1">1</button><button type="button" class="ec-key " data-ec-key="2" aria-label="2">2</button><button type="button" class="ec-key " data-ec-key="3" aria-label="3">3</button><button type="button" class="ec-key ec-op" data-ec-key="−" aria-label="Minus or negative sign">−</button><button type="button" class="ec-key ec-special" data-ec-key="^3" aria-label="Cube">x³</button><button type="button" class="ec-key " data-ec-key="0" aria-label="0">0</button><button type="button" class="ec-key " data-ec-key="." aria-label="Decimal point">.</button><button type="button" class="ec-key ec-op" data-ec-key="+" aria-label="Add">+</button><button type="button" class="ec-key ec-equals" data-ec-key="=" aria-label="Evaluate calculation">=</button><button type="button" class="ec-key ec-special" data-ec-key="^" aria-label="General power">xʸ</button></div>
<p id="ec-status" class="ec-status" role="status" aria-live="polite"></p>
<noscript><p class="ec-note">The practice calculator requires JavaScript. You can use a separate calculator instead.</p></noscript>
</div>
<p class="ec-note">The practice calculator supports the four operations, brackets, powers and real square and cube roots, and displays up to 12 significant digits. It uses linear entry, not a physical calculator's template layout. Exact fraction output and memory functions are covered in later skills.</p>
<div class="tip"><strong>Move out of the group before continuing.</strong> On a template-based calculator, use the navigation key to leave an exponent or root when you have entered its contents. On this page, close the root group or use brackets for a multi-term exponent. Read the expression again before evaluating.</div>
<div class="warning"><strong>Common mistake:</strong> closing a bracket too early, or placing an outside operation inside a root or power. This changes the mathematical expression, even if all number keys were entered correctly.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall bracket grouping, squares, cubes and exact roots. Use the operation priorities to predict the structure of the calculation, then check the calculator display before pressing equals.</p></div>
</div>
<script>
(function(){
'use strict';
function calculate(source){
 const raw=String(source).trim();
 if(/[\d.]\s+[\d.]/.test(raw))throw Error('Check the spacing inside a number.');
 const s=raw.replace(/\s+/g,'').replace(/[−–—]/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/sqrt/gi,'√').replace(/cbrt/gi,'∛');
 if(!s)throw Error('Enter a calculation first.');
 if(s.length>100)throw Error('Use a shorter calculation.');
 let i=0;
 function checked(v){if(!Number.isFinite(v))throw Error('This calculation has no real finite result.');return v;}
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
   const v=grouped();
   if(op==='√'&&v<0)throw Error('The square root of a negative number is not real.');
   return checked(op==='√'?Math.sqrt(v):Math.cbrt(v));
  }
  const m=s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
  if(!m)throw Error('Check the numbers, brackets and operation signs.');
  i+=m[0].length;return checked(Number(m[0]));
 }
 function power(){
  const base=atom();
  if(s[i]!=='^')return base;
  i++;const exponent=unary();
  if(base===0&&exponent===0)throw Error('Zero to the power zero is not supported in this practice calculator.');
  return checked(Math.pow(base,exponent));
 }
 function unary(){
  if(s[i]==='-'||s[i]==='+'){const op=s[i++],v=unary();return op==='-'?-v:v;}
  return power();
 }
 function product(){
  let v=unary();
  while(s[i]==='*'||s[i]==='/'){
   const op=s[i++],b=unary();
   if(op==='/'&&b===0)throw Error('You cannot divide by zero.');
   v=checked(op==='*'?v*b:v/b);
  }
  return v;
 }
 function expression(){
  let v=product();
  while(s[i]==='+'||s[i]==='-'){
   const op=s[i++],b=product();v=checked(op==='+'?v+b:v-b);
  }
  return v;
 }
 const v=expression();
 if(i!==s.length)throw Error('Check unmatched brackets, missing multiplication signs or unsupported symbols.');
 const rounded=Number(v.toPrecision(12));
 return Object.is(rounded,-0)?0:rounded;
}
if(typeof module==='object'&&module.exports)module.exports=calculate;
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('ec-practice-calculator');
 if(!panel||panel.dataset.ready==='true')return;
 const input=panel.querySelector('#ec-entry'), result=panel.querySelector('#ec-result'),status=panel.querySelector('#ec-status');
 if(!input||!result||!status)return;
 panel.dataset.ready='true';
 const clearResult=()=>{result.textContent='—';status.textContent='';input.removeAttribute('aria-invalid');};
 const run=()=>{try{const value=calculate(input.value);result.textContent=String(value).replace(/-/g,'−');status.textContent='Calculation evaluated.';input.removeAttribute('aria-invalid');}catch(e){result.textContent='—';status.textContent=e.message;input.setAttribute('aria-invalid','true');}};
 function press(k){
  if(k==='='){run();return;}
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
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
