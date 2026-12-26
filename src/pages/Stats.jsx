
import { clubs, players, pointsTable } from "../data";

import bengaluruLogo from "../assets/logos/bengaluru.png";
import chennaiyinLogo from "../assets/logos/chennaiyin.png";
import churchillLogo from "../assets/logos/churchill.png";
import eastBengalLogo from "../assets/logos/east-bengal.png";
import fcGoaLogo from "../assets/logos/fc-goa.png";
import interKashiLogo from "../assets/logos/inter-kashi.png";
import keralaLogo from "../assets/logos/kerala-blasters.png";
import mohunBaganLogo from "../assets/logos/mohun-bagan.png";
import mumbaiLogo from "../assets/logos/mumbai-city.png";
import northeastLogo from "../assets/logos/northeast-united.png";
import odishaLogo from "../assets/logos/odisha.png";
import punjabLogo from "../assets/logos/punjab.png";
import sportingDelhiLogo from "../assets/logos/sporting-delhi.png";

const clubLogos = {
  bengaluru: bengaluruLogo,
  chennaiyin: chennaiyinLogo,
  churchill: churchillLogo,
  "east-bengal": eastBengalLogo,
  "fc-goa": fcGoaLogo,
  "inter-kashi": interKashiLogo,
  "kerala-blasters": keralaLogo,
  "mohun-bagan": mohunBaganLogo,
  "mumbai-city": mumbaiLogo,
  "northeast-united": northeastLogo,
  odisha: odishaLogo,
  punjab: punjabLogo,
  "sporting-delhi": sportingDelhiLogo,
};

function getClubLogo(clubName) {
  const club = clubs.find(
    (item) => item.name.toLowerCase() === clubName?.toLowerCase()
  );

  return club ? clubLogos[club.id] : null;
}

function ClubLogo({ name, size = 36 }) {
  const logo = getClubLogo(name);

  return (
    <span
      className="stats-club-logo"
      style={{ width: size, height: size }}
    >
      {logo ? (
        <img src={logo} alt={`${name} logo`} />
      ) : (
        <span>⚽</span>
      )}
    </span>
  );
}

export default function Stats() {
  const sortedTable = [...pointsTable].sort(
    (a, b) =>
      b.points - a.points ||
      b.goalDifference - a.goalDifference ||
      b.goalsFor - a.goalsFor
  );

  const totalMatches =
    pointsTable.reduce((sum, team) => sum + team.played, 0) / 2;

  const totalGoals = pointsTable.reduce(
    (sum, team) => sum + team.goalsFor,
    0
  );

  const totalWins = pointsTable.reduce(
    (sum, team) => sum + team.won,
    0
  );

  const topClubs = [...pointsTable]
    .sort((a, b) => b.goalsFor - a.goalsFor)
    .slice(0, 5);

  const maxGoals = Math.max(...topClubs.map((team) => team.goalsFor), 1);

  return (
    <main className="content-page stats-page">
      <section className="stats-hero">
        <div>
          <span className="stats-eyebrow">
            THE ISL HUB · PERFORMANCE CENTRE
          </span>
          <h1>
            LEAGUE <strong>STATISTICS</strong>
          </h1>
          <p>
            Explore club performance, league numbers and the story
            behind the standings.
          </p>
        </div>
        <div className="stats-hero-icon">⚽</div>
      </section>

      <div className="stats-demo-note">
        <span>ⓘ</span>
        DEMO SEASON STATISTICS — NOT LIVE OFFICIAL LEAGUE DATA
      </div>

      <section className="stats-metric-grid">
        <article className="stats-metric">
          <span>REGISTERED CLUBS</span>
          <strong>{clubs.length}</strong>
          <small>Clubs in the project database</small>
        </article>

        <article className="stats-metric">
          <span>SQUAD PLAYERS</span>
          <strong>{players.length}</strong>
          <small>Players listed in the database</small>
        </article>

        <article className="stats-metric">
          <span>MATCHES PLAYED</span>
          <strong>{totalMatches}</strong>
          <small>Calculated from club appearances</small>
        </article>

        <article className="stats-metric">
          <span>GOALS SCORED</span>
          <strong>{totalGoals}</strong>
          <small>Combined goals for all clubs</small>
        </article>
      </section>

      <section className="stats-section">
        <div className="stats-section-heading">
          <div>
            <span>CLUB PERFORMANCE</span>
            <h2>Goals scored leaders</h2>
          </div>
          <span className="stats-unit">TOP 5 CLUBS</span>
        </div>

        <div className="stats-panel">
          {topClubs.map((team, index) => (
            <div className="stats-bar-row" key={team.club}>
              <div className="stats-bar-label">
                <span className="stats-bar-rank">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClubLogo name={team.club} size={34} />

                <strong>{team.club}</strong>
                <b>{team.goalsFor}</b>
              </div>

              <div className="stats-bar-track">
                <div
                  className="stats-bar-fill"
                  style={{
                    width: `${(team.goalsFor / maxGoals) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-section-heading">
          <div>
            <span>LEAGUE BREAKDOWN</span>
            <h2>Club statistics</h2>
          </div>
          <span className="stats-unit">
            ALL {pointsTable.length} CLUBS
          </span>
        </div>

        <div className="stats-table-wrap">
          <table className="stats-table">
            <thead>
              <tr>
                <th>POS</th>
                <th>CLUB</th>
                <th>MP</th>
                <th>W</th>
                <th>GF</th>
                <th>GA</th>
                <th>GD</th>
                <th>PTS</th>
              </tr>
            </thead>

            <tbody>
              {sortedTable.map((team, index) => (
                <tr key={team.club}>
                  <td>{String(index + 1).padStart(2, "0")}</td>

                  <td>
                    <div className="stats-table-club">
                      <ClubLogo name={team.club} size={32} />
                      <strong>{team.club}</strong>
                    </div>
                  </td>

                  <td>{team.played}</td>
                  <td>{team.won}</td>
                  <td>{team.goalsFor}</td>
                  <td>{team.goalsAgainst}</td>

                  <td
                    className={
                      team.goalDifference >= 0
                        ? "stats-positive"
                        : "stats-negative"
                    }
                  >
                    {team.goalDifference > 0 ? "+" : ""}
                    {team.goalDifference}
                  </td>

                  <td>
                    <strong className="stats-points">
                      {team.points}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="stats-bottom-grid">
        <article className="stats-highlight-card">
          <span>LEAGUE LEADER</span>

          <div className="stats-leader-club">
            <ClubLogo name={sortedTable[0]?.club} size={58} />
            <h3>{sortedTable[0]?.club}</h3>
          </div>

          <strong>
            {sortedTable[0]?.points} <small>POINTS</small>
          </strong>

          <p>Currently leading the demo points table.</p>
        </article>

        <article className="stats-highlight-card">
          <span>TOTAL CLUB WINS</span>
          <h3>{totalWins}</h3>
          <p>Combined wins recorded across the demo table.</p>
        </article>
      </section>
    </main>
  );
}

