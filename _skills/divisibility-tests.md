---
layout: skill
title: Divisibility Tests
skill_id: skill-number--properties-of-number--factors-and-multiples--divisibility-tests
objective: Use divisibility rules to identify whether whole numbers divide exactly by a specified divisor without performing full division.
hero:
  left: 4 + 3 + 2 + 6
  right: '15'
  caption: 15 is divisible by 3, so 4326 is too
video_id: ''
video_title: Using divisibility tests without long division
video_plan:
- 'Recall what it means for a number to be divisible by another number: the quotient is an integer, with no remainder.'
- Teach the last-digit tests for divisibility by 2, 5 and 10; demonstrate with a multi-digit number.
- Use digit sums to test divisibility by 3 and 9 and contrast a number divisible by 3 but not 9.
- Test the final two digits for 4 and final three digits for 8; connect divisibility by 6 to passing both the tests for 2 and 3.
- Use multiple rules to solve missing-digit problems. As an extension, introduce the alternating digit-sum rule for 11.
examples:
- heading: Use the final digit
  prompt: Is 3720 divisible by 2, 5 and 10?
  steps:
  - The last digit is 0.
  - 0 is even, so the number is divisible by 2.
  - It ends in 0, so it is divisible by both 5 and 10.
  answer: 'Yes: divisible by 2, 5 and 10.'
  note: Only the final digit matters for these three tests.
- heading: Use the sum of the digits
  prompt: Is 5346 divisible by 3 and by 9?
  steps:
  - 'Add the digits: 5 + 3 + 4 + 6 = 18.'
  - 18 is a multiple of 3 (3 × 6).
  - 18 is also a multiple of 9 (9 × 2).
  answer: 'Yes: divisible by 3 and 9.'
  note: A number divisible by 9 is always divisible by 3, but not every multiple of 3 is a multiple of 9.
- heading: Use the final two or three digits
  prompt: Is 6124 divisible by 4? Is it divisible by 8?
  steps:
  - 'For divisibility by 4, use the last two digits: 24.'
  - 24 = 4 × 6, so 6124 is divisible by 4.
  - 'For divisibility by 8, use the last three digits: 124.'
  - 124 is between 120 and 128, consecutive multiples of 8, so the test fails.
  answer: Divisible by 4, but not by 8.
  note: Do not use just the final two digits for the test for 8.
- heading: Combine two tests
  prompt: Which of 4326 and 4323 is divisible by 6?
  steps:
  - 4326 ends in 6 and its digit sum is 15. It passes the tests for both 2 and 3.
  - 4323 ends in 3 and its digit sum is 12. It passes the test for 3 but not the test for 2.
  - Divisibility by 6 requires BOTH tests to pass.
  answer: 4326 only
  note: A number must be even and have a digit sum divisible by 3 to be divisible by 6.
diagnostic:
- prompt: Which number is divisible by 4?
  options:
  - text: '218'
    correct: false
    feedback: 18 is not divisible by 4.
  - text: '316'
    correct: true
    feedback: Correct. The last two digits are 16, and 16 = 4 × 4.
  - text: '522'
    correct: false
    feedback: 22 is even, but it is not a multiple of 4.
  - text: '634'
    correct: false
    feedback: 34 is not divisible by 4.
- prompt: A number has digit sum 15. Which statement must be true?
  options:
  - text: It is divisible by 9.
    correct: false
    feedback: 15 is not a multiple of 9.
  - text: It is divisible by 5.
    correct: false
    feedback: The test for 5 uses the final digit, not the digit sum.
  - text: It is divisible by 3.
    correct: true
    feedback: Correct. 15 = 3 × 5.
  - text: It is divisible by 6.
    correct: false
    feedback: It must also be even to be divisible by 6.
- prompt: Which rule tests divisibility by 8?
  options:
  - text: Check whether the last three digits form a multiple of 8.
    correct: true
    feedback: Correct. 1000 is divisible by 8, so all earlier place-value contributions are divisible by 8.
  - text: Check whether the last digit is 8.
    correct: false
    feedback: For example, 18 ends in 8 but is not divisible by 8.
  - text: Check whether the digit sum is a multiple of 8.
    correct: false
    feedback: Digit sums are used for 3 and 9, not 8.
  - text: Check whether the last two digits form a multiple of 4.
    correct: false
    feedback: That tests 4, not 8.
