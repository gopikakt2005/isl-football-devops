
import { useMemo, useState } from "react";
import { clubs } from "../data";
import { getFanRecords } from "../fanLeaderboard";

import bengaluruLogo from "../assets/logos/bengaluru.png";
import chennaiyinLogo from "../assets/logos/chennaiyin.png";
import churchillLogo from "../assets/logos/churchill.png";
import eastBengalLogo from "../assets/logos/east-bengal.png";
import fcGoaLogo from "../assets/logos/fc-goa.png";
import interKashiLogo from "../assets/logos/inter-kashi.png";
import keralaBlastersLogo from "../assets/logos/kerala-blasters.png";
import mohunBaganLogo from "../assets/logos/mohun-bagan.png";
import mumbaiCityLogo from "../assets/logos/mumbai-city.png";
import northeastUnitedLogo from "../assets/logos/northeast-united.png";
import odishaLogo from "../assets/logos/odisha.png";
import punjabLogo from "../assets/logos/punjab.png";
import sportingDelhiLogo from "../assets/logos/sporting-delhi.png";

const clubLogos = {
  "Bengaluru FC": bengaluruLogo,
  "Chennaiyin FC": chennaiyinLogo,
  "Churchill Brothers FC": churchillLogo,
  "East Bengal FC": eastBengalLogo,
  "FC Goa": fcGoaLogo,
  "Inter Kashi": interKashiLogo,
  "Kerala Blasters FC": keralaBlastersLogo,
  "Mohun Bagan Super Giant": mohunBaganLogo,
  "Mumbai City FC": mumbaiCityLogo,
  "NorthEast United FC": northeastUnitedLogo,
  "Odisha FC": odishaLogo,
  "Punjab FC": punjabLogo,
  "Sporting Club Delhi": sportingDelhiLogo,
};

const scorers = [
  { name: "Sunil Chhetri", club: "Bengaluru FC", goals: 12, assists: 4, image: "/images/players/bengaluru-fc/61.jpg" },
  { name: "Adrian Luna", club: "Kerala Blasters FC", goals: 10, assists: 7, image: "/images/players/26.jpg" },
  { name: "Ryan Williams", club: "Bengaluru FC", goals: 9, assists: 5, image: "/images/players/bengaluru-fc/58.jpg" },
  { name: "Coro", club: "FC Goa", goals: 8, assists: 6, image: "/images/players/fc-goa/coro.jpg" },
  { name: "Irfan Yadwad", club: "Chennaiyin FC", goals: 7, assists: 3, image: "/images/players/chennaiyin-fc/91.png" },
];

const getInitials = (name) =>
  name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

function PlayerPhoto({ player }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="top-scorer-photo">
      {!imageFailed && player.image ? (
        <img
          src={player.image}
          alt={player.name}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span>{getInitials(player.name)}</span>
      )}
    </div>
  );
}

