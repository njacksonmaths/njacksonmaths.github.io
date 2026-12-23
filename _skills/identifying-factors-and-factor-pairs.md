---
layout: skill
title: Identifying Factors and Factor Pairs
skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-factors-and-factor-pairs
objective: Identify all the positive factors of a whole number, organise them into factor pairs and check systematically that none have been missed.
hero:
  left: 4 × 6
  right: '24'
  caption: 4 and 6 form a factor pair of 24
video_id: ''
video_title: Finding factors and factor pairs systematically
video_plan:
- Retrieve multiplication facts and related division facts. Show that 3 × 4 = 12 means 3 and 4 are both factors of 12.
- 'Use twelve counters arranged into different rectangles: 1 × 12, 2 × 6 and 3 × 4. Explain why a trial such as 5 leaves a remainder and is not a factor.'
- Model an ordered list of factor pairs for 24, starting with 1 × 24 and testing small whole numbers in order. Stop when the pairs would repeat.
- 'Model a square number (36): include 6 × 6 as one pair and list the factor 6 only once. Explain why 1 has only one positive factor.'
- Check a proposed incomplete factor list, then ask pupils to find all factors of a new number and explain how they know the list is complete.
examples:
- heading: Recognise a factor pair
  prompt: Are 4 and 7 a factor pair of 28? Is 5 a factor of 28?
  steps:
  - 4 × 7 = 28, so 4 and 7 are both factors of 28.
  - 28 ÷ 5 = 5 remainder 3.
  - A factor divides exactly, with no remainder.
  answer: 4 and 7 form a factor pair; 5 is not a factor.
  note: Do not confuse factors with multiples. Factors divide the target number exactly.
- heading: List all factors systematically
  prompt: List all the positive factors of 24.
  steps:
  - Start with 1 × 24.
  - 'Test 2, 3 and 4: 2 × 12, 3 × 8 and 4 × 6.'
  - 'Stop: 5² = 25 is greater than 24, so any larger factor would already be paired with a smaller one.'
  - Read the small factors in ascending order, then the larger partners in ascending order.
  answer: 1, 2, 3, 4, 6, 8, 12, 24
  note: Using pairs in order reduces the risk of missing factors.
- heading: Find factors of a square number
  prompt: List all the positive factors of 36.
  steps:
  - The pairs are 1 × 36, 2 × 18, 3 × 12, 4 × 9 and 6 × 6.
  - 5 is not a factor, since 36 ÷ 5 leaves a remainder.
  - 6 × 6 is the final pair because 6² = 36. Include 6 only once in the list.
  answer: 1, 2, 3, 4, 6, 9, 12, 18, 36
  note: A square number has a factor pair with equal members. Count the repeated member only once.
- heading: Find the missing pair
  prompt: Sam has written the pairs 1 × 48, 2 × 24, 3 × 16 and 4 × 12. What is missing?
  steps:
  - Continue testing small whole numbers. 5 does not divide 48 exactly.
  - 6 × 8 = 48, so 6 and 8 are the missing pair.
  - 7² = 49 > 48, so the pairs are complete.
  answer: 6 × 8
  note: An omitted pair usually means two omitted factors, except when the two members of a pair are equal.
diagnostic:
- prompt: Which pair is a factor pair of 30?
  options:
  - text: 4 and 8
    correct: false
    feedback: 4 × 8 = 32, not 30.
  - text: 5 and 6
    correct: true
    feedback: Correct. 5 × 6 = 30.
  - text: 3 and 9
    correct: false
    feedback: 3 × 9 = 27, not 30.
  - text: 10 and 20
    correct: false
    feedback: Adding the numbers gives 30; their product does not.
- prompt: Which list contains all the positive factors of 16?
  options:
  - text: 1, 2, 4, 4, 8, 16
    correct: false
    feedback: 4 × 4 is a pair, but the factor 4 appears once in the list.
  - text: 2, 4, 8
    correct: false
    feedback: Every positive whole number has 1 and itself as factors.
  - text: 1, 2, 4, 8, 16
    correct: true
    feedback: Correct. The pairs are 1 × 16, 2 × 8 and 4 × 4.
  - text: 16, 32, 48
    correct: false
    feedback: These are multiples of 16 rather than its factors.
