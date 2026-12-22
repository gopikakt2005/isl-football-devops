import { Link, useSearchParams } from "react-router-dom";
import { clubs } from "../data";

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

export default function Clubs() {
  const [searchParams] = useSearchParams();
  const selectedClub = searchParams.get("item");
  const visibleClubs = selectedClub
    ? clubs.filter((club) => club.id === selectedClub)
    : clubs;

  return (
    <main className="content-page clubs-page">
      <div className="page-heading">
        <span>THE LEAGUE</span>
        <h1>ISL CLUBS</h1>
        <p>Discover the clubs competing in Indian football.</p>
      </div>

      <div className="club-grid">
        {visibleClubs.map((club) => (
          <Link
            to={`/clubs/${club.id}`}
            className="club-card"
            key={club.id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="club-card-top">
              <img
                src={clubLogos[club.id]}
                alt={`${club.name} logo`}
                style={{
                  width: "90px",
                  height: "90px",
                  objectFit: "contain"
                }}
              />
              <span className="club-dot" />
            </div>


            <h2>{club.name}</h2>
            <p>Head Coach: {club.coach}</p>
            <p>Stadium: {club.stadium}</p>
            <p>Location: {club.city}</p>
            <span>View Club Details →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
