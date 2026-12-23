---
layout: skill
title: LCM Using Prime Factors
skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-using-prime-factors
objective: Use prime factorisations in index notation to find the LCM by selecting the maximum exponent of each prime and multiplying the selected prime powers.
hero:
  left: LCM(72, 120)
  right: '360'
  caption: 2³ × 3² × 5 contains every prime power needed by both numbers
video_id: ''
video_title: Finding the lowest common multiple using prime factors
video_plan:
- Retrieve prime factorisations in index notation and connect the LCM to the smallest positive shared multiple.
- Compare the prime factors of 72 and 120. Match shared occurrences, then include every unmatched occurrence once to form the smallest product divisible by both.
- Align prime powers in index notation. Explain why the greater exponent of each prime is required, including primes unique to one number.
- Model the cases where one number divides another, where the numbers have no shared prime factors, and an extension to three numbers.
- Address taking the smaller exponents by mistake, multiplying both numbers without accounting for shared primes, and forgetting any unshared prime powers.
examples:
- heading: Use the larger exponent of each prime
  prompt: Find the LCM of 72 and 120.
  steps:
  - 72 = 2³ × 3².
  - 120 = 2³ × 3 × 5.
  - 'Prime 2: max(3, 3) = 3. Prime 3: max(2, 1) = 2. Prime 5: max(0, 1) = 1.'
  - 'Multiply: 2³ × 3² × 5 = 8 × 9 × 5.'
  answer: LCM = 360
  note: Include 5 even though it is absent from the first factorisation. The LCM must be divisible by 120 as well as 72.
- heading: Compare different prime powers
  prompt: Find the LCM of 180 and 252.
  steps:
  - 180 = 2² × 3² × 5.
  - 252 = 2² × 3² × 7.
  - The maximum exponents give 2², 3², 5¹ and 7¹.
  - 2² × 3² × 5 × 7 = 4 × 9 × 35.
  answer: LCM = 1260
  note: The shared powers of 2 and 3 are included once, not multiplied together twice.
- heading: Find the LCM when no primes are shared
  prompt: Find the LCM of 25 and 48.
  steps:
  - 25 = 5².
  - 48 = 2⁴ × 3.
  - The maximum exponents give 2⁴, 3¹ and 5².
  - 2⁴ × 3 × 5² = 16 × 3 × 25.
  answer: LCM = 1200
  note: When the numbers have no common prime factor, their LCM equals their product.
- heading: Extend the method to three numbers
  prompt: Find the LCM of 84, 126 and 210.
  steps:
  - 84 = 2² × 3 × 7.
  - 126 = 2 × 3² × 7.
  - 210 = 2 × 3 × 5 × 7.
  - Across all three lists, the maximum exponents give 2², 3², 5¹ and 7¹.
  - Multiply 4 × 9 × 5 × 7.
  answer: LCM = 1260
  note: The result must be a multiple of all three original numbers.
diagnostic:
- prompt: A = 2⁴ × 3² and B = 2² × 3³. Which product gives their LCM?
  options:
  - text: 2² × 3²
    correct: false
    feedback: These are the smaller exponents, giving the HCF.
  - text: 2⁴ × 3³
    correct: true
    feedback: Correct. Select the greater exponent of each prime.
  - text: 2⁶ × 3⁵
    correct: false
    feedback: This multiplies the original numbers. Shared primes need not be included twice.
  - text: 2⁴ × 3²
    correct: false
    feedback: The power of 3 is too small to be divisible by B.
- prompt: A = 2³ × 5 and B = 2² × 3². Why must 5 appear in the LCM?
  options:
  - text: Because 5 is larger than 3.
    correct: false
    feedback: The relative sizes of the primes do not determine whether they are included.
  - text: Because 5 appears in both factorisations.
    correct: false
    feedback: 5 appears only in A. A prime unique to one number still has to be included.
  - text: Because its maximum exponent is 1.
    correct: true
    feedback: Correct. 5 is needed to make the result a multiple of A.
  - text: Because 5 is always needed when finding the LCM.
    correct: false
    feedback: Only primes present in at least one factorisation are needed.
- prompt: Two positive whole numbers have no prime factors in common. What is their LCM?
  options:
  - text: The product of the two numbers.
    correct: true
    feedback: Correct. All prime factors from each number must be included.
  - text: '1'
    correct: false
    feedback: 1 is their HCF, not their LCM unless both numbers are 1.
  - text: The smaller number.
    correct: false
    feedback: The LCM cannot be smaller than either original number.
  - text: The sum of the two numbers.
    correct: false
    feedback: Adding numbers does not in general produce a multiple of both.
