---
layout: skill
title: Cubes and Cube Numbers
skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cubes-and-cube-numbers
objective: Understand cubing as multiplying three copies of the same number, represent cube numbers using layers of unit cubes, and recall and calculate common cubes.
hero:
  left: 4³
  right: '64'
  caption: 4 × 4 × 4 = 64
video_id: ''
video_title: Cubes and cube numbers
video_plan:
- Recap squaring, then explain that cubing uses three equal factors. Contrast 3³, 3² and 3 × 3.
- 'Use a cube made of unit cubes: a 3 by 3 base contains nine cubes per layer and three layers contain 27 cubes.'
- Build the cubes of whole numbers, including 0³; recall facts from 1³ to 10³, extending to 12³.
- Recognise cube numbers by comparing consecutive cubes. Include negative integer cubes.
- Use the sign of a product of three negative factors to explain why (−3)³ = −27.
- Calculate a cube of a decimal and apply cubing to the volume of a cube.
- Investigate numbers that are both squares and cubes.
examples:
- heading: Read and calculate a cube
  prompt: Calculate 4³.
  steps:
  - The index 3 means multiply three copies of the base.
  - 4³ = 4 × 4 × 4.
  - 4 × 4 = 16, then 16 × 4 = 64.
  answer: '64'
  note: 4³ does not mean 4 × 3 or 4².
- heading: Use layers of unit cubes
  prompt: A cube has side length 6 cm. How many 1 cm³ cubes fill it?
  steps:
  - One layer contains 6 × 6 = 36 unit cubes.
  - There are 6 equal layers.
  - 36 × 6 = 216.
  answer: 216 unit cubes
  note: The number of cubes is the volume in cubic centimetres.
- heading: Recognise a cube number
  prompt: Is 125 a cube number?
  steps:
  - Recall 5² = 25.
  - 25 × 5 = 125.
  - Therefore 125 = 5 × 5 × 5 = 5³.
  answer: Yes, 125 = 5³
  note: Compare 125 with nearby cubes 4³ = 64 and 6³ = 216.
- heading: Cube a negative number
  prompt: Calculate (−3)³.
  steps:
  - The brackets show that the base is −3.
  - (−3)³ = (−3) × (−3) × (−3).
  - The first two factors give 9; 9 × (−3) = −27.
  answer: −27
  note: Unlike squaring, cubing a negative number gives a negative result.
diagnostic:
- prompt: What is the value of 5³?
  options:
  - text: '15'
    correct: false
    feedback: This multiplies 5 by 3 rather than multiplying three copies of 5.
  - text: '125'
    correct: true
    feedback: Correct. 5 × 5 × 5 = 125.
  - text: '25'
    correct: false
    feedback: This is 5², not 5³.
  - text: '243'
    correct: false
    feedback: This is 3⁵, not 5³.
- prompt: Which of these is a cube number?
  options:
  - text: '36'
    correct: false
    feedback: 36 is a square number, but it is between 3³ = 27 and 4³ = 64.
  - text: '100'
    correct: false
    feedback: 100 is between 4³ = 64 and 5³ = 125.
  - text: '216'
    correct: true
    feedback: Correct. 216 = 6 × 6 × 6.
  - text: '225'
    correct: false
    feedback: 225 is between 6³ = 216 and 7³ = 343.
- prompt: What is (−4)³?
  options:
  - text: −64
    correct: true
    feedback: Correct. (−4) × (−4) × (−4) = −64.
  - text: '64'
    correct: false
    feedback: This ignores the sign of the third factor.
  - text: −12
    correct: false
    feedback: This multiplies by 3.
  - text: '16'
    correct: false
    feedback: This is (−4)².
practice:
- heading: Calculate and recall cubes
  items:
  - prompt: Calculate 2³.
    answer_type: number
    answer: '8'
    solution: 2³ = 2 × 2 × 2 = 8.
  - prompt: Calculate 5³.
    answer_type: number
    answer: '125'
    solution: 5³ = 5 × 5 × 5 = 125.
  - prompt: Calculate 8³.
    answer_type: number
    answer: '512'
    solution: 8³ = 8 × 8 × 8 = 512.
  - prompt: Calculate 10³.
    answer_type: number
    answer: '1000'
    solution: 10³ = 10 × 10 × 10 = 1000.
