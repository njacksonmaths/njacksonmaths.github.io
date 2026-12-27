---
layout: skill
title: Cube Roots
skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cube-roots
objective: Find the real number whose cube equals a given value, using cube number facts, inverse operations and volume models.
hero:
  left: ∛125
  right: '5'
  caption: 5 × 5 × 5 = 125
video_id: ''
video_title: Finding cube roots
video_plan:
- Recap cubing as multiplying three copies of a number and introduce cube roots as the inverse of cubing.
- 'Use a model of a cube made from unit cubes: the cube root of its volume gives the length of one edge.'
- Recall common cube roots from ∛0 to ∛1000, extending to ∛1728.
- Compare cube roots with square roots. Cubing preserves the sign, so negative numbers have real negative cube roots.
- Check exact decimal cube roots by cubing the answer, including ∛0.125 and ∛(−3.375).
- Find a missing edge of a cube and evaluate simple expressions involving cube roots.
examples:
- heading: Use a known cube number
  prompt: Calculate ∛216.
  steps:
  - Recall 6³ = 6 × 6 × 6.
  - 6 × 6 × 6 = 216.
  - Therefore ∛216 = 6.
  answer: '6'
  note: Do not divide 216 by 3. Cube roots reverse cubing.
- heading: Find the edge of a cube
  prompt: A cube has volume 343 cm³. Calculate the length of one edge.
  steps:
  - Volume of a cube = edge × edge × edge.
  - Edge length = ∛343.
  - 7 × 7 × 7 = 343.
  answer: 7 cm
  note: Volume is measured in cm³; a length is measured in cm.
- heading: Find a negative cube root
  prompt: Calculate ∛(−64).
  steps:
  - 4³ = 64.
  - (−4) × (−4) × (−4) = −64.
  - Therefore ∛(−64) = −4.
  answer: −4
  note: A negative number has a real negative cube root, unlike the square root of a negative number.
- heading: Find an exact decimal cube root
  prompt: Calculate ∛3.375.
  steps:
  - Recall 15³ = 3375.
  - 1.5 × 1.5 × 1.5 = 3.375.
  - The number whose cube is 3.375 is 1.5.
  answer: '1.5'
  note: Check the root by cubing it.
diagnostic:
- prompt: What is ∛125?
  options:
  - text: '25'
    correct: false
    feedback: This is 5² rather than the cube root of 125.
  - text: '5'
    correct: true
    feedback: Correct. 5 × 5 × 5 = 125.
  - text: −5
    correct: false
    feedback: (−5)³ = −125, not 125.
  - text: '375'
    correct: false
    feedback: This multiplies 125 by 3.
- prompt: What is ∛(−27)?
  options:
  - text: '3'
    correct: false
    feedback: 3³ = 27, not −27.
  - text: ±3
    correct: false
    feedback: Cubing is one-to-one for real numbers, so there is only one real cube root.
  - text: −3
    correct: true
    feedback: Correct. (−3)³ = −27.
  - text: No real value
    correct: false
    feedback: A negative number has a real cube root. A negative number has no real square root.
- prompt: A cube has volume 64 cm³. Find its edge length.
  options:
  - text: 4 cm
    correct: true
    feedback: Correct. ∛64 = 4, and the edge is measured in cm.
  - text: 4 cm³
    correct: false
    feedback: The numerical value is right, but cm³ is a volume unit.
  - text: 8 cm
    correct: false
    feedback: This is the square root of 64, not the cube root.
  - text: 16 cm
    correct: false
    feedback: 16³ = 4096, not 64.
practice:
- heading: Recall cube roots
  items:
  - prompt: Calculate ∛8.
    answer_type: number
    answer: '2'
    solution: 2 × 2 × 2 = 8, so ∛8 = 2.
  - prompt: Calculate ∛125.
    answer_type: number
    answer: '5'
    solution: 5 × 5 × 5 = 125, so ∛125 = 5.
  - prompt: Calculate ∛1000.
    answer_type: number
    answer: '10'
    solution: 10 × 10 × 10 = 1000, so ∛1000 = 10.
  - prompt: Calculate ∛0.
    answer_type: number
    answer: '0'
    solution: 0 × 0 × 0 = 0, so ∛0 = 0.
