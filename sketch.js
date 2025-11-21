// === ENHANCED PIXELATED CAMERA WALL WITH INTERACTIVE FEATURES ================
// Controls:
// - SPACE: Toggle code overlay
// - C: Toggle code scrolling (pause/resume)
// - M: Cycle mouse interaction modes (none/attract/repel)
// - T: Cycle color themes
// - Q/W: Decrease/increase pixel size
// - A/S: Decrease/increase code speed
// - 1-4: Performance presets (low/medium/high/ultra)
// - H: Toggle help overlay
// - F: Toggle FPS counter
// - R: Reset to defaults

let capture;
let pixelSize = 8;
let cols;
let rows;
let gammaZ = 0.5;
let t = 0;

// === COLOR THEMES =============================================================
let themes = {
  orange: { name: "Orange", base: '#f95d2d', accent: [255, 180, 100] },
  blue: { name: "Blue", base: '#2d9ff9', accent: [100, 200, 255] },
  purple: { name: "Purple", base: '#9f2df9', accent: [200, 100, 255] },
  green: { name: "Green", base: '#2df95d', accent: [100, 255, 180] },
  matrix: { name: "Matrix", base: '#00ff41', accent: [150, 255, 150] }
};
let currentTheme = 'orange';
let themeKeys = Object.keys(themes);
let currentThemeIndex = 0;
let BASE_COLOR;

// === INTERACTIVE CONTROLS =====================================================
let mouseMode = 0; // 0 = none, 1 = attract, 2 = repel
let mouseModes = ['None', 'Attract', 'Repel'];
let mouseInfluence = 80;

let showCodeOverlay = true;
let codeScrolling = true;
let showHelp = false;
let showFPS = true;

// === PERFORMANCE PRESETS ======================================================
let performancePresets = {
  low: { pixelSize: 16, frameRate: 30, charsPerSec: 8 },
  medium: { pixelSize: 8, frameRate: 60, charsPerSec: 14 },
  high: { pixelSize: 6, frameRate: 60, charsPerSec: 20 },
  ultra: { pixelSize: 4, frameRate: 60, charsPerSec: 30 }
};
let currentPreset = 'medium';

// === CODE OVERLAY =============================================================
let codeLines = [];
let codeLineHeight;
let currentLine = 0;
let currentChar = 0;
let charsPerSecond = 14;
let charAccumulator = 0;
let codeMarginLeft = 40;
let codeMarginBottom = 40;

// === FPS TRACKING =============================================================
let fps = 60;
let frameTimeHistory = [];
let maxHistoryLength = 60;

function setup() {
  createCanvas(968, 1080);
  frameRate(60);
  colorMode(RGB, 255);

  updateTheme();

  // Grid setup
  updateGrid();

  // Camera setup
  capture = createCapture(VIDEO);
  capture.size(cols, rows);
  capture.hide();

  noStroke();

  // Text configuration
  textFont("monospace");
  textSize(18);
  textAlign(LEFT, TOP);
  codeLineHeight = textAscent() + textDescent() + 4;

  initCodeLines();
}

function draw() {
  // FPS tracking
  trackFPS();

  // Background
  drawSoftDarkBackground();

  // Main pixelated wall
  drawPixelWall();

  // Code overlay
  if (showCodeOverlay) {
    drawCodeOverlay();
  }

  // UI overlays
  if (showFPS) {
    drawFPSCounter();
  }

  if (showHelp) {
    drawHelpOverlay();
  }
}

// === THEME MANAGEMENT =========================================================
function updateTheme() {
  let theme = themes[currentTheme];
  BASE_COLOR = color(theme.base);
}

function cycleTheme() {
  currentThemeIndex = (currentThemeIndex + 1) % themeKeys.length;
  currentTheme = themeKeys[currentThemeIndex];
  updateTheme();
}

