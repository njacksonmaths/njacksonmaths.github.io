---
layout: skill
title: Estimating Roots and Identifying Perfect Powers
skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--estimating-roots-and-identifying-perfect-powers
objective: Locate non-perfect square and cube roots between consecutive integers by comparing known powers, and recognise perfect squares and perfect cubes.
hero:
  left: √49
  right: '7'
  caption: 49 < 50 < 64  ⇒  7 < √50 < 8
video_id: ''
video_title: Estimating square and cube roots
video_plan:
- Recall common square and cube numbers, then recognise examples that are perfect squares, perfect cubes, both or neither.
- Compare a positive number with consecutive perfect squares to bound its square root.
- Compare a number with consecutive integer cubes to bound its cube root, including negative radicands.
- Show the power interval and root interval as separate number lines with appropriately scaled positions.
- Refine a root estimate using the powers of consecutive tenths.
- Find the nearest integer by comparing with the power of the halfway root, rather than the arithmetic midpoint of the powers.
examples:
- heading: Bound a square root
  prompt: Between which two consecutive integers is √70?
  steps:
  - Find consecutive squares on either side of 70.
  - 8² = 64 and 9² = 81.
  - 64 < 70 < 81, so 8 < √70 < 9.
  answer: 8 < √70 < 9
  note: Use strict inequalities because 70 is not a perfect square.
- heading: Bound a positive cube root
  prompt: Between which two consecutive integers is ∛100?
  steps:
  - Recall the cubes near 100.
  - 4³ = 64 and 5³ = 125.
  - 64 < 100 < 125, so 4 < ∛100 < 5.
  answer: 4 < ∛100 < 5
  note: Compare cube numbers, not square numbers.
- heading: Bound a negative cube root
  prompt: Between which two consecutive integers is ∛(−40)?
  steps:
  - (−4)³ = −64 and (−3)³ = −27.
  - −64 < −40 < −27.
  - Therefore −4 < ∛(−40) < −3.
  answer: −4 < ∛(−40) < −3
  note: Negative numbers must stay in increasing order. −4 is less than −3.
- heading: Estimate to the nearest integer
  prompt: Estimate √7 to the nearest integer.
  steps:
  - 2² = 4 and 3² = 9, so 2 < √7 < 3.
  - The halfway point between 2 and 3 is 2.5.
  - 2.5² = 6.25. Since 7 > 6.25, √7 > 2.5.
  answer: '3'
  note: Compare 7 with 2.5², not the average of 4 and 9.
diagnostic:
- prompt: Which pair of consecutive integers contains √35?
  options:
  - text: 4 and 5
    correct: false
    feedback: 4² = 16 and 5² = 25. Both are less than 35.
  - text: 5 and 6
    correct: true
    feedback: Correct. 25 < 35 < 36.
  - text: 6 and 7
    correct: false
    feedback: 6² = 36 is already greater than 35.
  - text: 17 and 18
    correct: false
    feedback: This is close to half of 35, not its square root.
- prompt: Which is both a perfect square and a perfect cube?
  options:
  - text: '36'
    correct: false
    feedback: 36 = 6², but 27 < 36 < 64, so it is not a perfect cube.
  - text: '27'
    correct: false
    feedback: 27 = 3³, but 25 < 27 < 36, so it is not a perfect square.
  - text: '64'
    correct: true
    feedback: Correct. 64 = 8² = 4³.
  - text: '100'
    correct: false
    feedback: 100 = 10², but 64 < 100 < 125, so it is not a perfect cube.
- prompt: Which inequality is correct?
  options:
  - text: −4 < ∛(−30) < −3
    correct: true
    feedback: Correct. (−4)³ = −64 and (−3)³ = −27.
  - text: −3 < ∛(−30) < −2
    correct: false
    feedback: −27 is greater than −30 and −8 is greater still.
  - text: 3 < ∛(−30) < 4
    correct: false
    feedback: A negative number has a negative cube root.
  - text: −5 < ∛(−30) < −4
    correct: false
    feedback: −125 and −64 are both less than −30.
practice:
- heading: Identify exact squares and cubes
  items:
  - prompt: Classify 49.
    answer_type: choice
    choices: &id001
    - Square only
    - Cube only
    - Both square and cube
    - Neither
    answer: Square only
    solution: 49 = 7², but 27 < 49 < 64, so 49 is a perfect square only.
  - prompt: Classify 216.
    answer_type: choice
    choices: *id001
    answer: Cube only
    solution: 216 = 6³. Since 196 < 216 < 225, it is not a perfect square.
  - prompt: Classify 729.
    answer_type: choice
    choices: *id001
    answer: Both square and cube
    solution: 729 = 27² = 9³.
  - prompt: Classify 50.
    answer_type: choice
    choices: *id001
    answer: Neither
    solution: 49 < 50 < 64 and 27 < 50 < 64. It is neither a perfect square nor a perfect cube.
