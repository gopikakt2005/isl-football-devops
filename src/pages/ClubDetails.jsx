
import { useParams, Link } from "react-router-dom";
import { clubs, players } from "../data";

import bengaluruLogo from "../assets/logos/bengaluru.png";
import chennaiyinLogo from "../assets/logos/chennaiyin.png";
import churchillLogo from "../assets/logos/churchill.png";
import eastBengalLogo from "../assets/logos/east-bengal.png";
import fcGoaLogo from "../assets/logos/fc-goa.png";
import interKashiLogo from "../assets/logos/inter-kashi.png";
import keralaLogo from "../assets/logos/kerala-blasters.png";
import mohunBaganLogo from "../assets/logos/mohun-bagan.png";
import mumbaiCityLogo from "../assets/logos/mumbai-city.png";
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
  "mumbai-city": mumbaiCityLogo,
  "northeast-united": northeastLogo,
  odisha: odishaLogo,
  punjab: punjabLogo,
  "sporting-delhi": sportingDelhiLogo,
};

export default function ClubDetails() {
  const { clubId } = useParams();
  const club = clubs.find((item) => item.id === clubId);

  if (!club) {
    return (
      <main className="content-page club-details-page">
        <h1>Club not found</h1>
        <Link to="/clubs">Back to Clubs</Link>
      </main>
    );
  }

  const squad = players.filter((player) => player.club === club.name);
  const positions = ["Goalkeeper", "Defender", "Midfielder", "Forward"];

  return (
    <main className="content-page club-details-page">
      <Link to="/clubs" className="back-link">
        ← Back to Clubs
      </Link>

      <section className="club-details-hero">
        <img
          src={clubLogos[club.id]}
          alt={`${club.name} logo`}
          style={{
            width: "180px",
            height: "180px",
            objectFit: "contain",
            display: "block",
            margin: "0 auto 25px",
          }}
        />

        <span>CLUB PROFILE</span>
        <h1>{club.name}</h1>
        <p>{club.shortName}</p>
        <p>Head Coach: {club.coach}</p>
        <p>Home Stadium: {club.stadium}</p>
        <p>Location: {club.city}</p>
      </section>

      {club.id === "kerala-blasters" && (
        <img
          src="/images/kbfc-team-photo.jpg"
          alt="Kerala Blasters team"
          className="kbfc-team-banner"
        />
      )}

      <section className="squad-section">

        <div className="squad-photo-wrap">
          <img
            src={`/images/squads/${club.id}.jpg`}
            alt={`${club.name} squad`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling.style.display = "flex";
            }}
          />
          <div className="squad-photo-fallback">
            <span>{club.shortName}</span>
            <h2>TEAM SQUAD</h2>
            <p>{club.name}</p>
            <small>Official squad photo coming soon</small>
          </div>
        </div>

        {positions.map((position) => {
          const positionPlayers = squad.filter(
            (player) => player.position === position
          );

          if (positionPlayers.length === 0) return null;

          return (
            <div className="squad-group" key={position}>
              <h2>{position}s</h2>
              <div className="squad-grid">
                {positionPlayers.map((player) => (
                  <article className="squad-player-card" key={player.id}>
                    <div className="squad-player-photo">
                      <img
                        src={player.club === "Kerala Blasters FC" ? `/images/players/${player.id}.jpg` : "/images/players/unavailable.jpg"}
                        alt={player.name}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.nextElementSibling.style.display = "flex";
                        }}
                      />
                      <span>
                        {player.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    </div>

                    <span>#{player.number || "—"}</span>
                    <h3>{player.name}</h3>
                    <p>{player.position}</p>
                    {player.nationality && <small>{player.nationality}</small>}
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        {squad.length === 0 && <p>Squad details will be updated soon.</p>}
      </section>
    </main>
  );
}

