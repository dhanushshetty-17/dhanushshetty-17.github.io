export type Project = {
  slug: string;
  repo?: string;
  oneLiner: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  stack: string[];
  limitations: string;
  featuredRank: number;
  demo?: string;
  evidence?: { label: string; url: string };
};

export const projects: Project[] = [
  {
    slug: "event-ticketing",
    repo: "https://github.com/dhanushshetty-17/Event-Ticketing-System",
    oneLiner: "A reserved-seat booking system with live inventory, section waitlists, and ticket check-in.",
    problem: "Seat booking requires a shared view of availability. The interface can show a seat as open, but a reservation has to account for changes that happen while a buyer is choosing.",
    solution: "The Spring Boot backend resolves competing requests inside a database transaction. Attendees can hold a seat for ten minutes while they confirm their booking. When a hold expires, the seat becomes available again.",
    architecture: "The React and TypeScript seat map calls a Spring Boot reservation API. The backend locks the event-seat row before updating its state in PostgreSQL. An outbox and a RabbitMQ consumer let the system generate tickets after booking confirmation. Docker Compose runs the backend services, including Redis.",
    features: [
      "Event discovery and a seat-availability grid",
      "Ten-minute holds with transactional confirmation and cancellation",
      "Spring Security and JWT authorization for attendee and organizer workflows",
      "Live seat updates and a FIFO waitlist for full sections",
      "Asynchronous ticket generation through RabbitMQ",
      "Organizer gate admission with single-use QR scanning",
      "Integration tests for competing reservations and expired holds"
    ],
    stack: ["Java", "Spring Boot", "React", "PostgreSQL", "TypeScript", "Spring Security", "JPA/Hibernate", "Redis", "RabbitMQ", "Docker Compose"],
    limitations: "The walkthrough uses the static sample. Shared seat inventory, waitlist offers, and gate admission require the local Docker stack.",
    evidence: {
      label: "Read the reservation concurrency test",
      url: "https://github.com/dhanushshetty-17/Event-Ticketing-System/blob/HEAD/event-ticketing-system/src/test/java/com/dhanush/ticketing/booking/SeatReservationConcurrencyIntegrationTest.java"
    },
    featuredRank: 1
  },
  {
    slug: "micro-saas",
    repo: "https://github.com/dhanushshetty-17/Micro-SaaS",
    oneLiner: "An invoice workflow for freelancers, from creating a PDF to reconciling a Stripe payment.",
    problem: "A spreadsheet can record an invoice, but creating the document, sending it, and reconciling payment across separate tools leaves the freelancer with repeated manual work.",
    solution: "The invoice tracker brings invoice creation, delivery, and payment updates into one workflow.",
    architecture: "The Next.js client calls an Express API. The server checks ownership against the identity from the authenticated request and reads and writes PostgreSQL. Versioned SQL migrations manage the schema, while Docker Compose wires up the services for local development.",
    features: ["Authenticated invoice management with per-user ownership checks", "PDF generation and email delivery", "Stripe Checkout with a signature-verified webhook", "PostgreSQL schema migrations and a Docker Compose setup"],
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Stripe", "Docker", "Nodemailer"],
    limitations: "The public repository provides local setup. The checkout path requires Stripe test credentials and local webhook forwarding to exercise end to end.",
    featuredRank: 2
  },
  {
    slug: "nexus-security",
    repo: "https://github.com/dhanushshetty-17/NEXUS-AI-Security-System",
    oneLiner: "A computer vision and audio prototype with a FastAPI dashboard for reviewing live events.",
    problem: "An isolated frame has limited context. Reviewing an event requires relating detections across frames and bringing relevant signals together.",
    solution: "NEXUS combines camera processing, model outputs, and incident events in a dashboard for review.",
    architecture: "OpenCV camera workers feed configurable detection stages. YOLOv8 and DeepSORT handle the vision workflow, a separate audio model contributes signals, and a central event component records incidents and updates the FastAPI dashboard.",
    features: ["Modular camera workers", "Object detection and tracking across frames", "Environmental audio classification", "Web dashboard with event and camera views"],
    stack: ["Python", "FastAPI", "YOLOv8", "DeepSORT", "OpenCV", "TensorFlow"],
    limitations: "This is a prototype. Public materials do not establish accuracy or false-alarm rates across representative deployments.",
    featuredRank: 3
  },
  {
    slug: "rolefit-intelligence",
    repo: "https://github.com/dhanushshetty-17/RoleFit-Intelligence",
    oneLiner: "A candidate-ranking challenge entry that exposes the signals behind each score.",
    problem: "Keyword matching can overlook relevant experience, while pure semantic similarity can miss a role's explicit requirements.",
    solution: "For the India Runs Data & AI challenge, the project combined multiple signals and exported the reasons behind each result.",
    architecture: "A parser extracts structured requirements from a job description. Candidate enrichment and a hybrid scorer combine semantic, constraint, and trajectory signals, with optional model judgment. Outputs are available through a CLI and a Streamlit dashboard.",
    features: ["Cached extraction of job requirements", "Score breakdowns and interview probes", "CSV, Excel, and JSON exports", "Offline dry-run mode"],
    stack: ["Python", "Streamlit", "Hybrid ranking"],
    limitations: "Optional model judgment requires an API key. The ranking is a decision-support prototype and has no documented validation against hiring outcomes.",
    featuredRank: 4
  },
  {
    slug: "apex-validator",
    repo: "https://github.com/dhanushshetty-17/Apex-Validator",
    oneLiner: "A defensive triage tool that shows the reasons behind email and URL risk scores.",
    problem: "Reviewers need enough context to understand why an email or link has been flagged.",
    solution: "Apex Validator presents a risk score alongside warnings and analytics to support investigation.",
    architecture: "A React and TypeScript workbench calls a Flask API for URL and mail-domain evidence. MIME and QR parsing run in the browser. SQLite stores aggregate daily counters.",
    features: ["Passive URL anatomy and risk explanations", "Mail-routing and sender-policy evidence", "Local email and QR parsing", "Aggregate scan analytics"],
    stack: ["React", "TypeScript", "Python", "Flask", "SQLite", "Vite"],
    limitations: "The public materials do not include a benchmark or evaluation dataset for the risk scores.",
    featuredRank: 7
  }
];
