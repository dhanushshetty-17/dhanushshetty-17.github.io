import Link from "next/link";
import SectionHead from "../../components/ui/SectionHead";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("How I build", "Engineering decisions about contracts, persistence, testing, and reproducible setup.", "/build");

const steps = [
  { title: "Model the state", text: "Define the entities and state changes before building the interface. For invoices, that means making status and ownership explicit in the schema." },
  { title: "Design the API boundary", text: "Write down what a request can provide, what the server verifies, and which errors a client should handle." },
  { title: "Exercise the whole path", text: "Test the steps together. A checkout experiment is more useful when it reaches the webhook and verifies that the stored invoice state changes." },
  { title: "Document the setup", text: "Include configuration examples and repeatable setup steps so the next person can inspect the project locally." }
];

export default function Build() {
  return (
    <div className="wrap page">
      <SectionHead label="Engineering process" title="How I build" note="The decisions I document when taking a feature from schema to interface." />
      <div className="notes-grid">
        {steps.map((step) => <article key={step.title}><h2>{step.title}</h2><p>{step.text}</p></article>)}
      </div>
      <p className="page-section"><Link className="text-link" href="/projects/micro-saas">See this workflow in the invoice tracker <span aria-hidden="true">↗</span></Link></p>
    </div>
  );
}
