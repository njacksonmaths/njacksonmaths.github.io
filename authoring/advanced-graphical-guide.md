# Version 4: advanced graphical answers

All components use the existing skill Markdown format: `prompt`, `answer_type`, `answer`, `solution`, plus extra options. The user interface, progress checking and worked models are shared. The previous graphical answer guide remains the reference for basic graph types. All coordinate points are in mathematical units rather than screen pixels. Use sensible grid ranges/steps, particularly for geometry and approximations.

## Types at a glance

| answer_type | Core answer and options |
|---|---|
| axis_setup | answer.x and answer.y (label, min, max, tick); axis_rules, optional label_options; optional answer.points with plot_kind and plot_steps |
| best_fit_line | Two distinct points defining the model line; scatter_points, graph, fit_anchors, tolerance, minimum_span |
| comparative_bar_chart | Matrix of per-category series heights; categories, series, graph.y |
| stacked_bar_chart | Matrix of individual segment heights (not cumulative heights); categories, series, graph.y |
| back_to_back_stem_leaf | Rows of [left leaves, right leaves]; stems, sides, key |
| nonlinear_graph | Array of reference coordinates; graph, optional breaks, tolerance |
| transformation | Cyclic list of target vertices; source_polygon, graph, optional tolerance, vertex_labels, guide_objects |
| construction | List of expected geometric primitives; givens, graph, tools, tolerance, angle_tolerance, optional alternatives, compass_evidence, model_answer |

## Axis selection and scales

```yaml
- prompt: "Choose and label axes for a graph of time against distance."
  answer_type: axis_setup
  label_options: ["Time (minutes)", "Distance (km)", "Frequency", "Distance (m)"]
  answer:
    x: {label: "Time (minutes)", min: 0, max: 40, tick: 10}
    y: {label: "Distance (km)", min: 0, max: 10, tick: 2}
  axis_rules:
    x:
      labels: ["Time (minutes)", "Time (min)"]
      values: [0, 10, 20, 30, 40]
      allowed_ticks: [5, 10]
      min_intervals: 3
      max_intervals: 12
      min_utilisation: 0.55
    y:
      labels: ["Distance (km)"]
      values: [0, 3, 6, 8, 10]
      allowed_ticks: [1, 2]
      start_at_zero: true
  data_table:
    headers: ["Time (minutes)", "Distance (km)"]
    rows: [[0, 0], [10, 3], [20, 6], [30, 8], [40, 10]]
  solution: "Time belongs on x, distance on y. Many suitable scales are possible."
```

The reference answer is one acceptable model, not the only permitted axis scale. The six requirements are correct label, range and interval for each axis. Required data values must all fit, the number of equal intervals must be whole and within the permitted range, and the data span divided by the selected range must meet min_utilisation. Default interval limits are 3 and 15, and default utilisation is 0.5. For constant data, set min_utilisation to 0. If labels may be typed, omit label_options and specify accepted alternative spellings/abbreviations. Label matching is case-insensitive but does not infer units. Include accepted labels in label_options if using selections.

To combine axes selection with drawing a graph, add:
```yaml
  plot_kind: line_graph
  plot_steps: {x: 1, y: 1}
```
and add `points: [[0, 0], [10, 3], [20, 6], [30, 8], [40, 10]]` inside the existing answer object. Use plot_kind: scatter_plot to leave points unconnected. The points are placed on the pupil's selected axes, and both axis criteria and point coordinates are marked. plot_steps define the snapping precision independently of the numbered interval. The model shows one suitable complete graph. This combined control is for numeric line/scatter graphs, not automatically configurable histogram/category axes.

## Line of best fit

```yaml
- prompt: "Draw a reasonable line of best fit."
  answer_type: best_fit_line
  scatter_points: [[1, 22], [2, 31], [3, 36], [4, 49], [5, 55], [6, 64], [7, 66], [8, 83]]
  answer: [[1, 19], [8, 79]]
  fit_anchors: [1, 8]
  tolerance: 7
  minimum_span: 4
  graph:
    x: {min: 0, max: 9, step: 1, label: "Revision time (hours)"}
    y: {min: 0, max: 90, step: 1, tick: 10, label: "Test score (%)"}
  solution: "Draw a line that follows the trend through the middle of the points."
```