// === GRID MANAGEMENT ==========================================================
function updateGrid() {
  cols = floor(width / pixelSize);
  rows = floor(height / pixelSize);
  if (capture) {
    capture.size(cols, rows);
  }
}

// === PIXELATED WALL ===========================================================
function drawPixelWall() {
  capture.loadPixels();
  if (!capture.pixels || capture.pixels.length === 0) return;

  let cellW = width / cols;
  let cellH = height / rows;

  let baseR = red(BASE_COLOR);
  let baseG = green(BASE_COLOR);
  let baseB = blue(BASE_COLOR);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {

      // Get brightness from camera (mirrored horizontally)
      let sx = capture.width - x - 1;
      let sy = y;
      let index = (sx + sy * capture.width) * 4;
      let r = capture.pixels[index];
      let g = capture.pixels[index + 1];
      let b = capture.pixels[index + 2];
      let rawBright = (r + g + b) / 3;
      let bright = 255 * pow((rawBright / 255), gammaZ);

      // Depth and size from brightness
      let z = map(bright, 0, 255, 3, 0);
      let sizeMult = map(bright, 0, 255, 0.5, 1.6);

      let cellX = x * cellW;
      let cellY = y * cellH;

      // Subtle jitter animation
      let jitterX = map(
        noise(x * 0.1, y * 0.1, t * 0.01),
        0, 1,
        -z * 2, z * 2
      );
      let jitterY = map(
        noise(x * 0.1 + 100, y * 0.1 + 100, t * 0.01),
        0, 1,
        -z * 2, z * 2
      );

      let cx = cellX + cellW * 0.5 + jitterX;
      let cy = cellY + cellH * 0.5 + jitterY;

      // Mouse interaction
      if (mouseMode > 0) {
        let dx = mouseX - cx;
        let dy = mouseY - cy;
        let dist = sqrt(dx * dx + dy * dy);

        if (dist < mouseInfluence && dist > 0) {
          let force = map(dist, 0, mouseInfluence, 1, 0);
          force = pow(force, 2);

          if (mouseMode === 1) {
            // Attract
            cx += dx * force * 0.3;
            cy += dy * force * 0.3;
          } else if (mouseMode === 2) {
            // Repel
            cx -= dx * force * 0.5;
            cy -= dy * force * 0.5;
          }
        }
      }

      // Color mapping
      let colR, colG, colB;
      let whiteAccent = bright > 160;

      if (whiteAccent) {
        let tCol = map(bright, 160, 255, 0.4, 1.0);
        tCol = constrain(tCol, 0.4, 1.0);
        colR = lerp(baseR, 255, tCol);
        colG = lerp(baseG, 255, tCol);
        colB = lerp(baseB, 255, tCol);
      } else {
        let tCol = map(bright, 0, 160, 0.2, 1.0);
        tCol = constrain(tCol, 0.2, 1.0);
        colR = lerp(0, baseR, tCol);
        colG = lerp(0, baseG, tCol * 0.9);
        colB = lerp(0, baseB, tCol * 0.8);
      }

      let alphaVal = map(bright, 0, 255, 50, 255);
      alphaVal = constrain(alphaVal, 40, 255);

      // Shadow
      fill(0, 0, 0, alphaVal * 0.6);
      rect(
        cx + 4,
        cy + 4,
        cellW * sizeMult,
        cellH * sizeMult,
        2
      );

      // Main pixel
      fill(colR, colG, colB, alphaVal);
      rect(
        cx,
        cy,
        cellW * sizeMult,
        cellH * sizeMult,
        2
      );
    }
  }

  t += 1;
}

// === BACKGROUND ===============================================================
function drawSoftDarkBackground() {
  background(0, 0, 0);

  push();
  translate(width / 2, height / 2);
  noStroke();
  for (let r = max(width, height) * 1.2; r > 0; r -= 100) {
    let alpha = map(r, 0, max(width, height) * 1.2, 90, 0);
    fill(5, 5, 12, alpha);
    ellipse(0, 0, r * 1.4, r);
  }
  pop();
}

