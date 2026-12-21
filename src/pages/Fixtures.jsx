import { fixtures } from "../data";

export default function Fixtures() {
  return (
    <main className="content-page fixtures-page">
      <div className="page-heading">
        <span>THE ACTION</span>
        <h1>FIXTURES & RESULTS</h1>
        <p>Follow the matchday action across the league.</p>
      </div>

      <div className="fixture-grid">
        {fixtures.map((match) => (
          <article className="fixture-card" key={match.id}>
            <span className="demo-label">DEMO FIXTURE</span>
            <div className="match-teams">
              <h2>{match.home}</h2>
              <span>VS</span>
              <h2>{match.away}</h2>
            </div>
            <p>📅 {match.date}</p>
            <p>📍 {match.venue}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
