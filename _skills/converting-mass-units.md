---
layout: skill
title: Converting Mass Units
skill_id: skill-geometry-and-measures--measures-and-units--converting-length-mass-and-capacity--converting-mass-units
objective: Convert between milligrams, grams, kilograms and tonnes, including decimal and mixed-unit measurements.
hero:
  left: 1 kg
  right: 1,000 g
  caption: The key conversion
video_id: ''
video_title: Converting between metric units of mass
video_plan:
- Introduce mg, g, kg and tonnes using familiar objects.
- 'Show the conversion ladder: each adjacent step changes by a factor of 1,000.'
- Model 2.4 kg to g, 350 mg to g and 1.6 tonnes to kg.
- Explain how to combine mixed units and why a smaller unit gives a larger numerical value.
- 'Pause for a quick check: convert 75 g to kg.'
examples:
- heading: Kilograms to grams
  prompt: Convert 2.4 kg to g.
  steps:
  - A gram is smaller than a kilogram, so multiply by 1,000.
  - 2.4 × 1,000 = 2,400.
  answer: 2.4 kg = 2,400 g
  note: ''
- heading: Grams to kilograms
  prompt: Convert 350 g to kg.
  steps:
  - A kilogram is larger than a gram, so divide by 1,000.
  - 350 ÷ 1,000 = 0.35.
  answer: 350 g = 0.35 kg
  note: ''
- heading: Milligrams to grams
  prompt: Convert 85 mg to g.
  steps:
  - There are 1,000 mg in 1 g.
  - 85 ÷ 1,000 = 0.085.
  answer: 85 mg = 0.085 g
  note: ''
- heading: Tonnes to kilograms
  prompt: Convert 1.6 tonnes to kg.
  steps:
  - 1 tonne = 1,000 kg.
  - 1.6 × 1,000 = 1,600.
  answer: 1.6 tonnes = 1,600 kg
  note: ''
diagnostic:
- prompt: Convert 0.6 kg to g.
  options:
  - text: 6 g
    correct: false
    feedback: Multiply by 1,000, not 10.
  - text: 60 g
    correct: false
    feedback: Multiply by 1,000, not 100.
  - text: 600 g
    correct: true
    feedback: 'Correct: 0.6 × 1,000 = 600 g.'
  - text: 6,000 g
    correct: false
    feedback: You multiplied by 10,000 instead of 1,000.
- prompt: Convert 35 mg to g.
  options:
  - text: 0.035 g
    correct: true
    feedback: 'Correct: 35 ÷ 1,000 = 0.035 g.'
  - text: 0.35 g
    correct: false
    feedback: Divide by 1,000, not 100.
  - text: 35,000 g
    correct: false
    feedback: Grams are larger than milligrams, so divide.
  - text: 3.5 g
    correct: false
    feedback: Divide by 1,000, not 10.
- prompt: Convert 1 kg 45 g to grams.
  options:
  - text: 145 g
    correct: false
    feedback: 1 kg is 1,000 g, not 100 g.
  - text: 1,450 g
    correct: false
    feedback: 45 g is not 450 g.
  - text: 1,045 g
    correct: true
    feedback: 'Correct: 1,000 + 45 = 1,045 g.'
  - text: 46,000 g
    correct: false
    feedback: The 45 g is already in grams.
practice:
- heading: Fluency
  items:
  - prompt: Convert 6 kg to g.
    answer: 6000
    unit: g
    solution: 6 × 1,000 = 6,000 g.
  - prompt: Convert 8,000 g to kg.
    answer: 8
    unit: kg
    solution: 8,000 ÷ 1,000 = 8 kg.
  - prompt: Convert 4.7 kg to g.
    answer: 4700
    unit: g
    solution: 4.7 × 1,000 = 4,700 g.
  - prompt: Convert 920 g to kg.
    answer: 0.92
    unit: kg
    solution: 920 ÷ 1,000 = 0.92 kg.
