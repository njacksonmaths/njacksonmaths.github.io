---
layout: skill
title: Recognising Terminating and Recurring Decimals
skill_id: skill-number--fractions-and-decimals--recurring-decimals--recognising-terminating-and-recurring-decimals
objective: Distinguish terminating decimals from recurring decimals, recognise dot notation and explain how repeated remainders lead to repeating digits.
hero:
  left: 1/3
  right: 0.3̇
  caption: A recurring digit continues forever.
video_id: ''
video_title: Recognising terminating and recurring decimals
video_plan:
- Introduce terminating decimals as exact values with a finite number of decimal places, such as 0.625.
- Contrast recurring decimals, for example 0.3̇ = 0.333… and 0.2̇7̇ = 0.272727…. Explain the dots above the first and last digits of the repeating block.
- Show that some decimals have non-repeating digits first, for example 0.16̇ = 0.1666….
- Use long division to compare 3/8 and 1/6. A zero remainder means the decimal ends; a repeated non-zero remainder means the decimal recurs.
- Distinguish an exact terminating decimal from a rounded calculator display. Briefly contrast an infinite expansion that never settles into a repeating block.
examples:
- heading: Recognise a terminating decimal
  prompt: Classify the exact decimal 0.375.
  steps:
  - The decimal is written exactly with three decimal places.
  - It is given as an exact value, with no indicated repeating block.
  - Any trailing zeros can be omitted without changing its value.
  answer: Terminating
  note: 0.375 is exactly 0.375000…; the decimal expansion can end after the 5.
- heading: Recognise a repeating block
  prompt: Classify 0.2̇7̇ and describe the recurring digits.
  steps:
  - The dots are above 2 and 7.
  - The entire block 27 repeats, not just the dotted digits separately.
  - The decimal expansion is 0.27272727… and never ends.
  answer: 0.2̇7̇ is recurring; the repeating block is 27.
  note: For a multi-digit repeating block, put dots above its first and last digits.
- heading: Spot a non-repeating start
  prompt: Classify 0.16̇. Which digits repeat?
  steps:
  - The digit 1 is not dotted and occurs before the repeating part.
  - The dot above 6 tells us that the 6 repeats indefinitely.
  - The expansion is 0.16666666….
  answer: 0.16̇ is recurring; only 6 repeats.
  note: A recurring decimal can begin with one or more non-repeating digits.
- heading: Use remainders to distinguish decimals
  prompt: Decide whether 3/8 and 1/6 have terminating or recurring decimal expansions.
  steps:
  - 'For 3 ÷ 8: 30 ÷ 8 gives 3 remainder 6; 60 ÷ 8 gives 7 remainder 4; 40 ÷ 8 gives 5 remainder 0.'
  - The remainder reaches zero, giving 3/8 = 0.375.
  - 'For 1 ÷ 6: 10 ÷ 6 gives 1 remainder 4; 40 ÷ 6 gives 6 remainder 4.'
  - The remainder 4 repeats, so every subsequent digit is 6.
  answer: 3/8 = 0.375 (terminating); 1/6 = 0.16̇ (recurring).
  note: A repeated non-zero remainder makes the same future division steps repeat.
diagnostic:
- prompt: Which exact decimal is recurring?
  options:
  - text: '0.777'
    correct: false
    feedback: This is an exact finite decimal with three decimal places.
  - text: 0.7̇
    correct: true
    feedback: Correct. The single dot means the 7 repeats forever.
  - text: '0.07'
    correct: false
    feedback: This is exactly seven hundredths.
  - text: '0.7000'
    correct: false
    feedback: Trailing zeros do not make this a recurring decimal.
- prompt: Which digits recur in 1.24̇5̇?
  options:
  - text: '2'
    correct: false
    feedback: The 2 is before the first dotted digit.
  - text: '45'
    correct: true
    feedback: Correct. The entire block 45 repeats.
  - text: '245'
    correct: false
    feedback: The 2 does not recur.
  - text: '5'
    correct: false
    feedback: The dots mark the entire block from 4 to 5.
- prompt: A non-zero remainder appears for a second time during long division. What does this tell you?
  options:
  - text: The decimal terminates now.
    correct: false
    feedback: Only a zero remainder makes the exact decimal terminate.
  - text: The decimal becomes a whole number.
    correct: false
    feedback: The same non-zero remainder means the division steps repeat.
  - text: The decimal must be rounded.
    correct: false
    feedback: Keep the exact value using recurring decimal notation.
  - text: The decimal is recurring.
    correct: true
    feedback: Correct. From that remainder onward, the same digits repeat.
