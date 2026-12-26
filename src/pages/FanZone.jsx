import { useState } from "react";
import { clubs, players } from "../data";
import { savePollVote, saveQuizResult } from "../fanLeaderboard";

const logoFiles = {
  bengaluru: "bengaluru.png",
  chennaiyin: "chennaiyin.png",
  churchill: "churchill.png",
  "east-bengal": "east-bengal.png",
  "fc-goa": "fc-goa.png",
  "inter-kashi": "inter-kashi.png",
  "kerala-blasters": "kerala-blasters.png",
  "mohun-bagan": "mohun-bagan.png",
  "mumbai-city": "mumbai-city.png",
  "northeast-united": "northeast-united.png",
  odisha: "odisha.png",
  punjab: "punjab.png",
  "sporting-delhi": "sporting-delhi.png",
};

const logos = import.meta.glob("../assets/logos/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

const shuffleItems = (items) =>
  [...items].sort(() => Math.random() - 0.5);

const makeOptions = (correct, alternatives) =>
  shuffleItems([
    correct,
    ...[...new Set(alternatives.filter((item) => item !== correct))].slice(0, 2),
  ]);

const getClubQuizQuestions = (club) => {
  const squad = players.filter((player) => player.club === club.name);
  const otherPlayers = players.filter((player) => player.club !== club.name);
  const positions = ["Goalkeeper", "Defender", "Midfielder", "Forward"];

  const questions = [
    {
      question: "Which club are you supporting?",
      options: makeOptions(club.name, clubs.map((item) => item.name)),
      answer: club.name,
    },
    {
      question: "Which city is home to this club?",
      options: makeOptions(club.city, clubs.map((item) => item.city)),
      answer: club.city,
    },
    {
      question: "Which stadium is associated with this club?",
      options: makeOptions(club.stadium, clubs.map((item) => item.stadium)),
      answer: club.stadium,
    },
    {
      question: "What is this club's short name?",
      options: makeOptions(club.shortName, clubs.map((item) => item.shortName)),
      answer: club.shortName,
    },
    {
      question: `Who is listed as the coach of ${club.name}?`,
      options: makeOptions(club.coach, clubs.map((item) => item.coach)),
      answer: club.coach,
    },
  ];

  squad.forEach((player) => {
    questions.push({
      question: `Which position does ${player.name} play for ${club.shortName}?`,
      options: makeOptions(player.position, positions),
      answer: player.position,
    });

    const distractors = shuffleItems(otherPlayers)
      .slice(0, 2)
      .map((item) => item.name);

    if (distractors.length === 2) {
      questions.push({
        question: `Which of these players belongs to ${club.name}?`,
        options: makeOptions(player.name, distractors),
        answer: player.name,
      });
    }
  });

  questions.push(
    {
      question: "How many players does one team have on the field at kick-off?",
      options: ["10", "11", "12"],
      answer: "11",
    },
    {
      question: "How many halves are there in a standard football match?",
      options: ["Two", "Three", "Four"],
      answer: "Two",
    },
    {
      question: "Which card means a player is sent off?",
      options: ["Yellow card", "Red card", "Blue card"],
      answer: "Red card",
    },
    {
      question: "What is it called when a player scores three goals in a match?",
      options: ["Hat-trick", "Clean sheet", "Brace"],
      answer: "Hat-trick",
    }
  );

  return shuffleItems(questions).slice(0, 5);
};

export default function FanZone() {
  const [selectedClub, setSelectedClub] = useState(null);
  const [vote, setVote] = useState("");
  const [quizAnswer, setQuizAnswer] = useState("");
  const [points, setPoints] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [fanVotes, setFanVotes] = useState({});

  const clubPlayers = selectedClub
    ? players.filter((player) => player.club === selectedClub.name)
    : [];

  const totalVotes = Object.values(fanVotes).reduce(
    (total, count) => total + count,
    0
  );


  const getLogo = (club) => {
    const file = logoFiles[club.id];
    return logos[`../assets/logos/${file}`];
  };

  const resetDashboard = () => {
    setSelectedClub(null);
    setQuizQuestions([]);
    setVote("");
    setQuizAnswer("");
    setPoints(0);
    setQuizDone(false);
    setQuestionIndex(0);
  setAnswerSubmitted(false);
  };

  return (
    <main className="content-page fanzone-page">
      <div className="page-heading">
        <span>UNITED BY FOOTBALL</span>
        <h1>THE FAN ZONE</h1>
        <p>Every club. Every fan. One football community.</p>
      </div>

      {!selectedClub ? (
        <>
          <section className="fan-banner">
            <span>YOUR CLUB. YOUR COMMUNITY.</span>
            <h2>MORE THAN JUST SUPPORTING A CLUB.</h2>
            <p>
              Choose your favourite club to explore its supporter experience,
              take part in fan polls and test your football knowledge.
            </p>
            <strong>13 CLUBS · ONE FOOTBALL COMMUNITY</strong>
          </section>

          <div className="fan-section-heading">
            <span>FIND YOUR PEOPLE</span>
            <h2>CHOOSE YOUR CLUB</h2>
            <p>Select a club to enter its Fan Hub.</p>
          </div>

          <div className="club-grid fan-club-grid">
            {clubs.map((club) => (
              <button
                className="club-card fan-card"
                key={club.id}
                onClick={() => {
                  setSelectedClub(club);
                  setQuizQuestions(getClubQuizQuestions(club));
                  setQuestionIndex(0);
                  setQuizAnswer("");
                  setAnswerSubmitted(false);
                  setPoints(0);
                  setQuizDone(false);
                }}
              >
                <img src={getLogo(club)} alt={`${club.name} logo`} />
                <span className="fan-tag">OFFICIAL CLUB HUB</span>
                <h2>{club.name}</h2>
                <p>{club.city} · {club.shortName}</p>
                <strong>ENTER FAN HUB →</strong>
              </button>
            ))}
          </div>
        </>
      ) : (
        <section className="fan-dashboard">
          <button className="fan-back-button" onClick={resetDashboard}>
            ← ALL CLUBS
          </button>

          <div className="fan-dashboard-hero">
            <img
              src={getLogo(selectedClub)}
              alt={`${selectedClub.name} logo`}
            />
            <div>
              <span>WELCOME TO YOUR FAN HUB</span>
              <h2>{selectedClub.name}</h2>
              <p>{selectedClub.city} · {selectedClub.shortName}</p>
            </div>
          </div>

          <div className="fan-benefit-grid">
            <article className="fan-benefit-card">
              <span>01 · FAN POLL</span>
              <h3>Who is your favourite player?</h3>
              <p>Vote for your favourite {selectedClub.shortName} player.</p>

              {clubPlayers.length > 0 ? (
                <>
                  {!vote ? (
                    <div className="fan-poll-options">
                      {clubPlayers.map((player) => (
                        <button
                          key={`${player.club}-${player.name}`}
                          onClick={() => {
                            setVote(player.name);
                            savePollVote(selectedClub, player.name);
                            setFanVotes((previous) => ({
                              ...previous,
                              [player.name]: (previous[player.name] || 0) + 1,
                            }));
                          }}
                        >
                          {player.name}
                          <small> · {player.position}</small>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <>
                      <div className="fan-success">
                        <strong>Vote submitted successfully!</strong>
                        <p>Your choice: {vote}</p>
                      </div>
                      <h4>Current demo poll results</h4>
                      {clubPlayers.map((player) => {
                        const count = fanVotes[player.name] || 0;
                        const percentage = totalVotes
                          ? Math.round((count / totalVotes) * 100)
                          : 0;

                        return (
                          <div className="fan-result" key={`${player.club}-${player.name}`}>
                            <div className="fan-result-label">
                              <span>{player.name}</span>
                              <strong>{percentage}%</strong>
                            </div>
                            <div className="fan-result-track">
                              <div
                                className="fan-result-fill"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <small>{count} demo vote(s)</small>
                          </div>
                        );
                      })}
                    </>
                  )}
                </>
              ) : (
                <p>Player list is not available for this club yet.</p>
              )}
              <small>Demo poll · Votes are temporary and reset on refresh.</small>
            </article>

            <article className="fan-benefit-card">
              <span>02 · FAN QUIZ</span>
              <h3>Test your football knowledge</h3>
              <p>Answer 5 questions and earn up to 10 points.</p>

              {!quizDone ? (
                <>
                  <div className="fan-quiz-progress">
                    <div className="fan-quiz-progress-label">
                      <strong>QUESTION {questionIndex + 1} OF 5</strong>
                      <span>{questionIndex * 20}% COMPLETE</span>
                    </div>
                    <div className="fan-quiz-progress-track">
                      <div
                        className="fan-quiz-progress-fill"
                        style={{ width: `${questionIndex * 20}%` }}
                      />
                    </div>
                  </div>

                  <strong className="fan-question">
                    {quizQuestions[questionIndex].question}
                  </strong>

                  <div className="fan-poll-options">
                    {quizQuestions[questionIndex].options.map((option) => (
                      <button
                        key={option}
                        disabled={answerSubmitted}
                        onClick={() => setQuizAnswer(option)}
                        className={[
                          quizAnswer === option ? "selected" : "",
                          answerSubmitted && option === quizQuestions[questionIndex].answer ? "correct" : "",
                          answerSubmitted && quizAnswer === option && option !== quizQuestions[questionIndex].answer ? "incorrect" : ""
                        ].filter(Boolean).join(" ")}
                      >
                        {option}
                        {answerSubmitted && option === quizQuestions[questionIndex].answer ? " ✓" : ""}
                      </button>
                    ))}
                  </div>

                  {answerSubmitted && (
                    <div className={quizAnswer === quizQuestions[questionIndex].answer ? "fan-answer-feedback correct" : "fan-answer-feedback incorrect"}>
                      <strong>
                        {quizAnswer === quizQuestions[questionIndex].answer
                          ? "Correct answer! +2 points"
                          : "Not quite! Better luck next time."}
                      </strong>
                    </div>
                  )}

                  {!answerSubmitted ? (
                    <button
                      className="fan-submit-button"
                      disabled={!quizAnswer}
                      onClick={() => {
                        if (quizAnswer === quizQuestions[questionIndex].answer) {
                          setPoints((previous) => previous + 2);
                        }
                        setAnswerSubmitted(true);
                      }}
                    >
                      SUBMIT ANSWER
                    </button>
                  ) : (
                    <button
                      className="fan-submit-button"
                      onClick={() => {
                        setQuizAnswer("");
                        setAnswerSubmitted(false);

                        if (questionIndex === 4) {
                          saveQuizResult(selectedClub, points);
                          setQuizDone(true);
                        } else {
                          setQuestionIndex((previous) => previous + 1);
                        }
                      }}
                    >
                      {questionIndex === 4 ? "VIEW FINAL SCORE" : "NEXT QUESTION"}
                    </button>
                  )}
                </>
              ) : (
                <div className="fan-success">
                  <strong>Quiz completed!</strong>
                  <h2>{points} / 10 POINTS</h2>
                  <p>
                    {points === 10
                      ? "Perfect score! You are a true fan."
                      : points >= 6
                      ? "Great work, keep supporting your club!"
                      : "Good effort! Keep learning about your club."}
                  </p>
                  <button
                    className="fan-submit-button"
                    onClick={() => {
                      setQuizQuestions(getClubQuizQuestions(selectedClub));
                      setQuestionIndex(0);
                      setQuizAnswer("");
                      setAnswerSubmitted(false);
                      setPoints(0);
                      setQuizDone(false);
                    }}
                  >
                    PLAY AGAIN
                  </button>
                </div>
              )}
              <small>Demo quiz · 2 points per correct answer</small>
            </article>

            <article className="fan-benefit-card fan-digital-card">
              <span>03 · DIGITAL FAN CARD</span>
              <h3>Your supporter identity</h3>
              <div className="digital-fan-card">
                <img src={getLogo(selectedClub)} alt="" />
                <div>
                  <small>THE ISL HUB · FAN MEMBER</small>
                  <strong>{selectedClub.shortName} SUPPORTER</strong>
                  <span>MEMBER · {selectedClub.id.toUpperCase()}</span>
                </div>
              </div>
              <p>Your quiz score: <strong>{points} / 10</strong></p>
              <p>Your digital demo supporter card.</p>
            </article>
          </div>
        </section>
      )}
    </main>
  );
}
