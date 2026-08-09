// World of Xerox - Interactive App Logic

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initEmotionShifter();
  initMirrorGenerator();
  initNexusTerminal();
  initResonanceQuiz();
  initForestShifter();
});

/* -------------------------------------------------------------
 * 1. Particle Canvas System
 * ------------------------------------------------------------- */
let canvas, ctx;
let particles = [];
let particleCount = 80;
let currentEmotion = 'default';

const emotionColors = {
  default: ['#ffd700', '#00f0ff', '#bd00ff', '#ffffff'],
  hope: ['#fbbf24', '#34d399', '#10b981', '#ffffff'],
  fear: ['#f87171', '#ef4444', '#b91c1c', '#fb923c'],
  regret: ['#60a5fa', '#38bdf8', '#6366f1', '#93c5fd'],
  curiosity: ['#f472b6', '#22d3ee', '#c084fc', '#e879f9']
};

function initParticleCanvas() {
  canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Create initial particles
  particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push(createParticle());
  }

  requestAnimationFrame(animateParticles);
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  const colors = emotionColors[currentEmotion] || emotionColors.default;
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2 + 0.5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4 - 0.1,
    alpha: Math.random() * 0.7 + 0.2,
    pulseSpeed: Math.random() * 0.02 + 0.005
  };
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;

    // Wrap around screen
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    // Pulse opacity
    p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.005;
    p.alpha = Math.max(0.1, Math.min(0.9, p.alpha));

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.shadowBlur = 10;
    ctx.shadowColor = p.color;
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

/* -------------------------------------------------------------
 * 2. Emotional Reality Shifter
 * ------------------------------------------------------------- */
const emotionQuotes = {
  default: '"Xerox reflects existence through an illusionary lens, where everything feels familiar yet fundamentally different."',
  fear: '⚡ "Inside Xerox, fear physically creates shadowy void monsters and blocks pathways with jagged obsidian spires."',
  hope: '✨ "Inside Xerox, hope manifests as soaring golden bridges across floating islands and reveals unseen doors."',
  regret: '🌊 "Inside Xerox, regret builds quiet crystal prisons and unleashes timeless memory rain across the Silent Sea."',
  curiosity: '🌀 "Inside Xerox, curiosity uncurls shifting ancient runes and opens First Gates into forgotten dimensions."'
};

function initEmotionShifter() {
  const emotionCards = document.querySelectorAll('.emotion-card');
  const emotionDisplay = document.getElementById('emotion-quote');

  emotionCards.forEach(card => {
    card.addEventListener('click', () => {
      const emotion = card.getAttribute('data-emotion');
      
      emotionCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      document.body.setAttribute('data-emotion', emotion);
      currentEmotion = emotion;

      // Update particle colors
      const colors = emotionColors[emotion] || emotionColors.default;
      particles.forEach(p => {
        p.color = colors[Math.floor(Math.random() * colors.length)];
      });

      // Update quote display
      if (emotionDisplay && emotionQuotes[emotion]) {
        emotionDisplay.style.opacity = 0;
        setTimeout(() => {
          emotionDisplay.textContent = emotionQuotes[emotion];
          emotionDisplay.style.opacity = 1;
        }, 200);
      }
    });
  });
}

/* -------------------------------------------------------------
 * 3. Mirror of Possibilities Generator
 * ------------------------------------------------------------- */
const mirrorReflections = [
  "In another timeline of Xerox, you are the Chief Architect of floating sky palaces.",
  "Your mirror reflection shows a Gatekeeper standing before the First Gate, holding an iron key.",
  "In an unchosen path, you entered the Endless Forest and became a whisperer of forgotten names.",
  "Your reflection reveals you sitting peacefully at the bottom of the Silent Sea, reading underwater memories.",
  "In a parallel reality, you belong to the Secret Society of Xerox, guarding the boundaries between worlds.",
  "Your mirror shows a timeline where you never left the Age of Mirrors—you became the glass itself.",
  "In the reflection, you stand atop the Dream Mountains watching two suns set over the Nexus."
];

function initMirrorGenerator() {
  const btn = document.getElementById('mirror-btn');
  const input = document.getElementById('mirror-name');
  const result = document.getElementById('mirror-text');

  if (!btn || !input || !result) return;

  btn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) {
      result.textContent = "Look closer into the mirror... (Enter your traveler name or thought above)";
      return;
    }

    // Generate deterministic index based on input
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = text.charCodeAt(i) + ((hash << 5) - hash);
    }
    const idx = Math.abs(hash) % mirrorReflections.length;

    result.style.opacity = 0;
    setTimeout(() => {
      result.innerHTML = `<strong>Reflection for "${text}":</strong><br><em>${mirrorReflections[idx]}</em>`;
      result.style.opacity = 1;
    }, 250);
  });
}

/* -------------------------------------------------------------
 * 4. Shifting Endless Forest (Rearrange Cards)
 * ------------------------------------------------------------- */
