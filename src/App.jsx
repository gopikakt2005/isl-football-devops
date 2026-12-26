
import { useState, useMemo } from "react";
import {
  NavLink,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Clubs from "./pages/Clubs";
import ClubDetails from "./pages/ClubDetails";
import Players from "./pages/Players";
import Fixtures from "./pages/Fixtures";
import PointsTable from "./pages/PointsTable";
import FanZone from "./pages/FanZone";
import Leaderboard from "./pages/Leaderboard";
import Venues from "./pages/Venues";
import News from "./pages/News";
import Stats from "./pages/Stats";

import { clubs, players } from "./data";
import "./App.css";

export default function App() {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (query.length < 2) return [];

    const clubResults = clubs
      .filter((club) =>
        [club.name, club.shortName].some((value) =>
          value.toLowerCase().includes(query)
        )
      )
      .map((club) => ({
        title: club.name,
        detail: `${club.city} · ${club.stadium}`,
        type: "CLUB",
        path: `/clubs?item=${encodeURIComponent(club.id)}`,
      }));

    const venueResults = clubs
      .filter((club) =>
        [club.stadium, club.city].some((value) =>
          value.toLowerCase().includes(query)
        )
      )
      .map((club) => ({
        title: club.stadium,
        detail: `${club.city} · ${club.name}`,
        type: "VENUE",
        path: `/venues?item=${encodeURIComponent(club.stadium)}`,
      }))
      .filter(
        (venue, index, venues) =>
          venues.findIndex((item) => item.title === venue.title) === index
      );

    const playerResults = players
      .filter((player) =>
        [player.name, player.club, player.position].some((value) =>
          value.toLowerCase().includes(query)
        )
      )
      .slice(0, 8)
      .map((player) => ({
        title: player.name,
        detail: `${player.club} · ${player.position}`,
        type: "PLAYER",
        path: `/players?item=${encodeURIComponent(player.name)}`,
      }));

    const newsResults = [
      ["The Clubs That Make Indian Football Special", "CLUB NEWS"],
      ["Players to Keep an Eye On", "PLAYER WATCH"],
      ["The Excitement of Matchday", "MATCHDAY"],
      ["A Look at Indian Football Venues", "LEAGUE"],
    ]
      .filter(([title, category]) =>
        `${title} ${category}`.toLowerCase().includes(query)
      )
      .map(([title, category]) => ({
        title,
        detail: category,
        type: "NEWS",
        path: `/news?item=${encodeURIComponent(title)}`,
      }));

    return [
      ...clubResults,
      ...playerResults,
      ...venueResults,
      ...newsResults,
    ].slice(0, 12);
  }, [searchQuery]);

  const closeMenus = () => {
    setMoreOpen(false);
    setMobileOpen(false);
  };

  const openSearchResult = (path) => {
    navigate(path);
    setSearchOpen(false);
    setSearchQuery("");
    closeMenus();
  };

  const mainItems = [
    { name: "Home", path: "/" },
    { name: "Clubs", path: "/clubs" },
    { name: "Players", path: "/players" },
    { name: "Fixtures", path: "/fixtures" },
  ];

  const moreItems = [
    { name: "Points Table", path: "/points-table" },
    { name: "Stats Hub", path: "/stats" },
    { name: "Fan Zone", path: "/fan-zone" },
    { name: "Leaderboard", path: "/leaderboard" },
    { name: "Venues", path: "/venues" },
    { name: "News", path: "/news" },
  ];

  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand" onClick={closeMenus}>
          <span className="brand-icon">⚽</span>
          ISL <span>FOOTBALL HUB</span>
        </Link>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

        <nav className={mobileOpen ? "navbar-nav mobile-open" : "navbar-nav"}>
          {mainItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenus}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div className="nav-more">
            <button
              className={`nav-more-toggle ${moreOpen ? "active" : ""}`}
              onClick={() => setMoreOpen(!moreOpen)}
              aria-expanded={moreOpen}
            >
              More <span>{moreOpen ? "▲" : "▼"}</span>
            </button>

            {moreOpen && (
              <div className="nav-dropdown">
                {moreItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      isActive
                        ? "nav-dropdown-link active"
                        : "nav-dropdown-link"
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="global-search">
          <button
            className="search-toggle"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setSearchQuery("");
            }}
            aria-label="Open global search"
            aria-expanded={searchOpen}
          >
            {searchOpen ? "✕" : "⌕"}
          </button>

          {searchOpen && (
            <div className="search-panel">
              <input
                type="search"
                className="global-search-input"
                placeholder="Search clubs, players, venues, news..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoFocus
              />

              <div className="search-results">
                {searchQuery.trim().length < 2 ? (
                  <p className="search-hint">
                    Type at least 2 characters to search.
                  </p>
                ) : searchResults.length > 0 ? (
                  searchResults.map((result, index) => (
                    <button
                      key={`${result.type}-${result.title}-${index}`}
                      className="search-result"
                      onClick={() => openSearchResult(result.path)}
                    >
                      <span className="search-result-type">
                        {result.type}
                      </span>

                      <span className="search-result-info">
                        <strong>{result.title}</strong>
                        <small>{result.detail}</small>
                      </span>

                      <span className="search-result-arrow">↗</span>
                    </button>
                  ))
                ) : (
                  <p className="search-hint">
                    No results found. Try another keyword.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:clubId" element={<ClubDetails />} />
        <Route path="/players" element={<Players />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/points-table" element={<PointsTable />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/fan-zone" element={<FanZone />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/news" element={<News />} />
      </Routes>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span>⚽</span> THE ISL HUB
            </Link>

            <p className="footer-description">
              Your home for Indian football. Explore clubs, discover players,
              follow fixtures and celebrate the passion of the beautiful game.
            </p>

            <span className="footer-tagline">
              THE HEARTBEAT OF INDIAN FOOTBALL.
            </span>
          </div>

          <div className="footer-column">
            <h3>EXPLORE</h3>
            <Link to="/clubs">All Clubs</Link>
            <Link to="/players">Players</Link>
            <Link to="/fixtures">Fixtures</Link>
            <Link to="/venues">Stadiums & Venues</Link>
          </div>

          <div className="footer-column">
            <h3>LEAGUE</h3>
            <Link to="/points-table">Points Table</Link>
            <Link to="/stats">Stats Hub</Link>
            <Link to="/leaderboard">Leaderboard</Link>
            <Link to="/fan-zone">Fan Zone</Link>
            <Link to="/news">Newsroom</Link>
          </div>

          <div className="footer-column footer-project">
            <h3>THE PROJECT</h3>
            <p>
              A football-focused portfolio project built with modern web
              and DevOps technologies.
            </p>
            <span>BUILT FOR THE LOVE OF FOOTBALL.</span>
            <a
              className="footer-github-link"
              href="https://github.com/gopikakt2005/isl-football-devops"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden="true">⌘</span> VIEW SOURCE CODE ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} THE ISL HUB. All rights reserved.
          </span>
          <span>Football brings us together.</span>
        </div>
      </footer>
    </>
  );
}