practice:
- heading: Apply last-digit and final-digit-block tests
  items:
  - prompt: Which number is divisible by 2?
    answer_type: choice
    answer: '238'
    choices:
    - '237'
    - '238'
    - '241'
    - '245'
    solution: 238 ends in 8, which is even. The remaining numbers end in odd digits.
  - prompt: Which number is divisible by 5?
    answer_type: choice
    answer: '735'
    choices:
    - '731'
    - '732'
    - '735'
    - '738'
    solution: 735 ends in 5. A number is divisible by 5 if its last digit is 0 or 5.
  - prompt: Which number is divisible by 10?
    answer_type: choice
    answer: '4310'
    choices:
    - '4301'
    - '4310'
    - '4355'
    - '4399'
    solution: 4310 ends in 0, so it is divisible by 10.
  - prompt: Which number is divisible by 4?
    answer_type: choice
    answer: '572'
    choices:
    - '570'
    - '572'
    - '574'
    - '578'
    solution: 'Check the last two digits: 72 = 4 × 18. The other endings are not multiples of 4.'
- heading: Use digit sums and combined rules
  items:
  - prompt: Use a digit sum to test 6843 for divisibility by 3 and 9.
    answer_type: multi_part
    parts:
    - label: Digit sum
      answer_type: integer
      answer: '21'
    - label: Divisibility result
      answer_type: choice
      answer: Divisible by 3 but not 9
      choices:
      - Divisible by both 3 and 9
      - Divisible by 3 but not 9
      - Divisible by 9 but not 3
      - Divisible by neither 3 nor 9
    solution: 6 + 8 + 4 + 3 = 21. 21 = 3 × 7 but is not a multiple of 9. Therefore 6843 is divisible by 3 but not by 9.
  - prompt: From 405, 514, 702, 752 and 900, list all numbers divisible by 9.
    answer_type: solution_set
    answer:
    - 405
    - 702
    - 900
    input_hint: Separate your numbers with commas.
    solution: The digit sums are 9, 10, 9, 14 and 9 respectively. The numbers with a digit sum divisible by 9 are 405, 702 and 900.
  - prompt: From 314, 222, 415, 528 and 111, list all numbers divisible by 6.
    answer_type: solution_set
    answer:
    - 222
    - 528
    input_hint: Separate your numbers with commas.
    solution: 222 is even and has digit sum 6. 528 is even and has digit sum 15. Both pass the tests for 2 and 3. 314 fails the test for 3; 415 and 111 are odd.
  - prompt: Which number is divisible by 8?
    answer_type: choice
    answer: '4128'
    choices:
    - '4124'
    - '4128'
    - '4132'
    - '4140'
    solution: Check the final three digits. 128 = 8 × 16. The other endings (124, 132 and 140) are not multiples of 8.
- heading: Solve missing-digit and combined-test problems
  items:
  - prompt: Find the missing digit □ if the three-digit number 35□ is divisible by 9.
    answer_type: integer
    answer: '1'
    solution: 3 + 5 + □ = 8 + □. This must be a multiple of 9. The only possible digit is 1, giving a digit sum of 9.
    misconceptions:
    - answer: '9'
      feedback: 8 + 9 = 17, which is not divisible by 9.
  - prompt: The number 72□ is divisible by 4. List all possible digits for □.
    answer_type: solution_set
    answer:
    - 0
    - 4
    - 8
    input_hint: Separate your numbers with commas.
    solution: The final two digits must make a multiple of 4. The possibilities are 20, 24 and 28, so □ can be 0, 4 or 8.
  - prompt: Which of 2, 3, 4, 5, 6, 8, 9 and 10 divide 2436 exactly? List all the divisors from this list.
    answer_type: solution_set
    answer:
    - 2
    - 3
    - 4
    - 6
    input_hint: Separate your numbers with commas.
    solution: The last digit 6 is even (divisible by 2); digit sum 15 is divisible by 3 but not 9. Last two digits 36 are divisible by 4. Both 2 and 3 pass, so 6 passes. Last three digits 436 are not divisible by 8. It does not end in 0 or 5.
  - prompt: 'Extension: Which number is divisible by 11?'
    answer_type: choice
    answer: '6281'
    choices:
    - '6280'
    - '6281'
    - '6282'
    - '6271'
    solution: For 6281, alternate digit sums are 6 + 8 = 14 and 2 + 1 = 3. Their difference is 11, a multiple of 11. The differences for the other options are 12, 10 and 10 respectively.
