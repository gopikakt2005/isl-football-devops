import { useState } from "react";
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
];

const categories = ["ALL", "CLUB NEWS", "PLAYER WATCH", "MATCHDAY"];

export default function News() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchParams] = useSearchParams();
  const selectedNews = searchParams.get("item");

  const filteredNews = newsItems.filter((item) => {
    const matchesCategory =
      activeCategory === "ALL" || item.category === activeCategory;
    const matchesSearch = !selectedNews || item.title === selectedNews;
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="content-page news-page">
      <div className="page-heading">
        <span>THE LATEST FROM INDIAN FOOTBALL</span>
        <h1>ISL NEWSROOM</h1>
        <p>Match reports, club updates and player stories from the ISL.</p>
      </div>

      <section className="news-hero">
        <div className="news-hero-content">
          <span>THE ISL HUB NEWS DESK</span>
          <h2>EVERY CLUB. EVERY STORY. ONE FOOTBALL COMMUNITY.</h2>
          <p>
            Catch up on match results, standout performances and the latest
            stories from across Indian football.
          </p>
          <strong>REPORTS SOURCED FROM THE OFFICIAL ISL WEBSITE</strong>
        </div>
        <div className="news-hero-icon">⚽</div>
      </section>

      <section className="news-section">
        <div className="news-section-heading">
          <div>
            <span>THE LATEST STORIES</span>
            <h2>NEWS & MATCH REPORTS</h2>
          </div>
          <span className="news-count">{filteredNews.length} STORIES</span>
        </div>

        <div className="news-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "news-filter active"
                  : "news-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="news-grid">
          {filteredNews.map((item, index) => (
            <article className="news-card" key={item.title}>
              <div className={`news-card-art news-art-${index % 4}`}>
                <img src={item.image} alt={item.title} />
                <span>{item.tag}</span>
              </div>
              <div className="news-card-content">
                <div className="news-card-meta">
                  <span>{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <div className="news-score">{item.score}</div>
                <a
                  className="news-read-label"
                  href={item.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  READ FULL STORY ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
