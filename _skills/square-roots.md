---
layout: skill
title: Square Roots
skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
objective: Find the non-negative number whose square equals a given value, using square number facts, inverse operations and area models.
hero:
  left: √81
  right: '9'
  caption: 9 × 9 = 81
video_id: ''
video_title: Finding square roots
video_plan:
- Recap square numbers and reverse the operation of squaring.
- Use square arrays to represent the square root as the length of one side of a square of known area.
- Read square root notation and recall common square root facts from √0 to √144, extending to √225.
- Distinguish the principal square root from the two solutions of an equation such as x² = 49.
- Use the same inverse relationship for exact square roots of decimals, including √0.81 and √2.25.
- Find missing side lengths and evaluate simple expressions involving square roots.
examples:
- heading: Use a known square number
  prompt: Calculate √64.
  steps:
  - Recall that 8² = 64.
  - The square root symbol asks for the non-negative number whose square is 64.
  - 8 × 8 = 64, so √64 = 8.
  answer: '8'
  note: The square root is not 64 ÷ 2. Squaring and finding the square root are inverse operations for non-negative numbers.
- heading: Find the side of a square
  prompt: A square has area 121 cm². Find its side length.
  steps:
  - Area of a square = side length × side length.
  - Side length = √121.
  - 11 × 11 = 121.
  answer: 11 cm
  note: Area is measured in square centimetres; side length is measured in centimetres.
- heading: Use the correct sign
  prompt: Calculate √49.
  steps:
  - 7² = 49 and (−7)² = 49.
  - The symbol √ means the non-negative square root.
  - Therefore √49 = 7, not −7 or ±7.
  answer: '7'
  note: The equation x² = 49 has two real solutions, but √49 itself has only one value.
- heading: Find an exact decimal square root
  prompt: Calculate √2.25.
  steps:
  - 15² = 225.
  - 1.5 × 1.5 = 2.25.
  - The non-negative number that squares to 2.25 is 1.5.
  answer: '1.5'
  note: Check your answer by squaring it.
diagnostic:
- prompt: What is √36?
  options:
  - text: '18'
    correct: false
    feedback: This divides 36 by 2. Find the number that multiplies by itself to make 36.
  - text: '6'
    correct: true
    feedback: Correct. 6 × 6 = 36.
  - text: −6
    correct: false
    feedback: Although (−6)² = 36, √36 denotes the non-negative root.
  - text: '1296'
    correct: false
    feedback: This is 36², not √36.
- prompt: Which statement is correct?
  options:
  - text: √81 = ±9
    correct: false
    feedback: The radical symbol denotes the non-negative root, 9.
  - text: √81 = −9
    correct: false
    feedback: Although (−9)² = 81, √81 denotes the non-negative root.
  - text: √81 = 9
    correct: true
    feedback: Correct. 9 is non-negative and 9² = 81.
  - text: √81 = 40.5
    correct: false
    feedback: This divides 81 by 2 instead of reversing squaring.
- prompt: A square has area 64 cm². Find its side length.
  options:
  - text: 8 cm
    correct: true
    feedback: Correct. √64 = 8 cm.
  - text: 8 cm²
    correct: false
    feedback: The numerical value is correct, but a length is measured in cm, not cm².
  - text: 32 cm
    correct: false
    feedback: This halves the area instead of finding the square root.
  - text: 16 cm
    correct: false
    feedback: 16 × 16 = 256, not 64.
practice:
- heading: Recall square roots
  items:
  - prompt: Calculate √16.
    answer_type: number
    answer: '4'
    solution: 4 × 4 = 16, so √16 = 4.
  - prompt: Calculate √81.
    answer_type: number
    answer: '9'
    solution: 9 × 9 = 81, so √81 = 9.
  - prompt: Calculate √144.
    answer_type: number
    answer: '12'
    solution: 12 × 12 = 144, so √144 = 12.
  - prompt: Calculate √0.
    answer_type: number
    answer: '0'
    solution: 0 × 0 = 0, so √0 = 0.
