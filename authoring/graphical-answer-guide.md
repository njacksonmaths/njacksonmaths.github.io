# Authoring graphical questions in njacksonmaths v3

Use the existing `practice.items` or `challenge` question schema. Add an answer_type and the reference mathematical coordinates/values. All ten graphical controls and checking rules are shared across skill pages. No custom page JavaScript is required.

## Core example: straight-line graphs

```yaml
- prompt: "Draw y = 2x + 1."
  answer_type: straight_line
  answer: [[0, 1], [2, 5]]
  graph:
    x: {min: -6, max: 6, step: 1, label: "x"}
    y: {min: -6, max: 6, step: 1, label: "y"}
  solution: "The gradient is 2 and the y-intercept is 1. Plot (0, 1) and (2, 5), then extend the line."
```

The two reference points define the entire line. Learners can select any two distinct grid points on that same line. The control draws the infinite line clipped to the grid. The checker handles positive, negative and fractional gradients, as well as vertical and horizontal lines. One correct point earns partial feedback; a missing or duplicate second point is invalid. Reference line comparisons are exact, not pixel-based. Choose a grid which contains at least two distinct snappable points on the line. Use a sufficiently fine snap step for fractional coordinates.

## Configure axes and data tables

For all x/y plots and charts, set `graph.x` and `graph.y` independently.

- min, max: mathematical endpoints of the axis (max must exceed min).
- step: snap interval or allowed input increment, e.g. 0.5.
- tick: visible tick/grid interval; defaults to step. This can be larger than step. The interface may skip some printed tick labels on narrow screens to preserve legibility.
- label: axis label and unit, e.g. "Time (minutes)".
- On four-quadrant coordinate grids, numbers appear beside the intersecting x- and y-axes, with a single origin label. Statistical diagrams retain their conventional edge-axis layout.
- Keep grids manageable (at most 400 snap intervals and 100 tick intervals). Use tick values, categories and labels suitable for mobile.
- Coordinate answers in YAML are numbers, not text fractions; use a terminating decimal and a matching step for fractional plot locations.
- Optional `tolerance` is absolute mathematical tolerance per coordinate or height for statistical plots; default exact. It is not used for straight-line marking. Choose a defensible tolerance; the grid still constrains inputs. Pie charts also have optional `total_tolerance` for the 360-degree total.

A `data_table` displays source data above the chart. It is separate from the reference answer. Define `headers` and `rows`, and optionally `caption`. Always use data visible in the prompt or table. For example:

```yaml
data_table:
  headers: ["Time (minutes)", "Frequency"]
  rows:
    - ["0 ≤ t < 10", 20]
    - ["10 ≤ t < 15", 15]
```

## Answer type reference

| answer_type | Reference answer | Additional fields and marking |
|---|---|---|
| straight_line | [[0,1],[2,5]] | Two distinct reference points. Any two distinct points on the same line accepted. |
| scatter_plot | [[1,20],[2,35],[2,45]] | graph.x and graph.y. Order-independent point set, no lines; repeated x values allowed. |
| line_graph | [[0,6],[2,9],[4,12]] | graph.x and graph.y. Plots joined automatically in ascending x order. One y per x. |
| frequency_polygon | [[5,4],[15,8],[25,10]] | Same plot control; author the class midpoints, not boundaries. |
| cumulative_frequency | [[0,0],[10,5],[20,13]] | Author lower starting boundary and upper class boundaries, with cumulative totals. Connects points with straight segments. |
| bar_chart | [6,3,8] | categories: ["A","B","C"]; graph.y.min: 0; graph.y.label: "Frequency". Order follows categories. Mark individual heights. |
| histogram | [2,3,1.5] | intervals: [[0,10],[10,15],[15,25]]; graph.x, graph.y; vertical axis starts at 0. Mark frequency densities; draw actual class widths. |
| pie_chart | [90,120,150] | categories: ["A","B","C"]; angles in degrees in category order, exactly 360 in total. A tolerance for rounding can be explicitly specified with tolerance and total_tolerance. |
| box_plot | [3,7,10,16,20] | graph.x; ordered minimum, LQ, median, UQ, maximum. |
| stem_leaf | [[4,4,7],[],[0,2,5]] | stems: [1,2,3]; key: "1 \| 4 represents 14". One ascending list per stem; duplicates retained; use [] for empty rows. |

### Worked example: histogram

```yaml
- prompt: "Draw a histogram of the grouped times."
  answer_type: histogram
  intervals: [[0, 10], [10, 15], [15, 25], [25, 40]]
  answer: [2, 3, 1.5, 1]
  graph:
    x: {min: 0, max: 40, step: 5, label: "Time (minutes)"}
    y: {min: 0, max: 4, step: 0.5, tick: 1, label: "Frequency density"}
  data_table:
    headers: ["Time (minutes)", "Frequency"]
    rows:
      - ["0 ≤ t < 10", 20]
      - ["10 ≤ t < 15", 15]
      - ["15 ≤ t < 25", 15]
      - ["25 ≤ t < 40", 15]
  solution: "Divide frequency by class width: 2, 3, 1.5, 1."
```

The control uses the actual class boundaries, draws adjacent rectangles, and lets the learner click/drag the heights or enter numbers through keyboard fields. Zero is a valid explicitly entered height; a blank field is not zero. Class intervals must be ordered and non-overlapping. The UI does not calculate the densities for the pupil.

## Input and feedback

Graphical questions appear full width. Canvas controls use mathematical coordinates, not pixels, in the checker. Keyboard alternatives are provided for plotting points and heights; pie charts are built from entered angles, box plots from selecting and placing five markers or entering their values, and stem-and-leaf diagrams from entered leaves. Partial feedback counts correctly plotted points, heights, sectors, summary values or leaf rows; it does not reveal the remaining correct positions. Reveal the worked solution to see a read-only model diagram as well as the explanation.

The authored axes, category order, class boundaries, colour scheme, chart type, stem values and key are provided rather than assessed. Connected graphs automatically join points, and cumulative-frequency graphs use piecewise straight connections rather than a hand-drawn smooth curve. Pie angles are entered numerically rather than measured with a virtual protractor. v4 adds separate controls for axis choice, best-fit lines, stacked/comparative bar charts, back-to-back stem-and-leaf, nonlinear graphs, transformations and constructions: see advanced-graphical-guide.md. Pictograms and arbitrary freehand drawings still require teacher-reviewed tasks or additional dedicated controls.

## Testing a new question

1. Create the YAML and verify the mathematical answer independently.
2. Use the same answer to check the model and make sure it fits the axes, including all snap intervals.
3. Try at least one valid alternative (e.g. different points on a straight line), a plausible misconception and an incomplete diagram.
4. On the deployed webpage check mouse, touch and keyboard interaction, readability of axis labels, model solution and resets.
5. Use the standalone `graphical-answer-preview.html` to try all 14 examples without Jekyll or external services.
6. Run `node tests/answer-engine.test.cjs`, `node tests/graph-marking.test.cjs`, and `node tests/graph-controls.test.cjs` locally. The last test exercises DOM/canvas event handlers using a test double, not a real browser.