// === CODE OVERLAY CONTENT =====================================================
function initCodeLines() {
  codeLines = [
    "// particle system diagnostics",
    "",
    "const MAX_PARTICLES = 1024;",
    "const TIME_STEP = 1.0 / 60.0;",
    "",
    "class Vec2 {",
    "  constructor(x, y) {",
    "    this.x = x;",
    "    this.y = y;",
    "  }",
    "  add(v) {",
    "    this.x += v.x;",
    "    this.y += v.y;",
    "    return this;",
    "  }",
    "  scale(s) {",
    "    this.x *= s;",
    "    this.y *= s;",
    "    return this;",
    "  }",
    "  lengthSq() {",
    "    return this.x * this.x + this.y * this.y;",
    "  }",
    "}",
    "",
    "class Particle {",
    "  constructor(pos, vel, life) {",
    "    this.pos = pos;",
    "    this.vel = vel;",
    "    this.life = life;",
    "    this.age = 0;",
    "    this.alive = true;",
    "  }",
    "  step(dt, field) {",
    "    if (!this.alive) return;",
    "    const force = field.sample(this.pos);",
    "    this.vel.add(force.scale(dt));",
    "    this.pos.add(this.vel.scale(dt));",
    "    this.age += dt;",
    "    if (this.age > this.life) {",
    "      this.alive = false;",
    "    }",
    "  }",
    "}",
    "",
    "class VectorField {",
    "  constructor(seed) {",
    "    this.seed = seed;",
    "  }",
    "  sample(p) {",
    "    const nx = noise(p.x * 0.01, this.seed);",
    "    const ny = noise(p.y * 0.01, this.seed + 10);",
    "    const vx = map(nx, 0, 1, -1.0, 1.0);",
    "    const vy = map(ny, 0, 1, -1.0, 1.0);",
    "    return new Vec2(vx, vy);",
    "  }",
    "}",
    "",
    "class ParticleSystem {",
    "  constructor() {",
    "    this.items = [];",
    "    this.field = new VectorField(42.0);",
    "  }",
    "  spawn(pos, count) {",
    "    for (let i = 0; i < count; i++) {",
    "      const angle = random(TWO_PI);",
    "      const speed = random(0.4, 2.2);",
    "      const vx = cos(angle) * speed;",
    "      const vy = sin(angle) * speed;",
    "      const life = random(0.8, 3.0);",
    "      if (this.items.length >= MAX_PARTICLES) break;",
    "      this.items.push(",
    "        new Particle(",
    "          new Vec2(pos.x, pos.y),",
    "          new Vec2(vx, vy),",
    "          life",
    "        )",
    "      );",
    "    }",
    "  }",
    "  update(dt) {",
    "    for (let p of this.items) {",
    "      p.step(dt, this.field);",
    "    }",
    "    this.items = this.items.filter(p => p.alive);",
    "  }",
    "  debugStats() {",
    "    const alive = this.items.length;",
    "    let totalLife = 0;",
    "    for (let p of this.items) {",
    "      totalLife += p.life;",
    "    }",
    "    const avgLife = alive > 0 ? totalLife / alive : 0;",
    "    return { alive, avgLife };",
    "  }",
    "}",
    "",
    "let system = new ParticleSystem();",
    "let accumulator = 0.0;",
    "",
    "function updateSimulation(dt) {",
    "  accumulator += dt;",
    "  while (accumulator >= TIME_STEP) {",
    "    accumulator -= TIME_STEP;",
    "    const cx = width * 0.5;",
    "    const cy = height * 0.4;",
    "    if (system.items.length < MAX_PARTICLES) {",
    "      system.spawn(new Vec2(cx, cy), 12);",
    "    }",
    "    system.update(TIME_STEP);",
    "  }",
    "}",
    "",
    "function debugLog(frameTime) {",
    "  const stats = system.debugStats();",
    "  console.log(",
    "    '[frame]', frameTime.toFixed(3),",
    "    'alive:', stats.alive,",
    "    'avgLife:', stats.avgLife.toFixed(2)",
    "  );",
    "}",
    "",
    "// end of particle system diagnostics"
  ];

  currentLine = 0;
  currentChar = 0;
  charAccumulator = 0;
}

