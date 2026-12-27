---
layout: skill
title: Recognising Irrational Roots
skill_id: skill-number--surds-and-exact-values--simplifying-surds--recognising-irrational-roots
objective: Distinguish rational and irrational exact values, identify which square roots are irrational, and understand why a decimal approximation is not an exact value.
hero:
  left: (√2)²
  right: '2'
  caption: The exact root √2 is irrational, even though its square is rational.
video_id: ''
video_title: Rational numbers, irrational roots and exact values
video_plan:
- Define rational numbers as ratios of integers with non-zero denominator. Explain that integers, terminating decimals and recurring decimals are rational.
- Use square-number facts to distinguish whole-number square roots from irrational square roots of non-square whole numbers.
- Show the side length of a square of area 2 square units, using an exact radical and a decimal approximation.
- Extend the square-number test to fractions in lowest terms, and to terminating-decimal radicands written as fractions.
- Distinguish irrational real square roots from negative radicands that have no real square root. Distinguish a minus sign outside the radical.
- Keep irrational roots in exact radical notation unless an approximation is requested.
examples:
- heading: 'Perfect square: rational'
  prompt: Classify √49.
  steps:
  - 49 = 7 × 7.
  - √49 = 7 = 7/1.
  - 7 is an integer and can be expressed as a ratio of integers.
  answer: Rational
  note: A radical symbol does not automatically mean the value is irrational.
- heading: 'Non-perfect square: irrational'
  prompt: Classify √10.
  steps:
  - 3² = 9 and 4² = 16, so 3 < √10 < 4.
  - 10 is a whole number but is not a perfect square. The square root of a non-square whole number is irrational.
  - A calculator gives √10 ≈ 3.16227766. The rounded decimal is not exactly equal to √10.
  answer: Irrational
  note: Keep √10 as the exact value. The location between integers helps estimate the root, but alone does not prove irrationality.
- heading: Reduce the fraction first
  prompt: Classify √(18/8).
  steps:
  - 18/8 = 9/4 in lowest terms.
  - 9 and 4 are both perfect squares.
  - √(9/4) = 3/2 = 1.5 exactly.
  answer: Rational
  note: The numerator and denominator must be checked after simplifying the fraction.
- heading: A terminating-decimal radicand
  prompt: Classify √0.5.
  steps:
  - Write 0.5 = 1/2 in lowest terms.
  - The numerator 1 is a perfect square, but the denominator 2 is not.
  - The square root is therefore irrational. √0.5 ≈ 0.70710678.
  answer: Irrational
  note: A terminating decimal is rational, but its square root need not be rational.
diagnostic:
- prompt: Which expression has an irrational value?
  options:
  - text: √9
    correct: false
    feedback: √9 = 3, which is rational.
  - text: √18
    correct: true
    feedback: Correct. 18 is a non-square whole number.
  - text: √0.25
    correct: false
    feedback: √0.25 = 0.5, a terminating decimal.
  - text: 0.3̇
    correct: false
    feedback: 'A recurring decimal is rational: 0.3̇ = 1/3.'
- prompt: Which statement about √5 is correct?
  options:
  - text: √5 = 2.236
    correct: false
    feedback: That is a rounded approximation, not an exact equality.
  - text: √5 is rational because 2.236 terminates.
    correct: false
    feedback: The terminating decimal 2.236 is rational, but it is not equal to √5.
  - text: √5 is irrational and √5 ≈ 2.236.
    correct: true
    feedback: Correct. 5 is not a perfect square and the decimal is rounded.
  - text: √5 has no real value.
    correct: false
    feedback: 5 is positive, so its square root is real.
- prompt: Which classification is correct for √(−9)?
  options:
  - text: Rational
    correct: false
    feedback: No real number has a negative square.
  - text: Irrational
    correct: false
    feedback: Irrational numbers are real numbers. This square root has no real value.
  - text: Not real
    correct: true
    feedback: Correct. The radicand is negative.
  - text: −3
    correct: false
    feedback: (−3)² = 9, not −9.
practice:
- heading: Recognise rational and irrational square roots of whole numbers
  items:
  - prompt: Classify the exact value of √81.
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Rational
    solution: √81 = 9, which is rational.
  - prompt: Classify the exact value of √14.
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Irrational
    solution: 14 is a non-square whole number.
  - prompt: Classify the exact value of √121.
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Rational
    solution: √121 = 11, which is rational.
  - prompt: Classify the exact value of √72.
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Irrational
    solution: 8² = 64 and 9² = 81; 72 is not a perfect square.