- prompt: Is 7 a factor of 45?
  options:
  - text: No, because 45 ÷ 7 leaves a remainder.
    correct: true
    feedback: Correct. 7 × 6 = 42 and 7 × 7 = 49.
  - text: Yes, because 7 is smaller than 45.
    correct: false
    feedback: Being smaller is not sufficient; it must divide exactly.
  - text: Yes, because 7 × 6 = 42.
    correct: false
    feedback: The product must equal 45, not 42.
  - text: No, because 7 is odd.
    correct: false
    feedback: Odd numbers can be factors; for example, 5 is a factor of 45.
practice:
- heading: Recognise factors and factor pairs
  items:
  - prompt: 'Complete the factor pair of 20: 4 × □ = 20.'
    answer_type: integer
    answer: '5'
    solution: 20 ÷ 4 = 5, so the pair is 4 × 5.
    misconceptions:
    - answer: '16'
      feedback: Factors multiply to the target. Do not subtract 4.
  - prompt: 'Complete the factor pair of 42: 6 × □ = 42.'
    answer_type: integer
    answer: '7'
    solution: 42 ÷ 6 = 7; 6 × 7 = 42.
  - prompt: Which number is a factor of 35?
    answer_type: choice
    answer: '7'
    choices:
    - '4'
    - '6'
    - '7'
    - '9'
    solution: 35 = 5 × 7, so 7 divides 35 exactly. The other options leave a remainder.
  - prompt: Which pair is NOT a factor pair of 56?
    answer_type: choice
    answer: 6 and 9
    choices:
    - 1 and 56
    - 2 and 28
    - 6 and 9
    - 7 and 8
    solution: 6 × 9 = 54, not 56. The other three products are 56.
- heading: List every positive factor
  items:
  - prompt: List all the positive factors of 14.
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 7
    - 14
    input_hint: Enter all the positive factors, separated by commas.
    solution: |-
      1 × 14 and 2 × 7.
      Factors: 1, 2, 7, 14.
  - prompt: List all the positive factors of 18.
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 3
    - 6
    - 9
    - 18
    input_hint: Enter all the positive factors, separated by commas.
    solution: |-
      1 × 18, 2 × 9 and 3 × 6. Testing 4 gives a remainder.
      Factors: 1, 2, 3, 6, 9, 18.
  - prompt: List all the positive factors of 25.
    answer_type: solution_set
    answer:
    - 1
    - 5
    - 25
    input_hint: Enter all the positive factors, separated by commas.
    solution: |-
      1 × 25 and 5 × 5. The trials 2, 3 and 4 do not divide exactly.
      Factors: 1, 5, 25. Count 5 once.
  - prompt: List all the positive factors of 32.
    answer_type: solution_set
    answer:
    - 1
    - 2
    - 4
    - 8
    - 16
    - 32
    input_hint: Enter all the positive factors, separated by commas.
    solution: |-
      1 × 32, 2 × 16 and 4 × 8. The trials 3 and 5 leave remainders; 6² > 32.
      Factors: 1, 2, 4, 8, 16, 32.
- heading: Check completeness and solve problems
  items:
  - prompt: Find the missing factor pair of 60. The pairs 1 × 60, 2 × 30, 3 × 20, 4 × 15 and 5 × 12 are already written. Enter the smaller and larger missing factors.
    answer_type: multi_part
    parts:
    - label: Smaller factor
      answer_type: integer
      answer: '6'
    - label: Larger factor
      answer_type: integer
      answer: '10'
    solution: 6 × 10 = 60. 7 leaves a remainder, and 8² > 60. The complete pairs are 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12 and 6 × 10.
  - prompt: How many distinct positive factors does 36 have?
    answer_type: integer
    answer: '9'
    solution: 'Pairs: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. The first four pairs give 8 factors, and the square pair gives just 1 more. There are 9 factors.'
    misconceptions:
    - answer: '10'
      feedback: The pair 6 × 6 contains only one distinct factor.
    - answer: '5'
      feedback: There are five factor pairs but nine distinct factors.
  - prompt: List all positive factors of 1.
    answer_type: solution_set
    answer:
    - 1
    input_hint: Enter all the positive factors, separated by commas.
    solution: 1 = 1 × 1. There are no other positive whole numbers which divide 1 exactly. Its only positive factor is 1.
  - prompt: A teacher has 24 identical counters. How many different complete rectangles can be made if every counter is used and rotations count as the same rectangle? List their possible shorter side lengths.
    answer_type: multi_part
    parts:
    - label: Number of rectangles
      answer_type: integer
      answer: '4'
    - label: Possible shorter side lengths
      answer_type: solution_set
      answer:
      - 1
      - 2
      - 3
      - 4
      input_hint: Separate your numbers with commas.
    solution: The dimensions are 1 × 24, 2 × 12, 3 × 8 and 4 × 6. These are four different rectangles. The shorter side lengths are 1, 2, 3 and 4.
