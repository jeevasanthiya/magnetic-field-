document.addEventListener("DOMContentLoaded", () => {
  const LOGICAL_WIDTH = 960;
  const LOGICAL_HEIGHT = 540;

  const mainMenu = document.getElementById("main-menu");
  const startBtn = document.getElementById("start-btn");
  const menuBtn = document.getElementById("menu-btn");
  const scoreEl = document.getElementById("score");
  const timerEl = document.getElementById("timer");
  const canvas = document.getElementById("game-canvas");

  if (!mainMenu || !startBtn || !menuBtn || !scoreEl || !timerEl || !canvas) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  // Initialize 960x540 logical canvas resolution
  canvas.width = LOGICAL_WIDTH;
  canvas.height = LOGICAL_HEIGHT;

  function drawBackground() {
    // Deep laboratory radial gradient
    const bgGrad = ctx.createRadialGradient(
      LOGICAL_WIDTH * 0.5,
      LOGICAL_HEIGHT * 0.45,
      40,
      LOGICAL_WIDTH * 0.5,
      LOGICAL_HEIGHT * 0.5,
      LOGICAL_WIDTH * 0.65
    );
    bgGrad.addColorStop(0, "#101e3b");
    bgGrad.addColorStop(0.6, "#091226");
    bgGrad.addColorStop(1, "#050914");

    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  }

  function drawScientificGrid() {
    const minorStep = 24;
    const majorStep = 120;

    // Minor grid lines
    ctx.strokeStyle = "rgba(34, 211, 238, 0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = minorStep; x < LOGICAL_WIDTH; x += minorStep) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, LOGICAL_HEIGHT);
    }
    for (let y = minorStep; y < LOGICAL_HEIGHT; y += minorStep) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(LOGICAL_WIDTH, y + 0.5);
    }
    ctx.stroke();

    // Major grid lines
    ctx.strokeStyle = "rgba(34, 211, 238, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = majorStep; x < LOGICAL_WIDTH; x += majorStep) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, LOGICAL_HEIGHT);
    }
    for (let y = majorStep; y < LOGICAL_HEIGHT; y += majorStep) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(LOGICAL_WIDTH, y + 0.5);
    }
    ctx.stroke();
  }

  function renderScene() {
    drawBackground();
    drawScientificGrid();
  }

  renderScene();

  startBtn.addEventListener("click", () => {
    console.log("Start Game clicked");
  });

  menuBtn.addEventListener("click", () => {
    console.log("Menu clicked");
  });
});
