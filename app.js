/* ============================================================
   Our Story — app logic
   Scenes are <section class="scene">; only one is .active at a time.
   ============================================================ */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const SCENES = ["s-lock", "s-intro", "s-then", "s-counter", "s-quiz", "s-memory",
                "s-gallery", "s-jar", "s-ask", "s-letter", "s-promise", "s-final"];
let current = 0;

/* ---------- helpers ---------- */
function goTo(index) {
  const prev = $("#" + SCENES[current]);
  const next = $("#" + SCENES[index]);
  if (!next) return;
  prev.classList.remove("active");
  next.classList.add("active");
  next.scrollTop = 0;
  current = index;
  const onEnter = sceneEnter[SCENES[index]];
  if (onEnter) onEnter();
}
const nextScene = () => goTo(current + 1);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function vibrate(ms) { if (navigator.vibrate) navigator.vibrate(ms); }

/* ---------- names everywhere ---------- */
$$("[data-her]").forEach((el) => (el.textContent = CONFIG.her));
$$("[data-me]").forEach((el) => (el.textContent = CONFIG.me));
$$("[data-next]").forEach((btn) => btn.addEventListener("click", nextScene));

/* ---------- floating hearts ---------- */
const HEARTS = ["💗", "💖", "💕", "🤍", "💞", "✨"];
function spawnHeart() {
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 12 + Math.random() * 18 + "px";
  h.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
  h.style.animationDuration = 7 + Math.random() * 7 + "s";
  $("#hearts-bg").appendChild(h);
  setTimeout(() => h.remove(), 15000);
}
setInterval(spawnHeart, 700);

/* ---------- music ---------- */
const song = $("#song");
const musicBtn = $("#music-btn");
let musicAvailable = false;
if (CONFIG.music) {
  song.src = CONFIG.music;
  song.addEventListener("canplay", () => { musicAvailable = true; }, { once: true });
}
function startMusic() {
  if (!CONFIG.music) return;
  song.volume = 0;
  song.play().then(() => {
    musicAvailable = true;
    musicBtn.classList.remove("hidden");
    musicBtn.classList.add("playing");
    let v = 0;
    const fade = setInterval(() => { v = Math.min(0.6, v + 0.03); song.volume = v; if (v >= 0.6) clearInterval(fade); }, 150);
  }).catch(() => {}); // no file or blocked → just stay silent
}
musicBtn.addEventListener("click", () => {
  if (song.paused) { song.play(); musicBtn.classList.add("playing"); }
  else { song.pause(); musicBtn.classList.remove("playing"); }
});

/* ============================================================
   0 · LOCK SCREEN
   ============================================================ */
const WRONG_MSGS = [
  "Hmm… do you even know me? 😤",
  "Wrong! Think harder, my love 🙈",
  "Still no 😂 It's OUR day…",
  "Okay okay, here's a hint ↓"
];
let entered = "";
let wrongCount = 0;

(function buildKeypad() {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "♡", "0", "⌫"];
  keys.forEach((k) => {
    const b = document.createElement("button");
    b.textContent = k;
    if (k === "♡" || k === "⌫") b.className = "fn";
    b.addEventListener("click", () => pressKey(k));
    $("#keypad").appendChild(b);
  });
})();

function pressKey(k) {
  if (k === "♡") { $("#lock-msg").textContent = "Aww 💗 but that's not a number"; return; }
  if (k === "⌫") { entered = entered.slice(0, -1); renderDots(); return; }
  if (entered.length >= CONFIG.passcode.length) return;
  entered += k;
  vibrate(10);
  renderDots();
  if (entered.length === CONFIG.passcode.length) setTimeout(checkCode, 250);
}

function renderDots() {
  $$("#dots i").forEach((d, i) => d.classList.toggle("on", i < entered.length));
}

function checkCode() {
  if (entered === CONFIG.passcode) {
    $("#lock-icon").textContent = "🔓";
    $("#lock-icon").classList.add("open");
    $("#lock-msg").textContent = "Of course you knew 💗";
    vibrate([30, 50, 30]);
    burstConfetti(80);
    startMusic();
    setTimeout(nextScene, 1300);
  } else {
    $("#lock-msg").textContent = WRONG_MSGS[Math.min(wrongCount, WRONG_MSGS.length - 1)];
    wrongCount++;
    if (wrongCount >= 3) $("#hint").textContent = CONFIG.passcodeHint;
    $("#dots").classList.add("shake");
    vibrate(200);
    setTimeout(() => { $("#dots").classList.remove("shake"); entered = ""; renderDots(); }, 450);
  }
}

