type Note = {
  title: string;
  category: "Full-stack" | "Applied AI" | "Security";
  type: string;
  accent: "green" | "blue" | "amber";
  steps: [string, string, string];
  decision: string;
};

export const projectNotes: Record<string, Note> = {
  "fintrack": {
    title: "FinTrack", category: "Full-stack", type: "Personal finance ledger", accent: "green",
    steps: ["Record a transaction", "Group spending", "Review monthly limits"],
    decision: "Budget usage is derived from category transactions for the selected month. The summary and ledger use the same reporting window."
  },
  "event-ticketing": {
    title: "Event Ticketing System", category: "Full-stack", type: "Booking system", accent: "green",
    steps: ["React booking UI", "Spring Boot API", "PostgreSQL"],
    decision: "A pessimistic write lock makes competing requests wait on the same event-seat row. The integration test starts two reservation attempts together and asserts that one succeeds, leaving one active booking."
  },
  "micro-saas": {
    title: "Invoice & Payment Tracker", category: "Full-stack", type: "Payments", accent: "amber",
    steps: ["Create invoice", "Stripe checkout", "Update on webhook"],
    decision: "I treat the payment provider’s signed webhook as the source of truth for invoice status. The checkout screen can confirm that the visitor reached the end of checkout, while the server handles the actual transition to paid."
  },
  "nexus-security": {
    title: "NEXUS AI Security", category: "Applied AI", type: "Computer vision", accent: "blue",
    steps: ["Capture frames", "Detect objects", "Track identities"],
    decision: "Detection and tracking have separate responsibilities. The detector finds objects in the current frame. The tracker connects those detections over time so downstream logic can reason about a persistent identity."
  },
  "almost-there": {
    title: "Almost There!", category: "Full-stack", type: "Browser game", accent: "amber",
    steps: ["Play in Canvas", "Submit score", "Read leaderboard"],
    decision: "Gameplay stays in the browser so rendering and controls stay responsive. The API and database handle score persistence, so the leaderboard can survive a new session."
  },
  "apex-validator": {
    title: "Apex Validator", category: "Security", type: "Defensive tooling", accent: "green",
    steps: ["Submit an indicator", "Evaluate risk", "Show the reasons"],
    decision: "A score accompanied by reasons gives a reviewer more context for triage than a bare verdict. The project focuses on presenting that context next to each check."
  },
  "suspicious-bag-detection": {
    title: "Unattended Bag Detection", category: "Applied AI", type: "Computer vision", accent: "blue",
    steps: ["Detect and track", "Associate bag and owner", "Evaluate bag state"],
    decision: "A still frame can show a bag. Determining whether it was left unattended takes context across frames, so the prototype separates ownership and elapsed time from detection."
  },
  "time-series-forecasting": {
    title: "Time-Series Forecasting", category: "Applied AI", type: "Forecasting API", accent: "blue",
    steps: ["Prepare the series", "Train and compare", "Serve the forecast"],
    decision: "The training and evaluation split follows time order. That matches the real task of forecasting from the past into the future and makes the model comparison more meaningful."
  },
  "rolefit-intelligence": {
    title: "RoleFit Intelligence", category: "Applied AI", type: "Ranking pipeline", accent: "green",
    steps: ["Parse job requirements", "Score candidate data", "Export a breakdown"],
    decision: "The prototype keeps hard constraints visible alongside semantic signals and optional model judgment. Score breakdowns make the ranking easier to inspect, and dry runs let the core pipeline run offline."
  },
  "fashionmnist-lab": {
    title: "Fashion-MNIST Models Lab", category: "Applied AI", type: "ML experiments", accent: "amber",
    steps: ["Load image data", "Train NumPy models", "Review outputs"],
    decision: "Implementing the core models in NumPy makes the learning steps visible and gives the lab room to examine different goals, from classification to reconstruction and feature learning."
  }
};
