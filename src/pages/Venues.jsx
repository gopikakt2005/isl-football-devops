import { useSearchParams } from "react-router-dom";
import { clubs } from "../data";

const stadiumImages = {
  bengaluru: "/images/stadiums/bengaluru.jpg",
  chennaiyin: "/images/stadiums/chennai.jpg",
  churchill: "/images/stadiums/fatorda.jpg",
  "east-bengal": "/images/stadiums/kolkata.jpg",
  "fc-goa": "/images/stadiums/fatorda.jpg",
  "inter-kashi": "/images/stadiums/pune.jpg",
  "kerala-blasters": "/images/stadiums/kochi.jpg",
  "mohun-bagan": "/images/stadiums/kolkata.jpg",
  "mumbai-city": "/images/stadiums/mumbai.jpg",
  "northeast-united": "/images/stadiums/guwahati.jpg",
  odisha: "/images/stadiums/bhubaneswar.jpg",
  punjab: "/images/stadiums/delhi.jpg",
  "sporting-delhi": "/images/stadiums/delhi.jpg",
};

export default function Venues() {
  const [searchParams] = useSearchParams();
  const selectedVenue = searchParams.get("item");

  const visibleClubs = selectedVenue
    ? clubs.filter((club) => club.stadium === selectedVenue)
    : clubs;

  return (
    <main className="content-page venues-page">
      <div className="page-heading">
        <span>THE HOME OF FOOTBALL</span>
        <h1>STADIUMS & VENUES</h1>
        <p>Discover the home grounds behind India's football clubs.</p>
      </div>

      <section className="venues-intro">
        <span>13 CLUBS · ONE PASSION</span>
        <h2>EVERY CLUB HAS A HOME.</h2>
        <p>Explore the stadiums and cities connected to the clubs of Indian football.</p>
      </section>

      <div className="venues-grid">
        {visibleClubs.map((club, index) => (
          <article
            className={`venue-card ${
              selectedVenue === club.stadium ? "venue-card-selected" : ""
            }`}
            id={`venue-${encodeURIComponent(club.stadium)}`}
            key={club.id}
          >
            <div className="venue-card-top">
              <span>HOME GROUND {String(index + 1).padStart(2, "0")}</span>
              <span>ISL</span>
            </div>
            {stadiumImages[club.id] ? (
              <img
                className="venue-image"
                src={stadiumImages[club.id]}
                alt={`${club.stadium}, ${club.city}`}
                loading="lazy"
              />
            ) : (
              <div className="venue-image-fallback">🏟️</div>
            )}
            <h2>{club.stadium}</h2>
            <p className="venue-city">📍 {club.city}</p>
            <div className="venue-divider" />
            <strong>{club.name}</strong>
          </article>
        ))}
      </div>
    </main>
  );
}