// allow a physical keyboard too
document.addEventListener("keydown", (e) => {
  if (SCENES[current] !== "s-lock") return;
  if (/^\d$/.test(e.key)) pressKey(e.key);
  if (e.key === "Backspace") pressKey("⌫");
});

/* ============================================================
   2 · THEN & NOW
   ============================================================ */
$("#then-img").src = CONFIG.thenPhoto;
$("#now-img").src = CONFIG.nowPhoto;
$("#then-cap").textContent = CONFIG.thenCaption;
$("#now-cap").textContent = CONFIG.nowCaption;

/* ============================================================
   3 · LOVE COUNTER
   ============================================================ */
let counterTimer = null;
function updateCounter() {
  const start = new Date(CONFIG.togetherSince + "T00:00:00");
  let diff = Math.max(0, Date.now() - start.getTime());
  const s = Math.floor(diff / 1000);
  const days = Math.floor(s / 86400);
  $("#c-days").textContent = days.toLocaleString();
  $("#c-hours").textContent = Math.floor(s / 3600).toLocaleString();
  $("#c-mins").textContent = Math.floor(s / 60).toLocaleString();
  $("#c-secs").textContent = s.toLocaleString();
  // ~72 beats per minute
  const beats = Math.floor((s / 60) * 72);
  $("#c-heartbeats").textContent = `That's about ${beats.toLocaleString()} heartbeats — and every one of them was for you.`;
}

/* ============================================================
   4 · QUIZ
   ============================================================ */
let qIndex = 0;
function renderQuestion() {
  const item = CONFIG.quiz[qIndex];
  $("#quiz-step").textContent = `Question ${qIndex + 1} of ${CONFIG.quiz.length}`;
  $("#quiz-q").textContent = item.q;
  $("#quiz-reply").textContent = "";
  $("#quiz-next").classList.add("hidden");
  const box = $("#quiz-opts");
  box.innerHTML = "";
  item.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.textContent = opt;
    b.addEventListener("click", () => answer(i, b));
    box.appendChild(b);
  });
}

function answer(i, btn) {
  const item = CONFIG.quiz[qIndex];
  const isRight = item.correct === "any" || item.correct === i;
  $("#quiz-reply").textContent = item.reply ? item.reply[i] : (isRight ? "Correct 💗" : "Nope 😜");
  if (isRight) {
    $$("#quiz-opts button").forEach((b) => (b.disabled = true));
    btn.classList.add("right");
    burstConfetti(30);
    const last = qIndex === CONFIG.quiz.length - 1;
    $("#quiz-next").textContent = last ? "You passed! 🏆 →" : "Next →";
    $("#quiz-next").classList.remove("hidden");
  } else {
    // wrong answers can be tried again — she always gets there 😉
    btn.classList.add("wrong");
    btn.disabled = true;
  }
}

$("#quiz-next").addEventListener("click", () => {
  qIndex++;
  if (qIndex < CONFIG.quiz.length) renderQuestion();
  else nextScene();
});

/* ============================================================
   5 · MEMORY GAME
   ============================================================ */