challenge:
  prompt: A four-digit number has the form 3□6□, where each box can contain any digit from 0 to 9. Find every possible number that is divisible by BOTH 4 and 9. Then find which of your solutions are also divisible by 8.
  answer_type: multi_part
  parts:
  - label: Possible units digits for divisibility by 4
    answer_type: solution_set
    answer:
    - 0
    - 4
    - 8
    input_hint: Separate your numbers with commas.
  - label: All numbers divisible by both 4 and 9
    answer_type: solution_set
    answer:
    - 3060
    - 3168
    - 3564
    - 3960
    input_hint: Separate your numbers with commas.
  - label: Solutions also divisible by 8
    answer_type: solution_set
    answer:
    - 3168
    - 3960
    input_hint: Separate your numbers with commas.
  solution: |-
    The last two digits are 6□. For divisibility by 4, they must be 60, 64 or 68. The units digit is therefore 0, 4 or 8.
    The digit sum is 3 + hundreds digit + 6 + units digit = 9 + hundreds digit + units digit. It must be a multiple of 9.
    Units digit 0: hundreds digit 0 or 9, giving 3060 and 3960.
    Units digit 4: hundreds digit 5, giving 3564.
    Units digit 8: hundreds digit 1, giving 3168.
    So the solutions are 3060, 3168, 3564 and 3960.
    Test the last three digits for 8: 060 and 564 are not multiples of 8; 168 = 8 × 21 and 960 = 8 × 120. Thus 3168 and 3960 also pass the test for 8.
related:
- kind: Prerequisite
  title: Identifying Factors and Factor Pairs
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-factors-and-factor-pairs
  description: Recognise exact divisors with no remainder.
- kind: Related skill
  title: Identifying Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-multiples
  description: Generate and recognise multiples of a number.
- kind: Next skill
  title: Common Factors and Common Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--common-factors-and-common-multiples
  description: Identify shared factors and shared multiples.
- kind: Related skill
  title: Primes and Composite Numbers
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--primes-and-composite-numbers
  description: Use factors and divisibility to classify numbers.
---

