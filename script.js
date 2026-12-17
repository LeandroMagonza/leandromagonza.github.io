const games = [
  {
    id: "golfKnight",
    name: "Golf Knight",
    description:
      "An isekai golf roguelite: a wizard summoned a knight in shining armor and got a golfer with his clubs instead. Defend the city gate from the hordes with perfect swings: pick the club, aim, charge and nail the timing. Every enemy brings a power to answer, you build your knight with fire, ice, lightning and wind between waves, and a friend can join as Abe, the wizard, from a link. Built with Three.js and TypeScript; free demo and full game on itch.io.",
    playLink: "https://forja-de-almas.itch.io/golf-knight",
    siteLink: "https://golf-knight.com",
    testerLink: "https://golf-knight.com/#amigos",
    images: [
      "golfKnight.webp",
      "golfKnight1.webp",
      "golfKnight2.webp",
      "golfKnight3.webp"
    ]
  },
  {
    id: "memograms",
    name: "MemoGram",
    description:
      "Simple memory game where you have a set of images, and have to guess how many times an image appeared since the game began.",
    playLink: "https://leandromagonza.github.io/MemoryGame/",
    codeLink: "https://github.com/LeandroMagonza/MemoryGame",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.piratepenguin.memogramworldflags",
    images: [

      "memoGram.jpg",
      "memoGram1.jpg",
      "memoGram2.jpg",
      "memoGram3.jpg",
      "memoGram4.jpg",
      "memoGram5.jpg",
      "memoGram6.png",
      "memoGram7.png",
      "memoGram8.png",
      "memoGram9.png",
    ]
  },
  {
    id: "axieBrawl",
    name: "Axie Brawl",
    description:
      "Multiplayer real-time arena brawler, two teams of three players each, fight in the arena until only one remains. Each player controls an Axie and its unique skills. This game has a complex system build for the skills, where each skill is composed of many actions, each affecting independent targets with different effects, with condition at each step. This allows for easier creation of new skills once implemented.",
    images: [
      "axieBrawl.jpg",
      "axieBrawl1.png",
      "axieBrawl2.png",
      "axieBrawl3.png",
      "axieBrawl4.jpg",
      "axieBrawl5.jpg",
      "axieBrawl6.jpg"
    ],
    updateLink: "https://x.com/AxieBrawl/status/1681337311835963401",
    trailerLink: "https://www.youtube.com/watch?v=dsdNM6c5QJc",
  },
  {
    id: "quantumTest3D",
    name: "Quantum Test 3D",
    description:
      "Small Photon Quantum test to try the technology. I'ts a cooperative demo that supports multiple players in real time with synchronized actions and animations.",
    playLink: "https://leandromagonza.github.io/Quantum_Test_3D/",
    codeLink: "https://github.com/LeandroMagonza/Quantum_Test_3D",
    images: [
      "Quantum_Test_3D.png",
      "Quantum_Test_3D1.png",
      "Quantum_Test_3D2.png",
      "Quantum_Test_3D3.png",
      "Quantum_Test_3D4.png",
      "Quantum_Test_3D5.png",
      "Quantum_Test_3D6.png",
      "Quantum_Test_3D7.png"
    ]
  },
  {
    id: "secretChess",
    name: "Secret Chess",
    description:
      "Chess-based game, but with simultaneous action selection, so you don't know what the opponent moved on your turn, and then resolves automatically.",
    playLink: "https://leandromagonza.github.io/SecretChess/",
    codeLink: "https://github.com/LeandroMagonza/SecretChess",
    images: ["secretChess.png", "secretChess2.png", "secretChess3.png"]
  },
  {
    id: "rootKnight",
    name: "Root Knight (Game Jam)",
    description:
      "The forest of Glasir is in danger. A thousand years have passed and the powers of the spiritual tree have started to wane once more. Amidst the imminent invasion of a foreign species, a mysterious hero will fight to protect his home and become a member of the Root Knights. Root Knight: defense of the spiritual tree tells the story of a small protector with great aspirations. From SevenTeam Studios, with attractive graphics and a retro soundtrack, we bring to life this exciting tale.",
    playLink: "https://leandromagonza.github.io/RootKnight/",
    codeLink: "https://github.com/LeandroMagonza/RootKnight",
    updateLink:
      "https://v3.globalgamejam.org/2023/games/root-knight-defense-spiritual-tree-8",
    images: [
      "rootKnight.png",
      "rootKnight1.png",
      "rootKnight2.png",
      "rootKnight3.png",
      "rootKnight4.png"
    ]
  },
  {
    id: "mathHallway",
    name: "MathHallway",
    description:
      "Small game based on ads where you control a bunch of arrows and choose to make them go through screens with mathematical operations. Usually, the objective is just to maximize the amount of arrows, but in this game, you have to aim for specific numbers, making decisions more interesting. Next would be to add sounds, fence pooling, and VFX.",
    playLink: "https://leandromagonza.github.io/MathHallway/",
    codeLink: "https://github.com/LeandroMagonza/MathHallway",
    images: ["mathHallway.png", "mathHallway1.png"]
  },
  {
    id: "tictactoeOnSteroids",
    name: "TicTacToe on Steroids",
    description:
      "Online two player game based on tic tac toe, made with Unity and Photon. Players take turns  placing one of their pieces on the board or moving an already placed piece orthogonally, to either an empty space, or a space occupied by a piece with a lower rank. After each match, the colors rotate. Select the piece to move and then select the place.",
    playLink: "https://leandromagonza.github.io/TicTacTotem/",
    codeLink: "https://github.com/LeandroMagonza/TicTacTotem",
    images: [
      "ticTacToeOnSteroids1.png",
      "ticTacToeOnSteroids2.png",
      "ticTacToeOnSteroids3.png",
      "ticTacToeOnSteroids4.png",
      "ticTacToeOnSteroids5.png"
    ]
  },
  {
    id: "cardCrawler",
    name: "Card Crawler",
    description:
      "Deckbuilder Roguelike inspired by Slay The Spire, but with board and movement. Features a complex system architecture for the cards that allows many effect and target combinations.",
    playLink: "https://leandromagonza.github.io/cardCrawler/",
    codeLink: "https://github.com/LeandroMagonza/cardCrawler",
    images: [
      "cardCrawler.png",
      "cardCrawler1.png",
      "cardCrawler2.png",
      "cardCrawler3.png"
    ]
  }
];

