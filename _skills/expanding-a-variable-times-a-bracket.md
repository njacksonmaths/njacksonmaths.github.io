---
layout: skill
title: Expanding a Variable Times a Bracket
skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-a-variable-times-a-bracket
objective: Expand a single bracket by multiplying every term inside it by an algebraic term, multiplying numerical coefficients and combining repeated variables using index notation.
hero:
  left: 3𝑥(2𝑥+4)
  right: 6𝑥²+12𝑥
  caption: 'Multiply the multiplier by both terms: 3𝑥×2𝑥+3𝑥×4=6𝑥²+12𝑥.'
video_id: ''
video_title: Expanding a variable times a bracket
video_plan:
- Recap expanding a numerical multiplier and identify each term inside a bracket.
- Show that 𝑥×𝑥=𝑥² but 𝑥×𝑦=𝑥𝑦. Multiply coefficients and combine like bases using index notation.
- Expand a single variable times two terms using a distributive grid.
- Expand a term with a numerical coefficient, including a subtractive term inside the bracket.
- Expand brackets containing different variables, three terms and powers.
- Check that every term contains the algebraic multiplier as a factor.
examples:
- heading: Multiply a variable by each term
  prompt: Expand 𝑥(𝑥+4).
  steps:
  - 'Multiply the first term: 𝑥×𝑥=𝑥².'
  - 'Multiply the constant: 𝑥×4=4𝑥.'
  - Write the sum of the products.
  answer: 𝑥²+4𝑥
  note: The first product is x squared, not 2x.
- heading: Multiply coefficients and variables
  prompt: Expand 3𝑎(2𝑎+5).
  steps:
  - 'Multiply the coefficients and then the variables: 3𝑎×2𝑎=6𝑎².'
  - 'Multiply the constant by the entire multiplier: 3𝑎×5=15𝑎.'
  - Write the two products together.
  answer: 6𝑎²+15𝑎
  note: Both the number and the letter outside the bracket multiply every term.
- heading: Keep the signs
  prompt: Expand 4𝑝(3𝑝−2).
  steps:
  - 'Multiply the first term: 4𝑝×3𝑝=12𝑝².'
  - 'Multiply the signed second term: 4𝑝×(−2)=−8𝑝.'
  - Write the sum of the two products.
  answer: 12𝑝²−8𝑝
  note: Treat the subtraction as a term with negative coefficient.
- heading: Multiply different variables
  prompt: Expand 2𝑥(3𝑦−𝑥).
  steps:
  - 'Multiply coefficients and keep both different variables: 2𝑥×3𝑦=6𝑥𝑦.'
  - 'Multiply by the signed x term: 2𝑥×(−𝑥)=−2𝑥².'
  - Write the expanded expression.
  answer: 6𝑥𝑦−2𝑥²
  note: Different variables cannot be combined into a power of one variable.
- heading: Use index notation in a longer bracket
  prompt: Expand 2𝑚²(3𝑚²−𝑚+4).
  steps:
  - 'First term: 2𝑚²×3𝑚²=6𝑚⁴.'
  - 'Second term: 2𝑚²×(−𝑚)=−2𝑚³.'
  - 'Constant: 2𝑚²×4=8𝑚².'
  answer: 6𝑚⁴−2𝑚³+8𝑚²
  note: When multiplying powers with the same base, add their exponents. The terms in the result have different powers, so they cannot be collected.
diagnostic:
- prompt: Expand 𝑥(𝑥+3).
  options:
  - text: 2𝑥+3𝑥
    correct: false
    feedback: Multiplying x by x gives x squared, not 2x.
  - text: 𝑥²+3𝑥
    correct: true
    feedback: Correct. Multiply both terms by x.
  - text: 𝑥²+3
    correct: false
    feedback: The constant 3 must also be multiplied by x.
  - text: 4𝑥²
    correct: false
    feedback: The products x squared and 3x are unlike terms and cannot be collected.
- prompt: Expand 3𝑎(2𝑎−4).
  options:
  - text: 6𝑎²−4
    correct: false
    feedback: Multiply the second term by the whole multiplier 3a.
  - text: 6𝑎−12𝑎
    correct: false
    feedback: The first product includes a multiplied by a, giving a squared.
  - text: 6𝑎²−12𝑎
    correct: true
    feedback: 'Correct: 3𝑎×2𝑎=6𝑎² and 3𝑎×(−4)=−12𝑎.'
  - text: 6𝑎²+12𝑎
    correct: false
    feedback: Keep the negative sign on the second term.
- prompt: Expand 2𝑥²(3𝑥+𝑦).
  options:
  - text: 6𝑥³+2𝑥²𝑦
    correct: true
    feedback: Correct. Add exponents for the same base, and retain different variables.
  - text: 6𝑥²+2𝑥²𝑦
    correct: false
    feedback: The first product includes an additional factor of x.
  - text: 6𝑥³+2𝑥³
    correct: false
    feedback: The second product contains y as well as x squared.
  - text: 6𝑥⁴+2𝑥²𝑦
    correct: false
    feedback: 'Add exponents for the same base: 2 + 1 = 3.'