- heading: Recognise and use cube numbers
  items:
  - prompt: Which number is both a square number and a cube number?
    answer_type: choice
    choices:
    - '27'
    - '36'
    - '64'
    - '125'
    answer: '64'
    solution: 64 = 8² = 4³, so it is both a square number and a cube number.
  - prompt: Which integer cubed equals −125?
    answer_type: number
    answer: '-5'
    solution: (−5) × (−5) × (−5) = −125, so the required integer is −5.
  - prompt: Calculate 6³ − 6².
    answer_type: number
    answer: '180'
    solution: 6³ = 216 and 6² = 36. 216 − 36 = 180.
  - prompt: Is 200 a cube number?
    answer_type: choice
    choices:
    - 'Yes'
    - 'No'
    answer: 'No'
    solution: 5³ = 125 and 6³ = 216. Since 125 < 200 < 216, 200 is not the cube of an integer.
- heading: Apply cubing in different contexts
  items:
  - prompt: A cube has side length 7 cm. Calculate its volume in cm³.
    answer_type: number
    answer: '343'
    solution: Volume = 7 × 7 × 7 = 343 cm³.
  - prompt: Calculate (−4)³.
    answer_type: number
    answer: '-64'
    solution: (−4) × (−4) × (−4) = −64.
  - prompt: Calculate 0.5³.
    answer_type: number
    answer: '0.125'
    solution: 0.5 × 0.5 = 0.25; 0.25 × 0.5 = 0.125.
  - prompt: A cube of side length 3 cm is replaced by a cube of side length 6 cm. How many times as large is the volume?
    answer_type: number
    answer: '8'
    solution: 3³ = 27 cm³ and 6³ = 216 cm³. 216 ÷ 27 = 8. Doubling each of the three dimensions multiplies the volume by 2 × 2 × 2 = 8.
challenge:
  prompt: 64 is both a cube number and a square number because 4³ = 8² = 64. Find the smallest cube number greater than 64 that is also a square number. Give the number, its positive cube base and its positive square base.
  answer_type: multi_part
  parts:
  - label: Smallest number greater than 64
    answer_type: number
    answer: '729'
  - label: Positive cube base
    answer_type: number
    answer: '9'
  - label: Positive square base
    answer_type: number
    answer: '27'
  solution: 'Check consecutive cubes after 64: 5³ = 125, which is between 11² = 121 and 12² = 144; 6³ = 216 is between 14² = 196 and 15² = 225; 7³ = 343 is between 18² = 324 and 19² = 361; and 8³ = 512 is between 22² = 484 and 23² = 529. Next, 9³ = 729 = 27². Thus 729 is the smallest such number greater than 64.'
related:
- kind: Prerequisite
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Connect repeated multiplication and square arrays.
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Use multiplication facts to calculate cubes.
- kind: Next skill
  title: Square Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
  description: Find the non-negative number whose square equals a given value.
- kind: Related skill
  title: Cube Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cube-roots
  description: Find the integer or real number whose cube equals a given value.
- kind: Related skill
  title: Linking Length and Volume Scale Factors
  skill_id: skill-geometry-and-measures--congruence-and-similarity--area-and-volume-scale-factors--linking-length-and-volume-scale-factors
  description: Understand why the volume scale factor is the cube of the length scale factor.
- kind: Related skill
  title: Square Cube and Triangular Number Sequences
  skill_id: skill-algebra--sequences--other-sequences-and-recurrence-relations--square-cube-and-triangular-number-sequences
  description: Recognise and generate sequences of perfect powers.