const IMG_BASE = "https://leandromagonza.github.io/portfolioImages/";

// Per-card accent (rotates through the four brand colors)
const CARD_ACCENTS = [
  { accent: "var(--accent-red)", glow: "rgba(255, 84, 112, 0.5)" },
  { accent: "var(--accent-green)", glow: "rgba(74, 222, 128, 0.45)" },
  { accent: "var(--accent-blue)", glow: "rgba(56, 189, 248, 0.5)" },
  { accent: "var(--accent-yellow)", glow: "rgba(251, 191, 36, 0.45)" }
];

// Available link types, rendered only when the game defines them
const LINK_TYPES = [
  { key: "playStoreLink", icon: "fab fa-google-play", label: "Google Play" },
  { key: "trailerLink", icon: "fas fa-play", label: "Trailer" },
  { key: "playLink", icon: "fas fa-gamepad", label: "Play Demo" },
  { key: "codeLink", icon: "fas fa-code", label: "Code" },
  { key: "siteLink", icon: "fas fa-globe", label: "Website" },
  { key: "testerLink", icon: "fas fa-key", label: "Testers" },
  { key: "updateLink", icon: "fas fa-bullhorn", label: "Update" }
];

function buildLinks(game) {
  return LINK_TYPES.filter((t) => game[t.key])
    .map(
      (t) =>
        `<a class="link-btn" href="${game[t.key]}" target="_blank" rel="noopener" onclick="event.stopPropagation()"><i class="${t.icon}"></i><span>${t.label}</span></a>`
    )
    .join("");
}

function loadGames() {
  const gamesContainer = document.getElementById("games-container");
  gamesContainer.innerHTML = games
    .map((game, index) => {
      const c = CARD_ACCENTS[index % CARD_ACCENTS.length];
      return `
        <article class="project-card" style="--card-accent:${c.accent};--card-glow:${c.glow}"
                 role="button" tabindex="0" onclick="openModal('${game.id}')"
                 onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openModal('${game.id}')}">
          <div class="project-card__media">
            <img src="${IMG_BASE}${game.images[0]}" alt="${game.name}" loading="lazy">
          </div>
          <div class="project-card__body">
            <h3 class="project-card__title">${game.name}</h3>
            <p class="project-card__desc">${game.description}</p>
            <div class="project-card__links" onclick="event.stopPropagation()">
              ${buildLinks(game)}
            </div>
          </div>
        </article>`;
    })
    .join("");
}

/* ---------- Carousel ---------- */
function scrollSlide(n) {
  const slides = document.getElementsByClassName("carousel-image");
  if (!slides.length) return;

  let currentSlideIndex = -1;
  for (let i = 0; i < slides.length; i++) {
    if (!slides[i].classList.contains("hide")) {
      currentSlideIndex = i;
      break;
    }
  }
  if (currentSlideIndex === -1) currentSlideIndex = 0;

  const newSlideIndex = (currentSlideIndex + n + slides.length) % slides.length;
  slides[currentSlideIndex].classList.add("hide");
  slides[newSlideIndex].classList.remove("hide");
}

function hideSlides() {
  const slides = document.getElementsByClassName("carousel-image");
  for (const slide of slides) slide.classList.add("hide");
}

/* ---------- Modal ---------- */
function openModal(gameId) {
  const game = games.find((g) => g.id === gameId);
  if (!game) return;

  document.getElementById("modalTitle").textContent = game.name;
  document.getElementById("modalDescription").textContent = game.description;
  document.getElementById("modal-links").innerHTML = buildLinks(game);

  const carouselInner = document.getElementById("carouselInner");
  carouselInner.innerHTML = game.images
    .map(
      (image) =>
        `<img class="carousel-image" src="${IMG_BASE}${image}" alt="${game.name}">`
    )
    .join("");

  const modal = document.getElementById("gameModal");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";

  // Show the first image
  hideSlides();
  const first = carouselInner.querySelector(".carousel-image");
  if (first) first.classList.remove("hide");
}

function closeModal() {
  document.getElementById("gameModal").classList.remove("open");
  document.body.style.overflow = "";
  hideSlides();
}

// Keyboard controls while the modal is open
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("gameModal");
  if (!modal || !modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  else if (e.key === "ArrowLeft") scrollSlide(-1);
  else if (e.key === "ArrowRight") scrollSlide(1);
});

window.onload = loadGames;
