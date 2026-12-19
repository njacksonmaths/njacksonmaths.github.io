---
layout: skill
title: Entering Calculations Correctly
skill_id: skill-number--number-sense-and-calculation--calculator-skills--entering-calculations-correctly
objective: Enter arithmetic expressions accurately on a calculator, preserving digits, decimal points, signs, operation symbols and their order, then check and record the result.
hero:
  left: 38.6 × 7.4
  right: '285.64'
  caption: Check the expression on the display before pressing equals
video_id: ''
video_title: Entering and checking calculator calculations
video_plan:
- Introduce a generic scientific-style calculator display. Identify the digits, decimal point, four operation keys, delete, clear and evaluate key. Explain that layouts vary by model.
- Model entering 38.6 × 7.4 one key at a time, checking every digit and decimal point before pressing equals.
- Compare 96 ÷ 8 × 3 with 96 ÷ 8 + 3. Enter the full expression in its original order and explain how the calculator applies operation priorities.
- Model a longer expression, 82.5 − 4 × 6.3, and show how to locate and correct a mistyped digit or operator.
- Demonstrate entering an initial negative value using the appropriate negative sign key. Estimate an answer roughly to detect a misplaced decimal or wrong operation.
examples:
- heading: Copy digits and decimal points accurately
  prompt: Use a calculator to work out 38.6 × 7.4.
  steps:
  - Clear any previous expression.
  - Enter 3, 8, decimal point, 6, multiply, 7, decimal point, 4.
  - Before evaluating, check that the input display reads 38.6 × 7.4.
  - 'Press equals. The result is 285.64. A rough check: 40 × 7 = 280, which is close.'
  answer: '285.64'
  note: A misplaced decimal point changes the magnitude of a number. Compare the displayed expression with the original before evaluating.
- heading: Preserve the operation signs and order
  prompt: Calculate 96 ÷ 8 × 3 using a calculator.
  steps:
  - Read the entire expression from left to right.
  - Enter 9, 6, divide, 8, multiply, 3. Do not swap the operations or regroup the numbers.
  - 'Check the display: 96 ÷ 8 × 3.'
  - Press equals. Division and multiplication have equal priority, so 96 ÷ 8 = 12, then 12 × 3 = 36.
  answer: '36'
  note: On a calculator with expression entry, enter the whole expression before evaluating it.
- heading: Let the calculator apply operation priorities
  prompt: Calculate 82.5 − 4 × 6.3.
  steps:
  - 'Enter the complete expression exactly as written: 82.5 − 4 × 6.3.'
  - Check especially the subtraction and multiplication signs.
  - 'Press equals. Multiplication has priority: 4 × 6.3 = 25.2, then 82.5 − 25.2 = 57.3.'
  - A rough check is 80 − 4 × 6 = 56, close to the result.
  answer: '57.3'
  note: Do not evaluate 82.5 − 4 first and then multiply the result by 6.3; this would alter the intended calculation.
- heading: Enter signed numbers correctly
  prompt: Calculate −28 + 46.5.
  steps:
  - Clear the previous expression.
  - Enter a negative sign and 28. Then enter addition, 46, decimal point, 5.
  - Confirm the display shows −28 + 46.5.
  - Press equals. The result is 18.5.
  answer: '18.5'
  note: Some physical calculators have a separate negative-sign key, often shown as (−). Use it for a negative starting number if your model requires it. The on-page practice calculator uses the minus sign for both roles.
diagnostic:
- prompt: Which display correctly matches the intended calculation 6.5 × 18 + 2?
  options:
  - text: 65 × 18 + 2
    correct: false
    feedback: The decimal point in 6.5 is missing.
  - text: 6.5 × 18 + 2
    correct: true
    feedback: Correct. Every digit, operation and decimal point matches.
  - text: 6.5 × 18 × 2
    correct: false
    feedback: The final addition has been replaced by multiplication.
  - text: 6.5 + 18 × 2
    correct: false
    feedback: The first multiplication has been replaced by addition.
