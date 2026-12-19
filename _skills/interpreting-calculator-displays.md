---
layout: skill
title: Interpreting Calculator Displays
skill_id: skill-number--number-sense-and-calculation--calculator-skills--interpreting-calculator-displays
objective: Interpret fraction, decimal and scientific-notation displays, distinguish exact values from approximations, and record an answer in the form and accuracy requested.
hero:
  left: 7.2E−4
  right: '0.00072'
  caption: E−4 means multiply by 10 to the power −4
video_id: ''
video_title: Understanding calculator display notation and choosing an answer format
video_plan:
- Compare exact fraction and decimal displays for 3 ÷ 8 and 1 ÷ 3. Explain that a terminating decimal can be exact but a finite display of recurring thirds is approximate.
- Use examples of positive and negative powers of ten to interpret scientific displays. Read 6.04E+5 as 6.04 × 10⁵ and 7.2E−4 as 7.2 × 10⁻⁴.
- Switch between normal, fixed decimal places and scientific notation. Explain that the screen format may round without changing the retained value.
- Model recording 18.476 to 2 decimal places and recording £4.5 as £4.50. Emphasise the requested accuracy and units.
- Discuss a mathematical error and a syntax error. Check the expression rather than copying an error or assuming the answer is zero.
examples:
- heading: Read exact and approximate decimal displays
  prompt: A calculator shows 0.375 for 3 ÷ 8 and 0.3333333333 for 1 ÷ 3. Which display gives an exact decimal?
  steps:
  - 3 ÷ 8 = 3/8 = 0.375 exactly.
  - 1 ÷ 3 = 1/3 = 0.333…; the 3s continue indefinitely.
  - The finite display 0.3333333333 is an approximation.
  answer: 0.375 is exact
  note: A screen has limited space. It may not explicitly show an approximation sign. An exact fraction is often preferable when no rounding is requested.
- heading: Read a positive exponent
  prompt: A calculator displays 6.04E+5. Write the value as an ordinary number.
  steps:
  - E+5 means × 10⁵, not × 5.
  - 6.04 × 100 000 = 604 000.
  - The positive exponent makes the positive coefficient larger.
  answer: 604 000
  note: Some calculators show 6.04 × 10⁵ directly. The two notations represent the same number.
- heading: Read a negative exponent
  prompt: A calculator displays 7.2E−4. Write the value as an ordinary decimal.
  steps:
  - E−4 means × 10⁻⁴.
  - 10⁻⁴ = 1/10 000, so divide 7.2 by 10 000.
  - 7.2 ÷ 10 000 = 0.00072.
  answer: '0.00072'
  note: A negative exponent does not make a positive coefficient negative. It means divide by the corresponding positive power of ten.
- heading: Record the answer to the requested accuracy
  prompt: A calculator displays 18.476 cm. Record the length to 2 decimal places.
  steps:
  - Identify the hundredths digit (7).
  - Look at the next digit (6). Since 6 ≥ 5, round the hundredths digit up.
  - Write both decimal places and include the unit.
  answer: 18.48 cm
  note: If you need to use the measurement again, use the original retained value until a final rounded answer is required.
diagnostic:
- prompt: A calculator shows 4.8E+3. What number does it represent?
  options:
  - text: '48'
    correct: false
    feedback: This would multiply 4.8 by 10, not 1000.
  - text: '4800'
    correct: true
    feedback: Correct. 4.8 × 10³ = 4800.
  - text: '14.4'
    correct: false
    feedback: The exponent means a power of ten, not multiplication by 3.
  - text: '0.0048'
    correct: false
    feedback: This would correspond to 4.8 × 10⁻³.
- prompt: A calculator is set to Fix 2 and displays 0.33 for 1 ÷ 3. Which statement is correct?
  options:
  - text: 1/3 equals 0.33 exactly.
    correct: false
    feedback: The recurring decimal continues beyond two places.
  - text: The calculator has a mathematical error.
    correct: false
    feedback: A rounded display is not an error.
  - text: 0.33 is a rounded display of 1/3.
    correct: true
    feedback: Correct. The screen shows two decimal places; the retained value may be more precise.
  - text: The exact answer is 33/10.
    correct: false
    feedback: 33/10 = 3.3.