let firstCard = null, lockBoard = false, matched = 0, moves = 0;
function buildMemory() {
  const board = $("#memory");
  board.innerHTML = "";
  firstCard = null; lockBoard = false; matched = 0; moves = 0;
  $("#mem-moves").textContent = "Moves: 0";
  $("#mem-win").classList.add("hidden");
  const deck = shuffle([...CONFIG.memoryPhotos, ...CONFIG.memoryPhotos]);
  deck.forEach((src) => {
    const card = document.createElement("div");
    card.className = "mcard";
    card.dataset.src = src;
    card.innerHTML = `<div class="mface mback">💗</div><div class="mface mfront"><img src="${src}" alt="" /></div>`;
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard || card === firstCard || card.classList.contains("done")) return;
  card.classList.add("flip");
  if (!firstCard) { firstCard = card; return; }

  moves++;
  $("#mem-moves").textContent = "Moves: " + moves;
  if (firstCard.dataset.src === card.dataset.src) {
    firstCard.classList.add("done");
    card.classList.add("done");
    firstCard = null;
    matched++;
    vibrate(30);
    if (matched === CONFIG.memoryPhotos.length) {
      burstConfetti(120);
      $("#mem-win").classList.remove("hidden");
    }
  } else {
    lockBoard = true;
    const a = firstCard;
    setTimeout(() => { a.classList.remove("flip"); card.classList.remove("flip"); firstCard = null; lockBoard = false; }, 850);
  }
}

/* ============================================================
   6 · GALLERY WALL
   ============================================================ */
(function buildWall() {
  CONFIG.gallery.forEach((g, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.style.animationDelay = i * 0.08 + "s";
    fig.innerHTML = `<img src="${g.src}" alt="" loading="lazy" /><figcaption></figcaption>`;
    fig.querySelector("figcaption").textContent = g.caption;
    fig.addEventListener("click", () => openLightbox(g));
    $("#wall").appendChild(fig);
  });
})();

function openLightbox(g) {
  $("#lb-img").src = g.src;
  $("#lb-cap").textContent = g.caption;
  $("#lightbox").classList.remove("hidden");
}
$("#lightbox").addEventListener("click", () => $("#lightbox").classList.add("hidden"));

/* ============================================================
   7 · REASONS JAR
   ============================================================ */
const reasonsDeck = shuffle(CONFIG.reasons);
let reasonIndex = 0;
$("#jar").addEventListener("click", () => {
  const jar = $("#jar");
  jar.classList.remove("wiggle"); void jar.offsetWidth; jar.classList.add("wiggle");
  vibrate(15);
  const note = $("#note");
  note.classList.remove("hidden");
  note.style.animation = "none"; void note.offsetWidth; note.style.animation = "";
  $("#note-n").textContent = `Reason #${reasonIndex + 1}`;
  $("#note-text").textContent = reasonsDeck[reasonIndex % reasonsDeck.length];
  reasonIndex++;
  const left = reasonsDeck.length - reasonIndex;
  $("#jar-count").textContent = left > 0
    ? `${left} more reasons inside… (and a million more not written)`
    : "That's all the paper I had. The real list never ends. 💗";
  if (reasonIndex >= 5) $("#jar-next").classList.remove("hidden");
});

/* ============================================================
   8 · DO YOU LOVE ME?  (the "No" button runs away 😂)
   ============================================================ */
const NO_TEXTS = ["No", "Are you sure?", "Really?? 🥺", "Think again!", "Nope, can't click me", "Just press Yes 😌", "I'll cry 😭", "Try Yes instead 💗"];
let noTries = 0;
const noBtn = $("#no-btn");
const yesBtn = $("#yes-btn");

function runAway(e) {
  if (e) e.preventDefault();
  noTries++;
  noBtn.classList.add("run");
  // keep it inside the visible screen (phones hide part of it behind browser bars)
  const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
  const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  const pad = 24;
  const maxX = Math.max(0, vw - noBtn.offsetWidth - pad * 2);
  const maxY = Math.max(0, vh - noBtn.offsetHeight - pad * 2);
  noBtn.style.left = pad + Math.random() * maxX + "px";
  noBtn.style.top = pad + Math.random() * maxY + "px";
  noBtn.textContent = NO_TEXTS[noTries % NO_TEXTS.length];
  // the Yes button grows every time she tries No
  const scale = Math.min(1 + noTries * 0.15, 2.4);
  yesBtn.style.transform = `scale(${scale})`;
  $("#ask-sub").textContent = noTries > 3 ? "The No button doesn't work. It never did. 😌" : "Choose carefully 🙂";
}
noBtn.addEventListener("mouseenter", runAway);
noBtn.addEventListener("touchstart", runAway, { passive: false });
noBtn.addEventListener("click", runAway);

yesBtn.addEventListener("click", () => {
  noBtn.classList.add("hidden");
  yesBtn.style.transform = "";
  $("#ask-sub").textContent = "I knew it. I love you more 💗";
  burstConfetti(200);
  vibrate([40, 60, 40, 60, 120]);
  setTimeout(nextScene, 2200);
});

/* ============================================================
   9 · LETTER (typewriter)
   ============================================================ */
let typing = null;
$("#envelope").addEventListener("click", () => {
  const env = $("#envelope");
  env.classList.add("open");
  setTimeout(() => {
    env.classList.add("hidden");
    $("#letter").classList.remove("hidden");
    typeLetter();
  }, 700);
});

function typeLetter() {
  $("#letter-text").textContent = "";
  typeFrom(0);
}

// types one character at a time; pauses longer after . ! ? and new lines, like a real voice
function typeFrom(i) {
  const text = CONFIG.letter;
  const out = $("#letter-text");
  typing = setInterval(() => {
    out.textContent += text[i];
    i++;
    if (i >= text.length) return finishLetter();
    const ch = text[i - 1];
    if (".!?\n".includes(ch)) {
      clearInterval(typing);
      typing = setTimeout(() => { if (typing) typeFrom(i); }, ch === "\n" ? 260 : 380);
    }
  }, 38);
}

function finishLetter() {
  clearInterval(typing); clearTimeout(typing);
  typing = null;
  $("#letter-text").textContent = CONFIG.letter;
  $("#letter").classList.add("done");
  $("#letter-skip").classList.add("hidden");
  $("#letter-next").classList.remove("hidden");
}
$("#letter-skip").addEventListener("click", finishLetter);

/* ============================================================
   10 · PROMISES
   ============================================================ */
CONFIG.promises.forEach((p, i) => {
  const li = document.createElement("li");
  li.textContent = "💍  " + p;
  li.style.animationDelay = 0.4 + i * 0.6 + "s";
  $("#promises").appendChild(li);
});

/* ============================================================
   11 · FINALE
   ============================================================ */
$("#final-img").src = CONFIG.finalPhoto;
$("#surprise").textContent = CONFIG.finalSurprise;
$("#forever-msg").textContent = CONFIG.foreverMessage;
let finaleTimer = null;
$("#replay").addEventListener("click", () => {
  clearInterval(finaleTimer);
  qIndex = 0;
  goTo(1);
});

/* ---------- what happens when each scene opens ---------- */
const sceneEnter = {
  "s-counter": () => { updateCounter(); clearInterval(counterTimer); counterTimer = setInterval(updateCounter, 1000); },
  "s-quiz": () => { qIndex = 0; renderQuestion(); },
  "s-memory": buildMemory,
  "s-ask": () => {
    noTries = 0;
    noBtn.className = "btn ghost"; noBtn.textContent = "No"; noBtn.style.left = noBtn.style.top = "";
    yesBtn.style.transform = "";
    $("#ask-sub").textContent = "Choose carefully 🙂";
  },
  "s-letter": () => {
    finishLetter(); // stop any old typing
    $("#envelope").classList.remove("hidden", "open");
    $("#letter").classList.add("hidden"); $("#letter").classList.remove("done");
    $("#letter-skip").classList.remove("hidden");
    $("#letter-next").classList.add("hidden");
  },
  "s-final": () => {
    burstConfetti(250);
    clearInterval(finaleTimer);
    finaleTimer = setInterval(() => burstConfetti(40), 2500);
  }
};

/* ============================================================
   CONFETTI (hearts + petals on a canvas)
   ============================================================ */
const canvas = $("#confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let animating = false;
function resize() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
addEventListener("resize", resize); resize();

const COLORS = ["#ff8fab", "#ffc2d1", "#f6d1a3", "#ffffff", "#ff4d79"];
function burstConfetti(n) {
  for (let i = 0; i < n; i++) {
    pieces.push({
      x: innerWidth / 2 + (Math.random() - 0.5) * 120,
      y: innerHeight / 2.2,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 14 - 4,
      size: 6 + Math.random() * 10,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      heart: Math.random() < 0.55,
      life: 0
    });
  }
  if (!animating) { animating = true; requestAnimationFrame(tick); }
}

function drawHeart(s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.3);
  ctx.bezierCurveTo(0, 0, -s * 0.5, 0, -s * 0.5, s * 0.3);
  ctx.bezierCurveTo(-s * 0.5, s * 0.6, 0, s * 0.8, 0, s);
  ctx.bezierCurveTo(0, s * 0.8, s * 0.5, s * 0.6, s * 0.5, s * 0.3);
  ctx.bezierCurveTo(s * 0.5, 0, 0, 0, 0, s * 0.3);
  ctx.fill();
}

function tick() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  pieces.forEach((p) => {
    p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, 1 - p.life / 160);
    ctx.fillStyle = p.color;
    if (p.heart) drawHeart(p.size); else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  });
  pieces = pieces.filter((p) => p.y < innerHeight + 40 && p.life < 160);
  if (pieces.length) requestAnimationFrame(tick);
  else { animating = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}