- heading: Bound non-perfect roots
  items:
  - prompt: Between which consecutive integers is √30?
    answer_type: multi_part
    parts:
    - label: Lower integer
      answer_type: number
      answer: '5'
    - label: Upper integer
      answer_type: number
      answer: '6'
    solution: 5² = 25 and 6² = 36. Since 25 < 30 < 36, 5 < √30 < 6.
  - prompt: Between which consecutive integers is √150?
    answer_type: multi_part
    parts:
    - label: Lower integer
      answer_type: number
      answer: '12'
    - label: Upper integer
      answer_type: number
      answer: '13'
    solution: 12² = 144 and 13² = 169. Since 144 < 150 < 169, 12 < √150 < 13.
  - prompt: Between which consecutive integers is ∛200?
    answer_type: multi_part
    parts:
    - label: Lower integer
      answer_type: number
      answer: '5'
    - label: Upper integer
      answer_type: number
      answer: '6'
    solution: 5³ = 125 and 6³ = 216. Since 125 < 200 < 216, 5 < ∛200 < 6.
  - prompt: Between which consecutive integers is ∛(−100)?
    answer_type: multi_part
    parts:
    - label: Lower integer
      answer_type: number
      answer: '-5'
    - label: Upper integer
      answer_type: number
      answer: '-4'
    solution: (−5)³ = −125 and (−4)³ = −64. Since −125 < −100 < −64, −5 < ∛(−100) < −4.
- heading: Refine and apply estimates
  items:
  - prompt: Estimate √85 to the nearest integer.
    answer_type: number
    answer: '9'
    solution: 9² = 81 and 10² = 100. The halfway root is 9.5 and 9.5² = 90.25. Since 85 < 90.25, √85 rounds to 9.
  - prompt: Estimate ∛90 to the nearest integer.
    answer_type: number
    answer: '4'
    solution: 4³ = 64 and 5³ = 125. The halfway root is 4.5 and 4.5³ = 91.125. Since 90 < 91.125, ∛90 rounds to 4.
  - prompt: Find two consecutive tenths between which √20 lies.
    answer_type: multi_part
    parts:
    - label: Lower tenth
      answer_type: number
      answer: '4.4'
    - label: Upper tenth
      answer_type: number
      answer: '4.5'
    solution: 4.4² = 19.36 and 4.5² = 20.25. Since 19.36 < 20 < 20.25, 4.4 < √20 < 4.5.
  - prompt: A cube has a volume of 300 cm³. Estimate its edge length to the nearest centimetre.
    answer_type: number
    answer: '7'
    solution: 6³ = 216 and 7³ = 343. The halfway length is 6.5 cm; 6.5³ = 274.625. Since 300 > 274.625, ∛300 rounds to 7 cm.
challenge:
  prompt: A positive integer n is greater than 64 and less than 125. Its square root rounds to 10 to the nearest integer, and its cube root rounds to 5 to the nearest integer. Find the smallest and largest possible values of n, and the number of possible integer values.
  answer_type: multi_part
  parts:
  - label: Smallest possible n
    answer_type: number
    answer: '92'
  - label: Largest possible n
    answer_type: number
    answer: '110'
  - label: Number of possible values
    answer_type: number
    answer: '19'
  solution: 'For √n to round to 10, 9.5 ≤ √n < 10.5, so 90.25 ≤ n < 110.25. For ∛n to round to 5, 4.5 ≤ ∛n < 5.5, so 91.125 ≤ n < 166.375. Combine these with 64 < n < 125: 91.125 ≤ n < 110.25. Thus the integer values go from 92 to 110 inclusive, giving 110 − 92 + 1 = 19 values.'
related:
- kind: Prerequisite
  title: Square Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
  description: Understand the non-negative square root.
- kind: Prerequisite
  title: Cube Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cube-roots
  description: Find positive and negative cube roots.
- kind: Prerequisite
  title: Number Lines
  skill_id: skill-number--number-sense-and-calculation--place-value-and-ordering--number-lines
  description: Locate values on scaled number lines.
- kind: Related skill
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Recall the known perfect squares.
- kind: Related skill
  title: Cubes and Cube Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cubes-and-cube-numbers
  description: Recall the known perfect cubes.
- kind: Related skill
  title: Recognising Irrational Roots
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--recognising-irrational-roots
  description: Distinguish irrational roots from rational roots.
