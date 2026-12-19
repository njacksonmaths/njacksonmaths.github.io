---
layout: skill
title: Drawing Histograms from Grouped Data
skill_id: skill-statistics--distributions--histograms--drawing-histograms-from-grouped-data
objective: Construct histograms with equal or unequal class widths by calculating frequency density and using
  continuous class boundaries.
video_id: ''
video_title: Drawing histograms using frequency density
video_plan:
- 'Distinguish a histogram from a bar chart: continuous intervals and area representing frequency.'
- Calculate class widths and frequency densities for equal widths.
- Model a table with unequal class widths.
- Draw touching bars with proportional widths and frequency-density heights.
- Address the common error of plotting frequency rather than frequency density.
examples:
- heading: Calculating a height
  prompt: A class is 0 ≤ t < 10 with frequency 25.
  steps:
  - Class width = 10 − 0 = 10.
  - Frequency density = 25 ÷ 10 = 2.5.
  - Draw a rectangle from 0 to 10 with height 2.5.
  answer: Frequency density = 2.5.
- heading: Unequal class widths
  prompt: The classes 0 ≤ t < 5 and 5 ≤ t < 15 each contain 20 observations.
  steps:
  - First width = 5; density = 20 ÷ 5 = 4.
  - Second width = 10; density = 20 ÷ 10 = 2.
  - Both bar areas are 20, even though their heights differ.
  answer: Heights 4 and 2.
- heading: Recovering frequency
  prompt: A bar has width 8 and height 3.
  steps:
  - Frequency is represented by area.
  - 'Multiply width by density: 8 × 3.'
  answer: Frequency = 24.
diagnostic:
- prompt: What is the frequency density for width 5 and frequency 20?
  options:
  - text: '100'
    correct: false
    feedback: Divide the frequency by width.
  - text: '4'
    correct: true
    feedback: 20 ÷ 5 = 4.
  - text: '0.25'
    correct: false
    feedback: Use frequency ÷ width, not the reverse.
- prompt: What represents frequency in a histogram?
  options:
  - text: Bar height
    correct: false
    feedback: Height represents frequency density.
  - text: Class width
    correct: false
    feedback: Width represents the class interval.
  - text: Bar area
    correct: true
    feedback: Area = width × frequency density.
- prompt: If two classes share a boundary, what should happen to the bars?
  options:
  - text: Leave a gap
    correct: false
    feedback: Continuous classes share a boundary.
  - text: The bars touch
    correct: true
    feedback: The bars use adjacent class intervals.
  - text: Both bars have equal width
    correct: false
    feedback: Widths depend on the class boundaries.
practice:
- heading: Equal class widths
  items:
  - prompt: Draw the histogram for the grouped journey times.
    answer_type: histogram
    answer:
    - 2.0
    - 3.0
    - 1.0
    solution: 'Class widths: 5, 5, 5. Frequency densities: 2.0, 3.0, 1.0. Bars are adjacent where the classes
      share a boundary.'
    intervals:
    - - 0
      - 5
    - - 5
      - 10
    - - 10
      - 15
    graph:
      x:
        min: 0
        max: 15
        step: 1
        label: Journey time (minutes)
        tick: 5
      y:
        min: 0
        max: 4
        step: 1
        label: Frequency density
        tick: 1
    data_table:
      headers:
      - Journey time (min)
      - Frequency
      rows:
      - - 0 ≤ t < 5
        - 10
      - - 5 ≤ t < 10
        - 15
      - - 10 ≤ t < 15
        - 5
  - prompt: Draw the histogram for the grouped journey times.
    answer_type: histogram
    answer:
    - 2.0
    - 4.0
    - 3.0
    solution: 'Class widths: 10, 10, 10. Frequency densities: 2.0, 4.0, 3.0. Bars are adjacent where the classes
      share a boundary.'
    intervals:
    - - 0
      - 10
    - - 10
      - 20
    - - 20
      - 30
    graph:
      x:
        min: 0
        max: 30
        step: 1
        label: Journey time (minutes)
        tick: 5
      y:
        min: 0
        max: 5
        step: 1
        label: Frequency density
        tick: 1
    data_table:
      headers:
      - Journey time (min)
      - Frequency
      rows:
      - - 0 ≤ t < 10
        - 20
      - - 10 ≤ t < 20
        - 40
      - - 20 ≤ t < 30
        - 30
