import type { Project } from "./projects-a";

export const moreProjects: Project[] = [
  {
    slug: "almost-there",
    repo: "https://github.com/dhanushshetty-17/Almost-There",
    oneLiner: "A browser game with changing controls, a moving goal, and a persistent leaderboard.",
    problem: "The game needs to keep a fast, unpredictable play loop while saving scores across sessions.",
    solution: "The canvas client runs the game locally and submits a completed run through a separate scoring API.",
    architecture: "A React and Vite client renders gameplay on Canvas. An Express service exposes score submission and leaderboard reads, with MongoDB storing the results.",
    features: ["Changing controls and a moving goal", "Pause and sound controls", "Score submissions and persistent leaderboard"],
    stack: ["React", "Canvas", "Express", "MongoDB", "Vite"],
    limitations: "The hosted frontend and scoring API are separate deployments. Leaderboard functions depend on the API being reachable.",
    featuredRank: 6,
    demo: "https://almost-there-six.vercel.app"
  },
  {
    slug: "suspicious-bag-detection",
    repo: "https://github.com/dhanushshetty-17/Suspicious_Bag_Detection",
    oneLiner: "A computer vision experiment that models whether a bag is still with its owner.",
    problem: "Detecting a bag in a frame cannot tell you whether it has been left behind.",
    solution: "The prototype adds an ownership association and a state machine to reason about a track across frames.",
    architecture: "OpenCV supplies the stream. The detection and tracking components run separately from association and behavior logic. Output overlays show the current state and capture evidence for review.",
    features: ["Detection and persistent tracking IDs", "Bag and owner association", "Timed behavior states", "Overlays and event logs"],
    stack: ["Python", "YOLOv8", "DeepSORT", "OpenCV"],
    limitations: "Results depend on camera placement and occlusion. The repository describes calibration and more robust tracking as further work.",
    featuredRank: 8
  },
  {
    slug: "time-series-forecasting",
    repo: "https://github.com/dhanushshetty-17/End-to-End-Time-Series-Forecasting-System",
    oneLiner: "A FastAPI service that compares four models and serves eight-week forecasts.",
    problem: "A notebook can produce a forecast, but serving repeatable predictions requires a data pipeline, model comparison, and a stable API.",
    solution: "The application trains on an ordered historical split, selects a model per state by RMSE, and serves forecasts through FastAPI.",
    architecture: "The pipeline prepares state-level time series with lag, rolling, and calendar features. It compares SARIMA, Prophet, XGBoost, and LSTM, then persists models and scalers for the API.",
    features: ["Background model training", "Model reports with RMSE, MAE, and MAPE", "Per-state and batch forecasting endpoints", "Interactive API documentation"],
    stack: ["Python", "FastAPI", "XGBoost", "SARIMA", "Prophet", "LSTM"],
    limitations: "Results vary by state and dataset. The repository provides a local service rather than a hosted endpoint.",
    featuredRank: 5
  },
  {
    slug: "fashionmnist-lab",
    repo: "https://github.com/dhanushshetty-17/FashionMNIST-Neural-Models-Lab",
    oneLiner: "A NumPy lab for image classification, reconstruction, and feature learning.",
    problem: "A high-level training library hides many of the steps involved in learning from image data.",
    solution: "The lab implements core models directly in NumPy and experiments with Fashion-MNIST.",
    architecture: "Python and NumPy handle the model code, with experiment outputs published alongside the implementation.",
    features: ["Image classification experiments", "Reconstruction models", "Unsupervised feature learning"],
    stack: ["Python", "NumPy", "Matplotlib", "Fashion-MNIST"],
    limitations: "The dashboard labels its illustrative metrics. The saved plots show individual training runs.",
    featuredRank: 9
  },
  {
    slug: "fintrack",
    oneLiner: "A personal finance ledger for tracking spending, monthly budgets, and cash flow.",
    problem: "A transaction list shows where money went one entry at a time. Reviewing the whole month requires grouping spending and relating it to budget limits.",
    solution: "FinTrack brings its ledger, budget alerts, and month-to-month analytics into one dashboard.",
    architecture: "Spring Boot serves a JavaScript dashboard and same-origin REST API. Authenticated services scope ledger queries to the signed-in user. PostgreSQL stores the records and Flyway versions the schema.",
    features: ["Filter and sort income and expenses by date, type, and category", "Track monthly category limits and spending alerts", "Compare six months of cash flow", "Explore a read-only sample ledger"],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Flyway", "JavaScript"],
    limitations: "Records use a single currency. The static preview uses sample figures. Saved accounts and transactions require the local Spring Boot and PostgreSQL setup.",
    featuredRank: 10
  }
];