challenge:
  prompt: Find every whole number from 20 to 50 inclusive that has exactly three distinct positive factors and can be arranged into a square array of counters. Explain why the other square number in this interval does not meet both conditions.
  answer_type: multi_part
  parts:
  - label: All numbers meeting both conditions
    answer_type: solution_set
    answer:
    - 25
    - 49
    input_hint: Separate your numbers with commas.
  - label: All factors of the smaller number
    answer_type: solution_set
    answer:
    - 1
    - 5
    - 25
    input_hint: Separate your numbers with commas.
  - label: All factors of the larger number
    answer_type: solution_set
    answer:
    - 1
    - 7
    - 49
    input_hint: Separate your numbers with commas.
  - label: Why is 36 not a solution?
    answer_type: choice
    answer: 36 has more than three distinct positive factors.
    choices:
    - 36 cannot be arranged into a square.
    - 36 has only one positive factor.
    - 36 has more than three distinct positive factors.
    - 36 is outside the interval.
  solution: |-
    The square numbers between 20 and 50 are 5² = 25, 6² = 36 and 7² = 49.
    25 has pairs 1 × 25 and 5 × 5, giving factors 1, 5, 25.
    36 has pairs 1 × 36, 2 × 18, 3 × 12, 4 × 9 and 6 × 6, giving nine distinct factors.
    49 has pairs 1 × 49 and 7 × 7, giving factors 1, 7, 49.
    So the two solutions are 25 and 49.
related:
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Use multiplication and division facts to identify products and exact quotients.
- kind: Related skill
  title: Common Factors and Common Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--common-factors-and-common-multiples
  description: Compare factor lists to identify shared factors.
- kind: Related skill
  title: Divisibility Tests
  skill_id: skill-number--properties-of-number--factors-and-multiples--divisibility-tests
  description: Use rules to check divisibility without performing a full division.
- kind: Related skill
  title: Factorising a Common Numerical Factor
  skill_id: skill-algebra--algebraic-notation-and-expressions--factorising-into-a-single-bracket--factorising-a-common-numerical-factor
  description: Use common divisors to factorise algebraic expressions.
- kind: Next skill
  title: Identifying Multiples
  skill_id: skill-number--properties-of-number--factors-and-multiples--identifying-multiples
  description: Generate multiples of a given number and distinguish them from factors.
---

