
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { players, clubs as allClubs } from "../data";

import bengaluruLogo from "../assets/logos/bengaluru.png";
import chennaiyinLogo from "../assets/logos/chennaiyin.png";
import churchillLogo from "../assets/logos/churchill.png";
import eastBengalLogo from "../assets/logos/east-bengal.png";
import goaLogo from "../assets/logos/fc-goa.png";
import interKashiLogo from "../assets/logos/inter-kashi.png";
import keralaLogo from "../assets/logos/kerala-blasters.png";
import mohunBaganLogo from "../assets/logos/mohun-bagan.png";
import mumbaiLogo from "../assets/logos/mumbai-city.png";
import northeastLogo from "../assets/logos/northeast-united.png";
import odishaLogo from "../assets/logos/odisha.png";
import punjabLogo from "../assets/logos/punjab.png";
import sportingLogo from "../assets/logos/sporting-delhi.png";

export default function Players() {
  const [search, setSearch] = useState("");
  const [club, setClub] = useState("All");
  const [position, setPosition] = useState("All");
  const [failedPhotos, setFailedPhotos] = useState([]);
  const [searchParams] = useSearchParams();

  const selectedPlayer = searchParams.get("item");

  // Players to hide from the Players page
  const hiddenPlayerNames = [
    "Sandip Mandi",
    "Danish Farooq",
    "Guite Vanlalpeka",
    "Laishram Rishikanta Meitei",
    "Mohammed Aimen",
    "Yohann Victor Britto",
    "Lalramsanga",
    "Pasang Dorjee Tamang",
    "Stendly Fernandes",
    "Moses Lalrinzuala",
    "Yohann Britto",
    "Bogdan Mandic",
    "John Okoli",
    "Aorem Mahesh Singh",
    "ara Sharma",
    "Sayan Banerjee"
  ];

  const clubFolders = {
    "Bengaluru FC": "bengaluru-fc",
    "East Bengal FC": "east-bengal-fc",
    "Chennaiyin FC": "chennaiyin-fc",
    "FC Goa": "fc-goa",
    "Inter Kashi": "inter-kashi",
    "Mohun Bagan Super Giant": "mohun-bagan",
    "Mumbai City FC": "mumbai-city",
    "Odisha FC": "odisha",
    "Punjab FC": "punjab",
    "Sporting Club Delhi": "sporting-delhi",
    "Churchill Brothers FC": "churchill-brothers",
    "NorthEast United FC": "northeast-united"
  };

  const clubLogos = {
    "Bengaluru FC": bengaluruLogo,
    "Chennaiyin FC": chennaiyinLogo,
    "Churchill Brothers FC": churchillLogo,
    "East Bengal FC": eastBengalLogo,
    "FC Goa": goaLogo,
    "Inter Kashi": interKashiLogo,
    "Kerala Blasters FC": keralaLogo,
    "Mohun Bagan Super Giant": mohunBaganLogo,
    "Mumbai City FC": mumbaiLogo,
    "NorthEast United FC": northeastLogo,
    "Odisha FC": odishaLogo,
    "Punjab FC": punjabLogo,
    "Sporting Club Delhi": sportingLogo
  };

  const getPlayerPhoto = (player) => {
    if (player.club === "Kerala Blasters FC") {
      return `/images/players/${player.id}.jpg`;
    }

    const folder = clubFolders[player.club];

    if (!folder) return "";

    const ext =
      player.club === "Bengaluru FC" ? "jpg" : "png";

    return `/images/players/${folder}/${player.id}.${ext}`;
  };

  const filteredPlayers = players.filter((player) => {
    const isHidden = hiddenPlayerNames.some((name) =>
      player.name.toLowerCase().includes(name.toLowerCase())
    );

    if (isHidden) return false;

    if (selectedPlayer && player.name !== selectedPlayer) {
      return false;
    }

    const matchesName = player.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesClub =
      club === "All" || player.club === club;

    const matchesPosition =
      position === "All" || player.position === position;

    return matchesName && matchesClub && matchesPosition;
  });

  const visiblePlayers = filteredPlayers.filter((player) => {
    const playerKey = `${player.club}-${player.id}`;
    return !failedPhotos.includes(playerKey);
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

        <select
          value={club}
          onChange={(e) => setClub(e.target.value)}
        >
          <option value="All">All Clubs</option>

          {allClubs.map((team) => (
            <option key={team.id} value={team.name}>
              {team.name}
            </option>
          ))}
        </select>

        <select
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        >
          <option value="All">All Positions</option>

          {[...new Set(players.map((player) => player.position))]
            .filter(Boolean)
            .sort()
            .map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
        </select>

      </div>

      <p className="player-count">
        SHOWING {visiblePlayers.length} PLAYERS
      </p>

      <div className="player-grid">

        {visiblePlayers.map((player) => {
          const playerKey = `${player.club}-${player.id}`;

          return (
            <article className="player-card" key={playerKey}>

              <div className="player-photo-wrap">

                <img
                  className="player-photo"
                  src={getPlayerPhoto(player)}
                  alt={player.name}
                  onError={() => {
                    setFailedPhotos((prev) =>
                      prev.includes(playerKey)
                        ? prev
                        : [...prev, playerKey]
                    );
                  }}
                />

                {player.number != null && (
                  <span className="player-number">
                    #{player.number}
                  </span>
                )}

              </div>

              {clubLogos[player.club] && (
                <img
                  className="player-club-logo"
                  src={clubLogos[player.club]}
                  alt={`${player.club} logo`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}

              <h2>{player.name}</h2>

              <p>{player.club}</p>

              <p>
                {player.position}
                {player.nationality
                  ? ` · ${player.nationality}`
                  : ""}
              </p>

            </article>
          );
        })}

        {visiblePlayers.length === 0 && (
          <p>No players found.</p>
        )}

      </div>
    </main>
  );
}