practice:
- heading: A variable outside the bracket
  items:
  - prompt: Expand 𝑥(𝑥+6).
    solution: 𝑥×𝑥+𝑥×6=𝑥²+6𝑥.
    answer_type: algebra
    answer: x^2+6x
    variables:
    - x
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 𝑎(3𝑎+2).
    solution: 𝑎×3𝑎+𝑎×2=3𝑎²+2𝑎.
    answer_type: algebra
    answer: 3a^2+2a
    variables:
    - a
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 𝑏(𝑏−5).
    solution: 𝑏×𝑏+𝑏×(−5)=𝑏²−5𝑏.
    answer_type: algebra
    answer: b^2-5b
    variables:
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 𝑝(4𝑝−3).
    solution: 𝑝×4𝑝+𝑝×(−3)=4𝑝²−3𝑝.
    answer_type: algebra
    answer: 4p^2-3p
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Numerical coefficients and other variables
  items:
  - prompt: Expand 2𝑦(3𝑦+5).
    solution: 2𝑦×3𝑦+2𝑦×5=6𝑦²+10𝑦.
    answer_type: algebra
    answer: 6y^2+10y
    variables:
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 5𝑚(2𝑚−4).
    solution: 5𝑚×2𝑚+5𝑚×(−4)=10𝑚²−20𝑚.
    answer_type: algebra
    answer: 10m^2-20m
    variables:
    - m
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 3𝑎(−2𝑎+7).
    solution: 3𝑎×(−2𝑎)+3𝑎×7=−6𝑎²+21𝑎.
    answer_type: algebra
    answer: -6a^2+21a
    variables:
    - a
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 4𝑥(2𝑦−3𝑥).
    solution: 4𝑥×2𝑦+4𝑥×(−3𝑥)=8𝑥𝑦−12𝑥².
    answer_type: algebra
    answer: 8xy-12x^2
    variables:
    - x
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
- heading: Three terms and index notation
  items:
  - prompt: Expand 2𝑝(𝑝²+3𝑝−4).
    solution: 2𝑝×𝑝²+2𝑝×3𝑝+2𝑝×(−4)=2𝑝³+6𝑝²−8𝑝.
    answer_type: algebra
    answer: 2p^3+6p^2-8p
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 3𝑎(2𝑏−𝑎+5).
    solution: 3𝑎×2𝑏+3𝑎×(−𝑎)+3𝑎×5=6𝑎𝑏−3𝑎²+15𝑎.
    answer_type: algebra
    answer: 6ab-3a^2+15a
    variables:
    - a
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 5𝑥²(2𝑥−3𝑦+1).
    solution: 5𝑥²×2𝑥+5𝑥²×(−3𝑦)+5𝑥²×1=10𝑥³−15𝑥²𝑦+5𝑥².
    answer_type: algebra
    answer: 10x^3-15x^2y+5x^2
    variables:
    - x
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - prompt: Expand 2𝑟²(−3𝑟²+4𝑠−5).
    solution: 2𝑟²×(−3𝑟²)+2𝑟²×4𝑠+2𝑟²×(−5)=−6𝑟⁴+8𝑟²𝑠−10𝑟².
    answer_type: algebra
    answer: -6r^4+8r^2s-10r^2
    variables:
    - r
    - s
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
challenge:
  prompt: (a) Expand 3𝑥(2𝑥²−𝑦+4). (b) A single algebraic term multiplies 2𝑝+3 to give 8𝑝³+12𝑝². Find the missing multiplier. (c) A pupil writes 4𝑎(2𝑎−3𝑏)=8𝑎²−12𝑎². Correct the expansion and explain the mistake.
  answer_type: multi_part
  parts:
  - label: a) Expanded expression
    answer_type: algebra
    answer: 6x^3-3xy+12x
    variables:
    - x
    - y
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - label: b) Missing algebraic multiplier
    answer_type: algebra
    answer: 4p^2
    variables:
    - p
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  - label: c) Corrected expansion
    answer_type: algebra
    answer: 8a^2-12ab
    variables:
    - a
    - b
    required_form: expanded_and_collected
    input_hint: Expand fully. Enter letters, signs and ^ for powers where needed.
  solution: (a) 3𝑥×2𝑥²+3𝑥×(−𝑦)+3𝑥×4=6𝑥³−3𝑥𝑦+12𝑥. (b) The multiplier is 4𝑝² because 4𝑝²×2𝑝=8𝑝³ and 4𝑝²×3=12𝑝². (c) 4𝑎(2𝑎−3𝑏)=8𝑎²−12𝑎𝑏. The pupil incorrectly replaced the product ab with a squared. Different letters must both be retained.
related:
- kind: Prerequisite
  title: Expanding a Constant Times a Bracket
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-a-constant-times-a-bracket
  description: Multiply every term inside a bracket by the outside multiplier.
- kind: Prerequisite
  title: Writing Powers in Algebraic Notation
  skill_id: skill-algebra--algebraic-notation-and-expressions--using-algebraic-notation--writing-powers-in-algebraic-notation
  description: Write repeated variable factors using powers.
- kind: Related skill
  title: Factorising a Common Algebraic Factor
  skill_id: skill-algebra--algebraic-notation-and-expressions--factorising-into-a-single-bracket--factorising-a-common-algebraic-factor
  description: Reverse expansion by taking out a common algebraic factor.
- kind: Related skill
  title: Expanding Two Linear Binomials
  skill_id: skill-algebra--quadratic-algebra--expanding-double-brackets--expanding-two-linear-binomials
  description: Distribute every term of one linear bracket over the other.
- kind: Next skill
  title: Expanding Brackets with Negative Multipliers
  skill_id: skill-algebra--algebraic-notation-and-expressions--expanding-single-and-triple-brackets--expanding-brackets-with-negative-multipliers
  description: Distribute a negative outside multiplier across a bracket.
