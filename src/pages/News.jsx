import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import keralaOdisha from "../assets/news/kerala-odisha.jpg";
import bengaluruEastBengal from "../assets/news/bengaluru-eastbengal.jpg";
import keralaChurchill from "../assets/news/kerala-churchill.jpg";
import bengaluruOdisha from "../assets/news/bengaluru-odisha.jpg";

const newsItems = [
  {
    category: "MATCHDAY",
    image: keralaOdisha,
    date: "20 DEC 2026",
    title: "Odisha FC Hold Kerala Blasters To Goalless Draw",
    description:
      "Kerala Blasters extended their unbeaten run to seven matches after a hard-fought 0-0 draw against Odisha FC at the Kalinga Stadium.",
    tag: "MATCH REPORT",
    score: "OFC 0 – 0 KBFC",
    source: "https://www.indiansuperleague.com/news/odisha-fc-hold-kerala-blasters-to-goalless-draw",
  },
  {
    category: "CLUB NEWS",
    image: bengaluruEastBengal,
    date: "19 DEC 2026",
    title: "Perović Brace Helps Bengaluru FC Secure Draw Against East Bengal",
    description:
      "Bengaluru FC came back from two goals down to earn a thrilling 3-3 draw, with Mihailo Perović scoring twice.",
    tag: "MATCH REPORT",
    score: "BFC 3 – 3 EBFC",
    source: "https://www.indiansuperleague.com/news/perovi-brace-helps-bengaluru-fc-secure-draw-in-six-goal-thriller-against-east-bengal",
  },
  {
    category: "CLUB NEWS",
    date: "06 DEC 2026",
    title: "Kerala Blasters Overcome Churchill Fightback",
    image: keralaChurchill,
    description:
      "Goals from Kosović, Sanan, Fallou Ndiaye and Momo Yansané helped the Blasters secure an entertaining home victory.",
    tag: "CLUB UPDATE",
    score: "KBFC 4 – 1 CBSC",
    source: "https://www.indiansuperleague.com/news/kerala-blasters-overcome-churchill-fightback-to-extend-unbeaten-run-to-four-matches",
  },
  {
    category: "PLAYER WATCH",
    image: bengaluruOdisha,
    date: "04 DEC 2026",
    title: "Borja Martínez Brace Gives Bengaluru FC Victory",
    description:
      "Borja Martínez scored twice early as Bengaluru FC defeated Odisha FC 2-1 in Bhubaneswar.",
    tag: "PLAYER FOCUS",
    score: "OFC 1 – 2 BFC",
    source: "https://www.indiansuperleague.com/news/borja-martnez-brace-hands-bengaluru-fc-2-1-win-against-odisha-fc",
  },
,
  {
    category: "CLUB NEWS",
    image: "/images/fans/kerala-blasters.jpg",
    date: "01 DEC 2026",
    title: "Kerala Blasters Fans Bring the Yellow Wave",
    description:
      "A celebration of the passionate supporters who bring colour, energy and atmosphere to every matchday.",
    tag: "FAN FEATURE",
    score: "YELLOW ARMY",
    source: "https://www.indiansuperleague.com/",
  },
  {
    category: "CLUB NEWS",
    image: "/images/fans/bengaluru.jpg",
    date: "28 NOV 2026",
    title: "Bengaluru FC Supporters Stand Behind the Blues",
    description:
      "A look at the supporters and matchday atmosphere that make football special for the Bengaluru faithful.",
    tag: "FAN FEATURE",
    score: "COME ON BLUES",
    source: "https://www.indiansuperleague.com/",
  },
];

const categories = ["ALL", "MATCHDAY", "CLUB NEWS", "PLAYER WATCH"];

export default function News() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();
  const selectedNews = searchParams.get("item");

  const filteredNews = useMemo(() => {
    return newsItems.filter((item) => {
      const matchesCategory =
        activeCategory === "ALL" || item.category === activeCategory;

      const matchesSearch =
        `${item.title} ${item.description} ${item.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesSelected = !selectedNews || item.title === selectedNews;

      const isFeatured = item === newsItems[0] || item === newsItems[1];

      return (
        matchesCategory &&
        matchesSearch &&
        matchesSelected &&
        (activeCategory !== "ALL" || search.trim() !== "" || selectedNews || !isFeatured)
      );
    });
  }, [activeCategory, search, selectedNews]);

  const featuredNews = newsItems.slice(0, 2);

  return (
    <main className="content-page news-page news-premium">
      <header className="news-page-heading">
        <div>
          <span className="news-eyebrow">THE LATEST FROM INDIAN FOOTBALL</span>
          <h1>ISL NEWSROOM<span>.</span></h1>
          <p>Every match. Every club. Every story worth following.</p>
        </div>
        <div className="news-heading-mark">⚽</div>
      </header>

      <section className="news-featured-grid">
        {featuredNews.map((item, index) => (
          <article className="news-hero-premium news-hero-small" key={item.title}>
            <img src={item.image} alt={item.title} />
            <div className="news-hero-shade" />
            <div className="news-hero-premium-content">
              <span className="news-feature-label">
                {index === 0 ? "✦ EDITOR'S PICK" : "✦ FEATURED STORY"}
              </span>
              <span className="news-feature-category">
                {item.category} · {item.date}
              </span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="news-feature-bottom">
                <strong>{item.score}</strong>
                <a href={item.source} target="_blank" rel="noopener noreferrer">
                  READ FULL STORY ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="news-section news-latest-section">
        <div className="news-section-heading news-premium-section-heading">
          <div>
            <span className="news-eyebrow">STAY IN THE GAME</span>
            <h2>THE LATEST STORIES</h2>
            <p>Catch up with reports, club updates and player highlights.</p>
          </div>
          <span className="news-count">{filteredNews.length} STORIES</span>
        </div>

        <div className="news-toolbar">
          <div className="news-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "news-filter active" : "news-filter"}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <label className="news-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search stories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>

        {filteredNews.length > 0 ? (
          <div className="news-grid news-premium-grid">
            {filteredNews.map((item) => (
              <article className="news-card news-premium-card" key={item.title}>
                <a
                  className="news-card-art"
                  href={item.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read ${item.title}`}
                >
                  <img src={item.image} alt={item.title} />
                  <span>{item.tag}</span>
                  <strong>{item.score}</strong>
                </a>

                <div className="news-card-content">
                  <div className="news-card-meta">
                    <span>{item.category}</span>
                    <time>{item.date}</time>
                  </div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <a
                    className="news-read-label"
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    READ FULL STORY <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="news-empty">
            <span>⚽</span>
            <h3>No stories found</h3>
            <p>Try another search or choose a different category.</p>
            <button onClick={() => {
              setSearch("");
              setActiveCategory("ALL");
            }}>
              CLEAR FILTERS
            </button>
          </div>
        )}
      </section>

      <footer className="news-source-note">
        <span>ⓘ</span>
        <p>News links open the original articles on the official Indian Super League website. This newsroom is a portfolio demonstration, not a live news feed.</p>
      </footer>
    </main>
  );
}
