---
layout: skill
title: Finding the Original Amount
skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-the-original-amount
objective: Reconstruct the original whole amount from a known fractional part by dividing by the numerator to find one share, then multiplying by the denominator.
hero:
  left: 3/5 of 40
  right: '24'
  caption: If three fifths is 24, one fifth is 8 and the whole is 40.
video_id: ''
video_title: Finding the original amount from a fraction
video_plan:
- 'Recall that finding a fraction of an amount divides by the denominator and multiplies by the numerator. Reverse the direction: the original whole is now unknown.'
- Use a bar model for one quarter of an amount being 9. Each of the four equal shares has value 9, so the whole is 36.
- Model three fifths of an amount being 24. Three highlighted shares total 24, so one share is 24 ÷ 3 = 8. All five shares total 8 × 5 = 40.
- Apply the method to larger and decimal quantities and contextual questions. Identify the remaining fraction when the amount left is given instead of the amount used.
- Check by finding the stated fraction of the calculated whole. Address confusing the fractional amount with the whole amount, dividing by the denominator first, or stopping at the value of one share.
examples:
- heading: Recover a whole from a unit fraction
  prompt: 1/4 of an amount is 9. Find the original amount.
  steps:
  - One quarter is one of four equal shares.
  - One share already has value 9.
  - 'The whole contains four shares: 9 × 4 = 36.'
  answer: '36'
  note: 'Check: one quarter of 36 is 9.'
- heading: Recover a whole from a non-unit fraction
  prompt: 3/5 of an amount is 24. Find the original amount.
  steps:
  - Three fifths represent three equal shares totalling 24.
  - 'Divide by the numerator: 24 ÷ 3 = 8 for one share.'
  - 'Multiply by the denominator: 8 × 5 = 40 for all five shares.'
  answer: '40'
  note: This reverses the process of finding three fifths of 40.
- heading: Work with a larger fractional amount
  prompt: 7/8 of an amount is 63. Find the original amount.
  steps:
  - Seven equal shares total 63.
  - One share is 63 ÷ 7 = 9.
  - 'Eight shares make the whole: 9 × 8 = 72.'
  answer: '72'
  note: 'Check: 72 ÷ 8 × 7 = 63.'
- heading: Reconstruct a decimal measurement
  prompt: Three quarters of a length measure 4.5 m. Find its original length.
  steps:
  - Three equal shares total 4.5 m.
  - One quarter is 4.5 ÷ 3 = 1.5 m.
  - 'Four quarters make the whole: 1.5 × 4 = 6 m.'
  answer: 6 m
  note: The reverse process is unchanged when the known fractional amount is a decimal.
diagnostic:
- prompt: 2/5 of an amount is 18. Which calculation finds the original amount?
  options:
  - text: 18 ÷ 5 × 2
    correct: false
    feedback: This finds two fifths of 18, but 18 is not the whole.
  - text: 18 × 5
    correct: false
    feedback: The amount 18 represents two shares, not one.
  - text: 18 ÷ 2 × 5
    correct: true
    feedback: Correct. Find one share by dividing by 2, then multiply by 5.
  - text: 18 ÷ 2
    correct: false
    feedback: This finds one share but does not reconstruct the whole.
- prompt: 1/6 of an amount is 7. What is the original amount?
  options:
  - text: '42'
    correct: true
    feedback: Correct. One share is 7, and all six shares total 42.
  - text: '7'
    correct: false
    feedback: Seven is one sixth, not the whole.
  - text: '13'
    correct: false
    feedback: Adding the denominator does not reconstruct six equal shares.
  - text: '6'
    correct: false
    feedback: Six is the number of shares, not the original amount.
- prompt: 3/4 of an amount is 27. A pupil divides 27 by 3 and gets 9. What must they do next?
  options:
  - text: Divide 9 by 4.
    correct: false
    feedback: The whole contains four shares, so multiply.
  - text: Multiply 9 by 4.
    correct: true
    feedback: Correct. Four equal shares of 9 give 36.
  - text: Multiply 9 by 3.
    correct: false
    feedback: Three shares give the known fractional amount, 27.
  - text: Add 4 to 9.
    correct: false
    feedback: The denominator counts equal shares, not an amount to add.
