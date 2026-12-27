---
layout: skill
title: Squares and Square Numbers
skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
objective: Understand squaring as multiplying a number by itself, represent square numbers using arrays, and recall and calculate common squares.
hero:
  left: 7²
  right: '49'
  caption: 7 × 7 = 49
video_id: ''
video_title: Squares and square numbers
video_plan:
- Use square arrays to explain why 3² means 3 × 3 and equals 9, rather than 3 × 2.
- Build the squares of whole numbers, including 0²; connect the number of rows and columns to the total number of unit squares.
- Recall square numbers from 1² to 15², extending to 20² and 25² when useful.
- Recognise square numbers and explain why non-square numbers lie between consecutive squares.
- Notice that each new row and column adds the next odd number of unit squares, giving a strategy for calculating the next square.
- Calculate the square of a decimal or negative number, and distinguish (−6)² from −6².
examples:
- heading: Read and calculate a square
  prompt: Calculate 7².
  steps:
  - The superscript 2 tells us to multiply the base by itself.
  - 7² = 7 × 7.
  - 7 × 7 = 49.
  answer: '49'
  note: 7² does not mean 7 × 2.
- heading: Use a known square to find the next
  prompt: Calculate 13² using 12² = 144.
  steps:
  - To grow a 12 by 12 square into a 13 by 13 square, add a row of 13 and a column of 12.
  - 13 + 12 = 25 extra unit squares.
  - 144 + 25 = 169.
  answer: '169'
  note: Consecutive square numbers differ by consecutive odd numbers.
- heading: Recognise a square number
  prompt: Is 121 a square number?
  steps:
  - Recall 11 × 11 = 121.
  - The total 121 can be arranged in 11 equal rows of 11.
  - Therefore 121 = 11².
  answer: Yes, 121 = 11²
  note: A square number is the square of a whole number (including zero).
- heading: Square a negative number
  prompt: Calculate (−8)².
  steps:
  - The brackets show that the base is −8.
  - (−8)² = (−8) × (−8).
  - A negative multiplied by a negative is positive.
  answer: '64'
  note: Without brackets, −8² means −(8²) = −64, not (−8)².
diagnostic:
- prompt: What is the value of 6²?
  options:
  - text: '12'
    correct: false
    feedback: This is 6 × 2, not 6 × 6.
  - text: '36'
    correct: true
    feedback: Correct. 6² = 6 × 6 = 36.
  - text: '8'
    correct: false
    feedback: This adds 2 instead of multiplying.
  - text: '216'
    correct: false
    feedback: This is 6 × 6 × 6, not 6².
- prompt: Which of these numbers is a square number?
  options:
  - text: '24'
    correct: false
    feedback: 24 lies between 4² = 16 and 5² = 25.
  - text: '50'
    correct: false
    feedback: 50 lies between 7² = 49 and 8² = 64.
  - text: '81'
    correct: true
    feedback: Correct. 81 = 9 × 9.
  - text: '120'
    correct: false
    feedback: 120 lies between 10² = 100 and 11² = 121.
- prompt: Which calculation is equal to (−4)²?
  options:
  - text: (−4) × (−4) = 16
    correct: true
    feedback: Correct. The base includes the negative sign.
  - text: −(4 × 4) = −16
    correct: false
    feedback: This is −4² without brackets.
  - text: −4 × 2 = −8
    correct: false
    feedback: Squaring does not mean multiplying by 2.
  - text: 4 + 4 = 8
    correct: false
    feedback: Squaring does not mean doubling.
practice:
- heading: Calculate and recall squares
  items:
  - prompt: Calculate 4².
    answer_type: number
    answer: '16'
    solution: 4² = 4 × 4 = 16.
  - prompt: Calculate 9².
    answer_type: number
    answer: '81'
    solution: 9² = 9 × 9 = 81.
  - prompt: Calculate 12².
    answer_type: number
    answer: '144'
    solution: 12² = 12 × 12 = 144.
  - prompt: Calculate 15².
    answer_type: number
    answer: '225'
    solution: 15² = 15 × 15 = 225.
