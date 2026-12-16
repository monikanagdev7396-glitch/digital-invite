
const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const petalsContainer = document.getElementById("petals");

let invitationOpened = false;

// ENVELOPE OPEN

envelope?.addEventListener("click", () => {
  if (invitationOpened) return;
  invitationOpened = true;

  envelope.classList.add("open");

  // Open invitation independently of music
  setTimeout(() => {
    document.body.classList.add("invitation-open");
    envelopeScreen?.classList.add("opened");

    document.querySelectorAll(".reveal").forEach(page => {
      page.classList.add("visible");
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1800);

  // Try to play music
  if (weddingMusic) {
    weddingMusic.play()
      .then(() => updateMusicButton())
      .catch(error => {
        console.log("Music error:", error);
        updateMusicButton();
      });
  }
});

// MUSIC BUTTON

function updateMusicButton() {
  if (!musicToggle || !weddingMusic) return;

  musicToggle.innerHTML = weddingMusic.paused
    ? "♫ Play Music"
    : "♫ Music On";
}

musicToggle?.addEventListener("click", async (event) => {
  event.stopPropagation();

  if (!weddingMusic) return;

  if (weddingMusic.paused) {
    try {
      await weddingMusic.play();
    } catch (error) {
      console.log("Music could not play:", error);
    }
  } else {
    weddingMusic.pause();
  }

  updateMusicButton();
});

// UPDATE BUTTON IF AUDIO ENDS OR PAUSES

weddingMusic?.addEventListener("play", updateMusicButton);
weddingMusic?.addEventListener("pause", updateMusicButton);

// FALLING PETALS

if (petalsContainer) {
  for (let i = 0; i < 24; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (7 + Math.random() * 9) + "s";
    petal.style.animationDelay = Math.random() * 10 + "s";
    petalsContainer.appendChild(petal);
  }
}

// SCROLL REVEAL

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(page => {
  observer.observe(page);
});

// GOLDEN SPARKLES

function createSparkle() {
  const sparkle = document.createElement("span");
  sparkle.innerHTML = "✦";
  sparkle.style.position = "fixed";
  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.top = Math.random() * 100 + "vh";
  sparkle.style.color = "#c5a16e";
  sparkle.style.opacity = "0";
  sparkle.style.pointerEvents = "none";
  sparkle.style.zIndex = "6";
  sparkle.style.fontSize = "12px";
  sparkle.style.transition = "opacity 1.5s ease";

  document.body.appendChild(sparkle);

  requestAnimationFrame(() => sparkle.style.opacity = "0.7");

  setTimeout(() => sparkle.style.opacity = "0", 900);
  setTimeout(() => sparkle.remove(), 2000);
}

setInterval(createSparkle, 1200);
