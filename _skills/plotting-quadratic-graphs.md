---
layout: skill
title: Plotting Quadratic Graphs
skill_id: skill-algebra--non-linear-graphs--quadratic-graphs--plotting-quadratic-graphs
objective: Construct a quadratic graph by substituting a range of x-values and plotting the corresponding coordinates.
video_id: ''
video_title: Plotting Quadratic Graphs
video_plan:
- Recall substituting negative numbers into powers.
- Complete a table of values.
- Plot the vertex and symmetrical pairs.
- Draw a smooth curve rather than straight segments.
examples:
- heading: Simple quadratic
  prompt: Plot y = x² for x = −2 to 2.
  steps:
  - Square each x-value.
  - The y-values are 4, 1, 0, 1, 4.
  - Plot the points and draw a smooth U-shaped curve.
  answer: Vertex (0, 0).
- heading: Shifted quadratic
  prompt: Plot y = x² − 1.
  steps:
  - Subtract 1 from each square.
  - At x = 0, y = −1.
  - The points at x = −1 and x = 1 both have y = 0.
  answer: Vertex (0, −1), roots −1 and 1.
diagnostic:
- prompt: What is (−3)²?
  options:
  - text: −9
    correct: false
    feedback: Multiplying two negatives gives positive.
  - text: '9'
    correct: true
    feedback: Correct.
- prompt: What is the y-value when x = 2 in y = x² − 1?
  options:
  - text: '3'
    correct: true
    feedback: 4 − 1 = 3.
  - text: '1'
    correct: false
    feedback: Square before subtracting.
- prompt: Which shape does y = −x² produce?
  options:
  - text: Upward opening
    correct: false
    feedback: The negative sign reflects the parabola.
  - text: Downward opening
    correct: true
    feedback: Correct.
practice:
- heading: Plot by substitution
  items:
  - prompt: Plot y = x² − 1 for x = −3, −2, −1, 0, 1, 2, 3.
    answer_type: nonlinear_graph
    answer:
    - - -3
      - 8
    - - -2
      - 3
    - - -1
      - 0
    - - 0
      - -1
    - - 1
      - 0
    - - 2
      - 3
    - - 3
      - 8
    solution: Substitute each x. The vertex is (0, −1); the graph is symmetric about the y-axis.
    graph:
      x:
        min: -4
        max: 4
        step: 1
        tick: 1
        label: x
      y:
        min: -2
        max: 10
        step: 1
        tick: 1
        label: y
  - prompt: Plot y = −x² + 4 for integer x from −3 to 3.
    answer_type: nonlinear_graph
    answer:
    - - -3
      - -5
    - - -2
      - 0
    - - -1
      - 3
    - - 0
      - 4
    - - 1
      - 3
    - - 2
      - 0
    - - 3
      - -5
    solution: The graph opens downwards, with maximum at (0, 4) and roots x = −2 and x = 2.
    graph:
      x:
        min: -4
        max: 4
        step: 1
        tick: 1
        label: x
      y:
        min: -6
        max: 6
        step: 1
        tick: 1
        label: y
  - prompt: Plot y = x² + 2x for integer x from −4 to 2.
    answer_type: nonlinear_graph
    answer:
    - - -4
      - 8
    - - -3
      - 3
    - - -2
      - 0
    - - -1
      - -1
    - - 0
      - 0
    - - 1
      - 3
    - - 2
      - 8
    solution: The vertex is (−1, −1); the roots are x = −2 and x = 0.
    graph:
      x:
        min: -5
        max: 3
        step: 1
        tick: 1
        label: x
      y:
        min: -3
        max: 10
        step: 1
        tick: 1
        label: y
challenge:
  prompt: Plot y = (x − 1)² − 4 for integer x from −2 to 4.
  answer_type: nonlinear_graph
  answer:
  - - -2
    - 5
  - - -1
    - 0
  - - 0
    - -3
  - - 1
    - -4
  - - 2
    - -3
  - - 3
    - 0
  - - 4
    - 5
  solution: The vertex is (1, −4), with roots −1 and 3.
  graph:
    x:
      min: -3
      max: 5
      step: 1
      tick: 1
      label: x
    y:
      min: -5
      max: 6
      step: 1
      tick: 1
      label: y
related: []
---

Evaluate the equation at each chosen x-value. Plot each ordered pair and draw a smooth curve through the points. The vertex is the minimum or maximum point, and the graph has a line of symmetry.