- heading: Recognise and use square numbers
  items:
  - prompt: Which number is a square number?
    answer_type: choice
    choices:
    - '96'
    - '110'
    - '100'
    - '120'
    answer: '100'
    solution: 100 = 10 × 10, so 100 is a square number.
  - prompt: Which non-negative whole number squared equals 196?
    answer_type: number
    answer: '14'
    solution: 14 × 14 = 196, so the required number is 14.
  - prompt: Calculate 11² − 10².
    answer_type: number
    answer: '21'
    solution: 11² = 121 and 10² = 100; the difference is 21. Equivalently, the next layer has 11 + 10 = 21 unit squares.
  - prompt: Which statement is true?
    answer_type: choice
    choices:
    - 8² = 8 × 2
    - 7² = 7 + 7
    - 10² = 20
    - 5² = 5 × 5
    answer: 5² = 5 × 5
    solution: The exponent 2 means multiply the base by itself.
- heading: Apply squaring in different contexts
  items:
  - prompt: A square tile has side length 13 cm. Calculate its area in cm².
    answer_type: number
    answer: '169'
    solution: Area = side × side = 13 × 13 = 169 cm².
  - prompt: Calculate (−7)².
    answer_type: number
    answer: '49'
    solution: (−7)² = (−7) × (−7) = 49.
  - prompt: Calculate 0.6².
    answer_type: number
    answer: '0.36'
    solution: 0.6 × 0.6 = 0.36. Squaring a decimal between 0 and 1 makes it smaller.
  - prompt: Use 20² = 400 to calculate 21².
    answer_type: number
    answer: '441'
    solution: A 21 by 21 array adds 21 + 20 = 41 unit squares to the 20 by 20 array. 400 + 41 = 441.
challenge:
  prompt: 'When a square array of side length n is enlarged to side length n + 1, a row and column of tiles are added. Without calculating both squares separately: find 24² − 23², then find the two consecutive positive whole numbers whose squares differ by 65.'
  answer_type: multi_part
  parts:
  - label: 24² − 23²
    answer_type: number
    answer: '47'
  - label: Smaller whole number
    answer_type: number
    answer: '32'
  - label: Larger whole number
    answer_type: number
    answer: '33'
  solution: 'Growing a 23 by 23 array to a 24 by 24 array adds a row of 24 and a column of 23, so the difference is 24 + 23 = 47. The gap between the squares of consecutive numbers n and n + 1 is n + (n + 1) = 2n + 1. To make a gap of 65, 2n + 1 = 65, hence n = 32. The consecutive numbers are 32 and 33. Check: 33² − 32² = 1089 − 1024 = 65.'
related:
- kind: Prerequisite
  title: Multiplication Facts and Related Division Facts
  skill_id: skill-number--number-sense-and-calculation--multiplication-and-division--multiplication-facts-and-related-division-facts
  description: Recall multiplication facts to calculate common squares.
- kind: Next skill
  title: Cubes and Cube Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cubes-and-cube-numbers
  description: Multiply the same base three times.
- kind: Related skill
  title: Square Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
  description: Find the non-negative number whose square is a given value.
- kind: Related skill
  title: Linking Length and Area Scale Factors
  skill_id: skill-geometry-and-measures--congruence-and-similarity--area-and-volume-scale-factors--linking-length-and-area-scale-factors
  description: Explain why scaling a side length squares the area factor.
