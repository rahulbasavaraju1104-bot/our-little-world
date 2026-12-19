
// ENTER OUR WORLD
function enterWorld() {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("main").style.display = "block";
  window.scrollTo(0, 0);
}

// REVEAL ONE ANSWER AT A TIME
function reveal(card) {
  const wasOpen = card.classList.contains("open");

  document.querySelectorAll(".reveal").forEach(function(item) {
    item.classList.remove("open");
  });

  if (!wasOpen) {
    card.classList.add("open");
  }
}

// OPEN THE FINAL GIFT
function openGift() {
  document.getElementById("giftMessage").style.display = "block";
  document.getElementById("giftButton").style.display = "none";
}
