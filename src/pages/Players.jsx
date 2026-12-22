import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { players, clubs as allClubs } from "../data";

export default function Players() {
  const [search, setSearch] = useState("");
  const [club, setClub] = useState("All");
  const [searchParams] = useSearchParams();
  const selectedPlayer = searchParams.get("item");

  const filteredPlayers = players.filter((player) => {
    if (selectedPlayer && player.name !== selectedPlayer) return false;
    const matchesName = player.name.toLowerCase().includes(search.toLowerCase());
    const matchesClub = club === "All" || player.club === club;
    return matchesName && matchesClub;
  });

  return (
    <main className="content-page players-page">
      <div className="page-heading">
        <span>MEET THE STARS</span>
        <h1>PLAYER PROFILES</h1>
        <p>Discover the footballers of Indian football.</p>
      </div>

      <div className="player-filters">
        <input
          type="text"
          placeholder="Search player..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={club} onChange={(e) => setClub(e.target.value)}>
          <option value="All">All Clubs</option>
          {allClubs.map((team) => (
            <option key={team.id} value={team.name}>{team.name}</option>
          ))}
        </select>
      </div>

      <p className="player-count">SHOWING {filteredPlayers.length} PLAYERS</p>

      <div className="player-grid">
        {filteredPlayers.map((player) => (
          <article className="player-card" key={player.id}>
            <div className="player-photo-wrap">
              <img
                className="player-photo"
                src={player.club === "Kerala Blasters FC" ? `/images/players/${player.id}.jpg` : "/images/players/unavailable.jpg"}
                alt={player.name}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling.style.display = "flex";
                }}
              />
              <div className="player-photo-fallback">
                {player.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
              </div>
              {player.number != null && (
                <span className="player-number">#{player.number}</span>
              )}
            </div>
            <h2>{player.name}</h2>
            <p>{player.club}</p>
            <p>{player.position}{player.nationality ? ` · ${player.nationality}` : ""}</p>
          </article>
        ))}

        {filteredPlayers.length === 0 && <p>No players found.</p>}
      </div>
    </main>
  );
}