export default function Leaderboard() {
  const [activeTab, setActiveTab] = useState("fans");
  const [records] = useState(() => getFanRecords());

  const fanRankings = useMemo(
    () =>
      Object.values(records).sort(
        (a, b) =>
          (b.bestScore || 0) - (a.bestScore || 0) ||
          (b.pollCount || 0) - (a.pollCount || 0) ||
          (b.quizAttempts || 0) - (a.quizAttempts || 0)
      ),
    [records]
  );

  const clubRankings = useMemo(
    () =>
      clubs
        .map((club) => {
          const record = records[club.id] || {};
          return {
            ...club,
            bestScore: record.bestScore || 0,
            quizAttempts: record.quizAttempts || 0,
            pollCount: record.pollCount || 0,
            activity: (record.quizAttempts || 0) + (record.pollCount || 0),
          };
        })
        .sort(
          (a, b) =>
            b.bestScore - a.bestScore || b.activity - a.activity
        ),
    [records]
  );

  const totalQuizAttempts = fanRankings.reduce(
    (total, fan) => total + (fan.quizAttempts || 0),
    0
  );

  const totalPolls = fanRankings.reduce(
    (total, fan) => total + (fan.pollCount || 0),
    0
  );

  return (
    <main className="content-page leaderboard-page">
      <div className="page-heading">
        <span>THE ISL HUB COMMUNITY</span>
        <h1>FAN LEADERBOARD</h1>
        <p>Celebrate your club, test your knowledge and climb the rankings.</p>
      </div>

      <section className="leaderboard-intro">
        <span>THE SUPPORTERS' CHAMPIONSHIP</span>
        <h2>PASSION EARNS ITS PLACE.</h2>
        <p>
          Every quiz, every vote and every supporter makes our football
          community stronger.
        </p>
        <strong>COMMUNITY RANKINGS · LOCAL DEMO DATA</strong>
      </section>

      <section className="fan-leaderboard-stats">
        <article>
          <span>CLUBS TRACKED</span>
          <strong>{clubs.length}</strong>
          <small>ISL HUB CLUBS</small>
        </article>
        <article>
          <span>QUIZ ATTEMPTS</span>
          <strong>{totalQuizAttempts}</strong>
          <small>COMPLETED QUIZZES</small>
        </article>
        <article>
          <span>POLL PARTICIPATION</span>
          <strong>{totalPolls}</strong>
          <small>RECORDED VOTES</small>
        </article>
      </section>

      <section className="leaderboard-section fan-rankings-section">
        <div className="leaderboard-heading">
          <div>
            <span>COMMUNITY PERFORMANCE</span>
            <h2>THE RANKINGS</h2>
          </div>
          <span>DEMO LEADERBOARD</span>
        </div>

        <div className="fan-leaderboard-tabs">
          <button
            className={activeTab === "fans" ? "active" : ""}
            onClick={() => setActiveTab("fans")}
          >
            FAN RANKINGS
          </button>
          <button
            className={activeTab === "clubs" ? "active" : ""}
            onClick={() => setActiveTab("clubs")}
          >
            CLUB RANKINGS
          </button>
          <button
            className={activeTab === "players" ? "active" : ""}
            onClick={() => setActiveTab("players")}
          >
            TOP SCORERS
          </button>
        </div>

        {activeTab === "fans" && (
          <div className="fan-ranking-list">
            {fanRankings.length === 0 ? (
              <div className="fan-ranking-empty">
                <span>★</span>
                <h3>Your name could be on this leaderboard!</h3>
                <p>
                  Visit the Fan Zone, complete a club quiz and submit a poll
                  vote to start building your supporter record.
                </p>
              </div>
            ) : (
              fanRankings.map((fan, index) => (
                <article className="fan-ranking-card" key={fan.clubId}>
                  <span className={`fan-ranking-position rank-${index + 1}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="fan-ranking-avatar club-ranking-logo">
                    {clubLogos[fan.club] ? (
                      <img
                        src={clubLogos[fan.club]}
                        alt={`${fan.club} logo`}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      getInitials(fan.club || "Fan")
                    )}
                  </div>
                  <div className="fan-ranking-info">
                    <h3>{fan.club}</h3>
                    <p>Community supporter</p>
                  </div>
                  <div className="fan-ranking-detail">
                    <strong>{fan.bestScore || 0}/10</strong>
                    <span>BEST QUIZ</span>
                  </div>
                  <div className="fan-ranking-detail">
                    <strong>{fan.quizAttempts || 0}</strong>
                    <span>QUIZZES</span>
                  </div>
                  <div className="fan-ranking-detail">
                    <strong>{fan.pollCount || 0}</strong>
                    <span>POLLS</span>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === "clubs" && (
          <div className="fan-ranking-list">
            {clubRankings.map((club, index) => (
              <article className="fan-ranking-card" key={club.id}>
                <span className={`fan-ranking-position rank-${index + 1}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="fan-ranking-avatar club-ranking-logo">
                  <img
                    src={clubLogos[club.name]}
                    alt={`${club.name} logo`}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <div className="fan-ranking-info">
                  <h3>{club.name}</h3>
                  <p>{club.city}</p>
                </div>
                <div className="fan-ranking-detail">
                  <strong>{club.bestScore}/10</strong>
                  <span>BEST SCORE</span>
                </div>
                <div className="fan-ranking-detail">
                  <strong>{club.quizAttempts}</strong>
                  <span>QUIZZES</span>
                </div>
                <div className="fan-ranking-detail">
                  <strong>{club.pollCount}</strong>
                  <span>POLLS</span>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === "players" && (
          <div className="leaderboard-list">
            {scorers.map((player, index) => (
              <article className="leaderboard-card" key={player.name}>
                <span className="leaderboard-rank">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="leaderboard-player">
                  <PlayerPhoto player={player} />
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
        )}
      </section>

      <section className="leaderboard-note">
        <strong>HOW FAN RANKINGS WORK</strong>
        <p>
          Club supporter rankings use the best saved quiz score, followed by
          poll participation and quiz attempts. These are local browser demo
          records, not official ISL statistics or a shared global ranking.
        </p>
      </section>
    </main>
  );
}

