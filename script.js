
const scores = {
  home: 0,
  away: 0
};

function updateScore(team) {
  const scoreElement = document.getElementById(`${team}Score`);

  if (scoreElement) {
    scoreElement.textContent = scores[team];
  }
}

function addScore(team, points) {
  scores[team] += points;
  updateScore(team);
}

function subtractScore(team) {
  scores[team] = Math.max(0, scores[team] - 1);
  updateScore(team);
}