practice:
- heading: Recognise terminating and recurring decimals
  items:
  - prompt: Classify 0.048.
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Terminating
    solution: The exact decimal has three decimal places and ends.
  - prompt: Classify 0.0̇9̇.
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Recurring
    solution: 'The dots mark the repeating block 09: 0.09090909….'
  - prompt: Classify 2.5000.
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Terminating
    solution: 'The trailing zeros may be omitted: 2.5000 = 2.5.'
  - prompt: Classify 0.083̇.
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Recurring
    solution: 'The 0 and 8 after the decimal point occur once; only the 3 repeats: 0.083333….'
- heading: Interpret the recurring digits and division
  items:
  - prompt: Which sequence of digits repeats in 0.1̇42857̇?
    answer_type: choice
    choices:
    - '14'
    - '142857'
    - '857'
    - '14285'
    answer: '142857'
    solution: The dots above the first digit 1 and last digit 7 mark the entire block 142857.
  - prompt: Which digit or block repeats in 0.16̇?
    answer_type: choice
    choices:
    - '1'
    - '16'
    - '6'
    - '66'
    answer: '6'
    solution: The single dot is above 6, so the minimal repeating block is 6. The 1 occurs before the repeating part.
  - prompt: During division, the successive remainders are 6, 4 and 0. What type of decimal results?
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Terminating
    solution: A zero remainder means the division is complete, so the decimal terminates.
  - prompt: During division, the successive remainders are 2, 9, 2. What type of decimal results?
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Recurring
    solution: A non-zero remainder of 2 has repeated. The same division steps and digits will recur.
- heading: Reason about exact values
  items:
  - prompt: Classify 5/8.
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Terminating
    solution: 5 ÷ 8 = 0.625. The remainder reaches zero.
  - prompt: Classify 2/11.
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    answer: Recurring
    solution: 2 ÷ 11 = 0.181818… = 0.1̇8̇. The repeating block is 18.
  - prompt: A calculator shows 0.33333333 after dividing 1 by 3. Is this the exact value?
    answer_type: choice
    choices:
    - Yes, the decimal terminates.
    - No, the exact decimal recurs.
    - Yes, the shown digits are the entire expansion.
    answer: No, the exact decimal recurs.
    solution: 1/3 = 0.3̇. The displayed digits are only a finite approximation.
  - prompt: The decimal 0.101001000100001… continues by putting one more zero between successive 1s each time. Classify it.
    answer_type: choice
    choices:
    - Terminating
    - Recurring
    - Non-terminating and non-recurring
    answer: Non-terminating and non-recurring
    solution: There are infinitely many 1s, so the decimal does not end. The increasingly long runs of zeros prevent any fixed block of digits from repeating forever.
challenge:
  prompt: Consider the eleven fractions n/12 where n is a whole number from 1 to 11 inclusive. Exactly how many have terminating decimal expansions? How many have recurring decimal expansions? Find the greatest numerator n giving a terminating decimal and the smallest numerator n giving a recurring decimal.
  answer_type: multi_part
  parts:
  - label: Number of terminating decimals
    answer_type: integer
    answer: '3'
  - label: Number of recurring decimals
    answer_type: integer
    answer: '8'
  - label: Greatest terminating numerator
    answer_type: integer
    answer: '9'
  - label: Smallest recurring numerator
    answer_type: integer
    answer: '1'
  solution: The terminating fractions are 3/12 = 1/4 = 0.25, 6/12 = 1/2 = 0.5 and 9/12 = 3/4 = 0.75. The factor 3 cancels only for these numerators. The remaining eight fractions have a factor of 3 in their simplified denominator, giving recurring decimals. For example, 1/12 = 0.083̇. There are three terminating and eight recurring decimals. The greatest terminating numerator is 9 and the smallest recurring numerator is 1.
related:
- kind: Prerequisite
  title: Converting Fractions to Decimals
  skill_id: skill-number--fractions-and-decimals--fractions-decimals-and-percentages--converting-fractions-to-decimals
  description: Divide the numerator by the denominator.
- kind: Next skill
  title: Representing Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--representing-recurring-decimals
  description: Write recurring decimals using dots above the recurring digits.