practice:
- heading: Choose the maximum exponents
  items:
  - prompt: Find the LCM of A = 2³ × 3² and B = 2² × 3.
    answer_type: integer
    answer: '72'
    solution: The greater exponents are 3 for prime 2 and 2 for prime 3. LCM = 2³ × 3² = 72.
    misconceptions:
    - answer: '12'
      feedback: 12 uses the smaller exponents and is the HCF.
    - answer: '864'
      feedback: This is the product of the numbers. It repeats shared prime factors unnecessarily.
  - prompt: Find the LCM of A = 2² × 5² and B = 2³ × 5 × 7.
    answer_type: integer
    answer: '1400'
    solution: Take 2³, 5² and 7¹. LCM = 8 × 25 × 7 = 1400.
  - prompt: Find the LCM of A = 3³ × 7 and B = 3² × 7².
    answer_type: integer
    answer: '1323'
    solution: Take 3³ and 7², giving 27 × 49 = 1323.
  - prompt: Find the LCM of A = 2⁴ × 5 and B = 3² × 7.
    answer_type: integer
    answer: '5040'
    solution: No prime factors are shared, so take all their prime powers. LCM = 16 × 5 × 9 × 7 = 5040.
    misconceptions:
    - answer: '1'
      feedback: 1 is the HCF. The LCM must be a multiple of both numbers.
- heading: Factorise and calculate
  items:
  - prompt: Find the LCM of 48 and 60 using prime factors.
    answer_type: integer
    answer: '240'
    solution: |-
      48 = 2⁴ × 3.
      60 = 2² × 3 × 5.
      LCM = 2⁴ × 3 × 5 = 240.
  - prompt: Find the LCM of 90 and 126 using prime factors.
    answer_type: integer
    answer: '630'
    solution: |-
      90 = 2 × 3² × 5.
      126 = 2 × 3² × 7.
      LCM = 2 × 3² × 5 × 7 = 630.
  - prompt: Find the LCM of 144 and 216 using prime factors.
    answer_type: integer
    answer: '432'
    solution: |-
      144 = 2⁴ × 3².
      216 = 2³ × 3³.
      LCM = 2⁴ × 3³ = 432.
    misconceptions:
    - answer: '72'
      feedback: This uses the smaller exponents, giving the HCF instead of the LCM.
  - prompt: Find the LCM of 75 and 300 using prime factors.
    answer_type: integer
    answer: '300'
    solution: |-
      75 = 3 × 5².
      300 = 2² × 3 × 5².
      LCM = 2² × 3 × 5² = 300. All the prime powers needed by 75 are already in 300.
- heading: Reason and apply the method
  items:
  - prompt: A = 2⁴ × 3 × 5² and B = 2² × 3³ × 7. Complete the exponents in the prime factorisation of the LCM, then calculate its value.
    answer_type: multi_part
    parts:
    - label: Exponent of 2
      answer_type: integer
      answer: '4'
    - label: Exponent of 3
      answer_type: integer
      answer: '3'
    - label: Exponent of 5
      answer_type: integer
      answer: '2'
    - label: Exponent of 7
      answer_type: integer
      answer: '1'
    - label: LCM
      answer_type: integer
      answer: '75600'
    solution: |-
      The greatest indices are max(4, 2) = 4, max(1, 3) = 3, max(2, 0) = 2 and max(0, 1) = 1.
      LCM = 2⁴ × 3³ × 5² × 7 = 16 × 27 × 25 × 7 = 75,600.
  - prompt: 'Extension: Find the LCM of 120, 180 and 300 using prime factors.'
    answer_type: integer
    answer: '1800'
    solution: |-
      120 = 2³ × 3 × 5.
      180 = 2² × 3² × 5.
      300 = 2² × 3 × 5².
      LCM = 2³ × 3² × 5² = 1800.
  - prompt: Two machines start a cycle at the same time. One repeats its cycle every 48 seconds and the other every 60 seconds. Use prime factors to find when they will next start together and how many complete cycles each machine will have made by then.
    answer_type: multi_part
    parts:
    - label: Seconds until they next start together
      answer_type: integer
      answer: '240'
    - label: Cycles of the first machine
      answer_type: integer
      answer: '5'
    - label: Cycles of the second machine
      answer_type: integer
      answer: '4'
    solution: |-
      48 = 2⁴ × 3.
      60 = 2² × 3 × 5.
      LCM = 2⁴ × 3 × 5 = 240 seconds.
      The first machine completes 240 ÷ 48 = 5 cycles and the second completes 240 ÷ 60 = 4 cycles.
  - prompt: The LCM of two numbers is 2⁴ × 3². Which pair of prime factorisations could give this result?
    answer_type: choice
    answer: 2⁴ × 3 and 2² × 3²
    choices:
    - 2³ × 3 and 2 × 3²
    - 2⁴ × 3 and 2² × 3²
    - 2² × 3³ and 2³ × 3²
    - 2² × 5 and 2³ × 3
    solution: The maximum exponent of 2 is 4 and of 3 is 2 only for the second pair; it includes no other primes. The other LCMs are 72, 216 and 120, respectively.