---
<style>
.sq-card,.sq-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.sq-card h4,.sq-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.sq-small{font-size:.88rem;color:#526877}
.sq-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.sq-static-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
.sq-static{border:1px solid #d5e0e8;background:#f7fafb;border-radius:9px;padding:11px 7px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;min-width:0}
.sq-static strong{font-weight:800;color:#23445e;font-variant-numeric:tabular-nums;text-align:center}
.sq-tiles{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(1px,.45vw,3px);width:min(100%,var(--side));aspect-ratio:1;align-content:stretch;justify-content:stretch}
.sq-tile{background:#8dcfc4;border:1px solid #137e74;border-radius:3px;min-width:0;aspect-ratio:1;box-sizing:border-box}
.sq-tile.layer{background:#ffcf85;border-color:#a85f12}
.sq-large-grid{width:min(100%,365px);margin:auto;display:grid;place-items:center;min-height:80px}
.sq-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.sq-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.sq-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.sq-field select,.sq-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.sq-field input[aria-invalid=true]{border:2px solid #a63b25}
.sq-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.sq-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.sq-btn:disabled{opacity:.5;cursor:not-allowed}
.sq-btn:focus-visible,.sq-choice:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.sq-slider-label{display:flex;justify-content:space-between;align-items:center;font-weight:700;color:#23445e;gap:7px}
.sq-slider{width:100%;accent-color:#08786f;min-height:32px}
.sq-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.sq-box{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:10px 0;min-width:0}
.sq-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.sq-dim{font-size:.88rem;color:#23445e;font-weight:700;margin-top:7px;text-align:center}
.sq-layer-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.sq-swatch{display:inline-block;border:1px solid #137e74;background:#8dcfc4;width:13px;height:13px;border-radius:2px;margin-right:5px;vertical-align:middle}
.sq-swatch.orange{background:#ffcf85;border-color:#a85f12}
.sq-layer-info{background:#f9f4e9;border:1px solid #e4c48a;border-radius:8px;padding:10px;margin:10px 0;color:#734a13}
.sq-layer-info[hidden],.sq-hidden[hidden],.sq-panel[hidden]{display:none!important}
.sq-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.sq-question{font-size:clamp(1.25rem,4vw,1.85rem);color:#23445e;font-weight:800;line-height:1.5;overflow-wrap:anywhere}
.sq-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.sq-feedback[data-state=correct]{color:#075d55}.sq-feedback[data-state=retry]{color:#a63b25}
.sq-choice{font:inherit;font-weight:700;border:1px solid #9bb2c0;background:white;color:#23445e;border-radius:8px;padding:9px 16px;cursor:pointer}
.sq-choice[aria-pressed=true]{border:2px solid #08786f;color:#075d55;background:#e4f4ef;padding:8px 15px}
.sq-fact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(77px,1fr));gap:6px;margin:10px 0}
.sq-fact{padding:9px 5px;border:1px solid #d5e0e8;background:#f7fafb;border-radius:7px;text-align:center;color:#23445e;font-size:.91rem;font-variant-numeric:tabular-nums}
.sq-fact strong{display:block;font-size:1.12rem;color:#075d55}
.sq-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.sq-table{border-collapse:separate;border-spacing:4px;width:100%;font-variant-numeric:tabular-nums;min-width:280px}
.sq-table th,.sq-table td{text-align:center;padding:8px 6px;border-radius:5px;color:#23445e;background:#e9f0f5;font-size:.85rem}
.sq-table td{background:#f7fafb;border:1px solid #d5e0e8}
.sq-table .sq-diff{background:#f9f4e9;color:#734a13;border-color:#e4c48a}
.sq-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.sq-custom summary{cursor:pointer;color:#23445e;font-weight:750}
.sq-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.sq-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
@media(max-width:680px){.sq-layout{grid-template-columns:1fr}.sq-static-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.sq-builder,.sq-panel{padding:10px}.sq-btn{font-size:.87rem}.sq-tile{border-radius:2px}}
@media print{.sq-controls,.sq-slider,.sq-inline-check,.sq-feedback{display:none!important}}
</style>

<div class="knowledge-text">
<h3>What does it mean to square a number?</h3>
<p>To square a number, multiply it by itself. The small 2 is an exponent (or index); it tells you there are two equal factors. For example, <strong>3² = 3 × 3 = 9</strong>. It does not mean 3 × 2.</p>
<p>Square numbers can be arranged in square arrays: the same number of rows as columns. The total number of unit squares is the square number.</p>
<div class="sq-static-grid"><div class="sq-static"><div class="sq-tiles" style="--n:1;--side:24px" role="img" aria-label="1 by 1 square with 1 unit squares"><span class="sq-tile" aria-hidden="true"></span></div><strong>1² = 1</strong></div><div class="sq-static"><div class="sq-tiles" style="--n:2;--side:48px" role="img" aria-label="2 by 2 square with 4 unit squares"><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span></div><strong>2² = 4</strong></div><div class="sq-static"><div class="sq-tiles" style="--n:3;--side:72px" role="img" aria-label="3 by 3 square with 9 unit squares"><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span></div><strong>3² = 9</strong></div><div class="sq-static"><div class="sq-tiles" style="--n:4;--side:96px" role="img" aria-label="4 by 4 square with 16 unit squares"><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span></div><strong>4² = 16</strong></div></div>
<h3>Recall common square numbers</h3>
<p>Learn the squares from 1² to 15². Include zero: 0² = 0. The sequence of positive square numbers begins 1, 4, 9, 16, 25, …</p>
<div class="sq-fact-grid"><div class="sq-fact"><span>0²</span><strong>0</strong></div><div class="sq-fact"><span>1²</span><strong>1</strong></div><div class="sq-fact"><span>2²</span><strong>4</strong></div><div class="sq-fact"><span>3²</span><strong>9</strong></div><div class="sq-fact"><span>4²</span><strong>16</strong></div><div class="sq-fact"><span>5²</span><strong>25</strong></div><div class="sq-fact"><span>6²</span><strong>36</strong></div><div class="sq-fact"><span>7²</span><strong>49</strong></div><div class="sq-fact"><span>8²</span><strong>64</strong></div><div class="sq-fact"><span>9²</span><strong>81</strong></div><div class="sq-fact"><span>10²</span><strong>100</strong></div><div class="sq-fact"><span>11²</span><strong>121</strong></div><div class="sq-fact"><span>12²</span><strong>144</strong></div><div class="sq-fact"><span>13²</span><strong>169</strong></div><div class="sq-fact"><span>14²</span><strong>196</strong></div><div class="sq-fact"><span>15²</span><strong>225</strong></div></div>
<p>Two other useful facts are <strong>20² = 400</strong> and <strong>25² = 625</strong>. Each number in the list is the square of a whole number. A number such as 30 is not a square number because 25 &lt; 30 &lt; 36; it lies between two consecutive squares.</p>
<h3>Grow a square array</h3>
<div class="sq-card">
<div class="sq-layout"><div><h4>4 × 4</h4><div style="display:grid;place-items:center"><div class="sq-tiles" style="--n:4;--side:96px" role="img" aria-label="4 by 4 square with 16 unit squares"><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span></div></div><p class="sq-dim">16 unit squares</p></div><div><h4>5 × 5</h4><div style="display:grid;place-items:center"><div class="sq-tiles" style="--n:5;--side:120px" role="img" aria-label="5 by 5 square with 25 unit squares, 9 highlighted new squares"><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span></div></div><p class="sq-dim">16 existing + 9 new = 25</p></div></div>
<div class="sq-layer-key"><span><span class="sq-swatch"></span>Existing square</span><span><span class="sq-swatch orange"></span>New row and column</span></div>
<p>To grow the 4 by 4 square into a 5 by 5 square, add a row of 5 and a column of 4 (do not count the corner twice). That is 9 extra unit squares. So 5² = 4² + 9 = 25.</p>
<div class="sq-table-wrap"><table class="sq-table"><thead><tr><th scope="row">Side length</th><th scope="col">0</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th></tr></thead><tbody><tr><th scope="row">Square number</th><td>0</td><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td></tr><tr><th scope="row">New unit squares</th><td>—</td><td class="sq-diff">+1</td><td class="sq-diff">+3</td><td class="sq-diff">+5</td><td class="sq-diff">+7</td><td class="sq-diff">+9</td><td class="sq-diff">+11</td></tr></tbody></table></div>
<p>The differences are consecutive odd numbers. The new layer needed to grow from side length n − 1 to n contains n + (n − 1) = 2n − 1 tiles.</p>
</div>
<div class="sq-builder" id="sq-builder">
<h4>Interactive square builder</h4>
<div class="sq-layout">
<div><label class="sq-slider-label" for="sq-slider">Side length <strong id="sq-size">5</strong></label><input id="sq-slider" class="sq-slider" type="range" min="0" max="20" step="1" value="5"><div class="sq-slider-end"><span>0</span><span>20</span></div><div class="sq-controls"><button class="sq-btn secondary" id="sq-minus" type="button" aria-label="Decrease side length">− 1</button><button id="sq-plus" class="sq-btn secondary" type="button" aria-label="Increase side length">+ 1</button></div><label class="sq-inline-check"><input id="sq-layer" type="checkbox" checked> Highlight the newly added layer</label><p class="sq-eq" id="sq-equation" aria-live="polite">5² = 5 × 5 = 25</p><div class="sq-layer-info" id="sq-layer-info"><strong>Previous square + new layer</strong><p id="sq-layer-calculation">16 + 9 = 25</p></div></div>
<div class="sq-box"><div id="sq-array" class="sq-large-grid" role="img" aria-label="Five by five square array"><div class="sq-tiles" style="--n:5;--side:150px" role="img" aria-label="5 by 5 square with 25 unit squares, 9 highlighted new squares"><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span><span class="sq-tile layer" aria-hidden="true"></span></div></div><p class="sq-dim" id="sq-dimension">5 rows × 5 columns</p><div class="sq-layer-key" id="sq-layer-key"><span><span class="sq-swatch"></span>Previous square</span><span><span class="sq-swatch orange"></span>New layer</span></div></div>
</div>
</div>
<h3>Square numbers and squared values</h3>
<div class="sq-layout">
<div class="sq-card"><h4>Squaring negative numbers</h4><p class="sq-eq">(−5)² = 25</p><p>Both factors are negative, so their product is positive. Brackets matter: −5² means −(5²) = −25.</p></div>
<div class="sq-card"><h4>Squaring decimals</h4><p class="sq-eq">0.4² = 0.16</p><p>Multiply 0.4 × 0.4. The square of a number between 0 and 1 is smaller than the original number.</p></div>
</div>
<p>We can square any number in these examples, but the term <strong>square number</strong> usually refers to a whole number that is the square of a whole number. For instance, 25 is a square number; 0.16 is a squared decimal value, not a whole-number square.</p>
<details class="sq-custom"><summary>Square a custom number</summary><form id="sq-custom-form" novalidate><div class="sq-controls"><label class="sq-field" for="sq-custom-input">Number to square<input id="sq-custom-input" type="text" placeholder="e.g. −3.5" autocomplete="off" maxlength="20"></label><button class="sq-btn" type="submit">Square it</button></div></form><p class="sq-small">Enter a number from −1000 to 1000 with up to 4 decimal places.</p><p id="sq-custom-result" class="sq-eq" aria-live="polite"></p><p id="sq-custom-feedback" class="sq-feedback" role="status"></p></details>
<h3>Practise square-number recall</h3>
<div class="sq-builder">
<div class="sq-controls"><label class="sq-field" for="sq-mode">Question type<select id="sq-mode"><option value="square">Calculate the square</option><option value="identify">Is it a square number?</option><option value="base">Find the non-negative base</option><option value="mixed">Mixed recall</option></select></label><label class="sq-field" for="sq-max">Range<select id="sq-max"><option value="12">0²–12²</option><option value="15" selected>0²–15²</option><option value="20">0²–20²</option></select></label><button id="sq-reset" class="sq-btn secondary" type="button">Reset recall</button></div>
<div class="sq-recall"><p id="sq-round" class="sq-small">Question 1</p><p class="sq-question" id="sq-question" aria-live="polite"></p>
<form id="sq-number-form" class="sq-hidden" novalidate><div class="sq-controls"><label class="sq-field" for="sq-recall-input">Answer<input id="sq-recall-input" type="text" inputmode="numeric" maxlength="20" autocomplete="off"></label><button class="sq-btn" id="sq-num-check" type="submit">Check answer</button></div></form>
<div id="sq-choice-form" class="sq-hidden" hidden><div class="sq-controls"><button class="sq-choice" id="sq-yes" type="button" aria-pressed="false">Yes</button><button class="sq-choice" id="sq-no" type="button" aria-pressed="false">No</button><button class="sq-btn" id="sq-choice-check" type="button">Check answer</button></div></div>
<p id="sq-feedback" class="sq-feedback" role="status"></p><div class="sq-controls"><button class="sq-btn secondary" id="sq-reveal" type="button">Reveal answer</button><button class="sq-btn" id="sq-next" type="button" disabled>Next question</button></div><p id="sq-score" class="sq-small" aria-live="polite">First answers correct: 0 / 0</p></div>
<p class="sq-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can still retry a wrong answer before moving on.</p>
</div>
<noscript><p>JavaScript is required for the square builder and recall trainer. Use the visual models and square-number table above instead.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> doubling instead of squaring, treating the exponent as an ordinary multiplier, confusing square numbers with even numbers, or forgetting brackets when squaring a negative number.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplication facts and the meaning of equal groups in an array.</p></div>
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
function squareCustom(value){
 const q=decimal(value);if(!q||q.p>4||abs(q.n)>1000n*pow(q.p))throw Error('Enter a number between −1000 and 1000 with no more than 4 decimal places.');
 const v=format(q.n,q.p),bracket=q.n<0n?'('+v+')':v,sq=format(q.n*q.n,q.p*2);
 return {value:v,square:sq,formula:bracket+'² = '+bracket+' × '+bracket+' = '+sq};
}
function arrayModel(n,highlight){
 if(!Number.isInteger(n)||n<0||n>20)throw Error('Choose a whole number from 0 to 20.');
 return {n,square:n*n,previous:n?((n-1)*(n-1)):0,added:n?2*n-1:0,tiles:Array.from({length:n*n},(_,i)=>highlight&&((Math.floor(i/n)===n-1)||(i%n===n-1)))};
}
function isSquare(n){return Number.isSafeInteger(n)&&n>=0&&Number.isInteger(Math.sqrt(n));}
function questions(mode,max){
 if(!['square','identify','base','mixed'].includes(mode)||![12,15,20].includes(max))throw Error('Choose a recall mode and range.');
 const list=[];
 for(let n=0;n<=max;n++){
  if(mode==='square'||mode==='mixed')list.push({id:'s'+n,type:'number',kind:'square',prompt:'Calculate '+n+'².',answer:String(n*n),explain:n+'² = '+n+' × '+n+' = '+n*n+'.'});
  if(mode==='base'||mode==='mixed')list.push({id:'b'+n,type:'number',kind:'base',prompt:'Which non-negative whole number squared equals '+n*n+'?',answer:String(n),explain:n+' × '+n+' = '+n*n+', so the non-negative whole number is '+n+'.'});
  if(mode==='identify'||mode==='mixed'){
   list.push({id:'y'+n,type:'choice',kind:'identify',prompt:'Is '+n*n+' a square number?',answer:'yes',explain:'Yes. '+n+' × '+n+' = '+n*n+'.'});
   if(n>=1&&n<max){const v=n*n+1;list.push({id:'n'+v,type:'choice',kind:'identify',prompt:'Is '+v+' a square number?',answer:'no',explain:'No. '+v+' lies between '+n+'² = '+n*n+' and '+(n+1)+'² = '+(n+1)*(n+1)+'.'});}
  }
 }
 return list;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function grade(q,answer){
 if(q.type==='choice'){if(!['yes','no'].includes(answer))return {status:'empty',message:'Choose Yes or No.'};return answer===q.answer?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Think of the consecutive square numbers.'};}
 const v=decimal(answer);if(!v)return {status:'empty',message:'Enter a number first.'};
 return v.n===BigInt(q.answer)*pow(v.p)?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:q.kind==='square'?'Not quite. Multiply the number by itself (not by 2).':'Not quite. Which whole number multiplied by itself gives the target?'};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={decimal,format,squareCustom,arrayModel,isSquare,questions,shuffle,grade,scoreAttempt};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function setup(){
 const by=id=>document.getElementById('sq-'+id),slider=by('slider');if(!slider)return;
 const minus=by('minus'),plus=by('plus'),size=by('size'),layer=by('layer'),array=by('array'),eq=by('equation'),side=by('dimension'),layerInfo=by('layer-info'),layerCalculation=by('layer-calculation'),layerKey=by('layer-key'),customForm=by('custom-form'),customInput=by('custom-input'),customResult=by('custom-result'),customFeedback=by('custom-feedback'),mode=by('mode'),max=by('max'),question=by('question'),numberForm=by('number-form'),recallInput=by('recall-input'),numCheck=by('num-check'),choiceForm=by('choice-form'),yes=by('yes'),no=by('no'),check=by('choice-check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),feedback=by('feedback'),score=by('score'),progress=by('round');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function renderArray(){
  const n=Number(slider.value),m=arrayModel(n,layer.checked);size.textContent=n;slider.setAttribute('aria-valuetext',n+' rows and '+n+' columns');minus.disabled=n===0;plus.disabled=n===20;
  eq.textContent=n+'² = '+n+' × '+n+' = '+m.square;side.textContent=n===0?'No unit squares':' '+n+' rows × '+n+' columns';
  array.replaceChildren();
  if(n===0){array.append(el('p','sq-small','A square with side length 0 contains 0 units.'));array.setAttribute('aria-label','Zero square units');}
  else{
   const grid=el('div','sq-tiles');grid.style.setProperty('--n',String(n));grid.style.setProperty('--side',Math.min(365,n*30)+'px');
   for(const marked of m.tiles){const tile=el('span','sq-tile'+(marked?' layer':''));tile.setAttribute('aria-hidden','true');grid.append(tile);}array.append(grid);
   array.setAttribute('aria-label',n+' by '+n+' square array, '+m.square+' units'+(layer.checked?', including '+m.added+' new units':''));
  }
  layerInfo.hidden=!layer.checked||n===0;layerKey.hidden=!layer.checked||n===0;
  layerCalculation.textContent=n?m.previous+' + '+m.added+' = '+m.square:'';
 }
 slider.addEventListener('input',renderArray);layer.addEventListener('change',renderArray);
 minus.addEventListener('click',()=>{slider.value=String(Math.max(0,Number(slider.value)-1));renderArray();});
 plus.addEventListener('click',()=>{slider.value=String(Math.min(20,Number(slider.value)+1));renderArray();});
 customForm.addEventListener('submit',e=>{e.preventDefault();try{const q=squareCustom(customInput.value);customResult.textContent=q.formula;say(customFeedback,'');customInput.removeAttribute('aria-invalid');}catch(err){say(customFeedback,err.message,'retry');customResult.textContent='';customInput.setAttribute('aria-invalid','true');}});
 customInput.addEventListener('input',()=>{customInput.removeAttribute('aria-invalid');say(customFeedback,'');customResult.textContent='';});
 let pool=[],index=0,q=null,selected='',attempted=false,finished=false,stats={attempted:0,correct:0};
 function paintChoice(){yes.setAttribute('aria-pressed',String(selected==='yes'));no.setAttribute('aria-pressed',String(selected==='no'));}
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [recallInput,numCheck,yes,no,check,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;selected='';attempted=false;finished=false;recallInput.value='';recallInput.removeAttribute('aria-invalid');paintChoice();say(feedback,'');numberForm.hidden=q.type!=='number';choiceForm.hidden=q.type!=='choice';next.disabled=true;updateScore();}
 function start(){pool=shuffle(questions(mode.value,Number(max.value)));index=0;stats={attempted:0,correct:0};loadQuestion();}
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
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);if(q.type==='number'){recallInput.value=q.answer;recallInput.removeAttribute('aria-invalid');}else{selected=q.answer;paintChoice();}say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value,Number(max.value)));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',start);max.addEventListener('change',start);reset.addEventListener('click',start);
 renderArray();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
