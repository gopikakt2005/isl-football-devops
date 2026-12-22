const scorers = [
  { rank: 1, name: "Sunil Chhetri", club: "Bengaluru FC", goals: 12, assists: 4 },
  { rank: 2, name: "Adrian Luna", club: "Kerala Blasters FC", goals: 10, assists: 7 },
  { rank: 3, name: "Ryan Williams", club: "Bengaluru FC", goals: 9, assists: 5 },
  { rank: 4, name: "Naorem Mahesh Singh", club: "East Bengal FC", goals: 8, assists: 6 },
  { rank: 5, name: "Irfan Yadwad", club: "Chennaiyin FC", goals: 7, assists: 3 },
];

export default function Leaderboard() {
  return (
    <main className="content-page leaderboard-page">
      <div className="page-heading">
        <span>INDIVIDUAL EXCELLENCE</span>
        <h1>PLAYER LEADERBOARD</h1>
        <p>Celebrating the goals and creativity of Indian football.</p>
      </div>

      <section className="leaderboard-intro">
        <span>THE GOLDEN BOOT RACE</span>
        <h2>EVERY GOAL TELLS A STORY.</h2>
        <p>Explore the players leading our sample scoring and assists charts.</p>
        <strong>DEMO STATISTICS · NOT OFFICIAL ISL RECORDS</strong>
      </section>

      <section className="leaderboard-section">
        <div className="leaderboard-heading">
          <div>
            <span>GOAL CONTRIBUTIONS</span>
            <h2>TOP SCORERS</h2>
          </div>
          <span>DEMO DATA</span>
        </div>

        <div className="leaderboard-list">
          {scorers.map((player) => (
            <article className="leaderboard-card" key={player.rank}>
              <span className="leaderboard-rank">
                {String(player.rank).padStart(2, "0")}
              </span>
              <div className="leaderboard-player">
                <div className="leaderboard-avatar">
                  {player.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h3>{player.name}</h3>
                  <p>{player.club}</p>
                </div>
              </div>
              <div className="leaderboard-stat">
                <strong>{player.goals}</strong>
                <span>GOALS</span>
              </div>
              <div className="leaderboard-stat">
                <strong>{player.assists}</strong>
                <span>ASSISTS</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
