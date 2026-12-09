/* ============================================================
   💝  PERSONALISE EVERYTHING HERE, Nethma
   Everything she reads comes from this file.
   Look for  ✏️  — those are the parts only YOU can write.
   ============================================================ */

const CONFIG = {
  her: "Manu",
  me: "Nethma",

  // 🔒 The passcode she types on the first screen (DDMM of your anniversary)
  passcode: "1112",
  passcodeHint: "Hint: our special day 💗 (DDMM)",

  // ✏️ The day you became "us" — YYYY-MM-DD. Check the YEAR!
  togetherSince: "2025-12-11",

  // 🎵 Optional: put your song at music/our-song.mp3 and it will play
  music: "music/our-song.mp3",

  // ---------- Scene: Then & Now ----------
  // ✏️ Make sure this matches your story (photo 16 = the school photo)
  thenPhoto: "photos/16.jpg",
  nowPhoto: "photos/7.jpg",
  thenCaption: "Two little kids in yellow uniforms…",
  nowCaption: "…who had no idea they'd grow up to be each other's everything.",

  // ---------- Scene: Quiz ----------
  // correct: index of the right answer (0 = first). Use "any" if every answer is right.
  // reply: what to say for each option (same order as options).
  quiz: [
    {
      q: "Who is the most beautiful girl in the world?",
      options: ["Manu", "Manu", "Also Manu", "Obviously Manu"],
      correct: "any",
      reply: ["Correct 😍", "Also correct 😍", "Still correct 😍", "Can't argue with facts 😍"]
    },
    {
      q: "What's my favourite thing to do in our photos?",
      options: ["Smile at the camera", "Look serious & cool 😎", "Kiss your cheek 😚"],
      correct: 2,
      reply: ["Hmm, look at our photos again 👀", "Me? Serious? Never 😂", "Every. Single. Time. 😚"]
    },
    {
      q: "Who loves who more?",
      options: ["Manu loves Nethma more", "Nethma loves Manu more"],
      correct: 1,
      reply: ["Cute try. But it's me. Always has been 😌", "Correct! Glad we agree 😌"]
    },
    {
      q: "What does Nethma want to do for the rest of his life?",
      options: ["Write code 💻", "Sleep 😴", "Be with Manu 💗"],
      correct: 2,
      reply: ["Close… but Manu > code. Always.", "Okay that's second place 😂", "Forever and always 💗"]
    }
    // ✏️ Add your own: { q: "Where was our first date?", options: ["A","B","C"], correct: 1, reply: ["..","..",".."] },
  ],

  // ---------- Scene: Memory match (6 photos → 6 pairs) ----------
  memoryPhotos: ["photos/1.jpg", "photos/5.jpg", "photos/6.jpg", "photos/7.jpg", "photos/10.jpg", "photos/12.jpg"],

  // ---------- Scene: Our moments (photo wall) ----------
  // ✏️ Change captions to the real place / moment / inside joke
  gallery: [
    { src: "photos/15.jpg", caption: "Us, as a cartoon. Still cute." },
    { src: "photos/3.jpg",  caption: "Sea breeze & your smile 🌊" },
    { src: "photos/6.jpg",  caption: "My favourite face, right next to mine" },
    { src: "photos/1.jpg",  caption: "Our mirror 🪞" },
    { src: "photos/4.jpg",  caption: "Same mirror…" },
    { src: "photos/9.jpg",  caption: "…same us, a little more in love each time" },
    { src: "photos/7.jpg",  caption: "That smile when I kiss your cheek 🥹" },
    { src: "photos/10.jpg", caption: "Lake days with you" },
    { src: "photos/14.jpg", caption: "City behind us, only you in front of me" },
    { src: "photos/11.jpg", caption: "Café dates > everything" },
    { src: "photos/12.jpg", caption: "Golden light, golden girl ✨" },
    { src: "photos/5.jpg",  caption: "Eyes closed, heart open" },
    { src: "photos/8.jpg",  caption: "My safe place" },
    { src: "photos/2.jpg",  caption: "Just us, wherever we are" },
    { src: "photos/13.jpg", caption: "Lead the way, I'll follow you anywhere" },
    { src: "photos/16.jpg", caption: "Where it all began 💛" }
  ],

  // ---------- Scene: Reasons jar ----------
  // ✏️ The MORE SPECIFIC, the more she'll cry (happy tears). Add your own!
  reasons: [
    "The way you close your eyes and smile when I kiss your cheek.",
    "You make ordinary days feel like the best days of my life.",
    "Your laugh — I'd do anything to hear it again.",
    "You know me better than I know myself.",
    "You're my calm when everything is loud.",
    "The way you look at me like I'm worth something.",
    "You believe in me even when I don't.",
    "You make every mirror selfie a masterpiece.",
    "Your hugs fix everything. Literally everything.",
    "You're my best friend and my love at the same time.",
    "You're beautiful — and somehow even more beautiful inside.",
    "You make me want to be a better man.",
    "Every place becomes special when you're there.",
    "The way you hold my hand and lead me somewhere new.",
    "You put up with my bad jokes. And sometimes laugh.",
    "You're the first person I want to tell everything to.",
    "Your kindness to everyone, even when nobody's watching.",
    "Being with you feels like coming home.",
    "You make me feel lucky every single day.",
    "Your voice is my favourite sound.",
    "You never stop surprising me.",
    "The little things you remember about me.",
    "You're stronger than you know.",
    "You turned my world into our world.",
    "You're my favourite notification.",
    "Your smile can fix my worst day in one second.",
    "You chose me. And you keep choosing me.",
    "I can be completely myself with you.",
    "Because a future with you is my favourite dream.",
    "Because you're you. And that's more than enough. That's everything."
  ],

  // ---------- Scene: The letter ----------
  // ✏️ PLEASE rewrite this in your own words. Your words > perfect words.
  letter:
`My dearest Manu,

Happy anniversary, my love.

I've tried so many times to put into words what you mean to me, and every time the words feel too small. But I'll try anyway, because you deserve to hear it.

You are the best thing that has ever happened to me. You walked into my life and suddenly everything had colour. The way you smile, the way you care, the way you make even the most ordinary day feel special — I notice all of it. Every single bit.

Thank you for loving me on my good days and my not-so-good days. Thank you for your patience, your hugs, your laugh, and for always being my safe place.

I don't know everything about the future, but I know one thing for sure: I want you in every chapter of it.

I love you more than yesterday, and less than tomorrow.

Forever yours,
Nethma 💗`,

  // ---------- Scene: Promises ----------
  // ✏️ Only promise what you'll really do — that's what makes them powerful.
  promises: [
    "I promise to always make you smile — especially on the hard days.",
    "I promise to listen, really listen, every time you need me.",
    "I promise more dates, more adventures, more photos in our mirror.",
    "I promise to keep choosing you, every single day.",
    "I promise to love you a little more with every year."
  ],

  // ---------- Finale ----------
  finalPhoto: "photos/13.jpg",
  // ✏️ The real-life surprise! e.g. "Now look under your pillow 💌" or "Turn around 🌹"
  finalSurprise: "Now close your phone and look up — I'm right here 🌹",

  // The very last words on the site
  foreverMessage: "I love you more and more with every passing day,\nmage chooty doni 💗"
};
