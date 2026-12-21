import { pointsTable } from "../data";

export default function PointsTable() {
  const sortedTable = [...pointsTable].sort(
    (a, b) =>
      b.points - a.points ||
      b.goalDifference - a.goalDifference ||
      b.goalsFor - a.goalsFor
  );

  return (
    <main className="content-page table-page">
      <div className="page-heading">
        <span>LEAGUE RANKINGS</span>
        <h1>POINTS TABLE</h1>
        <p>Track every club's journey through the season.</p>
      </div>

      <div className="table-wrapper">
        <table className="points-table">
          <thead>
            <tr>
              <th>POS</th>
              <th>CLUB</th>
              <th>MP</th>
              <th>W</th>
              <th>D</th>
              <th>L</th>
              <th>GF</th>
              <th>GA</th>
              <th>GD</th>
              <th>PTS</th>
            </tr>
          </thead>

          <tbody>
            {sortedTable.map((team, index) => (
              <tr key={team.club}>
                <td>{index + 1}</td>
                <td>{team.club}</td>
                <td>{team.played}</td>
                <td>{team.won}</td>
                <td>{team.drawn}</td>
                <td>{team.lost}</td>
                <td>{team.goalsFor}</td>
                <td>{team.goalsAgainst}</td>
                <td>{team.goalDifference}</td>
                <td><strong>{team.points}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="demo-label">
        DEMO TABLE — UPDATE WITH OFFICIAL MATCH RESULTS
      </p>
    </main>
  );
}
