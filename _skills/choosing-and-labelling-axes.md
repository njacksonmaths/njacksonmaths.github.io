---
layout: skill
title: Choosing and Labelling Axes
skill_id: skill-statistics--representing-data--line-graphs-and-time-series--choosing-and-labelling-axes
objective: Choose which variable to place on each axis and select sensible scales and labels, including units.
video_id: ''
video_title: Choosing and Labelling Axes
video_plan:
- Model independent and dependent variables.
- Find minimum and maximum values.
- Choose equal numerical steps and label units.
- Compare inefficient and appropriate scales.
examples:
- heading: Labels
  prompt: A plant’s height is measured every two days.
  steps:
  - Time is the horizontal variable.
  - Height is the vertical variable.
  - 'Include units: days and centimetres.'
  answer: Time (days); Height (cm).
- heading: Choosing scales
  prompt: Heights range from 4 to 18 cm.
  steps:
  - Use a scale that includes all the values.
  - A range from 0 to 20 using steps of 2 is readable and efficient.
  answer: 0–20 cm, marked every 2 cm.
diagnostic:
- prompt: Which label should be on the horizontal axis of a graph of distance over time?
  options:
  - text: Time (minutes)
    correct: true
    feedback: Time is the independent variable.
  - text: Distance (km)
    correct: false
    feedback: Distance is plotted vertically.
  - text: Frequency
    correct: false
    feedback: This is not a frequency chart.
- prompt: Which scale contains scores from 12 to 91?
  options:
  - text: 0 to 80
    correct: false
    feedback: 91 is outside the scale.
  - text: 0 to 100
    correct: true
    feedback: All values fit.
  - text: 0 to 1000
    correct: false
    feedback: This uses only a small part of the scale.
- prompt: Which markings have a constant interval?
  options:
  - text: 0, 5, 12, 15
    correct: false
    feedback: The gaps differ.
  - text: 0, 5, 10, 15
    correct: true
    feedback: Each gap is 5.
  - text: 0, 10, 15, 30
    correct: false
    feedback: The gaps differ.