Any two points defining a line whose predicted y-values lie within tolerance of the model predictions at both anchor x-values are accepted. Set anchors near the left and right sides of the observed data and choose a defensible tolerance in y-units. minimum_span optionally requires pupils to choose two sufficiently separated x-values. Vertical lines are rejected for this component. This is an authored approximation to a subjective examiner judgement, not a claim that every suitable visual best-fit line must be the least-squares line. Use teacher review where needed.

## Comparative and stacked bar charts

```yaml
- prompt: "Draw a stacked bar chart for the survey."
  answer_type: stacked_bar_chart
  categories: ["Monday", "Tuesday", "Wednesday"]
  series: ["Bus", "Walk", "Car"]
  answer: [[5, 3, 2], [4, 5, 3], [6, 2, 4]]
  graph:
    x: {label: "Day"}
    y: {min: 0, max: 14, step: 1, label: "Frequency"}
  data_table:
    headers: ["Day", "Bus", "Walk", "Car"]
    rows: [["Monday", 5, 3, 2], ["Tuesday", 4, 5, 3], ["Wednesday", 6, 2, 4]]
  solution: "Use segment heights 5,3,2; 4,5,3; and 6,2,4."
```

For a comparative chart set answer_type: comparative_bar_chart with the same per-category matrix. Series order and colours are provided. For stacked charts learners choose a layer and drag its top to the relevant cumulative height or enter each layer's individual height. Lower layers must be set first. Each segment value is marked; blank is not zero. Provide a y-scale large enough for each total stack.

## Back-to-back stems and leaves

```yaml
- prompt: "Draw a back-to-back stem-and-leaf diagram for the data shown."
  answer_type: back_to_back_stem_leaf
  stems: [1, 2, 3]
  sides: ["Group A", "Group B"]
  answer:
    - [[7, 2], [1, 5]]
    - [[2, 2, 0], [3, 8]]
    - [[1], [1, 6]]
  key: "2 | 1 | 5 represents 12 in A and 15 in B"
  solution: "Keep all leaves, including repeats, with the smallest leaves nearest the stem."
```
Each answer row contains a left list in descending order and a right list in ascending order. Empty rows use an empty list. The checker distinguishes all correct but unsorted leaves. Stems, group labels and key are authored rather than assessed.

## Plotting nonlinear graphs

```yaml
- prompt: "Plot y = 4/x for x = −4, −2, −1, 1, 2, 4."
  answer_type: nonlinear_graph
  answer: [[-4,-1], [-2,-2], [-1,-4], [1,4], [2,2], [4,1]]
  breaks: [0]
  graph:
    x: {min: -5, max: 5, step: 1, label: "x"}
    y: {min: -5, max: 5, step: 1, label: "y"}
  solution: "Plot both branches. The function is undefined at x = 0."
```

For quadratics, cubics, exponentials, trigonometric graphs etc., author the sample coordinates and specify x-values in the prompt. Use tick and step separately when points require finer rounding, and set an absolute coordinate tolerance if required. The interface interpolates a smooth shape through the pupil's points (monotone piecewise cubic, with no unsupported extrapolation). It does not evaluate an arbitrary equation or grade a freehand curve. Explicit breaks separate branches at vertical asymptotes; no point may be placed at a break. The checker assesses the reference plotted coordinates rather than the smoothness of a hand-drawn curve. Include sufficient points to show the turning points and branches.

## Geometric transformations