- heading: Decimals and mixed units
  items:
  - prompt: Convert 0.09 g to mg.
    answer: 90
    unit: mg
    solution: 0.09 × 1,000 = 90 mg.
  - prompt: Convert 3,650 mg to g.
    answer: 3.65
    unit: g
    solution: 3,650 ÷ 1,000 = 3.65 g.
  - prompt: Convert 2 kg 175 g to g.
    answer: 2175
    unit: g
    solution: 2 × 1,000 + 175 = 2,175 g.
  - prompt: Convert 1.25 tonnes to kg.
    answer: 1250
    unit: kg
    solution: 1.25 × 1,000 = 1,250 kg.
- heading: Reasoning and application
  items:
  - prompt: Convert 2,750 kg to tonnes.
    answer: 2.75
    unit: tonnes
    solution: 2,750 ÷ 1,000 = 2.75 tonnes.
  - prompt: A parcel weighs 1 kg 35 g. Write its mass in kg.
    answer: 1.035
    unit: kg
    solution: 35 ÷ 1,000 = 0.035 kg; 1 + 0.035 = 1.035 kg.
  - prompt: Four bags each contain 625 g of rice. Find their total mass in kg.
    answer: 2.5
    unit: kg
    solution: 4 × 625 = 2,500 g; 2,500 ÷ 1,000 = 2.5 kg.
  - prompt: A recipe uses 1.8 kg of flour. 650 g is left. How many grams have been used?
    answer: 1150
    unit: g
    solution: 1.8 × 1,000 = 1,800 g; 1,800 − 650 = 1,150 g.
challenge:
  prompt: A delivery of 1.8 tonnes is divided equally among four pallets. The empty pallets each weigh 25 kg. Find the total mass of one loaded pallet in kg.
  answer: 475
  unit: kg
  solution: '1.8 tonnes = 1,800 kg.

    1,800 ÷ 4 = 450 kg of goods per pallet.

    450 + 25 = 475 kg.'
related:
- kind: Prerequisite
  skill_id: skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten
  title: Multiplying and Dividing by Powers of Ten
  description: Practise multiplying and dividing by 1,000.
- kind: Related skill
  skill_id: skill-geometry-and-measures--measures-and-units--converting-length-mass-and-capacity--converting-capacity-units
  title: Converting Capacity Units
  description: Apply the same reasoning to litres and millilitres.
- kind: Next skill
  skill_id: skill-geometry-and-measures--measures-and-units--converting-length-mass-and-capacity--comparing-measurements-in-different-units
  title: Comparing Measurements in Different Units
  description: Convert measures to the same unit before comparing.
---

<div class="knowledge-text">
<div class="recap" id="prerequisite"><strong>Before you start</strong><p>Recall how to multiply and divide numbers by 1,000.</p></div>
<p>Mass tells us how much matter an object contains. Metric units of mass include milligrams (mg), grams (g), kilograms (kg) and tonnes (t).</p>
<div class="diagram" role="img" aria-label="Kilograms to grams: multiply by 1,000; grams to kilograms: divide by 1,000.">
<div class="unit-box"><div class="unit">kg</div><span class="label">kilograms</span></div>
<div class="arrows"><div class="arrow right"><span>× 1,000 →</span></div><div class="arrow left"><span>← ÷ 1,000</span></div></div>
<div class="unit-box"><div class="unit">g</div><span class="label">grams</span></div>
</div>
<ul><li>1 tonne = 1,000 kg</li><li>1 kg = 1,000 g</li><li>1 g = 1,000 mg</li></ul>
<div class="tip"><strong>Sense check.</strong><p>When converting to a smaller unit, the numerical value is larger. When converting to a larger unit, it is smaller.</p></div>
<div class="warning"><strong>Common mistake:</strong> 0.5 kg is 500 g, not 50 g. A decimal fraction of a kilogram still needs multiplying by 1,000 to give grams.</div>
</div>