- prompt: Which expression should be entered to evaluate 90 − 6 × 7?
  options:
  - text: 90 − 6 + 7
    correct: false
    feedback: This changes multiplication to addition.
  - text: 84 × 7
    correct: false
    feedback: This incorrectly subtracts 6 from 90 first.
  - text: 90 − 6 × 7
    correct: true
    feedback: Correct. Enter the entire expression as written and let the calculator apply operation priorities.
  - text: 90 × 7 − 6
    correct: false
    feedback: This changes the order and grouping of the operations.
- prompt: You intend to enter −24 + 19. Which display correctly preserves the negative starting value?
  options:
  - text: −24 + 19
    correct: true
    feedback: Correct. The first number is negative and the second is added.
  - text: 24 + 19
    correct: false
    feedback: The negative sign on the first number is missing.
  - text: 24 − 19
    correct: false
    feedback: This changes which number is negative.
  - text: −24 − 19
    correct: false
    feedback: The addition sign has been replaced with subtraction.
practice:
- heading: Check the expression before evaluating
  items:
  - prompt: Which display matches 54.2 × 3.6?
    answer_type: choice
    answer: 54.2 × 3.6
    choices:
    - 54.2 × 36
    - 54.2 ÷ 3.6
    - 54.2 × 3.6
    - 542 × 3.6
    solution: All digits and decimal points must match. Both original decimal points are present, and the operation is multiplication.
    misconceptions:
    - answer: 54.2 × 36
      feedback: The second decimal point is missing.
    - answer: 54.2 ÷ 3.6
      feedback: The division key has been used instead of multiplication.
    - answer: 542 × 3.6
      feedback: The first decimal point is missing.
  - prompt: Which display matches 42.06 ÷ 12?
    answer_type: choice
    answer: 42.06 ÷ 12
    choices:
    - 42.06 ÷ 12
    - 42.6 ÷ 12
    - 42.06 × 12
    - 42.06 ÷ 1.2
    solution: The zero in the tenths place of 42.06 must be retained; the divisor is 12.
    misconceptions:
    - answer: 42.6 ÷ 12
      feedback: 42.6 is different from 42.06. Keep the zero after the decimal point.
    - answer: 42.06 × 12
      feedback: The original operation is division, not multiplication.
    - answer: 42.06 ÷ 1.2
      feedback: The divisor is 12, not 1.2.
  - prompt: Which display correctly matches 82 − 7 × 6?
    answer_type: choice
    answer: 82 − 7 × 6
    choices:
    - 75 × 6
    - 82 − 7 + 6
    - 82 × 7 − 6
    - 82 − 7 × 6
    solution: Enter the full expression unchanged. The calculator evaluates 7 × 6 before the subtraction.
    misconceptions:
    - answer: 75 × 6
      feedback: This subtracts before multiplying, changing the expression.
    - answer: 82 − 7 + 6
      feedback: The multiplication sign is missing.
    - answer: 82 × 7 − 6
      feedback: This does not preserve the order of the operations.
  - prompt: Which display matches −18 + 30.5?
    answer_type: choice
    answer: −18 + 30.5
    choices:
    - 18 + 30.5
    - −18 + 30.5
    - −18 − 30.5
    - −18 + 305
    solution: Enter the initial negative sign, the addition sign and the decimal point in 30.5.
    misconceptions:
    - answer: 18 + 30.5
      feedback: The negative sign of −18 is missing.
    - answer: −18 − 30.5
      feedback: The original second operation is addition.
    - answer: −18 + 305
      feedback: The decimal point in 30.5 is missing.
