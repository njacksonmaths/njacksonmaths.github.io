---
layout: skill
title: Representing Recurring Decimals
skill_id: skill-number--fractions-and-decimals--recurring-decimals--representing-recurring-decimals
objective: Use dot notation to write and interpret recurring decimals, identifying the non-repeating prefix and the shortest repeating block.
hero:
  left: 0.272727…
  right: 0.2̇7̇
  caption: Two dots mark the repeating block.
video_id: ''
video_title: Representing recurring decimals with dots
video_plan:
- Recall that a recurring decimal contains a repeating digit or block, for example 0.777… = 0.7̇.
- 'Explain the convention: one dot above a single recurring digit; two dots above the first and last digits of a longer repeating block, for example 0.3̇6̇.'
- Model mixed recurring decimals, including 0.16̇ and 0.042̇7̇. Separate the non-repeating digits from the repeating block.
- Expand dotted notation to show several complete repetitions of the block. Keep any zeros inside the block and preserve the whole-number part.
- Compare equivalent longer dot notations with the shortest possible notation. Ask pupils to identify the earliest repeating block and its shortest length.
examples:
- heading: A single repeating digit
  prompt: Write 0.777777… in recurring decimal notation.
  steps:
  - The 7 repeats forever, starting at the first decimal place.
  - Write the digit 7 once.
  - Put one dot above the 7.
  answer: 0.7̇
  note: One dot means one digit repeats.
- heading: A repeating block of two digits
  prompt: Write 0.363636… in recurring decimal notation.
  steps:
  - The shortest repeating block is 36.
  - Write the block 36 once.
  - Put a dot above 3 and another dot above 6.
  answer: 0.3̇6̇
  note: Two dots mark the complete block between them, including the dotted digits.
- heading: Non-repeating digits first
  prompt: Write 0.166666… in recurring decimal notation.
  steps:
  - The 1 after the decimal point is written once.
  - Only the 6 repeats, so the repeating block is a single digit.
  - Put one dot above the 6, leaving the 1 undotted.
  answer: 0.16̇
  note: The dot is only above the recurring digit, not the preceding digits.
- heading: Expand a mixed recurring decimal
  prompt: Write the first eight decimal digits of 0.042̇7̇.
  steps:
  - The non-repeating digits are 04.
  - The whole block 27 repeats because the dots are above 2 and 7.
  - Write 04 once, followed by three copies of 27.
  answer: 0.04272727…
  note: Zeros before or within the repeating block must not be removed.
diagnostic:
- prompt: Which notation represents 0.555555… in the shortest way?
  options:
  - text: 0.5̇
    correct: true
    feedback: Correct. The single 5 repeats forever.
  - text: 0.55̇
    correct: false
    feedback: This is the same value, but the first 5 is unnecessary.
  - text: 0.5̇5̇
    correct: false
    feedback: This is the same value, but use the shortest repeating block of one digit.
  - text: '0.5'
    correct: false
    feedback: This is terminating and is not equal to the recurring decimal.
- prompt: Which block repeats in 2.4̇07̇?
  options:
  - text: '4'
    correct: false
    feedback: The dots mark the complete block, including any digits in between.
  - text: '47'
    correct: false
    feedback: Do not omit the zero inside the block.
  - text: '407'
    correct: true
    feedback: Correct. The dots mark the entire block from 4 through 7.
  - text: '07'
    correct: false
    feedback: The block begins at the first dotted digit, 4.
- prompt: Which is the shortest notation for 0.122222…?
  options:
  - text: 0.1̇2̇
    correct: false
    feedback: This would give 0.121212….
  - text: 0.12̇
    correct: true
    feedback: Correct. The 1 occurs once and 2 repeats.
  - text: 0.122̇
    correct: false
    feedback: This is equivalent but longer than necessary.
  - text: '0.12'
    correct: false
    feedback: This is a terminating decimal.
practice:
- heading: Write recurring decimals using dots
  items:
  - prompt: Write 0.88888… using the shortest dot notation.
    answer_type: choice
    choices:
    - 0.88̇
    - 0.8̇
    - 0.8̇8̇
    - 0.3̇8̇
    answer: 0.8̇
    solution: The repeating block begins immediately after the decimal point. The shortest repeating block is 8. Use one dot above 8. The answer is 0.8̇.
  - prompt: Write 0.252525… using the shortest dot notation.
    answer_type: choice
    choices:
    - 0.25̇
    - 0.2̇525̇
    - 0.2̇5̇
    - 0.252̇5̇
    answer: 0.2̇5̇
    solution: The repeating block begins immediately after the decimal point. The shortest repeating block is 25. Place dots above its first digit 2 and last digit 5. The answer is 0.2̇5̇.
  - prompt: Write 0.407407407… using the shortest dot notation.
    answer_type: choice
    choices:
    - 0.4̇07̇
    - 0.40̇7̇
    - 0.407̇
    - 0.4̇7̇
    answer: 0.4̇07̇
    solution: The repeating block begins immediately after the decimal point. The shortest repeating block is 407. Place dots above its first digit 4 and last digit 7. The answer is 0.4̇07̇.
  - prompt: Write 3.090909… using the shortest dot notation.
    answer_type: choice
    choices:
    - 3.09̇
    - 3.9̇
    - 3.0̇909̇
    - 3.0̇9̇
    answer: 3.0̇9̇
    solution: The repeating block begins immediately after the decimal point. The shortest repeating block is 09. Place dots above its first digit 0 and last digit 9. The answer is 3.0̇9̇.