challenge:
  prompt: A = 2⁴ × 3² × 5 and B = 2ᵃ × 3ᵇ × 7, where a and b are positive whole numbers. Their LCM is 15,120 and B is between 1000 and 2000. Find a, b and B.
  answer_type: multi_part
  parts:
  - label: Largest possible value of a before using the range of B
    answer_type: integer
    answer: '4'
  - label: Value of b
    answer_type: integer
    answer: '3'
  - label: Actual value of a
    answer_type: integer
    answer: '3'
  - label: Value of B
    answer_type: integer
    answer: '1512'
  solution: |-
    15,120 = 2⁴ × 3³ × 5 × 7.
    Since max(4, a) = 4, the positive integer a can be 1, 2, 3 or 4. Since max(2, b) = 3, b = 3.
    B = 2ᵃ × 3³ × 7 = 189 × 2ᵃ. For a = 1, 2, 3 and 4, B would be 378, 756, 1512 and 3024 respectively.
    Only 1512 lies between 1000 and 2000. Hence a = 3, b = 3 and B = 1512. Checking the maximum exponents of 720 and 1512 gives 2⁴ × 3³ × 5 × 7 = 15,120.
related:
- kind: Prerequisite
  title: Prime Factorisation Using Index Notation
  skill_id: skill-number--properties-of-number--prime-numbers-and-prime-factorisation--prime-factorisation-using-index-notation
  description: Express numbers as products of prime powers.
- kind: Prerequisite
  title: LCM by Listing Multiples
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--lcm-by-listing-multiples
  description: Find the first shared positive multiple.
- kind: Next skill
  title: HCF and LCM Problem Solving
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-and-lcm-problem-solving
  description: Choose HCF or LCM to solve grouping and repeating-event problems.
- kind: Related skill
  title: HCF Using Prime Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-using-prime-factors
  description: Choose the minimum rather than maximum exponent of each prime to find the HCF.
- kind: Related skill
  title: HCF by Listing Factors
  skill_id: skill-number--properties-of-number--highest-common-factor-and-lowest-common-multiple--hcf-by-listing-factors
  description: Identify the largest factor shared by both numbers.
