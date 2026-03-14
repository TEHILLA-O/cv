export const profile = {
  name: "Obanor Tehilla",
  title: "FinTech Graduate · ML & Financial Data Analytics",
  tagline:
    "Building ML pipelines, AI inference services, and automation with Python, FastAPI & Docker.",
  location: "London, UK",
  email: "tehillaobanor@gmail.com",
  cvUrl: "/cv.pdf",
  links: [
    { label: "CV / Portfolio", href: "https://cv1.omnifichand.com" },
    { label: "GitHub", href: "https://github.com/tehilla-o" },
  ],
};

export const projects = [
  {
    title: "AI Powered CV Evaluation Platform",
    tech: ["Python", "FastAPI", "Docker", "REST APIs", "NLP"],
    url: null as string | null,
    repo: null as string | null,
    outcomes: [
      "NLP pipeline parsing CV PDFs into structured features (skills, titles, tenure) with job-fit scoring; tested on 50–300 CVs.",
      "FastAPI inference API with 3–5 endpoints, schema validation & OpenAPI docs; 95th percentile latency 200–800 ms (excl. PDF parsing).",
      "Dockerised service: environment setup reduced from 30–60 min to under 10 min with repeatable local runs.",
      "Interpretable scoring + failure logging; parsing failures under 5–10% on test set.",
    ],
  },
  {
    title: "Hybrid ML Model for Sovereign Debt Default Prediction (MSc Thesis)",
    tech: ["Python", "XGBoost", "Attention LSTM", "SHAP", "Pandas"],
    url: null,
    repo: null,
    outcomes: [
      "End-to-end pipeline on 120 countries' macroeconomic data (1980–2022), ~5k+ country-years.",
      "Hybrid XGBoost + attention LSTM with rolling-window time-series validation; AUROC 0.90–0.93, +3–10% over baseline.",
      "SHAP explainability and ranked driver report (top 10 indicators) for analyst review.",
    ],
  },
  {
    title: "Personal AI Infrastructure & Fine-Tuned LLM System",
    tech: ["Python", "Linux VPS", "LLM Fine-Tuning", "APIs", "Automation"],
    url: null,
    repo: null,
    outcomes: [
      "Provisioned and secured Linux VPS (Docker) hosting 2–4 AI services; 99% uptime over 30 days.",
      "Fine-tuned local LLM (LoRA/QLoRA) on 1k–10k instruction pairs behind REST API; avg response 2–6 s.",
      "Reduced external LLM API usage by 30–80% via local inference.",
      "API adapters connecting LLM to internal tools; automated 5–15 recurring tasks.",
    ],
  },
];

export const caseStudy = {
  title: "AI Powered CV Evaluation Platform",
  subtitle: "From PDFs to job-fit scores in production",
  problem:
    "Recruiters and ATS tools need to score many CVs quickly against role requirements. Manual triage doesn't scale, and black-box scoring is hard to trust.",
  approach: [
    "Designed an NLP pipeline to extract structured features (skills, job titles, tenure) from raw CV PDFs, then mapped them to a role spec for job-fit scoring.",
    "Built a FastAPI service with schema-validated endpoints and OpenAPI docs so frontends or other services could call it reliably.",
    "Containerised with Docker so anyone could run the same environment in under 10 minutes instead of 30–60.",
    "Added interpretable output (score breakdown, top drivers) and failure logging so parsing issues could be debugged and reduced.",
  ],
  results: [
    "95th percentile latency 200–800 ms (excluding PDF parse); suitable for interactive use.",
    "Parsing failure rate brought below 5–10% on the test set.",
    "Environment setup time cut from 30–60 min to under 10 min with repeatable runs.",
  ],
  nextSteps:
    "I'd add A/B tests on score thresholds, optional re-ranking with an LLM for shortlists, and more role templates so the same pipeline serves multiple job types.",
  tech: ["Python", "FastAPI", "Docker", "NLP", "REST APIs"],
};

export const roleTargets = ["ML Engineer", "Data Engineer", "FinTech Analyst"] as const;

export const experience = [
  {
    role: "Logistics",
    company: "Conveenie",
    location: "London, UK",
    period: "Jan 2025 – Nov 2025",
    highlights: [
      "Audited 10+ operational finance tables; 8–15 validation checks; flagged missing values, schema mismatches, duplicate keys.",
      "Automated report prep with Python; 20% cycle-time reduction, 40–60% fewer manual spreadsheet steps.",
      "Built 2–4 KPI dashboards (Excel & Power BI), 15–30 metrics (volume, SLA, cost) for weekly ops decisions.",
      "Data dictionary + pipeline docs (14–20 pages); 12% fewer stakeholder clarification cycles.",
      "10–20 data quality checks (range, duplicates, referential integrity); 4% fewer last-minute corrections.",
    ],
  },
  {
    role: "Business Analysis",
    company: "Coventry",
    location: "London, UK",
    period: "Sep 2024 – Dec 2024",
    highlights: [
      "Mapped 4–8 end-to-end workflows and reporting flows; identified 3–6 system vs requirement mismatches and proposed fixes.",
      "Turned stakeholder needs into technical specs for 2–5 reporting pipelines (fields, rules, acceptance criteria).",
      "Analysed 3k rows (Excel → Python); found inconsistent calculation rules; proposed validation/collection improvements adopted next cycle.",
      "Led weekly alignment with 4–8 stakeholders; unblocked delivery and accelerated sign-off by 4 days.",
    ],
  },
  {
    role: "Personal Research",
    company: "Independent",
    location: "London, UK",
    period: "Dec 2025 – Present",
    highlights: [
      "Experimental AI tooling: LLM reasoning + structured data pipelines for document analysis and workflow optimisation.",
      "Hybrid ML for financial risk prediction: gradient boosting + temporal neural networks for macroeconomic forecasting.",
    ],
  },
];

export const skills = [
  { category: "Programming & query languages", items: ["Python (Pandas, NumPy)", "SQL", "R", "Java", "Bash"] },
  {
    category: "Machine learning & AI",
    items: ["Supervised learning", "Gradient boosting (XGBoost)", "Neural networks (LSTM)", "Time-series modelling", "Feature engineering", "Explainable AI (SHAP)", "NLP pipelines"],
  },
  {
    category: "Data engineering & analytics",
    items: ["Data pipelines", "ETL workflows", "EDA", "Statistical modelling", "Feature pipelines", "Data quality monitoring"],
  },
  {
    category: "AI infrastructure & LLM",
    items: ["Local LLM deployment", "LoRA / QLoRA fine-tuning", "Model inference services", "Containerised AI services", "AI API integration"],
  },
  {
    category: "Backend & API",
    items: ["FastAPI", "REST API design", "Schema validation", "OpenAPI documentation"],
  },
  { category: "Tools & platforms", items: ["Docker", "Git", "Linux", "Jupyter", "n8n", "Power BI", "Excel"] },
];

export const education = [
  {
    degree: "MSc Financial Technology (FinTech)",
    school: "Coventry University",
    location: "London",
    period: "Jan 2024 – Sep 2025",
    note: "Thesis: Hybrid ML model for sovereign debt default prediction (AUROC 0.90–0.93)",
  },
  {
    degree: "BSc Economics",
    school: "Covenant University",
    location: "Ota, Nigeria",
    period: "Sep 2018 – Aug 2022",
    note: null,
  },
];
