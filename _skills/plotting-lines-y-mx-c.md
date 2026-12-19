---
layout: skill
title: Plotting Lines of the Form y = mx + c
skill_id: skill-algebra--coordinates-and-straight-line-graphs--plotting-straight-line-graphs--plotting-lines-of-the-form-y-mx-c
objective: Plot straight-line graphs by using the y-intercept and gradient, or by substituting values of x.
video_id: ''
video_title: Plotting a straight line from its equation
video_plan:
- Recall plotting coordinates and the meaning of y = mx + c.
- Model positive and negative gradients using the y-intercept and a step in x.
- Show a table-of-values method as an alternative.
- Use a fractional gradient and address the difference between gradient and intercept.
- Pause for a pupil to plot a new line.
examples:
- heading: Positive gradient
  prompt: Draw y = 2x + 1.
  steps:
  - The y-intercept is 1, giving (0, 1).
  - 'Move right 1 and up 2 for a gradient of 2: (1, 3).'
  - Join and extend the two points.
  answer: Line through (0, 1) and (1, 3).
- heading: Negative gradient
  prompt: Draw y = −x + 3.
  steps:
  - Plot (0, 3).
  - Move right 1 and down 1 to (1, 2).
  - Join and extend the points.
  answer: Line through (0, 3) and (1, 2).
- heading: Fractional gradient
  prompt: Draw y = ½x − 2.
  steps:
  - Plot (0, −2).
  - Move right 2 and up 1 to (2, −1).
  - Join and extend the points.
  answer: Line through (0, −2) and (2, −1).
diagnostic:
- prompt: Which point is on y = 2x − 1?
  options:
  - text: (0, 1)
    correct: false
    feedback: Substitute x = 0; y = −1.
  - text: (1, 1)
    correct: true
    feedback: 2 × 1 − 1 = 1.
  - text: (2, 1)
    correct: false
    feedback: 2 × 2 − 1 = 3.
- prompt: What is the gradient of y = −3x + 2?
  options:
  - text: '2'
    correct: false
    feedback: 2 is the y-intercept.
  - text: '3'
    correct: false
    feedback: Keep the negative sign.
  - text: −3
    correct: true
    feedback: The coefficient of x is −3.
- prompt: What move represents a gradient of ½?
  options:
  - text: Right 1, up 2
    correct: false
    feedback: This is gradient 2.
  - text: Right 2, up 1
    correct: true
    feedback: Rise ÷ run = 1 ÷ 2.
  - text: Right 2, down 1
    correct: false
    feedback: This is gradient −½.
practice:
- heading: Positive and negative gradients
  items:
  - prompt: Draw y = x + 2.
    answer_type: straight_line
    answer:
    - - 0
      - 2
    - - 2
      - 4
    solution: The gradient is 1 and the intercept is 2. Plot (0, 2) and (2, 4), then extend the straight line.
    graph: &id001
      x:
        min: -6
        max: 6
        step: 1
        label: x
      y:
        min: -6
        max: 6
        step: 1
        label: y
  - prompt: Draw y = 2x − 1.
    answer_type: straight_line
    answer:
    - - 0
      - -1
    - - 2
      - 3
    solution: The gradient is 2 and the intercept is -1. Plot (0, -1) and (2, 3), then extend the straight
      line.
    graph: *id001
  - prompt: Draw y = −x + 3.
    answer_type: straight_line
    answer:
    - - 0
      - 3
    - - 2
      - 1
    solution: The gradient is -1 and the intercept is 3. Plot (0, 3) and (2, 1), then extend the straight line.
    graph: *id001
  - prompt: Draw y = -2x + 2.
    answer_type: straight_line
    answer:
    - - 0
      - 2
    - - 2
      - -2
    solution: The gradient is -2 and the intercept is 2. Plot (0, 2) and (2, -2), then extend the straight
      line.
    graph: *id001
- heading: Fractional gradients and intercepts
  items:
  - prompt: Draw y = ½x − 2.
    answer_type: straight_line
    answer:
    - - 0
      - -2
    - - 2
      - -1.0
    solution: The gradient is 0.5 and the intercept is -2. Plot (0, -2) and (2, -1.0), then extend the straight
      line.
    graph: *id001
  - prompt: Draw y = −½x + 1.
    answer_type: straight_line
    answer:
    - - 0
      - 1
    - - 2
      - 0.0
    solution: The gradient is -0.5 and the intercept is 1. Plot (0, 1) and (2, 0.0), then extend the straight
      line.
    graph: *id001
  - prompt: Draw y = 1.5x.
    answer_type: straight_line
    answer:
    - - 0
      - 0
    - - 2
      - 3.0
    solution: The gradient is 1.5 and the intercept is 0. Plot (0, 0) and (2, 3.0), then extend the straight
      line.
    graph: *id001
  - prompt: Draw y = 4.
    answer_type: straight_line
    answer:
    - - 0
      - 4
    - - 2
      - 4
    solution: The gradient is 0 and the intercept is 4. Plot (0, 4) and (2, 4), then extend the straight line.
    graph: *id001
challenge:
  prompt: A line passes through (−2, −1) and (4, 2). Draw the entire straight line.
  answer_type: straight_line
  answer:
  - - -2
    - -1
  - - 4
    - 2
  solution: Gradient = (2 − (−1)) ÷ (4 − (−2)) = ½; the y-intercept is 0. The line is y = ½x.
  graph: *id001
related:
- kind: Prerequisite
  title: Plotting Coordinates in Four Quadrants
  skill_id: skill-algebra--coordinates-and-straight-line-graphs--coordinates-and-midpoints--plotting-coordinates-in-four-quadrants
  description: Recall how to plot an ordered pair.
- kind: Next step
  title: Plotting Lines from Rearranged Equations
  skill_id: skill-algebra--coordinates-and-straight-line-graphs--plotting-straight-line-graphs--plotting-lines-from-rearranged-equations
  description: Rearrange into y = mx + c before plotting.
---

## Gradient and intercept

For **y = mx + c**, m is the gradient (change in y ÷ change in x) and c is the y-intercept. First plot (0, c), then use a second point by applying the gradient or substituting a value of x. Draw a straight line extending across the grid.

For a fractional gradient, use the denominator as the horizontal step and the numerator as the vertical step. A negative gradient falls from left to right.

<div class="tip"><strong>Remember:</strong> two distinct points determine a straight line. A correct line does not need to use the same points as the worked solution.</div>