---
<style>
.lp-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.lp-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.lp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:.7rem;margin:.7rem 0}
.lp-card{border:1px solid #d9e4e8;border-radius:10px;padding:12px;background:white;min-width:0}
.lp-card strong{display:block;color:#23445e;margin-bottom:.4rem}
.lp-chip-row{display:flex;gap:5px;flex-wrap:wrap;margin:.45rem 0}
.lp-chip{display:inline-flex;justify-content:center;align-items:center;min-width:31px;min-height:30px;padding:6px 9px;border-radius:7px;border:1px solid #d9e4e8;background:#f0f3f4;color:#526877;font-weight:700;font-variant-numeric:tabular-nums;box-sizing:border-box}
.lp-chip.lp-shared{background:#dceeea;border-color:#88b9ad;color:#075d55;box-shadow:inset 0 -2px 0 #88b9ad}
.lp-chip.lp-lowest{background:#087c73;color:#fff;border-color:#087c73;box-shadow:none}
.lp-shared-card{background:#e5f2ee;border:1px solid #a7c6bc;border-radius:9px;padding:12px;margin-top:.7rem;color:#075d55}
.lp-equation{font-size:1.15rem;font-weight:750;color:#075d55;margin:.6rem 0}
.lp-explorer{max-width:760px;margin:1rem auto;padding:16px;background:#eef3f4;border:1px solid #d0e0e5;border-radius:14px;box-sizing:border-box}
.lp-controls{display:flex;flex-wrap:wrap;gap:9px;align-items:flex-end;margin-bottom:12px}
.lp-field{flex:1;min-width:96px}
.lp-explorer label{display:block;color:#23445e;font-size:.85rem;font-weight:750;margin-bottom:5px}
.lp-explorer input{font:inherit;width:100%;padding:10px 8px;border:1px solid #9bb2bd;border-radius:8px;background:white;color:#23445e;box-sizing:border-box}
.lp-submit,.lp-reset{padding:10px 14px;border:1px solid #087c73;border-radius:8px;background:#087c73;color:white;font-size:.9rem;font-weight:750;min-height:43px;cursor:pointer}
.lp-submit:not(:disabled):hover{background:#086960}
.lp-reset{color:#23445e;background:white;border-color:#a8c6cc}
.lp-reset:not(:disabled):hover{background:#dceeea}
.lp-submit:disabled,.lp-reset:disabled{opacity:.55;cursor:not-allowed}
.lp-explorer input:focus-visible,.lp-submit:focus-visible,.lp-reset:focus-visible,.lp-option:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.lp-screen{background:white;border:1px solid #cbdbde;border-radius:8px;padding:12px;min-width:0}
.lp-option{border:1px solid #a8c6cc;background:white;border-radius:7px;min-height:42px;min-width:42px;padding:6px 9px;font-size:1rem;font-weight:750;color:#23445e;cursor:pointer}
.lp-option[aria-pressed="true"]{background:#dceeea;border-color:#88b9ad;color:#075d55;outline:2px solid #278a83;outline-offset:-1px}
.lp-option[data-result="correct"]{background:#c8e8df;color:#075d55;border-color:#087c73}
.lp-option[data-result="wrong"]{background:#fbeed8;color:#855617;border-color:#dbb87d;outline-color:#b17a23}
.lp-label{font-size:.9rem;font-weight:750;color:#23445e;margin-top:7px}
.lp-feedback{font-weight:700;color:#526877;min-height:1.3rem;margin:.65rem 0;overflow-wrap:anywhere}
.lp-feedback[data-outcome="correct"]{color:#075d55}
.lp-feedback[data-outcome="retry"],.lp-feedback[data-outcome="error"]{color:#855617}

.lp-table-wrap{overflow-x:auto;margin:.7rem 0}.lp-table{width:100%;border-collapse:collapse;text-align:center;font-variant-numeric:tabular-nums}.lp-table th,.lp-table td{padding:9px 6px;border-bottom:1px solid #cbdcde;vertical-align:middle}.lp-table th{color:#23445e;font-size:.83rem}.lp-table td:first-child{font-weight:750}.lp-table td.lp-max{color:#075d55;font-weight:750;background:#e5f2ee}.lp-table input{width:72px;max-width:100%;text-align:center;padding:8px 4px}.lp-table input[data-result="correct"]{border:2px solid #087c73;background:#e5f2ee;color:#075d55}.lp-table input[data-result="wrong"]{border:2px solid #b17a23;background:#fff4e4}.lp-table .lp-no-prime{color:#526877}.lp-product{font-size:1.15rem;font-weight:750;color:#075d55;overflow-wrap:anywhere}.lp-table caption{text-align:left;font-weight:700;color:#23445e;margin-bottom:8px}.lp-table .lp-mark{display:block;font-size:.8rem;margin-top:3px;color:#526877}.lp-explorer button{white-space:normal}.lp-explorer input:disabled{background:#f1f4f5;color:#667781}
@media(max-width:420px){.lp-explorer{padding:10px}.lp-table th,.lp-table td{padding:6px 3px}.lp-table input{width:53px}.lp-table th{font-size:.76rem}}
</style>
<div class="knowledge-text">
<h3>Build a product containing every required prime factor</h3>
<p>The LCM is the smallest positive whole number that is a multiple of both given numbers. We can find it by combining their prime factorisations. Match shared prime factors once, then include all unmatched prime factors.</p>
<div class="lp-model"><div class="lp-grid"><div class="lp-card"><strong>72 = 2 × 2 × 2 × 3 × 3</strong><div class="lp-chip-row"><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">3</span><span class="lp-chip">3</span></div><p class="lp-note">One extra 3 is needed.</p></div>
<div class="lp-card"><strong>120 = 2 × 2 × 2 × 3 × 5</strong><div class="lp-chip-row"><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">3</span><span class="lp-chip">5</span></div><p class="lp-note">One extra 5 is needed.</p></div></div>
<div class="lp-shared-card"><strong>Combined prime factors (shared factors included once)</strong><div class="lp-chip-row"><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">2</span><span class="lp-chip lp-shared">3</span><span class="lp-chip">3</span><span class="lp-chip">5</span></div><p class="lp-equation">LCM(72, 120) = 2 × 2 × 2 × 3 × 3 × 5 = 360</p><p>Green shows the matched occurrences. Both unmatched occurrences are also included. This product contains enough factors for both 72 and 120.</p></div></div>
<h3>Use maximum exponents in index notation</h3>
<p>Prime factorisation in index notation makes repeated factors easier to compare. A prime that is absent has exponent 0. Choose the greatest exponent for every prime that appears in either factorisation.</p>
<div class="lp-model"><p><strong>72 = 2³ × 3²</strong> &nbsp; and &nbsp; <strong>120 = 2³ × 3 × 5</strong></p>
<div class="lp-table-wrap"><table class="lp-table"><caption>Compare exponents of each prime</caption><thead><tr><th scope="col">Prime</th><th scope="col">72 exponent</th><th scope="col">120 exponent</th><th scope="col">Maximum</th><th scope="col">Keep</th></tr></thead><tbody>
<tr><th scope="row">2</th><td>3</td><td>3</td><td class="lp-max">3</td><td>2³</td></tr>
<tr><th scope="row">3</th><td>2</td><td>1</td><td class="lp-max">2</td><td>3²</td></tr>
<tr><th scope="row">5</th><td>0</td><td>1</td><td class="lp-max">1</td><td>5¹</td></tr>
</tbody></table></div><div class="lp-shared-card"><p class="lp-equation">LCM = 2³ × 3² × 5¹ = 360</p><p>The product is divisible by both numbers. Reducing any selected exponent would make it fail to be a multiple of at least one of them.</p></div></div>
<ol><li>Find the prime factorisation of each number in index notation.</li><li>Align the primes, using exponent 0 if a prime does not occur.</li><li>Take the maximum exponent for each prime.</li><li>Multiply the selected prime powers to find the LCM.</li></ol>
<div class="lp-grid"><div class="lp-card"><strong>No shared primes</strong><p>16 = 2⁴; 25 = 5².</p><p class="lp-equation">LCM = 16 × 25 = 400</p><p class="lp-note">All prime factors from both are needed.</p></div><div class="lp-card"><strong>One number divides the other</strong><p>18 = 2 × 3²; 72 = 2³ × 3².</p><p class="lp-equation">LCM = 72</p><p class="lp-note">72 already contains the prime powers required by 18.</p></div></div>
<h3>Compare prime exponents interactively</h3>
<p>Choose two whole numbers from 2 to 500. Their prime factorisations are shown. Enter the greater exponent in each row, check your choices, then calculate the LCM.</p>
<div id="lp-explorer" class="lp-explorer">
<form id="lp-form" novalidate><div class="lp-controls"><div class="lp-field"><label for="lp-a">First number</label><input id="lp-a" type="text" inputmode="numeric" value="72" maxlength="3" autocomplete="off"></div><div class="lp-field"><label for="lp-b">Second number</label><input id="lp-b" type="text" inputmode="numeric" value="120" maxlength="3" autocomplete="off"></div><button type="submit" class="lp-submit">Compare prime factors</button></div></form>
<div class="lp-grid"><div class="lp-card"><strong>First prime factorisation</strong><p id="lp-fact-a" class="lp-product"></p></div><div class="lp-card"><strong>Second prime factorisation</strong><p id="lp-fact-b" class="lp-product"></p></div></div>
<div class="lp-screen"><div class="lp-table-wrap"><table class="lp-table"><caption>Choose the larger exponent</caption><thead><tr><th scope="col">Prime</th><th id="lp-head-a" scope="col">First exponent</th><th id="lp-head-b" scope="col">Second exponent</th><th scope="col">Maximum</th></tr></thead><tbody id="lp-rows"></tbody></table></div>
<div class="lp-controls"><button id="lp-check" type="button" class="lp-submit">Check exponents</button><button id="lp-reset" type="button" class="lp-reset">Start again</button></div><p id="lp-feedback" class="lp-feedback" role="status" aria-live="polite"></p>
<p id="lp-product" class="lp-product" aria-live="polite"></p>
<form id="lp-answer-form" novalidate><div class="lp-controls"><div class="lp-field"><label for="lp-answer">Lowest common multiple</label><input id="lp-answer" type="text" inputmode="numeric" maxlength="6" disabled autocomplete="off"></div><button id="lp-answer-button" type="submit" class="lp-submit" disabled>Check LCM</button></div></form><p id="lp-result" class="lp-feedback" role="status" aria-live="polite">Check the maximum exponents first.</p></div>
<p class="lp-note">Try 25 and 48, 144 and 216, or 75 and 300. Even when a prime occurs in only one number, include its power in the LCM.</p>
<noscript><p class="lp-note">The interactive comparison requires JavaScript. Use the static examples to practise comparing exponents on paper.</p></noscript></div>
<h3>Compare the HCF and LCM methods</h3>
<div class="lp-grid"><div class="lp-card"><strong>HCF: 72 and 120</strong><p>Minimum exponents: 2³ × 3¹ × 5⁰.</p><p class="lp-equation">HCF = 24</p><p class="lp-note">Must divide both numbers.</p></div><div class="lp-card"><strong>LCM: 72 and 120</strong><p>Maximum exponents: 2³ × 3² × 5¹.</p><p class="lp-equation">LCM = 360</p><p class="lp-note">Must be divisible by both numbers.</p></div></div>
<div class="warning"><strong>Common mistake:</strong> taking the smaller exponent or multiplying the numbers without removing repeated shared prime factors. For the LCM, use the greatest exponent of each prime: enough factors for both original numbers, without including more than necessary.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall finding prime factorisations in index notation and identifying the LCM by listing positive multiples.</p></div>
</div>
<script>
(function(){
'use strict';
function valid(n){return Number.isSafeInteger(n)&&n>=2&&n<=500;}
function powers(n){
 if(!valid(n))throw Error('Use whole numbers from 2 to 500.');
 const out=new Map();let m=n;
 for(let p=2;p*p<=m;p++)while(m%p===0){out.set(p,(out.get(p)||0)+1);m/=p;}
 if(m>1)out.set(m,1);return out;
}
function compare(a,b){
 const A=powers(a),B=powers(b),primes=[...new Set([...A.keys(),...B.keys()])].sort((x,y)=>x-y);
 const rows=primes.map(p=>({p,a:A.get(p)||0,b:B.get(p)||0,max:Math.max(A.get(p)||0,B.get(p)||0)}));
 return {a,b,A,B,rows,lcm:rows.reduce((n,r)=>n*r.p**r.max,1)};
}
function exponent(raw){
 const s=String(raw).trim();return /^\d{1,2}$/.test(s)?Number(s):null;
}
function grade(v,answers){
 const items=v.rows.map((r,i)=>{const n=exponent(answers[i]??'');return {p:r.p,n,correct:n===r.max,feedback:n===null?'Enter a whole number, using the greater of the two values.':n===r.max?'Correct.':n>r.max?'Too high: this prime power is larger than needed.':'Too low: the product must be a multiple of both numbers.'};});
 return {correct:items.every(x=>x.correct),items};
}
function superscript(n){return String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');}
function product(rows,key){return rows.filter(r=>r[key]>0).map(r=>r.p+(r[key]>1?superscript(r[key]):'')).join(' × ')||'1';}
if(typeof module==='object'&&module.exports)module.exports={powers,compare,grade,product};
if(typeof document==='undefined')return;
function setup(){
 const root=document.getElementById('lp-explorer');if(!root||root.dataset.ready==='true')return;
 const get=id=>root.querySelector('#lp-'+id);
 const form=get('form'),a=get('a'),b=get('b'),headA=get('head-a'),headB=get('head-b'),factA=get('fact-a'),factB=get('fact-b'),body=get('rows'),check=get('check'),reset=get('reset'),feedback=get('feedback'),prod=get('product'),answerForm=get('answer-form'),answer=get('answer'),answerButton=get('answer-button'),result=get('result');
 if([form,a,b,headA,headB,factA,factB,body,check,reset,feedback,prod,answerForm,answer,answerButton,result].some(x=>!x))return;
 root.dataset.ready='true';let v=null,fields=[],marks=[];
 function say(e,msg,status=''){e.textContent=msg;e.dataset.outcome=status;}
 function clearAnswer(){answer.value='';answer.removeAttribute('aria-invalid');answer.disabled=answerButton.disabled=true;prod.textContent='';say(result,'Check the maximum exponents first.');}
 function clear(){
  v=null;fields=[];marks=[];body.replaceChildren();headA.textContent='First exponent';headB.textContent='Second exponent';factA.textContent='';factB.textContent='';check.disabled=reset.disabled=true;clearAnswer();
 }
 function read(el){const s=el.value.trim(),n=Number(s);if(!/^\d{1,3}$/.test(s)||!valid(n)){el.setAttribute('aria-invalid','true');return null;}el.removeAttribute('aria-invalid');return n;}
 function el(tag,text=''){const e=document.createElement(tag);e.textContent=text;return e;}
 function edit(){clearAnswer();for(const [i,f] of fields.entries()){f.dataset.result='';f.removeAttribute('aria-invalid');marks[i].textContent='';}say(feedback,'Enter the larger exponent for each prime, then check.');}
 function build(){
  clear();const i=read(a),j=read(b);if(i===null||j===null){say(feedback,'Enter two whole numbers from 2 to 500.','error');return;}
  v=compare(i,j);headA.textContent=i+' exponent';headB.textContent=j+' exponent';factA.textContent=i+' = '+product(v.rows,'a');factB.textContent=j+' = '+product(v.rows,'b');
  for(const r of v.rows){
   const tr=el('tr'),p=el('th',String(r.p)),ca=el('td',String(r.a)),cb=el('td',String(r.b)),ce=el('td'),inp=el('input'),mark=el('span');
   p.setAttribute('scope','row');if(r.a===0)ca.className='lp-no-prime';if(r.b===0)cb.className='lp-no-prime';
   inp.type='text';inp.inputMode='numeric';inp.maxLength=2;inp.autocomplete='off';inp.setAttribute('aria-label','Maximum exponent for prime '+r.p);
   mark.className='lp-mark';mark.setAttribute('aria-live','polite');inp.addEventListener('input',edit);
   ce.append(inp,mark);tr.append(p,ca,cb,ce);body.append(tr);fields.push(inp);marks.push(mark);
  }
  check.disabled=reset.disabled=false;say(feedback,'Enter the larger exponent for each prime, then check.');
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();build();});
 for(const inp of [a,b])inp.addEventListener('input',()=>{inp.removeAttribute('aria-invalid');clear();say(feedback,'Select Compare prime factors to load your new numbers.');});
 check.addEventListener('click',()=>{
  if(!v)return;const g=grade(v,fields.map(e=>e.value));clearAnswer();
  g.items.forEach((r,i)=>{fields[i].dataset.result=r.correct?'correct':'wrong';marks[i].textContent=r.correct?'✓':'Try again';if(!r.correct)fields[i].setAttribute('aria-invalid','true');else fields[i].removeAttribute('aria-invalid');});
  if(!g.correct){say(feedback,g.items.filter(x=>!x.correct).map(x=>'Prime '+x.p+': '+x.feedback).join(' '),'retry');return;}
  say(feedback,'Correct. These are the maximum exponents. Multiply the selected prime powers.','correct');
  prod.textContent='LCM = '+product(v.rows,'max');answer.disabled=answerButton.disabled=false;say(result,'Enter the value of this product.');
 });
 answer.addEventListener('input',()=>{answer.removeAttribute('aria-invalid');say(result,'Check your product.');});
 answerForm.addEventListener('submit',ev=>{
  ev.preventDefault();if(!v||answer.disabled)return;
  const raw=answer.value.trim(),n=Number(raw);if(!/^\d{1,6}$/.test(raw)||n<1){answer.setAttribute('aria-invalid','true');say(result,'Enter a positive whole number.','error');return;}
  answer.removeAttribute('aria-invalid');
  if(n===v.lcm)say(result,'Correct. LCM('+v.a+', '+v.b+') = '+n+'.','correct');
  else if(n%v.a===0&&n%v.b===0)say(result,n+' is a common multiple, but a smaller one exists. Recalculate the product.','retry');
  else say(result,'Recalculate the product of the selected prime powers. The LCM must be divisible by both numbers.','retry');
 });
 reset.addEventListener('click',build);build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
