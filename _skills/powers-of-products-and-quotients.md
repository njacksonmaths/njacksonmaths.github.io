---
layout: skill
title: Powers of Products and Quotients
skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-products-and-quotients
objective: Apply a positive whole-number index to every factor in a product and to both the numerator and denominator of a quotient, then simplify.
hero:
  left: (2x)³
  right: 8x³
  caption: Cube both the coefficient and the variable.
video_id: ''
video_title: Powers of products and quotients
video_plan:
- Recall that raising a bracket to a positive whole-number power means multiplying copies of the whole bracket.
- Expand a product, regroup equal factors and establish the power-of-a-product law.
- Apply the rule to coefficients and algebraic factors, including powers of powers inside the bracket.
- Expand a quotient as repeated fractions to establish the power-of-a-quotient law. The denominator must be non-zero.
- Use both numerical and algebraic fractions. Simplify the numerator and denominator and use stacked fraction notation.
- 'Address common misconceptions: raising only one factor, failing to raise the coefficient, treating sums as products and mishandling negative signs.'
examples:
- heading: Raise a product to a power
  prompt: Simplify (3x)⁴.
  steps:
  - The fourth power applies to the whole bracket, including 3 and x.
  - 3⁴ × x⁴ = 81 × x⁴.
  - Write the coefficient followed by the power of x.
  answer: 81x⁴
  note: The coefficient is raised to the fourth power, not multiplied by 4.
- heading: Raise a product containing powers
  prompt: Simplify (2a²b)³.
  steps:
  - 'Cube each factor: 2³ × (a²)³ × b³.'
  - 2³ = 8 and (a²)³ = a⁶.
  - Combine the factors.
  answer: 8a⁶b³
  note: Use the power-of-a-power law for the existing power a².
- heading: Raise a numerical fraction to a power
  prompt: Calculate (2 ÷ 3)³.
  steps:
  - Cube the entire numerator and the entire denominator.
  - 2³ = 8 and 3³ = 27.
  - The fraction is already in lowest terms.
  answer: 8 ÷ 27
  note: Raising a fraction to a power does not mean multiplying the numerator or denominator by that index.
- heading: Raise an algebraic quotient to a power
  prompt: Simplify (2x ÷ (3y))², where y ≠ 0.
  steps:
  - 'Square the entire numerator: (2x)² = 4x².'
  - 'Square the entire denominator: (3y)² = 9y².'
  - Write the two simplified expressions as a fraction.
  answer: 4x² ÷ (9y²)
  note: Both the coefficient and the letter in each part are squared.
diagnostic:
- prompt: Simplify (4x)².
  options:
  - text: 4x²
    correct: false
    feedback: The coefficient 4 must also be squared.
  - text: 16x²
    correct: true
    feedback: Correct. 4² × x² = 16x².
  - text: 8x²
    correct: false
    feedback: This multiplies the coefficient by 2 instead of squaring it.
  - text: 16x
    correct: false
    feedback: The variable must also be squared.
- prompt: Simplify (2 ÷ 5)³.
  options:
  - text: 8 ÷ 5
    correct: false
    feedback: Only the numerator was cubed.
  - text: 2 ÷ 125
    correct: false
    feedback: Only the denominator was cubed.
  - text: 8 ÷ 125
    correct: true
    feedback: Correct. Cube both 2 and 5.
  - text: 6 ÷ 15
    correct: false
    feedback: This multiplies the numerator and denominator by 3 instead of cubing them.
- prompt: Which statement is true for all real values of a and b?
  options:
  - text: (ab)³ = a³b³
    correct: true
    feedback: Correct. Three copies of a and three copies of b are multiplied together.
  - text: (a + b)³ = a³ + b³
    correct: false
    feedback: The rule applies to products, not sums.
  - text: (ab)³ = ab³
    correct: false
    feedback: Both factors must be cubed.
  - text: (ab)³ = 3ab
    correct: false
    feedback: The index means repeated multiplication, not multiplication by 3.
practice:
- heading: Raise products to powers
  items:
  - prompt: Simplify (2x)⁴.
    answer_type: algebra
    answer: 16x^4
    variables:
    - x
    domain_nonzero: []
    required_form: simplified
    solution: 2⁴ × x⁴ = 16x⁴.
  - prompt: Simplify (3a²)³.
    answer_type: algebra
    answer: 27a^6
    variables:
    - a
    domain_nonzero: []
    required_form: simplified
    solution: 3³ = 27 and (a²)³ = a⁶.
  - prompt: Simplify (xy)⁵.
    answer_type: algebra
    answer: x^5y^5
    variables:
    - x
    - y
    domain_nonzero: []
    required_form: simplified
    solution: Each factor is raised to the fifth power.
  - prompt: Simplify (−2b)³.
    answer_type: choice
    choices:
    - −8b³
    - 8b³
    - −6b³
    - −2b³
    answer: −8b³
    solution: (−2)³ = −8 and b³ remains. An odd power preserves the negative sign of the coefficient.