- heading: Read and expand dot notation
  items:
  - prompt: Which expansion is represented by 0.1̇3̇?
    answer_type: choice
    choices:
    - 0.133333…
    - 0.1313133…
    - 0.131313…
    - 0.131111…
    answer: 0.131313…
    solution: 'Start immediately after the decimal point and repeat the entire block 13: 0.131313….'
  - prompt: Which expansion is represented by 0.34̇?
    answer_type: choice
    choices:
    - 0.344444…
    - 0.343434…
    - 0.334444…
    - 0.344343…
    answer: 0.344444…
    solution: 'Write 3 once, then repeat the entire block 4: 0.344444….'
  - prompt: Which expansion is represented by 2.051̇2̇?
    answer_type: choice
    choices:
    - 2.051051…
    - 2.05121212…
    - 2.050512…
    - 2.051222…
    answer: 2.05121212…
    solution: 'Write 05 once, then repeat the entire block 12: 2.05121212….'
  - prompt: Which expansion is represented by 1.3̇06̇?
    answer_type: choice
    choices:
    - 1.303030…
    - 1.366666…
    - 1.306060…
    - 1.306306306…
    answer: 1.306306306…
    solution: 'Start immediately after the decimal point and repeat the entire block 306: 1.306306306….'
- heading: Mixed recurring decimals and shortest notation
  items:
  - prompt: Write 0.0277777… using the shortest dot notation.
    answer_type: choice
    choices:
    - 0.02̇7̇
    - 0.027̇
    - 0.0̇27̇
    - 0.0277̇
    answer: 0.027̇
    solution: The non-repeating digits are 02. The shortest repeating block is 7. Use one dot above 7. The answer is 0.027̇.
  - prompt: Write 1.4206206206… using the shortest dot notation.
    answer_type: choice
    choices:
    - 1.420̇6̇
    - 1.4̇206̇
    - 1.42̇06̇
    - 1.4206̇
    answer: 1.42̇06̇
    solution: The non-repeating digits are 4. The shortest repeating block is 206. Place dots above its first digit 2 and last digit 6. The answer is 1.42̇06̇.
  - prompt: Write 0.101101101… using the shortest dot notation.
    answer_type: choice
    choices:
    - 0.1̇01̇
    - 0.10̇1̇
    - 0.1̇0̇
    - 0.101̇
    answer: 0.1̇01̇
    solution: The repeating block begins immediately after the decimal point. The shortest repeating block is 101. Place dots above its first digit 1 and last digit 1. The answer is 0.1̇01̇.
  - prompt: Which is the shortest notation equivalent to 0.121̇2̇?
    answer_type: choice
    choices:
    - 0.1̇2̇
    - 0.12̇
    - 0.1̇212̇
    - '0.1212'
    answer: 0.1̇2̇
    solution: The original gives 0.121212… from the very first decimal digit. The repeating block is 12, so the shortest notation is 0.1̇2̇.
challenge:
  prompt: 'Four pupils represent 0.037373737… using these notations: A = 0.03̇7̇, B = 0.0373̇7̇, C = 0.037̇3̇, D = 0.037̇. Which pupils have written the exact original decimal, and whose notation is shortest?'
  answer_type: choice
  choices:
  - A only; A is shortest.
  - A and B only; A is shortest.
  - A, B and C; A is shortest.
  - All four; D is shortest.
  answer: A, B and C; A is shortest.
  solution: A writes 0.03̇7̇, meaning 0.0373737…. B writes 0.0373̇7̇, meaning 0.0373737…. C writes 0.037̇3̇, meaning 0.0373737…. All three are exact representations. D writes 0.037̇, meaning 0.0377777… which is different. A has the shortest notation because its repeating block 37 starts immediately after the first 0.
related:
- kind: Prerequisite
  title: Recognising Terminating and Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--recognising-terminating-and-recurring-decimals
  description: Distinguish finite decimal expansions from recurring ones.
- kind: Next skill
  title: Converting Fractions to Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-fractions-to-recurring-decimals
  description: Use division to find and write recurring decimal expansions.