function initForestShifter() {
  const shiftBtn = document.getElementById('shift-forest-btn');
  const grid = document.querySelector('.realm-grid');

  if (!shiftBtn || !grid) return;

  shiftBtn.addEventListener('click', () => {
    const cards = Array.from(grid.children);
    
    // Animate fade out
    cards.forEach(card => {
      card.style.transform = 'scale(0.8) rotate(3deg)';
      card.style.opacity = '0';
    });

    setTimeout(() => {
      // Shuffle array
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        grid.appendChild(cards[j]);
      }

      // Animate back in
      cards.forEach(card => {
        card.style.transform = 'scale(1) rotate(0deg)';
        card.style.opacity = '1';
      });
    }, 300);
  });
}

/* -------------------------------------------------------------
 * 5. Interactive Nexus Terminal CLI
 * ------------------------------------------------------------- */
function initNexusTerminal() {
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');

  if (!input || !output) return;

  const commandHandlers = {
    help: `Available commands:
  - connect      : Re-establish connection to Xerox Nexus Gate
  - lore         : Display core realm philosophy
  - locations    : List documented interdimensional regions
  - society      : Query Secret Society archives
  - resonance    : Scan current traveler resonance level
  - clear        : Clear terminal screen`,
    
    connect: `Accessing World of Xerox Nexus Gate... [SUCCESS]
Connected to Realm Node #777 (Nexus Prime).
Atmospheric distortion: 0.04%
Gatekeeper Status: ACTIVE`,

    lore: `The World of Xerox is an ancient interdimensional realm existing outside the known universe.
Symbolizing an illusionary copy of reality, Xerox responds dynamically to human emotion, memory, and belief.`,

    locations: `[DOCUMENTED REGIONS]
1. The Hidden Castle (First Gate)
2. The Endless Forest (Shifting paths)
3. The Age of Mirrors (Reflective possibilities)
4. The Nexus (Intersection of all realities)
5. The Silent Sea (Polished memory ocean)
6. The Dream Mountains (Sleeping giants)`,

    society: `[THE SECRET SOCIETY OF WORLD OF XEROX]
Ancient order dedicated to preserving the boundary between Xerox and outer realities.
Rule: Prevent catastrophe, protect the Gates, maintain balance.`,

    resonance: `Scanning traveler frequency...
Resonance match detected: 98.4%
Warning: Xerox remembers your presence. Return is inevitable.`
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = input.value.trim().toLowerCase();
      input.value = '';

      if (!cmd) return;

      let response = '';
      if (cmd === 'clear') {
        output.textContent = '';
        return;
      } else if (commandHandlers[cmd]) {
        response = commandHandlers[cmd];
      } else {
        response = `Command not recognized: '${cmd}'. Type 'help' for available commands.`;
      }

      output.textContent += `\n$ ${cmd}\n${response}\n`;
      output.scrollTop = output.scrollHeight;
    }
  });
}

/* -------------------------------------------------------------
 * 6. Resonance Test Quiz
 * ------------------------------------------------------------- */
const quizData = [
  {
    q: "When you look into an ancient mirror, what do you hope to see?",
    options: [
      "A version of myself that took the unchosen path",
      "The location of the First Gate in the Hidden Castle",
      "The deep memories beneath the Silent Sea",
      "The sleeping giants of the Dream Mountains"
    ]
  },
  {
    q: "If a forest intentionally rearranges its trees overnight, you would:",
    options: [
      "Listen closely to the names whispered by the bark",
      "Follow your strongest hope to create a new path",
      "Consult the Secret Society Gatekeepers",
      "Step into the nearest painting to escape"
    ]
  },
  {
    q: "What is your stance on the ultimate philosophy of Xerox?",
    options: [
      "Xerox existed before every universe",
      "Xerox exists alongside every universe",
      "Xerox should become every universe",
      "The answer changes depending on who asks"
    ]
  }
];

let currentStep = 0;
let score = 0;

function initResonanceQuiz() {
  renderQuizStep();
}

function renderQuizStep() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  if (currentStep >= quizData.length) {
    container.innerHTML = `
      <div style="text-align: center;">
        <h3 class="quiz-question">✨ Resonance Diagnostic Complete ✨</h3>
        <p style="color: var(--accent-cyan); font-size: 1.2rem; margin-bottom: 1rem;">
          Your Classification: <strong>Gatekeeper Candidate</strong>
        </p>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Your Resonance score matches the frequency of the Secret Society. Xerox has logged your signature.
        </p>
        <button class="btn btn-primary" onclick="resetQuiz()">Retake Quiz</button>
      </div>
    `;
    return;
  }

  const step = quizData[currentStep];
  container.innerHTML = `
    <h3 class="quiz-question">Question ${currentStep + 1} of ${quizData.length}: ${step.q}</h3>
    <div class="quiz-options">
      ${step.options.map((opt, idx) => `
        <button class="quiz-option" onclick="answerQuiz(${idx})">${opt}</button>
      `).join('')}
    </div>
  `;
}

window.answerQuiz = function(index) {
  score += index + 1;
  currentStep++;
  renderQuizStep();
};

window.resetQuiz = function() {
  currentStep = 0;
  score = 0;
  renderQuizStep();
};