- heading: Use inverse operations
  items:
  - prompt: Which is the value of √100?
    answer_type: choice
    choices:
    - −10
    - '10'
    - ±10
    - '50'
    answer: '10'
    solution: The radical symbol gives the non-negative square root. 10² = 100.
  - prompt: A square has an area of 196 cm². Calculate its side length in cm.
    answer_type: number
    answer: '14'
    solution: √196 = 14 because 14 × 14 = 196.
  - prompt: Calculate √64 + √25.
    answer_type: number
    answer: '13'
    solution: √64 = 8 and √25 = 5. 8 + 5 = 13.
  - prompt: Calculate −√121.
    answer_type: number
    answer: '-11'
    solution: First find √121 = 11. The minus sign is outside the radical, so the answer is −11.
- heading: Apply square roots in different contexts
  items:
  - prompt: Calculate √0.49.
    answer_type: number
    answer: '0.7'
    solution: 0.7 × 0.7 = 0.49, so √0.49 = 0.7.
  - prompt: Calculate √6.25.
    answer_type: number
    answer: '2.5'
    solution: 2.5 × 2.5 = 6.25, so √6.25 = 2.5.
  - prompt: A square tile has an area of 0.36 m². Calculate its side length in m.
    answer_type: number
    answer: '0.6'
    solution: √0.36 = 0.6 because 0.6 × 0.6 = 0.36.
  - prompt: A square courtyard has area 169 m². Find its perimeter in metres.
    answer_type: number
    answer: '52'
    solution: The side length is √169 = 13 m. The perimeter is 4 × 13 = 52 m.
challenge:
  prompt: A square garden has an area of 100 m². Its sides are each increased by the same length, making a larger square garden with area 169 m². Find the increase in side length, the increase in perimeter, and the area added.
  answer_type: multi_part
  parts:
  - label: Increase in side length (m)
    answer_type: number
    answer: '3'
  - label: Increase in perimeter (m)
    answer_type: number
    answer: '12'
  - label: Area added (m²)
    answer_type: number
    answer: '69'
  solution: The original side is √100 = 10 m and the new side is √169 = 13 m. The increase is 13 − 10 = 3 m. The perimeters are 40 m and 52 m, so the increase is 12 m. The area added is 169 − 100 = 69 m². Notice that √69 is not the increase in side length.
related:
- kind: Prerequisite
  title: Squares and Square Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--squares-and-square-numbers
  description: Recall square facts and use square arrays.
- kind: Prerequisite
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Understand operations that undo each other.
- kind: Next skill
  title: Cube Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cube-roots
  description: Reverse cubing to find the real cube root.
- kind: Related skill
  title: Estimating Roots and Identifying Perfect Powers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--estimating-roots-and-identifying-perfect-powers
  description: Locate roots between consecutive known powers.
- kind: Related skill
  title: Expressions with Powers and Roots
  skill_id: skill-number--number-sense-and-calculation--order-of-operations--expressions-with-powers-and-roots
  description: Evaluate expressions that include square roots.
- kind: Related skill
  title: Finding Length Scale Factors from Areas and Volumes
  skill_id: skill-geometry-and-measures--congruence-and-similarity--area-and-volume-scale-factors--finding-length-scale-factors-from-areas-and-volumes
  description: Use square roots to reverse an area scale factor.