- kind: Related skill
  title: Converting Fractions to Recurring Decimals
  skill_id: skill-number--fractions-and-decimals--recurring-decimals--converting-fractions-to-recurring-decimals
  description: Find the repeating decimal expansion of a fraction.
- kind: Related skill
  title: Recognising Irrational Roots
  skill_id: skill-number--surds-and-exact-values--simplifying-surds--recognising-irrational-roots
  description: Recognise roots whose decimal expansions never terminate or repeat.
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
.mx-visual{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:10px;margin:10px 0}
.mx-whole-model{border:1px solid #d9e4e8;border-radius:8px;background:white;padding:8px;min-width:0}
.mx-whole-title{font-size:.82rem;font-weight:750;color:#23445e;margin:0 0 6px}
.mx-bar{height:40px;display:grid;grid-template-columns:repeat(var(--parts),minmax(0,1fr));border:2px solid #244b62;border-radius:5px;overflow:hidden;background:#f5f8fa;box-sizing:border-box}
.mx-segment{background:#f5f8fa;border-right:1px solid #708e9f}.mx-segment:last-child{border-right:0}.mx-segment.mx-shaded{background:#137f78}
.mx-bar-caption{font-size:.78rem;color:#526877;margin:5px 0 0}
 


.rd-compare{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:12px;margin:12px 0}
.rd-example{padding:15px;background:white;border:1px solid #d9e4e8;border-radius:10px;min-width:0}
.rd-example h4{margin:0 0 8px;color:#233f59;font-size:1rem}
.rd-number{font-weight:750;font-size:clamp(1.12rem,3vw,1.5rem);font-variant-numeric:tabular-nums;color:#075d55;line-height:1.8;overflow-wrap:anywhere}
.rd-seq{display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:8px 0;font-size:1.12rem;font-weight:700}
.rd-block{display:inline-block;min-width:1.4em;padding:4px 6px;text-align:center;background:#e8eff3;color:#23445e;border-radius:5px;font-variant-numeric:tabular-nums;line-height:1.5}
.rd-block.recurring{background:#cfeee7;color:#075d55;border:1px solid #8bcac0}
.rd-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.rd-controls{display:flex;align-items:flex-end;gap:9px;flex-wrap:wrap;margin:10px 0}
.rd-field{display:flex;flex-direction:column;gap:5px;font-size:.88rem;font-weight:750;min-width:0;flex:1 1 200px;color:#23445e}
.rd-field select{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;width:100%}
.rd-btn{font:inherit;font-weight:700;border:1px solid #137f78;background:#08786f;color:white;padding:8px 13px;border-radius:8px;min-height:40px;cursor:pointer}
.rd-btn.secondary{background:white;color:#23445e;border-color:#a6bdc6}
.rd-btn.selected{background:#d5efe9;color:#075d55;border:2px solid #08786f;padding:7px 12px}
.rd-btn:disabled{opacity:.45;cursor:default}
.rd-panel{border:1px solid #d9e4e8;background:white;border-radius:10px;padding:14px;margin-top:10px}
.rd-panel h4{margin:0 0 7px;color:#23445e;font-size:1rem}
.rd-fraction{font-weight:750;font-size:1.35rem;text-align:center;margin:9px 0}
.rd-small{font-size:.88rem;color:#526877}
.rd-digits{display:flex;align-items:center;flex-wrap:wrap;gap:4px;font-size:1.35rem;font-weight:750;padding:10px 0}
.rd-table-wrap{overflow-x:auto}
.rd-table{border-collapse:collapse;text-align:center;width:100%;font-size:.9rem;min-width:330px}
.rd-table th,.rd-table td{padding:8px 5px;border-bottom:1px solid #e2e8eb}
.rd-example .rd-table{min-width:0}.rd-table th{background:#f1f6f8;color:#23445e;font-size:.8rem;line-height:1.3}
.rd-table .rd-loop-start td{background:#f1f8f6}
.rd-table .rd-last td{font-weight:750;color:#075d55}
.rd-table .rd-key{background:#d5efe9}
.rd-feedback{min-height:1.5em;font-size:.92rem;font-weight:650;margin:8px 0}
.rd-feedback[data-state=correct]{color:#075d55}.rd-feedback[data-state=retry]{color:#a63b25}
.rd-exact{font-weight:800;font-size:1.5rem;color:#075d55;font-variant-numeric:tabular-nums;line-height:1.8;overflow-wrap:anywhere}
.rd-result{display:flex;align-items:center;flex-wrap:wrap;gap:12px;padding:10px 0}
.rd-tag{font-size:.82rem;border-radius:99px;background:#d5efe9;color:#075d55;font-weight:750;padding:4px 10px}
@media(max-width:480px){.rd-explorer{padding:10px}.rd-panel{padding:10px}.rd-btn{font-size:.87rem}.rd-table{font-size:.82rem}.rd-table th{font-size:.75rem}}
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
<h3>Terminating or recurring?</h3>
<div class="rd-compare">
 <div class="rd-example"><h4>Terminating</h4><p class="rd-number">0.375</p><p>A finite decimal expansion. It ends after three decimal places.</p><div class="rd-seq" aria-label="0.375 ends"><span>0.</span><span class="rd-block">3</span><span class="rd-block">7</span><span class="rd-block">5</span><span class="rd-small">end</span></div><p class="rd-small">Exact value: <span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span></p></div>
 <div class="rd-example"><h4>Recurring</h4><p class="rd-number"><span class="nj-recurring" role="math" aria-label="0 point 3 recurring" data-nj-recurring="0.3̇">0.<span class="nj-recurring-digit">3</span></span></p><p>A digit or block of digits repeats indefinitely.</p><div class="rd-seq" aria-hidden="true"><span>0.</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span>…</span></div><p class="rd-small">Exact value: <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span></p></div>
</div>
<p>An exact terminating decimal may be written with trailing zeros, but these are unnecessary. A recurring decimal never ends and has a repeating block of non-zero value.</p>
<h3>Read dot notation</h3>
<p>A single dot above a digit means that digit repeats. Two dots mark the first and last digits of the whole repeating block. The dots are above the digits, not over the decimal point.</p>
<div class="rd-compare">
 <div class="rd-example"><h4>One digit repeats</h4><p class="rd-number"><span class="nj-recurring" role="math" aria-label="0 point 3 recurring" data-nj-recurring="0.3̇">0.<span class="nj-recurring-digit">3</span></span> = 0.333333…</p><div class="rd-seq" aria-hidden="true"><span>0.</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span class="rd-block recurring">3</span><span>…</span></div><p>The single dot above 3 means that every subsequent decimal digit is 3.</p></div>
 <div class="rd-example"><h4>A block repeats</h4><p class="rd-number"><span class="nj-recurring" role="math" aria-label="0 point 2 7 recurring" data-nj-recurring="0.2̇7̇">0.<span class="nj-recurring-digit">2</span><span class="nj-recurring-digit">7</span></span> = 0.272727…</p><div class="rd-seq" aria-hidden="true"><span>0.</span><span class="rd-block recurring">27</span><span class="rd-block recurring">27</span><span class="rd-block recurring">27</span><span>…</span></div><p>Both digits recur together. The repeating block is 27.</p></div>
 <div class="rd-example"><h4>A non-repeating start</h4><p class="rd-number"><span class="nj-recurring" role="math" aria-label="0 point 1 then 6 recurring" data-nj-recurring="0.16̇">0.1<span class="nj-recurring-digit">6</span></span> = 0.166666…</p><div class="rd-seq" aria-hidden="true"><span>0.</span><span class="rd-block">1</span><span class="rd-block recurring">6</span><span class="rd-block recurring">6</span><span class="rd-block recurring">6</span><span class="rd-block recurring">6</span><span class="rd-block recurring">6</span><span>…</span></div><p>Only 6 repeats. The 1 occurs before the recurring part.</p></div>
</div>
<h3>Use remainders to recognise what happens next</h3>
<p>When converting a fraction to a decimal, divide the numerator by the denominator. At each step, multiply the remainder by 10.</p>
<div class="rd-compare">
 <div class="rd-example"><h4><span class="mx-fraction" aria-label="3 over 8"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">8</span></span> terminates</h4><div class="rd-table-wrap"><table class="rd-table"><thead><tr><th>Division</th><th>Digit</th><th>Remainder</th></tr></thead><tbody><tr><td>30 ÷ 8</td><td>3</td><td>6</td></tr><tr><td>60 ÷ 8</td><td>7</td><td>4</td></tr><tr class="rd-last"><td>40 ÷ 8</td><td>5</td><td class="rd-key">0</td></tr></tbody></table></div><p class="rd-number">0.375</p><p>Stop when the remainder is zero.</p></div>
 <div class="rd-example"><h4><span class="mx-fraction" aria-label="1 over 6"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">6</span></span> recurs</h4><div class="rd-table-wrap"><table class="rd-table"><thead><tr><th>Division</th><th>Digit</th><th>Remainder</th></tr></thead><tbody><tr><td>10 ÷ 6</td><td>1</td><td>4</td></tr><tr class="rd-last"><td>40 ÷ 6</td><td>6</td><td class="rd-key">4</td></tr></tbody></table></div><p class="rd-number"><span class="nj-recurring" role="math" aria-label="0 point 1 then 6 recurring" data-nj-recurring="0.16̇">0.1<span class="nj-recurring-digit">6</span></span></p><p>Remainder 4 repeats, so every digit from that point is 6.</p></div>
</div>
<p>There are only finitely many possible remainders when dividing by a whole number. A fraction must therefore either reach remainder zero or eventually repeat a non-zero remainder.</p>
<h3>Explore decimal expansions</h3>
<p>Choose a fraction, predict whether its exact decimal expansion terminates or recurs, and follow the division steps. Look for a remainder of zero or a repeated non-zero remainder.</p>
<div class="rd-explorer" id="rd-explorer">
 <div class="rd-controls"><label class="rd-field" for="rd-round">Choose a fraction<select id="rd-round"><option value="0">Example 1 – A fraction with denominator 8</option><option value="1">Example 2 – A fraction with denominator 3</option><option value="2">Example 3 – A fraction with denominator 6</option><option value="3">Example 4 – A fraction with denominator 11</option><option value="4">Example 5 – A fraction with denominator 20</option><option value="5">Example 6 – A fraction with denominator 7</option><option value="6">Example 7 – A fraction with denominator 12</option><option value="7">Example 8 – A fraction with denominator 40</option><option value="8">Example 9 – A fraction with denominator 90</option><option value="9">Example 10 – A fraction with denominator 13</option><option value="10">Example 11 – A fraction with denominator 24</option><option value="11">Example 12 – An improper fraction</option></select></label><button type="button" id="rd-next-round" class="rd-btn secondary">Next example</button><button type="button" id="rd-reset" class="rd-btn secondary">Reset</button></div>
 <div class="rd-panel"><h4>1. Predict</h4><div id="rd-fraction" class="rd-fraction"></div><p id="rd-prediction" class="rd-small" aria-live="polite"></p><div class="rd-controls"><button id="rd-terminate" type="button" class="rd-btn secondary" data-type="Terminating" aria-pressed="false">Terminating</button><button id="rd-recur" type="button" class="rd-btn secondary" data-type="Recurring" aria-pressed="false">Recurring</button></div></div>
 <div class="rd-panel"><h4>2. Follow the remainders</h4><p id="rd-initial"></p><div id="rd-digits" class="rd-digits" aria-label="Decimal expansion" aria-live="polite"></div><div class="rd-table-wrap"><table class="rd-table"><thead><tr><th scope="col">Step</th><th scope="col">Remainder before</th><th scope="col">× 10</th><th scope="col">Digit</th><th scope="col">Remainder after</th></tr></thead><tbody id="rd-rows"></tbody></table></div><p id="rd-status" class="rd-small" aria-live="polite"></p><div class="rd-controls"><button type="button" id="rd-step" class="rd-btn">Next digit</button><button type="button" id="rd-all" class="rd-btn secondary">Reveal all steps</button></div></div>
 <div class="rd-panel"><h4>3. Classify the exact decimal</h4><div id="rd-result" class="rd-result" aria-live="polite"></div><p id="rd-feedback" class="rd-feedback" role="status"></p></div>
 <noscript><p>The activity requires JavaScript. Use the two division tables above to follow the remainder patterns.</p></noscript>
</div>
<h3>Not every infinite decimal is recurring</h3>
<div class="mx-model"><p class="rd-number">0.101001000100001…</p><p>If the number of zeros separating the 1s keeps increasing forever, no fixed recurring block is possible. The decimal is non-terminating and non-recurring.</p></div>
<div class="warning"><strong>Common mistake:</strong> treating a calculator display as the exact value. A calculator may show 0.33333333 for <span class="mx-fraction" aria-label="1 over 3"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">3</span></span>, but the exact decimal is <span class="nj-recurring" role="math" aria-label="0 point 3 recurring" data-nj-recurring="0.3̇">0.<span class="nj-recurring-digit">3</span></span>. A finite display alone does not prove that the original decimal terminates.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall decimal place value and dividing a numerator by a denominator to convert a fraction to a decimal.</p></div>
</div>
<script>
(function(){
'use strict';
// Long division with exact integer remainders. An identical non-zero remainder
// means all subsequent digits and remainders must repeat.
const rounds=[
 {n:3,d:8},{n:1,d:3},{n:1,d:6},{n:2,d:11},{n:7,d:20},
 {n:1,d:7},{n:5,d:12},{n:3,d:40},{n:1,d:90},{n:4,d:13},
 {n:9,d:24},{n:17,d:6}
];
function analyse(n,d){
 if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<1||d>10000||n>1000000)throw new Error('Invalid fraction');
 const whole=Math.floor(n/d),initial=n%d,seen=new Map(),steps=[];
 let remainder=initial,digits='',start=-1;
 while(remainder!==0){
  if(seen.has(remainder)){start=seen.get(remainder);break;}
  seen.set(remainder,digits.length);
  const scaled=remainder*10,digit=Math.floor(scaled/d),next=scaled%d;
  steps.push({before:remainder,scaled,digit,after:next});
  digits+=digit;remainder=next;
 }
 return {n,d,whole,initial,steps,digits,start,remainder,type:start<0?'Terminating':'Recurring',prefix:start<0?digits:digits.slice(0,start),cycle:start<0?'':digits.slice(start)};
}
function dotNotation(m){
 if(m.type==='Terminating')return String(m.whole)+(m.digits?'.'+m.digits:'');
 const c=m.cycle;
 return m.whole+'.'+m.prefix+(c.length===1?c+'\u0307':c[0]+'\u0307'+c.slice(1,-1)+c.slice(-1)+'\u0307');
}
function spoken(m){
 return m.type==='Terminating'?dotNotation(m):m.whole+' point '+(m.prefix?m.prefix.split('').join(' ')+' then ':'')+m.cycle.split('').join(' ')+' recurring';
}
function classify(prediction,m){return prediction===m.type;}
function tokens(text){
 const re=/(?<![\w/])(?:(\d+)[ \u00a0]+)?(\d+|\?)\s*\/\s*(\d+|\?)(?![\w/])/g;
 const out=[];let i=0;
 for(const m of String(text).matchAll(re)){if(m.index>i)out.push({text:text.slice(i,m.index)});out.push({whole:m[1]??null,n:m[2],d:m[3]});i=m.index+m[0].length;}
 if(i<text.length)out.push({text:text.slice(i)});return out;
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;}
function frac(n,d){
 const f=el('span','mx-fraction');f.setAttribute('aria-label',n+' over '+d);const top=el('span','mx-top',n),bottom=el('span','mx-bottom',d);
 top.setAttribute('aria-hidden','true');bottom.setAttribute('aria-hidden','true');f.append(top,bottom);return f;
}
function mixed(w,n,d){
 const m=el('span','mx-mixed');m.setAttribute('aria-label',w+' and '+n+' over '+d);
 const whole=el('span','mx-whole',w),f=frac(n,d);whole.setAttribute('aria-hidden','true');f.setAttribute('aria-hidden','true');m.append(whole,f);return m;
}
function formatNode(node){
 if(node.nodeType===3){const ts=tokens(node.nodeValue);if(!ts.some(t=>t.n!==undefined))return;const fragment=document.createDocumentFragment();
  for(const t of ts)fragment.append(t.text!==undefined?document.createTextNode(t.text):t.whole===null?frac(t.n,t.d):mixed(t.whole,t.n,t.d));node.replaceWith(fragment);return;
 }
 if(node.nodeType!==1||node.matches('.mx-fraction,.mx-mixed,script,style,input,select,option,textarea,.mx-mixed-entry,.mx-fraction-entry'))return;
 for(const child of [...node.childNodes])formatNode(child);
}
const displaySelectors='.hero .big,.hero .sub,.hero p,.video-brief li,.ex-heading,.example .prompt,.steps li,.answer-line,.example .under,.quiz-title,.opt,.quiz-card .feedback,.qtext,.challenge h3,.question .solution div,.question .feedback,.part-feedback,.answer-hint';
function formatDisplays(){for(const e of document.querySelectorAll(displaySelectors))formatNode(e);}
if(typeof module==='object'&&module.exports)module.exports={rounds,analyse,dotNotation,spoken,classify};
if(typeof document==='undefined')return;
function setup(){
 formatDisplays();
 // The Jekyll layout inserts worked solutions and feedback as text. Preserve fraction typography there too.
 if(typeof MutationObserver!=='undefined'){
  let pending=false;
  const obs=new MutationObserver(()=>{if(!pending){pending=true;Promise.resolve().then(()=>{pending=false;formatDisplays();});}});
  for(const node of document.querySelectorAll('#check,#practice,#challenge'))obs.observe(node,{childList:true,subtree:true,characterData:true});
 }
 const by=id=>document.getElementById('rd-'+id);
 const round=by('round'),next=by('next-round'),reset=by('reset'),step=by('step'),all=by('all'),fraction=by('fraction'),initial=by('initial'),digits=by('digits'),rows=by('rows'),status=by('status'),result=by('result'),prediction=by('prediction'),feedback=by('feedback'),typeButtons=[by('terminate'),by('recur')];
 if(!round)return;
 let m,pos=0,guess='';
 function say(text,kind=''){feedback.textContent=text;feedback.dataset.state=kind;}
 function update(){
  const done=pos===m.steps.length,part=m.digits.slice(0,pos);
  rows.replaceChildren();
  if(!pos){const tr=el('tr'),td=el('td',null,'Select Next digit to continue the division.');td.colSpan=5;tr.append(td);rows.append(tr);}
  for(let i=0;i<pos;i++){
   const s=m.steps[i],tr=el('tr');
   for(const v of [i+1,s.before,s.scaled,s.digit,s.after])tr.append(el('td',null,v));
   if(i===pos-1&&done){tr.className='rd-last';tr.lastChild.classList.add('rd-key');}
   if(done&&m.start>=0&&i===m.start)tr.classList.add('rd-loop-start');
   rows.append(tr);
  }
  digits.replaceChildren(el('span','rd-whole',String(m.whole)+'.'));
  for(let i=0;i<part.length;i++){const recurring=done&&m.start>=0&&i>=m.start;digits.append(el('span',recurring?'rd-block recurring':'rd-block',part[i]));}
  if(!done)digits.append(el('span','rd-dots','…'));
  result.replaceChildren();step.disabled=all.disabled=done;
  if(!done){const rem=pos?m.steps[pos-1].after:m.initial;status.textContent='Current remainder: '+rem+'. Multiply it by 10 to find the next digit.';result.append(el('span','rd-small','Continue until the remainder is zero or a remainder repeats.'));return;}
  const detail=m.start<0?'The remainder is 0. The decimal expansion terminates.':'The remainder '+m.remainder+' has appeared before, so the digits '+m.cycle+' repeat indefinitely.';
  status.textContent=detail;
  const exact=el('span','rd-exact',dotNotation(m));exact.setAttribute('aria-label',spoken(m));result.append(el('span','rd-tag',m.type),exact);
  if(guess)say(classify(guess,m)?'Correct prediction. '+detail:'Not quite. '+detail,classify(guess,m)?'correct':'retry');
  else say('Select a classification to check your understanding.');
 }
 function load(){
  const r=rounds[Number(round.value)]||rounds[0];m=analyse(r.n,r.d);pos=0;guess='';
  fraction.replaceChildren(frac(r.n,r.d));initial.textContent=r.n+' ÷ '+r.d+' = '+m.whole+' remainder '+m.initial+'.';
  for(const b of typeButtons){b.setAttribute('aria-pressed','false');b.classList.remove('selected');}
  prediction.textContent='Make a prediction, then reveal digits to investigate.';say('');update();
 }
 for(const b of typeButtons)b.addEventListener('click',()=>{
  guess=b.dataset.type;for(const other of typeButtons){const selected=b===other;other.setAttribute('aria-pressed',String(selected));other.classList.toggle('selected',selected);}
  prediction.textContent='Your prediction: '+guess+'.';
  if(pos===m.steps.length)update();else say('Prediction saved. Reveal digits to test it.');
 });
 step.addEventListener('click',()=>{if(pos<m.steps.length){pos++;update();}});
 all.addEventListener('click',()=>{pos=m.steps.length;update();});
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