- prompt: The calculated cost is £4.5. How should it be recorded in pounds and pence?
  options:
  - text: £4.50
    correct: true
    feedback: Correct. Write two decimal places for pounds and pence.
  - text: £4.05
    correct: false
    feedback: That is four pounds and five pence.
  - text: £45
    correct: false
    feedback: That is ten times the actual cost.
  - text: £4.005
    correct: false
    feedback: Pounds and pence require two decimal places.
practice:
- heading: Interpret the display notation
  items:
  - prompt: A calculator shows 0.625 for 5 ÷ 8. Write this exact value as a fraction in simplest form.
    answer_type: fraction
    answer: 5/8
    required_form: simplest_form
    input_hint: Use / to enter a fraction in simplest form.
    solution: 0.625 = 625/1000 = 5/8. The terminating decimal is exact.
  - prompt: A calculator displays 3.87E+4. Write this value as an ordinary whole number.
    answer_type: decimal
    answer: '38700'
    solution: 3.87E+4 = 3.87 × 10 000 = 38 700.
    decimal_places: 0
    misconceptions:
    - answer: '3870'
      feedback: E+4 means multiply by 10 000, not by 1000.
    - answer: '15.48'
      feedback: Multiply by 10⁴, not by 4.
  - prompt: A calculator displays 8.6E−5. Write this value as an ordinary decimal without unnecessary trailing zeros.
    answer_type: decimal
    answer: '0.000086'
    solution: 8.6E−5 = 8.6 × 10⁻⁵ = 8.6 ÷ 100 000 = 0.000086.
    decimal_places: 6
    misconceptions:
    - answer: '0.00086'
      feedback: E−5 means divide by 100 000, not 10 000.
    - answer: '-0.000086'
      feedback: The coefficient is positive. A negative exponent does not make the answer negative.
  - prompt: A calculator displays −4.7E−3. Write this value as an ordinary decimal without unnecessary trailing zeros.
    answer_type: decimal
    answer: '-0.0047'
    solution: −4.7 × 10⁻³ = −4.7 ÷ 1000 = −0.0047.
    decimal_places: 4
    misconceptions:
    - answer: '0.0047'
      feedback: The coefficient is negative; keep the leading minus sign.
    - answer: '-0.047'
      feedback: Divide by 1000, not 100.
- heading: Choose the appropriate answer form
  items:
  - prompt: A calculator shows 8.666666667. Record the displayed value to 2 decimal places.
    answer_type: rounded
    answer: '8.67'
    solution: The hundredths digit is 6 and the next digit is 6. Round up to 8.67.
    decimal_places: 2
    misconceptions:
    - answer: '8.66'
      feedback: Look at the third decimal place; it is 6, so round up.
  - prompt: A calculator shows 4.5. Record the value to 2 decimal places.
    answer_type: rounded
    answer: '4.50'
    solution: 4.5 = 4.50. The zero is needed to show exactly two decimal places.
    decimal_places: 2
    misconceptions:
    - answer: '4.05'
      feedback: 4.05 is a different value; append a zero to 4.5.
  - prompt: A calculator in scientific display mode shows 1.250E+0. Which ordinary decimal is equal to this?
    answer_type: choice
    answer: '1.25'
    choices:
    - '12.5'
    - '1.25'
    - '0.125'
    - '0'
    solution: E+0 means × 10⁰ = × 1, so 1.250 = 1.25. The trailing zero does not change the number.
  - prompt: You evaluate 2 ÷ 3 and see 0.6666666667. Give the result to 3 decimal places and choose the statement that correctly describes the screen value.
    answer_type: multi_part
    parts:
    - label: Result to 3 decimal places
      answer_type: rounded
      answer: '0.667'
      decimal_places: 3
    - label: About the displayed decimal
      answer_type: choice
      answer: It is an approximation to 2/3.
      choices:
      - It equals 2/3 exactly.
      - It is an approximation to 2/3.
      - It is a syntax error.
    solution: 2/3 is the exact result. The recurring decimal is rounded on the display. To 3 decimal places, the answer is 0.667.