<style>
.fp-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.fp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr));gap:.7rem;margin:.7rem 0}
.fp-card{display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.fp-card strong{color:#23445e;margin-bottom:.4rem}
.fp-static-array{display:grid;gap:3px;width:fit-content;max-width:100%;align-content:center;justify-content:center;min-height:66px}
.fp-static-array span{width:clamp(8px,1.6vw,13px);aspect-ratio:1;background:#39a498;border-radius:3px;border:1px solid #087c73;box-sizing:border-box}
.fp-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.fp-eq{color:#075d55;font-weight:750;font-size:1.12rem;margin:7px 0}
.fp-explorer{max-width:660px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.fp-controls{display:flex;flex-wrap:wrap;align-items:flex-end;gap:9px;margin-bottom:9px}
.fp-select-wrap{flex:1;min-width:130px}
.fp-controls label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.fp-controls select{font:inherit;width:100%;padding:9px 10px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e}
.fp-trials{display:flex;flex-wrap:wrap;gap:6px;margin:.5rem 0 .9rem}
.fp-trial,.fp-reset{border:1px solid #a8c6cc;border-radius:8px;background:white;color:#23445e;padding:9px 13px;min-height:43px;cursor:pointer;font-weight:750;font-size:.95rem}
.fp-trial:hover,.fp-reset:hover{background:#f0f8f6}
.fp-trial[data-outcome="factor"]{background:#dceeea;color:#075d55;border-color:#88b9ad}
.fp-trial[data-outcome="not-factor"]{background:#fbeed8;color:#855617;border-color:#dbb87d}
.fp-trial[aria-pressed="true"]{outline:3px solid #278a83;outline-offset:1px}
.fp-trial:focus-visible,.fp-reset:focus-visible,.fp-controls select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.fp-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px}
.fp-array-scroll{overflow-x:auto;max-width:100%}
.fp-array{display:grid;gap:2px;margin:12px auto;max-width:100%;align-items:center;width:100%;box-sizing:border-box}
.fp-counter{aspect-ratio:1;border-radius:3px;box-sizing:border-box}
.fp-filled{background:#39a498;border:1px solid #087c73}
.fp-remainder{background:#efb85c;border:1px solid #b17a23}
.fp-empty{background:#fff;border:1px dashed #c6d4d9}
.fp-chip-row{display:flex;flex-wrap:wrap;gap:6px;min-height:27px;margin:7px 0}
.fp-chip{padding:6px 9px;border-radius:6px;background:#dceeea;color:#075d55;font-weight:750;font-variant-numeric:tabular-nums}
.fp-muted{color:#526877;font-size:.88rem}
.fp-label{font-size:.84rem;font-weight:750;color:#23445e;margin-top:.5rem}
.fp-result{font-weight:700;color:#075d55;margin:.5rem 0}
.fp-table{width:100%;max-width:530px;border-collapse:collapse;margin:.7rem 0;font-variant-numeric:tabular-nums}
.fp-table th,.fp-table td{padding:8px;text-align:left;border-bottom:1px solid #d9e4e8}
.fp-table th{background:#e4eeef;color:#23445e}
.fp-table td:nth-child(2){font-weight:750;color:#075d55}
</style>
<div class="knowledge-text">
<h3>What is a factor?</h3>
<p>A positive factor of a whole number divides it exactly, leaving no remainder. A factor pair consists of two positive whole numbers that multiply to make the target number. Here we consider positive factors of positive whole numbers.</p>
<div class="fp-model">
<p>12 counters can be arranged into these three different complete rectangles. Turning a rectangle through 90° does not create a new factor pair.</p>
<div class="fp-grid">
<div class="fp-card"><strong>1 × 12</strong><div class="fp-static-array" style="grid-template-columns:repeat(12,1fr)" role="img" aria-label="1 rows of 12 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><span class="fp-eq">1 × 12 = 12</span></div><div class="fp-card"><strong>2 × 6</strong><div class="fp-static-array" style="grid-template-columns:repeat(6,1fr)" role="img" aria-label="2 rows of 6 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><span class="fp-eq">2 × 6 = 12</span></div><div class="fp-card"><strong>3 × 4</strong><div class="fp-static-array" style="grid-template-columns:repeat(4,1fr)" role="img" aria-label="3 rows of 4 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><span class="fp-eq">3 × 4 = 12</span></div>
</div><p class="fp-note"><strong>Positive factors of 12:</strong> 1, 2, 3, 4, 6, 12. For example, 5 is not a factor because 12 ÷ 5 leaves a remainder of 2.</p></div>
<h3>Find pairs in order</h3>
<p>Start with 1 and test each whole number in order. If it divides exactly, record its partner. When the smaller candidate squared is greater than the target, stop: all remaining larger factors are partners of smaller factors you have already tested.</p>
<div class="fp-model">
<table class="fp-table" aria-label="Testing trial divisors of 24"><thead><tr><th scope="col">Trial divisor</th><th scope="col">Factor pair or remainder</th></tr></thead><tbody>
<tr><td>1</td><td>1 × 24</td></tr><tr><td>2</td><td>2 × 12</td></tr><tr><td>3</td><td>3 × 8</td></tr><tr><td>4</td><td>4 × 6</td></tr><tr><td>5</td><td>Stop: 5² = 25 &gt; 24</td></tr>
</tbody></table><p class="fp-eq">1, 2, 3, 4, 6, 8, 12, 24</p><p class="fp-note">Read down the smaller members and then back up the larger members to put the factors in ascending order.</p></div>
<h3>Explore factor pairs</h3>
<p>Choose a target number. Test each possible smaller factor and examine its rectangular array. Successful trials are recorded as factor pairs. Finish all the tests to reveal the complete factor list. Amber counters are leftovers, and missing cells show why those rows are not equal.</p>
<div id="fp-explorer" class="fp-explorer">
<div class="fp-controls"><div class="fp-select-wrap"><label for="fp-target">Target number</label><select id="fp-target">
<option value="1">1</option><option value="12">12</option><option value="18">18</option><option value="24" selected>24</option><option value="25">25</option><option value="36">36</option><option value="37">37</option><option value="48">48</option><option value="49">49</option><option value="60">60</option>
</select></div><button class="fp-reset" type="button" id="fp-reset">Start again</button></div>
<p class="fp-note" id="fp-limit">Choose a target and test trial divisors up to its square root.</p>
<div id="fp-trials" class="fp-trials" role="group" aria-label="Trial divisors"></div>
<div class="fp-screen"><p class="fp-eq" id="fp-equation" aria-live="polite">Choose a trial divisor</p><div class="fp-array-scroll"><div class="fp-array" id="fp-array" role="img"></div></div><p class="fp-note" id="fp-feedback" aria-live="polite">Test a number to arrange the counters into equal rows.</p></div>
<p class="fp-label">Pairs found</p><div id="fp-found" class="fp-chip-row" aria-live="polite"><span class="fp-muted">No pairs found yet.</span></div>
<p class="fp-note" id="fp-progress" aria-live="polite"></p><p id="fp-result" class="fp-result" aria-live="polite">Test every candidate.</p>
<noscript><p class="fp-note">The interactive array requires JavaScript. Use the worked examples and the practice questions below instead.</p></noscript>
</div>
<h3>Square numbers and the number 1</h3>
<div class="fp-grid">
<div class="fp-card"><strong>25 = 5 × 5</strong><div class="fp-static-array" style="grid-template-columns:repeat(5,1fr)" role="img" aria-label="5 rows of 5 counters"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><p class="fp-note">Pairs: 1 × 25 and 5 × 5.</p><p class="fp-eq">1, 5, 25</p><p class="fp-note">Count 5 only once.</p></div>
<div class="fp-card"><strong>1 = 1 × 1</strong><div class="fp-static-array" style="grid-template-columns:repeat(1,1fr)" role="img" aria-label="1 rows of 1 counters"><span></span></div><p class="fp-note">Only one pair, with equal members.</p><p class="fp-eq">1</p><p class="fp-note">The number 1 has just one positive factor.</p></div>
</div>
<div class="warning"><strong>Common mistake:</strong> listing multiples instead of factors. For 12, 24 is a multiple because 12 × 2 = 24, but 24 is not a factor of 12. Remember to include 1 and the target number, and never count the same factor twice.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplication facts and their related division facts. A remainder of zero means the division is exact.</p></div>
</div>
<script>
(function(){
'use strict';
function trial(n,d){
 if(!Number.isInteger(n)||n<1||n>100||!Number.isInteger(d)||d<1||d*d>n)throw Error('Choose a positive whole number and a trial divisor up to its square root.');
 return {n,d,q:Math.floor(n/d),r:n%d,isFactor:n%d===0};
}
function pairs(n){
 if(!Number.isInteger(n)||n<1||n>100)throw Error('Choose a whole number from 1 to 100.');
 const ans=[];
 for(let d=1;d*d<=n;d++){const t=trial(n,d);if(t.isFactor)ans.push([d,t.q]);}
 return ans;
}
const factors=ps=>[...new Set(ps.flat())].sort((a,b)=>a-b);
if(typeof module==='object'&&module.exports)module.exports={trial,pairs,factors};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('fp-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const target=panel.querySelector('#fp-target'),controls=panel.querySelector('#fp-trials'),array=panel.querySelector('#fp-array'),eq=panel.querySelector('#fp-equation'),feedback=panel.querySelector('#fp-feedback'),found=panel.querySelector('#fp-found'),progress=panel.querySelector('#fp-progress'),result=panel.querySelector('#fp-result'),reset=panel.querySelector('#fp-reset'),limit=panel.querySelector('#fp-limit');
 if([target,controls,array,eq,feedback,found,progress,result,reset,limit].some(x=>!x))return;
 panel.dataset.ready='true';
 let n=24,tested=new Map();
 const append=(parent,tag,cls,text)=>{const node=document.createElement(tag);node.className=cls;if(text!==undefined)node.textContent=text;parent.append(node);return node;};
 function renderFound(){
  const ps=[...tested.values()].filter(t=>t.isFactor).sort((a,b)=>a.d-b.d).map(t=>[t.d,t.q]);
  found.replaceChildren();
  if(ps.length===0){append(found,'span','fp-muted','No pairs found yet.');}else for(const [a,b] of ps){append(found,'span','fp-chip',a+' × '+b);}
  const max=Math.floor(Math.sqrt(n));
  progress.textContent=tested.size+' of '+max+' candidates tested';
  if(tested.size===max)result.textContent='Complete! Positive factors of '+n+': '+factors(ps).join(', ')+'.'+(ps.some(([a,b])=>a===b)?' The square-root factor is counted once.':'');
  else result.textContent='Test all candidates before deciding that your list is complete.';
 }
 function showTrial(d,b){
  const t=trial(n,d);tested.set(d,t);
  for(const btn of controls.querySelectorAll('button'))btn.setAttribute('aria-pressed','false');
  b.setAttribute('aria-pressed','true');
  b.dataset.outcome=t.isFactor?'factor':'not-factor';
  b.textContent=d+(t.isFactor?' ✓':' ✗');
  b.setAttribute('aria-label','Test '+d+(t.isFactor?', factor':', not a factor'));
  eq.textContent=n+' = '+d+' × '+t.q+(t.r?' + '+t.r:'');
  array.replaceChildren();
  const cols=t.q+(t.r?1:0);
  array.style.gridTemplateColumns='repeat('+cols+', minmax(0, 1fr))';
  array.style.maxWidth=Math.min(660,cols*24)+'px';
  array.style.minWidth=(cols*8)+'px';
  for(let row=0;row<d;row++){
   for(let col=0;col<cols;col++){
    const type=col<t.q?'filled':row<t.r?'remainder':'empty';
    append(array,'span','fp-counter fp-'+type);
   }
  }
  array.setAttribute('aria-label',t.isFactor?d+' equal rows of '+t.q+', '+n+' counters in a rectangle.':d+' rows with '+t.q+' counters each and '+t.r+' extra counters.');
  feedback.textContent=t.isFactor?d+' is a factor of '+n+'. There is no remainder, so '+d+' and '+t.q+' form a factor pair.':d+' is not a factor of '+n+' because the remainder is '+t.r+'.';
  renderFound();
 }
 function start(){
  n=Number(target.value);tested=new Map();
  controls.replaceChildren();array.replaceChildren();array.removeAttribute('aria-label');array.style.gridTemplateColumns='';array.style.maxWidth='';array.style.minWidth='';
  eq.textContent='Choose a trial divisor';feedback.textContent='Test a number to divide '+n+' into equal rows.';
  const max=Math.floor(Math.sqrt(n));
  limit.textContent='Test 1 to '+max+': '+max+'² ≤ '+n+' < '+(max+1)+'². Any larger factor is paired with one of these smaller factors.';
  for(let d=1;d<=max;d++){
   const b=append(controls,'button','fp-trial',String(d));b.type='button';b.setAttribute('aria-label','Test '+d);b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>showTrial(d,b));
  }
  renderFound();
 }
 target.addEventListener('change',start);reset.addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
