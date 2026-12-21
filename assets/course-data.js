/* EDIT THIS FILE to update the site. Nothing else needs to change each term.
   Leave a value as "" if it is not known yet: the site shows "To be announced".
   Text may contain simple HTML such as <a href="...">links</a>. */
const COURSE = {
  code: "ICSXXX",
  term: "",                 // e.g. "Spring 2027"
  termStart: "",            // first day of week 1 as "YYYY-MM-DD". Turns on deadline dates and the "next deadline" banner.
  info: [
    ["Instructor", "Dr. Sadam Al-Azani"],
    ["Office and email", ""],
    ["Office hours", "3 hours per week, days and times to be announced"],
    ["Teaching assistant", ""],
    ["Learning platform", ""],
    ["Level", "Graduate elective"],
    ["Credit hours", "3-0-3 (45 contact hours)"],
    ["Prerequisites", "ICS 502, ICS 557, or consent of the instructor"],
    ["Recommended background", "Python (PyTorch or TensorFlow), deep learning (CNNs, RNNs, ViTs), basic computer vision and NLP"],
    ["Language", "English, with Arabic examples and glosses in the lectures"]
  ],

  /* The topics, in teaching order. Not tied to weeks. */
  topics: [
    ["Introduction to multimodal AI: tasks, challenges, applications", "Foundations"],
    ["Basic concepts: neural networks and deep learning", "Foundations"],
    ["Unimodal learning and representations: visual, text, audio and signals", "Foundations"],
    ["Multimodal data understanding and preprocessing", "Foundations"],
    ["Representations and fusion: joint representation, cross-modal interaction, fusion levels", "Representation"],
    ["Representations and fusion: coordinated representation, fission", "Representation"],
    ["Neuro-symbolic models", "Reasoning"],
    ["Multimodal transformers", "Representation, alignment"],
    ["Alignment and grounding", "Alignment"],
    ["New research directions", "All challenges"],
    ["Interactive multimodal learning and inference", "Reasoning"],
    ["Structured representation and reasoning; multimodal LLM architectures", "Reasoning"],
    ["Architectures and design patterns of multimodal LLMs; multimodal generation", "Generation"],
    ["Multimodal generation and cross-modal translation; bias, fairness and ethics", "Generation, transference, quantification"],
    ["Project work and case studies", "Case studies"]
  ],

  /* Deadlines by week. due: handed in or sat that week. out: released that week.
     date: optional "YYYY-MM-DD" for a week that a holiday moves; later weeks follow on from it. */
  deadlines: [
    { week: 1, due: ["Course survey"], out: ["HW0 (environment setup)"] },
    { week: 2, due: ["HW0 (ungraded)", "Team formation, 3–4 students"], out: [] },
    { week: 3, due: ["Project pre-proposal"], out: ["HW1"] },
    { week: 6, due: ["HW1", "Project proposal"], out: [] },
    { week: 7, due: [], out: ["HW2"] },
    { week: 9, due: ["Midterm exam"], out: [] },
    { week: 10, due: ["Paper presentations", "HW2", "Midterm project report"], out: [] },
    { week: 11, due: [], out: ["HW3"] },
    { week: 13, due: ["HW3"], out: [] },
    { week: 14, due: ["Project presentations", "Final report and code"], out: [] },
    { week: 16, due: ["Final exam"], out: [] }
  ],

  /* link: handout or notebook, e.g. "homework/hw1.ipynb" */
  homework: [
    { id: "HW0", title: "Setup", weight: "Ungraded, required", when: "Week 1 to week 2", link: "", tasks: ["Install PyTorch and Hugging Face", "Load one image–text and one audio–text dataset", "Plot basic statistics"] },
    { id: "HW1", title: "Unimodal encoders and fusion", weight: "3%", when: "Week 3 to week 6", link: "", tasks: ["Extract text, audio and visual features for a multimodal sentiment dataset, e.g. CMU-MOSI", "Compare late, additive, multiplicative and tensor fusion", "Refit the smiling × critic regression and the sarcasm toy example"] },
    { id: "HW2", title: "Coordination and alignment", weight: "4%", when: "Week 7 to week 10", link: "", tasks: ["Train a small CLIP-style model with InfoNCE on an image–caption subset", "Solve word–region matching with the Hungarian algorithm and Sinkhorn", "Implement DTW and Soft-DTW", "Implement CTC collapsing and check it against torchaudio"] },
    { id: "HW3", title: "Transformers and multimodal models", weight: "3%", when: "Week 11 to week 13", link: "", tasks: ["Implement scaled dot-product and multi-head attention from scratch", "Fine-tune a small vision–language transformer, e.g. ViLT, on a VQA subset", "Test whether it uses cross-modal interactions, with EMAP or modality ablation"] }
  ],

  project: [
    { week: 3, name: "Pre-proposal", pct: 2, size: "1–2 pages", has: "Research problem; dataset and modalities; challenges and metrics; baselines and code; sketch of ideas; team and timeline; computing needs." },
    { week: 6, name: "Proposal", pct: 6, size: "4 pages + references", has: "Related work (6+ papers); precise research questions; dataset analysis with statistics; at least one simple baseline trained and evaluated on your data. Use a single-modality baseline where the task allows; for cross-modal tasks such as captioning, use a blind, retrieval or off-the-shelf one." },
    { week: 10, name: "Midterm report", pct: 8, size: "6 pages", has: "Baselines reproduced (single-modality or blind, plus a simple fusion or pretrained model); first results of the proposed idea; error analysis; revised plan." },
    { week: 14, name: "Presentation", pct: 10, size: "12 min + 5 min Q&amp;A", has: "Problem, method, results, analysis and one clear take-away." },
    { week: 14, name: "Final report and code", pct: 14, size: "8 pages, conference format", has: "Complete method, experiments, ablations, analysis of cross-modal interactions, fairness and bias discussion, limitations; a README so results can be reproduced." }
  ],

  rubric: [
    ["Experiments", 20, "Strong baselines, ablations by modality, correct metrics, variance or significance"],
    ["Presentation", 20, "Clear 12-minute talk with one take-away; every member presents; questions answered with evidence from the results"],
    ["Method", 15, "Clear enough to re-implement; choices justified by the interaction type"],
    ["Analysis", 15, "Error analysis and a test of whether interactions are used, e.g. EMAP or modality dropout"],
    ["Problem and motivation", 10, "States why the task needs more than one modality, with evidence"],
    ["Related work", 10, "Places the work against 6+ relevant papers, not just lists them"],
    ["Writing and reproducibility", 10, "Well organised; code runs from the README"]
  ],

  grading: [
    ["Term project", 40, "Team, with individual adjustment", "Weeks 3, 6, 10, 14"],
    ["Midterm exam", 20, "Individual", "Week 9"],
    ["Final exam", 20, "Individual", "Week 16"],
    ["Homework 1–3", 10, "Individual", "Weeks 6, 10, 13"],
    ["Paper presentation", 10, "Individual", "Week 10"]
  ]
};