- kind: Related skill
  title: Converting Pure Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-pure-recurring-decimals-to-fractions
  description: Convert decimals with a repeating block that begins immediately after the decimal point.
- kind: Related skill
  title: Converting Mixed Recurring Decimals to Fractions
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-mixed-recurring-decimals-to-fractions
  description: Convert decimals that have non-repeating digits before the repeating block.
---
<style>
.mx-fraction{display:inline-grid!important;grid-template-rows:auto auto;align-items:center;vertical-align:middle;text-align:center;line-height:1.05!important;font-variant-numeric:tabular-nums;min-width:1.12em;margin:0 .09em;white-space:nowrap;font-weight:inherit}
.mx-fraction>.mx-top{display:block;border-bottom:1.5px solid currentColor;padding:0 .15em .11em;line-height:1.1!important}
.mx-fraction>.mx-bottom{display:block;padding:.11em .15em 0;line-height:1.1!important}
.mx-mixed{display:inline-flex!important;align-items:center;vertical-align:middle;gap:.12em;white-space:nowrap;font-variant-numeric:tabular-nums}
.mx-mixed>.mx-whole{display:inline!important;font-size:1.12em;line-height:1.05!important}
.mx-mixed .mx-fraction{font-size:.88em;margin:0}
.hero-equivalence .mx-mixed{justify-content:center}.hero-equivalence .mx-fraction{margin:0 .1em}
.mx-model{margin:1rem 0;padding:1rem;border:1px solid #d9e4e8;border-radius:12px;background:#f7fafb}
.mx-note{color:#526877;font-size:.9rem;margin:.45rem 0 0}
.mx-equation{font-weight:750;font-size:1.25rem;color:#075d55;margin:.8rem 0;text-align:center;line-height:1.6}

.rp-compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:12px;margin:12px 0}
.rp-example{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.rp-example h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rp-number{font-weight:750;font-size:clamp(1.12rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.8;overflow-wrap:anywhere}
.rp-seq{display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:8px 0;font-size:1.12rem;font-weight:700}
.rp-block{display:inline-block;min-width:1.4em;padding:4px 6px;text-align:center;background:#e8eff3;color:#23445e;border-radius:5px;font-variant-numeric:tabular-nums;line-height:1.5}
.rp-block.recurring{background:#cfeee7;color:#075d55;border:1px solid #8bcac0}
.rp-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.rp-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.rp-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 200px;color:#23445e}
.rp-field select{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%}
.rp-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rp-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rp-panel{border:1px solid #d9e4e8;background:white;border-radius:10px;padding:14px;margin-top:10px}
.rp-panel h4{margin:0 0 7px;color:#23445e;font-size:1rem}
.rp-small{font-size:.88rem;color:#526877}
.rp-source{font-size:clamp(1.1rem,3vw,1.6rem);font-weight:750;color:#23445e;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;margin:8px 0}
.rp-tiles{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;padding:12px 0}
.rp-whole{font-size:1.45rem;font-weight:750;font-variant-numeric:tabular-nums}
.rp-digit{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:0;background:#f4f8fa;color:#23445e;border:1px solid #a6bdc6;border-radius:7px;min-width:42px;min-height:56px;padding:3px 7px;cursor:pointer;line-height:1}
.rp-digit[aria-pressed=true]{background:#d5efe9;color:#075d55;border:2px solid #08786f;padding:2px 6px}
.rp-marker{display:block;color:#a9bcc7;height:16px;font-size:1rem;line-height:1}
.rp-marker.active{color:#075d55;font-size:1.25rem;font-weight:800}
.rp-digit-value{font-size:1.4rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1.25}
.rp-preview{background:#f3f8f7;border:1px solid #d4e5e1;border-radius:9px;padding:9px 13px;margin:10px 0;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.rp-exact{font-weight:800;font-size:1.5rem;color:#075d55;font-variant-numeric:tabular-nums;line-height:1.8;overflow-wrap:anywhere}
.rp-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.rp-feedback[data-state=correct]{color:#075d55}.rp-feedback[data-state=retry]{color:#a63b25}.rp-feedback[data-state=shorten]{color:#875417}
.rp-help{font-size:.9rem;color:#526877;margin:6px 0}
.rp-result{display:flex;align-items:center;flex-wrap:wrap;gap:12px}
@media(max-width:480px){.rp-explorer{padding:10px}.rp-panel{padding:10px}.rp-btn{font-size:.87rem}.rp-digit{min-width:38px;min-height:52px}}
/* Explicit recurring decimal dots — independent of the font's combining-mark placement. */
.nj-recurring{
 display:inline-block!important;
 white-space:nowrap;
 vertical-align:baseline;
 font-variant-numeric:tabular-nums;
 letter-spacing:normal;
 line-height:inherit!important;
}
.nj-recurring-digit{
 display:inline-block!important;
 position:relative!important;
 vertical-align:baseline;
 line-height:1.05!important;
 padding-top:.24em;
 text-align:center;
 white-space:nowrap;
}
.nj-recurring-digit::before{
 content:"";
 position:absolute;
 left:50%;
 top:.035em;
 width:.135em;
 height:.135em;
 transform:translateX(-50%);
 background:currentColor;
 border-radius:50%;
 pointer-events:none;
}
/* The dot-placement activity buttons use a centred CSS circle too. */
.rp-marker,.frd-marker{
 display:grid!important;
 place-items:center;
 align-self:stretch;
 width:100%;
 height:16px;
 font-size:0!important;
 line-height:1!important;
}
.rp-digit[aria-pressed="true"] .rp-marker::before,
.frd-digit[aria-pressed="true"] .frd-marker::before{
 content:"";
 width:.19rem;
 height:.19rem;
 border-radius:50%;
 background:currentColor;
}
/* Native option elements cannot reliably display centred, custom-styled digits.
   The actual select remains the value source for the shared marking engine. */
.nj-dot-choice-source{display:none!important}
.nj-dot-choice-list{display:grid;gap:7px;margin:5px 0}
.nj-dot-choice{
 display:flex;
 gap:9px;
 align-items:center;
 border:1px solid #c6d7e1;
 border-radius:8px;
 padding:8px 10px;
 background:#fff;
 color:inherit;
 cursor:pointer;
 min-width:0;
}
.nj-dot-choice:hover{background:#f2f8fb}
.nj-dot-choice:has(input:checked){background:#e7f5f2;border-color:#168578}
.nj-dot-choice:focus-within{outline:3px solid #278a83;outline-offset:2px}
.nj-dot-choice input{accent-color:#08786f;width:1rem;height:1rem;flex:0 0 1rem;margin:0}
.nj-dot-choice-text{min-width:0}
.nj-dot-choice-list[aria-invalid="true"]{outline:2px solid #a63b25;outline-offset:3px;border-radius:8px}

</style>

<div class="knowledge-text">
<h3>One dot or two dots?</h3>
<p>Recurring decimals contain a digit or a block of digits that repeats forever. Dot notation communicates the exact value without writing infinitely many digits.</p>
<div class="rp-compare">
 <div class="rp-example"><h4>One repeating digit</h4><p class="rp-number">0.777777… = <span class="nj-recurring" role="math" aria-label="0 point 7 recurring" data-nj-recurring="0.7̇">0.<span class="nj-recurring-digit">7</span></span></p><div class="rp-seq" aria-hidden="true"><span>0.</span><span class="rp-block recurring">7</span><span class="rp-block recurring">7</span><span class="rp-block recurring">7</span><span class="rp-block recurring">7</span><span class="rp-block recurring">7</span><span>…</span></div><p>Write the digit once, then place one dot above it.</p></div>
 <div class="rp-example"><h4>Two or more repeating digits</h4><p class="rp-number">0.363636… = <span class="nj-recurring" role="math" aria-label="0 point 3 6 recurring" data-nj-recurring="0.3̇6̇">0.<span class="nj-recurring-digit">3</span><span class="nj-recurring-digit">6</span></span></p><div class="rp-seq" aria-hidden="true"><span>0.</span><span class="rp-block recurring">36</span><span class="rp-block recurring">36</span><span class="rp-block recurring">36</span><span>…</span></div><p>Write the block once. Place dots above the first and last digits of the block.</p></div>
 <div class="rp-example"><h4>More than two digits in a block</h4><p class="rp-number">0.407407… = <span class="nj-recurring" role="math" aria-label="0 point 4 0 7 recurring" data-nj-recurring="0.4̇07̇">0.<span class="nj-recurring-digit">4</span>0<span class="nj-recurring-digit">7</span></span></p><div class="rp-seq" aria-hidden="true"><span>0.</span><span class="rp-block recurring">407</span><span class="rp-block recurring">407</span><span class="rp-block recurring">407</span><span>…</span></div><p>All digits between and including the dots recur. Keep the zero in the repeating block, even though it is not dotted.</p></div>
</div>
<h3>Some digits may not recur</h3>
<p>The digits before the repeating block are called the non-repeating prefix. Write them once, without dots. A recurring block can start immediately after the decimal point or after some non-repeating digits.</p>
<div class="rp-compare">
 <div class="rp-example"><h4>Pure recurring decimal</h4><p class="rp-number"><span class="nj-recurring" role="math" aria-label="0 point 2 7 recurring" data-nj-recurring="0.2̇7̇">0.<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span> = 0.272727…</p><div class="rp-seq" aria-hidden="true"><span>0.</span><span class="rp-block recurring">27</span><span class="rp-block recurring">27</span><span class="rp-block recurring">27</span><span>…</span></div><p>There are no non-repeating decimal digits.</p></div>
 <div class="rp-example"><h4>Mixed recurring decimal</h4><p class="rp-number"><span class="nj-recurring" role="math" aria-label="0 point 0 4 then 2 7 recurring" data-nj-recurring="0.042̇7̇">0.04<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span> = 0.04272727…</p><div class="rp-seq" aria-hidden="true"><span>0.</span><span class="rp-block">0</span><span class="rp-block">4</span><span class="rp-block recurring">27</span><span class="rp-block recurring">27</span><span class="rp-block recurring">27</span><span>…</span></div><p>Write 04 once. Then repeat the block 27.</p></div>
</div>
<h3>Use the shortest notation</h3>
<div class="mx-model"><p class="rp-number"><span class="nj-recurring" role="math" aria-label="0 point 1 2 1 2 recurring" data-nj-recurring="0.1̇212̇">0.<span class="nj-recurring-digit">1</span>21<span class="nj-recurring-digit">2</span></span> = <span class="nj-recurring" role="math" aria-label="0 point 1 2 then 1 2 recurring" data-nj-recurring="0.121̇2̇">0.12<span class="nj-recurring-digit">1</span><span class="nj-recurring-digit">2</span></span> = <span class="nj-recurring" role="math" aria-label="0 point 1 2 recurring" data-nj-recurring="0.1̇2̇">0.<span class="nj-recurring-digit">1</span><span class="nj-recurring-digit">2</span></span></p><p>All three represent 0.12121212… exactly. The last notation is shortest because the recurring block begins at the first decimal digit and consists of just 12. Avoid writing unnecessary repeated digits.</p></div>
<h3>Build a recurring decimal</h3>
<p>For each example, assume the displayed pattern continues forever. Select how many decimal digits to keep, then select the digit or digits that should have dots above them. Aim for the shortest exact notation.</p>
<div class="rp-explorer" id="rp-explorer">
 <div class="rp-controls"><label class="rp-field" for="rp-round">Choose an example<select id="rp-round"><option value="0">Example 1</option><option value="1">Example 2</option><option value="2">Example 3</option><option value="3">Example 4</option><option value="4">Example 5</option><option value="5">Example 6</option><option value="6">Example 7</option><option value="7">Example 8</option><option value="8">Example 9</option><option value="9">Example 10</option><option value="10">Example 11</option><option value="11">Example 12</option></select></label><button type="button" id="rp-next" class="rp-btn secondary">Next example</button><button type="button" id="rp-reset" class="rp-btn secondary">Reset</button></div>
 <div class="rp-panel"><h4>1. Identify the repeating digits</h4><p id="rp-source" class="rp-source" aria-live="polite"></p><p class="rp-small">Find the first repeated block and which digits, if any, occur only once.</p></div>
 <div class="rp-panel"><h4>2. Choose the shortest representation</h4><div class="rp-controls"><label class="rp-field" for="rp-length">Decimal digits to keep<select id="rp-length"></select></label></div><p class="rp-small">Select a digit to place or remove a dot. Use one dot for one recurring digit, or two dots to mark the ends of a repeating block.</p><div class="rp-tiles" id="rp-tiles" aria-label="Select digits to dot"></div><div class="rp-preview"><span class="rp-small">Your notation</span><span class="rp-exact" id="rp-preview" aria-live="polite"></span></div><div class="rp-controls"><button type="button" class="rp-btn" id="rp-check">Check notation</button><button type="button" class="rp-btn secondary" id="rp-clear">Clear dots</button></div><p id="rp-feedback" class="rp-feedback" role="status"></p></div>
 <div class="rp-panel"><h4>3. Review your answer</h4><div class="rp-controls"><button type="button" class="rp-btn secondary" id="rp-hint">Get a hint</button><button type="button" class="rp-btn secondary" id="rp-reveal">Reveal answer</button></div><p class="rp-help" id="rp-help" aria-live="polite"></p><div class="rp-result" id="rp-result" aria-live="polite"></div></div>
 <noscript><p>The activity requires JavaScript. Use the worked examples and independent practice below.</p></noscript>
</div>
<div class="warning"><strong>Common mistake:</strong> putting dots above every digit of a long recurring block. For 0.123123…, the correct notation is <span class="nj-recurring" role="math" aria-label="0 point 1 2 3 recurring" data-nj-recurring="0.1̇23̇">0.<span class="nj-recurring-digit">1</span>2<span class="nj-recurring-digit">3</span></span>. Only the first and last digits need a dot. Also remember a leading zero inside a repeating block must remain, for example <span class="nj-recurring" role="math" aria-label="0 point 0 9 recurring" data-nj-recurring="0.0̇9̇">0.<span class="nj-recurring-digit">0</span><span class="nj-recurring-digit">9</span></span> = 0.090909….</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall that a terminating decimal ends, whereas a recurring decimal has a non-zero repeating block that continues indefinitely.</p></div>
</div>
<script>
(function(){
'use strict';
const rounds=[
 {whole:0,prefix:'',cycle:'5'},
 {whole:0,prefix:'',cycle:'27'},
 {whole:0,prefix:'',cycle:'314'},
 {whole:0,prefix:'1',cycle:'6'},
 {whole:0,prefix:'04',cycle:'8'},
 {whole:2,prefix:'',cycle:'09'},
 {whole:0,prefix:'',cycle:'1213'},
 {whole:0,prefix:'12',cycle:'03'},
 {whole:1,prefix:'4',cycle:'205'},
 {whole:3,prefix:'',cycle:'070'},
 {whole:0,prefix:'2',cycle:'142857'},
 {whole:12,prefix:'08',cycle:'123'}
];
function expansion(m,length){return (m.prefix+m.cycle.repeat(Math.ceil(length/m.cycle.length)+1)).slice(0,length);}
function dotNotation(whole,digits,dots){
 return whole+'.'+[...digits].map((digit,i)=>digit+(dots.includes(i)?'\u0307':'')).join('');
}
function canonical(m){
 const digits=m.prefix+m.cycle;
 return {digits,dots:m.cycle.length===1?[m.prefix.length]:[m.prefix.length,digits.length-1]};
}
// All decimal expressions are compared as exact rational numbers, not rounded approximations.
function rational(whole,prefix,cycle){
 const a=10n**BigInt(prefix.length),b=10n**BigInt(cycle.length)-1n,d=a*b;
 return {n:BigInt(whole)*d+BigInt(prefix||'0')*b+BigInt(cycle),d};
}
function grade(m,digits,dots){
 if(!/^\d+$/.test(digits)||digits.length>24)return {status:'retry',message:'Keep at least one decimal digit.'};
 if(!Array.isArray(dots)||dots.length===0||dots.length>2||new Set(dots).size!==dots.length||dots.some(i=>!Number.isInteger(i)||i<0||i>=digits.length))return {status:'retry',message:'Place one dot for a single recurring digit or two dots for the first and last digits of the recurring block.'};
 const sorted=[...dots].sort((a,b)=>a-b);
 if(sorted.at(-1)!==digits.length-1)return {status:'retry',message:'The final digit in the compact notation must be dotted. Remove any unnecessary digits after the recurring block.'};
 const start=sorted[0],prefix=digits.slice(0,start),cycle=digits.slice(start);
 const actual=rational(m.whole,prefix,cycle),target=rational(m.whole,m.prefix,m.cycle);
 if(actual.n*target.d!==target.n*actual.d)return {status:'retry',message:'This notation produces a different decimal. Check which digits occur only once and which block repeats.'};
 const expected=canonical(m);
 if(digits!==expected.digits||sorted.length!==expected.dots.length||sorted.some((v,i)=>v!==expected.dots[i]))return {status:'shorten',message:'This represents the same value, but it is longer than necessary. Use the earliest repeating block and its shortest length.'};
 return {status:'correct',message:'Correct! You have used the shortest exact dot notation.'};
}
function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=String(text);return node;}
if(typeof module==='object'&&module.exports)module.exports={rounds,expansion,dotNotation,canonical,rational,grade};
if(typeof document==='undefined')return;
function setup(){
 const by=id=>document.getElementById('rp-'+id);
 const round=by('round'),next=by('next'),reset=by('reset'),source=by('source'),length=by('length'),tiles=by('tiles'),preview=by('preview'),feedback=by('feedback'),check=by('check'),clear=by('clear'),hint=by('hint'),help=by('help'),reveal=by('reveal'),result=by('result');
 if(!round)return;
 let m,keep=1,dots=[];
 function say(message,status=''){feedback.textContent=message;feedback.dataset.state=status;}
 function selectedDigits(){return expansion(m,keep);}
 function renderPreview(){
  preview.textContent=dotNotation(m.whole,selectedDigits(),dots);
  preview.setAttribute('aria-label','Your representation: '+m.whole+' point '+[...selectedDigits()].map((v,i)=>v+(dots.includes(i)?' dotted':'')).join(' '));
 }
 function renderTiles(){
  tiles.replaceChildren(el('span','rp-whole',m.whole+'.'));
  for(const [i,digit] of [...selectedDigits()].entries()){
   const button=el('button','rp-digit');button.type='button';button.dataset.index=String(i);button.setAttribute('aria-pressed',String(dots.includes(i)));
   button.setAttribute('aria-label','Digit '+(i+1)+' after decimal point: '+digit+'. '+(dots.includes(i)?'Remove dot':'Place dot'));
   const marker=el('span',dots.includes(i)?'rp-marker active':'rp-marker',dots.includes(i)?'•':'');marker.setAttribute('aria-hidden','true');
   button.append(marker,el('span','rp-digit-value',digit));
   button.addEventListener('click',()=>{
    if(dots.includes(i))dots=dots.filter(v=>v!==i);
    else if(dots.length<2)dots.push(i);
    else{say('At most two digits should be dotted. Remove a dot before placing another.','retry');return;}
    marker.className=dots.includes(i)?'rp-marker active':'rp-marker';marker.textContent=dots.includes(i)?'•':'';button.setAttribute('aria-pressed',String(dots.includes(i)));
    button.setAttribute('aria-label','Digit '+(i+1)+' after decimal point: '+digit+'. '+(dots.includes(i)?'Remove dot':'Place dot'));
    renderPreview();say('');result.replaceChildren();help.textContent='';
   });
   tiles.append(button);
  }
  renderPreview();
 }
 function load(){
  m=rounds[Number(round.value)]||rounds[0];const max=m.prefix.length+3*m.cycle.length;
  source.textContent=m.whole+'.'+expansion(m,Math.max(9,max))+'…';
  length.replaceChildren();
  // Offer enough digits to allow meaningful equivalent but non-minimal attempts.
  for(let n=1;n<=Math.max(6,max);n++){const o=el('option',null,n+' '+(n===1?'digit':'digits')+' · '+m.whole+'.'+expansion(m,n));o.value=String(n);length.append(o);}
  keep=1;length.value='1';dots=[];help.textContent='';result.replaceChildren();say('');renderTiles();
 }
 length.addEventListener('change',()=>{keep=Number(length.value);dots=dots.filter(i=>i<keep);renderTiles();say('');result.replaceChildren();help.textContent='';});
 clear.addEventListener('click',()=>{dots=[];renderTiles();say('');result.replaceChildren();help.textContent='';});
 check.addEventListener('click',()=>{
  const marked=grade(m,selectedDigits(),dots);say(marked.message,marked.status);
  result.replaceChildren();
  if(marked.status==='correct'){
   const exact=el('span','rp-exact',dotNotation(m.whole,selectedDigits(),dots));
   const explanation=el('p','rp-small',(m.prefix?'Non-repeating digits: '+m.prefix+'. ':'The repeating block starts immediately after the decimal point. ')+'Repeating block: '+m.cycle+'.');
   result.append(exact,explanation);
  }
 });
 hint.addEventListener('click',()=>{help.textContent='Look for the first digit after which a block repeats without interruption. '+(m.prefix?'This example has '+m.prefix.length+' non-repeating digit'+(m.prefix.length===1?'':'s')+' after the decimal point.':'The repeated block starts immediately after the decimal point.')+' The shortest repeating block has '+m.cycle.length+' digit'+(m.cycle.length===1?'':'s')+'.';});
 reveal.addEventListener('click',()=>{
  const c=canonical(m);keep=c.digits.length;length.value=String(keep);dots=[...c.dots];renderTiles();say('Solution revealed. Try another example and attempt it without revealing the answer.','');result.replaceChildren(el('span','rp-exact',dotNotation(m.whole,c.digits,c.dots)),el('p','rp-small','Non-repeating digits: '+(m.prefix||'none')+'. Repeating block: '+m.cycle+'.'));
 });
 round.addEventListener('change',load);next.addEventListener('click',()=>{round.value=String((Number(round.value)+1)%rounds.length);load();});reset.addEventListener('click',load);load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>


<script>
/* Render dot notation as visual marks without altering the original answer strings. */
(function(){
'use strict';
const DOT='\u0307';
const pattern=/[0-9]+\.(?:[0-9]\u0307?)+/g;
const skip='script,style,textarea,select,option,input,noscript,pre,code,math,svg,[contenteditable],.nj-recurring';
const choices=new Map();
let serial=0;
function notationParts(value){
 const [whole,decimal]=String(value).split('.');
 if(!whole||!decimal||!/^(?:[0-9]\u0307?)+$/.test(decimal)||!decimal.includes(DOT))return null;
 const digits=[];for(const ch of decimal){if(ch===DOT){if(!digits.length)return null;digits.at(-1).dotted=true;}else digits.push({value:ch,dotted:false});}
 const indices=digits.map((v,i)=>v.dotted?i:-1).filter(i=>i>=0);
 const first=indices[0],last=indices.at(-1);
 const spoken=whole+' point '+digits.slice(0,first).map(x=>x.value).join(' ')+(first?' then ':'')+digits.slice(first,last+1).map(x=>x.value).join(' ')+' recurring'+(last<digits.length-1?' followed by '+digits.slice(last+1).map(x=>x.value).join(' '):'');
 return {whole,digits,spoken:spoken.replace(/\s+/g,' ').trim()};
}
function splitText(text){
 const chunks=[];let pos=0;
 for(const match of String(text).matchAll(pattern)){if(!match[0].includes(DOT))continue;if(match.index>pos)chunks.push({text:text.slice(pos,match.index)});chunks.push({notation:match[0]});pos=match.index+match[0].length;}
 if(pos<text.length)chunks.push({text:text.slice(pos)});
 return chunks;
}
function makeNotation(value){
 const p=notationParts(value);
 if(!p)return document.createTextNode(value);
 const span=document.createElement('span');span.className='nj-recurring';span.setAttribute('role','math');span.setAttribute('aria-label',p.spoken);span.dataset.njRecurring=value;
 span.append(document.createTextNode(p.whole+'.'));
 for(const digit of p.digits){
  if(!digit.dotted){span.append(document.createTextNode(digit.value));continue;}
  const mark=document.createElement('span');mark.className='nj-recurring-digit';mark.textContent=digit.value;span.append(mark);
 }
 return span;
}
function renderText(node){
 if(!node.nodeValue||!node.nodeValue.includes(DOT)||node.parentElement?.closest(skip))return;
 const chunks=splitText(node.nodeValue);
 if(!chunks.some(v=>v.notation))return;
 const fragment=document.createDocumentFragment();
 for(const piece of chunks)fragment.append(piece.notation?makeNotation(piece.notation):document.createTextNode(piece.text));
 node.replaceWith(fragment);
}
function renderTree(node){
 if(!node)return;
 if(node.nodeType===3){renderText(node);return;}
 if(node.nodeType!==1&&node.nodeType!==11)return;
 if(node.nodeType===1&&node.closest(skip))return;
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 const pending=[];while(walker.nextNode())pending.push(walker.currentNode);
 for(const textNode of pending)renderText(textNode);
}
function syncChoice(select,entry){
 for(const r of entry.radios){r.checked=r.value===select.value;r.disabled=select.disabled;}
 const invalid=select.getAttribute('aria-invalid')==='true';
 if(invalid&&entry.list.getAttribute('aria-invalid')!=='true')entry.list.setAttribute('aria-invalid','true');
 if(!invalid&&entry.list.hasAttribute('aria-invalid'))entry.list.removeAttribute('aria-invalid');
}
function enhanceChoice(select){
 if(choices.has(select)||![...select.options].some(o=>o.textContent.includes(DOT)))return;
 const list=document.createElement('div');list.className='nj-dot-choice-list';list.setAttribute('role','radiogroup');list.setAttribute('aria-label',select.getAttribute('aria-label')||'Choose an answer');
 const name='nj-dot-choice-'+(++serial),radios=[];
 for(const option of select.options){
  if(!option.value)continue;
  const label=document.createElement('label');label.className='nj-dot-choice';
  const radio=document.createElement('input');radio.type='radio';radio.name=name;radio.value=option.value;radio.disabled=select.disabled||option.disabled;
  const text=document.createElement('span');text.className='nj-dot-choice-text';text.textContent=option.textContent;
  radio.addEventListener('change',()=>{if(radio.checked){select.value=radio.value;select.dispatchEvent(new Event('change',{bubbles:true}));}});
  label.append(radio,text);list.append(label);radios.push(radio);
 }
 const entry={list,radios};choices.set(select,entry);
 select.classList.add('nj-dot-choice-source');select.hidden=true;select.setAttribute('aria-hidden','true');select.tabIndex=-1;
 select.after(list);
 select.addEventListener('change',()=>syncChoice(select,entry));
 syncChoice(select,entry);renderTree(list);
}
function updateChoices(){
 for(const select of document.querySelectorAll('select.answer-select'))enhanceChoice(select);
 for(const [select,entry] of choices){if(!select.isConnected){choices.delete(select);continue;}syncChoice(select,entry);}
}
function start(){
 if(!document.body)return;
 renderTree(document.body);updateChoices();
 if(typeof MutationObserver==='function'){
  const observer=new MutationObserver(records=>{
   for(const change of records){
    if(change.type==='characterData')renderText(change.target);
    else if(change.type==='childList')for(const node of change.addedNodes)renderTree(node);
   }
   updateChoices();
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-invalid','disabled']});
 }
 // The skill layout resets the hidden original select; synchronise the visible radios
 // after its existing click/reset handlers have run.
 document.addEventListener('click',event=>{
  if(event.target.closest?.('#reset'))Promise.resolve().then(updateChoices);
 });
 document.addEventListener('reset',()=>Promise.resolve().then(updateChoices));
}
if(typeof module==='object'&&module.exports)module.exports={notationParts,splitText,makeNotation,renderText,renderTree,enhanceChoice,syncChoice,updateChoices};
if(typeof document==='undefined')return;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

</script>
