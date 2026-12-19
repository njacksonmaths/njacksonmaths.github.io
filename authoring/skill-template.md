---
layout: skill
title: "REPLACE with exact skill title"
skill_id: "REPLACE with exact ID from curriculum-ids.csv"
objective: "Describe what students will learn."
hero:
  left: "1 kg"
  right: "1,000 g"
  caption: "Key equivalence (delete the whole hero block if unsuitable)"
video_id: ""
video_title: "Name of instructional video"
video_plan:
  - "Introduction and prerequisite recap."
  - "Model representative worked examples."
  - "Address a misconception."
  - "Pause and check."
examples:
  - heading: "Worked example"
    prompt: "Convert 2.5 kg to g."
    steps:
      - "Multiply the number of kilograms by 1,000."
      - "2.5 × 1,000 = 2,500"
    answer: "2,500 g"
    note: ""
diagnostic:
  - prompt: "Convert 300 g to kg."
    options:
      - text: "0.3 kg"
        correct: true
        feedback: "Correct: divide by 1,000."
      - text: "3 kg"
        correct: false
        feedback: "Divide by 1,000, not 100."
      - text: "30 kg"
        correct: false
        feedback: "Divide by 1,000, not 10."
      - text: "300,000 kg"
        correct: false
        feedback: "Kilograms are larger units, so divide."
practice:
  - heading: "Fluency"
    items:
      - prompt: "Convert 5 kg to g."
        answer_type: number
        answer: 5000
        unit: "g"
        solution: "5 × 1,000 = 5,000 g."
challenge:
  prompt: "Three bags contain 600 g each. Find their total mass in kg."
  answer_type: number
  answer: 1.8
  unit: "kg"
  solution: |
    3 × 600 = 1,800 g.
    1,800 ÷ 1,000 = 1.8 kg.
related:
  - kind: "Prerequisite"
    title: "Multiplying and Dividing by Powers of Ten"
    skill_id: "skill-number--fractions-and-decimals--calculations-with-decimals--multiplying-and-dividing-by-powers-of-ten"
    description: "Recall how to multiply and divide by 1,000."
---

See advanced-graphical-guide.md for v4 controls and graphical-answer-guide.md for drawing and marking diagrams. See answer-type-guide.md for supported response types, algebraic forms, multipart fields, misconception feedback and diagram inputs. Replace this Markdown body with a full explanation, mathematical representations, and common misconceptions. Replace all example questions and ensure the answers and feedback match the new skill.