- heading: Raise quotients to powers
  items:
  - prompt: Calculate (2 ÷ 5)³. Give the simplified numerator and denominator.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: number
      answer: '8'
    - label: Denominator
      answer_type: number
      answer: '125'
    solution: 'Cube both parts: 2³ = 8 and 5³ = 125. The simplified result is 8 ÷ 125.'
  - prompt: Calculate (4 ÷ 6)². Give the simplified numerator and denominator.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: number
      answer: '4'
    - label: Denominator
      answer_type: number
      answer: '9'
    solution: 4² = 16 and 6² = 36. The fraction 16 ÷ 36 simplifies to 4 ÷ 9.
  - prompt: Simplify (x ÷ 3)⁴. Give the simplified numerator and denominator.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: algebra
      answer: x^4
      variables:
      - x
      required_form: simplified
    - label: Denominator
      answer_type: number
      answer: '81'
    solution: 'Raise both parts to the fourth power: x⁴ ÷ 81.'
  - prompt: Simplify (a ÷ b)³, where b ≠ 0. Give the simplified numerator and denominator.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: algebra
      answer: a^3
      variables:
      - a
      required_form: simplified
    - label: Denominator
      answer_type: algebra
      answer: b^3
      variables:
      - b
      required_form: simplified
    solution: 'Cube both the numerator and denominator: a³ ÷ b³.'
- heading: Combine the laws and avoid misconceptions
  items:
  - prompt: Simplify (2p²q³)².
    answer_type: algebra
    answer: 4p^4q^6
    variables:
    - p
    - q
    domain_nonzero: []
    required_form: simplified
    solution: 'Square the coefficient and each power: 2² = 4, (p²)² = p⁴, (q³)² = q⁶.'
  - prompt: Simplify (3x² ÷ (2y))³, where y ≠ 0. Give the simplified numerator and denominator.
    answer_type: multi_part
    parts:
    - label: Numerator
      answer_type: algebra
      answer: 27x^6
      variables:
      - x
      required_form: simplified
    - label: Denominator
      answer_type: algebra
      answer: 8y^3
      variables:
      - y
      required_form: simplified
    solution: The numerator becomes 3³ × x⁶ = 27x⁶ and the denominator becomes 2³ × y³ = 8y³.
  - prompt: Simplify (−3a²b)².
    answer_type: algebra
    answer: 9a^4b^2
    variables:
    - a
    - b
    domain_nonzero: []
    required_form: simplified
    solution: (−3)² = 9, (a²)² = a⁴ and b². The answer is 9a⁴b².
  - prompt: Which identity is correct for every real x?
    answer_type: choice
    choices:
    - (2x)³ = 2x³
    - (x + 2)³ = x³ + 8
    - (2x)³ = 8x³
    - (2x)³ = 6x³
    answer: (2x)³ = 8x³
    solution: 'Raise both factors to the third power: 2³ = 8 and x³. A power cannot be distributed across addition in this way.'
challenge:
  prompt: A rectangular box has a square base of side length 3x cm and a height of 2x cm, where x > 0. A second box has every dimension multiplied by 2. Find the area of the original square base, the volume of the original box and the volume of the enlarged box. Finally, find the factor by which the volume increases.
  answer_type: multi_part
  parts:
  - label: Original base area (cm²)
    answer_type: algebra
    answer: 9x^2
    variables:
    - x
    required_form: simplified
  - label: Original volume (cm³)
    answer_type: algebra
    answer: 18x^3
    variables:
    - x
    required_form: simplified
  - label: Enlarged volume (cm³)
    answer_type: algebra
    answer: 144x^3
    variables:
    - x
    required_form: simplified
  - label: Volume scale factor
    answer_type: number
    answer: '8'
  solution: 'The original base area is (3x)² = 9x² cm². Multiply by the original height: 9x² × 2x = 18x³ cm³. The enlarged base side is 6x and the enlarged height is 4x, so the enlarged volume is (6x)² × 4x = 36x² × 4x = 144x³ cm³. Dividing 144x³ by 18x³ gives 8, which is 2³.'
related:
- kind: Prerequisite
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Regroup repeated factors and add their indices.
- kind: Prerequisite
  title: Powers of Powers
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--powers-of-powers
  description: Multiply indices when raising an existing power to a new power.
- kind: Related skill
  title: Dividing Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--dividing-powers-with-the-same-base
  description: Simplify quotients of powers with a common base.
- kind: Related skill
  title: Zero Indices
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--zero-indices
  description: Connect zero indices and non-zero base restrictions.
- kind: Next skill
  title: Mixed Index Laws
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--mixed-index-laws
  description: Select and combine the laws in one expression.