---
<style>
.cu-card,.cu-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.cu-card h4,.cu-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.cu-small{font-size:.88rem;color:#526877}
.cu-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.cu-static-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
.cu-static{border:1px solid #d5e0e8;background:#f7fafb;border-radius:9px;padding:11px 7px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;min-width:0}
.cu-static strong{font-weight:800;color:#23445e;font-variant-numeric:tabular-nums;text-align:center}
.cu-tiles{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(1px,.45vw,3px);width:min(100%,var(--side));aspect-ratio:1;align-content:stretch;justify-content:stretch}
.cu-tile{background:#8dcfc4;border:1px solid #137e74;border-radius:3px;min-width:0;aspect-ratio:1;box-sizing:border-box}
.cu-tile.layer{background:#ffcf85;border-color:#a85f12}
.cu-large-grid{width:min(100%,365px);margin:auto;display:grid;place-items:center;min-height:80px}
.cu-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.cu-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.cu-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.cu-field select,.cu-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.cu-field input[aria-invalid=true]{border:2px solid #a63b25}
.cu-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.cu-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.cu-btn:disabled{opacity:.5;cursor:not-allowed}
.cu-btn:focus-visible,.cu-choice:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.cu-slider-label{display:flex;justify-content:space-between;align-items:center;font-weight:700;color:#23445e;gap:7px}
.cu-slider{width:100%;accent-color:#08786f;min-height:32px}
.cu-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.cu-box{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:10px 0;min-width:0}
.cu-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.cu-dim{font-size:.88rem;color:#23445e;font-weight:700;margin-top:7px;text-align:center}
.cu-layer-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.cu-swatch{display:inline-block;border:1px solid #137e74;background:#8dcfc4;width:13px;height:13px;border-radius:2px;margin-right:5px;vertical-align:middle}
.cu-swatch.orange{background:#ffcf85;border-color:#a85f12}
.cu-layer-info{background:#f9f4e9;border:1px solid #e4c48a;border-radius:8px;padding:10px;margin:10px 0;color:#734a13}
.cu-layer-info[hidden],.cu-hidden[hidden],.cu-panel[hidden]{display:none!important}
.cu-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.cu-question{font-size:clamp(1.25rem,4vw,1.85rem);color:#23445e;font-weight:800;line-height:1.5;overflow-wrap:anywhere}
.cu-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.cu-feedback[data-state=correct]{color:#075d55}.cu-feedback[data-state=retry]{color:#a63b25}
.cu-choice{font:inherit;font-weight:700;border:1px solid #9bb2c0;background:white;color:#23445e;border-radius:8px;padding:9px 16px;cursor:pointer}
.cu-choice[aria-pressed=true]{border:2px solid #08786f;color:#075d55;background:#e4f4ef;padding:8px 15px}
.cu-fact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(77px,1fr));gap:6px;margin:10px 0}
.cu-fact{padding:9px 5px;border:1px solid #d5e0e8;background:#f7fafb;border-radius:7px;text-align:center;color:#23445e;font-size:.91rem;font-variant-numeric:tabular-nums}
.cu-fact strong{display:block;font-size:1.12rem;color:#075d55}
.cu-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.cu-table{border-collapse:separate;border-spacing:4px;width:100%;font-variant-numeric:tabular-nums;min-width:280px}
.cu-table th,.cu-table td{text-align:center;padding:8px 6px;border-radius:5px;color:#23445e;background:#e9f0f5;font-size:.85rem}
.cu-table td{background:#f7fafb;border:1px solid #d5e0e8}
.cu-table .cu-diff{background:#f9f4e9;color:#734a13;border-color:#e4c48a}
.cu-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.cu-custom summary{cursor:pointer;color:#23445e;font-weight:750}
.cu-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.cu-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
@media(max-width:680px){.cu-layout{grid-template-columns:1fr}.cu-static-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.cu-builder,.cu-panel{padding:10px}.cu-btn{font-size:.87rem}.cu-tile{border-radius:2px}}
@media print{.cu-controls,.cu-slider,.cu-inline-check,.cu-feedback{display:none!important}}
.cu-canvas{display:block;width:100%;height:auto;max-width:440px;aspect-ratio:16/11;background:#f7fafb;border-radius:8px}
.cu-static .cu-canvas{max-width:200px;background:transparent}
.cu-static-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.cu-view{padding:10px;background:#f7fafb;border:1px solid #d5e0e8;border-radius:9px;margin:10px 0;display:grid;place-items:center;min-width:0}
.cu-layer-grid{width:min(100%,180px);margin:8px auto;display:grid;place-items:center}
.cu-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.cu-metric{border:1px solid #d5e0e8;background:#f7fafb;border-radius:7px;padding:8px;text-align:center;min-width:0}
.cu-metric span{display:block;color:#526877;font-size:.78rem}
.cu-metric strong{display:block;color:#075d55;font-size:clamp(1.1rem,3vw,1.45rem);font-weight:800}
.cu-fact-grid{grid-template-columns:repeat(auto-fit,minmax(80px,1fr))}
@media(max-width:680px){.cu-static-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:360px){.cu-metrics{grid-template-columns:1fr 1fr}.cu-metric:last-child{grid-column:span 2}}
</style>

<div class="knowledge-text">
<h3>What does it mean to cube a number?</h3>
<p>To cube a number, multiply three copies of the same number. The small 3 is the exponent (or index). For example, <strong>3³ = 3 × 3 × 3 = 27</strong>. It does not mean 3 × 3 or multiplying the number by 3.</p>
<p>Cube numbers can be represented using equal-length, equal-width and equal-height arrays of unit cubes. A cube with side length 3 has a 3 by 3 base and 3 layers of 9 unit cubes.</p>
<div class="cu-static-grid"><div class="cu-static"><canvas class="cu-canvas" data-cu-side="1" data-cu-highlight="false" width="240" height="165" role="img" aria-label="1 by 1 by 1 cube, 1 unit cubes">1 × 1 × 1 = 1 unit cubes.</canvas><strong>1³ = 1</strong><span class="cu-small">1 layer of 1</span></div><div class="cu-static"><canvas class="cu-canvas" data-cu-side="2" data-cu-highlight="false" width="240" height="165" role="img" aria-label="2 by 2 by 2 cube, 8 unit cubes">2 × 2 × 2 = 8 unit cubes.</canvas><strong>2³ = 8</strong><span class="cu-small">2 layers of 4</span></div><div class="cu-static"><canvas class="cu-canvas" data-cu-side="3" data-cu-highlight="false" width="240" height="165" role="img" aria-label="3 by 3 by 3 cube, 27 unit cubes">3 × 3 × 3 = 27 unit cubes.</canvas><strong>3³ = 27</strong><span class="cu-small">3 layers of 9</span></div><div class="cu-static"><canvas class="cu-canvas" data-cu-side="4" data-cu-highlight="false" width="240" height="165" role="img" aria-label="4 by 4 by 4 cube, 64 unit cubes">4 × 4 × 4 = 64 unit cubes.</canvas><strong>4³ = 64</strong><span class="cu-small">4 layers of 16</span></div></div>
<h3>See the layers inside a cube</h3>
<div class="cu-card"><div class="cu-layout"><div><h4>One square layer</h4><div class="cu-layer-grid"><div class="cu-tiles" style="--n:3;--side:105px" role="img" aria-label="One 3 by 3 layer of 9 unit cubes"><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span><span class="cu-tile" aria-hidden="true"></span></div></div><p class="cu-dim">3 × 3 = 9 cubes in a layer</p></div><div><h4>Three equal layers</h4><canvas class="cu-canvas" data-cu-side="3" data-cu-highlight="true" width="440" height="302" role="img" aria-label="3 by 3 by 3 cube, 27 unit cubes">3 × 3 × 3 = 27 unit cubes.</canvas><p class="cu-dim">9 × 3 = 27 cubes altogether</p></div></div>
<div class="cu-layer-key"><span><span class="cu-swatch"></span>Previous layers</span><span><span class="cu-swatch orange"></span>Top layer</span></div>
<p>Some cubes inside the completed model are hidden. Counting the cubes in one layer and multiplying by the number of layers counts <strong>all</strong> the cubes, not just the visible faces.</p></div>
<div class="cu-builder" id="cu-builder"><h4>Interactive cube builder</h4><div class="cu-layout">
<div><label class="cu-slider-label" for="cu-slider">Side length <strong id="cu-size">3</strong></label><input id="cu-slider" class="cu-slider" type="range" min="0" max="12" step="1" value="3"><div class="cu-slider-end"><span>0</span><span>12</span></div>
<label class="cu-slider-label" for="cu-layers" style="margin-top:12px">Layers placed <strong id="cu-layers-count">3</strong></label><input id="cu-layers" class="cu-slider" type="range" min="0" max="3" step="1" value="3"><div class="cu-controls"><button id="cu-minus" class="cu-btn secondary" type="button">− Layer</button><button id="cu-plus" class="cu-btn secondary" type="button">+ Layer</button><button id="cu-empty" class="cu-btn secondary" type="button">Empty</button><button id="cu-full" class="cu-btn secondary" type="button">Complete cube</button></div>
<label class="cu-inline-check"><input id="cu-highlight" type="checkbox" checked> Highlight top layer</label><p class="cu-eq" id="cu-equation" aria-live="polite">3³ = 3 × 3 × 3 = 27</p><p id="cu-volume-status" class="cu-small">Complete cube: 3 layers, 9 cubes per layer.</p>
<div class="cu-metrics"><div class="cu-metric"><span>Cubes per layer</span><strong id="cu-area">9</strong></div><div class="cu-metric"><span>Cubes placed</span><strong id="cu-count">27</strong></div><div class="cu-metric"><span>Full cube</span><strong id="cu-full-count">27</strong></div></div><p id="cu-layer-calculation">3 × 3 = 9 cubes in one layer; 9 × 3 = 27 cubes in 3 layers.</p></div>
<div><div class="cu-view"><canvas id="cu-canvas" class="cu-canvas" width="480" height="330" role="img" aria-label="3 by 3 by 3 cube, 27 unit cubes">3 by 3 by 3 cube: 27 unit cubes.</canvas><div class="cu-layer-key" id="cu-layer-key"><span><span class="cu-swatch"></span>Previous layers</span><span><span class="cu-swatch orange"></span>Top layer</span></div></div><div class="cu-box"><h4>One square layer</h4><div id="cu-single-layer" class="cu-layer-grid" role="img" aria-label="Three by three layer"><div class="cu-tiles" style="--n:3;--side:105px" role="img" aria-label="One 3 by 3 layer of 9 unit cubes"><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span><span class="cu-tile layer" aria-hidden="true"></span></div></div></div></div>
</div></div>
<h3>Recall common cube numbers</h3>
<p>Learn the positive cube numbers from 1³ to 10³ and extend to 12³. Remember that 0³ = 0.</p>
<div class="cu-fact-grid"><div class="cu-fact"><span>0³</span><strong>0</strong></div><div class="cu-fact"><span>1³</span><strong>1</strong></div><div class="cu-fact"><span>2³</span><strong>8</strong></div><div class="cu-fact"><span>3³</span><strong>27</strong></div><div class="cu-fact"><span>4³</span><strong>64</strong></div><div class="cu-fact"><span>5³</span><strong>125</strong></div><div class="cu-fact"><span>6³</span><strong>216</strong></div><div class="cu-fact"><span>7³</span><strong>343</strong></div><div class="cu-fact"><span>8³</span><strong>512</strong></div><div class="cu-fact"><span>9³</span><strong>729</strong></div><div class="cu-fact"><span>10³</span><strong>1000</strong></div><div class="cu-fact"><span>11³</span><strong>1331</strong></div><div class="cu-fact"><span>12³</span><strong>1728</strong></div></div>
<p>To recognise a cube number, look for a whole-number base. For example 100 is not a cube number because 4³ = 64 &lt; 100 &lt; 5³ = 125.</p>
<h3>Compare squaring and cubing</h3>
<div class="cu-table-wrap"><table class="cu-table"><thead><tr><th scope="row">Base</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th></tr></thead><tbody><tr><th scope="row">Square (n²)</th><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td></tr><tr><th scope="row">Cube (n³)</th><td>1</td><td>8</td><td>27</td><td>64</td><td>125</td><td>216</td></tr></tbody></table></div>
<p>A cube number can also be a square number: <strong>64 = 4³ = 8²</strong>. Squaring uses two factors; cubing uses three.</p>
<h3>Cubing negative numbers and decimals</h3>
<div class="cu-layout"><div class="cu-card"><h4>Negative cubes</h4><p class="cu-eq">(−3)³ = −27</p><p>Three negative factors give a negative result. Negative integers therefore have negative integer cubes. In contrast, (−3)² = 9.</p></div><div class="cu-card"><h4>Decimal cubes</h4><p class="cu-eq">0.5³ = 0.125</p><p>0.5 × 0.5 × 0.5 = 0.25 × 0.5 = 0.125. A cube number in whole-number recall is an integer raised to the third power; decimal values can be cubed too.</p></div></div>
<details class="cu-custom"><summary>Cube a custom number</summary><form id="cu-custom-form" novalidate><div class="cu-controls"><label class="cu-field" for="cu-custom-input">Number to cube<input id="cu-custom-input" type="text" placeholder="e.g. −2.5" autocomplete="off" maxlength="20"></label><button class="cu-btn" type="submit">Cube it</button></div></form><p class="cu-small">Enter a number from −1000 to 1000 with up to 4 decimal places.</p><p id="cu-custom-result" class="cu-eq" aria-live="polite"></p><p id="cu-custom-feedback" class="cu-feedback" role="status"></p></details>
<h3>Practise cube-number recall</h3>
<div class="cu-builder"><div class="cu-controls"><label class="cu-field" for="cu-mode">Question type<select id="cu-mode"><option value="cube">Calculate the cube</option><option value="identify">Is it a cube number?</option><option value="base">Find the integer base</option><option value="mixed">Mixed recall</option></select></label><label class="cu-field" for="cu-max">Base range<select id="cu-max"><option value="10" selected>0 to 10</option><option value="12">0 to 12</option><option value="signed">−10 to 10 (including negatives)</option></select></label><button id="cu-reset" class="cu-btn secondary" type="button">Reset recall</button></div>
<div class="cu-recall"><p id="cu-round" class="cu-small">Question 1</p><p class="cu-question" id="cu-question" aria-live="polite"></p>
<form id="cu-number-form" class="cu-hidden" novalidate><div class="cu-controls"><label class="cu-field" for="cu-recall-input">Answer<input id="cu-recall-input" type="text" inputmode="text" maxlength="20" autocomplete="off"></label><button class="cu-btn" id="cu-num-check" type="submit">Check answer</button></div></form>
<div id="cu-choice-form" class="cu-hidden" hidden><div class="cu-controls"><button class="cu-choice" id="cu-yes" type="button" aria-pressed="false">Yes</button><button class="cu-choice" id="cu-no" type="button" aria-pressed="false">No</button><button class="cu-btn" id="cu-choice-check" type="button">Check answer</button></div></div>
<p id="cu-feedback" class="cu-feedback" role="status"></p><div class="cu-controls"><button class="cu-btn secondary" id="cu-reveal" type="button">Reveal answer</button><button class="cu-btn" id="cu-next" type="button" disabled>Next question</button></div><p id="cu-score" class="cu-small" aria-live="polite">First answers correct: 0 / 0</p></div>
<p class="cu-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can still retry a wrong answer before moving on.</p></div>
<noscript><p>JavaScript is required for the 3D cube models, interactive builder and recall trainer. Use the layer explanations and cube-number table above instead.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> multiplying by 3 rather than using three equal factors, confusing squares with cubes, counting only the visible faces of a cube, or making the cube of a negative number positive.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplication facts and squares of whole numbers.</p></div>
</div>
<script>
(function(){
'use strict';
const pow=n=>10n**BigInt(n);
const abs=n=>n<0n?-n:n;
function decimal(s){
 s=String(s).trim().replace(/−/g,'-');
 const m=s.match(/^([+-]?)(?:([0-9]{1,12})(?:\.([0-9]{1,12}))?|\.([0-9]{1,12}))$/);if(!m)return null;
 const f=m[3]||m[4]||'';return {n:BigInt((m[2]||'0')+f)*(m[1]==='-'?-1n:1n),p:f.length};
}
function format(n,p){
 const sign=n<0n?'−':'',s=String(abs(n)).padStart(p+1,'0');
 if(!p)return sign+s;const f=s.slice(-p).replace(/0+$/,'');return sign+s.slice(0,-p)+(f?'.'+f:'');
}
function signed(n){return String(n).replace('-','−');}
function baseText(n){return n<0?'('+signed(n)+')':signed(n);}
function cubeCustom(value){
 const q=decimal(value);if(!q||q.p>4||abs(q.n)>1000n*pow(q.p))throw Error('Enter a number between −1000 and 1000 with no more than 4 decimal places.');
 const v=format(q.n,q.p),bracket=q.n<0n?'('+v+')':v,cube=format(q.n*q.n*q.n,q.p*3);
 return {value:v,cube,formula:bracket+'³ = '+bracket+' × '+bracket+' × '+bracket+' = '+cube};
}
function cubeModel(n,k,highlight){
 if(!Number.isInteger(n)||n<0||n>12||!Number.isInteger(k)||k<0||k>n)throw Error('Choose a whole-number side from 0 to 12, and a valid number of layers.');
 return {n,layers:k,area:n*n,cube:n*n*n,count:n*n*k,latest:k?n*n:0,complete:k===n,highlight:Boolean(highlight&&k)};
}
function facePolygons(n,k,w,h,highlight){
 const m=cubeModel(n,k,highlight);if(!n||!k)return [];
 const unit=Math.min((w-48)/(2*n),(h-38)/(n+0.95*k)),a=unit,b=unit*0.5,c=unit*0.95,cy=(h-(2*n*b+k*c))/2+k*c,cx=w/2;
 const p=(x,y,z)=>[cx+(x-y)*a,cy+(x+y)*b-z*c];
 const faces=[];
 // Visible side faces, then the top. Shared projected edges coincide exactly.
 for(const side of ['x','y'])for(let z=0;z<k;z++)for(let i=0;i<n;i++){
  const pts=side==='x'?[p(n,i,z),p(n,i+1,z),p(n,i+1,z+1),p(n,i,z+1)]:[p(i,n,z),p(i+1,n,z),p(i+1,n,z+1),p(i,n,z+1)];
  faces.push({side,layer:z+1,highlight:m.highlight&&z===k-1,points:pts});
 }
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)faces.push({side:'top',layer:k,highlight:m.highlight,points:[p(x,y,k),p(x+1,y,k),p(x+1,y+1,k),p(x,y+1,k)]});
 return faces;
}
function drawCube(canvas,n,k,highlight){
 const ctx=canvas.getContext('2d');if(!ctx)return;const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
 if(!n||!k){ctx.fillStyle='#526877';ctx.font='bold 18px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('0 unit cubes',w/2,h/2);return;}
 ctx.lineJoin='round';ctx.lineWidth=Math.min(1.2,Math.max(.6,180/(n*20)));
 const colours={x:'#429c94',y:'#6bbfb4',top:'#b6e2d8'},orange={x:'#d69542',y:'#f1b661',top:'#ffdb9a'};
 for(const f of facePolygons(n,k,w,h,highlight)){
  ctx.beginPath();f.points.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();ctx.fillStyle=(f.highlight?orange:colours)[f.side];ctx.fill();ctx.strokeStyle=f.highlight?'#985a1e':'#176f69';ctx.stroke();
 }
}
function isCube(n){if(!Number.isSafeInteger(n))return false;return Math.round(Math.cbrt(n))**3===n;}
function questions(mode,range){
 if(!['cube','identify','base','mixed'].includes(mode)||!['10','12','signed'].includes(range))throw Error('Choose a recall mode and range.');
 const max=range==='12'?12:10,min=range==='signed'?-10:0,list=[];
 for(let n=min;n<=max;n++){
  const v=n*n*n,base=baseText(n),cube=signed(v);
  if(mode==='cube'||mode==='mixed')list.push({id:'c'+n,type:'number',kind:'cube',prompt:'Calculate '+base+'³.',answer:String(v),explain:base+'³ = '+base+' × '+base+' × '+base+' = '+cube+'.'});
  if(mode==='base'||mode==='mixed')list.push({id:'b'+n,type:'number',kind:'base',prompt:'Which integer cubed equals '+cube+'?',answer:String(n),explain:base+' × '+base+' × '+base+' = '+cube+', so the integer is '+signed(n)+'.'});
  if(mode==='identify'||mode==='mixed'){
   list.push({id:'y'+n,type:'choice',kind:'identify',prompt:'Is '+cube+' a cube number?',answer:'yes',explain:'Yes. '+base+'³ = '+cube+'.'});
   if(n<max&&!isCube(v+1)){const k=v+1;list.push({id:'n'+k,type:'choice',kind:'identify',prompt:'Is '+signed(k)+' a cube number?',answer:'no',explain:'No. '+signed(k)+' lies between '+base+'³ = '+cube+' and '+baseText(n+1)+'³ = '+signed((n+1)**3)+'.'});}
  }
 }
 return list;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function grade(q,answer){
 if(q.type==='choice'){if(!['yes','no'].includes(answer))return {status:'empty',message:'Choose Yes or No.'};return answer===q.answer?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Think of the consecutive cube numbers.'};}
 const v=decimal(answer);if(!v)return {status:'empty',message:'Enter a number first.'};
 return v.n===BigInt(q.answer)*pow(v.p)?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:q.kind==='cube'?'Not quite. Multiply three copies of the number, not by 3.':'Not quite. Which integer multiplied by itself twice gives the target?'};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={decimal,format,cubeCustom,cubeModel,facePolygons,drawCube,isCube,questions,shuffle,grade,scoreAttempt};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function setup(){
 const by=id=>document.getElementById('cu-'+id),slider=by('slider');if(!slider)return;
 const layerSlider=by('layers'),minus=by('minus'),plus=by('plus'),full=by('full'),empty=by('empty'),size=by('size'),layerCount=by('layers-count'),highlight=by('highlight'),canvas=by('canvas'),eq=by('equation'),status=by('volume-status'),areaMetric=by('area'),countMetric=by('count'),fullMetric=by('full-count'),singleLayer=by('single-layer'),layerCalculation=by('layer-calculation'),layerKey=by('layer-key'),customForm=by('custom-form'),customInput=by('custom-input'),customResult=by('custom-result'),customFeedback=by('custom-feedback'),mode=by('mode'),max=by('max'),question=by('question'),numberForm=by('number-form'),recallInput=by('recall-input'),numCheck=by('num-check'),choiceForm=by('choice-form'),yes=by('yes'),no=by('no'),check=by('choice-check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),feedback=by('feedback'),score=by('score'),progress=by('round');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 for(const c of document.querySelectorAll('canvas[data-cu-side]')){const n=Number(c.dataset.cuSide);drawCube(c,n,n,c.dataset.cuHighlight==='true');}
 function renderCube(){
  const n=Number(slider.value);layerSlider.max=String(n);const k=Math.min(n,Math.max(0,Number(layerSlider.value)));layerSlider.value=String(k);const m=cubeModel(n,k,highlight.checked);
  size.textContent=n;layerCount.textContent=k;slider.setAttribute('aria-valuetext','Side length '+n);layerSlider.setAttribute('aria-valuetext',k+' of '+n+' layers');
  layerSlider.disabled=n===0;minus.disabled=k===0;plus.disabled=k===n;full.disabled=k===n;empty.disabled=k===0;
  areaMetric.textContent=m.area;countMetric.textContent=m.count;fullMetric.textContent=m.cube;
  eq.textContent=m.complete?n+'³ = '+n+' × '+n+' × '+n+' = '+m.cube:n+' × '+n+' × '+k+' = '+m.count;
  status.textContent=m.complete?'Complete cube: '+n+' layers, '+m.area+' cubes per layer.':'Part-built cube: '+k+' of '+n+' layers. '+(n-k)+' more '+(n-k===1?'layer is':'layers are')+' needed.';
  layerCalculation.textContent=n+' × '+n+' = '+m.area+' cubes in one layer; '+m.area+' × '+k+' = '+m.count+' cubes in '+k+' layers.';
  layerKey.hidden=!highlight.checked||k===0;
  canvas.setAttribute('aria-label',n+' by '+n+' base with '+k+' layers, '+m.count+' unit cubes. '+(m.complete?'Complete cube.':'Part-built cube.'));
  drawCube(canvas,n,k,highlight.checked);
  singleLayer.replaceChildren();if(!n)singleLayer.append(el('p','cu-small','0 cubes per layer.'));else{const grid=el('div','cu-tiles');grid.style.setProperty('--n',String(n));grid.style.setProperty('--side',Math.min(180,n*22)+'px');for(let i=0;i<m.area;i++)grid.append(el('span','cu-tile'+(highlight.checked&&k?' layer':'')));singleLayer.append(grid);}
  singleLayer.setAttribute('aria-label',n+' rows of '+n+' units, '+m.area+' cubes in one layer');
 }
 slider.addEventListener('input',()=>{layerSlider.value=slider.value;renderCube();});layerSlider.addEventListener('input',renderCube);highlight.addEventListener('change',renderCube);
 minus.addEventListener('click',()=>{layerSlider.value=String(Math.max(0,Number(layerSlider.value)-1));renderCube();});
 plus.addEventListener('click',()=>{layerSlider.value=String(Math.min(Number(slider.value),Number(layerSlider.value)+1));renderCube();});
 full.addEventListener('click',()=>{layerSlider.value=slider.value;renderCube();});empty.addEventListener('click',()=>{layerSlider.value='0';renderCube();});
 customForm.addEventListener('submit',e=>{e.preventDefault();try{const q=cubeCustom(customInput.value);customResult.textContent=q.formula;say(customFeedback,'');customInput.removeAttribute('aria-invalid');}catch(err){say(customFeedback,err.message,'retry');customResult.textContent='';customInput.setAttribute('aria-invalid','true');}});
 customInput.addEventListener('input',()=>{customInput.removeAttribute('aria-invalid');say(customFeedback,'');customResult.textContent='';});
 let pool=[],index=0,q=null,selected='',attempted=false,finished=false,stats={attempted:0,correct:0};
 function paintChoice(){yes.setAttribute('aria-pressed',String(selected==='yes'));no.setAttribute('aria-pressed',String(selected==='no'));}
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [recallInput,numCheck,yes,no,check,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;selected='';attempted=false;finished=false;recallInput.value='';recallInput.removeAttribute('aria-invalid');paintChoice();say(feedback,'');numberForm.hidden=q.type!=='number';choiceForm.hidden=q.type!=='choice';next.disabled=true;updateScore();}
 function start(){pool=shuffle(questions(mode.value,max.value));index=0;stats={attempted:0,correct:0};loadQuestion();}
 function submit(){
  if(finished)return;
  const g=grade(q,q.type==='choice'?selected:recallInput.value);
  say(feedback,g.message,g.status==='empty'?'retry':g.status);
  if(g.status==='empty')return;
  stats=scoreAttempt(stats,attempted,g.status==='correct');attempted=true;next.disabled=false;updateScore();
  if(g.status==='correct'){finished=true;freeze(true);recallInput.removeAttribute('aria-invalid');}else if(q.type==='number')recallInput.setAttribute('aria-invalid','true');
 }
 function pick(v){if(finished)return;selected=v;paintChoice();say(feedback,'');}
 yes.addEventListener('click',()=>pick('yes'));no.addEventListener('click',()=>pick('no'));check.addEventListener('click',submit);
 numberForm.addEventListener('submit',e=>{e.preventDefault();submit();});
 recallInput.addEventListener('input',()=>{if(!finished){recallInput.removeAttribute('aria-invalid');say(feedback,'');}});
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);if(q.type==='number'){recallInput.value=q.answer.replace('-','−');recallInput.removeAttribute('aria-invalid');}else{selected=q.answer;paintChoice();}say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value,max.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',start);max.addEventListener('change',start);reset.addEventListener('click',start);
 renderCube();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
