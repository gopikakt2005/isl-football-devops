const STORAGE_KEY = "islHubFanLeaderboard";

export function getFanRecords() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function saveQuizResult(club, score) {
  const records = getFanRecords();
  const previous = records[club.id] || {
    clubId: club.id,
    club: club.name,
    quizAttempts: 0,
    bestScore: 0,
    pollCount: 0,
  };

  records[club.id] = {
    ...previous,
    clubId: club.id,
    club: club.name,
    quizAttempts: previous.quizAttempts + 1,
    bestScore: Math.max(previous.bestScore, score),
    latestScore: score,
    updatedAt: new Date().toISOString(),
  };

  saveRecords(records);
}

export function savePollVote(club, playerName) {
  const records = getFanRecords();
  const previous = records[club.id] || {
    clubId: club.id,
    club: club.name,
    quizAttempts: 0,
    bestScore: 0,
    pollCount: 0,
  };

  if (previous.pollVoted) return;

  records[club.id] = {
    ...previous,
    clubId: club.id,
    club: club.name,
    pollCount: 1,
    pollVoted: true,
    votedPlayer: playerName,
    updatedAt: new Date().toISOString(),
  };

  saveRecords(records);
}