---
<style>
.pq-card{background:white;border:1px solid #d5e0e8;border-radius:10px;padding:15px;min-width:0}
.pq-card h4,.pq-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.pq-small{font-size:.88rem;color:#526877}
.pq-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:800;color:#075d55;line-height:1.65;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.pq-eq sup,.pq-law sup{font-size:.68em;vertical-align:super}
.pq-law{font-size:clamp(1.3rem,4vw,1.9rem);font-weight:800;color:#075d55;text-align:center;padding:12px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;margin:12px 0;line-height:1.6}
.pq-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.pq-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.pq-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.pq-field select,.pq-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.pq-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.pq-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.pq-btn:disabled{opacity:.5;cursor:not-allowed}
.pq-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.pq-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.pq-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.pq-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.pq-slider{width:100%;accent-color:#08786f;min-height:32px}
.pq-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:700;color:#23445e}
.pq-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.pq-combine{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:12px 0}
.pq-group{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;flex:1 1 150px;padding:10px;min-width:0}
.pq-group.second{background:#fff8e9;border-color:#e6c58a}
.pq-group h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.pq-factor-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;line-height:1.3;min-height:40px}
.pq-factor{display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:35px;border:1px solid #137e74;border-radius:5px;background:#b6e2d8;color:#123e3a;font-weight:800;padding:3px 8px;font-size:1.15rem;box-sizing:border-box}
.pq-factor.second{background:#ffdb9a;color:#734a13;border-color:#a85f12}
.pq-times{font-weight:800;color:#526877;font-size:1.1rem}
.pq-operator{font-weight:900;font-size:1.5rem;color:#23445e}
.pq-merged{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:12px;margin:9px 0}
.pq-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.pq-swatch{display:inline-block;width:14px;height:14px;background:#b6e2d8;border:1px solid #137e74;border-radius:3px;margin-right:5px;vertical-align:middle}
.pq-swatch.second{background:#ffdb9a;border-color:#a85f12}
.pq-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.pq-metric{background:white;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center;min-width:0}
.pq-metric span{display:block;font-size:.8rem;font-weight:700;color:#526877}
.pq-metric strong{display:block;color:#075d55;font-size:1.3rem;overflow-wrap:anywhere}
.pq-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.pq-caution{background:#f9f4e9;border:1px solid #e4c48a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.pq-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.pq-question{font-size:clamp(1.15rem,3vw,1.65rem);color:#23445e;font-weight:800;line-height:1.55;overflow-wrap:anywhere}
.pq-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.pq-feedback[data-state=correct]{color:#075d55}.pq-feedback[data-state=retry]{color:#a63b25}
.pq-merged[hidden],.pq-good[hidden],.pq-small[hidden]{display:none!important}
@media(max-width:680px){.pq-layout{grid-template-columns:1fr}.pq-combine{gap:6px}.pq-operator{flex:0 0 auto}.pq-group{flex-basis:120px}}
@media(max-width:480px){.pq-builder,.pq-card{padding:10px}.pq-btn{font-size:.87rem}.pq-factor{min-width:28px;padding:3px 6px}.pq-metrics{gap:4px}.pq-metric{padding:8px 4px}}
@media print{.pq-controls,.pq-slider,.pq-inline-check,.pq-feedback{display:none!important}}
</style>
<style>
.pq-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:9px;margin:10px 0}
.pq-repeat-group{border:1px solid #a8d7ce;border-radius:9px;background:#f3faf8;padding:10px;min-width:0}
.pq-repeat-group.second{background:#fff8e9;border-color:#e6c58a}
.pq-repeat-group h4{font-size:.83rem;margin:0 0 6px;color:#23445e;display:flex;justify-content:space-between;gap:5px;align-items:baseline}
.pq-repeat-group h4 strong{font-size:1rem;color:#075d55}
.pq-repeat-group.second h4 strong{color:#734a13}
.pq-repeat-group .pq-factor-row{min-height:36px}
.pq-repeat-group .pq-factor{min-width:28px;min-height:31px;padding:3px 6px}
.pq-expansion{word-break:normal;overflow-wrap:anywhere;font-size:clamp(1rem,3vw,1.35rem);font-weight:750;color:#23445e;margin:8px 0}
.pq-result-box{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:10px;margin:10px 0}
.pq-result-box[hidden]{display:none!important}
.pq-native{font-size:1.1em;vertical-align:middle}
.pq-numeric-value{overflow-wrap:anywhere}
</style>
<style>
.pq-frac{display:inline-grid;grid-template-rows:auto auto;align-items:center;justify-items:stretch;vertical-align:middle;text-align:center;line-height:1.28;min-width:1.5em;padding:0 .12em;unicode-bidi:isolate}
.pq-frac>.pq-num{padding:0 .18em .12em;border-bottom:2px solid currentColor}
.pq-frac>.pq-den{padding:.12em .18em 0}
.pq-power{display:inline-flex;align-items:flex-start;justify-content:center;gap:0;white-space:nowrap;vertical-align:middle}
.pq-power sup{font-size:.67em;line-height:1;vertical-align:super;padding-left:1px;margin-top:-.06em}
.pq-power .pq-paren{align-self:center;font-weight:500;font-size:1.15em}
.pq-power .pq-frac{font-size:.94em}
.pq-copy-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:8px;margin:10px 0;}
.pq-copy{border:1px solid #d5e0e8;border-radius:9px;background:white;padding:10px;min-width:0;text-align:center}
.pq-copy-label{color:#526877;font-size:.8rem;font-weight:750;margin-bottom:6px}
.pq-product-copy{display:flex;justify-content:center;align-items:center;gap:5px;min-height:50px;flex-wrap:wrap}
.pq-quotient-copy{display:inline-grid;justify-items:stretch;text-align:center;gap:0;min-width:65px}
.pq-quotient-copy>.pq-num{border-bottom:2px solid #23445e;padding:5px}
.pq-quotient-copy>.pq-den{padding:5px}
.pq-regroup{background:#f7fafb;border:1px solid #d5e0e8;border-radius:9px;padding:10px;margin-top:10px}
.pq-regroup-frac{display:grid;grid-template-rows:auto auto;align-items:center}
.pq-regroup-frac .pq-factor-row{justify-content:center;padding:7px 4px}
.pq-regroup-frac .pq-factor-row:first-child{border-bottom:2px solid #23445e}
.pq-equation{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.06rem,3vw,1.5rem);font-weight:800;color:#075d55;line-height:1.55}
.pq-key{display:flex;flex-wrap:wrap;gap:6px 14px;color:#526877;font-size:.83rem;margin:8px 0}
.pq-hidden[hidden],.pq-regroup[hidden],.pq-key[hidden],.pq-numeric-value[hidden]{display:none!important}
.pq-field input{min-width:0}
.pq-type-fraction{display:grid;grid-template-rows:auto auto;gap:5px;max-width:300px;flex:1 1 180px}
.pq-type-fraction .pq-field:first-child{padding-bottom:8px;border-bottom:2px solid #23445e}
@media(max-width:440px){.pq-copy-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pq-copy{padding:6px}.pq-factor{min-width:26px}.pq-equation{padding:8px}}
</style>

<div class="knowledge-text">
<h3>What does a power outside brackets mean?</h3>
<p>The outer index applies to the entire bracket. For a positive whole-number index, it tells us how many copies of that bracket are multiplied together.</p>
<p class="pq-eq">(ab)³ = (ab) × (ab) × (ab)</p>
<h3>Power of a product</h3>
<p>Regroup the factors in (ab)³. Each copy contains one factor a and one factor b.</p>
<div class="pq-copy-grid"><div class="pq-copy"><div class="pq-copy-label">Copy 1</div><div class="pq-product-copy"><span class="pq-factor">a</span><span class="pq-times">×</span><span class="pq-factor second">b</span></div></div><div class="pq-copy"><div class="pq-copy-label">Copy 2</div><div class="pq-product-copy"><span class="pq-factor">a</span><span class="pq-times">×</span><span class="pq-factor second">b</span></div></div><div class="pq-copy"><div class="pq-copy-label">Copy 3</div><div class="pq-product-copy"><span class="pq-factor">a</span><span class="pq-times">×</span><span class="pq-factor second">b</span></div></div></div>
<div class="pq-regroup"><h4>Regroup the matching factors</h4><div class="pq-combine"><div class="pq-group"><div class="pq-factor-row"><span class="pq-factor">a</span><span class="pq-times">×</span><span class="pq-factor">a</span><span class="pq-times">×</span><span class="pq-factor">a</span></div><p class="pq-eq">a³</p></div><span class="pq-operator">×</span><div class="pq-group second"><div class="pq-factor-row"><span class="pq-factor second">b</span><span class="pq-times">×</span><span class="pq-factor second">b</span><span class="pq-times">×</span><span class="pq-factor second">b</span></div><p class="pq-eq">b³</p></div></div></div>
<div class="pq-law">(ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup></div>
<p>When raising a product to a positive whole-number power, raise <strong>every factor</strong> to that power.</p>
<h3>Power of a quotient</h3>
<p>For a fraction raised to a positive whole-number power, each copy contains the same numerator and denominator. Multiplying all the numerators and all the denominators gives:</p>
<div class="pq-copy-grid"><div class="pq-copy"><div class="pq-copy-label">Copy 1</div><div class="pq-quotient-copy"><div class="pq-num"><span class="pq-factor">a</span></div><div class="pq-den"><span class="pq-factor second">b</span></div></div></div><div class="pq-copy"><div class="pq-copy-label">Copy 2</div><div class="pq-quotient-copy"><div class="pq-num"><span class="pq-factor">a</span></div><div class="pq-den"><span class="pq-factor second">b</span></div></div></div><div class="pq-copy"><div class="pq-copy-label">Copy 3</div><div class="pq-quotient-copy"><div class="pq-num"><span class="pq-factor">a</span></div><div class="pq-den"><span class="pq-factor second">b</span></div></div></div></div>
<div class="pq-regroup"><h4>Multiply the numerator factors and denominator factors separately</h4><div class="pq-regroup-frac"><div class="pq-factor-row"><span class="pq-factor">a</span><span class="pq-times">×</span><span class="pq-factor">a</span><span class="pq-times">×</span><span class="pq-factor">a</span></div><div class="pq-factor-row"><span class="pq-factor second">b</span><span class="pq-times">×</span><span class="pq-factor second">b</span><span class="pq-times">×</span><span class="pq-factor second">b</span></div></div></div>
<div class="pq-law"><span class="pq-power"><span class="pq-paren">(</span><span class="pq-frac" role="math"><span class="pq-num">a</span><span class="pq-den">b</span></span><span class="pq-paren">)</span><sup>n</sup></span> = <span class="pq-frac" role="math"><span class="pq-num">a<sup>n</sup></span><span class="pq-den">b<sup>n</sup></span></span> &nbsp; <span class="pq-small">(b ≠ 0)</span></div>
<p>Raise the entire numerator and the entire denominator to the same power. The denominator must be non-zero.</p>
<div class="pq-builder"><h4>Interactive product and quotient explorer</h4><div class="pq-controls"><label class="pq-field" for="pq-kind">Bracket type<select id="pq-kind"><option value="product">Product</option><option value="quotient">Quotient</option></select></label><label class="pq-field" for="pq-a"><span id="pq-a-label">First factor</span><select id="pq-a"><option value="2" selected>2</option><option value="3">3</option><option value="-2">−2</option><option value="5">5</option><option value="x">x</option><option value="a">a</option><option value="y">y</option></select></label><label class="pq-field" for="pq-b"><span id="pq-b-label">Second factor</span><select id="pq-b"><option value="3" selected>3</option><option value="4">4</option><option value="-3">−3</option><option value="5">5</option><option value="x">x</option><option value="y">y</option><option value="b">b</option></select></label></div>
<label class="pq-slider-label" for="pq-index">Outer index <strong id="pq-index-value">3</strong></label><input type="range" class="pq-slider" id="pq-index" min="1" max="5" value="3" step="1"><div class="pq-slider-end"><span>1</span><span>5</span></div>
<p class="pq-small" id="pq-copies-label">3 copies of the product multiplied together</p><div id="pq-copies" class="pq-copy-grid"><div class="pq-copy"><div class="pq-copy-label">Copy 1</div><div class="pq-product-copy"><span class="pq-factor">2</span><span class="pq-times">×</span><span class="pq-factor second">3</span></div></div><div class="pq-copy"><div class="pq-copy-label">Copy 2</div><div class="pq-product-copy"><span class="pq-factor">2</span><span class="pq-times">×</span><span class="pq-factor second">3</span></div></div><div class="pq-copy"><div class="pq-copy-label">Copy 3</div><div class="pq-product-copy"><span class="pq-factor">2</span><span class="pq-times">×</span><span class="pq-factor second">3</span></div></div></div><div class="pq-key"><span><span class="pq-swatch"></span>First factor / numerator</span><span><span class="pq-swatch second"></span>Second factor / denominator</span></div>
<label class="pq-inline-check"><input type="checkbox" id="pq-show" checked> Show how the power distributes</label>
<div class="pq-equation" id="pq-equation" aria-live="polite">(2 × 3)³ = 2³ × 3³</div>
<div class="pq-regroup" id="pq-regroup"><div class="pq-combine" id="pq-regroup-content"><div id="pq-first-factors" class="pq-factor-row"><span class="pq-factor">2</span><span class="pq-times">×</span><span class="pq-factor">2</span><span class="pq-times">×</span><span class="pq-factor">2</span></div><span id="pq-product-sign" class="pq-operator">×</span><div class="pq-factor-row" id="pq-second-factors"><span class="pq-factor second">3</span><span class="pq-times">×</span><span class="pq-factor second">3</span><span class="pq-times">×</span><span class="pq-factor second">3</span></div></div></div>
<p class="pq-good" id="pq-note">There are 3 copies of each factor. Raise each factor to the same power.</p><p id="pq-condition" class="pq-small"></p><p class="pq-small pq-numeric-value" id="pq-numeric">Simplified numerical value: <strong id="pq-numeric-value">216</strong></p><p class="pq-small">After distributing the power, simplify further if possible.</p></div>
<h3>Raise coefficients and existing powers</h3>
<div class="pq-layout"><div class="pq-card"><h4>Coefficient and letter</h4><p class="pq-eq">(3x)² = 3²x² = 9x²</p><p>Square the coefficient as well as the letter.</p></div><div class="pq-card"><h4>Existing power inside the bracket</h4><p class="pq-eq">(2a³)² = 2²(a³)² = 4a⁶</p><p>Use the power-of-a-power law: 3 × 2 = 6.</p></div><div class="pq-card"><h4>Several factors</h4><p class="pq-eq">(2ab²)³ = 8a³b⁶</p><p>Cube 2, a and b². Every factor is included.</p></div><div class="pq-card"><h4>Negative coefficient</h4><p class="pq-eq">(−2x)³ = −8x³</p><p>The negative coefficient is inside the bracket. An odd power gives a negative coefficient.</p></div></div>
<h3>Simplify powered quotients</h3>
<div class="pq-layout"><div class="pq-card"><h4>Numerical fraction</h4><p class="pq-eq"><span class="pq-power"><span class="pq-paren">(</span><span class="pq-frac" role="math"><span class="pq-num">4</span><span class="pq-den">6</span></span><span class="pq-paren">)</span><sup>2</sup></span> = <span class="pq-frac" role="math"><span class="pq-num">16</span><span class="pq-den">36</span></span> = <span class="pq-frac" role="math"><span class="pq-num">4</span><span class="pq-den">9</span></span></p><p>Square both parts, then simplify to lowest terms.</p></div><div class="pq-card"><h4>Algebraic fraction</h4><p class="pq-eq"><span class="pq-power"><span class="pq-paren">(</span><span class="pq-frac" role="math"><span class="pq-num">2x</span><span class="pq-den">3y</span></span><span class="pq-paren">)</span><sup>3</sup></span> = <span class="pq-frac" role="math"><span class="pq-num">8x³</span><span class="pq-den">27y³</span></span></p><p>Cube the coefficients and both letters in their respective parts. Assume y ≠ 0.</p></div></div>
<h3>The law does not distribute over addition</h3>
<div class="pq-layout"><div class="pq-card"><h4>A product</h4><p class="pq-eq">(ab)² = a²b²</p><p class="pq-good">The law applies to products.</p></div><div class="pq-card"><h4>A sum</h4><p class="pq-eq">(a + b)²</p><p class="pq-caution">This means (a + b)(a + b). In general it is not equal to a² + b².</p><p>For example, (2 + 3)² = 25 but 2² + 3² = 13.</p></div></div>
<h3>Practise powers of products and quotients</h3>
<div class="pq-builder"><div class="pq-controls"><label for="pq-mode" class="pq-field">Question type<select id="pq-mode"><option value="product">Algebraic products</option><option value="quotient">Algebraic quotients</option><option value="numeric">Numerical products and fractions</option><option value="mixed">Mixed practice</option></select></label><button id="pq-reset" class="pq-btn secondary" type="button">Reset practice</button></div><div class="pq-recall"><p id="pq-round" class="pq-small">Question 1</p><p id="pq-question" class="pq-question" aria-live="polite"></p><p class="pq-eq pq-hidden" id="pq-q-math" hidden></p><p class="pq-small" id="pq-q-cond"></p>
<form id="pq-term-form" class="pq-hidden" novalidate><div class="pq-controls"><label class="pq-field" for="pq-answer">Answer<input id="pq-answer" type="text" maxlength="40" autocomplete="off"></label><button class="pq-btn" id="pq-term-check" type="submit">Check answer</button></div></form>
<form id="pq-frac-form" class="pq-hidden" hidden novalidate><div class="pq-controls"><div class="pq-type-fraction"><label class="pq-field" for="pq-numerator">Numerator<input id="pq-numerator" type="text" maxlength="40" autocomplete="off"></label><label class="pq-field" for="pq-denominator">Denominator<input id="pq-denominator" type="text" maxlength="40" autocomplete="off"></label></div><button type="submit" class="pq-btn" id="pq-frac-check">Check answer</button></div></form>
<p class="pq-small">Use ^ to type indices, for example 8x^3 or 9a^2b^4.</p><p class="pq-feedback" id="pq-feedback" role="status"></p><div class="pq-controls"><button class="pq-btn secondary" id="pq-reveal" type="button">Reveal answer</button><button class="pq-btn" id="pq-next" type="button" disabled>Next question</button></div><p id="pq-score" class="pq-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="pq-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt. You can retry before moving on.</p></div>
<noscript><p>JavaScript is required for the interactive factor model and practice trainer. The static examples and explanations above remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> applying the index to only one factor, multiplying the coefficient by the index, raising only the numerator of a fraction, ignoring negative signs, or distributing a power across a sum.</div><div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall multiplying powers with the same base and raising a power to another power.</p></div>
</div>
<script>
(function(){
'use strict';
const digits='⁰¹²³⁴⁵⁶⁷⁸⁹',superNum=n=>String(n).split('').map(c=>digits[Number(c)]).join('');
const signed=s=>String(s).replace('-','−');
const term=(a,n)=> (String(a).startsWith('-')?'('+signed(a)+')':String(a))+superNum(n);
const allowedA=['2','3','-2','5','x','a','y'],allowedB=['3','4','-3','5','x','y','b'];
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a;};
function simplifyFraction(a,b){
 if(b===0n)throw Error('Denominator cannot be zero.');
 const g=gcd(a,b),sign=b<0n?-1n:1n;return {n:String(sign*a/g),d:String(sign*b/g)};
}
function model(kind,a,b,n){
 a=String(a);b=String(b);if(!['product','quotient'].includes(kind)||!allowedA.includes(a)||!allowedB.includes(b)||!Number.isInteger(n)||n<1||n>5)throw Error('Choose a supported pair and positive index.');
 const numeric=/^-?\d+$/.test(a)&&/^-?\d+$/.test(b),first=Array(n).fill(a),second=Array(n).fill(b);
 const value=numeric?(kind==='product'?{n:String((BigInt(a)*BigInt(b))**BigInt(n)),d:'1'}:simplifyFraction(BigInt(a)**BigInt(n),BigInt(b)**BigInt(n))):null;
 return {kind,a,b,n,first,second,copies:Array.from({length:n},(_,i)=>({index:i+1,a,b})),numeric,value,firstPower:term(a,n),secondPower:term(b,n)};
}
function monomial(coefficient,variables){
 let out=coefficient===1&&Object.keys(variables).length?'':String(coefficient);
 for(const v of Object.keys(variables).sort())out+=v+(variables[v]===1?'':'^'+variables[v]);
 return out||'1';
}
function displayTerm(s){return signed(s).replace(/\^(\d+)/g,(_,n)=>superNum(n));}
function questions(mode){
 if(!['product','quotient','numeric','mixed'].includes(mode))throw Error('Choose a practice mode.');
 const qs=[];
 if(mode==='product'||mode==='mixed'){
  const cases=[[2,'x',1,'',0,3],[3,'a',2,'',0,2],[-2,'p',1,'',0,3],[4,'y',1,'',0,2],[2,'a',2,'b',1,3],[3,'x',1,'y',2,2],[-3,'p',2,'q',1,2],[1,'x',2,'y',3,2],[1,'a',1,'b',1,4],[5,'m',1,'n',1,2],[2,'t',3,'',0,2],[1,'p',2,'q',2,3]];
  for(let i=0;i<cases.length;i++){
   const [c,v,m,w,k,n]=cases[i],original=monomial(c,{[v]:m,...(w?{[w]:k}:{})}),vars={[v]:m*n,...(w?{[w]:k*n}:{})},ans=monomial(c**n,vars);
   qs.push({id:'p'+i,type:'term',prompt:'Simplify ('+displayTerm(original)+')'+superNum(n)+'.',answer:ans,explain:'Raise the coefficient to the power '+n+' and multiply each variable index by '+n+'. The result is '+displayTerm(ans)+'.'});
  }
 }
 if(mode==='quotient'||mode==='mixed'){
  const cases=[[2,'x',1,3,'',0,3],[1,'a',1,5,'',0,2],[3,'x',2,2,'y',1,2],[2,'p',1,5,'q',2,3],[-2,'a',1,3,'b',1,2],[1,'x',3,2,'y',1,2],[4,'p',1,3,'q',2,2],[3,'a',2,7,'',0,2],[1,'x',1,2,'y',2,3],[2,'m',2,3,'n',1,2],[-3,'x',1,2,'y',1,3],[5,'a',1,2,'b',1,2]];
  for(let i=0;i<cases.length;i++){
   const [c,v,m,d,w,k,n]=cases[i],top=monomial(c,{[v]:m}),bottom=monomial(d,w?{[w]:k}:{}),ansTop=monomial(c**n,{[v]:m*n}),ansBottom=monomial(d**n,w?{[w]:k*n}:{});
   qs.push({id:'q'+i,type:'fraction',prompt:'Simplify the quotient raised to this power.',fraction:{top:displayTerm(top),bottom:displayTerm(bottom),n},condition:w?w+' ≠ 0':'',answer:[ansTop,ansBottom],explain:'Raise the entire numerator and denominator to the power '+n+'. Numerator: '+displayTerm(ansTop)+'. Denominator: '+displayTerm(ansBottom)+'.'});
  }
 }
 if(mode==='numeric'||mode==='mixed'){
  for(const [i,a,b,n] of [[0,2,3,2],[1,3,4,2],[2,2,5,3],[3,-2,3,3],[4,-3,2,2],[5,4,2,3]]){
   qs.push({id:'np'+i,type:'term',prompt:'Calculate ('+signed(a)+' × '+signed(b)+')'+superNum(n)+'.',answer:String((a*b)**n),explain:'Raise both factors to the power '+n+', then multiply. The value is '+signed((a*b)**n)+'.'});
  }
  for(const [i,a,b,n] of [[0,2,3,2],[1,3,5,3],[2,4,6,2],[3,3,7,2],[4,-2,5,3],[5,5,2,2]]){
   const val=simplifyFraction(BigInt(a)**BigInt(n),BigInt(b)**BigInt(n));
   qs.push({id:'nq'+i,type:'fraction',prompt:'Calculate the value. Give the fraction in lowest terms.',fraction:{top:signed(a),bottom:signed(b),n},condition:'',answer:[val.n,val.d],explain:'Raise both numerator and denominator to the power '+n+', then simplify. Numerator: '+signed(val.n)+'. Denominator: '+val.d+'.'});
  }
 }
 return qs;
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function parseMonomial(s){
 s=String(s).trim().replace(/−/g,'-').replace(/\s+/g,'').replace(/[×·∙]/g,'*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,x=>'^'+Array.from(x,c=>digits.indexOf(c)).join(''));
 const m=s.match(/^([+-]?)(\d+)?(.*)$/);if(!m||(!m[2]&&!m[3]))return null;
 const c=Number((m[1]==='-'?'-':'')+(m[2]||'1'));if(!Number.isSafeInteger(c))return null;
 let rest=m[3],vars={};if(rest.startsWith('*')){if(!m[2])return null;rest=rest.slice(1);if(!rest)return null;}
 while(rest){
  const x=rest.match(/^([a-zA-Z])(?:\^(?:\((\d+)\)|(\d+)))?/);if(!x)return null;
  const v=x[1],n=Number(x[2]||x[3]||1);if(Object.hasOwn(vars,v)||!Number.isSafeInteger(n)||n<1)return null;vars[v]=n;rest=rest.slice(x[0].length);if(rest.startsWith('*')){rest=rest.slice(1);if(!rest)return null;}
 }
 if(c===0&&Object.keys(vars).length)return null;return monomial(c,vars);
}
function grade(q,answer){
 if(q.type==='fraction'){
  if(!Array.isArray(answer)||answer.length!==2||answer.some(x=>!String(x).trim()))return {status:'empty',message:'Enter both numerator and denominator.'};
  const top=parseMonomial(answer[0]),bottom=parseMonomial(answer[1]);
  if(top===q.answer[0]&&bottom===q.answer[1])return {status:'correct',message:'Correct. '+q.explain};
  return {status:'retry',message:'Not quite. Apply the power to both the numerator and denominator. Check that the fraction is fully simplified and the numerical coefficient in the denominator is positive.'};
 }
 if(!String(answer).trim())return {status:'empty',message:'Enter an answer first.'};
 const a=parseMonomial(answer);return a===q.answer?{status:'correct',message:'Correct. '+q.explain}:{status:'retry',message:'Not quite. Raise every factor to the outer power, then simplify the result.'};
}
function scoreAttempt(stats,already,correct){return already?stats:{attempted:stats.attempted+1,correct:stats.correct+(correct?1:0)};}
if(typeof module==='object'&&module.exports)module.exports={model,questions,shuffle,parseMonomial,grade,scoreAttempt,superNum,simplifyFraction};
if(typeof document==='undefined')return;
function el(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=String(content);return e;}
function fraction(top,bottom){const f=el('span','pq-frac'),a=el('span','pq-num'),b=el('span','pq-den');a.append(top);b.append(bottom);f.append(a,b);f.setAttribute('role','math');return f;}
function powerNode(content,n,brackets=true){const w=el('span','pq-power');if(brackets)w.append(el('span','pq-paren','('),content,el('span','pq-paren',')'));else w.append(content);w.append(el('sup','',n));return w;}
function factorPower(a,n){return powerNode(el('span','',signed(a)),n,String(a).startsWith('-'));}
function chip(a,second){return el('span','pq-factor'+(second?' second':''),signed(a));}
function rowFactors(row,values,second){row.replaceChildren();values.forEach((v,i)=>{if(i)row.append(el('span','pq-times','×'));row.append(chip(v,second));});}
function setup(){
 const by=id=>document.getElementById('pq-'+id),kind=by('kind');if(!kind)return;
 const a=by('a'),b=by('b'),index=by('index'),indexValue=by('index-value'),copies=by('copies'),equation=by('equation'),regroup=by('regroup'),first=by('first-factors'),second=by('second-factors'),regroupContent=by('regroup-content'),productSign=by('product-sign'),show=by('show'),note=by('note'),numeric=by('numeric'),numericValue=by('numeric-value'),condition=by('condition'),aLabel=by('a-label'),bLabel=by('b-label'),copiesLabel=by('copies-label');
 function render(){
  const m=model(kind.value,a.value,b.value,Number(index.value)),visible=show.checked,quot=m.kind==='quotient';
  indexValue.textContent=m.n;index.setAttribute('aria-valuetext',m.n+' copies');aLabel.textContent=quot?'Numerator':'First factor';bLabel.textContent=quot?'Denominator':'Second factor';copiesLabel.textContent=m.n+(m.n===1?' copy':' copies')+' of the '+(quot?'quotient':'product')+' multiplied together';
  copies.replaceChildren();
  for(const c of m.copies){
   const card=el('div','pq-copy');card.append(el('div','pq-copy-label','Copy '+c.index));
   if(quot){const f=el('div','pq-quotient-copy'),top=el('div','pq-num'),bottom=el('div','pq-den');top.append(chip(c.a,false));bottom.append(chip(c.b,true));f.append(top,bottom);card.append(f);}
   else{const row=el('div','pq-product-copy');row.append(chip(c.a,false),el('span','pq-times','×'),chip(c.b,true));card.append(row);}
   copies.append(card);
  }
  let left;
  if(quot)left=powerNode(fraction(el('span','',signed(m.a)),el('span','',signed(m.b))),m.n);
  else left=powerNode(el('span','',signed(m.a)+' × '+(m.b.startsWith('-')?'('+signed(m.b)+')':m.b)),m.n);
  equation.replaceChildren(left,el('span','','='));
  if(!visible)equation.append(el('span','','?'));
  else if(quot)equation.append(fraction(factorPower(m.a,m.n),factorPower(m.b,m.n)));
  else equation.append(factorPower(m.a,m.n),el('span','','×'),factorPower(m.b,m.n));
  regroup.hidden=!visible;regroupContent.className=quot?'pq-regroup-frac':'pq-combine';
  productSign.hidden=quot;rowFactors(first,m.first,false);rowFactors(second,m.second,true);
  condition.textContent=quot&&!/^-?\d+$/.test(m.b)?'Assume '+m.b+' ≠ 0, so the quotient is defined.':'';
  note.textContent=visible?(quot?'There are '+m.n+' copies of the numerator and '+m.n+' copies of the denominator. Both are raised to the same power.':'There are '+m.n+' copies of each factor. Raise each factor to the same power.'): 'Predict the result, then reveal the regrouped factors.';
  numeric.hidden=!visible||!m.numeric;numericValue.replaceChildren();if(m.value){const q=m.value;
   if(q.d==='1')numericValue.append(el('span','',signed(q.n)));
   else{if(q.n.startsWith('-'))numericValue.append(el('span','','−'));numericValue.append(fraction(el('span','',q.n.replace('-','')),el('span','',q.d)));}
  }
 }
 kind.addEventListener('change',render);a.addEventListener('change',render);b.addEventListener('change',render);index.addEventListener('input',render);show.addEventListener('change',render);
 const mode=by('mode'),question=by('question'),qMath=by('q-math'),qCond=by('q-cond'),termForm=by('term-form'),fracForm=by('frac-form'),answer=by('answer'),num=by('numerator'),den=by('denominator'),termCheck=by('term-check'),fracCheck=by('frac-check'),reveal=by('reveal'),next=by('next'),reset=by('reset'),score=by('score'),progress=by('round'),feedback=by('feedback');
 const say=(e,message,state='')=>{e.textContent=message;e.dataset.state=state;};
 let pool=[],q=null,i=0,attempted=false,finished=false,stats={attempted:0,correct:0};
 function updateScore(){score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;progress.textContent='Question '+(i+1)+' of '+pool.length;}
 function freeze(state){for(const e of [answer,num,den,termCheck,fracCheck,reveal])e.disabled=state;}
 function loadQuestion(){q=pool[i];freeze(false);question.textContent=q.prompt;attempted=false;finished=false;answer.value=num.value=den.value='';qMath.replaceChildren();qMath.hidden=q.type!=='fraction';qCond.textContent=q.condition?'Assume '+q.condition+'.':'';if(q.fraction)qMath.append(powerNode(fraction(el('span','',q.fraction.top),el('span','',q.fraction.bottom)),q.fraction.n));termForm.hidden=q.type!=='term';fracForm.hidden=q.type!=='fraction';say(feedback,'');next.disabled=true;updateScore();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={attempted:0,correct:0};loadQuestion();}
 function submit(e){e.preventDefault();if(finished)return;const g=grade(q,q.type==='fraction'?[num.value,den.value]:answer.value);say(feedback,g.message,g.status==='empty'?'retry':g.status);if(g.status==='empty')return;stats=scoreAttempt(stats,attempted,g.status==='correct');attempted=true;next.disabled=false;updateScore();if(g.status==='correct'){finished=true;freeze(true);}}
 termForm.addEventListener('submit',submit);fracForm.addEventListener('submit',submit);
 for(const e of [answer,num,den])e.addEventListener('input',()=>{if(!finished)say(feedback,'');});
 reveal.addEventListener('click',()=>{if(finished)return;stats=scoreAttempt(stats,attempted,false);attempted=true;finished=true;freeze(true);if(q.type==='fraction'){num.value=q.answer[0];den.value=q.answer[1];}else answer.value=q.answer;say(feedback,'Answer revealed. '+q.explain);next.disabled=false;updateScore();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;loadQuestion();});
 mode.addEventListener('change',start);reset.addEventListener('click',start);render();start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