- heading: Extend the test to fractions and decimals
  items:
  - prompt: Classify the exact value of √(16/25).
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Rational
    solution: The fraction is in lowest terms, and 16 and 25 are perfect squares. √(16/25) = 4/5.
  - prompt: Classify the exact value of √(3/4).
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Irrational
    solution: 3/4 is in lowest terms; the numerator 3 is not a perfect square.
  - prompt: Classify the exact value of √2.25.
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Rational
    solution: 2.25 = 9/4 and √(9/4) = 3/2 = 1.5.
  - prompt: Classify the exact value of √0.2.
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Irrational
    solution: 0.2 = 1/5 in lowest terms, and 5 is not a perfect square.
- heading: Classify exact values and reason
  items:
  - prompt: Classify the exact value of 0.2̇7̇.
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Rational
    solution: The block 27 repeats indefinitely, so the value is rational.
  - prompt: Classify the exact value of √(−16).
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Not real
    solution: No real number squares to −16. It is not an irrational real number.
  - prompt: Classify the exact value of (√7)².
    answer_type: choice
    choices:
    - Rational
    - Irrational
    - Not real
    answer: Rational
    solution: Squaring the square root gives 7 exactly, so the expression is rational.
  - prompt: A square has area 13 cm². Which statement gives its side length exactly?
    answer_type: choice
    choices:
    - √13 cm
    - 3.606 cm
    - 3.6 cm
    - 13 cm
    answer: √13 cm
    solution: The exact side length is √13 cm. 13 is not a perfect square, so the terminating decimals are only approximations.
challenge:
  prompt: Let n be a whole number from 1 to 100 inclusive. How many values of n make √n rational? How many make √n irrational? Now restrict n to the whole numbers from 1 to 50 inclusive and consider √(n/4). How many of these values of n make √(n/4) rational, and what is the greatest such n?
  answer_type: multi_part
  parts:
  - label: Rational square roots (1–100)
    answer_type: integer
    answer: '10'
    decimal_places: 0
  - label: Irrational square roots (1–100)
    answer_type: integer
    answer: '90'
    decimal_places: 0
  - label: Rational roots of n/4 (1–50)
    answer_type: integer
    answer: '7'
    decimal_places: 0
  - label: Greatest n (1–50)
    answer_type: integer
    answer: '49'
    decimal_places: 0
  solution: 'The perfect squares from 1 to 100 are 1² through 10², so 10 roots are rational and the remaining 90 are irrational. √(n/4) = √n ÷ 2. It is rational exactly when √n is rational: multiplying or dividing by a non-zero rational number cannot turn an irrational number into a rational one. The perfect squares from 1 to 50 are 1, 4, 9, 16, 25, 36 and 49. There are 7 such values, and the greatest is 49.'
related:
- kind: Prerequisite
  title: Square Roots
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--square-roots
  description: Find exact non-negative square roots.
- kind: Prerequisite
  title: Recognising Terminating and Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--recognising-terminating-and-recurring-decimals
  description: Distinguish finite and repeating decimal expansions.
- kind: Related skill
  title: Estimating Roots and Identifying Perfect Powers
  skill_id: skill-number--powers-roots-and-standard-form--squares-cubes-and-roots--estimating-roots-and-identifying-perfect-powers
  description: Locate a non-perfect square root between known roots.
- kind: Related skill
  title: Solving Quadratics with Irrational Roots
  skill_id: skill-algebra--quadratic-algebra--the-quadratic-formula--solving-quadratics-with-irrational-roots
  description: Keep irrational solutions in exact radical notation.
- kind: Next skill
  title: Simplifying Surds Using Square Factors
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--simplifying-surds-using-square-factors
  description: Extract perfect-square factors from a radical.