practice:
- heading: Recover the whole from a unit fraction
  items:
  - prompt: 1/3 of an amount is 11. Find the original amount.
    answer_type: integer
    answer: '33'
    solution: 1 equal share total 11. One share = 11 ÷ 1 = 11. The original amount is 11 × 3 = 33.
    misconceptions:
    - answer: '11'
      feedback: This is the value of one equal share. Multiply it by the denominator to find the whole amount.
  - prompt: 1/7 of an amount is 8. Find the original amount.
    answer_type: integer
    answer: '56'
    solution: 1 equal share total 8. One share = 8 ÷ 1 = 8. The original amount is 8 × 7 = 56.
    misconceptions:
    - answer: '8'
      feedback: This is the value of one equal share. Multiply it by the denominator to find the whole amount.
  - prompt: 1/12 of an amount is 15. Find the original amount.
    answer_type: integer
    answer: '180'
    solution: 1 equal share total 15. One share = 15 ÷ 1 = 15. The original amount is 15 × 12 = 180.
    misconceptions:
    - answer: '15'
      feedback: This is the value of one equal share. Multiply it by the denominator to find the whole amount.
  - prompt: 1/5 of an amount is 2.4. Find the original amount.
    answer_type: decimal
    answer: '12'
    solution: One fifth is 2.4. Five shares total 2.4 × 5 = 12.
- heading: Recover the whole from a non-unit fraction
  items:
  - prompt: 2/3 of an amount is 18. Find the original amount.
    answer_type: integer
    answer: '27'
    solution: 2 equal shares total 18. One share = 18 ÷ 2 = 9. The original amount is 9 × 3 = 27.
    misconceptions:
    - answer: '9'
      feedback: This is the value of one equal share. Multiply it by the denominator to find the whole amount.
  - prompt: 3/4 of an amount is 27. Find the original amount.
    answer_type: integer
    answer: '36'
    solution: 3 equal shares total 27. One share = 27 ÷ 3 = 9. The original amount is 9 × 4 = 36.
    misconceptions:
    - answer: '9'
      feedback: This is the value of one equal share. Multiply it by the denominator to find the whole amount.
  - prompt: 5/6 of an amount is 60. Find the original amount.
    answer_type: integer
    answer: '72'
    solution: 5 equal shares total 60. One share = 60 ÷ 5 = 12. The original amount is 12 × 6 = 72.
    misconceptions:
    - answer: '12'
      feedback: This is the value of one equal share. Multiply it by the denominator to find the whole amount.
  - prompt: 7/9 of an amount is 84. Find the original amount.
    answer_type: integer
    answer: '108'
    solution: 7 equal shares total 84. One share = 84 ÷ 7 = 12. The original amount is 12 × 9 = 108.
    misconceptions:
    - answer: '12'
      feedback: This is the value of one equal share. Multiply it by the denominator to find the whole amount.
- heading: Apply the reverse method in context
  items:
  - prompt: Three eighths of a parcel’s mass is 24 kg. Find the total mass of the parcel.
    answer_type: integer
    answer: '64'
    solution: '24 ÷ 3 = 8 kg per eighth. Multiply by 8: 8 × 8 = 64 kg.'
    unit: kg
  - prompt: Four fifths of a ribbon measures 12.4 m. Find the original length.
    answer_type: decimal
    answer: '15.5'
    solution: 12.4 ÷ 4 = 3.1 m per fifth. 3.1 × 5 = 15.5 m.
    unit: m
  - prompt: Five sevenths of the pupils in a year group are 125 pupils. How many pupils are in the year group?
    answer_type: integer
    answer: '175'
    solution: 125 ÷ 5 = 25 pupils per seventh. 25 × 7 = 175 pupils.
  - prompt: Two fifths of the water in a container has been used. There are 18 litres left. How much water was in the container originally?
    answer_type: integer
    answer: '30'
    solution: Three fifths remain, since 5/5 − 2/5 = 3/5. One fifth = 18 ÷ 3 = 6 litres. The original amount is 6 × 5 = 30 litres.
    unit: litres
    misconceptions:
    - answer: '45'
      feedback: The 18 litres represent the three fifths remaining, not the two fifths used.
