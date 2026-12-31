
function openScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
  window.scrollTo({top: 0, behavior: 'smooth'});
  showFloatingHearts();
}

const reasons = [
  "Your beautiful smile.",
  "The happiness you bring into my life.",
  "Your lovely little habits.",
  "The way you make me laugh.",
  "Our childhood connection.",
  "The memories we create together.",
  "Your beautiful personality.",
  "The way you make ordinary days special.",
  "The future I dream about with you.",
  "Simply because you are YOU. ❤️"
];

const promises = [
  "I promise to choose you every day.",
  "I promise to understand your feelings.",
  "I promise to respect you.",
  "I promise to support your dreams.",
  "I promise to make time for you.",
  "I promise to communicate honestly.",
  "I promise to appreciate you.",
  "I promise to stand beside you.",
  "I promise to create more memories.",
  "I promise to learn from mistakes.",
  "I promise to keep our friendship alive.",
  "I promise to grow together."
];

let reasonIndex = 0;
let promiseIndex = 0;

function nextReason() {
  reasonIndex = (reasonIndex + 1) % reasons.length;

  document.getElementById("reasonNumber").innerText =
    "Reason " + (reasonIndex + 1) + " ❤️";

  document.getElementById("reasonText").innerText =
    reasons[reasonIndex];
}

function nextPromise() {
  promiseIndex = (promiseIndex + 1) % promises.length;

  document.getElementById("promiseNumber").innerText =
    "Promise " + (promiseIndex + 1);

  document.getElementById("promiseText").innerText =
    promises[promiseIndex];
}

function showFloatingHearts() {
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerText = ["❤️","💕","💗","✨"][
      Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }
}

function showHearts() {
  showFloatingHearts();

  document.getElementById("response").innerText =
    "You are my favourite person. ❤️🐼";
}