- heading: Record and check answers in context
  items:
  - prompt: A length is displayed as 14.476 cm. Give this length to the nearest millimetre, writing your answer in centimetres.
    answer_type: rounded
    answer: '14.5'
    solution: 1 mm = 0.1 cm, so round to 1 decimal place in centimetres. 14.476 cm rounds to 14.5 cm.
    decimal_places: 1
    misconceptions:
    - answer: '14.48'
      feedback: This is to the nearest 0.01 cm, not the nearest millimetre.
    unit: cm
  - prompt: A calculator displays 19.5 for a price in pounds. Write the price in pounds to two decimal places.
    answer_type: rounded
    answer: '19.50'
    solution: '£19.5 is £19.50: nineteen pounds and fifty pence.'
    decimal_places: 2
    misconceptions:
    - answer: '19.05'
      feedback: That would represent nineteen pounds and five pence.
    unit: GBP
  - prompt: A calculator displays Math ERROR after you enter 8 ÷ 0. What should you conclude?
    answer_type: choice
    answer: Division by zero is undefined.
    choices:
    - The answer is zero.
    - The answer is 8.
    - Division by zero is undefined.
    - The display is in scientific notation.
    solution: Division by zero has no defined numerical result. Check whether the expression is what the question intended. Do not record zero as the answer.
  - prompt: A calculator shows 6.047E+2 for a distance measured in metres. Write this displayed value as an ordinary decimal without unnecessary trailing zeros, then give the distance to the nearest metre.
    answer_type: multi_part
    parts:
    - label: Displayed value as an ordinary decimal
      answer_type: rounded
      answer: '604.7'
      decimal_places: 1
      unit: m
    - label: Nearest metre
      answer_type: decimal
      answer: '605'
      unit: m
    solution: 6.047 × 10² = 604.7 m. The tenths digit is 7, so the distance rounds to 605 m.
challenge:
  prompt: A 1250 m route is divided into 7 equal sections. A calculator displays 1.786E+2 in scientific mode and 178.57 in Fix 2 mode for the length of one section. Interpret both displays and investigate the effect of using a rounded screen value in a further calculation.
  answer_type: multi_part
  parts:
  - label: Exact length of one section in metres
    answer_type: fraction
    answer: 1250/7
    required_form: simplest_form
    input_hint: Use / for a fraction in simplest form.
  - label: Scientific display as an ordinary decimal (no unnecessary trailing zeros)
    answer_type: rounded
    answer: '178.6'
    decimal_places: 1
    unit: m
  - label: Length to 2 decimal places
    answer_type: rounded
    answer: '178.57'
    decimal_places: 2
    unit: m
  - label: Total obtained by multiplying 178.57 by 7
    answer_type: rounded
    answer: '1249.99'
    decimal_places: 2
    unit: m
  - label: Why does this rounded total differ from 1250 m?
    answer_type: choice
    answer: Rounding each section before multiplying loses precision.
    choices:
    - Rounding each section before multiplying loses precision.
    - E+2 subtracts 2 from the displayed number.
    - Fix 2 changes the exact mathematical length of the route.
    - The calculator cannot divide by 7.
  solution: |-
    Exact section length = 1250/7 m = 178.571428… m.
    1.786E+2 = 1.786 × 100 = 178.6 m (a rounded display).
    To two decimal places the length is 178.57 m.
    178.57 × 7 = 1249.99 m, 0.01 m less than 1250 m.
    The exact value (1250/7) × 7 = 1250 m. Retain the exact result using Ans or memory for further calculations, and round only the requested final answer.
related:
- kind: Prerequisite
  title: Entering Calculations Correctly
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--entering-calculations-correctly
  description: Check that the entered calculation matches the expression before interpreting the output.
- kind: Prerequisite
  title: Rounding to Decimal Places
  skill_id: skill-number--accuracy-and-estimation--rounding--rounding-to-decimal-places
  description: Round to a requested number of digits after the decimal point.
- kind: Related skill
  title: Converting Large Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-large-numbers-to-standard-form
  description: Understand writing numbers as a coefficient multiplied by a power of ten.
- kind: Related skill
  title: Fractions and Exact Calculator Outputs
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--fractions-and-exact-calculator-outputs
  description: Switch between exact fractions and decimal displays appropriately.