- heading: Enter and evaluate decimal calculations
  items:
  - prompt: Enter 427.5 + 68.94 on a calculator and record the result.
    answer_type: decimal
    answer: '496.44'
    solution: |-
      Check the input: 427.5 + 68.94.
      The result is 496.44.
    misconceptions:
    - answer: '4964.4'
      feedback: Your answer is about ten times too large. Check the decimal points in the original expression.
  - prompt: Enter 806.4 ÷ 12 on a calculator and record the result.
    answer_type: decimal
    answer: '67.2'
    solution: |-
      Check the input: 806.4 ÷ 12.
      The result is 67.2. Check: 67.2 × 12 = 806.4.
    misconceptions:
    - answer: '672'
      feedback: Check the decimal point in 806.4. A quotient of 672 is ten times too large.
  - prompt: Enter 48.7 × 6.8 on a calculator and record the result.
    answer_type: decimal
    answer: '331.16'
    solution: |-
      Check the input: 48.7 × 6.8.
      The result is 331.16. Estimate 50 × 7 = 350 to check the size of the answer.
    misconceptions:
    - answer: '3311.6'
      feedback: The answer is ten times too large. Check both decimal points.
  - prompt: Enter 90.1 − 47.86 on a calculator and record the result.
    answer_type: decimal
    answer: '42.24'
    solution: |-
      Check the input: 90.1 − 47.86.
      The result is 42.24.
    misconceptions:
    - answer: −42.24
      feedback: Check which number appears first in the original subtraction.
    - answer: '137.96'
      feedback: Your result is the sum. Use the subtraction key.
- heading: Enter longer and signed calculations
  items:
  - prompt: Enter 72 − 6 × 8.5 on a calculator and record the result.
    answer_type: decimal
    answer: '21'
    solution: |-
      Check the input: 72 − 6 × 8.5.
      6 × 8.5 = 51, then 72 − 51 = 21.
    misconceptions:
    - answer: '561'
      feedback: You appear to have evaluated 72 − 6 first and then multiplied by 8.5. Enter the full expression before pressing equals.
  - prompt: Enter 96 ÷ 4 × 2.5 on a calculator and record the result.
    answer_type: decimal
    answer: '60'
    solution: |-
      Check the input: 96 ÷ 4 × 2.5.
      96 ÷ 4 = 24, then 24 × 2.5 = 60.
    misconceptions:
    - answer: '9.6'
      feedback: This is 96 divided by the product 4 × 2.5. Multiplication and division have equal priority; follow the original chain from left to right.
  - prompt: Enter −45.6 + 13.8 × 3 on a calculator and record the result.
    answer_type: decimal
    answer: '-4.2'
    solution: |-
      Check the negative sign and both decimal points: −45.6 + 13.8 × 3.
      13.8 × 3 = 41.4, then −45.6 + 41.4 = −4.2.
    misconceptions:
    - answer: '87'
      feedback: Check the negative sign before 45.6.
    - answer: '-95.4'
      feedback: You may have added before multiplying. Enter the entire expression unchanged.
  - prompt: The intended calculation is 156 ÷ 2.5 + 7.5, but a pupil’s calculator shows 156 ÷ 2.5 − 7.5. Select the corrected expression and give its answer.
    answer_type: multi_part
    parts:
    - label: Corrected expression
      answer_type: choice
      answer: 156 ÷ 2.5 + 7.5
      choices:
      - 156 ÷ 25 + 7.5
      - 156 ÷ 2.5 + 7.5
      - 156 ÷ 2.5 − 7.5
      - 156 × 2.5 + 7.5
    - label: Correct result
      answer_type: decimal
      answer: '69.9'
    solution: |-
      The pupil has entered subtraction instead of addition. Correct the expression to 156 ÷ 2.5 + 7.5.
      156 ÷ 2.5 = 62.4.
      62.4 + 7.5 = 69.9.
