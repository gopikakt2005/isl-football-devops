import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { clubs, players } from "../data";

const clubFolders = {
  "Bengaluru FC": "bengaluru-fc",
  "East Bengal FC": "east-bengal-fc",
  "Chennaiyin FC": "chennaiyin-fc",
  "FC Goa": "fc-goa",
  "Inter Kashi": "inter-kashi",
  "Mohun Bagan Super Giant": "mohun-bagan",
  "Mumbai City FC": "mumbai-city",
  "Odisha FC": "odisha",
  "Punjab FC": "punjab",
  "Sporting Club Delhi": "sporting-delhi",
  "Churchill Brothers FC": "churchill-brothers",
  "NorthEast United FC": "northeast-united",
};

const clubLogoNames = {
  "Kerala Blasters FC": ["kerala", "kbfc", "blasters"],
  "Bengaluru FC": ["bengaluru"],
  "East Bengal FC": ["eastbengal", "east-bengal"],
  "Chennaiyin FC": ["chennaiyin"],
  "FC Goa": ["fcgoa", "fc-goa", "goa"],
  "Inter Kashi": ["interkashi", "inter-kashi"],
  "Mohun Bagan Super Giant": ["mohunbagan", "mohun-bagan", "mbsg"],
  "Mumbai City FC": ["mumbai"],
  "Odisha FC": ["odisha"],
  "Punjab FC": ["punjab"],
  "Sporting Club Delhi": ["sporting", "delhi"],
  "Churchill Brothers FC": ["churchill"],
  "NorthEast United FC": ["northeast", "north-east"],
};

const fanPhotos = {
  "Kerala Blasters FC": "/images/fans/kerala-blasters.jpg",
  "Bengaluru FC": "/images/fans/bengaluru.jpg",
  "East Bengal FC": "/images/fans/east-bengal.jpg",
  "Chennaiyin FC": "/images/fans/chennaiyin.jpg",
  "FC Goa": "/images/fans/fc-goa.jpg",
  "Inter Kashi": "/images/fans/inter-kashi.png",
  "Mohun Bagan Super Giant": "/images/fans/mohun-bagan.jpg",
  "Mumbai City FC": "/images/fans/mumbai-city.png",
  "NorthEast United FC": "/images/fans/northeast-united.jpg",
  "Odisha FC": "/images/fans/odisha.png",
  "Punjab FC": "/images/fans/punjab.png",
  "Sporting Club Delhi": "/images/fans/sporting-delhi.jpg",
  "Churchill Brothers FC": "/images/fans/churchill-brothers.jpg",
};

const fanMessages = {
  "Kerala Blasters FC": {
    eyebrow: "YELLOW ARMY",
    title: "Manjappada. One Heart.",
    subtitle: "The pride of Kerala",
  },
  "Bengaluru FC": {
    eyebrow: "THE BLUES",
    title: "The Blues. The Believers.",
    subtitle: "Bengaluru supporters",
  },
  "East Bengal FC": {
    eyebrow: "RED AND GOLD",
    title: "A Legacy of Passion.",
    subtitle: "The pride of East Bengal",
  },
  "Chennaiyin FC": {
    eyebrow: "WHISTLE PODU",
    title: "Stand Together. Fight Together.",
    subtitle: "Chennaiyin supporters",
  },
  "FC Goa": {
    eyebrow: "GAUR NATION",
    title: "The Pride of Goa.",
    subtitle: "Goa supporters",
  },
  "Inter Kashi": {
    eyebrow: "KASHI UNITED",
    title: "A New City. One Passion.",
    subtitle: "Inter Kashi supporters",
  },
  "Mohun Bagan Super Giant": {
    eyebrow: "MARINERS",
    title: "Pride. Passion. Legacy.",
    subtitle: "The Mariners family",
  },
  "Mumbai City FC": {
    eyebrow: "ISLANDERS",
    title: "One City. One Club.",
    subtitle: "Mumbai supporters",
  },
  "NorthEast United FC": {
    eyebrow: "HIGHLANDERS",
    title: "Eight States. One Dream.",
    subtitle: "The Highlander family",
  },
  "Odisha FC": {
    eyebrow: "KALINGA WARRIORS",
    title: "The Spirit of Odisha.",
    subtitle: "Odisha supporters",
  },
  "Punjab FC": {
    eyebrow: "SHER-E-PUNJAB",
    title: "The Pride. The Passion.",
    subtitle: "Punjab supporters",
  },
  "Sporting Club Delhi": {
    eyebrow: "CAPITAL FOOTBALL",
    title: "Delhi. United by Football.",
    subtitle: "Delhi supporters",
  },
  "Churchill Brothers FC": {
    eyebrow: "RED MACHINES",
    title: "Tradition. Pride. Passion.",
    subtitle: "Churchill Brothers supporters",
  },
};

