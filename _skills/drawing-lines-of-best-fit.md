---
layout: skill
title: Drawing Lines of Best Fit
skill_id: skill-statistics--representing-data--scatter-graphs-and-correlation--drawing-lines-of-best-fit
objective: Draw a sensible straight line through the trend on a scatter graph, rather than connecting individual
  points.
video_id: ''
video_title: Drawing Lines of Best Fit
video_plan:
- Recognise positive and negative correlation.
- Model a line through the middle of a cloud of points.
- Discuss balancing points and avoiding influential outliers.
- Compare reasonable alternative lines.
examples:
- heading: Positive correlation
  prompt: A scatter graph shows an increasing trend.
  steps:
  - Draw a line following the general upward slope.
  - Aim to balance the points above and below.
  - Do not force the line through the origin.
  answer: A reasonable increasing trend line.
- heading: Negative correlation
  prompt: A scatter graph shows a decreasing trend.
  steps:
  - Draw a line falling from left to right.
  - Position it centrally through the data.
  answer: A reasonable decreasing trend line.
diagnostic:
- prompt: Should a best-fit line join each point?
  options:
  - text: 'Yes'
    correct: false
    feedback: That creates a zigzag, not a best-fit line.
  - text: 'No'
    correct: true
    feedback: Use a single line through the trend.
- prompt: What is the direction of a negatively correlated trend?
  options:
  - text: Upwards
    correct: false
    feedback: This would be positive.
  - text: Downwards
    correct: true
    feedback: Values generally decrease as x increases.
- prompt: Does every best-fit line have to pass through the origin?
  options:
  - text: 'Yes'
    correct: false
    feedback: Only if the data justify it.
  - text: 'No'
    correct: true
    feedback: Follow the trend of the data.
practice:
- heading: Positive and negative trends
  items:
  - prompt: Draw a line of best fit through the trend in the graph.
    answer_type: best_fit_line
    answer:
    - - 1
      - 7
    - - 6
      - 27
    solution: A reasonable trend line has gradient around 4 km per hour.
    scatter_points:
    - - 1
      - 8
    - - 2
      - 12
    - - 3
      - 13
    - - 4
      - 19
    - - 5
      - 22
    - - 6
      - 27
    graph:
      x:
        min: 0
        max: 7
        step: 1
        tick: 1
        label: Time (hours)
      y:
        min: 0
        max: 30
        step: 1
        tick: 5
        label: Distance (km)
    fit_anchors:
    - 1
    - 6
    tolerance: 3
    minimum_span: 3
  - prompt: Draw a reasonable line of best fit for the scatter graph. Select two points on your proposed line.
    answer_type: best_fit_line
    answer:
    - - 1
      - 19
    - - 8
      - 79
    solution: A reasonable line increases by about 60 percentage points over seven hours. It follows the trend
      through the middle of the points. The marking accepts nearby lines.
    scatter_points:
    - - 1
      - 22
    - - 2
      - 31
    - - 3
      - 36
    - - 4
      - 49
    - - 5
      - 55
    - - 6
      - 64
    - - 7
      - 66
    - - 8
      - 83
    graph:
      x:
        min: 0
        max: 9
        step: 1
        tick: 1
        label: Revision time (hours)
      y:
        min: 0
        max: 90
        step: 1
        tick: 10
        label: Test score (%)
    fit_anchors:
    - 1
    - 8
    tolerance: 7
    minimum_span: 4
  - prompt: Draw a reasonable line of best fit for the negative correlation.
    answer_type: best_fit_line
    answer:
    - - 1
      - 78
    - - 8
      - 24
    solution: The line slopes down from approximately (1, 78) to (8, 24); other nearby lines following the
      trend are acceptable.
    scatter_points:
    - - 1
      - 77
    - - 2
      - 72
    - - 3
      - 61
    - - 4
      - 58
    - - 5
      - 44
    - - 6
      - 39
    - - 7
      - 31
    - - 8
      - 23
    graph:
      x:
        min: 0
        max: 9
        step: 1
        tick: 1
        label: Age (years)
      y:
        min: 0
        max: 90
        step: 1
        tick: 10
        label: Value (£)
    fit_anchors:
    - 1
    - 8
    tolerance: 6
    minimum_span: 4
challenge:
  prompt: Draw a reasonable line of best fit, without joining individual dots.
  answer_type: best_fit_line
  answer:
  - - 1
    - 13
  - - 7
    - 41
  solution: An appropriate line follows the positive trend and has points roughly balanced either side.
  scatter_points:
  - - 1
    - 14
  - - 2
    - 19
  - - 3
    - 21
  - - 4
    - 24
  - - 5
    - 35
  - - 6
    - 36
  - - 7
    - 41
  graph:
    x:
      min: 0
      max: 8
      step: 1
      tick: 1
      label: Practice (hours)
    y:
      min: 0
      max: 50
      step: 1
      tick: 5
      label: Score
  fit_anchors:
  - 1
  - 7
  tolerance: 4
  minimum_span: 4
related: []
---

A line of best fit represents the overall tendency of the data. It need not pass through any particular point or the origin. Several lines may be reasonable. A line that follows the trend with points broadly balanced on either side is preferable.
