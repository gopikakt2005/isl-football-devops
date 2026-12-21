import { NavLink, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Clubs from "./pages/Clubs";
import ClubDetails from "./pages/ClubDetails";
import Players from "./pages/Players";
import Fixtures from "./pages/Fixtures";
import PointsTable from "./pages/PointsTable";
import FanZone from "./pages/FanZone";
import "./App.css";

export default function App() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Clubs", path: "/clubs" },
    { name: "Players", path: "/players" },
    { name: "Fixtures", path: "/fixtures" },
    { name: "Points Table", path: "/points-table" },
    { name: "Fan Zone", path: "/fan-zone" },
  ];

  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">⚽</span>
          ISL <span>FOOTBALL HUB</span>
        </Link>
        <nav>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/clubs/:clubId" element={<ClubDetails />} />
        <Route path="/players" element={<Players />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/points-table" element={<PointsTable />} />
        <Route path="/fan-zone" element={<FanZone />} />
      </Routes>

      <footer className="footer">
        <h2>ISL FOOTBALL HUB</h2>
        <p>THE HEARTBEAT OF INDIAN FOOTBALL.</p>
        <span>Football brings us together.</span>
      </footer>
    </>
  );
}
