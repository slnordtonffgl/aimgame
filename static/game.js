/* const startOverlay = document.getElementById("startOverlay");
const scoreDisplay = document.getElementById("scoreDisplay");


let score = 0;

function randomPosition(size) {
  const maxX = playArea.clientWidth - size;
  const maxY = playArea.clientHeight - size;
  return {
    x: Math.random() * maxX,
    y: Math.random() * maxY
  };
}

console.log(randomPosition(10))


function spawnCircle() {
  radius = 50;
  const pos = randomPosition(radius * 2);


  circle.style.left = pos.x + "px";
  circle.style.top = pos.y + "px";
    
  score++;
  scoreDisplay.textContent = "Score: 0";

}

spawnCircle()

function startGame() {
  
  startOverlay.style.display = "none";
  spawnCircle();

}
const startOverlay = document.getElementById("startOverlay");
const scoreDisplay = document.getElementById("scoreDisplay");


let score = 0;


function randomPosition(size) {
  const maxX = playArea.clientWidth - size;
  const maxY = playArea.clientHeight - size;
  return {
    x: Math.random() * maxX,
    y: Math.random() * maxY
  };
}


function spawnCircle() {
  radius = 50;
  const pos = randomPosition(radius * 2);


  circle.style.left = pos.x + "px";
  circle.style.top = pos.y + "px";

  score++;
  scoreDisplay.textContent = `Score: ${score}`;
  shrinking = setInterval(shrinkCircle, 200)
}

function shrinkCircle() {
    radius -= 1;
    if (radius <= 0) {
      endGame();
    }
    circle.style.width = circle.style.height = radius * 2 + "px";
}

function startGame() {
  
  startOverlay.style.display = "none";
  gameActive = true;
  spawnCircle();

  spawnCircle();
}
function endGame() {
  gameActive = false;
  clearInterval(shrinking);
  circle.style.display = "none";
  document.getElementById("finalScore").textContent =
    `Final Score: ${score}`;
  document.getElementById("gameOverModal").classList.remove("hidden");
}*/
const playArea = document.getElementById("playArea");
const circle = document.getElementById("circle");
const scoreDisplay = document.getElementById("scoreDisplay");
const startOverlay = document.getElementById("startOverlay");


const gameOverModal = document.getElementById("gameOverModal");
const leaderboardModal = document.getElementById("leaderboardModal");


const leaderboardBtn = document.getElementById("leaderboardBtn");
const closeLeaderboardBtn = document.getElementById("closeLeaderboard");
const leaderboardList = document.getElementById("leaderboardList");


const saveScoreBtn = document.getElementById("saveScore");
const tryAgainBtn = document.getElementById("tryAgain");


const playerNameInput = document.getElementById("playerName");
const finalScoreText = document.getElementById("finalScore");


let score = 0;
let radius = 50;
let shrinkingInterval = null;
let gameActive = false;



