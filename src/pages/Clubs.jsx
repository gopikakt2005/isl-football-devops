import { useMemo, useState } from "react";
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

const coachPhotos = {
  bengaluru: "/images/coaches/pep-munoz.jpg",
  chennaiyin: "/images/coaches/clifford-miranda.jpg",
  churchill: "/images/coaches/dimitris-dimitriou.jpg",
  "east-bengal": "/images/coaches/antonio-habas.jpg",
  "fc-goa": "/images/coaches/angel-viadero.jpg",
  "inter-kashi": "/images/coaches/carlos-vaz-pinto.jpg",
  "kerala-blasters": "/images/coaches/ashley-westwood.jpg",
  "mohun-bagan": "/images/coaches/panagiotis-dilmperis.jpg",
  "mumbai-city": "/images/coaches/ashvir-singh-johal.jpg",
  "northeast-united": "/images/coaches/juan-pedro-benali.jpg",
  odisha: "/images/coaches/bibiano-fernandes.jpg",
  punjab: "/images/coaches/pavlos-dermitzakis.jpg",
  "sporting-delhi": "/images/coaches/tomasz-tchorz.jpg",
};

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function Clubs() {
  const [searchParams] = useSearchParams();
  const selectedClub = searchParams.get("item");
  const [search, setSearch] = useState("");

  const visibleClubs = useMemo(() => {
    let result = selectedClub
      ? clubs.filter((club) => club.id === selectedClub)
      : clubs;

    if (search.trim()) {
      const query = search.toLowerCase().trim();
      result = result.filter((club) =>
        [club.name, club.city, club.coach, club.stadium]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query))
      );
    }

    return result;
  }, [selectedClub, search]);

  return (
    <main className="content-page clubs-page">
      <div className="page-heading">
        <span>THE LEAGUE</span>
        <h1>ISL CLUBS</h1>
        <p>
          Discover the clubs, players and home grounds that
          bring Indian football to life.
        </p>
      </div>

      <section className="clubs-directory">
        <div className="clubs-directory-heading">
          <div>
            <span>OFFICIAL CLUB DIRECTORY</span>
            <h2>EXPLORE THE TEAMS</h2>
          </div>
          <strong>{visibleClubs.length} CLUBS FOUND</strong>
        </div>

        <div className="clubs-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search club, city, coach or stadium..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {visibleClubs.length > 0 ? (
          <div className="club-grid">
            {visibleClubs.map((club, index) => (
              <Link
                to={`/clubs/${club.id}`}
                className="club-card"
                key={club.id}
              >
                <div className="club-card-top">
                  <span className="club-card-number">
                    CLUB {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="club-logo-frame">
                    <img
                      src={clubLogos[club.id]}
                      alt={`${club.name} logo`}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />
                  </div>
                  <span className="club-card-location">{club.city}</span>
                </div>

                <div className="club-card-info">
                  <h2>{club.name}</h2>

                  <div className="club-coach-panel">
                    <div className="club-coach-avatar">
                      {coachPhotos[club.id] && (
                        <img
                          src={coachPhotos[club.id]}
                          alt={`${club.coach} portrait`}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                            event.currentTarget.nextElementSibling.style.display = "flex";
                          }}
                        />
                      )}
                      <span
                        className="club-coach-initials"
                        style={{
                          display: coachPhotos[club.id] ? "none" : "flex",
                        }}
                      >
                        {getInitials(club.coach)}
                      </span>
                    </div>

                    <div className="club-coach-details">
                      <span>HEAD COACH</span>
                      <strong>{club.coach || "To be announced"}</strong>
                    </div>
                  </div>

                  <div className="club-ground-details">
                    <span className="club-ground-icon">⌖</span>
                    <div>
                      <span>HOME GROUND</span>
                      <strong>{club.stadium || "To be announced"}</strong>
                    </div>
                  </div>

                  <div className="club-card-footer">
                    <span>EXPLORE CLUB</span>
                    <span className="club-card-arrow">↗</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="clubs-empty">
            <h3>No clubs found</h3>
            <p>Try searching with another club name or city.</p>
          </div>
        )}
      </section>
    </main>
  );
}