---
<style>
math.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;vertical-align:middle;line-height:1.25}
.evb-box{background:#eef3f4;border:1px solid #c6dce0;border-radius:12px;padding:16px;margin:14px 0}.evb-controls{display:flex;gap:9px;align-items:end;flex-wrap:wrap;margin:10px 0}.evb-field{display:grid;gap:5px;flex:1;min-width:145px;color:#415b70;font-weight:650;font-size:.85rem}.evb-field select,.evb-field input{width:100%;background:#fff;border:1px solid #a7c2cf;border-radius:8px;padding:10px;color:#173451;font:inherit;font-size:1rem;box-sizing:border-box}.evb-field input{font-size:1.15rem}.evb-btn{border:1px solid #1c6b86;background:#1c6b86;color:#fff;border-radius:8px;padding:10px 14px;font:inherit;font-weight:650;cursor:pointer}.evb-btn.secondary{background:#fff;color:#1c6b86}.evb-btn:disabled,.evb-keyline button:disabled{opacity:.48;cursor:not-allowed}.evb-btn:focus-visible,.evb-keyline button:focus-visible{outline:3px solid #d99930;outline-offset:2px}
.evb-equation{text-align:center;background:#fff;border:1px solid #c6dce0;border-radius:10px;color:#173451;padding:13px;font-size:clamp(1.25rem,3.2vw,1.9rem);line-height:1.5;overflow:auto;margin:10px 0}.evb-result{border:1px solid #a6d2be;background:#e4f4eb;border-radius:10px;padding:13px;font-weight:700;color:#176047}.evb-result .evb-equation{background:transparent;border:0;color:#176047;margin:0;padding:0}.evb-result[hidden],.evb-equation[hidden]{display:none!important}.evb-small{font-size:.85rem;color:#526877;margin:6px 0}.evb-feedback{padding:10px 12px;border-radius:8px;min-height:22px;background:#f7fafc;color:#435d70}.evb-feedback[data-state=correct]{background:#e6f4eb;color:#14623b}.evb-feedback[data-state=retry]{background:#fff1e3;color:#944511}.evb-keyline{display:flex;gap:6px;flex-wrap:wrap;margin:7px 0}.evb-keyline span{display:contents}.evb-keyline button{background:#fff;border:1px solid #b6cbd7;color:#20485f;border-radius:6px;padding:6px 11px;font:inherit;cursor:pointer;min-width:36px}
.evb-grid-wrap{overflow-x:auto;margin:13px 0}.evb-dgrid{border-collapse:separate;border-spacing:5px;width:100%;table-layout:fixed;min-width:270px;color:#173451}.evb-dgrid th,.evb-dgrid td{padding:12px 5px;text-align:center;border-radius:7px;border:1px solid #bed3dd;background:white;font-size:clamp(1rem,2.5vw,1.45rem)}.evb-dgrid th{background:#e3edf4;font-weight:650}.evb-dgrid th:first-child{width:17%;background:#d6e5ed}.evb-dgrid td.pending{border-style:dashed;color:#758894;background:#f7fafb}.evb-dgrid td.done{background:#e4f4eb;color:#175e45;border-color:#a6d2be}.evb-dgrid th.current,.evb-dgrid td.current{background:#d9f0e8;border:2px solid #21816d;color:#155d4d}.evb-grid-detail{font-size:.85rem;color:#486174;margin-top:6px;font-weight:500}.evb-grid-product{font-weight:700;font-size:1.1em}.evb-step-label{font-size:.88rem;font-weight:700;color:#416175}.evb-rule{padding:14px;border-left:4px solid #26816e;background:#edf7f3;border-radius:8px;margin:12px 0}
@media(max-width:560px){.evb-box{padding:10px}.evb-controls{align-items:stretch}.evb-btn{flex:1}.evb-dgrid th,.evb-dgrid td{padding:8px 3px}.evb-grid-detail{font-size:.72rem}}
</style>
<div class="knowledge-text">
<h3>Multiply the whole algebraic multiplier by every term</h3>
<p>Expanding removes the brackets without changing the value of the expression. When the multiplier contains a variable, multiply both its numerical coefficient and its variable factors by each signed term inside the bracket.</p>
<div class="evb-rule"><strong>The distributive law</strong><div class="evb-equation">𝑥(𝑎+𝑏)=𝑥𝑎+𝑥𝑏</div><p>Remember: the entire multiplier must be used for every term. In 3𝑥(𝑎+𝑏), each of the two terms must be multiplied by 3𝑥.</p></div>
<h3>Multiply coefficients and combine variable factors</h3>
<div class="evb-grid-wrap"><table class="evb-dgrid" aria-label="Examples of multiplying algebraic terms"><thead><tr><th scope="col">Product</th><th scope="col">Simplified product</th></tr></thead><tbody><tr><td>𝑥×𝑥</td><td class="done">𝑥²</td></tr><tr><td>3𝑥×2𝑥</td><td class="done">6𝑥²</td></tr><tr><td>3𝑥×4</td><td class="done">12𝑥</td></tr><tr><td>2𝑥×3𝑦</td><td class="done">6𝑥𝑦</td></tr><tr><td>2𝑥²×3𝑥</td><td class="done">6𝑥³</td></tr></tbody></table></div>
<p>Multiply numbers together. For repeated factors of the same variable, add the exponents: 𝑥²×𝑥=𝑥³. Different variables stay separate: 𝑥×𝑦=𝑥𝑦.</p>
<h3>Use a distributive grid</h3><p>Put the whole outside multiplier on the left and each signed term inside the bracket across the top. Fill each cell by multiplying the two algebraic terms.</p>
<div class="evb-grid-wrap"><table class="evb-dgrid" aria-label="Distributive grid for three x times two x plus four"><thead><tr><th scope="col">×</th><th scope="col">2𝑥</th><th scope="col">4</th></tr></thead><tbody><tr><th scope="row">3𝑥</th><td class="done"><div class="evb-grid-detail">3𝑥×2𝑥</div><div class="evb-grid-product">6𝑥²</div></td><td class="done"><div class="evb-grid-detail">3𝑥×4</div><div class="evb-grid-product">12𝑥</div></td></tr></tbody></table></div>
<div class="evb-equation">3𝑥(2𝑥+4)=6𝑥²+12𝑥</div>
<p>Handle subtraction by keeping signs attached to their terms. For example, 2𝑎(3𝑎−5)=6𝑎²−10𝑎. The constant is multiplied by the entire 2𝑎, just like the algebraic term. Keep unlike terms separate in the final expression.</p>
<div class="evb-box"><h4>Interactive distributive grid</h4><p>Choose a bracket and build the outside algebraic multiplier. Multiply one term at a time.</p>
<div class="evb-controls"><label class="evb-field" for="evb-preset">Bracket<select id="evb-preset"><option value="0">x + 4</option><option value="1">2x + 3</option><option value="2">x − 5</option><option value="3">3x − 2y</option><option value="4">−2x + 5</option><option value="5">2x + 3y</option><option value="6">2x − y + 4</option><option value="7">2x² − 3x + 1</option></select></label><label class="evb-field" for="evb-coeff">Coefficient<select id="evb-coeff"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option></select></label><label class="evb-field" for="evb-letter">Variable<select id="evb-letter"><option value="x">x</option><option value="y">y</option></select></label><label class="evb-field" for="evb-power">Power<select id="evb-power"><option value="1">1</option><option value="2">2</option></select></label><button class="evb-btn secondary" type="button" id="evb-model-reset">Reset model</button></div>
<div id="evb-expression" class="evb-equation">𝑥(𝑥+4)</div><p class="evb-step-label" id="evb-model-status" role="status"></p><div class="evb-grid-wrap" id="evb-model"></div><div id="evb-result" class="evb-result" hidden>Expanded expression<div class="evb-equation" id="evb-result-expression"></div></div><div class="evb-controls"><button class="evb-btn secondary" id="evb-back" type="button" disabled>Previous step</button><button class="evb-btn" id="evb-forward" type="button">Multiply next term</button></div></div>
<h3>Practise expanding with an algebraic multiplier</h3><div class="evb-box"><div class="evb-controls"><label class="evb-field" for="evb-mode">Practice type<select id="evb-mode"><option value="basic">One variable outside</option><option value="signed">Coefficients and signed terms</option><option value="multi">Different variables and three terms</option><option value="powers">Powers and coefficients</option><option value="all" selected>All questions</option></select></label><button class="evb-btn secondary" id="evb-reset" type="button">Reset practice</button></div>
<p class="evb-small" id="evb-round" aria-live="polite">Question 1</p><div class="evb-equation" id="evb-question" aria-live="polite"></div>
<form id="evb-answer-form" novalidate><label class="evb-field" for="evb-answer">Expanded expression<input id="evb-answer" type="text" autocomplete="off" spellcheck="false" maxlength="100" placeholder="e.g. 6x^2+12x"></label><div class="evb-keyline" id="evb-keys"><span id="evb-variables"></span><button type="button" data-insert="+">+</button><button type="button" data-insert="−">−</button><button type="button" data-insert="^2" aria-label="Insert squared exponent">²</button><button type="button" data-insert="^3" aria-label="Insert cubed exponent">³</button><button type="button" data-insert="^">^</button></div><div class="evb-equation" id="evb-preview" aria-label="Notation preview" hidden></div><p class="evb-small">Enter the fully expanded expression. Use ^ for powers, e.g. x^2. Equivalent expanded expressions in a different term or variable order are accepted.</p><div class="evb-controls"><button class="evb-btn" id="evb-check" type="submit">Check answer</button><button class="evb-btn secondary" id="evb-reveal" type="button">Reveal answer</button><button class="evb-btn" id="evb-next" type="button" disabled>Next question</button></div></form><p class="evb-feedback" id="evb-feedback" role="status"></p><p class="evb-small" id="evb-score" aria-live="polite">First answers correct: 0 / 0</p><p class="evb-small">Questions are shuffled without repeats within a round. Revealing an answer records an unsuccessful first attempt.</p></div>
<noscript><p>JavaScript is required for the interactive grid and practice. The static examples remain available.</p></noscript><div class="warning"><strong>Common mistakes:</strong> forgetting to multiply one term; writing x multiplied by x as 2x; multiplying indices rather than adding them; replacing xy with x squared; multiplying the constant only by the numerical part of the multiplier; losing a negative sign.</div><div class="recap" id="prerequisite"><strong>Before you begin:</strong> expand a numerical multiplier times a bracket, write repeated factors using powers, and multiply algebraic terms.</div></div>
<script>
/* Page-local algebra notation rendering and preview; original marking data is unchanged. */
(function(){
'use strict';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const supers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-'};
const deitalic=s=>String(s).replace(/[\u{1D434}-\u{1D467}ℎ]/gu,c=>c.normalize('NFKC'));
function normalize(s){return deitalic(s).trim().replace(/[−–—]/g,'-').replace(/[×·∙]/g,'*').replace(/[÷⁄]/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,x=>'^('+Array.from(x,c=>supers[c]).join('')+')');}
function parse(raw){
 const s=normalize(raw);if(!s||s.length>300)throw Error('Incomplete expression');let pos=0,t=[];
 while(pos<s.length){const r=s.slice(pos),m=r.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|^sqrt|^pi|^[A-Za-z]|^(?:<=|>=|[=≡<>+*/^()\-])|^\s+/);if(!m)throw Error('Unreadable notation');let v=m[0];pos+=v.length;if(!v.trim())continue;let k=/^(?:\d|\.)/.test(v)?'n':v==='sqrt'?'sqrt':/^[a-z]/i.test(v)?'v':v;t.push({k,v});if(t.length>220)throw Error('Expression too long');}
 t.push({k:'end'});let i=0,depth=0;const peek=()=>t[i].k,take=k=>{if(peek()!==k)throw Error('Incomplete expression');return t[i++];};
 function relation(){let a=expr();while(['=','≡','<','>','<=','>='].includes(peek()))a={k:take(peek()).k,a,b:expr()};return a;}
 function expr(){let a=term();while(['+','-'].includes(peek()))a={k:take(peek()).k,a,b:term()};return a;}
 function term(){let a=unary();while(true){let k=peek();if(k==='*'||k==='/'){take(k);a={k,a,b:unary(),explicit:true};}else if(['n','v','sqrt','('].includes(k)){if(a.k==='n'&&k==='n')throw Error('Separate numbers');a={k:'*',a,b:unary(),explicit:false};}else return a;}}
 function unary(){if(++depth>60)throw Error('Too many operations');let a;if(peek()==='-'||peek()==='+'){let op=take(peek()).k;a={k:op==='-'?'neg':'pos',a:unary()};}else a=power();depth--;return a;}
 function power(){let a=atom();if(peek()==='^'){take('^');a={k:'^',a,b:unary()};}return a;}
 function atom(){let k=peek();if(k==='n'||k==='v')return take(k);if(k==='('){take('(');let a=expr();take(')');return {k:'group',a};}if(k==='sqrt'){take('sqrt');return {k:'sqrt',a:atom()};}throw Error('Incomplete expression');}
 const a=relation();take('end');return a;
}
const row=(...p)=>'<mrow>'+p.join('')+'</mrow>',op=s=>'<mo>'+escape(s)+'</mo>',unGroup=a=>a.k==='group'?a.a:a;
function render(a){
 switch(a.k){
 case 'n':return '<mn>'+escape(a.v)+'</mn>';
 case 'v':return '<mi>'+escape(a.v==='pi'?'π':a.v)+'</mi>';
 case 'group':return row(op('('),render(a.a),op(')'));
 case 'sqrt':return '<msqrt>'+render(unGroup(a.a))+'</msqrt>';
 case 'neg':case 'pos':return row(op(a.k==='neg'?'−':'+'),render(a.a));
 case '/':return '<mfrac>'+render(unGroup(a.a))+render(unGroup(a.b))+'</mfrac>';
 case '^':return '<msup>'+render(a.a)+render(unGroup(a.b))+'</msup>';
 case '*':return row(render(a.a),op(a.explicit?'×':'\u2062'),render(a.b));
 default:return row(render(a.a),op({'-':'−','<=':'≤','>=':'≥'}[a.k]||a.k),render(a.b));
 }
}
function math(raw){const s=String(raw);return '<math xmlns="http://www.w3.org/1998/Math/MathML" class="nj-algebra-math" aria-label="'+escape(s)+'">'+render(parse(s))+'</math>';}
function staticMath(raw){
 const value=String(raw),encoded=encodeURIComponent(value).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());
 return '<math class=nj-algebra-math data-nj-expression='+encoded+'>'+render(parse(value))+'</math>';
}
// In Jekyll, display fields may be inserted as HTML or escaped as text,
// and skill.js uses textContent for diagnostic feedback. Repair the latter
// by decoding only our expression attribute and re-rendering the parsed AST.
// Never insert the original HTML as executable markup.
const displayToken=/<math\s+class=(?:"nj-algebra-math"|'nj-algebra-math'|nj-algebra-math)\s+data-nj-expression=(?:"([A-Za-z0-9%._~+-]+)"|'([A-Za-z0-9%._~+-]+)'|([A-Za-z0-9%._~+-]+))\s*>[\s\S]*?<\/math>|⟦([^⟦⟧]+)⟧|([0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*[\u{1D434}-\u{1D467}ℎ⁄⁰¹²³⁴⁵⁶⁷⁸⁹][0-9.\u{1D434}-\u{1D467}ℎ()+−=×⁄⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]*(?<!\.))/gu;
function formatText(value){
 const s=String(value);let last=0,out='';
 for(const m of s.matchAll(displayToken)){
  out+=escape(s.slice(last,m.index));let raw=m[4]??(m[5]===undefined?undefined:deitalic(m[5]));
  try{if(raw===undefined)raw=decodeURIComponent(m[1]??m[2]??m[3]);out+=math(raw);}
  catch{out+=escape(m[5]??raw??m[0]);}
  last=m.index+m[0].length;
 }
 return out+escape(s.slice(last));
}
const api={parse,math,staticMath,formatText,normalize};
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
if((window.NJAlgebraInput?.pageDisplayRevision||0)>=2)return;
const existing=window.NJAlgebraInput;
api.pageDisplayRevision=2;window.NJAlgebraInput=api;
const installed=new WeakMap();
function attach(input,spec,control){
 if(installed.has(input))return;
 const preview=document.createElement('div');preview.className='nj-algebra-preview';preview.hidden=true;preview.setAttribute('aria-label','Notation preview');
 const update=()=>{const value=input.value.trim();if(!value){preview.hidden=true;preview.replaceChildren();return;}preview.hidden=false;try{const mixed=spec.answer_type==='fraction'&&normalize(value).match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/);preview.innerHTML='<span class="nj-preview-label">As written</span>'+(mixed?math(mixed[1])+' '+math(mixed[2]+'/'+mixed[3]):math(value));preview.dataset.valid='true';}catch{preview.textContent='Keep typing to complete the notation.';preview.dataset.valid='false';}};
 const buttons=control.querySelector('.math-keys');if(buttons){
  const vars=spec.answer_type==='fraction'?[]:Array.isArray(spec.variables)?spec.variables.filter(v=>/^[a-zA-Z]$/.test(v)):['x','y'];
  const existing=Array.from(buttons.querySelectorAll('.math-key'));for(const b of existing)if(['x','y','='].includes(b.textContent)&&(b.textContent!=='='||spec.answer_type==='algebra'))b.remove();
  for(const token of [...new Set((spec.answer_type==='fraction'?['.','/','−']:[...vars,'+','÷']))].reverse()){
   if(Array.from(buttons.querySelectorAll('.math-key')).some(b=>b.textContent===token))continue;
   const b=document.createElement('button');b.type='button';b.className='math-key';b.textContent=token;b.setAttribute('aria-label','Insert '+token);
   b.addEventListener('click',()=>{input.setRangeText(token,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));});buttons.prepend(b);
  }
  buttons.after(preview);
 }else control.append(preview);
 installed.set(input,update);input.addEventListener('input',update);update();
}
function scan(fractionOnly=false){
 for(const card of document.querySelectorAll('.question[data-spec]')){
  let spec;try{spec=JSON.parse(card.dataset.spec);}catch{continue;}
  const forms=spec.answer_type==='multi_part'?(spec.parts||[]).map((p,i)=>[p,card.querySelectorAll('.multi-row')[i]]):[[spec,card]];
  for(const [p,root] of forms){if(!root||!(fractionOnly?['fraction']:['algebra','equation','inequality','fraction']).includes(p.answer_type))continue;const input=root.querySelector('.answer-control input[type=text]');if(input)attach(input,p,input.closest('.answer-control'));}
 }
 if(!fractionOnly)for(const node of document.querySelectorAll('[data-nj-algebra-preview]')){const input=node.querySelector('input[type=text]');if(input)attach(input,{answer_type:'algebra',variables:(node.dataset.variables||'xy').split('')},node);}
}
const skip='script,style,math,textarea,input,pre,code,select,option,noscript,svg,[contenteditable]';
function upgrade(root){
 if(!root||!document.createTreeWalker)return;
 function convert(t){
  if(t.parentElement?.closest(skip))return;
  const value=t.nodeValue||'';
  if(![...value.matchAll(displayToken)].length)return;
  const wrapper=document.createElement('span');
  wrapper.innerHTML=formatText(value);
  t.replaceWith(...wrapper.childNodes);
 }
 if(root.nodeType===3){convert(root);return;}
 if(root.nodeType===1&&root.closest(skip))return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(tw.nextNode())nodes.push(tw.currentNode);
 for(const t of nodes)convert(t);
}
const delegate=existing&&typeof existing.scan==='function'&&typeof existing.refresh==='function';
function scanAll(){if(delegate){existing.scan();scan(true);}else scan();}
function setup(){
 if(!document.getElementById('nj-algebra-input-styles')){
  const css=document.createElement('style');css.id='nj-algebra-input-styles';css.textContent='.nj-algebra-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",math;font-size:1.13em;vertical-align:middle;line-height:1.22}.nj-algebra-preview{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#f5f9fb;border:1px solid #c9dce4;border-radius:7px;color:#23445e;padding:8px;min-height:34px;overflow:auto;margin-top:5px}.nj-algebra-preview[hidden]{display:none!important}.nj-preview-label{font-size:.75rem;color:#526877;font-weight:650}.nj-algebra-preview math{font-size:1.35em}.nj-algebra-preview[data-valid=false]{color:#795617;font-size:.82rem}';document.head.append(css);
 }
 scanAll();upgrade(document.body);
 if(typeof MutationObserver==='function'){
  const ob=new MutationObserver(records=>{let need=false;for(const r of records){
   if(r.type==='characterData'){upgrade(r.target);continue;}
   for(const node of r.addedNodes){upgrade(node);if(node.nodeType===1&&(node.matches?.('.answer-control,.question,[data-nj-algebra-preview]')||node.querySelector?.('.answer-control,[data-nj-algebra-preview]')))need=true;}
  }if(need)scanAll();});ob.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
 document.addEventListener('click',e=>{if(e.target.closest?.('#reset,[data-algebra-clear]'))queueMicrotask(()=>{for(const input of document.querySelectorAll('input[type=text]'))api.refresh(input);});});
}
api.scan=scanAll;api.refresh=input=>{const own=installed.get(input);if(own)own();else if(delegate)existing.refresh(input);};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>

<script>
(function(){
'use strict';
const T=(c,v='')=>({c,v});
const presets=[
 {name:'x + 4',k:T(1,'x'),terms:[T(1,'x'),T(4)]},
 {name:'2x + 3',k:T(3,'x'),terms:[T(2,'x'),T(3)]},
 {name:'x − 5',k:T(2,'x'),terms:[T(1,'x'),T(-5)]},
 {name:'3x − 2y',k:T(3,'y'),terms:[T(3,'x'),T(-2,'y')]},
 {name:'−2x + 5',k:T(4,'x'),terms:[T(-2,'x'),T(5)]},
 {name:'2x + 3y',k:T(2,'x'),terms:[T(2,'x'),T(3,'y')]},
 {name:'2x − y + 4',k:T(3,'x'),terms:[T(2,'x'),T(-1,'y'),T(4)]},
 {name:'2x² − 3x + 1',k:T(2,'x^2'),terms:[T(2,'x^2'),T(-3,'x'),T(1)]}
];
function term(t){const abs=Math.abs(t.c);return (t.c<0?'-':'')+(t.v?(abs===1?'':abs)+t.v:String(abs));}
function expression(terms){return terms.map((t,i)=>(i&&t.c>0?'+':'')+term(t)).join('');}
function factors(v){const r={};for(const m of v.matchAll(/([a-z])(?:\^(\d+))?/g))r[m[1]]=(r[m[1]]||0)+Number(m[2]||1);return r;}
function mul(k,t){const vars=factors(k.v+t.v),v=Object.keys(vars).sort().map(x=>x+(vars[x]===1?'':'^'+vars[x])).join('');return T(k.c*t.c,v);}
function plan(k,terms){
 const multiplier=term(k),source=multiplier+'('+expression(terms)+')';
 const products=terms.map(t=>{const out=mul(k,t);return {input:term(t),calculation:multiplier+'*'+(t.c<0?'('+term(t)+')':term(t)),product:term(out),out};});
 return {k:multiplier,source,products,answer:expression(products.map(t=>t.out))};
}
const rawBanks={
basic:[[[1,'x'],[1,'x'],[3]],[[1,'a'],[2,'a'],[5]],[[1,'b'],[1,'b'],[-2]],[[1,'p'],[3,'p'],[-6]],[[1,'q'],[4,'q'],[3]],[[1,'r'],[2,'r'],[-1]],[[1,'m'],[5,'m'],[4]],[[1,'n'],[-1,'n'],[7]],[[1,'y'],[6,'y'],[-5]],[[1,'t'],[3],[-2,'t']],[[1,'s'],[2,'s'],[4]],[[1,'w'],[-4,'w'],[-3]]],
signed:[[[2,'x'],[3,'x'],[7]],[[3,'a'],[2,'a'],[-4]],[[4,'b'],[-1,'b'],[6]],[[5,'p'],[3,'p'],[-2]],[[6,'q'],[-2,'q'],[5]],[[7,'r'],[2,'r'],[-3]],[[8,'m'],[1,'m'],[-5]],[[3,'n'],[-4,'n'],[-2]],[[4,'y'],[5],[-2,'y']],[[9,'t'],[3,'t'],[-1]],[[2,'s'],[-6,'s'],[7]],[[5,'w'],[-1,'w'],[-4]]],
multi:[[[2,'x'],[1,'x'],[3,'y']],[[3,'b'],[2,'a'],[-1,'b']],[[4,'p'],[3,'p'],[2,'q'],[5]],[[5,'m'],[2,'m'],[-3,'n'],[1]],[[6,'r'],[1,'r'],[1,'s'],[-4]],[[7,'u'],[-2,'u'],[3,'v'],[2]],[[8,'a'],[2,'a'],[-1,'c'],[-1]],[[3,'r'],[1,'p'],[2,'q'],[-3,'r']],[[4,'x'],[-3,'y'],[-2,'x'],[4]],[[9,'n'],[2,'m'],[3,'n']],[[2,'c'],[5],[-4,'b'],[3,'c']],[[5,'a'],[1,'a'],[-1,'b'],[-1,'c']]],
powers:[[[2,'x^2'],[3,'x'],[4]],[[3,'a'],[2,'a^2'],[-1,'a']],[[4,'b^2'],[1,'b^2'],[-3]],[[5,'p'],[-2,'p^2'],[1,'p'],[2]],[[6,'q^2'],[3,'q^2'],[-2,'q'],[1]],[[7,'r'],[1,'r^3'],[-1,'r^2']],[[8,'m^2'],[2,'m^2'],[-3,'n']],[[3,'x^2'],[4,'x^3'],[-2,'x'],[-1]],[[4,'y^2'],[-1,'x^2'],[2,'y'],[-6]],[[9,'t^2'],[2,'t^2'],[5]],[[10,'s^2'],[-3,'s^2'],[4,'u'],[-2]],[[12,'w'],[1,'w^3'],[-2,'w^2'],[3]]]
};
function questions(mode='all'){
 return Object.entries(rawBanks).flatMap(([g,rows])=>rows.map(([raw,...ts],i)=>{const k=T(...raw),terms=ts.map(([c,v=''])=>T(c,v)),p=plan(k,terms),variables=[...new Set([k,...terms].flatMap(t=>t.v.match(/[a-z]/g)||[]))].sort();return {id:g+i,group:g,terms,k,source:p.source,answer:p.answer,spec:{answer_type:'algebra',answer:p.answer,variables,required_form:'expanded_and_collected'},why:p.products.map(t=>'⟦'+t.calculation+'='+t.product+'⟧').join('; ')+'. So ⟦'+p.source+'='+p.answer+'⟧.'};})).filter(q=>mode==='all'||q.group===mode);
}
// Correct the shared engine's leading-negative-coefficient form check only
// for genuinely expanded, collected monomials with exact equivalence.
function conventional(value,engine){
 const s=engine.normalize(String(value)).replace(/\^\(\s*(\d+)\s*\)/g,'^$1');
 const re=/([+-]?)\s*(?:(\d+(?:\.\d+)?)\s*(?:\*\s*)?((?:[a-zA-Z](?:\s*\^\s*\d+)?)(?:\s*\*?\s*[a-zA-Z](?:\s*\^\s*\d+)?)*)|((?:[a-zA-Z](?:\s*\^\s*\d+)?)(?:\s*\*?\s*[a-zA-Z](?:\s*\^\s*\d+)?)*)|(\d+(?:\.\d+)?))\s*/gy;
 const seen=new Set();let at=0;
 while(at<s.length){
  re.lastIndex=at;const m=re.exec(s);if(!m||(at>0&&!m[1]))return false;
  const fs=[...(m[3]||m[4]||'').matchAll(/([a-zA-Z])(?:\s*\^\s*(\d+))?/g)];
  if(new Set(fs.map(x=>x[1])).size!==fs.length||fs.some(f=>Number(f[2]||1)<1))return false;
  const key=fs.map(f=>f[1]+'^'+Number(f[2]||1)).sort().join('')||'constant';
  if(seen.has(key)||Number(m[2]??m[5]??1)===0)return false;seen.add(key);at=re.lastIndex;
 }
 return seen.size>0;
}
function mark(value,spec,engine){
 if(spec?.answer_type==='multi_part'&&spec.parts?.some(p=>p.required_form==='expanded_and_collected')){
  if(!Array.isArray(value))return {status:'invalid',message:'Complete the answer fields.'};
  const parts=spec.parts.map((p,i)=>mark(value[i],p,engine)),good=parts.filter(p=>p.status==='correct').length;
  return {status:good===parts.length?'correct':good?'partial':'incorrect',message:good===parts.length?'Correct — all parts!':good+' of '+parts.length+' parts correct.',parts};
 }
 if(typeof value==='string')value=value.replace(/[\u{1D434}-\u{1D467}ℎ]/gu,c=>c.normalize('NFKC'));
 const r=engine.check(value,spec);
 if(spec?.answer_type==='algebra'&&spec.required_form==='expanded_and_collected'&&r.status==='form'&&conventional(value,engine)&&engine.check(value,{...spec,required_form:undefined}).status==='correct')return {status:'correct',message:'Correct!'};
 return r;
}
function grade(q,value,engine){
 if(!String(value??'').trim())return {state:'empty',message:'Enter your expanded expression first.'};
 if(!engine)return {state:'empty',message:'Answer checking did not load. Reveal the answer instead.'};
 const r=mark(value,q.spec,engine);
 return {state:r.status==='correct'?'correct':'retry',message:r.status==='correct'?'Correct! '+q.why:r.status==='form'?r.message:'Not quite. Multiply the whole algebraic multiplier by every signed term. Multiply coefficients, add exponents for repeated variables and retain different letters.'};
}
function shuffle(x){x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
if(typeof module==='object'&&module.exports)module.exports={presets,plan,questions,grade,mark,expression};
if(typeof document==='undefined')return;
const by=id=>document.getElementById('evb-'+id),math=s=>window.NJAlgebraInput.math(String(s)),fmt=s=>window.NJAlgebraInput.formatText(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function setup(){
 const preset=by('preset');if(!preset)return;
 if(window.NJAnswers&&!window.NJAnswers.variableExpansionForm){const base=window.NJAnswers;window.NJAnswers=Object.freeze({...base,variableExpansionForm:true,check:(v,s)=>mark(v,s,base)});}
 if(!window.NJAlgebraInput){by('model-status').textContent='Reload to use the notation renderer.';return;}
 const coeff=by('coeff'),letter=by('letter'),power=by('power'),model=by('model'),forward=by('forward'),back=by('back');let stage=0,selected=presets[0],p;
 function cell(tag,cls,expr,scope){const n=el(tag,cls);if(scope)n.setAttribute('scope',scope);n.innerHTML=math(expr);return n;}
 function draw(){
  p=plan(T(+coeff.value,letter.value+(+power.value===1?'':'^'+power.value)),selected.terms);
  const count=p.products.length;stage=Math.max(0,Math.min(stage,count));by('expression').innerHTML=math(p.source);
  const table=el('table','evb-dgrid'),thead=el('thead'),row=el('tr'),tbody=el('tbody'),row2=el('tr');table.setAttribute('aria-label','Distributive multiplication grid');const cross=el('th','','×');cross.setAttribute('scope','col');row.append(cross);row2.append(cell('th','',p.k,'row'));
  p.products.forEach((prod,i)=>{const active=stage===i+1,done=stage>i;row.append(cell('th',active?'current':'',prod.input,'col'));const td=el('td',active?'current':done?'done':'pending');if(done){const detail=el('div','evb-grid-detail'),product=el('div','evb-grid-product');detail.innerHTML=math(prod.calculation);product.innerHTML=math(prod.product);td.append(detail,product);}else{td.textContent='?';td.setAttribute('aria-label','Product not yet revealed');}row2.append(td);});
  thead.append(row);tbody.append(row2);table.append(thead,tbody);model.replaceChildren(table);
  const done=stage===count;by('result').hidden=!done;by('result-expression').innerHTML=done?math(p.source+'='+p.answer):'';
  by('model-status').textContent=stage===0?'Ready: identify the '+count+' signed terms.':done?'All '+count+' terms multiplied. Write the sum of the products.':'Term '+stage+' of '+count+' multiplied. ';
  back.disabled=stage===0;forward.disabled=done;forward.textContent=done?'Expansion complete':'Multiply next term';
 }
 function reset(){selected=presets[+preset.value];coeff.value=String(selected.k.c);letter.value=selected.k.v[0];power.value=String(factors(selected.k.v)[letter.value]);stage=0;draw();}
 preset.addEventListener('change',reset);for(const control of [coeff,letter,power])control.addEventListener('change',()=>{stage=0;draw();});forward.addEventListener('click',()=>{stage++;draw();});back.addEventListener('click',()=>{stage--;draw();});by('model-reset').addEventListener('click',reset);reset();
 const mode=by('mode'),input=by('answer'),check=by('check'),reveal=by('reveal'),next=by('next'),status=by('feedback');let pool,i,q,attempted,finished,score,n;
 function updatePreview(){const node=by('preview'),v=input.value.trim();if(!v){node.hidden=true;node.replaceChildren();return;}node.hidden=false;try{node.innerHTML=math(v);}catch{node.textContent='Finish entering the expression.';}}
 function say(text,state=''){status.innerHTML=fmt(text);status.dataset.state=state;}
 function stats(){by('round').textContent='Question '+(i+1)+' of '+pool.length;by('score').textContent='First answers correct: '+score+' / '+n;}
 function freeze(on){input.disabled=check.disabled=reveal.disabled=on;for(const b of by('keys').querySelectorAll('button'))b.disabled=on;}
 function insert(v){input.setRangeText(v,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();}
 function item(){q=pool[i];by('question').innerHTML=math(q.source);const vars=by('variables');vars.replaceChildren();for(const v of q.spec.variables){const b=el('button','',v);b.type='button';b.dataset.insert=v;b.setAttribute('aria-label','Insert '+v);vars.append(b);}input.value='';updatePreview();attempted=finished=false;next.disabled=true;freeze(false);say('');stats();}
 function start(){pool=shuffle(questions(mode.value));i=0;score=n=0;item();}
 function record(correct){if(!attempted){n++;score+=correct?1:0;attempted=true;}next.disabled=false;stats();}
 by('answer-form').addEventListener('submit',e=>{e.preventDefault();if(finished)return;const r=grade(q,input.value,window.NJAnswers);say(r.message,r.state);if(r.state==='empty')return;record(r.state==='correct');if(r.state==='correct'){finished=true;freeze(true);}});
 input.addEventListener('input',()=>{updatePreview();if(!finished)say('');});by('keys').addEventListener('click',e=>{const b=e.target.closest('[data-insert]');if(b&&!b.disabled)insert(b.dataset.insert);});
 reveal.addEventListener('click',()=>{if(finished)return;record(false);input.value=q.answer;updatePreview();say(q.why);finished=true;freeze(true);});
 next.addEventListener('click',()=>{if(next.disabled)return;if(i===pool.length-1){const prev=q.id;pool=shuffle(questions(mode.value));if(pool[0].id===prev)[pool[0],pool[1]]=[pool[1],pool[0]];i=0;}else i++;item();});
 mode.addEventListener('change',start);by('reset').addEventListener('click',start);start();window.NJAlgebraInput.scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
