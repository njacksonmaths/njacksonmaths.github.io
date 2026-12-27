---
layout: skill
title: Changing Bases and Mixed Indices
skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--changing-bases-and-mixed-indices
objective: Rewrite compatible bases using a common base, then combine positive, negative and fractional indices using the index laws.
hero:
  left: 8^(2/3) × 4^(-1/2)
  right: '2'
  caption: Rewrite both powers with base 2.
video_id: ''
video_title: Changing bases and mixed indices
video_plan:
- Recognise families of compatible powers, such as 2, 4, 8, 16 and 32.
- Rewrite different bases as powers of a chosen common base.
- Use the power-of-a-power law to multiply the original and new indices.
- Combine common-base powers by adding for multiplication and subtracting for division.
- Include negative and fractional indices, and rewrite reciprocal bases as negative powers.
- Check the resulting single power, simplify or evaluate it when required, and avoid applying same-base laws to incompatible bases.
examples:
- heading: Multiplication with different bases
  prompt: Write 8² × 4³ as a power of 2.
  steps:
  - Rewrite 8 = 2³ and 4 = 2². The expression becomes (2³)² × (2²)³.
  - 'Multiply the nested indices: 2⁶ × 2⁶.'
  - 'Add the indices: 6 + 6 = 12.'
  answer: 2¹²
  note: The multiplication law applies after the bases match.
- heading: Division with different bases
  prompt: Calculate 27² ÷ 9³.
  steps:
  - Rewrite 27 = 3³ and 9 = 3².
  - (3³)² ÷ (3²)³ = 3⁶ ÷ 3⁶.
  - 'Subtract the indices: 6 − 6 = 0. Since 3⁰ = 1, the value is 1.'
  answer: '1'
  note: Equal powers of a non-zero base divide to give 1.
- heading: Mixed negative and fractional indices
  prompt: Calculate 64^(-2/3) × 8^(1/3).
  steps:
  - Rewrite 64 = 2⁶ and 8 = 2³.
  - 'Multiply the indices: 6 × negative two thirds = −4, and 3 × one third = 1.'
  - The expression becomes 2⁻⁴ × 2¹ = 2⁻³. Take the reciprocal of 2³.
  answer: 1/8
  note: An index of −3 gives a reciprocal, not a negative value.
- heading: Use a reciprocal base
  prompt: Calculate (1/9)^(-3/2) ÷ 27^(2/3).
  steps:
  - Rewrite 1/9 = 3⁻² and 27 = 3³.
  - 'Multiply the nested indices: negative 2 times negative three halves gives 3; 3 times two thirds gives 2.'
  - The expression becomes 3³ ÷ 3² = 3¹.
  answer: '3'
  note: A reciprocal base already contributes a negative power of the common base.
diagnostic:
- prompt: Write 8² × 4³ as a power of 2.
  options:
  - text: 2⁵
    correct: false
    feedback: Adding 2 and 3 would wrongly treat the original bases as equal.
  - text: 2¹²
    correct: true
    feedback: Correct. Convert to 2⁶ × 2⁶ before adding the indices.
  - text: 2³⁶
    correct: false
    feedback: Multiply the nested indices, but add the resulting indices for a product.
  - text: 2⁶
    correct: false
    feedback: This accounts for only one of the two original factors.
- prompt: Which is equivalent to 27^(-2/3)?
  options:
  - text: 3²
    correct: false
    feedback: The negative sign means a reciprocal; the resulting index is negative.
  - text: 3⁻⁶
    correct: false
    feedback: Multiply 3 by negative two thirds, not by negative 2.
  - text: 3⁻²
    correct: true
    feedback: Correct. 27 = 3³ and 3 times negative two thirds is −2.
  - text: 3^(1/3)
    correct: false
    feedback: The indices of a power raised to another power are multiplied, not added.
- prompt: Simplify (1/4)^(-1/2) × 8^(-1/3).
  options:
  - text: '1'
    correct: true
    feedback: Correct. The terms become 2¹ and 2⁻¹, so the product is 2⁰ = 1.
  - text: 1/4
    correct: false
    feedback: The two negative indices in the first term multiply to give a positive index.
  - text: '4'
    correct: false
    feedback: The second term is the reciprocal of 2, not 2.
  - text: −1
    correct: false
    feedback: Neither positive base becomes negative when its index is negative.
practice:
- heading: Rewrite compatible whole-number bases
  items:
  - prompt: Write 8² × 4³ as a power of 2. Give the index.
    answer_type: number
    answer: '12'
    solution: 8 = 2³ and 4 = 2². Multiply the nested indices to get 2⁶ × 2⁶ = 2¹².
  - prompt: Write 27² ÷ 9 as a power of 3. Give the index.
    answer_type: number
    answer: '4'
    solution: 27 = 3³ and 9 = 3². The expression is 3⁶ ÷ 3² = 3⁴.
  - prompt: Write 25³ × 125² as a power of 5. Give the index.
    answer_type: number
    answer: '12'
    solution: 25 = 5² and 125 = 5³. Multiplying the nested indices gives 5⁶ × 5⁶ = 5¹².
  - prompt: Write 100² ÷ 10³ as a power of 10. Give the index.
    answer_type: number
    answer: '1'
    solution: 100 = 10². Hence 10⁴ ÷ 10³ = 10¹.