practice:
- heading: Choose labels and scales
  items:
  - prompt: Choose suitable axes for a graph of a plant’s height over time. Use days on the horizontal axis.
    answer_type: axis_setup
    answer:
      x:
        min: 0
        max: 10
        step: 2
        tick: 2
        label: Time (days)
      y:
        min: 0
        max: 20
        step: 2
        tick: 2
        label: Height (cm)
    solution: Use time on the horizontal axis and height on the vertical axis. The model uses steps of 2; other
      efficient permitted scales are accepted.
    label_options:
    - Time (days)
    - Height (cm)
    - Height (m)
    - Frequency
    axis_rules:
      x:
        labels:
        - Time (days)
        values:
        - 0
        - 2
        - 4
        - 6
        - 8
        - 10
        allowed_ticks:
        - 1
        - 2
        - 5
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
      y:
        labels:
        - Height (cm)
        values:
        - 4
        - 6
        - 9
        - 12
        - 16
        - 18
        allowed_ticks:
        - 2
        - 5
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
    data_table:
      headers:
      - Time (days)
      - Height (cm)
      rows:
      - - 0
        - 4
      - - 2
        - 6
      - - 4
        - 9
      - - 6
        - 12
      - - 8
        - 16
      - - 10
        - 18
  - prompt: Choose axes for distance travelled against time. Use time on the horizontal axis.
    answer_type: axis_setup
    answer:
      x:
        min: 0
        max: 40
        step: 10
        tick: 10
        label: Time (minutes)
      y:
        min: 0
        max: 10
        step: 2
        tick: 2
        label: Distance (km)
    solution: Use time horizontally and distance vertically. The scales should include all values and use most
      of the grid.
    label_options:
    - Time (minutes)
    - Distance (km)
    - Distance (m)
    - Frequency
    axis_rules:
      x:
        labels:
        - Time (minutes)
        values:
        - 0
        - 10
        - 20
        - 30
        - 40
        allowed_ticks:
        - 5
        - 10
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
      y:
        labels:
        - Distance (km)
        values:
        - 0
        - 3
        - 6
        - 8
        - 10
        allowed_ticks:
        - 1
        - 2
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
    data_table:
      headers:
      - Time (minutes)
      - Distance (km)
      rows:
      - - 0
        - 0
      - - 10
        - 3
      - - 20
        - 6
      - - 30
        - 8
      - - 40
        - 10
  - prompt: Choose and label axes for a scatter graph of revision time against test score. Put revision time
      on the horizontal axis.
    answer_type: axis_setup
    answer:
      x:
        min: 0
        max: 5
        step: 1
        tick: 1
        label: Revision time (hours)
      y:
        min: 0
        max: 100
        step: 10
        tick: 10
        label: Test score (%)
    solution: A suitable horizontal scale is 0–5 hours in steps of 1. A suitable vertical scale is 0–100% in
      steps of 10. Other efficient scales are accepted.
    label_options:
    - Test score (%)
    - Revision time (hours)
    - Time (minutes)
    - Frequency
    axis_rules:
      x:
        labels:
        - Revision time (hours)
        values:
        - 1
        - 2
        - 3
        - 4
        - 5
        allowed_ticks:
        - 0.5
        - 1
        - 2
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
      y:
        labels:
        - Test score (%)
        values:
        - 25
        - 38
        - 49
        - 67
        - 81
        allowed_ticks:
        - 10
        - 20
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
    data_table:
      headers:
      - Revision time (hours)
      - Test score (%)
      rows:
      - - 1
        - 25
      - - 2
        - 38
      - - 3
        - 49
      - - 4
        - 67
      - - 5
        - 81
  - prompt: Choose and label the axes, then plot and join the plant height data.
    answer_type: axis_setup
    answer:
      x:
        min: 0
        max: 10
        step: 2
        tick: 2
        label: Time (days)
      y:
        min: 0
        max: 20
        step: 2
        tick: 2
        label: Height (cm)
      points:
      - - 0
        - 4
      - - 2
        - 6
      - - 4
        - 9
      - - 6
        - 12
      - - 8
        - 16
      - - 10
        - 18
    solution: One efficient scale uses time from 0 to 10 days in steps of 2 and height from 0 to 20 cm in steps
      of 2. Plot each of the six data pairs and join them in time order.
    label_options:
    - Time (days)
    - Height (cm)
    - Height (m)
    - Frequency
    axis_rules:
      x:
        labels:
        - Time (days)
        values:
        - 0
        - 2
        - 4
        - 6
        - 8
        - 10
        allowed_ticks:
        - 1
        - 2
        - 5
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
      y:
        labels:
        - Height (cm)
        values:
        - 4
        - 6
        - 9
        - 12
        - 16
        - 18
        allowed_ticks:
        - 2
        - 5
        min_intervals: 3
        max_intervals: 12
        min_utilisation: 0.55
    data_table:
      headers:
      - Time (days)
      - Height (cm)
      rows:
      - - 0
        - 4
      - - 2
        - 6
      - - 4
        - 9
      - - 6
        - 12
      - - 8
        - 16
      - - 10
        - 18
    plot_steps:
      x: 1
      y: 1
    plot_kind: line_graph
challenge:
  prompt: Select and label axes for the mass of objects against their volume. Place volume on the horizontal
    axis.
  answer_type: axis_setup
  answer:
    x:
      min: 0
      max: 50
      step: 10
      tick: 10
      label: Volume (cm³)
    y:
      min: 0
      max: 120
      step: 20
      tick: 20
      label: Mass (g)
  solution: An appropriate scale covers 10–50 cm³ and 21–103 g. The model starts at zero and uses multiples
    of 10 and 20.
  label_options:
  - Volume (cm³)
  - Mass (g)
  - Mass (kg)
  - Density
  axis_rules:
    x:
      labels:
      - Volume (cm³)
      values:
      - 10
      - 20
      - 30
      - 40
      - 50
      allowed_ticks:
      - 5
      - 10
      min_intervals: 3
      max_intervals: 12
      min_utilisation: 0.55
    y:
      labels:
      - Mass (g)
      values:
      - 21
      - 42
      - 61
      - 82
      - 103
      allowed_ticks:
      - 10
      - 20
      min_intervals: 3
      max_intervals: 12
      min_utilisation: 0.55
  data_table:
    headers:
    - Volume (cm³)
    - Mass (g)
    rows:
    - - 10
      - 21
    - - 20
      - 42
    - - 30
      - 61
    - - 40
      - 82
    - - 50
      - 103
related: []
---

An axis label names the variable and its unit. The independent variable usually goes on the horizontal axis. Use constant intervals and select a range covering all data without wasting most of the graph. More than one suitable scale is often possible.
