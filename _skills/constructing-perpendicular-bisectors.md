---
layout: skill
title: Constructing Perpendicular Bisectors
skill_id: skill-geometry-and-measures--constructions-loci-and-bearings--perpendicular-and-angle-bisectors--constructing-perpendicular-bisectors
objective: Construct a perpendicular bisector with equal-radius compass circles and a straightedge.
video_id: ''
video_title: Constructing Perpendicular Bisectors
video_plan:
- Recall perpendicular lines and midpoints.
- Draw a segment and set a compass radius greater than half its length.
- Draw equal-radius arcs or circles at both endpoints.
- Join the intersections, leaving construction evidence visible.
examples:
- heading: Horizontal segment
  prompt: Construct a perpendicular bisector of a 6 cm horizontal segment.
  steps:
  - Set the compass radius to more than 3 cm.
  - Draw equal circles centred at both endpoints.
  - Join their two intersections.
  answer: A vertical line passing through the midpoint.
- heading: Any orientation
  prompt: Construct a perpendicular bisector of a sloping segment.
  steps:
  - Maintain the same compass radius at both endpoints.
  - Join the two points where the circles intersect.
  answer: A line at 90° to the segment through its midpoint.
diagnostic:
- prompt: The segment is 8 cm. Which compass radius is suitable?
  options:
  - text: 3 cm
    correct: false
    feedback: The circles will not intersect.
  - text: 5 cm
    correct: true
    feedback: 5 is more than half of 8.
- prompt: Should the compass setting change between endpoints?
  options:
  - text: 'Yes'
    correct: false
    feedback: Equal radii are required.
  - text: 'No'
    correct: true
    feedback: Keep the compass width unchanged.
- prompt: What does the perpendicular bisector do?
  options:
  - text: Meets at one endpoint
    correct: false
    feedback: It passes through the midpoint.
  - text: Crosses at the midpoint at 90°
    correct: true
    feedback: Correct.
practice:
- heading: Construct using digital compass and straightedge
  items:
  - prompt: Construct the perpendicular bisector of AB. Use the compass tool and then the straightedge.
    answer_type: construction
    answer:
    - &id003
      kind: line
      a:
      - 6
      - 1
      b:
      - 6
      - 8
    solution: Use compass circles of equal radius greater than 3 cm, centred at A and B. Join their intersections.
      The bisector is the vertical line x = 6.
    givens:
    - kind: segment
      a: &id001
      - 3
      - 4
      b: &id002
      - 9
      - 4
      labels:
      - A
      - B
    graph: &id004
      x:
        min: 0
        max: 12
        step: 0.25
        tick: 1
        label: x
      y:
        min: 0
        max: 10
        step: 0.25
        tick: 1
        label: y
    show_axes: false
    units: cm
    tools:
    - circle
    - line
    - segment
    - point
    tolerance: 0.15
    angle_tolerance: 3
    compass_evidence:
      kind: perpendicular_bisector
      a: *id001
      b: *id002
    model_answer:
    - kind: circle
      a: *id001
      b:
      - 3
      - 8
    - kind: circle
      a: *id002
      b:
      - 9
      - 8
    - *id003
  - prompt: Construct the perpendicular bisector of vertical segment AB.
    answer_type: construction
    answer:
    - &id007
      kind: line
      a:
      - 1
      - 5
      b:
      - 11
      - 5
    solution: Draw equal-radius circles centred at A and B, then join their intersections. The bisector is
      y = 5.
    givens:
    - kind: segment
      a: &id005
      - 6
      - 2
      b: &id006
      - 6
      - 8
      labels:
      - A
      - B
    graph: *id004
    show_axes: false
    units: cm
    tools:
    - circle
    - line
    - segment
    - point
    tolerance: 0.15
    angle_tolerance: 3
    compass_evidence:
      kind: perpendicular_bisector
      a: *id005
      b: *id006
    model_answer:
    - kind: circle
      a: *id005
      b:
      - 6
      - 6
    - kind: circle
      a: *id006
      b:
      - 6
      - 12
    - *id007
  - prompt: Construct the perpendicular bisector of AB.
    answer_type: construction
    answer:
    - &id010
      kind: line
      a:
      - 5
      - 1
      b:
      - 5
      - 9
    solution: The perpendicular bisector is x = 5. Use equal compass radii greater than 3 cm.
    givens:
    - kind: segment
      a: &id008
      - 2
      - 5
      b: &id009
      - 8
      - 5
      labels:
      - A
      - B
    graph: *id004
    show_axes: false
    units: cm
    tools:
    - circle
    - line
    - segment
    - point
    tolerance: 0.15
    angle_tolerance: 3
    compass_evidence:
      kind: perpendicular_bisector
      a: *id008
      b: *id009
    model_answer:
    - kind: circle
      a: *id008
      b:
      - 2
      - 9
    - kind: circle
      a: *id009
      b:
      - 8
      - 9
    - *id010
challenge:
  prompt: Construct the perpendicular bisector of the diagonal segment AB.
  answer_type: construction
  answer:
  - &id013
    kind: line
    a:
    - 2
    - 7
    b:
    - 8
    - 1
  solution: Its midpoint is (5, 4). The original gradient is 1, so the perpendicular bisector has gradient
    −1 and passes through (5, 4). The compass circles must overlap.
  givens:
  - kind: segment
    a: &id011
    - 3
    - 2
    b: &id012
    - 7
    - 6
    labels:
    - A
    - B
  graph: *id004
  show_axes: false
  units: cm
  tools:
  - circle
  - line
  - segment
  - point
  tolerance: 0.15
  angle_tolerance: 3
  compass_evidence:
    kind: perpendicular_bisector
    a: *id011
    b: *id012
  model_answer:
  - kind: circle
    a: *id011
    b:
    - 3
    - 5
  - kind: circle
    a: *id012
    b:
    - 7
    - 9
  - *id013
related: []
---

A perpendicular bisector crosses a line segment at its midpoint and at right angles. Draw equal-radius compass circles centred at both endpoints. The radius must exceed half the segment length. Use the straightedge tool to draw the line through their intersections. Keep the circles as construction evidence.