- heading: Use inverse operations and signs
  items:
  - prompt: Which is the value of ∛(−216)?
    answer_type: choice
    choices:
    - '6'
    - −6
    - ±6
    - No real value
    answer: −6
    solution: (−6) × (−6) × (−6) = −216. There is exactly one real cube root.
  - prompt: A cube has a volume of 512 cm³. Calculate its edge length in cm.
    answer_type: number
    answer: '8'
    solution: ∛512 = 8 because 8 × 8 × 8 = 512.
  - prompt: Calculate ∛64 + √64.
    answer_type: number
    answer: '12'
    solution: ∛64 = 4 and √64 = 8. 4 + 8 = 12.
  - prompt: Calculate ∛(−1000).
    answer_type: number
    answer: '-10'
    solution: (−10) × (−10) × (−10) = −1000, so ∛(−1000) = −10.
- heading: Apply cube roots in different contexts
  items:
  - prompt: Calculate ∛0.125.
    answer_type: number
    answer: '0.5'
    solution: 0.5 × 0.5 × 0.5 = 0.125, so ∛0.125 = 0.5.
  - prompt: Calculate ∛(−15.625).
    answer_type: number
    answer: '-2.5'
    solution: (−2.5) × (−2.5) × (−2.5) = −15.625, so ∛(−15.625) = −2.5.
  - prompt: A cube-shaped container has a volume of 0.216 m³. Find its internal edge length in m.
    answer_type: number
    answer: '0.6'
    solution: 0.6 × 0.6 × 0.6 = 0.216, so the edge length is 0.6 m.
  - prompt: A solid cube with volume 216 cm³ is divided into 8 identical smaller cubes. Find the edge length of each smaller cube in cm.
    answer_type: number
    answer: '3'
    solution: Each smaller cube has volume 216 ÷ 8 = 27 cm³. Its edge length is ∛27 = 3 cm.
challenge:
  prompt: Two solid cubes have positive whole-number edge lengths in centimetres. Their total volume is 370 cm³ and the larger cube has edges 4 cm longer than those of the smaller cube. Find both edge lengths and the difference between their volumes.
  answer_type: multi_part
  parts:
  - label: Smaller edge length (cm)
    answer_type: number
    answer: '3'
  - label: Larger edge length (cm)
    answer_type: number
    answer: '7'
  - label: Difference between volumes (cm³)
    answer_type: number
    answer: '316'
  solution: Try consecutive positive whole-number edge lengths for the smaller cube. For edges 1 cm and 5 cm, the total is 1 + 125 = 126 cm³. For 2 cm and 6 cm it is 8 + 216 = 224 cm³. For 3 cm and 7 cm it is 27 + 343 = 370 cm³. Any larger pair gives a greater total. Therefore the edge lengths are ∛27 = 3 cm and ∛343 = 7 cm. Their volume difference is 343 − 27 = 316 cm³.
related:
- kind: Prerequisite
  title: Cubes and Cube Numbers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--cubes-and-cube-numbers
  description: Recall cube facts and 3D unit-cube models.
- kind: Prerequisite
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Understand operations that undo one another.
- kind: Related skill
  title: Square Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
  description: Compare the inverse operations for squares and cubes.
- kind: Next skill
  title: Estimating Roots and Identifying Perfect Powers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--estimating-roots-and-identifying-perfect-powers
  description: Locate non-perfect roots between known powers.
- kind: Related skill
  title: Rearranging Formulae Involving Powers and Roots
  skill_id: skill-algebra--equations-and-formulae--rearranging-formulae--rearranging-formulae-involving-powers-and-roots
  description: Use cube roots to reverse cubing in a formula.
- kind: Related skill
  title: Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--unit-fractional-indices
  description: Connect cube roots with the fractional index one third.