- kind: Next skill
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Begin the index laws by combining powers with a common base.
---
<style>
.er-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.er-card h4,.er-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.er-small{font-size:.88rem;color:#526877}
.er-eq{font-size:clamp(1.05rem,3vw,1.5rem);font-weight:800;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.er-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.er-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.er-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.er-field select,.er-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.er-field input[aria-invalid=true]{border:2px solid #a63b25}
.er-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.er-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.er-btn:disabled{opacity:.5;cursor:not-allowed}
.er-btn:focus-visible,.er-choice:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.er-slider{width:100%;accent-color:#08786f;min-height:32px}
.er-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.er-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.er-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.er-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.er-line{border:1px solid #d5e0e8;border-radius:9px;background:#f7fafb;padding:12px 14px;margin:10px 0;overflow:hidden}
.er-line-title{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:.86rem;font-weight:700;color:#23445e}
.er-line-title strong{color:#075d55;font-size:1.02rem;font-variant-numeric:tabular-nums}
.er-track{position:relative;height:28px;margin:12px 15px 4px;isolation:isolate}
.er-axis{position:absolute;left:0;right:0;top:13px;height:3px;border-radius:2px;background:#2a7f78}
.er-track::before,.er-track::after{content:"";position:absolute;top:7px;width:2px;height:15px;background:#23445e}
.er-track::before{left:0}.er-track::after{right:0}
.er-tick{position:absolute;left:var(--p);top:10px;width:1px;height:9px;background:#8ba6ac;z-index:1}
.er-marker{position:absolute;left:var(--position);top:6px;width:16px;height:16px;border:3px solid #a85f12;background:#ffcf85;box-sizing:border-box;border-radius:50%;transform:translateX(-50%);z-index:2}
.er-endpoints{display:flex;justify-content:space-between;margin:0 4px;font-weight:750;font-variant-numeric:tabular-nums;color:#23445e}
.er-line[data-exact=true] .er-marker{background:#8dcfc4;border-color:#075d55}
.er-tag{display:inline-block;padding:4px 10px;border-radius:20px;background:#e4f4ef;color:#075d55;font-weight:800;font-size:.85rem;border:1px solid #b9dbd2}
.er-tag[data-perfect=false]{background:#f9f4e9;color:#734a13;border-color:#e4c48a}
.er-summary{background:#f7fafb;border:1px solid #d5e0e8;border-radius:9px;padding:12px;margin:10px 0}
.er-summary p{margin:5px 0}
.er-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.er-table{width:100%;border-collapse:separate;border-spacing:4px;font-variant-numeric:tabular-nums;min-width:260px}
.er-table th,.er-table td{text-align:center;background:#e9f0f5;color:#23445e;border-radius:5px;padding:8px 6px;font-size:.85rem}
.er-table td{background:#f7fafb;border:1px solid #d5e0e8}
.er-table .er-em{background:#e4f4ef;color:#075d55;border-color:#b9dbd2;font-weight:800}
.er-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.er-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.5;overflow-wrap:anywhere}
.er-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.er-feedback[data-state=correct]{color:#075d55}.er-feedback[data-state=retry]{color:#a63b25}
.er-choice{font:inherit;font-weight:700;border:1px solid #9bb2c0;background:white;color:#23445e;border-radius:8px;padding:9px 12px;cursor:pointer}
.er-choice[aria-pressed=true]{border:2px solid #08786f;color:#075d55;background:#e4f4ef;padding:8px 11px}
.er-hidden[hidden],.er-marker[hidden],.er-tag[hidden],.er-field[hidden],.er-summary[hidden]{display:none!important}
.er-math{font-size:1.15em}
@media(max-width:680px){.er-layout{grid-template-columns:1fr}}
@media(max-width:480px){.er-builder,.er-card{padding:10px}.er-btn{font-size:.87rem}}
@media print{.er-controls,.er-slider,.er-inline-check,.er-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>Identify perfect squares and perfect cubes</h3>
<p>A perfect square is the square of an integer. A perfect cube is the cube of an integer. Both are examples of integer powers; this skill focuses on identifying squares and cubes.</p>
<div class="er-table-wrap"><table class="er-table"><thead><tr><th scope="row">Base</th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th><th scope="col">8</th><th scope="col">9</th><th scope="col">10</th><th scope="col">11</th><th scope="col">12</th></tr></thead><tbody><tr><th scope="row">Square</th><td>0</td><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td><td>121</td><td>144</td></tr><tr><th scope="row">Cube</th><td>0</td><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td><td>343</td><td>512</td><td>729</td><td>1000</td><td>1331</td><td>1728</td></tr></tbody></table></div>
<div class="er-layout"><div class="er-card"><h4>Square only</h4><p class="er-eq">36 = 6²</p><p>27 &lt; 36 &lt; 64, so 36 is not a perfect cube.</p></div><div class="er-card"><h4>Cube only</h4><p class="er-eq">125 = 5³</p><p>121 &lt; 125 &lt; 144, so 125 is not a perfect square.</p></div><div class="er-card"><h4>Both</h4><p class="er-eq">64 = 8² = 4³</p><p>0 and 1 are also both perfect squares and perfect cubes.</p></div><div class="er-card"><h4>Neither</h4><p class="er-eq">50</p><p>It lies between consecutive square numbers and consecutive cube numbers. It is neither a perfect square nor a perfect cube.</p></div></div>
<h3>Bound a square root using consecutive squares</h3>
<p>For <math class="er-math" aria-label="square root of 50"><msqrt><mn>50</mn></msqrt></math>, find consecutive square numbers that lie below and above 50: 7² = 49 and 8² = 64.</p>
<p class="er-eq">49 &lt; 50 &lt; 64 &nbsp; ⇒ &nbsp; 7 &lt; <math class="er-math" aria-label="square root of 50"><msqrt><mn>50</mn></msqrt></math> &lt; 8</p>
<div class="er-line" data-exact="false" role="img" aria-label="Power scale from 49 to 64; marker at 50"><div class="er-line-title"><span>Power scale</span><strong>50</strong></div><div class="er-track" aria-hidden="true"><div class="er-axis"></div><span class="er-tick" style="--p:10%" aria-hidden="true"></span><span class="er-tick" style="--p:20%" aria-hidden="true"></span><span class="er-tick" style="--p:30%" aria-hidden="true"></span><span class="er-tick" style="--p:40%" aria-hidden="true"></span><span class="er-tick" style="--p:50%" aria-hidden="true"></span><span class="er-tick" style="--p:60%" aria-hidden="true"></span><span class="er-tick" style="--p:70%" aria-hidden="true"></span><span class="er-tick" style="--p:80%" aria-hidden="true"></span><span class="er-tick" style="--p:90%" aria-hidden="true"></span><span class="er-marker" style="--position:6.66667%"></span></div><div class="er-endpoints"><span>49</span><span>64</span></div></div>
<div class="er-line" data-exact="false" role="img" aria-label="Root scale from 7 to 8; marker at √50 ≈ 7.071"><div class="er-line-title"><span>Root scale</span><strong>√50 ≈ 7.071</strong></div><div class="er-track" aria-hidden="true"><div class="er-axis"></div><span class="er-tick" style="--p:10%" aria-hidden="true"></span><span class="er-tick" style="--p:20%" aria-hidden="true"></span><span class="er-tick" style="--p:30%" aria-hidden="true"></span><span class="er-tick" style="--p:40%" aria-hidden="true"></span><span class="er-tick" style="--p:50%" aria-hidden="true"></span><span class="er-tick" style="--p:60%" aria-hidden="true"></span><span class="er-tick" style="--p:70%" aria-hidden="true"></span><span class="er-tick" style="--p:80%" aria-hidden="true"></span><span class="er-tick" style="--p:90%" aria-hidden="true"></span><span class="er-marker" style="--position:7.10678%"></span></div><div class="er-endpoints"><span>7</span><span>8</span></div></div>
<p>The two number lines use different scales. The root is not found by simply transferring the same fractional position from the powers to the roots.</p>
<h3>Bound cube roots, including negative roots</h3>
<div class="er-layout"><div class="er-card"><h4>Positive cube root</h4><p>4³ = 64 and 5³ = 125.</p><p class="er-eq">4 &lt; <math class="er-math" aria-label="cube root of 100"><mroot><mn>100</mn><mn>3</mn></mroot></math> &lt; 5</p></div><div class="er-card"><h4>Negative cube root</h4><p>(−4)³ = −64 and (−3)³ = −27.</p><p class="er-eq">−4 &lt; <math class="er-math" aria-label="cube root of −40"><mroot><mrow><mo>−</mo><mn>40</mn></mrow><mn>3</mn></mroot></math> &lt; −3</p><p>On a number line, −64 comes before −27, so the bounds must be in increasing order.</p></div></div>
<div class="er-builder"><h4>Interactive root estimation explorer</h4><div class="er-controls"><label class="er-field" for="er-kind">Root type<select id="er-kind"><option value="2">Square root</option><option value="3">Cube root (including negatives)</option></select></label><label class="er-field" for="er-value">Number<input id="er-value" type="number" min="0" max="400" step="1" value="50"></label><button class="er-btn secondary" type="button" id="er-previous">−1</button><button class="er-btn secondary" type="button" id="er-next-value">+1</button><button class="er-btn" type="button" id="er-random">Random number</button></div>
<label class="er-small" for="er-slider">Change the number</label><input class="er-slider" type="range" id="er-slider" min="0" max="400" step="1" value="50"><div class="er-slider-end"><span id="er-min">0</span><span id="er-max">400</span></div>
<p id="er-error" class="er-feedback" role="status"></p>
<span class="er-tag" id="er-tag" data-perfect="false">Not a perfect square</span><p id="er-equation" class="er-eq" aria-live="polite">7 &lt; √50 &lt; 8</p><p id="er-powers">7² = 49 &lt; 50 &lt; 64 = 8², so 7 &lt; √50 &lt; 8.</p>
<div class="er-line" id="er-rad-line" data-exact="false" role="img" aria-label="Power scale from 49 to 64; marker at 50"><div class="er-line-title"><span>Power scale</span><strong id="er-rad-title">50</strong></div><div class="er-track" aria-hidden="true"><div class="er-axis"></div><span class="er-tick" style="--p:10%" aria-hidden="true"></span><span class="er-tick" style="--p:20%" aria-hidden="true"></span><span class="er-tick" style="--p:30%" aria-hidden="true"></span><span class="er-tick" style="--p:40%" aria-hidden="true"></span><span class="er-tick" style="--p:50%" aria-hidden="true"></span><span class="er-tick" style="--p:60%" aria-hidden="true"></span><span class="er-tick" style="--p:70%" aria-hidden="true"></span><span class="er-tick" style="--p:80%" aria-hidden="true"></span><span class="er-tick" style="--p:90%" aria-hidden="true"></span><span class="er-marker" id="er-rad-marker" style="--position:6.66667%"></span></div><div class="er-endpoints"><span id="er-rad-start">49</span><span id="er-rad-end">64</span></div></div>
<div class="er-line" id="er-root-line" data-exact="false" role="img" aria-label="Root scale from 7 to 8; marker at √50 ≈ 7.071"><div class="er-line-title"><span>Root scale</span><strong id="er-root-title">√50 ≈ 7.071</strong></div><div class="er-track" aria-hidden="true"><div class="er-axis"></div><span class="er-tick" style="--p:10%" aria-hidden="true"></span><span class="er-tick" style="--p:20%" aria-hidden="true"></span><span class="er-tick" style="--p:30%" aria-hidden="true"></span><span class="er-tick" style="--p:40%" aria-hidden="true"></span><span class="er-tick" style="--p:50%" aria-hidden="true"></span><span class="er-tick" style="--p:60%" aria-hidden="true"></span><span class="er-tick" style="--p:70%" aria-hidden="true"></span><span class="er-tick" style="--p:80%" aria-hidden="true"></span><span class="er-tick" style="--p:90%" aria-hidden="true"></span><span class="er-marker" id="er-root-marker" style="--position:7.10678%"></span></div><div class="er-endpoints"><span id="er-root-start">7</span><span id="er-root-end">8</span></div></div>
<label class="er-inline-check"><input type="checkbox" id="er-show" checked> Show more precise estimate and nearest integer</label>
<div class="er-summary" id="er-details"><p class="er-small">Consecutive tenths</p><p class="er-eq" id="er-tenths">7.0 &lt; √50 &lt; 7.1</p><p id="er-nearest">Nearest integer: 7 (compare 50 with 56.25, the square of 7.5).</p></div><p id="er-classification" class="er-small">Classification: Neither.</p></div>
<h3>Refine an estimate</h3>
<p>To find two consecutive tenths, compare the powers of tenths with the original number. For example, 4.4² = 19.36 and 4.5² = 20.25, so <strong>4.4 &lt; <math class="er-math" aria-label="square root of 20"><msqrt><mn>20</mn></msqrt></math> &lt; 4.5</strong>.</p>
<p>To find the nearest integer, compare the original number with the power of the <strong>halfway point between the two integer roots</strong>. For <math class="er-math" aria-label="square root of 7"><msqrt><mn>7</mn></msqrt></math>, 2² = 4, 3² = 9 and 2.5² = 6.25. Since 7 is greater than 6.25, <math class="er-math" aria-label="square root of 7"><msqrt><mn>7</mn></msqrt></math> is greater than 2.5, so it rounds to 3.</p>
<div class="er-card"><h4>Be careful with midpoint estimates</h4><p>The midpoint of 4 and 9 is 6.5, but the square of the midpoint between 2 and 3 is 2.5² = 6.25. They are not the same. For cube roots, compare with the cube of the midpoint instead.</p></div>
<h3>Practise estimating roots and identifying powers</h3>
<div class="er-builder"><div class="er-controls"><label class="er-field" for="er-mode">Question type<select id="er-mode"><option value="bounds">Find consecutive integer bounds</option><option value="classify">Classify perfect squares and cubes</option><option value="nearest">Estimate to the nearest integer</option><option value="mixed">Mixed practice</option></select></label><button type="button" id="er-reset" class="er-btn secondary">Reset practice</button></div>
<div class="er-recall"><p id="er-round" class="er-small">Question 1</p><p id="er-question" class="er-question" aria-live="polite"></p>
<form id="er-bounds-form" class="er-hidden" novalidate><div class="er-controls"><label class="er-field" for="er-lower">Lower integer<input id="er-lower" type="text" inputmode="text" maxlength="8" autocomplete="off"></label><label class="er-field" for="er-upper">Upper integer<input id="er-upper" type="text" inputmode="text" maxlength="8" autocomplete="off"></label><button type="submit" id="er-bounds-check" class="er-btn">Check answer</button></div></form>
<form id="er-number-form" class="er-hidden" hidden novalidate><div class="er-controls"><label class="er-field" for="er-answer">Nearest integer<input id="er-answer" type="text" inputmode="text" maxlength="8" autocomplete="off"></label><button class="er-btn" id="er-number-check" type="submit">Check answer</button></div></form>
<div class="er-hidden" id="er-choice-form" hidden><div class="er-controls"><button type="button" class="er-choice" id="er-choice-square" data-value="square" aria-pressed="false">Square only</button><button type="button" class="er-choice" id="er-choice-cube" data-value="cube" aria-pressed="false">Cube only</button><button type="button" class="er-choice" id="er-choice-both" data-value="both" aria-pressed="false">Both square and cube</button><button type="button" class="er-choice" id="er-choice-neither" data-value="neither" aria-pressed="false">Neither</button><button class="er-btn" type="button" id="er-choice-check">Check answer</button></div></div>
<p class="er-feedback" id="er-feedback" role="status"></p><div class="er-controls"><button class="er-btn secondary" id="er-reveal" type="button">Reveal answer</button><button class="er-btn" id="er-next" type="button" disabled>Next question</button></div><p id="er-score" class="er-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="er-small">Questions are shuffled without repeats within a round. Revealing an answer counts as an unsuccessful first attempt. You can retry before moving on.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and practice trainer. The examples and diagrams above remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> using squares to estimate cube roots, reversing negative bounds, treating exact roots as lying strictly between consecutive integers, or using the arithmetic midpoint of the powers to round a root.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall square and cube numbers, exact roots and ordering on a number line.</p></div>
</div>
<script>
(function(){
'use strict';
const signed=n=>String(Object.is(n,-0)?0:n).replace('-','−');
const power=(n,p)=>n**p;
const radical=(n,p)=> (p===2?'√':'∛')+(n<0?'('+signed(n)+')':signed(n));
const baseText=n=>n<0?'('+signed(n)+')':signed(n);
const exponent=p=>p===2?'²':'³';
function floorRoot(n,p){
 if(![2,3].includes(p)||!Number.isSafeInteger(n)||(p===2&&n<0))throw Error('Choose a valid radicand.');
 let a=Math.floor(p===2?Math.sqrt(n):Math.cbrt(n));
 while(power(a,p)>n)a--;
 while(power(a+1,p)<=n)a++;
 return a;
}
function analyse(n,p){
 if(!Number.isSafeInteger(n)||![2,3].includes(p)||(p===2&&(n<0||n>1728))||(p===3&&Math.abs(n)>1728))throw Error('Choose an integer in the displayed range.');
 const lo=floorRoot(n,p),perfect=power(lo,p)===n,hi=perfect?lo:lo+1,root=perfect?lo:(p===2?Math.sqrt(n):Math.cbrt(n));
 const lowerPower=power(lo,p),upperPower=power(hi,p);
 const lineLo=perfect?Math.max(p===2?0:-13,lo-1):lo,lineHi=perfect?lo+1:hi,
       linePowerLo=power(lineLo,p),linePowerHi=power(lineHi,p);
 const tenth=floorRoot(n*10**p,p),tenthPerfect=power(tenth,p)===n*10**p,tenthHi=tenthPerfect?tenth:tenth+1;
 const midpoint=(lo+.5)**p,nearest=perfect?lo:(n<midpoint?lo:hi);
 return {n,p,lo,hi,perfect,root,lowerPower,upperPower,lineLo,lineHi,linePowerLo,linePowerHi,radPosition:(n-linePowerLo)/(linePowerHi-linePowerLo),rootPosition:(root-lineLo)/(lineHi-lineLo),tenth,tenthHi,tenthPerfect,nearest,midpoint};
}
function classify(n){
 if(!Number.isSafeInteger(n))throw Error('Enter a whole number.');
 const square=n>=0&&Math.round(Math.sqrt(n))**2===n,cube=Math.round(Math.cbrt(n))**3===n;
 return {square,cube,category:square&&cube?'both':square?'square':cube?'cube':'neither'};
}
const categoryNames={square:'Square only',cube:'Cube only',both:'Both square and cube',neither:'Neither'};
function boundsExplanation(m){
 if(m.perfect)return radical(m.n,m.p)+' = '+signed(m.lo)+', since '+baseText(m.lo)+exponent(m.p)+' = '+signed(m.n)+'.';
 return baseText(m.lo)+exponent(m.p)+' = '+signed(m.lowerPower)+' < '+signed(m.n)+' < '+signed(m.upperPower)+' = '+baseText(m.hi)+exponent(m.p)+', so '+signed(m.lo)+' < '+radical(m.n,m.p)+' < '+signed(m.hi)+'.';
}
function questions(mode){
 if(!['bounds','classify','nearest','mixed'].includes(mode))throw Error('Choose a practice mode.');
 const qs=[];
 if(mode==='bounds'||mode==='nearest'||mode==='mixed'){
  for(const [p,values] of [[2,[2,3,7,10,15,20,26,31,44,55,70,80,101,120,150,190,220,300,390]],[3,[-1001,-513,-345,-130,-65,-26,-9,-2,2,9,20,28,55,75,100,130,200,300,500,900,1001,1600]]]){
   for(const n of values){
    const m=analyse(n,p),rad=radical(n,p),explain=boundsExplanation(m);
    if(mode==='bounds'||mode==='mixed')qs.push({id:'b'+p+':'+n,type:'bounds',prompt:'Between which two consecutive integers is '+rad+'?',answer:[String(m.lo),String(m.hi)],explain});
    if(mode==='nearest'||mode==='mixed')qs.push({id:'n'+p+':'+n,type:'number',prompt:'Estimate '+rad+' to the nearest integer.',answer:String(m.nearest),explain:explain+' The halfway point is '+signed(m.lo+.5)+', whose '+(p===2?'square':'cube')+' is '+signed(m.midpoint)+'. Hence the nearest integer is '+signed(m.nearest)+'.'});
   }
  }
 }
 if(mode==='classify'||mode==='mixed'){
  for(const n of [-125,-64,-27,-25,-8,-1,0,1,4,8,9,16,25,27,32,36,49,64,81,100,121,125,144,216,225,256,343,400,512,729,1000,1728]){
   const c=classify(n);
   const parts=[];
   if(c.square)parts.push(Math.round(Math.sqrt(n))+'² = '+signed(n));
   if(c.cube)parts.push(baseText(Math.round(Math.cbrt(n)))+'³ = '+signed(n));
   if(!c.square)parts.push(n<0?'A negative number cannot be the square of a real number.':boundsExplanation(analyse(n,2)));
   if(!c.cube)parts.push(boundsExplanation(analyse(n,3)));
   qs.push({id:'c'+n,type:'choice',prompt:'Classify '+signed(n)+' as a perfect square, a perfect cube, both or neither.',answer:c.category,explain:categoryNames[c.category]+'. '+parts.join(' ')});
  }
 }
 return qs;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function parseIntAnswer(s){s=String(s).trim().replace(/−/g,'-');return /^[+-]?\d+(?:\.0+)?$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):null;}
function grade(q,answer){
 if(q.type==='choice'){
  if(!Object.hasOwn(categoryNames,answer))return {status:'empty',message:'Choose a category first.'};
  return answer===q.answer?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Check the square facts and cube facts separately.'};
 }
 if(q.type==='bounds'){
  const a=Array.isArray(answer)?answer.map(parseIntAnswer):[];
  if(a.length!==2||a.some(v=>v===null))return {status:'empty',message:'Enter two consecutive whole numbers, smaller first.'};
  if(a[0]===Number(q.answer[0])&&a[1]===Number(q.answer[1]))return {status:'correct',message:'Correct. '+q.explain};
  return {status:'retry',message:a[1]-a[0]!==1?'The bounds should be consecutive integers, with the smaller first.':'Not quite. Compare the powers of your two bounds with the original number.'};
 }
 const a=parseIntAnswer(answer);if(a===null)return {status:'empty',message:'Enter a whole number first.'};
 return a===Number(q.answer)?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Check the power of the halfway point between the consecutive integers.'};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={floorRoot,analyse,classify,questions,shuffle,parseIntAnswer,grade,scoreAttempt,boundsExplanation};
if(typeof document==='undefined')return;
function setup(){
 const by=id=>document.getElementById('er-'+id),kind=by('kind');if(!kind)return;
 const slider=by('slider'),value=by('value'),minLabel=by('min'),maxLabel=by('max'),previous=by('previous'),nextValue=by('next-value'),random=by('random'),show=by('show'),err=by('error'),tag=by('tag'),equation=by('equation'),powers=by('powers'),rootLine=by('root-line'),radLine=by('rad-line'),radStart=by('rad-start'),radEnd=by('rad-end'),rootStart=by('root-start'),rootEnd=by('root-end'),radMarker=by('rad-marker'),rootMarker=by('root-marker'),radTitle=by('rad-title'),rootTitle=by('root-title'),details=by('details'),tenths=by('tenths'),nearest=by('nearest'),checkClass=by('classification');
 const limits=()=>Number(kind.value)===2?[0,400]:[-1728,1728];
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 let current=50;
 function render(){
  const p=Number(kind.value),m=analyse(current,p),[a,b]=limits(),c=classify(current);
  slider.min=value.min=String(a);slider.max=value.max=String(b);slider.value=value.value=String(current);minLabel.textContent=signed(a);maxLabel.textContent=signed(b);
  previous.disabled=current===a;nextValue.disabled=current===b;slider.setAttribute('aria-valuetext',signed(current));value.removeAttribute('aria-invalid');say(err,'');
  tag.textContent=m.perfect?(p===2?'Perfect square':'Perfect cube'):(p===2?'Not a perfect square':'Not a perfect cube');tag.dataset.perfect=String(m.perfect);
  equation.textContent=m.perfect?radical(m.n,p)+' = '+signed(m.lo):signed(m.lo)+' < '+radical(m.n,p)+' < '+signed(m.hi);
  powers.textContent=boundsExplanation(m);
  radStart.textContent=signed(m.linePowerLo);radEnd.textContent=signed(m.linePowerHi);rootStart.textContent=signed(m.lineLo);rootEnd.textContent=signed(m.lineHi);
  radTitle.textContent=signed(current);rootTitle.textContent=m.perfect?radical(m.n,p)+' = '+signed(m.lo):show.checked?radical(m.n,p)+' ≈ '+signed(m.root.toFixed(3)):radical(m.n,p);
  for(const [marker,pos] of [[radMarker,m.radPosition],[rootMarker,m.rootPosition]])marker.style.setProperty('--position',(100*pos)+'%');
  radLine.dataset.exact=rootLine.dataset.exact=String(m.perfect);
  radLine.setAttribute('aria-label','Power number line from '+signed(m.linePowerLo)+' to '+signed(m.linePowerHi)+', marker at '+signed(current));
  rootLine.setAttribute('aria-label','Root number line from '+signed(m.lineLo)+' to '+signed(m.lineHi)+(show.checked||m.perfect?', root '+signed(m.perfect?m.lo:m.root.toFixed(3)):', root lies between the endpoints'));
  rootMarker.hidden=!show.checked&&!m.perfect;
  details.hidden=!show.checked&&!m.perfect;
  tenths.textContent=m.perfect?'Exact root: '+signed(m.lo):signed((m.tenth/10).toFixed(1))+' < '+radical(m.n,p)+' < '+signed((m.tenthHi/10).toFixed(1));
  nearest.textContent='Nearest integer: '+signed(m.nearest)+(m.perfect?'':' (compare '+signed(current)+' with '+signed(m.midpoint)+', the '+(p===2?'square':'cube')+' of '+signed(m.lo+.5)+').');
  checkClass.textContent='Classification: '+categoryNames[c.category]+'.';
 }
 function commit(n){const [a,b]=limits();if(!Number.isInteger(n)||n<a||n>b)return false;current=n;render();return true;}
 kind.addEventListener('change',()=>{const [a,b]=limits();current=Math.min(b,Math.max(a,current));render();});
 slider.addEventListener('input',()=>commit(Number(slider.value)));
 value.addEventListener('change',()=>{if(!value.value.trim()||!commit(Number(value.value))){const [a,b]=limits();say(err,'Enter a whole number from '+signed(a)+' to '+signed(b)+'.','retry');value.setAttribute('aria-invalid','true');}});
 previous.addEventListener('click',()=>commit(current-1));nextValue.addEventListener('click',()=>commit(current+1));random.addEventListener('click',()=>{const [a,b]=limits();commit(a+Math.floor(Math.random()*(b-a+1)));});show.addEventListener('change',render);
 const mode=by('mode'),question=by('question'),boundsForm=by('bounds-form'),numberForm=by('number-form'),choiceForm=by('choice-form'),lower=by('lower'),upper=by('upper'),answer=by('answer'),boundsCheck=by('bounds-check'),numberCheck=by('number-check'),choiceCheck=by('choice-check'),choiceButtons=['square','cube','both','neither'].map(v=>by('choice-'+v)),reveal=by('reveal'),next=by('next'),reset=by('reset'),score=by('score'),progress=by('round'),feedback=by('feedback');
 let pool=[],q=null,index=0,selected='',attempted=false,finished=false,stats={attempted:0,correct:0};
 function paint(){for(const e of choiceButtons)e.setAttribute('aria-pressed',String(e.dataset.value===selected));}
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [lower,upper,answer,boundsCheck,numberCheck,choiceCheck,...choiceButtons,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;attempted=false;finished=false;selected='';lower.value=upper.value=answer.value='';paint();say(feedback,'');boundsForm.hidden=q.type!=='bounds';numberForm.hidden=q.type!=='number';choiceForm.hidden=q.type!=='choice';next.disabled=true;updateScore();}
 function start(){pool=shuffle(questions(mode.value));index=0;stats={attempted:0,correct:0};loadQuestion();}
 function submit(){
  if(finished)return;const g=grade(q,q.type==='choice'?selected:q.type==='bounds'?[lower.value,upper.value]:answer.value);say(feedback,g.message,g.status==='empty'?'retry':g.status);
  if(g.status==='empty')return;stats=scoreAttempt(stats,attempted,g.status==='correct');attempted=true;next.disabled=false;updateScore();if(g.status==='correct'){finished=true;freeze(true);}
 }
 boundsForm.addEventListener('submit',e=>{e.preventDefault();submit();});numberForm.addEventListener('submit',e=>{e.preventDefault();submit();});choiceCheck.addEventListener('click',submit);
 for(const e of choiceButtons)e.addEventListener('click',()=>{if(!finished){selected=e.dataset.value;paint();say(feedback,'');}});
 for(const e of [lower,upper,answer])e.addEventListener('input',()=>{if(!finished)say(feedback,'');});
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);if(q.type==='choice'){selected=q.answer;paint();}else if(q.type==='bounds'){lower.value=q.answer[0].replace('-','−');upper.value=q.answer[1].replace('-','−');}else answer.value=q.answer.replace('-','−');say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',start);reset.addEventListener('click',start);render();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