- heading: Unequal class widths
  items:
  - prompt: Draw the histogram for the grouped journey times.
    answer_type: histogram
    answer:
    - 3.0
    - 2.0
    - 1.0
    solution: 'Class widths: 5, 10, 5. Frequency densities: 3.0, 2.0, 1.0. Bars are adjacent where the classes
      share a boundary.'
    intervals:
    - - 0
      - 5
    - - 5
      - 15
    - - 15
      - 20
    graph:
      x:
        min: 0
        max: 20
        step: 1
        label: Journey time (minutes)
        tick: 5
      y:
        min: 0
        max: 4
        step: 1
        label: Frequency density
        tick: 1
    data_table:
      headers:
      - Journey time (min)
      - Frequency
      rows:
      - - 0 ≤ t < 5
        - 15
      - - 5 ≤ t < 15
        - 20
      - - 15 ≤ t < 20
        - 5
  - prompt: Draw the histogram for the grouped journey times.
    answer_type: histogram
    answer:
    - 2.0
    - 3.0
    - 1.5
    - 1.0
    solution: 'Class widths: 10, 5, 10, 15. Frequency densities: 2.0, 3.0, 1.5, 1.0. Bars are adjacent where
      the classes share a boundary.'
    intervals:
    - - 0
      - 10
    - - 10
      - 15
    - - 15
      - 25
    - - 25
      - 40
    graph:
      x:
        min: 0
        max: 40
        step: 1
        label: Journey time (minutes)
        tick: 5
      y:
        min: 0
        max: 4
        step: 0.5
        label: Frequency density
        tick: 1
    data_table:
      headers:
      - Journey time (min)
      - Frequency
      rows:
      - - 0 ≤ t < 10
        - 20
      - - 10 ≤ t < 15
        - 15
      - - 15 ≤ t < 25
        - 15
      - - 25 ≤ t < 40
        - 15
  - prompt: Draw the histogram for the grouped journey times.
    answer_type: histogram
    answer:
    - 2.0
    - 3.5
    - 1.0
    - 1.5
    solution: 'Class widths: 5, 10, 5, 20. Frequency densities: 2.0, 3.5, 1.0, 1.5. Bars are adjacent where
      the classes share a boundary.'
    intervals:
    - - 0
      - 5
    - - 5
      - 15
    - - 15
      - 20
    - - 20
      - 40
    graph:
      x:
        min: 0
        max: 40
        step: 1
        label: Journey time (minutes)
        tick: 5
      y:
        min: 0
        max: 5
        step: 0.5
        label: Frequency density
        tick: 1
    data_table:
      headers:
      - Journey time (min)
      - Frequency
      rows:
      - - 0 ≤ t < 5
        - 10
      - - 5 ≤ t < 15
        - 35
      - - 15 ≤ t < 20
        - 5
      - - 20 ≤ t < 40
        - 30
challenge:
  prompt: Draw the histogram for the grouped journey times.
  answer_type: histogram
  answer:
  - 0.0
  - 3.0
  - 2.5
  solution: 'Class widths: 10, 10, 20. Frequency densities: 0.0, 3.0, 2.5. Bars are adjacent where the classes
    share a boundary.'
  intervals:
  - - 0
    - 10
  - - 10
    - 20
  - - 20
    - 40
  graph:
    x:
      min: 0
      max: 40
      step: 1
      label: Journey time (minutes)
      tick: 5
    y:
      min: 0
      max: 4
      step: 0.5
      label: Frequency density
      tick: 1
  data_table:
    headers:
    - Journey time (min)
    - Frequency
    rows:
    - - 0 ≤ t < 10
      - 0
    - - 10 ≤ t < 20
      - 30
    - - 20 ≤ t < 40
      - 50
related: []
---

## Frequency density

A histogram represents continuous grouped data. **Class width** is the upper boundary minus the lower boundary; **frequency density = frequency ÷ class width**.

Draw each rectangle using the actual class boundaries on the horizontal axis and the frequency density as its height. The area of each rectangle represents the frequency. Adjacent classes have touching bars.

<div class="tip"><strong>Check:</strong> with unequal class widths, two classes may have the same frequency but different bar heights. A zero-frequency class has zero height; enter 0 explicitly.</div>