challenge:
  prompt: The intended calculation is 285.6 ÷ 4 × 1.5 − 8.4. Pupil A obtains 64.5 and Pupil B obtains 1062.6. Neither result is correct. Use the displayed expressions below to identify the mistakes, find the correct answer and choose a sensible approximate check.
  answer_type: multi_part
  parts:
  - label: Mistyped expression producing 64.5
    answer_type: choice
    answer: 285.6 ÷ 4 + 1.5 − 8.4
    choices:
    - 2856 ÷ 4 × 1.5 − 8.4
    - 285.6 ÷ 4 × 1.5 − 8.4
    - 285.6 ÷ 4 + 1.5 − 8.4
    - 285.6 ÷ 4 × 1.5 + 8.4
  - label: Mistyped expression producing 1062.6
    answer_type: choice
    answer: 2856 ÷ 4 × 1.5 − 8.4
    choices:
    - 285.6 ÷ 4 + 1.5 − 8.4
    - 2856 ÷ 4 × 1.5 − 8.4
    - 285.6 ÷ 4 × 1.5 − 8.4
    - 285.6 ÷ 4 × 1.5 + 8.4
  - label: Correct result
    answer_type: decimal
    answer: '98.7'
  - label: Reasonable approximate check
    answer_type: choice
    answer: About 100
    choices:
    - About 10
    - About 100
    - About 1000
    - About 10000
  solution: |-
    Pupil A entered addition instead of multiplication: 285.6 ÷ 4 + 1.5 − 8.4 = 64.5.
    Pupil B omitted the first decimal point: 2856 ÷ 4 × 1.5 − 8.4 = 1062.6.
    Correct expression: 285.6 ÷ 4 × 1.5 − 8.4 = 71.4 × 1.5 − 8.4 = 107.1 − 8.4 = 98.7.
    Approximate check: 280 ÷ 4 × 1.5 − 10 = 95, so an answer about 100 is sensible. An estimate checks the rough size, but it does not replace checking the entered expression.
related:
- kind: Prerequisite
  title: Priority of Operations
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--priority-of-operations
  description: Understand how a scientific-style expression-entry calculator orders multiplication, division, addition and subtraction.
- kind: Next skill
  title: Using Brackets Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-brackets-powers-and-roots
  description: Enter grouped expressions, indices and roots accurately.
- kind: Related skill
  title: Fractions and Exact Calculator Outputs
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--fractions-and-exact-calculator-outputs
  description: Interpret exact fractional calculator outputs and choose appropriate forms.
- kind: Related skill
  title: Using Memory and Previous Answers
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-memory-and-previous-answers
  description: Reuse answers and stored values without introducing rounding errors.
- kind: Related skill
  title: Interpreting Calculator Displays
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--interpreting-calculator-displays
  description: Interpret notation and decide how to record calculator answers.
---