---
<style>
.rt-card,.rt-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.rt-card h4,.rt-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rt-small{font-size:.88rem;color:#526877}
.rt-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.rt-static-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
.rt-static{border:1px solid #d5e0e8;background:#f7fafb;border-radius:9px;padding:11px 7px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;min-width:0}
.rt-static strong{font-weight:800;color:#23445e;font-variant-numeric:tabular-nums;text-align:center}
.rt-tiles{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(1px,.45vw,3px);width:min(100%,var(--side));aspect-ratio:1;align-content:stretch;justify-content:stretch}
.rt-tile{background:#8dcfc4;border:1px solid #137e74;border-radius:3px;min-width:0;aspect-ratio:1;box-sizing:border-box}
.rt-tile.layer{background:#ffcf85;border-color:#a85f12}
.rt-large-grid{width:min(100%,365px);margin:auto;display:grid;place-items:center;min-height:80px}
.rt-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.rt-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.rt-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.rt-field select,.rt-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.rt-field input[aria-invalid=true]{border:2px solid #a63b25}
.rt-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rt-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rt-btn:disabled{opacity:.5;cursor:not-allowed}
.rt-btn:focus-visible,.rt-choice:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.rt-slider-label{display:flex;justify-content:space-between;align-items:center;font-weight:700;color:#23445e;gap:7px}
.rt-slider{width:100%;accent-color:#08786f;min-height:32px}
.rt-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.rt-box{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:10px 0;min-width:0}
.rt-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.rt-dim{font-size:.88rem;color:#23445e;font-weight:700;margin-top:7px;text-align:center}
.rt-layer-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.rt-swatch{display:inline-block;border:1px solid #137e74;background:#8dcfc4;width:13px;height:13px;border-radius:2px;margin-right:5px;vertical-align:middle}
.rt-swatch.orange{background:#ffcf85;border-color:#a85f12}
.rt-layer-info{background:#f9f4e9;border:1px solid #e4c48a;border-radius:8px;padding:10px;margin:10px 0;color:#734a13}
.rt-layer-info[hidden],.rt-hidden[hidden],.rt-panel[hidden]{display:none!important}
.rt-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.rt-question{font-size:clamp(1.25rem,4vw,1.85rem);color:#23445e;font-weight:800;line-height:1.5;overflow-wrap:anywhere}
.rt-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.rt-feedback[data-state=correct]{color:#075d55}.rt-feedback[data-state=retry]{color:#a63b25}
.rt-choice{font:inherit;font-weight:700;border:1px solid #9bb2c0;background:white;color:#23445e;border-radius:8px;padding:9px 16px;cursor:pointer}
.rt-choice[aria-pressed=true]{border:2px solid #08786f;color:#075d55;background:#e4f4ef;padding:8px 15px}
.rt-fact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(77px,1fr));gap:6px;margin:10px 0}
.rt-fact{padding:9px 5px;border:1px solid #d5e0e8;background:#f7fafb;border-radius:7px;text-align:center;color:#23445e;font-size:.91rem;font-variant-numeric:tabular-nums}
.rt-fact strong{display:block;font-size:1.12rem;color:#075d55}
.rt-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.rt-table{border-collapse:separate;border-spacing:4px;width:100%;font-variant-numeric:tabular-nums;min-width:280px}
.rt-table th,.rt-table td{text-align:center;padding:8px 6px;border-radius:5px;color:#23445e;background:#e9f0f5;font-size:.85rem}
.rt-table td{background:#f7fafb;border:1px solid #d5e0e8}
.rt-table .rt-diff{background:#f9f4e9;color:#734a13;border-color:#e4c48a}
.rt-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.rt-custom summary{cursor:pointer;color:#23445e;font-weight:750}
.rt-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.rt-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
@media(max-width:680px){.rt-layout{grid-template-columns:1fr}.rt-static-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.rt-builder,.rt-panel{padding:10px}.rt-btn{font-size:.87rem}.rt-tile{border-radius:2px}}
@media print{.rt-controls,.rt-slider,.rt-inline-check,.rt-feedback{display:none!important}}
</style>
<style>
.rt-root{display:grid;place-items:center;min-height:205px;padding:8px 0;}
.rt-grid-shell{display:grid;grid-template-columns:25px minmax(0,1fr);grid-template-rows:auto 25px;gap:4px;align-items:center;justify-items:center;width:min(100%,var(--shell,260px));margin:auto;}
.rt-grid-shell .rt-side-y{writing-mode:vertical-rl;transform:rotate(180deg);font-weight:800;color:#075d55;font-size:.88rem}
.rt-grid-shell .rt-side-x{grid-column:2;font-weight:800;color:#075d55;font-size:.88rem}
.rt-grid-shell .rt-tiles{width:100%;gap:2px}
.rt-grid-shell .rt-tile{border-radius:2px}
.rt-zero{border:1px dashed #9bb2c0;color:#526877;padding:20px;text-align:center;border-radius:9px}
.rt-inverse{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;text-align:center;margin:12px 0}
.rt-value{background:#f7fafb;border:1px solid #d5e0e8;padding:12px 5px;border-radius:8px;font-size:clamp(1.1rem,4vw,1.8rem);font-weight:800;color:#23445e}
.rt-arrow{color:#075d55;font-size:.85rem;font-weight:800}
.rt-arrow strong{display:block;font-size:1.3rem}
.rt-reveal-note{background:#e4f4ef;border:1px solid #b6dcd2;border-radius:8px;padding:9px;margin:8px 0}
.rt-math{font-size:1.15em}
@media(max-width:390px){.rt-grid-shell{grid-template-columns:20px minmax(0,1fr)}.rt-grid-shell .rt-tiles{gap:1px}}
</style>

<div class="knowledge-text">
<h3>What is a square root?</h3>
<p>Squaring a number means multiplying it by itself. Finding the square root reverses this process for non-negative numbers. The square root of a non-negative number is the <strong>non-negative number that squares to it</strong>.</p>
<div class="rt-inverse"><div class="rt-value">8</div><div class="rt-arrow">Square<strong>⟶</strong></div><div class="rt-value">64</div><div class="rt-value">8</div><div class="rt-arrow">Square root<strong>⟵</strong></div><div class="rt-value">64</div></div>
<p>We write <math class="rt-math" aria-label="square root of 64"><msqrt><mn>64</mn></msqrt></math> = 8 because 8 × 8 = 64. The symbol √ is called the square root symbol.</p>
<h3>Find a square's side length from its area</h3>
<p>Each model is made of unit squares. The area is the number of unit squares; the side length is the square root of the area.</p>
<div class="rt-static-grid"><div class="rt-static" role="img" aria-label="Square of side 2, area 4"><div class="rt-grid-shell" style="--shell:68px"><span class="rt-side-y">2 units</span><div class="rt-tiles" style="--n:2;--side:34px"><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span></div><span class="rt-side-x">2 units</span></div><strong><math class="rt-math" aria-label="square root of 4"><msqrt><mn>4</mn></msqrt></math> = 2</strong><span class="rt-small">Area = 4 square units</span></div><div class="rt-static" role="img" aria-label="Square of side 3, area 9"><div class="rt-grid-shell" style="--shell:85px"><span class="rt-side-y">3 units</span><div class="rt-tiles" style="--n:3;--side:51px"><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span></div><span class="rt-side-x">3 units</span></div><strong><math class="rt-math" aria-label="square root of 9"><msqrt><mn>9</mn></msqrt></math> = 3</strong><span class="rt-small">Area = 9 square units</span></div><div class="rt-static" role="img" aria-label="Square of side 4, area 16"><div class="rt-grid-shell" style="--shell:102px"><span class="rt-side-y">4 units</span><div class="rt-tiles" style="--n:4;--side:68px"><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span></div><span class="rt-side-x">4 units</span></div><strong><math class="rt-math" aria-label="square root of 16"><msqrt><mn>16</mn></msqrt></math> = 4</strong><span class="rt-small">Area = 16 square units</span></div><div class="rt-static" role="img" aria-label="Square of side 5, area 25"><div class="rt-grid-shell" style="--shell:119px"><span class="rt-side-y">5 units</span><div class="rt-tiles" style="--n:5;--side:85px"><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span></div><span class="rt-side-x">5 units</span></div><strong><math class="rt-math" aria-label="square root of 25"><msqrt><mn>25</mn></msqrt></math> = 5</strong><span class="rt-small">Area = 25 square units</span></div></div>
<div class="rt-builder"><h4>Interactive square-root explorer</h4>
<div class="rt-layout"><div><div class="rt-controls"><label class="rt-field" for="rt-area">Choose the area<select id="rt-area"><option value="0">0 square units</option><option value="1">1 square units</option><option value="4">4 square units</option><option value="9">9 square units</option><option value="16">16 square units</option><option value="25">25 square units</option><option value="36">36 square units</option><option value="49">49 square units</option><option value="64" selected>64 square units</option><option value="81">81 square units</option><option value="100">100 square units</option><option value="121">121 square units</option><option value="144">144 square units</option><option value="169">169 square units</option><option value="196">196 square units</option><option value="225">225 square units</option></select></label><button type="button" class="rt-btn secondary" id="rt-prev">Previous</button><button type="button" class="rt-btn secondary" id="rt-next-area">Next</button></div>
<label class="rt-inline-check"><input type="checkbox" id="rt-hide"> Hide the side length</label>
<div class="rt-card"><p class="rt-small">Area</p><p class="rt-eq" id="rt-display-area">64 square units</p><p class="rt-small">Side length</p><p class="rt-eq" id="rt-display-side">8 units</p></div>
<p class="rt-eq" id="rt-equation" aria-live="polite">√64 = 8</p><p class="rt-reveal-note" id="rt-note">8 × 8 = 64, so √64 = 8.</p></div>
<div class="rt-box"><div class="rt-root" id="rt-grid" role="img" aria-label="8 by 8 square array, area 64 square units."><div class="rt-grid-shell" style="--shell:186px"><span class="rt-side-y">8 units</span><div class="rt-tiles" style="--n:8;--side:152px"><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span><span class="rt-tile" aria-hidden="true"></span></div><span class="rt-side-x">8 units</span></div></div></div></div></div>
<h3>Recall common square roots</h3>
<p>Use the square number facts in reverse. Remember that <math class="rt-math" aria-label="square root of 0"><msqrt><mn>0</mn></msqrt></math> = 0.</p>
<div class="rt-fact-grid"><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 0"><msqrt><mn>0</mn></msqrt></math></span><strong>0</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 1"><msqrt><mn>1</mn></msqrt></math></span><strong>1</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 4"><msqrt><mn>4</mn></msqrt></math></span><strong>2</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 9"><msqrt><mn>9</mn></msqrt></math></span><strong>3</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 16"><msqrt><mn>16</mn></msqrt></math></span><strong>4</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 25"><msqrt><mn>25</mn></msqrt></math></span><strong>5</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 36"><msqrt><mn>36</mn></msqrt></math></span><strong>6</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 49"><msqrt><mn>49</mn></msqrt></math></span><strong>7</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 64"><msqrt><mn>64</mn></msqrt></math></span><strong>8</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 81"><msqrt><mn>81</mn></msqrt></math></span><strong>9</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 100"><msqrt><mn>100</mn></msqrt></math></span><strong>10</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 121"><msqrt><mn>121</mn></msqrt></math></span><strong>11</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 144"><msqrt><mn>144</mn></msqrt></math></span><strong>12</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 169"><msqrt><mn>169</mn></msqrt></math></span><strong>13</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 196"><msqrt><mn>196</mn></msqrt></math></span><strong>14</strong></div><div class="rt-fact"><span><math class="rt-math" aria-label="square root of 225"><msqrt><mn>225</mn></msqrt></math></span><strong>15</strong></div></div>
<h3>Square roots and negative numbers</h3>
<div class="rt-layout"><div class="rt-card"><h4>The square root symbol</h4><p class="rt-eq"><math class="rt-math" aria-label="square root of 49"><msqrt><mn>49</mn></msqrt></math> = 7</p><p>The radical symbol gives the <strong>non-negative</strong> square root. It does not give two answers.</p></div>
<div class="rt-card"><h4>An equation with two solutions</h4><p class="rt-eq">x² = 49</p><p>Both 7 and −7 square to 49. Therefore x = 7 or x = −7. The symbol ± means plus or minus.</p></div></div>
<p>No real number has a negative square. For example, √(−9) has no real value. A minus sign <em>outside</em> the square root is different: −<math class="rt-math" aria-label="square root of 9"><msqrt><mn>9</mn></msqrt></math> = −3.</p>
<h3>Square roots of decimals</h3>
<div class="rt-layout"><div class="rt-card"><h4>Less than one</h4><p class="rt-eq"><math class="rt-math" aria-label="square root of 0.81"><msqrt><mn>0.81</mn></msqrt></math> = 0.9</p><p>0.9 × 0.9 = 0.81. The square root can be greater than the original number when the original number lies between 0 and 1.</p></div><div class="rt-card"><h4>Greater than one</h4><p class="rt-eq"><math class="rt-math" aria-label="square root of 2.25"><msqrt><mn>2.25</mn></msqrt></math> = 1.5</p><p>1.5 × 1.5 = 2.25. Check by squaring the result.</p></div></div>
<details class="rt-custom"><summary>Explore the square root of a custom number</summary><form id="rt-custom-form" novalidate><div class="rt-controls"><label for="rt-custom-input" class="rt-field">Number<input id="rt-custom-input" type="text" inputmode="decimal" placeholder="e.g. 2.25" maxlength="20" autocomplete="off"></label><button class="rt-btn" type="submit">Find square root</button></div></form>
<p class="rt-small">Enter a number from −1,000,000 to 1,000,000 with up to six decimal places. The calculator checks whether the square root is an exact terminating decimal.</p><p id="rt-custom-result" class="rt-eq" aria-live="polite"></p><p id="rt-custom-feedback" class="rt-feedback" role="status"></p></details>
<h3>Practise square-root recall</h3>
<div class="rt-builder"><div class="rt-controls"><label for="rt-mode" class="rt-field">Question type<select id="rt-mode"><option value="root">Recall square roots</option><option value="inverse">Find a square's side length</option><option value="decimal">Decimal square roots</option><option value="mixed">Mixed recall</option></select></label><label for="rt-max" class="rt-field">Whole-number root range<select id="rt-max"><option value="10">0 to 10</option><option value="12" selected>0 to 12</option><option value="15">0 to 15</option></select></label><button class="rt-btn secondary" id="rt-reset" type="button">Reset recall</button></div>
<div class="rt-recall"><p class="rt-small" id="rt-round">Question 1</p><p class="rt-question" id="rt-question" aria-live="polite"></p><form id="rt-number-form" novalidate><div class="rt-controls"><label class="rt-field" for="rt-recall-input">Answer<input id="rt-recall-input" type="text" inputmode="decimal" maxlength="20" autocomplete="off"></label><button type="submit" class="rt-btn" id="rt-num-check">Check answer</button></div></form><p class="rt-feedback" id="rt-feedback" role="status"></p><div class="rt-controls"><button class="rt-btn secondary" id="rt-reveal" type="button">Reveal answer</button><button class="rt-btn" id="rt-next" type="button" disabled>Next question</button></div><p id="rt-score" class="rt-small" aria-live="polite">First answers correct: 0 / 0</p></div>
<p class="rt-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can retry before moving on.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and recall trainer. You can still use the square arrays and square-root facts above.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> dividing by 2, squaring instead of finding the root, giving ± as the value of a square root, or writing square units for a side length.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall squares of whole numbers and understand inverse operations.</p></div>
</div>
<script>
(function(){
'use strict';
const pow=n=>10n**BigInt(n);
function decimal(s){
 s=String(s).trim().replace(/−/g,'-');
 const m=s.match(/^([+-]?)(?:([0-9]{1,12})(?:\.([0-9]{1,12}))?|\.([0-9]{1,12}))$/);if(!m)return null;
 const f=m[3]||m[4]||'';return {n:BigInt((m[2]||'0')+f)*(m[1]==='-'?-1n:1n),p:f.length};
}
function format(n,p){
 const sign=n<0n?'−':'',s=String(n<0n?-n:n).padStart(p+1,'0');
 if(!p)return sign+s;const f=s.slice(-p).replace(/0+$/,'');return sign+s.slice(0,-p)+(f?'.'+f:'');
}
function intRoot(n){
 if(n<0n)throw Error('Square roots are non-negative real numbers.');
 if(n<2n)return n;let lo=0n,hi=n;
 while(hi-lo>1n){const mid=(hi+lo)/2n;if(mid*mid<=n)lo=mid;else hi=mid;}
 return lo;
}
function rootCustom(value){
 const q=decimal(value);if(!q||q.p>6||q.n>1000000n*pow(q.p)||q.n< -1000000n*pow(q.p))throw Error('Enter a number from −1,000,000 to 1,000,000 with up to 6 decimal places.');
 const area=format(q.n,q.p);
 if(q.n<0n)return {area,kind:'negative',formula:'√('+area+') has no real value.',explain:'No real number squared is negative.'};
 const p=q.p+(q.p%2),scaled=q.n*pow(p-q.p),r=intRoot(scaled);
 if(r*r!==scaled)return {area,kind:'nonperfect',formula:'√'+area+' is not a terminating decimal.',explain:'Its exact value can be left as a square root. Estimating non-perfect roots is covered in a later skill.'};
 const root=format(r,p/2);
 return {area,root,kind:'exact',formula:'√'+area+' = '+root,explain:root+' × '+root+' = '+area+', and '+root+' is non-negative.'};
}
function rootModel(area,hide){
 if(!Number.isInteger(area)||area<0||area>225||!Number.isInteger(Math.sqrt(area)))throw Error('Select a square number from 0 to 225.');
 const side=Math.sqrt(area);
 return {area,side,tiles:area,hidden:Boolean(hide),label:hide?'?':String(side)};
}
function questions(mode,range){
 if(!['root','inverse','mixed','decimal'].includes(mode)||!['10','12','15'].includes(range))throw Error('Choose a recall mode and range.');
 const max=Number(range),list=[];
 for(let n=0;n<=max;n++){
  const a=n*n;
  if(mode==='root'||mode==='mixed')list.push({id:'r'+n,type:'number',kind:'root',prompt:'Calculate √'+a+'.',answer:String(n),explain:'√'+a+' = '+n+' because '+n+' × '+n+' = '+a+'.'});
  if(n>0&&(mode==='inverse'||mode==='mixed'))list.push({id:'i'+n,type:'number',kind:'inverse',prompt:'A square has area '+a+' cm². Find its non-negative side length in cm.',answer:String(n),explain:'Side length = √'+a+' = '+n+' cm.'});
 }
 if(mode==='decimal'||mode==='mixed'){
  for(const [area,root] of [['0.01','0.1'],['0.04','0.2'],['0.09','0.3'],['0.16','0.4'],['0.25','0.5'],['0.36','0.6'],['0.49','0.7'],['0.64','0.8'],['0.81','0.9'],['1.21','1.1'],['1.44','1.2'],['2.25','1.5'],['6.25','2.5'],['0.0004','0.02']]){
   list.push({id:'d'+area,type:'number',kind:'root',prompt:'Calculate √'+area+'.',answer:root,explain:root+' × '+root+' = '+area+', so √'+area+' = '+root+'.'});
  }
 }
 return list;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function grade(q,answer){
 const v=decimal(answer),target=decimal(q.answer);
 if(!v)return {status:'empty',message:'Enter a number first.'};
 if(v.n*pow(target.p)===target.n*pow(v.p))return {status:'correct',message:'Correct. '+q.explain};
 return {status:'retry',message:v.n<0n?'The square root symbol means the non-negative root. Try again.':'Not quite. Which non-negative number multiplied by itself gives the value?'};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={decimal,format,intRoot,rootCustom,rootModel,questions,shuffle,grade,scoreAttempt};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function setup(){
 const by=id=>document.getElementById('rt-'+id),area=by('area');if(!area)return;
 const prev=by('prev'),nextArea=by('next-area'),hide=by('hide'),grid=by('grid'),equation=by('equation'),note=by('note'),displayArea=by('display-area'),displaySide=by('display-side'),customForm=by('custom-form'),customInput=by('custom-input'),customResult=by('custom-result'),customFeedback=by('custom-feedback'),mode=by('mode'),max=by('max'),question=by('question'),numberForm=by('number-form'),recallInput=by('recall-input'),numCheck=by('num-check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),feedback=by('feedback'),score=by('score'),progress=by('round');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 function render(){
  const m=rootModel(Number(area.value),hide.checked);displayArea.textContent=m.area+' square units';displaySide.textContent=m.hidden?'? units':m.side+' units';
  prev.disabled=m.side===0;nextArea.disabled=m.side===15;
  equation.textContent='√'+m.area+' = '+m.label;
  note.textContent=m.hidden?'Count the units along one side, or use your square number facts.':m.side+' × '+m.side+' = '+m.area+', so √'+m.area+' = '+m.side+'.';
  grid.replaceChildren();if(!m.area){grid.append(el('div','rt-zero','0 square units'));grid.setAttribute('aria-label','Zero square units');return;}
  const shell=el('div','rt-grid-shell');shell.style.setProperty('--shell',Math.max(84,m.side*19+34)+'px');
  const tiles=el('div','rt-tiles');tiles.style.setProperty('--n',String(m.side));tiles.style.setProperty('--side',Math.max(50,m.side*19)+'px');
  const sideText=m.hidden?'? units':m.side+' units';
  shell.append(el('span','rt-side-y',sideText),tiles,el('span','rt-side-x',sideText));
  for(let i=0;i<m.tiles;i++){const t=el('span','rt-tile');t.setAttribute('aria-hidden','true');tiles.append(t);}grid.append(shell);
  grid.setAttribute('aria-label',m.hidden?'Square array containing '+m.area+' unit squares. Side length hidden.':m.side+' by '+m.side+' square array, area '+m.area+' square units.');
 }
 area.addEventListener('change',render);hide.addEventListener('change',render);
 prev.addEventListener('click',()=>{const n=Math.max(0,Math.sqrt(Number(area.value))-1);area.value=String(n*n);render();});
 nextArea.addEventListener('click',()=>{const n=Math.min(15,Math.sqrt(Number(area.value))+1);area.value=String(n*n);render();});
 customForm.addEventListener('submit',e=>{e.preventDefault();try{const q=rootCustom(customInput.value);customResult.textContent=q.formula;say(customFeedback,q.explain,q.kind==='exact'?'correct':'');customInput.removeAttribute('aria-invalid');}catch(err){say(customFeedback,err.message,'retry');customResult.textContent='';customInput.setAttribute('aria-invalid','true');}});
 customInput.addEventListener('input',()=>{customInput.removeAttribute('aria-invalid');say(customFeedback,'');customResult.textContent='';});
 let pool=[],index=0,q=null,attempted=false,finished=false,stats={attempted:0,correct:0};
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(index+1)+' of '+pool.length;}
 function freeze(state){for(const e of [recallInput,numCheck,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[index];freeze(false);question.textContent=q.prompt;attempted=false;finished=false;recallInput.value='';recallInput.removeAttribute('aria-invalid');say(feedback,'');next.disabled=true;updateScore();}
 function start(){max.disabled=mode.value==='decimal';pool=shuffle(questions(mode.value,max.value));index=0;stats={attempted:0,correct:0};loadQuestion();}
 function submit(){
  if(finished)return;const g=grade(q,recallInput.value);say(feedback,g.message,g.status==='empty'?'retry':g.status);
  if(g.status==='empty')return;
  stats=scoreAttempt(stats,attempted,g.status==='correct');attempted=true;next.disabled=false;updateScore();
  if(g.status==='correct'){finished=true;freeze(true);recallInput.removeAttribute('aria-invalid');}else recallInput.setAttribute('aria-invalid','true');
 }
 numberForm.addEventListener('submit',e=>{e.preventDefault();submit();});
 recallInput.addEventListener('input',()=>{if(!finished){recallInput.removeAttribute('aria-invalid');say(feedback,'');}});
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);recallInput.value=q.answer;recallInput.removeAttribute('aria-invalid');say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value,max.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',start);max.addEventListener('change',start);reset.addEventListener('click',start);
 render();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