const coachPhotos = {
  "Kerala Blasters FC": "ashley-westwood.jpg",
  "Bengaluru FC": "pep-munoz.jpg",
  "East Bengal FC": "antonio-habas.jpg",
  "Chennaiyin FC": "clifford-miranda.jpg",
  "FC Goa": "angel-viadero.jpg",
  "Inter Kashi": "carlos-vaz-pinto.jpg",
  "Mohun Bagan Super Giant": "panagiotis-dilmperis.jpg",
  "Mumbai City FC": "ashvir-singh-johal.jpg",
  "NorthEast United FC": "juan-pedro-benali.jpg",
  "Odisha FC": "bibiano-fernandes.jpg",
  "Punjab FC": "pavlos-dermitzakis.jpg",
  "Sporting Club Delhi": "tomasz-tchorz.jpg",
  "Churchill Brothers FC": "dimitris-dimitriou.jpg",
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

function getPlayerPhoto(player) {
  if (player.club === "Kerala Blasters FC") {
    return `/images/players/${player.id}.jpg`;
  }

  const folder = clubFolders[player.club];

  if (!folder) return "";

  const extension =
    player.club === "Bengaluru FC" ? "jpg" : "png";

  return `/images/players/${folder}/${player.id}.${extension}`;
}

function ClubHero({ club, logo }) {
  const [fanPhotoFailed, setFanPhotoFailed] = useState(false);
  const [coachPhotoFailed, setCoachPhotoFailed] = useState(false);

  const fanPhoto = fanPhotos[club.name];

  const fanMessage = fanMessages[club.name] || {
    eyebrow: "THE HEART OF THE CLUB",
    title: "United by Football.",
    subtitle: `${club.city || club.name} Supporters`,
  };

  const coachPhoto = coachPhotos[club.name];

  return (
    <section className="club-profile-hero">
      <div className="club-profile-visual">
        {fanPhoto && !fanPhotoFailed ? (
          <img
            className="club-profile-fans"
            src={fanPhoto}
            alt={`${club.name} supporters`}
            onError={() => setFanPhotoFailed(true)}
          />
        ) : (
          <div className="club-profile-no-fans">
            <span>THE FANS</span>
            <h2>{club.city || "Football Supporters"}</h2>
          </div>
        )}

        {!fanPhotoFailed && fanPhoto && (
          <>
            <div className="club-profile-photo-overlay" />
            <div className="club-profile-visual-caption">
              <span>{fanMessage.eyebrow}</span>
              <h2>{fanMessage.title}</h2>
              <p>{fanMessage.subtitle}</p>
            </div>
          </>
        )}
      </div>

      <div className="club-profile-identity">
        <span className="club-profile-eyebrow">
          OFFICIAL CLUB PROFILE
        </span>

        {logo && (
          <img
            className="club-profile-main-logo"
            src={logo}
            alt={`${club.name} logo`}
          />
        )}

        <h1>{club.name}</h1>
        <p className="club-profile-city">{club.city || ""}</p>

        <div className="club-profile-gold-line" />

        <div className="club-profile-coach">
          {coachPhoto && !coachPhotoFailed ? (
            <img
              src={`/images/coaches/${coachPhoto}`}
              alt={club.coach || "Head coach"}
              onError={() => setCoachPhotoFailed(true)}
            />
          ) : (
            <div className="club-profile-coach-placeholder">
              {club.coach || "Coach"}
            </div>
          )}

          <div>
            <span>HEAD COACH</span>
            <h3>{club.coach || "To be announced"}</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlayerCard({ player, logo }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [photoLoaded, setPhotoLoaded] = useState(false);

  const playerPhoto = getPlayerPhoto(player);

  if (photoFailed || !playerPhoto) {
    return null;
  }

  return (
    <article
      className="club-player-card"
      style={{
        visibility: photoLoaded ? "visible" : "hidden",
      }}
    >
      <div className="club-player-photo">
        <img
          src={playerPhoto}
          alt={player.name}
          loading="lazy"
          onLoad={() => setPhotoLoaded(true)}
          onError={() => setPhotoFailed(true)}
        />
      </div>

      {logo && (
        <img
          className="club-player-logo"
          src={logo}
          alt=""
        />
      )}

      <div className="club-player-info">
        <h3>{player.name}</h3>
        <p>{player.position || "Player"}</p>
      </div>
    </article>
  );
}

export default function ClubDetails() {
  const { clubId } = useParams();

  const club = clubs.find(
    (item) =>
      String(item.id) === String(clubId) ||
      item.name.toLowerCase().replace(/\s+/g, "-") ===
        String(clubId).toLowerCase()
  );

  if (!club) {
    return (
      <main className="club-details-page">
        <h2>Club not found</h2>
        <Link to="/clubs">Back to Clubs</Link>
      </main>
    );
  }

  const squad = players.filter(
    (player) => player.club === club.name
  );

  const logo = getClubLogo(club.name);

  const positions = [
    "Goalkeeper",
    "Defender",
    "Midfielder",
    "Forward",
  ];

  return (
    <main className="club-details-page">
      <div className="club-details-container">
        <Link to="/clubs" className="club-back-link">
          ← Back to Clubs
        </Link>

        <ClubHero club={club} logo={logo} />

        <section className="club-details-information">
          <div>
            <span>HEAD COACH</span>
            <h3>{club.coach || "To be announced"}</h3>
          </div>

          <div>
            <span>HOME STADIUM</span>
            <h3>{club.stadium || "To be announced"}</h3>
          </div>

          <div>
            <span>SQUAD SIZE</span>
            <h3>{squad.length} Players</h3>
          </div>
        </section>

        <section className="club-squad-section">
          {squad.length === 0 ? (
            <p className="club-empty-squad">
              Squad information will be updated soon.
            </p>
          ) : (
            positions.map((position) => {
              const positionPlayers = squad.filter(
                (player) =>
                  (player.position || "").toLowerCase() ===
                  position.toLowerCase()
              );

              if (positionPlayers.length === 0) return null;

              return (
                <div
                  className="club-position-group"
                  key={position}
                >
                  <h3 className="club-position-title">
                    {position}
                    <span>{positionPlayers.length}</span>
                  </h3>

                  <div className="club-player-grid">
                    {positionPlayers.map((player) => (
                      <PlayerCard
                        key={`${player.club}-${player.id}`}
                        player={player}
                        logo={logo}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </section>
      </div>
    </main>
  );
}
