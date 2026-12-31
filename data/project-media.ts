type Screenshot = { src: string; alt: string };

type ProjectMedia = {
  screenshots: Screenshot[];
  walkthrough?: string;
};

export const projectMedia: Record<string, ProjectMedia | undefined> = {
  "fintrack": {
    "screenshots": [
      {
        "src": "/images/projects/fintrack/fintrack-overview.png",
        "alt": "FinTrack sample dashboard with cash flow, recent activity, and budget runway"
      },
      {
        "src": "/images/projects/fintrack/fintrack-ledger.png",
        "alt": "Filtering the sample transaction ledger to expense entries"
      },
      {
        "src": "/images/projects/fintrack/fintrack-budgets.png",
        "alt": "Monthly sample budgets with spending alerts"
      },
      {
        "src": "/images/projects/fintrack/fintrack-analytics.png",
        "alt": "Six-month sample cash-flow history and expense breakdown"
      }
    ],
    "walkthrough": "/images/projects/fintrack/walkthrough.gif"
  },
  "fashionmnist-lab": {
    "screenshots": [
      {
        "src": "/images/projects/fashionmnist-lab/training-dashboard.png",
        "alt": "Illustrative Fashion-MNIST training curves and dashboard metrics"
      },
      {
        "src": "/images/projects/fashionmnist-lab/reconstruction-results.png",
        "alt": "Saved training history, autoencoder reconstructions, and RBM filters"
      },
      {
        "src": "/images/projects/fashionmnist-lab/model-metrics.png",
        "alt": "Model metrics shown in their separate units"
      }
    ],
    "walkthrough": "/images/projects/fashionmnist-lab/walkthrough.gif"
  },
  "apex-validator": {
    "screenshots": [
      {
        "src": "/images/projects/apex-validator/sample-url-review.png",
        "alt": "Static URL triage for a reserved demonstration domain"
      },
      {
        "src": "/images/projects/apex-validator/sample-mail-policy.png",
        "alt": "Sample mail-routing and DNS policy evidence"
      },
      {
        "src": "/images/projects/apex-validator/sample-analytics.png",
        "alt": "Static analytics with aggregate daily activity"
      }
    ],
    "walkthrough": "/images/projects/apex-validator/walkthrough.gif"
  },
  "almost-there": {
    "screenshots": [
      {
        "src": "/images/projects/almost-there/game-menu.png",
        "alt": "Almost There main menu and sample daily challenge"
      },
      {
        "src": "/images/projects/almost-there/canvas-run.png",
        "alt": "Playing a local canvas run with keyboard controls"
      },
      {
        "src": "/images/projects/almost-there/paused-run.png",
        "alt": "Paused run with controls and game status"
      },
      {
        "src": "/images/projects/almost-there/sample-leaderboard.png",
        "alt": "Saving a local run on the sample leaderboard"
      }
    ],
    "walkthrough": "/images/projects/almost-there/walkthrough.gif"
  },
  "nexus-security": {
    "screenshots": [
      {
        "src": "/images/projects/nexus-security/dashboard-review.png",
        "alt": "Synthetic dashboard activity and status summary"
      },
      {
        "src": "/images/projects/nexus-security/event-details.png",
        "alt": "Opening an activity item for review"
      },
      {
        "src": "/images/projects/nexus-security/report-search.png",
        "alt": "Filtering synthetic incident reports by keyword"
      }
    ],
    "walkthrough": "/images/projects/nexus-security/walkthrough.gif"
  },
  "micro-saas": {
    "screenshots": [
      {
        "src": "/images/projects/micro-saas/invoice-dashboard.png",
        "alt": "Sample dashboard with draft, pending, and paid invoices"
      },
      {
        "src": "/images/projects/micro-saas/invoice-editor.png",
        "alt": "Entering a draft invoice with a live preview"
      },
      {
        "src": "/images/projects/micro-saas/saved-draft.png",
        "alt": "Saved draft reflected in the sample dashboard"
      }
    ],
    "walkthrough": "/images/projects/micro-saas/walkthrough.gif"
  },
  "event-ticketing": {
    "screenshots": [
      {
        "src": "/images/projects/event-ticketing/event-catalog.png",
        "alt": "Event catalog with sample events and seat availability"
      },
      {
        "src": "/images/projects/event-ticketing/seat-selection.png",
        "alt": "Selecting a seat in the sample event"
      },
      {
        "src": "/images/projects/event-ticketing/checkout.png",
        "alt": "Confirming a timed hold in sample checkout"
      },
      {
        "src": "/images/projects/event-ticketing/sample-ticket.png",
        "alt": "Issued sample ticket with demonstration QR code"
      }
    ],
    "walkthrough": "/images/projects/event-ticketing/walkthrough.gif"
  },
};
