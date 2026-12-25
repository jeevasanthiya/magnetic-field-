document.addEventListener("DOMContentLoaded", () => {
  const mainMenu = document.getElementById("main-menu");
  const startBtn = document.getElementById("start-btn");
  const menuBtn = document.getElementById("menu-btn");
  const scoreEl = document.getElementById("score");
  const timerEl = document.getElementById("timer");
  const canvas = document.getElementById("game-canvas");

  if (!mainMenu || !startBtn || !menuBtn || !scoreEl || !timerEl || !canvas) {
    return;
  }

  startBtn.addEventListener("click", () => {
    console.log("Start Game clicked");
  });

  menuBtn.addEventListener("click", () => {
    console.log("Menu clicked");
  });

  console.log("Magnetic Field initialized");
});
