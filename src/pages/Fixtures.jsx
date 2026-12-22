import { fixtures } from "../data";

const clubLogos = {
  "Kerala Blasters FC": "/src/assets/logos/kerala-blasters.png",
  "Bengaluru FC": "/src/assets/logos/bengaluru.png",
  "FC Goa": "/src/assets/logos/fc-goa.png",
  "Mumbai City FC": "/src/assets/logos/mumbai-city.png",
  "East Bengal FC": "/src/assets/logos/east-bengal.png",
  "Chennaiyin FC": "/src/assets/logos/chennaiyin.png",
};

export default function Fixtures() {
  return (
    <main className="content-page fixtures-page">
      <div className="page-heading">
        <span>THE ACTION</span>
        <h1>MATCH CENTRE</h1>
        <p>Your destination for fixtures and matchday updates across Indian football.</p>
      </div>

      <section className="match-centre-intro">
        <div>
          <span className="match-centre-kicker">ISL MATCHDAY</span>
          <h2>THE NEXT CHAPTER STARTS HERE.</h2>
          <p>Explore upcoming matchups from across the league.</p>
        </div>
        <div className="match-centre-count">
          <strong>{fixtures.length}</strong>
          <span>LISTED FIXTURES</span>
        </div>
      </section>

      <div className="match-centre-heading">
        <div>
          <span>LEAGUE SCHEDULE</span>
          <h2>UPCOMING FIXTURES</h2>
        </div>
        <span className="schedule-status">SCHEDULE TO BE ANNOUNCED</span>
      </div>

      <div className="fixture-grid">
        {fixtures.map((match, index) => (
          <article className="fixture-card" key={match.id}>
            <div className="fixture-card-top">
              <span>MATCH {String(index + 1).padStart(2, "0")}</span>
              <span className="fixture-status">UPCOMING</span>
            </div>

            <div className="match-teams">
              <div className="match-team">
                <img src={clubLogos[match.home]} alt={`${match.home} logo`} />
                <h2>{match.home}</h2>
              </div>

              <span className="match-vs">VS</span>

              <div className="match-team">
                <img src={clubLogos[match.away]} alt={`${match.away} logo`} />
                <h2>{match.away}</h2>
              </div>
            </div>

            <div className="fixture-details">
              <p><span>DATE</span><strong>{match.date}</strong></p>
              <p><span>VENUE</span><strong>{match.venue}</strong></p>
            </div>

            <div className="fixture-card-footer">
              <span>ISL FOOTBALL HUB</span>
              <span>DEMO FIXTURE</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