---
<style>
.cr-card,.cr-panel{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.cr-card h4,.cr-panel h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.cr-small{font-size:.88rem;color:#526877}
.cr-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.55;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.cr-static-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
.cr-static{border:1px solid #d5e0e8;background:#f7fafb;border-radius:9px;padding:11px 7px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;min-width:0}
.cr-static strong{font-weight:800;color:#23445e;font-variant-numeric:tabular-nums;text-align:center}
.cr-tiles{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(1px,.45vw,3px);width:min(100%,var(--side));aspect-ratio:1;align-content:stretch;justify-content:stretch}
.cr-tile{background:#8dcfc4;border:1px solid #137e74;border-radius:3px;min-width:0;aspect-ratio:1;box-sizing:border-box}
.cr-tile.layer{background:#ffcf85;border-color:#a85f12}
.cr-large-grid{width:min(100%,365px);margin:auto;display:grid;place-items:center;min-height:80px}
.cr-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.cr-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.cr-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.cr-field select,.cr-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.cr-field input[aria-invalid=true]{border:2px solid #a63b25}
.cr-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.cr-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.cr-btn:disabled{opacity:.5;cursor:not-allowed}
.cr-btn:focus-visible,.cr-choice:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.cr-slider-label{display:flex;justify-content:space-between;align-items:center;font-weight:700;color:#23445e;gap:7px}
.cr-slider{width:100%;accent-color:#08786f;min-height:32px}
.cr-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.cr-box{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:10px 0;min-width:0}
.cr-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.cr-dim{font-size:.88rem;color:#23445e;font-weight:700;margin-top:7px;text-align:center}
.cr-layer-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.cr-swatch{display:inline-block;border:1px solid #137e74;background:#8dcfc4;width:13px;height:13px;border-radius:2px;margin-right:5px;vertical-align:middle}
.cr-swatch.orange{background:#ffcf85;border-color:#a85f12}
.cr-layer-info{background:#f9f4e9;border:1px solid #e4c48a;border-radius:8px;padding:10px;margin:10px 0;color:#734a13}
.cr-layer-info[hidden],.cr-hidden[hidden],.cr-panel[hidden]{display:none!important}
.cr-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.cr-question{font-size:clamp(1.25rem,4vw,1.85rem);color:#23445e;font-weight:800;line-height:1.5;overflow-wrap:anywhere}
.cr-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.cr-feedback[data-state=correct]{color:#075d55}.cr-feedback[data-state=retry]{color:#a63b25}
.cr-choice{font:inherit;font-weight:700;border:1px solid #9bb2c0;background:white;color:#23445e;border-radius:8px;padding:9px 16px;cursor:pointer}
.cr-choice[aria-pressed=true]{border:2px solid #08786f;color:#075d55;background:#e4f4ef;padding:8px 15px}
.cr-fact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(77px,1fr));gap:6px;margin:10px 0}
.cr-fact{padding:9px 5px;border:1px solid #d5e0e8;background:#f7fafb;border-radius:7px;text-align:center;color:#23445e;font-size:.91rem;font-variant-numeric:tabular-nums}
.cr-fact strong{display:block;font-size:1.12rem;color:#075d55}
.cr-table-wrap{overflow-x:auto;margin:10px 0;max-width:100%}
.cr-table{border-collapse:separate;border-spacing:4px;width:100%;font-variant-numeric:tabular-nums;min-width:280px}
.cr-table th,.cr-table td{text-align:center;padding:8px 6px;border-radius:5px;color:#23445e;background:#e9f0f5;font-size:.85rem}
.cr-table td{background:#f7fafb;border:1px solid #d5e0e8}
.cr-table .cr-diff{background:#f9f4e9;color:#734a13;border-color:#e4c48a}
.cr-custom{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;margin:10px 0}
.cr-custom summary{cursor:pointer;color:#23445e;font-weight:750}
.cr-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.cr-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
@media(max-width:680px){.cr-layout{grid-template-columns:1fr}.cr-static-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.cr-builder,.cr-panel{padding:10px}.cr-btn{font-size:.87rem}.cr-tile{border-radius:2px}}
@media print{.cr-controls,.cr-slider,.cr-inline-check,.cr-feedback{display:none!important}}
.cr-canvas{display:block;width:100%;height:auto;max-width:440px;aspect-ratio:16/11;background:#f7fafb;border-radius:8px}
.cr-static .cr-canvas{max-width:200px;background:transparent}
.cr-static-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.cr-view{padding:10px;background:#f7fafb;border:1px solid #d5e0e8;border-radius:9px;margin:10px 0;display:grid;place-items:center;min-width:0}
.cr-layer-grid{width:min(100%,180px);margin:8px auto;display:grid;place-items:center}
.cr-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.cr-metric{border:1px solid #d5e0e8;background:#f7fafb;border-radius:7px;padding:8px;text-align:center;min-width:0}
.cr-metric span{display:block;color:#526877;font-size:.78rem}
.cr-metric strong{display:block;color:#075d55;font-size:clamp(1.1rem,3vw,1.45rem);font-weight:800}
.cr-fact-grid{grid-template-columns:repeat(auto-fit,minmax(80px,1fr))}
@media(max-width:680px){.cr-static-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:360px){.cr-metrics{grid-template-columns:1fr 1fr}.cr-metric:last-child{grid-column:span 2}}
</style>
<style>
.cr-inverse{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;text-align:center;margin:12px 0}
.cr-value{background:#f7fafb;border:1px solid #d5e0e8;padding:12px 5px;border-radius:8px;font-size:clamp(1.1rem,4vw,1.8rem);font-weight:800;color:#23445e}
.cr-arrow{color:#075d55;font-size:.85rem;font-weight:800}
.cr-arrow strong{display:block;font-size:1.3rem}
.cr-reveal-note{background:#e4f4ef;border:1px solid #b6dcd2;border-radius:8px;padding:9px;margin:8px 0}
.cr-math{font-size:1.15em}
.cr-canvas{max-width:100%;height:auto}
.cr-model-summary{margin:6px 0;text-align:center;color:#23445e;font-weight:700}
</style>

<div class="knowledge-text">
<h3>What is a cube root?</h3>
<p>Cubing a number means multiplying three copies of that number. A cube root reverses cubing: the cube root of a number is the real number that gives it when cubed.</p>
<div class="cr-inverse"><div class="cr-value">5</div><div class="cr-arrow">Cube<strong>⟶</strong></div><div class="cr-value">125</div><div class="cr-value">5</div><div class="cr-arrow">Cube root<strong>⟵</strong></div><div class="cr-value">125</div></div>
<p>We write <math class="cr-math" aria-label="cube root of 125"><mroot><mn>125</mn><mn>3</mn></mroot></math> = 5 because 5 × 5 × 5 = 125. The small 3 on the radical symbol tells us we are finding a cube root, not a square root.</p>
<h3>Find the edge length of a cube from its volume</h3>
<p>A cube with edge length 3 contains three layers of nine unit cubes, giving 27 unit cubes altogether. The cube root of its volume gives the length of one edge.</p>
<div class="cr-static-grid"><div class="cr-static"><canvas data-cr-side="1" class="cr-canvas" width="240" height="165" role="img" aria-label="1 by 1 by 1 cube, volume 1 cubic units">1 × 1 × 1 = 1 unit cubes.</canvas><strong><math class="cr-math" aria-label="cube root of 1"><mroot><mn>1</mn><mn>3</mn></mroot></math> = 1</strong><span class="cr-small">Volume = 1 cubic units</span></div><div class="cr-static"><canvas data-cr-side="2" class="cr-canvas" width="240" height="165" role="img" aria-label="2 by 2 by 2 cube, volume 8 cubic units">2 × 2 × 2 = 8 unit cubes.</canvas><strong><math class="cr-math" aria-label="cube root of 8"><mroot><mn>8</mn><mn>3</mn></mroot></math> = 2</strong><span class="cr-small">Volume = 8 cubic units</span></div><div class="cr-static"><canvas data-cr-side="3" class="cr-canvas" width="240" height="165" role="img" aria-label="3 by 3 by 3 cube, volume 27 cubic units">3 × 3 × 3 = 27 unit cubes.</canvas><strong><math class="cr-math" aria-label="cube root of 27"><mroot><mn>27</mn><mn>3</mn></mroot></math> = 3</strong><span class="cr-small">Volume = 27 cubic units</span></div><div class="cr-static"><canvas data-cr-side="4" class="cr-canvas" width="240" height="165" role="img" aria-label="4 by 4 by 4 cube, volume 64 cubic units">4 × 4 × 4 = 64 unit cubes.</canvas><strong><math class="cr-math" aria-label="cube root of 64"><mroot><mn>64</mn><mn>3</mn></mroot></math> = 4</strong><span class="cr-small">Volume = 64 cubic units</span></div></div>
<div class="cr-builder"><h4>Interactive cube-root explorer</h4><div class="cr-layout">
<div><div class="cr-controls"><label class="cr-field" for="cr-volume">Choose the volume<select id="cr-volume"><option value="0">0 cubic units</option><option value="1">1 cubic units</option><option value="8">8 cubic units</option><option value="27">27 cubic units</option><option value="64">64 cubic units</option><option value="125" selected>125 cubic units</option><option value="216">216 cubic units</option><option value="343">343 cubic units</option><option value="512">512 cubic units</option><option value="729">729 cubic units</option><option value="1000">1000 cubic units</option><option value="1331">1331 cubic units</option><option value="1728">1728 cubic units</option></select></label><button type="button" class="cr-btn secondary" id="cr-prev">Previous</button><button type="button" class="cr-btn secondary" id="cr-next-volume">Next</button></div>
<label class="cr-inline-check"><input type="checkbox" id="cr-hide"> Hide the edge length</label>
<div class="cr-card"><p class="cr-small">Volume</p><p class="cr-eq" id="cr-display-volume">125 cubic units</p><p class="cr-small">Edge length</p><p class="cr-eq" id="cr-display-edge">5 units</p></div>
<p class="cr-eq" id="cr-equation" aria-live="polite">∛125 = 5</p><p class="cr-reveal-note" id="cr-note">5 × 5 × 5 = 125, so ∛125 = 5.</p><p class="cr-small">Only non-negative volumes can be represented by a physical cube.</p></div>
<div><div class="cr-view"><canvas id="cr-canvas" class="cr-canvas" width="480" height="330" role="img" aria-label="5 by 5 by 5 cube, volume 125 cubic units">5 × 5 × 5 = 125 unit cubes.</canvas></div><div class="cr-box"><h4>One square layer</h4><div class="cr-layer-grid" id="cr-single-layer" role="img" aria-label="5 by 5 layer, 25 unit cubes"><div class="cr-tiles" style="--n:5;--side:110px"><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span><span class="cr-tile" aria-hidden="true"></span></div></div></div></div></div></div>
<h3>Recall common cube roots</h3>
<p>Use your cube number facts in reverse. Remember that <math class="cr-math" aria-label="cube root of 0"><mroot><mn>0</mn><mn>3</mn></mroot></math> = 0.</p>
<div class="cr-fact-grid"><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 0"><mroot><mn>0</mn><mn>3</mn></mroot></math></span><strong>0</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 1"><mroot><mn>1</mn><mn>3</mn></mroot></math></span><strong>1</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 8"><mroot><mn>8</mn><mn>3</mn></mroot></math></span><strong>2</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 27"><mroot><mn>27</mn><mn>3</mn></mroot></math></span><strong>3</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 64"><mroot><mn>64</mn><mn>3</mn></mroot></math></span><strong>4</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 125"><mroot><mn>125</mn><mn>3</mn></mroot></math></span><strong>5</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 216"><mroot><mn>216</mn><mn>3</mn></mroot></math></span><strong>6</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 343"><mroot><mn>343</mn><mn>3</mn></mroot></math></span><strong>7</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 512"><mroot><mn>512</mn><mn>3</mn></mroot></math></span><strong>8</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 729"><mroot><mn>729</mn><mn>3</mn></mroot></math></span><strong>9</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 1000"><mroot><mn>1000</mn><mn>3</mn></mroot></math></span><strong>10</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 1331"><mroot><mn>1331</mn><mn>3</mn></mroot></math></span><strong>11</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of 1728"><mroot><mn>1728</mn><mn>3</mn></mroot></math></span><strong>12</strong></div></div>
<h3>Cube roots of negative numbers</h3>
<p>Unlike square roots, cube roots of negative numbers have real values. Cubing three negative factors produces a negative number, so a cube root preserves the sign of the original number.</p>
<div class="cr-layout"><div class="cr-card"><h4>Positive cube root</h4><p class="cr-eq"><math class="cr-math" aria-label="cube root of 27"><mroot><mn>27</mn><mn>3</mn></mroot></math> = 3</p><p>3 × 3 × 3 = 27.</p></div><div class="cr-card"><h4>Negative cube root</h4><p class="cr-eq"><math class="cr-math" aria-label="cube root of −27"><mroot><mrow><mo>−</mo><mn>27</mn></mrow><mn>3</mn></mroot></math> = −3</p><p>(−3) × (−3) × (−3) = −27.</p></div></div>
<div class="cr-fact-grid"><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of −1"><mroot><mrow><mo>−</mo><mn>1</mn></mrow><mn>3</mn></mroot></math></span><strong>−1</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of −8"><mroot><mrow><mo>−</mo><mn>8</mn></mrow><mn>3</mn></mroot></math></span><strong>−2</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of −27"><mroot><mrow><mo>−</mo><mn>27</mn></mrow><mn>3</mn></mroot></math></span><strong>−3</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of −64"><mroot><mrow><mo>−</mo><mn>64</mn></mrow><mn>3</mn></mroot></math></span><strong>−4</strong></div><div class="cr-fact"><span><math class="cr-math" aria-label="cube root of −125"><mroot><mrow><mo>−</mo><mn>125</mn></mrow><mn>3</mn></mroot></math></span><strong>−5</strong></div></div>
<p>There is exactly one real cube root of every real number. For example, x³ = −27 has the single real solution x = −3.</p>
<h3>Compare square roots and cube roots</h3>
<div class="cr-table-wrap"><table class="cr-table"><thead><tr><th scope="col">Number</th><th scope="col">Square root</th><th scope="col">Cube root</th></tr></thead><tbody><tr><th scope="row">64</th><td>8</td><td>4</td></tr><tr><th scope="row">729</th><td>27</td><td>9</td></tr><tr><th scope="row">−64</th><td>No real value</td><td>−4</td></tr><tr><th scope="row">0</th><td>0</td><td>0</td></tr></tbody></table></div>
<h3>Cube roots of decimals</h3>
<div class="cr-layout"><div class="cr-card"><h4>A positive decimal</h4><p class="cr-eq"><math class="cr-math" aria-label="cube root of 0.125"><mroot><mn>0.125</mn><mn>3</mn></mroot></math> = 0.5</p><p>0.5 × 0.5 × 0.5 = 0.125. When a number is between 0 and 1, its cube root is greater than the number.</p></div><div class="cr-card"><h4>A negative decimal</h4><p class="cr-eq"><math class="cr-math" aria-label="cube root of −3.375"><mroot><mrow><mo>−</mo><mn>3.375</mn></mrow><mn>3</mn></mroot></math> = −1.5</p><p>(−1.5) × (−1.5) × (−1.5) = −3.375. Check by cubing the result.</p></div></div>
<details class="cr-custom"><summary>Explore the cube root of a custom number</summary><form id="cr-custom-form" novalidate><div class="cr-controls"><label for="cr-custom-input" class="cr-field">Number<input id="cr-custom-input" type="text" inputmode="decimal" placeholder="e.g. −3.375" maxlength="20" autocomplete="off"></label><button class="cr-btn" type="submit">Find cube root</button></div></form>
<p class="cr-small">Enter a number from −1,000,000 to 1,000,000 with up to six decimal places. The calculator checks for an exact terminating-decimal cube root.</p><p id="cr-custom-result" class="cr-eq" aria-live="polite"></p><p id="cr-custom-feedback" class="cr-feedback" role="status"></p></details>
<h3>Practise cube-root recall</h3>
<div class="cr-builder"><div class="cr-controls"><label for="cr-mode" class="cr-field">Question type<select id="cr-mode"><option value="root">Recall cube roots</option><option value="inverse">Find a cube's edge length</option><option value="decimal">Decimal cube roots</option><option value="mixed">Mixed recall</option></select></label><label for="cr-max" class="cr-field">Whole-number root range<select id="cr-max"><option value="10">0 to 10</option><option value="12" selected>0 to 12</option><option value="signed">−10 to 10 (including negatives)</option></select></label><button class="cr-btn secondary" id="cr-reset" type="button">Reset recall</button></div>
<div class="cr-recall"><p class="cr-small" id="cr-round">Question 1</p><p class="cr-question" id="cr-question" aria-live="polite"></p><form id="cr-number-form" novalidate><div class="cr-controls"><label class="cr-field" for="cr-recall-input">Answer<input id="cr-recall-input" type="text" inputmode="text" maxlength="20" autocomplete="off"></label><button type="submit" class="cr-btn" id="cr-num-check">Check answer</button></div></form><p class="cr-feedback" id="cr-feedback" role="status"></p><div class="cr-controls"><button class="cr-btn secondary" id="cr-reveal" type="button">Reveal answer</button><button class="cr-btn" id="cr-next" type="button" disabled>Next question</button></div><p id="cr-score" class="cr-small" aria-live="polite">First answers correct: 0 / 0</p></div>
<p class="cr-small">Questions are shuffled without repeats within each round. The signed range includes negative integer cube roots in recall and mixed mode. Revealing an answer counts as an unsuccessful first attempt. You can retry before moving on.</p></div>
<noscript><p>JavaScript is required for the 3D diagrams, explorer and recall trainer. You can still use the cube number facts and explanations above.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> dividing by 3, confusing square and cube roots, making a negative cube root positive, or writing cubic units for an edge length.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the cube numbers and understand inverse operations.</p></div></div>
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
function intCubeRoot(n){
 if(n<0n)throw Error('Use a non-negative integer.');
 if(n<2n)return n;let lo=0n,hi=n;
 while(hi-lo>1n){const mid=(hi+lo)/2n;if(mid**3n<=n)lo=mid;else hi=mid;}
 return lo;
}
function baseText(s){return String(s).startsWith('−')||String(s).startsWith('-')?'('+String(s).replace('-','−')+')':String(s);}
function radical(s){return '∛'+(String(s).startsWith('−')||String(s).startsWith('-')?'('+String(s).replace('-','−')+')':String(s));}
function rootCustom(value){
 const q=decimal(value);if(!q||q.p>6||q.n>1000000n*pow(q.p)||q.n< -1000000n*pow(q.p))throw Error('Enter a number from −1,000,000 to 1,000,000 with up to 6 decimal places.');
 const volume=format(q.n,q.p),p=q.p+(3-q.p%3)%3,scaled=(q.n<0n?-q.n:q.n)*pow(p-q.p),r=intCubeRoot(scaled);
 if(r**3n!==scaled)return {volume,kind:'nonperfect',formula:radical(volume)+' is not a terminating decimal.',explain:'Its exact value can be left as a cube root. Estimating non-perfect roots is covered in the next skill.'};
 const root=format(q.n<0n?-r:r,p/3),b=baseText(root);
 return {volume,root,kind:'exact',formula:radical(volume)+' = '+root,explain:b+' × '+b+' × '+b+' = '+volume+'.'};
}
function rootModel(volume,hide){
 if(!Number.isInteger(volume)||volume<0||volume>1728||Math.round(Math.cbrt(volume))**3!==volume)throw Error('Select a cube number from 0 to 1728.');
 const side=Math.round(Math.cbrt(volume));
 return {volume,side,area:side*side,hidden:Boolean(hide),label:hide?'?':String(side)};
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
function questions(mode,range){
 if(!['root','inverse','mixed','decimal'].includes(mode)||!['10','12','signed'].includes(range))throw Error('Choose a recall mode and range.');
 const max=range==='12'?12:10,min=range==='signed'?-10:0,list=[];
 for(let n=min;n<=max;n++){
  const a=n**3,rs=String(n).replace('-','−'),as=String(a).replace('-','−'),b=baseText(rs);
  if(mode==='root'||mode==='mixed')list.push({id:'r'+n,type:'number',kind:'root',prompt:'Calculate '+radical(as)+'.',answer:String(n),explain:radical(as)+' = '+rs+' because '+b+' × '+b+' × '+b+' = '+as+'.'});
  if(n>0&&(mode==='inverse'||mode==='mixed'))list.push({id:'i'+n,type:'number',kind:'inverse',prompt:'A cube has volume '+a+' cm³. Find its edge length in cm.',answer:String(n),explain:'Edge length = ∛'+a+' = '+n+' cm.'});
 }
 if(mode==='decimal'||mode==='mixed'){
  for(const [a,r] of [['0.001','0.1'],['0.008','0.2'],['0.027','0.3'],['0.064','0.4'],['0.125','0.5'],['0.216','0.6'],['0.343','0.7'],['0.512','0.8'],['0.729','0.9'],['1.331','1.1'],['3.375','1.5'],['15.625','2.5'],['-0.008','-0.2'],['-0.125','-0.5'],['-3.375','-1.5'],['-15.625','-2.5']]){
   const as=a.replace('-','−'),rs=r.replace('-','−'),b=baseText(rs);
   list.push({id:'d'+a,type:'number',kind:'root',prompt:'Calculate '+radical(as)+'.',answer:r,explain:b+' × '+b+' × '+b+' = '+as+', so '+radical(as)+' = '+rs+'.'});
  }
 }
 return list;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function grade(q,answer){
 const v=decimal(answer),target=decimal(q.answer);
 if(!v)return {status:'empty',message:'Enter a number first.'};
 if(v.n*pow(target.p)===target.n*pow(v.p))return {status:'correct',message:'Correct. '+q.explain};
 return {status:'retry',message:(v.n<0n&&target.n>=0n)||(v.n>=0n&&target.n<0n)?'Check the sign: cubing preserves the sign of the base.':'Not quite. Which number multiplied by itself twice gives the value?'};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={decimal,format,intCubeRoot,rootCustom,rootModel,facePolygons,drawCube,questions,shuffle,grade,scoreAttempt};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function setup(){
 const by=id=>document.getElementById('cr-'+id),volume=by('volume');if(!volume)return;
 const prev=by('prev'),nextVolume=by('next-volume'),hide=by('hide'),canvas=by('canvas'),equation=by('equation'),note=by('note'),displayVolume=by('display-volume'),displayEdge=by('display-edge'),singleLayer=by('single-layer'),customForm=by('custom-form'),customInput=by('custom-input'),customResult=by('custom-result'),customFeedback=by('custom-feedback'),mode=by('mode'),max=by('max'),question=by('question'),numberForm=by('number-form'),recallInput=by('recall-input'),numCheck=by('num-check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),feedback=by('feedback'),score=by('score'),progress=by('round');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 for(const c of document.querySelectorAll('canvas[data-cr-side]')){const n=Number(c.dataset.crSide);drawCube(c,n,n,c.dataset.crHighlight==='true');}
 function render(){
  const m=rootModel(Number(volume.value),hide.checked);displayVolume.textContent=m.volume+' cubic units';displayEdge.textContent=m.hidden?'? units':m.side+' units';
  prev.disabled=m.side===0;nextVolume.disabled=m.side===12;
  equation.textContent='∛'+m.volume+' = '+m.label;
  note.textContent=m.hidden?'Count the unit cubes along one edge, or use your cube number facts.':m.side+' × '+m.side+' × '+m.side+' = '+m.volume+', so ∛'+m.volume+' = '+m.side+'.';
  canvas.setAttribute('aria-label',m.hidden?'Cube model with '+m.volume+' unit cubes. Edge length hidden.':m.side+' by '+m.side+' by '+m.side+' cube, volume '+m.volume+' cubic units.');
  drawCube(canvas,m.side,m.side,false);
  singleLayer.replaceChildren();
  if(!m.side){singleLayer.append(el('p','cr-small','0 unit cubes'));singleLayer.setAttribute('aria-label','Zero unit cubes');}
  else{const g=el('div','cr-tiles');g.style.setProperty('--n',String(m.side));g.style.setProperty('--side',Math.min(180,m.side*22)+'px');for(let i=0;i<m.area;i++){const t=el('span','cr-tile');t.setAttribute('aria-hidden','true');g.append(t);}singleLayer.append(g);singleLayer.setAttribute('aria-label',m.hidden?'One square layer; edge length hidden.':m.side+' by '+m.side+' layer, '+m.area+' unit cubes');}
 }
 volume.addEventListener('change',render);hide.addEventListener('change',render);
 prev.addEventListener('click',()=>{const n=Math.max(0,Math.round(Math.cbrt(Number(volume.value)))-1);volume.value=String(n**3);render();});
 nextVolume.addEventListener('click',()=>{const n=Math.min(12,Math.round(Math.cbrt(Number(volume.value)))+1);volume.value=String(n**3);render();});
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
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);recallInput.value=q.answer.replace('-','−');recallInput.removeAttribute('aria-invalid');say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(index+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value,max.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];index=0;}else index++;loadQuestion();});
 mode.addEventListener('change',start);max.addEventListener('change',start);reset.addEventListener('click',start);
 render();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