// === CODE OVERLAY RENDERING ===================================================
function drawCodeOverlay() {
  push();
  textFont("monospace");
  textSize(18);
  textAlign(LEFT, TOP);

  // Theme-based code color
  let theme = themes[currentTheme];
  if (currentTheme === 'matrix') {
    fill(0, 255, 70);
  } else {
    fill(theme.accent[0], theme.accent[1], theme.accent[2]);
  }

  // Update typing animation
  if (codeScrolling) {
    charAccumulator += (deltaTime / 1000) * charsPerSecond;

    while (charAccumulator >= 1) {
      let lineText = codeLines[currentLine];
      currentChar++;

      if (currentChar > lineText.length) {
        currentLine++;
        currentChar = 0;

        // Loop back to start
        if (currentLine >= codeLines.length) {
          currentLine = 0;
          currentChar = 0;
        }
      }

      charAccumulator -= 1;
    }
  }

  // Render from bottom up
  let baseY = height - codeMarginBottom - codeLineHeight;

  for (let i = 0; i <= currentLine; i++) {
    let lineIndex = currentLine - i;
    let fullLine = codeLines[lineIndex];
    let y = baseY - i * codeLineHeight;

    let toDraw = "";

    if (lineIndex === currentLine) {
      toDraw = fullLine.substring(0, currentChar);
    } else {
      toDraw = fullLine;
    }

    if (toDraw.length > 0 && y > -codeLineHeight && y < height + codeLineHeight) {
      text(toDraw, codeMarginLeft, y);
    }
  }

  pop();
}

// === FPS TRACKING =============================================================
function trackFPS() {
  frameTimeHistory.push(deltaTime);
  if (frameTimeHistory.length > maxHistoryLength) {
    frameTimeHistory.shift();
  }

  let avgFrameTime = frameTimeHistory.reduce((a, b) => a + b, 0) / frameTimeHistory.length;
  fps = round(1000 / avgFrameTime);
}

function drawFPSCounter() {
  push();
  textFont("monospace");
  textSize(14);
  textAlign(RIGHT, TOP);

  // Background
  noStroke();
  fill(0, 0, 0, 180);
  rect(width - 180, 10, 170, 80, 5);

  // Text
  let theme = themes[currentTheme];
  fill(theme.accent[0], theme.accent[1], theme.accent[2]);

  text(`FPS: ${fps}`, width - 20, 20);
  text(`Grid: ${cols}x${rows}`, width - 20, 40);
  text(`Pixels: ${pixelSize}px`, width - 20, 60);

  pop();
}