```yaml
- prompt: "Reflect triangle ABC in the y-axis."
  answer_type: transformation
  source_polygon: [[-4,1], [-2,1], [-4,3]]
  answer: [[4,1], [2,1], [4,3]]
  guide_objects:
    - {kind: line, a: [0,-8], b: [0,8]}
  graph:
    x: {min: -8, max: 8, step: 1, label: "x"}
    y: {min: -8, max: 8, step: 1, label: "y"}
  solution: "Change each x-coordinate to its opposite."
```
The original is shown in grey and the image in blue. Equal physical units on both axes preserve angles and proportions. The pupil places vertices in boundary order; any cyclic starting vertex and either traversal direction are accepted. An unordered set of correct vertices with the wrong join order receives form feedback. Author transformed vertices for translations, rotations, reflections, enlargements (including negative scale factors) and sequences of transformations. Use optional guide_objects for mirror lines or centres. Custom vertex_labels may label the original. This tool assesses the resulting polygon rather than assessing whether each individual transformation step was performed.

## Straightedge and compass constructions

Each primitive is represented by a kind and mathematical points:
- point: `{kind: point, a: [x,y]}`
- segment: `{kind: segment, a: [x1,y1], b: [x2,y2]}` (endpoints interchangeable)
- line: same shape with kind: line; infinite line through the points
- ray: same shape with kind: ray; starts at a and continues through b
- circle: same shape with kind: circle; a is centre, b is any point on its circumference (different b with same radius is accepted)

```yaml
- prompt: "Construct the perpendicular bisector of AB."
  answer_type: construction
  givens:
    - {kind: segment, a: [3,4], b: [9,4], labels: ["A","B"]}
  answer:
    - {kind: line, a: [6,1], b: [6,8]}
  compass_evidence: {kind: perpendicular_bisector, a: [3,4], b: [9,4]}
  model_answer:
    - {kind: circle, a: [3,4], b: [3,8]}
    - {kind: circle, a: [9,4], b: [9,8]}
    - {kind: line, a: [6,1], b: [6,8]}
  tools: [circle, line, segment, point]
  graph:
    x: {min: 0, max: 12, step: 0.25, tick: 1, label: "x"}
    y: {min: 0, max: 10, step: 0.25, tick: 1, label: "y"}
  show_axes: false
  units: "cm"
  tolerance: 0.15
  angle_tolerance: 3
  solution: "Draw equal compass circles of radius greater than 3 cm and join their intersections."
```

The given objects are not student-made objects. Student chooses the tool and clicks the two defining points (one for point); numerical coordinate entry is an alternative. The digital compass draws full circles, rather than freely swept partial arcs. The ruler is a virtual straightedge with a mathematical reference scale; units are not physical measured centimetres on different screens. Equal-unit drawing is maintained. Optional show_grid: false hides background squares when show_axes: false. The scale and given diagram remain.

The checker matches expected segments, rays, points, circles or full lines, using coordinate/radius tolerance and angular tolerance (degrees for line/ray direction). By default extra auxiliary objects are allowed; set allow_extra: false to require exactly the specified objects. alternatives is an optional array of alternative complete expected primitive lists (e.g. mirrored SSS triangle where orientation is unrestricted). Model_answer optionally shows the authored construction marks in addition to final answer. Include them whenever compass evidence is mandatory, and check model_answer against the engine.

Two special optional flexible evidence rules are available:
- perpendicular_bisector: a and b endpoints. Two equal-radius circles centred at the endpoints must overlap (radius greater than half their distance).
- angle_bisector: vertex, arm1, arm2 as three points. A compass circle is centred at the vertex; two equal-radius overlapping circles must then be centred where that circle meets the two arms. The final ray/line must also match answer.

These evidence rules allow different valid radii. Other constructions, e.g. SSS triangles and loci represented by the supported primitive types, can be checked against expected objects/alternatives, but there is no universal examiner-style assessment of every possible construction method. The tools support final diagrams and the two special compass-evidence rules, not arbitrary proof, freehand arcs or protractor gestures.

## Test and deploy

Open advanced-graphical-preview.html offline. On a deployed skill, test pointer and keyboard input, labels, reset, marking and worked model. Use `node tests/answer-engine.test.cjs`, `node tests/graph-marking.test.cjs`, `node tests/advanced-graph-marking.test.cjs`, and `node tests/graph-controls.test.cjs`. The last test simulates DOM and canvas interactions, not visual browser rendering. The site continues to use GitHub Pages and Jekyll with no additional services.
