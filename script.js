
const reasons = [
  "Your beautiful smile makes my day.",
  "Your presence makes me happy.",
  "I love your little habits.",
  "You make ordinary moments special.",
  "Our childhood connection.",
  "The memories we create together.",
  "Your lovely personality.",
  "You inspire me to become better.",
  "The future I dream about with you.",
  "Because you are YOU. ❤️"
];

const promises = [
  "I promise to choose you every day.",
  "I promise to listen and understand you.",
  "I promise to respect your feelings.",
  "I promise to support your dreams.",
  "I promise to make time for you.",
  "I promise to communicate honestly.",
  "I promise to appreciate the little things.",
  "I promise to stand beside you.",
  "I promise to create more memories.",
  "I promise to learn from our mistakes.",
  "I promise to keep our friendship alive.",
  "I promise to keep growing with you."
];

let reasonIndex = 0;
let promiseIndex = 0;

function openScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (!target) return;

  target.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  showFloatingHearts();
}

function startStory() {
  const music = document.getElementById("loveMusic");

  music.play().then(() => {
    document.getElementById("musicButton").innerText =
      "🎵 Pause Our Song";
  }).catch(() => {
    document.getElementById("musicButton").innerText =
      "🎵 Play Our Song";
  });

  openScreen("intro");
}

function toggleMusic() {
  const music = document.getElementById("loveMusic");
  const button = document.getElementById("musicButton");

  if (music.paused) {
    music.play().then(() => {
      button.innerText = "🎵 Pause Our Song";
    }).catch(() => {
      button.innerText = "🎵 Try Again";
    });
  } else {
    music.pause();
    button.innerText = "🎵 Play Our Song";
  }
}

function nextReason() {
  reasonIndex++;

  if (reasonIndex >= reasons.length) {
    reasonIndex = 0;
  }

  document.getElementById("reasonNumber").innerText =
    String(reasonIndex + 1).padStart(2,"0") + " ❤️";

  document.getElementById("reasonText").innerText =
    reasons[reasonIndex];
}

function nextPromise() {
  promiseIndex++;

  if (promiseIndex >= promises.length) {
    promiseIndex = 0;
  }

  document.getElementById("promiseNumber").innerText =
    String(promiseIndex + 1).padStart(2,"0");

  document.getElementById("promiseText").innerText =
    promises[promiseIndex];
}

function showFloatingHearts() {
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerText =
      ["❤️","💕","💗","✨","💖"][
        Math.floor(Math.random() * 5)
      ];

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(),5000);
  }
}

function showHearts() {
  showFloatingHearts();

  document.getElementById("response").innerText =
    "You are my favourite person. I love you! ❤️🐼";
}