challenge:
  prompt: Three eighths of an amount is exactly 15 less than five eighths of the same amount. Find the number of eighths represented by the difference, the value of one eighth and the original amount.
  answer_type: multi_part
  parts:
  - label: Number of eighths in the difference
    answer_type: integer
    answer: '2'
  - label: Value of one eighth
    answer_type: decimal
    answer: '7.5'
  - label: Original amount
    answer_type: integer
    answer: '60'
  solution: |-
    The difference between 5/8 and 3/8 is 2/8. Therefore two equal eighth-shares have a total value of 15.
    One eighth = 15 ÷ 2 = 7.5.
    The original amount contains eight shares: 7.5 × 8 = 60.
    Check: 3/8 of 60 = 22.5 and 5/8 of 60 = 37.5, a difference of 15.
related:
- kind: Prerequisite
  title: Finding Unit Fractions of Amounts
  skill_id: skill-number--fractions-and-decimals--fractions-of-amounts--finding-unit-fractions-of-amounts
  description: Understand the value of one equal share.
- kind: Prerequisite
  title: Inverse Operations and Missing Numbers
  skill_id: skill-number--number-sense-and-calculation--addition-and-subtraction--inverse-operations-and-missing-numbers
  description: Reverse operations to recover an unknown value.
- kind: Related skill
  title: Finding Original Amounts After an Increase
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--reverse-percentages--finding-original-amounts-after-an-increase
  description: Reconstruct an original amount after a percentage increase.
- kind: Related skill
  title: Finding Original Amounts After a Decrease
  skill_id: skill-ratio-proportion-and-rates-of-change--percentages--reverse-percentages--finding-original-amounts-after-a-decrease
  description: Reconstruct an original amount after a percentage decrease.
- kind: Related skill
  title: Finding the Total Given One Share
  skill_id: skill-ratio-proportion-and-rates-of-change--ratio--finding-missing-quantities--finding-the-total-given-one-share
  description: Infer the ratio unit and reconstruct the total.
- kind: Next skill
  title: Adding and Subtracting Fractions with Common Denominators
  skill_id: skill-number--fractions-and-decimals--calculations-with-fractions--adding-and-subtracting-fractions-with-common-denominators
  description: Combine or subtract equal-sized fraction parts.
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
 


