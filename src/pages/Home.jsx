import { Link } from "react-router-dom";
import { clubs, fixtures, players } from "../data";

import bengaluru from "../assets/logos/bengaluru.png";
import chennaiyin from "../assets/logos/chennaiyin.png";
import churchill from "../assets/logos/churchill.png";
import eastBengal from "../assets/logos/east-bengal.png";
import fcGoa from "../assets/logos/fc-goa.png";
import interKashi from "../assets/logos/inter-kashi.png";
import keralaBlasters from "../assets/logos/kerala-blasters.png";
import mohunBagan from "../assets/logos/mohun-bagan.png";
import mumbaiCity from "../assets/logos/mumbai-city.png";
import northeastUnited from "../assets/logos/northeast-united.png";
import odisha from "../assets/logos/odisha.png";
import punjab from "../assets/logos/punjab.png";
import sportingDelhi from "../assets/logos/sporting-delhi.png";

const clubLogos = {
  bengaluru,
  chennaiyin,
  churchill,
  "east-bengal": eastBengal,
  "fc-goa": fcGoa,
  "inter-kashi": interKashi,
  "kerala-blasters": keralaBlasters,
  "mohun-bagan": mohunBagan,
  "mumbai-city": mumbaiCity,
  "northeast-united": northeastUnited,
  odisha,
  punjab,
  "sporting-delhi": sportingDelhi,
};

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO THE ISL HUB</span>

          <h1>
            THE HEARTBEAT OF
            <span> INDIAN FOOTBALL.</span>
          </h1>

          <p>
            Discover every club, explore player profiles,
            follow league standings and experience the passion
            of Indian football.
          </p>

          <div className="home-actions">
            <Link to="/clubs" className="hero-button">
              EXPLORE CLUBS →
            </Link>

            <Link to="/fixtures" className="hero-secondary-button">
              VIEW FIXTURES →
            </Link>
          </div>

          <div className="home-trust-line">
            <span>13 CLUBS</span>
            <span>PLAYER PROFILES</span>
            <span>LEAGUE COVERAGE</span>
          </div>
        </div>
      </section>

      <section className="home-explore">
        <div className="home-section-heading">
          <span>EXPLORE THE LEAGUE</span>
          <h2>YOUR FOOTBALL DESTINATION</h2>
          <p>Everything you need to follow Indian football.</p>
        </div>

        <div className="home-feature-grid">
          <Link to="/clubs" className="home-feature-card">
            <span>01</span>
            <h3>ISL CLUBS</h3>
            <p>Discover all participating clubs and their profiles.</p>
            <strong>EXPLORE CLUBS →</strong>
          </Link>

          <Link to="/players" className="home-feature-card">
            <span>02</span>
            <h3>PLAYERS</h3>
            <p>Explore player profiles and squad information.</p>
            <strong>MEET THE PLAYERS →</strong>
          </Link>

          <Link to="/fixtures" className="home-feature-card">
            <span>03</span>
            <h3>FIXTURES</h3>
            <p>Follow upcoming matches and match results.</p>
            <strong>VIEW FIXTURES →</strong>
          </Link>

          <Link to="/points-table" className="home-feature-card">
            <span>04</span>
            <h3>POINTS TABLE</h3>
            <p>Track club rankings and league standings.</p>
            <strong>VIEW STANDINGS →</strong>
          </Link>
        </div>
      </section>

      <section className="club-statistics-section">
        <div className="home-section-heading">
          <span>THE LEAGUE IN NUMBERS</span>
          <h2>CLUB STATISTICS</h2>
          <p>A quick overview of clubs and player positions in THE ISL HUB.</p>
        </div>

        <div className="club-statistics-grid">
          {[
            { label: "ISL CLUBS", value: clubs.length, icon: "🏆" },
            { label: "TOTAL PLAYERS", value: players.length, icon: "⚽" },
            { label: "GOALKEEPERS", value: players.filter(p => p.position === "Goalkeeper").length, icon: "🧤" },
            { label: "DEFENDERS", value: players.filter(p => p.position === "Defender").length, icon: "🛡️" },
            { label: "MIDFIELDERS", value: players.filter(p => p.position === "Midfielder").length, icon: "🎯" },
            { label: "FORWARDS", value: players.filter(p => p.position === "Forward").length, icon: "🥅" }
          ].map((stat) => (
            <article className="club-stat-card" key={stat.label}>
              <span className="club-stat-icon">{stat.icon}</span>
              <strong>{stat.value}</strong>
              <p>{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-fixtures-section">
        <div className="home-section-heading">
          <span>MATCHDAY CENTRE</span>
          <h2>UPCOMING FIXTURES</h2>
          <p>Keep track of the next matchups across the league.</p>
        </div>

        <div className="home-fixtures-grid">
          {fixtures.map((match) => (
            <article className="home-fixture-card" key={match.id}>
              <span className="home-fixture-label">UPCOMING MATCH</span>
              <div className="home-fixture-teams">
                <strong>{match.home}</strong>
                <span>VS</span>
                <strong>{match.away}</strong>
              </div>
              <div className="home-fixture-meta">
                <span>{match.date}</span>
                <span>{match.venue}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="featured-clubs-footer">
          <Link to="/fixtures">VIEW ALL FIXTURES →</Link>
        </div>
      </section>

      <section className="player-spotlight-section">
        <div className="home-section-heading">
          <span>THE TALENT ON THE PITCH</span>
          <h2>PLAYER SPOTLIGHT</h2>
          <p>Meet some of the players making Indian football exciting.</p>
        </div>

        <div className="player-spotlight-grid">
          {players.filter((player) => [1, 2, 3, 4].includes(player.id)).map((player) => (
            <article className="spotlight-player-card" key={player.id}>
              <div className="spotlight-player-photo">
                <img
                  src={player.club === "Kerala Blasters FC" ? `/images/players/${player.id}.jpg` : "/images/players/unavailable.jpg"}
                  alt={player.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextElementSibling.style.display = "flex";
                  }}
                />
                <span>{player.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>
              </div>
              <div className="spotlight-player-info">
                <h3>{player.name}</h3>
                <p>{player.club}</p>
                <strong>{player.position}</strong>
              </div>
            </article>
          ))}
        </div>

        <div className="featured-clubs-footer">
          <Link to="/players">EXPLORE ALL PLAYERS →</Link>
        </div>
      </section>

      <section className="featured-clubs-section">
        <div className="home-section-heading">
          <span>THE CLUBS</span>
          <h2>MEET THE ISL CLUBS</h2>
          <p>Discover the teams that bring Indian football to life.</p>
        </div>

        <div className="featured-clubs-grid">
          {clubs.map((club) => (
            <Link
              to={`/clubs/${club.id}`}
              className="featured-club-card"
              key={club.id}
            >
              <div className="featured-club-logo">
                <img src={clubLogos[club.id]} alt={`${club.name} logo`} />
              </div>
              <h3>{club.name}</h3>
              <span>{club.city}</span>
              <strong>VIEW CLUB →</strong>
            </Link>
          ))}
        </div>

        <div className="featured-clubs-footer">
          <Link to="/clubs">EXPLORE ALL CLUBS →</Link>
        </div>
      </section>
    </main>
  );
}