- heading: Combine negative and fractional indices
  items:
  - prompt: Write 8^(2/3) × 4^(-1/2) as a power of 2. Give the index.
    answer_type: number
    answer: '1'
    solution: 8 = 2³ and 4 = 2². The resulting powers are 2² and 2⁻¹, so the product is 2¹.
  - prompt: Write 27^(-2/3) ÷ 9^(1/2) as a power of 3. Give the index.
    answer_type: number
    answer: '-3'
    solution: 'The two powers become 3⁻² and 3¹. Subtract the indices: −2 − 1 = −3.'
  - prompt: Write 16^(3/4) × 8^(-2/3) as a power of 2. Give the index.
    answer_type: number
    answer: '1'
    solution: 16 = 2⁴ and 8 = 2³. The terms become 2³ and 2⁻², so the product is 2¹.
  - prompt: Write 25^(3/2) ÷ 125^(1/3) as a power of 5. Give the index.
    answer_type: number
    answer: '2'
    solution: 25 = 5² and 125 = 5³. The resulting expression is 5³ ÷ 5¹ = 5².
- heading: Use reciprocal bases and mixed-index expressions
  items:
  - prompt: Calculate (1/4)^(-3/2) × 8^(-1/3).
    answer_type: number
    answer: '4'
    solution: 1/4 = 2⁻² and 8 = 2³. The terms become 2³ and 2⁻¹, so the product is 2² = 4.
  - prompt: Calculate 9^(3/4) × 27^(-1/2).
    answer_type: number
    answer: '1'
    solution: Rewrite as powers of 3. The indices become 3/2 and −3/2. Their sum is zero, so the product is 3⁰ = 1.
  - prompt: Write 4^(1/3) × 8^(1/2) as a power of 2. Give the index as a fraction in simplest form.
    answer_type: fraction
    answer: 13/6
    required_form: simplest_form
    solution: '4 = 2² and 8 = 2³. The resulting indices are 2/3 and 3/2. Add them: 4/6 + 9/6 = 13/6.'
  - prompt: Calculate 81^(-3/4) ÷ (1/9)^(-1/2). Give a fraction in simplest form.
    answer_type: fraction
    answer: 1/81
    required_form: simplest_form
    solution: 81 = 3⁴ and 1/9 = 3⁻². The powers become 3⁻³ and 3¹. Dividing gives 3⁻⁴ = 1/81.
challenge:
  prompt: Find the positive integers m and n such that 4^(m/2) × 8^(1/3) = 32 and 27^(n/3) ÷ 9^(-1/2) = 81. Then calculate (1/4)^(-m/2) × 8^(-n/3).
  answer_type: multi_part
  parts:
  - label: m
    answer_type: number
    answer: '4'
  - label: n
    answer_type: number
    answer: '3'
  - label: Final value
    answer_type: number
    answer: '2'
  solution: 'Rewrite the first equation in base 2: 4^(m/2) = 2ᵐ and 8^(1/3) = 2¹. Since 32 = 2⁵, m + 1 = 5, so m = 4. Rewrite the second equation in base 3: 27^(n/3) = 3ⁿ and 9^(-1/2) = 3⁻¹. Since 81 = 3⁴, n − (−1) = 4, so n = 3. In the final expression, the indices in base 2 become m and −n. Their sum is 4 − 3 = 1, giving 2¹ = 2.'
related:
- kind: Prerequisite
  title: Multiplying Powers with the Same Base
  skill_id: skill-number--powers-roots-and-standard-form--index-laws--multiplying-powers-with-the-same-base
  description: Add indices when multiplying matching bases.
- kind: Prerequisite
  title: Negative Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-fractional-indices
  description: Combine reciprocals, roots and powers.
- kind: Related skill
  title: Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--unit-fractional-indices
  description: Recognise the denominator of a unit fractional index as the order of the root.
- kind: Related skill
  title: Negative Integer Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--negative-integer-indices
  description: Rewrite reciprocal bases as negative powers.
- kind: Related skill
  title: Non-Unit Fractional Indices
  skill_id: skill-number--powers-roots-and-standard-form--negative-and-fractional-indices--non-unit-fractional-indices
  description: Combine roots with integer powers.
- kind: Next skill
  title: Converting Large Numbers to Standard Form
  skill_id: skill-number--powers-roots-and-standard-form--standard-form--converting-large-numbers-to-standard-form
  description: Express large numbers using powers of ten.