<style>
.ec-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.ec-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:.7rem;margin:.75rem 0}
.ec-info{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.ec-info strong{display:block;color:#23445e}
.ec-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.ec-screen-example{background:#e4eeef;border:1px solid #c4d7db;border-radius:9px;padding:12px 14px;font-variant-numeric:tabular-nums;max-width:100%;overflow-wrap:anywhere}
.ec-expression{font-size:1.15rem;font-weight:750;color:#23445e}
.ec-result-example{font-size:1.4rem;font-weight:750;color:#075d55;text-align:right;margin-top:8px}
.ec-keypad-demo{display:flex;flex-wrap:wrap;gap:5px;margin:.8rem 0}
.ec-mini-key{display:inline-flex;min-width:28px;height:29px;padding:0 6px;align-items:center;justify-content:center;border:1px solid #9aafbc;background:white;border-radius:5px;font-size:.94rem;font-weight:750;color:#23445e}
.ec-calculator{max-width:460px;margin:1rem auto;border:1px solid #d0e0e5;background:#eef3f4;border-radius:14px;padding:14px;box-sizing:border-box}
.ec-calculator label{display:block;font-size:.84rem;font-weight:750;color:#526877;margin:0 0 5px}
.ec-calculator input{font:inherit;font-variant-numeric:tabular-nums;width:100%;box-sizing:border-box;padding:12px 10px;border:1px solid #9bb2bd;border-radius:7px;background:white;color:#23445e;outline-offset:2px}
.ec-display{display:flex;justify-content:space-between;gap:8px;align-items:baseline;padding:11px 4px;color:#23445e}
.ec-display output{font-size:1.35rem;line-height:1.4;font-weight:750;color:#075d55;text-align:right;overflow-wrap:anywhere;max-width:72%}
.ec-keypad{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.ec-key{padding:10px 4px;border:1px solid #b8ccd3;border-radius:8px;background:#fff;color:#23445e;font-size:1.1rem;font-weight:750;cursor:pointer;min-height:44px}
.ec-key:hover{background:#dfebed}
.ec-key:focus-visible{outline:3px solid #278a83;outline-offset:1px}
.ec-key.ec-op,.ec-key.ec-function{background:#dce9ec}
.ec-key.ec-equals{grid-row:span 2;background:#087c73;color:white;border-color:#087c73}
.ec-key.ec-wide{grid-column:span 2}
.ec-status{min-height:1.35rem;font-size:.82rem;color:#526877;margin:.4rem 0 0}
.ec-incorrect{color:#805021;text-decoration:underline;text-decoration-color:#b56b29;text-underline-offset:3px;font-weight:750}
.ec-correct{color:#075d55;font-weight:750}
</style>
<div class="knowledge-text">
<h3>Preserve the original calculation</h3>
<p>Most scientific calculators allow you to enter an entire expression before evaluating it. Key labels and layouts vary, so check how your model enters a negative number and how it deletes or clears input. The examples here use scientific-style expression entry, not an immediate-execution calculator.</p>
<div class="ec-card-grid">
<div class="ec-info"><strong>1. Enter the expression</strong><p class="ec-note">Copy each digit, decimal point, sign and operation symbol in order.</p></div>
<div class="ec-info"><strong>2. Read the display</strong><p class="ec-note">Compare the displayed expression with the original. Correct mistakes before evaluating.</p></div>
<div class="ec-info"><strong>3. Evaluate and check</strong><p class="ec-note">Press the evaluate key and record the result. Check that its sign and approximate size are sensible.</p></div>
</div>
<div class="ec-model">
<p><strong>Example input: 38.6 × 7.4</strong></p>
<div class="ec-keypad-demo" aria-label="Input keys in order: 3, 8, decimal point, 6, multiply, 7, decimal point, 4, equals." role="img"><span class="ec-mini-key">3</span><span class="ec-mini-key">8</span><span class="ec-mini-key">.</span><span class="ec-mini-key">6</span><span class="ec-mini-key">×</span><span class="ec-mini-key">7</span><span class="ec-mini-key">.</span><span class="ec-mini-key">4</span><span class="ec-mini-key">=</span></div>
<div class="ec-screen-example"><div class="ec-expression">38.6 × 7.4</div><div class="ec-result-example">285.64</div></div>
<p class="ec-note">The expression above the answer is identical to the intended calculation. A rough estimate of 40 × 7 = 280 supports the result.</p>
</div>
<h3>Practise with a calculator</h3>
<p>Use your own scientific calculator or the practice keypad below. This model evaluates the four operations and accepts decimal numbers and negative signs. It uses the same minus key for subtraction and negative numbers. Type directly in the expression field or use the buttons. Press DEL to correct an entry and C to start again.</p>
<div class="ec-calculator" id="ec-practice-calculator">
<label for="ec-entry">Expression</label>
<input id="ec-entry" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="e.g. 38.6 × 7.4" inputmode="text">
<div class="ec-display"><span>Result</span><output id="ec-result" for="ec-entry" aria-live="polite">—</output></div>
<div class="ec-keypad" role="group" aria-label="Practice calculator keypad"><button type="button" class="ec-key ec-function" data-ec-key="clear" aria-label="Clear calculation">C</button><button type="button" class="ec-key ec-function" data-ec-key="delete" aria-label="Delete last character or selection">DEL</button><button type="button" class="ec-key ec-op" data-ec-key="÷" aria-label="Divide">÷</button><button type="button" class="ec-key ec-op" data-ec-key="×" aria-label="Multiply">×</button><button type="button" class="ec-key " data-ec-key="7" aria-label="7">7</button><button type="button" class="ec-key " data-ec-key="8" aria-label="8">8</button><button type="button" class="ec-key " data-ec-key="9" aria-label="9">9</button><button type="button" class="ec-key ec-op" data-ec-key="−" aria-label="Minus or negative sign">−</button><button type="button" class="ec-key " data-ec-key="4" aria-label="4">4</button><button type="button" class="ec-key " data-ec-key="5" aria-label="5">5</button><button type="button" class="ec-key " data-ec-key="6" aria-label="6">6</button><button type="button" class="ec-key ec-op" data-ec-key="+" aria-label="Add">+</button><button type="button" class="ec-key " data-ec-key="1" aria-label="1">1</button><button type="button" class="ec-key " data-ec-key="2" aria-label="2">2</button><button type="button" class="ec-key " data-ec-key="3" aria-label="3">3</button><button type="button" class="ec-key ec-equals" data-ec-key="=" aria-label="Evaluate calculation">=</button><button type="button" class="ec-key ec-wide" data-ec-key="0" aria-label="0">0</button><button type="button" class="ec-key " data-ec-key="." aria-label="Decimal point">.</button></div>
<p id="ec-status" class="ec-status" role="status" aria-live="polite"></p>
<noscript><p class="ec-note">The practice calculator requires JavaScript. You can use a separate calculator instead.</p></noscript>
</div>
<p class="ec-note">This simplified practice calculator follows operation priorities and displays up to 12 significant digits. Brackets, powers, roots, fractions and memory functions are introduced in later skills.</p>
<h3>Check common entry mistakes</h3>
<div class="ec-card-grid">
<div class="ec-info"><strong>Decimal point</strong><div class="ec-expression"><span class="ec-incorrect">386</span> × 7.4</div><p class="ec-note">Correct: <span class="ec-correct">38.6 × 7.4</span>. A missed decimal point changes the magnitude.</p></div>
<div class="ec-info"><strong>Operation sign</strong><div class="ec-expression">82.5 − 4 <span class="ec-incorrect">+</span> 6.3</div><p class="ec-note">Correct: <span class="ec-correct">82.5 − 4 × 6.3</span>. Check every operation.</p></div>
<div class="ec-info"><strong>Negative sign</strong><div class="ec-expression"><span class="ec-incorrect">28</span> + 46.5</div><p class="ec-note">Correct: <span class="ec-correct">−28 + 46.5</span>. Check the sign of the starting number.</p></div>
</div>
<div class="tip"><strong>Do not change the order of operations.</strong> Enter 90 − 6 × 7 as one full expression. The calculator performs the multiplication first, giving 90 − 42 = 48. Pressing equals after 90 − 6 and then multiplying by 7 would give the wrong calculation.</div>
<div class="warning"><strong>Check the expression, not just the answer.</strong> A plausible-looking answer can still come from a mistyped number or operator. Estimation is a useful check for obvious mistakes but does not guarantee accuracy.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall that multiplication and division have equal priority and are completed before addition and subtraction. In the independent practice, use a calculator and record the displayed result rather than only estimating it.</p></div>
</div>
<script>
(function(){
'use strict';
function calculate(source){
 const raw=String(source).trim();
 if(/[\d.]\s+[\d.]/.test(raw))throw Error('Check the spacing inside a number.');
 const s=raw.replace(/\s+/g,'').replace(/[−–—]/g,'-').replace(/×/g,'*').replace(/÷/g,'/');
 if(!s)throw Error('Enter a calculation first.');
 if(s.length>100)throw Error('Use a shorter calculation.');
 let i=0;
 function checked(v){if(!Number.isFinite(v))throw Error('This result is outside the calculator’s range.');return v;}
 function number(){
  let sign=1;
  if(s[i]==='-'||s[i]==='+'){if(s[i]==='-')sign=-1;i++;}
  const m=s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);
  if(!m)throw Error('Check the numbers and operation signs.');
  i+=m[0].length;
  return checked(sign*Number(m[0]));
 }
 function product(){
  let v=number();
  while(s[i]==='*'||s[i]==='/'){
   const op=s[i++],b=number();
   if(op==='/'&&b===0)throw Error('You cannot divide by zero.');
   v=checked(op==='*'?v*b:v/b);
  }
  return v;
 }
 let v=product();
 while(s[i]==='+'||s[i]==='-'){
  const op=s[i++],b=product();v=checked(op==='+'?v+b:v-b);
 }
 if(i!==s.length)throw Error('Use digits, decimal points and the four operation signs only.');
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
  const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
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
