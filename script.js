document.addEventListener("DOMContentLoaded", () => {
  const LOGICAL_WIDTH = 960;
  const LOGICAL_HEIGHT = 540;

  const mainMenu = document.getElementById("main-menu");
  const menuBgCanvas = document.getElementById("menu-bg-canvas");
  const menuNav = document.getElementById("menu-nav");
  const settingsPanel = document.getElementById("settings-panel");
  const startBtn = document.getElementById("start-btn");
  const settingsBtn = document.getElementById("settings-btn");
  const settingsBackBtn = document.getElementById("settings-back-btn");
  const particleDensitySelect = document.getElementById("particle-density");
  const fieldGlowCheckbox = document.getElementById("field-glow");

  const levelSelect = document.getElementById("level-select");
  const levelBackBtn = document.getElementById("level-back-btn");
  const levelCards = document.querySelectorAll(".level-card");

  const gameScreen = document.getElementById("game-screen");
  const gameTitle = document.getElementById("game-title");
  const menuBtn = document.getElementById("menu-btn");
  const scoreEl = document.getElementById("score");
  const timerEl = document.getElementById("timer");
  const canvas = document.getElementById("game-canvas");

  if (!mainMenu || !startBtn || !menuBtn || !scoreEl || !timerEl || !canvas || !gameScreen) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  // Initialize 960x540 logical canvas resolution
  canvas.width = LOGICAL_WIDTH;
  canvas.height = LOGICAL_HEIGHT;

  let animationFrameId = null;
  let lastTimestamp = 0;
  let elapsedTime = 0;

  // --- Main Menu Background Animation (Magnetic Particles & Energy Spheres) ---
  const menuCtx = menuBgCanvas ? menuBgCanvas.getContext("2d") : null;
  let menuParticles = [];
  const DENSITY_COUNTS = { low: 22, medium: 45, high: 75 };

  function createMenuParticles(count) {
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
        radius: 1.2 + Math.random() * 2.2,
        polarity: Math.random() > 0.5 ? 1 : -1,
      });
    }
    return list;
  }

  function resizeMenuCanvas() {
    if (!menuBgCanvas) return;
    menuBgCanvas.width = menuBgCanvas.clientWidth || 800;
    menuBgCanvas.height = menuBgCanvas.clientHeight || 460;
  }

  if (menuBgCanvas) {
    resizeMenuCanvas();
    window.addEventListener("resize", resizeMenuCanvas);
    menuParticles = createMenuParticles(DENSITY_COUNTS.medium);
  }

  function updateMenuBackground(dt) {
    if (!menuCtx || mainMenu.hidden) return;

    const w = menuBgCanvas.width;
    const h = menuBgCanvas.height;
    const glowEnabled = fieldGlowCheckbox ? fieldGlowCheckbox.checked : true;

    menuCtx.clearRect(0, 0, w, h);

    // Two orbiting glowing energy spheres (blue & red magnetic poles)
    const sphereBlue = {
      x: w * 0.22 + Math.cos(elapsedTime * 0.6) * 28,
      y: h * 0.35 + Math.sin(elapsedTime * 0.8) * 20,
      color: "59, 130, 246",
    };
    const sphereRed = {
      x: w * 0.78 + Math.cos(elapsedTime * 0.6 + Math.PI) * 28,
      y: h * 0.65 + Math.sin(elapsedTime * 0.8 + Math.PI) * 20,
      color: "239, 68, 68",
    };

    [sphereBlue, sphereRed].forEach((sphere) => {
      const r = glowEnabled ? 110 : 60;
      const grad = menuCtx.createRadialGradient(sphere.x, sphere.y, 4, sphere.x, sphere.y, r);
      grad.addColorStop(0, `rgba(${sphere.color}, ${glowEnabled ? 0.55 : 0.3})`);
      grad.addColorStop(0.4, `rgba(${sphere.color}, 0.16)`);
      grad.addColorStop(1, `rgba(${sphere.color}, 0)`);
      menuCtx.fillStyle = grad;
      menuCtx.beginPath();
      menuCtx.arc(sphere.x, sphere.y, r, 0, Math.PI * 2);
      menuCtx.fill();
    });

    // Update & draw magnetic particles
    menuParticles.forEach((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.x < 0) p.x = 1;
      if (p.x > 1) p.x = 0;
      if (p.y < 0) p.y = 1;
      if (p.y > 1) p.y = 0;

      const px = p.x * w;
      const py = p.y * h;
      menuCtx.fillStyle = p.polarity > 0 ? "rgba(34, 211, 238, 0.75)" : "rgba(248, 113, 113, 0.75)";
      menuCtx.beginPath();
      menuCtx.arc(px, py, p.radius, 0, Math.PI * 2);
      menuCtx.fill();
    });
  }

  // --- Game Canvas Rendering ---
  function drawBackground() {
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

  function update(dt) {
    elapsedTime += dt;
    updateMenuBackground(dt);
  }

  function render() {
    drawBackground();
    drawScientificGrid();
  }

  function gameLoop(timestamp) {
    if (lastTimestamp === 0) {
      lastTimestamp = timestamp;
    }

    const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
    lastTimestamp = timestamp;

    update(dt);
    render();

    animationFrameId = requestAnimationFrame(gameLoop);
  }

  function startLoop() {
    if (animationFrameId !== null) {
      return;
    }
    lastTimestamp = 0;
    animationFrameId = requestAnimationFrame(gameLoop);
  }

  function stopLoop() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  startLoop();

  window.addEventListener("beforeunload", stopLoop);
  window.addEventListener("pagehide", stopLoop);

  // --- Navigation & Settings ---
  startBtn.addEventListener("click", () => {
    mainMenu.hidden = true;
    if (levelSelect) {
      levelSelect.hidden = false;
    } else {
      gameScreen.hidden = false;
    }
  });

  if (levelBackBtn && levelSelect) {
    levelBackBtn.addEventListener("click", () => {
      levelSelect.hidden = true;
      mainMenu.hidden = false;
      resizeMenuCanvas();
    });
  }

  levelCards.forEach((card) => {
    const enterLevel = () => {
      if (card.classList.contains("is-locked")) {
        return;
      }
      const levelName = card.getAttribute("data-name") || "Magnetic Field";
      if (gameTitle) {
        gameTitle.textContent = `Magnetic Field — ${levelName}`;
      }
      if (levelSelect) {
        levelSelect.hidden = true;
      }
      gameScreen.hidden = false;
    };

    card.addEventListener("click", enterLevel);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterLevel();
      }
    });
  });

  menuBtn.addEventListener("click", () => {
    gameScreen.hidden = true;
    mainMenu.hidden = false;
    resizeMenuCanvas();
  });

  if (settingsBtn && settingsPanel && menuNav) {
    settingsBtn.addEventListener("click", () => {
      menuNav.hidden = true;
      settingsPanel.hidden = false;
    });
  }

  if (settingsBackBtn && settingsPanel && menuNav) {
    settingsBackBtn.addEventListener("click", () => {
      settingsPanel.hidden = true;
      menuNav.hidden = false;
    });
  }

  if (particleDensitySelect) {
    particleDensitySelect.addEventListener("change", (e) => {
      const count = DENSITY_COUNTS[e.target.value] || DENSITY_COUNTS.medium;
      menuParticles = createMenuParticles(count);
    });
  }
});