---
<style>
.ir-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.2}
.ir-recurring{display:inline-block;white-space:nowrap;line-height:1.2;padding-top:.31em}
.ir-dot-digit{display:inline-block;position:relative}
.ir-dot-digit::before{content:"";position:absolute;left:50%;transform:translateX(-50%);top:-.14em;width:.12em;height:.12em;min-width:2px;min-height:2px;background:currentColor;border-radius:50%}
.ir-card,.ir-builder{border:1px solid #c6dce0;border-radius:12px;padding:14px;min-width:0}
.ir-card{background:white}.ir-builder{background:#eef3f4;margin:12px 0}
.ir-card h4,.ir-builder h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.ir-small{font-size:.88rem;color:#526877}
.ir-eq{font-size:clamp(1.1rem,3vw,1.55rem);font-weight:750;color:#075d55;line-height:1.65;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.ir-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.ir-rule{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:10px;text-align:center;padding:14px;margin:12px 0}
.ir-rule .ir-eq{margin:6px 0;font-size:clamp(1.2rem,3.5vw,1.7rem)}
.ir-rational{background:#e4f4ef;border-color:#b9dbd2;color:#075d55}
.ir-irrational{background:#fff8e9;border-color:#e6c58a;color:#795617}
.ir-controls{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin:10px 0}
.ir-field{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1 1 145px;font-size:.88rem;font-weight:700;color:#23445e}
.ir-field select,.ir-field input{font:inherit;border:1px solid #a6bdc6;border-radius:7px;background:white;padding:9px;color:#23445e;box-sizing:border-box;width:100%}
.ir-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.ir-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.ir-btn:disabled{opacity:.5;cursor:not-allowed}
.ir-btn:focus-visible,.ir-field input:focus-visible,.ir-field select:focus-visible,.ir-option:focus-visible,.ir-slider:focus-visible{outline:3px solid #83b7eb;outline-offset:2px}
.ir-slider{width:100%;accent-color:#08786f;min-height:32px}
.ir-slider-label{display:flex;justify-content:space-between;gap:8px;align-items:center;font-weight:750;color:#23445e}
.ir-slider-end{display:flex;justify-content:space-between;font-size:.8rem;color:#526877}
.ir-metrics{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:12px 0}
.ir-metric{padding:10px 6px;text-align:center;background:white;border:1px solid #d5e0e8;border-radius:8px;min-width:0}
.ir-metric span{display:block;font-size:.85rem;font-weight:700;color:#526877;margin:4px 0}
.ir-metric strong{display:block;font-size:clamp(1.05rem,2.5vw,1.4rem);color:#23445e;line-height:1.5;overflow-wrap:anywhere}
.ir-metric strong[data-state=rational]{color:#075d55}
.ir-metric strong[data-state=irrational]{color:#795617}
.ir-metric strong[data-state=not-real]{color:#a63b25}
.ir-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}
.ir-square-card{display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:flex-end;gap:8px;padding:12px 7px;border:1px solid #d5e0e8;border-radius:10px;background:#f7fafb;min-width:0}
.ir-square{height:auto;width:min(var(--size),calc(100% * var(--ratio)));aspect-ratio:1;background:#b6e2d8;border:2px solid #087b70;display:grid;place-items:center;font-weight:800;color:#123e3a}
.ir-square.target{background:#ffdb9a;border-color:#a85f12;color:#734a13}
.ir-square-card p{font-size:.86rem;color:#526877}
.ir-line-box{background:white;border:1px solid #d5e0e8;border-radius:9px;padding:14px;margin:10px 0}
.ir-line{position:relative;margin:24px 14px 6px;height:12px;border-top:3px solid #23445e}
.ir-line::before,.ir-line::after{content:"";position:absolute;top:-9px;width:2px;height:15px;background:#23445e}
.ir-line::before{left:0}.ir-line::after{right:0}
.ir-point{position:absolute;top:-9px;width:16px;height:16px;border-radius:50%;border:2px solid #fff;background:#08786f;box-shadow:0 0 0 1px #075d55;transform:translateX(-50%)}
.ir-line-labels{display:flex;justify-content:space-between;margin:0 9px;font-weight:700;color:#23445e}
.ir-status{background:#e4f4ef;border:1px solid #b9dbd2;border-radius:8px;padding:10px;margin:10px 0;color:#075d55;font-weight:700;overflow-wrap:anywhere}
.ir-error{color:#a63b25;font-weight:650;font-size:.88rem;min-height:1.3em;margin:4px 0}
.ir-recall{background:#f7fafb;border:1px solid #d5e0e8;border-radius:8px;padding:12px;margin:10px 0}
.ir-question{text-align:center;font-size:clamp(1.4rem,4vw,2rem);font-weight:800;color:#23445e;line-height:1.6;padding:8px 0;overflow-wrap:anywhere}
.ir-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.ir-option{font:inherit;font-weight:700;color:#23445e;background:#fff;border:1px solid #a6bdc6;border-radius:8px;padding:10px 5px;min-height:44px;white-space:normal;overflow-wrap:anywhere;cursor:pointer}
.ir-option.chosen{border:2px solid #08786f;background:#e4f4ef;color:#075d55;padding:9px 4px}
.ir-option:disabled{cursor:default;opacity:.65}.ir-option.chosen:disabled{opacity:1}
.ir-feedback{min-height:1.4em;font-size:.92rem;font-weight:650;margin:8px 0;color:#23445e}
.ir-feedback[data-state=correct]{color:#075d55}.ir-feedback[data-state=retry]{color:#a63b25}
.ir-builder [hidden]{display:none!important}
@media(max-width:620px){.ir-layout{grid-template-columns:1fr}.ir-metrics{grid-template-columns:1fr}.ir-grid{gap:5px}.ir-square-card{padding:8px 4px}}
@media(max-width:440px){.ir-builder,.ir-card{padding:10px}.ir-btn,.ir-option{font-size:.86rem}}
@media print{.ir-controls,.ir-slider,.ir-feedback{display:none!important}}
</style>
<div class="knowledge-text">
<h3>Rational and irrational numbers</h3>
<p>A <strong>rational number</strong> can be written as a fraction <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="a over b"><mfrac><mi>a</mi><mi>b</mi></mfrac></math>, where a and b are integers and b ≠ 0. Integers, fractions, terminating decimals and recurring decimals are all rational.</p>
<div class="ir-layout"><div class="ir-card ir-rational"><h4>Rational</h4><p class="ir-eq">7 = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="7 over 1"><mfrac><mn>7</mn><mn>1</mn></mfrac></math></p><p class="ir-eq">0.75 = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over 4"><mfrac><mn>3</mn><mn>4</mn></mfrac></math></p><p class="ir-eq"><span class="ir-recurring" role="math" aria-label="0.3 recurring, repeat indicated by dots">0.<span class="ir-dot-digit">3</span></span> = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="1 over 3"><mfrac><mn>1</mn><mn>3</mn></mfrac></math></p><p>A recurring decimal repeats a fixed block forever. The dot marks the repeating digit.</p></div><div class="ir-card ir-irrational"><h4>Irrational</h4><p class="ir-eq"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math>, <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 3"><msqrt><mn>3</mn></msqrt></math>, π</p><p>A real number that cannot be expressed as a ratio of integers. Its decimal expansion neither terminates nor becomes recurring.</p><p class="ir-eq"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> ≈ 1.414213562</p><p>This is an approximation, not an exact equality.</p></div></div>
<h3>Square roots of whole numbers</h3>
<div class="ir-rule"><p class="ir-eq">If n is a non-negative whole number, <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of n"><msqrt><mi>n</mi></msqrt></math> is rational exactly when n is a perfect square.</p><p>Perfect squares include 0, 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100.</p></div>
<p>A square root gives the non-negative side length of a square with the given area. For area 2 square units, the side length is exactly <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math>. Compare with the squares of side 1 and 2.</p>
<div class="ir-grid"><div class="ir-square-card"><div class="ir-square" style="--size:60px;--ratio:0.50000000" role="img" aria-label="Square of area 1 square units">1</div><strong><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 1"><msqrt><mn>1</mn></msqrt></math> = 1</strong><p>Perfect square</p></div><div class="ir-square-card"><div class="ir-square target" style="--size:85px;--ratio:0.70710678" role="img" aria-label="Square of area 2 square units">2</div><strong><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></strong><p>Exact target</p></div><div class="ir-square-card"><div class="ir-square" style="--size:120px;--ratio:1.00000000" role="img" aria-label="Square of area 4 square units">4</div><strong><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 4"><msqrt><mn>4</mn></msqrt></math> = 2</strong><p>Perfect square</p></div></div>
<p class="ir-eq">1 &lt; <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> &lt; 2</p><p>The value lies between consecutive integers, but the fact that it is <em>not</em> an integer is not enough on its own to prove that a number is irrational. The square-root rule applies because the radicand is a non-square whole number.</p>
<details class="ir-card"><summary><strong>Why must a non-square whole number have an irrational square root?</strong></summary><p>If <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of n"><msqrt><mi>n</mi></msqrt></math> were rational, write it as <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="a over b"><mfrac><mi>a</mi><mi>b</mi></mfrac></math> in lowest terms with b positive. Squaring gives <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="n equals a squared over b squared"><mi>n</mi><mo>=</mo><mfrac><msup><mi>a</mi><mn>2</mn></msup><msup><mi>b</mi><mn>2</mn></msup></mfrac></math>. Since a and b have no common factors, neither do their squares. For this fraction to be an integer, b² must be 1. Then n = a², a perfect square. Therefore a non-square whole number cannot have a rational square root.</p></details>
<h3>Square roots of fractions and decimals</h3>
<p>For a non-negative rational radicand, first write it as a fraction in lowest terms. Its square root is rational exactly when <strong>both the numerator and denominator are perfect squares</strong> (including zero as a square for the numerator).</p>
<div class="ir-layout"><div class="ir-card"><h4>Both are square numbers</h4><p class="ir-eq"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 9 over 16"><msqrt><mfrac><mn>9</mn><mn>16</mn></mfrac></msqrt></math> = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over 4"><mfrac><mn>3</mn><mn>4</mn></mfrac></math></p><p>9 = 3² and 16 = 4², so the root is rational.</p></div><div class="ir-card"><h4>Not both square numbers</h4><p class="ir-eq"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2 over 9"><msqrt><mfrac><mn>2</mn><mn>9</mn></mfrac></msqrt></math></p><p><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="2 over 9"><mfrac><mn>2</mn><mn>9</mn></mfrac></math> is in lowest terms. Although 9 is a square, 2 is not, so the root is irrational.</p></div><div class="ir-card"><h4>Reduce first</h4><p class="ir-eq"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 18 over 8"><msqrt><mfrac><mn>18</mn><mn>8</mn></mfrac></msqrt></math> = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 9 over 4"><msqrt><mfrac><mn>9</mn><mn>4</mn></mfrac></msqrt></math> = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="3 over 2"><mfrac><mn>3</mn><mn>2</mn></mfrac></math></p><p>18 and 8 are not squares, but reducing gives <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 over 4"><mfrac><mn>9</mn><mn>4</mn></mfrac></math>. The root is rational.</p></div><div class="ir-card"><h4>Write decimals as fractions</h4><p class="ir-eq"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 0.81"><msqrt><mn>0.81</mn></msqrt></math> = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 81 over 100"><msqrt><mfrac><mn>81</mn><mn>100</mn></mfrac></msqrt></math> = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="9 over 10"><mfrac><mn>9</mn><mn>10</mn></mfrac></math></p><p>The root is rational. In contrast, <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 0.5"><msqrt><mn>0.5</mn></msqrt></math> = <math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 1 over 2"><msqrt><mfrac><mn>1</mn><mn>2</mn></mfrac></msqrt></math> is irrational.</p></div></div>
<div class="ir-builder"><h4>Interactive root classification explorer</h4><p>Choose a whole number, a terminating decimal or a fraction. The explorer classifies the exact root, checks perfect squares and locates the real root between consecutive integers.</p>
<div class="ir-controls"><label class="ir-field" for="ir-preset">Example<select id="ir-preset"><option value="2" selected>2</option><option value="9">9</option><option value="10">10</option><option value="49">49</option><option value="0.81">0.81</option><option value="0.3">0.3</option><option value="9/16">9/16</option><option value="18/8">18/8</option><option value="2/3">2/3</option><option value="0">0</option><option value="-9">-9</option><option value="custom">Custom number</option></select></label></div>
<label class="ir-slider-label" for="ir-area" id="ir-area-label">Selected whole number: 2</label><input class="ir-slider" id="ir-area" type="range" min="0" max="100" step="1" value="2"><div class="ir-slider-end"><span>0</span><span>100</span></div>
<form id="ir-custom-form" novalidate><div class="ir-controls"><label class="ir-field" for="ir-input">Enter a radicand<input id="ir-input" value="2" type="text" maxlength="24" autocomplete="off"></label><button class="ir-btn" type="submit">Classify the root</button></div></form>
<p class="ir-small">Use a number between −1,000,000 and 1,000,000, up to six decimal places, or a fraction with numerator and positive denominator of magnitude at most 1,000,000.</p><p class="ir-error" id="ir-error" role="status"></p>
<div class="ir-metrics"><div class="ir-metric"><span>Expression</span><strong id="ir-radicand"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></strong></div><div class="ir-metric"><span>Exact value</span><strong id="ir-exact"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math></strong></div><div class="ir-metric"><span>Classification</span><strong id="ir-kind" data-state="irrational">Irrational</strong></div></div><p class="ir-status" id="ir-reason" role="status">2 is not a perfect square, so its square root is irrational.</p>
<div class="ir-line-box" id="ir-line" role="img" aria-label="Square root of 2 lies between 1 and 2, approximately 1.41421356"><p class="ir-small">Position on an ordinary linear number line (marker is approximate for irrational roots)</p><div class="ir-line"><div id="ir-point" class="ir-point" style="left:41.421356%"></div></div><div class="ir-line-labels"><span id="ir-lo">1</span><span id="ir-hi">2</span></div></div><p id="ir-bound">1² = 1 and 2² = 4. The square root lies strictly between 1 and 2.</p><p class="ir-small" id="ir-approx">Decimal approximation: 1.41421356 (rounded to 8 decimal places)</p></div>
<h3>Exact values, approximate values and roots that are not real</h3>
<p>Use = for exact equality and ≈ for approximations. If a question asks for an exact irrational length, keep it in radical form. A calculator's rounded decimal does not make the exact number rational. An irrational root written in exact radical form is commonly called a <strong>surd</strong>.</p>
<div class="ir-layout"><div class="ir-card"><h4>Outside the radical</h4><p class="ir-eq">−<math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 9"><msqrt><mn>9</mn></msqrt></math> = −3</p><p>The exact value is rational. Similarly, −<math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of 2"><msqrt><mn>2</mn></msqrt></math> is irrational.</p></div><div class="ir-card"><h4>Inside the radical</h4><p class="ir-eq"><math class="ir-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-label="square root of −9"><msqrt><mrow><mo>−</mo><mn>9</mn></mrow></msqrt></math></p><p>No real number has a negative square. This expression has no real value; it is not an irrational real number.</p></div></div>
<h3>Practise classification</h3>
<div class="ir-builder"><div class="ir-controls"><label class="ir-field" for="ir-mode">Question type<select id="ir-mode"><option value="whole">Whole-number roots</option><option value="fraction">Fraction roots</option><option value="decimal">Decimal roots</option><option value="expressions">Other exact expressions</option><option value="mixed" selected>Mixed practice</option></select></label><button class="ir-btn secondary" id="ir-reset" type="button">Reset practice</button></div>
<div class="ir-recall"><p class="ir-small" id="ir-round">Question 1</p><p>Classify the exact value of the expression.</p><div class="ir-question" id="ir-question" aria-live="polite"></div><div id="ir-choices" class="ir-options"></div><div class="ir-controls"><button class="ir-btn" id="ir-check" type="button">Check answer</button><button class="ir-btn secondary" id="ir-reveal" type="button">Reveal answer</button><button class="ir-btn" id="ir-next" type="button" disabled>Next question</button></div><p id="ir-feedback" class="ir-feedback" role="status"></p><p class="ir-small" id="ir-score" aria-live="polite">First answers correct: 0 / 0</p></div><p class="ir-small">Questions are shuffled without repeats within each round. Revealing an answer counts as an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive explorer and trainer. The static examples remain available.</p></noscript>
<div class="warning"><strong>Common mistakes:</strong> assuming every radical is irrational; assuming every non-integer is irrational; treating a rounded decimal as exact; not reducing fractions before classifying; and treating a negative radicand as an irrational real square root.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall square numbers, square roots and terminating and recurring decimals.</p></div>
</div>
<script>
(function(){
'use strict';
const NS='http://www.w3.org/1998/Math/MathML',minus=s=>String(s).replace(/-/g,'−');
const gcd=(a,b)=>{a=a<0n?-a:a;while(b){[a,b]=[b,a%b];}return a;};
function reduce(n,d){const g=gcd(n,d);return {n:n/g,d:d/g};}
function isqrt(n){
 if(n<0n)throw Error('Negative radicand.');
 let a=BigInt(Math.floor(Math.sqrt(Number(n))));while((a+1n)**2n<=n)a++;while(a*a>n)a--;return a;
}
function parse(raw){
 const s=String(raw??'').trim().replace('−','-');
 if(s.length>24)throw Error('Enter a whole number, decimal or fraction within the range shown.');
 let n,d;
 const f=s.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
 if(f){n=BigInt(f[1]);d=BigInt(f[2]);if(d===0n||d>1000000n||n>1000000n||n< -1000000n)throw Error('Use a non-zero positive denominator and numerator and denominator of magnitude at most 1,000,000.');}
 else{
  if(!/^[+-]?(?:\d+(?:\.\d{0,6})?|\.\d{1,6})$/.test(s))throw Error('Enter a whole number, terminating decimal (up to six decimal places), or fraction such as 9/16.');
  const neg=s.startsWith('-'),[w,f='']=s.replace(/^[+-]/,'').split('.');d=10n**BigInt(f.length);n=BigInt((w||'0')+f)*(neg?-1n:1n);if(n>1000000n*d||n< -1000000n*d)throw Error('Enter a value between −1,000,000 and 1,000,000.');
 }
 return reduce(n,d);
}
function ratText(n,d){return minus(n)+(d===1n?'':'/'+d);}
function model(raw){
 const {n,d}=parse(raw),radicand=ratText(n,d);
 if(n<0n)return {n,d,radicand,kind:'Not real'};
 const p=isqrt(n),q=isqrt(d),numSquare=p*p===n,denSquare=q*q===d;
 const kind=numSquare&&denSquare?'Rational':'Irrational',exact=kind==='Rational'?ratText(p,q):'√'+(d===1n?radicand:'('+radicand+')');
 const approx=Math.sqrt(Number(n)/Number(d));const lower=isqrt(n/d),upper=lower+1n;
 return {n,d,p,q,numSquare,denSquare,radicand,kind,exact,approx,lower:Number(lower),upper:Number(upper),position:Math.max(0,Math.min(1,approx-Number(lower)))};
}
function explain(m){
 if(m.kind==='Not real')return 'The radicand is negative. No real number has a negative square.';
 if(m.kind==='Rational')return m.d===1n?m.p+'² = '+m.n+', so the square root is '+m.exact+', a rational number.':'In lowest terms, '+m.n+' and '+m.d+' are perfect squares. The square root is '+m.exact+', a ratio of integers.';
 if(m.d===1n)return m.n+' is not a perfect square, so its square root is irrational.';
 return 'In lowest terms, '+m.radicand+' does not have both a perfect-square numerator and denominator. Its square root is irrational.';
}
const pres=['2','9','10','49','0.81','0.3','9/16','18/8','2/3','0','-9'];
function rootToken(s){s=String(s).replace(/^\+/,'').replace(/^\./,'0.').replace(/^([−-])\./,(_,sign)=>sign+'0.').replace(/\.$/,'');return '√'+(/^[0-9]+(?:\.[0-9]+)?$/.test(s)?s:'('+s+')');}
function questions(mode){
 const all=[],banks=[
 ['whole',['2','4','7','9','12','16','20','25','36','50','64','81']],
 ['fraction',['1/4','2/3','9/16','4/9','5/9','16/25','8/18','18/8','12/27','2/49','36/49','5/16']],
 ['decimal',['0.04','0.2','0.25','0.36','0.5','0.81','1.2','1.21','2.25','3.24','4.5','6.25']]
 ];
 for(const [group,rows] of banks)for(const x of rows){const m=model(x);all.push({id:group+all.length,group,expression:rootToken(x),answer:m.kind,explain:explain(m)});}
 const extra=[
 ['0','Rational','0 = 0/1, a ratio of integers.'],
 ['0.125','Rational','0.125 = 1/8 exactly. Every terminating decimal is rational.'],
 ['0.3̇','Rational','0.3̇ = 1/3. Every recurring decimal is rational.'],
 ['0.1̇6̇','Rational','0.1̇6̇ repeats the block 16, so it is rational.'],
 ['√(−4)','Not real','No real number squares to −4. An undefined real square root is not an irrational real number.'],
 ['√0','Rational','√0 = 0, a rational number.'],
 ['−√16','Rational','The minus sign is outside the radical: −√16 = −4.'],
 ['−√5','Irrational','√5 is irrational, and changing its sign cannot make it rational.'],
 ['(√3)²','Rational','Squaring the square root gives 3, which is rational.'],
 ['√(25/4)','Rational','√(25/4) = 5/2, a ratio of integers.'],
 ['√(−0.25)','Not real','The radicand is negative. This expression has no real value.'],
 ['√(7/4)','Irrational','7/4 is in lowest terms, but 7 is not a perfect square.']
 ];
 for(const [expression,answer,why] of extra)all.push({id:'mixed'+all.length,group:'expressions',expression,answer,explain:why});
 return mode==='mixed'?all:all.filter(q=>q.group===mode);
}
function grade(q,answer){if(!answer)return {state:'empty',message:'Choose a classification first.'};return answer===q.answer?{state:'correct',message:'Correct! '+q.explain}:{state:'retry',message:'Not quite. Check whether the expression is real and whether its exact value is a ratio of integers. '+(q.group==='fraction'?'Reduce the fraction before checking the numerator and denominator.':'A decimal approximation is not the exact value.')};}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
if(typeof module==='object'&&module.exports)module.exports={parse,isqrt,model,questions,grade,explain,pres,rootToken};
if(typeof document==='undefined')return;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function mn(tag,text){const node=document.createElementNS(NS,tag);if(text!==undefined)node.textContent=text;return node;}
function atom(s){
 if(s.includes('/')){const [a,b]=s.split('/');const f=mn('mfrac');f.append(atom(a),atom(b));return f;}
 if(/^[-−]/.test(s)){const r=mn('mrow');r.append(mn('mo','−'),atom(s.slice(1)));return r;}
 return mn(/^[a-z]$/.test(s)?'mi':'mn',s);
}
const tokenRE=/√\(([-−]?(?:\d+(?:\.\d+)?|[a-z])(?:\/(?:\d+|[a-z]))?)\)|√(\d+(?:\.\d+)?|[a-z])|(?<![\w\d])([-−]?(?:\d+|[a-z])\/(?:\d+|[a-z]))(?![\w\d])|\d+\.\d*(?:\d\u0307)(?:\d|\u0307)*/g;
function mathToken(token,rad,fraction){
 if(token.includes('\u0307')){
  const span=el('span','ir-recurring');span.setAttribute('role','math');span.setAttribute('aria-label',token.replace(/\u0307/g,'')+' recurring, repeat indicated by dots');
  const points=Array.from(token);for(let i=0;i<points.length;i++){const c=points[i];if(points[i+1]==='\u0307'){span.append(el('span','ir-dot-digit',c));i++;}else span.append(document.createTextNode(c));}
  return span;
 }
 const math=mn('math');math.classList.add('ir-math');math.setAttribute('aria-label',rad!==undefined?'square root of '+rad.replace('/',' over '):fraction.replace('/',' over '));
 if(rad!==undefined){const root=mn('msqrt');root.append(atom(rad));math.append(root);}else math.append(atom(fraction));
 return math;
}
function appendExpression(parent,s){
 parent.replaceChildren();let cursor=0;tokenRE.lastIndex=0;for(const match of s.matchAll(tokenRE)){
  parent.append(document.createTextNode(s.slice(cursor,match.index)),mathToken(match[0],match[1]??match[2],match[3]));cursor=match.index+match[0].length;
 }parent.append(document.createTextNode(s.slice(cursor)));
}
function upgrade(root){
 if(!document.createTreeWalker||!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode()){const t=walker.currentNode;if(!t.parentElement?.closest('script,style,math,svg,textarea,input,select,option,pre,code,noscript,.ir-recurring')&&/[√\/\u0307]/.test(t.nodeValue))nodes.push(t);}
 for(const t of nodes){
  tokenRE.lastIndex=0;if(!tokenRE.test(t.nodeValue))continue;
  const frag=document.createDocumentFragment(),tmp=el('span');appendExpression(tmp,t.nodeValue);while(tmp.firstChild)frag.append(tmp.firstChild);t.replaceWith(frag);
 }
}
function setup(){
 const by=id=>document.getElementById('ir-'+id),area=by('area');if(!area)return;
 const kind=by('kind'),exact=by('exact'),reason=by('reason'),rad=by('radicand'),line=by('line'),point=by('point'),approx=by('approx'),lo=by('lo'),hi=by('hi'),bound=by('bound'),error=by('error'),input=by('input'),preset=by('preset'),customForm=by('custom-form'),areaLabel=by('area-label');
 function render(raw){
  const m=model(raw);appendExpression(rad,rootToken(String(raw).trim().replace(/\s/g,'').replace('-','−')));
  kind.textContent=m.kind;kind.dataset.state=m.kind==='Rational'?'rational':m.kind==='Irrational'?'irrational':'not-real';
  reason.textContent=explain(m);upgrade(reason);line.hidden=m.kind==='Not real';
  if(m.kind==='Not real'){exact.textContent='No real value';approx.textContent='';bound.textContent='';return;}
  appendExpression(exact,m.exact);
  if(m.kind==='Rational'){approx.textContent='';}else approx.textContent='Decimal approximation: '+m.approx.toFixed(8)+' (rounded to 8 decimal places)';
  lo.textContent=String(m.lower);hi.textContent=String(m.upper);point.style.left=(m.position*100)+'%';
  const p=m.lower,q=m.upper;
  if(m.position===0)bound.textContent='The root is exactly '+p+' because '+p+'² = '+p*p+'.';
  else bound.textContent=p+'² = '+p*p+' and '+q+'² = '+q*q+'. The square root lies strictly between '+p+' and '+q+'.';
  line.setAttribute('aria-label','Square root of '+m.radicand+' between '+p+' and '+q+', '+(m.kind==='Rational'?'exact value '+m.exact:'approximately '+m.approx.toFixed(8)));
 }
 function set(raw,source){try{
  const m=model(raw);input.value=String(raw);error.textContent='';if(source==='slider'){preset.value='custom';areaLabel.textContent='Selected whole number: '+raw;}else {preset.value=source==='preset'?String(raw):'custom';if(m.d===1n&&m.n>=0n&&m.n<=100n){area.value=String(m.n);areaLabel.textContent='Selected whole number: '+m.n;}else areaLabel.textContent='Move the slider to explore whole numbers.';}render(raw);
 }catch(e){error.textContent=e.message;}}
 area.addEventListener('input',()=>set(area.value,'slider'));
 preset.addEventListener('change',()=>{if(preset.value!=='custom')set(preset.value,'preset');});
 customForm.addEventListener('submit',e=>{e.preventDefault();set(input.value,'custom');});
 input.addEventListener('input',()=>{preset.value='custom';});set('2','preset');
 const mode=by('mode'),question=by('question'),round=by('round'),choices=by('choices'),check=by('check'),feedback=by('feedback'),reveal=by('reveal'),next=by('next'),score=by('score');
 let pool=[],i=0,item,selected=null,attempted=false,finished=false,stats={correct:0,attempted:0};
 function say(message,state=''){appendExpression(feedback,message);feedback.dataset.state=state;}
 function update(){round.textContent='Question '+(i+1)+' of '+pool.length;score.textContent='First answers correct: '+stats.correct+' / '+stats.attempted;}
 function drawOptions(){
  choices.replaceChildren();for(const [idx,v] of ['Rational','Irrational','Not real'].entries()){
   const button=el('button','ir-option'+(selected===v?' chosen':''),v);button.type='button';button.disabled=finished;button.setAttribute('aria-pressed',String(selected===v));
   button.addEventListener('click',()=>{if(finished)return;selected=v;say('');drawOptions();choices.children[idx]?.focus();});choices.append(button);
  }check.disabled=finished;
 }
 function nextItem(){item=pool[i];appendExpression(question,item.expression);selected=null;attempted=finished=false;next.disabled=true;reveal.disabled=false;say('');drawOptions();update();}
 function start(){pool=shuffle(questions(mode.value));i=0;stats={correct:0,attempted:0};nextItem();}
 function record(correct){if(!attempted){stats.attempted++;if(correct)stats.correct++;attempted=true;}next.disabled=false;update();}
 function lock(){finished=true;reveal.disabled=true;drawOptions();}
 check.addEventListener('click',()=>{if(finished)return;const g=grade(item,selected);say(g.message,g.state==='empty'?'retry':g.state);if(g.state==='empty')return;record(g.state==='correct');if(g.state==='correct')lock();});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);selected=item.answer;say(item.answer+'. '+item.explain);lock();});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i+1>=pool.length){const old=item.id;pool=shuffle(questions(mode.value));if(pool[0].id===old)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;nextItem();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();upgrade(document.querySelector('main')||document.body);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
