import { clubs } from "../data";

export default function FanZone() {
  return (
    <main className="content-page fanzone-page">
      <div className="page-heading">
        <span>UNITED BY FOOTBALL</span>
        <h1>THE FAN ZONE</h1>
        <p>Every club. Every fan. One football community.</p>
      </div>

      <section className="fan-banner">
        <h2>WHO DESERVES THE BIGGEST CHEER?</h2>
        <p>Celebrate your club and show your football passion.</p>
      </section>

      <div className="club-grid">
        {clubs.map((club) => (
          <article className="club-card fan-card" key={club.id}>
            <span className="fan-tag">FAN COMMUNITY</span>
            <h2>{club.name}</h2>
            <p>Show your support for {club.shortName}!</p>
          </article>
        ))}
      </div>
    </main>
  );
}