.uf-bar-box{overflow-x:auto;padding:8px 1px;margin:8px 0}
.uf-bar-total{text-align:center;font-weight:750;color:#23445e;margin:4px 0 8px}
.uf-bracket{border:1.5px solid #526877;border-bottom:0;height:8px;margin:0 1px}
.uf-bar{display:grid;grid-template-columns:repeat(var(--d),minmax(0,1fr));min-width:calc(var(--d)*32px);min-height:52px;border:2px solid #244b62;border-radius:5px;overflow:hidden;box-sizing:border-box;background:#e9f1f4}
.uf-segment{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-width:0;border-right:1px solid #7893a4;padding:4px 1px;font-weight:750;color:#23445e;font-size:.95rem;line-height:1.15}
.uf-segment:last-child{border-right:0}
.uf-segment.chosen{background:#137f78;color:#fff}.uf-segment small{font-size:.7rem;font-weight:650}
.uf-under{text-align:center;color:#526877;margin:6px 0;font-size:.85rem}
.uf-counter-grid{display:grid;grid-template-columns:repeat(var(--d),minmax(0,1fr));gap:8px;margin:12px 0}
.uf-counter-group{padding:8px;border:1px solid #cbdde3;border-radius:7px;background:#fff;min-width:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(12px,1fr));align-content:center;gap:5px}
.uf-counter-group.chosen{background:#e3f1ed;border-color:#137f78;border-width:2px}
.uf-counter{width:12px;height:12px;border-radius:50%;background:#8ba5b4;justify-self:center}.uf-counter-group.chosen .uf-counter{background:#137f78}
.uf-explorer{padding:14px;border:1px solid #c6dce0;background:#eef3f4;border-radius:12px;margin:12px 0}
.uf-controls{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin:9px 0}
.uf-field{display:flex;flex-direction:column;gap:5px;color:#23445e;font-size:.88rem;font-weight:750;min-width:110px}
.uf-field input,.uf-field select{font:inherit;padding:9px;border:1px solid #a6bdc6;background:#fff;color:#23445e;border-radius:7px;box-sizing:border-box;width:130px;max-width:100%}
.uf-field input:disabled{background:#eef2f3}.uf-field input[aria-invalid=true]{border-color:#ac761c;background:#fff4e0}
.uf-btn{background:#087c73;border:1px solid #087c73;color:white;border-radius:8px;min-height:43px;padding:9px 13px;font-weight:750;cursor:pointer}
.uf-btn.secondary{background:white;color:#23445e;border-color:#9ab7bf}.uf-btn:disabled{opacity:.5;cursor:not-allowed}
.uf-btn:focus-visible,.uf-field input:focus-visible,.uf-field select:focus-visible{outline:3px solid #278a83;outline-offset:2px}
.uf-panel{margin:14px 0;padding:12px;background:#fff;border:1px solid #cbdbde;border-radius:10px}.uf-panel[hidden]{display:none!important}
.uf-heading{font-weight:750;color:#23445e;font-size:1.12rem}
.uf-calc{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:750;font-size:1.2rem;color:#23445e;margin:8px 0}
.uf-calc .uf-field input{width:90px;font-size:1.1rem;text-align:center}
.uf-feedback{min-height:1.45em;font-weight:700;color:#526877;margin:.65rem 0}
.uf-feedback[data-outcome=correct]{color:#075d55}.uf-feedback[data-outcome=retry]{color:#855617}
.uf-result{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;min-height:1.5rem;color:#075d55;font-size:1.2rem;font-weight:750}
.uf-caption{font-size:.88rem;color:#526877}
@media(max-width:420px){.uf-explorer,.uf-panel{padding:9px}.uf-counter-group{padding:4px;gap:3px}.uf-counter{width:10px;height:10px}}

.uf-step{padding:12px 0;border-top:1px solid #ccdce1;margin:10px 0}.uf-step[hidden]{display:none!important}
.uf-step h4{margin:0 0 8px;color:#23445e;font-size:1rem}
.uf-stage-legend{display:flex;flex-wrap:wrap;gap:10px;color:#526877;font-size:.86rem;margin:7px 0}.uf-legend-dot{display:inline-block;width:13px;height:13px;background:#137f78;margin-right:4px;border-radius:3px;vertical-align:middle}.uf-legend-dot.unshaded{background:#e9f1f4;border:1px solid #7893a4}
.uf-worked{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:8px 0;font-weight:750;color:#23445e;font-size:1.09rem}
.uf-worked span{padding:6px 9px;background:#e5f2ee;border-radius:7px;color:#075d55}
.uf-dual-model{display:grid;grid-template-columns:1fr;gap:8px;max-width:700px;margin:0 auto}

.or-model{min-width:calc(var(--d)*39px)}
.or-known-bracket{display:flex;flex-direction:column;align-items:center;margin-bottom:5px;width:calc(100% * var(--n) / var(--d));color:#075d55;font-size:.86rem;font-weight:750;text-align:center;gap:4px}
.or-known-bracket .or-bracket{width:100%;border:1.5px solid #087c73;border-bottom:0;height:8px;box-sizing:border-box}
.or-whole-bracket{border:1.5px solid #526877;border-top:0;height:8px;margin:5px 0 0}
.or-amount-label{color:#23445e;font-weight:750;font-size:.95rem;text-align:center;margin:6px 0}
.or-model .uf-bar{min-width:0}
.or-model .uf-segment{font-size:.9rem}
.or-step-summary{color:#075d55;font-weight:750;text-align:center;margin:8px 0}
</style>
<div class="knowledge-text">
<h3>Start with the known fractional part</h3>
<p>When finding a fraction of an amount, we start with the whole amount. Finding the original amount reverses this process: the value of a fractional part is known, but the whole amount is unknown.</p>
<div class="mx-model"><p>Suppose <span class="mx-fraction" aria-label="1 over 4"><span class="mx-top" aria-hidden="true">1</span><span class="mx-bottom" aria-hidden="true">4</span></span> of an amount is 9. One quarter represents one of four equal shares, so each share has value 9.</p><div class="uf-bar-box"><div class="or-model" style="--n:1;--d:4"><div class="or-known-bracket"><span>1 share = 9</span><div class="or-bracket"></div></div><div class="uf-bar" role="img" aria-label="1 of 4 equal shares have total 9; each share 9"><div class="uf-segment chosen">9</div><div class="uf-segment">9</div><div class="uf-segment">9</div><div class="uf-segment">9</div></div><div class="or-whole-bracket"></div><p class="or-amount-label">Original whole = {whole if whole is not None else "?"}</p></div></div><p class="mx-equation">9 × 4 = 36</p><p>The original amount is 36.</p></div>
<h3>Find one share, then reconstruct the whole</h3>
<div class="mx-model"><p>Suppose <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> of an amount is 24. The three highlighted shares together total 24; the whole amount has not yet been found.</p><div class="uf-bar-box"><div class="or-model" style="--n:3;--d:5"><div class="or-known-bracket"><span>3 shares = 24</span><div class="or-bracket"></div></div><div class="uf-bar" role="img" aria-label="3 of 5 equal shares have total 24; each share ?"><div class="uf-segment chosen">?</div><div class="uf-segment chosen">?</div><div class="uf-segment chosen">?</div><div class="uf-segment">?</div><div class="uf-segment">?</div></div><div class="or-whole-bracket"></div><p class="or-amount-label">Original whole = {whole if whole is not None else "?"}</p></div></div><p>Divide the given amount by the numerator to find one share: 24 ÷ 3 = 8.</p><div class="uf-bar-box"><div class="or-model" style="--n:3;--d:5"><div class="or-known-bracket"><span>3 shares = 24</span><div class="or-bracket"></div></div><div class="uf-bar" role="img" aria-label="3 of 5 equal shares have total 24; each share 8"><div class="uf-segment chosen">8</div><div class="uf-segment chosen">8</div><div class="uf-segment chosen">8</div><div class="uf-segment">8</div><div class="uf-segment">8</div></div><div class="or-whole-bracket"></div><p class="or-amount-label">Original whole = {whole if whole is not None else "?"}</p></div></div><p>Multiply one share by the denominator to reconstruct all five equal shares: 8 × 5 = 40.</p><div class="uf-bar-box"><div class="or-model" style="--n:3;--d:5"><div class="or-known-bracket"><span>3 shares = 24</span><div class="or-bracket"></div></div><div class="uf-bar" role="img" aria-label="3 of 5 equal shares have total 24; each share 8"><div class="uf-segment chosen">8</div><div class="uf-segment chosen">8</div><div class="uf-segment chosen">8</div><div class="uf-segment">8</div><div class="uf-segment">8</div></div><div class="or-whole-bracket"></div><p class="or-amount-label">Original whole = {whole if whole is not None else "?"}</p></div></div><div class="uf-worked"><span>24 ÷ 3 = 8</span><span>8 × 5 = 40</span></div><p class="mx-equation">Original amount = 40</p><p>Check: <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span> of 40 = 24.</p></div>
<ol><li>Identify the fraction of the whole represented by the given amount.</li><li>Divide the given amount by the numerator to find the unit share.</li><li>Multiply the unit share by the denominator to find the whole amount.</li><li>Check by finding the given fraction of your answer.</li></ol>
<h3>Identify the correct fractional amount</h3>
<p>Sometimes a problem gives the amount remaining rather than the amount used. Identify which fraction the known amount actually represents before beginning the reverse calculation.</p>
<div class="mx-model"><p>Two fifths of a quantity have been used, leaving 21 units. The remaining fraction is <span class="mx-fraction" aria-label="3 over 5"><span class="mx-top" aria-hidden="true">3</span><span class="mx-bottom" aria-hidden="true">5</span></span>. Hence three equal shares total 21.</p><div class="uf-bar-box"><div class="or-model" style="--n:3;--d:5"><div class="or-known-bracket"><span>3 shares = 21</span><div class="or-bracket"></div></div><div class="uf-bar" role="img" aria-label="3 of 5 equal shares have total 21; each share 7"><div class="uf-segment chosen">7</div><div class="uf-segment chosen">7</div><div class="uf-segment chosen">7</div><div class="uf-segment">7</div><div class="uf-segment">7</div></div><div class="or-whole-bracket"></div><p class="or-amount-label">Original whole = {whole if whole is not None else "?"}</p></div></div><p class="mx-equation">21 ÷ 3 = 7 &nbsp; then &nbsp; 7 × 5 = 35</p><p>The original quantity is 35 units.</p></div>
<h3>Explore finding the original amount</h3>
<p>Choose a known fractional amount up to 1200 and a proper fraction. For this activity, the unit share must be exact to at most two decimal places. The highlighted shares together represent the known amount. Find one share, then reconstruct the whole.</p>
<div class="uf-explorer" id="or-explorer">
<form id="or-load-form" class="uf-controls" novalidate><label class="uf-field" for="or-known">Known fractional amount<input id="or-known" type="text" inputmode="decimal" maxlength="12" value="24" autocomplete="off"></label>
<label class="uf-field" for="or-den">Denominator<select id="or-den"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5" selected>5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option></select></label>
<label class="uf-field" for="or-num">Numerator <output id="or-numout" for="or-num">3</output><input id="or-num" type="range" min="1" max="4" step="1" value="3" style="accent-color:#087c73"></label>
<button type="submit" class="uf-btn">Load bar model</button></form><p class="uf-feedback" id="or-load-feedback" role="status" aria-live="polite"></p>
<div class="uf-panel" id="or-screen" hidden><p class="uf-heading" id="or-question" aria-live="polite"></p>
<div class="uf-stage-legend"><span><span class="uf-legend-dot"></span>Known fractional part</span><span><span class="uf-legend-dot unshaded"></span>Remaining shares</span></div>
<div class="uf-bar-box"><div class="or-model" id="or-model" style="--n:3;--d:5"><div class="or-known-bracket"><span id="or-known-label"></span><div class="or-bracket"></div></div><div class="uf-bar" id="or-bar" role="img"></div><div class="or-whole-bracket"></div><p id="or-whole-label" class="or-amount-label"></p></div><p class="uf-under" id="or-caption"></p></div>
<div class="uf-step"><h4>1. Find one equal share</h4><form id="or-share-form" novalidate><label class="uf-field" for="or-share">Value of one equal share</label><div class="uf-controls"><div class="uf-calc"><span id="or-share-calc"></span><div class="uf-field" style="min-width:80px"><input id="or-share" type="text" inputmode="decimal" maxlength="12" autocomplete="off"></div></div><button class="uf-btn" type="submit">Check unit share</button></div></form><p class="uf-feedback" id="or-share-feedback" role="status" aria-live="polite"></p></div>
<div class="uf-step" id="or-step2" hidden><h4>2. Reconstruct all equal shares</h4><form id="or-whole-form" novalidate><label class="uf-field" for="or-whole-input">Original whole amount</label><div class="uf-controls"><div class="uf-calc"><span id="or-whole-calc"></span><div class="uf-field" style="min-width:80px"><input id="or-whole-input" type="text" inputmode="decimal" maxlength="12" autocomplete="off"></div></div><button class="uf-btn" type="submit">Check original amount</button></div></form><p class="uf-feedback" id="or-whole-feedback" role="status" aria-live="polite"></p><div class="uf-result" id="or-result" aria-live="polite"></div><p class="or-step-summary" id="or-inverse" aria-live="polite"></p></div></div>
<div class="uf-controls"><button class="uf-btn secondary" id="or-next" type="button">Next example</button><button class="uf-btn secondary" id="or-reset" type="button">Reset</button></div><noscript><p>The interactive activity requires JavaScript. Use the static bar models and worked examples instead.</p></noscript></div>
<div class="warning"><strong>Common mistake:</strong> dividing by the denominator and multiplying by the numerator as if the given amount were the whole. Here the given amount is only a fractional part. Divide by the numerator, then multiply by the denominator.</div>
<div class="recap" id="prerequisite"><strong>Before you begin</strong><p>Recall unit and non-unit fractions of amounts and the inverse relationship between multiplication and division.</p></div>
</div>
<script>
(function(){
'use strict';
const examples=[['24',3,5],['9',1,4],['42',6,7],['63',7,8],['4.5',3,4],['12.4',4,5],['0.75',3,8],['84',7,9]];
// Store hundredths as integer units to avoid floating-point rounding.
function read(v){
 const s=String(v).trim(),m=s.match(/^(\d{0,6})(?:\.(\d{1,6}))?$/);
 if(!m||(!m[1]&&!m[2])||/[^0]/.test((m[2]||'').slice(2)))return null;
 return Number(m[1]||0)*100+Number((m[2]||'').slice(0,2).padEnd(2,'0'));
}
function fmtAmount(v){const q=Math.floor(v/100),r=v%100;return r?String(q)+'.'+String(r).padStart(2,'0').replace(/0$/,''):String(q);}
function model(raw,n,d){
 const known=read(raw);
 if(known===null||known<1||known>120000||![n,d].every(Number.isSafeInteger)||d<2||d>12||n<1||n>=d||known%n!==0)throw Error('Choose a positive known amount up to 1200, a proper fraction, and a known amount that divides exactly by the numerator to at most two decimal places.');
 return {known,n,d,share:known/n,whole:known/n*d};
}
function gradeShare(m,v){
 const a=read(v);if(a===null||a<=0)return {status:'retry',message:'Enter the positive value of one share, using an exact decimal if needed.'};
 if(a===m.share)return {status:'correct',message:'Correct. '+m.n+' equal share'+(m.n===1?'':'s')+' total '+fmtAmount(m.known)+', so one share has value '+fmtAmount(m.share)+'.'};
 if(a===m.whole)return {status:'retry',message:'That is the whole amount. First find the value of one share.'};
 if(a*m.d===m.known)return {status:'retry',message:'Divide the known amount by the numerator, not the denominator. The known amount represents only the highlighted shares.'};
 return {status:'retry',message:'Divide '+fmtAmount(m.known)+' by '+m.n+' to find one equal share.'};
}
function gradeWhole(m,v){
 const a=read(v);if(a===null||a<=0)return {status:'retry',message:'Enter the original whole amount.'};
 if(a===m.whole)return {status:'correct',message:'Correct. '+m.d+' equal shares of '+fmtAmount(m.share)+' give '+fmtAmount(m.whole)+'.'};
 if(a===m.share)return {status:'retry',message:'That is one share. Multiply it by the denominator to reconstruct the whole.'};
 if(a===m.known)return {status:'retry',message:'That is the given fractional amount, not the whole. The whole contains '+m.d+' equal shares.'};
 if(a===m.known*m.d)return {status:'retry',message:'Multiply the unit share by the denominator, not the original given fractional amount.'};
 return {status:'retry',message:'The whole contains '+m.d+' shares. Multiply '+fmtAmount(m.share)+' by '+m.d+'.'};
}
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
if(typeof module==='object'&&module.exports)module.exports={examples,read,fmtAmount,model,gradeShare,gradeWhole,tokens};
if(typeof document==='undefined')return;
function setup(){
 formatDisplays();if(typeof MutationObserver==='function')new MutationObserver(formatDisplays).observe(document.body,{subtree:true,childList:true,characterData:true});
 const panel=document.getElementById('or-explorer');if(!panel||panel.dataset.ready==='true')return;panel.dataset.ready='true';
 const get=id=>panel.querySelector('#or-'+id),known=get('known'),den=get('den'),num=get('num'),numout=get('numout'),loadForm=get('load-form'),loadFeedback=get('load-feedback'),screen=get('screen'),question=get('question'),modelBox=get('model'),knownLabel=get('known-label'),bar=get('bar'),wholeLabel=get('whole-label'),caption=get('caption'),shareCalc=get('share-calc'),shareForm=get('share-form'),shareInput=get('share'),shareFeedback=get('share-feedback'),step2=get('step2'),wholeCalc=get('whole-calc'),wholeInput=get('whole-input'),wholeForm=get('whole-form'),wholeFeedback=get('whole-feedback'),result=get('result'),inverse=get('inverse'),next=get('next'),reset=get('reset');
 let m=null,index=0,shareOK=false;
 function say(e,msg,status=''){e.textContent=msg;e.dataset.outcome=status;}
 function draw(stage){
  modelBox.style.setProperty('--d',String(m.d));modelBox.style.setProperty('--n',String(m.n));bar.style.setProperty('--d',String(m.d));
  knownLabel.textContent='Known amount = '+fmtAmount(m.known);wholeLabel.textContent='Original whole = '+(stage===2?fmtAmount(m.whole):'?');
  bar.replaceChildren();bar.setAttribute('aria-label',m.n+' of '+m.d+' equal shares has a known total of '+fmtAmount(m.known)+(stage?', each share equals '+fmtAmount(m.share):'')+(stage===2?', original whole equals '+fmtAmount(m.whole):''));
  for(let i=0;i<m.d;i++)bar.append(el('div','uf-segment'+(i<m.n?' chosen':''),stage?fmtAmount(m.share):'?'));
  caption.textContent=stage===2?'All '+m.d+' equal shares give the original whole.':stage===1?m.d+' equal shares, each of value '+fmtAmount(m.share)+'.':m.n+' of the '+m.d+' equal shares are known together.';
 }
 function clear2(){shareOK=false;step2.hidden=true;wholeInput.value='';wholeInput.removeAttribute('aria-invalid');result.replaceChildren();inverse.textContent='';say(wholeFeedback,'');}
 function clear(){m=null;screen.hidden=true;shareInput.value='';shareInput.removeAttribute('aria-invalid');say(shareFeedback,'');clear2();}
 function syncNum(){const max=Number(den.value)-1;num.max=String(max);num.value=String(Math.max(1,Math.min(Number(num.value),max)));numout.textContent=num.value;}
 function load(){
  clear();syncNum();try{m=model(known.value,Number(num.value),Number(den.value));}catch(e){say(loadFeedback,e.message,'retry');return;}
  screen.hidden=false;say(loadFeedback,'');question.replaceChildren();question.append(frac(m.n,m.d),document.createTextNode(' of the original amount is '+fmtAmount(m.known)+'. Find the original amount.'));
  shareCalc.textContent=fmtAmount(m.known)+' ÷ '+m.n+' =';draw(0);say(shareFeedback,'Find the value of one equal share.');
 }
 function stale(){syncNum();clear();say(loadFeedback,'Load the new known amount and fraction.');}
 loadForm.addEventListener('submit',ev=>{ev.preventDefault();load();});known.addEventListener('input',stale);den.addEventListener('change',stale);num.addEventListener('input',stale);
 shareInput.addEventListener('input',()=>{if(!m)return;shareInput.removeAttribute('aria-invalid');clear2();draw(0);say(shareFeedback,'Check your unit share.');});
 shareForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m)return;clear2();const g=gradeShare(m,shareInput.value);say(shareFeedback,g.message,g.status);draw(g.status==='correct'?1:0);
  if(g.status==='correct'){shareOK=true;shareInput.removeAttribute('aria-invalid');step2.hidden=false;wholeCalc.textContent=fmtAmount(m.share)+' × '+m.d+' =';say(wholeFeedback,'Multiply one share by the denominator.');}
  else shareInput.setAttribute('aria-invalid','true');
 });
 wholeInput.addEventListener('input',()=>{if(!m||!shareOK)return;wholeInput.removeAttribute('aria-invalid');result.replaceChildren();inverse.textContent='';draw(1);say(wholeFeedback,'Check the original whole amount.');});
 wholeForm.addEventListener('submit',ev=>{ev.preventDefault();if(!m||!shareOK)return;const g=gradeWhole(m,wholeInput.value);say(wholeFeedback,g.message,g.status);result.replaceChildren();inverse.textContent='';draw(g.status==='correct'?2:1);
  if(g.status==='correct'){wholeInput.removeAttribute('aria-invalid');result.textContent='Original whole = '+fmtAmount(m.whole);inverse.replaceChildren();inverse.append(document.createTextNode('Check: '),frac(m.n,m.d),document.createTextNode(' of '+fmtAmount(m.whole)+' = '+fmtAmount(m.known)+'.'));}
  else wholeInput.setAttribute('aria-invalid','true');
 });
 function choose(i){index=i;const [a,n,d]=examples[i];known.value=a;den.value=String(d);num.max=String(d-1);num.value=String(n);load();}
 next.addEventListener('click',()=>choose((index+1)%examples.length));reset.addEventListener('click',()=>choose(0));load();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();

</script>
