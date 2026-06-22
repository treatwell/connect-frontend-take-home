import { useId } from "react";

const starterIdeas = [
  "Show a useful client list",
  "Add a new client during a busy day",
  "Handle loading, errors, and validation thoughtfully",
];

export function App() {
  const pageTitleId = useId();

  return (
    <main className="app-shell">
      <section className="hero-card" aria-labelledby={pageTitleId}>
        <p className="eyebrow">Connect frontend take-home</p>
        <h1 id={pageTitleId}>Salon client list starter</h1>
        <p className="intro">
          Build a frontend that helps salon owners and staff view their clients and add new ones
          during a busy day.
        </p>
        <ul className="action-row" aria-label="Suggested product moments">
          {starterIdeas.map((idea) => (
            <li className="pill" key={idea}>
              {idea}
            </li>
          ))}
        </ul>
      </section>

      <section className="brief-grid" aria-label="Exercise guidance">
        <article>
          <h2>Your brief</h2>
          <p>
            A backend API is provided. Focus on the client list and add-client flow; how you
            structure that experience is the point of the exercise.
          </p>
        </article>
        <article>
          <h2>What we value</h2>
          <p>
            Prioritise a clear workflow, thoughtful states for loading and errors, reusable
            components, and code that you can confidently explain in a follow-up conversation.
          </p>
        </article>
      </section>
    </main>
  );
}