// === HELP OVERLAY =============================================================
function drawHelpOverlay() {
  push();

  // Semi-transparent background
  fill(0, 0, 0, 220);
  noStroke();
  rect(0, 0, width, height);

  // Title
  textFont("monospace");
  textSize(24);
  textAlign(CENTER, TOP);
  let theme = themes[currentTheme];
  fill(theme.accent[0], theme.accent[1], theme.accent[2]);
  text("PIXELATED CAMERA WALL - CONTROLS", width / 2, 60);

  // Help text
  textSize(16);
  textAlign(LEFT, TOP);
  fill(200, 200, 200);

  let startY = 120;
  let lineSpacing = 30;
  let col1X = 100;
  let col2X = width / 2 + 50;

  let helpLines = [
    ["SPACE", "Toggle code overlay"],
    ["C", "Pause/resume code scroll"],
    ["M", "Cycle mouse mode"],
    ["T", "Cycle color theme"],
    ["Q / W", "Decrease/increase pixel size"],
    ["A / S", "Decrease/increase code speed"],
    ["1 / 2 / 3 / 4", "Performance preset"],
    ["F", "Toggle FPS counter"],
    ["H", "Toggle this help"],
    ["R", "Reset to defaults"]
  ];

  for (let i = 0; i < helpLines.length; i++) {
    let [key, desc] = helpLines[i];
    fill(theme.accent[0], theme.accent[1], theme.accent[2]);
    text(key, col1X, startY + i * lineSpacing);
    fill(200, 200, 200);
    text(desc, col1X + 180, startY + i * lineSpacing);
  }

  // Current settings
  textAlign(CENTER, TOP);
  textSize(18);
  fill(theme.accent[0], theme.accent[1], theme.accent[2]);
  text("CURRENT SETTINGS", width / 2, startY + helpLines.length * lineSpacing + 40);

  textSize(14);
  fill(200, 200, 200);
  let settingsY = startY + helpLines.length * lineSpacing + 80;
  text(`Theme: ${themes[currentTheme].name}`, width / 2, settingsY);
  text(`Mouse Mode: ${mouseModes[mouseMode]}`, width / 2, settingsY + 25);
  text(`Code Speed: ${charsPerSecond} chars/sec`, width / 2, settingsY + 50);
  text(`Preset: ${currentPreset.toUpperCase()}`, width / 2, settingsY + 75);

  fill(150, 150, 150);
  textSize(12);
  text("Press H to close", width / 2, height - 40);

  pop();
}

// === KEYBOARD CONTROLS ========================================================
function keyPressed() {
  // Toggle code overlay
  if (key === ' ') {
    showCodeOverlay = !showCodeOverlay;
  }

  // Toggle code scrolling
  if (key === 'c' || key === 'C') {
    codeScrolling = !codeScrolling;
  }

  // Cycle mouse mode
  if (key === 'm' || key === 'M') {
    mouseMode = (mouseMode + 1) % mouseModes.length;
  }

  // Cycle theme
  if (key === 't' || key === 'T') {
    cycleTheme();
  }

  // Adjust pixel size
  if (key === 'q' || key === 'Q') {
    pixelSize = constrain(pixelSize + 2, 4, 32);
    updateGrid();
  }
  if (key === 'w' || key === 'W') {
    pixelSize = constrain(pixelSize - 2, 4, 32);
    updateGrid();
  }

  // Adjust code speed
  if (key === 'a' || key === 'A') {
    charsPerSecond = constrain(charsPerSecond - 2, 2, 50);
  }
  if (key === 's' || key === 'S') {
    charsPerSecond = constrain(charsPerSecond + 2, 2, 50);
  }

  // Performance presets
  if (key === '1') {
    applyPreset('low');
  }
  if (key === '2') {
    applyPreset('medium');
  }
  if (key === '3') {
    applyPreset('high');
  }
  if (key === '4') {
    applyPreset('ultra');
  }

  // Toggle FPS
  if (key === 'f' || key === 'F') {
    showFPS = !showFPS;
  }

  // Toggle help
  if (key === 'h' || key === 'H') {
    showHelp = !showHelp;
  }

  // Reset to defaults
  if (key === 'r' || key === 'R') {
    resetToDefaults();
  }
}

function applyPreset(preset) {
  currentPreset = preset;
  let settings = performancePresets[preset];
  pixelSize = settings.pixelSize;
  frameRate(settings.frameRate);
  charsPerSecond = settings.charsPerSec;
  updateGrid();
}

function resetToDefaults() {
  currentTheme = 'orange';
  currentThemeIndex = 0;
  updateTheme();
  mouseMode = 0;
  showCodeOverlay = true;
  codeScrolling = true;
  showFPS = true;
  showHelp = false;
  applyPreset('medium');
  initCodeLines();
}
