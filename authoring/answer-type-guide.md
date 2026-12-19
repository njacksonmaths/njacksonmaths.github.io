# Answer types and marking rules

Put these fields inside a practice item, challenge, or individual part. All questions still have a prompt and a worked solution; the checker is selected by answer_type. If omitted, the default is a numerical answer (compatible with v1). No page-specific JavaScript is needed.

## Example: expanded and simplified algebra

```yaml
- prompt: "Expand and simplify (x + 2)(x + 3)."
  answer_type: algebra
  answer: "x^2+5x+6"
  required_form: expanded
  variables: [x]
  misconceptions:
    - answer: "x^2+6"
      feedback: "Include both cross-products."
  solution: "x² + 3x + 2x + 6 = x² + 5x + 6."
```

This accepts reordered terms; the original brackets and uncollected like terms receive form feedback rather than a correct mark. A wrong expression matching a misconception receives the specified feedback.

## Answer type reference

Quote expressions, fractions, ratios and equations in YAML. Use numbers for exact terminating decimal answers, or quote them for exact large values. Use strings for expressions to preserve notation. The following examples are the fields inside a question; include a prompt and solution for each.

| answer_type | Example answer | Optional fields / conventions |
|---|---|---|
| number | 2500 or "0.125" | unit: "g"; tolerance: 0.01 (absolute; only use deliberately); allow_expression: true accepts exact rational calculations |
| integer | 12 | As number; use an integer-valued expected answer |
| decimal | 0.35 | As number; decimal_places: 2 if trailing zeros matter |
| rounded | 2.5 | decimal_places: 2 (2.50); or significant_figures: 3. Expected answer is already rounded. Trailing zeros in an integer can be ambiguous and are not strictly enforced |
| fraction | "3/4" | required_form: fraction / simplest_form / mixed_number; omit to accept any equivalent rational value |
| percentage | 35 | Represents 35%, not 0.35; unit: "%" prints the sign; required_form: percent asks for a sign unless supplied as unit |
| ratio | "2:3" | required_form: simplest_form; otherwise proportional ordered ratios accepted; supports three or more parts |
| standard_form | 320000 | Requires a × 10^n, 1 ≤ abs(a) < 10; allow_e_notation: true allows 3.2e5 |
| surd | "2sqrt(2)" | required_form: simplified_surd; exact square-root arithmetic with rational coefficients; no decimal approximations |
| algebra | "x^2+5x+6" | variables: [x]; required_form: expanded / expanded_and_collected / simplified / factorised / fully_factorised; omit for mathematical equivalence |
| equation | "y=2x+3" | subject: y; required_form: subject_left to insist on left; polynomial relations compared up to nonzero constant scale |
| inequality | "2<x<=5" | variable: x (default); linear single-variable inequalities, including chained intervals |
| solution_set | [2, 3] | Unordered exact numerical/surd solutions; use quoted strings for fractions/surds. Commas or 'or' separate input values |
| coordinate | [3, -2] | Ordered rational components, optional tolerance |
| vector | [2, 6] | Ordered rational components, supports other dimensions |
| bearing | 65 | Three-figure value, e.g. 065; unit: "°"; required_form: value_only relaxes format |
| text | "isosceles" | accepted: ["alternative wording"]; case- and whitespace-normalised, not semantic marking |
| choice | "Rhombus" | choices: ["Rectangle", "Rhombus", "Kite"] |
| number_line | "x>=2" | variable: x; grid: {min: -5, max: 5}; one endpoint, ray direction and open/closed circle only |
| coordinate_plot | [[-2, 1], [3, -2]] | grid: {min: -5, max: 5, step: 1}; unordered plotted points; grid limits shared for x and y; 30 intervals max |
| multi_part | (use parts instead) | Each part is an answer spec with label. Overall and part-level feedback |
| table | (use parts instead) | Same component as multi_part; list table cells as labelled parts |

Use `unit` to show a unit next to the answer box rather than requiring the student to enter it; for percentage/bearing, a typed symbol is also accepted. Numerical answers without allow_expression expect a value, not a calculation. The ordinary text field accepts ASCII notation, Unicode common operators and superscripts, implicit multiplication and parentheses. For fractions enter 3/4; mixed numbers enter 1 1/2; powers x^2; square roots sqrt(2). The optional maths editor is an additional input method, not a separate checker.

## Multipart example

```yaml
- prompt: "Complete the equivalent values for 25%."
  answer_type: multi_part
  parts:
    - label: "Decimal"
      answer_type: number
      answer: 0.25
    - label: "Fraction in simplest form"
      answer_type: fraction
      answer: "1/4"
      required_form: simplest_form
  solution: "25% = 0.25 = 1/4."
```

## Domains and scope

For rational algebra, original domains matter. For instance, cancelling x in (x²+x)/x is only valid for x ≠ 0. Specify `domain_nonzero: ["x"]` when the question explicitly establishes that restriction. Supported equivalent denominator restrictions are checked conservatively; an uncertain comparison receives an unable-to-check result. Use explicit variables for algebra questions. Do not use this small bounded engine for general functions (trigonometry, logs, calculus), arbitrary equation equivalence, or full symbolic domains. Use the worked solution or teacher marking instead. v3 supports ten graph/diagram types; see graphical-answer-guide.md. v4 adds eight advanced types; see advanced-graphical-guide.md. Extended reasoning/proofs, unrestricted freehand constructions and arbitrary symbolic functions require additional components.

## Feedback and testing

- Correct: mathematically correct, including any required form.
- Correct value, wrong form: revise the representation as instructed.
- Partial: some components, parts, plotted points or solutions are correct.
- Incorrect: try again; known misconception feedback can replace the generic message.
- Invalid: empty or unreadable input.
- Unable: marking cannot resolve the comparison reliably.

These are formative resources, not secure assessments: question answers are in the public webpage's data. Add at least one correct, one plausible incorrect, and (where appropriate) one equivalent-but-wrong-form example to your checks before publishing. The offline test is `node tests/answer-engine.test.cjs`. Open `authoring/answer-engine-preview.html` locally to try the input controls without a Jekyll build. On the actual website, check each new skill page after deployment, including mobile and keyboard operation.
