
import React, { useMemo, useState } from "react";
import { fixtures } from "../data";

const clubLogoNames = {
  "Kerala Blasters FC": ["kerala", "kbfc", "blasters"],
  "Bengaluru FC": ["bengaluru"],
  "FC Goa": ["fcgoa", "fc-goa", "goa"],
  "Mumbai City FC": ["mumbai"],
  "East Bengal FC": ["eastbengal", "east-bengal"],
  "Chennaiyin FC": ["chennaiyin"],
  "Mohun Bagan Super Giant": ["mohunbagan", "mohun-bagan"],
  "NorthEast United FC": ["northeast", "north-east"],
  "Odisha FC": ["odisha"],
  "Punjab FC": ["punjab"],
  "Inter Kashi": ["interkashi", "inter-kashi"],
  "Churchill Brothers FC": ["churchill"],
  "Sporting Club Delhi": ["sporting", "delhi"],
};

const logoFiles = import.meta.glob(
  "../assets/logos/*.{png,jpg,jpeg,webp,svg}",
  { eager: true, query: "?url", import: "default" }
);

function getClubLogo(clubName) {
  const aliases = clubLogoNames[clubName] || [];

  const match = Object.entries(logoFiles).find(([path]) => {
    const filename = path.split("/").pop().toLowerCase();
    const cleanName = filename
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-z0-9]/g, "");

    return aliases.some((alias) =>
      cleanName.includes(alias.replace(/[^a-z0-9]/g, ""))
    );
  });

  return match ? match[1] : "";
}

export default function Fixtures() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedClub, setSelectedClub] = useState("all");

  const clubs = useMemo(
    () => [...new Set(fixtures.flatMap((match) => [match.home, match.away]))].sort(),
    []
  );

  const filteredFixtures = fixtures.filter((match) => {
    const clubMatches =
      selectedClub === "all" ||
      match.home === selectedClub ||
      match.away === selectedClub;

    // No verified results are currently available.
    const statusMatches = activeTab !== "results";

    return clubMatches && statusMatches;
  });

  return (
    <main className="content-page fixtures-page match-centre-page">
      <div className="page-heading">
        <span>THE ACTION</span>
        <h1>MATCH CENTRE</h1>
        <p>
          Your destination for fixtures and matchday updates
          across Indian football.
        </p>
      </div>

      <section className="mc-hero">
        <div className="mc-hero-content">
          <span className="mc-eyebrow">ISL FOOTBALL HUB</span>
          <h2>EVERY MATCH.<br />EVERY MOMENT.</h2>
          <p>Follow the fixtures and get ready for matchday.</p>
          <span className="mc-demo-label">DEMO FIXTURE DATA</span>
        </div>

        <div className="mc-hero-stat">
          <strong>{fixtures.length}</strong>
          <span>LISTED FIXTURES</span>
          <div className="mc-stat-line" />
          <small>Schedule subject to official announcement</small>
        </div>
      </section>

      <section className="mc-controls">
        <div className="mc-section-heading">
          <span>LEAGUE SCHEDULE</span>
          <h2>EXPLORE MATCHES</h2>
        </div>

        <div className="mc-tabs">
          {[
            { id: "all", label: "All Matches" },
            { id: "upcoming", label: "Upcoming" },
            { id: "results", label: "Results" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`mc-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mc-filter">
          <label htmlFor="mc-club-filter">FILTER BY CLUB</label>
          <select
            id="mc-club-filter"
            value={selectedClub}
            onChange={(event) => setSelectedClub(event.target.value)}
          >
            <option value="all">All Clubs</option>
            {clubs.map((club) => (
              <option key={club} value={club}>{club}</option>
            ))}
          </select>
        </div>
      </section>

      <div className="mc-results-heading">
        <div>
          <span>FIXTURE CENTRE</span>
          <h2>
            {activeTab === "results"
              ? "MATCH RESULTS"
              : activeTab === "upcoming"
                ? "UPCOMING FIXTURES"
                : "ALL MATCHES"}
          </h2>
        </div>
        <span className="mc-count">
          {filteredFixtures.length} MATCHES
        </span>
      </div>

      {activeTab === "results" ? (
        <div className="mc-empty-state">
          <div className="mc-empty-icon">⚽</div>
          <h3>No verified results available</h3>
          <p>
            Official match results will appear here once they are available.
          </p>
          <span>NO DEMO SCORES DISPLAYED</span>
        </div>
      ) : filteredFixtures.length === 0 ? (
        <div className="mc-empty-state">
          <div className="mc-empty-icon">⚽</div>
          <h3>No fixtures found</h3>
          <p>Try selecting another club.</p>
        </div>
      ) : (
        <div className="mc-fixture-grid">
          {filteredFixtures.map((match, index) => (
            <article className="mc-fixture-card" key={match.id}>
              <div className="mc-card-top">
                <span>MATCH {String(index + 1).padStart(2, "0")}</span>
                <span className="mc-upcoming-status">UPCOMING</span>
              </div>

              <div className="mc-teams">
                <div className="mc-team">
                  {getClubLogo(match.home) ? (
                    <img
                      src={getClubLogo(match.home)}
                      alt={`${match.home} logo`}
                    />
                  ) : (
                    <div className="mc-logo-fallback">⚽</div>
                  )}
                  <h3>{match.home}</h3>
                  <span>HOME</span>
                </div>

                <div className="mc-vs">VS</div>

                <div className="mc-team">
                  {getClubLogo(match.away) ? (
                    <img
                      src={getClubLogo(match.away)}
                      alt={`${match.away} logo`}
                    />
                  ) : (
                    <div className="mc-logo-fallback">⚽</div>
                  )}
                  <h3>{match.away}</h3>
                  <span>AWAY</span>
                </div>
              </div>

              <div className="mc-match-info">
                <div>
                  <span>DATE & TIME</span>
                  <strong>{match.date}</strong>
                </div>
                <div>
                  <span>VENUE</span>
                  <strong>{match.venue}</strong>
                </div>
              </div>

              <div className="mc-card-footer">
                <span>ISL FOOTBALL HUB</span>
                <span>DEMO FIXTURE</span>
              </div>
            </article>
          ))}
        </div>
      )}

      <section className="mc-guide">
        <div className="mc-guide-heading">
          <span>MATCH CENTRE GUIDE</span>
          <h2>Everything you need for matchday.</h2>
          <p>Explore fixtures and follow your favourite clubs in one place.</p>
        </div>

        <div className="mc-guide-grid">
          <article className="mc-guide-item">
            <div className="mc-guide-icon">⚽</div>
            <h3>Upcoming Fixtures</h3>
            <p>Explore listed matches with team, date and venue information.</p>
          </article>

          <article className="mc-guide-item">
            <div className="mc-guide-icon">🏆</div>
            <h3>Choose Your Club</h3>
            <p>Use the club filter to find fixtures featuring your favourite team.</p>
          </article>

          <article className="mc-guide-item">
            <div className="mc-guide-icon">📋</div>
            <h3>Match Results</h3>
            <p>Verified results will be displayed when reliable information is available.</p>
          </article>
        </div>

        <div className="mc-guide-note">
          <strong>About this project</strong>
          <p>This is an independent ISL Football Hub portfolio project. Fixture information is demonstration data, not an official live league schedule or live score service.</p>
        </div>
      </section>
    </main>
  );
}