- kind: Related skill
  title: Using Memory and Previous Answers
  skill_id: skill-number--number-sense-and-calculation--calculator-skills--using-memory-and-previous-answers
  description: Reuse retained results without re-entering a rounded display.
---

<style>
.cd-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.cd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:.7rem;margin:.7rem 0}
.cd-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white}
.cd-card strong{display:block;color:#23445e;margin-bottom:.3rem}
.cd-screen{display:block;padding:12px 10px;margin:.5rem 0;background:#dceeea;border:1px solid #b4d1c7;border-radius:8px;letter-spacing:.02em;font-size:clamp(1rem,3.4vw,1.4rem);font-weight:750;font-variant-numeric:tabular-nums;color:#075d55;text-align:right;overflow-wrap:anywhere}
.cd-note{margin:.45rem 0 0;color:#526877;font-size:.9rem}
.cd-explorer{max-width:620px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.cd-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px}
.cd-controls label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.cd-controls select{width:100%;box-sizing:border-box;padding:10px 8px;border:1px solid #9bb2bd;border-radius:7px;background:white;color:#23445e;font:inherit}
.cd-controls select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.cd-explorer .cd-screen{min-height:50px;box-sizing:border-box;font-size:clamp(1.35rem,4.3vw,2rem);margin:6px 0 12px;background:white}
.cd-retained{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:9px 10px;margin:8px 0;border-radius:8px;background:#dceeea;color:#075d55;font-weight:700}
.cd-retained output{font-variant-numeric:tabular-nums;overflow-wrap:anywhere;text-align:right}
.cd-screen-title{font-size:.8rem;font-weight:750;letter-spacing:.04em;color:#526877}
.cd-status{min-height:2.6rem;font-size:.91rem;color:#526877;margin:.4rem 0 0}
.cd-table{width:100%;border-collapse:collapse;font-size:clamp(.83rem,2vw,.96rem);table-layout:fixed}
.cd-table th,.cd-table td{padding:9px 8px;text-align:left;border-bottom:1px solid #d9e4e8;overflow-wrap:anywhere}
.cd-table th{background:#e4eeef;color:#23445e}
.cd-table td:first-child{font-weight:750;color:#075d55;font-variant-numeric:tabular-nums}
.cd-steps{padding-left:1.3rem}
</style>
<div class="knowledge-text">
<h3>Exact values and rounded displays</h3>
<p>A calculator may show a fraction, a decimal or scientific notation. The displayed format is not always the exact mathematical value. A terminating decimal can be exact; a recurring decimal cannot be written in full using finitely many decimal digits.</p>
<div class="cd-model"><div class="cd-grid">
<div class="cd-card"><strong>Exact terminating decimal</strong><div class="cd-screen">0.375</div><p class="cd-note">3 ÷ 8 = 3/8 = 0.375 exactly.</p></div>
<div class="cd-card"><strong>Rounded recurring decimal</strong><div class="cd-screen">0.3333333333</div><p class="cd-note">1 ÷ 3 = 1/3. The 3s continue indefinitely, so this display is approximate.</p></div>
</div><p class="cd-note">A physical calculator may not show an approximation symbol even when the displayed digits are rounded.</p></div>
<h3>Scientific notation on a calculator</h3>
<p>When a number is very large or very small, a calculator may use a power of ten. The notation E followed by an exponent means “× 10 to the power of that exponent”. For instance, E+5 means × 10⁵ and E−4 means ÷ 10 000.</p>
<div class="cd-model">
<table class="cd-table" aria-label="Scientific calculator display notation and ordinary numbers"><thead><tr><th scope="col">Display</th><th scope="col">Meaning</th><th scope="col">Ordinary number</th></tr></thead><tbody>
<tr><td>6.04E+5</td><td>6.04 × 100 000</td><td>604 000</td></tr>
<tr><td>7.2E−4</td><td>7.2 ÷ 10 000</td><td>0.00072</td></tr>
<tr><td>−3.6E−4</td><td>−3.6 ÷ 10 000</td><td>−0.00036</td></tr>
<tr><td>1.25E+0</td><td>1.25 × 1</td><td>1.25</td></tr>
</tbody></table><p class="cd-note">The exponent gives the power of ten, not the sign of the result. The sign of the coefficient tells you whether the number is positive or negative.</p></div>
<h3>Explore display modes</h3>
<p>Select a calculation and a display mode. Compare the screen value with the exact retained value. Try 1 ÷ 3 in different modes, then compare a very large and a very small number.</p>
<div class="cd-explorer" id="cd-explorer">
<div class="cd-controls">
<div><label for="cd-value">Calculation</label><select id="cd-value"><option value="eighth">1 ÷ 8</option><option value="third" selected>1 ÷ 3</option><option value="large">4200 × 1000</option><option value="small">72 ÷ 1 000 000</option><option value="negative">−36 ÷ 100 000</option><option value="measurement">18.476</option><option value="carry">9.9996</option><option value="zero">5 − 5</option></select></div>
<div><label for="cd-mode">Display mode</label><select id="cd-mode"><option value="exact">Exact fraction / whole number</option><option value="normal" selected>Normal decimal</option><option value="fix">Fix 2 (2 decimal places)</option><option value="sci">Scientific (4 significant figures)</option><option value="e">E notation (4 significant figures)</option></select></div>
</div>
<div class="cd-screen-title">Calculator screen</div><output id="cd-result" class="cd-screen" aria-live="polite">0.3333333333</output>
<div class="cd-retained"><span>Exact retained value</span><output id="cd-exact" aria-live="polite">1/3</output></div>
<p class="cd-status" id="cd-status" role="status" aria-live="polite">Normal decimal display (up to 10 decimal places). The shown number is a rounded approximation; the retained value has not changed.</p>
<noscript><p class="cd-note">This explorer requires JavaScript. The examples and practice below can still be used with a scientific calculator.</p></noscript>
</div>
<p class="cd-note">This is a simplified display model rather than a particular manufacturer's calculator. It uses exact rational arithmetic, shows up to 10 decimal places in Normal mode, 2 decimal places in Fix 2 and 4 significant figures in scientific modes for non-zero values. Physical calculator display limits, settings and labels vary. A real calculator may retain extra digits rather than an unlimited exact result.</p>
<h3>Choose how to record your answer</h3>
<ol class="cd-steps"><li>Read the question: does it require an exact value, ordinary notation, a particular number of decimal places, significant figures, or a unit?</li><li>Interpret the displayed notation before rounding. If a number has a negative exponent, divide by the corresponding power of ten.</li><li>To round to decimal places, count digits after the decimal point, then use the next digit: 5 or more rounds up, 4 or less stays the same.</li><li>Write the requested number of decimal places, including trailing zeros where needed, and write the unit.</li></ol>
<div class="cd-grid">
<div class="cd-card"><strong>To 2 decimal places</strong><div class="cd-screen">18.476</div><p>18.48</p><p class="cd-note">The third decimal digit is 6.</p></div>
<div class="cd-card"><strong>Pounds and pence</strong><div class="cd-screen">4.5</div><p>£4.50</p><p class="cd-note">Use two decimal places.</p></div>
<div class="cd-card"><strong>Exact answer</strong><div class="cd-screen">1/3</div><p>1/3</p><p class="cd-note">Do not replace an exact fraction with a rounded decimal unless required.</p></div>
</div>
<h3>What if the display shows an error?</h3>
<div class="cd-grid">
<div class="cd-card"><strong>Math ERROR</strong><div class="cd-screen">8 ÷ 0</div><p class="cd-note">Division by zero is undefined. Check the numbers and operation rather than writing 0 as the answer.</p></div>
<div class="cd-card"><strong>Syntax ERROR</strong><div class="cd-screen">6 × ÷ 2</div><p class="cd-note">The expression is not entered correctly. Check the operation signs and brackets. Error messages vary by calculator.</p></div>
</div>
<div class="warning"><strong>Common mistake:</strong> copying every displayed digit without checking what the question asks, or re-entering a rounded result to continue a calculation. Interpret the notation, use Ans or memory to retain precision, and round at the end.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall accurate expression entry, decimal place value and rounding to a specified number of decimal places.</p></div>
</div>
<script>
(function(){
'use strict';
const samples={
 'eighth':{expression:'1 ÷ 8',n:1n,d:8n},
 'third':{expression:'1 ÷ 3',n:1n,d:3n},
 'large':{expression:'4200 × 1000',n:4200000n,d:1n},
 'small':{expression:'72 ÷ 1 000 000',n:9n,d:125000n},
 'negative':{expression:'−36 ÷ 100 000',n:-9n,d:25000n},
 'measurement':{expression:'18.476',n:4619n,d:250n},
 'carry':{expression:'9.9996',n:24999n,d:2500n},
 'zero':{expression:'5 − 5',n:0n,d:1n}
};
const minus=s=>s.replace(/-/g,'−');
const exponentText=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]||'⁻').join('');
const abs=n=>n<0n?-n:n;
function rounded(n,d,places){
 const scale=10n**BigInt(places),rem=abs(n)*scale%d;
 let scaled=abs(n)*scale/d;
 if(rem*2n>=d)scaled++;
 return {scaled:n<0n?-scaled:scaled,exact:rem===0n};
}
function decimal(n,d,places,trim=false){
 const {scaled,exact}=rounded(n,d,places),scale=10n**BigInt(places),v=abs(scaled);
 let frac=String(v%scale).padStart(places,'0');
 if(trim)frac=frac.replace(/0+$/,'');
 return {text:minus((scaled<0n?'-':'')+String(v/scale)+(places&&frac?'.'+frac:'')),exact};
}
function sci(n,d){
 if(n===0n)return {coefficient:'0',exponent:0,exact:true};
 let exponent=0,a=abs(n),b=d;
 while(a>=10n*b){b*=10n;exponent++;}
 while(a<b){a*=10n;exponent--;}
 if(n<0n)a=-a;
 const v=rounded(a,b,3);
 if(abs(v.scaled)===10000n){
  return {coefficient:n<0n?'−1.000':'1.000',exponent:exponent+1,exact:v.exact};
 }
 return {coefficient:decimal(a,b,3).text,exponent,exact:v.exact};
}
function display(sample,mode){
 const {n,d}=sample;
 if(mode==='exact')return {text:minus(d===1n?String(n):String(n)+'/'+String(d)),exact:true,explanation:'Exact fraction or whole number.'};
 if(mode==='normal'||mode==='fix'){
  const v=decimal(n,d,mode==='normal'?10:2,mode==='normal');
  return {...v,explanation:mode==='normal'?'Normal decimal display (up to 10 decimal places).':'Fix 2 display (exactly two decimal places).'};
 }
 if(mode==='sci'||mode==='e'){
  const s=sci(n,d);
  if(n===0n)return {text:'0',exact:true,explanation:'Zero has no non-zero normalised standard-form coefficient.'};
  const exp=minus(String(s.exponent));
  return {text:s.coefficient+(mode==='sci'?' × 10'+exponentText(s.exponent):'E'+(s.exponent>=0?'+':'')+exp),exact:s.exact,explanation:mode==='sci'?'Scientific notation, displayed to four significant figures.':'E means “× 10 to the power of”, displayed to four significant figures.'};
 }
 throw Error('Unknown display mode');
}
if(typeof module==='object'&&module.exports)module.exports={samples,display,decimal,sci};
if(typeof document==='undefined')return;
function setup(){
 const panel=document.getElementById('cd-explorer');
 if(!panel||panel.dataset.ready==='true')return;
 const sampleSelect=panel.querySelector('#cd-value'),modeSelect=panel.querySelector('#cd-mode'),output=panel.querySelector('#cd-result'),status=panel.querySelector('#cd-status'),ground=panel.querySelector('#cd-exact');
 if(!sampleSelect||!modeSelect||!output||!status||!ground)return;
 panel.dataset.ready='true';
 function render(){
  const sample=samples[sampleSelect.value],mode=modeSelect.value;
  if(!sample)return;
  const value=display(sample,mode);
  output.textContent=value.text;
  ground.textContent=display(sample,'exact').text;
  status.textContent=value.explanation+' '+(value.exact?'The shown number is exactly equal to the retained value.':'The shown number is a rounded approximation; the retained value has not changed.');
  output.dataset.exact=String(value.exact);
 }
 sampleSelect.addEventListener('change',render);
 modeSelect.addEventListener('change',render);
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