---
<style>
.cb-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.17em;vertical-align:middle;line-height:1.25}
.cb-math[display="block"]{display:block;margin:8px auto}
.cb-card{background:#fff;border:1px solid #d5e0e8;border-radius:10px;padding:14px;min-width:0}
.cb-card h4,.cb-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.cb-small{font-size:.88rem;color:#526877}
.cb-eq{font-size:clamp(1.15rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.7;overflow-wrap:anywhere}
.cb-builder{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:14px;margin:12px 0}
.cb-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.cb-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.cb-field select,.cb-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.cb-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.cb-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.cb-btn:disabled{opacity:.5;cursor:not-allowed}
.cb-btn:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.cb-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.cb-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.cb-rule .cb-eq{margin:8px 0;font-size:clamp(1.4rem,4vw,2.1rem)}
.cb-inverse{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:center;background:white;border:1px solid #d5e0e8;border-radius:10px;padding:14px;margin:12px 0}
.cb-value{background:#f3faf8;border:1px solid #a8d7ce;border-radius:9px;color:#075d55;text-align:center;font-size:clamp(1.2rem,3vw,1.65rem);font-weight:800;padding:10px 5px;overflow-wrap:anywhere}
.cb-arrow{display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center;color:#23445e;font-weight:700;font-size:.83rem}
.cb-arrow strong{font-size:1.8rem;line-height:1.15;color:#08786f}
.cb-product{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;padding:12px;background:white;border:1px solid #d5e0e8;border-radius:9px}
.cb-factor{background:#b6e2d8;color:#123e3a;border:1px solid #137e74;border-radius:6px;padding:5px 10px;font-weight:800;font-size:1.25rem;min-width:34px;text-align:center}
.cb-times{color:#526877;font-weight:800}
.cb-equation{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:9px;background:#e4f4ef;border:1px solid #b9dbd2;border-radius:9px;padding:12px;margin:10px 0;font-size:clamp(1.1rem,3vw,1.65rem);font-weight:750;color:#075d55;line-height:1.5}
.cb-good{background:#e4f4ef;border:1px solid #b9dbd2;padding:10px;border-radius:8px;margin:8px 0}
.cb-note{background:#fff8e9;border:1px solid #e6c58a;padding:10px;border-radius:8px;margin:8px 0;color:#734a13}
.cb-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.cb-question{text-align:center;font-size:clamp(1.3rem,4vw,1.85rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0}
.cb-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.cb-feedback[data-state=correct]{color:#075d55}.cb-feedback[data-state=retry]{color:#a63b25}
.cb-inline-check{display:flex;gap:8px;align-items:center;font-weight:700;color:#23445e;margin:10px 0}
.cb-inline-check input{width:1rem;height:1rem;accent-color:#08786f}
.cb-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin:12px 0}
.cb-fact{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:10px;text-align:center}
.cb-fact strong{display:block;color:#075d55;font-size:1.25rem;margin-top:6px}
.cb-builder [hidden]{display:none!important}
@media(max-width:680px){.cb-layout{grid-template-columns:1fr}.cb-inverse{gap:6px;padding:9px}.cb-arrow{font-size:.75rem}.cb-arrow strong{font-size:1.45rem}}
@media(max-width:440px){.cb-builder,.cb-card{padding:10px}.cb-btn{font-size:.86rem}.cb-factor{min-width:26px;padding:4px 6px}.cb-equation{padding:8px}.cb-fact{padding:8px}}
@media print{.cb-controls,.cb-inline-check,.cb-feedback{display:none!important}}
</style>
<style>
.cb-role-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:10px 0}.cb-role{border:1px solid #d5e0e8;background:#fff;border-radius:10px;padding:12px;text-align:center}.cb-role.root{border-color:#a8d7ce;background:#f3faf8}.cb-role.power{border-color:#e6c58a;background:#fff8e9}.cb-role strong{display:block;color:#23445e}.cb-role .cb-eq{margin:4px 0}
.cb-flow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.85fr) minmax(0,1fr) minmax(0,.85fr) minmax(0,1fr);gap:7px;align-items:center;background:white;border:1px solid #d5e0e8;border-radius:10px;padding:12px;margin:10px 0}
.cb-flow .cb-value{height:auto;min-height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.cb-value small{font-size:.69rem;color:#526877;font-weight:650;display:block;line-height:1.35}
.cb-value strong{overflow-wrap:anywhere;max-width:100%}
.cb-flow .cb-arrow{font-size:.8rem;color:#23445e}
.cb-flow .cb-arrow.root{color:#08786f}.cb-flow .cb-arrow.power{color:#895812}.cb-flow .cb-arrow.power strong{color:#895812}
.cb-flow .cb-value.middle{background:#fff8e9;border-color:#e6c58a;color:#895812}
.cb-flow .cb-value.final{background:#e4f4ef;border-color:#a8d7ce}
.cb-route-label{font-weight:700;color:#23445e}
.cb-flow .cb-value[aria-live]{font-weight:800}
.cb-factor-result{font-weight:750;color:#075d55;overflow-wrap:anywhere}
@media(max-width:580px){.cb-flow{grid-template-columns:1fr;padding:10px;gap:4px}.cb-flow .cb-value{min-height:44px}.cb-flow .cb-arrow strong{transform:rotate(90deg);line-height:1.1}.cb-flow .cb-arrow{gap:2px}.cb-role-grid{gap:6px}.cb-role{padding:9px}.cb-value small{font-size:.74rem}}
</style>
<style>
.cb-three-roles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}
.cb-role.reciprocal{background:#edf0fb;border-color:#b8c3e3;color:#3e5188}
.cb-flow{grid-template-columns:minmax(0,1fr) minmax(0,.75fr) minmax(0,1fr) minmax(0,.75fr) minmax(0,1fr) minmax(0,.75fr) minmax(0,1fr);gap:5px}
.cb-flow .cb-value{font-size:clamp(.9rem,2.3vw,1.4rem);min-height:85px}
.cb-flow .cb-value .cb-math{font-size:1.05em}
.cb-flow .cb-arrow.reciprocal,.cb-flow .cb-arrow.reciprocal strong{color:#4c61a1}
.cb-flow .cb-value.second{background:#eef1fb;border-color:#b8c3e3;color:#3e5188}
.cb-role .cb-math{font-size:1.3em}
@media(max-width:700px){.cb-flow{grid-template-columns:1fr;gap:3px}.cb-flow .cb-value{min-height:48px;font-size:1.25rem}.cb-flow .cb-arrow strong{transform:rotate(90deg);line-height:1.1}.cb-flow .cb-arrow{gap:2px}.cb-three-roles{grid-template-columns:1fr}.cb-three-roles .cb-role{display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left}.cb-three-roles .cb-role p{margin:4px 0}}
</style>
<style>
.cb-family{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:8px;margin:10px 0}
.cb-family .cb-card{text-align:center;padding:10px 8px}
.cb-family .cb-card strong{display:block;font-size:1.2rem;color:#075d55}
.cb-family .cb-card small{color:#526877}
.cb-steps{display:grid;gap:8px;margin:12px 0}
.cb-stage{background:white;border:1px solid #d5e0e8;border-radius:9px;padding:10px 12px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);align-items:center;gap:12px}
.cb-stage strong{font-size:.86rem;color:#23445e}
.cb-stage .cb-eq{margin:0;text-align:center;font-size:clamp(1.15rem,3vw,1.5rem)}
.cb-stage.final{border-color:#a8d7ce;background:#e4f4ef}
.cb-stage.final .cb-eq{font-weight:800}
.cb-eq-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.25em;min-width:0}
.cb-expression{font-size:clamp(1.25rem,3vw,1.7rem);font-weight:750;color:#075d55;text-align:center;line-height:1.7}
.cb-equal{display:inline-block;color:#526877}
.cb-families{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0}
.cb-families .cb-card{padding:9px 12px;min-width:0}
.cb-families .cb-card .cb-eq{margin:3px 0}
.cb-math{max-width:100%}
@media(max-width:550px){.cb-stage{grid-template-columns:1fr;gap:5px}.cb-stage strong{text-align:left}.cb-families{grid-template-columns:1fr}.cb-stage .cb-eq{font-size:1.15rem}}
</style>

<div class="knowledge-text">
<h3>Find a common base</h3>
<p>Index laws for multiplying and dividing powers apply when the bases match. If the bases look different, check whether they are powers of a common number.</p>
<div class="cb-family"><div class="cb-card"><strong>Base 2</strong><p class="cb-eq">2, 4, 8, 16</p><small>First, second, third and fourth powers</small></div><div class="cb-card"><strong>Base 3</strong><p class="cb-eq">3, 9, 27, 81</p><small>First, second, third and fourth powers</small></div><div class="cb-card"><strong>Base 5</strong><p class="cb-eq">5, 25, 125, 625</p><small>First, second, third and fourth powers</small></div><div class="cb-card"><strong>Base 10</strong><p class="cb-eq">10, 100, 1000, 10000</p><small>First, second, third and fourth powers</small></div></div>
<div class="cb-families"><div class="cb-card"><h4>Whole-number bases</h4><p class="cb-eq">4 = 2², 8 = 2³, 16 = 2⁴</p><p>All three are powers of 2.</p></div><div class="cb-card"><h4>Reciprocal bases</h4><p class="cb-eq"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 9"><mfrac><mn>1</mn><mn>9</mn></mfrac></math> = 3⁻², 27 = 3³</p><p>A reciprocal is also a power of the common base.</p></div></div>
<h3>Rewrite each power, then apply the correct law</h3>
<div class="cb-rule"><p class="cb-eq"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="a to the power p, raised to x, equals a to the power p x"><msup><mrow><mo>(</mo><msup><mi>a</mi><mi>p</mi></msup><mo>)</mo></mrow><mi>x</mi></msup><mo>=</mo><msup><mi>a</mi><mrow><mi>p</mi><mi>x</mi></mrow></msup></math></p><p>Use the power-of-a-power law first. With a common positive base, add indices for multiplication or subtract them for division.</p></div>
<div class="cb-steps"><div class="cb-stage"><strong>Original expression</strong><p class="cb-eq"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="8 to the power 2 over 3"><msup><mn>8</mn><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> × <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 to the power -1 over 2"><msup><mn>4</mn><mrow><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></msup></math></p></div><div class="cb-stage"><strong>Rewrite bases</strong><p class="cb-eq">8 = 2³ and 4 = 2²</p></div><div class="cb-stage"><strong>Multiply nested indices</strong><p class="cb-eq">3 × <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 over 3"><mfrac><mn>2</mn><mn>3</mn></mfrac></math> = 2 and 2 × (−<math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 2"><mfrac><mn>1</mn><mn>2</mn></mfrac></math>) = −1</p></div><div class="cb-stage"><strong>Combine matching bases</strong><p class="cb-eq">2² × 2⁻¹ = 2¹</p></div><div class="cb-stage"><strong>Evaluate if requested</strong><p class="cb-eq">2¹ = 2</p></div></div>
<p>Always multiply the nested indices before adding or subtracting the resulting indices. The method works with positive, negative, zero and fractional indices for positive bases.</p>
<div class="cb-builder"><h4>Interactive common-base explorer</h4><p>Choose a family and two powers. Change the operation to see how the indices combine. Try a reciprocal base or a fractional index.</p>
<div class="cb-controls"><label class="cb-field" for="cb-family">Common base<select id="cb-family"><option value="2" selected>2</option><option value="3">3</option><option value="5">5</option><option value="10">10</option></select></label><label class="cb-field" for="cb-op">Operation<select id="cb-op"><option value="multiply">Multiply (×)</option><option value="divide">Divide (÷)</option></select></label><button type="button" class="cb-btn secondary" id="cb-reset-model">Reset explorer</button></div>
<div class="cb-controls"><label class="cb-field" for="cb-left-base">First base<select id="cb-left-base"><option value="3">8</option></select></label><label class="cb-field" for="cb-left-index">First index<select id="cb-left-index"><option value="2/3">Two thirds</option></select></label><label class="cb-field" for="cb-right-base">Second base<select id="cb-right-base"><option value="2">4</option></select></label><label class="cb-field" for="cb-right-index">Second index<select id="cb-right-index"><option value="-1/2">Negative one half</option></select></label></div>
<label class="cb-inline-check"><input type="checkbox" id="cb-hide"> Hide the final power to test yourself</label>
<div class="cb-equation" id="cb-original" aria-live="polite"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="8 to the power 2 over 3"><msup><mn>8</mn><mfrac><mn>2</mn><mn>3</mn></mfrac></msup></math> × <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 to the power -1 over 2"><msup><mn>4</mn><mrow><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></msup></math></div>
<div class="cb-steps">
<div class="cb-stage"><strong>1. Rewrite each base</strong><div class="cb-eq cb-eq-row" id="cb-rewrite">8 = 2³ and 4 = 2²</div></div>
<div class="cb-stage"><strong>2. Replace with powers of powers</strong><div class="cb-eq cb-eq-row" id="cb-nested"></div></div>
<div class="cb-stage"><strong>3. Multiply the nested indices</strong><div class="cb-eq cb-eq-row" id="cb-same-base">2² × 2⁻¹</div></div>
<div class="cb-stage"><strong>4. Combine the indices</strong><div class="cb-eq cb-eq-row" id="cb-combine">2 + (−1) = 1</div></div>
<div class="cb-stage final"><strong>5. Final power</strong><div class="cb-eq cb-eq-row" id="cb-final">2¹</div></div>
</div>
<p class="cb-good" id="cb-note">The bases now match. Add their indices to obtain 2¹ = 2.</p></div>
<h3>Use fractions correctly when combining indices</h3>
<div class="cb-layout"><div class="cb-card"><h4>Fractional indices</h4><p class="cb-eq"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="4 to the power 1 over 3"><msup><mn>4</mn><mfrac><mn>1</mn><mn>3</mn></mfrac></msup></math> × <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="8 to the power 1 over 2"><msup><mn>8</mn><mfrac><mn>1</mn><mn>2</mn></mfrac></msup></math> = <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 to the power 13 over 6"><msup><mn>2</mn><mfrac><mn>13</mn><mn>6</mn></mfrac></msup></math></p><p>The rewritten indices are two thirds and three halves. Use a common denominator before adding.</p></div><div class="cb-card"><h4>Negative index in a quotient</h4><p class="cb-eq"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="27 to the power -2 over 3"><msup><mn>27</mn><mrow><mo>−</mo><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msup></math> ÷ <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 to the power 1 over 2"><msup><mn>9</mn><mfrac><mn>1</mn><mn>2</mn></mfrac></msup></math> = 3⁻³</p><p>The rewritten indices are negative 2 and positive 1. Subtract the denominator index from the numerator index.</p></div><div class="cb-card"><h4>Reciprocal bases</h4><p class="cb-eq"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="(1/4) to the power -3 over 2"><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mn>4</mn></mfrac><mo>)</mo></mrow><mrow><mo>−</mo><mfrac><mn>3</mn><mn>2</mn></mfrac></mrow></msup></math> × <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="8 to the power -1 over 3"><msup><mn>8</mn><mrow><mo>−</mo><mfrac><mn>1</mn><mn>3</mn></mfrac></mrow></msup></math> = 2²</p><p>The first base is 2 to the power −2. Multiply that index by negative three halves to get 3.</p></div><div class="cb-card"><h4>Zero index</h4><p class="cb-eq"><math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 to the power 3 over 4"><msup><mn>9</mn><mfrac><mn>3</mn><mn>4</mn></mfrac></msup></math> × <math class="cb-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="27 to the power -1 over 2"><msup><mn>27</mn><mrow><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></msup></math> = 1</p><p>The rewritten indices are positive three halves and negative three halves. They add to zero.</p></div></div>
<h3>When bases do not match</h3>
<p>You cannot add or subtract indices simply because the expressions contain powers. For example, 2³ × 3² cannot be simplified using the same-base multiplication law. Calculate each power separately if a compatible common base is not available.</p>
<h3>Practise changing bases and mixed indices</h3>
<div class="cb-builder"><div class="cb-controls"><label for="cb-mode" class="cb-field">Question type<select id="cb-mode"><option value="whole">Positive whole-number indices</option><option value="negative">Negative integer indices</option><option value="fraction">Mixed fractional indices</option><option value="reciprocal">Reciprocal bases</option><option value="mixed">Mixed practice</option></select></label><button type="button" id="cb-reset" class="cb-btn secondary">Reset practice</button></div>
<div class="cb-recall"><p id="cb-round" class="cb-small">Question 1</p><p id="cb-prompt"></p><div id="cb-question" class="cb-question" aria-live="polite"></div>
<form id="cb-form" novalidate><div class="cb-controls"><label for="cb-answer" class="cb-field">Index of the common base<input id="cb-answer" type="text" maxlength="40" autocomplete="off"></label><button type="submit" id="cb-check" class="cb-btn">Check answer</button></div></form><p class="cb-small">Give the index only. Use / to type a fractional index.</p>
<p id="cb-feedback" class="cb-feedback" role="status"></p><div class="cb-controls"><button id="cb-reveal" class="cb-btn secondary" type="button">Reveal answer</button><button id="cb-next" class="cb-btn" type="button" disabled>Next question</button></div><p id="cb-score" class="cb-small" aria-live="polite">First answers correct: 0 / 0</p></div><p class="cb-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> adding indices before the bases match, adding nested indices instead of multiplying them, subtracting in the wrong order, and forgetting that a reciprocal base corresponds to a negative index.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall the multiplication and division laws, powers of powers, and negative and fractional indices.</p></div>
</div>
<script>
(function(){
'use strict';
const FAMILIES=[2,3,5,10],KS=[-2,-1,1,2,3,4];
const INDEXES=[['-3','−3'],['-2','−2'],['-1','−1'],['0','0'],['1','1'],['2','2'],['3','3'],['1/2','One half'],['2/3','Two thirds'],['3/2','Three halves'],['3/4','Three quarters'],['1/3','One third'],['-1/2','Negative one half'],['-2/3','Negative two thirds'],['-3/4','Negative three quarters']];
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const r=a%b;a=b;b=r;}return a;}
function rational(n,d=1n){if(d===0n)throw Error('Zero denominator.');const g=gcd(n,d);return {n:(d<0n?-n:n)/g,d:(d<0n?-d:d)/g};}
function parseExact(s){
 s=String(s).trim().replace(/−/g,'-');if(s.length>40)return null;let m=s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
 if(m){const d=BigInt(m[2]);if(!d)return null;return rational(BigInt(m[1]),d);}
 m=s.match(/^([+-]?)(\d*)(?:\.(\d+))?$/);if(!m||!m[2]&&!m[3])return null;
 const f=m[3]||'',i=m[2]||'0';return rational(BigInt((m[1]==='-'?'-':'')+i+f),10n**BigInt(f.length));
}
function same(a,b){return a&&b&&a.n===b.n&&a.d===b.d;}
function fmtR(q){return q.d===1n?String(q.n):String(q.n)+'/'+String(q.d);}
function add(a,b){return rational(a.n*b.d+b.n*a.d,a.d*b.d);}
function neg(a){return rational(-a.n,a.d);}
function mul(a,b){return rational(a.n*b.n,a.d*b.d);}
function powerInteger(base,k){const a=BigInt(base),e=BigInt(k);return e<0n?rational(1n,a**(-e)):rational(a**e);}
function model(b,k1,e1,k2,e2,op){
 if(!FAMILIES.includes(b)||!KS.includes(k1)||!KS.includes(k2)||!['multiply','divide'].includes(op))throw Error('Choose supported bases and operation.');
 const x=parseExact(e1),y=parseExact(e2);if(!x||!y)throw Error('Choose valid indices.');
 const left=mul(rational(BigInt(k1)),x),right=mul(rational(BigInt(k2)),y),sum=add(left,op==='multiply'?right:neg(right));
 const value=sum.d===1n?fmtR(powerInteger(b,sum.n)):null;
 return {b,k1,k2,e1:fmtR(x),e2:fmtR(y),base1:fmtR(powerInteger(b,k1)),base2:fmtR(powerInteger(b,k2)),left:fmtR(left),right:fmtR(right),op,exponent:fmtR(sum),value};
}
function questions(mode){
 const qs=[],patterns={
 whole:[[2,'2',3,'1','multiply'],[3,'2',2,'3','divide'],[4,'1',2,'3','multiply']],
 negative:[[2,'-2',3,'1','multiply'],[3,'-1',2,'-2','divide'],[4,'1',2,'-3','divide']],
 fraction:[[3,'2/3',2,'-1/2','multiply'],[2,'1/3',3,'1/2','multiply'],[4,'-3/4',3,'-2/3','divide']],
 reciprocal:[[-2,'-3/2',3,'-1/3','multiply'],[-1,'2/3',2,'1/2','divide'],[3,'-2/3',-2,'-1/2','divide']]
 };
 for(const [group,cases] of Object.entries(patterns))for(const b of [2,3,5,10])for(const [k1,e1,k2,e2,op] of cases){
  const m=model(b,k1,e1,k2,e2,op);
  qs.push({...m,group,id:group+qs.length,answer:m.exponent,explain:'Rewrite both bases as powers of '+b+'. The first resulting index is '+m.left+' and the second is '+m.right+'. '+(op==='multiply'?'Add':'Subtract')+' the indices to get '+m.exponent+'.'});
 }
 return mode==='mixed'?qs:qs.filter(q=>q.group===mode);
}
function grade(q,input){
 if(!String(input).trim())return {state:'empty',message:'Enter the index first.'};
 const v=parseExact(input),a=parseExact(q.answer);if(same(v,a))return {state:'correct',message:'Correct. '+q.explain};
 const x=parseExact(q.e1),y=parseExact(q.e2),orig=add(x,q.op==='multiply'?y:neg(y));
 if(same(v,orig))return {state:'retry',message:'You have combined the original indices before matching the bases. Rewrite the bases first.'};
 return {state:'retry',message:'Not quite. Rewrite each base as a power of '+q.b+', multiply the nested indices, then '+(q.op==='multiply'?'add':'subtract')+' the two resulting indices.'};
}
function shuffle(items,rng=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={model,questions,parseExact,rational,same,add,mul,neg,powerInteger,grade,shuffle,fmtR,FAMILIES,KS,INDEXES};
if(typeof document==='undefined')return;
const NS='http://www.w3.org/1998/Math/MathML';
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function me(tag,...children){const e=document.createElementNS(NS,tag);for(const c of children){if(typeof c==='string')e.append(document.createTextNode(c));else e.append(c);}return e;}
function atom(s){s=String(s);if(s.startsWith('(')&&s.endsWith(')'))return paren(atom(s.slice(1,-1)));
 if(s.startsWith('-')||s.startsWith('−'))return me('mrow',me('mo','−'),atom(s.slice(1)));
 if(s.includes('/')){const [a,b]=s.split('/');return me('mfrac',atom(a),atom(b));}
 if(/^[A-Za-z]+$/.test(s))return s.length===1?me('mi',s):me('mrow',...Array.from(s,c=>me('mi',c)));
 return me('mn',s);
}
function paren(node){return me('mrow',me('mo','('),node,me('mo',')'));}
function wrap(content,label){const m=me('math',content);m.setAttribute('class','cb-math');m.setAttribute('aria-label',label);return m;}
function powerNode(b,e,bracketFraction=true){
 let a=typeof b==='string'||typeof b==='number'?atom(String(b)):b;
 if(bracketFraction&&typeof b==='string'&&b.includes('/')&&!b.startsWith('('))a=paren(a);
 return me('msup',a,atom(e));
}
function power(b,m,n){return wrap(powerNode(b,String(m)+'/'+String(n)),String(b)+' to the power '+m+' over '+n);}
function radical(b,n){return wrap(String(n)==='2'?me('msqrt',atom(b)):me('mroot',atom(b),atom(n)),n+'th root of '+b);}
function valueMath(s){s=String(s);return s.includes('/')?wrap(atom(s),s.replace('/',' over ')):el('span','',s.replace('-','−'));}
const notation=/(\((?:\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-z]{1,3})\)|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\^\(([−-]?(?:[1-9]\d*|[mn]))\/([2-9]\d*|[mn])\)|root\(([2-9n]),\s*(\d+\/\d+|[−-]?\d+(?:\.\d+)?|[a-zA-Z])\)|(?<!\w)([−-]?\d+\/\d+)(?!\w)/g;
function pieces(s){const a=[];let last=0;notation.lastIndex=0;for(const m of s.matchAll(notation)){if(m.index>last)a.push(document.createTextNode(s.slice(last,m.index)));a.push(m[1]?power(m[1],m[2],m[3]):m[4]?radical(m[5],m[4]):valueMath(m[6]));last=m.index+m[0].length;}if(last<s.length)a.push(document.createTextNode(s.slice(last)));return a;}
function enhance(){
 if(!document.createTreeWalker)return;
 const root=document.querySelector('main')||document.body;if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  const p=node.parentElement;if(!p||p.closest('math,script,style,textarea,input,select,option,pre,code,noscript'))continue;
  notation.lastIndex=0;if(notation.test(node.nodeValue))nodes.push(node);
 }
 for(const node of nodes)node.replaceWith(...pieces(node.nodeValue));
}
const opChar=op=>op==='multiply'?'×':'÷';
function originalNode(q){return wrap(me('mrow',powerNode(q.base1,q.e1),me('mo',opChar(q.op)),powerNode(q.base2,q.e2)),q.base1+' to power '+q.e1+' '+q.op+' '+q.base2+' to power '+q.e2);}
function setup(){
 enhance();
 const by=id=>document.getElementById('cb-'+id),family=by('family');if(!family)return;
 const op=by('op'),lb=by('left-base'),li=by('left-index'),rb=by('right-base'),ri=by('right-index'),hide=by('hide'),original=by('original'),rewrite=by('rewrite'),nested=by('nested'),sameBase=by('same-base'),combine=by('combine'),final=by('final'),note=by('note');
 function fillBases(b,l=3,r=2){for(const [select,desired] of [[lb,l],[rb,r]]){select.replaceChildren();for(const k of KS){const base=fmtR(powerInteger(b,k)),o=el('option','',base.replace('/',' over '));o.value=String(k);select.append(o);}select.value=String(desired);}}
 function fillIndices(){for(const [s,d] of [[li,'2/3'],[ri,'-1/2']]){s.replaceChildren();for(const [v,t] of INDEXES){const o=el('option','',t);o.value=v;s.append(o);}s.value=d;}}
 function render(){
  const q=model(Number(family.value),Number(lb.value),li.value,Number(rb.value),ri.value,op.value),ch=opChar(q.op),hidden=hide.checked;
  original.replaceChildren(originalNode(q));
  rewrite.replaceChildren(wrap(me('mrow',atom(q.base1),me('mo','='),powerNode(q.b,String(q.k1)),me('mspace'),me('mo',','),me('mspace'),atom(q.base2),me('mo','='),powerNode(q.b,String(q.k2))),'First and second bases rewritten as powers of '+q.b));
  nested.replaceChildren(wrap(me('mrow',me('msup',paren(powerNode(q.b,String(q.k1))),atom(q.e1)),me('mo',ch),me('msup',paren(powerNode(q.b,String(q.k2))),atom(q.e2))),'Nested powers with common base '+q.b));
  sameBase.replaceChildren(wrap(me('mrow',powerNode(q.b,q.left),me('mo',ch),powerNode(q.b,q.right)),'Common-base powers with indices '+q.left+' and '+q.right));
  const rnode=q.right.startsWith('-')?paren(atom(q.right)):atom(q.right);
  combine.replaceChildren(wrap(me('mrow',atom(q.left),me('mo',q.op==='multiply'?'+':'−'),rnode,me('mo','='),hidden?me('mo','?'):atom(q.exponent)),'Combine indices'));
  final.replaceChildren(hidden?el('span','','?'):wrap(powerNode(q.b,q.exponent),q.b+' to the power '+q.exponent));
  if(!hidden&&q.value!==null){final.append(el('span','cb-equal','='),valueMath(q.value));}
  note.textContent=hidden?'Combine the two displayed indices, then reveal the final power.':q.op==='multiply'?'The bases now match. Add their indices to obtain the final power.':'The bases now match. Subtract the denominator index from the numerator index.';
  if(!hidden&&q.value===null)note.textContent+=' A fractional final index can be left as an exact power.';
 }
 fillBases(Number(family.value));fillIndices();render();
 family.addEventListener('change',()=>{const a=Number(lb.value),b=Number(rb.value);fillBases(Number(family.value),a,b);render();});
 for(const e of [lb,li,rb,ri,op,hide])e.addEventListener('change',render);
 by('reset-model').addEventListener('click',()=>{family.value='2';op.value='multiply';hide.checked=false;fillBases(2);fillIndices();render();});
 const mode=by('mode'),round=by('round'),question=by('question'),prompt=by('prompt'),answer=by('answer'),form=by('form'),check=by('check'),reveal=by('reveal'),next=by('next'),feedback=by('feedback'),score=by('score');
 let pool=[],i=0,q,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){feedback.replaceChildren(...pieces(message));feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function freeze(on){answer.disabled=check.disabled=reveal.disabled=on;}
 function load(){q=pool[i];prompt.textContent='Write as a single power of '+q.b+'. Give the index only.';question.replaceChildren(originalNode(q));answer.value='';attempted=false;finished=false;next.disabled=true;freeze(false);say('');update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};load();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 form.addEventListener('submit',e=>{e.preventDefault();if(finished)return;const g=grade(q,answer.value);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct'){finished=true;freeze(true);}});
 answer.addEventListener('input',()=>{if(!finished)say('');});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);finished=true;answer.value=q.answer;freeze(true);say('Answer revealed: '+q.answer+'. '+q.explain);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=q.id;pool=shuffle(questions(mode.value));if(pool.length>1&&pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;load();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