<style>
.dv-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.dv-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.dv-table{width:100%;border-collapse:collapse;font-size:clamp(.82rem,2vw,.97rem);table-layout:fixed}
.dv-table th,.dv-table td{text-align:left;vertical-align:top;padding:9px 8px;border-bottom:1px solid #d9e4e8;overflow-wrap:anywhere}
.dv-table th{background:#e4eeef;color:#23445e}
.dv-table th:first-child{width:14%}
.dv-table td:first-child{font-weight:750;color:#075d55}
.dv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:.7rem;margin:.7rem 0}
.dv-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.dv-card strong{color:#23445e;display:block;margin-bottom:.3rem}
.dv-digits{display:flex;gap:4px;flex-wrap:wrap;margin:8px 0}
.dv-tile{display:inline-flex;align-items:center;justify-content:center;min-width:29px;min-height:35px;border-radius:6px;background:#f2f5f6;border:1px solid #d9e4e8;font-weight:750;color:#526877;font-size:1.04rem;box-sizing:border-box;font-variant-numeric:tabular-nums}
.dv-tile.dv-a{background:#dceeea;color:#075d55;border-color:#88b9ad}
.dv-tile.dv-b{background:#fbeed8;color:#855617;border-color:#dbb87d}
.dv-explorer{max-width:660px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.dv-controls{display:flex;flex-wrap:wrap;align-items:flex-end;gap:9px;margin-bottom:12px}
.dv-entry{flex:2;min-width:155px}
.dv-select{flex:1;min-width:100px}
.dv-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.dv-explorer input,.dv-explorer select{font:inherit;box-sizing:border-box;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e}
.dv-submit{padding:10px 12px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.dv-submit:hover{background:#086960}
.dv-explorer input:focus-visible,.dv-explorer select:focus-visible,.dv-submit:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.dv-screen{padding:12px;border:1px solid #cbdbde;border-radius:8px;background:white;min-width:0}
.dv-rule{font-weight:750;color:#23445e;margin:0 0 8px}
.dv-working{color:#23445e;overflow-wrap:anywhere;margin:.45rem 0}
.dv-answer{font-weight:750;margin:.6rem 0 0;color:#075d55;overflow-wrap:anywhere}
.dv-answer[data-outcome="no"],.dv-answer[data-outcome="error"]{color:#855617}
.dv-equation{font-weight:750;color:#075d55;font-size:1.1rem;margin:.45rem 0}
</style>
<div class="knowledge-text">
<h3>What does divisible mean?</h3>
<p>A whole number is divisible by a positive whole number if the result of dividing is a whole number, with no remainder. A divisibility test lets us check this quickly without calculating the entire quotient.</p>
<div class="dv-model">
<table class="dv-table" aria-label="Divisibility rules and examples"><thead><tr><th scope="col">Divisor</th><th scope="col">Rule</th><th scope="col">Example that passes</th></tr></thead><tbody><tr><td>2</td><td>Final digit is even.</td><td>348 ends in 8.</td></tr><tr><td>3</td><td>Digit sum is a multiple of 3.</td><td>372: 3 + 7 + 2 = 12.</td></tr><tr><td>4</td><td>Final two digits form a multiple of 4.</td><td>716: 16 = 4 × 4.</td></tr><tr><td>5</td><td>Final digit is 0 or 5.</td><td>635 ends in 5.</td></tr><tr><td>6</td><td>Passes BOTH the tests for 2 and 3.</td><td>642 is even; digit sum 12.</td></tr><tr><td>8</td><td>Final three digits form a multiple of 8.</td><td>1328: 328 = 8 × 41.</td></tr><tr><td>9</td><td>Digit sum is a multiple of 9.</td><td>567: 5 + 6 + 7 = 18.</td></tr><tr><td>10</td><td>Final digit is 0.</td><td>2490 ends in 0.</td></tr><tr><td>11 (extension)</td><td>Difference between alternate digit sums is a multiple of 11, including 0.</td><td>2728: (2 + 2) and (7 + 8); difference 11.</td></tr></tbody></table>
<p class="dv-note">These rules apply to non-negative whole numbers, including 0. For a negative integer, apply the test to its positive magnitude.</p></div>
<h3>Choose the digits that matter</h3>
<div class="dv-grid">
<div class="dv-card"><strong>Divisible by 5</strong><div class="dv-digits" aria-label="3 7 4 5, final digit highlighted"><span class="dv-tile">3</span><span class="dv-tile">7</span><span class="dv-tile">4</span><span class="dv-tile dv-a">5</span></div><p class="dv-note">The last digit is 5.</p></div>
<div class="dv-card"><strong>Divisible by 4</strong><div class="dv-digits" aria-label="5 1 2 4, last two digits highlighted"><span class="dv-tile">5</span><span class="dv-tile">1</span><span class="dv-tile dv-a">2</span><span class="dv-tile dv-a">4</span></div><p class="dv-note">24 is divisible by 4.</p></div>
<div class="dv-card"><strong>Divisible by 9</strong><div class="dv-digits" aria-label="5 3 4 6, all digits highlighted"><span class="dv-tile dv-a">5</span><span class="dv-tile dv-a">3</span><span class="dv-tile dv-a">4</span><span class="dv-tile dv-a">6</span></div><p class="dv-note">5 + 3 + 4 + 6 = 18, divisible by 9.</p></div>
</div>
<h3>Explore the divisibility rules</h3>
<p>Enter a non-negative whole number and select a divisor. Apply the rule to see which digits matter and whether the test passes. Try a number that passes and a number that fails each test.</p>
<div id="dv-explorer" class="dv-explorer">
<form id="dv-form" novalidate><div class="dv-controls"><div class="dv-entry"><label for="dv-entry">Whole number</label><input id="dv-entry" type="text" inputmode="numeric" autocomplete="off" value="4326" maxlength="20" placeholder="e.g. 4326"></div><div class="dv-select"><label for="dv-divisor">Divisor</label><select id="dv-divisor"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6" selected>6</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11 (extension)</option></select></div><button type="submit" class="dv-submit">Apply test</button></div></form>
<div class="dv-screen" aria-live="polite"><p class="dv-rule" id="dv-rule">The number is divisible by both 2 and 3.</p><div class="dv-digits" id="dv-tiles" role="img" aria-label="Digits of 4326"><span class="dv-tile dv-a">4</span><span class="dv-tile dv-a">3</span><span class="dv-tile dv-a">2</span><span class="dv-tile dv-b">6</span></div><p class="dv-working" id="dv-work">Divisible by 2? Yes (last digit 6). Digit sum: 4 + 3 + 2 + 6 = 15.</p><p class="dv-working" id="dv-reason">Divisible by 3? Yes (15 = 3 × 5). Both tests pass.</p><p class="dv-answer" id="dv-answer" data-outcome="yes">Yes. 4326 is divisible by 6.</p></div>
<p class="dv-note">The explorer accepts up to twelve digits. The amber tile in the test for 6 shows the final digit; in the extension test for 11, alternate colours identify the two digit groups.</p>
<noscript><p class="dv-note">The interactive checker requires JavaScript. Use the rule table and worked examples below instead.</p></noscript>
</div>
<h3>Why these rules work</h3>
<div class="dv-grid">
<div class="dv-card"><strong>Final digit</strong><p>10, 100, 1000 and all larger powers of ten divide exactly by 2, 5 and 10. Only the units digit can affect their remainders.</p></div>
<div class="dv-card"><strong>Final two or three digits</strong><p>100 is divisible by 4 and 1000 is divisible by 8. All earlier place-value contributions are multiples of the divisor.</p></div>
<div class="dv-card"><strong>Digit sums</strong><p>Each power of ten has remainder 1 when divided by 3 or by 9. The original number and its digit sum therefore have the same remainder.</p></div>
<div class="dv-card"><strong>Both 2 and 3</strong><p>2 and 3 have no common factor other than 1. A number divisible by both must be divisible by 2 × 3 = 6.</p></div>
</div>
<h3>Extension: test divisibility by 11</h3>
<div class="dv-model"><div class="dv-digits" aria-label="2 7 2 8, alternate digits highlighted in two groups"><span class="dv-tile dv-a">2</span><span class="dv-tile dv-b">7</span><span class="dv-tile dv-a">2</span><span class="dv-tile dv-b">8</span></div><p>For 2728, the alternate digit sums are 2 + 2 = 4 and 7 + 8 = 15.</p><p class="dv-equation">Difference = 15 − 4 = 11</p><p>As 11 is a multiple of 11, 2728 is divisible by 11. A difference of 0 also passes.</p><p class="dv-note">10 is 1 below a multiple of 11; 100 is 1 above a multiple of 11; 1000 is 1 below, and so on. This is why the difference between the two alternating digit sums can be used to test divisibility by 11.</p></div>
<div class="warning"><strong>Common mistake:</strong> applying the wrong rule to the wrong divisor, or accepting a number as divisible by 6 when only one of the tests for 2 and 3 passes. Both must pass.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall place value, multiplication facts, factors and multiples. Divisibility means there is no remainder.</p></div>
</div>
<script>
(function(){
'use strict';
const rules={
 2:'The last digit is even (0, 2, 4, 6 or 8).',
 3:'The sum of the digits is a multiple of 3.',
 4:'The number made by the last two digits is a multiple of 4.',
 5:'The last digit is 0 or 5.',
 6:'The number is divisible by both 2 and 3.',
 8:'The number made by the last three digits is a multiple of 8.',
 9:'The sum of the digits is a multiple of 9.',
 10:'The last digit is 0.',
 11:'The difference between the sums of alternate digits is a multiple of 11 (including 0).'
};
function parse(raw){
 const s=String(raw).trim().replace(/[,\s]/g,'');
 if(!/^\d{1,12}$/.test(s))throw Error('Enter a whole number from 0 to 999,999,999,999, using up to 12 digits.');
 return s.replace(/^0+(?=\d)/,'');
}
function evaluate(raw,divisor){
 const s=parse(raw),d=Number(divisor);
 if(!Object.hasOwn(rules,d))throw Error('Choose a supported divisor.');
 const digits=Array.from(s,Number),last=digits.at(-1),sum=digits.reduce((a,b)=>a+b,0),tail2=Number(s.slice(-2)),tail3=Number(s.slice(-3));
 const terms=digits.join(' + ')+' = '+sum;
 const mode=({2:'last',3:'sum',4:'two',5:'last',6:'both',8:'three',9:'sum',10:'last',11:'alternate'})[d];
 function exact(v,by){
  const q=Math.floor(v/by),r=v-q*by;
  return {ok:r===0,work:r===0?v+' = '+by+' × '+q:v+' = '+by+' × '+q+' + '+r};
 }
 let ok,work,reason;
 switch(d){
 case 2:ok=last%2===0;work='Last digit: '+last+'.';reason=last+(ok?' is even.':' is odd.');break;
 case 5:ok=last===0||last===5;work='Last digit: '+last+'.';reason=ok?'It ends in 0 or 5.':'It does not end in 0 or 5.';break;
 case 10:ok=last===0;work='Last digit: '+last+'.';reason=ok?'It ends in 0.':'It does not end in 0.';break;
 case 3:case 9:{
  const t=exact(sum,d);ok=t.ok;work='Digit sum: '+terms+'.';reason=t.work+'. '+sum+(ok?' is':' is not')+' a multiple of '+d+'.';break;
 }
 case 4:case 8:{
  const v=d===4?tail2:tail3,count=d===4?2:3,t=exact(v,d);
  ok=t.ok;work='Use the '+(s.length<count?'whole number (fewer than '+count+' digits)':'last '+count+' digits')+': '+s.slice(-count)+'.';reason=t.work+'. '+v+(ok?' is':' is not')+' a multiple of '+d+'.';break;
 }
 case 6:{
  const even=last%2===0,t=exact(sum,3);ok=even&&t.ok;
  work='Divisible by 2? '+(even?'Yes':'No')+' (last digit '+last+'). Digit sum: '+terms+'.';
  reason='Divisible by 3? '+(t.ok?'Yes':'No')+' ('+t.work+'). '+(ok?'Both tests pass.':'Both tests must pass; at least one fails.');break;
 }
 case 11:{
  const a=digits.filter((_,i)=>i%2===0).reduce((x,y)=>x+y,0),b=digits.filter((_,i)=>i%2===1).reduce((x,y)=>x+y,0),difference=Math.abs(a-b),t=exact(difference,11);
  ok=t.ok;work='Alternate digit sums: '+a+' and '+b+'. Difference: '+difference+'.';reason=t.work+'. The difference '+(ok?'is':'is not')+' a multiple of 11.';break;
 }
 }
 return {s,d,digits,mode,rule:rules[d],work,reason,divisible:ok};
}
if(typeof module==='object'&&module.exports)module.exports={parse,evaluate,rules};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('dv-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const form=panel.querySelector('#dv-form'),entry=panel.querySelector('#dv-entry'),divisor=panel.querySelector('#dv-divisor'),rule=panel.querySelector('#dv-rule'),tiles=panel.querySelector('#dv-tiles'),work=panel.querySelector('#dv-work'),reason=panel.querySelector('#dv-reason'),answer=panel.querySelector('#dv-answer');
 if([form,entry,divisor,rule,tiles,work,reason,answer].some(x=>!x))return;
 panel.dataset.ready='true';
 function render(){
  rule.textContent=rules[Number(divisor.value)];tiles.replaceChildren();
  try{
   const v=evaluate(entry.value,divisor.value);
   entry.removeAttribute('aria-invalid');
   v.digits.forEach((digit,i)=>{
    const node=document.createElement('span');node.className='dv-tile';node.textContent=String(digit);
    const fromEnd=v.digits.length-i;
    if(v.mode==='alternate')node.className+=' '+(i%2===0?'dv-a':'dv-b');
    else if(v.mode==='both')node.className+=' '+(fromEnd===1?'dv-b':'dv-a');
    else if(v.mode==='sum'||v.mode==='last'&&fromEnd===1||v.mode==='two'&&fromEnd<=2||v.mode==='three'&&fromEnd<=3)node.className+=' dv-a';
    tiles.append(node);
   });
   tiles.setAttribute('aria-label','Digits of '+v.s);
   work.textContent=v.work;reason.textContent=v.reason;answer.dataset.outcome=v.divisible?'yes':'no';
   answer.textContent=(v.divisible?'Yes. ':'No. ')+v.s+(v.divisible?' is divisible by ':' is not divisible by ')+v.d+'.';
  }catch(e){
   entry.setAttribute('aria-invalid','true');tiles.removeAttribute('aria-label');work.textContent='';reason.textContent='';answer.dataset.outcome='error';answer.textContent=e.message;
  }
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();render();});
 divisor.addEventListener('change',render);
 entry.addEventListener('input',()=>{entry.removeAttribute('aria-invalid');tiles.replaceChildren();tiles.removeAttribute('aria-label');work.textContent='';reason.textContent='';answer.dataset.outcome='';answer.textContent='Apply the test to the new number.';});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
